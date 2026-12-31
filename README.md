# VS Realtors property landing pages

Static, responsive property discovery and enquiry pages hosted on Hypenation. GitHub Pages is the initial hosting target.

For a local file preview, open `index.html` or `vsrealtors/index.html`. The root redirect and in-site links use relative paths so they stay within this repository when opened from disk.

```text
property-landing/
├── index.html                 # redirects to /vsrealtors/
├── CNAME                      # hypenation.in
├── assets/
│   ├── site.css
│   ├── campaign.js
│   ├── hero.jpg                # previous local placeholder
│   ├── apartment-1.jpg         # previous local placeholder
│   └── apartment-2.jpg         # previous local placeholder
└── vsrealtors/
    ├── index.html             # property collection
    ├── property1/index.html
    ├── property2/index.html
    └── property3/index.html
```

Use consistent `/vsrealtors/` paths. The property URLs are:

- `https://hypenation.in/vsrealtors/property1/`
- `https://hypenation.in/vsrealtors/property2/`
- `https://hypenation.in/vsrealtors/property3/`

Ads should link directly to the relevant property URL. Example:

```text
https://hypenation.in/vsrealtors/property1/?utm_source=facebook&utm_medium=paid_social&utm_campaign=property_leads&utm_content=property1_feed
```

The campaign script carries UTM values and `fbclid` from the collection page to a property page and places attribution values, referrer, page URL, and property ID in each enquiry form. Each form asks for name, phone, email, budget, configuration, buying timeline, purchase purpose, preferred contact method, site-visit interest, and any other requirements. Forms are disabled until a Go API endpoint is configured. GitHub Pages does not store or send enquiries.

## Connect the GoDaddy domain to GitHub Pages

The root `CNAME` file contains only `hypenation.in`. In the repository, open **Settings → Pages** and set the custom domain to `hypenation.in`.

In GoDaddy **Domain Portfolio → your domain → DNS Management**, add these records:

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | vkdive.github.io |

Remove conflicting records for `@` and `www`. Keep unrelated records such as MX records used for email. After GitHub verifies the DNS records, enable **Enforce HTTPS** in Settings → Pages. GitHub notes HTTPS provisioning can take up to 24 hours. See [GitHub’s custom-domain setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) and [HTTPS guidance](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).

## Temporary imagery

The pages hotlink Unsplash photos as illustrative stock images. They do not depict the actual listings. Replace them with approved property photography before running ads.

- Property 1 building photo: [Vaibhav Surana](https://unsplash.com/photos/two-modern-residential-buildings-under-a-clear-blue-sky-04FfOI_aYy4)
- Property 1 living-room photo: [Irena Oze](https://unsplash.com/photos/sunny-modern-apartment-living-room-with-balcony-and-kitchen-counter-eDKrWCFn8is)
- Property 2 building photo: [Maximilian Bungart](https://unsplash.com/photos/exterior-of-a-modern-apartment-building-with-balconies-1iGG6k4Ci4E)
- Property 2 living-room photo: [Nha Chill](https://unsplash.com/photos/a-bright-and-airy-living-room-with-modern-decor-ZuHIek5xn_I)
- Property 3 building photo: [Danist Soh](https://unsplash.com/photos/white-concrete-building-during-daytime-9Vyzjyk2pjc)
- Interior photos also use [OSKing](https://unsplash.com/photos/modern-apartment-interior-with-kitchen-and-living-space-xrnNNnq6djg).

Property 1 shows the supplied JP Nagar details: boutique 3 & 4 BHK residences near RV Road Metro Station, starting from 2,800 sq. ft., 54 residences, and indicative pricing of ₹6.25 Cr onwards. Property 2 and Property 3 details, plus Property 1 amenities and floor plans, remain placeholders. Meta Pixel and Conversions API are not connected yet.
