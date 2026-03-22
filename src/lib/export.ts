// ============================================================
// Generates a static HTML file from site content
// Used for the "Export/Deploy" feature
// ============================================================
import { SiteContent } from "@/types";

export function generateStaticHTML(content: SiteContent): string {
  const { businessName, tagline, primaryColor, secondaryColor, hero, about, services, gallery, contact } = content;

  const servicesHTML = services.items
    .map(
      (s) => `
      <div class="service-card">
        <div class="service-icon">${s.icon || "✨"}</div>
        <h3>${s.name}</h3>
        <p>${s.description}</p>
        ${s.price ? `<div class="service-price">${s.price}</div>` : ""}
      </div>`
    )
    .join("");

  const highlightsHTML = about.highlights
    .map((h) => `<li>✓ ${h}</li>`)
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${businessName} – ${tagline}</title>
  <meta name="description" content="${hero.subheadline}">
  <meta name="og:title" content="${businessName}">
  <meta name="og:description" content="${hero.subheadline}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap" rel="stylesheet">
  <style>
    :root {
      --primary: ${primaryColor};
      --secondary: ${secondaryColor};
    }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Inter', sans-serif; color: #1a1a1a; }
    a { color: var(--primary); }
    nav { position: fixed; top: 0; width: 100%; background: white; box-shadow: 0 1px 10px rgba(0,0,0,0.1); z-index: 100; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; }
    nav .brand { font-family: 'Playfair Display', serif; font-size: 1.5rem; color: var(--primary); text-decoration: none; }
    nav ul { display: flex; list-style: none; gap: 2rem; }
    nav ul a { text-decoration: none; color: #444; font-weight: 500; }
    section { padding: 5rem 2rem; }
    .container { max-width: 1100px; margin: 0 auto; }
    /* Hero */
    #hero { background: linear-gradient(135deg, var(--primary), var(--secondary)); color: white; text-align: center; padding: 8rem 2rem; }
    #hero h1 { font-family: 'Playfair Display', serif; font-size: clamp(2rem, 5vw, 4rem); margin-bottom: 1.5rem; }
    #hero p { font-size: 1.2rem; opacity: 0.9; max-width: 600px; margin: 0 auto 2.5rem; }
    .btn { display: inline-block; padding: .9rem 2.5rem; background: white; color: var(--primary); border-radius: 50px; font-weight: 700; text-decoration: none; transition: transform .2s; }
    .btn:hover { transform: translateY(-2px); }
    /* About */
    #about { background: #f9fafb; }
    #about h2 { font-family: 'Playfair Display', serif; font-size: 2.2rem; color: var(--primary); margin-bottom: 1.5rem; }
    #about p { line-height: 1.8; color: #555; margin-bottom: 1.5rem; max-width: 700px; }
    #about ul { list-style: none; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; }
    #about li { background: white; padding: 1.2rem 1.5rem; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); font-weight: 500; color: #333; }
    /* Services */
    #services { text-align: center; }
    #services h2 { font-family: 'Playfair Display', serif; font-size: 2.2rem; color: var(--primary); margin-bottom: .5rem; }
    #services .subtitle { color: #777; margin-bottom: 3rem; }
    .services-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.5rem; text-align: left; }
    .service-card { padding: 2rem; border: 1px solid #eee; border-radius: 12px; transition: box-shadow .2s; }
    .service-card:hover { box-shadow: 0 8px 30px rgba(0,0,0,0.1); }
    .service-icon { font-size: 2rem; margin-bottom: 1rem; }
    .service-card h3 { font-size: 1.1rem; margin-bottom: .5rem; color: #222; }
    .service-card p { font-size: .9rem; color: #666; line-height: 1.6; }
    .service-price { margin-top: .8rem; font-weight: 700; color: var(--primary); }
    /* Gallery */
    #gallery { background: #f9fafb; text-align: center; }
    #gallery h2 { font-family: 'Playfair Display', serif; font-size: 2.2rem; color: var(--primary); margin-bottom: .5rem; }
    #gallery .subtitle { color: #777; margin-bottom: 3rem; }
    .gallery-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem; }
    .gallery-item { background: var(--primary); border-radius: 8px; height: 200px; display: flex; align-items: center; justify-content: center; color: white; font-weight: 500; opacity: 0.8; }
    /* Contact */
    #contact { text-align: center; }
    #contact h2 { font-family: 'Playfair Display', serif; font-size: 2.2rem; color: var(--primary); margin-bottom: 2.5rem; }
    .contact-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem; text-align: left; }
    .contact-item h4 { font-size: .8rem; text-transform: uppercase; letter-spacing: .1em; color: #999; margin-bottom: .5rem; }
    .contact-item p { font-weight: 500; color: #333; line-height: 1.6; }
    footer { background: #111; color: #aaa; text-align: center; padding: 2rem; font-size: .9rem; }
    footer strong { color: white; }
    @media (max-width: 768px) {
      nav ul { display: none; }
      #hero { padding: 6rem 1.5rem 4rem; }
    }
  </style>
</head>
<body>
  <nav>
    <a href="#" class="brand">${businessName}</a>
    <ul>
      <li><a href="#about">About</a></li>
      <li><a href="#services">Services</a></li>
      <li><a href="#gallery">Gallery</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>

  <section id="hero">
    <div class="container">
      <h1>${hero.headline}</h1>
      <p>${hero.subheadline}</p>
      <a href="#contact" class="btn">${hero.ctaText}</a>
    </div>
  </section>

  <section id="about">
    <div class="container">
      <h2>${about.title}</h2>
      <p>${about.description}</p>
      <ul>${highlightsHTML}</ul>
    </div>
  </section>

  <section id="services">
    <div class="container">
      <h2>${services.title}</h2>
      <p class="subtitle">${services.subtitle}</p>
      <div class="services-grid">${servicesHTML}</div>
    </div>
  </section>

  <section id="gallery">
    <div class="container">
      <h2>${gallery.title}</h2>
      <p class="subtitle">${gallery.subtitle}</p>
      <div class="gallery-grid">
        ${gallery.images.map((img) => `<div class="gallery-item">${img.caption}</div>`).join("")}
      </div>
    </div>
  </section>

  <section id="contact">
    <div class="container">
      <h2>${contact.title}</h2>
      <div class="contact-grid">
        ${contact.address ? `<div class="contact-item"><h4>Address</h4><p>${contact.address}</p></div>` : ""}
        ${contact.phone ? `<div class="contact-item"><h4>Phone</h4><p>${contact.phone}</p></div>` : ""}
        ${contact.email ? `<div class="contact-item"><h4>Email</h4><p>${contact.email}</p></div>` : ""}
        ${contact.hours ? `<div class="contact-item"><h4>Hours</h4><p>${contact.hours}</p></div>` : ""}
      </div>
    </div>
  </section>

  <footer>
    <p>© ${new Date().getFullYear()} <strong>${businessName}</strong>. All rights reserved. Built with SiteCraft.</p>
  </footer>
</body>
</html>`;
}
