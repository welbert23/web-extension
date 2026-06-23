/**
 * Blocker+ � Adult Content & Ad Blocker Extension
 * Copyright (c) 2026 Welbert Verano. All Rights Reserved.
 *
 * PROPRIETARY AND CONFIDENTIAL
 * Unauthorized copying, modification, distribution, or use of this file,
 * via any medium, is strictly prohibited without the prior written consent
 * of Welbert Verano. See LICENSE file for full terms.
 */
const AD_SELECTORS = [
  // ── Generic ad IDs (specific enough, safe) ──
  '[id*="google_ads"]', '[id*="google-ad"]', '[id*="ad-slot"]', '[id*="ad-unit"]',
  '[id*="ad-container"]', '[id*="ad-wrapper"]', '[id*="ad-box"]', '[id*="ad-banner"]',
  '[id*="ad-frame"]', '[id*="ad-place"]', '[id*="ad-wrap"]', '[id*="ad-area"]',
  '[id*="adsense"]', '[id*="advert"]', '[id*="adword"]',

  // ── Generic ad classes (specific prefix/suffix only, avoid broad matches) ──
  '[class*="adsbygoogle"]', '[class*="ad-slot"]', '[class*="ad-unit"]',
  '[class*="ad-container"]', '[class*="ad-wrapper"]', '[class*="ad-box"]',
  '[class*="ad-banner"]', '[class*="ad-frame"]', '[class*="ad-place"]',
  '[class*="ad-wrap"]', '[class*="ad-area"]', '[class*="ad-label"]',
  '[class*="advertisement"]',
  '[class*="ad-holder"]',
  '[class*="adsense"]', '[class*="adword"]',
  '[class*="sticky-ad"]', '[class*="floating-ad"]', '[class*="popup-ad"]',
  '[class*="popunder"]', '[class*="overlay-ad"]', '[class*="modal-ad"]',
  '[class*="interstitial"]',
  'ins.adsbygoogle', 'ins.adsbygoogle-noablate',

  // ── Specific class names only (no wildcards on short words) ──
  '.adsbox', '.adbox', '.advert', '.advertisement',
  '.popunder',
  '#ad', '#ads', '#Ad', '#AdSense', '#ad-wrapper', '#ad-container',
  '#ad-banner', '#ad-box', '#ad-frame', '#ad-leaderboard', '#ad-sky',
  '#ad-skyscraper', '#ad-sidebar',
  '#ad-content', '#ad-txt', '#ad-text', '#ad-area',
  '#masthead-ad', '#player-ads', '#top-ad',

  // ── Data attributes ──
  '[data-ad-slot]', '[data-ad-unit]', '[data-ad-type]',
  '[data-ad-size]', '[data-ad-width]',
  '[data-ad-height]', '[data-ad-format]', '[data-ad-client]',

  // ── YouTube — specific custom elements only (safe, not broad) ──
  'ytd-ad-slot-renderer',
  'ytd-in-feed-ad-layout-renderer',
  'ytd-promoted-sparkles-web-renderer',
  'ytd-promoted-video-renderer',
  'ytd-display-ad-renderer',
  'ytd-action-companion-ad-renderer',
  'ytd-compact-promoted-item-renderer',
  'ytd-compact-promoted-video-renderer',
  'ytd-rich-item-renderer:has(ytd-ad-slot-renderer)',
  'ytd-promoted-sparkles-text-search-renderer',
  'ytd-shelf-renderer:has(ytd-promoted-video-renderer)',
  '.ytd-display-ad-renderer',

  // ── YouTube player ad overlays ──
  '.ytp-ad-module',
  '.ytp-ad-player-overlay',
  '.ytp-ad-player-overlay-instream-info',
  '.ytp-ad-image-overlay',
  '.ytp-ad-text-overlay',
  '.video-ads.ytp-ad-module',
  '.ytp-ad-progress',
  '.ytp-ad-progress-list',
  '.ytp-ad-skip-button',
  '.ytp-ad-action-interstitial',
  '.ytp-ad-action-interstitial-background-container',
  '.ytp-ad-overlay-container',
  '.ytp-ad-overlay-image',
  '.ytp-ad-persistent-progress-bar-container',
  '.ytp-ad-survey-interstitial',
  '.ytp-ad-visit-advertiser-button',
  '.ytp-ad-button-icon',
  '.ytp-ad-simple-ad-badge',
  '.ytp-ad-duration-remaining',

  // ── YouTube Music ──
  'ytmusic-mealbar-promo-renderer',
  'ytmusic-banner-ad-renderer',
  'ytmusic-statement-banner-renderer',

  // ── Facebook / Meta ──
  '[data-pagelet="RightRail"]',
  '[data-pagelet*="ad"]', '[data-pagelet*="Ad"]',
  '[aria-label="Sponsored"]', '[aria-label="Sponsorisé"]',
  'div[data-testid="ad_wrapper"]',
  'aside[aria-label*="Sponsored"]',

  // ── X / Twitter ──
  'article:has([data-testid="placementTracking"])',
  'div[data-testid="placementTracking"]',
  'div[class*="promoted-tweet"]',
  '[data-ad-id]',

  // ── TikTok ──
  'div[class*="DivAdContainer"]',
  'div[class*="eCommerceVideoAd"]',

  // ── Generic aria ──
  '[aria-label="Advertisement"]',
  '[aria-label="Skip ad"]',
  '[aria-label="Close ad"]',

  // ── iframes / images from ad networks ──
  'div[style*="z-index: 9999"]:has(iframe[src*="doubleclick"])',
  'iframe[src*="doubleclick"]', 'iframe[src*="googlesyndication"]',
  'iframe[src*="googleadservices"]',
  'iframe[src*="/ads/"]', 'iframe[src*="/ad/"]',
  'iframe[src*="adserver"]', 'iframe[id*="google_ads"]',
  'img[src*="doubleclick"]',
  'img[src*="adservice"]'
];

