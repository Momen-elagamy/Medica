.PHONY: help install migrate makemigrations runserver test coverage clean format lint docker-build docker-run docker-stop

help: ## Show this help message
	@echo 'Usage: make [target]'
	@echo ''
	@echo 'Targets:'
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-15s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

install: ## Install dependencies
	pip install -r requirements.txt
	npm install

migrate: ## Run database migrations
	python manage.py migrate

makemigrations: ## Create database migrations
	python manage.py makemigrations

runserver: ## Run development server
	python manage.py runserver

test: ## Run tests
	python manage.py test

coverage: ## Run tests with coverage
	coverage run --source='.' manage.py test
	coverage report
	coverage html

clean: ## Clean up Python cache files
	find . -type f -name "*.pyc" -delete
	find . -type d -name "__pycache__" -delete
	find . -type d -name "*.egg-info" -exec rm -rf {} +
	rm -rf build/
	rm -rf dist/
	rm -rf .coverage
	rm -rf htmlcov/

format: ## Format code with black and isort
	black .
	isort .

css-build: ## Build CSS with Tailwind
	npm run build

css-dev: ## Watch CSS for development
	npm run dev

css-lint: ## Lint CSS
	npx stylelint static/css/

css-format: ## Format CSS
	npx prettier --write static/css/

lint: ## Lint code with flake8
	flake8 .

check: format lint test ## Run all checks (format, lint, test)

collectstatic: ## Collect static files
	python manage.py collectstatic --noinput

compilemessages: ## Compile translation messages
	python manage.py compilemessages

makemessages: ## Create translation messages
	python manage.py makemessages -l ar

populate-data: ## Populate database with sample data
	python manage.py populate_hospitals
	python manage.py populate_doctors

superuser: ## Create superuser
	python manage.py createsuperuser

docker-build: ## Build Docker image
	docker build -t medical-booking .

docker-run: ## Run with Docker Compose
	docker-compose up -d

docker-stop: ## Stop Docker Compose
	docker-compose down

docker-logs: ## View Docker logs
	docker-compose logs -f

docker-shell: ## Access Docker container shell
	docker-compose exec web bash

setup-dev: install migrate collectstatic ## Setup development environment

setup-prod: install migrate collectstatic compilemessages ## Setup production environment

deploy: docker-build docker-run ## Deploy application

# Development shortcuts
dev: runserver ## Alias for runserver
serve: runserver ## Alias for runserver
start: runserver ## Alias for runserver

# Database shortcuts
db-migrate: migrate ## Alias for migrate
db-make: makemigrations ## Alias for makemigrations

# Testing shortcuts
check-code: format lint ## Format and lint code
full-test: coverage ## Run full test suite with coverage 