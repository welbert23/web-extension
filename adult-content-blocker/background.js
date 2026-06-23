/**
 * Blocker+ � Adult Content & Ad Blocker Extension
 * Copyright (c) 2026 Welbert Verano. All Rights Reserved.
 *
 * PROPRIETARY AND CONFIDENTIAL
 * Unauthorized copying, modification, distribution, or use of this file,
 * via any medium, is strictly prohibited without the prior written consent
 * of Welbert Verano. See LICENSE file for full terms.
 */
const ADULT_DOMAINS = [
  "pornhub.com","www.pornhub.com","xvideos.com","www.xvideos.com","xnxx.com","www.xnxx.com",
  "xhamster.com","www.xhamster.com","xhamster.desi","www.xhamster.desi","redtube.com","www.redtube.com",
  "youporn.com","www.youporn.com","tube8.com","www.tube8.com","spankwire.com","www.spankwire.com",
  "keezmovies.com","www.keezmovies.com","extremetube.com","www.extremetube.com","porntube.com","www.porntube.com",
  "sunporno.com","www.sunporno.com","bellesa.io","www.bellesa.io","xozilla.com","www.xozilla.com",
  "eporner.com","www.eporner.com","hdsex.org","www.hdsex.org","vshare.tv","www.vshare.tv",
  "pornhd.com","www.pornhd.com","beeg.com","www.beeg.com","tnaflix.com","www.tnaflix.com",
  "pornoxo.com","www.pornoxo.com","hclips.com","www.hclips.com","pornid.com","www.pornid.com",
  "alphaporno.com","www.alphaporno.com","porn300.com","www.porn300.com","pornwhite.com","www.pornwhite.com",
  "pornvisit.com","www.pornvisit.com","hentaihaven.org","www.hentaihaven.org","hanime.tv","www.hanime.tv",
  "tktube.com","www.tktube.com","anyporn.com","www.anyporn.com","bongacams.com","www.bongacams.com",
  "chaturbate.com","www.chaturbate.com","livejasmin.com","www.livejasmin.com","myfreecams.com","www.myfreecams.com",
  "stripchat.com","www.stripchat.com","cam4.com","www.cam4.com","cams.com","www.cams.com",
  "flirt4free.com","www.flirt4free.com","streamate.com","www.streamate.com","imlive.com","www.imlive.com",
  "onlyfans.com","www.onlyfans.com","fansly.com","www.fansly.com","justfor.fans","www.justfor.fans",
  "manyvids.com","www.manyvids.com","clips4sale.com","www.clips4sale.com","iwantclips.com","www.iwantclips.com",
  "avn.com","www.avn.com","adultempire.com","www.adultempire.com","adultdvdempire.com","www.adultdvdempire.com",
  "bangbros.com","www.bangbros.com","brazzers.com","www.brazzers.com","realitykings.com","www.realitykings.com",
  "teamskeet.com","www.teamskeet.com","vixen.com","www.vixen.com","blacked.com","www.blacked.com",
  "deeper.com","www.deeper.com","twistys.com","www.twistys.com","mofos.com","www.mofos.com",
  "digitalplayground.com","www.digitalplayground.com","naughtyamerica.com","www.naughtyamerica.com",
  "wankz.com","www.wankz.com","milf.com","www.milf.com","littlcaprice.com","www.littlcaprice.com",
  "sex.com","www.sex.com","adultfriendfinder.com","www.adultfriendfinder.com","fling.com","www.fling.com",
  "ashleymadison.com","www.ashleymadison.com","fetlife.com","www.fetlife.com",
  "literotica.com","www.literotica.com","nifty.org","www.nifty.org","asstr.org","www.asstr.org",
  "sexstories.com","www.sexstories.com","lushstories.com","www.lushstories.com",
  "rule34.xxx","www.rule34.xxx","danbooru.donmai.us","gelbooru.com","www.gelbooru.com",
  "e621.net","nhentai.net","www.nhentai.net","8muses.com","www.8muses.com",
  "3dporndude.com","www.3dporndude.com","pornpics.com","www.pornpics.com",
  "imgwizz.com","www.imgwizz.com","imgchili.net","www.imgchili.net",
  "pichunter.com","www.pichunter.com","imagefap.com","www.imagefap.com",
  "voyeurhit.com","www.voyeurhit.com","camwhores.tv","www.camwhores.tv",
  "motherless.com","www.motherless.com","sexlikereal.com","www.sexlikereal.com",
  "virtualrealporn.com","www.virtualrealporn.com","stripvr.com","www.stripvr.com",
  "vrporn.com","www.vrporn.com","badoinkvr.com","www.badoinkvr.com",
  "licklist.com","www.licklist.com","kink.com","www.kink.com","boundhub.com","www.boundhub.com",
  "fuckingawesome.com","www.fuckingawesome.com","perfectgirls.net","www.perfectgirls.net",
  "theporndude.com","www.theporndude.com","porndude.com","www.porndude.com",
  "babes.com","www.babes.com","scandalplanet.com","www.scandalplanet.com",
  "erome.com","www.erome.com","pornhubpremium.com","www.pornhubpremium.com",
  "thehun.com","www.thehun.com","xxxbunker.com","www.xxxbunker.com",
  "sexmex.xxx","www.sexmex.xxx","pornodroid.com","www.pornodroid.com",
  "xxxfiles.com","www.xxxfiles.com","pornleech.io","www.pornleech.io",
  "empflix.com","www.empflix.com","pornbin.com","www.pornbin.com","pornve.com","www.pornve.com",
  "upornia.com","www.upornia.com","pornone.com","www.pornone.com",
  "gotporn.com","www.gotporn.com","pornrabbit.com","www.pornrabbit.com",
  "pornburst.xxx","www.pornburst.xxx","xxxsexporn.com","www.xxxsexporn.com",
  "megapornfreehd.com","www.megapornfreehd.com","megaporn.com","www.megaporn.com",
  "wankoz.com","www.wankoz.com","xxxvideo.me","www.xxxvideo.me",
  "videosporn.com","www.videosporn.com","pornxs.com","www.pornxs.com",
  "porntop.com","www.porntop.com","shemale.com","www.shemale.com",
  "ts-girls.com","www.ts-girls.com","gaymaletube.com","www.gaymaletube.com",
  "gaytube.com","www.gaytube.com","men.com","www.men.com","boyfriendtv.com","www.boyfriendtv.com",
  "gayporn.com","www.gayporn.com","gayporncollective.com","www.gayporncollective.com",
  "videobox.com","www.videobox.com","blackporn.com","www.blackporn.com",
  "porn.com","www.porn.com","redporn.net","www.redporn.net",
  "thothub.com","www.thothub.com","celebjihad.com","www.celebjihad.com",
  "fapdungeon.com","www.fapdungeon.com","fapello.com","www.fapello.com",
  "fapster.com","www.fapster.com","fapcat.com","www.fapcat.com","faphero.com","www.faphero.com",
  "pornrevo.com","www.pornrevo.com","scrollerporn.com","www.scrollerporn.com",
  "desi-porntube.com","www.desi-porntube.com","desipapa.com","www.desipapa.com",
  "desi49.com","www.desi49.com",
  "javhihi.com","www.javhihi.com","javbuz.com","www.javbuz.com",
  "jav.guru","www.jav.guru","javdb.com","www.javdb.com","javbus.com","www.javbus.com",
  "r18.com","www.r18.com","shemalepornworld.com","www.shemalepornworld.com",
  "analpornpics.com","www.analpornpics.com","czechav.com","www.czechav.com",
  "czechcasting.com","www.czechcasting.com","legalporno.com","www.legalporno.com",
  "hardx.com","www.hardx.com","wicked.com","www.wicked.com","wickedpictures.com","www.wickedpictures.com",
  "newmaturewomen.com","www.newmaturewomen.com","matureporn.tv","www.matureporn.tv",
  "pornmovies.com","www.pornmovies.com","amateurporn.com","www.amateurporn.com",
  "pornfidelity.com","www.pornfidelity.com","nubiles.net","www.nubiles.net",
  "nubilefilms.com","www.nubilefilms.com","teenfidelity.com","www.teenfidelity.com",
  "puremature.com","www.puremature.com","mature.nl","www.mature.nl",
  "ok.xxx","www.ok.xxx",
  "sexchatster.com","www.sexchatster.com","chatporn.com","www.chatporn.com",
  "freechatnow.com","www.freechatnow.com","chatuz.com","www.chatuz.com",
  "sexpchat.com","www.sexpchat.com","adultchat.net","www.adultchat.net",
  "321sexchat.com","www.321sexchat.com",
  "omegle.com","www.omegle.com","omegle.cc","www.omegle.cc",
  "coomeet.com","www.coomeet.com","shagle.com","www.shagle.com",
  "chatrandom.com","www.chatrandom.com",
  "sexpics.com","www.sexpics.com","pornpics.com","www.pornpics.com",
  "sexpicz.com","www.sexpicz.com","babepedia.com","www.babepedia.com",
  "asshopper.com","www.asshopper.com","tits.com","www.tits.com",
  "boobs.com","www.boobs.com","pussyspace.com","www.pussyspace.com",
  "tinder.com","www.tinder.com","pornforall.org",
  "fapping.com","www.fapping.com","pornxp.com","www.pornxp.com",
  "sxyprn.com","www.sxyprn.com","pornktube.com","www.pornktube.com",
  "pornhost.com","www.pornhost.com","porntrex.com","www.porntrex.com",
  "imgadult.com","www.imgadult.com","adultpic.com","www.adultpic.com",
  "sexphoto.com","www.sexphoto.com","xxxphoto.com","www.xxxphoto.com",
  "pornpics.org","www.pornpics.org","eroticpics.com","www.eroticpics.com",
  "nakedgirls.com","www.nakedgirls.com","hotnakedgirls.com","www.hotnakedgirls.com",
  "beautifulnaked.com","www.beautifulnaked.com","nakedgirls.net","www.nakedgirls.net",
  "naked-chicks.com","www.naked-chicks.com","nakedceleb.com","www.nakedceleb.com",
  "celebnaked.com","www.celebnaked.com","nakedcelebrities.com","www.nakedcelebrities.com",
  "nakedphotos.com","www.nakedphotos.com","nakedwomen.com","www.nakedwomen.com",
  "youngnaked.com","www.youngnaked.com","vintageporn.com","www.vintageporn.com",
  "retroporn.com","www.retroporn.com","classicporn.com","www.classicporn.com",
  "oldporn.com","www.oldporn.com","xvideos.red","www.xvideos.red",
  "xxx.com","www.xxx.com","adult.xyz","www.adult.xyz",
  "sexchat.com","www.sexchat.com","chatsex.com","www.chatsex.com",
  "sexvideo.com","www.sexvideo.com","sexmovies.com","www.sexmovies.com",
  "sexlist.com","www.sexlist.com","sexlinks.com","www.sexlinks.com",
  "pornlinks.com","www.pornlinks.com","adultlinks.com","www.adultlinks.com",
  "pornlist.com","www.pornlist.com","bestporn.com","www.bestporn.com",
  "topporn.com","www.topporn.com","freeporn.com","www.freeporn.com",
  "pornfree.com","www.pornfree.com","freesex.com","www.freesex.com",
  "sexfree.com","www.sexfree.com","nudetube.com","www.nudetube.com",
  "nudevista.com","www.nudevista.com","nudebay.com","www.nudebay.com",
  "sextube.com","www.sextube.com","sextube.tv","www.sextube.tv",
  "xxxjapan.com","www.xxxjapan.com","japaneseporn.com","www.japaneseporn.com",
  "japanporn.com","www.japanporn.com","asiantube.com","www.asiantube.com",
  "asianporn.com","www.asianporn.com","indianporn.com","www.indianporn.com",
  "indiansex.com","www.indiansex.com","indianpornvideos.com","www.indianpornvideos.com"
];

