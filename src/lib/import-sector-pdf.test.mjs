import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { PDFDocument } from 'pdf-lib';
import { readSectorPdf } from './import-sector-pdf.ts';
import { blankSector } from './demo-data.ts';

const current = blankSector('teste', 'Anterior');
const load = (name) => readFile(`public/documentos/${name}.pdf`);
test('importa campos e serviços do exemplo sem alterar identificação interna', async () => {
  const result = await readSectorPdf(await load('exemplo-oxygeni-hub'), current);
  assert.equal(result.slug, 'teste');
  assert.equal(result.name, 'Oxygeni Hub');
  assert.equal(result.services.length, 2);
  assert.equal(result.services[1].mode, 'online');
});
test('recusa modelo vazio e tipos de serviço inválidos', async () => {
  const bytes = await load('modelo-setor');
  await assert.rejects(readSectorPdf(bytes, current), /nome do setor/);
  const pdf = await PDFDocument.load(bytes);
  pdf.getForm().getTextField('sector.name').setText('Setor');
  pdf.getForm().getTextField('service.0.name').setText('Serviço');
  pdf.getForm().getTextField('service.0.mode').setText('inválido');
  await assert.rejects(readSectorPdf(await pdf.save(), current), /Tipo inválido/);
});
