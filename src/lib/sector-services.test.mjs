import test from "node:test";
import assert from "node:assert/strict";
import { getSectorServices } from "./sector-services.ts";
import { services } from "../content/services.ts";

test("encontra os serviços da biblioteca sem incluir outros setores", () => {
  const topics = getSectorServices({ slug: "biblioteca", name: "Biblioteca" }, services);
  assert.ok(topics.length >= 3);
  assert.ok(topics.some(({ slug }) => slug === "livros-biblioteca"));
  assert.ok(topics.every(({ sector }) => sector?.toLowerCase().includes("biblioteca")));
});

test("serviços apontam para os setores correspondentes", () => {
  const matricula = services.find(({ slug }) => slug === "matricula-ingresso");
  const livro = services.find(({ slug }) => slug === "sala-estudo");
  assert.equal(getSectorServices({ slug: "central-matricula", name: "Central de Matrícula" }, [matricula]).length, 1);
  assert.equal(getSectorServices({ slug: "biblioteca", name: "Biblioteca" }, [livro]).length, 1);
  assert.equal(getSectorServices({ slug: "biblioteca", name: "Biblioteca" }, [matricula]).length, 0);
});
