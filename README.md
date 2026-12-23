# Focus Flow

Focus Flow is a full-stack task management application developed
for CSSE4103 Full Stack Web Development.

Users can organize tasks, track completed work, view a calendar,
choose ready-made tasks, record focus sessions, and find nearby
study locations using their real location.

## Project Links

- Live application: https://fullstack-final-project-client.onrender.com
- Backend: https://fullstack-final-project-server.onrender.com
- GitHub: https://github.com/fatmaalsuqrisuqri-sys/FullStack_Final_Project
- Figma: https://www.figma.com/design/mfiajDoZ1OLPV4fhitCnGC/personal-manager-FocusFlow?node-id=0-1

## Developers

- SHUROOQ 'ABDALLAH KHALFAN AL SHUAILI — 16J21216
- FATMA SAID MOHAMMED AL SAQRI — 16S1991

Both members collaborated on planning, reviewing the interface,
integrating their pages, testing the application, and resolving issues.
Individual roles and references appear on the About the Developers page.

## Technologies

React, Redux Toolkit, React Router, Reactstrap, Bootstrap,
Formik, Yup, Axios, Node.js, Express, MongoDB, Mongoose,
bcrypt, Vitest, React Testing Library, Docker and Nginx.

## Features

- User registration, login and logout.
- Separate user and administrator interfaces.
- Profile details and task progress statistics.
- Create, view, edit, complete and delete personal tasks.
- Completed-task history and restoration to pending.
- Task search from the navigation bar.
- Ready-made tasks with category filtering.
- Monthly calendar showing task dates and completion status.
- Focus sessions lasting 25, 45 or 60 minutes.
- Ending sessions and deleting ended session records.
- Real browser geolocation with a location map.
- Nearby-library search through Google Maps.
- Administrator management of ready-made tasks.
- Administrator viewing of regular user accounts.

## Project Structure

```text
client/
  src/
    assets/
    components/
      admin/
      user/
    features/
    store/
    validations/
    authClient.js
    App.jsx
    main.jsx
  Dockerfile
  nginx.conf

server/
  middleware/
  models/
  index.js
  Dockerfile

compose.yaml
README.md
```

## Configuration

The server reads its private configuration from `server/.env`.

| Variable | Purpose |
|---|---|
| MONGODB_URI | MongoDB Atlas connection string |
| CLIENT_URL | Allowed client origins |
| PORT | Server listening port |

The client supports `VITE_API_URL` for selecting the backend address.
Docker supplies the local API address during the client build.

Private environment files and database credentials are excluded
from the repository and Docker images.

## Local Development

Requirements: Node.js 24, npm and access to the MongoDB Atlas cluster.

Start the server in one terminal:

```bash
cd server
npm ci
npm run dev
```

Start the client in a second terminal:

```bash
cd client
npm ci --legacy-peer-deps
npm run dev
```

On Windows PowerShell, the equivalent command is `npm.cmd`.

- Client: http://localhost:5173
- Server: http://localhost:3000

## Docker

With Docker Desktop running, execute from the project root:

```bash
docker compose up -d --build
```

Check the services:

```bash
docker compose ps
docker compose logs --tail 30 server
```

Successful server startup displays:

```text
Database connected!
Server running at port 3000
```

The application is available at http://localhost:5173.

The client uses a Node.js build stage and Nginx to serve the
production build. The server runs Node.js and connects to MongoDB Atlas.

## Authentication and Authorization

Login creates an eight-hour server session. MongoDB stores
the session token hash and expiration date.

Protected requests include the session token. The server verifies
the session, limits personal records to the authenticated account,
and checks the database role before allowing administrator operations.

Logout removes the server session. Login state is held in memory;
refreshing the page requires signing in again.

## Database

| Collection | Purpose |
|---|---|
| users | Account details and roles |
| tasks | Personal tasks and completion information |
| templates | Ready-made tasks |
| focusSessions | Focus session records |
| authSessions | Authentication sessions |

The data models use text, number, Boolean and date fields.

## Automated Testing

Run from the client directory:

```bash
npm run test
```

The suite contains four React form-validation tests:

1. Invalid login email displays a validation error.
2. Empty login password displays a required-field error.
3. Short registration password displays a minimum-length error.
4. Different password confirmation displays a mismatch error.

The four tests passed during verification.
These tests run without a backend or database connection.

## Location-Based Service

Study Location retrieves the device coordinates through browser
geolocation, displays a map, and opens a Google Maps search
for nearby libraries.

This feature requires browser location permission and
a secure context such as HTTPS or localhost.

## Development Tools and Support

Figma was used to create the prototype.

ChatGPT assisted with drafting and explaining parts of the code
and tests, debugging, and guidance on MongoDB, GitHub, Docker
and Render. Suggestions were reviewed and adapted during development.

## References

- React: https://react.dev/
- Redux Toolkit: https://redux-toolkit.js.org/
- Express: https://expressjs.com/
- MongoDB: https://www.mongodb.com/docs/
- Mongoose: https://mongoosejs.com/docs/
- Vitest: https://vitest.dev/
- React Testing Library: https://testing-library.com/
- Geolocation API: https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API
- Docker: https://docs.docker.com/
- Render: https://render.com/docs
- Figma: https://www.figma.com/
- ChatGPT: https://chatgpt.com/
