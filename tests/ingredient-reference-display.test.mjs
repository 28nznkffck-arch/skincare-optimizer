import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {references} from '../scripts/ingredient-reference-display.mjs';

test('同一カードの配合表示と配合例を統合し、別URLは残す',()=>{
  const url='https://example.org/product?a=1&b=2';
  const refs=[{label:'配合成分の表示を確認する',url},{label:'個別資料',url:'https://example.org/product?a=2&b=2'},{label:'配合例：商品A',url}];
  const html=references(refs);
  assert.match(html,/配合例・成分表示：商品A/);
  assert.equal((html.match(/href=/g)||[]).length,2);
  assert.ok(html.includes('a=1&amp;b=2'));
  assert.ok(html.includes('a=2&amp;b=2'));
  assert.equal(refs.length,3);
  assert.match(references([{label:'別カードの出典',url}]),/別カードの出典/);
});

test('出典の役割、論文題名、PMID・DOIを保持し、同一URLだけを統合',()=>{
  const url='https://example.org/article#page=1';
  const html=references([{label:'個別資料',title:'Title A',url,pmid:'123'},{label:'配合例：商品B',title:'Title B',url,doi:'10.1234/example'},{label:'別ページ',url:'https://example.org/article#page=2'}]);
  assert.match(html,/個別資料／配合例：商品B/);
  for(const term of ['Title A','Title B','PMID: 123','DOI: 10.1234/example','#page=1','#page=2'])assert.ok(html.includes(term));
  assert.equal((html.match(/href=/g)||[]).length,4);
});

test('ポリソルベート60の同一原料情報を統合する',()=>{
  const url='https://chemical.kao.com/ja/products/B0008738_ja/';
  const html=references([{label:'花王ケミカル・レオドールTW-S120V',url},{label:'花王 レオドールTW-S120V',url}]);
  assert.match(html,/原料情報：レオドールTW-S120V（花王ケミカル）/);
  assert.equal((html.match(/href=/g)||[]).length,1);
});

test('生成カードごとに出典URLが一意である',async()=>{
  const html=await readFile(new URL('../dist/ingredients.html',import.meta.url),'utf8');
  const cards=[...html.matchAll(/<article class="panel ingredient-card" id="([^"]+)"[^>]*>[\s\S]*?<\/article>/g)];
  assert.ok(cards.length>0);
  for(const [,id,card] of cards){
    const list=card.match(/<ol class="guide-references">([\s\S]*?)<\/ol>/)?.[1]||'';
    const urls=[...list.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(new Set(urls).size,urls.length,id);
  }
});
