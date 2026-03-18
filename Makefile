up:
	docker compose up --build

down:
	docker compose down

rebuild:
	docker compose build --no-cache

logs:
	docker compose logs -f --tail=100

shell-api-gateway:
	docker compose exec api-gateway sh

shell-auth-service:
	docker compose exec auth-service sh

shell-tenant-service:
	docker compose exec tenant-service sh

shell-user-service:
	docker compose exec user-service sh
