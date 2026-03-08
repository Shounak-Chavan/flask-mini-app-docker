# Flask Mini App - Dockerized Multi-Cloud Ready

A lightweight full-stack mini project:
- `backend/` serves Flask API endpoints
- `frontend/` serves a single-page UI
- `Dockerfile` packages the app for container deployment

This project is ready for classroom demos and can be pushed to any container registry used by multi-cloud platforms.

## Project Structure

```text
Flask-Mini-App/
|-- backend/
|   `-- app.py
|-- frontend/
|   |-- index.html
|   |-- style.css
|   `-- app.js
|-- requirements.txt
|-- Dockerfile
|-- .dockerignore
`-- README.md
```

## Features

- Health check API: `GET /api/health`
- Greeting API: `GET /api/greet?name=YourName`
- Responsive frontend that calls backend APIs
- Production app server via Gunicorn in Docker

## Run Locally (Without Docker)

1. Create and activate a virtual environment.
2. Install dependencies.
3. Run Flask app.

```powershell
python -m venv venv
venv\Scripts\Activate.ps1
pip install -r requirements.txt
python backend/app.py
```

Open `http://localhost:5000`.

## Docker Build and Run

Build image:

```powershell
docker build -t flask-mini-app:1.0.0 .
```

Run container:

```powershell
docker run -d -p 5000:5000 --name flask-mini-app flask-mini-app:1.0.0
```

Verify:

```powershell
docker ps
curl http://localhost:5000/api/health
```

Stop and remove:

```powershell
docker stop flask-mini-app
docker rm flask-mini-app
```

## Push Image to Container Registry (Multi-Cloud)

Use one registry that your multi-cloud platform can pull from.

### Option A: Docker Hub

```powershell
docker login
docker tag flask-mini-app:1.0.0 <dockerhub-username>/flask-mini-app:1.0.0
docker push <dockerhub-username>/flask-mini-app:1.0.0
```

Image reference:

```text
docker.io/<dockerhub-username>/flask-mini-app:1.0.0
```

### Option B: Azure Container Registry (ACR)

```powershell
az acr login --name <acr-name>
docker tag flask-mini-app:1.0.0 <acr-name>.azurecr.io/flask-mini-app:1.0.0
docker push <acr-name>.azurecr.io/flask-mini-app:1.0.0
```

Image reference:

```text
<acr-name>.azurecr.io/flask-mini-app:1.0.0
```

### Option C: AWS Elastic Container Registry (ECR)

```powershell
aws ecr get-login-password --region <region> | docker login --username AWS --password-stdin <account-id>.dkr.ecr.<region>.amazonaws.com
docker tag flask-mini-app:1.0.0 <account-id>.dkr.ecr.<region>.amazonaws.com/flask-mini-app:1.0.0
docker push <account-id>.dkr.ecr.<region>.amazonaws.com/flask-mini-app:1.0.0
```

Image reference:

```text
<account-id>.dkr.ecr.<region>.amazonaws.com/flask-mini-app:1.0.0
```

## Deploy Tip for Teacher Demo

When asked to prove cloud-readiness, show this flow:
1. Build image locally from `Dockerfile`.
2. Run container and show working endpoints.
3. Push image to registry.
4. Provide image URL to deployment platform.

## API Quick Check

```powershell
curl "http://localhost:5000/api/health"
curl "http://localhost:5000/api/greet?name=Shounak"
```

## Notes

- Container listens on port `5000`.
- App runs with Gunicorn using `backend.app:app`.
- Frontend assets are served by Flask routes.
