import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { writeFile } from 'node:fs/promises';
import { oxygenExample } from '../src/lib/demo-data.ts';

const sectorFields = [['name','Nome do setor'],['description','Descrição do setor'],['building','Prédio'],['floor','Andar'],['reference','Ponto de referência'],['route','Como chegar (um passo por linha)'],['hours','Horário de funcionamento'],['phone','Telefone ou WhatsApp'],['email','E-mail'],['website','Site']];
const serviceFields = [['name','Nome do serviço'],['description','Descrição'],['mode','Tipo: local, online ou both'],['channel','Onde ou por qual canal resolver'],['steps','Passo a passo (um por linha)'],['requirements','O que levar'],['notes','Observações']];
async function generate(example) {
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const form = pdf.getForm();
  let page, y;
  function newPage(title) {
    page = pdf.addPage([595, 842]); y = 800;
    page.drawText(title, { x: 40, y, size: 18, font, color: rgb(0.05, 0.2, 0.4) }); y -= 24;
    page.drawText('Preencha os campos e salve o PDF antes de enviar.', { x: 40, y, size: 10, font }); y -= 25;
  }
  function add(key, label, value = '', multiline = false) {
    if (y < 105) newPage('Continuação');
    page.drawText(label, { x: 40, y, size: 10, font }); y -= 8;
    const height = multiline ? 50 : 24;
    const field = form.createTextField(key);
    if (multiline) field.enableMultiline();
    if (value) field.setText(value);
    field.addToPage(page, { x: 40, y: y - height, width: 515, height, font, borderWidth: 1, borderColor: rgb(.65,.7,.75) });
    y -= height + 20;
  }
  newPage(example ? 'Exemplo - Oxygeni Hub' : 'Modelo - informações do setor');
  for (const [key,label] of sectorFields) add(`sector.${key}`, label, example ? oxygenExample[key] : '', ['description','route'].includes(key));
  for (let i = 0; i < 5; i++) {
    newPage(`Serviço ${i + 1}`);
    for (const [key,label] of serviceFields) add(`service.${i}.${key}`, label, example ? oxygenExample.services[i]?.[key] || '' : '', ['description','steps','requirements','notes'].includes(key));
  }
  form.updateFieldAppearances(font);
  await writeFile(`public/documentos/${example ? 'exemplo-oxygeni-hub' : 'modelo-setor'}.pdf`, await pdf.save());
}
await generate(false); await generate(true);
