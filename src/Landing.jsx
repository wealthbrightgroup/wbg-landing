import React, { useEffect, useState } from "react";
import { CheckCircle, Shield, ArrowRight, Mail, Star, TrendingUp } from "lucide-react";

// Landing — oscuro + rose‑gold + GA4, Meta, TikTok y Calendly
const BRAND = "wealthbrightgroup";
const TAGLINE = "Reparación de Crédito y Consultoría de Negocios";
const FORM_ENDPOINT = "https://formspree.io/f/your-id"; // <-- pon aquí tu endpoint real

// IDs a completar
const GA_ID = "G-XXXXXXXXXX";
const META_PIXEL_ID = "123456789012345";
const TIKTOK_PIXEL_ID = "ABCDEFG123456789";
const CALENDLY_URL = "https://calendly.com/wealthbrightgroup/consulta";

export default function Landing() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [consented, setConsented] = useState(false);

  // Scripts (consent)
  useEffect(() => {
    const prior = localStorage.getItem("cookie_consent") === "true";
    setConsented(prior);
    if (!prior) return;
    loadGA(); loadMetaPixel(); loadTikTokPixel(); loadCalendly();
  }, []);
  useEffect(() => { if (!consented) return; loadGA(); loadMetaPixel(); loadTikTokPixel(); loadCalendly(); }, [consented]);

  function acceptCookies() { localStorage.setItem("cookie_consent", "true"); setConsented(true); }

  function loadGA() {
    if (!GA_ID || window.gtag) return;
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    function gtag(){window.dataLayer.push(arguments);} // eslint-disable-line
    window.gtag = gtag;
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
  }
  function loadMetaPixel() {
    if (!META_PIXEL_ID || window.fbq) return;
    !(function(f,b,e,v,n,t,s){
      if(f.fbq) return; n=f.fbq=function(){n.callMethod? n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq) f._fbq=n; n.push=n; n.loaded=!0; n.version='2.0';
      n.queue=[]; t=b.createElement(e); t.async=!0; t.src=v;
      s=b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t,s)
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', META_PIXEL_ID);
    window.fbq('track', 'PageView');
  }
  function loadTikTokPixel() {
    if (!TIKTOK_PIXEL_ID || window.ttq) return;
    !function (w, d, t) {
      w.TiktokAnalyticsObject = t;
      var ttq = w[t] = w[t] || [];
      ttq.methods = ["page","track","identify","instances","debug","on","off","once","ready","setUserProperties","extend","getFlags","getAllFlags"];
      ttq.setAndDefer = function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};
      for(var i=0;i<ttq.methods.length;i++) ttq.setAndDefer(ttq, ttq.methods[i]);
      ttq.instance = function(t){var e = ttq._i[t] || []; for(var r=0;r<ttq.methods.length;r++) ttq.setAndDefer(e, ttq.methods[r]); return e};
      ttq.load=function(e){var r="https://analytics.tiktok.com/i18n/pixel/events.js"; ttq._i = ttq._i || {}; ttq._i[e]=[]; ttq._i[e]._u=r; ttq._t=ttq._t||{}; ttq._t[e]=+new Date; var s=d.createElement("script"); s.type="text/javascript"; s.async=!0; s.src=r; var a=d.getElementsByTagName("script")[0]; a.parentNode.insertBefore(s,a)};
      ttq.load(TIKTOK_PIXEL_ID);
      ttq.page();
    }(window, document, 'ttq');
  }
  function loadCalendly() {
    if (document.querySelector('script[src*="calendly.com/assets/external/widget.js"]')) return;
    const s = document.createElement("script");
    s.src = "https://assets.calendly.com/assets/external/widget.js";
    s.async = true;
    document.body.appendChild(s);
  }

  function trackLead() {
    try { if (window.gtag) window.gtag('event','generate_lead', { send_to: GA_ID }); } catch (_) {}
    try { if (window.fbq) window.fbq('track','Lead'); } catch (_) {}
    try { if (window.ttq) window.ttq.track('SubmitForm'); } catch (_) {}
  }
  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    setError("");
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (res.ok) { setSent(true); trackLead(); form.reset(); }
      else { setError("No se pudo enviar. Intenta de nuevo o escríbenos por email."); }
    } catch (err) { setError("Conexión fallida. Verifica tu internet."); }
    finally { setSending(false); }
  }
  function trackCTA(name) {
    try { if (window.gtag) window.gtag('event','cta_click', { label: name }); } catch (_) {}
    try { if (window.fbq) window.fbq('track','Contact'); } catch (_) {}
    try { if (window.ttq) window.ttq.track('ClickButton'); } catch (_) {}
  }

  return (
    <div className="min-h-screen bg-black text-rose-100">
      <header className="sticky top-0 z-40 backdrop-blur bg-black/70 border-b border-rose-800/60">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-600 text-white grid place-items-center font-semibold">WBG</div>
            <div className="font-semibold">{BRAND}</div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-rose-200">
            <a href="#servicios" className="hover:text-white">Servicios</a>
            <a href="#resultados" className="hover:text-white">Resultados</a>
            <a href="#proceso" className="hover:text-white">Proceso</a>
            <a href="#contacto" className="hover:text-white">Contacto</a>
          </nav>
          <a href="#contacto" onClick={()=>trackCTA('Empezar')} className="px-3 py-2 rounded-xl bg-rose-500 text-white text-sm flex items-center gap-2">Empezar <ArrowRight size={16} /></a>
        </div>
      </header>

      <section className="bg-gradient-to-b from-black to-neutral-900">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight text-white">{TAGLINE}</h1>
            <p className="mt-4 text-lg text-rose-200">Eliminamos errores, optimizamos tu perfil y te ayudamos a estructurar tu negocio para financiarte con confianza.</p>
            <ul className="mt-6 space-y-2 text-rose-200">
              {["Cartas legales personalizadas a burós y acreedores","Análisis de reportes (Experian, Equifax, TransUnion)","Plan de acción para financiamiento y crecimiento"].map((t) => (
                <li key={t} className="flex items-center gap-2"><CheckCircle className="text-rose-400" size={18}/> {t}</li>
              ))}
            </ul>
            <div className="mt-8 flex gap-3">
              <a href="#contacto" onClick={()=>trackCTA('Cotizacion Gratis')} className="px-4 py-3 rounded-2xl bg-rose-500 text-white font-medium">Cotización Gratis</a>
              <a href="#resultados" onClick={()=>trackCTA('Ver Resultados')} className="px-4 py-3 rounded-2xl border border-rose-700 text-rose-200">Ver Resultados</a>
            </div>
            <div className="mt-6 text-sm text-rose-300 flex items-center gap-2">
              <Shield size={16}/> Cumplimos con FCRA/FDCPA/CROA. Sin promesas falsas.
            </div>
          </div>
          <div className="bg-neutral-900 rounded-3xl shadow-sm border border-rose-800/60 p-6">
            <div className="grid grid-cols-3 gap-4">
              <Stat kpi="+120" label="Ítems disputados/mes"/>
              <Stat kpi="92%" label="Tasa de respuesta de burós"/>
              <Stat kpi="4.8★" label="Satisfacción clientes"/>
            </div>
            <div className="mt-6 aspect-video rounded-2xl bg-black/50 grid place-items-center border border-rose-800/40">
              <div className="text-rose-300 text-sm">(Espacio para video/testimonio o imagen antes/después)</div>
            </div>
          </div>
        </div>
      </section>

      <section id="servicios" className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-white">Servicios</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <Card title="Reparación de Crédito" desc="Disputas estratégicas, validación de deudas y eliminación de errores en tu reporte."/>
            <Card title="Consultoría de Negocios" desc="Estructura legal (LLC), cuentas comerciales, DUNS, y plan de financiamiento."/>
            <Card title="Asesoría Financiera" desc="Optimización de puntaje, mezcla de crédito y preparación para grandes compras."/>
          </div>
        </div>
      </section>

      <section id="resultados" className="py-16 md:py-24 bg-neutral-950">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-white">Resultados Reales</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <Testimonial name="Kiara E." quote="Equifax eliminó pagos tardíos inexactos; subí 68 puntos en 45 días."/>
            <Testimonial name="Ramshelie R." quote="Banco reportó charge‑off por error; logramos corrección completa."/>
            <Testimonial name="Priscilla S." quote="Se removieron colecciones no verificables y obtuve aprobación de auto."/>
          </div>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
            <Badge icon={<TrendingUp/>} text="+40 a +120 pts típicos*"/>
            <Badge icon={<Star/>} text="Plan 1:1 y seguimiento"/>
            <Badge icon={<Shield/>} text="Cumplimiento regulatorio"/>
            <Badge icon={<CheckCircle/>} text="Cartas a medida"/>
          </div>
          <p className="text-xs text-rose-300 mt-4">*Resultados varían según el expediente y las respuestas de los burós/acreedores.</p>
        </div>
      </section>

      <section id="proceso" className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-white">Cómo Trabajamos</h2>
          <ol className="mt-8 grid md:grid-cols-4 gap-6 text-sm">
            {[
              { n: "01", t: "Diagnóstico", d: "Sube tus reportes y definimos objetivos" },
              { n: "02", t: "Estrategia", d: "Cartas y validaciones según tus hallazgos" },
              { n: "03", t: "Ejecución", d: "Envíos certificados y seguimiento" },
              { n: "04", t: "Aprobación", d: "Ajustes finales y plan de financiamiento" },
            ].map((s) => (
              <li key={s.n} className="bg-neutral-900 border border-rose-800/60 rounded-2xl p-5">
                <div className="text-rose-400 font-mono">{s.n}</div>
                <div className="font-semibold mt-1 text-white">{s.t}</div>
                <div className="text-rose-200 mt-2">{s.d}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contacto" className="py-16 md:py-24 bg-neutral-950">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white">Obtén una evaluación gratis</h2>
            <p className="mt-3 text-rose-200">Cuéntanos tu caso y en 24–48h te damos un plan claro. También puedes escribirnos por email.</p>
            <div className="mt-6 flex flex-col gap-3 text-sm">
              <a className="inline-flex items-center gap-2" href="mailto:support@wealthbrightgroup.com" onClick={()=>trackCTA('Email')}>
                <Mail size={18}/> support@wealthbrightgroup.com
              </a>
            </div>
            <div className="mt-8">
              <h3 className="font-semibold text-white">¿Prefieres agendar una llamada?</h3>
              <p className="text-rose-200 text-sm mt-1">Reserva directamente en nuestro calendario:</p>
              <div className="mt-4 rounded-2xl overflow-hidden border border-rose-800/60">
                <div className="calendly-inline-widget" data-url={CALENDLY_URL} style={{minWidth: '320px', height: '700px'}} />
              </div>
              <div className="text-xs text-rose-300 mt-2">Si el widget no carga, usa <a className="underline" href={CALENDLY_URL} target="_blank" rel="noreferrer" onClick={()=>trackCTA('Calendly Link')}>este enlace</a>.</div>
            </div>
            <div className="mt-6 text-xs text-rose-300">
              Aviso: {BRAND} es una compañía de consultoría. Cumplimos con la Credit Repair Organizations Act (CROA). No garantizamos resultados específicos ni subidas de puntaje.
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-neutral-900 border border-rose-800/60 rounded-2xl p-6 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Nombre" name="name" required/>
              <Field label="Email" type="email" name="email" required/>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-white">Interés</label>
                <select name="service" className="mt-1 rounded-xl border border-rose-700 bg-black text-rose-100 px-3 py-2">
                  <option>Reparación de Crédito</option>
                  <option>Consultoría de Negocios</option>
                  <option>Asesoría Financiera</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-white">Mensaje</label>
                <textarea name="message" rows={5} placeholder="Describe tu caso brevemente" className="mt-1 w-full rounded-xl border border-rose-700 bg-black text-rose-100 placeholder:text-rose-300/60 px-3 py-2"/>
              </div>
              <label className="flex items-start gap-2 text-sm md:col-span-2">
                <input type="checkbox" name="consent" required className="mt-1"/>
                <span className="text-rose-200">Autorizo a {BRAND} a contactarme. Acepto la <a href="#" className="underline">Política de Privacidad</a>.</span>
              </label>
            </div>

            {error && <p className="text-rose-400 text-sm mt-3">{error}</p>}
            {sent ? (
              <div className="mt-4 p-3 rounded-xl bg-black/40 border border-rose-700 text-rose-200 text-sm">¡Gracias! Tu solicitud fue enviada. Te contactaremos pronto.</div>
            ) : (
              <button disabled={sending} className="mt-4 w-full px-4 py-3 rounded-2xl bg-rose-500 text-white font-medium disabled:opacity-60">
                {sending ? "Enviando…" : "Solicitar Evaluación"}
              </button>
            )}
            <input type="hidden" name="_subject" value="Nuevo lead desde la web"/>
          </form>
        </div>
      </section>

      <footer className="py-10 border-t border-rose-800/60 bg-neutral-900 text-sm">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-rose-300">© {new Date().getFullYear()} {BRAND}. Todos los derechos reservados.</div>
          <div className="flex items-center gap-4 text-rose-300">
            <a href="#">Términos</a>
            <a href="#">Privacidad</a>
            <a href="#contacto">Contacto</a>
          </div>
        </div>
      </footer>

      {!consented && (
        <div className="fixed bottom-0 inset-x-0 z-50 bg-neutral-900 border-t border-rose-800/60">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-3 text-sm">
            <p className="text-rose-200">Usamos cookies para Analytics y marketing (Meta/TikTok). Al continuar, aceptas su uso.</p>
            <div className="flex gap-2">
              <button className="px-4 py-2 rounded-2xl border border-rose-700 text-rose-200" onClick={()=>setConsented(false)}>Rechazar</button>
              <button className="px-4 py-2 rounded-2xl bg-rose-500 text-white" onClick={acceptCookies}>Aceptar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Card({ title, desc }) {
  return (
    <div className="bg-neutral-900 border border-rose-800/60 rounded-2xl p-6 shadow-sm">
      <div className="font-semibold text-white">{title}</div>
      <p className="text-rose-200 mt-2 text-sm">{desc}</p>
      <a href="#contacto" className="mt-4 inline-flex items-center gap-2 text-sm font-medium underline text-rose-200">Saber más <ArrowRight size={16}/></a>
    </div>
  );
}
function Testimonial({ name, quote }) {
  return (
    <div className="bg-neutral-900 border border-rose-800/60 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-rose-500/30"/>
        <div className="font-medium text-white">{name}</div>
      </div>
      <p className="text-rose-200 mt-3 text-sm">“{quote}”</p>
    </div>
  );
}
function Badge({ icon, text }) {
  return (
    <div className="flex items-center gap-2 text-sm bg-neutral-900 border border-rose-800/60 rounded-xl px-3 py-2 text-rose-200">
      <span>{icon}</span>
      <span>{text}</span>
    </div>
  );
}
function Stat({ kpi, label }) {
  return (
    <div className="bg-black/50 border border-rose-800/60 rounded-2xl p-4 text-center text-rose-200">
      <div className="text-2xl font-bold text-white">{kpi}</div>
      <div className="text-xs">{label}</div>
    </div>
  );
}
function Field({ label, name, type = "text", required }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-white">{label}</label>
      <input type={type} name={name} required={required} className="rounded-xl border border-rose-700 bg-black text-rose-100 placeholder:text-rose-300/60 px-3 py-2" />
    </div>
  );
}