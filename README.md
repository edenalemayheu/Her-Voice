<div align="center">

<img src="assets/logo.svg" alt="Her Voice logo: three women standing together beside a speech bubble holding a heart" width="190" />

# Her Voice

### A safe space to speak, find help, and know your rights.

[![License: MIT](https://img.shields.io/badge/license-MIT-0F766E?style=flat-square)](LICENSE)
[![Status: frontend demo](https://img.shields.io/badge/status-frontend%20demo-6B3FA0?style=flat-square)](#project-status)
[![React](https://img.shields.io/badge/frontend-React-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/language-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/build-Vite-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/styles-Tailwind%20CSS-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Backend: Supabase planned](https://img.shields.io/badge/backend-Supabase%20(planned)-3ECF8E?style=flat-square&logo=supabase&logoColor=white)](#roadmap)

**Private. Anonymous. Warm. Available in English and Amharic.**

</div>

---

> **If you are in danger right now, contact your local emergency services or go to the nearest safe place.** This website is a support tool. It cannot call the police or send help for you.

## Table of Contents

- [About](#about)
- [Why Her Voice](#why-her-voice)
- [Who It Is For](#who-it-is-for)
- [Features](#features)
- [Safety and Privacy Principles](#safety-and-privacy-principles)
- [Design](#design)
- [Languages](#languages)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Content and Data Notes](#content-and-data-notes)
- [Project Status](#project-status)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

## About

**Her Voice** is a responsive website for reporting gender-based violence (GBV) and reaching support services in Ethiopia. It is built for girls and women first, and it also welcomes children, men, people with disabilities, and people in rural communities.

People can learn, find help, understand their legal rights, and report abuse without creating an account and without giving their name. Every screen is designed to feel calm and kind, never clinical or frightening.

## Why Her Voice

Many people who experience abuse do not know where to go, are afraid of being found, or do not know that the law protects them. Common barriers are:

| Barrier | How Her Voice responds |
|---|---|
| Fear of being discovered | A Quick Exit button on every page, neutral page title and web addresses |
| Not knowing where to turn | A service finder with filters, a counselor directory, and a Get Help Now page |
| Not knowing the law | A library of plain-language articles on Ethiopian laws about GBV and domestic abuse |
| Shame and silence | Warm, non-blaming language, and the reminder that abuse is never the survivor's fault |
| Forced sign-ups and data collection | No accounts, no tracking, no analytics |
| Language and literacy | English and Amharic, short sentences, drag-and-drop lessons |

## Who It Is For

- **Women and girls** facing abuse at home, at school, at work, or online
- **Children and teens**, with a child-friendly page and guidance on who to tell
- **Men and boys**, because abuse affects men too and stigma keeps many silent
- **People with disabilities**, with clear and simple content
- **Rural communities**, with lightweight pages and guidance for community leaders
- **Responders** such as health workers, teachers, and community officials who support survivors

## Features

**Get Help Now**
A calm page for urgent situations. It lists emergency options, short safety tips, and a way to alert trusted contacts.

**Talk to a Counselor**
Browse counselors and counseling organisations. Filter by language, topic, and type of contact. Send a request without an account and receive a reference code.

**Find a Service**
A map and list of one-stop centers, police stations, legal aid, health services, shelters, and more. Filter by region, zone, woreda, language, cost, and who the service accepts. Each entry shows when its details were last verified.

**Report an Incident**
A step-by-step wizard with one question per screen and a skip button on every optional step. Choose to report anonymously, report and ask for help, or prepare a summary to take to the police. Attachments are limited to screenshots and documents, and the form warns users never to upload intimate images.

**Know Your Rights**
A library of plain-language articles about the Ethiopian Constitution, the Criminal Code, and the Family Code as they relate to gender-based violence and domestic abuse. Each article explains what the law means for the reader and what she can do next.

**Learn About GBV**
Short drag-and-drop lessons that teach the basics in under two minutes each: what GBV is, its types, myths and facts, healthy and unhealthy relationships, and who can help. Gentle feedback, no scores, and no tracking.

**Trusted Contacts and SOS**
Save trusted contacts on your own device. In an emergency, the SOS button prepares a message that you review and send yourself through your phone. Nothing is ever sent automatically.

**Events**
Awareness events, workshops, and campaigns, with an option to add them to a calendar.

**For Everyone**
Dedicated pages for children, men, people with disabilities, and rural communities, plus a guide for responders.

**Quick Exit**
A button on every page, also triggered by pressing Esc twice, that clears the app state and moves to a neutral website.

**Light and Dark Mode**
Follows your device setting or can be switched manually.

## Safety and Privacy Principles

These rules guide every design and code decision in this project.

1. **Survivor control.** Nothing is sent to anyone unless the user chooses to send it.
2. **Anonymous by default.** Visitors never need an account.
3. **Data minimisation.** No national ID, no tracking, no analytics, no third-party scripts.
4. **Honest limits.** The site states plainly what it cannot do. Quick Exit does not erase browser history, and it cannot protect a phone that has spyware installed.
5. **No invented contacts.** Phone numbers and addresses must be verified by a person and shown with a verification status and date.
6. **No automated judgments.** No artificial intelligence, no risk scores, and no advice to confront an abuser.
7. **Neutral addresses.** Web addresses and the page title never contain sensitive words.
8. **Kind language.** Short sentences, no blame, and the reminder that abuse is never the survivor's fault.

## Design

Her Voice is meant to feel like a warm, trustworthy wellbeing space rather than a police form.

| Role | Light | Dark |
|---|---|---|
| Background | `#FAF7F2` | `#14110F` |
| Primary (teal) | `#0F766E` | `#4FD1C5` |
| Accent (plum) | `#6B3FA0` | `#C4A1F0` |
| Danger (only for urgent alerts) | `#B42318` | `#F4756B` |

- Soft rounded cards and buttons, generous spacing, one idea per screen
- Mobile first, tested from small phones to wide desktop screens
- Sidebar navigation on desktop and bottom navigation on phones
- Fonts: Inter and Noto Sans Ethiopic

## Languages

| Language | Status |
|---|---|
| English | Available |
| Amharic | Available. Translations are starter text and need review by a native speaker before real-world use. |
| Afaan Oromoo | Planned, pending verified translation |
| Tigrinya | Planned, pending verified translation |

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React with TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS with CSS variables for light and dark themes |
| Translations | i18n with English and Amharic |
| Tests | Unit tests run with `npm test` |
| Backend (planned) | Supabase: Postgres, Row Level Security, Storage, Edge Functions |

## Getting Started

You need [Node.js](https://nodejs.org) (the LTS version) installed.

```bash
git clone https://github.com/edenalemayheu/Her-Voice.git
cd Her-Voice
npm install
npm run dev
```

Open the address printed in the terminal, usually `http://localhost:5173`.

To test on your phone, make sure both devices are on the same Wi-Fi and run:

```bash
npm run dev -- --host
```

Then open the Network address on your phone.

## Available Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm run lint` | Checks the code for problems |
| `npm test` | Runs the unit tests |

## Project Structure

```
Her-Voice/
├── assets/            Logo files used in this README
├── src/
│   ├── api/           Data access functions (today they read demo data)
│   ├── app/           Application shell, pages, and navigation
│   ├── data/          Demo content: services, rights articles, and more
│   ├── lib/           Shared helpers
│   ├── styles/        Design tokens
│   ├── types/         TypeScript types
│   ├── i18n.ts        English and Amharic text
│   ├── main.tsx       Entry point
│   └── styles.css     Global styles
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

All data is read through the functions in `src/api`. When the backend is connected, only those functions need to change.

## Content and Data Notes

- Directory entries, counselors, and events are **demonstration data**. They are not real organisations, and no phone numbers are included.
- Before real use, every phone number, address, and opening time must be verified by a person and stamped with the date it was checked.
- The Know Your Rights articles are general information, not legal advice. Each one must be reviewed by a legal professional before real-world use.
- Amharic text must be reviewed by a native speaker.

## Project Status

| Area | Status |
|---|---|
| Responsive frontend with English and Amharic | Built as a demo |
| Light and dark themes | Built |
| Reporting, counselor requests, service finder, rights articles, lessons, and SOS | Built with demonstration data |
| Backend, database, and staff tools | Planned |
| Verified directory and legal review | Required before launch |

## Roadmap

- [ ] Connect Supabase for services, articles, reports, and counselor requests
- [ ] Staff portal for case workers, counselors, and editors, protected by two-factor sign-in
- [ ] Row Level Security so anonymous visitors can never read reports
- [ ] Verified service directory with dates and partner organisations
- [ ] Legal review of every rights article
- [ ] Native-speaker review of all Amharic text
- [ ] Afaan Oromoo and Tigrinya
- [ ] Offline support for rural users
- [ ] Optional text-message alerts to trusted contacts, with the user's explicit opt-in
- [ ] Independent privacy and security review

## Contributing

Contributions are welcome, especially from people with experience in survivor support, law, accessibility, and translation.

1. Fork the repository
2. Create a branch: `git checkout -b my-improvement`
3. Make your changes and run `npm run build` and `npm run lint`
4. Commit and push your branch
5. Open a pull request that explains what you changed and why

Please keep to the safety and privacy principles above. Pull requests that add tracking, collect personal data, or include unverified contact details will not be accepted.

## License

This project is released under the [MIT License](LICENSE).

## Author

Created by [edenalemayheu](https://github.com/edenalemayheu).

<div align="center">

*You are not alone. You are not to blame. You are in control.*

</div>
