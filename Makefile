# Portfolio — Docker-first Angular workflow
# Run `make` or `make help` to see available commands.

SHELL := /bin/bash
.DEFAULT_GOAL := help

COMPOSE ?= docker compose
NPM ?= npm
DIST_PAGES := dist/pages

BOLD := \033[1m
DIM := \033[2m
GOLD := \033[38;5;179m
CREAM := \033[38;5;230m
SAGE := \033[38;5;108m
RESET := \033[0m

.PHONY: help install content dev build test preview \
	docker-dev docker-build docker-up docker-down docker-preview docker-export \
	pages clean

help: ## Show this help
	@printf "\n"
	@printf "  $(GOLD)╭──────────────────────────────────────────────────────────╮$(RESET)\n"
	@printf "  $(GOLD)│$(RESET)  $(BOLD)$(CREAM)Roban Shrestha$(RESET)  $(DIM)·$(RESET)  Angular portfolio                  $(GOLD)│$(RESET)\n"
	@printf "  $(GOLD)│$(RESET)  $(DIM)YAML content  ·  Docker workflow  ·  GitHub Pages$(RESET)     $(GOLD)│$(RESET)\n"
	@printf "  $(GOLD)╰──────────────────────────────────────────────────────────╯$(RESET)\n"
	@printf "\n"
	@printf "  $(SAGE)Usage$(RESET)  make $(DIM)<target>$(RESET)\n\n"
	@awk 'BEGIN {FS = ":.*##"; section=""} \
		/^##@/ { section=substr($$0, 5); printf "  $(GOLD)%s$(RESET)\n", section; next } \
		/^[a-zA-Z0-9_-]+:.*##/ { printf "    $(CREAM)%-16s$(RESET) $(DIM)%s$(RESET)\n", $$1, $$2 } \
		END { print "" }' $(MAKEFILE_LIST)
	@printf "  $(DIM)Edit content/portfolio.yaml, then run make content or make dev.$(RESET)\n\n"

##@ Local
install: ## Install npm dependencies
	$(NPM) ci

content: ## Compile content/portfolio.yaml into public JSON
	$(NPM) run content

dev: content ## Start the Angular dev server on http://localhost:4200
	$(NPM) start

build: content ## Create a production build in dist/
	$(NPM) run build

test: content ## Run unit tests
	$(NPM) test -- --watch=false

preview: build ## Serve the production build locally
	npx --yes serve dist/portfolio/browser -l 8080

##@ Docker
docker-dev: ## Run the Angular dev server in Docker
	$(COMPOSE) up --build dev

docker-build: ## Build the production nginx image
	$(COMPOSE) build site

docker-up: docker-build ## Serve the production site from Docker on :8080
	$(COMPOSE) up site

docker-preview: docker-up ## Alias for docker-up

docker-export: ## Build in Docker and export GitHub Pages files to dist/pages
	mkdir -p $(DIST_PAGES)
	$(COMPOSE) build export
	$(COMPOSE) run --rm export

docker-down: ## Stop and remove Docker Compose services
	$(COMPOSE) down --remove-orphans

##@ Deploy
pages: docker-export ## Prepare the GitHub Pages artifact using Docker
	@printf "$(SAGE)Pages artifact ready in $(DIST_PAGES)$(RESET)\n"

##@ Housekeeping
clean: ## Remove build output and Angular cache
	rm -rf dist .angular/cache public/content
	@printf "$(SAGE)Cleaned build artifacts.$(RESET)\n"
