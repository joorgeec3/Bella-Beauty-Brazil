import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { SERVICE_GUIDES } from '../src/data/serviceGuides.ts';
import { SERVICE_GROUPS } from '../src/data/serviceGroups.ts';

const services = {
  'shadow-brows': { title: 'Shadow Brows', description: 'Shadow Brows creates a soft, shaded effect, similar to the look of freshly dyed brows. The shape, colour and intensity are tailored to your features and preferences, from subtle definition to a more defined finish.', image: '/assets/bella/client-2026-10/brow-tools.webp', price: '630' },
  'cosmetic-tattoo-removal': { title: 'Cosmetic Tattoo Removal', description: 'Non-laser pigment lightening with THink Pigment Remover after an individual suitability assessment.', image: '/assets/bella/gallery/studio-treatment-room.webp', price: '150' },
  'male-brow-sculpt': { title: 'Male Brow Sculpt', description: 'Natural brow grooming, trimming, waxing and tweezing tailored to the existing shape.', image: '/assets/bella/client-2026-10/brow-styling.webp', price: '42' },
  'dreamy-brows': { title: 'Dreamy Brows – Brow Sculpt & Relaxing Massage', description: 'Personalised brow sculpt with a relaxing facial massage and scalp massage.', image: '/assets/bella/client-2026-10/brow-styling.webp', price: '156' },
  'lash-lift-only': { title: 'Lash Lift Only', description: 'A lift and curl for natural eyelashes without tint or extensions.', image: '/assets/bella/lashes.jpg', price: '119' },
  'wet-look-lashes': { title: 'Wet Look Lash Extensions', description: 'Textured lash extensions with darker, denser wet-look definition.', image: '/assets/bella/lashes.jpg', price: '150' },
  'lash-tint': { title: 'Lash Tint', description: 'Tint natural lashes for deeper colour and definition without extensions.', image: '/assets/bella/lashes.jpg', price: '45' },
  'lash-extension-removal': { title: 'Lash Extension Removal', description: 'Careful professional removal of existing lash extensions.', image: '/assets/bella/lashes.jpg', price: '40' },
  'nano-strokes': { title: 'Microblading & Cosmetic Tattoo Brows (Nano Strokes)', description: 'Microblading cosmetic tattoo brows with our Nano Strokes technique: manual Tebori hair strokes, designed around your natural hair flow, for Brisbane Southside clients.', image: '/assets/bella/client-2026-10/nano-strokes-procedure.webp', price: '630', duration: '2 hours, 30 mins' },
  'shadow-hybrid': { title: 'Brow Sculpt & Hybrid Dye', description: 'Personalised brow shaping with hybrid dye to tint hairs and temporarily stain the skin.', image: '/assets/bella/client-2026-10/brow-styling.webp', price: '79', duration: '40 mins' },
  'lip-blush': { title: 'Lip Blush – Lip Tattooing', description: 'Cosmetic lip tattoo to enhance the natural colour and definition of the lips. Colour softens as lips heal.', image: '/assets/bella/client-2026-10/lip-blush-procedure.webp', price: '630', duration: '2 hours, 30 mins' },
  'brow-sculpt-tint': { title: 'Brow Sculpt & Tint', description: 'A personalised brow shape, sculpt and tint service tailored to your features.', image: '/assets/bella/client-2026-10/brow-tools.webp', price: '76', duration: '35 mins' },
  'brow-lamination': { title: 'Brow Lamination, Shape & Tint', description: 'A structured brow lamination, shape and tint service for a lifted, polished finish on your natural brow hairs.', image: '/assets/bella/client-2026-10/brow-styling.webp', price: '133', duration: '1 hour' },
  'lash-lift': { title: 'Lash Lift & Tint Brisbane Southside', description: 'Lash lift and tint in Stones Corner, near Coorparoo, Annerley and Greenslopes. Lifts and curls your natural lashes with a tint, lasting around 6–8 weeks. No extensions needed.', image: '/assets/bella/lashes.jpg', price: '133', duration: '1 hour, 10 mins' },
  dermaplaning: { title: 'Dermaplaning', description: 'Gentle skin exfoliation, removing dead cells and fine facial hair. Includes cleansing, skin assessment, skincare, moisturiser and SPF.', image: '/assets/bella/dermaplaning-facial-treatment.webp', price: '140', duration: '55 mins' },
  'brow-sculpt': { title: 'Brow Sculpt Signature', description: 'Personalised brow shaping with mapping, careful trimming, waxing and tweezing where needed. Each appointment enhances your natural shape while preserving fullness. Tint and dye are not included.', image: '/assets/bella/client-2026-10/brow-styling.webp', price: '56', duration: '25 mins' },
  'classic-eyelashes': { title: 'Classic Lash Extensions', description: 'Classic eyelash extensions for an elegant natural look.', image: '/assets/bella/lashes.jpg', price: '145', duration: '1 hour, 30 mins' },
  'hybrid-eyelashes': { title: 'Hybrid Lash Extensions', description: 'A combination of classic extensions and volume fans, designed for a fuller lash line.', image: '/assets/bella/lashes.jpg', price: '180', duration: '1 hour, 45 mins' },
  microneedling: { title: 'Microneedling', description: 'A customised skin treatment to help improve the appearance of fine lines, uneven skin texture and acne scars.', image: '/assets/bella/dermaplaning-facial-treatment.webp', price: '185', duration: '1 hour' },
  'facial-spa': { title: 'Facial Spa', description: 'Relaxing facial cleansing, gentle exfoliation, serums, facial mask and massage.', image: '/assets/bella/dermaplaning-facial-treatment.webp', price: '150', duration: '1 hour, 20 mins' },
  'deluxe-facial': { title: 'Deluxe Facial', description: 'Personalised facial (about 1 hour 50 minutes) with cleansing, dermaplaning, microneedling, facial mask and LED light therapy when suitable.', image: '/assets/bella/dermaplaning-facial-treatment.webp', price: '360', duration: '2 hours' },
  'lip-bliss-hydration': { title: 'Lip Bliss Hydration', description: 'Hydration treatment for dry lips without tattoo pigment or injectable volume.', image: '/assets/bella/gallery/studio-treatment-room.webp', price: '99' },
  'grow-up-hair-brows': { title: 'Exos Hair Brows', description: 'Advanced ExosHAIR eyebrow regeneration treatment for sparse, thinning or over-plucked brows.', image: '/assets/bella/gallery/studio-treatment-room.webp', price: '150' },
  'grow-up-hair-scalp': { title: 'Exos Hair Scalp', description: 'Advanced ExosHAIR scalp treatment for clients concerned about thinning hair or reduced density.', image: '/assets/bella/gallery/studio-treatment-room.webp', price: '200' },
  'teeth-whitening': { title: 'Teeth Whitening', description: 'Cosmetic teeth whitening to lighten the shade of your natural teeth, with aftercare guidance to maintain your result.', image: '/assets/bella/gallery/studio-treatment-room.webp', price: '199', duration: '1 hour' },
  waxing: { title: 'Brazilian Waxing', description: 'Professional Brazilian waxing from Bella Beauty Brazil.', image: '/assets/bella/client-2026-10/waxing-treatment.webp', price: '82', duration: '30 mins' },
};

