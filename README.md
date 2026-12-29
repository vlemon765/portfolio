# Portfolio

My personal developer portfolio: who I am, projects I've worked on, and a way to get in touch.

**Live site:** https://vlemon-portfolio.netlify.app/

The repo holds two versions of the site. The live one is fully static, so it costs nothing to host. The full-stack one adds an API, a database and an admin page, and runs locally.

| Folder | What it is | Built with |
| --- | --- | --- |
| `static-frontend/` | The live site, deployed to Netlify | Next.js (static export), React, TypeScript, Tailwind CSS |
| `frontend/` | Full-stack version of the site, with an admin page | Next.js, React, TypeScript, Tailwind CSS |
| `backend/` | API for projects, contact messages and admin sign-in | ASP.NET Core, C#, Entity Framework Core, PostgreSQL, REST API |

## Static site

Requires Node.js 22.

```bash
cd static-frontend
npm install
npm run dev
```

Open http://localhost:3000. To create the finished site in `static-frontend/out`, run `npm run build`.

**Add or edit a project:** change `static-frontend/src/data/projects.ts`.

**Contact form:** messages go through Netlify Forms, so sending only works on the deployed site. If you change the form's fields, update `static-frontend/public/__forms.html` to match.

**Deployment:** pushing to GitHub triggers a Netlify deploy, using the settings in `netlify.toml`.

## Full-stack version

Requires Node.js 22, the .NET 10 SDK and a PostgreSQL database.

### 1. Start the API

Replace the placeholder values with your own. User secrets are stored outside the repo, so they don't get committed.

```bash
cd backend
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Host=localhost;Database=portfolio;Username=YOUR_USER;Password=YOUR_PASSWORD"
dotnet user-secrets set "Admin:Password" "YOUR_ADMIN_PASSWORD"
dotnet tool install --global dotnet-ef
dotnet ef database update
dotnet run --launch-profile http
```

The API runs at http://localhost:5081.

### 2. Start the frontend

Create `frontend/.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:5081/api
```

Then, in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000. The admin page, for managing projects and reading contact messages, is at http://localhost:3000/admin.

## Contact

[Email](mailto:vslemon05@gmail.com) · [GitHub](https://github.com/vlemon765/) · [LinkedIn](https://www.linkedin.com/in/vijay-lemon-0ba47b37b/)