// ── Platform-specific CSS rules injected directly into pages ──
const PLATFORM_AD_CSS = {
  // Facebook
  "facebook.com": `
    /* Sponsored posts in feed */
    div[data-pagelet*="FeedUnit"]:has(a[href*="facebook.com/ads"]) { display:none!important; }
    /* Right-side ad rail */
    div[data-pagelet="RightRail"] { display:none!important; }
    /* Sponsored badge posts */
    div[aria-label="Sponsored"],
    span[aria-label="Sponsored"] { display:none!important; }
    /* Generic ad wrappers */
    div[data-testid="ad_wrapper"] { display:none!important; }
    /* Marketplace promotions */
    div[class*="x1yztbdb"]:has(a[href*="/ads/"]) { display:none!important; }
  `,
  // Instagram
  "instagram.com": `
    /* Sponsored posts in feed — JS scanner handles text detection */
    /* Reels ads */
    div[class*="_aatk"] { display:none!important; }
    /* Stories ads */
    div[class*="x1qjc9v5"]:has([aria-label*="Sponsored"]) { display:none!important; }
  `,
  // X / Twitter
  "twitter.com": `
    /* Promoted tweets */
    article:has([data-testid="placementTracking"]) { display:none!important; }
    div[data-testid="placementTracking"] { display:none!important; }
    /* Promoted trends */
    div[data-testid="trend"]:has(span[dir="ltr"]:last-child) { }
  `,
  "x.com": `
    article:has([data-testid="placementTracking"]) { display:none!important; }
    div[data-testid="placementTracking"] { display:none!important; }
  `,
  // YouTube
  "youtube.com": `
    ytd-ad-slot-renderer,
    ytd-in-feed-ad-layout-renderer,
    ytd-promoted-sparkles-web-renderer,
    ytd-promoted-video-renderer,
    ytd-display-ad-renderer,
    ytd-action-companion-ad-renderer,
    ytd-compact-promoted-item-renderer,
    ytd-compact-promoted-video-renderer,
    ytd-promoted-sparkles-text-search-renderer,
    #masthead-ad, #player-ads, #top-ad,
    .video-ads.ytp-ad-module,
    .ytp-ad-player-overlay-instream-info,
    .ytp-ad-overlay-container,
    .ytp-ad-image-overlay,
    .ytp-ad-text-overlay,
    .ytp-ad-progress,
    .ytp-ad-action-interstitial,
    .ytp-ad-persistent-progress-bar-container,
    .ytp-ad-simple-ad-badge,
    .ytp-ad-duration-remaining,
    .ytp-ad-visit-advertiser-button { display:none!important; }
    /* Keep skip button visible so JS can click it */
    .ytp-ad-skip-button,
    .ytp-ad-skip-button-modern,
    .ytp-ad-skip-button-container { display:flex!important; opacity:0!important; pointer-events:auto!important; }
  `,
  // YouTube Music
  "music.youtube.com": `
    ytmusic-mealbar-promo-renderer,
    ytmusic-banner-ad-renderer,
    ytmusic-statement-banner-renderer,
    ytmusic-popup-container { display:none!important; }
  `,
  // TikTok
  "tiktok.com": `
    div[class*="DivAdContainer"] { display:none!important; }
    div[class*="eCommerceVideoAd"] { display:none!important; }
    a[data-e2e*="ad-content"] { display:none!important; }
    div[class*="SparkAdLabel"] { display:none!important; }
  `,
  // Twitch
  "twitch.tv": `
    /* Ad overlay banners */
    .tw-mg-b-2 [class*="tw-pd"],
    p[data-test-selector="ad-banner-default-text"],
    [data-a-target="ad-overlay"],
    [data-test-selector*="ad"],
    .video-ad-label,
    [class*="ad-banner"],
    .player-ad-notice { display:none!important; }
    /* Sponsored stream cards */
    [data-target="tw-track-ad"],
    .tw-tower > article:has([data-test-selector="ad-card"]) { display:none!important; }
  `
};

