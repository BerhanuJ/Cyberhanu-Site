# Cyberhanu

Personal brand site for Berhanu Jacob (BJ). This repository currently holds a homepage design draft in the Studio Day look.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Colors and fonts live in `app/globals.css`.

## Adding a blog post

1. Copy `content/posts/_template.md` to a new file in the same folder. The file name becomes the address: `spot-a-phishing-email.md` is `/blog/spot-a-phishing-email`.
2. Fill in the title, summary, topic and date at the top, and write the post under it.
3. Put pictures in `public/media/posts`. The cover works best at 1600 by 900 pixels. Posts without one get a drawing for their topic.

Set `featured: true` on one post for "Start here", and `pick: 1`, `2` and `3` on three posts for "Top picks". Search, topics, page numbers, reading time and "Keep reading" take care of themselves. A mistake at the top of the file stops the build with a message that names the file.

The `sample-*.md` files are samples. Delete them once there are real posts. Topics are in `lib/blog.ts`.

## Adding a recommendation to Top Picks

Every card on `/top-picks` is an entry in `picks` in `lib/top-picks.ts`: a title, a topic, a short description, who makes it and a link. Set `favorite: true` to show it under Favorites too. Set `partner: true` if BJ is paid for the link; the note about commissions then appears by itself.

The entries without a `link` are samples. Replace them before launch, along with the quote and the promises marked as drafts in `app/top-picks/page.tsx`.
