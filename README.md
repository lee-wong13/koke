# koke.

## Account signup

Create a Supabase project and enable email signup under Authentication. Set the
project's Site URL and allowed redirect URLs to the deployed site in Supabase.
If email confirmation is enabled, new users must confirm their email.

Create a `.env.local` file in the project root for local development:

```env
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

Find these public values in the Supabase project's Connect dialog. Use a
publishable key (or the legacy anon key), never a secret or service-role key.
For GitHub Pages, add the same values as repository variables named
`VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` under Settings >
Secrets and variables > Actions > Variables, then redeploy. Vite embeds these
values in the public site, so they are not secrets. Protect any database tables
with appropriate Supabase Row Level Security policies.
