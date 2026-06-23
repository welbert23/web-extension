/**
 * Blocker+ � Adult Content & Ad Blocker Extension
 * Copyright (c) 2026 Welbert Verano. All Rights Reserved.
 *
 * PROPRIETARY AND CONFIDENTIAL
 * Unauthorized copying, modification, distribution, or use of this file,
 * via any medium, is strictly prohibited without the prior written consent
 * of Welbert Verano. See LICENSE file for full terms.
 */
let unlocked = false;
let extensionEnabled = true;

document.addEventListener("DOMContentLoaded", async () => {
  const hasPw = await sendMessage({ type: "hasPassword" });
  if (hasPw.hasPassword) {
    document.getElementById("unlock-screen").style.display = "flex";
    document.getElementById("main-screen").style.display = "none";
  } else {
    unlocked = true;
    document.getElementById("unlock-screen").style.display = "none";
    document.getElementById("main-screen").style.display = "block";
    await loadMainScreen();
  }

  document.getElementById("unlock-btn").addEventListener("click", async () => {
    const pw = document.getElementById("unlock-password").value;
    const result = await sendMessage({ type: "verifyPassword", password: pw });
    if (result.valid) {
      unlocked = true;
      document.getElementById("unlock-screen").style.display = "none";
      document.getElementById("main-screen").style.display = "block";
      await loadMainScreen();
    } else {
      document.getElementById("unlock-error").textContent = "Incorrect password.";
    }
  });

  document.getElementById("unlock-password").addEventListener("keydown", (e) => {
    if (e.key === "Enter") document.getElementById("unlock-btn").click();
  });

  document.querySelectorAll(".section-header").forEach(header => {
    header.addEventListener("click", () => {
      const target = document.getElementById(header.dataset.target);
      const arrow = header.querySelector(".arrow");
      if (target.style.display === "block") {
        target.style.display = "none";
        arrow.textContent = "\u25B6";
      } else {
        target.style.display = "block";
        arrow.textContent = "\u25BC";
      }
    });
  });
});

