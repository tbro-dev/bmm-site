# Busymakingmedia.com

The Busymakingmedia website introduces a digital studio focused on building useful digital experiences—and the media to bring them to life.

## Company direction

Busymakingmedia brings together creative production and technical problem-solving to make digital products and content. Its broad areas of focus are:

- **Apps and software** — Applications and custom software, from early concepts to useful products.
- **Websites and digital experiences** — Web experiences designed to communicate clearly and work across devices.
- **Audio and video media** — Media that supports digital products, tells stories, and engages audiences.

The site presents these capabilities and invites visitors to get in touch. The portfolio section is currently a placeholder for future projects; it does not represent completed client work.

## Website features

- Responsive, single-page homepage with navigation, hero, services, portfolio, about, and contact sections.
- Reusable React components built with the Next.js App Router.
- Contact form with client-side validation and message sanitization.
- Contact submissions formatted as an Adaptive Card and sent to a configured Microsoft Power Automate endpoint.
- Vercel Analytics and Speed Insights.

## Tech stack

- Next.js 15 and React 19
- TypeScript
- Material UI (MUI) and Emotion
- DOMPurify for message sanitization
- Vercel Analytics and Speed Insights

## Getting started

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site. To create and run a production build:

```bash
npm run build
npm run start
```

## Contact form configuration

The contact form uses the `TM_HOST` environment variable as its Power Automate endpoint. Set it in a local `.env.local` file before running the site. Keep endpoint URLs and any embedded signatures private; do not commit secrets to source control.

