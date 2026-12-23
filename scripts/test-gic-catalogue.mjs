import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { transformWithEsbuild } from 'vite';
const source = await readFile('src/app/data/gicCatalogue.ts', 'utf8');
const code = await transformWithEsbuild(source, 'gicCatalogue.ts', { loader: 'ts', format: 'esm' });
const { parseGics, production, featuredGics, searchText, publicLogo, activityText, declaredProducts, PAGE_SIZE } = await import(`data:text/javascript;base64,${Buffer.from(code.code).toString('base64')}`);
assert.throws(() => parseGics({ data: [] }));
assert.deepEqual(parseGics([]), []);
assert.deepEqual(parseGics([null, {}, {id:'a',nom:' New GIC ',contact:'private'}, {id:'a',nom:'Duplicate'}]), [{id:'a',name:'New GIC'}]);
assert.equal(production(featuredGics[0]), 'pineapple');
assert.equal(production(featuredGics[1]), 'cassava');
assert.equal(production({id:'new',name:'Nature Exo'}), 'other', 'Do not attribute produce based on a duplicate name.');
assert.equal(searchText('MANIÓC'), 'manioc');
assert.equal(parseGics(Array.from({length:25},(_,n)=>({id:String(n),nom:`GIC ${n}`}))).length,25);
console.log('Catalogue checks passed: validation, deduplication, public fields only, empty response, growing lists, product mapping and search.');

assert.equal(PAGE_SIZE, 6);
assert.equal(publicLogo('javascript:alert(1)'), undefined);
assert.equal(publicLogo('https://example.com/logo.png'), undefined);
const logo = '/api/gics/logos/' + 'a'.repeat(64);
assert.equal(publicLogo(logo), 'https://si-tcha-backend-production.up.railway.app' + logo);
assert.equal(parseGics([{id:'real',nom:'GIC',activitesPrincipales:'Culture de maïs',logoURL:logo}])[0].activities, 'Culture de maïs');

assert.equal(publicLogo('http//:logo.png'), undefined);
assert.equal(publicLogo('https://example.com/logo.jpg'), undefined);
assert.equal(production({...featuredGics[0], activities:'Culture du maïs'}), 'other', 'Live database activities take precedence over editorial defaults.');
assert.equal(parseGics([{id:'real',nom:'GIC',activitesPrincipales:'Culture du maïs',logoURL:logo}])[0].image, 'https://si-tcha-backend-production.up.railway.app' + logo);

assert.deepEqual(declaredProducts({id:'g',name:'GIC',activities:'Culture et vente de manioc et de mais'}, 'fr'), ['Manioc','Maïs']);
assert.deepEqual(declaredProducts({id:'g',name:'GIC',activities:'Culture de la noix de kola, du bitter kola'}, 'en'), ['Bitter kola','Kola nuts']);
assert.deepEqual(declaredProducts({id:'g',name:'GIC'}, 'fr'), [], 'Never invent products when activities are unavailable.');

assert.equal(activityText({id:'a',name:'GIC',activities:"Culture de l'ananas"}, 'en'), 'Pineapple growing');
assert.equal(activityText({id:'a',name:'GIC',activities:'Culture et vente de manioc et de mais'}, 'en'), 'Growing and selling cassava and maize');
assert.equal(activityText({id:'a',name:'GIC',activities:'Culture et commercialisation de la noix de kola, du bitter kola'}, 'en'), 'Growing and selling kola nuts and bitter kola');
assert.equal(activityText({id:'a',name:'GIC',activities:'Activité nouvellement modifiée'}, 'en'), 'Activity details in English are being prepared for this group.');
assert.equal(activityText({id:'a',name:'GIC',activities:'Culture de tomate'}, 'fr'), 'Culture de tomate');