let fullAdDomainSet = null;

// ── Inject platform CSS ad rules into the current page ──
function injectPlatformAdCSS() {
  const hostname = window.location.hostname.replace(/^www\./, "");
  let css = "";
  for (const [platform, rules] of Object.entries(PLATFORM_AD_CSS)) {
    if (hostname === platform || hostname.endsWith("." + platform)) {
      css += rules;
    }
  }
  if (!css) return;
  const style = document.createElement("style");
  style.id = "__blocker_ad_css__";
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);
}

// ── Facebook: hide sponsored posts detected by text scan ──
function hideFacebookSponsoredPosts() {
  if (!document.body) return;
  // Walk through feed posts and look for "Sponsored" link text
  const posts = document.querySelectorAll(
    'div[data-pagelet^="FeedUnit"], div[role="feed"] > div, div[data-testid="post_chevron_button"]'
  );
  posts.forEach(post => {
    if (post.dataset.adHidden) return;
    const links = post.querySelectorAll('a[role="link"]');
    for (const link of links) {
      if (link.textContent.trim() === "Sponsored" || link.textContent.trim() === "Sponsorisé") {
        const article = link.closest('[data-pagelet^="FeedUnit"]') || link.closest('div[class*="x1n2onr6"]') || link.closest('div[role="article"]');
        if (article) {
          article.style.display = "none";
          article.dataset.adHidden = "1";
        }
        break;
      }
    }
  });
}

// ── Instagram: hide sponsored posts detected by text scan ──
function hideInstagramSponsoredPosts() {
  if (!document.body) return;
  const articles = document.querySelectorAll("article");
  articles.forEach(article => {
    if (article.dataset.adHidden) return;
    const spans = article.querySelectorAll("span");
    for (const span of spans) {
      if (span.childElementCount === 0 && span.textContent.trim() === "Sponsored") {
        article.style.display = "none";
        article.dataset.adHidden = "1";
        break;
      }
    }
  });
}