const ADULT_KEYWORDS = [
  "porn","porno","pornographic","pornography","xxx","adult content","nsfw","not safe for work",
  "sex","sexual","sexually","nude","nudity","naked","erotic","erotica",
  "masturbat","orgasm","penis","vagina","genital","clitoris","anal","oral sex","blowjob","cumshot",
  "hentai","yaoi","yuri","escort","prostitut","fuck","fucking","horny","kinky",
  "bdsm","bondage","fetish","camgirl","webcam sex","shemale","transsexual","transgender porn",
  "milf","cougar","incest","taboo porn","bareback","creampie",
  "gangbang","orgy","threesome","striptease","strip club",
  "lolit","child porn","childporn","rape","forced sex","bestiality","zoophilia",
  "sex toy","dildo","vibrator","lingerie","playboy","penthouse","hustler",
  "onlyfans","fansly","cam site","live cam","sex chat","adult chat",
  "dating","hookup","swinging","swinger","adult video","adult movie",
  "xxx video","xxx movie","porn video","porn movie","hardcore","softcore",
  "amateur porn","homemade porn","porn star","pornstar","adult entertainment",
  "busty","big tits","teen porn","barely legal","mature porn","granny porn",
  "gay porn","lesbian porn","interracial porn","pregnant porn","cartoon porn","rule 34",
  "vr porn","virtual reality porn","spank","spanking","panty","panties",
  "wet pussy","tight pussy","huge cock","big dick","squirt","squirting",
  "double penetration","facials","cum on","gangbanged",
  "slut","whore","bitch","fap","fapping","nude pics","naked photos","sex tape",
  "leaked","onlyfans leak","porn games","adult games","hentai game","dirty talk",
  "sex position","kama sutra","clit","clitoral","labia","vulva",
  "erection","ejaculat","seduce","seduction","promiscuous",
  "voyeur","upskirt","downblouse","jerk off","jack off","handjob","hand job",
  "titjob","tit job","rimjob","rim job","pegging","cuckold","cuck","hotwife",
  "pov porn","casting couch","porn audition","explicit","explicit content",
  "adult site","adult website","sex scene","nudism","naturism",
  "massage parlor","dp action","debauchery"
];

