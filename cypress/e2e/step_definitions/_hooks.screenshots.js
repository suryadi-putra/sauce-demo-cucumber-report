import { Before, AfterStep } from "@badeball/cypress-cucumber-preprocessor";

const slug = (s) => (s || "x").toLowerCase().replace(/[^\w-]+/g, "_").slice(0, 80);

let scenarioSlug = "scenario";
let stepNo = 0;

Before(({ pickle }) => {
  scenarioSlug = slug(pickle?.name);
  stepNo = 0;

  // standar ukuran + matikan animasi untuk hasil stabil
  cy.viewport(Cypress.env("vw") || 1366, Cypress.env("vh") || 768);
  cy.document().then((doc) => {
    const style = doc.createElement("style");
    style.setAttribute("data-freeze", "");
    style.innerHTML = `*,*::before,*::after{transition:none!important;animation:none!important}`;
    doc.head.appendChild(style);
  });
});

// aktif kalau: --env ss=all  ATAU  scenario ditag @ss
const shouldCapture = (pickle) =>
  Cypress.env("ss") === "all" || (pickle?.tags || []).some((t) => t.name === "@ss");

AfterStep(({ pickle, pickleStep, result }) => {
  if (!shouldCapture(pickle)) return;

  stepNo += 1;
  const idx    = String(stepNo).padStart(2, "0");
  const step   = slug(pickleStep?.text);
  const status = (result?.status || "UNK").toUpperCase();

  const capture = Cypress.env("cap") || "viewport";      // viewport | runner | fullPage
  const blackout = (Cypress.env("blackout") || "")       // sembunyikan elemen sensitif
                    .split(",").filter(Boolean);         // contoh: blackout=#password,[data-secret]

  cy.screenshot(`${scenarioSlug}__${idx}__${step}__${status}`, {
    capture,
    blackout
  });
});