// ── X/Twitter: hide promoted tweets detected by aria/data attributes ──
function hideTwitterPromotedTweets() {
  if (!document.body) return;
  // Method 1: placementTracking data attribute
  document.querySelectorAll('[data-testid="placementTracking"]').forEach(el => {
    const article = el.closest("article") || el.closest('[data-testid="tweet"]') || el.parentElement;
    if (article && !article.dataset.adHidden) {
      article.style.display = "none";
      article.dataset.adHidden = "1";
    }
  });
  // Method 2: "Promoted" text in tweet metadata
  document.querySelectorAll('article[data-testid="tweet"]').forEach(article => {
    if (article.dataset.adHidden) return;
    const spans = article.querySelectorAll("span");
    for (const span of spans) {
      if (span.childElementCount === 0 && span.textContent.trim() === "Promoted") {
        article.style.display = "none";
        article.dataset.adHidden = "1";
        break;
      }
    }
  });
}

// ── TikTok: hide sponsored/ad feed items ──
function hideTikTokAds() {
  if (!document.body) return;
  document.querySelectorAll('[class*="DivAdContainer"], [class*="eCommerceVideoAd"]').forEach(el => {
    if (!el.dataset.adHidden) {
      el.style.display = "none";
      el.dataset.adHidden = "1";
    }
  });
  // Look for "Sponsored" label in feed cards
  document.querySelectorAll('[data-e2e="ad-content"], [data-e2e*="sponsored"]').forEach(el => {
    const container = el.closest('div[class*="DivWrapper"]') || el.parentElement;
    if (container && !container.dataset.adHidden) {
      container.style.display = "none";
      container.dataset.adHidden = "1";
    }
  });
}

// ── Twitch: hide ad UI overlay banners ──
function hideTwitchAdUI() {
  if (!document.body) return;
  const adSelectors = [
    '[data-a-target="ad-overlay"]',
    '[data-test-selector*="ad"]',
    '.video-ad-label',
    '.player-ad-notice',
    'p[data-test-selector="ad-banner-default-text"]',
    '[data-target="tw-track-ad"]',
    '[class*="ad-banner"]',
    '[class*="PlayerAdOverlay"]',
    '[class*="player-ad-countdown"]'
  ];
  adSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      if (!el.dataset.adHidden) {
        el.style.display = "none";
        el.dataset.adHidden = "1";
      }
    });
  });
}

async function loadFullAdDomains() {
  try {
    const result = await chrome.runtime.sendMessage({ type: "getAdDomains" });
    if (result && result.domains && result.domains.length > 0) {
      fullAdDomainSet = new Set(result.domains.map(d => d.replace(/^www\./, "").toLowerCase()));
    }
  } catch {
    try {
      const r = await chrome.storage.local.get("adDomains");
      if (r.adDomains && r.adDomains.length > 0) {
        fullAdDomainSet = new Set(r.adDomains.map(d => d.replace(/^www\./, "").toLowerCase()));
      }
    } catch {}
  }
}

function isAdDomainUrl(url) {
  if (!url || !fullAdDomainSet) return false;
  try {
    const u = new URL(url);
    let hostname = u.hostname.replace(/^www\./, "").toLowerCase();
    while (hostname.includes(".")) {
      if (fullAdDomainSet.has(hostname)) return true;
      const dot = hostname.indexOf(".");
      if (dot === -1) break;
      hostname = hostname.substring(dot + 1);
    }
  } catch {}
  return false;
}