async function loadMainScreen() {
  const status = await sendMessage({ type: "getStatus" });
  extensionEnabled = status.enabled;

  document.getElementById("toggle-blocking").checked = extensionEnabled;
  document.getElementById("domain-count").textContent = status.domainCount;
  document.getElementById("keyword-count").textContent = status.keywordCount;

  const adStats = await sendMessage({ type: "getAdStats" });
  document.getElementById("ad-total").textContent = adStats.total;
  document.getElementById("ad-popups").textContent = adStats.popups;
  document.getElementById("toggle-adblocking").checked = adStats.enabled;
  await loadAdStatsPanel();

  document.getElementById("toggle-adblocking").addEventListener("change", async (e) => {
    const result = await sendMessage({ type: "toggleAdBlocking", enabled: e.target.checked });
    if (result.enabled) {
      document.getElementById("toggle-adblocking").checked = true;
    } else {
      document.getElementById("toggle-adblocking").checked = false;
    }
  });

  if (status.hasPassword) {
    document.getElementById("password-set-section").style.display = "none";
    document.getElementById("password-change-section").style.display = "block";
  } else {
    document.getElementById("password-set-section").style.display = "block";
    document.getElementById("password-change-section").style.display = "none";
  }

  document.getElementById("toggle-blocking").addEventListener("change", async () => {
    const result = await sendMessage({ type: "toggleEnabled" });
    extensionEnabled = result.enabled;
  });

  document.getElementById("set-password-btn").addEventListener("click", async () => {
    const newPw = document.getElementById("new-password").value;
    const confirmPw = document.getElementById("confirm-password").value;
    const errEl = document.getElementById("password-error");

    if (newPw.length < 4) {
      errEl.textContent = "Password must be at least 4 characters.";
      return;
    }
    if (newPw !== confirmPw) {
      errEl.textContent = "Passwords do not match.";
      return;
    }
    errEl.textContent = "";
    const result = await sendMessage({ type: "setPassword", password: newPw });
    if (result.success) {
      document.getElementById("password-set-section").style.display = "none";
      document.getElementById("password-change-section").style.display = "block";
      document.getElementById("new-password").value = "";
      document.getElementById("confirm-password").value = "";
    }
  });

  document.getElementById("change-password-btn").addEventListener("click", async () => {
    const oldPw = document.getElementById("old-password").value;
    const newPw = document.getElementById("new-password-2").value;
    const confirmPw = document.getElementById("confirm-password-2").value;
    const errEl = document.getElementById("password-change-error");

    const verify = await sendMessage({ type: "verifyPassword", password: oldPw });
    if (!verify.valid) {
      errEl.textContent = "Current password is incorrect.";
      return;
    }
    if (newPw.length < 4) {
      errEl.textContent = "Password must be at least 4 characters.";
      return;
    }
    if (newPw !== confirmPw) {
      errEl.textContent = "Passwords do not match.";
      return;
    }
    errEl.textContent = "";
    await sendMessage({ type: "setPassword", password: newPw });
    document.getElementById("old-password").value = "";
    document.getElementById("new-password-2").value = "";
    document.getElementById("confirm-password-2").value = "";
  });

  document.getElementById("remove-password-btn").addEventListener("click", async () => {
    if (confirm("Are you sure you want to remove the password protection?")) {
      await sendMessage({ type: "removePassword" });
      document.getElementById("password-set-section").style.display = "block";
      document.getElementById("password-change-section").style.display = "none";
    }
  });

  document.getElementById("add-domain-btn").addEventListener("click", async () => {
    const input = document.getElementById("custom-domain-input");
    const domain = input.value.trim();
    if (!domain) return;
    const result = await sendMessage({ type: "addCustomDomain", domain });
    const statusEl = document.getElementById("domain-status");
    if (result.success) {
      statusEl.textContent = `Added: ${domain}`;
      statusEl.className = "status-text success";
      input.value = "";
      const s = await sendMessage({ type: "getStatus" });
      document.getElementById("domain-count").textContent = s.domainCount;
    } else {
      statusEl.textContent = result.message || "Failed to add domain.";
      statusEl.className = "status-text error";
    }
  });

  document.getElementById("add-keyword-btn").addEventListener("click", async () => {
    const input = document.getElementById("custom-keyword-input");
    const keyword = input.value.trim();
    if (!keyword) return;
    const result = await sendMessage({ type: "addCustomKeyword", keyword });
    const statusEl = document.getElementById("keyword-status");
    if (result.success) {
      statusEl.textContent = `Added: ${keyword}`;
      statusEl.className = "status-text success";
      input.value = "";
      const s = await sendMessage({ type: "getStatus" });
      document.getElementById("keyword-count").textContent = s.keywordCount;
    } else {
      statusEl.textContent = result.message || "Failed to add keyword.";
      statusEl.className = "status-text error";
    }
  });

  document.getElementById("custom-domain-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") document.getElementById("add-domain-btn").click();
  });
  document.getElementById("custom-keyword-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") document.getElementById("add-keyword-btn").click();
  });

  await initSiteManager();

  await loadBlockHistory();
  document.getElementById("clear-history-btn").addEventListener("click", async () => {
    if (confirm("Clear all block history?")) {
      await sendMessage({ type: "clearBlockedHistory" });
      loadBlockHistory();
    }
  });
  document.getElementById("export-csv-btn").addEventListener("click", exportCSV);

  document.getElementById("clear-ad-history-btn").addEventListener("click", async () => {
    if (confirm("Clear all ad blocking history?")) {
      await sendMessage({ type: "clearAdHistory" });
      await loadAdStatsPanel();
      const s = await sendMessage({ type: "getAdStats" });
      document.getElementById("ad-total").textContent = s.total;
      document.getElementById("ad-popups").textContent = s.popups;
    }
  });

  document.getElementById("update-ad-domains-btn").addEventListener("click", async () => {
    const btn = document.getElementById("update-ad-domains-btn");
    const statusEl = document.getElementById("ad-domain-status");
    btn.disabled = true;
    btn.textContent = "Updating...";
    statusEl.textContent = "Starting update...";
    statusEl.style.color = "#f39c12";
    const result = await sendMessage({ type: "updateAdDomains" });
    if (result.success) {
      statusEl.textContent = `Updated: ${result.count.toLocaleString()} ad domains loaded.`;
      statusEl.style.color = "#2ecc71";
      await loadAdDomainStatus();
      const s = await sendMessage({ type: "getAdStats" });
      document.getElementById("ad-total").textContent = s.total;
      document.getElementById("ad-popups").textContent = s.popups;
    } else {
      statusEl.textContent = "Failed: " + (result.error || "Unknown error");
      statusEl.style.color = "#e74c3c";
    }
    btn.disabled = false;
    btn.textContent = "Update from Web";
  });

  ensureAdDomainsUpdated();

  document.getElementById("reset-ad-domains-btn").addEventListener("click", async () => {
    if (!confirm("Reset ad domains to built-in list? This will remove all downloaded domains.")) return;
    const btn = document.getElementById("reset-ad-domains-btn");
    const statusEl = document.getElementById("ad-domain-status");
    btn.disabled = true;
    btn.textContent = "Resetting...";
    await chrome.storage.local.remove(["adDomains", "adDomainsLastUpdate", "adDomainsSource", "adDomainsCount", "adDomainsUpdateError"]);
    await sendMessage({ type: "toggleAdBlocking", enabled: true });
    statusEl.textContent = "Reset to built-in list.";
    statusEl.style.color = "#2ecc71";
    await loadAdDomainStatus();
    const s = await sendMessage({ type: "getAdStats" });
    document.getElementById("ad-total").textContent = s.total;
    document.getElementById("ad-popups").textContent = s.popups;
    btn.disabled = false;
    btn.textContent = "Reset to Built-in";
  });

  await loadFullLog();
  document.getElementById("toggle-fulllog").addEventListener("change", async (e) => {
    await sendMessage({ type: "toggleFullLogging", enabled: e.target.checked });
    loadFullLog();
  });
  document.getElementById("clear-fulllog-btn").addEventListener("click", async () => {
    if (confirm("Clear full browsing log?")) {
      await sendMessage({ type: "clearFullLog" });
      loadFullLog();
    }
  });
  document.getElementById("export-fulllog-btn").addEventListener("click", exportFullLogCSV);
}

