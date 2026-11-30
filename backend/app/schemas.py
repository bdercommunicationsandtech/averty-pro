import re

from pydantic import BaseModel, EmailStr, Field, field_validator

NAME_PATTERN = re.compile(r"^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$")
PHONE_CHARS_PATTERN = re.compile(r"^\+?[\d\s\-()]+$")


class RegisterRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=50)
    last_name: str = Field(..., min_length=2, max_length=50, alias="lastName")
    email: EmailStr
    phone: str = Field(..., min_length=8, max_length=30)
    # Honeypot: el front lo deja vacío; bots suelen rellenarlo
    website: str = Field(default="", max_length=200)

    model_config = {"populate_by_name": True}

    @field_validator("name", "last_name")
    @classmethod
    def validate_name_letters(cls, value: str) -> str:
        cleaned = value.strip()
        if not NAME_PATTERN.match(cleaned):
            raise ValueError("Solo se permiten letras.")
        return cleaned

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, value: str) -> str:
        cleaned = value.strip()
        digits = re.sub(r"\D", "", cleaned)
        if not PHONE_CHARS_PATTERN.match(cleaned) or not (8 <= len(digits) <= 15):
            raise ValueError("Formato de teléfono no válido.")
        return cleaned


class RegisterResponse(BaseModel):
    ok: bool
    message: str
