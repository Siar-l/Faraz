
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import inspect, text
from routes.auth_router import auth_router
from database import Base, engine
from models.user import User


def ensure_users_table_columns() -> None:
    """Add missing columns in existing SQLite users table without dropping data."""
    inspector = inspect(engine)
    if "users" not in inspector.get_table_names():
        return

    existing_columns = {col["name"] for col in inspector.get_columns("users")}
    required_columns = {
        "Vorname": "TEXT",
        "Nachname": "TEXT",
        "Geburtsdatum": "TEXT",
        "bank_name": "TEXT",
        "account_holder": "TEXT",
        "iban": "TEXT",
        "bic": "TEXT",
        "contract_accepted": "BOOLEAN DEFAULT 0",
    }

    missing_columns = [
        (name, sql_type)
        for name, sql_type in required_columns.items()
        if name not in existing_columns
    ]

    if not missing_columns:
        return

    with engine.begin() as connection:
        for name, sql_type in missing_columns:
            connection.execute(text(f"ALTER TABLE users ADD COLUMN {name} {sql_type}"))

Base.metadata.create_all(bind=engine)
ensure_users_table_columns()
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Backend läuft 🚀"}

@app.get("/test")
def test():
    return {"message": "OK"}

app.include_router(auth_router, prefix="/auth")