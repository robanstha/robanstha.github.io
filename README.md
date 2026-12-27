# Roban Shrestha · Portfolio

A YAML-driven Angular portfolio that builds in Docker and deploys to GitHub Pages.

Live site: [https://robanstha.github.io](https://robanstha.github.io)

## Edit the content

All copy, links, roles, skills, and projects live in [`content/portfolio.yaml`](content/portfolio.yaml).

```bash
make content
```

That command writes `public/content/portfolio.json`, which the Angular app loads at runtime. Treat the YAML file as the template: change values, rebuild, and the site updates.

## Make

```bash
make help
```

| Target | Purpose |
| --- | --- |
| `make install` | Install npm dependencies |
| `make dev` | Local Angular server |
| `make docker-dev` | Dev server in Docker |
| `make docker-up` | Production site in Docker on port 8080 |
| `make pages` | Export the GitHub Pages artifact with Docker |
| `make test` | Unit tests |

Docker is the intended path for development and production builds. Local `make dev` is available when Node.js is already installed.

## GitHub Pages

Pushes to `main` run [`.github/workflows/pages.yml`](.github/workflows/pages.yml):

1. A reusable workflow builds the site with Docker.
2. The static files are exported from the image.
3. A reusable deploy workflow publishes the artifact with GitHub Pages Actions.

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

## Stack

- Angular 22
- YAML content pipeline
- Docker Compose for development and production
- GitHub Actions with a reusable Docker command and reusable deploy workflows
