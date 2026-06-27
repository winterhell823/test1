import numpy as np
from sklearn.cluster import DBSCAN
from sklearn.feature_extraction.text import TfidfVectorizer


def cluster_articles(articles):
    """Cluster articles based on title + content using TF-IDF and DBSCAN."""
    if not articles:
        return []

    documents = []
    for article in articles:
        text = f"{article.title} {article.summary} {article.content}".strip()
        documents.append(text or article.title)

    vectorizer = TfidfVectorizer(stop_words="english")
    matrix = vectorizer.fit_transform(documents)

    clustering = DBSCAN(eps=0.7, min_samples=1, metric="cosine")
    labels = clustering.fit_predict(matrix)

    return labels.tolist()


def generate_cluster_labels(articles, labels):
    """Generate human-readable labels for each cluster from TF-IDF keywords."""
    grouped = {}
    for article, label in zip(articles, labels):
        grouped.setdefault(label, []).append(article)

    cluster_labels = {}
    for label_id, group in grouped.items():
        cluster_labels[label_id] = _label_from_articles(group)

    return cluster_labels


def _label_from_articles(articles):
    documents = [
        f"{article.title} {article.summary} {article.content}".strip()
        for article in articles
    ]

    vectorizer = TfidfVectorizer(stop_words="english", max_features=100)
    matrix = vectorizer.fit_transform(documents)
    scores = np.asarray(matrix.mean(axis=0)).flatten()
    terms = vectorizer.get_feature_names_out()

    top_indices = scores.argsort()[-3:][::-1]
    top_terms = [terms[index] for index in top_indices if scores[index] > 0]

    if top_terms:
        return ", ".join(term.title() for term in top_terms)

    return articles[0].title[:60]
