import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {loadCatalog} from '../dist/catalog-csv.js';
import {canonicalIngredient,ingredientSelection,ingredientChoices,matchesIngredientSelection} from '../dist/ingredient-options.js';
import {meetsIngredientRequirement} from '../dist/optimizer.js';
import {dictionaryForCatalog} from '../data/ingredient-dictionary.mjs';
import {ingredientGuideId} from '../dist/ingredient-guide-index.js';

const hydrophilicPolymer='ポリエチレングリコール・デシルテトラデセス-20・ヘキサメチレンジイソシアネート共重合体';
const ceracute='(メタクリル酸グリセリルアミドエチル/メタクリル酸ステアリル)コポリマー';
const polymerSolution='アクリルアミド・アクリル酸・塩化ジメチルジアリルアンモニウム共重合体液';
const carbamate='グリセリル-N-(2-メタクリロイルオキシエチル)カルバメート・メタクリル酸ステアリル共重合体';
const groups=[
  ['イソペンチルジオール',['イソプレングリコール','3-メチル-1,3-ブタンジオール','３－メチル－１、３－ブタンジオール']],
  ['ポリクオタニウム-39',[polymerSolution]],
  [hydrophilicPolymer,['(PEG-240/デシルテトラデセス-20/HDI)コポリマー','(ポリエチレングリコール-240/デシルテトラデセス-20/HDI)コポリマー']],
  [ceracute,[carbamate]],
];
const catalogs=await Promise.all(['../catalog/','../catalog-men/'].map(folder=>loadCatalog(url=>readFile(url,'utf8'),folder)));
const products=catalogs.flatMap(c=>c.products);

test('confirmed chemical and label names deduplicate choices and migrate saved names in both directions',()=>{
  for(const [name,oldNames] of groups){
    assert.deepEqual(ingredientChoices([{ingredients:[name,...oldNames]}]),['none',name]);
    for(const oldName of oldNames){
      assert.equal(ingredientSelection(oldName),name,oldName);
      for(const [actual,selected] of [[oldName,name],[name,oldName]]){
        assert(matchesIngredientSelection(actual,selected),actual);
        assert(meetsIngredientRequirement([{ingredients:[actual]}],{ingredient:selected,ingredientMode:'required'}));
      }
    }
  }
  assert.equal(canonicalIngredient('3-メチル-1,3-ブタンジオール'),'イソペンチルジオール');
  assert.equal(canonicalIngredient(polymerSolution),polymerSolution,'a solution is a selection family, not the identical pure substance');
});

test('nearby diols, different polymer structures and carrier solvents remain distinct',()=>{
  const pairs=[
    ['イソペンチルジオール','ペンチレングリコール'],
    ['イソペンチルジオール','プロパンジオール'],
    ['イソペンチルジオール','プロピレングリコール'],
    ['イソペンチルジオール','2-メチル-1,3-プロパンジオール'],
    ['ポリクオタニウム-39','ポリクオタニウム-7'],
    ['ポリクオタニウム-39','ポリクオタニウム-51'],
    ['ポリクオタニウム-39','アクリレーツコポリマー'],
    [polymerSolution,'水'],
    [hydrophilicPolymer,'ポリエチレングリコール'],
    [hydrophilicPolymer,'(PEG-150/デシルテトラデセス-20/HDI)コポリマー'],
    [hydrophilicPolymer,'(PEG-240/デシルテトラデセス-10/HDI)コポリマー'],
    [hydrophilicPolymer,'ポリオキシエチレンデシルテトラデシルエーテル・ヘキサメチレンジイソシアネート・ポリエチレングリコール11000共重合体'],
    [ceracute,'セラミド'],
    [ceracute,'ポリクオタニウム-51'],
    [ceracute,'メタクリル酸ステアリル'],
    [ceracute,'グリセリン'],
    [ceracute,'BG'],
    ['ポリオキシエチレン・メチルポリシロキサン共重合体','PEG-12ジメチコン'],
  ];
  for(const [a,b] of pairs){
    assert.notEqual(ingredientSelection(a),ingredientSelection(b),a);
    for(const [actual,selected] of [[a,b],[b,a]]){
      assert(!matchesIngredientSelection(actual,selected),actual);
      assert(!meetsIngredientRequirement([{ingredients:[actual]}],{ingredient:selected,ingredientMode:'required'}),actual);
    }
  }
});

test('both catalogs match merged choices to the actual recorded manufacturer ingredients',()=>{
  const original=JSON.stringify(products);
  for(const {products:catalog} of catalogs){
    const choices=ingredientChoices(catalog);
    for(const [name,oldNames] of groups){
      const matching=catalog.filter(p=>p.ingredients.some(raw=>ingredientSelection(raw)===name));
      if(!matching.length){assert(!choices.includes(name));continue;}
      assert(choices.includes(name));
      for(const selected of [name,...oldNames]){
        assert(matching.some(p=>meetsIngredientRequirement([p],{ingredient:selected,ingredientMode:'required'})),selected);
      }
      assert(!oldNames.some(n=>choices.includes(n)),name);
    }
  }
  assert.equal(JSON.stringify(products),original,'selection checks must not modify the catalog or scores');
});

test('old displayed names keep their guide bookmarks and the primary naming evidence',async()=>{
  const entries=dictionaryForCatalog(products);
  const html=await readFile(new URL('../dist/ingredients.html',import.meta.url),'utf8');
  const sources=[
    'https://isoprene.kuraray.com/ja/products/ipg/',
    'https://www.toho-chem.co.jp/products/industry/6/detail/104',
    'https://patents.google.com/patent/JP2022086863A/en',
    'https://www.nof.co.jp/contents/cosmeticlounge/pdf/20230701.pdf',
  ];
  for(const [i,[name,oldNames]] of groups.entries()){
    const entry=entries.find(e=>e.name===name);
    assert(entry,name);assert.notEqual(entry.use,'用途の確認中',name);
    assert(entry.note,name);assert(entry.refs.some(ref=>ref.url===sources[i]),name);
    const card=html.slice(html.indexOf(`<article class="panel ingredient-card" id="${entry.id}"`)).split('</article>')[0];
    for(const oldName of oldNames.filter(n=>!/[０-９]/.test(n))){
      const oldId='ingredient-'+createHash('sha256').update(oldName).digest('hex').slice(0,12);
      assert(card.includes(`id="${oldId}"`),oldName);
      assert(card.includes(oldName),oldName);
      assert.equal(ingredientGuideId(oldName),entry.id,oldName);
    }
  }
});

test('selection names from every recorded ingredient stay stable after loading saved settings again',()=>{
  const names=new Set(products.flatMap(p=>p.ingredients));
  for(const raw of names){
    const selected=ingredientSelection(raw);
    assert.equal(ingredientSelection(selected),selected,raw);
  }
});