function removeAdElements() {
  const hostname = window.location.hostname.replace(/^www\./, '');
  const isYouTube = hostname === 'youtube.com' || hostname.endsWith('.youtube.com')
                 || hostname === 'music.youtube.com';

  let removed = 0;
  for (const selector of AD_SELECTORS) {
    try {
      const elements = document.querySelectorAll(selector);
      for (const el of elements) {
        if (!el || !el.parentNode || el.dataset.adHidden) continue;

        // Never hide YouTube's core navigation elements
        if (isYouTube) {
          const tag = el.tagName ? el.tagName.toLowerCase() : '';
          const id  = el.id || '';
          // Skip masthead, search bar, navigation, and any ancestor of them
          if (
            tag === 'ytd-masthead' ||
            tag === 'ytd-searchbox' ||
            tag === 'ytd-app' ||
            id === 'masthead' ||
            id === 'masthead-container' ||
            id === 'search' ||
            id === 'search-form' ||
            id === 'container' && el.closest('ytd-masthead') ||
            el.closest('ytd-masthead') ||
            el.closest('#masthead') ||
            el.closest('#masthead-container')
          ) continue;
        }

        el.style.setProperty('display', 'none', 'important');
        el.dataset.adHidden = '1';
        removed++;
      }
    } catch {}
  }
  return removed;
}

function tryClickSkip() {
  const skipSelectors = [
    '.ytp-skip-ad-button', '.ytp-ad-skip-button',
    'button.ytp-ad-skip-button-modern',
    '.ytp-ad-skip-button-slot button',
    '.ytp-ad-skip-button-container button',
    'button[class*="ytp-ad-skip"]',
    '.videoAdUiSkipButton', '.ytp-ad-overlay-close-button'
  ];
  for (const sel of skipSelectors) {
    const btn = document.querySelector(sel);
    if (btn) { btn.click(); return true; }
  }
  return false;
}

function blockAdElements(allowlist) {
  if (!fullAdDomainSet) return 0;
  let removed = 0;
  const elements = document.querySelectorAll('script, img, iframe, link[rel="stylesheet"], source, video, audio');
  for (const el of elements) {
    const src = el.src || el.href || "";
    if (!src) continue;
    try {
      const u = new URL(src, window.location.href);
      let hostname = u.hostname.replace(/^www\./, "").toLowerCase();
      let match = false;
      let check = hostname;
      while (check.includes(".")) {
        if (fullAdDomainSet.has(check)) { match = true; break; }
        check = check.substring(check.indexOf(".") + 1);
      }
      if (match) {
        if (allowlist && allowlist.some(s => hostname === s || hostname.endsWith("." + s))) continue;
        el.remove();
        removed++;
      }
    } catch {}
  }
  return removed;
}

function setupYouTubeAdSkip() {
  // Ad skip is fully handled by injected.js in page JS context
}

function injectAdBlockerScript() {
  try {
    const script = document.createElement('script');
    script.src = chrome.runtime.getURL('injected.js');
    script.onload = () => script.remove();
    document.documentElement.appendChild(script);
  } catch(e) {}
}

const SAFE_DOMAINS = [
  "google.com", "googleusercontent.com", "googleapis.com", "gstatic.com",
  "youtube.com", "ytimg.com",
  "facebook.com", "fbcdn.net",
  "twitter.com", "x.com", "twimg.com",
  "instagram.com", "cdninstagram.com",
  "reddit.com", "redditmedia.com",
  "wikipedia.org", "wikimedia.org",
  "amazon.com", "amazonaws.com",
  "netflix.com", "nflxvideo.net",
  "spotify.com",
  "microsoft.com", "live.com",
  "apple.com", "icloud.com",
  "github.com", "githubusercontent.com",
  "stackoverflow.com",
  "zoom.us",
  "discord.com", "discordapp.com",
  "linkedin.com", "licdn.com",
  "whatsapp.com",
  "t.me", "telegram.org",
  "yahoo.com",
  "bing.com",
  "baidu.com",
  "duckduckgo.com",
  "quora.com",
  "medium.com",
  "adobe.com",
  "canva.com",
  "figma.com",
  "notion.com",
  "notion.so",
  "slack.com",
  "trello.com",
  "asana.com",
  "office.com",
  "docs.google.com",
  "drive.google.com",
  "mail.google.com",
  "twitch.tv",
  "tiktok.com",
  "ttwimg.com"
];

