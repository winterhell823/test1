import os
from datetime import datetime
from pathlib import Path

import psycopg2
from dotenv import load_dotenv
from psycopg2.extras import RealDictCursor

from models import ArticleData

ROOT = Path(__file__).resolve().parents[2]
load_dotenv(ROOT / "backend" / ".env")
load_dotenv(ROOT / ".env")
load_dotenv(Path(__file__).resolve().parent / ".env")


def _database_url():
    url = os.getenv("DATABASE_URL")
    if not url:
        raise RuntimeError(
            "DATABASE_URL is not set. Add it to backend/.env or the project root .env file."
        )
    return url


def create_connection():
    return psycopg2.connect(_database_url())


def create_table():
    conn = create_connection()
    cursor = conn.cursor()

    cursor.execute(
        """
        CREATE TABLE IF NOT EXISTS clusters (
            id SERIAL PRIMARY KEY,
            label TEXT NOT NULL,
            summary TEXT,
            size_indicator TEXT NOT NULL DEFAULT 'medium',
            start_time TEXT,
            end_time TEXT,
            created_at TEXT
        )
        """
    )

    cursor.execute(
        """
        CREATE TABLE IF NOT EXISTS articles (
            id SERIAL PRIMARY KEY,
            title TEXT NOT NULL,
            summary TEXT,
            url TEXT NOT NULL UNIQUE,
            source TEXT NOT NULL,
            published TEXT NOT NULL,
            timestamp_raw DOUBLE PRECISION,
            content TEXT,
            image_url TEXT,
            cluster_id INTEGER REFERENCES clusters(id) ON DELETE SET NULL,
            created_at_db TIMESTAMP NOT NULL DEFAULT NOW(),
            updated_at_db TIMESTAMP NOT NULL DEFAULT NOW()
        )
        """
    )

    conn.commit()
    cursor.close()
    conn.close()


def _published_timestamp(published):
    if not published:
        return datetime.utcnow().timestamp()

    for fmt in (
        "%a, %d %b %Y %H:%M:%S %z",
        "%a, %d %b %Y %H:%M:%S %Z",
        "%Y-%m-%dT%H:%M:%S%z",
        "%Y-%m-%d %H:%M:%S",
    ):
        try:
            return datetime.strptime(published.replace("GMT", "+0000"), fmt).timestamp()
        except ValueError:
            continue

    return datetime.utcnow().timestamp()


def insert_article(article):
    conn = create_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
            """
            INSERT INTO articles (
                title,
                summary,
                url,
                source,
                published,
                timestamp_raw,
                content,
                image_url,
                updated_at_db
            )
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, NOW())
            ON CONFLICT (url) DO NOTHING
            """,
            (
                article.title,
                article.summary,
                article.url,
                article.source,
                article.published,
                _published_timestamp(article.published),
                article.content,
                getattr(article, "image_url", None),
            ),
        )
        conn.commit()

        if cursor.rowcount:
            print(f"Saved: {article.title}")
        else:
            print(f"Duplicate: {article.title}")

    finally:
        cursor.close()
        conn.close()


def get_all_articles():
    conn = create_connection()
    cursor = conn.cursor(cursor_factory=RealDictCursor)

    cursor.execute(
        """
        SELECT
            id,
            title,
            summary,
            url,
            source,
            published,
            content
        FROM articles
        ORDER BY timestamp_raw DESC NULLS LAST, id DESC
        """
    )

    rows = cursor.fetchall()
    cursor.close()
    conn.close()

    articles = []
    for row in rows:
        articles.append(
            ArticleData(
                id=row["id"],
                title=row["title"],
                summary=row["summary"] or "",
                url=row["url"],
                source=row["source"],
                published=row["published"],
                content=row["content"] or "",
            )
        )

    return articles


def _size_indicator(count):
    if count <= 2:
        return "small"
    if count <= 5:
        return "medium"
    return "large"


def save_clusters(articles, labels, cluster_labels):
    conn = create_connection()
    cursor = conn.cursor()

    try:
        cursor.execute("UPDATE articles SET cluster_id = NULL")
        cursor.execute("DELETE FROM clusters")

        grouped = {}
        for article, label in zip(articles, labels):
            grouped.setdefault(label, []).append(article)

        now = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S")

        for label_id, group in grouped.items():
            label = cluster_labels.get(label_id, "General News")
            summary = " ".join(
                (article.summary or article.title) for article in group[:3]
            )[:500]
            published_times = sorted(article.published for article in group if article.published)
            start_time = published_times[0] if published_times else now
            end_time = published_times[-1] if published_times else now

            cursor.execute(
                """
                INSERT INTO clusters (
                    label,
                    summary,
                    size_indicator,
                    start_time,
                    end_time,
                    created_at
                )
                VALUES (%s, %s, %s, %s, %s, %s)
                RETURNING id
                """,
                (
                    label,
                    summary,
                    _size_indicator(len(group)),
                    start_time,
                    end_time,
                    now,
                ),
            )
            cluster_id = cursor.fetchone()[0]

            article_ids = [article.id for article in group]
            cursor.execute(
                """
                UPDATE articles
                SET cluster_id = %s, updated_at_db = NOW()
                WHERE id = ANY(%s)
                """,
                (cluster_id, article_ids),
            )

        conn.commit()
        print(f"Stored {len(grouped)} clusters for {len(articles)} articles")

    finally:
        cursor.close()
        conn.close()
