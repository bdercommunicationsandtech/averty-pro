export interface RegisterForm {
  name: string;
  lastName: string;
  email: string;
  phone: string;
  /** Honeypot: debe ir vacío */
  website?: string;
}