function isSafeDomain(hostname) {
  const h = hostname.replace(/^www\./, "");
  for (const d of SAFE_DOMAINS) {
    if (h === d || h.endsWith("." + d)) return true;
  }
  return false;
}

function getHostname(url) {
  try { return new URL(url).hostname; } catch { return ""; }
}

function checkAgeRestriction() {
  const ageIndicators = [
    "this video may be inappropriate for some users",
    "sign in to confirm your age",
    "this video is age-restricted",
    "age-restricted content",
    "confirm your age to continue",
    "this content is age-restricted",
    "this content is not available",
    "age verification required",
    "age verification",
    "mature content",
    "adult content only",
    "this content may be inappropriate",
    "content warning",
    "restricted content",
    "you must be 18",
    "you must be at least 18",
    "parental controls",
    "18+ only",
    "adult supervision required"
  ];

  const check = () => {
    if (!document.body) return false;
    const text = document.body.innerText.toLowerCase();
    let matches = 0;
    for (const s of ageIndicators) {
      if (text.includes(s) && ++matches >= 2) return true;
    }
    const selectors = [
      'ytd-age-gate-renderer', '#age-gate', '[page-type="age-gate"]',
      '[data-age-gate]', '[class*="age-gate"]', '[class*="agegate"]',
      '[class*="age_restriction"]', '[class*="ageRestriction"]',
      '[aria-label*="age restricted"]', '[aria-label*="age restriction"]',
      '[class*="mature-content"]', '[class*="mature_content"]',
      '[class*="content-warning"]', '[class*="contentWarning"]'
    ];
    if (document.querySelector(selectors.join(','))) return true;
    return false;
  };

  return new Promise((resolve) => {
    if (document.body) {
      resolve(check());
    } else {
      const observer = new MutationObserver(() => {
        if (document.body) {
          observer.disconnect();
          resolve(check());
        }
      });
      observer.observe(document.documentElement, { childList: true, subtree: true });
      setTimeout(() => { observer.disconnect(); resolve(false); }, 8000);
    }
  });
}

function hasAdultKeywords(text, keywords) {
  const lower = text.toLowerCase();
  let matches = 0;
  for (const kw of keywords) {
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escaped, "i");
    if (regex.test(lower)) {
      matches++;
      if (matches >= 2) return true;
    }
  }
  return false;
}

