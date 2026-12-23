# FindMyBatch

FindMyBatch is a lost friend finder. People post what they remember about an old school friend, college batchmate or former colleague, and that person (or someone who knows them) can find the post and get back in touch.

![FindMyBatch](og-image.png)

## Features

- **Post a search** with the person's name, nicknames, school or company, city, years, batch and a shared memory.
- **"Is someone looking for me?"** checks every open search against your own name, schools, cities and years, and ranks the matches.
- **Secret question:** the poster sets a question that only the real friend can answer, and only the poster can read the answers.
- **Cheers (♥):** helpers can back a search, and the homepage counts them.
- **Sharing:** every post has its own link, plus one-tap sharing to WhatsApp, Facebook and X.
- **Filters** by era (70s to 2020s), by how people knew each other, and by popular schools.
- **Reunited wall:** searches marked "We reconnected!" are shown as success stories.
- **Notes:** visitors can leave a "This is me" or "I know this person" note.
- **Privacy and moderation:** contact details are shown only to signed-in members, anyone can report a post, and admins can remove posts and review reports.
- **Sign-in** by email magic link, with optional Google sign-in.

## What's in this folder

| File | What it does |
| --- | --- |
| `index.html` | The page itself. |
| `style.css` | The design. |
| `app.js` | The app logic. |
| `config.js` | **Your Supabase keys go here.** |
| `supabase/schema.sql` | The database tables and security rules. |
| `privacy.html` | A privacy policy **template** that you must complete before launch. |
| `og-image.png` | The picture shown when someone shares your link. |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are. |

The site is plain HTML, CSS and JavaScript, so there is no build step. It uses [Supabase](https://supabase.com) (free plan) for the database and sign-in, and it can be hosted free on GitHub Pages.

## Setup (about 30 minutes)

### 1. Create the database

1. Sign up at [supabase.com](https://supabase.com) and create a new project. Pick the region closest to your users.
2. Open **SQL Editor → New query**, paste the whole of `supabase/schema.sql`, and press **Run**. You should see "Success".

### 2. Connect the site to the database

1. In Supabase, open **Project Settings → API** (or the **Connect** button).
2. Copy the **Project URL** and the **publishable (anon) key** into `config.js`.
3. Never put the secret `service_role` key in any of these files.

### 3. Put it on GitHub Pages

1. Create a new **public** repository on GitHub, for example `findmybatch`.
2. Choose **Add file → Upload files**, drag in everything in this folder (including the `supabase` folder), and commit.
3. Open **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, then **main** and **/ (root)**, and save.
4. After a minute or two, your site is live at `https://YOUR-USERNAME.github.io/findmybatch/`.

### 4. Allow sign-in from your site

1. In Supabase, open **Authentication → URL Configuration**.
2. Set **Site URL** to your GitHub Pages address, and add the same address under **Redirect URLs**.
3. Optional: to turn on Google sign-in, open **Authentication → Sign In / Providers → Google** and follow the steps there. If you skip this, email sign-in still works.

### 5. Make yourself the admin

1. Sign in on your live site once.
2. In the Supabase SQL Editor, run the following, using your own email address:

```sql
insert into public.admins (user_id)
select id from auth.users where email = 'you@example.com';
```

3. Reload the site. "My posts" now shows a **Reports to review** section, and you can remove any post.

### 6. Use your own domain (optional)

1. Buy a domain, for example `findmybatch.com`.
2. In GitHub **Settings → Pages → Custom domain**, enter it.
3. At your domain registrar, add the DNS records GitHub shows you.
4. Update the Site URL and Redirect URLs in Supabase to the new domain.
5. In `index.html`, change `og:image` to the full address, for example `https://findmybatch.com/og-image.png`, so link previews show the picture.

## Before you launch publicly

- **Privacy policy:** complete `privacy.html` and have it reviewed. The site stores details about people who never signed up, so privacy laws apply (for example PIPEDA in Canada, and the DPDP Act if you serve users in India).
- **Email sending:** Supabase's built-in email sender has a low hourly limit. For real traffic, add your own SMTP service under **Authentication → Emails → SMTP Settings**.
- **Limits:** each person can have at most 20 searches (see `limit_posts` in the schema).

## Run it on your computer

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` and add `http://localhost:8000` to the Supabase Redirect URLs.
