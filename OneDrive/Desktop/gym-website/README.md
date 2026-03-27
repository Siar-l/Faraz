# Gym Website

Eine Full-Stack Gym-Website mit:
- Frontend: Next.js (React + TypeScript)
- Backend: FastAPI (Python)
- Datenbank: SQLite

## Projektstruktur

```text
gym-website/
  backend/
    main.py
    database.py
    models/
    routes/
  frontend/
    gym-app/
      app/
      components/
      package.json
```

## Voraussetzungen

- Node.js 18+
- npm
- Python 3.10+
- pip

## Installation

### 1) Backend einrichten

```bash
cd backend
pip install fastapi uvicorn sqlalchemy bcrypt python-jose
```

Backend starten:

```bash
uvicorn main:app --reload --port 8000
```

Backend läuft dann unter:
- `http://127.0.0.1:8000`
- Test: `http://127.0.0.1:8000/test`

### 2) Frontend einrichten

```bash
cd frontend/gym-app
npm install
npm run dev
```

Frontend läuft dann unter:
- `http://localhost:3000`

## API-Endpunkte (Backend)

Basis: `http://127.0.0.1:8000`

- `POST /auth/register` - Benutzer registrieren
- `POST /auth/login` - Login und JWT erhalten
- `GET /auth/profile` - Profil laden (mit Bearer Token)
- `POST /auth/payment` - Zahlungsdaten speichern (mit Bearer Token)
- `GET /test` - Health-Check

## Beispiel: Login Request

```bash
curl -X POST "http://127.0.0.1:8000/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "max@example.com",
    "password": "Passwort123!"
  }'
```

## GitHub Upload

Wenn du das Projekt das erste Mal auf GitHub hochlädst:

```bash
cd gym-website
git init
git add .
git commit -m "Initial commit: Gym Website"
git branch -M main
git remote add origin https://github.com/DEIN-USERNAME/DEIN-REPO.git
git push -u origin main
```

Wenn das Repository schon verbunden ist:

```bash
git add .
git commit -m "README und Projekt aktualisiert"
git push
```

## Hinweise

- Die Datei `backend/gym.db` ist eine lokale SQLite-Datenbank.
- Für Produktion sollten Secrets (z. B. JWT Secret) über Umgebungsvariablen gesetzt werden.
- Aktuell ist CORS für `localhost:3000` und `localhost:3001` konfiguriert.

## Lizenz

Dieses Projekt wird für Lern- und Entwicklungszwecke verwendet.
