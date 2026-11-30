from email.message import EmailMessage

import aiosmtplib

from app.config import Settings
from app.schemas import RegisterRequest


def build_register_message(*, payload: RegisterRequest, settings: Settings) -> EmailMessage:
    message = EmailMessage()
    full_name = f"{payload.name} {payload.last_name}"
    message["Subject"] = f"[Averty] Nuevo registro — {full_name}"
    message["From"] = f"{settings.mail_from_name} <{settings.mail_from}>"
    message["To"] = settings.mail_to
    message["Reply-To"] = f"{full_name} <{payload.email}>"

    message.set_content(
        "\n".join(
            [
                "Nuevo registro desde la landing de Averty",
                "",
                f"Nombre:   {payload.name}",
                f"Apellido: {payload.last_name}",
                f"Email:    {payload.email}",
                f"Teléfono: {payload.phone}",
            ]
        )
    )
    return message


async def send_register_email(*, payload: RegisterRequest, settings: Settings) -> None:
    message = build_register_message(payload=payload, settings=settings)

    await aiosmtplib.send(
        message,
        hostname=settings.smtp_host,
        port=settings.smtp_port,
        username=settings.smtp_user,
        password=settings.smtp_password,
        start_tls=settings.smtp_use_tls,
        use_tls=settings.smtp_use_ssl,
    )