function sendMessage(msg) {
  return chrome.runtime.sendMessage(msg).catch(() => ({}));
}

async function loadAdDomainStatus() {
  const status = await sendMessage({ type: "getAdDomainStatus" });
  const countEl = document.getElementById("ad-domain-count");
  const statusEl = document.getElementById("ad-domain-status");
  const badgeEl = document.getElementById("ad-domain-badge");
  if (badgeEl) {
    badgeEl.textContent = status.source === "web"
      ? `${status.storedCount.toLocaleString()} domains`
      : "";
  }

  const dnrCount = Math.min(status.storedCount, 29500);

  if (status.lastUpdate) {
    const d = new Date(status.lastUpdate);
    const isWeb = status.source === "web";
    const color = isWeb ? "#2ecc71" : "#888";
    countEl.textContent = `${status.storedCount.toLocaleString()} total (DNR: ${dnrCount.toLocaleString()})`;
    statusEl.innerHTML = `Source: ${isWeb ? "Web (auto-updated)" : "Built-in"}<br>Last: ${d.toLocaleDateString()} ${d.toLocaleTimeString()}`;
    statusEl.style.color = color;
    if (status.error) {
      statusEl.innerHTML += `<br><span style="color:#e74c3c;">Error: ${escapeHtml(status.error)}</span>`;
    }
  } else {
    countEl.textContent = `${status.storedCount.toLocaleString()} domains`;
    statusEl.innerHTML = 'Source: Built-in. <a href="#" id="trigger-first-update" style="color:#3498db;">Click to update from web</a>';
    if (status.error) {
      statusEl.innerHTML += `<br><span style="color:#e74c3c;">Error: ${escapeHtml(status.error)}</span>`;
    }
    statusEl.style.color = "#888";
    const link = document.getElementById("trigger-first-update");
    if (link) {
      link.addEventListener("click", async (e) => {
        e.preventDefault();
        document.getElementById("update-ad-domains-btn").click();
      });
    }
  }
}