// Keep server-rendered service images consistent with the original client folders.
// When no matching treatment photo exists, display brand artwork rather than
// borrowing an unrelated treatment's result.
const actualMediaFolder = {
  'nano-strokes':'nano-strokes',
  'shadow-brows':'shadow-brows',
  'lip-blush':'lip-blush',
  'cosmetic-tattoo-removal':'cosmetic-tattoo-removal',
  'brow-sculpt':'brow-sculpt',
  'brow-sculpt-tint':'brow-tint',
  'shadow-hybrid':'brow-dye',
  'brow-lamination':'brow-lamination',
  'lash-lift':'lash-lift',
  'classic-eyelashes':'lash-extensions',
  'hybrid-eyelashes':'lash-extensions',
  'wet-look-lashes':'lash-extensions',
  'teeth-whitening':'teeth-whitening',
};
for (const [id,item] of Object.entries(services)) {
  const folder = actualMediaFolder[id];
  item.image = id === 'nano-strokes'
    ? '/assets/bella/media-alinhada-2026-10/nano-strokes/08.webp'
    : folder ? `/assets/bella/media-alinhada-2026-10/${folder}/01.webp`
    : id==='waxing' ? '/assets/bella/client-2026-10/waxing-treatment.webp' : '/assets/bella/logo.png';
}