async function init() {
  // Double-init guard — prevents duplicate observers if script re-injected
  if (window.__blockerInitialized) return;
  window.__blockerInitialized = true;

  // Inject platform CSS immediately — purely cosmetic, safe on all pages
  injectPlatformAdCSS();

  const hostname = getHostname(window.location.href).replace(/^www\./, '');

  // ── Check Site Manager first ──
  try {
    const siteStatus = await chrome.runtime.sendMessage({ type: "getSiteStatus", domain: hostname });

    if (siteStatus && siteStatus.blocked) {
      // Manually blocked site — redirect immediately
      chrome.runtime.sendMessage({
        type: "logBlock", url: window.location.href, title: document.title || "",
        domain: hostname, blockType: "manual-block"
      }).catch(() => {});
      window.location.replace("about:blank");
      return;
    }

    // "Approved" only skips AD blocking and ad element hiding.
    // Adult content blocking (ADULT_DOMAINS + keywords) still runs regardless.
    if (siteStatus && siteStatus.approved) {
      // Only inject injected.js for fetch patching — but skip ad DOM removal
      // Adult checks still happen below
      window.__siteApproved = true;
    }
  } catch {}

  const isRestricted = await checkAgeRestriction();
  if (isRestricted) {
    chrome.runtime.sendMessage({
      type: "logBlock", url: window.location.href, title: document.title || "",
      domain: hostname, blockType: "age-gate"
    }).catch(() => {});
    window.location.replace("about:blank");
    return;
  }

  let enabled = true;
  try {
    const status = await chrome.runtime.sendMessage({ type: "getStatus" });
    if (status) enabled = status.enabled !== false;
  } catch {}

  if (!enabled) return;

  // Only inject page-context script after confirming extension is enabled
  injectAdBlockerScript();

  // If site is approved, skip ad blocking DOM hiding but continue adult checks below
  if (!window.__siteApproved) {
    await loadFullAdDomains();
    removeAdElements();

    // Throttled persistent observer
    let _obsTimer = null;
    const cssObserver = new MutationObserver(() => {
      if (_obsTimer) return;
      _obsTimer = setTimeout(() => { _obsTimer = null; removeAdElements(); }, 300);
    });
    cssObserver.observe(document.documentElement, { childList: true, subtree: true });

    let _domTimer = null;
    const domObserver = new MutationObserver(() => {
      if (_domTimer) return;
      _domTimer = setTimeout(() => {
        _domTimer = null;
        blockAdElements(["youtube.com", "ytimg.com", "googlevideo.com", "ggpht.com"]);
      }, 500);
    });
    domObserver.observe(document.documentElement, { childList: true, subtree: true });

    if (fullAdDomainSet) {
      blockAdElements(["youtube.com", "ytimg.com", "googlevideo.com", "ggpht.com"]);
    }

    // ── Platform-specific ad hiding ──
    const isFacebook  = hostname === "facebook.com"  || hostname.endsWith(".facebook.com");
    const isInstagram = hostname === "instagram.com" || hostname.endsWith(".instagram.com");
    const isTwitter   = hostname === "twitter.com"   || hostname.endsWith(".twitter.com")
                     || hostname === "x.com"          || hostname.endsWith(".x.com");
    const isTikTok    = hostname === "tiktok.com"    || hostname.endsWith(".tiktok.com");
    const isTwitch    = hostname === "twitch.tv"     || hostname.endsWith(".twitch.tv");

    if (isFacebook || isInstagram || isTwitter || isTikTok || isTwitch) {
      const runPlatformHider = () => {
        if (isFacebook)  hideFacebookSponsoredPosts();
        if (isInstagram) hideInstagramSponsoredPosts();
        if (isTwitter)   hideTwitterPromotedTweets();
        if (isTikTok)    hideTikTokAds();
        if (isTwitch)    hideTwitchAdUI();
      };
      runPlatformHider();
      const platformObserver = new MutationObserver(() => {
        runPlatformHider();
        removeAdElements();
      });
      platformObserver.observe(document.body || document.documentElement, {
        childList: true, subtree: true
      });
      let scrollTimer;
      window.addEventListener("scroll", () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(runPlatformHider, 300);
      }, { passive: true });
    }

    window.addEventListener('yt-navigate', () => {
      setTimeout(() => {
        removeAdElements();
        blockAdElements(["youtube.com", "ytimg.com", "googlevideo.com", "ggpht.com"]);
        tryClickSkip();
      }, 1000);
    });

    const isYt = hostname === "youtube.com" || hostname.endsWith(".youtube.com")
              || hostname === "music.youtube.com";
    if (isYt) setupYouTubeAdSkip();
  } // end !siteApproved

  // ── Adult content checks (always run, even on approved sites) ──
  if (isSafeDomain(hostname)) return;

  const data = await chrome.runtime.sendMessage({ type: "getBlocklist" });
  if (!data || !data.keywords) return;

  const url = window.location.href.toLowerCase();
  const title = (document.title || "").toLowerCase();
  const body = document.body ? document.body.innerText.toLowerCase() : "";

  if (hasAdultKeywords(url, data.keywords) || hasAdultKeywords(title, data.keywords) || hasAdultKeywords(body, data.keywords)) {
    chrome.runtime.sendMessage({
      type: "logBlock", url: window.location.href, title: document.title || "",
      domain: hostname, blockType: "keyword"
    }).catch(() => {});
    window.location.replace("about:blank");
  }
}

const extensionId = chrome.runtime.id;
if (extensionId) {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}
