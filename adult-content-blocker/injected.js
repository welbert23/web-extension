/**
 * Blocker+ � Adult Content & Ad Blocker Extension
 * Copyright (c) 2026 Welbert Verano. All Rights Reserved.
 *
 * PROPRIETARY AND CONFIDENTIAL
 * Unauthorized copying, modification, distribution, or use of this file,
 * via any medium, is strictly prohibited without the prior written consent
 * of Welbert Verano. See LICENSE file for full terms.
 */
(function() {
'use strict';

// ═══════════════════════════════════════════════════════
//  BLOCKER+ — injected.js  (runs in page JS context)
//  Covers: YouTube, YouTube Music, Facebook, Instagram,
//          X/Twitter, TikTok, Twitch + generic ad hosts
// ═══════════════════════════════════════════════════════

var hostname = window.location.hostname.replace(/^www\./, '');

var IS_YOUTUBE   = hostname === 'youtube.com'       || hostname.endsWith('.youtube.com');
var IS_YTMUSIC   = hostname === 'music.youtube.com' || hostname.endsWith('.music.youtube.com');
var IS_FACEBOOK  = hostname === 'facebook.com'      || hostname.endsWith('.facebook.com');
var IS_INSTAGRAM = hostname === 'instagram.com'     || hostname.endsWith('.instagram.com');
var IS_TWITTER   = hostname === 'twitter.com'       || hostname.endsWith('.twitter.com')
                || hostname === 'x.com'             || hostname.endsWith('.x.com');
var IS_TIKTOK    = hostname === 'tiktok.com'        || hostname.endsWith('.tiktok.com');
var IS_TWITCH    = hostname === 'twitch.tv'         || hostname.endsWith('.twitch.tv');

// ── Ad network hostname patterns (generic, all sites) ──
var AD_HOST_PATTERNS = [
  /doubleclick\.net/i, /googlesyndication\.com/i, /googleadservices\.com/i,
  /googletagmanager\.com/i, /google-analytics\.com/i, /adservice\.google\./i,
  /scorecardresearch\.com/i, /quantserve\.com/i, /moatads\.com/i,
  /outbrain\.com/i, /taboola\.com/i, /criteo\.(com|net|ro)/i,
  /rubiconproject\.com/i, /pubmatic\.com/i, /openx\.(net|com)/i,
  /appnexus\.(com|net)/i, /casalemedia\.com/i, /contextweb\.com/i,
  /bidswitch\.net/i, /adsafemedia\.com/i, /adnxs\.com/i, /adsrvr\.org/i,
  /adform\.(com|net)/i, /sizmek\.com/i, /revcontent\.com/i,
  /sharethrough\.com/i, /sovrn\.com/i, /turn\.com/i, /media\.net/i,
  /mathtag\.com/i, /amazon-adsystem\.com/i, /connatix\.com/i,
  /dianomi\.com/i, /mgid\.com/i, /popads\.net/i, /juicyads\.com/i,
  /trafficjunky\.com/i, /freewheel\.tv/i, /innovid\.com/i, /spotx\.tv/i,
  /spotxchange\.com/i, /smartadserver\.com/i, /simpli\.fi/i,
  /permutive\.com/i, /thetradedesk\.com/i, /rlcdn\.com/i,
  /flashtalking\.com/i, /id5-sync\.com/i, /eyeota\.(net|com)/i,
  /[./]ad\./i, /[./]ads\./i, /[./]adserver/i, /[./]advert/i,
  /[./]banner/i, /[./]pixel/i, /[./]beacon/i, /[./]sponsor/i,
  /[./]impression/i, /[./]affiliate/i
];

function isAdHostname(h) {
  for (var i = 0; i < AD_HOST_PATTERNS.length; i++) {
    if (AD_HOST_PATTERNS[i].test(h)) return true;
  }
  return false;
}

function isAdUrl(url) {
  if (!url || typeof url !== 'string') return false;
  try {
    return isAdHostname(new URL(url, window.location.href).hostname);
  } catch(e) { return false; }
}

// ═══════════════════════════════════════════════════════
//  DOM PROTOTYPE PATCHES — block ad scripts/images/iframes
//  before they can be set as src/href
// ═══════════════════════════════════════════════════════

function patchSrc(proto, prop) {
  var desc = Object.getOwnPropertyDescriptor(proto, prop);
  if (!desc || !desc.set) return;
  Object.defineProperty(proto, prop, {
    get: desc.get,
    set: function(val) {
      if (val && typeof val === 'string' && isAdUrl(val)) return;
      return desc.set.call(this, val);
    },
    configurable: true, enumerable: desc.enumerable
  });
}

patchSrc(HTMLScriptElement.prototype,  'src');
patchSrc(HTMLImageElement.prototype,   'src');
patchSrc(HTMLIFrameElement.prototype,  'src');
patchSrc(HTMLSourceElement.prototype,  'src');
patchSrc(HTMLLinkElement.prototype,    'href');

// Patch createElement so dynamically created script/img/iframe also get blocked
var _origCreate = document.createElement.bind(document);
document.createElement = function(tag, opts) {
  var el = _origCreate(tag, opts);
  var t = tag ? tag.toLowerCase() : '';
  if (t === 'script' || t === 'img' || t === 'iframe' || t === 'source') {
    patchSrc(el, 'src');
  }
  if (t === 'link') patchSrc(el, 'href');
  return el;
};

// ═══════════════════════════════════════════════════════
//  YOUTUBE — strip ads from API JSON responses
// ═══════════════════════════════════════════════════════

var YT_API_PATHS = [
  '/youtubei/v1/player',
  '/youtubei/v1/next',
  '/youtubei/v1/browse',
  '/youtubei/v1/search',
  '/youtubei/v1/music/get_search_suggestions',
  '/youtubei/v1/music/get_queue',
  '/youtubei/v1/music/next',
  '/youtubei/v1/guide'
];

// ONLY these exact top-level keys are safe to delete.
// Never use pattern matching — it corrupts streamingData/videoDetails.
var YT_AD_KEYS_EXACT = {
  'playerAds': true,
  'adPlacements': true,
  'adSlots': true,
  'adBreakHeartbeatParams': true,
  'adBreakParams': true,
  'adLayoutServiceData': true,
  'adBreakServiceEndpoint': true,
  'playerLegacyDesktopWatchAdsRenderer': true,
  'loggedOutAdsData': true,
  'adSlotRenderer': true,
  'instreamVideoAdRenderer': true,
  'linearAdSequenceRenderer': true,
  'linearAdSlotRenderer': true,
  'fullerPageAdRenderer': true,
  'inFeedAdLayoutRenderer': true,
  'promotedVideoRenderer': true,
  'promotedSparklesTextSearchRenderer': true,
  'mealbarPromoRenderer': true,
  'compactPromotedItemRenderer': true,
  'compactPromotedVideoRenderer': true,
  'actionCompanionAdRenderer': true,
  'displayAdRenderer': true,
  'statementBannerRenderer': true
};

// Keys we must NEVER delete — they contain essential video playback data
var YT_SAFE_KEYS = {
  'streamingData': true,
  'videoDetails': true,
  'playabilityStatus': true,
  'microformat': true,
  'captions': true,
  'storyboards': true,
  'endscreen': true,
  'cards': true,
  'annotations': true,
  'responseContext': true,
  'contents': true,
  'header': true,
  'sidebar': true,
  'currentVideoEndpoint': true,
  'playerConfig': true,
  'playbackTracking': true,
  'frameworkUpdates': true
};

function stripYTAds(obj, depth) {
  if (!obj || typeof obj !== 'object' || depth > 20) return obj;
  try {
    if (Array.isArray(obj)) {
      // Only remove array items that are purely ad renderer wrappers
      // (have an ad key as their ONLY meaningful key)
      for (var i = obj.length - 1; i >= 0; i--) {
        var item = obj[i];
        if (!item || typeof item !== 'object' || Array.isArray(item)) {
          stripYTAds(item, depth + 1);
          continue;
        }
        var itemKeys = Object.keys(item);
        if (itemKeys.length === 1 && YT_AD_KEYS_EXACT[itemKeys[0]]) {
          obj.splice(i, 1);
          continue;
        }
        stripYTAds(item, depth + 1);
      }
      return obj;
    }

    // Object: only delete known exact ad keys, skip safe keys when recursing
    var keys = Object.keys(obj);
    for (var ki = 0; ki < keys.length; ki++) {
      var key = keys[ki];
      if (YT_AD_KEYS_EXACT[key]) {
        try { delete obj[key]; } catch(e) { obj[key] = null; }
        continue;
      }
      // Skip recursing into safe video data keys at depth 0 (top-level)
      if (depth === 0 && YT_SAFE_KEYS[key]) {
        // Only strip known ad sub-keys inside these, don't go deep
        if (obj[key] && typeof obj[key] === 'object') {
          stripYTAds(obj[key], depth + 1);
        }
        continue;
      }
      if (obj[key] && typeof obj[key] === 'object') {
        stripYTAds(obj[key], depth + 1);
      }
    }

    // Also clear frameworkUpdates ad mutations specifically
    if (obj.frameworkUpdates &&
        obj.frameworkUpdates.entityBatchUpdate &&
        obj.frameworkUpdates.entityBatchUpdate.mutations) {
      obj.frameworkUpdates.entityBatchUpdate.mutations =
        obj.frameworkUpdates.entityBatchUpdate.mutations.filter(function(m) {
          return !(m && m.payload && m.payload.adPlayerPlacement);
        });
    }
  } catch(e) {}
  return obj;
}

// ═══════════════════════════════════════════════════════
//  FACEBOOK — strip ads from GraphQL feed responses
// ═══════════════════════════════════════════════════════

// Facebook ad signatures in feed JSON
var FB_AD_MARKERS = [
  'sponsored_data','ad_id','tracking_data','is_sponsored',
  'CometFeedStoryAdAttachmentRenderer','CometSponsoredLabel',
  'sponsored_story','marketplace_ad','right_rail_ad',
  'ad_attribution','AdAttribution','AdLabel','SponsoredLabel',
  '__isAdAttachmentStory','adBadgeRenderer','CometAdStory'
];

function isFBAdStory(node) {
  if (!node || typeof node !== 'object') return false;
  for (var i = 0; i < FB_AD_MARKERS.length; i++) {
    if (node[FB_AD_MARKERS[i]] !== undefined) return true;
  }
  // Check __typename for ad component names
  var tn = node.__typename;
  if (tn && (
    tn.indexOf('Ad') !== -1 || tn.indexOf('Sponsored') !== -1 ||
    tn.indexOf('sponsored') !== -1 || tn.indexOf('Promo') !== -1
  )) return true;
  return false;
}

function stripFBFeedAds(obj, depth) {
  if (!obj || typeof obj !== 'object' || depth > 25) return obj;
  try {
    if (Array.isArray(obj)) {
      for (var i = obj.length - 1; i >= 0; i--) {
        if (isFBAdStory(obj[i])) { obj.splice(i, 1); continue; }
        stripFBFeedAds(obj[i], depth + 1);
      }
      return obj;
    }
    if (isFBAdStory(obj)) return null;
    var keys = Object.keys(obj);
    for (var ki = 0; ki < keys.length; ki++) {
      var k = keys[ki];
      if (k === 'ad_id' || k === 'sponsored_data' || k === 'ad_attribution') {
        try { delete obj[k]; } catch(e) { obj[k] = null; }
        continue;
      }
      if (obj[k] && typeof obj[k] === 'object') {
        var result = stripFBFeedAds(obj[k], depth + 1);
        if (result === null) {
          try { delete obj[k]; } catch(e) { obj[k] = null; }
        }
      }
    }
  } catch(e) {}
  return obj;
}

// ═══════════════════════════════════════════════════════
//  INSTAGRAM — strip ads from feed/reel API responses
// ═══════════════════════════════════════════════════════

function isIGAdItem(item) {
  if (!item || typeof item !== 'object') return false;
  return item.is_ad === true ||
         item.is_sponsored === true ||
         item.ad_id !== undefined ||
         item.ad_header !== undefined ||
         item.injected !== undefined ||
         (item.media && item.media.is_ad === true) ||
         (item.media && item.media.ad_id !== undefined);
}

function stripIGAds(obj, depth) {
  if (!obj || typeof obj !== 'object' || depth > 20) return obj;
  try {
    if (Array.isArray(obj)) {
      for (var i = obj.length - 1; i >= 0; i--) {
        if (isIGAdItem(obj[i])) { obj.splice(i, 1); continue; }
        stripIGAds(obj[i], depth + 1);
      }
      return obj;
    }
    if (isIGAdItem(obj)) return null;
    var keys = Object.keys(obj);
    for (var ki = 0; ki < keys.length; ki++) {
      var k = keys[ki];
      if (k === 'is_ad' || k === 'ad_id' || k === 'ad_header' || k === 'is_sponsored') {
        try { delete obj[k]; } catch(e) {}
        continue;
      }
      if (obj[k] && typeof obj[k] === 'object') {
        var r = stripIGAds(obj[k], depth + 1);
        if (r === null) { try { delete obj[k]; } catch(e) { obj[k] = null; } }
      }
    }
  } catch(e) {}
  return obj;
}

// ═══════════════════════════════════════════════════════
//  X / TWITTER — strip promoted tweets from timeline API
// ═══════════════════════════════════════════════════════

function isTwitterAd(item) {
  if (!item || typeof item !== 'object') return false;
  // Timeline v2 format
  if (item.itemType === 'TimelinePromotedTweet') return true;
  if (item.promotedMetadata !== undefined) return true;
  // Entry format
  if (item.entryType === 'TimelineTimelineItem') {
    var c = item.itemContent;
    if (c && (c.itemType === 'TimelinePromotedTweet' || c.promotedMetadata !== undefined)) return true;
  }
  // Content type
  var ct = item.content;
  if (ct && ct.itemContent && ct.itemContent.promotedMetadata !== undefined) return true;
  if (ct && ct.promotedMetadata !== undefined) return true;
  return false;
}

function stripTwitterAds(obj, depth) {
  if (!obj || typeof obj !== 'object' || depth > 25) return obj;
  try {
    if (Array.isArray(obj)) {
      for (var i = obj.length - 1; i >= 0; i--) {
        if (isTwitterAd(obj[i])) { obj.splice(i, 1); continue; }
        stripTwitterAds(obj[i], depth + 1);
      }
      return obj;
    }
    if (isTwitterAd(obj)) return null;
    var keys = Object.keys(obj);
    for (var ki = 0; ki < keys.length; ki++) {
      var k = keys[ki];
      if (k === 'promotedMetadata' || k === 'promotedTrend') {
        try { delete obj[k]; } catch(e) { obj[k] = null; }
        continue;
      }
      if (obj[k] && typeof obj[k] === 'object') {
        var r = stripTwitterAds(obj[k], depth + 1);
        if (r === null) { try { delete obj[k]; } catch(e) { obj[k] = null; } }
      }
    }
  } catch(e) {}
  return obj;
}

// ═══════════════════════════════════════════════════════
//  TIKTOK — strip ad feed items from For You / Following
// ═══════════════════════════════════════════════════════

function isTikTokAd(item) {
  if (!item || typeof item !== 'object') return false;
  return item.ad_unique_id !== undefined ||
         item.is_ad === true ||
         item.is_ads === true ||
         item.ad_info !== undefined ||
         item.commerce_info !== undefined ||
         (item.aweme_id !== undefined && item.is_ad === true) ||
         item.duet_display === 2; // duet_display=2 is sometimes used for ads
}

function stripTikTokAds(obj, depth) {
  if (!obj || typeof obj !== 'object' || depth > 20) return obj;
  try {
    if (Array.isArray(obj)) {
      for (var i = obj.length - 1; i >= 0; i--) {
        if (isTikTokAd(obj[i])) { obj.splice(i, 1); continue; }
        stripTikTokAds(obj[i], depth + 1);
      }
      return obj;
    }
    var keys = Object.keys(obj);
    for (var ki = 0; ki < keys.length; ki++) {
      var k = keys[ki];
      if (k === 'ad_list' || k === 'ad_info' || k === 'ads') {
        try { delete obj[k]; } catch(e) { obj[k] = []; }
        continue;
      }
      if (obj[k] && typeof obj[k] === 'object') stripTikTokAds(obj[k], depth + 1);
    }
  } catch(e) {}
  return obj;
}

// ═══════════════════════════════════════════════════════
//  TWITCH — mute video + hide ad UI during ad breaks
// ═══════════════════════════════════════════════════════

var twitchAdInterval = null;

function handleTwitchAds() {
  // Detect Twitch ad by checking for the ad overlay text
  var adBanners = document.querySelectorAll(
    '[data-a-target="ad-overlay"], .tw-mg-b-2 > [class*="tw-pd"], ' +
    'p[data-test-selector="ad-banner-default-text"], ' +
    '.video-ad-label, [class*="ad-banner"], [data-test-selector*="ad"]'
  );

  var adShowing = adBanners.length > 0;

  // Also detect via player overlay class
  if (!adShowing) {
    var playerOverlay = document.querySelector('.video-player__overlay');
    if (playerOverlay && playerOverlay.querySelector('[data-a-target="ad-overlay"]')) {
      adShowing = true;
    }
  }

  var video = document.querySelector('video');
  if (!video) return;

  if (adShowing) {
    // Mute during ad, speed up to end it faster
    if (!video.muted) { video._prevMuted = false; video.muted = true; }
    if (video.playbackRate < 8) video.playbackRate = 8;
    // Try to hide the ad overlay
    adBanners.forEach(function(el) {
      var parent = el.closest('[class*="ad-"], [data-a-target*="ad"]') || el;
      parent.style.display = 'none';
    });
  } else {
    // Restore after ad
    if (video._prevMuted === false && video.muted) { video.muted = false; }
    if (video.playbackRate > 1) video.playbackRate = 1;
  }
}

if (IS_TWITCH) {
  twitchAdInterval = setInterval(handleTwitchAds, 800);
  // Also observe DOM changes for ad overlay appearing
  var twitchObs = new MutationObserver(handleTwitchAds);
  var twitchObsStart = function() {
    if (document.body) {
      twitchObs.observe(document.body, { childList: true, subtree: true });
    } else {
      setTimeout(twitchObsStart, 500);
    }
  };
  twitchObsStart();
}

// ═══════════════════════════════════════════════════════
//  YOUTUBE — video player ad skip (safe)
// ═══════════════════════════════════════════════════════

var ytSkipInterval = null;
var ytAdVideoRestored = true; // track if we already restored playback

function isYouTubeAdActuallyShowing() {
  // Primary: .ad-showing on the player is the most reliable signal
  var playerEl = document.querySelector('.html5-video-player');
  if (!playerEl) return false;

  var hasAdClass = playerEl.classList.contains('ad-showing');
  if (hasAdClass) return true;

  // Secondary: any visible ad overlay element is also enough
  var adOverlaySelectors = [
    '.ytp-ad-player-overlay',
    '.ytp-ad-player-overlay-instream-info',
    '.ytp-ad-duration-remaining',
    '.ytp-ad-progress',
    '.ytp-ad-skip-button',
    'button.ytp-ad-skip-button-modern',
    '.ytp-ad-skip-button-container',
    '.ytp-ad-button-icon',
    '.ytp-ad-action-interstitial',
    '.ytp-ad-simple-ad-badge',
    '[id^="ad_creative"]',
    '.ytp-ad-module'
  ];
  for (var i = 0; i < adOverlaySelectors.length; i++) {
    var el = document.querySelector(adOverlaySelectors[i]);
    if (el && el.offsetParent !== null) return true;
  }

  return false;
}

function handleYouTubeVideoAd() {
  var adShowing = isYouTubeAdActuallyShowing();

  if (adShowing) {
    ytAdVideoRestored = false;
    var video = document.querySelector('video');
    if (video) {
      if (video.playbackRate < 16) video.playbackRate = 16;
      if (!video.muted) video.muted = true;
    }

    // Try every skip button variant
    var skipSelectors = [
      '.ytp-skip-ad-button',
      '.ytp-ad-skip-button',
      'button.ytp-ad-skip-button-modern',
      '.ytp-ad-skip-button-slot button',
      '.ytp-ad-skip-button-container button',
      'button[class*="ytp-ad-skip"]',
      '.videoAdUiSkipButton',
      '.ytp-ad-overlay-close-button',
      'button.ytp-ad-skip-button-modern.ytp-button',
      '[class*="ytp-ad-skip"]'
    ];
    for (var i = 0; i < skipSelectors.length; i++) {
      var btn = document.querySelector(skipSelectors[i]);
      if (btn) {
        try { btn.click(); } catch(e) {}
        break;
      }
    }
  } else if (!ytAdVideoRestored) {
    // Ad ended — restore speed and unmute if we muted it
    ytAdVideoRestored = true;
    var video = document.querySelector('video');
    if (video) {
      video.playbackRate = 1;
      if (video.muted) video.muted = false;
    }
  }
}

if (IS_YOUTUBE || IS_YTMUSIC) {
  ytSkipInterval = setInterval(handleYouTubeVideoAd, 300);
}

// ═══════════════════════════════════════════════════════
//  UNIVERSAL FETCH INTERCEPTOR
//  Routes each response through the right ad stripper
// ═══════════════════════════════════════════════════════

function shouldInterceptUrl(url) {
  if (IS_YOUTUBE || IS_YTMUSIC) {
    for (var i = 0; i < YT_API_PATHS.length; i++) {
      if (url.indexOf(YT_API_PATHS[i]) !== -1) return 'youtube';
    }
    if (url.indexOf('player?') !== -1 || url.indexOf('watch?v=') !== -1) return 'youtube';
  }
  if (IS_FACEBOOK) {
    if (url.indexOf('/api/graphql') !== -1 || url.indexOf('/graphql') !== -1 ||
        url.indexOf('www.facebook.com/ajax') !== -1) return 'facebook';
  }
  if (IS_INSTAGRAM) {
    if (url.indexOf('/api/v1/feed/') !== -1 || url.indexOf('/api/v1/feed/timeline') !== -1 ||
        url.indexOf('/api/v1/feed/reels_') !== -1 || url.indexOf('/graphql') !== -1 ||
        url.indexOf('/api/v1/clips/') !== -1) return 'instagram';
  }
  if (IS_TWITTER) {
    if (url.indexOf('/2/timeline') !== -1 || url.indexOf('/graphql') !== -1 ||
        url.indexOf('HomeTimeline') !== -1 || url.indexOf('HomeLatestTimeline') !== -1 ||
        url.indexOf('TweetDetail') !== -1 || url.indexOf('SearchTimeline') !== -1) return 'twitter';
  }
  if (IS_TIKTOK) {
    if (url.indexOf('/api/feed/') !== -1 || url.indexOf('/api/post/item_list') !== -1 ||
        url.indexOf('/api/recommend/item_list') !== -1 || url.indexOf('/api/search/') !== -1 ||
        url.indexOf('/aweme/v1/feed') !== -1) return 'tiktok';
  }
  // Block known ad network requests on any site
  if (isAdUrl(url)) return 'block';
  return null;
}

function processJson(platform, data) {
  try {
    if (platform === 'youtube')   return stripYTAds(data, 0);
    if (platform === 'facebook')  return stripFBFeedAds(data, 0);
    if (platform === 'instagram') return stripIGAds(data, 0);
    if (platform === 'twitter')   return stripTwitterAds(data, 0);
    if (platform === 'tiktok')    return stripTikTokAds(data, 0);
  } catch(e) {}
  return data;
}

var _origFetch = window.fetch;
window.fetch = function(input, init) {
  var url = typeof input === 'string' ? input : (input && input.url ? input.url : '');
  var platform = shouldInterceptUrl(url);

  if (platform === 'block') {
    return Promise.resolve(new Response('', { status: 200 }));
  }

  if (!platform) return _origFetch.apply(this, arguments);

  return _origFetch.apply(this, arguments).then(function(response) {
    // ONLY intercept JSON — never JS, binary, or other content types
    var ct = response.headers.get('content-type') || '';
    if (ct.indexOf('application/json') === -1) {
      return response;
    }
    // Clone before reading so original stream is preserved as fallback
    var cloned = response.clone();
    return cloned.text().then(function(text) {
      try {
        var data = JSON.parse(text);
        processJson(platform, data);
        var cleaned = JSON.stringify(data);
        return new Response(cleaned, {
          status: response.status,
          statusText: response.statusText,
          headers: response.headers
        });
      } catch(e) {
        // Any error → return the original untouched response
        return response;
      }
    }).catch(function() { return response; });
  }).catch(function(err) {
    // Network errors — don't swallow them, re-throw
    return Promise.reject(err);
  });
};

// ═══════════════════════════════════════════════════════
//  UNIVERSAL XHR INTERCEPTOR
// ═══════════════════════════════════════════════════════

var _origOpen = XMLHttpRequest.prototype.open;
XMLHttpRequest.prototype.open = function(method, url) {
  this._url = typeof url === 'string' ? url : (url ? url.toString() : '');
  this._platform = shouldInterceptUrl(this._url);
  // Don't redirect blocked XHR to about:blank — just mark it and abort in send()
  return _origOpen.apply(this, arguments);
};

var _origSend = XMLHttpRequest.prototype.send;
XMLHttpRequest.prototype.send = function(body) {
  var platform = this._platform;

  // For blocked ad network requests, abort cleanly
  if (platform === 'block') {
    try { this.abort(); } catch(e) {}
    return;
  }

  if (!platform) return _origSend.apply(this, arguments);

  var xhr = this;
  var _origOnchange = xhr.onreadystatechange;

  Object.defineProperty(xhr, 'onreadystatechange', {
    get: function() { return _origOnchange; },
    set: function(fn) { _origOnchange = fn; },
    configurable: true
  });

  var _patchResponse = function() {
    if (xhr.readyState !== 4) return;
    try {
      var ct = xhr.getResponseHeader('content-type') || '';
      if (ct.indexOf('application/json') === -1) return;
      var data = JSON.parse(xhr.responseText);
      processJson(platform, data);
      var cleaned = JSON.stringify(data);
      Object.defineProperty(xhr, 'responseText', {
        value: cleaned, writable: false, configurable: true
      });
      Object.defineProperty(xhr, 'response', {
        value: cleaned, writable: false, configurable: true
      });
    } catch(e) {
      // Parsing failed — leave response untouched
    }
  };

  xhr.addEventListener('readystatechange', _patchResponse, true);
  return _origSend.apply(this, arguments);
};

// ═══════════════════════════════════════════════════════
//  SPA NAVIGATION — re-trigger on YouTube page changes
// ═══════════════════════════════════════════════════════

var _origPush    = history.pushState;
var _origReplace = history.replaceState;

history.pushState = function() {
  var r = _origPush.apply(this, arguments);
  window.dispatchEvent(new Event('yt-navigate'));
  return r;
};
history.replaceState = function() {
  var r = _origReplace.apply(this, arguments);
  window.dispatchEvent(new Event('yt-navigate'));
  return r;
};

// Reset ad restore flag on YouTube SPA navigation
window.addEventListener('yt-navigate', function() {
  ytAdVideoRestored = true;
});

// ═══════════════════════════════════════════════════════
//  FACEBOOK VIDEO ADS — intercept video player ad config
// ═══════════════════════════════════════════════════════

if (IS_FACEBOOK) {
  // Override window.__DEFINEDivider__ / requireLazy ad configs
  try {
    var _fbPropPatch = function(obj, key) {
      var orig = obj[key];
      if (!orig) return;
      try {
        Object.defineProperty(obj, key, {
          get: function() { return orig; },
          set: function(v) {
            orig = v;
            // Strip ad-related video config when set
            if (v && typeof v === 'object') stripFBFeedAds(v, 0);
          },
          configurable: true
        });
      } catch(e) {}
    };
    _fbPropPatch(window, 'VideoAdController');
    _fbPropPatch(window, '__adConfig');
  } catch(e) {}
}

})(); // end IIFE
