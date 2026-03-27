from sqlalchemy import Column, Integer, String, Boolean
from database import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    Vorname = Column(String, index=True)
    Nachname = Column(String, index=True)
    Geburtsdatum = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)
    # Bankdaten und Vertrag
    bank_name = Column(String, nullable=True)
    account_holder = Column(String, nullable=True)
    iban = Column(String, nullable=True)
    bic = Column(String, nullable=True)
    contract_accepted = Column(Boolean, default=False)
    