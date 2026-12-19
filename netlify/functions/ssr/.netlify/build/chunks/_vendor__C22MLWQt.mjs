import { t as __exportAll } from "./rolldown-runtime_DDiSkeHB.mjs";
import { h as addAttribute, l as renderTemplate, r as renderComponent, u as maybeRenderHead } from "./server_8AExINAG.mjs";
import { t as createAstro } from "./compiler_DwoqQ5Ie.mjs";
import { c as $$Layout, i as BASE, l as createComponent, o as BUNDLE_LIST, r as ALL_ITEMS, s as formatPrice, t as getSellerProfile } from "./sellers_4IefyrqQ.mjs";
// src/pages/seller/[vendor].astro
var _vendor__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Vendor,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://cadhub.texvo.in");
var $$Vendor = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Vendor;
	const { vendor } = Astro.params;
	const profile = vendor ? getSellerProfile(decodeURIComponent(vendor), BUNDLE_LIST, ALL_ITEMS) : null;
	if (!profile) {
		Astro.response.headers.set("Netlify-CDN-Cache-Control", "public, durable, s-maxage=3600, must-revalidate");
		return Astro.redirect(`${BASE}404/`);
	}
	Astro.response.headers.set("Netlify-CDN-Cache-Control", "public, durable, s-maxage=31536000, must-revalidate");
	const siteOrigin = Astro.site ? Astro.site.toString().replace(/\/+$/, "") : "https://cadhub.texvo.in";
	const sellerUrl = `${siteOrigin}${BASE}seller/${encodeURIComponent(profile.slug)}/`;
	const coverImage = profile.bundles[0]?.pages?.[0]?.image || void 0;
	const title = `${profile.name} – Jewellery CAD Designer | CAD Hub`;
	const description = profile.summary;
	const jsonLd = [{
		"@context": "https://schema.org",
		"@type": "Organization",
		name: profile.name,
		url: sellerUrl,
		description: profile.descriptionParagraphs.join(" "),
		address: profile.location ? {
			"@type": "PostalAddress",
			addressLocality: "Karol Bagh",
			addressRegion: "New Delhi",
			addressCountry: "IN"
		} : void 0
	}, {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [{
			"@type": "ListItem",
			position: 1,
			name: "Home",
			item: `${siteOrigin}${BASE}`
		}, {
			"@type": "ListItem",
			position: 2,
			name: profile.name,
			item: sellerUrl
		}]
	}];
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": title,
		"description": description,
		"image": coverImage,
		"preloadImage": coverImage,
		"jsonLd": jsonLd
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main class="wrap" style="display:flex;flex-direction:column;gap:28px"><p class="m" style="font-size:14px"><a${addAttribute(BASE, "href")}>Browse</a> / Sellers / ${profile.name}</p><section class="bp hero"><div style="display:flex;flex-direction:column;gap:16px;max-width:760px"><div class="row" style="gap:10px"><span class="tag" style="background:#E8C877;color:#17140F;font-weight:600">${profile.tagline}</span></div><div class="row" style="gap:14px"><span aria-hidden="true" style="width:52px;height:52px;border-radius:50%;background:#E8C877;color:#17140F;font:700 22px 'Playfair Display',serif;display:flex;align-items:center;justify-content:center;flex-shrink:0">${profile.name[0]}</span><div><h1 style="font-size:clamp(26px,5vw,42px);color:#fff;line-height:1.15">${profile.name}</h1><p style="color:#E6E0D6;font-size:15px;margin-top:4px">${profile.location}</p></div></div><div class="row" style="gap:10px">${profile.teamSize && renderTemplate`<span class="tag">${profile.teamSize}</span>`}${profile.clientsServed && renderTemplate`<span class="tag">${profile.clientsServed}</span>`}<span class="tag">${profile.bundles.length} CAD bundles</span><span class="tag">${profile.items.length} designs</span></div></div></section>${profile.highlights.length > 0 && renderTemplate`<section class="grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">${profile.highlights.map((item) => renderTemplate`<div class="card" style="padding:20px;border-top:3px solid #E8C877;display:flex;flex-direction:column;gap:6px"><span style="font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--accent)">${item.label}</span><strong style="font-size:22px;font-family:'Playfair Display',serif">${item.value}</strong><p class="m" style="font-size:14px;line-height:1.5">${item.detail}</p></div>`)}</section>`}<section class="card" style="padding:clamp(20px,4vw,32px);display:flex;flex-direction:column;gap:14px"><h2 style="font-size:clamp(20px,3.5vw,26px)">About ${profile.name}</h2>${profile.descriptionParagraphs.map((para) => renderTemplate`<p style="font-size:15.5px;line-height:1.75;color:var(--ink)">${para}</p>`)}</section><section style="display:flex;flex-direction:column;gap:16px"><h2 style="font-size:clamp(20px,3.5vw,26px)">Bundles by ${profile.name} (${profile.bundles.length})</h2><div class="grid">${profile.bundles.map((b, idx) => renderTemplate`<article class="card"><div class="bp" style="height:200px">${b.pages?.[0]?.image && renderTemplate`<img class="bp-img"${addAttribute(b.pages[0].image, "src")}${addAttribute(b.name, "alt")} decoding="async"${addAttribute(idx === 0 ? "high" : void 0, "fetchpriority")}>`}</div><div style="padding:16px;display:flex;flex-direction:column;gap:8px"><span style="font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--accent)">${b.category || "CAD Bundle"}</span><h3 style="font-size:18px">${b.name}</h3><strong style="font-size:20px;font-family:'Playfair Display',serif">${formatPrice(b.price_bundle)}</strong><a class="btn2" style="text-align:center"${addAttribute(`${BASE}bundle/${b.slug}/`, "href")}>View designs</a></div></article>`)}</div></section></main>` })}`;
}, "/home/runner/work/cadhub/cadhub/cadhub-astro/src/pages/seller/[vendor].astro", void 0);
var $$file = "/home/runner/work/cadhub/cadhub/cadhub-astro/src/pages/seller/[vendor].astro";
var $$url = "/seller/[vendor]";
// \0virtual:astro:page:src/pages/seller/[vendor]@_@astro
var page = () => _vendor__exports;
export { page };
