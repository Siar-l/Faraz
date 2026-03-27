from fastapi import APIRouter, HTTPException, Depends, Security
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from pydantic import BaseModel, Field
import bcrypt
import re
from database import SessionLocal
from models.user import User
from jose import jwt,JWTError
from datetime import datetime, timedelta
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials





auth_router = APIRouter()

security = HTTPBearer(scheme_name="BearerAuth", bearerFormat="JWT")

SECRET_KEY = "secret123"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30


# Helper Funktion für Datenbankabhängigkeit
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

class UserRegister(BaseModel):
    Vorname: str
    Nachname: str
    Geburtsdatum: str
    email: str
    password: str = Field(min_length=8)


class UserLogin(BaseModel):
    email: str
    password: str


class PaymentData(BaseModel):
    bank_name: str
    account_holder: str
    iban: str
    bic: str = None
    contract_accepted: bool


def validate_password(password: str):
    """Validiert das Passwort auf Anforderungen"""
    if len(password) < 8:
        raise HTTPException(
            status_code=400,
            detail="Passwort muss mindestens 8 Zeichen lang sein.",
        )
    
    if not re.search(r"[A-Za-z]", password):
        raise HTTPException(
            status_code=400,
            detail="Passwort muss mindestens einen Buchstaben enthalten.",
        )
    
    if not re.search(r"\d", password):
        raise HTTPException(
            status_code=400,
            detail="Passwort muss mindestens eine Zahl enthalten.",
        )
    
    if not re.search(r"[^A-Za-z0-9]", password):
        raise HTTPException(
            status_code=400,
            detail="Passwort muss mindestens ein Sonderzeichen enthalten.",
        )
    
    password_bytes = password.encode("utf-8")
    if len(password_bytes) > 72:
        raise HTTPException(
            status_code=400, 
            detail="Passwort ist zu lang (maximal 72 Bytes).",
        )
def get_current_user(
    credentials: HTTPAuthorizationCredentials = Security(security),
    db: Session = Depends(get_db),
):
    token = credentials.credentials
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise HTTPException(status_code=401, detail="Ungültiges Token.")
    except JWTError:
        raise HTTPException(status_code=401, detail="Ungültiges Token.")
    
    user = db.query(User).filter(User.email == email).first()
    if user is None:
        raise HTTPException(status_code=401, detail="Benutzer nicht gefunden.")
    
    return user

@auth_router.get("/profile")
def get_profile(current_user: User = Depends(get_current_user)):
    return {
        "message": "Zugriff erlaubt",
        "user": {
            "Vorname": current_user.Vorname,
            "Nachname": current_user.Nachname,
            "email": current_user.email
        }
    }

@auth_router.post("/register")
def register(user: UserRegister, db: Session = Depends(get_db)):
    # Passwort validieren
    validate_password(user.password)
    
    # Prüfe, ob E-Mail bereits existiert
    existing_user = db.query(User).filter(
        User.email == user.email
    ).first()
    
    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="E-Mail bereits vergeben."
        )
    
    # Passwort hashen
    password_bytes = user.password.encode("utf-8")
    hashed_password = bcrypt.hashpw(password_bytes, bcrypt.gensalt()).decode("utf-8")
    
    # Neuen Benutzer erstellen und speichern
    new_user = User(
        Vorname=user.Vorname,
        Nachname=user.Nachname,
        Geburtsdatum=user.Geburtsdatum,
        email=user.email,
        password_hash=hashed_password
    )
    db.add(new_user)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=400, detail="E-Mail bereits vergeben.")
    db.refresh(new_user)
    
    return {
        "message": "Benutzer erfolgreich registriert",
        "user": {
            "id": new_user.id,
            "Vorname": new_user.Vorname,
            "Nachname": new_user.Nachname,
            "Geburtsdatum": new_user.Geburtsdatum,
            "email": new_user.email
        }
    }


@auth_router.post("/login")
def login(user: UserLogin, db: Session = Depends(get_db)):
    # Benutzer nach E-Mail suchen
    db_user = db.query(User).filter(User.email == user.email).first()
    
    if not db_user:
        raise HTTPException(
            status_code=401,
            detail="E-Mail oder Passwort ist falsch."
        )
    
    # Passwort prüfen
    password_bytes = user.password.encode("utf-8")
    if not bcrypt.checkpw(password_bytes, db_user.password_hash.encode("utf-8")):
        raise HTTPException(
            status_code=401,
            detail="E-Mail oder Passwort ist falsch."
        )
    
    # Zugriffstoken erstellen (Subjekt = E-Mail)
    access_token = create_access_token(data={"sub": db_user.email})

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }


@auth_router.post("/payment")
def save_payment_data(
    payment: PaymentData,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Speichert Bankdaten und Vertragsbestätigung für den authentifizierten Benutzer.
    Erfordert einen gültigen JWT-Token.
    """
    
    # Validierung der IBAN (einfache Validierung)
    if not payment.iban or len(payment.iban.replace(" ", "")) < 15:
        raise HTTPException(
            status_code=400,
            detail="Ungültige IBAN. IBAN muss mindestens 15 Zeichen lang sein."
        )
    
    # Validierung des Kontoinhabers
    if not payment.account_holder or len(payment.account_holder.strip()) < 3:
        raise HTTPException(
            status_code=400,
            detail="Ungültiger Kontoinhaber. Name muss mindestens 3 Zeichen lang sein."
        )
    
    # Validierung des Banknamens
    if not payment.bank_name or len(payment.bank_name.strip()) < 2:
        raise HTTPException(
            status_code=400,
            detail="Ungültiger Bankname."
        )
    
    # Validierung der Vertragsbestätigung
    if not payment.contract_accepted:
        raise HTTPException(
            status_code=400,
            detail="Vertrag muss akzeptiert werden."
        )
    
    # Speichere die Bankdaten und Vertragsbestätigung für den aktuellen Benutzer
    current_user.bank_name = payment.bank_name
    current_user.account_holder = payment.account_holder
    current_user.iban = payment.iban
    current_user.bic = payment.bic
    current_user.contract_accepted = payment.contract_accepted
    
    db.commit()
    db.refresh(current_user)
    
    return {
        "message": "Bankdaten und Vertrag erfolgreich gespeichert.",
        "user": {
            "id": current_user.id,
            "Vorname": current_user.Vorname,
            "Nachname": current_user.Nachname,
            "email": current_user.email,
            "account_holder": current_user.account_holder,
            "iban": current_user.iban[-4:],  # Zeige nur die letzten 4 Ziffern
            "contract_accepted": current_user.contract_accepted
        }
    }