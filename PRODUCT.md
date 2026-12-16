# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences with equal weight:

- **Readers**: Georgian speakers who come to find and read stories by genre, popularity or newness, chapter by chapter. Guests can read freely without an account.
- **Writers**: Georgian authors, including amateurs, who publish stories in chapters and want readers.

The audience is open to everyone; no age restriction.

## Product Purpose

WIGNEBI ("ისტორიები") is a platform for reading and writing serialized stories in Georgian. Success means readers find stories they keep reading and writers have a place to publish and be read.

## Positioning

A Georgian-language home for stories: built for Georgian text and Georgian readers from the start, where other story platforms treat Georgian as an afterthought.

## Operating Context

Built as a beginner course project, at the instructor's pace, but meant to work like a real site. Deployed on Vercel (auto-deploy from `main`). Content currently comes from mock data in `data.json`; MongoDB replaces it in a later stage.

## Capabilities and Constraints

- Interface is entirely in Georgian (`lang="ka"`). Georgian text, encoding and fonts must work everywhere.
- Live now: home (intro, popular, new, genres, authors), all stories, genres and genre pages, story page, chapter reader with chapter navigation, Georgian 404.
- `/write` and `/login` are info pages only. No authentication yet; login is honestly "coming soon", with no form.
- Planned in stages: email/password accounts, user and admin roles, story and chapter editor with drafts, tags, content rating, ongoing/completed status; then profiles, likes, comments, follows, library; then reading progress, full-text search, reports, dark mode and font size; then notifications, image uploads, email verification.
- Story covers are auto-generated placeholders until image uploads exist.
- Stack: Next.js 16.5 (App Router), React 19, TypeScript, Tailwind CSS 4.
- Terminology: story (ისტორია), chapter (თავი), genre (ჟანრი), author (ავტორი).

## Brand Commitments

- Name: "WIGNEBI" is a placeholder and may change.
- Voice: plain, friendly Georgian.

## Evidence on Hand

- `data.json`: 12 sample stories (11 published), 25 chapters, 6 authors, 8 genres, with view and like counts. All sample content; no real users.
- No real testimonials, statistics, press or brand assets. Do not invent them.

## Product Principles

1. Georgian first: every surface reads naturally in Georgian and handles Georgian text without compromise.
2. Reading and writing are equal: neither readers nor writers are a secondary audience.
3. Open by default: anyone can read without signing up.
4. Honest about what exists: unfinished features say so plainly instead of faking them.
