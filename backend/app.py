from datetime import datetime, timezone
from pathlib import Path
from flask import Flask, jsonify, request, send_from_directory

app = Flask(__name__)

BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"
APP_VERSION = "1.0.0"


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


@app.get("/")
def home():
    return send_from_directory(FRONTEND_DIR, "index.html")


@app.get("/style.css")
def style():
    return send_from_directory(FRONTEND_DIR, "style.css")


@app.get("/app.js")
def app_js():
    return send_from_directory(FRONTEND_DIR, "app.js")


@app.get("/api/health")
def health():
    return jsonify({
        "status": "ok",
        "service": "flask-backend",
        "version": APP_VERSION,
        "timestamp_utc": utc_now_iso()
    })


@app.get("/api/greet")
def greet():
    name = request.args.get("name", "friend").strip() or "friend"

    return jsonify({
        "message": f"Hello, {name}!",
        "timestamp_utc": utc_now_iso()
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)