"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { companyOffers } from "@/lib/company";
import { digitalPlans, type DigitalPlanGroupKey } from "@/lib/digital";
import { LINEAS, pad, scrollA, type Linea } from "../home/data";
import Pixel, { type FiguraPixel } from "../od/Pixel";
import { Check, ConPunto, Flecha } from "../od/ui";
import Pago, { type Seleccion } from "./Pago";
import Vigila from "./Vigila";

const EASE = [0.16, 1, 0.3, 1] as const;
const FIGURA: Record<DigitalPlanGroupKey, FiguraPixel> = {
  web: "web",
  shop: "tienda",
  software: "software",
  mobile: "movil",
  marketing: "megafono",
  packs: "web",
};

type Plan = (typeof digitalPlans.groups)[DigitalPlanGroupKey]["plans"][number];

const VISIBLES = 6;

/** "$1.300" → 1300 */
const monto = (precio: string) => Number(precio.replace(/\D/g, ""));
/** Cuánto se ahorra (en %) pagando el año en vez de doce meses. */
const ahorro = (mes: string, año: string) => Math.round((1 - monto(año) / (12 * monto(mes))) * 100);

/**
 * La tarjeta de nordpixel: ícono de píxeles, precio grande, los botones y qué
 * incluye. Las páginas y tiendas se pagan desde acá; el software y las apps
 * (`cotizar`) primero se cotizan, así que su botón principal es cotizar y el
 * otro, agendar una reunión.
 */
