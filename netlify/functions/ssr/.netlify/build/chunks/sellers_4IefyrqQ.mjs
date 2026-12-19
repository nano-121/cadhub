import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { h as InvalidComponentArgs, q as AstroError } from "./errors-data_CUh2Adt7.mjs";
import { _ as unescapeHTML, d as renderHead, f as createRenderInstruction, h as addAttribute, l as renderTemplate, o as renderSlot, r as renderComponent, u as maybeRenderHead } from "./server_8AExINAG.mjs";
import { t as createAstro } from "./compiler_DwoqQ5Ie.mjs";
// node_modules/@astrojs/runtime/dist/internal/server/astro-component.js
function validateArgs(args) {
	if (args.length !== 3) return false;
	if (!args[0] || typeof args[0] !== "object") return false;
	return true;
}
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = (...args) => {
		if (!validateArgs(args)) throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(...args);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// src/components/SiteHeader.astro
createAstro("https://cadhub.texvo.in");
var $$SiteHeader = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SiteHeader;
	const base = "/".endsWith("/") ? "/" : `//`;
	const path = Astro.url.pathname.replace(/\/+$/, "") || "/";
	const homePath = base.replace(/\/+$/, "") || "/";
	const bundlesPath = `${base}bundles`.replace(/\/+$/, "") || "/bundles";
	const blogPath = `${base}blog`.replace(/\/+$/, "") || "/blog";
	const faqPath = `${base}faq`.replace(/\/+$/, "") || "/faq";
	const sellerPath = `${base}seller`.replace(/\/+$/, "") || "/seller";
	return renderTemplate`${maybeRenderHead($$result)}<header data-astro-cid-fzpbxy5g><div class="wrap" data-astro-cid-fzpbxy5g><a class="logo"${addAttribute(base, "href")} aria-label="CAD Hub home" data-astro-cid-fzpbxy5g><img class="logo-light"${addAttribute(`${base}files/logo-dark.svg`, "src")} alt="CAD Hub" height="32" data-astro-cid-fzpbxy5g><img class="logo-dark"${addAttribute(`${base}files/logo.svg`, "src")} alt="CAD Hub" height="32" data-astro-cid-fzpbxy5g></a><label class="search" data-astro-cid-fzpbxy5g><span class="sr-only" data-astro-cid-fzpbxy5g>Search designs</span><input type="search" id="search-input" placeholder="Search rings, pendants, earrings, bangles" autocomplete="off" data-astro-cid-fzpbxy5g></label><div class="header-tools" data-astro-cid-fzpbxy5g><details class="nav-menu" data-astro-cid-fzpbxy5g><summary aria-label="Open menu" data-astro-cid-fzpbxy5g><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" data-astro-cid-fzpbxy5g><line x1="4" y1="7" x2="20" y2="7" data-astro-cid-fzpbxy5g></line><line x1="4" y1="12" x2="20" y2="12" data-astro-cid-fzpbxy5g></line><line x1="4" y1="17" x2="20" y2="17" data-astro-cid-fzpbxy5g></line></svg><span class="menu-label" data-astro-cid-fzpbxy5g>Menu</span><svg class="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-fzpbxy5g><polyline points="6 9 12 15 18 9" data-astro-cid-fzpbxy5g></polyline></svg></summary><nav class="nav-panel" aria-label="Main navigation" data-astro-cid-fzpbxy5g><a${addAttribute(base, "href")}${addAttribute(path === homePath ? "page" : void 0, "aria-current")} data-astro-cid-fzpbxy5g>Browse</a><a${addAttribute(`${base}bundles/`, "href")}${addAttribute(path === bundlesPath ? "page" : void 0, "aria-current")} data-astro-cid-fzpbxy5g>All bundles</a><a${addAttribute(`${base}blog/`, "href")}${addAttribute(path === blogPath || path.startsWith(`${blogPath}/`) ? "page" : void 0, "aria-current")} data-astro-cid-fzpbxy5g>Blog</a><a${addAttribute(`${base}faq/`, "href")}${addAttribute(path === faqPath ? "page" : void 0, "aria-current")} data-astro-cid-fzpbxy5g>FAQ</a><a class="nav-seller"${addAttribute(`${base}seller/`, "href")}${addAttribute(path === sellerPath ? "page" : void 0, "aria-current")} data-astro-cid-fzpbxy5g>Become a seller</a></nav></details><a class="btn seller-btn"${addAttribute(`${base}seller/`, "href")} data-astro-cid-fzpbxy5g>Become a seller</a><a class="btn2 cart-link"${addAttribute(`${base}checkout/`, "href")} id="cartlink" aria-label="Cart, 0 items" data-astro-cid-fzpbxy5g><svg class="cart-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-fzpbxy5g><circle cx="9" cy="20" r="1" data-astro-cid-fzpbxy5g></circle><circle cx="18" cy="20" r="1" data-astro-cid-fzpbxy5g></circle><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 8H7" data-astro-cid-fzpbxy5g></path></svg><span class="cart-word" data-astro-cid-fzpbxy5g>Cart · </span><span id="cartcount" data-astro-cid-fzpbxy5g>0</span></a><!-- Theme toggle --><button class="theme-toggle" id="theme-toggle" aria-label="Toggle theme" title="Toggle light / dark theme" data-astro-cid-fzpbxy5g><!-- Moon icon — shown in light mode --><svg class="icon-moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-fzpbxy5g><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" data-astro-cid-fzpbxy5g></path></svg><!-- Sun icon — shown in dark mode --><svg class="icon-sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-fzpbxy5g><circle cx="12" cy="12" r="5" data-astro-cid-fzpbxy5g></circle><line x1="12" y1="1" x2="12" y2="3" data-astro-cid-fzpbxy5g></line><line x1="12" y1="21" x2="12" y2="23" data-astro-cid-fzpbxy5g></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" data-astro-cid-fzpbxy5g></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" data-astro-cid-fzpbxy5g></line><line x1="1" y1="12" x2="3" y2="12" data-astro-cid-fzpbxy5g></line><line x1="21" y1="12" x2="23" y2="12" data-astro-cid-fzpbxy5g></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" data-astro-cid-fzpbxy5g></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" data-astro-cid-fzpbxy5g></line></svg></button></div></div></header>${renderScript($$result, "/home/runner/work/cadhub/cadhub/cadhub-astro/src/components/SiteHeader.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/runner/work/cadhub/cadhub/cadhub-astro/src/components/SiteHeader.astro", void 0);
// src/components/AppDialog.astro
var $$AppDialog = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<dialog id="dlg" aria-labelledby="dt" data-astro-cid-6wqfygsf><div id="dbody" data-astro-cid-6wqfygsf></div></dialog>`;
}, "/home/runner/work/cadhub/cadhub/cadhub-astro/src/components/AppDialog.astro", void 0);
// src/layouts/Layout.astro
createAstro("https://cadhub.texvo.in");
var $$Layout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Layout;
	const base = "/".endsWith("/") ? "/" : `//`;
	const { title = "CAD Hub – Jewellery CAD Designs", description = "Browse curated jewellery CAD design bundles and individual 3DM, STL, STEP, and OBJ files ready for casting and 3D printing.", keywords, image = `${base}files/logo-short.svg`, preloadImage, ogType = "website", ogUrl, noindex = false, jsonLd } = Astro.props;
	const keywordsContent = Array.isArray(keywords) ? keywords.filter(Boolean).join(", ") : keywords || "";
	const siteOrigin = Astro.site ? Astro.site.toString().replace(/\/+$/, "") : "https://cadhub.texvo.in";
	const resolvedOgUrl = ogUrl ? new URL(ogUrl, siteOrigin).toString() : new URL(Astro.url.pathname, siteOrigin).toString();
	const canonicalUrl = resolvedOgUrl;
	const ogImageUrl = /^(https?:)?\/\//i.test(image) ? image : new URL(image.startsWith("/") ? image : `${base}${image}`, siteOrigin).toString();
	return renderTemplate`<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>${title}</title><meta name="description"${addAttribute(description, "content")}>${keywordsContent && renderTemplate`<meta name="keywords"${addAttribute(keywordsContent, "content")}>`}<meta name="robots"${addAttribute(noindex ? "noindex, nofollow" : "index, follow", "content")}><link rel="canonical"${addAttribute(canonicalUrl, "href")}><link rel="sitemap" type="application/xml" title="Sitemap"${addAttribute(`${base}sitemap.xml`, "href")}><!-- Open Graph --><meta property="og:site_name" content="CAD Hub"><meta property="og:type"${addAttribute(ogType, "content")}><meta property="og:title"${addAttribute(title, "content")}><meta property="og:description"${addAttribute(description, "content")}><meta property="og:url"${addAttribute(resolvedOgUrl, "content")}><meta property="og:image"${addAttribute(ogImageUrl, "content")}><!-- Twitter Card --><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"${addAttribute(title, "content")}><meta name="twitter:description"${addAttribute(description, "content")}><meta name="twitter:image"${addAttribute(ogImageUrl, "content")}>${jsonLd && renderTemplate`<script type="application/ld+json">${unescapeHTML(JSON.stringify(jsonLd))}<\/script>`}<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-TWQ8224Q"><\/script><script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
  <\/script><link rel="icon" type="image/svg+xml"${addAttribute(`${base}files/logo-short.svg`, "href")}><link rel="dns-prefetch" href="https://objectstorage.ap-mumbai-1.oraclecloud.com"><link rel="preconnect" href="https://objectstorage.ap-mumbai-1.oraclecloud.com" crossorigin>${preloadImage && renderTemplate`<link rel="preload" as="image"${addAttribute(preloadImage, "href")} fetchpriority="high">`}<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:wght@600;700&display=swap" media="print" onload="this.media='all'"><noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:wght@600;700&display=swap"></noscript><!-- Apply saved theme before first paint to avoid flash --><script>
    (function() {
      var saved = localStorage.getItem('cadhub-theme');
      // Default is light; only apply dark if explicitly saved
      if (saved === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
      }
    })();
  <\/script>${renderHead($$result)}</head><body>${renderComponent($$result, "SiteHeader", $$SiteHeader, {})}<div id="app" role="main">${renderSlot($$result, $$slots["default"])}</div><footer class="wrap" style="margin-top:48px;padding-top:24px;padding-bottom:32px;border-top:1px solid var(--line);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px"><p class="m" style="font-size:13px">CAD Hub — Curated 3DM, STL, STEP &amp; OBJ jewellery CAD designs ready for 3D printing and casting.</p><nav aria-label="Footer navigation" style="display:flex;flex-wrap:wrap;gap:16px;font-size:14px"><a${addAttribute(base, "href")}>Browse</a><a${addAttribute(`${base}bundles/`, "href")}>All bundles</a><a${addAttribute(`${base}blog/`, "href")}>Blog</a><a${addAttribute(`${base}faq/`, "href")}>FAQ</a><a${addAttribute(`${base}seller/`, "href")}>Become a seller</a></nav></footer>${renderComponent($$result, "AppDialog", $$AppDialog, {})}${renderScript($$result, "/home/runner/work/cadhub/cadhub/cadhub-astro/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts")}</body></html>`;
}, "/home/runner/work/cadhub/cadhub/cadhub-astro/src/layouts/Layout.astro", void 0);
// src/data/bundles/100-3dm-stl-paper-casting-ring.json
var _100_3dm_stl_paper_casting_ring_exports = /* @__PURE__ */ __exportAll({
	category: () => category$34,
	default: () => _100_3dm_stl_paper_casting_ring_default,
	description: () => description$34,
	file_name: () => file_name$34,
	formats: () => formats$34,
	name: () => name$34,
	page_count: () => 100,
	pages: () => pages$34,
	price_bundle: () => price_bundle$34,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$34,
	seo: () => seo$34,
	slug: () => slug$34
});
var slug$34 = "100-3dm-stl-paper-casting-ring";
var file_name$34 = "100 3dm stl paper casting ring.pdf";
var name$34 = "100 3DM STL Paper Casting Ring";
var category$34 = "Rings";
var formats$34 = ["3DM", "STL"];
var price_bundle$34 = 6e3;
var seller_phone$34 = "7838570557";
var description$34 = "100 3DM STL Paper Casting Ring: 100 rings CAD designs in 3DM, STL format by skd for ₹6,000. Ready for 3D printing and lost-wax casting.";
var seo$34 = {
	"title": "100 3DM STL Paper Casting Ring – 100 Rings CAD Designs (3DM, STL) | CAD Hub",
	"description": "100 3DM STL Paper Casting Ring: 100 rings CAD designs in 3DM, STL format by skd for ₹6,000. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"100 3DM STL Paper Casting Ring",
		"100 3DM STL Paper Casting Ring CAD",
		"Rings CAD files",
		"paper casting CAD",
		"3DM jewellery file",
		"3DM CAD download",
		"STL jewellery file",
		"STL CAD download",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$34 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 41,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-41.png",
		"item": {
			"name": "Design 41",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 42,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-42.png",
		"item": {
			"name": "Design 42",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 43,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-43.png",
		"item": {
			"name": "Design 43",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 44,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-44.png",
		"item": {
			"name": "Design 44",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 45,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-45.png",
		"item": {
			"name": "Design 45",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 46,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-46.png",
		"item": {
			"name": "Design 46",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 47,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-47.png",
		"item": {
			"name": "Design 47",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 48,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-48.png",
		"item": {
			"name": "Design 48",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 49,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-49.png",
		"item": {
			"name": "Design 49",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 50,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-50.png",
		"item": {
			"name": "Design 50",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 51,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-51.png",
		"item": {
			"name": "Design 51",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 52,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-52.png",
		"item": {
			"name": "Design 52",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 53,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-53.png",
		"item": {
			"name": "Design 53",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 54,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-54.png",
		"item": {
			"name": "Design 54",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 55,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-55.png",
		"item": {
			"name": "Design 55",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 56,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-56.png",
		"item": {
			"name": "Design 56",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 57,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-57.png",
		"item": {
			"name": "Design 57",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 58,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-58.png",
		"item": {
			"name": "Design 58",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 59,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-59.png",
		"item": {
			"name": "Design 59",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 60,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-60.png",
		"item": {
			"name": "Design 60",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 61,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-61.png",
		"item": {
			"name": "Design 61",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 62,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-62.png",
		"item": {
			"name": "Design 62",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 63,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-63.png",
		"item": {
			"name": "Design 63",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 64,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-64.png",
		"item": {
			"name": "Design 64",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 65,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-65.png",
		"item": {
			"name": "Design 65",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 66,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-66.png",
		"item": {
			"name": "Design 66",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 67,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-67.png",
		"item": {
			"name": "Design 67",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 68,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-68.png",
		"item": {
			"name": "Design 68",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 69,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-69.png",
		"item": {
			"name": "Design 69",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 70,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-70.png",
		"item": {
			"name": "Design 70",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 71,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-71.png",
		"item": {
			"name": "Design 71",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 72,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-72.png",
		"item": {
			"name": "Design 72",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 73,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-73.png",
		"item": {
			"name": "Design 73",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 74,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-74.png",
		"item": {
			"name": "Design 74",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 75,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-75.png",
		"item": {
			"name": "Design 75",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 76,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-76.png",
		"item": {
			"name": "Design 76",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 77,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-77.png",
		"item": {
			"name": "Design 77",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 78,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-78.png",
		"item": {
			"name": "Design 78",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 79,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-79.png",
		"item": {
			"name": "Design 79",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 80,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-80.png",
		"item": {
			"name": "Design 80",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 81,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-81.png",
		"item": {
			"name": "Design 81",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 82,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-82.png",
		"item": {
			"name": "Design 82",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 83,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-83.png",
		"item": {
			"name": "Design 83",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 84,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-84.png",
		"item": {
			"name": "Design 84",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 85,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-85.png",
		"item": {
			"name": "Design 85",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 86,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-86.png",
		"item": {
			"name": "Design 86",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 87,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-87.png",
		"item": {
			"name": "Design 87",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 88,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-88.png",
		"item": {
			"name": "Design 88",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 89,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-89.png",
		"item": {
			"name": "Design 89",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 90,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-90.png",
		"item": {
			"name": "Design 90",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 91,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-91.png",
		"item": {
			"name": "Design 91",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 92,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-92.png",
		"item": {
			"name": "Design 92",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 93,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-93.png",
		"item": {
			"name": "Design 93",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 94,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-94.png",
		"item": {
			"name": "Design 94",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 95,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-95.png",
		"item": {
			"name": "Design 95",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 96,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-96.png",
		"item": {
			"name": "Design 96",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 97,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-97.png",
		"item": {
			"name": "Design 97",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 98,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-98.png",
		"item": {
			"name": "Design 98",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 99,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-99.png",
		"item": {
			"name": "Design 99",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 100,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-3dm-stl-paper-casting-ring/page-100.png",
		"item": {
			"name": "Design 100",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	}
];
var _100_3dm_stl_paper_casting_ring_default = {
	slug: slug$34,
	file_name: file_name$34,
	name: name$34,
	category: category$34,
	formats: formats$34,
	price_bundle: price_bundle$34,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$34,
	description: description$34,
	seo: seo$34,
	page_count: 100,
	pages: pages$34
};
// src/data/bundles/100-rings-light-waight.json
var _100_rings_light_waight_exports = /* @__PURE__ */ __exportAll({
	category: () => category$33,
	default: () => _100_rings_light_waight_default,
	description: () => description$33,
	file_name: () => file_name$33,
	formats: () => formats$33,
	name: () => name$33,
	page_count: () => 100,
	pages: () => pages$33,
	price_bundle: () => price_bundle$33,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$33,
	seo: () => seo$33,
	slug: () => slug$33
});
var slug$33 = "100-rings-light-waight";
var file_name$33 = "100 Rings Light waight.pdf";
var name$33 = "100 Rings Light Waight";
var category$33 = "Rings";
var formats$33 = [];
var price_bundle$33 = 6e3;
var seller_phone$33 = "7838570557";
var description$33 = "100 Rings Light Waight: 100 rings CAD designs by skd for ₹6,000. Ready for 3D printing and lost-wax casting.";
var seo$33 = {
	"title": "100 Rings Light Waight – 100 Rings CAD Designs | CAD Hub",
	"description": "100 Rings Light Waight: 100 rings CAD designs by skd for ₹6,000. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"100 Rings Light Waight",
		"100 Rings Light Waight CAD",
		"Rings CAD files",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$33 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 41,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-41.png",
		"item": {
			"name": "Design 41",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 42,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-42.png",
		"item": {
			"name": "Design 42",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 43,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-43.png",
		"item": {
			"name": "Design 43",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 44,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-44.png",
		"item": {
			"name": "Design 44",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 45,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-45.png",
		"item": {
			"name": "Design 45",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 46,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-46.png",
		"item": {
			"name": "Design 46",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 47,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-47.png",
		"item": {
			"name": "Design 47",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 48,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-48.png",
		"item": {
			"name": "Design 48",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 49,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-49.png",
		"item": {
			"name": "Design 49",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 50,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-50.png",
		"item": {
			"name": "Design 50",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 51,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-51.png",
		"item": {
			"name": "Design 51",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 52,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-52.png",
		"item": {
			"name": "Design 52",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 53,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-53.png",
		"item": {
			"name": "Design 53",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 54,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-54.png",
		"item": {
			"name": "Design 54",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 55,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-55.png",
		"item": {
			"name": "Design 55",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 56,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-56.png",
		"item": {
			"name": "Design 56",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 57,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-57.png",
		"item": {
			"name": "Design 57",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 58,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-58.png",
		"item": {
			"name": "Design 58",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 59,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-59.png",
		"item": {
			"name": "Design 59",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 60,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-60.png",
		"item": {
			"name": "Design 60",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 61,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-61.png",
		"item": {
			"name": "Design 61",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 62,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-62.png",
		"item": {
			"name": "Design 62",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 63,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-63.png",
		"item": {
			"name": "Design 63",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 64,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-64.png",
		"item": {
			"name": "Design 64",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 65,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-65.png",
		"item": {
			"name": "Design 65",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 66,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-66.png",
		"item": {
			"name": "Design 66",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 67,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-67.png",
		"item": {
			"name": "Design 67",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 68,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-68.png",
		"item": {
			"name": "Design 68",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 69,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-69.png",
		"item": {
			"name": "Design 69",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 70,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-70.png",
		"item": {
			"name": "Design 70",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 71,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-71.png",
		"item": {
			"name": "Design 71",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 72,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-72.png",
		"item": {
			"name": "Design 72",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 73,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-73.png",
		"item": {
			"name": "Design 73",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 74,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-74.png",
		"item": {
			"name": "Design 74",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 75,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-75.png",
		"item": {
			"name": "Design 75",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 76,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-76.png",
		"item": {
			"name": "Design 76",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 77,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-77.png",
		"item": {
			"name": "Design 77",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 78,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-78.png",
		"item": {
			"name": "Design 78",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 79,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-79.png",
		"item": {
			"name": "Design 79",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 80,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-80.png",
		"item": {
			"name": "Design 80",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 81,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-81.png",
		"item": {
			"name": "Design 81",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 82,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-82.png",
		"item": {
			"name": "Design 82",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 83,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-83.png",
		"item": {
			"name": "Design 83",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 84,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-84.png",
		"item": {
			"name": "Design 84",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 85,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-85.png",
		"item": {
			"name": "Design 85",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 86,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-86.png",
		"item": {
			"name": "Design 86",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 87,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-87.png",
		"item": {
			"name": "Design 87",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 88,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-88.png",
		"item": {
			"name": "Design 88",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 89,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-89.png",
		"item": {
			"name": "Design 89",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 90,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-90.png",
		"item": {
			"name": "Design 90",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 91,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-91.png",
		"item": {
			"name": "Design 91",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 92,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-92.png",
		"item": {
			"name": "Design 92",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 93,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-93.png",
		"item": {
			"name": "Design 93",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 94,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-94.png",
		"item": {
			"name": "Design 94",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 95,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-95.png",
		"item": {
			"name": "Design 95",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 96,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-96.png",
		"item": {
			"name": "Design 96",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 97,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-97.png",
		"item": {
			"name": "Design 97",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 98,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-98.png",
		"item": {
			"name": "Design 98",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 99,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-99.png",
		"item": {
			"name": "Design 99",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 100,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/100-rings-light-waight/page-100.png",
		"item": {
			"name": "Design 100",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var _100_rings_light_waight_default = {
	slug: slug$33,
	file_name: file_name$33,
	name: name$33,
	category: category$33,
	formats: formats$33,
	price_bundle: price_bundle$33,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$33,
	description: description$33,
	seo: seo$33,
	page_count: 100,
	pages: pages$33
};
// src/data/bundles/180-cuban-bracelet-chain.json
var _180_cuban_bracelet_chain_exports = /* @__PURE__ */ __exportAll({
	category: () => category$32,
	default: () => _180_cuban_bracelet_chain_default,
	description: () => description$32,
	file_name: () => file_name$32,
	formats: () => formats$32,
	name: () => name$32,
	page_count: () => 29,
	pages: () => pages$32,
	price_bundle: () => price_bundle$32,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$32,
	seo: () => seo$32,
	slug: () => slug$32
});
var slug$32 = "180-cuban-bracelet-chain";
var file_name$32 = "180 Cuban Bracelet Chain.pdf";
var name$32 = "180 Cuban Bracelet Chain";
var category$32 = "Chains";
var formats$32 = [];
var price_bundle$32 = 1740;
var seller_phone$32 = "7838570557";
var description$32 = "180 Cuban Bracelet Chain: 29 chains CAD designs by skd for ₹1,740. Ready for 3D printing and lost-wax casting.";
var seo$32 = {
	"title": "180 Cuban Bracelet Chain – 29 Chains CAD Designs | CAD Hub",
	"description": "180 Cuban Bracelet Chain: 29 chains CAD designs by skd for ₹1,740. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"180 Cuban Bracelet Chain",
		"180 Cuban Bracelet Chain CAD",
		"Chains CAD files",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$32 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/180-cuban-bracelet-chain/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var _180_cuban_bracelet_chain_default = {
	slug: slug$32,
	file_name: file_name$32,
	name: name$32,
	category: category$32,
	formats: formats$32,
	price_bundle: price_bundle$32,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$32,
	description: description$32,
	seo: seo$32,
	page_count: 29,
	pages: pages$32
};
// src/data/bundles/25-flower-ring-stl.json
var _25_flower_ring_stl_exports = /* @__PURE__ */ __exportAll({
	category: () => category$31,
	default: () => _25_flower_ring_stl_default,
	description: () => description$31,
	file_name: () => file_name$31,
	formats: () => formats$31,
	name: () => name$31,
	page_count: () => 25,
	pages: () => pages$31,
	price_bundle: () => price_bundle$31,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$31,
	seo: () => seo$31,
	slug: () => slug$31
});
var slug$31 = "25-flower-ring-stl";
var file_name$31 = "25 FLOWER RING STL.pdf";
var name$31 = "25 Flower Ring STL";
var category$31 = "Rings";
var formats$31 = ["STL"];
var price_bundle$31 = 1500;
var seller_phone$31 = "7838570557";
var description$31 = "25 Flower Ring STL: 25 rings CAD designs in STL format by skd for ₹1,500. Ready for 3D printing and lost-wax casting.";
var seo$31 = {
	"title": "25 Flower Ring STL – 25 Rings CAD Designs (STL) | CAD Hub",
	"description": "25 Flower Ring STL: 25 rings CAD designs in STL format by skd for ₹1,500. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"25 Flower Ring STL",
		"25 Flower Ring STL CAD",
		"Rings CAD files",
		"flower ring CAD",
		"STL jewellery file",
		"STL CAD download",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$31 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/25-flower-ring-stl/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	}
];
var _25_flower_ring_stl_default = {
	slug: slug$31,
	file_name: file_name$31,
	name: name$31,
	category: category$31,
	formats: formats$31,
	price_bundle: price_bundle$31,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$31,
	description: description$31,
	seo: seo$31,
	page_count: 25,
	pages: pages$31
};
// src/data/bundles/32-turkish-ring.json
var _32_turkish_ring_exports = /* @__PURE__ */ __exportAll({
	category: () => category$30,
	default: () => _32_turkish_ring_default,
	description: () => description$30,
	file_name: () => file_name$30,
	formats: () => formats$30,
	name: () => name$30,
	page_count: () => 32,
	pages: () => pages$30,
	price_bundle: () => price_bundle$30,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$30,
	seo: () => seo$30,
	slug: () => slug$30
});
var slug$30 = "32-turkish-ring";
var file_name$30 = "32-TURKISH-RING.pdf";
var name$30 = "32 Turkish Ring";
var category$30 = "Rings";
var formats$30 = [];
var price_bundle$30 = 10220;
var seller_phone$30 = "7838570557";
var description$30 = "32 Turkish Ring: 32 rings CAD designs by skd for ₹10,220. Ready for 3D printing and lost-wax casting.";
var seo$30 = {
	"title": "32 Turkish Ring – 32 Rings CAD Designs | CAD Hub",
	"description": "32 Turkish Ring: 32 rings CAD designs by skd for ₹10,220. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"32 Turkish Ring",
		"32 Turkish Ring CAD",
		"Rings CAD files",
		"Turkish jewellery CAD",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$30 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/32-turkish-ring/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var _32_turkish_ring_default = {
	slug: slug$30,
	file_name: file_name$30,
	name: name$30,
	category: category$30,
	formats: formats$30,
	price_bundle: price_bundle$30,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$30,
	description: description$30,
	seo: seo$30,
	page_count: 32,
	pages: pages$30
};
// src/data/bundles/40-paper-casting-tops-3dm-stl.json
var _40_paper_casting_tops_3dm_stl_exports = /* @__PURE__ */ __exportAll({
	category: () => category$29,
	default: () => _40_paper_casting_tops_3dm_stl_default,
	description: () => description$29,
	file_name: () => file_name$29,
	formats: () => formats$29,
	name: () => name$29,
	page_count: () => 40,
	pages: () => pages$29,
	price_bundle: () => price_bundle$29,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$29,
	seo: () => seo$29,
	slug: () => slug$29
});
var slug$29 = "40-paper-casting-tops-3dm-stl";
var file_name$29 = "40 PAPER CASTING TOPS 3DM STL.pdf";
var name$29 = "40 Paper Casting Tops 3DM STL";
var category$29 = "Earrings";
var formats$29 = ["3DM", "STL"];
var price_bundle$29 = 2400;
var seller_phone$29 = "7838570557";
var description$29 = "40 Paper Casting Tops 3DM STL: 40 earrings CAD designs in 3DM, STL format by skd for ₹2,400. Ready for 3D printing and lost-wax casting.";
var seo$29 = {
	"title": "40 Paper Casting Tops 3DM STL – 40 Earrings CAD Designs (3DM, STL) | CAD Hub",
	"description": "40 Paper Casting Tops 3DM STL: 40 earrings CAD designs in 3DM, STL format by skd for ₹2,400. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"40 Paper Casting Tops 3DM STL",
		"40 Paper Casting Tops 3DM STL CAD",
		"Earrings CAD files",
		"paper casting CAD",
		"3DM jewellery file",
		"3DM CAD download",
		"STL jewellery file",
		"STL CAD download",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$29 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/40-paper-casting-tops-3dm-stl/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": ["3DM", "STL"],
			"in_bundle": true
		}
	}
];
var _40_paper_casting_tops_3dm_stl_default = {
	slug: slug$29,
	file_name: file_name$29,
	name: name$29,
	category: category$29,
	formats: formats$29,
	price_bundle: price_bundle$29,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$29,
	description: description$29,
	seo: seo$29,
	page_count: 40,
	pages: pages$29
};
// src/data/bundles/50-flower-ring-stl.json
var _50_flower_ring_stl_exports = /* @__PURE__ */ __exportAll({
	category: () => category$28,
	default: () => _50_flower_ring_stl_default,
	description: () => description$28,
	file_name: () => file_name$28,
	formats: () => formats$28,
	name: () => name$28,
	page_count: () => 32,
	pages: () => pages$28,
	price_bundle: () => price_bundle$28,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$28,
	seo: () => seo$28,
	slug: () => slug$28
});
var slug$28 = "50-flower-ring-stl";
var file_name$28 = "50 flower ring stl.pdf";
var name$28 = "50 Flower Ring STL";
var category$28 = "Rings";
var formats$28 = ["STL"];
var price_bundle$28 = 1920;
var seller_phone$28 = "7838570557";
var description$28 = "50 Flower Ring STL: 32 rings CAD designs in STL format by skd for ₹1,920. Ready for 3D printing and lost-wax casting.";
var seo$28 = {
	"title": "50 Flower Ring STL – 32 Rings CAD Designs (STL) | CAD Hub",
	"description": "50 Flower Ring STL: 32 rings CAD designs in STL format by skd for ₹1,920. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"50 Flower Ring STL",
		"50 Flower Ring STL CAD",
		"Rings CAD files",
		"flower ring CAD",
		"STL jewellery file",
		"STL CAD download",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$28 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/50-flower-ring-stl/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	}
];
var _50_flower_ring_stl_default = {
	slug: slug$28,
	file_name: file_name$28,
	name: name$28,
	category: category$28,
	formats: formats$28,
	price_bundle: price_bundle$28,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$28,
	description: description$28,
	seo: seo$28,
	page_count: 32,
	pages: pages$28
};
// src/data/bundles/59-turkish-necklace.json
var _59_turkish_necklace_exports = /* @__PURE__ */ __exportAll({
	category: () => category$27,
	default: () => _59_turkish_necklace_default,
	description: () => description$27,
	file_name: () => file_name$27,
	formats: () => formats$27,
	name: () => name$27,
	page_count: () => 59,
	pages: () => pages$27,
	price_bundle: () => price_bundle$27,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$27,
	seo: () => seo$27,
	slug: () => slug$27
});
var slug$27 = "59-turkish-necklace";
var file_name$27 = "59 Turkish necklace.pdf";
var name$27 = "59 Turkish Necklace";
var category$27 = "Necklaces";
var formats$27 = [];
var price_bundle$27 = 3540;
var seller_phone$27 = "7838570557";
var description$27 = "59 Turkish Necklace: 59 necklaces CAD designs by skd for ₹3,540. Ready for 3D printing and lost-wax casting.";
var seo$27 = {
	"title": "59 Turkish Necklace – 59 Necklaces CAD Designs | CAD Hub",
	"description": "59 Turkish Necklace: 59 necklaces CAD designs by skd for ₹3,540. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"59 Turkish Necklace",
		"59 Turkish Necklace CAD",
		"Necklaces CAD files",
		"Turkish jewellery CAD",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$27 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 41,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-41.png",
		"item": {
			"name": "Design 41",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 42,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-42.png",
		"item": {
			"name": "Design 42",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 43,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-43.png",
		"item": {
			"name": "Design 43",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 44,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-44.png",
		"item": {
			"name": "Design 44",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 45,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-45.png",
		"item": {
			"name": "Design 45",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 46,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-46.png",
		"item": {
			"name": "Design 46",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 47,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-47.png",
		"item": {
			"name": "Design 47",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 48,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-48.png",
		"item": {
			"name": "Design 48",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 49,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-49.png",
		"item": {
			"name": "Design 49",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 50,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-50.png",
		"item": {
			"name": "Design 50",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 51,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-51.png",
		"item": {
			"name": "Design 51",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 52,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-52.png",
		"item": {
			"name": "Design 52",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 53,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-53.png",
		"item": {
			"name": "Design 53",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 54,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-54.png",
		"item": {
			"name": "Design 54",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 55,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-55.png",
		"item": {
			"name": "Design 55",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 56,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-56.png",
		"item": {
			"name": "Design 56",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 57,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-57.png",
		"item": {
			"name": "Design 57",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 58,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-58.png",
		"item": {
			"name": "Design 58",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 59,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/59-turkish-necklace/page-59.png",
		"item": {
			"name": "Design 59",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var _59_turkish_necklace_default = {
	slug: slug$27,
	file_name: file_name$27,
	name: name$27,
	category: category$27,
	formats: formats$27,
	price_bundle: price_bundle$27,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$27,
	description: description$27,
	seo: seo$27,
	page_count: 59,
	pages: pages$27
};
// src/data/bundles/bracele-25.json
var bracele_25_exports = /* @__PURE__ */ __exportAll({
	category: () => "",
	default: () => bracele_25_default,
	description: () => description$26,
	file_name: () => file_name$26,
	formats: () => formats$26,
	name: () => name$26,
	page_count: () => 25,
	pages: () => pages$26,
	price_bundle: () => price_bundle$26,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$26,
	seo: () => seo$26,
	slug: () => slug$26
});
var slug$26 = "bracele-25";
var file_name$26 = "BRACELE-25.pdf";
var name$26 = "Bracele 25";
var formats$26 = [];
var price_bundle$26 = 1500;
var seller_phone$26 = "7838570557";
var description$26 = "Bracele 25: 25 chains & bracelets CAD designs by skd for ₹1,500. Ready for 3D printing and lost-wax casting.";
var seo$26 = {
	"title": "Bracele 25 – 25 Chains & Bracelets CAD Designs | CAD Hub",
	"description": "Bracele 25: 25 chains & bracelets CAD designs by skd for ₹1,500. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Bracele 25",
		"Bracele 25 CAD",
		"Chains & Bracelets CAD files",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$26 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bracele-25/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var bracele_25_default = {
	slug: slug$26,
	file_name: file_name$26,
	name: name$26,
	category: "",
	formats: formats$26,
	price_bundle: price_bundle$26,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$26,
	description: description$26,
	seo: seo$26,
	page_count: 25,
	pages: pages$26
};
// src/data/bundles/bs-pdf-01.json
var bs_pdf_01_exports = /* @__PURE__ */ __exportAll({
	category: () => "",
	default: () => bs_pdf_01_default,
	description: () => description$25,
	file_name: () => file_name$25,
	formats: () => formats$25,
	name: () => name$25,
	page_count: () => 50,
	pages: () => pages$25,
	price_bundle: () => price_bundle$25,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$25,
	seo: () => seo$25,
	slug: () => slug$25
});
var slug$25 = "bs-pdf-01";
var file_name$25 = "BS-PDF-01.pdf";
var name$25 = "Bs PDF 01";
var formats$25 = [];
var price_bundle$25 = 3e3;
var seller_phone$25 = "7838570557";
var description$25 = "Bs PDF 01: 50 jewellery cad CAD designs by skd for ₹3,000. Ready for 3D printing and lost-wax casting.";
var seo$25 = {
	"title": "Bs PDF 01 – 50 Jewellery CAD CAD Designs | CAD Hub",
	"description": "Bs PDF 01: 50 jewellery cad CAD designs by skd for ₹3,000. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Bs PDF 01",
		"Bs PDF 01 CAD",
		"Jewellery CAD CAD files",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$25 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 41,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-41.png",
		"item": {
			"name": "Design 41",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 42,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-42.png",
		"item": {
			"name": "Design 42",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 43,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-43.png",
		"item": {
			"name": "Design 43",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 44,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-44.png",
		"item": {
			"name": "Design 44",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 45,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-45.png",
		"item": {
			"name": "Design 45",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 46,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-46.png",
		"item": {
			"name": "Design 46",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 47,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-47.png",
		"item": {
			"name": "Design 47",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 48,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-48.png",
		"item": {
			"name": "Design 48",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 49,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-49.png",
		"item": {
			"name": "Design 49",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 50,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/bs-pdf-01/page-50.png",
		"item": {
			"name": "Design 50",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var bs_pdf_01_default = {
	slug: slug$25,
	file_name: file_name$25,
	name: name$25,
	category: "",
	formats: formats$25,
	price_bundle: price_bundle$25,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$25,
	description: description$25,
	seo: seo$25,
	page_count: 50,
	pages: pages$25
};
// src/data/bundles/chain-100-3dm-copy.json
var chain_100_3dm_copy_exports = /* @__PURE__ */ __exportAll({
	category: () => category$24,
	default: () => chain_100_3dm_copy_default,
	description: () => description$24,
	file_name: () => file_name$24,
	formats: () => formats$24,
	name: () => name$24,
	page_count: () => 103,
	pages: () => pages$24,
	price_bundle: () => price_bundle$24,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$24,
	seo: () => seo$24,
	slug: () => slug$24
});
var slug$24 = "chain-100-3dm-copy";
var file_name$24 = "CHAIN-100-3dm_copy.pdf";
var name$24 = "Chain 100 3DM Copy";
var category$24 = "Chains";
var formats$24 = ["3DM"];
var price_bundle$24 = 6180;
var seller_phone$24 = "7838570557";
var description$24 = "Chain 100 3DM Copy: 103 chains CAD designs in 3DM format by skd for ₹6,180. Ready for 3D printing and lost-wax casting.";
var seo$24 = {
	"title": "Chain 100 3DM Copy – 103 Chains CAD Designs (3DM) | CAD Hub",
	"description": "Chain 100 3DM Copy: 103 chains CAD designs in 3DM format by skd for ₹6,180. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Chain 100 3DM Copy",
		"Chain 100 3DM Copy CAD",
		"Chains CAD files",
		"3DM jewellery file",
		"3DM CAD download",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$24 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 41,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-41.png",
		"item": {
			"name": "Design 41",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 42,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-42.png",
		"item": {
			"name": "Design 42",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 43,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-43.png",
		"item": {
			"name": "Design 43",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 44,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-44.png",
		"item": {
			"name": "Design 44",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 45,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-45.png",
		"item": {
			"name": "Design 45",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 46,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-46.png",
		"item": {
			"name": "Design 46",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 47,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-47.png",
		"item": {
			"name": "Design 47",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 48,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-48.png",
		"item": {
			"name": "Design 48",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 49,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-49.png",
		"item": {
			"name": "Design 49",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 50,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-50.png",
		"item": {
			"name": "Design 50",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 51,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-51.png",
		"item": {
			"name": "Design 51",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 52,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-52.png",
		"item": {
			"name": "Design 52",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 53,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-53.png",
		"item": {
			"name": "Design 53",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 54,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-54.png",
		"item": {
			"name": "Design 54",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 55,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-55.png",
		"item": {
			"name": "Design 55",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 56,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-56.png",
		"item": {
			"name": "Design 56",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 57,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-57.png",
		"item": {
			"name": "Design 57",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 58,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-58.png",
		"item": {
			"name": "Design 58",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 59,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-59.png",
		"item": {
			"name": "Design 59",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 60,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-60.png",
		"item": {
			"name": "Design 60",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 61,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-61.png",
		"item": {
			"name": "Design 61",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 62,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-62.png",
		"item": {
			"name": "Design 62",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 63,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-63.png",
		"item": {
			"name": "Design 63",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 64,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-64.png",
		"item": {
			"name": "Design 64",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 65,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-65.png",
		"item": {
			"name": "Design 65",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 66,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-66.png",
		"item": {
			"name": "Design 66",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 67,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-67.png",
		"item": {
			"name": "Design 67",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 68,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-68.png",
		"item": {
			"name": "Design 68",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 69,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-69.png",
		"item": {
			"name": "Design 69",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 70,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-70.png",
		"item": {
			"name": "Design 70",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 71,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-71.png",
		"item": {
			"name": "Design 71",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 72,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-72.png",
		"item": {
			"name": "Design 72",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 73,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-73.png",
		"item": {
			"name": "Design 73",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 74,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-74.png",
		"item": {
			"name": "Design 74",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 75,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-75.png",
		"item": {
			"name": "Design 75",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 76,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-76.png",
		"item": {
			"name": "Design 76",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 77,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-77.png",
		"item": {
			"name": "Design 77",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 78,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-78.png",
		"item": {
			"name": "Design 78",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 79,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-79.png",
		"item": {
			"name": "Design 79",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 80,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-80.png",
		"item": {
			"name": "Design 80",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 81,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-81.png",
		"item": {
			"name": "Design 81",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 82,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-82.png",
		"item": {
			"name": "Design 82",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 83,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-83.png",
		"item": {
			"name": "Design 83",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 84,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-84.png",
		"item": {
			"name": "Design 84",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 85,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-85.png",
		"item": {
			"name": "Design 85",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 86,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-86.png",
		"item": {
			"name": "Design 86",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 87,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-87.png",
		"item": {
			"name": "Design 87",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 88,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-88.png",
		"item": {
			"name": "Design 88",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 89,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-89.png",
		"item": {
			"name": "Design 89",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 90,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-90.png",
		"item": {
			"name": "Design 90",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 91,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-91.png",
		"item": {
			"name": "Design 91",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 92,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-92.png",
		"item": {
			"name": "Design 92",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 93,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-93.png",
		"item": {
			"name": "Design 93",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 94,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-94.png",
		"item": {
			"name": "Design 94",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 95,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-95.png",
		"item": {
			"name": "Design 95",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 96,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-96.png",
		"item": {
			"name": "Design 96",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 97,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-97.png",
		"item": {
			"name": "Design 97",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 98,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-98.png",
		"item": {
			"name": "Design 98",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 99,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-99.png",
		"item": {
			"name": "Design 99",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 100,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-100.png",
		"item": {
			"name": "Design 100",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 101,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-101.png",
		"item": {
			"name": "Design 101",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 102,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-102.png",
		"item": {
			"name": "Design 102",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	},
	{
		"index": 103,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/chain-100-3dm-copy/page-103.png",
		"item": {
			"name": "Design 103",
			"price": 100,
			"formats": ["3DM"],
			"in_bundle": true
		}
	}
];
var chain_100_3dm_copy_default = {
	slug: slug$24,
	file_name: file_name$24,
	name: name$24,
	category: category$24,
	formats: formats$24,
	price_bundle: price_bundle$24,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$24,
	description: description$24,
	seo: seo$24,
	page_count: 103,
	pages: pages$24
};
// src/data/bundles/copal-ring.json
var copal_ring_exports = /* @__PURE__ */ __exportAll({
	category: () => category$23,
	default: () => copal_ring_default,
	description: () => description$23,
	file_name: () => file_name$23,
	formats: () => formats$23,
	name: () => name$23,
	page_count: () => 100,
	pages: () => pages$23,
	price_bundle: () => price_bundle$23,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$23,
	seo: () => seo$23,
	slug: () => slug$23
});
var slug$23 = "copal-ring";
var file_name$23 = "COPAL RING.pdf";
var name$23 = "Copal Ring";
var category$23 = "Rings";
var formats$23 = [];
var price_bundle$23 = 6e3;
var seller_phone$23 = "7838570557";
var description$23 = "Copal Ring: 100 rings CAD designs by skd for ₹6,000. Ready for 3D printing and lost-wax casting.";
var seo$23 = {
	"title": "Copal Ring – 100 Rings CAD Designs | CAD Hub",
	"description": "Copal Ring: 100 rings CAD designs by skd for ₹6,000. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Copal Ring",
		"Copal Ring CAD",
		"Rings CAD files",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$23 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 41,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-41.png",
		"item": {
			"name": "Design 41",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 42,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-42.png",
		"item": {
			"name": "Design 42",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 43,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-43.png",
		"item": {
			"name": "Design 43",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 44,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-44.png",
		"item": {
			"name": "Design 44",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 45,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-45.png",
		"item": {
			"name": "Design 45",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 46,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-46.png",
		"item": {
			"name": "Design 46",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 47,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-47.png",
		"item": {
			"name": "Design 47",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 48,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-48.png",
		"item": {
			"name": "Design 48",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 49,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-49.png",
		"item": {
			"name": "Design 49",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 50,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-50.png",
		"item": {
			"name": "Design 50",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 51,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-51.png",
		"item": {
			"name": "Design 51",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 52,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-52.png",
		"item": {
			"name": "Design 52",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 53,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-53.png",
		"item": {
			"name": "Design 53",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 54,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-54.png",
		"item": {
			"name": "Design 54",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 55,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-55.png",
		"item": {
			"name": "Design 55",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 56,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-56.png",
		"item": {
			"name": "Design 56",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 57,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-57.png",
		"item": {
			"name": "Design 57",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 58,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-58.png",
		"item": {
			"name": "Design 58",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 59,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-59.png",
		"item": {
			"name": "Design 59",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 60,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-60.png",
		"item": {
			"name": "Design 60",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 61,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-61.png",
		"item": {
			"name": "Design 61",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 62,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-62.png",
		"item": {
			"name": "Design 62",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 63,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-63.png",
		"item": {
			"name": "Design 63",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 64,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-64.png",
		"item": {
			"name": "Design 64",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 65,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-65.png",
		"item": {
			"name": "Design 65",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 66,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-66.png",
		"item": {
			"name": "Design 66",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 67,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-67.png",
		"item": {
			"name": "Design 67",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 68,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-68.png",
		"item": {
			"name": "Design 68",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 69,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-69.png",
		"item": {
			"name": "Design 69",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 70,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-70.png",
		"item": {
			"name": "Design 70",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 71,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-71.png",
		"item": {
			"name": "Design 71",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 72,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-72.png",
		"item": {
			"name": "Design 72",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 73,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-73.png",
		"item": {
			"name": "Design 73",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 74,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-74.png",
		"item": {
			"name": "Design 74",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 75,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-75.png",
		"item": {
			"name": "Design 75",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 76,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-76.png",
		"item": {
			"name": "Design 76",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 77,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-77.png",
		"item": {
			"name": "Design 77",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 78,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-78.png",
		"item": {
			"name": "Design 78",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 79,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-79.png",
		"item": {
			"name": "Design 79",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 80,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-80.png",
		"item": {
			"name": "Design 80",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 81,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-81.png",
		"item": {
			"name": "Design 81",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 82,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-82.png",
		"item": {
			"name": "Design 82",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 83,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-83.png",
		"item": {
			"name": "Design 83",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 84,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-84.png",
		"item": {
			"name": "Design 84",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 85,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-85.png",
		"item": {
			"name": "Design 85",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 86,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-86.png",
		"item": {
			"name": "Design 86",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 87,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-87.png",
		"item": {
			"name": "Design 87",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 88,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-88.png",
		"item": {
			"name": "Design 88",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 89,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-89.png",
		"item": {
			"name": "Design 89",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 90,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-90.png",
		"item": {
			"name": "Design 90",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 91,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-91.png",
		"item": {
			"name": "Design 91",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 92,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-92.png",
		"item": {
			"name": "Design 92",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 93,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-93.png",
		"item": {
			"name": "Design 93",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 94,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-94.png",
		"item": {
			"name": "Design 94",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 95,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-95.png",
		"item": {
			"name": "Design 95",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 96,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-96.png",
		"item": {
			"name": "Design 96",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 97,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-97.png",
		"item": {
			"name": "Design 97",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 98,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-98.png",
		"item": {
			"name": "Design 98",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 99,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-99.png",
		"item": {
			"name": "Design 99",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 100,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/copal-ring/page-100.png",
		"item": {
			"name": "Design 100",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var copal_ring_default = {
	slug: slug$23,
	file_name: file_name$23,
	name: name$23,
	category: category$23,
	formats: formats$23,
	price_bundle: price_bundle$23,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$23,
	description: description$23,
	seo: seo$23,
	page_count: 100,
	pages: pages$23
};
// src/data/bundles/f-cp-l-5.json
var f_cp_l_5_exports = /* @__PURE__ */ __exportAll({
	category: () => "",
	default: () => f_cp_l_5_default,
	description: () => description$22,
	file_name: () => file_name$22,
	formats: () => formats$22,
	name: () => name$22,
	page_count: () => 18,
	pages: () => pages$22,
	price_bundle: () => price_bundle$22,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$22,
	seo: () => seo$22,
	slug: () => slug$22
});
var slug$22 = "f-cp-l-5";
var file_name$22 = "F CP L-5.pdf";
var name$22 = "F Cp L 5";
var formats$22 = [];
var price_bundle$22 = 1080;
var seller_phone$22 = "7838570557";
var description$22 = "F Cp L 5: 18 jewellery cad CAD designs by skd for ₹1,080. Ready for 3D printing and lost-wax casting.";
var seo$22 = {
	"title": "F Cp L 5 – 18 Jewellery CAD CAD Designs | CAD Hub",
	"description": "F Cp L 5: 18 jewellery cad CAD designs by skd for ₹1,080. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"F Cp L 5",
		"F Cp L 5 CAD",
		"Jewellery CAD CAD files",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$22 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/f-cp-l-5/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/f-cp-l-5/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/f-cp-l-5/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/f-cp-l-5/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/f-cp-l-5/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/f-cp-l-5/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/f-cp-l-5/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/f-cp-l-5/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/f-cp-l-5/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/f-cp-l-5/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/f-cp-l-5/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/f-cp-l-5/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/f-cp-l-5/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/f-cp-l-5/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/f-cp-l-5/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/f-cp-l-5/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/f-cp-l-5/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/f-cp-l-5/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var f_cp_l_5_default = {
	slug: slug$22,
	file_name: file_name$22,
	name: name$22,
	category: "",
	formats: formats$22,
	price_bundle: price_bundle$22,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$22,
	description: description$22,
	seo: seo$22,
	page_count: 18,
	pages: pages$22
};
// src/data/bundles/flower-ring-12.json
var flower_ring_12_exports = /* @__PURE__ */ __exportAll({
	category: () => category$21,
	default: () => flower_ring_12_default,
	description: () => description$21,
	file_name: () => file_name$21,
	formats: () => formats$21,
	name: () => name$21,
	page_count: () => 12,
	pages: () => pages$21,
	price_bundle: () => 720,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$21,
	seo: () => seo$21,
	slug: () => slug$21
});
var slug$21 = "flower-ring-12";
var file_name$21 = "flower ring 12.pdf";
var name$21 = "Flower Ring 12";
var category$21 = "Rings";
var formats$21 = [];
var seller_phone$21 = "7838570557";
var description$21 = "Flower Ring 12: 12 rings CAD designs by skd for ₹720. Ready for 3D printing and lost-wax casting.";
var seo$21 = {
	"title": "Flower Ring 12 – 12 Rings CAD Designs | CAD Hub",
	"description": "Flower Ring 12: 12 rings CAD designs by skd for ₹720. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Flower Ring 12",
		"Flower Ring 12 CAD",
		"Rings CAD files",
		"flower ring CAD",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$21 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/flower-ring-12/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/flower-ring-12/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/flower-ring-12/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/flower-ring-12/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/flower-ring-12/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/flower-ring-12/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/flower-ring-12/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/flower-ring-12/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/flower-ring-12/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/flower-ring-12/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/flower-ring-12/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/flower-ring-12/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var flower_ring_12_default = {
	slug: slug$21,
	file_name: file_name$21,
	name: name$21,
	category: category$21,
	formats: formats$21,
	price_bundle: 720,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$21,
	description: description$21,
	seo: seo$21,
	page_count: 12,
	pages: pages$21
};
// src/data/bundles/lbr-l-6-stl.json
var lbr_l_6_stl_exports = /* @__PURE__ */ __exportAll({
	category: () => "",
	default: () => lbr_l_6_stl_default,
	description: () => description$20,
	file_name: () => file_name$20,
	formats: () => formats$20,
	name: () => name$20,
	page_count: () => 25,
	pages: () => pages$20,
	price_bundle: () => price_bundle$20,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$20,
	seo: () => seo$20,
	slug: () => slug$20
});
var slug$20 = "lbr-l-6-stl";
var file_name$20 = "LBR L-6-STL.pdf";
var name$20 = "Lbr L 6 STL";
var formats$20 = ["STL"];
var price_bundle$20 = 1500;
var seller_phone$20 = "7838570557";
var description$20 = "Lbr L 6 STL: 25 jewellery cad CAD designs in STL format by skd for ₹1,500. Ready for 3D printing and lost-wax casting.";
var seo$20 = {
	"title": "Lbr L 6 STL – 25 Jewellery CAD CAD Designs (STL) | CAD Hub",
	"description": "Lbr L 6 STL: 25 jewellery cad CAD designs in STL format by skd for ₹1,500. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Lbr L 6 STL",
		"Lbr L 6 STL CAD",
		"Jewellery CAD CAD files",
		"STL jewellery file",
		"STL CAD download",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$20 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lbr-l-6-stl/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	}
];
var lbr_l_6_stl_default = {
	slug: slug$20,
	file_name: file_name$20,
	name: name$20,
	category: "",
	formats: formats$20,
	price_bundle: price_bundle$20,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$20,
	description: description$20,
	seo: seo$20,
	page_count: 25,
	pages: pages$20
};
// src/data/bundles/lot-90-ring-180-stl.json
var lot_90_ring_180_stl_exports = /* @__PURE__ */ __exportAll({
	category: () => category$19,
	default: () => lot_90_ring_180_stl_default,
	description: () => description$19,
	file_name: () => file_name$19,
	formats: () => formats$19,
	name: () => name$19,
	page_count: () => 20,
	pages: () => pages$19,
	price_bundle: () => price_bundle$19,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$19,
	seo: () => seo$19,
	slug: () => slug$19
});
var slug$19 = "lot-90-ring-180-stl";
var file_name$19 = "LOT 90 RING-180-STL.pdf";
var name$19 = "Lot 90 Ring 180 STL";
var category$19 = "Rings";
var formats$19 = ["STL"];
var price_bundle$19 = 1200;
var seller_phone$19 = "7838570557";
var description$19 = "Lot 90 Ring 180 STL: 20 rings CAD designs in STL format by skd for ₹1,200. Ready for 3D printing and lost-wax casting.";
var seo$19 = {
	"title": "Lot 90 Ring 180 STL – 20 Rings CAD Designs (STL) | CAD Hub",
	"description": "Lot 90 Ring 180 STL: 20 rings CAD designs in STL format by skd for ₹1,200. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Lot 90 Ring 180 STL",
		"Lot 90 Ring 180 STL CAD",
		"Rings CAD files",
		"STL jewellery file",
		"STL CAD download",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$19 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lot-90-ring-180-stl/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lot-90-ring-180-stl/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lot-90-ring-180-stl/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lot-90-ring-180-stl/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lot-90-ring-180-stl/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lot-90-ring-180-stl/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lot-90-ring-180-stl/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lot-90-ring-180-stl/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lot-90-ring-180-stl/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lot-90-ring-180-stl/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lot-90-ring-180-stl/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lot-90-ring-180-stl/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lot-90-ring-180-stl/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lot-90-ring-180-stl/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lot-90-ring-180-stl/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lot-90-ring-180-stl/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lot-90-ring-180-stl/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lot-90-ring-180-stl/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lot-90-ring-180-stl/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lot-90-ring-180-stl/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	}
];
var lot_90_ring_180_stl_default = {
	slug: slug$19,
	file_name: file_name$19,
	name: name$19,
	category: category$19,
	formats: formats$19,
	price_bundle: price_bundle$19,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$19,
	description: description$19,
	seo: seo$19,
	page_count: 20,
	pages: pages$19
};
// src/data/bundles/lpr-plain-41.json
var lpr_plain_41_exports = /* @__PURE__ */ __exportAll({
	category: () => "",
	default: () => lpr_plain_41_default,
	description: () => description$18,
	file_name: () => file_name$18,
	formats: () => formats$18,
	name: () => name$18,
	page_count: () => 41,
	pages: () => pages$18,
	price_bundle: () => price_bundle$18,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$18,
	seo: () => seo$18,
	slug: () => slug$18
});
var slug$18 = "lpr-plain-41";
var file_name$18 = "LPR Plain-41.pdf";
var name$18 = "Lpr Plain 41";
var formats$18 = [];
var price_bundle$18 = 2460;
var seller_phone$18 = "7838570557";
var description$18 = "Lpr Plain 41: 41 jewellery cad CAD designs by skd for ₹2,460. Ready for 3D printing and lost-wax casting.";
var seo$18 = {
	"title": "Lpr Plain 41 – 41 Jewellery CAD CAD Designs | CAD Hub",
	"description": "Lpr Plain 41: 41 jewellery cad CAD designs by skd for ₹2,460. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Lpr Plain 41",
		"Lpr Plain 41 CAD",
		"Jewellery CAD CAD files",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$18 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 41,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/lpr-plain-41/page-41.png",
		"item": {
			"name": "Design 41",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var lpr_plain_41_default = {
	slug: slug$18,
	file_name: file_name$18,
	name: name$18,
	category: "",
	formats: formats$18,
	price_bundle: price_bundle$18,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$18,
	description: description$18,
	seo: seo$18,
	page_count: 41,
	pages: pages$18
};
// src/data/bundles/mr-jhumki-80-pis.json
var mr_jhumki_80_pis_exports = /* @__PURE__ */ __exportAll({
	category: () => "",
	default: () => mr_jhumki_80_pis_default,
	description: () => description$17,
	file_name: () => file_name$17,
	formats: () => formats$17,
	name: () => name$17,
	page_count: () => 80,
	pages: () => pages$17,
	price_bundle: () => price_bundle$17,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$17,
	seo: () => seo$17,
	slug: () => slug$17
});
var slug$17 = "mr-jhumki-80-pis";
var file_name$17 = "MR  JHUMKI 80 PIS.pdf";
var name$17 = "Mr Jhumki 80 Pis";
var formats$17 = [];
var price_bundle$17 = 4800;
var seller_phone$17 = "7838570557";
var description$17 = "Mr Jhumki 80 Pis: 80 earrings CAD designs by skd for ₹4,800. Ready for 3D printing and lost-wax casting.";
var seo$17 = {
	"title": "Mr Jhumki 80 Pis – 80 Earrings CAD Designs | CAD Hub",
	"description": "Mr Jhumki 80 Pis: 80 earrings CAD designs by skd for ₹4,800. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Mr Jhumki 80 Pis",
		"Mr Jhumki 80 Pis CAD",
		"Earrings CAD files",
		"jhumki CAD design",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$17 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 41,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-41.png",
		"item": {
			"name": "Design 41",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 42,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-42.png",
		"item": {
			"name": "Design 42",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 43,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-43.png",
		"item": {
			"name": "Design 43",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 44,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-44.png",
		"item": {
			"name": "Design 44",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 45,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-45.png",
		"item": {
			"name": "Design 45",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 46,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-46.png",
		"item": {
			"name": "Design 46",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 47,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-47.png",
		"item": {
			"name": "Design 47",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 48,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-48.png",
		"item": {
			"name": "Design 48",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 49,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-49.png",
		"item": {
			"name": "Design 49",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 50,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-50.png",
		"item": {
			"name": "Design 50",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 51,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-51.png",
		"item": {
			"name": "Design 51",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 52,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-52.png",
		"item": {
			"name": "Design 52",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 53,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-53.png",
		"item": {
			"name": "Design 53",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 54,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-54.png",
		"item": {
			"name": "Design 54",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 55,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-55.png",
		"item": {
			"name": "Design 55",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 56,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-56.png",
		"item": {
			"name": "Design 56",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 57,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-57.png",
		"item": {
			"name": "Design 57",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 58,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-58.png",
		"item": {
			"name": "Design 58",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 59,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-59.png",
		"item": {
			"name": "Design 59",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 60,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-60.png",
		"item": {
			"name": "Design 60",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 61,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-61.png",
		"item": {
			"name": "Design 61",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 62,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-62.png",
		"item": {
			"name": "Design 62",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 63,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-63.png",
		"item": {
			"name": "Design 63",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 64,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-64.png",
		"item": {
			"name": "Design 64",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 65,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-65.png",
		"item": {
			"name": "Design 65",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 66,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-66.png",
		"item": {
			"name": "Design 66",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 67,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-67.png",
		"item": {
			"name": "Design 67",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 68,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-68.png",
		"item": {
			"name": "Design 68",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 69,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-69.png",
		"item": {
			"name": "Design 69",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 70,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-70.png",
		"item": {
			"name": "Design 70",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 71,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-71.png",
		"item": {
			"name": "Design 71",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 72,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-72.png",
		"item": {
			"name": "Design 72",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 73,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-73.png",
		"item": {
			"name": "Design 73",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 74,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-74.png",
		"item": {
			"name": "Design 74",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 75,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-75.png",
		"item": {
			"name": "Design 75",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 76,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-76.png",
		"item": {
			"name": "Design 76",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 77,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-77.png",
		"item": {
			"name": "Design 77",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 78,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-78.png",
		"item": {
			"name": "Design 78",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 79,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-79.png",
		"item": {
			"name": "Design 79",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 80,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/mr-jhumki-80-pis/page-80.png",
		"item": {
			"name": "Design 80",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var mr_jhumki_80_pis_default = {
	slug: slug$17,
	file_name: file_name$17,
	name: name$17,
	category: "",
	formats: formats$17,
	price_bundle: price_bundle$17,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$17,
	description: description$17,
	seo: seo$17,
	page_count: 80,
	pages: pages$17
};
// src/data/bundles/nekless-26.json
var nekless_26_exports = /* @__PURE__ */ __exportAll({
	category: () => "",
	default: () => nekless_26_default,
	description: () => description$16,
	file_name: () => file_name$16,
	formats: () => formats$16,
	name: () => name$16,
	page_count: () => 26,
	pages: () => pages$16,
	price_bundle: () => price_bundle$16,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$16,
	seo: () => seo$16,
	slug: () => slug$16
});
var slug$16 = "nekless-26";
var file_name$16 = "NEKLESS-26.pdf";
var name$16 = "Nekless 26";
var formats$16 = [];
var price_bundle$16 = 1560;
var seller_phone$16 = "7838570557";
var description$16 = "Nekless 26: 26 necklaces CAD designs by skd for ₹1,560. Ready for 3D printing and lost-wax casting.";
var seo$16 = {
	"title": "Nekless 26 – 26 Necklaces CAD Designs | CAD Hub",
	"description": "Nekless 26: 26 necklaces CAD designs by skd for ₹1,560. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Nekless 26",
		"Nekless 26 CAD",
		"Necklaces CAD files",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$16 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nekless-26/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var nekless_26_default = {
	slug: slug$16,
	file_name: file_name$16,
	name: name$16,
	category: "",
	formats: formats$16,
	price_bundle: price_bundle$16,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$16,
	description: description$16,
	seo: seo$16,
	page_count: 26,
	pages: pages$16
};
// src/data/bundles/new-42-ring-turkish-ra.json
var new_42_ring_turkish_ra_exports = /* @__PURE__ */ __exportAll({
	category: () => category$15,
	default: () => new_42_ring_turkish_ra_default,
	description: () => description$15,
	file_name: () => file_name$15,
	formats: () => formats$15,
	name: () => name$15,
	page_count: () => 42,
	pages: () => pages$15,
	price_bundle: () => price_bundle$15,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$15,
	seo: () => seo$15,
	slug: () => slug$15
});
var slug$15 = "new-42-ring-turkish-ra";
var file_name$15 = "New 42 RING TURKISH.RA.pdf";
var name$15 = "New 42 Ring Turkish Ra";
var category$15 = "Rings";
var formats$15 = [];
var price_bundle$15 = 2520;
var seller_phone$15 = "7838570557";
var description$15 = "New 42 Ring Turkish Ra: 42 rings CAD designs by skd for ₹2,520. Ready for 3D printing and lost-wax casting.";
var seo$15 = {
	"title": "New 42 Ring Turkish Ra – 42 Rings CAD Designs | CAD Hub",
	"description": "New 42 Ring Turkish Ra: 42 rings CAD designs by skd for ₹2,520. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"New 42 Ring Turkish Ra",
		"New 42 Ring Turkish Ra CAD",
		"Rings CAD files",
		"Turkish jewellery CAD",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$15 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 41,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-41.png",
		"item": {
			"name": "Design 41",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 42,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/new-42-ring-turkish-ra/page-42.png",
		"item": {
			"name": "Design 42",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var new_42_ring_turkish_ra_default = {
	slug: slug$15,
	file_name: file_name$15,
	name: name$15,
	category: category$15,
	formats: formats$15,
	price_bundle: price_bundle$15,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$15,
	description: description$15,
	seo: seo$15,
	page_count: 42,
	pages: pages$15
};
// src/data/bundles/nk-set-9.json
var nk_set_9_exports = /* @__PURE__ */ __exportAll({
	category: () => "",
	default: () => nk_set_9_default,
	description: () => description$14,
	file_name: () => file_name$14,
	formats: () => formats$14,
	name: () => name$14,
	page_count: () => 2,
	pages: () => pages$14,
	price_bundle: () => 120,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$14,
	seo: () => seo$14,
	slug: () => slug$14
});
var slug$14 = "nk-set-9";
var file_name$14 = "NK SET-9.pdf";
var name$14 = "Nk Set 9";
var formats$14 = [];
var seller_phone$14 = "7838570557";
var description$14 = "Nk Set 9: 2 jewellery cad CAD designs by skd for ₹120. Ready for 3D printing and lost-wax casting.";
var seo$14 = {
	"title": "Nk Set 9 – 2 Jewellery CAD CAD Designs | CAD Hub",
	"description": "Nk Set 9: 2 jewellery cad CAD designs by skd for ₹120. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Nk Set 9",
		"Nk Set 9 CAD",
		"Jewellery CAD CAD files",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$14 = [{
	"index": 1,
	"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nk-set-9/page-01.png",
	"item": {
		"name": "Design 1",
		"price": 100,
		"formats": [],
		"in_bundle": true
	}
}, {
	"index": 2,
	"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/nk-set-9/page-02.png",
	"item": {
		"name": "Design 2",
		"price": 100,
		"formats": [],
		"in_bundle": true
	}
}];
var nk_set_9_default = {
	slug: slug$14,
	file_name: file_name$14,
	name: name$14,
	category: "",
	formats: formats$14,
	price_bundle: 120,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$14,
	description: description$14,
	seo: seo$14,
	page_count: 2,
	pages: pages$14
};
// src/data/bundles/paper-cast-ring-gents-cad-file.json
var paper_cast_ring_gents_cad_file_exports = /* @__PURE__ */ __exportAll({
	category: () => category$13,
	default: () => paper_cast_ring_gents_cad_file_default,
	description: () => description$13,
	file_name: () => file_name$13,
	formats: () => formats$13,
	name: () => name$13,
	page_count: () => 54,
	pages: () => pages$13,
	price_bundle: () => price_bundle$13,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$13,
	seo: () => seo$13,
	slug: () => slug$13
});
var slug$13 = "paper-cast-ring-gents-cad-file";
var file_name$13 = "PAPER CAST RING GENTS-CAD FILE.pdf";
var name$13 = "Paper Cast Ring Gents Cad File";
var category$13 = "Rings";
var formats$13 = [];
var price_bundle$13 = 3240;
var seller_phone$13 = "7838570557";
var description$13 = "Paper Cast Ring Gents Cad File: 54 rings CAD designs by skd for ₹3,240. Ready for 3D printing and lost-wax casting.";
var seo$13 = {
	"title": "Paper Cast Ring Gents Cad File – 54 Rings CAD Designs | CAD Hub",
	"description": "Paper Cast Ring Gents Cad File: 54 rings CAD designs by skd for ₹3,240. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Paper Cast Ring Gents Cad File",
		"Paper Cast Ring Gents Cad File CAD",
		"Rings CAD files",
		"paper casting CAD",
		"gents ring CAD",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$13 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 41,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-41.png",
		"item": {
			"name": "Design 41",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 42,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-42.png",
		"item": {
			"name": "Design 42",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 43,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-43.png",
		"item": {
			"name": "Design 43",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 44,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-44.png",
		"item": {
			"name": "Design 44",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 45,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-45.png",
		"item": {
			"name": "Design 45",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 46,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-46.png",
		"item": {
			"name": "Design 46",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 47,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-47.png",
		"item": {
			"name": "Design 47",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 48,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-48.png",
		"item": {
			"name": "Design 48",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 49,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-49.png",
		"item": {
			"name": "Design 49",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 50,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-50.png",
		"item": {
			"name": "Design 50",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 51,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-51.png",
		"item": {
			"name": "Design 51",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 52,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-52.png",
		"item": {
			"name": "Design 52",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 53,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-53.png",
		"item": {
			"name": "Design 53",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 54,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/paper-cast-ring-gents-cad-file/page-54.png",
		"item": {
			"name": "Design 54",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var paper_cast_ring_gents_cad_file_default = {
	slug: slug$13,
	file_name: file_name$13,
	name: name$13,
	category: category$13,
	formats: formats$13,
	price_bundle: price_bundle$13,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$13,
	description: description$13,
	seo: seo$13,
	page_count: 54,
	pages: pages$13
};
// src/data/bundles/pendant-earing-20.json
var pendant_earing_20_exports = /* @__PURE__ */ __exportAll({
	category: () => category$12,
	default: () => pendant_earing_20_default,
	description: () => description$12,
	file_name: () => file_name$12,
	formats: () => formats$12,
	name: () => name$12,
	page_count: () => 20,
	pages: () => pages$12,
	price_bundle: () => price_bundle$12,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$12,
	seo: () => seo$12,
	slug: () => slug$12
});
var slug$12 = "pendant-earing-20";
var file_name$12 = "PENDANT EARING-20.pdf";
var name$12 = "Pendant Earing 20";
var category$12 = "Pendants";
var formats$12 = [];
var price_bundle$12 = 1200;
var seller_phone$12 = "7838570557";
var description$12 = "Pendant Earing 20: 20 pendants CAD designs by skd for ₹1,200. Ready for 3D printing and lost-wax casting.";
var seo$12 = {
	"title": "Pendant Earing 20 – 20 Pendants CAD Designs | CAD Hub",
	"description": "Pendant Earing 20: 20 pendants CAD designs by skd for ₹1,200. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Pendant Earing 20",
		"Pendant Earing 20 CAD",
		"Pendants CAD files",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$12 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendant-earing-20/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendant-earing-20/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendant-earing-20/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendant-earing-20/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendant-earing-20/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendant-earing-20/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendant-earing-20/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendant-earing-20/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendant-earing-20/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendant-earing-20/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendant-earing-20/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendant-earing-20/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendant-earing-20/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendant-earing-20/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendant-earing-20/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendant-earing-20/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendant-earing-20/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendant-earing-20/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendant-earing-20/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendant-earing-20/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var pendant_earing_20_default = {
	slug: slug$12,
	file_name: file_name$12,
	name: name$12,
	category: category$12,
	formats: formats$12,
	price_bundle: price_bundle$12,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$12,
	description: description$12,
	seo: seo$12,
	page_count: 20,
	pages: pages$12
};
// src/data/bundles/pendent-fa-collection-55.json
var pendent_fa_collection_55_exports = /* @__PURE__ */ __exportAll({
	category: () => "",
	default: () => pendent_fa_collection_55_default,
	description: () => description$11,
	file_name: () => file_name$11,
	formats: () => formats$11,
	name: () => name$11,
	page_count: () => 50,
	pages: () => pages$11,
	price_bundle: () => price_bundle$11,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$11,
	seo: () => seo$11,
	slug: () => slug$11
});
var slug$11 = "pendent-fa-collection-55";
var file_name$11 = "pendent fa collection (55).pdf";
var name$11 = "Pendent Fa Collection 55";
var formats$11 = [];
var price_bundle$11 = 3e3;
var seller_phone$11 = "7838570557";
var description$11 = "Pendent Fa Collection 55: 50 pendants CAD designs by skd for ₹3,000. Ready for 3D printing and lost-wax casting.";
var seo$11 = {
	"title": "Pendent Fa Collection 55 – 50 Pendants CAD Designs | CAD Hub",
	"description": "Pendent Fa Collection 55: 50 pendants CAD designs by skd for ₹3,000. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Pendent Fa Collection 55",
		"Pendent Fa Collection 55 CAD",
		"Pendants CAD files",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$11 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 41,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-41.png",
		"item": {
			"name": "Design 41",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 42,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-42.png",
		"item": {
			"name": "Design 42",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 43,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-43.png",
		"item": {
			"name": "Design 43",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 44,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-44.png",
		"item": {
			"name": "Design 44",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 45,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-45.png",
		"item": {
			"name": "Design 45",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 46,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-46.png",
		"item": {
			"name": "Design 46",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 47,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-47.png",
		"item": {
			"name": "Design 47",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 48,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-48.png",
		"item": {
			"name": "Design 48",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 49,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-49.png",
		"item": {
			"name": "Design 49",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 50,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/pendent-fa-collection-55/page-50.png",
		"item": {
			"name": "Design 50",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var pendent_fa_collection_55_default = {
	slug: slug$11,
	file_name: file_name$11,
	name: name$11,
	category: "",
	formats: formats$11,
	price_bundle: price_bundle$11,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$11,
	description: description$11,
	seo: seo$11,
	page_count: 50,
	pages: pages$11
};
// src/data/bundles/ps-set-1044-3dm-stl.json
var ps_set_1044_3dm_stl_exports = /* @__PURE__ */ __exportAll({
	category: () => "",
	default: () => ps_set_1044_3dm_stl_default,
	description: () => description$10,
	file_name: () => file_name$10,
	formats: () => formats$10,
	name: () => name$10,
	page_count: () => 100,
	pages: () => pages$10,
	price_bundle: () => price_bundle$10,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$10,
	seo: () => seo$10,
	slug: () => slug$10
});
var slug$10 = "ps-set-1044-3dm-stl";
var file_name$10 = "PS SET-1044-3DM,STL.pdf";
var name$10 = "Ps Set 1044 3DM STL";
var formats$10 = [];
var price_bundle$10 = 6e3;
var seller_phone$10 = "7838570557";
var description$10 = "Ps Set 1044 3DM STL: 100 jewellery cad CAD designs by skd for ₹6,000. Ready for 3D printing and lost-wax casting.";
var seo$10 = {
	"title": "Ps Set 1044 3DM STL – 100 Jewellery CAD CAD Designs | CAD Hub",
	"description": "Ps Set 1044 3DM STL: 100 jewellery cad CAD designs by skd for ₹6,000. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Ps Set 1044 3DM STL",
		"Ps Set 1044 3DM STL CAD",
		"Jewellery CAD CAD files",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$10 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 41,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-41.png",
		"item": {
			"name": "Design 41",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 42,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-42.png",
		"item": {
			"name": "Design 42",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 43,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-43.png",
		"item": {
			"name": "Design 43",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 44,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-44.png",
		"item": {
			"name": "Design 44",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 45,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-45.png",
		"item": {
			"name": "Design 45",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 46,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-46.png",
		"item": {
			"name": "Design 46",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 47,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-47.png",
		"item": {
			"name": "Design 47",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 48,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-48.png",
		"item": {
			"name": "Design 48",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 49,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-49.png",
		"item": {
			"name": "Design 49",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 50,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-50.png",
		"item": {
			"name": "Design 50",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 51,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-51.png",
		"item": {
			"name": "Design 51",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 52,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-52.png",
		"item": {
			"name": "Design 52",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 53,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-53.png",
		"item": {
			"name": "Design 53",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 54,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-54.png",
		"item": {
			"name": "Design 54",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 55,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-55.png",
		"item": {
			"name": "Design 55",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 56,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-56.png",
		"item": {
			"name": "Design 56",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 57,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-57.png",
		"item": {
			"name": "Design 57",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 58,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-58.png",
		"item": {
			"name": "Design 58",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 59,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-59.png",
		"item": {
			"name": "Design 59",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 60,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-60.png",
		"item": {
			"name": "Design 60",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 61,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-61.png",
		"item": {
			"name": "Design 61",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 62,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-62.png",
		"item": {
			"name": "Design 62",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 63,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-63.png",
		"item": {
			"name": "Design 63",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 64,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-64.png",
		"item": {
			"name": "Design 64",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 65,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-65.png",
		"item": {
			"name": "Design 65",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 66,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-66.png",
		"item": {
			"name": "Design 66",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 67,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-67.png",
		"item": {
			"name": "Design 67",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 68,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-68.png",
		"item": {
			"name": "Design 68",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 69,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-69.png",
		"item": {
			"name": "Design 69",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 70,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-70.png",
		"item": {
			"name": "Design 70",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 71,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-71.png",
		"item": {
			"name": "Design 71",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 72,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-72.png",
		"item": {
			"name": "Design 72",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 73,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-73.png",
		"item": {
			"name": "Design 73",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 74,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-74.png",
		"item": {
			"name": "Design 74",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 75,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-75.png",
		"item": {
			"name": "Design 75",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 76,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-76.png",
		"item": {
			"name": "Design 76",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 77,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-77.png",
		"item": {
			"name": "Design 77",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 78,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-78.png",
		"item": {
			"name": "Design 78",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 79,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-79.png",
		"item": {
			"name": "Design 79",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 80,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-80.png",
		"item": {
			"name": "Design 80",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 81,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-81.png",
		"item": {
			"name": "Design 81",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 82,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-82.png",
		"item": {
			"name": "Design 82",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 83,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-83.png",
		"item": {
			"name": "Design 83",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 84,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-84.png",
		"item": {
			"name": "Design 84",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 85,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-85.png",
		"item": {
			"name": "Design 85",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 86,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-86.png",
		"item": {
			"name": "Design 86",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 87,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-87.png",
		"item": {
			"name": "Design 87",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 88,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-88.png",
		"item": {
			"name": "Design 88",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 89,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-89.png",
		"item": {
			"name": "Design 89",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 90,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-90.png",
		"item": {
			"name": "Design 90",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 91,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-91.png",
		"item": {
			"name": "Design 91",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 92,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-92.png",
		"item": {
			"name": "Design 92",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 93,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-93.png",
		"item": {
			"name": "Design 93",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 94,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-94.png",
		"item": {
			"name": "Design 94",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 95,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-95.png",
		"item": {
			"name": "Design 95",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 96,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-96.png",
		"item": {
			"name": "Design 96",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 97,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-97.png",
		"item": {
			"name": "Design 97",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 98,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-98.png",
		"item": {
			"name": "Design 98",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 99,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-99.png",
		"item": {
			"name": "Design 99",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 100,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ps-set-1044-3dm-stl/page-100.png",
		"item": {
			"name": "Design 100",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var ps_set_1044_3dm_stl_default = {
	slug: slug$10,
	file_name: file_name$10,
	name: name$10,
	category: "",
	formats: formats$10,
	price_bundle: price_bundle$10,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$10,
	description: description$10,
	seo: seo$10,
	page_count: 100,
	pages: pages$10
};
// src/data/bundles/rakhi.json
var rakhi_exports = /* @__PURE__ */ __exportAll({
	category: () => "",
	default: () => rakhi_default,
	description: () => description$9,
	file_name: () => file_name$9,
	formats: () => formats$9,
	name: () => name$9,
	page_count: () => 100,
	pages: () => pages$9,
	price_bundle: () => price_bundle$9,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$9,
	seo: () => seo$9,
	slug: () => slug$9
});
var slug$9 = "rakhi";
var file_name$9 = "RAKHI.pdf";
var name$9 = "Rakhi";
var formats$9 = [];
var price_bundle$9 = 6e3;
var seller_phone$9 = "7838570557";
var description$9 = "Rakhi: 100 jewellery cad CAD designs by skd for ₹6,000. Ready for 3D printing and lost-wax casting.";
var seo$9 = {
	"title": "Rakhi – 100 Jewellery CAD CAD Designs | CAD Hub",
	"description": "Rakhi: 100 jewellery cad CAD designs by skd for ₹6,000. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Rakhi",
		"Rakhi CAD",
		"Jewellery CAD CAD files",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$9 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 41,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-41.png",
		"item": {
			"name": "Design 41",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 42,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-42.png",
		"item": {
			"name": "Design 42",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 43,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-43.png",
		"item": {
			"name": "Design 43",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 44,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-44.png",
		"item": {
			"name": "Design 44",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 45,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-45.png",
		"item": {
			"name": "Design 45",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 46,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-46.png",
		"item": {
			"name": "Design 46",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 47,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-47.png",
		"item": {
			"name": "Design 47",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 48,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-48.png",
		"item": {
			"name": "Design 48",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 49,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-49.png",
		"item": {
			"name": "Design 49",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 50,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-50.png",
		"item": {
			"name": "Design 50",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 51,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-51.png",
		"item": {
			"name": "Design 51",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 52,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-52.png",
		"item": {
			"name": "Design 52",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 53,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-53.png",
		"item": {
			"name": "Design 53",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 54,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-54.png",
		"item": {
			"name": "Design 54",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 55,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-55.png",
		"item": {
			"name": "Design 55",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 56,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-56.png",
		"item": {
			"name": "Design 56",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 57,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-57.png",
		"item": {
			"name": "Design 57",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 58,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-58.png",
		"item": {
			"name": "Design 58",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 59,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-59.png",
		"item": {
			"name": "Design 59",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 60,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-60.png",
		"item": {
			"name": "Design 60",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 61,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-61.png",
		"item": {
			"name": "Design 61",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 62,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-62.png",
		"item": {
			"name": "Design 62",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 63,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-63.png",
		"item": {
			"name": "Design 63",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 64,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-64.png",
		"item": {
			"name": "Design 64",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 65,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-65.png",
		"item": {
			"name": "Design 65",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 66,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-66.png",
		"item": {
			"name": "Design 66",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 67,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-67.png",
		"item": {
			"name": "Design 67",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 68,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-68.png",
		"item": {
			"name": "Design 68",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 69,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-69.png",
		"item": {
			"name": "Design 69",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 70,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-70.png",
		"item": {
			"name": "Design 70",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 71,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-71.png",
		"item": {
			"name": "Design 71",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 72,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-72.png",
		"item": {
			"name": "Design 72",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 73,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-73.png",
		"item": {
			"name": "Design 73",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 74,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-74.png",
		"item": {
			"name": "Design 74",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 75,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-75.png",
		"item": {
			"name": "Design 75",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 76,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-76.png",
		"item": {
			"name": "Design 76",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 77,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-77.png",
		"item": {
			"name": "Design 77",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 78,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-78.png",
		"item": {
			"name": "Design 78",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 79,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-79.png",
		"item": {
			"name": "Design 79",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 80,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-80.png",
		"item": {
			"name": "Design 80",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 81,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-81.png",
		"item": {
			"name": "Design 81",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 82,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-82.png",
		"item": {
			"name": "Design 82",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 83,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-83.png",
		"item": {
			"name": "Design 83",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 84,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-84.png",
		"item": {
			"name": "Design 84",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 85,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-85.png",
		"item": {
			"name": "Design 85",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 86,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-86.png",
		"item": {
			"name": "Design 86",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 87,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-87.png",
		"item": {
			"name": "Design 87",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 88,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-88.png",
		"item": {
			"name": "Design 88",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 89,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-89.png",
		"item": {
			"name": "Design 89",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 90,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-90.png",
		"item": {
			"name": "Design 90",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 91,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-91.png",
		"item": {
			"name": "Design 91",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 92,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-92.png",
		"item": {
			"name": "Design 92",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 93,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-93.png",
		"item": {
			"name": "Design 93",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 94,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-94.png",
		"item": {
			"name": "Design 94",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 95,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-95.png",
		"item": {
			"name": "Design 95",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 96,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-96.png",
		"item": {
			"name": "Design 96",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 97,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-97.png",
		"item": {
			"name": "Design 97",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 98,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-98.png",
		"item": {
			"name": "Design 98",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 99,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-99.png",
		"item": {
			"name": "Design 99",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 100,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rakhi/page-100.png",
		"item": {
			"name": "Design 100",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var rakhi_default = {
	slug: slug$9,
	file_name: file_name$9,
	name: name$9,
	category: "",
	formats: formats$9,
	price_bundle: price_bundle$9,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$9,
	description: description$9,
	seo: seo$9,
	page_count: 100,
	pages: pages$9
};
// src/data/bundles/ring-46.json
var ring_46_exports = /* @__PURE__ */ __exportAll({
	category: () => category$8,
	default: () => ring_46_default,
	description: () => description$8,
	file_name: () => file_name$8,
	formats: () => formats$8,
	name: () => name$8,
	page_count: () => 46,
	pages: () => pages$8,
	price_bundle: () => price_bundle$8,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$8,
	seo: () => seo$8,
	slug: () => slug$8
});
var slug$8 = "ring-46";
var file_name$8 = "RING-46.pdf";
var name$8 = "Ring 46";
var category$8 = "Rings";
var formats$8 = [];
var price_bundle$8 = 2760;
var seller_phone$8 = "7838570557";
var description$8 = "Ring 46: 46 rings CAD designs by skd for ₹2,760. Ready for 3D printing and lost-wax casting.";
var seo$8 = {
	"title": "Ring 46 – 46 Rings CAD Designs | CAD Hub",
	"description": "Ring 46: 46 rings CAD designs by skd for ₹2,760. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Ring 46",
		"Ring 46 CAD",
		"Rings CAD files",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$8 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 41,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-41.png",
		"item": {
			"name": "Design 41",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 42,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-42.png",
		"item": {
			"name": "Design 42",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 43,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-43.png",
		"item": {
			"name": "Design 43",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 44,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-44.png",
		"item": {
			"name": "Design 44",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 45,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-45.png",
		"item": {
			"name": "Design 45",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 46,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/ring-46/page-46.png",
		"item": {
			"name": "Design 46",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var ring_46_default = {
	slug: slug$8,
	file_name: file_name$8,
	name: name$8,
	category: category$8,
	formats: formats$8,
	price_bundle: price_bundle$8,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$8,
	description: description$8,
	seo: seo$8,
	page_count: 46,
	pages: pages$8
};
// src/data/bundles/rosegold-500-rings.json
var rosegold_500_rings_exports = /* @__PURE__ */ __exportAll({
	category: () => category$7,
	default: () => rosegold_500_rings_default,
	description: () => description$7,
	file_name: () => file_name$7,
	formats: () => formats$7,
	name: () => name$7,
	page_count: () => 11,
	pages: () => pages$7,
	price_bundle: () => 660,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$7,
	seo: () => seo$7,
	slug: () => slug$7
});
var slug$7 = "rosegold-500-rings";
var file_name$7 = "Rosegold 500 rings.pdf";
var name$7 = "Rosegold 500 Rings";
var category$7 = "Rings";
var formats$7 = [];
var seller_phone$7 = "7838570557";
var description$7 = "Rosegold 500 Rings: 11 rings CAD designs by skd for ₹660. Ready for 3D printing and lost-wax casting.";
var seo$7 = {
	"title": "Rosegold 500 Rings – 11 Rings CAD Designs | CAD Hub",
	"description": "Rosegold 500 Rings: 11 rings CAD designs by skd for ₹660. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Rosegold 500 Rings",
		"Rosegold 500 Rings CAD",
		"Rings CAD files",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$7 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rosegold-500-rings/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rosegold-500-rings/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rosegold-500-rings/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rosegold-500-rings/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rosegold-500-rings/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rosegold-500-rings/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rosegold-500-rings/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rosegold-500-rings/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rosegold-500-rings/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rosegold-500-rings/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/rosegold-500-rings/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var rosegold_500_rings_default = {
	slug: slug$7,
	file_name: file_name$7,
	name: name$7,
	category: category$7,
	formats: formats$7,
	price_bundle: 660,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$7,
	description: description$7,
	seo: seo$7,
	page_count: 11,
	pages: pages$7
};
// src/data/bundles/s-i-lr-516-565.json
var s_i_lr_516_565_exports = /* @__PURE__ */ __exportAll({
	category: () => "",
	default: () => s_i_lr_516_565_default,
	description: () => description$6,
	file_name: () => file_name$6,
	formats: () => formats$6,
	name: () => name$6,
	page_count: () => 50,
	pages: () => pages$6,
	price_bundle: () => price_bundle$6,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$6,
	seo: () => seo$6,
	slug: () => slug$6
});
var slug$6 = "s-i-lr-516-565";
var file_name$6 = "S.I LR 516-565.pdf";
var name$6 = "S I Lr 516 565";
var formats$6 = [];
var price_bundle$6 = 3e3;
var seller_phone$6 = "7838570557";
var description$6 = "S I Lr 516 565: 50 jewellery cad CAD designs by skd for ₹3,000. Ready for 3D printing and lost-wax casting.";
var seo$6 = {
	"title": "S I Lr 516 565 – 50 Jewellery CAD CAD Designs | CAD Hub",
	"description": "S I Lr 516 565: 50 jewellery cad CAD designs by skd for ₹3,000. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"S I Lr 516 565",
		"S I Lr 516 565 CAD",
		"Jewellery CAD CAD files",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$6 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 41,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-41.png",
		"item": {
			"name": "Design 41",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 42,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-42.png",
		"item": {
			"name": "Design 42",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 43,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-43.png",
		"item": {
			"name": "Design 43",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 44,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-44.png",
		"item": {
			"name": "Design 44",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 45,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-45.png",
		"item": {
			"name": "Design 45",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 46,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-46.png",
		"item": {
			"name": "Design 46",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 47,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-47.png",
		"item": {
			"name": "Design 47",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 48,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-48.png",
		"item": {
			"name": "Design 48",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 49,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-49.png",
		"item": {
			"name": "Design 49",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 50,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/s-i-lr-516-565/page-50.png",
		"item": {
			"name": "Design 50",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var s_i_lr_516_565_default = {
	slug: slug$6,
	file_name: file_name$6,
	name: name$6,
	category: "",
	formats: formats$6,
	price_bundle: price_bundle$6,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$6,
	description: description$6,
	seo: seo$6,
	page_count: 50,
	pages: pages$6
};
// src/data/bundles/simple-earrings.json
var simple_earrings_exports = /* @__PURE__ */ __exportAll({
	category: () => "",
	default: () => simple_earrings_default,
	description: () => description$5,
	file_name: () => file_name$5,
	formats: () => formats$5,
	name: () => name$5,
	page_count: () => 46,
	pages: () => pages$5,
	price_bundle: () => price_bundle$5,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$5,
	seo: () => seo$5,
	slug: () => slug$5
});
var slug$5 = "simple-earrings";
var file_name$5 = "Simple Earrings.pdf";
var name$5 = "Simple Earrings";
var formats$5 = [];
var price_bundle$5 = 2760;
var seller_phone$5 = "7838570557";
var description$5 = "Simple Earrings: 46 rings CAD designs by skd for ₹2,760. Ready for 3D printing and lost-wax casting.";
var seo$5 = {
	"title": "Simple Earrings – 46 Rings CAD Designs | CAD Hub",
	"description": "Simple Earrings: 46 rings CAD designs by skd for ₹2,760. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Simple Earrings",
		"Simple Earrings CAD",
		"Rings CAD files",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$5 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 41,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-41.png",
		"item": {
			"name": "Design 41",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 42,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-42.png",
		"item": {
			"name": "Design 42",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 43,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-43.png",
		"item": {
			"name": "Design 43",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 44,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-44.png",
		"item": {
			"name": "Design 44",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 45,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-45.png",
		"item": {
			"name": "Design 45",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 46,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/simple-earrings/page-46.png",
		"item": {
			"name": "Design 46",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var simple_earrings_default = {
	slug: slug$5,
	file_name: file_name$5,
	name: name$5,
	category: "",
	formats: formats$5,
	price_bundle: price_bundle$5,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$5,
	description: description$5,
	seo: seo$5,
	page_count: 46,
	pages: pages$5
};
// src/data/bundles/turkey-bangle-kada-2.json
var turkey_bangle_kada_2_exports = /* @__PURE__ */ __exportAll({
	category: () => category$4,
	default: () => turkey_bangle_kada_2_default,
	description: () => description$4,
	file_name: () => file_name$4,
	formats: () => formats$4,
	name: () => name$4,
	page_count: () => 78,
	pages: () => pages$4,
	price_bundle: () => price_bundle$4,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$4,
	seo: () => seo$4,
	slug: () => slug$4
});
var slug$4 = "turkey-bangle-kada-2";
var file_name$4 = "TURKEY BANGLE KADA 2.pdf";
var name$4 = "Turkey Bangle Kada 2";
var category$4 = "Bangles";
var formats$4 = [];
var price_bundle$4 = 4680;
var seller_phone$4 = "7838570557";
var description$4 = "Turkey Bangle Kada 2: 78 bangles CAD designs by skd for ₹4,680. Ready for 3D printing and lost-wax casting.";
var seo$4 = {
	"title": "Turkey Bangle Kada 2 – 78 Bangles CAD Designs | CAD Hub",
	"description": "Turkey Bangle Kada 2: 78 bangles CAD designs by skd for ₹4,680. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Turkey Bangle Kada 2",
		"Turkey Bangle Kada 2 CAD",
		"Bangles CAD files",
		"Turkish jewellery CAD",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$4 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 41,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-41.png",
		"item": {
			"name": "Design 41",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 42,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-42.png",
		"item": {
			"name": "Design 42",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 43,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-43.png",
		"item": {
			"name": "Design 43",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 44,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-44.png",
		"item": {
			"name": "Design 44",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 45,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-45.png",
		"item": {
			"name": "Design 45",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 46,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-46.png",
		"item": {
			"name": "Design 46",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 47,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-47.png",
		"item": {
			"name": "Design 47",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 48,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-48.png",
		"item": {
			"name": "Design 48",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 49,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-49.png",
		"item": {
			"name": "Design 49",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 50,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-50.png",
		"item": {
			"name": "Design 50",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 51,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-51.png",
		"item": {
			"name": "Design 51",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 52,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-52.png",
		"item": {
			"name": "Design 52",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 53,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-53.png",
		"item": {
			"name": "Design 53",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 54,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-54.png",
		"item": {
			"name": "Design 54",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 55,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-55.png",
		"item": {
			"name": "Design 55",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 56,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-56.png",
		"item": {
			"name": "Design 56",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 57,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-57.png",
		"item": {
			"name": "Design 57",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 58,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-58.png",
		"item": {
			"name": "Design 58",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 59,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-59.png",
		"item": {
			"name": "Design 59",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 60,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-60.png",
		"item": {
			"name": "Design 60",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 61,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-61.png",
		"item": {
			"name": "Design 61",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 62,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-62.png",
		"item": {
			"name": "Design 62",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 63,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-63.png",
		"item": {
			"name": "Design 63",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 64,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-64.png",
		"item": {
			"name": "Design 64",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 65,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-65.png",
		"item": {
			"name": "Design 65",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 66,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-66.png",
		"item": {
			"name": "Design 66",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 67,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-67.png",
		"item": {
			"name": "Design 67",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 68,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-68.png",
		"item": {
			"name": "Design 68",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 69,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-69.png",
		"item": {
			"name": "Design 69",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 70,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-70.png",
		"item": {
			"name": "Design 70",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 71,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-71.png",
		"item": {
			"name": "Design 71",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 72,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-72.png",
		"item": {
			"name": "Design 72",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 73,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-73.png",
		"item": {
			"name": "Design 73",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 74,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-74.png",
		"item": {
			"name": "Design 74",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 75,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-75.png",
		"item": {
			"name": "Design 75",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 76,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-76.png",
		"item": {
			"name": "Design 76",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 77,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-77.png",
		"item": {
			"name": "Design 77",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 78,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-2/page-78.png",
		"item": {
			"name": "Design 78",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var turkey_bangle_kada_2_default = {
	slug: slug$4,
	file_name: file_name$4,
	name: name$4,
	category: category$4,
	formats: formats$4,
	price_bundle: price_bundle$4,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$4,
	description: description$4,
	seo: seo$4,
	page_count: 78,
	pages: pages$4
};
// src/data/bundles/turkey-bangle-kada-4.json
var turkey_bangle_kada_4_exports = /* @__PURE__ */ __exportAll({
	category: () => category$3,
	default: () => turkey_bangle_kada_4_default,
	description: () => description$3,
	file_name: () => file_name$3,
	formats: () => formats$3,
	name: () => name$3,
	page_count: () => 67,
	pages: () => pages$3,
	price_bundle: () => price_bundle$3,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$3,
	seo: () => seo$3,
	slug: () => slug$3
});
var slug$3 = "turkey-bangle-kada-4";
var file_name$3 = "TURKEY BANGLE KADA 4.pdf";
var name$3 = "Turkey Bangle Kada 4";
var category$3 = "Bangles";
var formats$3 = [];
var price_bundle$3 = 4020;
var seller_phone$3 = "7838570557";
var description$3 = "Turkey Bangle Kada 4: 67 bangles CAD designs by skd for ₹4,020. Ready for 3D printing and lost-wax casting.";
var seo$3 = {
	"title": "Turkey Bangle Kada 4 – 67 Bangles CAD Designs | CAD Hub",
	"description": "Turkey Bangle Kada 4: 67 bangles CAD designs by skd for ₹4,020. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Turkey Bangle Kada 4",
		"Turkey Bangle Kada 4 CAD",
		"Bangles CAD files",
		"Turkish jewellery CAD",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$3 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 41,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-41.png",
		"item": {
			"name": "Design 41",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 42,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-42.png",
		"item": {
			"name": "Design 42",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 43,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-43.png",
		"item": {
			"name": "Design 43",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 44,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-44.png",
		"item": {
			"name": "Design 44",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 45,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-45.png",
		"item": {
			"name": "Design 45",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 46,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-46.png",
		"item": {
			"name": "Design 46",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 47,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-47.png",
		"item": {
			"name": "Design 47",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 48,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-48.png",
		"item": {
			"name": "Design 48",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 49,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-49.png",
		"item": {
			"name": "Design 49",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 50,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-50.png",
		"item": {
			"name": "Design 50",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 51,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-51.png",
		"item": {
			"name": "Design 51",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 52,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-52.png",
		"item": {
			"name": "Design 52",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 53,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-53.png",
		"item": {
			"name": "Design 53",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 54,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-54.png",
		"item": {
			"name": "Design 54",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 55,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-55.png",
		"item": {
			"name": "Design 55",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 56,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-56.png",
		"item": {
			"name": "Design 56",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 57,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-57.png",
		"item": {
			"name": "Design 57",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 58,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-58.png",
		"item": {
			"name": "Design 58",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 59,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-59.png",
		"item": {
			"name": "Design 59",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 60,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-60.png",
		"item": {
			"name": "Design 60",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 61,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-61.png",
		"item": {
			"name": "Design 61",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 62,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-62.png",
		"item": {
			"name": "Design 62",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 63,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-63.png",
		"item": {
			"name": "Design 63",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 64,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-64.png",
		"item": {
			"name": "Design 64",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 65,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-65.png",
		"item": {
			"name": "Design 65",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 66,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-66.png",
		"item": {
			"name": "Design 66",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 67,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-bangle-kada-4/page-67.png",
		"item": {
			"name": "Design 67",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var turkey_bangle_kada_4_default = {
	slug: slug$3,
	file_name: file_name$3,
	name: name$3,
	category: category$3,
	formats: formats$3,
	price_bundle: price_bundle$3,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$3,
	description: description$3,
	seo: seo$3,
	page_count: 67,
	pages: pages$3
};
// src/data/bundles/turkey-design-rings-3.json
var turkey_design_rings_3_exports = /* @__PURE__ */ __exportAll({
	category: () => category$2,
	default: () => turkey_design_rings_3_default,
	description: () => description$2,
	file_name: () => file_name$2,
	formats: () => formats$2,
	name: () => name$2,
	page_count: () => 36,
	pages: () => pages$2,
	price_bundle: () => price_bundle$2,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$2,
	seo: () => seo$2,
	slug: () => slug$2
});
var slug$2 = "turkey-design-rings-3";
var file_name$2 = "Turkey Design Rings 3.pdf";
var name$2 = "Turkey Design Rings 3";
var category$2 = "Rings";
var formats$2 = [];
var price_bundle$2 = 2160;
var seller_phone$2 = "7838570557";
var description$2 = "Turkey Design Rings 3: 36 rings CAD designs by skd for ₹2,160. Ready for 3D printing and lost-wax casting.";
var seo$2 = {
	"title": "Turkey Design Rings 3 – 36 Rings CAD Designs | CAD Hub",
	"description": "Turkey Design Rings 3: 36 rings CAD designs by skd for ₹2,160. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Turkey Design Rings 3",
		"Turkey Design Rings 3 CAD",
		"Rings CAD files",
		"Turkish jewellery CAD",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$2 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-3/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var turkey_design_rings_3_default = {
	slug: slug$2,
	file_name: file_name$2,
	name: name$2,
	category: category$2,
	formats: formats$2,
	price_bundle: price_bundle$2,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$2,
	description: description$2,
	seo: seo$2,
	page_count: 36,
	pages: pages$2
};
// src/data/bundles/turkey-design-rings-6.json
var turkey_design_rings_6_exports = /* @__PURE__ */ __exportAll({
	category: () => category$1,
	default: () => turkey_design_rings_6_default,
	description: () => description$1,
	file_name: () => file_name$1,
	formats: () => formats$1,
	name: () => name$1,
	page_count: () => 49,
	pages: () => pages$1,
	price_bundle: () => price_bundle$1,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone$1,
	seo: () => seo$1,
	slug: () => slug$1
});
var slug$1 = "turkey-design-rings-6";
var file_name$1 = "Turkey Design Rings 6.pdf";
var name$1 = "Turkey Design Rings 6";
var category$1 = "Rings";
var formats$1 = [];
var price_bundle$1 = 2940;
var seller_phone$1 = "7838570557";
var description$1 = "Turkey Design Rings 6: 49 rings CAD designs by skd for ₹2,940. Ready for 3D printing and lost-wax casting.";
var seo$1 = {
	"title": "Turkey Design Rings 6 – 49 Rings CAD Designs | CAD Hub",
	"description": "Turkey Design Rings 6: 49 rings CAD designs by skd for ₹2,940. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Turkey Design Rings 6",
		"Turkey Design Rings 6 CAD",
		"Rings CAD files",
		"Turkish jewellery CAD",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages$1 = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 41,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-41.png",
		"item": {
			"name": "Design 41",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 42,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-42.png",
		"item": {
			"name": "Design 42",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 43,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-43.png",
		"item": {
			"name": "Design 43",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 44,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-44.png",
		"item": {
			"name": "Design 44",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 45,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-45.png",
		"item": {
			"name": "Design 45",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 46,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-46.png",
		"item": {
			"name": "Design 46",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 47,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-47.png",
		"item": {
			"name": "Design 47",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 48,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-48.png",
		"item": {
			"name": "Design 48",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	},
	{
		"index": 49,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/turkey-design-rings-6/page-49.png",
		"item": {
			"name": "Design 49",
			"price": 100,
			"formats": [],
			"in_bundle": true
		}
	}
];
var turkey_design_rings_6_default = {
	slug: slug$1,
	file_name: file_name$1,
	name: name$1,
	category: category$1,
	formats: formats$1,
	price_bundle: price_bundle$1,
	price_per_item: 100,
	seller: "skd",
	seller_phone: seller_phone$1,
	description: description$1,
	seo: seo$1,
	page_count: 49,
	pages: pages$1
};
// src/data/bundles/yeni-klasor-81-stl.json
var yeni_klasor_81_stl_exports = /* @__PURE__ */ __exportAll({
	category: () => "",
	default: () => yeni_klasor_81_stl_default,
	description: () => description,
	file_name: () => file_name,
	formats: () => formats,
	name: () => name,
	page_count: () => 77,
	pages: () => pages,
	price_bundle: () => price_bundle,
	price_per_item: () => 100,
	seller: () => "skd",
	seller_phone: () => seller_phone,
	seo: () => seo,
	slug: () => slug
});
var slug = "yeni-klasor-81-stl";
var file_name = "Yeni klasör 81 stl.pdf";
var name = "Yeni Klasor 81 STL";
var formats = ["STL"];
var price_bundle = 4620;
var seller_phone = "7838570557";
var description = "Yeni Klasor 81 STL: 77 jewellery cad CAD designs in STL format by skd for ₹4,620. Ready for 3D printing and lost-wax casting.";
var seo = {
	"title": "Yeni Klasor 81 STL – 77 Jewellery CAD CAD Designs (STL) | CAD Hub",
	"description": "Yeni Klasor 81 STL: 77 jewellery cad CAD designs in STL format by skd for ₹4,620. Ready for 3D printing and lost-wax casting.",
	"keywords": [
		"Yeni Klasor 81 STL",
		"Yeni Klasor 81 STL CAD",
		"Jewellery CAD CAD files",
		"STL jewellery file",
		"STL CAD download",
		"jewellery 3D printing",
		"lost wax casting CAD",
		"CAD Hub"
	]
};
var pages = [
	{
		"index": 1,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-01.png",
		"item": {
			"name": "Design 1",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 2,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-02.png",
		"item": {
			"name": "Design 2",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 3,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-03.png",
		"item": {
			"name": "Design 3",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 4,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-04.png",
		"item": {
			"name": "Design 4",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 5,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-05.png",
		"item": {
			"name": "Design 5",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 6,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-06.png",
		"item": {
			"name": "Design 6",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 7,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-07.png",
		"item": {
			"name": "Design 7",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 8,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-08.png",
		"item": {
			"name": "Design 8",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 9,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-09.png",
		"item": {
			"name": "Design 9",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 10,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-10.png",
		"item": {
			"name": "Design 10",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 11,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-11.png",
		"item": {
			"name": "Design 11",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 12,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-12.png",
		"item": {
			"name": "Design 12",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 13,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-13.png",
		"item": {
			"name": "Design 13",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 14,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-14.png",
		"item": {
			"name": "Design 14",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 15,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-15.png",
		"item": {
			"name": "Design 15",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 16,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-16.png",
		"item": {
			"name": "Design 16",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 17,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-17.png",
		"item": {
			"name": "Design 17",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 18,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-18.png",
		"item": {
			"name": "Design 18",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 19,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-19.png",
		"item": {
			"name": "Design 19",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 20,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-20.png",
		"item": {
			"name": "Design 20",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 21,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-21.png",
		"item": {
			"name": "Design 21",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 22,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-22.png",
		"item": {
			"name": "Design 22",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 23,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-23.png",
		"item": {
			"name": "Design 23",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 24,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-24.png",
		"item": {
			"name": "Design 24",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 25,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-25.png",
		"item": {
			"name": "Design 25",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 26,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-26.png",
		"item": {
			"name": "Design 26",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 27,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-27.png",
		"item": {
			"name": "Design 27",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 28,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-28.png",
		"item": {
			"name": "Design 28",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 29,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-29.png",
		"item": {
			"name": "Design 29",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 30,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-30.png",
		"item": {
			"name": "Design 30",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 31,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-31.png",
		"item": {
			"name": "Design 31",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 32,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-32.png",
		"item": {
			"name": "Design 32",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 33,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-33.png",
		"item": {
			"name": "Design 33",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 34,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-34.png",
		"item": {
			"name": "Design 34",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 35,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-35.png",
		"item": {
			"name": "Design 35",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 36,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-36.png",
		"item": {
			"name": "Design 36",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 37,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-37.png",
		"item": {
			"name": "Design 37",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 38,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-38.png",
		"item": {
			"name": "Design 38",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 39,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-39.png",
		"item": {
			"name": "Design 39",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 40,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-40.png",
		"item": {
			"name": "Design 40",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 41,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-41.png",
		"item": {
			"name": "Design 41",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 42,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-42.png",
		"item": {
			"name": "Design 42",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 43,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-43.png",
		"item": {
			"name": "Design 43",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 44,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-44.png",
		"item": {
			"name": "Design 44",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 45,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-45.png",
		"item": {
			"name": "Design 45",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 46,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-46.png",
		"item": {
			"name": "Design 46",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 47,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-47.png",
		"item": {
			"name": "Design 47",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 48,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-48.png",
		"item": {
			"name": "Design 48",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 49,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-49.png",
		"item": {
			"name": "Design 49",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 50,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-50.png",
		"item": {
			"name": "Design 50",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 51,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-51.png",
		"item": {
			"name": "Design 51",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 52,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-52.png",
		"item": {
			"name": "Design 52",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 53,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-53.png",
		"item": {
			"name": "Design 53",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 54,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-54.png",
		"item": {
			"name": "Design 54",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 55,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-55.png",
		"item": {
			"name": "Design 55",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 56,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-56.png",
		"item": {
			"name": "Design 56",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 57,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-57.png",
		"item": {
			"name": "Design 57",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 58,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-58.png",
		"item": {
			"name": "Design 58",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 59,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-59.png",
		"item": {
			"name": "Design 59",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 60,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-60.png",
		"item": {
			"name": "Design 60",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 61,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-61.png",
		"item": {
			"name": "Design 61",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 62,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-62.png",
		"item": {
			"name": "Design 62",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 63,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-63.png",
		"item": {
			"name": "Design 63",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 64,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-64.png",
		"item": {
			"name": "Design 64",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 65,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-65.png",
		"item": {
			"name": "Design 65",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 66,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-66.png",
		"item": {
			"name": "Design 66",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 67,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-67.png",
		"item": {
			"name": "Design 67",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 68,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-68.png",
		"item": {
			"name": "Design 68",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 69,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-69.png",
		"item": {
			"name": "Design 69",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 70,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-70.png",
		"item": {
			"name": "Design 70",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 71,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-71.png",
		"item": {
			"name": "Design 71",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 72,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-72.png",
		"item": {
			"name": "Design 72",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 73,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-73.png",
		"item": {
			"name": "Design 73",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 74,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-74.png",
		"item": {
			"name": "Design 74",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 75,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-75.png",
		"item": {
			"name": "Design 75",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 76,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-76.png",
		"item": {
			"name": "Design 76",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	},
	{
		"index": 77,
		"image": "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmoar2vlrxaa/b/texvo-storage/o/bundles/yeni-klasor-81-stl/page-77.png",
		"item": {
			"name": "Design 77",
			"price": 100,
			"formats": ["STL"],
			"in_bundle": true
		}
	}
];
var yeni_klasor_81_stl_default = {
	slug,
	file_name,
	name,
	category: "",
	formats,
	price_bundle,
	price_per_item: 100,
	seller: "skd",
	seller_phone,
	description,
	seo,
	page_count: 77,
	pages
};
// src/data/bundlesLoader.js
var modules = /* #__PURE__ */ Object.assign({
	"./bundles/100-3dm-stl-paper-casting-ring.json": _100_3dm_stl_paper_casting_ring_exports,
	"./bundles/100-rings-light-waight.json": _100_rings_light_waight_exports,
	"./bundles/180-cuban-bracelet-chain.json": _180_cuban_bracelet_chain_exports,
	"./bundles/25-flower-ring-stl.json": _25_flower_ring_stl_exports,
	"./bundles/32-turkish-ring.json": _32_turkish_ring_exports,
	"./bundles/40-paper-casting-tops-3dm-stl.json": _40_paper_casting_tops_3dm_stl_exports,
	"./bundles/50-flower-ring-stl.json": _50_flower_ring_stl_exports,
	"./bundles/59-turkish-necklace.json": _59_turkish_necklace_exports,
	"./bundles/bracele-25.json": bracele_25_exports,
	"./bundles/bs-pdf-01.json": bs_pdf_01_exports,
	"./bundles/chain-100-3dm-copy.json": chain_100_3dm_copy_exports,
	"./bundles/copal-ring.json": copal_ring_exports,
	"./bundles/f-cp-l-5.json": f_cp_l_5_exports,
	"./bundles/flower-ring-12.json": flower_ring_12_exports,
	"./bundles/lbr-l-6-stl.json": lbr_l_6_stl_exports,
	"./bundles/lot-90-ring-180-stl.json": lot_90_ring_180_stl_exports,
	"./bundles/lpr-plain-41.json": lpr_plain_41_exports,
	"./bundles/mr-jhumki-80-pis.json": mr_jhumki_80_pis_exports,
	"./bundles/nekless-26.json": nekless_26_exports,
	"./bundles/new-42-ring-turkish-ra.json": new_42_ring_turkish_ra_exports,
	"./bundles/nk-set-9.json": nk_set_9_exports,
	"./bundles/paper-cast-ring-gents-cad-file.json": paper_cast_ring_gents_cad_file_exports,
	"./bundles/pendant-earing-20.json": pendant_earing_20_exports,
	"./bundles/pendent-fa-collection-55.json": pendent_fa_collection_55_exports,
	"./bundles/ps-set-1044-3dm-stl.json": ps_set_1044_3dm_stl_exports,
	"./bundles/rakhi.json": rakhi_exports,
	"./bundles/ring-46.json": ring_46_exports,
	"./bundles/rosegold-500-rings.json": rosegold_500_rings_exports,
	"./bundles/s-i-lr-516-565.json": s_i_lr_516_565_exports,
	"./bundles/simple-earrings.json": simple_earrings_exports,
	"./bundles/turkey-bangle-kada-2.json": turkey_bangle_kada_2_exports,
	"./bundles/turkey-bangle-kada-4.json": turkey_bangle_kada_4_exports,
	"./bundles/turkey-design-rings-3.json": turkey_design_rings_3_exports,
	"./bundles/turkey-design-rings-6.json": turkey_design_rings_6_exports,
	"./bundles/yeni-klasor-81-stl.json": yeni_klasor_81_stl_exports
});
var BASE = "/".endsWith("/") ? "/" : `//`;
var IMAGE_BASE = "".replace(/\/+$/, "");
function resolveImageUrl(path) {
	if (!path) return "";
	if (/^(https?:)?\/\//i.test(path) || path.startsWith("data:")) return path;
	const clean = path.replace(/^\/+/, "");
	if (IMAGE_BASE) return `${IMAGE_BASE}/${clean}`;
	return `${BASE}${clean}`;
}
var BUNDLE_LIST = Object.values(modules).map((mod) => mod.default || mod).filter((b) => b && b.slug).map((b) => ({
	...b,
	pages: (b.pages || []).map((page) => ({
		...page,
		image: resolveImageUrl(page.image)
	}))
})).sort((a, b) => a.name.localeCompare(b.name, void 0, { numeric: true }));
var BUNDLES = Object.fromEntries(BUNDLE_LIST.map((b) => [b.slug, b]));
var rawItems = BUNDLE_LIST.flatMap((b) => (b.pages || []).map((page) => {
	const item = page.item || {};
	const formats = (item.formats && item.formats.length ? item.formats : b.formats) || [];
	const price = item.price > 0 ? item.price : b.price_per_item || 0;
	return {
		key: `f:${b.slug}:${page.index}`,
		bundleSlug: b.slug,
		bundleName: b.name,
		bundleCount: b.page_count || (b.pages ? b.pages.length : 0),
		index: page.index,
		image: page.image,
		name: item.name || `Design ${page.index}`,
		category: b.category || "Uncategorized",
		seller: b.seller || "CAD Hub Studio",
		sellerPhone: b.seller_phone || "7838570557",
		formats,
		price,
		inBundle: item.in_bundle !== false
	};
}));
function shuffle(arr, seed = 20261129) {
	const copy = arr.slice();
	let t = seed >>> 0;
	const nextRand = () => {
		t += 0x6d2b79f5;
		let r = Math.imul(t ^ t >>> 15, 1 | t);
		r ^= r + Math.imul(r ^ r >>> 7, 61 | r);
		return ((r ^ r >>> 14) >>> 0) / 4294967296;
	};
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(nextRand() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}
var ALL_ITEMS = shuffle(rawItems);
var categorySet = /* @__PURE__ */ new Set();
var formatSet = /* @__PURE__ */ new Set();
BUNDLE_LIST.forEach((b) => {
	if (b.category) categorySet.add(b.category);
	(b.formats || []).forEach((f) => formatSet.add(f));
});
ALL_ITEMS.forEach((item) => {
	if (item.category && item.category !== "Uncategorized") categorySet.add(item.category);
	(item.formats || []).forEach((f) => formatSet.add(f));
});
[...Array.from(categorySet).sort()];
[...Array.from(formatSet).sort()];
var CAT = {};
BUNDLE_LIST.forEach((b) => {
	const count = b.page_count || (b.pages ? b.pages.length : 0);
	const cover = b.pages?.[0]?.image || "";
	CAT[`b:${b.slug}`] = {
		n: b.name,
		sub: `Bundle · ${count} designs${b.formats?.length ? ` · ${b.formats.join(", ")}` : ""}`,
		p: b.price_bundle || 0,
		image: cover,
		s: b.seller || "CAD Hub Studio",
		sp: b.seller_phone || "7838570557",
		slug: b.slug
	};
});
ALL_ITEMS.forEach((item) => {
	CAT[item.key] = {
		n: `${item.name} — ${item.bundleName}`,
		sub: `Single design · ${item.formats.length ? item.formats.join(", ") : item.bundleName}`,
		p: item.price || 0,
		image: item.image,
		s: item.seller,
		sp: item.sellerPhone,
		slug: item.bundleSlug
	};
});
function formatPrice(n) {
	return n > 0 ? "₹" + Number(n).toLocaleString("en-IN") : "Price on request";
}
// src/data/sellers.js
function sellerSlug(name) {
	return String(name || "CAD Hub Studio").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "cad-hub-studio";
}
var SELLERS = { skd: {
	slug: "skd",
	name: "SKD",
	handle: "skd",
	tagline: "Leader in Jewellery CAD Designing · Karol Bagh, New Delhi",
	location: "Karol Bagh, New Delhi, India",
	teamSize: "25+ Employees",
	clientsServed: "2,00,000+ People Served",
	phone: "7838570557",
	highlights: [
		{
			label: "Team Size",
			value: "25+ Employees",
			detail: "In-house CAD studio in Karol Bagh, Delhi"
		},
		{
			label: "Clients Served",
			value: "2 Lakh+ People",
			detail: "Over 2,00,000 jewellers & buyers served"
		},
		{
			label: "Location",
			value: "Karol Bagh, Delhi",
			detail: "Heart of India’s jewellery design market"
		}
	],
	descriptionParagraphs: [
		"SKD is a recognized leader in jewellery CAD designing, trusted by goldsmiths, jewellery manufacturers, casting houses, and retail brands across India and around the world. Based in Karol Bagh, New Delhi—one of the country's most historic and vibrant jewellery hubs—SKD blends traditional artisanal sensibility with precision 3D computer-aided design to create production-ready models that move smoothly from screen to casting. Every creation reflects deep knowledge of Indian and international jewellery tastes, helping makers launch fresh collections faster.",
		"Backed by an experienced in-house studio of more than 25 dedicated employees in Karol Bagh, Delhi, SKD brings together specialized CAD modellers, stone-setting engineers, mesh-repair technicians, and quality reviewers under one roof. Having a full-scale studio team on the ground allows SKD to handle everything from intricate bridal sets and Turkish rings to everyday lightweight ornaments while maintaining strict tolerances for prong thickness, stone seat depth, metal weight, and wall uniformity.",
		"Over the years, SKD has proudly served over 2 lakh people—supporting more than 200,000 jewellers, workshop owners, wholesalers, independent designers, and boutique brands with dependable digital models and custom design solutions. This milestone reflects decades of industry trust built on consistent geometry, clean STL and 3DM meshes, and designs engineered specifically for real-world gold, silver, and platinum manufacturing rather than purely decorative renders. Whether supporting heritage family jewellers or modern export houses, every project receives dedicated attention.",
		"Every CAD file offered by SKD on CAD Hub is crafted for immediate casting and 3D resin printing in industry-standard formats including 3DM, STL, STEP, OBJ, and RA/PDF catalogues. Whether you are producing a single bespoke solitaire ring, scaling up a batch of paper-casting tops, or launching an entire seasonal collection of necklaces, jhumkis, Cuban bracelets, and Turkish kadas, SKD's library gives your workshop a reliable head start without compromising craftsmanship. Each model is checked to ensure clean surfaces, balanced proportions, and minimal post-casting finishing effort on the workbench.",
		"From concept sketches and stone layout adjustments to ready-to-cast bulk bundles, SKD continues to set benchmarks in turnaround speed, design variety, and practical manufacturability for workshops of every size. With direct WhatsApp communication and transparent, commission-free ordering, buyers can connect directly with SKD to request individual designs, curated design bundles, or custom jewellery manufacturing tailored to specific ring sizes, metal purities, and finish requirements. Explore SKD's complete collection below to discover verified, casting-ready CAD models backed by one of Karol Bagh's most established jewellery design teams."
	]
} };
function getSellerProfile(slugOrName, bundles = [], items = []) {
	const normalizedSlug = sellerSlug(slugOrName);
	const sellerBundles = bundles.filter((b) => sellerSlug(b.seller || "CAD Hub Studio") === normalizedSlug);
	const sellerItems = items.filter((item) => sellerSlug(item.seller || "CAD Hub Studio") === normalizedSlug);
	const known = SELLERS[normalizedSlug];
	if (known) return {
		...known,
		bundles: sellerBundles,
		items: sellerItems,
		phone: known.phone || sellerBundles[0]?.seller_phone || "7838570557",
		summary: `${known.name} is a leader in jewellery CAD designing with ${known.teamSize} in ${known.location}, having served over 2 lakh people across ${sellerBundles.length} bundles and ${sellerItems.length} designs.`
	};
	if (!sellerBundles.length && !sellerItems.length) return null;
	const displayName = sellerBundles[0]?.seller || sellerItems[0]?.seller || String(slugOrName || "CAD Hub Studio");
	return {
		slug: normalizedSlug,
		name: displayName,
		handle: normalizedSlug,
		tagline: "Verified Jewellery CAD Creator on CAD Hub",
		location: "India",
		teamSize: "",
		clientsServed: "",
		phone: sellerBundles[0]?.seller_phone || sellerItems[0]?.sellerPhone || "7838570557",
		highlights: [],
		descriptionParagraphs: [`${displayName} publishes casting-ready jewellery CAD bundles and individual 3D design files on CAD Hub, with direct WhatsApp ordering and zero platform commission.`],
		bundles: sellerBundles,
		items: sellerItems,
		summary: `Browse ${sellerBundles.length} CAD bundles and ${sellerItems.length} individual jewellery designs by ${displayName} on CAD Hub.`
	};
}
export { BUNDLES as a, $$Layout as c, BASE as i, createComponent as l, sellerSlug as n, BUNDLE_LIST as o, ALL_ITEMS as r, formatPrice as s, getSellerProfile as t };
