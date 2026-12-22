# Tilia, free Astro template

**Industry:** Psychotherapy practice

Tilia is a website template for psychotherapy practices that see adults, couples and teenagers in person and online, with a three question matcher that suggests a therapist and their next free appointment, a crisis box with helpline numbers for anyone who cannot wait, therapist cards with approach, languages and the next slot, a calm description of the first meeting, a price table and FAQ. Soft linen tones, deep navy and Spectral serif headings give the website a quiet, reassuring character.

[![Tilia homepage](docs/screenshot.webp)](https://webscale.pl/preview/tilia/)

- **Live preview:** https://webscale.pl/preview/tilia/
- **Template page:** https://webscale.pl/en/astro-templates/tilia/

Built with Astro, Tailwind CSS v4 and TypeScript. English is served at `/` and Polish at `/pl/`.

## What is included

- Three question matcher that suggests a therapist and the next free appointment
- Crisis box with free helpline numbers
- Common reasons people come, in their own words
- Therapist cards with approach, languages and the next slot
- First meeting described step by step
- Price table with session lengths and the cancellation rule
- FAQ with FAQPage structured data
- Service pages for individual, couples and teenage therapy
- Contact section with directions to the practice
- Polish and English versions
- Desktop, tablet and mobile layouts

## Run it in 3 steps

You need Node.js 22.12 or newer.

1. Download the ZIP from the **Code** menu, or clone the repository, and open the folder in a terminal.
2. Install the dependencies:

   ```bash
   npm ci
   ```

3. Start the local server and open the address shown in the terminal:

   ```bash
   npm run dev
   ```

`npm run build` writes the finished website to `dist/`. See [DEPLOYMENT.md](DEPLOYMENT.md) for hosting.

## Where to change the content

| What | Where |
| --- | --- |
| Company name, address, phone, e-mail | `src/data/<locale>/global/company.json` |
| Page titles and descriptions | `src/data/<locale>/global/seo.json` |
| Menu and footer | `src/data/<locale>/navigation/` |
| Homepage sections | `src/data/<locale>/sections/` |
| Subpages | `src/data/<locale>/pages/` |
| Photos | `public/images/` |
| Colors and fonts | `src/styles/`, start with `themes.css` and `tailwind-theme.css` |
| Website address and languages | `site.config.mjs` |

`<locale>` is `en` or `pl`. More details are in [CUSTOMIZATION.md](CUSTOMIZATION.md) and [CONTENT-GUIDE.md](CONTENT-GUIDE.md). If you work with an AI coding tool, start with [AI-QUICKSTART.md](AI-QUICKSTART.md).

The contact form does not send messages until you set `endpoint` in `src/data/<locale>/global/form-messages.json`.

## Replace before publishing

Everything in this template is fictional and must be replaced or verified before publication:

- Company name, address, phone number, e-mail address and social media links.
- Reviews, numbers, prices, team names and qualifications.
- Photographs. They are AI generated and show fictional people and places.
- Privacy policy, terms and cookie policy. Have a lawyer prepare or review them.
- Helpline numbers in the crisis box. Check that they are current.

## Checks

```bash
npm run ai:check
npm run build
```

## License

Tilia is free for personal and commercial websites, including websites for your clients. You may not sell the template itself. See [LICENSE.md](LICENSE.md) for the full terms and [ASSETS-LICENSES.md](ASSETS-LICENSES.md) for images, fonts and icons.

The footer contains a link to [WebScale](https://webscale.pl/). We would appreciate it if you kept it, but you may remove it.