function Tarjeta({
  plan,
  grupo,
  indice,
  cotizar,
  alPagar,
}: {
  plan: Plan;
  grupo: DigitalPlanGroupKey;
  indice: number;
  cotizar?: string;
  alPagar: () => void;
}) {
  const [todo, setTodo] = useState(false);
  const destacado = "highlighted" in plan && plan.highlighted;
  const pestaña = "badge" in plan && plan.badge ? plan.badge : digitalPlans.mostChosen;
  const desde = "startsAt" in plan && plan.startsAt ? `${digitalPlans.fromLabel} ` : "";
  const lista = todo ? plan.features : plan.features.slice(0, VISIBLES);
  const idLista = `pl-plan-${grupo}-${indice}`;
  // Cada plan de Marketing y Packs trae su ícono; los demás, el de su línea.
  const figura: FiguraPixel = "icon" in plan && plan.icon ? plan.icon : FIGURA[grupo];
  // Google Ads y Meta Ads: un solo pago, sin mensualidad.
  const unico = "oneTime" in plan && plan.oneTime;
  // Debajo del botón: el aviso del pago único, el mínimo del plan o el de 5 meses (sitios y tiendas).
  const aviso =
    "payNote" in plan && plan.payNote
      ? plan.payNote
      : "minimumNote" in plan && plan.minimumNote
        ? plan.minimumNote
        : "condition" in plan && plan.condition
          ? digitalPlans.minimumNote
          : null;

  return (
    <motion.article
      className={`od-plan${destacado ? " od-plan--destacado" : ""}`}
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE, delay: indice * 0.08 }}
    >
      {destacado ? <p className="od-plan__pestaña">{pestaña}</p> : null}
      <Pixel figura={figura} className="od-plan__pixel" />
      <p className="od-mono od-plan__n">{pad(indice + 1)}</p>
      <h3 className="od-plan__nombre">{plan.name}</h3>
      <p className="od-plan__tagline">{plan.tagline}</p>

      <div className="od-plan__precios">
        <p className="od-plan__precio">
          {desde ? <span>{digitalPlans.fromLabel}</span> : null}
          <b>{plan.price}</b>
          <span>{unico ? digitalPlans.oncePeriod : digitalPlans.period}</span>
        </p>
        {"priceAlt" in plan && plan.priceAlt ? (
          <p className="od-plan__alt">
            {digitalPlans.altPrefix} {plan.priceAlt} {unico ? digitalPlans.onceAltSuffix : digitalPlans.altSuffix}
          </p>
        ) : null}
        {/* "$350 al año (ahorras 17%) · o $550 en un solo pago", y sus variantes de Marketing y Packs. */}
        <p className="od-plan__otros">
          {"priceYear" in plan && plan.priceYear ? (
            <span>
              {desde ? "Desde " : ""}
              {plan.priceYear} {digitalPlans.yearLabel}{" "}
              <em>
                {digitalPlans.yearSave} {ahorro(plan.price, plan.priceYear)}%
              </em>
            </span>
          ) : null}
          {"priceFull" in plan && plan.priceFull ? (
            <span>
              o {desde}
              {plan.priceFull} {digitalPlans.onceLabel}
            </span>
          ) : null}
          {"priceOneMonth" in plan && plan.priceOneMonth ? (
            <span>
              o {plan.priceOneMonth} {digitalPlans.oneMonthLabel}
            </span>
          ) : null}
          {"separately" in plan && plan.separately ? (
            <span>
              {digitalPlans.separatelyLabel} {plan.separately}
            </span>
          ) : null}
          {"includes" in plan && plan.includes ? (
            <>
              <span>
                Incluye <em>{plan.includes}</em>
              </span>
              <span>{plan.includesAfter}</span>
            </>
          ) : null}
        </p>
      </div>

      {cotizar ? (
        <>
          <a
            href={digitalPlans.quoteHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`od-boton ${destacado ? "od-boton--negro" : "od-boton--linea"} od-plan__pagar`}
          >
            {cotizar} <Flecha />
          </a>
          <a href={digitalPlans.meetingHref} className="od-plan__cotizar">
            {digitalPlans.meetingCta}
          </a>
        </>
      ) : (
        <>
          <button type="button" className={`od-boton ${destacado ? "od-boton--negro" : "od-boton--linea"} od-plan__pagar`} onClick={alPagar}>
            {"payCta" in plan && plan.payCta ? plan.payCta : digitalPlans.payMonthlyCta} <Flecha />
          </button>
          {/* El mínimo (o el pago único), a la vista antes de pagar: que nadie se entere en la reunión. */}
          {aviso ? <p className="od-plan__minimo">{aviso}</p> : null}
          <a href={digitalPlans.quoteHref} target="_blank" rel="noopener noreferrer" className="od-plan__cotizar">
            {digitalPlans.quoteCta}
          </a>
        </>
      )}

      <p className="od-mono od-plan__rotulo">Qué incluye</p>
      {"includesPrevious" in plan && plan.includesPrevious ? <p className="od-plan__previo">{plan.includesPrevious}</p> : null}
      <ul id={idLista} className="od-plan__lista">
        {lista.map((f) => (
          <li key={f}>
            <Check className="h-4 w-4" />
            {f}
          </li>
        ))}
      </ul>
      {plan.features.length > VISIBLES ? (
        <button type="button" className="od-plan__mas" aria-expanded={todo} aria-controls={idLista} onClick={() => setTodo((v) => !v)}>
          {todo ? "Ver menos ↑" : `Ver todo (${plan.features.length}) ↓`}
        </button>
      ) : null}
    </motion.article>
  );
}

/**
 * La línea de servicio, una sola vez para toda la sección: las tarjetas y
 * el pago cambian juntos. La elegida se ve en negro con su nombre en blanco
 * (antes el fondo negro tapaba el nombre).
 */
function Lineas({ linea, alElegir }: { linea: Linea; alElegir: (l: Linea) => void }) {
  return (
    <div className="pl-lineas" role="group" aria-label="Línea de servicio">
      {LINEAS.map((l, i) => (
        <button key={l} type="button" aria-pressed={l === linea} onClick={() => alElegir(l)}>
          {l === linea ? <motion.i layoutId="pl-lineas-fondo" className="pl-lineas__fondo" transition={{ duration: 0.45, ease: EASE }} /> : null}
          <span className="pl-lineas__n">{pad(i + 1)}</span>
          <span className="pl-lineas__nombre">{digitalPlans.tabs[l]}</span>
        </button>
      ))}
    </div>
  );
}