const AD_DOMAINS = [
  // ── Core programmatic ad networks ──
  "doubleclick.net", "googleadservices.com", "googlesyndication.com", "googletagmanager.com",
  "google-analytics.com", "googletagservices.com", "adservice.google.com",
  "adnxs.com", "rubiconproject.com", "openx.net", "pubmatic.com", "casalemedia.com",
  "criteo.com", "criteo.net", "criteo.ro", "adsrvr.org", "advertising.com",
  "adtech.com", "adtechus.com", "bluekai.com", "exelator.com", "lotame.com",
  "outbrain.com", "taboola.com", "revcontent.com", "contentad.net",
  "amazon-adsystem.com", "aax.amazon-adsystem.com",
  "quantserve.com", "scorecardresearch.com", "moatads.com", "moat.com",
  "mathtag.com", "media.net", "contextweb.com", "bidswitch.net",
  "sharethrough.com", "sovrn.com", "tribalfusion.com", "turn.com",
  "adzerk.com", "adzerk.net", "betweendigital.com",
  "adform.com", "adform.net", "sizmek.com", "eyeota.net",
  "adsafemedia.com", "adsafety.com", "adition.com",
  "adition.de", "adserver.com", "adserver.de",
  "adtech.de", "adtech.fr", "adtech.jp",
  "adverticum.net", "affili.net", "appnexus.com",
  "appnexus.net", "atdmt.com", "atomx.com",
  "bidr.io", "brightcove.com",
  "burstnet.com", "casalmedia.com", "cdn.engine.4dsply.com",
  "clickadilla.com", "clickbooth.com", "clickfuse.com",
  "clicknexus.com", "clicktag.com", "clickthrutraffic.com",
  "clicksor.com", "clicksot.com", "clipcentric.com",
  "cmadseu.com", "cmadserv.com",
  "cmadssc.com", "cmadsver.com", "cmadsvs.com",
  "cmmegaxml.com", "cmrealtime.com", "cmredir.com",
  "cmredir.net", "cmrss.com", "cmsagent.com",
  "cmsmarket.com", "cmsmelb.com", "cmssimg.com",
  "cmstrack.com", "cmstrack.net", "cnadma.com",
  "cnadma.net", "collective-media.net", "comcluster.com",
  "comcluster.net", "connatix.com", "consentmanager.net",
  "content.ad", "conversantmedia.com", "convertro.com",
  "cookie-script.com", "cpalead.com", "cpmaffiliation.com",
  "cpmstar.com", "cpxinteractive.com", "crowdscience.com", "crwdcntrl.net", "ctasnet.com",
  "dianomi.com", "didna.io",
  "distilnetworks.com", "double-check.com", "doublepimp.com",
  "dpm.demdex.net", "dstillery.com", "dt00.net",
  "dt07.net", "dt08.net", "ebayadvertising.com",
  "effectiverate.com", "efficientcast.com", "exponential.com",
  "extle.com", "eyeblaster.com", "eyeota.com",
  "fanboy.co.nz", "fastclick.net", "flashtalking.com",
  "fmads.net", "focalink.com", "fontdeck.com",
  "forensiq.com", "fortytwelve.com", "freewheel.tv",
  "fuseplatform.com", "fusionads.net", "futureads.com",
  "gannett.com", "gen.ius.com", "getclicky.com",
  "gigya.com", "goodadvert.com", "goodadvert.ru",
  "gostats.com", "gravity.com", "greenbot.com",
  "gridsum.com", "gumgum.com", "hadronid.com",
  "hightrafficads.com", "histats.com", "hitcounter.com",
  "hitlist.com", "hitslink.com", "hurra.com", "hyperbid.com",
  "hyprmx.com", "i.li.cm", "icliveads.com",
  "id5-sync.com", "igaworks.com", "ijj.at",
  "imagecandy.com", "imgadult.com", "inmobi.com",
  "innovid.com", "insightexpress.com", "insightexpressai.com",
  "intellitxt.com", "interclick.com", "intermarkets.net",
  "iprom.com", "iprom.net", "iqm.com",
  "iqm.ru", "i-stats.com", "itfarmads.com",
  "itfarmads.net", "ixiaa.com", "jivox.com",
  "js.gen.ius.com", "jsrdn.com", "juicyads.com",
  "justpremium.com", "kanoodle.com", "keymedia.com",
  "keymedia.hu", "kineticads.com", "kissmetrics.com",
  "kitaralabs.com", "krxd.net", "kueez.com",
  "ladsupply.com", "leadboltads.net", "leadclick.com",
  "leadhound.com", "lifestreetmedia.com",
  "ligatus.com", "lijit.com", "linkwithin.com",
  "list-manage.com", "liveinternet.ru", "liverail.com",
  "longtailvideo.com", "looksmart.com",
  "lucidmedia.com", "madadsmedia.com", "madisonlogic.com",
  "mads.net", "mantisadnetwork.com", "marchex.com",
  "matchbin.com", "maxmind.com", "mb01.com",
  "mdadx.com", "media.4dsply.com", "media6degrees.com",
  "mediaad.org", "mediaforge.com", "mediamath.com",
  "mediaplex.com", "mediascale.com", "mediashakers.com",
  "mediatraffic.com", "meltdsp.com", "meltwater.com",
  "merchant.com", "mgcash.com", "mgid.com",
  "microadinc.com", "microsoftai.com", "microsoftads.com",
  "miralad.com",
  "mobilefuse.com", "mochiads.com",
  "mookie1.com", "moolahmedia.com", "moonshineads.com",
  "mparticle.com", "mr-adult.com", "mrclickz.com",
  "mtvn.com", "mxptint.net",
  "myadmarket.com", "myads.com", "mybloglog.com",
  "mycounter.com", "mymatrixtrack.com", "myvisualiq.com",
  "n360.com", "nads.com", "nanointeractive.com",
  "nativendo.com", "nativeleads.com", "nativepush.com",
  "neodata.net", "netcommunities.com", "netmng.com",
  "netseer.com", "networkedblogs.com", "newads.info",
  "newsmax.com", "nexac.com",
  "nexage.com", "nextclick.com",
  "nformz.com", "ngads.com", "nmtrack.com",
  "notify.io", "nrelate.com", "nuggad.net",
  "numberoneads.com", "o2m.com", "oath.com",
  "objectify.com", "odigital.com", "oewa.at",
  "ojrq.net", "omniture.com", "oncampusad.com",
  "one-by-one.com", "onevision.com", "onlinerewardcenter.com",
  "onm.de", "openads.com", "openx.com",
  "openx.org", "openxenterprise.com", "optmd.com", "orangesoda.com",
  "owneriq.com", "p.adwise.ro", "p.adsymptotic.com",
  "padsdel.com", "pagefair.com", "parsely.com",
  "partage.com", "partner-ads.com", "partnerboost.com",
  "patronads.com", "paypopup.com", "peer39.com",
  "peerfly.com", "pennyweb.com", "performancing.com",
  "performgroup.com", "perfumepromos.com", "permaleads.com",
  "permutive.com", "petamedia.com", "pgmediaserve.com",
  "pgmediasource.com", "pheedo.com", "pictela.com",
  "pixel.quantserve.com", "pixel.sitescout.com", "piximedia.com",
  "plato.com", "playbuzz.com", "plista.com",
  "plugrush.com", "plusperformance.com", "pm14.com",
  "pmd81.com", "pmddserv.com",
  "pointroll.com", "popads.net", "popadscdn.net",
  "popcdn.net", "popclick.net", "popunder.net",
  "popupadvisor.com", "popupaggression.com", "popupalert.com",
  "popupcheck.com", "popupmaker.com", "popupmonster.com",
  "popupnation.com", "popupnetwork.com", "popups.info",
  "popupsearcher.com", "popupstar.com", "popuptraffic.com",
  "popupwise.com", "postmedia.com", "powerlinks.com",
  "ppctracking.com", "precisionclick.com", "premion.com",
  "pricegrabber.com", "primetime.net", "privacymatters.com",
  "pro-market.net", "projectwonderful.com", "prometheus.com",
  "promotionbox.com", "promotions.com", "prosperent.com",
  "prospero.com", "pswec.com", "pubdirecte.com",
  "pulpix.com", "pulse360.com",
  "pushcrew.com", "pushly.com", "px201.com",
  "pxl.sync.com", "quantumads.com",
  "quickplay.com", "quisma.com", "quizegg.com",
  "quizzle.com", "qwerty.com", "radiumone.com",
  "rads.adperfect.com", "rampidads.com", "rapidcache.net",
  "rapidfire.com", "redditads.com", "refinedads.com", "reklamport.com",
  "reklamstore.com", "reklamy.cz", "remixads.com",
  "remox.com", "revimedia.com",
  "reviveads.com", "revrtb.com", "revsci.net",
  "rfihub.com", "riads.com", "richardsonmedia.com",
  "richmedia.com", "rightmedia.com", "ringsad.com",
  "rlcdn.com", "rmads.com", "rmbn.net",
  "roarads.com", "rocketfuel.com", "rossmedia.com",
  "roundads.com", "rowse.com", "rpd.net",
  "rpxcentral.com", "rubiconproject.com", "scanscout.com",
  "scoutanalytics.com",
  "script88.com",
  "scripteagle.com", "secureadserver.com", "secureadvertising.com",
  "sedoparking.com", "segapi.com", "sekindo.com",
  "sensic.net", "serv.ads24h.com", "serv1swork.com",
  "serv2swork.com", "serv3swork.com", "servebom.com",
  "servebom.net", "servecl.com", "servecl.net",
  "servedbyadbutler.com", "servedbyopenx.com", "servedbypubmatic.com",
  "servenami.com", "server-bom.com", "server-bom.net",
  "servercl.com", "servercl.net", "servexcl.com",
  "servexcl.net", "serving-sys.com", "serving123.com",
  "sexinyourcity.com", "sexlist.com", "sextracker.com",
  "sh.adx.com", "shareasale.com", "sharehits.com",
  "sharethrough.com", "shemedia.com", "simpli.fi", "skimresources.com", "skimrocket.com", "smaato.com", "smartadserver.com", "smartclip.com",
  "smartyads.com", "snapads.com",
  "snapengage.com", "snapwidget.com",
  "snxa.com", "socital.com",
  "sociomantic.com", "sortable.com",
  "sparkstudios.com", "spclips.com",
  "specificclick.net", "specificmedia.com", "speedshiftmedia.com", "sponsorads.com",
  "sponsorpay.com", "spootad.com", "spotx.tv", "spotxchange.com",
  "spryad.com",
  "sptag.com", "sptag.net", "sqrcel.com",
  "ssl-images-amazon.com",
  "statcounter.com",
  "static.ads20.com", "static.adtaily.com", "static.criteo.com",
  "static.fastpic.com", "static.fmpub.net", "static.googleadsserving.com",
  "static.media.net", "static.moatads.com", "static.pubmatic.com",
  "static.quantcast.com", "static.shopify.com", "static.taboola.com",
  "static.trafficjunky.com", "static.urbandictionary.com", "static.xxx",
  "stats.24ways.com",
  "stats.blogger.com", "stats.lt", "stats.ticker",
  "stats.webcrawler.com", "stats.wp.com", "statscounter.com",
  "steelhouse.com",
  "steelhousemedia.com", "stickyadstv.com", "streamads.com", "streamray.com",
  "sub2tech.com",
  "sulvo.com", "surgeads.com", "swoopads.com",
  "taboolasyndication.com",
  "talkads.com", "talkfusion.com",
  "tapad.com", "tapger.com", "tapger.lt", "tapger.net",
  "tapit.com", "tapit.net", "tapjoy.com",
  "tapstream.com", "tapzilla.com",
  "targeting.com", "targetix.com",
  "techtracker.com", "textad.com", "textad.net", "textadvertising.com", "textbanner.com",
  "textlink.com", "textlinks.com", "textmedia.com", "textnetwork.com",
  "textrader.com", "textserver.com", "textstream.com", "texttag.com",
  "textwise.com",
  "theadex.com", "theads.com",
  "thetradedesk.com",
  "tickerads.com", "tienad.com",
  "tinyads.com", "titanads.com",
  "topadvert.com", "topads.com", "totalad.com", "totalads.com", "totalmedia.com", "totaltracker.com",
  "touchclarity.com",
  "tpads.com", "tpc.googlesyndication.com",
  "trackad.com", "trackadvertising.com", "tracker.com",
  "tracking.com", "tracking101.com", "tracking202.com",
  "trackingsoft.com", "trackmysales.com", "trackpages.com",
  "trackr.com", "trackset.com",
  "tracksimple.com", "trackurl.com", "tracx.com",
  "tradeadexchange.com", "tradetracker.com",
  "trafficbroker.com", "trafficfactory.com",
  "trafficforce.com", "traffichaus.com", "trafficholder.com",
  "trafficjunky.com", "trafficnetwork.com",
  "trafficplan.com", "trafficrevenue.com",
  "trafficshop.com", "trafficvalor.com",
  "traffiliate.com", "traffinity.com", "traffx.com",
  "tremormedia.com",
  "tribalfusion.com", "triggit.com",
  "triplead.com", "tripleads.com", "triplelift.com", "triplemedia.com",
  "truehits.com", "truehits.net",
  "trustads.com", "trustclick.com", "trustedclick.com",
  "trustedmedia.com", "trustedtrack.com", "trustx.com",
  "tubead.com", "tubemogul.com", "turboads.com"
];

