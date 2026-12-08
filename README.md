# UcyAegis Website

A responsive static website for UcyAegis, built with HTML, CSS and vanilla JavaScript.

## Design direction

- Premium, minimal enterprise cybersecurity aesthetic
- Graphite / charcoal surfaces with restrained cobalt-blue accents
- Manrope headings and DM Sans body typography
- Responsive navigation, feature carousel and Ganga AI website assistant
- Consistent page headers, navigation and footer across the site
- Reduced-motion support and keyboard-visible focus states

## Pages

- `index.html` — company overview and featured products/services
- `products.html` — UcyAegis Platform and PhisAegis
- `services.html` — security services
- `training-certification.html` — training overview and portal link
- `resources.html` — cybersecurity topic guides
- `about.html` — company, founder and team
- `careers.html` — career interest areas
- `contact.html` — enquiry form
- `thank-you.html` — form confirmation page

## Run locally

Keep the `assets` folder beside the HTML files. Open `index.html` in a browser, or serve the folder with a local static web server.

## Deployment notes

The contact form uses Netlify Forms attributes (`data-netlify="true"`). Deploy the complete `UcyAegis` folder to Netlify and confirm form detection in the Netlify dashboard. If deploying to another host, connect the form to that host's form-processing service.

Training links point to `https://training.ucyaegis.pro`.

## Important

The Ganga AI interface currently provides scripted website guidance from the local JavaScript file. It is not connected to a live generative AI backend in this static website package.
