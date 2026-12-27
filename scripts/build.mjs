import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';

// Builds the whole site into dist/: the home page from src/home.html, and the four information pages below.

const email = '<a href="mailto:lincoln@clinyqai.com">lincoln@clinyqai.com</a>';
const address = 'Flat 2 Fenton House, Hickman Street, Newcastle, England, ST5 2AR';
const updated = '15 November 2026';
const pages = [
  { slug: 'legal', title: 'Legal information', description: 'Company identity, registered office and contact information for ClinyQAi Limited.', body: `
    <p class="lead">The company behind this website.</p>
    <h2>Website operator</h2>
    <dl><dt>Registered company name</dt><dd>ClinyQAi Limited</dd><dt>Company number</dt><dd>17155505</dd><dt>Place of registration</dt><dd>England and Wales</dd><dt>Registered office</dt><dd>${address}</dd><dt>Professional enquiries</dt><dd>${email}</dd></dl>
    <p>You can write to the company at its registered office. Meetings are by prior arrangement.</p>
    <h2>Publications and services</h2>
    <p>This corporate website introduces our work and links to educational resources. The Nursing Copilot Handbook is published by ClinyQAi Limited and presented on the separate Nursing Citizen Development handbook website. ClinyQAi Limited and Nursing Citizen Development CIC are separate legal entities.</p>
    <p>For handbook purchases, read the <a href="https://handbook.nursingcitizendevelopment.com/terms.html">handbook terms of use and sale</a> before ordering. A resource link on this website does not itself place an order or create a consultancy engagement. Any professional engagement will have separately agreed scope and terms.</p>
    <h2>Questions or complaints</h2><p>Contact ${email}, stating the resource or service concerned and the outcome you are seeking. Please do not send patient records or other confidential clinical information.</p>` },
  { slug: 'privacy', title: 'Privacy & cookies', description: 'How ClinyQAi Limited handles website visits, professional enquiries and appointment information.', body: `
    <p class="lead">How we handle information when you visit, contact us or book a conversation.</p>
    <h2>Who is responsible</h2><p>ClinyQAi Limited is the controller of personal information we use to manage professional enquiries and appointments. Contact ${email} or write to ${address}. This notice covers clinyqai.com and the enquiries and appointments linked from it. Separate product or service information may also apply when you make a purchase or enter an engagement.</p>
    <h2>Information and purposes</h2>
    <ul><li><strong>Enquiries:</strong> your name, email address, organisation or role if supplied, the contents of your message and relevant correspondence. We use these to respond, discuss your requirements and maintain appropriate business records.</li><li><strong>Appointments:</strong> contact details, booking time and any information you choose to supply through the Google appointment service. We use these to arrange, manage and follow up the conversation.</li><li><strong>Technical requests:</strong> hosting infrastructure receives information such as IP address, browser or device information, requested page and request time to deliver and secure the website.</li></ul>
    <p>Please keep messages relevant and do not send patient-identifiable information, health records or confidential employer material. This website is not a channel for clinical care or emergencies. Providing enquiry information is voluntary; without contact details we may be unable to respond or arrange an appointment.</p>
    <h2>Lawful bases</h2><p>We rely on our legitimate interests in responding to professional enquiries, managing business relationships and operating a secure website, taking account of your rights and reasonable expectations. Where you ask us to take steps towards a contract with you, or we need information to perform that contract, we rely on contractual necessity. Where records must be retained or disclosed to comply with law, we rely on legal obligation. Any processing that requires consent will be explained when consent is requested.</p>
    <h2>Providers and recipients</h2><p>Business email is managed through Google Workspace. Appointment booking is provided by Google. The corporate website is hosted on GitHub Pages; Cloudflare provides domain and DNS services. These providers process information relevant to the functions they perform. Google and hosting providers may also act as independent controllers for their own service, security or account purposes.</p>
    <p>Information may also be shared with professional advisers or authorities where necessary for advice, legal obligations or legal claims. We do not sell enquiry or appointment information. Following an external link takes you to a separate service whose own privacy information applies.</p>
    <p>See <a href="https://policies.google.com/privacy">Google’s privacy policy</a>, <a href="https://workspace.google.com/terms/dpa_terms.html">Google’s data processing terms</a>, <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub’s privacy statement</a> and <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare’s privacy policy</a>.</p>
    <h2>International processing</h2><p>Our providers operate internationally, so information may be processed outside the UK. Where a restricted transfer is made on our behalf, applicable safeguards must be in place, such as UK adequacy arrangements or approved contractual safeguards. Contact us for information about the arrangements applicable to your enquiry.</p>
    <h2>How long information is kept</h2><p>We keep enquiry and appointment information for as long as needed to answer your request, manage any resulting relationship and retain necessary business records. The criteria are whether an enquiry remains active, whether a contract or follow-up requires the information, and whether legal, accounting or dispute-related requirements justify retention. Information no longer needed for those purposes should be deleted or anonymised. Providers apply their own retention rules to information they control independently.</p>
    <h2>Your rights and complaints</h2><p>Depending on the circumstances, you can request access, correction, erasure, restriction or portability of your personal information, and object to processing based on legitimate interests. Where processing relies on consent, you can withdraw it without affecting earlier lawful processing. These rights are subject to the conditions and exceptions in data protection law.</p>
    <p>Send requests or privacy complaints to ${email}. You can also complain to the UK Information Commissioner’s Office through <a href="https://ico.org.uk/make-a-complaint/">ico.org.uk/make-a-complaint</a> or on 0303 123 1113. You do not need to contact us before approaching the ICO. We do not use enquiry or booking information to make solely automated decisions producing legal or similarly significant effects.</p>
    <h2>Cookies and similar technologies</h2><p>The corporate website serves its fonts and images with the site and does not embed the Google booking interface. Its application code does not set cookies or use browser storage for advertising or analytics. A check of clinyqai.com on 15 November 2026 found no cookies returned for the corporate site. Technical hosting logs can still contain personal information.</p>
    <p>Opening the Google booking page or another external service may involve that service’s cookies and storage. Their notices and choices apply there. If technologies requiring consent are introduced on this website, appropriate information and controls will be provided before they operate. This notice will be updated when relevant processing changes.</p>` },
  { slug: 'terms', title: 'Website terms', description: 'Terms for using the ClinyQAi Limited corporate website and its information.', body: `
    <p class="lead">Clear expectations for using our corporate website.</p>
    <h2>About these terms</h2><p>This website is operated by ClinyQAi Limited. Our <a href="/legal/">legal information</a> gives the company and contact details. These terms concern use of this corporate website. Purchases of the Nursing Copilot Handbook have <a href="https://handbook.nursingcitizendevelopment.com/terms.html">separate terms of use and sale</a>; professional services require separately agreed terms.</p>
    <h2>Educational information and professional judgement</h2><p>The website provides general information about our work and educational resources. It does not provide individual clinical, diagnostic, treatment or emergency advice. Do not use it to make decisions about a person’s care. Follow professional obligations, current evidence and your organisation’s policies and clinical governance processes.</p>
    <p>AI outputs can be incomplete, inaccurate or biased. References to responsible AI describe our approach and do not constitute a guarantee of a product’s safety, performance, regulatory approval or suitability for a particular clinical use. Any product must be assessed for its specific intended use.</p>
    <h2>Intellectual property and permitted use</h2><p>Website content and branding are protected by applicable intellectual property rights. Rights belong to ClinyQAi Limited or the relevant rights holders. You may view the site, link to it and print reasonable extracts for your own reference, retaining copyright notices and crediting the source. This does not grant rights to resell, republish or commercially reuse the content or branding, except where the law or a separate licence permits it.</p>
    <p>The handbook and its cover remain subject to the rights and licences stated with the publication. Microsoft, Microsoft 365 and Copilot are trademarks of the Microsoft group of companies. References to them describe the relevant products and do not imply affiliation or endorsement. ClinyQAi Limited is independent of Microsoft.</p>
    <h2>Accuracy, links and availability</h2><p>We aim to keep information useful and accurate, but resources and external services can change. Check the current source and applicable product information before relying on a detail. External links are provided for convenience; linking does not amount to an endorsement of every statement or service on the destination. We may update the website or temporarily interrupt access for maintenance or other operational reasons.</p>
    <h2>Fair use and responsibility</h2><p>Do not attempt unauthorised access, introduce malicious code, interfere with the website or misuse its contact details. Nothing in these terms excludes or limits liability that cannot lawfully be excluded or limited, including liability for death or personal injury caused by negligence, fraud or fraudulent misrepresentation. Nothing removes statutory consumer rights.</p>
    <h2>Law and contact</h2><p>The law of England and Wales applies to these website terms, subject to any mandatory protections available to you. Consumers retain any right to bring proceedings in the courts of the UK country where they live. For questions, permissions or concerns, contact ${email}.</p>` },
  { slug: 'accessibility', title: 'Accessibility', description: 'Accessibility features, known limitations and help using the ClinyQAi website.', body: `
    <p class="lead">We want people to be able to use this website in ways that work for them.</p>
    <h2>Using this website</h2><p>The corporate website includes a skip link, semantic headings and landmarks, keyboard-operable navigation, visible focus indicators, descriptive image text and support for reduced-motion preferences. Content is available without JavaScript. Layouts adapt to narrow screens and browser zoom.</p>
    <h2>Checks and limitations</h2><p>During development we checked desktop and mobile layouts, keyboard navigation, focus behaviour, image loading and automated accessibility rules. These checks are not a full independent accessibility audit or a certification of conformance.</p>
    <p>The handbook cover contains text within an image. Its title and main publication details are also provided as HTML text alongside it. Linked PDF samples, the full handbook and external booking or payment services are separate resources and may have different accessibility limitations. We have not completed a full assistive-technology audit of those resources.</p>
    <h2>Help, alternative formats and feedback</h2><p>If you encounter a barrier, need information in another format, or need an alternative way to arrange a conversation, email ${email}. Tell us the page or resource, what you were trying to do, the difficulty encountered and the format or adjustment that would help. You do not need to disclose a diagnosis or send sensitive health information.</p>
    <p>We will discuss a reasonable way to make the information or service accessible. You can also write to the registered office on our <a href="/legal/">legal information page</a>. If you are unhappy with our response, contact us again explaining the outstanding difficulty. The <a href="https://www.equalityadvisoryservice.com/">Equality Advisory and Support Service</a> provides independent advice about discrimination and equality rights.</p>
    <h2>Ongoing improvement</h2><p>Our aim is to use WCAG 2.2 level AA as a practical benchmark when improving the site. We will review reported barriers and update this statement as checks and improvements are made.</p>` },
];

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);