const AD_URL_PATTERNS = [
  /[/.]ad\./i, /[/.]ads\./i, /[/.]adserver/i, /[/.]adbanner/i,
  /[/.]advert/i, /[/.]banner/i, /[/.]pop(?:up|under)?/i,
  /[?&]ad_id=/i, /[?&]ad_=/i, /[?&]banner_id=/i,
  /[?&]utm_source=ad/i, /[?&]utm_medium=ad/i,
  /[?&]affiliate/i, /[?&]aff_id/i, /[?&]clickid=/i,
  /\/ad\//i, /\/ads\//i, /\/banner\//i, /\/popup\//i,
  /\/popunder\//i, /\/sponsor\//i, /\/promotion\//i,
  /\/click\?/i, /\/go\?/i, /\/redirect\?/i,
  /\/out\//i, /\/tracking\//i, /\/affiliate\//i
];

const AD_DOMAIN_SOURCES = [
  {
    // EasyList — the gold standard, same list uBlock Origin uses
    url: "https://easylist.to/easylist/easylist.txt",
    type: "adguard",
    label: "EasyList"
  },
  {
    // EasyPrivacy — tracker blocking
    url: "https://easylist.to/easylist/easyprivacy.txt",
    type: "adguard",
    label: "EasyPrivacy"
  },
  {
    // AdGuard Base — comprehensive ad blocking
    url: "https://filters.adtidy.org/extension/chromium/filters/2.txt",
    type: "adguard",
    label: "AdGuard Base"
  },
  {
    // AdGuard Tracking Protection
    url: "https://filters.adtidy.org/extension/chromium/filters/3.txt",
    type: "adguard",
    label: "AdGuard Tracking"
  },
  {
    // AdGuard Social Media filter (Facebook/Instagram/Twitter ads)
    url: "https://filters.adtidy.org/extension/chromium/filters/4.txt",
    type: "adguard",
    label: "AdGuard Social"
  },
  {
    // StevenBlack hosts — domain-level blocking
    url: "https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts",
    type: "hosts",
    label: "StevenBlack/hosts"
  },
  {
    // uBlock Origin filters — additional rules
    url: "https://raw.githubusercontent.com/uBlockOrigin/uAssets/master/filters/filters.txt",
    type: "adguard",
    label: "uBlock Filters"
  },
  {
    // uBlock Badware risks
    url: "https://raw.githubusercontent.com/uBlockOrigin/uAssets/master/filters/badware.txt",
    type: "adguard",
    label: "uBlock Badware"
  }
];

