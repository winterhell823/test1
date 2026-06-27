from cluster import cluster_articles, generate_cluster_labels
from database import create_table, get_all_articles, insert_article, save_clusters
from extractor import extract_article_content
from feeds import RSS_FEEDS
from parser import parse_feed


def fetch_and_store_articles():
    seen_urls = set()

    for feed in RSS_FEEDS:
        print(f"Fetching {feed['name']}...")
        articles = parse_feed(feed["name"], feed["url"])

        for article in articles:
            if not article.url or article.url in seen_urls:
                continue

            seen_urls.add(article.url)
            article.content = extract_article_content(article.url)
            insert_article(article)


def run_pipeline():
    create_table()
    fetch_and_store_articles()

    articles = get_all_articles()
    if not articles:
        print("No articles available to cluster.")
        return

    labels = cluster_articles(articles)
    cluster_labels = generate_cluster_labels(articles, labels)
    save_clusters(articles, labels, cluster_labels)

    for article, label in zip(articles, labels):
        name = cluster_labels.get(label, "General News")
        print(f"[{name}] {article.title}")


if __name__ == "__main__":
    run_pipeline()
