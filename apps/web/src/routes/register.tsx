import { AuthForm, AuthSessionFallback } from '@/components/auth-form';
import { redirectAuthenticatedUser } from '@/lib/guest-only';

export function meta() { return [{ title: 'Create account — EqualByte' }]; }
export async function clientLoader() { return redirectAuthenticatedUser(); }
clientLoader.hydrate = true as const;
export function HydrateFallback() { return <AuthSessionFallback />; }
export default function Register() { return <AuthForm mode="register" />; }
