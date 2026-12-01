from fastapi import APIRouter, Depends, HTTPException, status

from app.config import Settings, get_settings
from app.schemas import RegisterRequest, RegisterResponse
from app.services.mail import send_register_email

router = APIRouter(prefix="/api", tags=["register"])


@router.post("/register", response_model=RegisterResponse)
async def submit_register(
    payload: RegisterRequest,
    settings: Settings = Depends(get_settings),
) -> RegisterResponse:
    if payload.website.strip():
        return RegisterResponse(ok=True, message="Request accepted.")

    if settings.mail_dry_run:
        print(
            f"MAIL_DRY_RUN: registro aceptado sin correo — {payload.name} {payload.last_name} <{payload.email}>",
            flush=True,
        )
        return RegisterResponse(ok=True, message="¡Registro completado con éxito! Bienvenido a Averty.")

    try:
        await send_register_email(payload=payload, settings=settings)
    except Exception as exc:
        print(f"SMTP send failed: {type(exc).__name__}: {exc}", flush=True)
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="No se pudo enviar el correo. Revisa la configuración SMTP de Mailcow.",
        ) from exc

    return RegisterResponse(ok=True, message="¡Registro completado con éxito! Bienvenido a Averty.")