const AD_SAFE_DOMAINS = [
  "google.com", "googleapis.com", "gstatic.com", "googleusercontent.com",
  "youtube.com", "ytimg.com", "googlevideo.com",
  "facebook.com", "fbcdn.net",
  "x.com", "twimg.com",
  "instagram.com", "cdninstagram.com",
  "reddit.com", "redditmedia.com", "redd.it",
  "wikipedia.org", "wikimedia.org",
  "amazon.com", "amazonaws.com",
  "netflix.com", "nflxvideo.net",
  "spotify.com", "spotifycdn.com",
  "microsoft.com", "live.com", "msn.com",
  "apple.com", "icloud.com", "apple-dns.net",
  "github.com", "githubusercontent.com",
  "stackoverflow.com",
  "zoom.us",
  "discord.com", "discordapp.com", "discord.gg",
  "linkedin.com", "whatsapp.com", "whatsapp.net",
  "t.me", "telegram.org",
  "yahoo.com", "yimg.com",
  "bing.com", "bing.net",
  "baidu.com", "baidustatic.com",
  "duckduckgo.com",
  "quora.com",
  "medium.com",
  "adobe.com", "adobe.io",
  "canva.com",
  "figma.com",
  "notion.com", "notion.so",
  "slack.com",
  "trello.com",
  "asana.com",
  "office.com", "office365.com",
  "docs.google.com", "drive.google.com", "mail.google.com",
  "accounts.google.com", "pay.google.com", "photos.google.com",
  "maps.google.com", "news.google.com", "play.google.com",
  "support.google.com", "developers.google.com",
  "cloudflare.com", "cloudflare.net", "cloudflareinsights.com",
  "cdnjs.com", "cdn.jsdelivr.net", "unpkg.com",
  "jquery.com", "jquery.org",
  "stackpathcdn.com", "stackpath.com",
  "bootstrapcdn.com", "fontawesome.com",
  "fonts.googleapis.com", "fonts.gstatic.com",
  "googleadservices.com"
];

let blocklistData = null;
let RULE_ID_COUNTER = 1;
const MAX_HISTORY = 500;
const MAX_FULL_LOG = 2000;
const ADULT_RULE_LIMIT = 500;

let adBlockData = null;
let AD_RULE_ID_COUNTER = 501;
const MAX_AD_HISTORY = 500;
const MAX_DNR_AD_RULES = 29500;  // Chrome's dynamic rule limit is 30000
const pendingPopupTabs = new Map();

async function logBlockedEntry(url, title, domain, blockType) {
  const result = await chrome.storage.local.get("blockedHistory");
  let history = result.blockedHistory || [];
  const recent = history.find(e => e.url === url && Date.now() - e.timestamp < 30000);
  if (recent) return;
  history.unshift({ url: url || "", title: title || "", domain: domain || "", type: blockType || "domain", timestamp: Date.now() });
  if (history.length > MAX_HISTORY) history = history.slice(0, MAX_HISTORY);
  await chrome.storage.local.set({ blockedHistory: history });
}

async function logFullEntry(url, title, domain, blocked, blockType) {
  const isOn = await chrome.storage.local.get("fullLogging");
  if (!isOn.fullLogging) return;
  const result = await chrome.storage.local.get("fullBrowsingLog");
  let log = result.fullBrowsingLog || [];
  const recent = log.find(e => e.url === url && Date.now() - e.timestamp < 15000);
  if (recent) return;
  log.unshift({ url: url || "", title: title || "", domain: domain || "", blocked: !!blocked, blockType: blockType || "", timestamp: Date.now() });
  if (log.length > MAX_FULL_LOG) log = log.slice(0, MAX_FULL_LOG);
  await chrome.storage.local.set({ fullBrowsingLog: log });
}

async function loadBlocklist() {
  if (blocklistData) return blocklistData;
  const result = await chrome.storage.local.get(["domains", "keywords", "customDomains", "customKeywords"]);
  blocklistData = {
    domains: result.domains || ADULT_DOMAINS,
    keywords: result.keywords || ADULT_KEYWORDS,
    customDomains: result.customDomains || [],
    customKeywords: result.customKeywords || [],
    allDomains: [...(result.domains || ADULT_DOMAINS), ...(result.customDomains || [])],
    allKeywords: [...(result.keywords || ADULT_KEYWORDS), ...(result.customKeywords || [])]
  };
  return blocklistData;
}

async function initializeBlocklist() {
  const result = await chrome.storage.local.get(["domains", "keywords"]);
  if (!result.domains) {
    await chrome.storage.local.set({ domains: ADULT_DOMAINS });
  }
  if (!result.keywords) {
    await chrome.storage.local.set({ keywords: ADULT_KEYWORDS });
  }
  const data = await loadBlocklist();
  await updateDNRRules(data.allDomains);
  await initializeAdBlocking();
}

async function updateDNRRules(domains) {
  const enabled = await chrome.storage.local.get("enabled");
  if (enabled.enabled === false) {
    const allRules = await chrome.declarativeNetRequest.getDynamicRules();
    if (allRules.length > 0) {
      await chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: allRules.map(r => r.id)
      });
    }
    return;
  }

  const allRules = await chrome.declarativeNetRequest.getDynamicRules();
  const allIds = allRules.map(r => r.id);

  const rules = [];
  let id = RULE_ID_COUNTER;
  let count = 0;

  for (const domain of domains) {
    if (count >= ADULT_RULE_LIMIT) break;
    if (!domain || typeof domain !== "string") continue;
    const clean = domain.replace(/^www\./, "");
    if (!clean.includes(".")) continue;
    rules.push({
      id: id++,
      priority: 1,
      action: { type: "block" },
      condition: {
        urlFilter: `||${clean}^`,
        resourceTypes: ["main_frame", "sub_frame"]
      }
    });
    count++;
  }

  const removeIds = allIds.filter(rid => rid < AD_RULE_ID_COUNTER);
  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: removeIds,
    addRules: rules
  });
}

async function loadAdData() {
  if (adBlockData) return adBlockData;
  const result = await chrome.storage.local.get(["adDomains", "adBlocked"]);
  const storedDomains = result.adDomains || AD_DOMAINS;
  const adStats = result.adBlocked || { total: 0, popups: 0, domains: {}, history: [] };

  const adRules = [];
  let id = AD_RULE_ID_COUNTER;
  const domainLimit = Math.min(storedDomains.length, MAX_DNR_AD_RULES);
  for (let i = 0; i < domainLimit; i++) {
    const domain = storedDomains[i];
    if (!domain || typeof domain !== "string") continue;
    const clean = domain.replace(/^www\./, "").toLowerCase().trim();
    if (!clean.includes(".") || clean.includes("*") || clean.includes(" ")) continue;
    if (isSafeAdDomain(clean)) continue;
    adRules.push({
      id: id++,
      priority: 1,
      action: { type: "block" },
      condition: {
        urlFilter: `||${clean}^`,
        resourceTypes: [
          "main_frame", "sub_frame",
          "script", "stylesheet", "image", "font",
          "xmlhttprequest", "ping",
          "media",   // video/audio ads
          "websocket",
          "other"
        ]
      }
    });
  }

  adBlockData = {
    domains: storedDomains,
    adStats: adStats,
    adRules: adRules,
    nextId: id
  };
  return adBlockData;
}

async function initializeAdBlocking() {
  const result = await chrome.storage.local.get("adDomains");
  if (!result.adDomains) {
    await chrome.storage.local.set({ adDomains: AD_DOMAINS });
  }
  const r2 = await chrome.storage.local.get("adBlocked");
  if (!r2.adBlocked) {
    await chrome.storage.local.set({ adBlocked: { total: 0, popups: 0, domains: {}, history: [] } });
  }
  const r3 = await chrome.storage.local.get("adBlockingEnabled");
  if (r3.adBlockingEnabled === undefined) {
    await chrome.storage.local.set({ adBlockingEnabled: true });
  }
  await loadAdData();
  await updateAdDNRRules();
}