/**
 * Planes: "Digitaliza tu negocio…" y "Planes claros" en una sola sección. Arriba el
 * titular en serif y la línea de servicio; después, directo, las tarjetas
 * de la línea (pagar la mensualidad con Onvo, cotizar y qué incluye) y el
 * ojo de Onvision que cuida el resto.
 */
export default function Planes() {
  const [linea, setLinea] = useState<Linea>("web");
  const [seleccion, setSeleccion] = useState<Seleccion | null>(null);
  const datos = digitalPlans.groups[linea];
  const [antes, despues = ""] = companyOffers.title.split(". ");

  const pie = "pie" in datos ? datos.pie : null;

  const pagar = (plan: Plan) => {
    if (!("checkoutId" in plan) || !plan.checkoutId) return;
    const unico = "oneTime" in plan && plan.oneTime;
    setSeleccion({
      planId: plan.checkoutId,
      planName: plan.name,
      categoryLabel: digitalPlans.tabs[linea],
      price: plan.price,
      priceAlt: "priceAlt" in plan ? plan.priceAlt : undefined,
      period: unico ? digitalPlans.oncePeriod : digitalPlans.period,
      unico,
    });
  };

  // "Mira los Packs": cambia de pestaña y sube hasta las tarjetas.
  const irALinea = (l: Linea) => {
    setLinea(l);
    const planes = document.getElementById("pl-tarjetas");
    if (planes) scrollA(planes, -150);
  };

  return (
    <section id="planes" className="pl od-claro" aria-labelledby="pl-titulo">
      <header className="pl-cabeza">
        <p className="oh-eyebrow">Planes</p>
        <h1 id="pl-titulo" className="oh-serif-h2">
          {antes}. <em>{despues}</em>
        </h1>
        <p className="oh-lede">{digitalPlans.description}</p>
      </header>

      {/* La línea queda pegada arriba mientras se ven las tarjetas; antes de las ofertas se suelta. */}
      <div className="pl-elegir">
        <div className="pl-pegado">
          <Lineas linea={linea} alElegir={setLinea} />
        </div>

        <div className="pl-planes">
          <div className="pl-planes__cabeza">
            <p className="od-eyebrow od-eyebrow--rayas">
              <i aria-hidden />
              <span>{digitalPlans.eyebrows[linea]}</span>
              <i aria-hidden />
            </p>
            <h2 className="od-h2">
              <ConPunto>{digitalPlans.title}</ConPunto>
            </h2>
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={linea} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <p className="od-planes__grupo">{datos.description}</p>
              <div id="pl-tarjetas" className={`od-planes__grilla od-planes__grilla--${datos.plans.length}`}>
                {datos.plans.map((plan, i) => (
                  <Tarjeta
                    key={`${linea}-${plan.name}`}
                    plan={plan}
                    grupo={linea}
                    indice={i}
                    cotizar={"quoteCta" in datos ? datos.quoteCta : undefined}
                    alPagar={() => pagar(plan)}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {pie ? (
            // Marketing y Packs traen sus propias dos líneas.
            pie.map((p, i) => (
              <p key={p.antes} className={i === 0 ? "od-planes__custom" : "od-planes__unico"}>
                {p.antes}{" "}
                {"linea" in p ? (
                  <button type="button" className="od-planes__ir" onClick={() => irALinea(p.linea)}>
                    {p.enlace}
                  </button>
                ) : (
                  <a href={p.href} target="_blank" rel="noopener noreferrer">
                    {p.enlace}
                  </a>
                )}
              </p>
            ))
          ) : (
            <>
              <p className="od-planes__custom">
                {digitalPlans.customQuotePrefix}{" "}
                <a href={digitalPlans.quoteHref} target="_blank" rel="noopener noreferrer">
                  {digitalPlans.customQuoteLink}
                </a>
              </p>
              <p className="od-planes__unico">
                {digitalPlans.onceAskPrefix}{" "}
                <a href={digitalPlans.quoteHref} target="_blank" rel="noopener noreferrer">
                  {digitalPlans.onceAskLink}
                </a>
              </p>
            </>
          )}
        </div>
      </div>

      <Vigila />

      <Pago seleccion={seleccion} alCerrar={() => setSeleccion(null)} />
    </section>
  );
}
