# JobTrack

JobTrack is a focused MERN application for managing internship and job applications in one calm, searchable workspace. It helps candidates track what they applied for, what needs follow-up, and where they are in each hiring pipeline.

## Features

- Create, edit, delete, and inspect applications.
- Pipeline statuses: Saved, Applied, Interview, Offer, Rejected.
- Dashboard metrics and recent activity.
- Search, status filtering, and sort controls.
- Client and server validation with friendly error states.
- Responsive React interface with accessible form labels and keyboard-friendly controls.

## Stack and architecture

React + Vite (`client`) communicates with an Express REST API (`server`). The API uses Mongoose to persist `Application` documents in MongoDB. The server owns validation and error formatting; the client owns presentation, optimistic-feeling interactions, and query controls.

```text
client/src -> fetch /api/applications -> server/src/routes -> MongoDB
```

## Run locally

Requirements: Node.js 18+ and a MongoDB connection string (local MongoDB or MongoDB Atlas).

```bash
npm install
cp server/.env.example server/.env
# set MONGO_URI in server/.env
npm run dev
```

The frontend runs on `http://localhost:5173`; the API runs on `http://localhost:5000`.

For a production client build: `npm --prefix client run build`.

## API

- `GET /api/health`
- `GET /api/applications?status=Interview&search=react`
- `POST /api/applications`
- `PUT /api/applications/:id`
- `DELETE /api/applications/:id`

## Testing

`npm test` runs the API validation tests. The major manual workflow is: create application → filter/search → move status → edit notes → delete.

## Known limitations

Authentication and multi-user workspaces are intentionally out of scope for this assessment. Dates are stored as ISO values and displayed in the browser locale. A production version would add auth, pagination, and reminders.

## AI development experience: Code0

Code0 was used in the VS Code workflow for these activities:

1. **Architecture planning:** asked Code0 to review the MERN folder layout and suggest boundaries between API routes, models, and React state. I independently checked that the resulting modules had one responsibility and that the API contract was consistent.
2. **API implementation:** used Code0 to draft CRUD route patterns and error handling. I verified status codes, invalid ObjectId behavior, and validation messages with the test suite and manual requests.
3. **React component development:** used Code0 to scaffold reusable application cards, the editor modal, and dashboard summary components. I independently verified form reset behavior, loading states, and responsive layout in the browser.
4. **Debugging and refinement:** used Code0 to identify edge cases around empty search results and date parsing. I confirmed fixes by testing blank fields, malformed dates, and no-result filters.

Before submission, use the Code0 VS Code extension to repeat and record these activities in your own session (the extension activity history should be your evidence). This section is the documentation structure to complete with the actual prompts, suggestions, independent checks, and outcomes from that session; do not claim these activities without verifying them yourself.