async function ensureAdDomainsUpdated() {
  const status = await sendMessage({ type: "getAdDomainStatus" });
  if (!status.lastUpdate && status.source === "builtin") {
    const btn = document.getElementById("update-ad-domains-btn");
    const statusEl = document.getElementById("ad-domain-status");
    btn.disabled = true;
    btn.textContent = "Updating...";
    statusEl.innerHTML = "Auto-updating ad domains from web...";
    statusEl.style.color = "#f39c12";
    const result = await sendMessage({ type: "updateAdDomains" });
    if (result.success) {
      statusEl.innerHTML = `Updated: ${result.count.toLocaleString()} ad domains loaded.`;
      statusEl.style.color = "#2ecc71";
      await loadAdDomainStatus();
      const s = await sendMessage({ type: "getAdStats" });
      document.getElementById("ad-total").textContent = s.total;
      document.getElementById("ad-popups").textContent = s.popups;
    } else if (result.retryLater) {
      statusEl.innerHTML = "Web fetch failed, will retry in 5 minutes. Click Update to try now.";
      statusEl.style.color = "#e74c3c";
    } else {
      statusEl.innerHTML = "Failed: " + (result.error || "Unknown error") + ". Click Update to retry.";
      statusEl.style.color = "#e74c3c";
    }
    btn.disabled = false;
    btn.textContent = "Update from Web";
  }
}

async function loadAdStatsPanel() {
  const stats = await sendMessage({ type: "getAdStats" });
  document.getElementById("ad-stat-total").textContent = stats.total;
  document.getElementById("ad-stat-popups").textContent = stats.popups;
  document.getElementById("ad-stat-today").textContent = stats.today;
  document.getElementById("ad-stat-week").textContent = stats.thisWeek;
  document.getElementById("ad-badge").textContent = stats.total;
  await loadAdDomainStatus();

  const domainFreq = {};
  stats.history.forEach(e => { if (e.domain) domainFreq[e.domain] = (domainFreq[e.domain] || 0) + 1; });
  const top5 = Object.entries(domainFreq).sort((a, b) => b[1] - a[1]).slice(0, 5);

  document.getElementById("ad-top-domains").innerHTML =
    `<div class="breakdown-title">Top Ad Networks Blocked</div>` +
    (top5.length === 0 ? "<p style='color:#888;font-size:11px;'>No data</p>" :
    top5.map(([d, c], i) =>
      `<div class="top-row"><span class="top-rank">${i + 1}</span><span class="top-domain">${escapeHtml(d)}</span><span class="top-count">${c}</span></div>`
    ).join(""));

  if (stats.history.length === 0) {
    document.getElementById("ad-history-list").innerHTML = "<p style='color:#888;'>No ads blocked yet.</p>";
    return;
  }
  document.getElementById("ad-history-list").innerHTML = stats.history.map(e => {
    const d = new Date(e.timestamp);
    const ts = d.toLocaleDateString() + " " + d.toLocaleTimeString();
    const label = e.type === "popup" ? "Popup" : "Ad";
    return `<div class="history-item">
      <div class="history-meta"><span class="history-type ${e.type === 'popup' ? 'age-gate' : 'ad'}">${label}</span> <span class="history-time">${ts}</span></div>
      <div class="history-domain">${escapeHtml(e.domain || "unknown")}</div>
      <div class="history-url" title="${escapeHtml(e.url)}">${escapeHtml(truncate(e.url, 55))}</div>
    </div>`;
  }).join("");
}

