import test from "node:test";
import assert from "node:assert/strict";
import { rooms } from "../content/rooms.ts";

test("salas de exemplo incluem os intervalos e espaços do Oxygeni Hub", () => {
  assert.equal(new Set(rooms.map(({ name }) => name)).size, rooms.length);
  for (const number of [101, 110, 201, 210, 301, 310])
    assert.ok(rooms.some(({ name }) => name === `Sala ${number}`));
  assert.equal(rooms.filter(({ name }) => name.startsWith("Laboratório de tecnologia ")).length, 8);
  assert.ok(rooms.some(({ name, oxygen }) => name === "Sala Incode" && oxygen));
});

test("salas numeradas têm o prédio de exemplo correspondente", () => {
  for (const [number, building] of [[101, "CEUMA I"], [201, "CEUMA II"], [301, "CEUMA III"]]) {
    assert.equal(rooms.find(({ name }) => name === `Sala ${number}`)?.location, building);
  }
});
