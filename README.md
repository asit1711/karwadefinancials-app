# Karwade Financial and Insurance Service website

The website for a Nagpur business that helps people with life, health and motor insurance, mutual funds and loans.

Built with Next.js, React, TypeScript and Tailwind CSS.

## Run it on your computer

You need Node.js 22.18 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000.

## Preview and live

The site starts in **preview**. In preview:

- details the client has not confirmed are marked in gold
- a strip at the top says it is a preview
- search engines are told to stay out

To list everything the client still needs to confirm:

```bash
npm run check:launch
```

### Confirm a detail

Every unconfirmed detail is in `src/data/facts.ts`. Each one has a text, a question for the client and a status:

| Status | What happens |
| --- | --- |
| `confirm` | Shown in gold in preview. Stops the live build. |
| `confirmed` | Shown normally. |
| `hidden` | Left out of the website, with any sentence that depends on it. |

Correct the text, then change the status to `confirmed`, or to `hidden` if it should not appear.

Pictures are in the same file under `assets`. Put the original logo in `public/images`, then set its `src`, `width`, `height` and `status`. Use the client's logo file exactly as supplied.

### Go live

Set `NEXT_PUBLIC_SITE_STATUS=live` and build again. The build stops if anything is still marked `confirm`.

## Settings

Copy `.env.example` to `.env.local` and fill it in. Never commit `.env.local`.

| Setting | Needed | What it is for |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | For launch | Public address, used in search results and sharing links |
| `NEXT_PUBLIC_SITE_STATUS` | For launch | `preview` or `live` |
| `EMAIL_HOST`, `EMAIL_USER`, `EMAIL_PASS` | For the form | The email account that sends enquiries |
| `EMAIL_PORT` | No | 587 by default. Use 465 if the provider asks for it. |
| `CONTACT_TO_EMAIL` | For the form | Where enquiries are delivered |
| `EMAIL_FROM` | No | The sender address, if it differs from `EMAIL_USER` |

These are read when the site is built, so build again after changing any of them.

## The enquiry form

The form sends a plain email to `CONTACT_TO_EMAIL`. Nothing is stored on the website, and personal details are never logged or put in the address bar.

Without the email settings, the form says it isn't connected and points people to WhatsApp and phone. It never claims an enquiry was sent when it was not.

Protection against misuse: a hidden field for automated senders, a check that the request came from this website, a size limit and a limit of five enquiries in ten minutes from one address. That last count is kept in each server's memory, so on Vercel it slows misuse down rather than stopping it. If spam becomes a problem, add a CAPTCHA or a rate limit in Vercel's firewall.

## Checks

```bash
npm run typecheck
```

```bash
npm run lint
```

```bash
npm test
```

```bash
npm run build
```

## Put it online

The site is set up for Vercel (`vercel.json`). Import the repository, add the settings above, and deploy. If the Vercel project still has a build command or output folder saved from the old website, clear both in the project settings.

Any host that runs Node.js also works: `npm run build`, then `npm start`.

## Where things are

| Folder | What is in it |
| --- | --- |
| `src/app` | Pages, the enquiry route, sitemap and sharing image |
| `src/components` | Page sections and shared parts |
| `src/data` | All wording: facts, services, questions, legal pages |
| `src/lib` | Form rules, email, links and page descriptions |
| `client`, `server`, `img` | The previous website. Not used by this one. |

Colours, type sizes and spacing are in `src/app/globals.css`.
