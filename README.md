<div align="center">

# 📢 Reno Notice Board

### 🚀 Modern Full-Stack Notice Board Management System

A production-ready full-stack Notice Board application built with **Next.js, Prisma ORM, MySQL (TiDB Cloud), Tailwind CSS, and REST APIs**. Designed with a modern SaaS UI, responsive layouts, advanced filtering, pagination, and complete CRUD functionality.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=next.js&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![REST API](https://img.shields.io/badge/REST-API-green?style=flat-square)

</div>

Live Link: https://reno-weld.vercel.app/

---

## Features

### Core Features (CRUD)
- **Read Notices**: Responsive cards displaying all details (title, body, category, priority, publish date, formatted created date, image preview).
- **Create Notice**: Comprehensive form with client and server-side validation, supporting Optional Image URLs.
- **Update Notice**: Fully pre-filled reusable NoticeForm supporting all updates.
- **Delete Notice**: Deletes notice after confirming via a professional modal dialog.

### UX/UI & Advanced Features
- **SaaS-Style Dashboard**: Round cards, shadows, hover animations, accessibility, and modern color palettes.
- **Priority Sorting**: Urgent notices are pinned to the top of the feed automatically using database-level sorting (`orderBy`).
- **Real-time Search**: Search across notice titles and bodies instantly.
- **Filters**: Filter notices by category (Exam, Event, General) and priority (Normal, Urgent).
- **Pagination**: Splitting notices across multiple pages for faster loading and scalability.
- **Toast Notifications**: Interactive toast alerts for success and error messages via `react-hot-toast`.
- **Skeleton Loading & Spinners**: Polished placeholders that animate during API fetch states.
- **Custom 404 & 500 Pages**: Visually appealing custom error pages mapping to the design system.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Framework** | Next.js (Pages Router) |
| **ORM** | Prisma ORM |
| **Database** | MySQL (TiDB Cloud compatible) |
| **Styling** | Tailwind CSS v4 & PostCSS |
| **Notifications** | react-hot-toast |
| **Date Utilities** | date-fns |
| **Deployment** | Vercel |

---

## Folder Structure

```text
reno-notice-board/
├── components/
│   ├── Badge.js
│   ├── Button.js
│   ├── DeleteConfirmationModal.js
│   ├── EmptyState.js
│   ├── ErrorMessage.js
│   ├── Layout.js
│   ├── LoadingSpinner.js
│   ├── Navbar.js
│   ├── NoticeCard.js
│   ├── NoticeForm.js
│   └── SkeletonCard.js
├── hooks/
│   └── useNotices.js
├── lib/
│   └── prisma.js
├── pages/
│   ├── _app.js
│   ├── _document.js
│   ├── 404.js
│   ├── 500.js
│   ├── index.js
│   ├── api/
│   │   └── notices/
│   │       ├── [id].js
│   │       └── index.js
│   └── notice/
│       ├── [id].js
│       └── new.js
├── prisma/
│   └── schema.prisma
├── public/
├── styles/
│   └── globals.css
├── utils/
│   └── validation.js
├── .env.example
├── jsconfig.json
├── next.config.mjs
├── package.json
└── README.md
```

---

## Database Schema (Prisma)

The application models a `Notice` entity with the following attributes:

- `id`: Unique cuid identifier (Primary Key)
- `title`: Notice title, max 255 characters (Required)
- `body`: Text description (Required)
- `category`: Enum (Exam, Event, General)
- `priority`: Enum (Normal, Urgent)
- `publishDate`: DateTime field for scheduling notices
- `image`: Optional Image URL
- `createdAt`: Auto-generated timestamp
- `updatedAt`: Auto-updating timestamp

---

## API Endpoints

All endpoints are built using Next.js API routes inside `pages/api/notices`:

| Method | Endpoint | Description | Status Codes |
| --- | --- | --- | --- |
| **GET** | `/api/notices` | Get paginated/filtered list of notices (Urgent first) | `200`, `500` |
| **POST** | `/api/notices` | Create a new notice with server-side validation | `201`, `400`, `500` |
| **GET** | `/api/notices/[id]` | Fetch details of a single notice by ID | `200`, `404`, `500` |
| **PUT** | `/api/notices/[id]` | Update a notice with server-side validation | `200`, `400`, `404`, `500` |
| **DELETE**| `/api/notices/[id]` | Delete a notice by ID | `204`, `404`, `500` |

---

## Installation & Local Setup

### 1. Clone & Install Dependencies
Navigate to your project directory and install the npm packages:
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory by copying the example environment file:
```bash
cp .env.example .env
```
Update the `DATABASE_URL` in `.env` with your TiDB Cloud (or any MySQL-compatible) connection string:
```env
DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE?sslaccept=strict"
```

### 3. Setup Database Schema
Generate the Prisma Client and push the schema to your hosted MySQL database:
```bash
npx prisma generate
npx prisma db push
```

### 4. Start Development Server
Run the local dev server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## Git History (Suggested Commit Sequence)

1. `chore: initialize Next.js project with Tailwind CSS`
2. `feat: add Prisma schema with Notice model and enums`
3. `feat: implement REST API routes with validation`
4. `feat: create reusable UI components (Button, Badge, Spinner)`
5. `feat: build Layout and Navbar components`
6. `feat: implement NoticeCard with priority and category badges`
7. `feat: create NoticeForm with validation and image preview`
8. `feat: build home page with notice listing and delete modal`
9. `feat: add search, category filter, and priority filter`
10. `feat: implement Add and Edit notice pages`
11. `feat: add custom 404 and error pages`
12. `docs: add comprehensive README and environment config`

---

## Deployment Guide (Vercel)

1. Push your code to a GitHub repository.
2. Link your repository in [Vercel](https://vercel.com).
3. Add the `DATABASE_URL` environment variable in your Vercel project settings.
4. Set the Build Command in Vercel to:
   ```bash
   prisma generate && next build
   ```
5. Deploy the application!

---

## Future Improvements
- **Role-Based Authentication**: Secure create/edit/delete actions using NextAuth.js.
- **Notice Expiration**: Automatically archive or hide notices whose publish/event dates have passed.
- **Rich Text Editor**: Support Markdown or draft-js in the notice body.
- **Direct Image Uploads**: Integrate AWS S3 or Cloudinary for drag-and-drop image uploads instead of text URLs.

---

## AI Usage
This project was developed with assistance from Google DeepMind's Antigravity AI coding assistant to ensure structural integrity, clean code patterns, and rigorous requirements coverage.

---

## License
Licensed under the [MIT License](LICENSE).
