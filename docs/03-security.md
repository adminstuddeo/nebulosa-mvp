# Seguridad — Nebulosa

## Autenticación
No aplica en este MVP. La aplicación es 100% client-side sin login ni persistencia de datos.

## Autorización
No aplica. No hay roles ni permisos.

## Variables de Entorno
No hay variables secretas en este MVP. Si se agregan en el futuro (API keys, Supabase, etc.), seguir estas reglas:

## Reglas INVIOLABLES
- NUNCA hardcodear credenciales
- NUNCA exponer service role key en el cliente
- NUNCA desactivar RLS sin autorización
- NUNCA hacer deploy sin checklist de seguridad
- SIEMPRE validar input en servidor (no confiar en cliente)
- SIEMPRE usar tipos para prevenir inyección
