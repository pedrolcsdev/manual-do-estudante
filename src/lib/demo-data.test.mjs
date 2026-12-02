import assert from "node:assert/strict";
import test from "node:test";
import { accessibleSectors, blankSector, demoEmployee, initialDemo, oxygenExample, publishDraft, updateDemoNames } from "./demo-data.ts";

test("funcionário vê apenas o setor vinculado e admin vê todos", () => {
  const sectors = [oxygenExample, blankSector("biblioteca", "Biblioteca")];
  assert.deepEqual(accessibleSectors(sectors, demoEmployee).map(({ slug }) => slug), ["oxygen-hub"]);
  assert.deepEqual(accessibleSectors(sectors, "admin"), sectors);
});

test("publicar usa a versão salva e mantém alterações posteriores no rascunho", () => {
  const slug = oxygenExample.slug;
  const saved = { ...initialDemo, drafts: { [slug]: oxygenExample } };
  assert.equal(saved.published[slug], undefined);
  const published = publishDraft(saved, slug);
  const edited = { ...published, drafts: { [slug]: { ...oxygenExample, name: "Editado" } } };
  assert.equal(edited.published[slug].name, "Oxygeni Hub");
  assert.equal(publishDraft(edited, slug).published[slug].name, "Editado");
  assert.deepEqual(publishDraft({ ...saved, deleted: [slug] }, slug).published, {});
});


test("atualiza o nome publicado e a conta antiga sem perder o vínculo", () => {
  const slug = oxygenExample.slug;
  const oldSector = { ...oxygenExample, name: "Oxygen Hub" };
  const state = updateDemoNames({
    ...initialDemo,
    employees: [{ ...demoEmployee, email: "oxygen@manual.local", code: "OH001" }],
    published: { [slug]: oldSector },
  });
  assert.deepEqual(state.employees, [demoEmployee]);
  assert.equal(state.published[slug].name, "Oxygeni Hub");
});
