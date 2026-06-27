const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

const prisma = require("../config/database");

const jobs = new Map();
const SCRAPER_PATH = path.resolve(__dirname, "../../../scraper/rss/main.py");
const SCRAPER_PYTHON = path.resolve(__dirname, "../../../scraper/.venv/bin/python");
const PYTHON_BIN = fs.existsSync(SCRAPER_PYTHON) ? SCRAPER_PYTHON : "python3";

async function getAllClusters() {
  const clusters = await prisma.cluster.findMany({
    include: {
      articles: {
        select: {
          source: true
        }
      }
    },
    orderBy: {
      id: 'asc'
    }
  });

  return clusters.map(c => {
    const sources = Array.from(new Set(c.articles.map(a => a.source)));
    return {
      id: c.id.toString(),
      name: c.label,
      label: c.label,
      summary: c.summary,
      sizeIndicator: c.sizeIndicator,
      timeRange: `${c.startTime?.split(" ")[1] || ""} - ${c.endTime?.split(" ")[1] || ""}`,
      startTime: c.startTime,
      endTime: c.endTime,
      createdTimestamp: c.createdAt || "Recently",
      articleCount: c.articles.length,
      sources: sources
    };
  });
}

async function getClusterById(id) {
  const clusterId = parseInt(id, 10);
  if (isNaN(clusterId)) return null;

  const cluster = await prisma.cluster.findUnique({
    where: { id: clusterId },
    include: {
      articles: {
        orderBy: {
          timestampRaw: 'desc'
        }
      }
    }
  });

  if (!cluster) return null;

  const sources = Array.from(new Set(cluster.articles.map(a => a.source)));
  const articles = cluster.articles.map(a => {
    const img = a.imageUrl || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=600&q=80";
    return {
      id: a.id.toString(),
      title: a.title,
      headline: a.title,
      summary: a.summary,
      snippet: a.summary,
      source: a.source,
      published: a.published,
      publishedAt: a.published,
      publishedTime: a.published,
      timestampRaw: a.timestampRaw || Date.now(),
      url: a.url,
      imageUrl: img,
      image_url: img
    };
  });

  return {
    id: cluster.id.toString(),
    name: cluster.label,
    label: cluster.label,
    summary: cluster.summary,
    sizeIndicator: cluster.sizeIndicator,
    timeRange: `${cluster.startTime?.split(" ")[1] || ""} - ${cluster.endTime?.split(" ")[1] || ""}`,
    startTime: cluster.startTime,
    endTime: cluster.endTime,
    createdTimestamp: cluster.createdAt || "Recently",
    articleCount: articles.length,
    sources,
    articles
  };
}

async function getTimelineData() {
  const clusters = await getAllClusters();
  return clusters.map((c) => ({
    id: c.id,
    label: c.label,
    start: c.startTime,
    end: c.endTime,
    size: c.sizeIndicator,
    articleCount: c.articleCount,
    sources: c.sources
  }));
}

async function getAllArticles() {
  const articles = await prisma.article.findMany({
    include: {
      cluster: true
    },
    orderBy: {
      timestampRaw: 'desc'
    }
  });

  return articles.map(r => {
    const img = r.imageUrl || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=600&q=80";
    return {
      id: r.id.toString(),
      headline: r.title,
      title: r.title,
      summary: r.summary,
      snippet: r.summary,
      source: r.source,
      published: r.published,
      publishedAt: r.published,
      url: r.url,
      imageUrl: img,
      image_url: img,
      clusterId: r.clusterId ? r.clusterId.toString() : null,
      clusterName: r.cluster?.label || "Uncategorized",
      status: "Verified"
    };
  });
}

async function getSourcesData() {
  const articles = await prisma.article.findMany({
    select: {
      source: true,
      clusterId: true,
      published: true
    }
  });

  const sourceGroups = {};
  articles.forEach(a => {
    if (!sourceGroups[a.source]) {
      sourceGroups[a.source] = {
        source: a.source,
        totalArticles: 0,
        clusterIds: new Set(),
        lastUpdated: ""
      };
    }
    const group = sourceGroups[a.source];
    group.totalArticles += 1;
    if (a.clusterId) {
      group.clusterIds.add(a.clusterId);
    }
    if (!group.lastUpdated || a.published > group.lastUpdated) {
      group.lastUpdated = a.published;
    }
  });

  return Object.values(sourceGroups).map(r => ({
    id: r.source.toLowerCase().replace(/[^a-z0-9]/g, "-"),
    name: r.source,
    checked: true,
    count: r.totalArticles,
    totalArticles: r.totalArticles,
    totalClusters: r.clusterIds.size,
    lastUpdated: r.lastUpdated || "Recently",
    status: "Active"
  }));
}

async function getAnalyticsData() {
  const articles = await getAllArticles();
  const clusters = await getAllClusters();

  // Articles per source
  const sourceMap = {};
  articles.forEach((a) => {
    sourceMap[a.source] = (sourceMap[a.source] || 0) + 1;
  });
  const articlesPerSource = Object.keys(sourceMap).map((src) => ({
    source: src,
    count: sourceMap[src]
  }));

  // Largest clusters
  const largestClusters = clusters
    .map((c) => ({ id: c.id, label: c.label, articleCount: c.articleCount }))
    .sort((a, b) => b.articleCount - a.articleCount);

  // Top active topics
  const totalArts = articles.length || 1;
  const topTopics = clusters
    .map((c) => ({
      id: c.id,
      name: c.label,
      count: c.articleCount,
      percentage: Math.round((c.articleCount / totalArts) * 100)
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return {
    articlesPerSource,
    largestClusters,
    topTopics,
    totalArticles: articles.length,
    totalClusters: clusters.length
  };
}

function triggerIngestion() {
  const jobId = "job-" + Date.now();
  jobs.set(jobId, { status: "running", startTime: Date.now(), error: null });

  const python = spawn(PYTHON_BIN, [SCRAPER_PATH], {
    env: process.env,
    cwd: path.dirname(SCRAPER_PATH)
  });

  let stderr = "";

  python.stderr.on("data", (chunk) => {
    stderr += chunk.toString();
  });

  python.on("error", (error) => {
    jobs.set(jobId, {
      status: "failed",
      endTime: Date.now(),
      error: error.message
    });
    console.error("Failed to start ingestion pipeline", error);
  });

  python.on("close", (code) => {
    if (code === 0) {
      jobs.set(jobId, { status: "completed", endTime: Date.now() });
      return;
    }

    jobs.set(jobId, {
      status: "failed",
      endTime: Date.now(),
      error: stderr.trim() || `Ingestion exited with code ${code}`
    });
    console.error("Ingestion pipeline failed", stderr.trim() || code);
  });

  return { jobId };
}

function getJobStatus(jobId) {
  const job = jobs.get(jobId);
  if (!job) {
    return { status: "completed", jobId };
  }
  return { status: job.status, jobId };
}

module.exports = {
  getAllClusters,
  getClusterById,
  getTimelineData,
  getAllArticles,
  getSourcesData,
  getAnalyticsData,
  triggerIngestion,
  getJobStatus
};
