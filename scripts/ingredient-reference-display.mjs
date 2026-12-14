// Display-only consolidation: never change the source dictionary or share groups across cards.
// Individually reviewed labels for non-standard overlaps in the 2026-12-14 audit.
const custom=[
  [
    [
      "有効成分GABOBの表示（花王 キュレル）",
      "配合例：キュレル 潤浸保湿 角層深部バリア美容液"
    ],
    "有効成分GABOBの表示・配合例：キュレル 潤浸保湿 角層深部バリア美容液（花王）"
  ],
  [
    [
      "整肌成分の表示（ロート製薬 ブルーミオ）",
      "配合例：ブルーミオ ブルーミオ ディープブーストセラム"
    ],
    "整肌成分の表示・配合例：ブルーミオ ディープブーストセラム（ロート製薬）"
  ],
  [
    [
      "配合例（花王 キュレル皮脂トラブルケア）",
      "配合例：キュレル 皮脂トラブルケア 化粧水"
    ],
    "配合例：キュレル 皮脂トラブルケア 化粧水（花王）"
  ],
  [
    [
      "クレイ・炭の配合例（花王 ニベア）",
      "配合例：ニベア 2WAY美容洗顔 ニキビ予防"
    ],
    "クレイ・炭の配合例：ニベア 2WAY美容洗顔 ニキビ予防（花王）"
  ],
  [
    [
      "炭酸泡の製品説明（花王 SOFINA iP）",
      "配合例：ソフィーナ iP ベースケア セラム〈土台美容液〉"
    ],
    "炭酸泡の製品説明・配合例：ソフィーナ iP ベースケア セラム〈土台美容液〉（花王）"
  ],
  [
    [
      "花王・キュレル皮脂トラブルケア 保湿ジェルの配合成分",
      "配合成分の表示を確認する",
      "配合例：キュレル 皮脂トラブルケア 保湿ジェル"
    ],
    "配合例・成分表示：キュレル 皮脂トラブルケア 保湿ジェル（花王）"
  ],
  [
    [
      "保湿成分の配合例（資生堂 エリクシール）",
      "配合例：エリクシール ザ セラム aa"
    ],
    "保湿成分の配合例：エリクシール ザ セラム aa（資生堂）"
  ],
  [
    [
      "花王ケミカル・レオドールTW-S120V",
      "花王 レオドールTW-S120V"
    ],
    "原料情報：レオドールTW-S120V（花王ケミカル）"
  ],
  [
    [
      "雪肌精・ブライトニング エッセンス ローションの表示",
      "配合成分の表示を確認する",
      "配合例：雪肌精 薬用雪肌精 ブライトニング エッセンス ローション"
    ],
    "配合例・成分表示：薬用雪肌精 ブライトニング エッセンス ローション"
  ],
  [
    [
      "No.7-Aの保湿成分表示（コーセー）",
      "配合例：ONE BY KOSÉ ONE BY KOSÉ ザ リンクレス ローション"
    ],
    "No.7-Aの保湿成分表示・配合例：ONE BY KOSÉ ザ リンクレス ローション（コーセー）"
  ]
];
const genericLabel="配合成分の表示を確認する";
function mergeLabel(labels){
  labels=[...new Set(labels)];
  if(labels.length===1)return labels[0];
  const approved=custom.find(([original])=>original.length===labels.length&&original.every(label=>labels.includes(label)));
  if(approved)return approved[1];
  if(labels.includes(genericLabel)&&labels.some(label=>label.startsWith('配合例：'))){
    return labels.filter(label=>label!==genericLabel).map(label=>label.startsWith('配合例：')?label.replace(/^配合例：/,'配合例・成分表示：'):label).join('／');
  }
  return labels.join('／');
}
function mergeReferenceRows(rows){
  // Groups are local to one card. Exact URLs only; retain query strings and fragments.
  const groups=[];
  for(const [index,row] of rows.entries()){
    const urls=new Set(row.links.map(link=>link.url));
    const matched=groups.filter(group=>group.some(i=>rows[i].links.some(link=>urls.has(link.url))));
    if(!matched.length){groups.push([index]);continue;}
    matched[0].push(index);
    for(const group of matched.slice(1)){
      matched[0].push(...group);
      groups.splice(groups.indexOf(group),1);
    }
    matched[0].sort((a,b)=>a-b);
  }
  return groups.map(group=>{
    const members=group.map(i=>rows[i]);
    const links=new Map();
    for(const row of members)for(const link of row.links){
      if(!links.has(link.url)||links.get(link.url).label==='出典を開く'&&link.label!=='出典を開く')links.set(link.url,link);
    }
    return {label:mergeLabel(members.map(row=>row.label)),titles:[...new Set(members.flatMap(row=>row.titles))],links:[...links.values()]};
  });
}
function escapeHtml(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderReferenceRows(rows){
  return rows.map(row=>`<li><strong>${escapeHtml(row.label)}</strong>${row.titles.map(title=>`<cite lang="en">${escapeHtml(title)}</cite>`).join('')}<div class="reference-links">${row.links.map(({label,url})=>`<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} <span aria-hidden="true">↗</span></a>`).join('')}</div></li>`).join('\n');
}
function references(refs){
  const rows=refs.map(source=>({label:source.label,titles:source.title?[source.title]:[],links:[
    ...(source.url?[{label:'出典を開く',url:source.url}]:[]),
    ...(source.pmid?[{label:`PMID: ${source.pmid}`,url:`https://pubmed.ncbi.nlm.nih.gov/${source.pmid}/`}]:[]),
    ...(source.doi?[{label:`DOI: ${source.doi}`,url:`https://doi.org/${source.doi}`}]:[])
  ]}));
  return renderReferenceRows(mergeReferenceRows(rows));
}
export {references,mergeReferenceRows};