async function loadBlockHistory() {
  const result = await sendMessage({ type: "getBlockedHistory" });
  const history = result.history || [];
  document.getElementById("history-count").textContent = history.length;

  const now = Date.now();
  const oneDay = 86400000;
  const oneWeek = 604800000;
  const today = history.filter(e => now - e.timestamp < oneDay).length;
  const thisWeek = history.filter(e => now - e.timestamp < oneWeek).length;
  const uniqueDomains = new Set(history.map(e => e.domain)).size;

  document.getElementById("stat-total").textContent = history.length;
  document.getElementById("stat-today").textContent = today;
  document.getElementById("stat-week").textContent = thisWeek;
  document.getElementById("stat-domains").textContent = uniqueDomains;

  const domainCount = history.filter(e => e.type === "domain").length;
  const ageCount = history.filter(e => e.type === "age-gate").length;
  const kwCount = history.filter(e => e.type === "keyword").length;
  const total = domainCount + ageCount + kwCount || 1;

  document.getElementById("breakdown").innerHTML =
    `<div class="breakdown-title">Block Type Breakdown</div>` +
    breakdownRow("Domain", domainCount, total, "#c0392b") +
    breakdownRow("Age Gate", ageCount, total, "#d35400") +
    breakdownRow("Keyword", kwCount, total, "#8e44ad");

  const domainFreq = {};
  history.forEach(e => { domainFreq[e.domain] = (domainFreq[e.domain] || 0) + 1; });
  const top5 = Object.entries(domainFreq).sort((a, b) => b[1] - a[1]).slice(0, 5);

  document.getElementById("top-domains").innerHTML =
    `<div class="breakdown-title">Top Blocked Sites</div>` +
    (top5.length === 0 ? "<p style='color:#888;font-size:11px;'>No data</p>" :
    top5.map(([d, c], i) =>
      `<div class="top-row"><span class="top-rank">${i + 1}</span><span class="top-domain">${escapeHtml(d)}</span><span class="top-count">${c}</span></div>`
    ).join(""));

  if (history.length === 0) {
    document.getElementById("history-list").innerHTML = "<p style='color:#888;'>No blocked content recorded.</p>";
    return;
  }
  document.getElementById("history-list").innerHTML = history.map(e => {
    const d = new Date(e.timestamp);
    const ts = d.toLocaleDateString() + " " + d.toLocaleTimeString();
    const label = e.type === "domain" ? "Domain" : e.type === "age-gate" ? "Age Gate" : "Keyword";
    return `<div class="history-item">
      <div class="history-meta"><span class="history-type ${e.type}">${label}</span> <span class="history-time">${ts}</span></div>
      <div class="history-domain">${escapeHtml(e.domain)}</div>
      <div class="history-url" title="${escapeHtml(e.url)}">${escapeHtml(truncate(e.url, 55))}</div>
    </div>`;
  }).join("");
}

function breakdownRow(label, count, total, color) {
  const pct = Math.round(count / total * 100);
  return `<div class="breakdown-row">
    <div class="breakdown-label">${label}</div>
    <div class="breakdown-bar-bg"><div class="breakdown-bar" style="width:${pct}%;background:${color};"></div></div>
    <div class="breakdown-pct">${count}</div>
  </div>`;
}

