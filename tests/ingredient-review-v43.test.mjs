import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {loadCatalog} from '../dist/catalog-csv.js';
import {reconcileCatalogState} from '../dist/catalog-data.js';
import {ingredientChoices,ingredientSelection,ingredientSelections,matchesIngredientSelection} from '../dist/ingredient-options.js';
import {meetsIngredientRequirement} from '../dist/optimizer.js';
import {dictionaryForCatalog} from '../data/ingredient-dictionary.mjs';
import {ingredientGuideId} from '../dist/ingredient-guide-index.js';

const catalogs=await Promise.all(['../catalog/','../catalog-men/'].map(folder=>loadCatalog(url=>readFile(url,'utf8'),folder)));
const products=catalogs.flatMap(c=>c.products);
const byJan=new Map(products.map(p=>[p.jan,p]));
const guide=new Map(dictionaryForCatalog(products).map(entry=>[entry.name,entry]));
const gt700='ポリエチレングリコール・デシルテトラデセス-20・ヘキサメチレンジイソシアネート共重合体';
const pq52='N,N-ジメチルアミノエチルメタクリル酸ジエチル硫酸塩・N,N-ジメチルアクリルアミド・ジメタクリル酸ポリエチレングリコール共重合体/PEG混合物';
const correspondences=[
  ['トリオクタン酸グリセリル','トリエチルヘキサン酸グリセリル','4987241157587'],
  ['オクタン酸セチル','エチルヘキサン酸セチル','4987072099735'],
  ['テトラオクタン酸ペンタエリスリット','テトラエチルヘキサン酸ペンタエリスリチル','4987072042991'],
  ['イソステアリルペンタエリスリルグリセリルエーテル','イソステアリルグリセリルペンタエリスリチル','4901301346995'],
  ['ポリオキシエチレンデシルテトラデシルエーテル・ヘキサメチレンジイソシアネート・ポリエチレングリコール11000共重合体',gt700,'4909978204921'],
  ['アクリル酸アルキル共重合体エマルション-1','アクリレーツコポリマー','4901301408396'],
  ['アクリル酸アルキルコポリマー','アクリレーツコポリマー','4901301267085'],
  ['ポリ(オキシエチレン・オキシプロピレン)メチルポリシロキサン共重合体','ポリオキシエチレン・ポリオキシプロピレンジメチコン共重合体','4901872064557'],
  ['メロスリアエキスHC','メロスリアエキス','4971710597172'],
  ['サッカロミセス/ハトムギ種子発酵液','ハトムギ発酵液','4971710283044'],
  ['ハクガイシ水解エキス','加水分解シロガラシ種子エキス','4987241169696'],
  ['ブナエキス','ヨーロッパブナ芽エキス','4901872522538'],
  ['水溶性ショウキョウエキス(K)','ショウガエキス','4901301472762'],
  ['ブリエラスチン','加水分解エラスチン','4971710613278'],
  ['ソルビトール発酵多糖液','ビオサッカリドガム-1','4987241169702'],
  ['セチルリン酸カリウム','リン酸セチル','4964259126767'],
  ['エデト塩酸','エデト酸','4987241171484'],
  ['安息香酸塩','安息香酸','4987241157549'],
];
function assertLegacyLink(former,current){
  const {id,legacyIds}=guide.get(current);
  const oldId='ingredient-'+createHash('sha256').update(former).digest('hex').slice(0,12);
  assert(legacyIds.includes(oldId),former);
  assert.equal(ingredientGuideId(former),id,former);
}

test('reviewed names match catalog JANs and restore former selections and guide links',()=>{
  const choices=ingredientChoices(products);
  for(const [former,current,jan] of correspondences){
    assert.equal(ingredientSelection(former),current);
    assert.equal(reconcileCatalogState({ingredient:former},[byJan.get(jan)]).ingredient,current,former);
    assert(meetsIngredientRequirement([byJan.get(jan)],{ingredient:current,ingredientMode:'required'}),jan);
    assert(choices.includes(current)&&!choices.includes(former),former);
    assertLegacyLink(former,current);
  }
});

test('the two premixes and the missing delimiter produce exactly the printed constituents',()=>{
  const cases=[
    [pq52,['ポリクオタニウム-52','ポリエチレングリコール'],['4901301334527','4901301281715']],
    ['オリーブ油脂肪酸セトステアリル・オリーブ油脂肪酸ソルビット混合物',['オリーブ油脂肪酸セテアリル','オリーブ油脂肪酸ソルビット'],['4987241171484','4987241145485']],
    ['カルボマー(C、13、14)イソパラフィン',['カルボマー','(C13,14)イソパラフィン'],['4987241174560']],
  ];
  for(const [raw,parts,jans] of cases){
    const containing=products.filter(p=>p.ingredients.some(v=>v.normalize('NFKC')===raw));
    assert.deepEqual(containing.map(p=>p.jan).sort(),[...jans].sort());
    assert.deepEqual(ingredientSelections(raw),parts);
    for(const p of containing)for(const part of parts)
      assert(meetsIngredientRequirement([p],{ingredient:part,ingredientMode:'required'}),p.jan+part);
    assertLegacyLink(raw,parts[0]);
  }
  assert.equal(ingredientSelection('アクリル酸アルキル共重合体エマルション（１）'),'アクリレーツコポリマー');
  assert.equal(ingredientSelection('ハクガイシ加水分解エキス'),'加水分解シロガラシ種子エキス');
  assert.equal(ingredientSelection('オリーブ油脂肪酸セトステアリル'),'オリーブ油脂肪酸セテアリル');
  const oldDisplay=pq52.replace('/PEG','/ポリエチレングリコール');
  assertLegacyLink(oldDisplay,'ポリクオタニウム-52');
  assert.equal(reconcileCatalogState({ingredient:oldDisplay},products).ingredient,'ポリクオタニウム-52');
});

test('chemical structure, plant species, processing and uncertain product grades keep separate matches',()=>{
  const pairs=[
    ['オクタン酸セチル','カプリル酸セチル'],
    ['トリオクタン酸グリセリル','トリカプリリン'],
    ['テトラオクタン酸ペンタエリスリット','テトラ(カプリル/カプリン酸)ペンタエリスリチル'],
    ['イソステアリルペンタエリスリルグリセリルエーテル','イソステアリルグリセリル'],
    ['ハトムギ発酵液','ハトムギエキス'],['ハトムギ発酵液','乳酸桿菌/加水分解ハトムギ胚/胚乳発酵液'],
    ['ブナエキス','ブナ葉エキス'],['ハクガイシ水解エキス','シロガラシ種子油'],
    ['ソルビトール発酵多糖液','ソルビトール'],['サイコエキスBS','ミシマサイコ根エキス'],
    ['アロエエキス(2)','アロエベラ葉エキス'],['シナノキエキス','フユボダイジュ花エキス'],
    ['ポリアクリル酸アルキル','ポリメタクリル酸メチル'],['アクリル酸アルキルコポリマー','(アクリレーツ/アクリル酸アルキル(C10-30))クロスポリマー'],
    ['ポリクオタニウム-52','ポリクオタニウム-51'],[pq52,'水'],
    ['オリーブ油脂肪酸セトステアリル・オリーブ油脂肪酸ソルビット混合物','オリーブ油脂肪酸ソルビタン'],
    ['セチルリン酸カリウム','ポリオキシエチレンセチルエーテルリン酸'],['安息香酸塩','パラベン'],
  ];
  for(const [a,b] of pairs){
    assert(!matchesIngredientSelection(a,b),a+' / '+b);
    assert(!matchesIngredientSelection(b,a),b+' / '+a);
  }
});
