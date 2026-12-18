# Lexon website

Static HTML/CSS/JS. Open index.html in your browser to preview. No installation needed.

## Publish on GitHub Pages
1. Create a GitHub repository and upload the contents of this folder (index.html must be at the repository root).
2. Go to Settings > Pages > Build and deployment > Deploy from a branch.
3. Select main and / (root), then Save. GitHub will show the published URL.

## Add projects
Put screenshots in assets/ and edit projects.js. Replace the sample entries with real work. Example:

```js
{title:'Client name', category:'Web design', description:'A short project description.', image:'assets/client.webp', url:'https://example.com', alt:'Screenshot of client homepage'},
```

Add more objects inside the array, separated by commas. Leave url blank for a non-clickable card. The grid automatically adjusts. Use compressed WebP or JPG images.

## Customize
- index.html: copy, services, contact and social links.
- style.css: colors, typography, layout.
- assets/logo.webp: cropped blue-gradient logo.
- Contact currently links to Instagram because no business email was provided. Replace or add a mailto link when ready.
- Sample projects are explicitly labelled; remove before launch.
- No contact form, analytics, or backend is included.
