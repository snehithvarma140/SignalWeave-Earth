// Public prototype credentials grant the same session-only access as guest exploration.
// They are not Supabase credentials, and must never grant access to protected records.
export const PROTOTYPE_EMAIL = 'abc123@gmail.com';
export const PROTOTYPE_PASSWORD = 'abc_123';
export const isPrototypeEmail = email => typeof email === 'string' && email.trim().toLowerCase() === PROTOTYPE_EMAIL;
export const isPrototypeLogin = (email, password) => isPrototypeEmail(email) && password === PROTOTYPE_PASSWORD;
