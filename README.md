# WBG Landing (Vite + React + Tailwind)

## Requisitos
- Node 18+
- Cuenta en Vercel (plan Hobby)

## Configurar
1. `npm install`
2. Edita `src/Landing.jsx` y coloca tus IDs:
   - `GA_ID`, `META_PIXEL_ID`, `TIKTOK_PIXEL_ID`, `CALENDLY_URL`
   - `FORM_ENDPOINT` (Formspree/Basin/Getform)
3. `npm run dev` (para ver local en http://localhost:5173)

## Deploy en Vercel
- Opción Dashboard (recomendada):
  1) Crea un repo en GitHub y sube el proyecto.
  2) En https://vercel.com → *New Project* → Importa el repo → Deploy.
  3) En *Settings → Domains* añade tu dominio y sigue las instrucciones de DNS.
- Opción CLI:
  1) `npm i -g vercel`
  2) `vercel` (primer deploy), luego `vercel --prod`

¡Listo!