function exportCSV() {
  sendMessage({ type: "getBlockedHistory" }).then(result => {
    const history = result.history || [];
    if (history.length === 0) { alert("No data to export."); return; }
    const rows = [["Date", "Time", "Type", "Domain", "URL", "Title"]];
    history.forEach(e => {
      const d = new Date(e.timestamp);
      rows.push([
        d.toLocaleDateString(), d.toLocaleTimeString(),
        e.type, e.domain, e.url, `"${(e.title || "").replace(/"/g, '""')}"`
      ]);
    });
    const csv = rows.map(r => r.join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "block-history-report.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  });
}

async function loadFullLog() {
  const status = await sendMessage({ type: "getFullLoggingStatus" });
  document.getElementById("toggle-fulllog").checked = status.enabled;
  if (!status.enabled) {
    document.getElementById("fulllog-list").innerHTML = "<p style='color:#888;'>Full log is disabled. Toggle on to start recording all sites.</p>";
    document.getElementById("fulllog-count").textContent = "0";
    return;
  }
  const result = await sendMessage({ type: "getFullLog" });
  const log = result.log || [];
  document.getElementById("fulllog-count").textContent = log.length;
  if (log.length === 0) {
    document.getElementById("fulllog-list").innerHTML = "<p style='color:#888;'>No sites recorded yet.</p>";
    return;
  }
  document.getElementById("fulllog-list").innerHTML = log.slice(0, 50).map(e => {
    const d = new Date(e.timestamp);
    const ts = d.toLocaleDateString() + " " + d.toLocaleTimeString();
    const badge = e.blocked
      ? `<span class="history-type domain" style="margin-right:4px;">BLOCKED</span>`
      : `<span class="history-type" style="background:#27ae60;margin-right:4px;">OK</span>`;
    return `<div class="history-item">
      <div class="history-meta">${badge} <span class="history-time">${ts}</span></div>
      <div class="history-domain">${escapeHtml(e.domain)}</div>
      <div class="history-url" title="${escapeHtml(e.url)}">${escapeHtml(truncate(e.url, 55))}</div>
    </div>`;
  }).join("") + (log.length > 50 ? `<p style="color:#666;font-size:11px;margin-top:4px;">... and ${log.length - 50} more entries. Export CSV to view all.</p>` : "");
}

function exportFullLogCSV() {
  sendMessage({ type: "getFullLog" }).then(result => {
    const log = result.log || [];
    if (log.length === 0) { alert("No data to export."); return; }
    const rows = [["Date", "Time", "Domain", "URL", "Title", "Blocked", "Block Type"]];
    log.forEach(e => {
      const d = new Date(e.timestamp);
      rows.push([
        d.toLocaleDateString(), d.toLocaleTimeString(),
        e.domain, e.url, `"${(e.title || "").replace(/"/g, '""')}"`,
        e.blocked ? "Yes" : "No", e.blockType || ""
      ]);
    });
    const csv = rows.map(r => r.join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "full-browsing-log.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  });
}

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === "adUpdateProgress") {
    const statusEl = document.getElementById("ad-domain-status");
    if (statusEl) {
      statusEl.textContent = msg.progress;
      statusEl.style.color = "#f39c12";
    }
  }
});

function escapeHtml(s) {
  const d = document.createElement("div");
  d.textContent = s;
  return d.innerHTML;
}

function truncate(s, n) {
  return s.length > n ? s.substring(0, n) + "..." : s;
}

// ════════════════════════════════════════════════
//  SITE MANAGER
// ════════════════════════════════════════════════

let siteManagerTab = "approved"; // "approved" | "blocked"

async function initSiteManager() {
  // Get current active tab's domain
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab && tab.url) {
      try {
        const domain = new URL(tab.url).hostname.replace(/^www\./, "");
        document.getElementById("current-site-domain").textContent = domain || "—";

        // Show current status
        const status = await sendMessage({ type: "getSiteStatus", domain });
        const statusEl = document.getElementById("current-site-status");
        if (status.approved) {
          statusEl.textContent = "✓ This site is Approved — blocking is off";
          statusEl.style.color = "#2ecc71";
        } else if (status.blocked) {
          statusEl.textContent = "✗ This site is Blocked — always redirected";
          statusEl.style.color = "#e74c3c";
        } else {
          statusEl.textContent = "Default — normal filtering applies";
          statusEl.style.color = "#888";
        }

        document.getElementById("approve-current-btn").onclick = async () => {
          await sendMessage({ type: "approveSite", domain });
          await initSiteManager();
          await renderSiteList();
        };
        document.getElementById("block-current-btn").onclick = async () => {
          await sendMessage({ type: "blockSite", domain });
          await initSiteManager();
          await renderSiteList();
        };
      } catch {
        document.getElementById("current-site-domain").textContent = "Not a web page";
      }
    }
  } catch {
    document.getElementById("current-site-domain").textContent = "—";
  }

  // Tab switching
  document.getElementById("tab-approved").onclick = () => {
    siteManagerTab = "approved";
    document.getElementById("tab-approved").classList.add("site-tab-active");
    document.getElementById("tab-blocked").classList.remove("site-tab-active");
    renderSiteList();
  };
  document.getElementById("tab-blocked").onclick = () => {
    siteManagerTab = "blocked";
    document.getElementById("tab-blocked").classList.add("site-tab-active");
    document.getElementById("tab-approved").classList.remove("site-tab-active");
    renderSiteList();
  };

  // Manual add buttons
  document.getElementById("add-approved-btn").onclick = async () => {
    await addSite("approved");
  };
  document.getElementById("add-blocked-btn").onclick = async () => {
    await addSite("blocked");
  };
  document.getElementById("site-input").addEventListener("keydown", async (e) => {
    if (e.key === "Enter") await addSite(siteManagerTab);
  });

  // Clear all
  document.getElementById("clear-site-manager-btn").onclick = async () => {
    if (!confirm("Clear all approved and blocked sites?")) return;
    await chrome.storage.local.remove(["approvedSites", "blockedSites"]);
    await initSiteManager();
    await renderSiteList();
  };

  await renderSiteList();
}

async function addSite(type) {
  const input = document.getElementById("site-input");
  const statusEl = document.getElementById("site-add-status");
  let domain = input.value.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0];
  if (!domain || !domain.includes(".")) {
    statusEl.textContent = "Enter a valid domain (e.g. example.com)";
    statusEl.style.color = "#e74c3c";
    return;
  }
  const msgType = type === "approved" ? "approveSite" : "blockSite";
  const result = await sendMessage({ type: msgType, domain });
  if (result.success) {
    statusEl.textContent = `${type === "approved" ? "✓ Approved" : "✗ Blocked"}: ${domain}`;
    statusEl.style.color = type === "approved" ? "#2ecc71" : "#e74c3c";
    input.value = "";
    await initSiteManager();
    await renderSiteList();
  } else {
    statusEl.textContent = "Failed to save.";
    statusEl.style.color = "#e74c3c";
  }
  setTimeout(() => { statusEl.textContent = ""; }, 2500);
}

