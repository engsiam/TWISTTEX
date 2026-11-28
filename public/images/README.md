# Twisttex image slots

Drop real photos here with these exact filenames — the site picks them up
automatically (procedural weave shows until the file exists):

- hero-fabric.jpg — hero visual (fabric close-up, portrait-ish)
- hero-denim.jpg — hero collage card 1 (denim / dark weave)
- hero-linen.jpg — hero collage card 2 (linen / light texture)
- about-mill.jpg — about section main image (mill / fabric rolls, 4:3)
- about-fabric-closeup.jpg — about overlay (fabric texture, square)
- mill-greige-rolls.jpg — quality section (greige roll stock)
- showcase-cotton-poplin.jpg
- showcase-indigo-twill.jpg
- showcase-flax-linen.jpg
- showcase-compact-jersey.jpg
- showcase-herringbone.jpg
- showcase-recycled-blend.jpg

Guidelines: JPG, sRGB, ~1600px longest edge, quality 70–80.
No code change needed after adding files.

## Change copy and logo slots

- Fabric names, notes, tags and photo paths: `src/data/products.ts`
- Buyer names and optional `logoSrc` paths, payment terms, logistics stages and certification marks: `src/data/trade.ts`
- Company and contact details: `src/data/company.ts`
- Section copy and buyer commitments: `src/data/capabilities.ts`

To add a certification logo, put its SVG or PNG in `public/images/` and set
`logoSrc` on that mark in `src/data/trade.ts`. Add or remove marks in the same
`certifications` array. Buyer logos live in `buyer-logos/` and are mapped to
the buyer names in `src/data/trade.ts`. Testimonial assets were not included,
so no quotes have been invented.

## Local content editor

Open the preview with `?edit=1` in the URL to show the content editor. It can
update the hero and fabric category copy, image paths, showcase labels,
sample MOQ/MCQ reference, logistics route copy, certification marks, buyer
logos, testimonials, and the WhatsApp link.

Edits are saved in that browser's local storage and can be exported or imported
as `twisttex-site-content.json`. They do not update the deployed site or other
visitors. Publishing shared changes still requires applying the exported
content to the site and deploying it. The editor has no login and is a local
preview tool, not a hosted CMS.