// All published treatment paths must exist in the same catalogue as the client-side router.
// Missing paths caused direct links such as /services/shadow-brows to return Vercel 404.
const appServicesSource = await readFile('src/data/siteData.ts', 'utf8');
const appServicesStart = appServicesSource.indexOf('export const SERVICES: Service[] = [');
const appServicesEnd = appServicesSource.indexOf('\n];', appServicesStart);
if (appServicesStart === -1 || appServicesEnd === -1) throw new Error('Cannot locate the application service routes in siteData.ts');
const appServicesBlock = appServicesSource.slice(appServicesStart, appServicesEnd);
const appServiceIds = [...appServicesBlock.matchAll(/^\s*\{\s*id:\s*'([^']+)'/gm)].map((m) => m[1]);
const missingServicePages = appServiceIds.filter((id) => !Object.hasOwn(services, id));
const staleServicePages = Object.keys(services).filter((id) => !appServiceIds.includes(id));
if (new Set(appServiceIds).size !== appServiceIds.length || missingServicePages.length || staleServicePages.length) {
  throw new Error('Service pre-render map differs from app routes. Missing: ' + missingServicePages.join(', ') + '; Stale: ' + staleServicePages.join(', '));
}

const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const isGitHubPages = process.env.GITHUB_PAGES === 'true';
const buildDir = isGitHubPages ? 'dist-pages' : 'dist';
const publicAsset = (path) => isGitHubPages ? `/Bella-Beauty-Brazil${path}` : path;
const source = await readFile(join(buildDir, 'index.html'), 'utf8');
const siteOrigin = (process.env.PUBLIC_SITE_URL || 'https://bellabeautybrazil.com.au').replace(/\/+$/, '');
const renderPage = ({ title, description, canonicalUrl, body, schema }) => {
  // Replace the homepage tags; adding a second title/canonical is invalid SEO.
  let html = source
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta name="description"[^>]*>/i, `<meta name="description" content="${escapeHtml(description)}" />`)
    .replace(/<link rel="canonical"[^>]*>/i, `<link rel="canonical" href="${canonicalUrl}" />`)
    .replace(/<meta property="og:title"[^>]*>/i, `<meta property="og:title" content="${escapeHtml(title)}" />`)
    .replace(/<meta property="og:description"[^>]*>/i, `<meta property="og:description" content="${escapeHtml(description)}" />`)
    .replace(/<meta property="og:url"[^>]*>/i, `<meta property="og:url" content="${canonicalUrl}" />`)
    .replace(/<div id="root"><\/div>/, `<div id="root">${body}</div>`);
  if (schema) html = html.replace(/<\/head>/i, `<script type="application/ld+json">${JSON.stringify(schema)}</script></head>`);
  return html;
};
for (const [slug, service] of Object.entries(services)) {
  const url = `${siteOrigin}/services/${slug}`;
  const title = `${service.title} | Bella Beauty Brazil Stones Corner`;
  const description = `${service.description} Prices and online booking at Bella Beauty Brazil in Stones Corner, Brisbane.`;
  const schema = { '@context': 'https://schema.org', '@type': 'Service', name: service.title, description: service.description, provider: { '@type': 'BeautySalon', name: 'Bella Beauty Brazil', telephone: '+61 402 148 437', address: { '@type': 'PostalAddress', streetAddress: 'Shop 19, Stones Corner Village, 405 Logan Road', addressLocality: 'Stones Corner', addressRegion: 'QLD', postalCode: '4120', addressCountry: 'AU' } }, areaServed: ['Stones Corner', 'Greenslopes', 'Brisbane Southside', 'Greater Brisbane'], offers: service.price ? { '@type': 'Offer', priceCurrency: 'AUD', price: service.price, url: 'https://book.gettimely.com/bellabrazil/book/embed?client-login=true' } : undefined };
  const guide = SERVICE_GUIDES[slug]?.en;
  const treatmentInfo = slug === 'nano-strokes'
    ? '<h2>About this treatment</h2><p>Microblading is a cosmetic tattoo for the brows: pigment is placed just under the skin in fine strokes that imitate real hairs. Nano Strokes is my own microblading technique, drawn by hand with a Tebori tool in the direction your natural hairs grow. Every appointment starts with brow mapping, and we choose the shape and colour together.</p><h2>Is this treatment right for me?</h2><p>Ideal for sparse, uneven or over-plucked brows when you want a natural hair-stroke look. Very oily skin, large pores or an old brow tattoo can change how strokes heal, so I assess your skin first and recommend Shadow Brows if it will last better.</p><h2>Common questions</h2><h3>How long do Nano Strokes last?</h3><p>Around 12 months, fading gradually. Many clients refresh the colour every 12–18 months.</p><h3>Does it hurt?</h3><p>Most clients feel a light scratching sensation and mild discomfort. I pause whenever you need.</p><h3>How long does the appointment take?</h3><p>About two and a half hours for the initial appointment (A$630), and about 1.5 hours for the touch-up (A$150) at 28–45 days.</p><h3>Where is the studio?</h3><p>Stones Corner, Brisbane Southside, close to Coorparoo, Annerley, Greenslopes, Holland Park, Camp Hill, Tarragindi, Mount Gravatt, Carina, Moorooka and Woolloongabba.</p>'
    : guide
      ? `<h2>Who might this treatment suit?</h2><p>${escapeHtml(guide.idealFor)}</p>${guide.comparison ? `<h2>How does it compare?</h2><p>${escapeHtml(guide.comparison)}</p>` : ''}<h2>Common questions</h2><h3>${escapeHtml(guide.question)}</h3><p>${escapeHtml(guide.answer)}</p>`
      : '<p>Ask Bella Beauty Brazil about suitability, preparation and aftercare before booking.</p>';
  const faqSchema = guide ? {
    '@type': 'FAQPage',
    mainEntity: [{
      '@type': 'Question', name: guide.question,
      acceptedAnswer: { '@type': 'Answer', text: guide.answer },
    }],
  } : null;
  const schemaGraph = faqSchema ? { '@context': 'https://schema.org', '@graph': [schema, faqSchema] } : schema;
  const body = `<main><article><p>Bella Beauty Brazil · Stones Corner, Brisbane</p><h1>${escapeHtml(service.title)}</h1><p>${escapeHtml(service.description)}</p><img src="${publicAsset(service.image)}" alt="${escapeHtml(service.title)} at Bella Beauty Brazil in Stones Corner" /><h2>About this treatment</h2>${treatmentInfo}<h2>Book this service</h2>${service.price ? `<p>A$${service.price}${service.duration ? ' · ' + service.duration : ''}</p>` : ''}<p><a href="https://book.gettimely.com/bellabrazil/book/embed?client-login=true">Book on Timely</a></p></article></main>`;
  const html = renderPage({ title, description, canonicalUrl: url, body, schema: schemaGraph });
  const target = join(buildDir, 'services', slug, 'index.html');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
}
// Category landing pages keep every treatment's media and booking one click
// from the homepage while retaining the existing individual SEO deep links.
for (const group of SERVICE_GROUPS) {
  const url = `${siteOrigin}/services/categories/${group.id}`;
  const title = `${group.title.en} in Stones Corner, Brisbane | Bella Beauty Brazil`;
  const description = `${group.lead.en} Browse treatment descriptions, photos, videos, prices and appointments in one place.`;
  const list = group.serviceIds
    .filter(id => services[id])
    .map(id => `<li><a href="${siteOrigin}/services/${id}">${escapeHtml(services[id].title)}</a> — ${escapeHtml(services[id].description)}</li>`).join('');
  const body = `<main><article><h1>${escapeHtml(group.title.en)}</h1><p>${escapeHtml(description)}</p><ul>${list}</ul><p><a href="https://book.gettimely.com/bellabrazil/book/embed?client-login=true">Book now</a></p></article></main>`;
  const html = renderPage({ title, description, canonicalUrl: url, body });
  const target = join(buildDir, 'services', 'categories', group.id, 'index.html');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
}
// Keep all public entry pages crawlable as well; React takes over after hydration.
const simplePages = {
  about: ['Meet Livia Rego', 'Livia Rego is the founder of Bella Beauty Brazil in Stones Corner, Brisbane: a brow specialist, microblading and cosmetic tattoo artist and beauty educator with 9 years of experience, living in Brisbane for 11 years.'],
  services: ['Beauty Treatments in Stones Corner, Brisbane', 'Personalised beauty treatments in Stones Corner, Brisbane. Explore brows, lashes, cosmetic tattooing and skin treatments, with care tailored to you.'],
  courses: ['Professional Beauty Courses', 'Explore one-on-one Lash Lift & Tint, Brow Lamination and Bella Nano Strokes microblading training in Brisbane.'],
  locations: ['Find Us & Opening Hours', 'Visit Bella Beauty Brazil at Shop 19, Stones Corner Village, 405 Logan Road, Stones Corner QLD 4120.'],
  contact: ['Contact & Book', 'Contact Bella Beauty Brazil or book an appointment online.'],
};
for (const [slug, [title, description]] of Object.entries(simplePages)) {
  const canonicalUrl = `${siteOrigin}/${slug}`;
  const aboutText = slug === 'about' ? '<h2>Experience</h2><p>Originally from the Amazon region of Brazil, Livia has called Brisbane home for 11 years and has 9 years of experience in beauty. She specialises in brows, microblading (her Nano Strokes technique, drawn by hand with a Tebori tool), Shadow Brows, Lip Blush, lash lift, brow lamination and facials.</p><h2>How Livia works</h2><p>Quality over quantity: every appointment includes time to listen, assess the skin and plan the treatment, with an honest recommendation of the most suitable technique.</p><h2>Beauty educator</h2><p>Livia teaches small, one-on-one courses in Lash Lift &amp; Tint, Brow Lamination and microblading, with in-depth technical content, close guidance during practice and ongoing support after the course.</p><h2>Location</h2><p>Shop 19, Stones Corner Village, 405 Logan Road, Stones Corner, serving Brisbane Southside clients from Coorparoo, Annerley, Greenslopes, Holland Park, Camp Hill, Tarragindi, Mount Gravatt, Carina, Moorooka and Woolloongabba.</p>' : '';
  const catalogueLinks = slug === 'services' ? `<h2>Our treatment categories</h2><ul>${SERVICE_GROUPS.map(group => `<li><a href="${siteOrigin}/services/categories/${group.id}">${escapeHtml(group.title.en)}</a></li>`).join('')}</ul>` : '';
  const body = `<main><article><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p>${aboutText}${catalogueLinks}<a href="https://book.gettimely.com/bellabrazil/book/embed?client-login=true">Book with Bella Beauty Brazil</a></article></main>`;
  const html = renderPage({ title: `${title} | Bella Beauty Brazil`, description, canonicalUrl, body });
  // Use directories for informational routes on every host. /services already exists
  // as a directory for individual treatment pages; writing dist/services as a file
  // throws EISDIR and fails the Vercel build.
  const target = join(buildDir, slug, 'index.html');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
}
// The sitemap is generated from the actual routes so no service can be accidentally omitted.
const siteRoutes = ['/', ...Object.keys(simplePages).map((slug) => `/${slug}`), ...SERVICE_GROUPS.map(group => `/services/categories/${group.id}`), ...Object.keys(services).map((slug) => `/services/${slug}`)];
const sitemapXml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  siteRoutes.map((route) => `  <url><loc>${siteOrigin}${route}</loc></url>`).join('\n') +
  '\n</urlset>\n';
await writeFile(join(buildDir, 'sitemap.xml'), sitemapXml);
await writeFile(join(buildDir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`);
console.log(`Prerendered ${Object.keys(services).length} service routes, ${SERVICE_GROUPS.length} category routes, ${Object.keys(simplePages).length} informational routes and ${siteRoutes.length} sitemap URLs.`);
