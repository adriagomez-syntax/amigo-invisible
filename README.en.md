# Secret Santa

[Deutsch](README.md) | **English** | [Español](README.es.md)

A web application for organising Secret Santa events. An administrator creates a group and shares a private link with each participant. Each participant can use their link to view their personal assignment — no registration or account required.

**Live demo:** [Open the application](https://d3w1mqtvafqb1b.cloudfront.net/)

## Features

### For administrators
- Create Secret Santa groups and automatically generate random assignments.
- Prevent participants from being assigned to themselves.
- Share individual participant links directly from the admin interface (including on mobile devices).
- View each participant's UID so their personal link can be shared again if needed.
- Check whether participants have viewed their assignments.
- Delete a Secret Santa group.

The administrator signs in with a single password configured through environment variables. There are no individual administrator accounts.

### For participants
- Open their personal link to access their assignment.
- See who they need to buy a gift for.
- Participate without registering or signing in.

The personal link contains a UID used to identify the participant. Treat this link as confidential and share it only with its intended recipient.

## Screenshots

Place the following four images in `docs/screenshots/`:

| Screen | File |
|---|---|
| Home page | `docs/screenshots/01-startseite.png` |
| Admin login | `docs/screenshots/02-admin-login.png` |
| Admin dashboard | `docs/screenshots/03-admin-dashboard.png` |
| Personal assignment | `docs/screenshots/04-zuordnung.png` |

<!-- Replace the filenames if needed and remove these comments once the screenshots have been added. -->
![Home page](docs/screenshots/01-startseite.png)
![Admin login](docs/screenshots/02-admin-login.png)
![Admin dashboard](docs/screenshots/03-admin-dashboard.png)
![Personal assignment](docs/screenshots/04-zuordnung.png)

## Tech stack

### Frontend
- React with TypeScript
- Vite
- Tailwind CSS
- React Router
- Sass, HTML5 and CSS3

### Backend and infrastructure
- Node.js with TypeScript
- PostgreSQL 15
- Docker and Docker Compose
- AWS Elastic Beanstalk (EC2 instance)
- AWS CloudFront for HTTPS delivery
- CORS
- Session cookies for the admin area

## Project structure

```text
.
├── .ebextensions/             # AWS Elastic Beanstalk configuration
├── backend/
│   ├── api/
│   └── src/
│       ├── admin/             # Admin endpoints and business logic
│       ├── invisible/         # Secret Santa groups and assignments
│       ├── middleware/
│       └── utils/
├── db/                        # PostgreSQL schema
├── db-init/                   # Database initialisation SQL scripts
├── frontend/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── hooks/
│       ├── locales/           # Translations
│       ├── pages/
│       ├── services/
│       └── styles/
├── docker-compose.yml
├── .env.example               # Environment variable template
└── README.md
```

## Prerequisites

For local development, you need:

- [Docker](https://www.docker.com/get-started/)
- [Docker Compose](https://docs.docker.com/compose/)

## Local setup and running

1. Clone the repository:

   ```bash
   git clone https://github.com/adriagomez-syntax/amigo-invisible.git
   cd amigo-invisible
   ```

2. Create your environment file:

   ```bash
   cp .env.example .env
   ```

3. Configure the values in `.env` for your local environment. Use the password hash expected by the admin configuration and never commit real credentials to the repository.

4. Build and start all services with Docker Compose:

   ```bash
   docker compose up --build
   ```

5. Open the application using the locally configured frontend address. The relevant ports and URLs are defined in `.env.example` and/or `docker-compose.yml`.

To stop the services:

```bash
docker compose down
```

To remove the containers and network as well as the persistent database volume:

```bash
docker compose down -v
```

**Warning:** `docker compose down -v` also deletes the database data stored in the Docker volume.

## Environment variables

The required variables and example values are documented in [`.env.example`](.env.example). Create your local `.env` file from this template and adjust the values for your environment.

The `.env` file may contain sensitive configuration values. Do not commit it to Git or share it publicly. Production credentials and secrets should be provided through a secure configuration mechanism.

## Data model

The PostgreSQL database uses two main tables:

- `invisible_groups`: stores the created Secret Santa groups.
- `invisible_participants`: stores each group's participants, their assignments, and whether the assignment has been viewed.

Participants are identified by UUIDs. When a group is deleted, its participant records are also deleted through the foreign key's `ON DELETE CASCADE` rule.

## Deployment

The production application is hosted on AWS:

- **AWS Elastic Beanstalk** manages the application environment on an EC2 instance.
- **AWS CloudFront** provides the public HTTPS endpoint.

**Live application:** [https://d3w1mqtvafqb1b.cloudfront.net/](https://d3w1mqtvafqb1b.cloudfront.net/)

## Security and privacy

- Participants do not need an account. Their personal UID link provides access to their assignment.
- Personal participant links should be treated like confidential credentials and should not be shared publicly.
- The admin area uses session cookies and a centrally configured password.
- Files containing secrets, especially `.env`, must not be committed.

## License

This project is licensed under the MIT License. See [`LICENSE`](LICENSE) for details.

---

[Deutsche Version](README.md) · [Versión en español](README.es.md)
