# Workspace guidance

- This app uses Next.js App Router, TypeScript, and Tailwind CSS v4.
- Keep route components under `src/app` and use server components unless client-side interactivity is needed.
- Use Tailwind utility classes for styling; global styles belong in `src/app/globals.css`.
- Validate changes with `npm run lint` and `npm run build`.