async function updateAdDNRRules() {
  const enabled = await chrome.storage.local.get("enabled");
  if (enabled.enabled === false) return;

  const adEnabled = await chrome.storage.local.get("adBlockingEnabled");
  if (adEnabled.adBlockingEnabled === false) return;

  const existingRules = await chrome.declarativeNetRequest.getDynamicRules();
  const adRuleIds = existingRules.filter(r => r.id >= AD_RULE_ID_COUNTER).map(r => r.id);

  const data = await loadAdData();

  if (adRuleIds.length > 0 || data.adRules.length > 0) {
    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: adRuleIds,
      addRules: data.adRules
    });
  }
}

async function logAdBlockedEntry(url, domain, blockType) {
  const r = await chrome.storage.local.get("adBlocked");
  const stats = r.adBlocked || { total: 0, popups: 0, domains: {}, history: [] };
  stats.total++;
  if (blockType === "popup") stats.popups++;
  if (domain) {
    stats.domains[domain] = (stats.domains[domain] || 0) + 1;
  }
  stats.history.unshift({ url: url || "", domain: domain || "", type: blockType || "ad", timestamp: Date.now() });
  if (stats.history.length > MAX_AD_HISTORY) stats.history = stats.history.slice(0, MAX_AD_HISTORY);
  await chrome.storage.local.set({ adBlocked: stats });
  adBlockData = null;
}

async function getAdStats() {
  const r = await chrome.storage.local.get("adBlocked");
  const stats = r.adBlocked || { total: 0, popups: 0, domains: {}, history: [] };
  const now = Date.now();
  const oneDay = 86400000;
  const oneWeek = 604800000;
  const today = stats.history.filter(e => now - e.timestamp < oneDay).length;
  const thisWeek = stats.history.filter(e => now - e.timestamp < oneWeek).length;
  const uniqueDomains = Object.keys(stats.domains).length;

  const domainFreq = {};
  stats.history.forEach(e => { if (e.domain) domainFreq[e.domain] = (domainFreq[e.domain] || 0) + 1; });
  const topDomains = Object.entries(domainFreq).sort((a, b) => b[1] - a[1]).slice(0, 5);

  const adEnabled = await chrome.storage.local.get("adBlockingEnabled");

  return {
    total: stats.total,
    popups: stats.popups,
    today,
    thisWeek,
    uniqueDomains,
    topDomains,
    history: stats.history,
    enabled: adEnabled.adBlockingEnabled !== false
  };
}

function isAdUrl(url) {
  if (!url) return false;
  try {
    const purl = new URL(url);
    const hostname = purl.hostname.replace(/^www\./, "");
    const fullUrl = url.toLowerCase();

    const checkList = adBlockData && adBlockData.domains ? adBlockData.domains : AD_DOMAINS;
    for (const domain of checkList) {
      const clean = domain.replace(/^www\./, "");
      if (hostname === clean || hostname.endsWith("." + clean)) return true;
    }

    for (const pattern of AD_URL_PATTERNS) {
      if (pattern.test(fullUrl)) return true;
    }

    return false;
  } catch {
    return false;
  }
}

function isSafeAdDomain(hostname) {
  const h = hostname.replace(/^www\./, "").toLowerCase();
  for (const d of AD_SAFE_DOMAINS) {
    if (h === d || h.endsWith("." + d)) return true;
  }
  return false;
}

function parseHostsLine(line) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith("!")) return null;
  const parts = trimmed.split(/\s+/);
  if (parts.length < 2) return null;
  const ip = parts[0].toLowerCase();
  if (ip !== "0.0.0.0" && ip !== "127.0.0.1" && ip !== "::1") return null;
  const domain = parts[1].toLowerCase().replace(/^www\./, "");
  if (!domain || !domain.includes(".") || domain.includes("#")) return null;
  if (domain === "localhost" || domain === "localhost.localdomain" || domain.endsWith(".local")) return null;
  return domain;
}

function parseAdguardLine(line) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("!") || trimmed.startsWith("#")) return null;
  // Skip cosmetic, exception, and non-blocking rules
  if (trimmed.startsWith("@@")) return null;   // whitelist rule
  if (trimmed.includes("##")) return null;     // cosmetic rule
  if (trimmed.includes("#@#")) return null;    // cosmetic exception
  if (trimmed.includes("#?#")) return null;    // extended CSS
  if (trimmed.includes("$generichide")) return null;
  if (trimmed.includes("$elemhide")) return null;

  // Standard adblock domain rule: ||ads.example.com^
  const match = trimmed.match(/^\|\|([a-zA-Z0-9]([a-zA-Z0-9\-]*\.)+[a-zA-Z]{2,})\^/);
  if (match) {
    const domain = match[1].toLowerCase().replace(/^www\./, "");
    if (domain.includes(".") && !isSafeAdDomain(domain)) return domain;
  }
  return null;
}

function parseDomainListLine(line) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith("!") || trimmed.startsWith("[")) return null;
  const domain = trimmed.replace(/^www\./, "").toLowerCase();
  if (domain.includes(".") && !domain.includes(" ") && !domain.includes("/") && !domain.includes("*")) {
    return domain;
  }
  return null;
}

async function fetchAdDomainsFromSources(onProgress) {
  const allDomains = new Set();
  const errors = [];

  for (const source of AD_DOMAIN_SOURCES) {
    try {
      if (onProgress) onProgress(`Fetching from ${source.label}...`);
      const response = await fetch(source.url, { signal: AbortSignal.timeout(30000) });
      if (!response.ok) {
        errors.push(`${source.label}: HTTP ${response.status}`);
        continue;
      }
      const text = await response.text();
      let count = 0;

      if (source.type === "hosts") {
        const lines = text.split("\n");
        for (const line of lines) {
          const domain = parseHostsLine(line);
          if (domain) {
            allDomains.add(domain);
            count++;
          }
        }
      } else if (source.type === "adguard") {
        const lines = text.split("\n");
        for (const line of lines) {
          const domain = parseAdguardLine(line);
          if (domain) {
            allDomains.add(domain);
            count++;
          }
        }
      } else {
        const lines = text.split("\n");
        for (const line of lines) {
          const domain = parseDomainListLine(line);
          if (domain) {
            allDomains.add(domain);
            count++;
          }
        }
      }

      if (onProgress) onProgress(`${source.label}: ${count} domains found`);
    } catch (e) {
      errors.push(`${source.label}: ${e.message}`);
    }
  }

  if (allDomains.size === 0 && errors.length > 0) {
    throw new Error("Failed to fetch from all sources: " + errors.join("; "));
  }

  return { domains: [...allDomains], errors };
}

async function updateAdDomains(onProgress) {
  if (onProgress) onProgress("Starting ad domain update from web sources...");

  const result = await fetchAdDomainsFromSources(onProgress);
  let fetchedDomains = result.domains;

  fetchedDomains = fetchedDomains.filter(d => !isSafeAdDomain(d));

  fetchedDomains = [...new Set(fetchedDomains)];

  fetchedDomains.sort();

  if (onProgress) onProgress(`Total unique ad domains after filtering: ${fetchedDomains.length.toLocaleString()}`);

  if (fetchedDomains.length < 1000) {
    if (onProgress) onProgress("WARNING: Only got " + fetchedDomains.length + " domains, keeping existing list as fallback.");
    const existing = await chrome.storage.local.get("adDomains");
    if (existing.adDomains && existing.adDomains.length > fetchedDomains.length) {
      fetchedDomains = existing.adDomains;
    }
  }

  await chrome.storage.local.set({
    adDomains: fetchedDomains,
    adDomainsLastUpdate: Date.now(),
    adDomainsSource: "web",
    adDomainsCount: fetchedDomains.length
  });

  adBlockData = null;

  await loadAdData();
  await updateAdDNRRules();

  if (onProgress) onProgress(`Done! ${fetchedDomains.length.toLocaleString()} ad domains loaded.`);

  return { count: fetchedDomains.length, errors: result.errors };
}

