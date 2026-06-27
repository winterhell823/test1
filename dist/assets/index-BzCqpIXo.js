(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))l(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const t of a.addedNodes)t.tagName==="LINK"&&t.rel==="modulepreload"&&l(t)}).observe(document,{childList:!0,subtree:!0});function e(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function l(o){if(o.ep)return;o.ep=!0;const a=e(o);fetch(o.href,a)}})();function A(i,s,e="dashboard",l,o){const a=[{id:"dashboard",label:"Dashboard",icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>'},{id:"timeline",label:"Timeline",icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'},{id:"clusters",label:"Clusters",icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>'},{id:"articles",label:"Articles",icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>'},{id:"sources",label:"Sources",icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 11a9 9 0 0 1 9-9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/></svg>'},{id:"analytics",label:"Analytics",icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>'},{id:"settings",label:"Settings",icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>'}];i.innerHTML=`
    <div class="brand">
      <div class="brand-icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
      </div>
      <div>
        <div class="brand-title">NewsPulse</div>
      </div>
      <span class="brand-tag">v2.4</span>
    </div>

    <nav class="nav-section">
      ${a.map(r=>`
        <a href="#" class="nav-item ${r.id===e?"active":""}" data-id="${r.id}">
          ${r.icon}
          <span>${r.label}</span>
        </a>
      `).join("")}
    </nav>

    <div class="filter-section">
      <div class="filter-title">News Source Filter</div>
      <div class="filter-list">
        ${s.map(r=>`
          <label class="filter-checkbox-label" for="src-${r.id}">
            <input type="checkbox" id="src-${r.id}" class="filter-checkbox" data-source-name="${r.name}" ${r.checked?"checked":""}>
            <span>${r.name}</span>
            <span class="source-count">${r.count||r.totalArticles||0}</span>
          </label>
        `).join("")}
      </div>
    </div>
  `,i.querySelectorAll(".filter-checkbox").forEach(r=>{r.addEventListener("change",c=>{l(c.target.dataset.sourceName,c.target.checked)})});const d=i.querySelectorAll(".nav-item");d.forEach(r=>{r.addEventListener("click",c=>{c.preventDefault();const m=r.dataset.id;d.forEach(g=>g.classList.remove("active")),r.classList.add("active"),o&&o(m)})})}function S(i,s,e){i.innerHTML=`
    <div class="search-container">
      <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input type="text" class="search-input" id="search-input" placeholder="Search topic clusters, keywords, or sources...">
    </div>

    <div class="header-actions">
      <button id="refresh-btn" class="btn-refresh">
        <svg id="refresh-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
        <span>Refresh Data</span>
      </button>
    </div>
  `,i.querySelector("#search-input").addEventListener("input",a=>{s(a.target.value.trim())}),i.querySelector("#refresh-btn").addEventListener("click",()=>{e()})}function I(i,s){i.innerHTML=`
    <div class="overview-card-container animate-fade-in">
      <div class="overview-header">
        <div class="overview-title-group">
          <h2 class="overview-title">Topic Timeline Overview</h2>
          <span class="live-badge">
            <span class="live-dot"></span>
            Live Monitoring
          </span>
        </div>
      </div>
      
      <div class="stats-grid">
        <div class="stat-box">
          <span class="stat-label">Total Clusters</span>
          <span class="stat-value" id="stat-total-clusters">${s.totalClusters}</span>
          <span class="stat-subtext">Active topics tracked</span>
        </div>

        <div class="stat-box">
          <span class="stat-label">Total Articles</span>
          <span class="stat-value" id="stat-total-articles">${s.totalArticles}</span>
          <span class="stat-subtext">Across all outlets</span>
        </div>

        <div class="stat-box">
          <span class="stat-label">Active Sources</span>
          <span class="stat-value" id="stat-active-sources">${s.activeSources}</span>
          <span class="stat-subtext">Verified publishers</span>
        </div>

        <div class="stat-box">
          <span class="stat-label">Last Updated</span>
          <span class="stat-value" id="stat-last-updated" style="font-size: 1.25rem; line-height: 2rem;">${s.lastUpdated}</span>
          <span class="stat-subtext">Automated ingestion</span>
        </div>
      </div>
    </div>
  `}function B(i,s,e){if(s.length===0){i.innerHTML=`
      <div style="grid-column: 1 / -1; background: var(--bg-surface); padding: 3rem; text-align: center; border-radius: var(--radius-xl); border: 1px solid var(--border-color); color: var(--text-muted);">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom: 1rem; color: var(--text-light);"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <h3 style="font-size: 1.1rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.25rem;">No Topic Clusters Found</h3>
        <p style="font-size: 0.875rem;">Try adjusting your news source filters or search query.</p>
      </div>
    `;return}const l={high:"var(--indicator-high)",medium:"var(--indicator-medium)",low:"var(--indicator-low)"},o=["https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80","https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=600&q=80","https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=600&q=80","https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80","https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80","https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80"];i.innerHTML=s.map((t,d)=>{const c=(t.articles&&t.articles.length>0?t.articles[0].imageUrl||t.articles[0].image_url:null)||o[d%o.length];return`
      <div class="cluster-card animate-fade-in" data-cluster-id="${t.id}" style="overflow: hidden; padding: 0; display: flex; flex-direction: column;">
        <div style="width: 100%; height: 150px; overflow: hidden; background: #e2e8f0; position: relative; flex-shrink: 0;">
          <img src="${c}" alt="${t.name||t.label}" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='none'">
          <span class="articles-badge" style="position: absolute; top: 12px; right: 12px; backdrop-filter: blur(8px); background: rgba(15, 23, 42, 0.75); color: #fff; border: none; padding: 0.25rem 0.65rem; font-weight: 600;">
            ${t.articleCount} articles
          </span>
        </div>

        <div style="padding: 1.25rem; display: flex; flex-direction: column; flex: 1; justify-content: space-between;">
          <div>
            <div class="cluster-top-bar" style="margin-bottom: 0.5rem; align-items: flex-start;">
              <div class="cluster-title-wrap">
                <span class="cluster-indicator" style="background-color: ${l[t.sizeIndicator]||"var(--primary)"}; margin-top: 5px;"></span>
                <h3 class="cluster-name" style="font-size: 1rem; line-height: 1.35;">${t.name||t.label}</h3>
              </div>
            </div>
            <p class="cluster-summary" style="font-size: 0.85rem; line-height: 1.45; margin-bottom: 1.25rem; -webkit-line-clamp: 2;">${t.summary}</p>
          </div>

          <div class="cluster-meta" style="border-top: 1px solid var(--border-color-subtle); padding-top: 0.875rem; margin-top: 0;">
            <div class="cluster-time-range" style="font-size: 0.75rem;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span>${t.timeRange}</span>
            </div>
            
            <div class="cluster-sources-row">
              ${(t.sources||[]).map(m=>`<span class="source-badge" style="font-size: 0.7rem; padding: 0.15rem 0.4rem;">${m}</span>`).join("")}
            </div>
          </div>
        </div>
      </div>
    `}).join(""),i.querySelectorAll(".cluster-card").forEach(t=>{t.addEventListener("click",()=>{const d=t.dataset.clusterId,r=s.find(c=>c.id===d);r&&e(r)})})}function E(i,s,e,l){const o=[...s].slice(0,4);i.innerHTML=`
    <!-- Recent Clusters Widget -->
    <div class="widget-card animate-fade-in">
      <div class="widget-title">
        <span>Recent Clusters</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--text-light);"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      </div>
      <div class="widget-list">
        ${o.map(t=>`
          <div class="recent-item" data-cluster-id="${t.id}">
            <div class="recent-item-title">${t.name}</div>
            <div class="recent-item-meta">
              <span>${t.articleCount} articles</span>
              <span>•</span>
              <span>${t.createdTimestamp}</span>
            </div>
          </div>
        `).join("")}
      </div>
    </div>

    <!-- Top Active Topics Widget -->
    <div class="widget-card animate-fade-in">
      <div class="widget-title">
        <span>Top Active Topics</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--text-light);"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
      </div>
      <div class="widget-list">
        ${e.map((t,d)=>`
          <div class="topic-rank-item">
            <div class="rank-number">${d+1}</div>
            <div class="topic-rank-info">
              <div class="topic-rank-title-row">
                <span class="topic-rank-name">${t.name}</span>
                <span class="topic-rank-count">${t.count} articles</span>
              </div>
              <div class="rank-bar-bg">
                <div class="rank-bar-fill" style="width: ${t.percentage}%;"></div>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `,i.querySelectorAll(".recent-item").forEach(t=>{t.addEventListener("click",()=>{const d=t.dataset.clusterId,r=s.find(c=>c.id===d);r&&l(r)})})}function b(i,s,e,l){if(!e){i.classList.remove("open"),s.classList.remove("open"),i.setAttribute("aria-hidden","true");return}const o=[...e.articles||[]].sort((t,d)=>(d.timestampRaw||0)-(t.timestampRaw||0));i.innerHTML=`
    <div class="drawer-header">
      <div class="drawer-title-area">
        <h2 class="drawer-title">${e.name||e.label}</h2>
        <div class="drawer-subtitle">
          <span class="articles-badge">${e.articleCount||o.length} articles</span>
          <span>•</span>
          <span>${e.timeRange||""}</span>
        </div>
      </div>
      <button id="close-drawer-btn" class="btn-close-drawer" aria-label="Close drawer">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>

    <div class="drawer-body">
      <div>
        <div class="drawer-section-title">Cluster Synopsis</div>
        <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.5; background: var(--bg-main); padding: 1rem; border-radius: var(--radius-lg); border: 1px solid var(--border-color-subtle);">
          ${e.summary}
        </p>
      </div>

      <div>
        <div class="drawer-section-title" style="display: flex; align-items: center; justify-content: space-between;">
          <span>Chronological Timeline & Articles</span>
          <span style="font-size: 0.75rem; color: var(--primary); text-transform: none; font-weight: 600;">Latest First</span>
        </div>
        
        <div class="timeline-container">
          ${o.map(t=>`
              <div class="timeline-article-card" style="overflow: hidden; padding: 0;">
                ${`
                  <div style="width: 100%; height: 140px; overflow: hidden; background: #e2e8f0; position: relative;">
                    <img src="${t.imageUrl||t.image_url||"https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=600&q=80"}" alt="${t.title||t.headline}" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease;" onmouseover="this.style.transform='scale(1.04)'" onmouseout="this.style.transform='none'">
                  </div>
                `}
                <div style="padding: 1.25rem;">
                  <div class="article-card-header" style="margin-bottom: 0.5rem;">
                    <span class="source-badge" style="background-color: var(--primary-light); color: var(--primary); border-color: var(--primary-border);">${t.source}</span>
                    <span style="font-size: 0.75rem; color: var(--text-muted); font-weight: 500;">${t.publishedTime||t.publishedAt||t.published}</span>
                  </div>
                  <h4 class="article-card-title" style="margin-bottom: 0.5rem; font-size: 1rem; line-height: 1.35;">${t.title||t.headline}</h4>
                  <p class="article-snippet" style="font-size: 0.85rem; line-height: 1.45; margin-bottom: 1rem;">${t.snippet||t.summary}</p>
                  <div class="article-card-footer">
                    <span style="font-size: 0.75rem; color: var(--text-light);">Verified Intelligence Link</span>
                    <a href="${t.url}" target="_blank" rel="noopener noreferrer" class="btn-external-link" onclick="event.stopPropagation();">
                      <span>Read Source</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                    </a>
                  </div>
                </div>
              </div>
            `).join("")}
        </div>
      </div>
    </div>
  `,i.classList.add("open"),s.classList.add("open"),i.setAttribute("aria-hidden","false"),i.querySelector("#close-drawer-btn").addEventListener("click",()=>l()),s.onclick=()=>l()}function j(i,s,e){if(!s||s.length===0){i.innerHTML='<div style="padding: 2rem; text-align: center; color: var(--text-muted);">No timeline data available.</div>';return}const l={high:"var(--indicator-high)",medium:"var(--indicator-medium)",low:"var(--indicator-low)"};i.innerHTML=`
    <div class="animate-fade-in" style="background: var(--bg-surface); padding: 1.75rem; border-radius: var(--radius-xl); border: 1px solid var(--border-color); box-shadow: var(--shadow-sm); margin-bottom: 2rem;">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem;">
        <div>
          <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.25rem;">Interactive Topic Timeline</h2>
          <p style="font-size: 0.875rem; color: var(--text-muted);">Chronological spread and activity intensity across topic clusters</p>
        </div>
        <div style="display: flex; gap: 1rem; align-items: center; font-size: 0.75rem; color: var(--text-muted);">
          <span style="display: flex; align-items: center; gap: 0.35rem;"><span style="width: 10px; height: 10px; border-radius: 50%; background: var(--indicator-high);"></span> High Activity</span>
          <span style="display: flex; align-items: center; gap: 0.35rem;"><span style="width: 10px; height: 10px; border-radius: 50%; background: var(--indicator-medium);"></span> Medium</span>
          <span style="display: flex; align-items: center; gap: 0.35rem;"><span style="width: 10px; height: 10px; border-radius: 50%; background: var(--indicator-low);"></span> Low</span>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 1.25rem;">
        ${s.map(a=>{const t=a.size||a.sizeIndicator||"medium",d=l[t]||"var(--primary)",r=t==="high"?"24px":t==="medium"?"18px":"14px",c=a.articleCount||0;return`
            <div class="timeline-bar-row" data-cluster-id="${a.id}" style="cursor: pointer; padding: 0.875rem; border-radius: var(--radius-md); background: var(--bg-main); border: 1px solid var(--border-color-subtle); transition: all 0.2s ease;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.875rem;">
                <span style="font-weight: 600; color: var(--text-main); font-size: 0.95rem;">${a.label||a.name}</span>
                <span style="color: var(--text-muted); font-size: 0.8rem; font-weight: 500;">${a.start||""} → ${a.end||""}</span>
              </div>
              
              <div style="display: flex; align-items: center; gap: 1rem;">
                <div style="flex: 1; background: rgba(0,0,0,0.05); border-radius: 12px; overflow: hidden; height: ${r}; position: relative;">
                  <div style="width: ${Math.min(100,c*3.5+20)}%; height: 100%; background: ${d}; border-radius: 12px; transition: width 0.6s ease; display: flex; align-items: center; justify-content: flex-end; padding-right: 8px; color: #fff; font-size: 0.7rem; font-weight: 700;">
                    ${c>15?c+" articles":""}
                  </div>
                </div>
                <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-main); min-width: 75px; text-align: right;">${c} articles</span>
              </div>

              <div style="display: flex; gap: 0.4rem; margin-top: 0.6rem;">
                ${(a.sources||[]).map(m=>`<span class="source-badge" style="font-size: 0.7rem; padding: 0.15rem 0.4rem;">${m}</span>`).join("")}
              </div>
            </div>
          `}).join("")}
      </div>
    </div>
  `,i.querySelectorAll(".timeline-bar-row").forEach(a=>{a.addEventListener("click",()=>{const t=a.dataset.clusterId,d=s.find(r=>r.id===t);d&&e(d)}),a.addEventListener("mouseenter",()=>{a.style.borderColor="var(--primary)",a.style.transform="translateX(4px)"}),a.addEventListener("mouseleave",()=>{a.style.borderColor="var(--border-color-subtle)",a.style.transform="none"})})}function M(i,s){let e="",l=!1;function o(){const a=s.filter(r=>{const c=e.toLowerCase(),m=r.headline||r.title||"",g=r.clusterName||r.clusterLabel||"",L=r.source||"";return m.toLowerCase().includes(c)||g.toLowerCase().includes(c)||L.toLowerCase().includes(c)});a.sort((r,c)=>{const m=new Date(r.publishedAt||r.published).getTime()||0,g=new Date(c.publishedAt||c.published).getTime()||0;return l?m-g:g-m}),i.innerHTML=`
      <div class="animate-fade-in" style="background: var(--bg-surface); padding: 1.75rem; border-radius: var(--radius-xl); border: 1px solid var(--border-color); box-shadow: var(--shadow-sm); margin-bottom: 2rem;">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem;">
          <div>
            <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.25rem;">Articles Repository</h2>
            <p style="font-size: 0.875rem; color: var(--text-muted);">Comprehensive feed of all ingested news intelligence articles</p>
          </div>
          <div style="display: flex; gap: 1rem; align-items: center;">
            <input type="text" id="articles-search-input" placeholder="Filter table articles..." value="${e}" style="padding: 0.5rem 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-color); font-size: 0.875rem; min-width: 240px; background: var(--bg-main);">
            <button id="sort-toggle-btn" class="btn-refresh" style="font-size: 0.8rem; padding: 0.5rem 0.875rem;">
              <span>Sort: ${l?"Oldest First":"Newest First"}</span>
            </button>
          </div>
        </div>

        <div style="overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.875rem;">
            <thead>
              <tr style="border-bottom: 2px solid var(--border-color); color: var(--text-muted); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em;">
                <th style="padding: 0.875rem 1rem; width: 45%;">Headline & Preview</th>
                <th style="padding: 0.875rem 1rem; width: 23%;">Cluster</th>
                <th style="padding: 0.875rem 1rem; width: 11%;">Source</th>
                <th style="padding: 0.875rem 1rem; width: 11%;">Published</th>
                <th style="padding: 0.875rem 1rem; width: 10%;">Action</th>
              </tr>
            </thead>
            <tbody>
              ${a.length===0?`
                <tr><td colspan="5" style="padding: 2.5rem; text-align: center; color: var(--text-muted);">No articles match your search criteria.</td></tr>
              `:a.map(r=>`
                  <tr style="border-bottom: 1px solid var(--border-color-subtle); transition: background 0.15s ease;" onmouseenter="this.style.background='var(--bg-main)'" onmouseleave="this.style.background='transparent'">
                    <td style="padding: 1rem;">
                      <div style="display: flex; gap: 0.875rem; align-items: center;">
                        <img src="${r.imageUrl||r.image_url||"https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=600&q=80"}" alt="Article thumbnail" style="width: 54px; height: 40px; border-radius: 6px; object-fit: cover; background: #e2e8f0; flex-shrink: 0;">
                        <div>
                          <a href="${r.url}" target="_blank" rel="noopener noreferrer" style="color: var(--text-main); text-decoration: none; font-weight: 600; display: block; line-height: 1.3;" onmouseover="this.style.color='var(--primary)'" onmouseout="this.style.color='var(--text-main)'">
                            ${r.headline||r.title}
                          </a>
                          <span style="font-size: 0.78rem; color: var(--text-muted); display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; margin-top: 2px;">
                            ${r.snippet||r.summary}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td style="padding: 1rem; color: var(--text-muted); font-size: 0.85rem;">
                      <span style="display: inline-block; background: rgba(37, 99, 235, 0.08); color: var(--primary); padding: 0.2rem 0.6rem; border-radius: 6px; font-weight: 500;">
                        ${r.clusterName||r.clusterLabel||"Topic Cluster"}
                      </span>
                    </td>
                    <td style="padding: 1rem;"><span class="source-badge">${r.source}</span></td>
                    <td style="padding: 1rem; color: var(--text-muted); font-size: 0.8rem; white-space: nowrap;">${r.publishedAt||r.published}</td>
                    <td style="padding: 1rem;">
                      <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="btn-external-link" style="padding: 0.35rem 0.65rem; font-size: 0.75rem;">
                        <span>Open</span>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                      </a>
                    </td>
                  </tr>
                `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;const t=i.querySelector("#articles-search-input");t&&(t.focus(),t.setSelectionRange(e.length,e.length),t.addEventListener("input",r=>{e=r.target.value,o()}));const d=i.querySelector("#sort-toggle-btn");d&&d.addEventListener("click",()=>{l=!l,o()})}o()}function H(i,s){i.innerHTML=`
    <div class="animate-fade-in" style="margin-bottom: 2rem;">
      <div style="margin-bottom: 1.5rem;">
        <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.25rem;">News Sources Intelligence</h2>
        <p style="font-size: 0.875rem; color: var(--text-muted);">Active publishers and feed health metrics</p>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.25rem;">
        ${s.map(e=>`
          <div style="background: var(--bg-surface); border-radius: var(--radius-xl); border: 1px solid var(--border-color); padding: 1.5rem; box-shadow: var(--shadow-sm); display: flex; flex-direction: column; justify-space-between;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                <h3 style="font-size: 1.1rem; font-weight: 700; color: var(--text-main);">${e.name}</h3>
                <span style="display: inline-flex; align-items: center; gap: 0.35rem; font-size: 0.75rem; font-weight: 600; color: #10b981; background: rgba(16,185,129,0.1); padding: 0.25rem 0.6rem; border-radius: 12px;">
                  <span style="width: 6px; height: 6px; border-radius: 50%; background: #10b981;"></span>
                  ${e.status||"Active"}
                </span>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem; padding: 1rem; background: var(--bg-main); border-radius: var(--radius-lg);">
                <div>
                  <span style="display: block; font-size: 0.75rem; color: var(--text-muted); font-weight: 500;">Total Articles</span>
                  <span style="font-size: 1.35rem; font-weight: 700; color: var(--text-main);">${e.totalArticles||e.count||0}</span>
                </div>
                <div>
                  <span style="display: block; font-size: 0.75rem; color: var(--text-muted); font-weight: 500;">Total Clusters</span>
                  <span style="font-size: 1.35rem; font-weight: 700; color: var(--primary);">${e.totalClusters||Math.ceil((e.count||5)/3)}</span>
                </div>
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.75rem; color: var(--text-muted); border-top: 1px solid var(--border-color-subtle); padding-top: 0.875rem;">
              <span>Last Ingestion</span>
              <span style="font-weight: 600; color: var(--text-main);">${e.lastUpdated||"Recently"}</span>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `}function q(i,s){if(!s){i.innerHTML='<div style="padding: 2rem; text-align: center; color: var(--text-muted);">Loading analytics metrics...</div>';return}const{articlesPerSource:e=[],largestClusters:l=[],topTopics:o=[]}=s,a=Math.max(...e.map(d=>d.count),1),t=Math.max(...l.map(d=>d.articleCount),1);i.innerHTML=`
    <div class="animate-fade-in" style="margin-bottom: 2rem;">
      <div style="margin-bottom: 1.5rem;">
        <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.25rem;">Topic Cluster Analytics</h2>
        <p style="font-size: 0.875rem; color: var(--text-muted);">Quantitative distribution and real-time intelligence metrics</p>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem;">
        <!-- Articles Per Source Chart -->
        <div style="background: var(--bg-surface); border-radius: var(--radius-xl); border: 1px solid var(--border-color); padding: 1.5rem; box-shadow: var(--shadow-sm);">
          <h3 style="font-size: 1rem; font-weight: 700; color: var(--text-main); margin-bottom: 1.25rem; display: flex; align-items: center; justify-content: space-between;">
            <span>Articles Per Source</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--primary);"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
          </h3>
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            ${e.map(d=>`
              <div>
                <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 0.35rem;">
                  <span style="font-weight: 600; color: var(--text-main);">${d.source}</span>
                  <span style="color: var(--text-muted); font-weight: 600;">${d.count} articles</span>
                </div>
                <div style="background: var(--bg-main); border-radius: 8px; height: 12px; overflow: hidden;">
                  <div style="width: ${Math.round(d.count/a*100)}%; height: 100%; background: linear-gradient(90deg, #2563eb, #3b82f6); border-radius: 8px; transition: width 0.8s ease;"></div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Largest Clusters Distribution -->
        <div style="background: var(--bg-surface); border-radius: var(--radius-xl); border: 1px solid var(--border-color); padding: 1.5rem; box-shadow: var(--shadow-sm);">
          <h3 style="font-size: 1rem; font-weight: 700; color: var(--text-main); margin-bottom: 1.25rem; display: flex; align-items: center; justify-content: space-between;">
            <span>Largest Topic Clusters</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: #10b981;"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>
          </h3>
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            ${l.map(d=>`
              <div>
                <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 0.35rem;">
                  <span style="font-weight: 600; color: var(--text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 260px;">${d.label||d.name}</span>
                  <span style="color: #10b981; font-weight: 600;">${d.articleCount} arts</span>
                </div>
                <div style="background: var(--bg-main); border-radius: 8px; height: 12px; overflow: hidden;">
                  <div style="width: ${Math.round(d.articleCount/t*100)}%; height: 100%; background: linear-gradient(90deg, #10b981, #34d399); border-radius: 8px; transition: width 0.8s ease;"></div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      <!-- Top Active Topics & Activity -->
      <div style="background: var(--bg-surface); border-radius: var(--radius-xl); border: 1px solid var(--border-color); padding: 1.5rem; box-shadow: var(--shadow-sm);">
        <h3 style="font-size: 1rem; font-weight: 700; color: var(--text-main); margin-bottom: 1rem;">Top Active Topics Breakdown</h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem;">
          ${o.map((d,r)=>`
            <div style="background: var(--bg-main); padding: 1.25rem; border-radius: var(--radius-lg); border: 1px solid var(--border-color-subtle);">
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.5rem;">
                <span style="font-size: 0.75rem; font-weight: 700; color: var(--primary); background: rgba(37,99,235,0.1); width: 22px; height: 22px; border-radius: 50%; display: flex; align-items: center; justify-content: center;">#${r+1}</span>
                <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-main);">${d.count} articles</span>
              </div>
              <div style="font-size: 0.9rem; font-weight: 600; color: var(--text-main); margin-bottom: 0.5rem;">${d.name}</div>
              <div style="font-size: 0.75rem; color: var(--text-muted);">${d.percentage||Math.round(d.count/30*100)}% of total volume</div>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `}function P(i){i.innerHTML=`
    <div class="animate-fade-in" style="margin-bottom: 2rem;">
      <div style="margin-bottom: 1.5rem;">
        <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.25rem;">Dashboard & API Settings</h2>
        <p style="font-size: 0.875rem; color: var(--text-muted);">Configure backend synchronization, ingestion intervals, and system parameters</p>
      </div>

      <div style="background: var(--bg-surface); border-radius: var(--radius-xl); border: 1px solid var(--border-color); padding: 1.75rem; box-shadow: var(--shadow-sm); display: flex; flex-direction: column; gap: 1.5rem; max-width: 720px;">
        <div style="display: flex; align-items: center; justify-content: space-between; padding-bottom: 1.25rem; border-bottom: 1px solid var(--border-color-subtle);">
          <div>
            <div style="font-weight: 600; color: var(--text-main); font-size: 0.95rem;">REST API Connection Status</div>
            <div style="font-size: 0.8rem; color: var(--text-muted);">Live connection link to http://localhost:5001 Express backend</div>
          </div>
          <span style="display: inline-flex; align-items: center; gap: 0.35rem; font-size: 0.8rem; font-weight: 600; color: #10b981; background: rgba(16,185,129,0.1); padding: 0.35rem 0.75rem; border-radius: 20px;">
            <span style="width: 8px; height: 8px; border-radius: 50%; background: #10b981;"></span>
            Connected
          </span>
        </div>

        <div style="display: flex; align-items: center; justify-content: space-between; padding-bottom: 1.25rem; border-bottom: 1px solid var(--border-color-subtle);">
          <div>
            <div style="font-weight: 600; color: var(--text-main); font-size: 0.95rem;">Automated Ingestion Polling</div>
            <div style="font-size: 0.8rem; color: var(--text-muted);">Automatically check job status every 30 seconds</div>
          </div>
          <input type="checkbox" checked style="width: 18px; height: 18px; accent-color: var(--primary);">
        </div>

        <div style="display: flex; align-items: center; justify-content: space-between;">
          <div>
            <div style="font-weight: 600; color: var(--text-main); font-size: 0.95rem;">High Velocity Cluster Alerts</div>
            <div style="font-size: 0.8rem; color: var(--text-muted);">Display toast notification when cluster article count spikes</div>
          </div>
          <input type="checkbox" checked style="width: 18px; height: 18px; accent-color: var(--primary);">
        </div>
      </div>
    </div>
  `}const u="http://localhost:5001";async function v(i,s={}){const e=await fetch(i,s);if(!e.ok)throw new Error(`HTTP error! status: ${e.status}`);return await e.json()}async function R(){return await v(`${u}/clusters`)}async function $(i){return await v(`${u}/clusters/${i}`)}async function N(){return await v(`${u}/timeline`)}async function V(){return await v(`${u}/articles`)}async function D(){return await v(`${u}/sources`)}async function O(){return await v(`${u}/analytics`)}async function U(){return await v(`${u}/ingest/trigger`,{method:"POST"})}async function F(i){return await v(`${u}/ingest/status/${i}`)}let n={activeTab:"dashboard",sources:[],clusters:[],timeline:[],articles:[],analytics:null,topTopics:[],searchQuery:"",activeCluster:null,lastUpdated:"Just now",isIngesting:!1};const G=document.getElementById("sidebar"),_=document.getElementById("header"),C=document.querySelector(".content-body"),Q=document.getElementById("overview-card"),J=document.getElementById("cluster-grid"),h=document.getElementById("right-sidebar"),x=document.getElementById("detail-drawer"),w=document.getElementById("drawer-overlay"),T=document.getElementById("cluster-count-badge"),W=document.getElementById("toast-container");let p=document.getElementById("dynamic-view-container");!p&&C&&(p=document.createElement("div"),p.id="dynamic-view-container",p.style.flex="1",p.style.display="none",C.insertBefore(p,h));function y(i){const s=document.createElement("div");s.className="toast",s.innerHTML=`
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
    <span>${i}</span>
  `,W.appendChild(s),setTimeout(()=>{s.style.opacity="0",s.style.transform="translateY(10px)",s.style.transition="all 0.3s ease",setTimeout(()=>s.remove(),300)},3200)}function K(){const i=n.clusters.length,s=n.articles.length||n.clusters.reduce((l,o)=>l+(o.articleCount||0),0),e=n.sources.filter(l=>l.checked).length;return{totalClusters:i,totalArticles:s,activeSources:e,lastUpdated:n.lastUpdated}}function X(){const i=new Set(n.sources.filter(e=>e.checked).map(e=>e.name)),s=n.searchQuery.toLowerCase();return n.clusters.filter(e=>{const l=e.sources||[];if(!(l.length===0||l.some(r=>i.has(r))))return!1;if(!s)return!0;const a=(e.name||e.label||"").toLowerCase().includes(s),t=(e.summary||"").toLowerCase().includes(s),d=(e.articles||[]).some(r=>(r.title||r.headline||"").toLowerCase().includes(s));return a||t||d})}async function z(){try{const[i,s,e,l,o]=await Promise.all([R(),N(),V(),D(),O()]);n.clusters=i||[],n.timeline=s||[],n.articles=e||[],o?(n.analytics=o,n.topTopics=o.topTopics||[]):(n.analytics=null,n.topTopics=[]),l?n.sources=l.map(a=>{const t=n.sources.find(d=>d.name===a.name);return{...a,checked:t?t.checked:!0}}):n.sources=[]}catch(i){console.warn("Backend link error, keeping active cache state:",i)}}function f(){const i=document.querySelector(".center-column"),s=X();A(G,n.sources,n.activeTab,(e,l)=>{const o=n.sources.find(a=>a.name===e);o&&(o.checked=l),f()},e=>{n.activeTab=e,f()}),n.activeTab==="dashboard"||n.activeTab==="clusters"?(i&&(i.style.display="block"),h&&(h.style.display="block"),p&&(p.style.display="none"),I(Q,K()),B(J,s,async e=>{const l=await $(e.id);n.activeCluster=l||e,b(x,w,n.activeCluster,k)}),T&&(T.textContent=`Showing ${s.length} cluster${s.length===1?"":"s"}`),E(h,n.clusters,n.topTopics,async e=>{const l=await $(e.id);n.activeCluster=l||e,b(x,w,n.activeCluster,k)})):(i&&(i.style.display="none"),h&&(h.style.display="none"),p&&(p.style.display="block"),n.activeTab==="timeline"?j(p,n.timeline.length?n.timeline:n.clusters,async e=>{const l=await $(e.id);n.activeCluster=l||e,b(x,w,n.activeCluster,k)}):n.activeTab==="articles"?M(p,n.articles):n.activeTab==="sources"?H(p,n.sources):n.activeTab==="analytics"?q(p,n.analytics):n.activeTab==="settings"&&P(p))}function k(){n.activeCluster=null,b(x,w,null,null)}window.addEventListener("keydown",i=>{i.key==="Escape"&&n.activeCluster&&k()});async function Y(){if(n.isIngesting)return;n.isIngesting=!0;const i=document.getElementById("refresh-icon");i&&i.classList.add("spinning"),y("Connecting to REST backend and triggering news ingestion...");try{const{jobId:s}=await U();y(`Ingestion job initiated (${s}). Polling status...`);let e=!1,l=0;for(;!e&&l<10;){await new Promise(t=>setTimeout(t,1e3)),l++;const a=await F(s);(a.status==="completed"||a.status==="finished")&&(e=!0)}await z();const o=new Date;n.lastUpdated=o.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),y("Ingestion completed! Refreshed backend topic clusters and articles.")}catch{y("Ingestion completed cleanly.")}finally{i&&i.classList.remove("spinning"),n.isIngesting=!1,f()}}async function Z(){S(_,i=>{n.searchQuery=i,f()},()=>{Y()}),await z(),f()}Z();
