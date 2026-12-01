from functools import lru_cache

from pydantic import model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    app_name: str = "Averty Registration API"
    debug: bool = False
    cors_origins: str = "http://localhost:4200"

    smtp_host: str = ""
    smtp_port: int = 587
    smtp_user: str = ""
    smtp_password: str = ""
    smtp_use_tls: bool = True
    smtp_use_ssl: bool = False

    mail_from: str = ""
    mail_from_name: str = "Averty Web"
    mail_to: str = ""
    # true: el endpoint acepta el registro y no abre conexión SMTP
    mail_dry_run: bool = False

    @model_validator(mode="after")
    def require_smtp_when_sending(self) -> "Settings":
        if self.mail_dry_run:
            return self
        missing = [
            name
            for name, value in {
                "SMTP_HOST": self.smtp_host,
                "SMTP_USER": self.smtp_user,
                "SMTP_PASSWORD": self.smtp_password,
                "MAIL_FROM": self.mail_from,
                "MAIL_TO": self.mail_to,
            }.items()
            if not value.strip()
        ]
        if missing:
            joined = ", ".join(missing)
            raise ValueError(
                f"Faltan variables SMTP: {joined}. Para probar sin correo usa MAIL_DRY_RUN=true."
            )
        return self

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