async function getAdDomainStatus() {
  const r = await chrome.storage.local.get(["adDomains", "adDomainsLastUpdate", "adDomainsSource", "adDomainsCount", "adDomainsUpdateError"]);
  const builtinCount = AD_DOMAINS.length;
  return {
    storedCount: r.adDomains ? r.adDomains.length : builtinCount,
    builtinCount,
    lastUpdate: r.adDomainsLastUpdate || null,
    source: r.adDomainsSource || "builtin",
    error: r.adDomainsUpdateError || null
  };
}

async function isEnabled() {
  const result = await chrome.storage.local.get("enabled");
  return result.enabled !== false;
}

async function hasPassword() {
  const result = await chrome.storage.local.get("password");
  return !!result.password;
}

async function verifyPassword(input) {
  const result = await chrome.storage.local.get("password");
  if (!result.password) return true;
  const hash = await sha256(input);
  return hash === result.password;
}

async function setPassword(newPassword) {
  if (!newPassword || newPassword.length < 4) return false;
  const hash = await sha256(newPassword);
  await chrome.storage.local.set({ password: hash });
  return true;
}

async function removePassword() {
  await chrome.storage.local.remove("password");
}

async function sha256(str) {
  const encoder = new TextEncoder();
  const data = encoder.encode(str);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

async function autoUpdateAdDomains() {
  try {
    const r = await chrome.storage.local.get("adDomainsLastUpdate");
    const lastUpdate = r.adDomainsLastUpdate || 0;
    const oneDay = 86400000;
    if (Date.now() - lastUpdate < oneDay) return;
    await updateAdDomains();
  } catch (e) {
    console.warn("Ad domain auto-update failed:", e.message);
    await chrome.storage.local.set({ adDomainsUpdateError: e.message });
  }
}

async function clearAllDNRRules() {
  const existing = await chrome.declarativeNetRequest.getDynamicRules();
  if (existing.length > 0) {
    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: existing.map(r => r.id)
    });
  }
}

chrome.runtime.onInstalled.addListener(async (details) => {
  await clearAllDNRRules();
  await initializeBlocklist();
  if (details.reason === "install" || details.reason === "update") {
    chrome.alarms.create("updateAdDomains", { delayInMinutes: 2 });
    autoUpdateAdDomains();
  }
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === "updateAdDomains") {
    autoUpdateAdDomains();
  }
});

chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (changeInfo.status !== "loading" || !tab.url) return;
  const enabled = await isEnabled();
  if (!enabled) return;
  try {
    const purl = new URL(tab.url);
    if (purl.protocol !== "http:" && purl.protocol !== "https:") return;
    const hostname = purl.hostname.replace(/^www\./, "");
    const data = await loadBlocklist();
    let blocked = false;
    for (const domain of data.allDomains) {
      const clean = domain.replace(/^www\./, "");
      if (hostname === clean || hostname.endsWith("." + clean)) {
        await logBlockedEntry(tab.url, tab.title || "", hostname, "domain");
        blocked = true;
        break;
      }
    }

    if (!blocked && isAdUrl(tab.url)) {
      const adEnabled = await chrome.storage.local.get("adBlockingEnabled");
      if (adEnabled.adBlockingEnabled !== false) {
        await logAdBlockedEntry(tab.url, hostname, "ad");
      }
    }

    if (pendingPopupTabs.has(tabId)) {
      pendingPopupTabs.delete(tabId);
      if (!blocked && isAdUrl(tab.url)) {
        const adEnabled = await chrome.storage.local.get("adBlockingEnabled");
        if (adEnabled.adBlockingEnabled !== false) {
          chrome.tabs.remove(tabId).catch(() => {});
          await logAdBlockedEntry(tab.url, hostname, "popup");
        }
      }
    }

    await logFullEntry(tab.url, tab.title || "", hostname, blocked, blocked ? "domain" : "");
  } catch {}
});

chrome.tabs.onCreated.addListener(async (tab) => {
  const adEnabled = await chrome.storage.local.get("adBlockingEnabled");
  if (adEnabled.adBlockingEnabled === false) return;

  if (tab.openerTabId && tab.url) {
    try {
      const purl = new URL(tab.url);
      if (purl.protocol === "http:" || purl.protocol === "https:") {
        if (isAdUrl(tab.url)) {
          chrome.tabs.remove(tab.id).catch(() => {});
          const hostname = purl.hostname.replace(/^www\./, "");
          logAdBlockedEntry(tab.url, hostname, "popup");
        }
      }
    } catch {}
  }
  if (tab.openerTabId && (!tab.url || tab.url === "about:blank" || tab.url === "")) {
    pendingPopupTabs.set(tab.id, Date.now());
    setTimeout(() => { pendingPopupTabs.delete(tab.id); }, 10000);
  }
});

chrome.windows.onCreated.addListener(async (window) => {
  const adEnabled = await chrome.storage.local.get("adBlockingEnabled");
  if (adEnabled.adBlockingEnabled === false) return;

  if (window.type === "popup") {
    chrome.tabs.query({ windowId: window.id }, (tabs) => {
      for (const tab of tabs) {
        if (tab.url && tab.url !== "about:blank" && isAdUrl(tab.url)) {
          chrome.tabs.remove(tab.id).catch(() => {});
          try {
            const purl = new URL(tab.url);
            const hostname = purl.hostname.replace(/^www\./, "");
            logAdBlockedEntry(tab.url, hostname, "popup");
          } catch {}
        }
        if (!tab.url || tab.url === "about:blank" || tab.url === "") {
          pendingPopupTabs.set(tab.id, Date.now());
          setTimeout(() => { pendingPopupTabs.delete(tab.id); }, 10000);
        }
      }
    });
  }
});

