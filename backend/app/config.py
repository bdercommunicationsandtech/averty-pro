from functools import lru_cache

from pydantic import Field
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

    smtp_host: str = Field(..., description="Mailcow SMTP host")
    smtp_port: int = 587
    smtp_user: str = Field(...)
    smtp_password: str = Field(...)
    smtp_use_tls: bool = True
    smtp_use_ssl: bool = False

    mail_from: str = Field(...)
    mail_from_name: str = "Averty Web"
    mail_to: str = Field(...)

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