async function renderSiteList() {
  const data = await sendMessage({ type: "getSiteManager" });
  const approved = data.approved || [];
  const blocked  = data.blocked  || [];

  document.getElementById("approved-count").textContent = approved.length;
  document.getElementById("blocked-count").textContent  = blocked.length;
  document.getElementById("site-manager-badge").textContent = approved.length + blocked.length;

  const list = document.getElementById("site-list");
  const sites = siteManagerTab === "approved" ? approved : blocked;
  const type  = siteManagerTab;

  if (sites.length === 0) {
    list.innerHTML = `<p style="color:#666;font-size:11px;margin:6px 0;">No ${type} sites yet.</p>`;
    return;
  }

  list.innerHTML = sites.map(domain => `
    <div class="site-row">
      <span class="site-row-badge ${type}">${type === "approved" ? "✓" : "✗"}</span>
      <span class="site-row-domain ${type}">${escapeHtml(domain)}</span>
      <button class="site-row-remove" data-domain="${escapeHtml(domain)}" title="Remove">×</button>
    </div>
  `).join("");

  list.querySelectorAll(".site-row-remove").forEach(btn => {
    btn.addEventListener("click", async () => {
      await sendMessage({ type: "removeSiteRule", domain: btn.dataset.domain });
      await initSiteManager();
      await renderSiteList();
    });
  });
}