chrome.webNavigation.onCreatedNavigationTarget.addListener(async (details) => {
  const adEnabled = await chrome.storage.local.get("adBlockingEnabled");
  if (adEnabled.adBlockingEnabled === false) return;

  const tabId = details.tabId;
  pendingPopupTabs.set(tabId, Date.now());
  setTimeout(() => { pendingPopupTabs.delete(tabId); }, 10000);
  if (details.url && isAdUrl(details.url)) {
    chrome.tabs.remove(tabId).catch(() => {});
    try {
      const purl = new URL(details.url);
      const hostname = purl.hostname.replace(/^www\./, "");
      logAdBlockedEntry(details.url, hostname, "popup");
    } catch {}
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  const handler = {
    async "getStatus"() {
      const [enabled, pw] = await Promise.all([isEnabled(), hasPassword()]);
      const data = await loadBlocklist();
      sendResponse({
        enabled,
        hasPassword: pw,
        domainCount: data.allDomains.length,
        keywordCount: data.allKeywords.length
      });
    },
    async "toggleEnabled"() {
      const current = await isEnabled();
      const newState = !current;
      await chrome.storage.local.set({ enabled: newState });
      if (newState) {
        const data = await loadBlocklist();
        await updateDNRRules(data.allDomains);
        await updateAdDNRRules();
      } else {
        await chrome.declarativeNetRequest.updateDynamicRules({
          removeRuleIds: (await chrome.declarativeNetRequest.getDynamicRules()).map(r => r.id)
        });
      }
      sendResponse({ enabled: newState });
    },
    async "verifyPassword"(msg) {
      const valid = await verifyPassword(msg.password);
      sendResponse({ valid });
    },
    async "setPassword"(msg) {
      const success = await setPassword(msg.password);
      sendResponse({ success });
    },
    async "removePassword"() {
      await removePassword();
      sendResponse({ success: true });
    },
    async "hasPassword"() {
      const pw = await hasPassword();
      sendResponse({ hasPassword: pw });
    },
    async "getBlocklist"() {
      const data = await loadBlocklist();
      sendResponse({
        domains: data.allDomains,
        keywords: data.allKeywords,
        customDomains: data.customDomains,
        customKeywords: data.customKeywords
      });
    },
    async "addCustomDomain"(msg) {
      const data = await loadBlocklist();
      const domain = msg.domain.toLowerCase().trim();
      if (!domain || data.allDomains.includes(domain)) {
        sendResponse({ success: false, message: "Domain already in list" });
        return;
      }
      const customDomains = [...data.customDomains, domain];
      await chrome.storage.local.set({ customDomains });
      blocklistData = null;
      const newData = await loadBlocklist();
      await updateDNRRules(newData.allDomains);
      sendResponse({ success: true });
    },
    async "addCustomKeyword"(msg) {
      const data = await loadBlocklist();
      const keyword = msg.keyword.toLowerCase().trim();
      if (!keyword || data.allKeywords.includes(keyword)) {
        sendResponse({ success: false, message: "Keyword already in list" });
        return;
      }
      const customKeywords = [...data.customKeywords, keyword];
      await chrome.storage.local.set({ customKeywords });
      blocklistData = null;
      sendResponse({ success: true });
    },
    async "removeCustomDomain"(msg) {
      const data = await loadBlocklist();
      const customDomains = data.customDomains.filter(d => d !== msg.domain);
      await chrome.storage.local.set({ customDomains });
      blocklistData = null;
      const newData = await loadBlocklist();
      await updateDNRRules(newData.allDomains);
      sendResponse({ success: true });
    },
    async "removeCustomKeyword"(msg) {
      const data = await loadBlocklist();
      const customKeywords = data.customKeywords.filter(k => k !== msg.keyword);
      await chrome.storage.local.set({ customKeywords });
      blocklistData = null;
      sendResponse({ success: true });
    },
    async "logBlock"(msg) {
      await logBlockedEntry(msg.url, msg.title, msg.domain, msg.blockType);
      await logFullEntry(msg.url, msg.title, msg.domain, true, msg.blockType);
      sendResponse({ success: true });
    },
    async "getBlockedHistory"() {
      const result = await chrome.storage.local.get("blockedHistory");
      sendResponse({ history: result.blockedHistory || [] });
    },
    async "clearBlockedHistory"() {
      await chrome.storage.local.remove("blockedHistory");
      sendResponse({ success: true });
    },
    async "logFullEntry"(msg) {
      await logFullEntry(msg.url, msg.title, msg.domain, msg.blocked, msg.blockType);
      sendResponse({ success: true });
    },
    async "getFullLog"() {
      const r = await chrome.storage.local.get("fullBrowsingLog");
      sendResponse({ log: r.fullBrowsingLog || [] });
    },
    async "clearFullLog"() {
      await chrome.storage.local.remove("fullBrowsingLog");
      sendResponse({ success: true });
    },
    async "toggleFullLogging"(msg) {
      await chrome.storage.local.set({ fullLogging: msg.enabled });
      sendResponse({ enabled: msg.enabled });
    },
    async "getFullLoggingStatus"() {
      const r = await chrome.storage.local.get("fullLogging");
      sendResponse({ enabled: r.fullLogging || false });
    },
    async "getAdStats"() {
      const stats = await getAdStats();
      sendResponse(stats);
    },
    async "clearAdHistory"() {
      await chrome.storage.local.set({ adBlocked: { total: 0, popups: 0, domains: {}, history: [] } });
      adBlockData = null;
      sendResponse({ success: true });
    },
    async "toggleAdBlocking"(msg) {
      await chrome.storage.local.set({ adBlockingEnabled: msg.enabled });
      if (msg.enabled) {
        await loadAdData();
        await updateAdDNRRules();
      } else {
        const existingRules = await chrome.declarativeNetRequest.getDynamicRules();
        const adRuleIds = existingRules.filter(r => r.id >= AD_RULE_ID_COUNTER).map(r => r.id);
        if (adRuleIds.length > 0) {
          await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds: adRuleIds });
        }
      }
      sendResponse({ enabled: msg.enabled });
    },
    async "logAdBlock"(msg) {
      await logAdBlockedEntry(msg.url, msg.domain, msg.blockType || "ad");
      sendResponse({ success: true });
    },
    async "getAdDomainStatus"() {
      const status = await getAdDomainStatus();
      sendResponse(status);
    },
    async "updateAdDomains"(msg) {
      try {
        const result = await updateAdDomains((progress) => {
          chrome.runtime.sendMessage({ type: "adUpdateProgress", progress }).catch(() => {});
        });
        sendResponse({ success: true, count: result.count, errors: result.errors });
      } catch (e) {
        await chrome.storage.local.set({ adDomainsUpdateError: e.message });
        const isNetworkError = e.message && (
          e.message.toLowerCase().includes("fetch") ||
          e.message.toLowerCase().includes("network") ||
          e.message.toLowerCase().includes("failed to fetch")
        );
        sendResponse({ success: false, error: e.message, retryLater: isNetworkError });
      }
    },
    async "getAdDomains"() {
      const r = await chrome.storage.local.get("adDomains");
      sendResponse({ domains: r.adDomains || AD_DOMAINS });
    },

    // ── Site Manager ──
    async "getSiteManager"() {
      const r = await chrome.storage.local.get(["approvedSites", "blockedSites"]);
      sendResponse({
        approved: r.approvedSites || [],
        blocked:  r.blockedSites  || []
      });
    },
    async "approveSite"(msg) {
      const domain = msg.domain.toLowerCase().trim().replace(/^www\./, "");
      if (!domain) { sendResponse({ success: false }); return; }
      const r = await chrome.storage.local.get(["approvedSites", "blockedSites"]);
      const approved = r.approvedSites || [];
      const blocked  = (r.blockedSites  || []).filter(d => d !== domain);
      if (!approved.includes(domain)) approved.push(domain);
      await chrome.storage.local.set({ approvedSites: approved, blockedSites: blocked });
      // Remove from adult DNR block rules if present
      blocklistData = null;
      sendResponse({ success: true });
    },
    async "blockSite"(msg) {
      const domain = msg.domain.toLowerCase().trim().replace(/^www\./, "");
      if (!domain) { sendResponse({ success: false }); return; }
      const r = await chrome.storage.local.get(["approvedSites", "blockedSites"]);
      const blocked  = r.blockedSites  || [];
      const approved = (r.approvedSites || []).filter(d => d !== domain);
      if (!blocked.includes(domain)) blocked.push(domain);
      await chrome.storage.local.set({ blockedSites: blocked, approvedSites: approved });
      sendResponse({ success: true });
    },
    async "removeSiteRule"(msg) {
      const domain = msg.domain.toLowerCase().trim().replace(/^www\./, "");
      const r = await chrome.storage.local.get(["approvedSites", "blockedSites"]);
      const approved = (r.approvedSites || []).filter(d => d !== domain);
      const blocked  = (r.blockedSites  || []).filter(d => d !== domain);
      await chrome.storage.local.set({ approvedSites: approved, blockedSites: blocked });
      sendResponse({ success: true });
    },
    async "getSiteStatus"(msg) {
      const domain = msg.domain.toLowerCase().replace(/^www\./, "");
      const r = await chrome.storage.local.get(["approvedSites", "blockedSites"]);
      const approved = r.approvedSites || [];
      const blocked  = r.blockedSites  || [];
      const isApproved = approved.some(d => domain === d || domain.endsWith("." + d));
      const isBlocked  = blocked.some( d => domain === d || domain.endsWith("." + d));
      sendResponse({ approved: isApproved, blocked: isBlocked });
    }
  };

  if (handler[message.type]) {
    handler[message.type](message);
  }
  return true;
});
