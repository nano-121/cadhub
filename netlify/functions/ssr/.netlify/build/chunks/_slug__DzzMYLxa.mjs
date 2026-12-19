import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { h as addAttribute, l as renderTemplate, r as renderComponent, u as maybeRenderHead } from "./server_8AExINAG.mjs";
import { t as createAstro } from "./compiler_DwoqQ5Ie.mjs";
import { a as BUNDLES, c as $$Layout, i as BASE, l as createComponent, n as sellerSlug, s as formatPrice } from "./sellers_4IefyrqQ.mjs";
// src/data/bundleCopy.js
function detectStyleSummary(bundle) {
	const name = (bundle.name || "").toLowerCase();
	const cat = (bundle.category || "").toLowerCase();
	if (name.includes("turkish") || name.includes("turkey")) return cat === "bangles" ? "ornate Turkish-inspired kada and bangle silhouettes with filigree cutouts and statement textures that pair well with Turkish ring styles" : "Turkish-inspired ring styles featuring bold statement heads, filigree latticework, geometric bezels, and textured shanks";
	if (name.includes("paper") || name.includes("light")) return cat === "earrings" ? "lightweight paper-casting earring tops and stud silhouettes designed for low metal consumption, complementing lightweight ring styles" : "lightweight paper-casting ring styles including sleek daily-wear bands, delicate solitaire mounts, and hollow-back profiles";
	if (name.includes("flower")) return "floral and botanical ring styles featuring petal clusters, haloed centre stones, and sculpted organic shanks";
	if (name.includes("gents")) return "gents ring styles covering classic signet tops, chamfered comfort-fit bands, and bold bezel-set profiles";
	if (name.includes("rosegold")) return "contemporary rose-gold-ready ring styles blending minimalist bands, pavé shoulders, and dainty cocktail settings";
	if (cat === "rings" || name.includes("ring")) return "versatile ring styles spanning classic solitaire mounts, halo settings, pavé bands, and everyday stackable silhouettes";
	if (cat === "chains" || name.includes("chain") || name.includes("bracele")) return "interlocking link, Cuban, and bracelet profiles engineered for smooth articulation alongside matching ring styles";
	if (cat === "necklaces" || name.includes("nekless") || name.includes("necklace")) return "bridal and festive necklace layouts with balanced drop proportions that coordinate with matching ring styles";
	if (cat === "pendants" || name.includes("pendent") || name.includes("pendant")) return "pendant and coordinated earring silhouettes built for clean stone seating and matching ring sets";
	if (cat === "earrings" || name.includes("jhumki") || name.includes("earring")) return "traditional and modern earring profiles with balanced bail and post geometry for full-suite jewellery production";
	return "production-ready jewellery CAD styles covering rings, bands, and coordinated setting motifs for bespoke and catalogue collections";
}
function detectWeightRange(bundle) {
	const name = (bundle.name || "").toLowerCase();
	const cat = (bundle.category || "").toLowerCase();
	if (name.includes("paper") || name.includes("light")) return "1.4 g to 3.2 g in 18K/22K gold";
	if (name.includes("gents") || name.includes("turkish") || name.includes("turkey")) return cat === "bangles" ? "14 g to 32 g in 22K gold" : "4.0 g to 9.5 g in 18K/22K gold";
	if (cat === "rings" || name.includes("ring")) return "2.2 g to 6.0 g in 18K gold (or 1.8 g to 4.8 g in 925 silver)";
	if (cat === "bangles") return "12 g to 28 g per piece in 22K gold";
	if (cat === "necklaces" || name.includes("nekless")) return "15 g to 45 g depending on chain length and stone layout";
	if (cat === "chains") return "8 g to 25 g depending on link gauge and length";
	return "2.0 g to 8.0 g per piece in 18K/22K gold, depending on size and hollowing";
}
function buildBundleEditorial(bundle) {
	const count = bundle.page_count || bundle.pages?.length || 0;
	const fmts = bundle.formats || [];
	const individualTotal = (bundle.pages || []).reduce((sum, p) => sum + (p.item?.price > 0 ? p.item.price : bundle.price_per_item || 0), 0);
	const bundlePrice = formatPrice(bundle.price_bundle);
	const perItemPrice = formatPrice(bundle.price_per_item || 0);
	const savings = bundle.price_bundle > 0 && individualTotal > bundle.price_bundle ? ` — saving ${formatPrice(individualTotal - bundle.price_bundle)} compared to buying all ${count} designs separately at ${perItemPrice} each` : "";
	const styleSummary = detectStyleSummary(bundle);
	const weightRange = detectWeightRange(bundle);
	const formatText = fmts.length ? `Files are supplied in ${fmts.join(" and ")} ${fmts.length > 1 ? "formats" : "format"}, giving you ${fmts.includes("3DM") ? "editable Rhino NURBS geometry for resizing and prong adjustments" : "watertight mesh geometry ready for direct 3D printer slicing"}${fmts.includes("3DM") && fmts.includes("STL") ? " alongside print-ready STL meshes" : ""}.` : "Format availability (typically 3DM for Rhino editing or STL for direct slicing) can be confirmed directly with the seller before delivery.";
	return {
		styles: styleSummary,
		weight: weightRange,
		paragraphs: [`${bundle.name} brings together ${count} CAD models featuring ${styleSummary}. ${formatText} Priced at ${bundlePrice} for the complete pack${savings}, it offers cost-effective tooling for both single custom orders and full seasonal lines.`, `Depending on ring size, alloy density, and wall thickness, finished castings typically weigh around ${weightRange}. Each model is intended for commercial jewellery manufacturing—ready for high-resolution SLA/DLP resin printing, lost-wax investment casting, stone-setting preparation, and rapid client prototyping.`]
	};
}
// src/pages/bundle/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://cadhub.texvo.in");
var $$Slug = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const { slug } = Astro.params;
	const bundle = slug ? BUNDLES[slug] : void 0;
	if (!bundle) {
		Astro.response.headers.set("Netlify-CDN-Cache-Control", "public, durable, s-maxage=3600, must-revalidate");
		return Astro.redirect(`${BASE}404/`);
	}
	Astro.response.headers.set("Netlify-CDN-Cache-Control", "public, durable, s-maxage=31536000, must-revalidate");
	Astro.response.headers.set("Netlify-Vary", "query=design");
	const pages = bundle.pages || [];
	const count = bundle.page_count || pages.length || 0;
	const fmts = bundle.formats || [];
	const formats = fmts.join(", ");
	const seller = bundle.seller || "CAD Hub Studio";
	const sellerSlugVal = sellerSlug(seller);
	const rawDesign = Astro.url.searchParams.get("design");
	const designIndex = rawDesign ? Number(rawDesign) : NaN;
	const designPage = Number.isInteger(designIndex) && designIndex > 0 ? pages.find((p) => p.index === designIndex) : void 0;
	const designItem = designPage?.item || {};
	const designName = designPage ? designItem.name || `Design ${designPage.index}` : "";
	const designFormats = designPage ? ((designItem.formats?.length ? designItem.formats : bundle.formats) || []).join(", ") : formats;
	const designPrice = designPage ? designItem.price > 0 ? designItem.price : bundle.price_per_item || bundle.price_bundle || 0 : bundle.price_bundle || 0;
	const individualTotal = pages.reduce((sum, p) => sum + (p.item?.price > 0 ? p.item.price : bundle.price_per_item || 0), 0);
	const showSavings = bundle.price_bundle > 0 && individualTotal > bundle.price_bundle;
	const editorial = buildBundleEditorial(bundle);
	const cover = designPage?.image || pages[0]?.image || "";
	const seo = bundle.seo || {};
	const title = designPage ? `${designName} – ${bundle.name} | CAD Hub` : seo.title || `${bundle.name} – ${bundle.category || "Jewellery CAD"} Bundle | CAD Hub`;
	const description = designPage ? `${designName} from ${bundle.name} (${bundle.category || "Jewellery CAD"})${designFormats ? ` in ${designFormats} format` : ""} by ${seller}. Ready for casting and 3D printing.` : seo.description || bundle.description || `${bundle.name}: ${count} ${bundle.category || "jewellery CAD"} designs${formats ? ` in ${formats} format` : ""} by ${seller}. Ready for casting and 3D printing.`;
	const keywords = designPage ? [
		designName,
		bundle.name,
		bundle.category || "Jewellery CAD",
		...designItem.formats?.length ? designItem.formats : fmts,
		"jewellery CAD",
		"3D printing",
		"casting"
	] : seo.keywords || [
		bundle.name,
		bundle.category || "Jewellery CAD",
		...fmts,
		"jewellery CAD bundle",
		"3D printing",
		"casting"
	];
	const ogUrl = designPage ? `${Astro.url.pathname}?design=${designPage.index}` : void 0;
	const siteOrigin = Astro.site ? Astro.site.toString().replace(/\/+$/, "") : "https://cadhub.texvo.in";
	const bundleUrl = `${siteOrigin}${BASE}bundle/${encodeURIComponent(bundle.slug)}/`;
	const jsonLd = [{
		"@context": "https://schema.org",
		"@type": "Product",
		name: designPage ? `${designName} – ${bundle.name}` : bundle.name,
		sku: designPage ? `${bundle.slug}-${designPage.index}` : bundle.slug,
		description,
		image: cover ? [cover] : void 0,
		category: bundle.category || "Jewellery CAD",
		brand: {
			"@type": "Brand",
			name: seller
		},
		offers: {
			"@type": "Offer",
			priceCurrency: "INR",
			price: designPrice,
			availability: "https://schema.org/InStock",
			url: ogUrl ? `${siteOrigin}${ogUrl}` : bundleUrl
		}
	}, {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: "Browse",
				item: `${siteOrigin}${BASE}`
			},
			{
				"@type": "ListItem",
				position: 2,
				name: "All bundles",
				item: `${siteOrigin}${BASE}bundles/`
			},
			{
				"@type": "ListItem",
				position: 3,
				name: bundle.name,
				item: bundleUrl
			}
		]
	}];
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": title,
		"description": description,
		"keywords": keywords,
		"ogType": "product",
		"image": cover || void 0,
		"preloadImage": cover || void 0,
		"ogUrl": ogUrl,
		"jsonLd": jsonLd
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main class="wrap" style="display:flex;flex-direction:column;gap:24px"><p class="m" style="font-size:14px"><a${addAttribute(BASE, "href")}>Browse</a> / <a${addAttribute(`${BASE}bundles/`, "href")}>All bundles</a> / ${bundle.name}</p><section class="card" style="display:flex;flex-wrap:wrap;gap:0;align-items:stretch"><div class="bp" style="flex:1;min-width:260px;border-radius:0;min-height:260px"${addAttribute(cover || void 0, "data-zoom-img")}${addAttribute(bundle.name, "data-zoom-title")}${addAttribute(`${bundle.category || "CAD Bundle"} · ${count} designs`, "data-zoom-sub")}${addAttribute(`b:${bundle.slug}`, "data-zoom-key")}>${cover && renderTemplate`<img class="bp-img"${addAttribute(cover, "src")}${addAttribute(`${bundle.name} preview`, "alt")} fetchpriority="high" decoding="async">`}</div><div style="flex:1.2;min-width:280px;padding:24px;display:flex;flex-direction:column;gap:12px;justify-content:center"><div class="row" style="gap:8px"><span class="tag">Bundle · ${count} designs</span>${bundle.category && renderTemplate`<span class="tag">${bundle.category}</span>`}${fmts.map((f) => renderTemplate`<span class="tag">${f}</span>`)}</div><h1 style="font-size:clamp(22px,4vw,32px)">${bundle.name}</h1><p class="m">by <a class="seller-inline-link"${addAttribute(`${BASE}seller/${encodeURIComponent(sellerSlugVal)}/`, "href")}>${seller}</a>.${" "}${bundle.description || "Every design is ready for casting or 3D printing. Buy the full bundle together or pick individual designs below."}</p><div class="row" style="flex-wrap:wrap;gap:10px"><strong style="font-size:clamp(22px,4vw,30px);font-family:'Playfair Display',serif">${formatPrice(bundle.price_bundle)}</strong>${showSavings && renderTemplate`<s class="m">${formatPrice(individualTotal)} separately</s>`}${showSavings && renderTemplate`<span class="tag" style="background:var(--ok);color:var(--okink)">Save ${formatPrice(individualTotal - bundle.price_bundle)}</span>`}</div><div class="row" style="gap:10px;flex-wrap:wrap"><button class="btn"${addAttribute(`b:${bundle.slug}`, "data-add")} data-label="Add bundle to cart" data-cls="btn">Add bundle to cart</button><a class="btn2"${addAttribute(`${BASE}checkout/`, "href")}>Go to cart</a></div></div></section><section class="card" style="padding:20px 24px;display:flex;flex-direction:column;gap:10px"><h2 style="font-size:20px">About ${bundle.name}</h2>${editorial.paragraphs.map((p) => renderTemplate`<p class="m" style="line-height:1.65">${p}</p>`)}</section><div class="row" style="justify-content:space-between"><h2 style="font-size:20px">Designs in this bundle (${pages.length})</h2></div><div class="grid" id="bundle-grid" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">${pages.map((p, idx) => {
		const item = p.item || {};
		const itemName = item.name || `Design ${p.index}`;
		const itemFmts = (item.formats?.length ? item.formats : fmts) || [];
		const itemPrice = item.price > 0 ? item.price : bundle.price_per_item || 0;
		const itemKey = `f:${bundle.slug}:${p.index}`;
		return renderTemplate`<article class="card"><div class="bp" style="height:170px"><img class="bp-img"${addAttribute(p.image, "src")}${addAttribute(`${itemName} – ${bundle.name}`, "alt")}${addAttribute(idx < 4 ? "eager" : "lazy", "loading")} decoding="async"></div><div style="padding:14px;display:flex;flex-direction:column;gap:10px"><h3 style="font-size:16px"><a${addAttribute(`${BASE}bundle/${bundle.slug}/?design=${p.index}`, "href")} style="color:inherit;text-decoration:none">${itemName}</a></h3>${itemFmts.length > 0 && renderTemplate`<span class="tag" style="align-self:flex-start">${itemFmts.join(" · ")}</span>`}<div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px"><strong style="font-size:16px">${formatPrice(itemPrice)}</strong><button class="btn2"${addAttribute(itemKey, "data-add")} data-label="Add to cart" data-cls="btn2">Add to cart</button></div></div></article>`;
	})}</div></main>` })}`;
}, "/home/runner/work/cadhub/cadhub/cadhub-astro/src/pages/bundle/[slug].astro", void 0);
var $$file = "/home/runner/work/cadhub/cadhub/cadhub-astro/src/pages/bundle/[slug].astro";
var $$url = "/bundle/[slug]";
// \0virtual:astro:page:src/pages/bundle/[slug]@_@astro
var page = () => _slug__exports;
export { page };