// The number after ?v= makes browsers fetch changed styles. Raise it with every change to site.css.
const styles = '<link rel="stylesheet" href="/tokens.css?v=2"><link rel="stylesheet" href="/site.css?v=2">';

const header = home => `<header class="site-header"><div class="wrap">
  <a class="brand" href="/"><img src="/clinyqai-logo.jpeg" width="48" height="46" alt="">ClinyQAi</a>
  <nav class="site-nav" aria-label="Main">${[['solutions', 'What we make'], ['expertise', 'How we can help'], ['responsibility', 'Responsible AI'], ['contact', 'Contact']]
    .map(([id, label]) => `<a href="${home ? '' : '/'}#${id}">${label}</a>`).join('')}</nav>
</div></header>`;

const footer = current => `<footer class="site-footer"><div class="wrap">
  <nav class="footer-nav" aria-label="Website information">${pages.map(p => `<a href="/${p.slug}/"${p.slug === current ? ' aria-current="page"' : ''}>${p.title.replace('&', '&amp;')}</a>`).join('')}</nav>
  <p class="small">© 2026 ClinyQAi Limited. Company number 17155505. Registered in England and Wales.<br>Registered office: ${address}.</p>
</div></footer>`;

await rm(dist, { recursive: true, force: true });
await cp(new URL('public/', root), dist, { recursive: true, filter: source => !/\/\._/.test(source) });

const home = await readFile(new URL('src/home.html', root), 'utf8');
await writeFile(new URL('index.html', dist), home
  .replace('<!--styles-->', () => styles).replace('<!--header-->', () => header(true)).replace('<!--footer-->', () => footer('')));

for (const page of pages) {
  const directory = new URL(`${page.slug}/`, dist);
  const title = page.title.replace('&', '&amp;');
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#10283f">
<meta name="description" content="${page.description}">
<link rel="canonical" href="https://clinyqai.com/${page.slug}/"><link rel="icon" href="/clinyqai-logo.jpeg" type="image/jpeg">
${styles}
<title>${title} | ClinyQAi Limited</title>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(false)}
<main id="main" class="wrap" tabindex="-1"><article class="legal">
<h1>${title}</h1>
<p class="small">Last updated ${updated}</p>${page.body}
</article></main>
${footer(page.slug)}
</body>
</html>
`);
}
console.log('Built the home page and four information pages.');
