import {createHash} from 'node:crypto';
import {guides} from './ingredient-guide.mjs';
import {canonicalIngredient,ingredientSelection,ingredientSelections,compareIngredients,ingredientReading,INGREDIENT_DISPLAY_NAMES} from '../dist/ingredient-options.js';

// ページは肌悩みや原料の機能群で分けず、選択欄と同じ成分名を見出しにする。
// 既存の研究・一次資料は、その研究が対象とする種類を明示して引き継ぐ。
const uses={
  'tea-tree-oil':['整肌','メンズアクネバリアで肌を整えるために配合されている成分です。薬用有効成分ではなく、この成分の配合だけでニキビ予防の効能を判断しません。'],
  allantoin:['肌荒れ防止','肌荒れを防ぐために使われる成分です。薬用製品では有効成分として配合されます。'],
  glycyrrhizate:['肌荒れ・ニキビの予防','甘草に関連する肌荒れ防止成分です。薬用製品では有効成分として、化粧品では肌を整える目的でも配合されます。'],
  glycyrrhetinate:['肌荒れ防止・整肌','油性の処方にも使われる、甘草に関連する肌荒れ防止成分です。グリチルリチン酸ジカリウムとは別の成分です。'],
  'other-soothing':['整肌','肌をすこやかに整える目的で配合される成分です。薬用有効成分かどうかは商品ごとの表示で確認します。'],
  niacinamide:['保湿・整肌／薬用ではシワ改善・美白','ビタミンB3の一種です。肌を整える成分として使われ、薬用ではシワ改善や、メラニンの生成を抑えてシミ・そばかすを防ぐ有効成分として配合する製品があります。'],
  retinol:['整肌／薬用ではシワ改善','ビタミンAの一種です。肌を整えるケアに使われ、シワ改善の薬用有効成分として配合する製品もあります。'],
  tranexamic:['シミ予防・肌荒れ防止（薬用）','薬用製品で、メラニンの生成を抑えるシミ予防や肌荒れ防止に使われます。どの効能を表示するかは商品によって異なります。'],
  'vitamin-c':['整肌／薬用ではシミ予防','ビタミンCそのものや、その誘導体です。肌を整えるために配合され、薬用美白の有効成分として使う種類もあります。'],
  'vitamin-c-derivatives':['整肌・保湿／薬用ではシミ予防','ビタミンCの構造を変えて安定性や水・油へのなじみを工夫した成分です。種類によって性質や薬用での用途は異なります。'],
  arbutin:['シミ・そばかす予防（薬用美白）','メラニン生成に関わる酵素チロシナーゼの働きを抑える、美白有効成分のひとつです。'],
  'kojic-acid':['シミ・そばかす予防（薬用美白）','麹菌がつくる物質として知られ、メラニンの生成を抑える美白有効成分として使われます。'],
  'four-msk':['シミ・そばかす予防（薬用美白）','4MSKとも呼ばれる、資生堂が開発した美白有効成分です。メラニンの生成を抑え、シミ・そばかすを防ぐために使われます。'],
  chamomila:['シミ・そばかす予防（薬用美白）','カモミール由来の美白有効成分です。メラニンをつくる指令に関わる仕組みに着目して使われます。一般的なカミツレエキスとは区別します。'],
  placenta:['保湿／薬用ではシミ予防','胎盤から得られるエキスです。保湿目的や、薬用の美白有効成分として配合する製品があります。'],
  ceramide:['保湿・角層のバリアを補う','肌の角層にあるセラミドの働きを補い、うるおいを保つための成分です。セラミドそのものと、その働きに似せた疑似セラミドなどがあります。'],
  'ceramide-types':['保湿・角層のバリアを補う','角層のうるおいを保つ目的で配合される脂質です。構造や原料の種類によって、表示名が異なります。'],
  hyaluronate:['保湿','水分を抱え込み、肌にうるおいを与えるために配合される成分です。分子の大きさや加工方法によって、粘度や肌へのなじみが変わります。'],
  'hyaluronate-derivatives':['保湿','ヒアルロン酸を加工した保湿成分です。アセチル化・加水分解・架橋などの種類があり、感触や水分の保ち方に違いがあります。'],
  heparinoid:['保湿','水分を保つ性質をもつ成分です。医薬品と薬用化粧品の両方に使われますが、製品区分・濃度・効能は商品ごとに異なります。'],
  glycerin:['保湿','肌の水分を保つための、基本的な保湿成分です。化粧水・乳液・クリームなど、幅広い製品に使われます。'],
  humectants:['保湿・感触調整','水になじむ保湿成分です。うるおいを補ったり、製品ののびやなじみを調整したりするために配合されます。'],
  'amino-moisturizers':['保湿・整肌','アミノ酸や、その関連成分です。角層の水分を保つなど、肌をすこやかに整える目的で配合されます。'],
  'collagen-proteins':['保湿・皮膜形成','タンパク質や、その一部を分解・加工した保湿原料です。肌表面のうるおいとなめらかさを保つために使われます。'],
  polymers:['保湿・皮膜形成','水分を保つ、肌表面に膜をつくるなどの役割をもつ高分子の原料です。処方によって、とろみやなじみの調整にも関わります。'],
  peptides:['整肌・保湿','アミノ酸がいくつか結び付いた成分です。ハリやうるおいをうたう製品で、肌をなめらかに整える目的などに使われます。'],
  glycylglycine:['整肌','グリシンが2つ結び付いたジペプチドです。毛穴周辺の肌をなめらかに整える目的に着目して使われます。'],
  ricepower:['保湿など（番号によって異なる）','米を発酵させてつくる原料です。番号ごとに用途が異なります。'],
  squalane:['油分を補う・肌をやわらかくする','油分を補い、肌をやわらかくなめらかに保つエモリエント成分です。植物性・シュガースクワランなど、由来を示す呼び方もあります。'],
  petrolatum:['水分の蒸散を抑える・肌の保護','肌表面に油性の膜をつくり、うるおいが逃げにくい状態を支える成分です。水分を抱える保湿成分とは役割が異なります。'],
  'plant-oils':['油分を補う・感触調整','油分を補って肌をやわらかく保ち、クリームなどの質感を整えるために使われます。'],
  'emollient-oils':['油分を補う・感触調整・クレンジングの基剤','油性の成分です。乳液などのなめらかさやのびを調整したり、クレンジングでメイクをなじませたりするために使われます。'],
  silicones:['なめらかさ・のびの調整','シリコーン系の油性成分です。肌へのすべりをよくし、べたつきやのびなどの使用感を整えます。'],
  'vitamin-e':['整肌・成分の酸化防止','ビタミンEや、その誘導体です。肌を整える目的のほか、製品中の油性成分などの酸化を防ぐために使われる種類もあります。'],
  'other-vitamins':['保湿・整肌','ビタミンBに関連する成分で、肌を整える処方に使われます。'],
  'coenzyme-q10':['整肌','コエンザイムQ10の成分名です。ユビキノン・ユビデカレノンという表示があり、肌を整える化粧品に配合されます。'],
  'titanium-dioxide':['着色・製品の見た目の調整','白色の粉体で、化粧品の色や不透明さを調整するためなどに使われます。製品ごとの配合目的を確認して扱います。'],
  'botanical-extracts':['保湿・整肌','植物などから得られる保湿・整肌原料です。うるおいを補い、肌をすこやかに整える目的などで使われます。抽出部位や方法によって原料の性質は異なります。'],
  ferments:['保湿・整肌','発酵や酵母に由来する原料です。肌のうるおいを保ち、肌を整える目的で配合されます。菌・原料・製法によって含まれるものは異なります。'],
  'amino-cleansers':['洗浄','水と油の境界で働く界面活性剤です。汚れや皮脂を水で洗い流しやすくするために配合されます。'],
  soap:['洗浄・処方の質感調整','石けん成分や、その原料になる脂肪酸です。洗顔の泡・洗浄に使うほか、種類や処方によってクリームの質感を整える用途もあります。'],
  emulsifiers:['乳化・可溶化','水と油をなじませ、乳液やクレンジングなどの処方を支える成分です。製品によって洗浄や使用感の調整にも使われます。'],
  enzymes:['洗浄を助ける','汚れの分解を助ける酵素です。洗顔料で、古い角質や皮脂に由来する汚れを落とす目的に使われます。'],
  powders:['吸着・感触調整など','粉体の原料です。皮脂や汚れを吸着する、さらっとした感触を出すなど、製品に応じた目的で配合されます。'],
  'zinc-calamine':['粉体・感触調整','粉体の原料です。肌をさらさらに整える処方などに使われます。配合だけで薬用の効能や日焼け止め性能が決まるわけではありません。'],
  'salicylic-acid':['ニキビ予防（薬用）','薬用のニキビ予防製品などで、殺菌を目的に使われる成分です。商品の有効成分と効能表示を確認します。'],
  'acids-ph':['pH調整など','製品のpHや使用感などを整えるために使われます。成分名だけでは、配合量やピーリング作用の有無は分かりません。'],
  solvents:['溶剤・使用感や品質の調整','ほかの成分を溶かす、軽い使い心地にするなど、製品の処方を支えるために使われます。'],
  'cooling-oils':['清涼感・香り','清涼感や香りなどの使用感をつくるために配合される成分です。'],
  'water-gases':['製品の基剤など','製品の水性の基剤や、泡・噴射などを支えるために使われます。'],
};

// 共通の原料群の説明だけでは分かりにくいものは、成分ごとに用途を書く。
const specific={
  "ダイマージリノール酸(フィトステリル/イソステアリル/セチル/ステアリル/ベヘニル)":{"use":"油性基剤・つや","summary":"リノール酸を二つ結合させたダイマージリノール酸と、植物ステロールや名前に挙がっている脂肪族アルコールを組み合わせたエステル油です。ペースト状の油性基剤として、製品につやを与え、肌をなめらかに保つ目的で使われます。","refs":[{"label":"日本精化：Plandool-S（原料の同定と用途）","url":"https://nipponseika-cosme.com/products/plandool-s"}]},
  "トリポリヒドロキシステアリン酸ジペンタエリスリチル":{"use":"皮膜形成・顔料分散","summary":"ジペンタエリスリトールと、ヒドロキシステアリン酸がつながった鎖を組み合わせた油性成分です。化粧品では顔料を油に均一に広げたり、塗ったところに水に落ちにくい膜を作ったりする用途に使われます。","refs":[{"label":"日清オイリオ：サラコスWO-6","url":"https://finechemical-cosmetics.nisshin-oillio.com/product/detail/422/"}]},
  "ヘキサヒドロキシステアリン酸ジペンタエリスリチル":{"use":"油性基剤・感触調整","summary":"ジペンタエリスリトールにヒドロキシステアリン酸を結びつけたペースト状の油剤です。別の油性成分と混ぜたとき、製品に厚みのある手触りを持たせるために用いられます。","refs":[{"label":"日清オイリオ：コスモール168M","url":"https://finechemical-cosmetics.nisshin-oillio.com/product/detail/429/"}]},
  "ヘキサ(ヒドロキシステアリン酸/ステアリン酸/ロジン酸)ジペンタエリスリチル":{"use":"油性基剤・つや","summary":"ジペンタエリスリトールにヒドロキシステアリン酸、ステアリン酸、ロジン酸を結びつけたペースト状の油剤です。リップなどの油性の基剤として、つやや光沢を調整するために用いられます。","refs":[{"label":"日清オイリオ：コスモール168ARV","url":"https://finechemical-cosmetics.nisshin-oillio.com/product/detail/427/"}]},
  "ジペンタエリトリット脂肪酸エステル(1)":{"use":"油性基剤・つや","summary":"医薬部外品の原料規格では、ジペンタエリトリットにヒドロキシステアリン酸、ステアリン酸、ロジン酸を主に結びつけた成分です。この規格に対応するペースト状の原料は、製品の油分としてつやを出す用途に使われます。","refs":[{"label":"PMDA掲載の医薬部外品原料規格：成分の定義","url":"https://www.pmda.go.jp/files/000240227.pdf#page=1463"},{"label":"日清オイリオ：同規格原料の用途（コスモール168ARV）","url":"https://finechemical-cosmetics.nisshin-oillio.com/product/detail/427/"}]},
  "シクロヘキサンジカルボン酸ビスエトキシジグリコール":{"use":"保湿・乳化安定化","summary":"シクロヘキサンジカルボン酸とエトキシジグリコールを結びつけたエステルです。水分を保つ用途や、混ざった油と水が分離しにくくなるようにする用途があります。","refs":[{"label":"COSMILE Europe：BIS ETHOXYDIGLYCOL CYCLOHEXANE 1 4 DICARBOXYLATE","url":"https://cosmileeurope.eu/inci/detail/1741/bis-ethoxydiglycol-cyclohexane-1-4-dicarboxylate/"}]},
  "ポリリシノレイン酸ポリグリセリル-6":{"use":"乳化","summary":"ヒマシ油の脂肪酸の一種であるリシノレイン酸がつながった鎖と、グリセリンをつないだポリグリセリンを結びつけた成分です。水と油を混ぜ合わせる乳化剤に用いられます。","refs":[{"label":"COSMILE Europe：POLYGLYCERYL 6 POLYRICINOLEATE","url":"https://cosmileeurope.eu/inci/detail/12272/polyglyceryl-6-polyricinoleate/"}]},
  "パーム核脂肪酸ポリエチレングリコール-45グリセリル":{"use":"乳化","summary":"アブラヤシの種の中から得るパーム核油に由来する成分に、水になじむポリエチレングリコール鎖を導入した原料です。油と水が分かれにくいよう、細かく混ぜるために使われます。","refs":[{"label":"COSMILE Europe：PEG 45 PALM KERNEL GLYCERIDES","url":"https://cosmileeurope.eu/inci/detail/10847/peg-45-palm-kernel-glycerides/"}]},
  "ポリグリセリル-4ラウリルエーテル":{"use":"乳化","summary":"グリセリンがつながった水になじむ部分と、ラウリルアルコールに由来する油になじむ部分を持つ成分です。油と水を混ぜ合わせる乳化剤として使われます。","refs":[{"label":"COSMILE Europe：POLYGLYCERYL 4 LAURYL ETHER","url":"https://cosmileeurope.eu/inci/detail/12219/polyglyceryl-4-lauryl-ether/"}]},
  "ラフィノース水和物":{"use":"整肌","summary":"ラフィノースは三つの単糖からなるオリゴ糖です。水和物は結晶に水分子を含む形を指します。化粧品では肌をすこやかに保つために使われます。","refs":[{"label":"COSMILE Europe：RAFFINOSE","url":"https://cosmileeurope.eu/inci/detail/13599/raffinose/"}]},
  "ポリエチレングリコール/ポリオキシプロピレン/ポリブチレングリコール-8/5/3グリセリン":{"use":"保湿","summary":"グリセリンに構造の異なる三種類のグリコール鎖を組み合わせた成分です。水分を引きつけて保ち、肌や製品のうるおいを保つために使われます。","refs":[{"label":"COSMILE Europe：PEG PPG POLYBUTYLENE GLYCOL 8 5 3 GLYCERIN","url":"https://cosmileeurope.eu/inci/detail/11304/peg-ppg-polybutylene-glycol-8-5-3-glycerin/"}]},
  "ジヒドロキシリグノセロイルフィトスフィンゴシン":{"use":"整肌・毛髪コンディショニング","summary":"フィトスフィンゴシンと、水酸基を持つ長鎖脂肪酸が結びついた脂質です。肌や髪の状態を整える目的で使われます。フィトスフィンゴシン単体とは別の成分です。","refs":[{"label":"COSMILE Europe：DIHYDROXYLIGNOCEROYL PHYTOSPHINGOSINE","url":"https://cosmileeurope.eu/inci/detail/24082/dihydroxylignoceroyl-phytosphingosine/"}]},
  "(ベヘン酸/エイコサン二酸)グリセリル":{"use":"エモリエント（肌を柔らかく保つ）・乳化","summary":"グリセリンと、長い炭素鎖を持つベヘン酸やエイコサン二酸を結びつけたエステルです。肌に油分を補って柔らかく保つほか、化粧品の油水を混ぜ合わせる用途があります。","refs":[{"label":"COSMILE Europe：GLYCERYL BEHENATE EICOSADIOATE","url":"https://cosmileeurope.eu/inci/detail/5974/glyceryl-behenate-eicosadioate/"}]},
  "ポリオキシプロピレンメチルグルコシド":{"use":"保湿・整肌","summary":"グルコースに由来するメチルグルコシドに、ポリオキシプロピレン鎖を結びつけた成分です。例えばPPG-10メチルグルコースは、水分を保ち肌を整える目的で使われます。鎖の長さが異なる規格があります。","refs":[{"label":"日油：メチルグルコシド誘導体の規格情報","url":"https://www.nof.co.jp/contents/cosmeticlounge/material/macbiobridemg.html"},{"label":"COSMILE Europe：PPG-10 Methyl Glucose Ether","url":"https://cosmileeurope.eu/inci/detail/12852/ppg-10-methyl-glucose-ether/"}]},
  "ポリオキシエチレンメチルグルコシド":{"use":"保湿","summary":"グルコースに由来するメチルグルコシドに、水になじむポリオキシエチレン鎖を結びつけた成分です。例えばメチルグルセス-10は、水分を保ち肌の乾燥を防ぐために用いられます。鎖の長さが異なる規格があります。","refs":[{"label":"日油：メチルグルコシド誘導体の規格情報","url":"https://www.nof.co.jp/contents/cosmeticlounge/material/macbiobridemg.html"},{"label":"COSMILE Europe：Methyl Gluceth-10","url":"https://cosmileeurope.eu/inci/detail/8946/methyl-gluceth-10/"}]},
  "ダイマージリノール酸ダイマージリノレイル":{"use":"エモリエント（肌を柔らかく保つ）","summary":"リノール酸を二つつないだ脂肪酸と、リノレイルアルコールに由来する成分を結びつけた油性のエステルです。肌に油分を補って、なめらかに保つ目的で用いられます。","refs":[{"label":"COSMILE Europe：DIMER DILINOLEYL DIMER DILINOLEATE","url":"https://cosmileeurope.eu/inci/detail/4580/dimer-dilinoleyl-dimer-dilinoleate/"}]},
  "グルコシルルチン":{"use":"酸化防止","summary":"植物などに含まれるポリフェノールのルチンに、グルコースを結びつけた誘導体です。ルチンより水になじみやすくした原料があり、化粧品では酸化を抑える機能を目的に使われます。","refs":[{"label":"東洋精糖：αGルチンPS-C（構造・機能）","url":"https://www.toyosugar.co.jp/functional_ingredients/item/cosmetic/rutin/"}]},
  "セリサイト":{"use":"粉体基剤・感触調整","summary":"絹雲母とも呼ばれる、細かな雲母の粉体です。粉末化粧品の基剤として使われ、粒の大きさや原料の種類に応じて、塗ったときのなめらかさや見た目を整えます。","refs":[{"label":"ジャパンセリサイト：セリサイトパウダーの規格別特長","url":"https://www.tayca.co.jp/jsc/product.html"}]},
  "白金":{"use":"整肌","summary":"プラチナとも呼ばれる金属元素です。化粧品では整肌目的に用いられます。表示名だけでは粒子の大きさや、製品内での分散のさせ方まではわかりません。","refs":[{"label":"COSMILE Europe：PLATINUM","url":"https://cosmileeurope.eu/inci/detail/17262/platinum/"}]},
  "β-カロチン":{"use":"着色","summary":"ニンジンなどの黄色～橙色に関わる、カロテノイドと呼ばれる色素の一種です。化粧品では製品の色合いを調整する着色料に使われます。","refs":[{"label":"COSMILE Europe：BETA CAROTENE","url":"https://cosmileeurope.eu/inci/detail/1640/beta-carotene/"}]},
  "高融点マイクロクリスタリンワックス":{"use":"硬さ・粘度調整","summary":"石油から精製した炭化水素が主成分で、通常のマイクロクリスタリンワックスの中でも高い温度で溶ける規格の原料です。化粧品の硬さや粘度の調整に使われ、マスカラへの配合例があります。","refs":[{"label":"PMDA掲載の医薬部外品原料規格：成分の定義","url":"https://www.pmda.go.jp/files/000240227.pdf#page=1193"},{"label":"睫毛用化粧料での使用例（JP2022110846A）","url":"https://patents.google.com/patent/JP2022110846A/ja"}]},
  "カムカムエキス":{"use":"保湿","summary":"果樹カムカムに由来する抽出物です。化粧品に保湿成分として配合し、肌のうるおいを保つために使われる例があります。ビタミンCそのものを配合したものとは区別されます。","refs":[{"label":"アルビオン：カムカムエキスの配合目的","url":"https://albion.co.jp/site/g/gAAAORC/"}]},
  "カンゾウ抽出末":{"use":"湿潤","summary":"甘草（カンゾウ）から取り出したエキスを粉末にした原料です。化粧品や医薬部外品で、うるおいを保つ湿潤剤として使われる例があります。甘草に含まれる成分の一つだけを精製したものとは区別されます。","refs":[{"label":"ヴァーナル：薬用ウォッシュパウダーの配合目的","url":"https://www.vernal.co.jp/shop/g/g158533/"}]},
  "スーパーオキシドジスムターゼ":{"use":"酸化防止・整肌","summary":"SODと略される、スーパーオキシドという活性酸素の一種を別の物質に変える酵素です。化粧品では酸化を抑える用途や、肌をすこやかに保つ目的に使われます。","refs":[{"label":"COSMILE Europe：SUPEROXIDE DISMUTASE","url":"https://cosmileeurope.eu/inci/detail/15738/superoxide-dismutase/"}]},
  "バリン":{"use":"整肌・毛髪コンディショニング","summary":"タンパク質を構成するアミノ酸の一つで、炭素の鎖が枝分かれしています。化粧品では肌をすこやかに保ったり、髪の手触りを整えたりするために使用されます。","refs":[{"label":"COSMILE Europe：VALINE","url":"https://cosmileeurope.eu/inci/detail/16808/valine/"}]},
  "パルミトイルテトラペプチド-7":{"use":"整肌","summary":"四つのアミノ酸からなるペプチドに、脂肪酸のパルミチン酸に由来する部分を結びつけた成分です。肌をすこやかに整えるために使用されます。","refs":[{"label":"COSMILE Europe：PALMITOYL TETRAPEPTIDE 7","url":"https://cosmileeurope.eu/inci/detail/10194/palmitoyl-tetrapeptide-7/"}]},
  "パルミトイルトリペプチド-1":{"use":"整肌","summary":"三つのアミノ酸からなるペプチドに、パルミチン酸に由来する部分を結びつけた成分です。肌の状態を整えるために配合されます。","refs":[{"label":"COSMILE Europe：PALMITOYL TRIPEPTIDE 1","url":"https://cosmileeurope.eu/inci/detail/26603/palmitoyl-tripeptide-1/"}]},
  "ヒアルロン酸ジメチルシラノール":{"use":"保湿・整肌","summary":"ヒアルロン酸にジメチルシラノールを結びつけた誘導体です。水分を保ち、肌のうるおいを維持する目的で使われます。ヒアルロン酸のナトリウム塩とは別の成分です。","refs":[{"label":"COSMILE Europe：DIMETHYLSILANOL HYALURONATE","url":"https://cosmileeurope.eu/inci/detail/4748/dimethylsilanol-hyaluronate/"}]},
  "ビサボロール":{"use":"整肌","summary":"カモミールの精油などに含まれる成分です。肌をすこやかに整える目的に用いられ、規格によっては香りをつけるためにも使われます。カモミールの精油そのものとは異なります。","refs":[{"label":"COSMILE Europe：BISABOLOL","url":"https://cosmileeurope.eu/inci/detail/1814/bisabolol/"}]},
  "ビターオレンジ花油":{"use":"着香・整肌","summary":"ビターオレンジの花から得る精油で、ネロリとしても知られます。化粧品に香りをつけたり、肌をすこやかに保ったりするために使われます。","refs":[{"label":"COSMILE Europe：CITRUS AURANTIUM AMARA FLOWER OIL","url":"https://cosmileeurope.eu/inci/detail/3406/citrus-aurantium-amara-flower-oil/"}]},
  "ビターオレンジ葉/枝油":{"use":"着香","summary":"ビターオレンジの葉や小枝から得る精油です。プチグレンとも呼ばれ、製品に香りをつけるために用いられます。花から採るネロリとは原料の部位が異なります。","refs":[{"label":"COSMILE Europe：CITRUS AURANTIUM AMARA LEAF TWIG OIL","url":"https://cosmileeurope.eu/inci/detail/3411/citrus-aurantium-amara-leaf-twig-oil/"}]},
  "ビタミンB12(シアノコバラミン)":{"use":"整肌","summary":"ビタミンB12の一種で、分子にコバルトを含みます。化粧品に配合する場合は、肌をすこやかに保つ目的に使われます。栄養素として摂取したときの作用とは区別されます。","refs":[{"label":"COSMILE Europe：CYANOCOBALAMIN","url":"https://cosmileeurope.eu/inci/detail/3997/cyanocobalamin/"}]},
  "ヒバマタエキス":{"use":"整肌・エモリエント（肌を柔らかく保つ）","summary":"海藻の一種であるヒバマタから得る抽出物です。肌をすこやかに保ち、なめらかに整える目的で使われます。複数の海藻をまとめて抽出した原料とは区別されます。","refs":[{"label":"COSMILE Europe：FUCUS VESICULOSUS EXTRACT","url":"https://cosmileeurope.eu/inci/detail/5727/fucus-vesiculosus-extract/"}]},
  "ヒラマメ種子エキス":{"use":"皮膚保護","summary":"レンズ豆とも呼ばれるヒラマメの種子から得るエキスです。化粧品では、肌表面を保護する目的で使われます。","refs":[{"label":"COSMILE Europe：LENS ESCULENTA SEED EXTRACT","url":"https://cosmileeurope.eu/inci/detail/8217/lens-esculenta-seed-extract/"}]},
  "フィトスフィンゴシン":{"use":"整肌・毛髪コンディショニング","summary":"セラミドなどの脂質の構成成分の一つです。化粧品では肌の状態や髪の手触りを整える目的に使われます。脂肪酸が結びついたセラミドそのものとは別の成分です。","refs":[{"label":"COSMILE Europe：PHYTOSPHINGOSINE","url":"https://cosmileeurope.eu/inci/detail/11660/phytosphingosine/"}]},
  "フラーレン":{"use":"整肌","summary":"炭素原子が球状などのかご形につながった化合物の一群です。化粧品では整肌目的に使われます。原料が入っているだけで、製品の美容効果が決まるわけではありません。","refs":[{"label":"COSMILE Europe：FULLERENES","url":"https://cosmileeurope.eu/inci/detail/5729/fullerenes/"}]},
  "ブッチャーブルームエキス":{"use":"整肌・収れん","summary":"ブッチャーブルームとも呼ばれるナギイカダから得るエキスです。例えば根の抽出物は、肌をすこやかに保ったり引き締めたりする用途に使われます。","refs":[{"label":"COSMILE Europe：RUSCUS ACULEATUS ROOT EXTRACT","url":"https://cosmileeurope.eu/inci/detail/13929/ruscus-aculeatus-root-extract/"}]},
  "プロポリスエキス":{"use":"整肌","summary":"ミツバチが植物の樹脂などから作るプロポリスを抽出した原料です。肌をすこやかに保つ目的で使われ、糖を多く含むハチミツ由来のエキスとは別の成分です。","refs":[{"label":"COSMILE Europe：PROPOLIS EXTRACT","url":"https://cosmileeurope.eu/inci/detail/13177/propolis-extract/"}]},
  "ペポカボチャ種子油":{"use":"エモリエント（肌を柔らかく保つ）","summary":"ペポカボチャの種子から採った植物油です。肌の表面に油分を補い、柔らかくなめらかに保つために用いられます。","refs":[{"label":"COSMILE Europe：CUCURBITA PEPO SEED OIL","url":"https://cosmileeurope.eu/inci/detail/3950/cucurbita-pepo-seed-oil/"}]},
  "サッカロミセス培養溶解質液":{"use":"整肌","summary":"サッカロミセス属の酵母を培養し、菌体の成分を取り出してろ過した液です。肌をすこやかに保つために用いられます。培養液だけをろ過した原料とは区別されます。","refs":[{"label":"COSMILE Europe：SACCHAROMYCES FERMENT LYSATE FILTRATE","url":"https://cosmileeurope.eu/inci/detail/13946/saccharomyces-ferment-lysate-filtrate/"}]},
  "ジペプチド-15":{"use":"整肌・毛髪コンディショニング","summary":"アミノ酸が二つつながったペプチドの一種です。肌の状態を整える目的や、髪の手触りを整えるために使われます。","refs":[{"label":"COSMILE Europe：DIPEPTIDE 15","url":"https://cosmileeurope.eu/inci/detail/17986/dipeptide-15/"}]},
  "チオタウリン":{"use":"酸化防止","summary":"タウリンと構造が似ていますが、硫黄を多く含む別の成分です。化粧品では酸化を抑えるために配合されます。","refs":[{"label":"COSMILE Europe：THIOTAURINE","url":"https://cosmileeurope.eu/inci/detail/16133/thiotaurine/"}]},
  "ジヒドロキシプロピルアルギニン塩酸塩":{"use":"保湿・毛髪コンディショニング","summary":"アミノ酸のアルギニンに、水になじむ基を加えて塩酸塩にした成分です。水分を保ったり、髪の手触りを整えたりする目的で使われます。","refs":[{"label":"COSMILE Europe：DIHYDROXYPROPYL ARGININE HCL","url":"https://cosmileeurope.eu/inci/detail/4514/dihydroxypropyl-arginine-hcl/"}]},
  "グリセリン脂肪酸エステル":{"use":"乳化・乳化安定化","summary":"グリセリンに脂肪酸を結びつけた成分の総称です。水と油を混ぜ、分離しにくくするために使われます。結びつく脂肪酸の種類や数によって、水や油へのなじみ方と用途が異なります。","refs":[{"label":"花王：グリセリンモノ脂肪酸エステルの用途","url":"https://chemical.kao.com/content/dam/sites/kao/chemical-kao-com/jpja/pdf/technology/saicm/article_05/SafetySummary_jpja_GMFAE.pdf"}]},
  "クロルヒドロキシアルミニウム":{"use":"制汗","summary":"アルミニウムを含む無機成分です。制汗剤に配合し、塗った部分の汗を抑える目的で使われます。ミョウバン（硫酸アルミニウムカリウム）とは別の原料です。","refs":[{"label":"ライオン：バン ロールオンの有効成分","url":"https://www.lion.co.jp/ja/products/329"}]},
  "ジ(カプリル酸/カプリン酸)プロパンジオール":{"use":"油性基剤・クレンジング基剤","summary":"プロパンジオールにカプリル酸やカプリン酸を結びつけた、粘りの少ない油性成分です。製品の油性基剤として、例えばクレンジングで油性の汚れやメイクをなじませるために用いられます。","refs":[{"label":"日清オイリオ：サラコスPR-85","url":"https://finechemical-cosmetics.nisshin-oillio.com/product/detail/413/"}]},
  "シリコーン樹脂":{"use":"皮膜形成","summary":"ケイ素と酸素のつながりを骨格に持つ樹脂の総称です。化粧品では塗ったところに薄い膜を作るために使われます。樹脂の構造や、製品中に溶かすための油剤は原料の種類によって異なります。","refs":[{"label":"化粧料に用いるシリコーン皮膜形成剤の例（WO2024228379A1）","url":"https://patents.google.com/patent/WO2024228379A1"}]},
  "ポリオキシエチレン・メチルポリシロキサン共重合体":{"use":"乳化","summary":"シリコーンの骨格に、水になじむポリオキシエチレン鎖を結びつけた種類の原料です。シリコーン油などの油性成分を水性成分と混ぜる乳化に使われます。鎖の長さや付き方が異なる規格があります。","refs":[{"label":"信越化学工業：ポリエーテル変性シリコーンオイル","url":"https://www.silicone.jp/catalog/pdf/pc_j.pdf"},{"label":"日本生活協同組合連合会：配合目的","url":"https://www.co-op.ne.jp/cosmetics/element/detail.html?CD=8008211"}]},
  "ポリオキシエチレンジメチコン":{"use":"整肌・毛髪コンディショニング","summary":"ジメチコンに水になじむポリオキシエチレン鎖を結びつけた種類のシリコーンです。例えばPEG-10ジメチコンは、肌や髪を整える目的で用いられます。付加する鎖の長さで原料の性質は変わります。","refs":[{"label":"COSMILE Europe：PEG 10 DIMETHICONE","url":"https://cosmileeurope.eu/inci/detail/10333/peg-10-dimethicone/"}]},
  "ポリオキシエチレンメチルエーテルジメチコン":{"use":"乳化・整肌","summary":"ジメチコンにメチルエーテル型のポリオキシエチレン鎖を導入した原料です。例えばPEG-11メチルエーテルジメチコンは、油分と水分を混ぜる乳化や、肌をすこやかに整える目的に使われます。","refs":[{"label":"COSMILE Europe：PEG 11 METHYL ETHER DIMETHICONE","url":"https://cosmileeurope.eu/inci/detail/10389/peg-11-methyl-ether-dimethicone/"}]},
  "メチルハイドロジェンポリシロキサン":{"use":"皮膜形成","summary":"シリコーンの骨格にあるケイ素に結合した水素を持つ種類の原料です。化粧品では表面に薄い膜を作る目的に使用されます。","refs":[{"label":"COSMILE Europe：HYDROGEN DIMETHICONE","url":"https://cosmileeurope.eu/inci/detail/6570/hydrogen-dimethicone/"}]},
  "メチルフェニルポリシロキサン":{"use":"つや・油分のなじみの調整","summary":"シリコーンの骨格にメチル基とフェニル基が結びついた油性原料です。種類によって、製品のつやを出したり、別の油性成分となじませたりする用途があります。原料ごとに粘度などは異なります。","refs":[{"label":"化粧料での用途例（WO2020209169A1）","url":"https://patentimages.storage.googleapis.com/f2/2b/04/74786863cd52cb/WO2020209169A1.pdf#page=7"},{"label":"信越化学工業：メチルフェニルシリコーンオイル","url":"https://www.silicone.jp/catalog/pdf/pc_j.pdf"}]},
  "架橋型シリコーン・網状型シリコーンブロック共重合体":{"use":"粘度・使用感の調整","summary":"シリコーンの鎖が網目状につながったタイプの原料です。粉体などの形状のものがあり、製品の粘度や塗ったときの感触を調整します。同じ名称でも原料の構造や粒子の性質は異なります。","refs":[{"label":"信越化学工業：網状型シリコーンの粉体原料","url":"https://www.silicone.jp/catalog/pdf/pc_j.pdf"},{"label":"COSMILE Europe：ビニルジメチコン／メチコンシルセスキオキサンクロスポリマーの用途","url":"https://cosmileeurope.eu/inci/detail/16873/vinyl-dimethicone-methicone-silsesquioxane-crosspolymer/"}]},
  "(C9-12)アルカン":{"use":"溶剤・エモリエント（肌を柔らかく保つ）","summary":"炭素数9～12の飽和炭化水素の混合物です。油になじむ成分を溶かして均一に混ぜたり、製品ののびを整えて肌を柔らかく保ったりする目的で使われます。","refs":[{"label":"COSMILE Europe：C9 12 ALKANE","url":"https://cosmileeurope.eu/inci/detail/2333/c9-12-alkane/"}]},
  "テトラデセン":{"use":"溶剤・エモリエント（肌を柔らかく保つ）","summary":"炭素数14で二重結合を持つ炭化水素です。油になじむ原料を溶かすほか、肌をなめらかに保つ油性成分や、製品の粘度調整に用いられます。","refs":[{"label":"COSMILE Europe：TETRADECENE","url":"https://cosmileeurope.eu/inci/detail/16007/tetradecene/"}]},
  "テトラヒドロキシプロピルエチレンジアミン":{"use":"キレート","summary":"エチレンジアミンに、水になじむヒドロキシプロピル基が四つ結びついた成分です。製品中の金属イオンを捕まえ、色や品質への影響を抑えるために使われます。","refs":[{"label":"COSMILE Europe：TETRAHYDROXYPROPYL ETHYLENEDIAMINE","url":"https://cosmileeurope.eu/inci/detail/16034/tetrahydroxypropyl-ethylenediamine/"}]},
  "トリイソステアリン酸イソプロピルチタン":{"use":"乳化・エモリエント（肌を柔らかく保つ）","summary":"チタンを含み、脂肪酸のイソステアリン酸に由来する部分を持つ成分です。化粧品では乳化や肌をなめらかに保つ用途に使われ、紫外線を散乱する粉体である酸化チタンとは異なります。","refs":[{"label":"COSMILE Europe：ISOPROPYL TITANIUM TRIISOSTEARATE","url":"https://cosmileeurope.eu/inci/detail/7522/isopropyl-titanium-triisostearate/"}]},
  "トリセテアレス-4リン酸":{"use":"乳化・洗浄","summary":"脂肪族アルコールに水になじむ鎖を付けたセテアレス-4を、リン酸と結びつけた界面活性剤です。油と水の乳化や、洗い流す製品の洗浄に使われます。","refs":[{"label":"COSMILE Europe：TRICETEARETH 4 PHOSPHATE","url":"https://cosmileeurope.eu/inci/detail/16319/triceteareth-4-phosphate/"}]},
  "トリラウレス-4リン酸":{"use":"乳化・洗浄","summary":"ラウリルアルコールに水になじむ鎖を付けたラウレス-4を、リン酸と結びつけた界面活性剤です。油水を混ぜ合わせたり、汚れをすすぎやすくしたりします。","refs":[{"label":"COSMILE Europe：TRILAURETH 4 PHOSPHATE","url":"https://cosmileeurope.eu/inci/detail/16452/trilaureth-4-phosphate/"}]},
  "テトライソステアリン酸ペンタエリトリット":{"use":"エモリエント（肌を柔らかく保つ）","summary":"ペンタエリトリットに、枝分かれした脂肪酸のイソステアリン酸を四つ結びつけた油性成分です。肌の表面に油分を補い、柔らかくなめらかに保つ目的で使われます。","refs":[{"label":"COSMILE Europe：PENTAERYTHRITYL TETRAISOSTEARATE","url":"https://cosmileeurope.eu/inci/detail/11374/pentaerythrityl-tetraisostearate/"}]},
  "テトラ(カプリル/カプリン酸)ペンタエリスリチル":{"use":"エモリエント（肌を柔らかく保つ）","summary":"ペンタエリスリチルにカプリル酸やカプリン酸を結びつけた油性成分です。肌表面になじみ、肌を柔らかく保つために用いられます。","refs":[{"label":"COSMILE Europe：PENTAERYTHRITYL TETRACAPRYLATE TETRACAPRATE","url":"https://cosmileeurope.eu/inci/detail/17697/pentaerythrityl-tetracaprylate-tetracaprate/"}]},
  "水添ココグリセリル":{"use":"エモリエント（肌を柔らかく保つ）","summary":"ヤシ油の脂肪酸とグリセリンからなる混合物に水素を加えた油性成分です。肌の表面に油分を補って、柔らかくなめらかに保つ目的で使われます。","refs":[{"label":"COSMILE Europe：HYDROGENATED COCO GLYCERIDES","url":"https://cosmileeurope.eu/inci/detail/6603/hydrogenated-coco-glycerides/"}]},
  "水添ホスファチジルコリン":{"use":"乳化・整肌","summary":"リン脂質の一種、ホスファチジルコリンに水素を加えた成分です。水にも油にもなじむ性質を利用して、化粧品の水と油を混ぜるために使われます。","refs":[{"label":"COSMILE Europe：HYDROGENATED PHOSPHATIDYLCHOLINE","url":"https://cosmileeurope.eu/inci/detail/6692/hydrogenated-phosphatidylcholine/"}]},
  "水添リゾレシチン":{"use":"乳化・洗浄","summary":"レシチンに由来するリゾレシチンに、水素を加えて加工した成分です。水と油を乳化する用途や、洗浄を助ける界面活性剤として使われます。","refs":[{"label":"COSMILE Europe：HYDROGENATED LYSOLECITHIN","url":"https://cosmileeurope.eu/inci/detail/6656/hydrogenated-lysolecithin/"}]},
  "ステアロイルオキシステアリン酸イソセチル":{"use":"エモリエント（肌を柔らかく保つ）・粘度調整","summary":"イソセチルアルコールとステアリン酸などに由来する油性のエステルです。肌の表面をなめらかに保ったり、製品のとろみを調整したりする目的で使用されます。","refs":[{"label":"COSMILE Europe：ISOCETYL STEAROYL STEARATE","url":"https://cosmileeurope.eu/inci/detail/7410/isocetyl-stearoyl-stearate/"}]},
  "クロレラエキス":{"use":"整肌","summary":"緑藻の仲間のクロレラから得る抽出物です。化粧品では肌をすこやかに保つ目的で用いられます。食品用のクロレラ粉末とは区別されます。","refs":[{"label":"COSMILE Europe：CHLORELLA VULGARIS EXTRACT","url":"https://cosmileeurope.eu/inci/detail/3095/chlorella-vulgaris-extract/"}]},
  "ゲッケイジュ葉エキス":{"use":"着香・使用感の調整","summary":"ローリエとしても知られるゲッケイジュの葉を抽出した成分です。化粧品に香りを加えたり、さっぱりした使用感を与えたりする目的で使用されます。","refs":[{"label":"COSMILE Europe：LAURUS NOBILIS LEAF EXTRACT","url":"https://cosmileeurope.eu/inci/detail/8110/laurus-nobilis-leaf-extract/"}]},
  "ソメイヨシノ葉エキス":{"use":"整肌","summary":"桜の一種、ソメイヨシノの葉から得るエキスです。肌をすこやかに保つ目的で使われます。桜の花を使うエキスとは原料の部位が異なります。","refs":[{"label":"COSMILE Europe：PRUNUS YEDOENSIS LEAF EXTRACT","url":"https://cosmileeurope.eu/inci/detail/13365/prunus-yedoensis-leaf-extract/"}]},
  "シロツメクサエキス":{"use":"整肌・酸化防止","summary":"シロツメクサ（ホワイトクローバー）から得るエキスです。肌をすこやかに保つ目的のほか、酸化を抑える用途に使われます。アカツメクサのエキスとは植物が異なります。","refs":[{"label":"COSMILE Europe：TRIFOLIUM REPENS EXTRACT","url":"https://cosmileeurope.eu/inci/detail/16424/trifolium-repens-extract/"}]},
  "セイヨウニワトコエキス":{"use":"整肌","summary":"エルダーとしても知られるセイヨウニワトコから得る抽出物です。花から得るエキスは、肌をすこやかに整えるために使われます。果実から得る原料とは区別されます。","refs":[{"label":"COSMILE Europe：SAMBUCUS NIGRA FLOWER EXTRACT","url":"https://cosmileeurope.eu/inci/detail/14125/sambucus-nigra-flower-extract/"}]},
  "センキュウエキス":{"use":"整肌","summary":"セリ科のセンキュウから得る抽出物です。例えば地下部から取り出したエキスがあり、肌をすこやかに保つ目的で化粧品に用いられます。","refs":[{"label":"COSMILE Europe：CNIDIUM OFFICINALE ROOT EXTRACT","url":"https://cosmileeurope.eu/inci/detail/3583/cnidium-officinale-root-extract/"}]},
  "センプクカエキス":{"use":"整肌","summary":"センプクカ（旋覆花）と呼ばれるキク科植物の花のエキスです。化粧品では、肌をすこやかに保つ目的で使われます。","refs":[{"label":"COSMILE Europe：INULA BRITANNICA FLOWER EXTRACT","url":"https://cosmileeurope.eu/inci/detail/7292/inula-britannica-flower-extract/"}]},
  "ダマスクバラ花水":{"use":"着香・整肌","summary":"ダマスクバラの花に由来する芳香水です。化粧品にバラの香りをつけたり、肌をすこやかに保ったりするために配合されます。バラの精油とは別の水性原料です。","refs":[{"label":"COSMILE Europe：ROSA DAMASCENA FLOWER WATER","url":"https://cosmileeurope.eu/inci/detail/13810/rosa-damascena-flower-water/"}]},
  "チアシード油":{"use":"保湿・整肌","summary":"チアの種子から得る植物油です。肌に油分を補い、うるおいを保ったり肌の状態を整えたりするために使われます。","refs":[{"label":"COSMILE Europe：SALVIA HISPANICA SEED OIL","url":"https://cosmileeurope.eu/inci/detail/14096/salvia-hispanica-seed-oil/"}]},
  "チョウジエキス":{"use":"着香・収れん","summary":"クローブとも呼ばれるチョウジから得る抽出物です。花に由来するエキスは、香りを与えたり肌を引き締めたりする目的に使われます。","refs":[{"label":"COSMILE Europe：EUGENIA CARYOPHYLLUS FLOWER EXTRACT","url":"https://cosmileeurope.eu/inci/detail/5532/eugenia-caryophyllus-flower-extract/"}]},
  "ニオイテンジクアオイ油":{"use":"着香","summary":"ローズゼラニウムとも呼ばれるニオイテンジクアオイから得る精油です。バラを思わせる香りを化粧品につける目的で用いられます。バラから得る精油とは植物が異なります。","refs":[{"label":"COSMILE Europe：PELARGONIUM GRAVEOLENS OIL","url":"https://cosmileeurope.eu/inci/detail/18151/pelargonium-graveolens-oil/"}]},
  "ノニ果汁":{"use":"整肌","summary":"ノニ（ヤエヤマアオキ）の果実から得る果汁です。化粧品では肌をすこやかに保つ目的で用いられ、飲用とは用途が異なります。","refs":[{"label":"COSMILE Europe：MORINDA CITRIFOLIA FRUIT JUICE","url":"https://cosmileeurope.eu/inci/detail/9150/morinda-citrifolia-fruit-juice/"}]},
  "バクチオール":{"use":"整肌・エモリエント（肌を柔らかく保つ）","summary":"植物にも含まれるフェノール性の化合物です。化粧品では肌をすこやかに、柔らかく保つために配合されます。ビタミンAの一種であるレチノールとは別の物質です。","refs":[{"label":"COSMILE Europe：BAKUCHIOL","url":"https://cosmileeurope.eu/inci/detail/1440/bakuchiol/"}]},
  "ハチミツ":{"use":"保湿","summary":"ミツバチが花蜜などから作る、糖を多く含んだ原料です。水分を引きつけて保つ性質を利用して、肌のうるおいを保つために使われます。","refs":[{"label":"COSMILE Europe：HONEY","url":"https://cosmileeurope.eu/inci/detail/22038/honey/"}]},
  "ハチミツエキス":{"use":"保湿・整肌","summary":"ハチミツから成分を抽出した原料です。肌の水分を保ち、すこやかに整えるために使われます。ハチミツそのものを加える場合とは、原料の状態が異なります。","refs":[{"label":"COSMILE Europe：HONEY EXTRACT","url":"https://cosmileeurope.eu/inci/detail/22039/honey-extract/"}]},
  "パチョリ葉油":{"use":"着香","summary":"シソ科の植物パチョリの葉から得る精油です。香りをつけるために用いられ、肌に油分を補うための種子油などとは用途が異なります。","refs":[{"label":"COSMILE Europe：POGOSTEMON CABLIN LEAF OIL","url":"https://cosmileeurope.eu/inci/detail/11887/pogostemon-cablin-leaf-oil/"}]},
  "ビルベリー果実エキス":{"use":"整肌","summary":"ブルーベリーの仲間であるビルベリーの果実を抽出したエキスです。肌をすこやかに保つために使用されます。同じ植物の葉を使うエキスとは区別されます。","refs":[{"label":"COSMILE Europe：VACCINIUM MYRTILLUS FRUIT EXTRACT","url":"https://cosmileeurope.eu/inci/detail/16782/vaccinium-myrtillus-fruit-extract/"}]},
  "ビルベリー葉エキス":{"use":"整肌・収れん","summary":"ビルベリーの葉から得るエキスです。肌をすこやかに保ったり、引き締めたりする用途があります。果実から得る原料とは取り出す成分が異なります。","refs":[{"label":"COSMILE Europe：VACCINIUM MYRTILLUS LEAF EXTRACT","url":"https://cosmileeurope.eu/inci/detail/16786/vaccinium-myrtillus-leaf-extract/"}]},
  "ビワ葉エキス":{"use":"整肌・皮膚保護","summary":"ビワの葉の成分を抽出したエキスです。肌をすこやかに保ち、皮膚を保護する目的で使われます。果実のエキスや種子に由来する原料とは異なります。","refs":[{"label":"COSMILE Europe：ERIOBOTRYA JAPONICA LEAF EXTRACT","url":"https://cosmileeurope.eu/inci/detail/5291/eriobotrya-japonica-leaf-extract/"}]},
  "ヘチマエキス":{"use":"整肌","summary":"ウリ科のヘチマから得るエキスです。例えば果実の抽出物は、肌をすこやかに保つために使われます。茎から採るいわゆるヘチマ水とは区別されます。","refs":[{"label":"COSMILE Europe：LUFFA CYLINDRICA FRUIT EXTRACT","url":"https://cosmileeurope.eu/inci/detail/8413/luffa-cylindrica-fruit-extract/"}]},
  "ローズヒップ油":{"use":"エモリエント（肌を柔らかく保つ）","summary":"バラ類の実（ローズヒップ）に由来する植物油です。例えばイヌバラの果実に由来する油は、肌表面を油分で補い柔らかく保つ目的で用いられます。花から得る精油とは異なる原料です。","refs":[{"label":"COSMILE Europe：ROSA CANINA FRUIT OIL","url":"https://cosmileeurope.eu/inci/detail/13789/rosa-canina-fruit-oil/"}]},
  "タウリン":{"use":"pHの安定化","summary":"硫黄を含む、アミノ酸に似た構造の成分です。化粧品には製品の酸性・アルカリ性の度合いが変わりにくいように配合される場合があります。","refs":[{"label":"COSMILE Europe：TAURINE","url":"https://cosmileeurope.eu/inci/detail/15877/taurine/"}]},
  "トリプロピレングリコール":{"use":"保湿・乳化安定化","summary":"プロピレングリコールに由来する部分が三つつながった成分です。水分を保つほか、乳液などで混ざった水と油を分離しにくくする用途があります。","refs":[{"label":"COSMILE Europe：TRIPROPYLENE GLYCOL","url":"https://cosmileeurope.eu/inci/detail/16566/tripropylene-glycol/"}]},
  "塩化アルキルトリメチルアンモニウム":{"use":"毛髪コンディショニング・帯電防止","summary":"正に帯電する界面活性剤です。医薬部外品の原料規格では、主に炭素数20～22の鎖を持つ成分を指します。代表例のベヘントリモニウムクロリドは、髪の静電気を抑え、手触りを整えるために使われます。","refs":[{"label":"厚生労働省：医薬部外品原料規格（成分の定義）","url":"https://www.mhlw.go.jp/content/001455270.pdf#page=652"},{"label":"COSMILE Europe：ベヘントリモニウムクロリドの用途","url":"https://cosmileeurope.eu/inci/detail/1530/behentrimonium-chloride/"}]},
  "エンテロコッカスフェカリス":{"use":"保湿","summary":"乳酸菌の一種に由来する原料です。保湿成分として化粧品に使われる例があります。この配合表示だけでは、製品に生きた菌が含まれることを意味しません。","refs":[{"label":"ロート製薬：リスタの保湿成分（乳酸菌ラ・フローラ）","url":"https://jp.rohto.com/resta/"}]},
  "オークエキス":{"use":"保湿・整肌","summary":"オーク（ナラ類）から得るエキスです。例えばヨーロッパナラの木部から得たものは、肌のうるおいを保つ成分の一つとして配合されます。使う樹種や部位は原料の規格によります。","refs":[{"label":"コーセー：ヨーロッパナラ木エキスの配合目的","url":"https://corp.kose.co.jp/ja/media/2018/08/20180816.pdf"}]},
  "オレンジラフィー油":{"use":"エモリエント（肌を柔らかく保つ）","summary":"魚のオレンジラフィーから得る油で、脂肪酸と長い鎖のアルコールが結びついたロウ状成分を主体とします。肌に油分を補い、柔らかく保つ目的で使われます。オレンジ果皮由来の精油とは異なります。","refs":[{"label":"厚生労働省：医薬部外品原料規格（成分の定義）","url":"https://www.mhlw.go.jp/content/000839905.pdf#page=874"},{"label":"ファンケル：オレンジラフィー油の一般的な配合目的","url":"https://www.fancl.co.jp/item/Seibun?category=01&item_id=3793-11"}]},
  "加水分解イネ葉エキス":{"use":"保湿","summary":"イネの葉から得た抽出物を加水分解した原料です。肌にうるおいを与え、乾燥を防ぐ目的の配合例があります。米粒や米ぬかのエキスとは、抽出に使う部位が異なります。","refs":[{"label":"ドクターフィル コスメティクス：保湿成分の原料名と配合目的","url":"https://prtimes.jp/main/html/rd/p/000000030.000049980.html"}]},
  "加水分解卵殻膜":{"use":"保湿","summary":"卵の殻の内側にある薄い膜を加水分解した原料です。化粧品では肌のうるおいを保つ目的で用いられ、卵殻そのものを粉にした原料とは異なります。","refs":[{"label":"アルマード：加水分解卵殻膜の配合目的","url":"https://www.almado.jp/news/pdf/250822_pr_almado_ODEMODE_skinvveilfoundation_newproduct.pdf#page=4"}]},
  "カプロオイルスフィンゴシン":{"use":"整肌・毛髪コンディショニング","summary":"脂質の構成成分の一つであるスフィンゴシンに、脂肪酸のカプロン酸を結びつけた成分です。肌や髪の状態を整えるために使われます。フィトスフィンゴシンを使う類似名称の原料とは別です。","refs":[{"label":"COSMILE Europe：CAPROOYL SPHINGOSINE","url":"https://cosmileeurope.eu/inci/detail/2565/caprooyl-sphingosine/"}]},
  "カリ含有石ケン素地":{"use":"洗浄","summary":"脂肪酸のカリウム塩を含む石けんの基剤です。皮脂などの油汚れと水の境目に働きかけ、汚れをすすぎやすくするために使われます。","refs":[{"label":"環境保全研究所：化粧石けんの成分と配合目的","url":"https://www.kankyo-hozen.co.jp/khlweb/wp-content/uploads/2022/02/Awaomoi-Makeup-soap-All-ingredients.pdf#page=1"}]},
  "グンジョウ":{"use":"着色","summary":"ウルトラマリン（CI 77007）とも呼ばれる無機顔料です。青みをつけたり、他の色材と組み合わせて製品の色調を調整したりするために使われます。","refs":[{"label":"COSMILE Europe：CI 77007","url":"https://cosmileeurope.eu/inci/detail/3289/ci-77007/"}]},
  "ゲットウ葉エキス":{"use":"皮脂ケア","summary":"ショウガ科のゲットウの葉から得る抽出物です。皮脂やテカリが気になる肌向けの化粧品に用いられます。葉の成分を抽出したエキスで、香りを採った精油とは異なります。","refs":[{"label":"COSMILE Europe：ALPINIA ZERUMBET LEAF EXTRACT","url":"https://cosmileeurope.eu/inci/detail/21480/alpinia-zerumbet-leaf-extract/"}]},
  "ゲンチアナエキス":{"use":"整肌","summary":"ゲンチアナから得るエキスです。例えば黄色い花を咲かせるゲンチアナ・ルテアの根から得た原料は、肌をすこやかに保つために使われます。","refs":[{"label":"COSMILE Europe：GENTIANA LUTEA ROOT EXTRACT","url":"https://cosmileeurope.eu/inci/detail/5824/gentiana-lutea-root-extract/"}]},
  "ゲンノショウコエキス":{"use":"整肌","summary":"フウロソウ科のゲンノショウコから得るエキスです。花・葉・茎から抽出したものなどがあり、肌をすこやかに保つために用いられます。","refs":[{"label":"COSMILE Europe：GERANIUM THUNBERGII FLOWER LEAF STEM EXTRACT","url":"https://cosmileeurope.eu/inci/detail/5841/geranium-thunbergii-flower-leaf-stem-extract/"}]},
  "サトウカエデエキス":{"use":"整肌","summary":"メープルシロップの原料にもなるサトウカエデから得る抽出物です。化粧品では肌をすこやかに保つ目的で使われ、食用のシロップそのものを指しません。","refs":[{"label":"COSMILE Europe：ACER SACCHARUM EXTRACT","url":"https://cosmileeurope.eu/inci/detail/194/acer-saccharum-extract/"}]},
  "サトウキビエキス":{"use":"保湿・整肌","summary":"サトウキビから得る抽出物です。肌のうるおいを保ち、すこやかに整えるために用いられます。精製された砂糖そのものとは別の原料です。","refs":[{"label":"COSMILE Europe：SACCHARUM OFFICINARUM EXTRACT","url":"https://cosmileeurope.eu/inci/detail/14058/saccharum-officinarum-extract/"}]},
  "サボンソウエキス":{"use":"洗浄","summary":"サボンソウから得るエキスです。例えば葉から得たエキスは、洗浄用途に使われます。脂肪酸をアルカリで中和して作る石けんそのものとは異なります。","refs":[{"label":"COSMILE Europe：SAPONARIA OFFICINALIS LEAF EXTRACT","url":"https://cosmileeurope.eu/inci/detail/14158/saponaria-officinalis-leaf-extract/"}]},
  "サンシュユ果実エキス":{"use":"整肌","summary":"ミズキ科のサンシュユの実から得るエキスです。肌をすこやかに保つ目的で用いられます。","refs":[{"label":"COSMILE Europe：CORNUS OFFICINALIS FRUIT EXTRACT","url":"https://cosmileeurope.eu/inci/detail/3848/cornus-officinalis-fruit-extract/"}]},
  "サンショウエキス":{"use":"整肌","summary":"ミカン科のサンショウから得るエキスです。果実から抽出した原料は、肌をすこやかに保つために配合されます。サンショウの精油とは別の原料です。","refs":[{"label":"COSMILE Europe：ZANTHOXYLUM PIPERITUM FRUIT EXTRACT","url":"https://cosmileeurope.eu/inci/detail/17057/zanthoxylum-piperitum-fruit-extract/"}]},
  "スイカズラ花エキス":{"use":"整肌","summary":"白や黄色の花をつけるスイカズラの花から成分を抽出した原料です。化粧品では肌をすこやかに保つ目的で使われます。","refs":[{"label":"COSMILE Europe：LONICERA JAPONICA FLOWER EXTRACT","url":"https://cosmileeurope.eu/inci/detail/8401/lonicera-japonica-flower-extract/"}]},
  "スピルリナプラテンシスエキス":{"use":"皮膚保護","summary":"スピルリナと呼ばれる藍藻（光合成を行う微生物）から得る抽出物です。化粧品では肌を保護する用途に使われます。食品のスピルリナ粉末と同じ原料とは限りません。","refs":[{"label":"COSMILE Europe：SPIRULINA PLATENSIS EXTRACT","url":"https://cosmileeurope.eu/inci/detail/15409/spirulina-platensis-extract/"}]},
  "タチジャコウソウ花/葉エキス":{"use":"着香・整肌","summary":"ハーブとして知られるタイム（タチジャコウソウ）の花と葉から得るエキスです。製品に香りをつけたり、肌をすこやかに保ったりする目的で用いられます。","refs":[{"label":"COSMILE Europe：THYMUS VULGARIS FLOWER LEAF EXTRACT","url":"https://cosmileeurope.eu/inci/detail/16168/thymus-vulgaris-flower-leaf-extract/"}]},
  "ディオスコレアパンタイカ根エキス":{"use":"保湿・エモリエント（肌を柔らかく保つ）","summary":"ヤマノイモ属のディオスコレア・パンタイカの根から得る抽出物です。肌にうるおいを保ち、柔らかくなめらかにする目的で使われます。","refs":[{"label":"COSMILE Europe：DIOSCOREA PANTHAICA ROOT EXTRACT","url":"https://cosmileeurope.eu/inci/detail/4790/dioscorea-panthaica-root-extract/"}]},
  "テアニン":{"use":"保湿・整肌","summary":"茶葉に含まれるアミノ酸の一種です。化粧品では水分を保ち、肌をなめらかに整える用途があります。飲料として摂取する場合とは用途が異なります。","refs":[{"label":"COSMILE Europe：THEANINE","url":"https://cosmileeurope.eu/inci/detail/16087/theanine/"}]},
  "トランス-レスベラトロール":{"use":"酸化防止・皮膚保護","summary":"植物に含まれるポリフェノールの一種で、トランスは分子の形の違いを示します。化粧品では成分の酸化を抑えたり、肌を保護したりする目的に使われます。","refs":[{"label":"COSMILE Europe：RESVERATROL","url":"https://cosmileeurope.eu/inci/detail/13641/resveratrol/"}]},
  "グルコマンナン":{"use":"整肌・皮膚保護","summary":"グルコースとマンノースがつながった多糖類です。水となじむ性質を持ち、化粧品では肌をすこやかに保つ目的や、肌を保護するために使われます。","refs":[{"label":"COSMILE Europe：GLUCOMANNAN","url":"https://cosmileeurope.eu/inci/detail/5887/glucomannan/"}]},
  "グルコン酸亜鉛":{"use":"整肌・防臭","summary":"糖に由来する有機酸の一種、グルコン酸の亜鉛塩です。肌をすこやかに保つ目的や、不快なにおいを抑える製品の原料に使われます。","refs":[{"label":"COSMILE Europe：ZINC GLUCONATE","url":"https://cosmileeurope.eu/inci/detail/17111/zinc-gluconate/"}]},
  "コメデンプン":{"use":"吸収・基剤・粘度調整","summary":"米から得られるデンプンです。粉末製品で水分や油分を取り込んだり、原料をまとめてかさを調整したりします。製品の粘度調整にも使われます。","refs":[{"label":"COSMILE Europe：ORYZA SATIVA STARCH","url":"https://cosmileeurope.eu/inci/detail/9979/oryza-sativa-starch/"}]},
  "コメヌカエキス":{"use":"整肌","summary":"精米するときに米の表層から分かれる米ぬかの抽出物です。肌をすこやかに保つために用いられます。米ぬかを搾った油や米ぬかのロウとは別の原料です。","refs":[{"label":"COSMILE Europe：ORYZA SATIVA BRAN EXTRACT","url":"https://cosmileeurope.eu/inci/detail/9955/oryza-sativa-bran-extract/"}]},
  "コメヌカロウ":{"use":"整肌","summary":"米ぬかに含まれるロウを取り出した固形の油性原料です。化粧品では肌をすこやかに保つ用途があります。米ぬかから成分を抽出したエキスや液状の米ぬか油とは区別されます。","refs":[{"label":"COSMILE Europe：ORYZA SATIVA BRAN WAX","url":"https://cosmileeurope.eu/inci/detail/22413/oryza-sativa-bran-wax/"}]},
  "酢酸ビニル・ビニルピロリドン共重合体":{"use":"皮膜形成・結合","summary":"酢酸ビニルとビニルピロリドンをつないで作る高分子です。塗布した場所に薄い膜を作ることができ、整髪料で髪型を保つ用途や、成分同士をまとめる用途に使われます。","refs":[{"label":"COSMILE Europe：VP VA COPOLYMER","url":"https://cosmileeurope.eu/inci/detail/16954/vp-va-copolymer/"}]},
  "ジカプリリルエーテル":{"use":"エモリエント（肌を柔らかく保つ）・溶剤","summary":"炭素8個の鎖が酸素原子を挟んで二つつながった油性成分です。肌をなめらかに保つ油分として、またほかの油性の原料を溶かすために使われます。","refs":[{"label":"COSMILE Europe：DICAPRYLYL ETHER","url":"https://cosmileeurope.eu/inci/detail/4342/dicaprylyl-ether/"}]},
  "ジステアリルジモニウムクロリド":{"use":"毛髪コンディショニング・帯電防止","summary":"ステアリル基を二つ持つ、正に帯電する界面活性剤です。髪の静電気を抑え、髪の手触りやくし通りを整えるために用いられます。","refs":[{"label":"COSMILE Europe：DISTEARYLDIMONIUM CHLORIDE","url":"https://cosmileeurope.eu/inci/detail/5067/distearyldimonium-chloride/"}]},
  "ジステアルジモニウムヘクトライト":{"use":"粘度調整","summary":"粘土鉱物のヘクトライトを、長い炭素鎖を持つ成分で処理した粉体です。化粧品のとろみや流れ方を調整し、製品を扱いやすくする目的で使われます。","refs":[{"label":"COSMILE Europe：DISTEARDIMONIUM HECTORITE","url":"https://cosmileeurope.eu/inci/detail/5050/disteardimonium-hectorite/"}]},
  "システイン":{"use":"還元・酸化防止","summary":"硫黄を含むアミノ酸です。還元剤として製品中の成分が酸化しにくくなるように使われるほか、毛髪の形を変える処方で利用されることもあります。","refs":[{"label":"COSMILE Europe：CYSTEINE","url":"https://cosmileeurope.eu/inci/detail/4094/cysteine/"}]},
  "ジブチルヒドロキシトルエン":{"use":"酸化防止","summary":"BHTとも表示される、フェノール系の酸化防止剤です。化粧品の油分などが空気に触れて酸化し、製品が変質するのを抑えるために用いられます。","refs":[{"label":"COSMILE Europe：BHT","url":"https://cosmileeurope.eu/inci/detail/1672/bht/"}]},
  "ジメチコノール":{"use":"エモリエント（肌を柔らかく保つ）・消泡","summary":"ジメチコンに似たシリコーンで、分子の末端に水酸基があります。肌の表面をなめらかに保つ目的や、処方中の不要な泡を抑える目的で配合されます。","refs":[{"label":"COSMILE Europe：DIMETHICONOL","url":"https://cosmileeurope.eu/inci/detail/4638/dimethiconol/"}]},
  "シメチコン":{"use":"消泡","summary":"シリコーンと微細なシリカからなる原料です。化粧品の調製時などに発生する不要な泡を抑える目的で使われます。","refs":[{"label":"COSMILE Europe：SIMETHICONE","url":"https://cosmileeurope.eu/inci/detail/14485/simethicone/"}]},
  "ジメチルイソソルバイド":{"use":"溶剤・粘度調整","summary":"イソソルバイドをもとに作る有機溶剤です。他の成分を溶かして製品に均一に混ぜたり、製品の粘度を整えたりする用途があります。","refs":[{"label":"COSMILE Europe：DIMETHYL ISOSORBIDE","url":"https://cosmileeurope.eu/inci/detail/4692/dimethyl-isosorbide/"}]},
  "水添ポリイソブテン":{"use":"エモリエント（肌を柔らかく保つ）・粘度調整","summary":"ポリイソブテンに水素を加えて加工した炭化水素系の油剤です。肌に油分を補ってなめらかに保つほか、規格に応じて製品の粘りやのびを調整します。","refs":[{"label":"COSMILE Europe：HYDROGENATED POLYISOBUTENE","url":"https://cosmileeurope.eu/inci/detail/6702/hydrogenated-polyisobutene/"}]},
  "ステアラルコニウムヘクトライト":{"use":"増粘・ゲル化","summary":"粘土鉱物のヘクトライトをステアラルコニウムで処理した原料です。油性の化粧品にとろみをつけたり、油分をゲル状にまとめたりするために使われます。","refs":[{"label":"COSMILE Europe：STEARALKONIUM HECTORITE","url":"https://cosmileeurope.eu/inci/detail/15435/stearalkonium-hectorite/"}]},
  "ステアリン酸ジメチルアミノプロピルアミド":{"use":"毛髪コンディショニング・帯電防止","summary":"ステアリン酸に由来する鎖とアミンの部分を持つ成分です。リンスなどで髪の静電気を抑え、手触りやくし通りを整える目的などに用いられます。","refs":[{"label":"COSMILE Europe：STEARAMIDOPROPYL DIMETHYLAMINE","url":"https://cosmileeurope.eu/inci/detail/15455/stearamidopropyl-dimethylamine/"}]},
  "ステアリン酸スクロース":{"use":"乳化","summary":"砂糖の主成分であるスクロースと、脂肪酸のステアリン酸を結びつけた成分です。水となじむ部分と油となじむ部分があり、製品の水分と油分を混ぜ合わせるために使われます。","refs":[{"label":"COSMILE Europe：SUCROSE STEARATE","url":"https://cosmileeurope.eu/inci/detail/15694/sucrose-stearate/"}]},
  "ステアリン酸マグネシウム":{"use":"粉体の固まり防止・基剤","summary":"脂肪酸のステアリン酸をマグネシウムと組み合わせた塩です。粉末の化粧品で粉が固まりにくくなるようにしたり、製品のかさを調整したりします。","refs":[{"label":"COSMILE Europe：MAGNESIUM STEARATE","url":"https://cosmileeurope.eu/inci/detail/8561/magnesium-stearate/"}]},
  "セタノール":{"use":"乳化安定化・粘度調整","summary":"セチルアルコールとも呼ばれる、炭素16個の鎖を持つ脂肪族アルコールです。室温ではロウ状で、クリームや乳液にとろみをつけ、油と水の分離を抑えるために使われます。エタノールとは別の成分です。","refs":[{"label":"COSMILE Europe：CETYL ALCOHOL","url":"https://cosmileeurope.eu/inci/detail/2973/cetyl-alcohol/"}]},
  "セテアリルグルコシド":{"use":"乳化","summary":"セタノールやステアリルアルコールに由来する鎖を、グルコースと結びつけた界面活性剤です。主に水と油を混ぜ合わせ、乳液やクリームが分離しにくいようにする用途があります。","refs":[{"label":"COSMILE Europe：CETEARYL GLUCOSIDE","url":"https://cosmileeurope.eu/inci/detail/2903/cetearyl-glucoside/"}]},
  "セテアレス-60ミリスチルグリコール":{"use":"乳化・洗浄","summary":"脂肪族アルコールに由来する油になじむ部分と、水になじむポリオキシエチレン鎖を持つ界面活性剤です。油と水を混ぜる乳化や、洗浄を助ける目的で用いられます。","refs":[{"label":"COSMILE Europe：CETEARETH 60 MYRISTYL GLYCOL","url":"https://cosmileeurope.eu/inci/detail/2888/ceteareth-60-myristyl-glycol/"}]},
  "セリシン":{"use":"整肌・毛髪コンディショニング","summary":"カイコの繭で絹の繊維を覆うタンパク質です。化粧品では肌をすこやかに保ち、髪や肌の表面をなめらかに整える目的で使われます。","refs":[{"label":"COSMILE Europe：SERICIN","url":"https://cosmileeurope.eu/inci/detail/14314/sericin/"}]},
  "セレシン":{"use":"硬さ・粘度調整・結合","summary":"鉱物系のロウを精製して得る炭化水素の混合物です。原料をまとめて固さを出したり、油分の粘度を調整したりするために使われます。","refs":[{"label":"COSMILE Europe：CERESIN","url":"https://cosmileeurope.eu/inci/detail/2840/ceresin/"}]},
  "タルク":{"use":"粉体基剤・すべりの調整","summary":"マグネシウムを含む鉱物を粉末にした原料です。粉末化粧品のかさを整えるほか、塗るときに粉がなめらかに広がるように使われます。","refs":[{"label":"COSMILE Europe：TALC","url":"https://cosmileeurope.eu/inci/detail/15804/talc/"}]},
  "デシルグルコシド":{"use":"洗浄","summary":"糖のグルコースとデシルアルコールを結びつけた界面活性剤です。油分を水になじませるため、洗顔料などで皮脂や汚れをすすぎやすくします。","refs":[{"label":"COSMILE Europe：DECYL GLUCOSIDE","url":"https://cosmileeurope.eu/inci/detail/4177/decyl-glucoside/"}]},
  "デシルテトラデカノール":{"use":"エモリエント（肌を柔らかく保つ）・粘度調整","summary":"炭素の鎖が枝分かれした脂肪族アルコールで、油になじみます。肌表面に油分を補ってなめらかに保つほか、製品のとろみの調整に用いられます。","refs":[{"label":"COSMILE Europe：DECYLTETRADECANOL","url":"https://cosmileeurope.eu/inci/detail/4192/decyltetradecanol/"}]},
  "オリゴペプチド-24":{"use":"整肌","summary":"アミノ酸がいくつかつながったペプチドの一種です。肌をすこやかに保つ目的で使われます。表示名に付いた番号は識別用で、この番号だけからアミノ酸の個数や働きは判断できません。","refs":[{"label":"COSMILE Europe：OLIGOPEPTIDE 24","url":"https://cosmileeurope.eu/inci/detail/9805/oligopeptide-24/"}]},
  "加水分解キシラン":{"use":"整肌","summary":"植物の細胞壁に含まれる多糖類キシランを、水との反応で分解した原料です。肌をすこやかに保つ目的で配合されます。","refs":[{"label":"COSMILE Europe：HYDROLYZED XYLAN","url":"https://cosmileeurope.eu/inci/detail/7041/hydrolyzed-xylan/"}]},
  "加水分解クチナシエキス":{"use":"酸化防止","summary":"クチナシの抽出物を加水分解した成分です。化粧品では酸化を抑える用途に使われます。一般的なクチナシエキスや、クチナシ由来の着色料とは区別されます。","refs":[{"label":"COSMILE Europe：HYDROLYZED GARDENIA FLORIDA EXTRACT","url":"https://cosmileeurope.eu/inci/detail/6861/hydrolyzed-gardenia-florida-extract/"}]},
  "加水分解コーンスターチ":{"use":"保湿・粘度調整","summary":"トウモロコシのデンプンを加水分解し、小さな糖の鎖にした原料です。水分を保つほか、製品のとろみや原料のまとまりを調整する目的で使われます。","refs":[{"label":"COSMILE Europe：HYDROLYZED CORN STARCH","url":"https://cosmileeurope.eu/inci/detail/6835/hydrolyzed-corn-starch/"}]},
  "加水分解コメエキス":{"use":"整肌・毛髪コンディショニング","summary":"米などに由来する抽出物を加水分解し、含まれる成分を小さくした原料です。肌をすこやかに保ったり、髪の手触りを整えたりするために用いられます。","refs":[{"label":"COSMILE Europe：HYDROLYZED RICE EXTRACT","url":"https://cosmileeurope.eu/inci/detail/6962/hydrolyzed-rice-extract/"}]},
  "加水分解酵母エキス":{"use":"整肌","summary":"酵母から取り出したエキスに加水分解を行った原料です。肌をすこやかに保つ目的で用いられ、生きた酵母そのものを指す名称ではありません。","refs":[{"label":"COSMILE Europe：HYDROLYZED YEAST EXTRACT","url":"https://cosmileeurope.eu/inci/detail/7043/hydrolyzed-yeast-extract/"}]},
  "加水分解シロバナルーピンタンパク":{"use":"整肌・毛髪コンディショニング","summary":"シロバナルーピンのタンパク質を小さな断片に分解した原料です。肌をすこやかに保つほか、髪の手触りの調整にも用いられます。","refs":[{"label":"COSMILE Europe：HYDROLYZED LUPINE PROTEIN","url":"https://cosmileeurope.eu/inci/detail/6897/hydrolyzed-lupine-protein/"}]},
  "加水分解酵母":{"use":"整肌・毛髪コンディショニング","summary":"酵母の成分を加水分解して得る原料です。肌をすこやかに保ったり、髪の手触りを整えたりする目的で用いられます。酵母から先にエキスを取り出して分解したものとは表示が異なります。","refs":[{"label":"COSMILE Europe：HYDROLYZED YEAST","url":"https://cosmileeurope.eu/inci/detail/7042/hydrolyzed-yeast/"}]},
  "カフェイン":{"use":"整肌","summary":"コーヒーや茶に含まれる有機化合物です。化粧品では肌をすこやかに保つ整肌目的に使われます。飲んだときの作用が、そのまま肌に塗ったときに得られるわけではありません。","refs":[{"label":"COSMILE Europe：CAFFEINE","url":"https://cosmileeurope.eu/inci/detail/2351/caffeine/"}]},
  "カプロオイルフィトスフィンゴシン":{"use":"整肌・毛髪コンディショニング","summary":"脂質の構成成分の一つであるフィトスフィンゴシンに、脂肪酸のカプロン酸に由来する部分を結びつけた原料です。肌や髪の状態を整える目的で使われます。","refs":[{"label":"COSMILE Europe：CAPROOYL PHYTOSPHINGOSINE","url":"https://cosmileeurope.eu/inci/detail/2564/caprooyl-phytosphingosine/"}]},
  "カラメル":{"use":"着色","summary":"糖を加熱して作る褐色の原料です。化粧品に褐色をつけたり、製品の色合いを調整したりするために使われます。","refs":[{"label":"COSMILE Europe：CARAMEL","url":"https://cosmileeurope.eu/inci/detail/2640/caramel/"}]},
  "カルナウバロウ":{"use":"皮膜形成・エモリエント（肌を柔らかく保つ）","summary":"カルナウバヤシの葉から得る硬い植物性のロウです。肌の表面に薄い膜を作ったり、肌をなめらかに保ったりする目的で使われます。","refs":[{"label":"COSMILE Europe：COPERNICIA CERIFERA CERA","url":"https://cosmileeurope.eu/inci/detail/3787/copernicia-cerifera-cera/"}]},
  "カンテン":{"use":"粘度調整・結合","summary":"紅藻類から得る多糖類を含む原料です。水を含むとゲルを作る性質を利用して、化粧品にとろみをつけたり、原料をまとめたりします。","refs":[{"label":"COSMILE Europe：AGAR","url":"https://cosmileeurope.eu/inci/detail/533/agar/"}]},
  "キシリチルグルコシド":{"use":"保湿","summary":"糖アルコールのキシリトールと、糖の一種であるグルコースを結びつけた成分です。水分を引きつけて保つ性質を利用し、肌のうるおいを保つために使われます。","refs":[{"label":"COSMILE Europe：XYLITYLGLUCOSIDE","url":"https://cosmileeurope.eu/inci/detail/17014/xylitylglucoside/"}]},
  "キャンデリラロウ":{"use":"硬さ・粘度調整・皮膜形成","summary":"キャンデリラという植物から得るロウです。製品に硬さやまとまりを持たせたり、塗った表面に薄い膜を作ったりするために用いられます。","refs":[{"label":"COSMILE Europe：EUPHORBIA CERIFERA CERA","url":"https://cosmileeurope.eu/inci/detail/17595/euphorbia-cerifera-cera/"}]},
  "クエン酸トリエチル":{"use":"香料の基剤・防臭製品の処方","summary":"クエン酸とエタノールから得るエステルで、クエン酸そのものとは性質が異なります。香料を混ぜる基剤や、においを抑える製品の原料に使われます。","refs":[{"label":"COSMILE Europe：TRIETHYL CITRATE","url":"https://cosmileeurope.eu/inci/detail/16392/triethyl-citrate/"}]},
  "グリチルリチン酸アンモニウム":{"use":"整肌","summary":"甘草に含まれるグリチルリチン酸のアンモニウム塩です。化粧品では肌をすこやかに保つために使われます。ジカリウム塩などとは、組み合わさるイオンが異なります。","refs":[{"label":"COSMILE Europe：AMMONIUM GLYCYRRHIZATE","url":"https://cosmileeurope.eu/inci/detail/904/ammonium-glycyrrhizate/"}]},
  "グルコサミン塩酸塩":{"use":"毛髪コンディショニング・帯電防止","summary":"アミノ基を持つ糖であるグルコサミンの塩酸塩です。化粧品では髪の手触りを整えたり、静電気を抑えたりする用途があります。","refs":[{"label":"COSMILE Europe：GLUCOSAMINE HCL","url":"https://cosmileeurope.eu/inci/detail/5893/glucosamine-hcl/"}]},
  "グルコシルヘスペリジン":{"use":"保湿・整肌","summary":"柑橘類に含まれるヘスペリジンにグルコースを結びつけた誘導体です。化粧品では水分を保つためや、肌をすこやかに保つために使われます。","refs":[{"label":"COSMILE Europe：GLUCOSYL HESPERIDIN","url":"https://cosmileeurope.eu/inci/detail/5903/glucosyl-hesperidin/"}]},
  "キダチアロエ葉エキス":{"use":"保湿・整肌","summary":"キダチアロエの葉から得るエキスです。肌のうるおいを保ち、すこやかに整えるために使われます。アロエベラなど別の種から得る原料とは区別されます。","refs":[{"label":"COSMILE Europe：ALOE ARBORESCENS LEAF EXTRACT","url":"https://cosmileeurope.eu/inci/detail/682/aloe-arborescens-leaf-extract/"}]},
  "クマザサエキス":{"use":"整肌","summary":"クマザサの葉などから抽出した成分です。化粧品では肌をすこやかに保つために用いられます。原料規格によって抽出に使う溶媒などが異なります。","refs":[{"label":"COSMILE Europe：SASA VEITCHII LEAF EXTRACT","url":"https://cosmileeurope.eu/inci/detail/14192/sasa-veitchii-leaf-extract/"}]},
  "クリサンテルムインジクムエキス":{"use":"整肌","summary":"キク科の植物クリサンテルム・インジクムから得る抽出物です。肌をすこやかに保つ目的で使用されます。","refs":[{"label":"COSMILE Europe：CHRYSANTHELLUM INDICUM EXTRACT","url":"https://cosmileeurope.eu/inci/detail/3151/chrysanthellum-indicum-extract/"}]},
  "クインスシードエキス":{"use":"整肌・着香","summary":"クインス（マルメロ）の種子から得る抽出物です。肌をすこやかに保ったり、製品に香りを与えたりする用途があります。果実の果肉から得るエキスとは別の原料です。","refs":[{"label":"COSMILE Europe：PYRUS CYDONIA SEED EXTRACT","url":"https://cosmileeurope.eu/inci/detail/13479/pyrus-cydonia-seed-extract/"}]},
  "MA・ジイソブチレン共重合体ナトリウム液":{"use":"皮膜形成","summary":"無水マレイン酸（MA）とジイソブチレンをつないで作った高分子を、ナトリウム塩の水溶液にした原料です。化粧品では塗布した表面に薄い膜を作るために用いられます。","refs":[{"label":"PMDA掲載の医薬部外品原料規格：成分の定義","url":"https://www.pmda.go.jp/files/000240227.pdf#page=2819"},{"label":"欧州委員会：化粧品成分インベントリの用途","url":"https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=378"}]},
  "液化石油ガス":{"use":"噴射剤","summary":"LPGと略されるガスの混合物で、エアゾール容器から内容物を霧や泡として押し出すための噴射剤に使われます。肌に残して働かせる目的の成分ではありません。","refs":[{"label":"欧州特許庁 EP4331685A1：エアゾール化粧料での用途例","url":"https://patentimages.storage.googleapis.com/e9/dd/54/0b8de2299ab620/EP4331685A1.pdf#page=6"}]},
  "パラフィン":{"use":"硬さ・粘度調整","summary":"石油から精製する固体の炭化水素の混合物です。油性の化粧品に硬さを出し、形やとろみを調整するために用いられます。液状の流動パラフィンとは性状が異なります。","refs":[{"label":"COSMILE Europe：PARAFFIN","url":"https://cosmileeurope.eu/inci/detail/18766/paraffin/"}]},
  "ブチルカルバミン酸ヨウ化プロピニル":{"use":"防腐","summary":"ヨウ素を含む有機化合物で、IPBCとも呼ばれます。化粧品の中でカビなどの微生物が増えにくくなるように使われます。","refs":[{"label":"COSMILE Europe：IODOPROPYNYL BUTYLCARBAMATE","url":"https://cosmileeurope.eu/inci/detail/7307/iodopropynyl-butylcarbamate/"}]},
  "ラウリルグルコシド":{"use":"洗浄","summary":"糖の一種のグルコースとラウリルアルコールを結びつけた界面活性剤です。肌や髪の表面の油汚れを水になじませ、すすぎやすくするために使われます。","refs":[{"label":"COSMILE Europe：LAURYL GLUCOSIDE","url":"https://cosmileeurope.eu/inci/detail/8133/lauryl-glucoside/"}]},
  "ラウラミドプロピルベタイン":{"use":"洗浄・起泡補助","summary":"脂肪酸の一種のラウリン酸に由来する部分と、水になじむベタイン型の部分を持つ界面活性剤です。洗浄製品で油汚れをすすぎやすくし、泡立ちを助けます。","refs":[{"label":"COSMILE Europe：LAURAMIDOPROPYL BETAINE","url":"https://cosmileeurope.eu/inci/detail/8005/lauramidopropyl-betaine/"}]},
  "ラウラミンオキシド":{"use":"洗浄・起泡補助","summary":"油になじむラウリル基と、水になじむアミンオキシド部分を持つ界面活性剤です。洗浄料で油汚れを落としやすくし、他の洗浄成分と組み合わせて泡立ちやとろみを整えます。","refs":[{"label":"COSMILE Europe：LAURAMINE OXIDE","url":"https://cosmileeurope.eu/inci/detail/8012/lauramine-oxide/"}]},
  "ラウロイルリシン":{"use":"整肌・粘度調整","summary":"脂肪酸のラウリン酸と、アミノ酸のリシンを結びつけた成分です。肌の状態を整える用途のほか、製品の粘度を調整する用途があります。","refs":[{"label":"COSMILE Europe：LAUROYL LYSINE","url":"https://cosmileeurope.eu/inci/detail/8096/lauroyl-lysine/"}]},
  "ポリソルベート65":{"use":"乳化","summary":"糖アルコールに由来するソルビタンを基に、水になじむ鎖と脂肪酸を組み合わせた界面活性剤です。製品中で油分と水分が分かれにくいように混ぜるために使われます。","refs":[{"label":"COSMILE Europe：POLYSORBATE 65","url":"https://cosmileeurope.eu/inci/detail/12496/polysorbate-65/"}]},
  "(C12-20)アルキルグルコシド":{"use":"乳化・洗浄","summary":"炭素数12～20の脂肪族アルコールに、糖の一種のグルコースを結びつけた界面活性剤です。製品の水分と油分を混ぜるほか、洗い流す製品の洗浄にも使われます。","refs":[{"label":"COSMILE Europe：C12 20 ALKYL GLUCOSIDE","url":"https://cosmileeurope.eu/inci/detail/2189/c12-20-alkyl-glucoside/"}]},
  "(C20-40)パレス-10":{"use":"乳化・洗浄","summary":"炭素数20～40のアルコールに、水になじむポリオキシエチレン鎖を結びつけた界面活性剤です。油分と水分の乳化や、汚れをすすぎやすくする洗浄用途に使われます。","refs":[{"label":"COSMILE Europe：C20 40 PARETH 10","url":"https://cosmileeurope.eu/inci/detail/2258/c20-40-pareth-10/"}]},
  "水添レシチン":{"use":"乳化・整肌","summary":"リン脂質を含むレシチンに水素を付加して加工した成分です。水になじむ部分と油になじむ部分を持つため、製品中で油と水を乳化するために使われます。","refs":[{"label":"COSMILE Europe：HYDROGENATED LECITHIN","url":"https://cosmileeurope.eu/inci/detail/6653/hydrogenated-lecithin/"}]},
  "水酸化レシチン":{"use":"乳化・整肌","summary":"レシチンに水酸基を加えた原料です。水と油の両方になじむ性質を利用して乳化に使われます。レシチンに水素を加えた水添レシチンとは加工が異なります。","refs":[{"label":"COSMILE Europe：HYDROXYLATED LECITHIN","url":"https://cosmileeurope.eu/inci/detail/7124/hydroxylated-lecithin/"}]},
  "ラウリン酸ポリエチレングリコール-80ソルビタン":{"use":"洗浄","summary":"ソルビタンにラウリン酸と、水になじむポリオキシエチレン鎖を結びつけた成分です。洗い流す製品で、皮脂などの油分がすすぎの水になじむようにするために用いられます。","refs":[{"label":"COSMILE Europe：PEG 80 SORBITAN LAURATE","url":"https://cosmileeurope.eu/inci/detail/11128/peg-80-sorbitan-laurate/"}]},
  "ポリオキシプロピレン-2コカミド":{"use":"洗浄・粘度調整","summary":"ヤシ油脂肪酸に由来するコカミドに、ポリオキシプロピレン鎖を付けた成分です。洗い流す製品で油汚れをすすぎやすくしたり、液のとろみを調整したりします。","refs":[{"label":"COSMILE Europe：PPG 2 COCAMIDE","url":"https://cosmileeurope.eu/inci/detail/12907/ppg-2-cocamide/"}]},
  "ポリオキシエチレンセテアリルエーテル":{"use":"乳化・洗浄","summary":"セチルアルコールとステアリルアルコールの混合物に、水になじむポリオキシエチレン鎖を結びつけた成分です。例えばセテアレス-20は、油と水を乳化したり、洗浄を助けたりするために使われます。","refs":[{"label":"COSMILE Europe：CETEARETH 20","url":"https://cosmileeurope.eu/inci/detail/2865/ceteareth-20/"}]},
  "ヤシ油脂肪酸N-メチルエタノールアミド":{"use":"起泡補助・粘度調整","summary":"ヤシ油の脂肪酸とN-メチルエタノールアミンを結びつけた成分です。洗い流す製品で泡立ちを助け、液のとろみを調整する目的で使われます。","refs":[{"label":"COSMILE Europe：COCAMIDE METHYL MEA","url":"https://cosmileeurope.eu/inci/detail/3595/cocamide-methyl-mea/"}]},
  "ヒドロキシメトキシベンゾフェノンスルホン酸ナトリウム":{"use":"紫外線吸収・光安定化","summary":"ベンゾフェノン系の紫外線吸収剤に、水になじみやすいスルホン酸ナトリウムの部分が付いた成分です。紫外線を吸収し、製品が光で変化しにくくなるようにする用途もあります。","refs":[{"label":"COSMILE Europe：BENZOPHENONE 5","url":"https://cosmileeurope.eu/inci/detail/1579/benzophenone-5/"}]},
  "ヤシ油アルキルグルコシド":{"use":"洗浄・起泡","summary":"ヤシ油由来の脂肪族アルコールとグルコースを結びつけた界面活性剤です。皮脂などの油分を水で落としやすくし、洗顔料やシャンプーの泡立ちを助けます。","refs":[{"label":"COSMILE Europe：COCO GLUCOSIDE","url":"https://cosmileeurope.eu/inci/detail/3641/coco-glucoside/"}]},
  "ヒドロキシエチルウレア":{"use":"保湿","summary":"尿素の構造に水となじむヒドロキシエチル基を加えた誘導体です。水分を引きつけて保ち、肌の乾燥を防ぐために使われます。尿素そのものとは別の原料です。","refs":[{"label":"COSMILE Europe：HYDROXYETHYL UREA","url":"https://cosmileeurope.eu/inci/detail/7106/hydroxyethyl-urea/"}]},
  "ヒドロキシプロピルグアーガム":{"use":"増粘・乳化安定化","summary":"グアー豆の種子から得るグアーガムを加工した多糖類です。製品にとろみをつけたり、乳液などで水と油の混ざった状態を保ったりするために使われます。","refs":[{"label":"COSMILE Europe：HYDROXYPROPYL GUAR","url":"https://cosmileeurope.eu/inci/detail/7166/hydroxypropyl-guar/"}]},
  "ヒドロキシプロピルデンプン":{"use":"粘度調整","summary":"デンプンにヒドロキシプロピル基を付けた加工デンプンです。液状の化粧品にとろみをつけるなど、製品の粘度を整えて扱いやすくする目的に使われます。","refs":[{"label":"COSMILE Europe：HYDROXYPROPYL STARCH","url":"https://cosmileeurope.eu/inci/detail/7176/hydroxypropyl-starch/"}]},
  "ヒドロキシプロリン":{"use":"整肌・毛髪コンディショニング","summary":"アミノ酸のプロリンに水酸基が付いた構造の成分です。肌をすこやかに保ったり、髪の手触りを整えたりするために用いられます。","refs":[{"label":"COSMILE Europe：HYDROXYPROLINE","url":"https://cosmileeurope.eu/inci/detail/7143/hydroxyproline/"}]},
  "ピロリドンカルボン酸":{"use":"保湿","summary":"PCAやピログルタミン酸とも呼ばれる、水になじむ有機酸です。水分を引きつけて保つ性質を利用して、肌にうるおいを保つために配合されます。","refs":[{"label":"COSMILE Europe：PCA","url":"https://cosmileeurope.eu/inci/detail/10309/pca/"}]},
  "フルクトース":{"use":"保湿","summary":"果糖とも呼ばれる、水に溶けやすい糖です。水分を引きつける性質を利用し、肌や製品の水分が失われにくいように用いられます。","refs":[{"label":"COSMILE Europe：FRUCTOSE","url":"https://cosmileeurope.eu/inci/detail/5723/fructose/"}]},
  "プロリン":{"use":"整肌・毛髪コンディショニング","summary":"分子に環状の構造を持つアミノ酸の一種です。肌をすこやかに保ったり、髪の手触りを整えたりする目的で配合されます。","refs":[{"label":"COSMILE Europe：PROLINE","url":"https://cosmileeurope.eu/inci/detail/13164/proline/"}]},
  "ベヘン酸":{"use":"乳化・洗浄","summary":"炭素22個がつながった、長い鎖を持つ脂肪酸です。化粧品では油と水を混ぜる乳化や洗浄の用途があります。ベヘニルアルコールとは分子の末端の構造が異なります。","refs":[{"label":"COSMILE Europe：BEHENIC ACID","url":"https://cosmileeurope.eu/inci/detail/1525/behenic-acid/"}]},
  "ポリイソブテン":{"use":"皮膜形成・粘度調整","summary":"イソブテンという炭化水素を多数つなげた高分子です。製品のとろみやまとまりを調整したり、塗った表面に薄い膜を作ったりするために使われます。","refs":[{"label":"COSMILE Europe：POLYISOBUTENE","url":"https://cosmileeurope.eu/inci/detail/12319/polyisobutene/"}]},
  "ポリエチレン":{"use":"皮膜形成・粘度調整","summary":"エチレンを多数つなげた高分子です。化粧品では表面に薄い膜を作る原料や、とろみを調整する原料に使われます。規格によって粒子やワックス状などの違いがあります。","refs":[{"label":"COSMILE Europe：POLYETHYLENE","url":"https://cosmileeurope.eu/inci/detail/12056/polyethylene/"}]},
  "ポリメタクリル酸メチル":{"use":"皮膜形成","summary":"メタクリル酸メチルを多数つなげたアクリル系の高分子です。塗布したところに薄い膜を作るなど、製品の仕上がりを整える目的で使われます。","refs":[{"label":"COSMILE Europe：POLYMETHYL METHACRYLATE","url":"https://cosmileeurope.eu/inci/detail/12336/polymethyl-methacrylate/"}]},
  "マイクロクリスタリンワックス":{"use":"硬さ・粘度調整","summary":"石油から精製する、結晶が細かい炭化水素系のワックスです。油性の製品に硬さや粘りを持たせ、スティックやバームなどのまとまりを調整します。","refs":[{"label":"COSMILE Europe：MICROCRYSTALLINE WAX","url":"https://cosmileeurope.eu/inci/detail/22305/microcrystalline-wax/"}]},
  "マルトデキストリン":{"use":"結合・吸収","summary":"デンプンを加水分解して得る、ブドウ糖がいくつかつながった成分の混合物です。粉末原料をまとめたり、液体を取り込む基剤として用いたりする用途があります。","refs":[{"label":"COSMILE Europe：MALTODEXTRIN","url":"https://cosmileeurope.eu/inci/detail/8624/maltodextrin/"}]},
  "マンニトール":{"use":"保湿・結合","summary":"糖に似た構造を持つ糖アルコールの一種です。水分を保つ保湿剤として使われるほか、粉末などの原料をまとめる結合剤にも使われます。","refs":[{"label":"COSMILE Europe：MANNITOL","url":"https://cosmileeurope.eu/inci/detail/8681/mannitol/"}]},
  "レシチン":{"use":"乳化・エモリエント（肌を柔らかく保つ）","summary":"水になじむ部分と油になじむ部分を持つリン脂質を含む原料です。水と油を乳化するためや、肌をなめらかに保つために配合されます。由来や精製方法でリン脂質の組成は変わります。","refs":[{"label":"COSMILE Europe：LECITHIN","url":"https://cosmileeurope.eu/inci/detail/8209/lecithin/"}]},
  "リンゴ酸":{"use":"pH調整","summary":"ヒドロキシコハク酸とも呼ばれる有機酸です。製品の酸性・アルカリ性の度合いを調整し、目的とするpHに保つために用いられます。","refs":[{"label":"COSMILE Europe：MALIC ACID","url":"https://cosmileeurope.eu/inci/detail/8603/malic-acid/"},{"label":"厚生労働省：DL-リンゴ酸の名称・化学情報","url":"https://anzeninfo.mhlw.go.jp/anzen/gmsds/6915-15-7.html"}]},
  "ロイシン":{"use":"整肌・毛髪コンディショニング","summary":"炭素の鎖が枝分かれしたアミノ酸の一種です。外用の化粧品では、肌をすこやかに保ったり、髪の手触りを整えたりする目的で配合されます。","refs":[{"label":"COSMILE Europe：LEUCINE","url":"https://cosmileeurope.eu/inci/detail/8252/leucine/"}]},
  "合成ワックス":{"use":"硬さ・粘度調整・結合","summary":"主に炭化水素から作る合成のワックスです。化粧品の硬さや粘度を整えたり、原料同士をまとめたりするために使われます。原料規格ごとに硬さや溶ける温度が異なります。","refs":[{"label":"COSMILE Europe：SYNTHETIC WAX","url":"https://cosmileeurope.eu/inci/detail/15771/synthetic-wax/"}]},
  "合成金雲母":{"use":"粉体基剤・粘度調整","summary":"金雲母に似た構造を人工的に作った鉱物系の粉体です。製品のかさや粘度を調整するために配合されます。顔料で表面を覆った複合粉体とは区別されます。","refs":[{"label":"COSMILE Europe：SYNTHETIC FLUORPHLOGOPITE","url":"https://cosmileeurope.eu/inci/detail/15764/synthetic-fluorphlogopite/"}]},
  "1,2-ヘキサンジオール":{"use":"溶剤・整肌","summary":"炭素が6個つながった鎖に水酸基が2つ付いた成分です。ほかの成分を溶かして製品に均一に混ぜるためや、肌をすこやかに保つために使われます。","refs":[{"label":"COSMILE Europe：1 2 HEXANEDIOL","url":"https://cosmileeurope.eu/inci/detail/5/1-2-hexanediol/"}]},
  "異性化糖":{"use":"保湿","summary":"糖を別の分子構造に変える処理で得られる、糖類の混合物です。水分を引きつけて保つため、化粧品では肌のうるおいを保つ目的で使われます。","refs":[{"label":"COSMILE Europe：SACCHARIDE ISOMERATE","url":"https://cosmileeurope.eu/inci/detail/13941/saccharide-isomerate/"}]},
  "グリコーゲン":{"use":"保湿・整肌","summary":"ブドウ糖が枝分かれしながら多数つながった多糖類です。水分を保つ性質を利用し、肌のうるおいを保つ目的で用いられます。由来や規格は原料ごとに異なります。","refs":[{"label":"COSMILE Europe：GLYCOGEN","url":"https://cosmileeurope.eu/inci/detail/6112/glycogen/"}]},
  "グルコース":{"use":"保湿","summary":"ブドウ糖とも呼ばれる、水に溶ける単糖です。水分を引きつける性質を利用して、製品や肌のうるおいを保つために使われます。","refs":[{"label":"COSMILE Europe：GLUCOSE","url":"https://cosmileeurope.eu/inci/detail/5897/glucose/"}]},
  "シクロデキストリン":{"use":"吸収・成分の保持","summary":"デンプンから作る、ブドウ糖が環状につながった成分です。環の内側に取り込める大きさの分子を抱え込む性質があり、化粧品では成分の保持などに利用されます。","refs":[{"label":"COSMILE Europe：CYCLODEXTRIN","url":"https://cosmileeurope.eu/inci/detail/4013/cyclodextrin/"},{"label":"欧州医薬品庁：シクロデキストリンの構造と包接","url":"https://www.ema.europa.eu/en/documents/scientific-guideline/questions-and-answers-cyclodextrins-used-excipients-medicinal-products-human-use_en.pdf#page=4"}]},
  "デキストリン":{"use":"結合・粘度調整","summary":"デンプンを小さく分解して得る糖質の混合物です。粉末状の原料をまとめたり、製品の粘度を調整したりする目的に用いられます。","refs":[{"label":"COSMILE Europe：DEXTRIN","url":"https://cosmileeurope.eu/inci/detail/4244/dextrin/"}]},
  "パルミチン酸デキストリン":{"use":"油の増粘・ゲル化","summary":"デンプン由来のデキストリンに脂肪酸のパルミチン酸を結びつけた成分です。リップグロスやクリームなどの油分にとろみをつけ、油が流れにくいゲル状にするために配合されます。","refs":[{"label":"千葉製粉：レオパール（パルミチン酸デキストリンの規格・用途）","url":"https://www.chiba-seifun.co.jp/ct01/sc01_10/sc01_10_1/"}]},
  "クロルフェネシン":{"use":"防腐","summary":"塩素を含む芳香環と、二つの水酸基を持つ部分が結びついた有機化合物です。化粧品の中で細菌やカビなどが増えにくくなるように配合されます。","refs":[{"label":"COSMILE Europe：CHLORPHENESIN","url":"https://cosmileeurope.eu/inci/detail/3114/chlorphenesin/"}]},
  "香料":{"use":"着香・原料臭のマスキング","summary":"製品や肌に香りをつけたり、原料そのもののにおいを目立ちにくくしたりする成分の総称です。天然由来や合成などの香り成分を単独で、または組み合わせて使います。「香料」の表示だけでは各成分の内訳はわかりません。","refs":[{"label":"COSMILE Europe：香料の用途","url":"https://cosmileeurope.eu/inci/substancegroup/18/perfume-fragrances/"}]},
  "酸化スズ":{"use":"不透明化・基剤","summary":"スズと酸素からなる無機粉体です。化粧品では粉体のかさを調整する基剤として使われるほか、光の透過を抑えて製品を不透明にするために用いられます。","refs":[{"label":"COSMILE Europe：TIN OXIDE","url":"https://cosmileeurope.eu/inci/detail/16202/tin-oxide/"}]},
  "酸化マグネシウム":{"use":"吸収・pH調整","summary":"マグネシウムと酸素からなる無機粉体です。製品中の液体を取り込む吸収材や、酸性・アルカリ性の度合いを調整するための成分に用いられます。","refs":[{"label":"COSMILE Europe：MAGNESIUM OXIDE","url":"https://cosmileeurope.eu/inci/detail/8548/magnesium-oxide/"}]},
  "ジエチルアミノヒドロキシベンゾイル安息香酸ヘキシル":{"use":"紫外線吸収（UVA）","summary":"DHHBとも呼ばれる有機紫外線吸収剤で、主に紫外線のうちUVAを吸収します。日焼け止めなどの紫外線防御に使われるほか、製品自体を光による変化から守る用途もあります。","refs":[{"label":"COSMILE Europe：DIETHYLAMINO HYDROXYBENZOYL HEXYL BENZOATE","url":"https://cosmileeurope.eu/inci/detail/4397/diethylamino-hydroxybenzoyl-hexyl-benzoate/"}]},
  "水酸化アルミニウム":{"use":"不透明化・粘度調整","summary":"アルミニウムを含む無機化合物です。化粧品の透明感を抑えて不透明にしたり、製品のとろみを調整したりするために使われます。","refs":[{"label":"COSMILE Europe：ALUMINUM HYDROXIDE","url":"https://cosmileeurope.eu/inci/detail/767/aluminum-hydroxide/"}]},
  "デヒドロ酢酸ナトリウム":{"use":"防腐","summary":"デヒドロ酢酸をナトリウム塩にした成分です。化粧品の中で微生物が増えるのを抑え、製品の品質を保つために配合されます。","refs":[{"label":"COSMILE Europe：SODIUM DEHYDROACETATE","url":"https://cosmileeurope.eu/inci/detail/14746/sodium-dehydroacetate/"}]},
  "トリエタノールアミン":{"use":"pH調整・乳化補助","summary":"水になじむアルカリ性の成分で、化粧品のpHを調整するために使われます。脂肪酸と組み合わせるとその塩ができ、油と水を混ぜるためにも利用されます。","refs":[{"label":"COSMILE Europe：TRIETHANOLAMINE","url":"https://cosmileeurope.eu/inci/detail/16384/triethanolamine/"}]},
  "フェノキシエタノール":{"use":"防腐","summary":"フェノキシ基とアルコールの構造をあわせ持つ有機化合物です。化粧品の中で細菌などの微生物が増えるのを抑え、製品の品質を保つために用いられます。","refs":[{"label":"COSMILE Europe：PHENOXYETHANOL","url":"https://cosmileeurope.eu/inci/detail/11555/phenoxyethanol/"}]},
  "ポリクオタニウム-7":{"use":"皮膜形成・帯電防止","summary":"正の電荷を持つ部分が組み込まれた高分子です。髪などの表面に薄い膜を作ったり、髪が静電気で広がりにくくなるようにしたりするために使われます。","refs":[{"label":"COSMILE Europe：POLYQUATERNIUM 7","url":"https://cosmileeurope.eu/inci/detail/12438/polyquaternium-7/"}]},
  "サリチル酸亜鉛":{"use":"微生物の増殖抑制","summary":"サリチル酸を亜鉛と組み合わせた塩です。化粧品では微生物の増殖を抑える目的に用いられます。サリチル酸を単独で用いる場合と同じ用途とは限りません。","refs":[{"label":"COSMILE Europe：ZINC SALICYLATE","url":"https://cosmileeurope.eu/inci/detail/17143/zinc-salicylate/"}]},
  "ジステアリン酸アルミニウム":{"use":"粘度調整・乳化安定化","summary":"脂肪酸のステアリン酸をアルミニウムと組み合わせた塩です。油と水を混ぜた製品を分離しにくくしたり、製品の粘度を調整したりするために使われます。","refs":[{"label":"COSMILE Europe：ALUMINUM DISTEARATE","url":"https://cosmileeurope.eu/inci/detail/763/aluminum-distearate/"}]},
  "シリル化処理無水ケイ酸":{"use":"粘度調整・粉体の固まり防止","summary":"無水ケイ酸（シリカ）の表面を加工して、油になじみやすくした粉体です。製品にとろみをつけたり、粉が固まってダマになるのを抑えたりします。","refs":[{"label":"COSMILE Europe：SILICA SILYLATE","url":"https://cosmileeurope.eu/inci/detail/14428/silica-silylate/"},{"label":"Evonik：表面処理したシリカの技術資料（AEROSIL R 812）","url":"https://products.evonik.com/assets/n_/us/AEROSIL_R_812_EN_TDS_GEN_52001199_en_US.pdf"}]},
  "メトキシケイヒ酸エチルヘキシル":{"use":"紫外線吸収（UVB）","summary":"メトキシケイヒ酸のエステルで、主にUVBを吸収する有機紫外線吸収剤です。日焼け止めなどで、肌に届くUVBを減らす目的で使われます。","refs":[{"label":"COSMILE Europe：ETHYLHEXYL METHOXYCINNAMATE","url":"https://cosmileeurope.eu/inci/detail/5484/ethylhexyl-methoxycinnamate/"}]},
  "硫酸アルミニウムカリウム":{"use":"制汗・収れん","summary":"アルミニウムとカリウムを含む硫酸塩で、カリミョウバンに相当します。汗を抑える製品や、肌を引き締める収れん目的に使用されます。","refs":[{"label":"COSMILE Europe：POTASSIUM ALUM","url":"https://cosmileeurope.eu/inci/detail/12604/potassium-alum/"}]},
  "硫酸バリウム":{"use":"白色着色・不透明化","summary":"水に溶けにくい白色の無機粉体です。製品に白さを出したり、透明感を抑えたりする目的で配合されます。液に溶けるタイプの着色料とは異なります。","refs":[{"label":"COSMILE Europe：BARIUM SULFATE","url":"https://cosmileeurope.eu/inci/detail/1465/barium-sulfate/"}]},
  "硫酸マグネシウム":{"use":"粘度調整・基剤","summary":"マグネシウムの硫酸塩です。製品のとろみを調整したり、基剤として量やかさを整えたりするために使われます。","refs":[{"label":"COSMILE Europe：MAGNESIUM SULFATE","url":"https://cosmileeurope.eu/inci/detail/8562/magnesium-sulfate/"}]},
  "硫酸亜鉛":{"use":"収れん","summary":"亜鉛の硫酸塩です。肌を引き締める収れん目的などに使われます。亜鉛を含む点では同じでも、酸化亜鉛のような粉体の紫外線防御剤とは別の成分です。","refs":[{"label":"COSMILE Europe：ZINC SULFATE","url":"https://cosmileeurope.eu/inci/detail/17146/zinc-sulfate/"}]},
  "硫酸銅":{"use":"整肌","summary":"銅と硫酸イオンからなる無機塩です。化粧品では肌をすこやかに保つ目的で用いられます。ペプチドと銅が結びついた成分などとは異なります。","refs":[{"label":"COSMILE Europe：COPPER SULFATE","url":"https://cosmileeurope.eu/inci/detail/3802/copper-sulfate/"}]},
  "(カプリル酸/カプリン酸)ヤシアルキル":{"use":"エモリエント（肌を柔らかく保つ）","summary":"ヤシ油由来の脂肪族アルコールと、カプリル酸・カプリン酸を組み合わせた油性成分です。肌の表面になじませ、柔らかく保つために使われます。","refs":[{"label":"COSMILE Europe：COCO CAPRYLATE CAPRATE","url":"https://cosmileeurope.eu/inci/detail/3639/coco-caprylate-caprate/"}]},
  "カプリルヒドロキサム酸":{"use":"キレート","summary":"カプリル酸に由来する有機化合物です。金属イオンを捕まえて、製品中の微量の金属が他の成分に及ぼす影響を抑えるために用いられます。","refs":[{"label":"COSMILE Europe：CAPRYLHYDROXAMIC ACID","url":"https://cosmileeurope.eu/inci/detail/2579/caprylhydroxamic-acid/"}]},
  "ヤシ油脂肪酸ジエタノールアミド":{"use":"起泡補助・増粘","summary":"ヤシ油の脂肪酸とジエタノールアミンを結びつけた成分です。洗浄製品の泡立ちを助けたり、液にとろみをつけて使いやすくしたりするために使われます。","refs":[{"label":"COSMILE Europe：COCAMIDE DEA","url":"https://cosmileeurope.eu/inci/detail/3592/cocamide-dea/"}]},
  "コカミドプロピルベタイン":{"use":"洗浄・起泡補助","summary":"ヤシ油の脂肪酸に由来する部分と、水になじむベタイン型の部分を持つ界面活性剤です。洗顔料やシャンプーで汚れをすすぎやすくし、他の洗浄成分と組み合わせて泡立ちやとろみを整えます。","refs":[{"label":"COSMILE Europe：COCAMIDOPROPYL BETAINE","url":"https://cosmileeurope.eu/inci/detail/3599/cocamidopropyl-betaine/"}]},
  "N-オクタノイルグリシン":{"use":"洗浄・皮脂ケア","summary":"脂肪酸のカプリル酸と、アミノ酸のグリシンを結びつけた成分です。カプリロイルグリシンとも呼ばれ、洗浄成分や、皮脂が気になる肌・頭皮向けの処方に使われます。","refs":[{"label":"COSMILE Europe：CAPRYLOYL GLYCINE","url":"https://cosmileeurope.eu/inci/detail/2595/capryloyl-glycine/"},{"label":"PMDA掲載の医薬部外品原料規格：N-オクタノイルグリシン","url":"https://www.pmda.go.jp/files/000240227.pdf#page=778"}]},
  "オオアザミ果実エキス":{"use":"整肌","summary":"オオアザミ（ミルクシスル）の果実から得る抽出物です。肌をすこやかに保つ目的で使われます。同じ植物の種子から得るオオアザミ種子油とは異なります。","refs":[{"label":"COSMILE Europe：SILYBUM MARIANUM FRUIT EXTRACT","url":"https://cosmileeurope.eu/inci/detail/14481/silybum-marianum-fruit-extract/"}]},
  "オドリコソウエキス":{"use":"収れん・着香","summary":"シソ科のオドリコソウから得るエキスです。化粧品では肌を引き締める収れん目的や、製品に香りをつける目的で使われます。","refs":[{"label":"COSMILE Europe：LAMIUM ALBUM EXTRACT","url":"https://cosmileeurope.eu/inci/detail/7940/lamium-album-extract/"}]},
  "オノニスエキス":{"use":"皮脂ケア・整肌","summary":"マメ科の植物オノニスから得る抽出物です。例えばオノニス・スピノサの根のエキスは、皮脂が気になる肌向けの処方や、肌をすこやかに保つ目的で使われます。","refs":[{"label":"COSMILE Europe：ONONIS SPINOSA ROOT EXTRACT","url":"https://cosmileeurope.eu/inci/detail/9877/ononis-spinosa-root-extract/"}]},
  "オレンジ果実エキス":{"use":"整肌・酸化防止","summary":"オレンジの果実から得る抽出物です。肌をすこやかに保つ目的のほか、酸化を抑える用途があります。果皮から採る精油のオレンジ果皮油とは別の原料です。","refs":[{"label":"COSMILE Europe：CITRUS SINENSIS FRUIT EXTRACT","url":"https://cosmileeurope.eu/inci/detail/20349/citrus-sinensis-fruit-extract/"}]},
  "オレンジ果皮油":{"use":"着香","summary":"スイートオレンジの果皮から得る精油です。柑橘の香りをつける目的で使用されます。果実から得るエキスや、植物の種を搾って得る油とは性質が異なります。","refs":[{"label":"COSMILE Europe：CITRUS AURANTIUM DULCIS PEEL OIL","url":"https://cosmileeurope.eu/inci/detail/21738/citrus-aurantium-dulcis-peel-oil/"}]},
  "カシア樹皮エキス":{"use":"着香","summary":"シナモンに使われる樹木の一種、カシアの樹皮から得るエキスです。化粧品では香りをつける用途があります。樹皮から得られる精油とは製法や成分の構成が異なります。","refs":[{"label":"COSMILE Europe：CINNAMOMUM CASSIA BARK EXTRACT","url":"https://cosmileeurope.eu/inci/detail/3341/cinnamomum-cassia-bark-extract/"}]},
  "カンゾウ根エキス":{"use":"整肌・肌をなめらかに保つ","summary":"カンゾウ（甘草）の根から得るエキスです。肌をすこやかに、なめらかに保つ目的で使われます。抽出物全体を指す名称で、グリチルリチン酸やその塩を単独で配合する場合とは異なります。","refs":[{"label":"COSMILE Europe：GLYCYRRHIZA GLABRA ROOT EXTRACT","url":"https://cosmileeurope.eu/inci/detail/6154/glycyrrhiza-glabra-root-extract/"}]},
  "カンゾウ葉エキス":{"use":"整肌","summary":"カンゾウ（甘草）の葉から得るエキスで、肌をすこやかに保つために配合されます。根を原料とするカンゾウ根エキスとは、使う部位が異なります。","refs":[{"label":"COSMILE Europe：GLYCYRRHIZA GLABRA LEAF EXTRACT","url":"https://cosmileeurope.eu/inci/detail/6150/glycyrrhiza-glabra-leaf-extract/"}]},
  "キュウリ果実エキス":{"use":"整肌・エモリエント（肌を柔らかく保つ）","summary":"キュウリの果実から得るエキスです。肌をすこやかに、柔らかく保つ目的に用いられます。果実から成分を取り出した原料で、果汁そのものとは区別されます。","refs":[{"label":"COSMILE Europe：CUCUMIS SATIVUS FRUIT EXTRACT","url":"https://cosmileeurope.eu/inci/detail/3938/cucumis-sativus-fruit-extract/"}]},
  "セイヨウシロヤナギ樹皮エキス":{"use":"整肌・収れん","summary":"セイヨウシロヤナギの樹皮から得るエキスです。肌をすこやかに保ったり、引き締めたりする目的で使われます。樹皮の抽出物なので、サリチル酸を単独で配合したものとは異なります。","refs":[{"label":"COSMILE Europe：SALIX ALBA BARK EXTRACT","url":"https://cosmileeurope.eu/inci/detail/14080/salix-alba-bark-extract/"}]},
  "セイヨウネズ果実エキス":{"use":"着香・整肌","summary":"ジュニパーベリーと呼ばれるセイヨウネズの実から得る抽出物です。化粧品に香りをつけたり、肌をすこやかに保ったりする目的で用いられます。","refs":[{"label":"COSMILE Europe：JUNIPERUS COMMUNIS FRUIT EXTRACT","url":"https://cosmileeurope.eu/inci/detail/7669/juniperus-communis-fruit-extract/"}]},
  "ゼニアオイエキス":{"use":"整肌・エモリエント（肌を柔らかく保つ）","summary":"アオイ科のゼニアオイから成分を取り出したエキスです。肌のきめを整えたり、肌を柔らかく、なめらかに保ったりする目的で使われます。","refs":[{"label":"COSMILE Europe：MALVA SYLVESTRIS EXTRACT","url":"https://cosmileeurope.eu/inci/detail/8637/malva-sylvestris-extract/"}]},
  "センチフォリアバラ花エキス":{"use":"着香・整肌","summary":"花びらが重なるバラの一種、センチフォリアバラの花から得るエキスです。バラの香りを与えたり、肌をすこやかに保ったりする目的で用いられます。バラの精油や花水とは別の原料です。","refs":[{"label":"COSMILE Europe：ROSA CENTIFOLIA FLOWER EXTRACT","url":"https://cosmileeurope.eu/inci/detail/13797/rosa-centifolia-flower-extract/"}]},
  "シソ葉エキス":{"use":"整肌・着香","summary":"シソの葉から得るエキスです。肌をすこやかに保つほか、香りをつける目的で使用されます。エゴマなど同じ種の植物でも、種子を搾った油とは別の原料です。","refs":[{"label":"COSMILE Europe：PERILLA FRUTESCENS LEAF EXTRACT","url":"https://cosmileeurope.eu/inci/detail/11457/perilla-frutescens-leaf-extract/"}]},
  "センブリエキス":{"use":"整肌","summary":"リンドウ科の植物、センブリから得る抽出物です。化粧品では肌をすこやかに保つ目的で使われます。医薬部外品での効能は個別製品の承認内容に従います。","refs":[{"label":"COSMILE Europe：SWERTIA JAPONICA EXTRACT","url":"https://cosmileeurope.eu/inci/detail/15747/swertia-japonica-extract/"}]},
  "オリザノール":{"use":"整肌","summary":"米ぬかなどに含まれる脂溶性成分で、フェルラ酸と植物ステロールなどが結びついた成分の混合物です。化粧品では肌をすこやかに保つために使われます。","refs":[{"label":"COSMILE Europe：ORYZANOL","url":"https://cosmileeurope.eu/inci/detail/9980/oryzanol/"},{"label":"オリザ油化：γ-オリザノール技術資料（成分組成）","url":"https://www.oryza.co.jp/pdf/japanese/gamma-oryzanolj%203.0.pdf"}]},
  "ドクダミエキス":{"use":"整肌","summary":"ドクダミから得るエキスで、肌をすこやかに保つ目的に使われます。植物から成分をまとめて取り出した原料で、単一の化合物を指す名称ではありません。","refs":[{"label":"COSMILE Europe：HOUTTUYNIA CORDATA EXTRACT","url":"https://cosmileeurope.eu/inci/detail/6534/houttuynia-cordata-extract/"}]},
  "バクモンドウエキス":{"use":"保湿","summary":"ジャノヒゲの根がふくらんだ貯蔵根（麦門冬）から得るエキスです。化粧品では肌にうるおいを与え、乾燥を防ぐ目的で用いられます。","refs":[{"label":"日油：バクモンドウエキスBG（原料規格・用途）","url":"https://www.nof.co.jp/contents/cosmeticlounge/material/ophiopogonbg.html"}]},
  "スギナエキス":{"use":"収れん・エモリエント（肌を柔らかく保つ）","summary":"ツクシと同じ植物であるスギナから得るエキスです。肌を引き締める収れん目的や、肌を柔らかく保つために使われます。","refs":[{"label":"COSMILE Europe：EQUISETUM ARVENSE EXTRACT","url":"https://cosmileeurope.eu/inci/detail/5271/equisetum-arvense-extract/"}]},
  "ビート根エキス":{"use":"整肌","summary":"ビートの根から得るエキスです。肌をすこやかに保つために配合されます。根の抽出物を指す名称で、ビートから得られる色素やベタインを単独で配合する場合とは異なります。","refs":[{"label":"COSMILE Europe：BETA VULGARIS ROOT EXTRACT","url":"https://cosmileeurope.eu/inci/detail/1635/beta-vulgaris-root-extract/"}]},
  "ハルパゴフィタム根エキス":{"use":"整肌","summary":"デビルズクローと呼ばれるハルパゴフィタムの根から得る抽出物です。化粧品では肌をすこやかに保つ目的で使われます。食品や生薬としての使われ方とは別です。","refs":[{"label":"COSMILE Europe：HARPAGOPHYTUM PROCUMBENS ROOT EXTRACT","url":"https://cosmileeurope.eu/inci/detail/6247/harpagophytum-procumbens-root-extract/"}]},
  "フユボダイジュ花エキス":{"use":"整肌","summary":"フユボダイジュ（小葉のシナノキ）の花から得るエキスです。肌をすこやかに保つ目的で用いられます。名前の似た植物や、葉・樹皮など別の部位のエキスとは区別されます。","refs":[{"label":"COSMILE Europe：TILIA CORDATA FLOWER EXTRACT","url":"https://cosmileeurope.eu/inci/detail/16182/tilia-cordata-flower-extract/"}]},
  "エナンチアクロランタ樹皮エキス":{"use":"整肌","summary":"アフリカンイエローウッドとも呼ばれる樹木、エナンチアクロランタの樹皮から得るエキスです。肌をすこやかに保つ目的で使われます。","refs":[{"label":"COSMILE Europe：ENANTIA CHLORANTHA BARK EXTRACT","url":"https://cosmileeurope.eu/inci/detail/5234/enantia-chlorantha-bark-extract/"}]},
  "オレアノール酸":{"use":"整肌","summary":"炭素の骨格が5つの環を作っているトリテルペンの一種です。化粧品では肌をすこやかに保つ整肌目的で用いられます。","refs":[{"label":"COSMILE Europe：OLEANOLIC ACID","url":"https://cosmileeurope.eu/inci/detail/9720/oleanolic-acid/"},{"label":"EMBL-EBI ChEBI：オレアノール酸の化学構造","url":"https://www.ebi.ac.uk/chebi/CHEBI:37659"}]},
  "オレフィン(C14-16)スルホン酸ナトリウム":{"use":"洗浄・起泡","summary":"炭素数14～16を中心とした鎖を持つ、スルホン酸系の界面活性剤です。洗顔料やシャンプーなどで泡を作り、油汚れを水に分散させてすすぎやすくします。","refs":[{"label":"COSMILE Europe：SODIUM C14 16 OLEFIN SULFONATE","url":"https://cosmileeurope.eu/inci/detail/14614/sodium-c14-16-olefin-sulfonate/"}]},
  "ココイルイセチオン酸ナトリウム":{"use":"洗浄","summary":"ヤシ油脂肪酸とイセチオン酸を結びつけて作るナトリウム塩です。水と油分の境目に働く界面活性剤として、洗い流す製品で皮脂などの汚れを水ですすぎやすくします。","refs":[{"label":"COSMILE Europe：SODIUM COCOYL ISETHIONATE","url":"https://cosmileeurope.eu/inci/detail/14723/sodium-cocoyl-isethionate/"}]},
  "ステアロイルメチルタウリンナトリウム":{"use":"洗浄・起泡","summary":"脂肪酸の一種であるステアリン酸に、メチルタウリンを結びつけた界面活性剤です。泡を立て、皮脂などの油汚れがすすぎの水になじむように使われます。","refs":[{"label":"COSMILE Europe：SODIUM METHYL STEAROYL TAURATE","url":"https://cosmileeurope.eu/inci/detail/14939/sodium-methyl-stearoyl-taurate/"}]},
  "ラウレス硫酸ナトリウム":{"use":"洗浄・起泡","summary":"ラウリルアルコール由来の部分と硫酸基の間に、水になじむポリオキシエチレン鎖を持つ界面活性剤です。シャンプーやボディ洗浄料で、泡を立てて皮脂などをすすぎやすくします。","refs":[{"label":"COSMILE Europe：SODIUM LAURETH SULFATE","url":"https://cosmileeurope.eu/inci/detail/14857/sodium-laureth-sulfate/"}]},
  "ラウリル硫酸ナトリウム":{"use":"洗浄・起泡","summary":"ラウリルアルコール由来の硫酸エステルをナトリウム塩にした界面活性剤です。洗い流す製品で泡を立て、皮脂などの汚れを水で落としやすくします。ラウレス硫酸ナトリウムとは水になじむ鎖の有無が異なります。","refs":[{"label":"COSMILE Europe：SODIUM LAURYL SULFATE","url":"https://cosmileeurope.eu/inci/detail/14906/sodium-lauryl-sulfate/"}]},
  "セチル硫酸ナトリウム":{"use":"洗浄・乳化","summary":"炭素16個の鎖を持つセチルアルコール由来の硫酸エステルのナトリウム塩です。油と水の境目に働くため、汚れをすすぎやすくしたり、製品中の油分を水に分散させたりする目的で用いられます。","refs":[{"label":"COSMILE Europe：SODIUM CETYL SULFATE","url":"https://cosmileeurope.eu/inci/detail/14674/sodium-cetyl-sulfate/"}]},
  "亜硫酸水素ナトリウム":{"use":"酸化防止","summary":"亜硫酸水素イオンを含むナトリウム塩です。酸化に関わる成分と反応する還元剤で、製品の成分が酸化によって変化するのを抑えるために使われます。","refs":[{"label":"COSMILE Europe：SODIUM BISULFITE","url":"https://cosmileeurope.eu/inci/detail/14570/sodium-bisulfite/"}]},
  "メタリン酸ナトリウム":{"use":"キレート・pHの安定化","summary":"リン酸に由来するナトリウム塩です。製品中の金属イオンを捕まえて他の成分への影響を抑えたり、pHが大きく変わらないようにしたりする目的で用いられます。","refs":[{"label":"COSMILE Europe：SODIUM METAPHOSPHATE","url":"https://cosmileeurope.eu/inci/detail/14926/sodium-metaphosphate/"}]},
  "グルタミン酸ジ酢酸四ナトリウム":{"use":"キレート","summary":"グルタミン酸をもとにしたナトリウム塩です。金属イオンを捕まえ、原料や水に含まれる微量の金属が製品の成分に影響しにくくなるようにします。","refs":[{"label":"COSMILE Europe：TETRASODIUM GLUTAMATE DIACETATE","url":"https://cosmileeurope.eu/inci/detail/17638/tetrasodium-glutamate-diacetate/"}]},
  "炭酸ナトリウム":{"use":"pH調整","summary":"炭酸のナトリウム塩で、水に溶けるとアルカリ性を示します。製品の酸性・アルカリ性の度合いを調整し、目的とするpHに保つために使われます。","refs":[{"label":"COSMILE Europe：SODIUM CARBONATE","url":"https://cosmileeurope.eu/inci/detail/14651/sodium-carbonate/"}]},
  "塩化亜鉛":{"use":"収れん","summary":"亜鉛と塩化物イオンからなる無機塩です。化粧品では肌を引き締める収れん目的などに用いられます。","refs":[{"label":"COSMILE Europe：ZINC CHLORIDE","url":"https://cosmileeurope.eu/inci/detail/17098/zinc-chloride/"}]},
  "塩化カリウム":{"use":"粘度調整","summary":"カリウムと塩化物イオンからなる、水に溶ける無機塩です。製品に応じて液のとろみを調整し、扱いやすい粘度にするために用いられます。","refs":[{"label":"COSMILE Europe：POTASSIUM CHLORIDE","url":"https://cosmileeurope.eu/inci/detail/12641/potassium-chloride/"}]},
  "硫酸ナトリウム":{"use":"粘度調整・基剤","summary":"硫酸のナトリウム塩です。製品のとろみを調整したり、粉末などの基剤としてかさを調整したりする用途があります。","refs":[{"label":"COSMILE Europe：SODIUM SULFATE","url":"https://cosmileeurope.eu/inci/detail/15123/sodium-sulfate/"}]},
  "ラウリルグルコースカルボン酸ナトリウム":{"use":"洗浄","summary":"糖の一種であるグルコースを含む、水になじむ部分と、油になじむラウリル基を持つ界面活性剤です。洗い流す製品で、皮脂などの油分を水になじませて落としやすくします。","refs":[{"label":"COSMILE Europe：SODIUM LAURYL GLUCOSE CARBOXYLATE","url":"https://cosmileeurope.eu/inci/detail/14902/sodium-lauryl-glucose-carboxylate/"}]},
  "スルホコハク酸セテアリル二ナトリウム":{"use":"洗浄・起泡・乳化","summary":"セチルアルコールとステアリルアルコールの混合物に由来する部分と、スルホコハク酸由来の部分を持つ界面活性剤です。製品に応じ、汚れをすすぎやすくしたり、泡立ちや乳化を助けたりします。","refs":[{"label":"COSMILE Europe：DISODIUM CETEARYL SULFOSUCCINATE","url":"https://cosmileeurope.eu/inci/detail/4909/disodium-cetearyl-sulfosuccinate/"}]},
  "ペンテト酸5ナトリウム":{"use":"キレート","summary":"ペンテト酸をナトリウム塩にした成分です。製品中の金属イオンを捕まえ、金属が他の成分に及ぼす影響を抑えるために配合されます。","refs":[{"label":"COSMILE Europe：PENTASODIUM PENTETATE","url":"https://cosmileeurope.eu/inci/detail/11412/pentasodium-pentetate/"}]},
  "ピロ亜硫酸ナトリウム":{"use":"酸化防止","summary":"メタ重亜硫酸ナトリウムとも呼ばれる無機塩です。還元剤として、製品中で酸化しやすい成分の変化を抑えるために使われます。","refs":[{"label":"COSMILE Europe：SODIUM METABISULFITE","url":"https://cosmileeurope.eu/inci/detail/14925/sodium-metabisulfite/"}]},
  "無水亜硫酸ナトリウム":{"use":"酸化防止","summary":"結晶水を含まない亜硫酸ナトリウムです。還元剤として、酸化しやすい成分が変化するのを抑えるために製品に配合されます。","refs":[{"label":"COSMILE Europe：SODIUM SULFITE","url":"https://cosmileeurope.eu/inci/detail/15126/sodium-sulfite/"}]},
  "パルミトイルサルコシンナトリウム":{"use":"洗浄","summary":"パルミチン酸と、アミノ酸の一種であるサルコシンから作る界面活性剤です。洗い流す製品で、皮脂などの油分を水に分散させて落としやすくします。","refs":[{"label":"COSMILE Europe：SODIUM PALMITOYL SARCOSINATE","url":"https://cosmileeurope.eu/inci/detail/15002/sodium-palmitoyl-sarcosinate/"}]},
  "ココイルアラニンナトリウム":{"use":"洗浄・起泡","summary":"ヤシ油脂肪酸とアミノ酸のアラニンを結びつけた界面活性剤です。洗顔料などで泡を作り、皮脂などの油汚れを水ですすぎやすくします。","refs":[{"label":"味の素：AMILITE ACS-12 技術資料","url":"https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-AMILITE-ACS-12-E-200729.pdf"}]},
  "ミリストイルメチルタウリンナトリウム":{"use":"洗浄・起泡","summary":"脂肪酸の一種であるミリスチン酸とメチルタウリンから作る界面活性剤です。洗顔料などで泡を作り、油汚れを水ですすぎやすくします。ステアロイル品とは脂肪酸の鎖の長さが異なります。","refs":[{"label":"日光ケミカルズ（上海）：NIKKOL MMT","url":"https://www.nikkol.cn/index.asp?categoryid=73&id=420&page=details"}]},
  "イソステアリン酸ポリエチレングリコール-10":{"use":"乳化・洗浄","summary":"枝分かれのある脂肪酸（イソステアリン酸）とポリエチレングリコール（PEG）を結びつけた成分です。油と水を細かく混ぜたり、洗い流す製品で油汚れを水ですすぎやすくしたりするために使われます。","refs":[{"label":"COSMILE Europe：PEG-10 Isostearate","url":"https://cosmileeurope.eu/inci/detail/10350/peg-10-isostearate/"}]},
  "イソステアリン酸ポリオキシエチレンソルビタン":{"use":"乳化","summary":"ソルビタンに水になじむポリオキシエチレン鎖と、油になじむイソステアリン酸を結びつけた界面活性剤です。例えば20モル付加品は、化粧料の油分を水に細かく分散させる乳化剤に使われます。","refs":[{"label":"日本国特許 JP5053557B2：ポリオキシエチレンソルビタン脂肪酸エステルの使用例","url":"https://patents.google.com/patent/JP5053557B2/ja"}]},
  "イソステアリン酸ポリオキシエチレン水添ヒマシ油":{"use":"乳化・可溶化","summary":"水添ヒマシ油に水になじむ鎖を加え、さらにイソステアリン酸と結びつけた成分です。水と油を混ぜるほか、原料規格によっては少量の油分や香料を水に均一に混ぜる可溶化に用いられます。","refs":[{"label":"日本エマルジョン：EMALEX RWIS-100系","url":"https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf"}]},
  "オレイン酸ポリオキシエチレン(6)ソルビタン":{"use":"乳化","summary":"ソルビタンをもとに、水になじむポリオキシエチレン鎖と油になじむオレイン酸を結びつけた成分です。（6）は鎖をつくる単位の平均数を表します。製品の水と油を分離しにくくするために用いられます。","refs":[{"label":"COSMILE Europe：PEG-6 Sorbitan Oleate","url":"https://cosmileeurope.eu/inci/detail/10975/peg-6-sorbitan-oleate/"}]},
  "ジイソステアリン酸ポリエチレングリコール":{"use":"乳化・可溶化","summary":"ポリエチレングリコール（PEG）の両端にイソステアリン酸が結びついた成分です。クレンジングオイルなどで油と水をなじませるために使われます。PEG部分の長さによって水や油へのなじみ方が異なります。","refs":[{"label":"日本エマルジョン：EMALEX PEG-di-IS系","url":"https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf"}]},
  "ジステアリン酸ポリエチレングリコール":{"use":"乳化・増粘","summary":"ポリエチレングリコール（PEG）の両端にステアリン酸が結びついた成分です。種類に応じて、油と水を混ぜた状態を保つためや、製品にとろみをつけるために使われます。","refs":[{"label":"日本エマルジョン：EMALEX PEG-di-S系","url":"https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf"}]},
  "ジポリヒドロキシステアリン酸ポリエチレングリコール-30":{"use":"乳化","summary":"ポリエチレングリコール（PEG）と、ヒドロキシステアリン酸がつながった鎖を組み合わせた成分です。油の中に水を細かな粒として分散させる「油中水型」のクリームなどに使われます。","refs":[{"label":"Croda Beauty：Cithrol DPHS","url":"https://www.crodabeauty.com/ja-jp/products/product/701-cithrol_1_dphs"}]},
  "ステアリン酸ポリエチレングリコール":{"use":"乳化・乳化安定化","summary":"ステアリン酸とポリエチレングリコール（PEG）を結びつけた成分です。クリームや乳液で油分と水分を混ざった状態に保ちます。PEG部分の長さによってなじみやすい相や用途が異なります。","refs":[{"label":"日本エマルジョン：EMALEX 800系","url":"https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf"}]},
  "ステアリン酸ポリエチレングリコール-6ソルビタン":{"use":"乳化","summary":"ソルビタンに水になじむポリオキシエチレン鎖とステアリン酸を結びつけた成分です。平均6単位の鎖を持つ原料で、水と油が分離しにくいように混ぜ合わせるために使われます。","refs":[{"label":"日本国特許 JP5053557B2：PEG-6ソルビタンステアレートの使用例","url":"https://patents.google.com/patent/JP5053557B2/ja"}]},
  "ステアリン酸ポリオキシエチレングリセリル":{"use":"乳化","summary":"グリセリンにポリオキシエチレン鎖とステアリン酸を結びつけ、水と油の双方になじみやすくした成分です。乳液やクリームなどの油分と水分を混ざった状態に保つために使われます。","refs":[{"label":"日本エマルジョン：EMALEX GM系","url":"https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf"}]},
  "テトライソステアリン酸ソルベス-30":{"use":"乳化・すすぎ補助","summary":"ソルビトールに水になじむ鎖を加え、イソステアリン酸を4つ結びつけた成分です。クレンジングオイルでは、すすぎの水と油分がなじみ、油分を流しやすくなるように使います。","refs":[{"label":"日油：ユニオックス ST-30IS","url":"https://www.nof.co.jp/contents/cosmeticlounge/material/unioxst30is.html"}]},
  "テトラオレイン酸ポリオキシエチレンソルビット":{"use":"乳化・すすぎ補助","summary":"ソルビトールに水になじむポリオキシエチレン鎖を加え、オレイン酸を4つ結びつけた成分です。クレンジングオイルなどで、油分をすすぎの水となじませるために使われます。","refs":[{"label":"日本エマルジョン：ポリオキシエチレンソルビットオレイン酸エステル","url":"https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf"}]},
  "トリイソステアリン酸ポリエチレングリコール-50水添ヒマシ油":{"use":"可溶化","summary":"水添ヒマシ油をポリエチレングリコール（PEG）で加工し、イソステアリン酸を3つ結びつけた成分です。少量の油分や香料が水から分かれないよう、水に均一に混ぜるために用いられます。","refs":[{"label":"日本エマルジョン：EMALEX RWIS-350","url":"https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf"}]},
  "トリイソステアリン酸ポリオキシエチレングリセリル":{"use":"乳化・可溶化","summary":"ポリオキシエチレン鎖を加えたグリセリンに、イソステアリン酸を3つ結びつけた成分です。鎖の長さで水や油へのなじみ方が変わり、油性基剤、乳化、香料などの可溶化に向く規格があります。","refs":[{"label":"日本エマルジョン：EMALEX GWS系","url":"https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf"}]},
  "ポリオキシエチレンアラキジルエーテル":{"use":"乳化・洗浄","summary":"長い炭素鎖を持つアラキジルアルコールに、水になじむポリオキシエチレン鎖を結びつけた界面活性剤です。例えばアラキデス-20は、油と水を混ぜる乳化や洗浄に用いられます。","refs":[{"label":"COSMILE Europe：Arachideth-20","url":"https://cosmileeurope.eu/inci/detail/1106/arachideth-20/"}]},
  "ポリオキシエチレンイソセチルエーテル":{"use":"乳化・洗浄","summary":"イソセチルアルコールに水になじむポリオキシエチレン鎖を結びつけた界面活性剤です。例えばイソセテス-20は油と水を細かく混ぜる乳化剤や、洗い流す製品の洗浄成分として使われます。","refs":[{"label":"COSMILE Europe：Isoceteth-20","url":"https://cosmileeurope.eu/inci/detail/7394/isoceteth-20/"}]},
  "ポリオキシエチレンオクチルドデシルエーテル":{"use":"乳化・可溶化","summary":"油になじむオクチルドデカノールに、水になじむポリオキシエチレン鎖を結びつけた成分です。例えばオクチルドデセス-20は、乳液やクリームの乳化や油分を均一に混ぜる可溶化に使われます。","refs":[{"label":"日本エマルジョン：EMALEX OD-20","url":"https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20OD-20"}]},
  "ポリオキシエチレンコレステリルエーテル":{"use":"乳化・可溶化","summary":"脂質の一種であるコレステロールに、水になじむポリオキシエチレン鎖を結びつけた成分です。水と油を乳化したり、少量の油分を水に均一に混ぜたりするために使われます。","refs":[{"label":"日本エマルジョン：EMALEX CS系","url":"https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf"}]},
  "ポリオキシエチレンステアリルエーテル":{"use":"乳化","summary":"油になじむステアリルアルコールに、水になじむポリオキシエチレン鎖を結びつけた成分です。水と油を混ぜ合わせるために使われ、鎖の長さによって製品の分散やとろみの調整にも用いられます。","refs":[{"label":"日本エマルジョン：EMALEX 600系","url":"https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf"}]},
  "ポリオキシエチレンセチルエーテル":{"use":"乳化・可溶化","summary":"セチルアルコールにポリオキシエチレン鎖を結びつけた成分です。油にも水にもなじみ、乳液の油分を細かく分散させる乳化や、少量の香料などを水に混ぜる可溶化に用いられます。","refs":[{"label":"日本エマルジョン：EMALEX 100系","url":"https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf"}]},
  "ポリオキシエチレンフィトステロール":{"use":"乳化・可溶化","summary":"植物の脂質成分であるフィトステロールに、水になじむポリオキシエチレン鎖を結びつけた成分です。油分を水に分散させる乳化や、少量の油分を均一に混ぜる可溶化に使われます。","refs":[{"label":"日本エマルジョン：EMALEX PS系","url":"https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf"}]},
  "ポリオキシエチレンベヘニルエーテル":{"use":"乳化","summary":"長い炭素鎖を持つベヘニルアルコールに、水になじむポリオキシエチレン鎖を結びつけた成分です。クリームや乳液で、水と油が分離しにくいように混ぜるために使われます。","refs":[{"label":"日本エマルジョン：EMALEX BHA系","url":"https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf"}]},
  "ポリオキシエチレンラウリルエーテル":{"use":"乳化・洗浄","summary":"ラウリルアルコールに水になじむポリオキシエチレン鎖を結びつけた界面活性剤です。鎖の長さによって、油を水に分散させる乳化や、汚れを洗い流す洗浄などに用いられます。","refs":[{"label":"日本エマルジョン：EMALEX 700系","url":"https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf"}]},
  "イソステアリン酸コレステリル":{"use":"肌をやわらかく保つ","summary":"コレステロールと、枝分かれした脂肪酸のイソステアリン酸が結びついた油です。クリームや乳液、口紅などで肌や唇に油分を補い、なめらかに整えます。","refs":[{"label":"花王：イソステアリン酸コレステリルのエモリエント用途","url":"https://chemical.kao.com/ja/products/B0011969_ja/"}]},
  "イソステアリン酸水添ヒマシ油":{"use":"油分の感触を調整・とろみを付ける","summary":"ヒマシ油に水素を加えて硬くした油に、イソステアリン酸を結びつけた成分です。化粧品の油性部分の粘りや感触を調整するために使われます。","note":"同じ脂肪酸を三つ結合させたトリイソステアリン酸水添ヒマシ油とは別の表示です。","refs":[{"label":"ナショナル美松：水添ヒマシ油の各エステルの特徴と用途","url":"https://nationalmimatsu.co.jp/product-details-ester1.html"},{"label":"日本特許：油剤の配合目的と表面処理","url":"https://patents.google.com/patent/JP7907037B2/en"}]},
  "イチヤクソウエキス":{"use":"保湿・整肌","summary":"イチヤクソウという植物から得られるエキスです。肌のうるおいを保ち、状態を整えるために使われます。植物エキスやグリセリンと組み合わせた保湿原料の配合例があります。","refs":[{"label":"資生堂：イチヤクソウエキスの整肌・保湿配合例","url":"https://corp.shiseido.com/jp/newsimg/3051_p1o04_jp.pdf"},{"label":"資生堂：イチヤクソウエキスを含む保湿用原料の例","url":"https://corp.shiseido.com/jp/releimg/1750-j.pdf"}]},
  "イノノツスオブリクウスエキス":{"use":"保湿","summary":"カバノアナタケ（チャーガ）と呼ばれるキノコから得られる抽出物です。肌のうるおいを保つ目的で化粧品に配合されます。","refs":[{"label":"BASF：チャーガ由来の原料情報","url":"https://www.basf.com/jp/ja/products/personal-care/bioactives/Inolixir"},{"label":"バルクオム：イノノツスオブリクウスエキスの保湿用途","url":"https://bulk.co.jp/shop/pages/sp_ingredient_beauty"}]},
  "イリス根エキス":{"use":"保湿・整肌","summary":"イリスと呼ばれるアヤメの仲間の根から得られるエキスです。化粧水や美容液などで、うるおいを補って肌のキメを整える目的で使われます。","refs":[{"label":"オルビス：イリス根エキスの保湿・整肌配合例","url":"https://corp.orbis.co.jp/wp-content/uploads/2024/03/20240319_clnce.pdf"}]},
  "N-ラウロイル-L-グルタミン酸ジ(コレステリル・ベヘニル・オクチルドデシル)":{"use":"肌をやわらかく保つ","summary":"アミノ酸のグルタミン酸に脂肪酸由来の部分を付け、コレステロールなど複数のアルコール成分と結びつけたエステルです。ワックス状の油分として、肌や唇をなめらかな感触に整えるために使われます。","refs":[{"label":"味の素：ラウロイルグルタミン酸エステル各種の成分名・用途","url":"https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf"}]},
  "オクラ果実エキス":{"use":"保湿","summary":"オクラの果実から抽出した成分です。果実の粘りを作る多糖類は水を抱え込む性質があり、エキスは肌のうるおいを保つ目的で使われます。","refs":[{"label":"シントー化学：オクラ果実と保湿用原料","url":"https://www.shinto-c.com/botanicalmaterial/"}]},
  "オリーブ葉エキス":{"use":"整肌","summary":"オリーブの葉の成分を抽出したエキスです。肌の状態を整えるために使われ、香りの調整に使われる場合もあります。果実から搾るオリーブ油とは別の原料です。","refs":[{"label":"Cosmetics Europe：オリーブ葉の抽出物と整肌用途","url":"https://cosmileeurope.eu/inci/detail/9694/olea-europaea-leaf-extract/"}]},
  "オレイン酸コレステリル":{"use":"肌をやわらかく保つ","summary":"コレステロールと脂肪酸のオレイン酸が結びついた油性成分です。水を抱え込む性質のある油分として、肌や髪の感触をなめらかに整えるために使われます。","refs":[{"label":"ナショナル美松：オレイン酸コレステリルの特徴と用途","url":"https://nationalmimatsu.co.jp/product-details-ester5.html"}]},
  "オレイン酸フィトステリル":{"use":"肌をやわらかく保つ","summary":"植物に含まれるステロール類と脂肪酸のオレイン酸が結びついた油性成分です。肌に油分を補い、表面をなめらかな感触に整えます。","refs":[{"label":"鈴木ハーブ研究所：オレイン酸フィトステリルのエモリエント用途","url":"https://feelherb.s-herb.com/component_dictionary/c10050/"},{"label":"PMDA：オレイン酸フィトステリルの定義","url":"https://www.pmda.go.jp/files/000240227.pdf#page=825"}]},
  "クリスマムマリチマムカルス培養液":{"use":"保湿","summary":"海岸に生えるクリスマム・マリチマムのカルス（植物の傷口などにできる細胞の集まり）を培養し、培養液をろ過して得る原料です。肌のうるおいを保つために使われます。","refs":[{"label":"アスカ：クリスマムマリチマムカルス培養液の定義と配合目的","url":"https://www.aska-corp.jp/askanet/NetServlet?HD_ingredientCode=5479&bn=searchIngredientDetail"},{"label":"アースアンドユー：カルス培養液を保湿成分として使用した例","url":"https://www.a-ms2.com/cms/wp-content/uploads/2020/05/be_release_facesheet.pdf"}]},
  "ステアリン酸コレステリル":{"use":"肌をやわらかく保つ・感触調整","summary":"ステアリン酸とコレステロールが結びついた油性成分です。クリームなどで肌をやわらかく整えるほか、口紅などでは伸びや密着感を調整するために使われます。","refs":[{"label":"日本化粧品技術者会：ステアリン酸コレステリルの性質と用途","url":"https://www.sccj-ifscc.com/library/glossary_detail/869"}]},
  "ステアリン酸水添ヒマシ油":{"use":"油分に硬さや粘りを付ける","summary":"水素を加えて硬くしたヒマシ油に、脂肪酸のステアリン酸を結びつけた成分です。化粧品中の油性部分に硬さや粘りを付け、製品の感触を調整します。","refs":[{"label":"ナショナル美松：水添ヒマシ油の各エステルの特徴と用途","url":"https://nationalmimatsu.co.jp/product-details-ester1.html"}]},
  "炭酸ジアルキル(14,15)":{"use":"製品の油分を構成する","summary":"炭酸と、炭素数が14または15の長い鎖を持つアルコールから作るエステル油です。化粧品の油性部分に使われ、粉体の表面を油で覆う処方にも用いられます。","refs":[{"label":"厚生労働省：炭酸ジアルキル(14,15)の規格","url":"https://www.mhlw.go.jp/content/001455270.pdf#page=1769"},{"label":"日本特許：油剤の配合目的と表面処理","url":"https://patents.google.com/patent/JP7907037B2/en"}]},
  "トリイソステアリン酸トリメチロールプロパン":{"use":"製品の油分を構成する","summary":"トリメチロールプロパンにイソステアリン酸を三つ結びつけたエステル油です。クリームなどに含まれる油分の一部として使われます。","refs":[{"label":"高級アルコール工業：KAK TTIの成分名・原料物性","url":"https://www.kak.co.jp/product/plant_petroleum_derived_ester/item_33"},{"label":"日本特許：化粧品の油性原料としての配合例","url":"https://patents.google.com/patent/JP7714326B2/ja"}]},
  "トリイソステアリン酸水添ヒマシ油":{"use":"油分・感触の調整","summary":"水素を加えて硬くしたヒマシ油に、イソステアリン酸が三つ結びついた油性成分です。化粧品の油分を構成し、肌や髪に塗ったときの感触を調整するために使われます。","refs":[{"label":"ナショナル美松：水添ヒマシ油の各エステルの特徴と用途","url":"https://nationalmimatsu.co.jp/product-details-ester1.html"}]},
  "ヒドロキシステアリン酸コレステリル":{"use":"油分を補う・感触調整","summary":"脂肪酸のヒドロキシステアリン酸とコレステロールが結びついたエステルです。化粧品の油性部分を作るほか、粉の表面に油分をなじませる処方例があります。","refs":[{"label":"PMDA：ヒドロキシステアリン酸コレステリルの定義","url":"https://www.pmda.go.jp/files/000240227.pdf#page=2177"},{"label":"日本特許：油剤の配合目的と表面処理","url":"https://patents.google.com/patent/JP7907037B2/en"}]},
  "ラウロイルグルタミン酸ジ(オクチルドデシル/フィトステリル/ベヘニル)":{"use":"肌をやわらかく保つ","summary":"ラウロイルグルタミン酸をもとに、植物由来のステロール類など複数のアルコール成分を結びつけた油性原料です。ワックス状のグレードがあり、肌や唇をなめらかに整える目的で使われます。","refs":[{"label":"味の素：ラウロイルグルタミン酸エステル各種の成分名・用途","url":"https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf"}]},
  "ラウロイルグルタミン酸ジ(コレステリル・オクチルドデシル)":{"use":"肌をやわらかく保つ","summary":"ラウロイルグルタミン酸にコレステロールやオクチルドデカノール由来の部分を結びつけたエステルです。液状の油分として、肌の表面をなめらかに整えるために使われます。","refs":[{"label":"味の素：ラウロイルグルタミン酸エステル各種の成分名・用途","url":"https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf"}]},
  "ラウロイルグルタミン酸ジ(フィトステリル/オクチルドデシル)":{"use":"肌をやわらかく保つ","summary":"ラウロイルグルタミン酸に植物由来のステロール類やオクチルドデカノール由来の部分を結びつけた成分です。液状の油分を補い、肌の感触を整える目的で使われます。","refs":[{"label":"味の素：ラウロイルグルタミン酸エステル各種の成分名・用途","url":"https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf"}]},
  "アルテア根エキス":{"use":"保湿・整肌","summary":"ビロウドアオイ（アルテア）の根から得られるエキスです。クリームなどに配合され、肌のうるおいを保ちながら肌の状態を整えるために使われます。","refs":[{"label":"アキュライズ：アルテア根エキスの保湿・整肌用途","url":"https://es.akyrise.jp/item/ingredient_list.cgi"},{"label":"Cosmetics Europe：ビロウドアオイ根抽出物の用途","url":"https://cosmileeurope.eu/inci/detail/734/althaea-officinalis-root-extract/"}]},
  "α-グルカン":{"use":"保湿","summary":"ブドウ糖がα型と呼ばれる向きの結合でつながった糖質です。化粧品では、水分を保ってしっとりした感触に整える目的で使われます。","note":"糖のつながり方や鎖の長さは原料によって異なり、短い糖鎖を指すα-グルカンオリゴサッカリドとは表示が別です。","refs":[{"label":"NITE：化粧品の構成成分・保湿成分の例","url":"https://www.nite.go.jp/data/000103622.pdf#page=38"},{"label":"環境保全研究所：α-グルカンの保湿用途","url":"https://kankyo-hozen.biz/wp-content/themes/code_kankyou/files/miduha/miduha%20pure%20shampoo_CDT.pdf#page=2"}]},
  "イソステアリン酸ポリグリセリル":{"use":"乳化・肌をやわらかく保つ","summary":"いくつかのグリセリンがつながったポリグリセリンと、枝分かれした脂肪酸のイソステアリン酸から作る成分のグループです。水と油を混ぜ合わせたり、肌に油分を補いなめらかに整えたりします。","note":"グリセリンのつながる数が異なるポリグリセリル-2、-10などを含み、すべてが同じ性質ではありません。","refs":[{"label":"CIR：ポリグリセリン脂肪酸エステルの定義・用途（表3）","url":"https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf"}]},
  "オクタステアリン酸ポリグリセリル-6":{"use":"乳化・肌をやわらかく保つ","summary":"6個のグリセリンがつながった部分に、ステアリン酸が8個結びついた成分です。処方中の水と油を混ぜやすくするほか、油分として肌の感触をなめらかに整えます。","refs":[{"label":"CIR：ポリグリセリン脂肪酸エステルの定義・用途（表3）","url":"https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf"}]},
  "オレイン酸グリセリル":{"use":"乳化・肌をやわらかく保つ","summary":"グリセリンにオレイン酸が一つ結びついた脂肪酸エステルです。水と油を混ぜ合わせるほか、肌に油分を補ってなめらかに整える目的で使われます。","note":"界面活性剤を含む自己乳化型（SE）は別の原料規格です。","refs":[{"label":"CIR：グリセリン脂肪酸モノエステルの定義・用途（表2）","url":"https://cir-safety.org/sites/default/files/glyest122015FAR.pdf"}]},
  "カプリル酸グリセリル":{"use":"乳化・肌をやわらかく保つ","summary":"グリセリンに、炭素数8の脂肪酸であるカプリル酸が一つ結びついた成分です。水と油を混ぜやすくし、肌の表面をなめらかな感触に整える用途もあります。","refs":[{"label":"CIR：グリセリン脂肪酸モノエステルの定義・用途（表2）","url":"https://cir-safety.org/sites/default/files/glyest122015FAR.pdf"}]},
  "ジイソステアリン酸グリセリル":{"use":"肌をやわらかく保つ","summary":"グリセリンにイソステアリン酸が二つ結びついた油性成分です。口紅やスキンケア製品の油分として、肌をなめらかな感触に整えるために使われます。","refs":[{"label":"CIR：グリセリン脂肪酸ジエステルの化粧品用途","url":"https://pubmed.ncbi.nlm.nih.gov/18273450/"}]},
  "ジイソステアリン酸ポリグリセリル":{"use":"乳化・肌をやわらかく保つ","summary":"ポリグリセリンに、枝分かれした脂肪酸のイソステアリン酸が二つ結びついた原料のグループです。水分と油分を均一に混ぜ合わせ、肌に油分を補う目的でも使われます。","note":"ポリグリセリル-2、-3、-10ではグリセリン部分の長さが異なり、水や油へのなじみ方も違います。","refs":[{"label":"CIR：ポリグリセリン脂肪酸エステルの定義・用途（表3）","url":"https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf"}]},
  "ジオレイン酸ポリグリセリル-10":{"use":"乳化・肌をやわらかく保つ","summary":"10個のグリセリンがつながった部分に、オレイン酸が二つ結びついた成分です。水と油の両方になじむ部分があり、乳液などの乳化や肌の感触調整に使われます。","refs":[{"label":"CIR：ポリグリセリン脂肪酸エステルの定義・用途（表3）","url":"https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf"}]},
  "ジカプリン酸ポリグリセリル-6":{"use":"乳化・肌をやわらかく保つ","summary":"6個のグリセリンがつながった部分に、脂肪酸の一種であるカプリン酸が二つ結びついた成分です。水と油を均一に混ぜ合わせるほか、なめらかな感触を付ける目的でも使われます。","refs":[{"label":"CIR：ポリグリセリン脂肪酸エステルの定義・用途（表3）","url":"https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf"}]},
  "ジベヘン酸グリセリル":{"use":"肌をやわらかく保つ","summary":"グリセリンに、炭素数22の脂肪酸であるベヘン酸が二つ結びついた油性成分です。肌に油分を補い、なめらかな感触にする目的で使われます。","note":"ベヘン酸が一つ結びつくモノエステルや、三つ結びつくトリエステルとは構造が異なります。","refs":[{"label":"CIR：グリセリン脂肪酸ジエステルの化粧品用途","url":"https://pubmed.ncbi.nlm.nih.gov/18273450/"},{"label":"Health Canada：ジベヘン酸グリセリルの用途","url":"https://webprod.hc-sc.gc.ca/nhpid-bdipsn/ingredReq?id=15985&lang=eng"}]},
  "ジポリヒドロキシステアリン酸ポリグリセリル-2":{"use":"乳化","summary":"二つのグリセリンがつながった部分に、ヒドロキシステアリン酸が連なった部分を結びつけた成分です。油の中に水の細かな粒を均一に散らし、油分を含む乳液やクリームが分離しにくくなるようにします。","refs":[{"label":"BASF：ジポリヒドロキシステアリン酸ポリグリセリル-2の技術資料","url":"https://promo.basf.com/campaign/Projetos/CaringForYou/Documentos/Cuidados%20de%20la%20Piel/Dehymuls%C2%AE%20PGPH.pdf"}]},
  "ステアリン酸ポリグリセリル":{"use":"乳化","summary":"いくつかのグリセリンがつながったポリグリセリンに、ステアリン酸が結びついた成分です。水と油を混ぜ合わせ、乳液やクリームなどの分離を抑える目的で使われます。","note":"グリセリンのつながる数などが異なる原料規格があります。","refs":[{"label":"CIR：ポリグリセリン脂肪酸エステルの定義・用途（表3）","url":"https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf"}]},
  "トリイソステアリン酸グリセリル":{"use":"肌の水分蒸発を抑える・油性部分の増粘","summary":"グリセリンに、枝分かれのある脂肪酸のイソステアリン酸が三つ結びついた油です。肌の表面を油分で覆って水分を保つほか、処方の油性部分の粘りを調整します。","refs":[{"label":"CIR：グリセリン脂肪酸トリエステルの定義・用途（表2）","url":"https://www.cir-safety.org/sites/default/files/trygly122017FAR.pdf"}]},
  "トリイソステアリン酸ポリグリセリル-2":{"use":"乳化・肌をやわらかく保つ","summary":"二つのグリセリンがつながった部分に、枝分かれのあるイソステアリン酸が三つ結びついた成分です。水と油を混ぜやすくし、肌にはなめらかな油分を補います。","refs":[{"label":"CIR：ポリグリセリン脂肪酸エステルの定義・用途（表3）","url":"https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf"}]},
  "トリベヘン酸グリセリル":{"use":"肌の水分蒸発を抑える","summary":"グリセリンにベヘン酸が三つ結びついた油性成分で、トリベヘニンとも呼ばれます。肌を薄い油の層で覆い、水分が逃げにくくなるようにします。","refs":[{"label":"CIR：グリセリン脂肪酸トリエステルの定義・用途（表2）","url":"https://www.cir-safety.org/sites/default/files/trygly122017FAR.pdf"}]},
  "ベヘン酸グリセリル":{"use":"乳化・肌をやわらかく保つ","summary":"グリセリンと長い炭素の鎖を持つベヘン酸からなる脂肪酸エステルです。モノエステル型は水と油を混ぜるために使われ、肌をなめらかに整える用途もあります。","note":"ベヘン酸が結びつく数の異なる成分を含む原料もあります。","refs":[{"label":"CIR：グリセリン脂肪酸モノエステルの定義・用途（表2）","url":"https://cir-safety.org/sites/default/files/glyest122015FAR.pdf"}]},
  "ミリスチン酸ポリグリセリル-10":{"use":"乳化・肌をやわらかく保つ","summary":"10個のグリセリンがつながった部分に、ミリスチン酸が結びついた成分です。水分と油分を均一に混ぜるほか、肌の感触をなめらかに整えるためにも使われます。","refs":[{"label":"CIR：ポリグリセリン脂肪酸エステルの定義・用途（表3）","url":"https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf"}]},
  "ラウリン酸グリセリル":{"use":"乳化・肌をやわらかく保つ","summary":"グリセリンに、炭素数12の脂肪酸であるラウリン酸が一つ結びついた成分です。化粧品で水と油を混ぜるために使われ、油分を補って肌をなめらかに整える用途もあります。","refs":[{"label":"CIR：グリセリン脂肪酸モノエステルの定義・用途（表2）","url":"https://cir-safety.org/sites/default/files/glyest122015FAR.pdf"}]},
  "(エイコサン二酸/テトラデカン二酸)ポリグリセリル-10":{"use":"肌の水分蒸発を抑える・髪の感触を整える","summary":"10個のグリセリンがつながった部分と、長さの異なる二種類の有機酸を結びつけた成分です。肌の表面を覆って水分を逃がしにくくするほか、髪の感触を整える目的で使われます。","refs":[{"label":"CIR：ポリグリセリン脂肪酸エステルの定義・用途（表3）","url":"https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf"}]},
  "アルキルグリコシド":{"use":"洗浄・乳化","summary":"糖と、油になじむ炭素の鎖を組み合わせた成分のグループです。洗浄料では汚れや皮脂を水と一緒に洗い流すのを助けます。糖や炭素の鎖の違いにより、乳液などの乳化剤に使われる種類もあります。","refs":[{"label":"花王：アルキルグリコシドの種類と洗浄用途","url":"https://chemical.kao.com/content/dam/sites/kao/chemical-kao-com/jpja/pdf/technology/saicm/article_05/SafetySummary_jpja_AG.pdf"},{"label":"Seppic：アルキルグルコシドを組み合わせた乳化原料の例","url":"https://www.seppic.com/sites/seppic/files/2024/04/15/beauty-care-index-2024.pdf#page=23"}]},
  "アルミナ":{"use":"研磨・不透明化","summary":"酸化アルミニウムの粉末です。製品によって、表面を物理的に磨く粒子として使われたり、光を通しにくくして製品の見た目を不透明にするために使われたりします。","refs":[{"label":"Cosmetics Europe：アルミナの定義・化粧品用途","url":"https://cosmileeurope.eu/inci/detail/738/alumina/"}]},
  "エクトイン":{"use":"保湿","summary":"微生物の発酵を利用して製造される、環状の構造を持つ成分です。化粧水やクリームなどに、肌の表面に近い角層のうるおいを保つ目的で使われます。","refs":[{"label":"スペックケム：エクトインの由来と保湿用途","url":"https://specchemjp.com/product6/"}]},
  "エチルセルロース":{"use":"皮膜形成・粘度調整","summary":"植物の繊維を構成するセルロースに、エチル基を付けて加工した成分です。塗った部分に薄い膜を作ったり、製品の粘りを調整したりするために使われます。","refs":[{"label":"Cosmetics Europe：エチルセルロースの化粧品用途","url":"https://cosmileeurope.eu/inci/detail/5430/ethylcellulose/"}]},
  "n-オクチルシリル化ベンガラ":{"use":"赤系の着色・顔料の分散","summary":"赤系の酸化鉄であるベンガラの表面を、オクチルシリル基で処理した顔料です。赤みを付けるとともに、油になじみやすくしてメイク用品などに分散させます。","refs":[{"label":"日本特許：表面処理した酸化鉄の配合例","url":"https://patentimages.storage.googleapis.com/aa/85/42/1512da4b9f51df/JP5285984B2.pdf#page=8"},{"label":"三好化成：オクチルシラン系表面処理の技術資料","url":"https://miyoshiamerica.com/products/alt-treatment/"},{"label":"FDA：化粧品に用いられる着色料（酸化鉄・酸化クロム）","url":"https://www.fda.gov/cosmetics/cosmetic-ingredient-names/color-additives-permitted-use-cosmetics"},{"label":"日本特許：黄・赤・黒の酸化鉄と化粧品への分散","url":"https://patents.google.com/patent/JP6815066B2/ja"}]},
  "n-オクチルシリル化黒酸化鉄":{"use":"暗い色の着色・顔料の分散","summary":"黒色の酸化鉄の表面を、オクチルシリル基で処理した顔料です。色の濃さや暗さを調整し、油を含む処方に顔料を分散させやすくします。","refs":[{"label":"日本特許：表面処理した酸化鉄の配合例","url":"https://patentimages.storage.googleapis.com/aa/85/42/1512da4b9f51df/JP5285984B2.pdf#page=8"},{"label":"三好化成：オクチルシラン系表面処理の技術資料","url":"https://miyoshiamerica.com/products/alt-treatment/"},{"label":"FDA：化粧品に用いられる着色料（酸化鉄・酸化クロム）","url":"https://www.fda.gov/cosmetics/cosmetic-ingredient-names/color-additives-permitted-use-cosmetics"},{"label":"日本特許：黄・赤・黒の酸化鉄と化粧品への分散","url":"https://patents.google.com/patent/JP6815066B2/ja"}]},
  "n-オクチルシリル化酸化チタン":{"use":"粉体の分散・紫外線防御用原料","summary":"酸化チタン粒子の表面をオクチルシリル基で処理し、油になじみやすくした粉体です。日焼け止めや化粧下地で粉を分散させやすくし、紫外線を防ぐために使う処方があります。","note":"日焼け止め効果の強さは、配合された製品全体で評価されます。","refs":[{"label":"三好化成：オクチルシラン系表面処理の技術資料","url":"https://miyoshiamerica.com/products/alt-treatment/"},{"label":"日本特許：オクチルシリル化酸化チタンの配合例","url":"https://patents.google.com/patent/JPWO2003015723A1/en"}]},
  "黄酸化鉄":{"use":"黄色系の着色","summary":"黄色を呈する鉄系の無機顔料です。ファンデーションなどで赤系や黒系の酸化鉄と組み合わせ、色味を調整するために使われます。","refs":[{"label":"FDA：化粧品に用いられる着色料（酸化鉄・酸化クロム）","url":"https://www.fda.gov/cosmetics/cosmetic-ingredient-names/color-additives-permitted-use-cosmetics"},{"label":"日本特許：黄・赤・黒の酸化鉄と化粧品への分散","url":"https://patents.google.com/patent/JP6815066B2/ja"}]},
  "オクテニルコハク酸デンプンアルミニウム":{"use":"油分の吸着・感触調整","summary":"デンプンを化学的に加工した成分のアルミニウム塩です。油を吸着する粉末として使われ、粉状の化粧品やメイク用品のべたつきや油っぽさを抑えるために配合されます。","refs":[{"label":"Stepan：オクテニルコハク酸デンプンアルミニウムの吸収剤用途","url":"https://www.stepan.com/content/dam/stepan-dot-com/webdam/website-product-documents/starter-formulations/StepanFormulation1520.pdf"},{"label":"Nouryonの原料資料：加工デンプンによる油分の吸着","url":"https://www.essentialingredients.com/Products/Detail/AN-DryFloPure-050-CT"}]},
  "ケイ酸アルミニウム・マグネシウム":{"use":"増粘・分散安定","summary":"マグネシウムとアルミニウムを含むケイ酸塩の粘土系原料です。水を含む製品にとろみを付け、粉が底に沈んだり乳液が分離したりしにくいようにします。","refs":[{"label":"Vanderbilt Minerals：ケイ酸アルミニウム・マグネシウム原料","url":"https://www.vanderbiltminerals.com/products/veegum-pure/pc-veegum-magnesium-aluminum-silicate"}]},
  "酸化クロム":{"use":"緑色の着色","summary":"酸化クロム(III)は緑色の無機顔料です。メイク用品などの色を作るために使われます。ここでいう酸化クロムは、クロムを含むすべての化合物を指すものではありません。","refs":[{"label":"FDA：化粧品に用いられる着色料（酸化鉄・酸化クロム）","url":"https://www.fda.gov/cosmetics/cosmetic-ingredient-names/color-additives-permitted-use-cosmetics"},{"label":"Cosmetics Europe：酸化クロム（CI 77288）の名称・用途","url":"https://cosmileeurope.eu/inci/detail/3298/ci-77288/"}]},
  "酸化鉄":{"use":"着色・色味の調整","summary":"鉄と酸素を主成分とする無機顔料の総称です。赤・黄・黒などのタイプがあり、メイク用品の明るさや色合いを調整する目的で組み合わせて使います。","refs":[{"label":"FDA：化粧品に用いられる着色料（酸化鉄・酸化クロム）","url":"https://www.fda.gov/cosmetics/cosmetic-ingredient-names/color-additives-permitted-use-cosmetics"},{"label":"日本特許：黄・赤・黒の酸化鉄と化粧品への分散","url":"https://patents.google.com/patent/JP6815066B2/ja"}]},
  "スイゼンジノリ多糖体(サクラン)":{"use":"保湿","summary":"淡水にすむスイゼンジノリが作る、糖が長くつながった物質を取り出した成分です。水を抱え込む性質があり、肌のうるおいを保つために使われます。","refs":[{"label":"グリーンサイエンス・マテリアル：サクランの由来と化粧品用途","url":"https://www.gsmi.co.jp/product/"}]},
  "セルロースガム":{"use":"増粘・皮膜形成","summary":"セルロースに水になじむ部分を付けたカルボキシメチルセルロースのナトリウム塩です。水を含む処方にとろみを付けたり、塗った部分に薄い膜を作ったりします。","refs":[{"label":"Cosmetics Europe：セルロースガムの化粧品用途","url":"https://cosmileeurope.eu/inci/detail/2796/cellulose-gum/"}]},
  "タマリンドシードガム":{"use":"増粘・泡の感触調整","summary":"タマリンドの種子から得られる、水に溶ける多糖類です。洗浄料にとろみを付けたり、界面活性剤と組み合わせて泡立ちや泡の感触を調整したりします。","refs":[{"label":"MP五協フード＆ケミカル：タマリンドシードガムの構造と用途","url":"https://www.glyloid.com/report/kiso_1/"}]},
  "トリメチルシロキシケイ酸":{"use":"皮膜形成・化粧持ちの調整","summary":"ケイ素と酸素の網目を骨格に持つシリコーン樹脂です。塗った後に薄い膜を作り、水やこすれで化粧が落ちにくいように使われます。","refs":[{"label":"信越化学工業：トリメチルシロキシケイ酸の構造と皮膜用途","url":"https://www.shinetsusilicone-global.com/products/personalcare/pdf/KF/KF-7312J.pdf"}]},
  "ヒドロキシエチルセルロース":{"use":"増粘・皮膜形成","summary":"セルロースにヒドロキシエチル基を付けて、水に溶けやすくした高分子です。ジェルなどにとろみを付け、製品を塗り広げやすくします。薄い膜を作る用途もあります。","refs":[{"label":"Cosmetics Europe：ヒドロキシエチルセルロースの化粧品用途","url":"https://cosmileeurope.eu/inci/detail/7114/hydroxyethylcellulose/"},{"label":"Ashland：水溶性ヒドロキシエチルセルロースの増粘特性","url":"https://origin-www.ashland.com/industries/personal-and-home-care/oral-care/natrosol-hydroxyethylcellulose"}]},
  "ヒドロキシプロピルセルロース":{"use":"皮膜形成・粘度調整","summary":"セルロースにヒドロキシプロピル基を付けた成分です。化粧品の粘りを調整するほか、水分が蒸発した後に肌や髪の表面に薄い膜を作る目的で使われます。","refs":[{"label":"Cosmetics Europe：ヒドロキシプロピルセルロースの化粧品用途","url":"https://cosmileeurope.eu/inci/detail/7182/hydroxypropylcellulose/"}]},
  "ヒドロキシプロピルデンプンリン酸":{"use":"増粘・分散安定","summary":"トウモロコシなどのデンプンを加工した成分です。水を含むジェルや乳液にとろみを付け、混ぜた成分が沈んだり分離したりしにくくします。","refs":[{"label":"Roquette：ヒドロキシプロピルデンプンリン酸の配合目的","url":"https://www.roquette.com/jp/view/content/35778/full/1/35506"}]},
  "ヒドロキシプロピルメチルセルロース":{"use":"粘度調整・皮膜形成","summary":"セルロースにメチル基とヒドロキシプロピル基の両方を付けた成分です。化粧品のとろみを調整し、塗った部分に薄い膜を作るためにも使われます。","refs":[{"label":"Cosmetics Europe：ヒドロキシプロピルメチルセルロースの化粧品用途","url":"https://cosmileeurope.eu/inci/detail/7169/hydroxypropyl-methylcellulose/"}]},
  "アミノメチルプロパノール":{"use":"pH調整・処方の安定化","summary":"アミノ基と水酸基を持つ、塩基性の成分です。酸性の原料を中和して化粧品のpHを整えます。増粘剤を使った処方や、水と油を混ぜる処方の調整にも使われます。","refs":[{"label":"Advancion：AMP-ULTRA PCの技術情報","url":"https://www.advancionsciences.com/products/amp-ultra-pc/"}]},
  "アミノメチルプロパンジオール":{"use":"pH調整・顔料の分散安定","summary":"アミノ基と二つの水酸基を持つ塩基性の成分です。酸性の原料を中和して製品のpHを整え、色を付ける粉が均一に散った状態を保つ目的でも使われます。","refs":[{"label":"Advancion：AMPD ULTRA PCの技術情報","url":"https://www.advancionsciences.com/products/ampd-ultra-pc/"}]},
  "アルカリゲネス産生多糖体":{"use":"増粘・保湿・分散安定","summary":"アルカリゲネス属の細菌が作る、糖が長くつながった成分です。製品にとろみを付け、油や粉を細かく散らした状態を保つほか、肌のうるおいを保つ目的でも使われます。","refs":[{"label":"伯東：アルカシーランの表示名と配合目的","url":"https://www.hakuto.co.jp/products/chemicals/cosmetics/"},{"label":"CIR：微生物由来の多糖の構造と化粧品用途（表1）","url":"https://cir-safety.org/sites/default/files/microb092012rep.pdf"}]},
  "アルキル-1,3-ジメチルブチルエーテル":{"use":"製品の油分を構成する","summary":"アルキル基と枝分かれした1,3-ジメチルブチル基が、酸素原子を介してつながった油です。クレンジングなどの処方で、液状の油分を構成する原料として使われます。","refs":[{"label":"国際公開特許：洗浄剤に用いる液状油の例","url":"https://patents.google.com/patent/WO2024095918A1/en"}]},
  "アルゲエキス":{"use":"保湿・整肌","summary":"藻類から抽出した成分です。水分を保ち、肌の感触や状態を整えるために使われます。表示名だけでは原料の藻の種類は特定できず、含まれる成分は藻の種類や抽出方法によって異なります。","refs":[{"label":"Cosmetics Europe：藻類抽出物の定義と化粧品用途","url":"https://cosmileeurope.eu/inci/detail/627/algae-extract/"}]},
  "アルテロモナス発酵エキス":{"use":"保湿・整肌","summary":"海にすむアルテロモナス属の細菌の発酵に由来する抽出物です。菌が作る多糖類を含む原料があり、肌のうるおいを保つ目的で配合されます。","refs":[{"label":"IPSコスメティックス：発酵エキスの由来と用途","url":"https://www.ips-cosmetics.co.jp/products/ingredients.html"},{"label":"資生堂：発酵エキスを含む保湿保護成分の例","url":"https://www.shiseido.co.jp/dprogram/product/lotion_emulsion/vitalizing_clear_emulsion/"}]},
  "アロエベラ葉エキス":{"use":"保湿","summary":"アロエベラの葉から得られるエキスです。肌のうるおいを保つ目的で使われます。葉から得た液汁を加工し、アロインという成分を除いた原料もあります。","refs":[{"label":"一丸ファルコス：アロエベラ葉エキスの原料情報","url":"https://www.ichimaru.co.jp/cosmetics/345"}]},
  "イザヨイバラエキス":{"use":"整肌","summary":"バラ科の植物、イザヨイバラの果実から得られる抽出物です。紫外線を浴びた肌などのコンディションを整えるケア向けに原料が開発されています。","note":"この成分の配合だけで、紫外線を遮る日焼け止め効果があるとはいえません。","refs":[{"label":"一丸ファルコス：イザヨイバラ果実エキスの原料情報","url":"https://www.ichimaru.co.jp/cosmetics/317"}]},
  "イソヘキサデカン":{"use":"製品の油分を構成する","summary":"枝分かれした炭化水素からなる液状油です。乳液やクレンジングなどで、製品の油性部分を構成する原料として使われます。","refs":[{"label":"国際公開特許：洗浄剤に用いる液状油の例","url":"https://patents.google.com/patent/WO2024095918A1/en"}]},
  "イソマルト":{"use":"保湿・吸湿","summary":"砂糖を加工して得る糖アルコールの混合物です。化粧品では水分を取り込み、うるおいを保つ目的で使われます。","refs":[{"label":"Cosmetics Europe：イソマルトの保湿用途","url":"https://cosmileeurope.eu/inci/detail/7451/isomalt/"},{"label":"恵比須化学工業：イソマルトの原料情報","url":"https://www.ebisukagaku.com/%E8%A3%BD%E5%93%81%E6%83%85%E5%A0%B1-products/%E5%8C%96%E7%B2%A7%E5%93%81%E5%8E%9F%E6%96%99-cosmetic/"}]},
  "イヌリン":{"use":"保湿・感触調整","summary":"果糖が連なった多糖類の一種です。化粧品では水分を保つ目的で使われ、サトウキビの糖から作るグレードでは、保湿剤などに由来するべたつきを抑える用途もあります。","refs":[{"label":"日本精化：イヌリン原料の配合目的","url":"https://www.nipponseika-cosme.com/pdf/tds/Inulin-SC.pdf"}]},
  "ウメ果実エキス":{"use":"整肌","summary":"ウメの果実から得られる抽出物です。肌の見た目や感触を整えるケア向けに使われ、原料メーカーはエキスを含むクリームで肌色や弾力を調べています。","note":"原料メーカーの試験は特定のクリームの結果で、すべての配合製品に当てはまるわけではありません。","refs":[{"label":"丸善製薬：ウメ果実エキスの原料・配合製剤の試験","url":"https://www.maruzenpcy.co.jp/english/product/cosmetics/ume/"}]},
  "エチレンジアミンジコハク酸三ナトリウム":{"use":"キレート（金属イオンをとらえる）","summary":"エチレンジアミンジコハク酸のナトリウム塩で、水に溶ける成分です。鉄や銅などの金属イオンをとらえ、製品の色や品質が変わりにくいようにします。","refs":[{"label":"Cosmetics Europe：エチレンジアミンジコハク酸三ナトリウムの構造・用途","url":"https://cosmileeurope.eu/inci/detail/16590/trisodium-ethylenediamine-disuccinate/"}]},
  "ガラクトアラビナン":{"use":"皮膜形成","summary":"植物由来の多糖類です。化粧品が乾くと肌や髪などの表面に薄い膜を作る原料として使われます。","refs":[{"label":"Cosmetics Europe：ガラクトアラビナンの皮膜形成用途","url":"https://cosmileeurope.eu/inci/detail/5746/galactoarabinan/"}]},
  "カルボキシメチルグルカンナトリウム":{"use":"増粘・粉体をまとめる","summary":"糖がつながったβ-グルカンを加工してナトリウム塩にした成分です。処方にとろみを付けたり、粉などをつなぎとめて製品をまとまりやすくしたりします。","refs":[{"label":"CIR：微生物由来の多糖の構造と化粧品用途（表1）","url":"https://cir-safety.org/sites/default/files/microb092012rep.pdf"}]},
  "キサンタンガム":{"use":"増粘・乳化安定","summary":"細菌の発酵で得られる多糖類です。水に加えるととろみが付き、液が流れすぎるのを抑えるほか、水と油を混ぜた製品が分離しにくくなります。","refs":[{"label":"CIR：微生物由来の多糖の構造と化粧品用途（表1）","url":"https://cir-safety.org/sites/default/files/microb092012rep.pdf"}]},
  "キサンタンヒドロキシプロピルトリモニウムクロリド":{"use":"増粘・保湿・髪の感触を整える","summary":"キサンタンガムを加工し、プラスの電荷を持つ部分を付けた成分です。水を含む製品にとろみを付けるほか、肌のうるおいを保つ、髪の感触を整えるといった用途があります。","refs":[{"label":"CIR：微生物由来の多糖の構造と化粧品用途（表1）","url":"https://cir-safety.org/sites/default/files/microb092012rep.pdf"}]},
  "ジェランガム":{"use":"増粘・乳化安定","summary":"細菌の発酵で得られる多糖類です。水を含む製品にとろみを付けたり、乳液などで水と油が混ざった状態を保ったりするために使われます。","refs":[{"label":"CIR：微生物由来の多糖の構造と化粧品用途（表1）","url":"https://cir-safety.org/sites/default/files/microb092012rep.pdf"}]},
  "スクレロチウムガム":{"use":"増粘・乳化安定","summary":"スクレロチウムと呼ばれる菌が作る、ブドウ糖がつながった多糖類です。水を含む処方をとろみのある感触にし、混ぜた水と油が分離しにくいように使われます。","refs":[{"label":"CIR：微生物由来の多糖の構造と化粧品用途（表1）","url":"https://cir-safety.org/sites/default/files/microb092012rep.pdf"}]},
  "デキストラン":{"use":"粉体をまとめる・かさを補う","summary":"細菌が砂糖をもとに作る、ブドウ糖がつながった多糖類です。粉末などをまとめる結合剤や、製品のかさを補う原料として使われます。","refs":[{"label":"CIR：微生物由来の多糖の構造と化粧品用途（表1）","url":"https://cir-safety.org/sites/default/files/microb092012rep.pdf"}]},
  "プルラン":{"use":"皮膜形成・結合","summary":"微生物がデンプンをもとに作る、ブドウ糖がつながった成分です。塗った製品が乾くと薄い膜を作り、粉などの原料をまとめる目的にも使われます。","refs":[{"label":"CIR：微生物由来の多糖の構造と化粧品用途（表1）","url":"https://cir-safety.org/sites/default/files/microb092012rep.pdf"}]},
  "アマニ脂肪酸カプリリルグリコール":{"use":"微生物の増殖を抑える・整肌用原料の一部","summary":"亜麻の種子から得るアマニ油の脂肪酸と、カプリリルグリコールから作られる油性成分です。微生物の増殖を抑える用途があり、肌を整えるための混合原料の一部として使われる例もあります。","refs":[{"label":"Cosmetics Europe：アマニ脂肪酸カプリリルグリコールの由来と用途","url":"https://cosmileeurope.eu/inci/detail/17227/caprylyl-glycol-linseedate/"},{"label":"アベンヌ：整肌用の混合原料としての配合例","url":"https://www.avene.co.jp/products/bc/20/"}]},
  "アミノプロピルジメチコン":{"use":"髪の感触を整える・整肌","summary":"アミノ基を含む部分を持つシリコーンの一種です。ヘアケアでは髪を扱いやすくするために、肌用の化粧品では肌の感触を整える目的で配合されます。","refs":[{"label":"CIR：シリコーン成分の構造と配合用途（表1）","url":"https://cir-safety.org/sites/default/files/FAR_Methicones_032022.pdf"}]},
  "アルキル(C20-22)リン酸":{"use":"乳化用原料の一部","summary":"炭素数20〜22の長い炭素の鎖を持つアルコールとリン酸が結びついた成分です。同じ長さの鎖を持つ脂肪族アルコールと組み合わせ、水の中に油を細かく分散させる乳化原料として使われます。","refs":[{"label":"Seppic：化粧品用の水中油型乳化原料（Montanov L・Sensanov WR）","url":"https://www.seppic.com/sites/seppic/files/2024/04/15/beauty-care-index-2024.pdf"}]},
  "イソステアリルアルコール":{"use":"肌をやわらかく保つ・乳化を安定させる","summary":"炭素数18の枝分かれした長い鎖を持つ脂肪族アルコールです。肌をやわらかく整える油分として使われ、乳液などで水と油の混ざった状態を安定させる配合例もあります。","refs":[{"label":"Cosmetics Europe：イソステアリルアルコールの化粧品用途","url":"https://cosmileeurope.eu/inci/detail/7589/isostearyl-alcohol/"},{"label":"日本特許：脂肪族アルコールの乳化処方例","url":"https://patents.google.com/patent/JP7886118B2/ja"}]},
  "シクロメチコン":{"use":"感触調整・溶剤","summary":"輪の形をしたシリコーンの混合物を指す名称です。化粧品をなめらかに広げるための油分として、また油になじむ他の成分を溶かすために使われます。","note":"輪の大きさが異なる成分があり、組成は原料の規格によって異なります。","refs":[{"label":"CIR：シクロメチコンの定義・化粧品用途","url":"https://cir-reports.cir-safety.org/view-attachment/?id=dfd2fe01-8d74-ec11-8943-0022482f06a6"}]},
  "ジフェニルシロキシフェニルトリメチコン":{"use":"製品の油分を構成する","summary":"フェニル基と呼ばれる輪状の部分を持つ液状のシリコーンです。粘りが小さい一方、塗った後に蒸発しにくいタイプの油分として化粧品に使われます。","refs":[{"label":"信越化学工業：ジフェニルシロキシフェニルトリメチコンの物性","url":"https://www.shinetsusilicone-global.com/guide/cosme/products/kf-56a/"}]},
  "水添ナタネ油アルコール":{"use":"乳化を安定させる・油分を補う","summary":"ナタネ油由来の脂肪酸をもとに作る、長い炭素の鎖を持つ脂肪族アルコールの混合物です。クリームなどの油分を構成し、水と油が混ざった状態を安定させるために使われます。","refs":[{"label":"日本特許：脂肪族アルコールの乳化処方例","url":"https://patents.google.com/patent/JP7886118B2/ja"}]},
  "水添ヒマシ油":{"use":"油分にとろみを付ける・肌の水分蒸発を抑える","summary":"ヒマシの種子から採れる油に水素を加え、固まりやすくした原料です。化粧品の油性部分にとろみや硬さを出すほか、肌を油分で覆い、水分が逃げにくくなるように使われます。","refs":[{"label":"CIR：ヒマシ油、水添ヒマシ油の化粧品用途","url":"https://journals.sagepub.com/doi/pdf/10.1080/10915810701663150#page=6"}]},
  "セチルポリエチレングリコール/ポリオキシプロピレン-10/1ジメチコン":{"use":"乳化","summary":"水になじむ部分と、油になじむ長い炭素の鎖を持つように加工したシリコーンです。主に、油の中に水を細かい粒として散らし、混ざった状態を保つために使われます。","refs":[{"label":"信越化学工業：ポリエーテル変性シリコーンの表示名と用途","url":"https://www.shinetsusilicone-global.com/products/personalcare/products/polyether_modified_silicones.shtml"}]},
  "バチルアルコール":{"use":"乳化安定・油分の調整","summary":"グリセリンと長い炭素の鎖を持つステアリル基がエーテル結合でつながった原料です。化粧品の油性部分の状態を調整し、水と油が混ざった状態を保ちやすくします。","refs":[{"label":"日本サーファクタント工業：バチルアルコールの構造・用途","url":"https://jp-surfactant.jp/proddb/product/30000088/"}]},
  "ビスポリエチレングリコール-18メチルエーテルジメチルシラン":{"use":"保湿・べたつきの調整","summary":"水に分散できるように作られたワックス状のシリコーン系原料です。水分を引き寄せて肌のうるおいを保つほか、処方に応じて製品のべたつきを抑えるためにも使われます。","refs":[{"label":"Dow：水に分散するシリコーンワックスの保湿・感触用途","url":"https://www.dow.com/en-us/pdp.dowsil-2501-cosmetic-wax.02364352z.html"}]},
  "ヒマシ油":{"use":"肌の水分蒸発を抑える","summary":"ヒマシの種子を搾って得られる植物油です。リシノレイン酸を多く含む油で、肌の表面を薄く覆い、水分の蒸発を抑えるために使われます。","refs":[{"label":"CIR：ヒマシ油、水添ヒマシ油の化粧品用途","url":"https://journals.sagepub.com/doi/pdf/10.1080/10915810701663150#page=6"}]},
  "ポリエチレングリコール-9ポリジメチルシロキシエチルジメチコン":{"use":"乳化","summary":"枝分かれしたシリコーンに、水になじむポリエチレングリコールの部分を付けた成分です。水を細かな粒にしてシリコーン油に分散させ、水と油が分かれにくくなるように使われます。","refs":[{"label":"信越化学工業：ポリエーテル変性シリコーンの表示名と用途","url":"https://www.shinetsusilicone-global.com/products/personalcare/products/polyether_modified_silicones.shtml"}]},
  "ポリエチレングリコール/ポリオキシプロピレン-20/22ブチルエーテルジメチコン":{"use":"乳化・感触調整","summary":"水や油へのなじみ方を調整するため、ジメチコンにポリエチレングリコールなどの鎖を付けた成分です。水と油を混ぜ合わせるほか、製品の使用感を調整する目的で使われます。","refs":[{"label":"信越化学工業：ポリエーテル変性シリコーンの表示名と用途","url":"https://www.shinetsusilicone-global.com/products/personalcare/products/polyether_modified_silicones.shtml"}]},
  "メチコン":{"use":"粉体の表面を水になじみにくくする","summary":"シリコーンの一種です。メイク用品などに使う粉の表面を覆い、水をはじきやすくする表面処理に使われます。","refs":[{"label":"信越化学工業：メチコンによる粉体表面処理","url":"https://www.shinetsusilicone-global.com/guide/cosme/products/kf-99-p/"}]},
  "メチルトリメチコン":{"use":"感触調整・揮発性の基材","summary":"枝分かれした構造を持つ、粘りが小さく蒸発しやすいシリコーン油です。化粧品を塗るときの軽い感触を作るのに使われ、膜を作る成分を分散させる基材にもなります。","refs":[{"label":"信越化学工業：メチルトリメチコンの技術資料","url":"https://www.shinetsusilicone-global.com/products/personalcare/pdf/TMF/TMF-1.5.pdf"},{"label":"信越化学工業：メチルトリメチコンを使った化粧品原料の例","url":"https://www.shinetsusilicone-global.com/guide/cosme/products/kp-549/"}]},
  "ラノリン":{"use":"油分を補い、肌をやわらかく保つ","summary":"羊毛に付く脂のような物質を精製したワックス状の原料です。水を取り込む性質もあり、クリームなどで肌をなめらかに整える油分として使われます。","refs":[{"label":"山桂産業：ラノリンと精製品の原料資料","url":"https://www.yamakei.jp/product/lanolin/"}]},
  "ラノリンアルコール":{"use":"肌をやわらかく保つ・乳化","summary":"羊毛由来のラノリンに含まれるアルコール類を取り出した混合物です。肌をなめらかな感触に整えるほか、化粧品中で水と油を細かく混ぜ合わせるために使われます。","refs":[{"label":"Cosmetics Europe：ラノリンアルコールの配合目的","url":"https://cosmileeurope.eu/inci/detail/7962/lanolin-alcohol/"}]},
  "吸着精製ラノリン":{"use":"クリームなどの油性基材","summary":"羊毛由来のラノリンを、成分を吸着する粘土を使ってさらに精製したワックス状の原料です。クリームや口紅などの油性部分を構成する基材として使われます。","refs":[{"label":"厚生労働省：吸着精製ラノリンの規格と定義","url":"https://www.mhlw.go.jp/file/06-Seisakujouhou-11120000-Iyakushokuhinkyoku/300329yakutenki_1.pdf#page=250"},{"label":"山桂産業：吸着精製ラノリンの化粧品用途","url":"https://yamakei.b-smile.jp/item-detail/1634355"}]},
  "(C14-22)アルコール":{"use":"乳化用原料の一部","summary":"炭素数14〜22の長い鎖を持つ脂肪族アルコールの混合物です。糖由来のアルキルグルコシドと組み合わせ、水の中に油を細かく分散させて乳液やクリームを作る原料として使われます。","refs":[{"label":"Seppic：化粧品用の水中油型乳化原料（Montanov L・Sensanov WR）","url":"https://www.seppic.com/sites/seppic/files/2024/04/15/beauty-care-index-2024.pdf"}]},
  "(C20-22)アルコール":{"use":"乳化用原料の一部","summary":"炭素数20〜22の長い鎖を持つ脂肪族アルコールの混合物です。アルキルリン酸と組み合わせて、水の中に油を細かく分散させる乳化原料として使われます。","refs":[{"label":"Seppic：化粧品用の水中油型乳化原料（Montanov L・Sensanov WR）","url":"https://www.seppic.com/sites/seppic/files/2024/04/15/beauty-care-index-2024.pdf"}]},
  "アスペルギルス/ツバキ種子発酵エキス液":{"use":"保湿","summary":"ツバキの種子をアスペルギルス属の菌で発酵させ、抽出液をろ過して得る原料です。肌のうるおいを保つ目的で使われ、グリセリンと組み合わせた配合例があります。","refs":[{"label":"NITE掲載の化粧品表示名称資料：発酵エキスの定義","url":"https://www.nite.go.jp/data/000123350.pdf#page=89"},{"label":"資生堂：ツバキ種子発酵エキスの保湿用途","url":"https://www.shiseido.co.jp/aqua/aquawellness/aqualotion/"}]},
  "アセチルヘキサペプチド-8":{"use":"整肌","summary":"6個のアミノ酸が連なったペプチドに、アセチル基を付けた成分です。目元など、表情による肌表面の変化が気になる部分を整える化粧品向けの原料に使われます。","note":"原料メーカーの試験結果は、配合されているすべての製品の効果を保証するものではありません。","refs":[{"label":"Lubrizol：アセチルヘキサペプチド-8の配合例・原料資料","url":"https://www.lubrizol.com/-/media/Lubrizol/Personal-Care/Documents/Literature/Argireline-YOUth_E_23A.pdf"}]},
  "アセロラ果実エキス":{"use":"保湿","summary":"アセロラの果実から取り出した抽出物です。肌のうるおいを保つ用途があり、果実を発酵させた別の原料と組み合わせる例もあります。","refs":[{"label":"江原道：アセロラ果実エキスの保湿用途","url":"https://www.kohgendo.com/brand/the_skinwake/"}]},
  "アッケシソウエキス":{"use":"保湿・整肌","summary":"塩分を含む水辺に生える植物のアッケシソウ（サンゴ草）から得られるエキスです。化粧品では肌のうるおいを保ち、乾燥しがちな肌を整える目的で使われます。","refs":[{"label":"テクノーブル：コーラル グラスの表示名・用途","url":"https://technoble.co.jp/catalog/products/detail/90"}]},
  "アデノシン":{"use":"整肌","summary":"糖のリボースとアデニンが結びついた成分です。肌をなめらかに整える目的で使われ、アデノシン入りの外用クリームなどで、目元の肌表面のなめらかさを調べたヒト試験があります。","note":"試験は特定の処方を対象としており、すべての配合製品で同じ結果を示すわけではありません。","refs":[{"label":"CIR：アデノシンの一般的な化粧品用途","url":"https://pubmed.ncbi.nlm.nih.gov/38146080/"},{"label":"International Journal of Cosmetic Science：アデノシン配合製品の比較試験","url":"https://pubmed.ncbi.nlm.nih.gov/18489289/"}]},
  "アボカドエキス":{"use":"保湿","summary":"アボカドの果実から得られる抽出物です。肌のうるおいを保つ目的で使われ、水とBGに溶かした原料が流通しています。果実から取り出した油であるアボカド油とは別の原料です。","refs":[{"label":"一丸ファルコス：アボカド果実抽出物の原料資料","url":"https://www.ichimaru.co.jp/cosmetics/179"}]},
  "オリーブ油脂肪酸ソルビタン":{"use":"乳化安定・肌をやわらかく保つ","summary":"ソルビトールから作るソルビタンと、オリーブ油から得られる脂肪酸が結びついた成分です。混ぜた水と油が再び分離しにくいようにし、肌の感触もやわらかく整えます。","refs":[{"label":"CIR：ソルビタン脂肪酸エステルの定義・化粧品用途（表1）","url":"https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6"}]},
  "ジ(カプリル酸/カプリン酸)プロピレングリコール":{"use":"肌の水分蒸発を抑える","summary":"カプリル酸やカプリン酸がプロピレングリコールに二つ結びついたエステルの混合物です。油分として肌を薄く覆い、水分の蒸発を抑えるために使われます。","refs":[{"label":"CIR：プロピレングリコール脂肪酸エステルの定義と用途（表1）","url":"https://www.cir-safety.org/sites/default/files/PGEste_122014_FR.pdf"}]},
  "ジカプリン酸ネオペンチルグリコール":{"use":"油分の感触を調整","summary":"ネオペンチルグリコールにカプリン酸が二つ結びついた、粘りの少ないエステル油です。スキンケアやメイク用品に、油っぽさを抑えた軽い感触を持たせる目的で使われます。","refs":[{"label":"カネダ：成和化成Vistanol NPGCの原料資料","url":"https://cosmetic-material-database.custhelp.com/app/answers/detail/a_id/559/~/vistanol-npgc"}]},
  "ジカプリン酸プロピレングリコール":{"use":"肌の水分蒸発を抑える・乳化","summary":"プロピレングリコールにカプリン酸が二つ結びついた油性成分です。肌を薄く覆って水分が逃げにくくする用途や、水と油を混ぜ合わせる用途があります。","refs":[{"label":"CIR：プロピレングリコール脂肪酸エステルの定義と用途（表1）","url":"https://www.cir-safety.org/sites/default/files/PGEste_122014_FR.pdf"}]},
  "ジステアリン酸ソルビタン":{"use":"乳化","summary":"ソルビタンに脂肪酸の一種であるステアリン酸が二つ結びついた成分です。水となじむ部分と油となじむ部分を持ち、製品中で水と油を均一に混ぜるのを助けます。","refs":[{"label":"CIR：ソルビタン脂肪酸エステルの定義・化粧品用途（表1）","url":"https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6"}]},
  "セスキイソステアリン酸ソルビタン":{"use":"乳化","summary":"ソルビタンに枝分かれした脂肪酸のイソステアリン酸が一つ、または二つ結びついた成分の混合物です。水と油を混ぜ合わせ、製品が分離しにくくなるようにします。","refs":[{"label":"CIR：ソルビタン脂肪酸エステルの定義・化粧品用途（表1）","url":"https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6"}]},
  "セスキオレイン酸ソルビタン":{"use":"乳化","summary":"ソルビタンに脂肪酸の一種であるオレイン酸が一つ、または二つ結びついた成分の混合物です。異なる性質の水分と油分を均一に混ぜるのを助けます。","refs":[{"label":"CIR：ソルビタン脂肪酸エステルの定義・化粧品用途（表1）","url":"https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6"}]},
  "トリステアリン酸ソルビタン":{"use":"乳化","summary":"ソルビタンにステアリン酸が三つ結びついた脂肪酸エステルです。油となじむ部分にステアリン酸が使われており、水と油を混ぜる乳化剤として配合されます。","refs":[{"label":"CIR：ソルビタン脂肪酸エステルの定義・化粧品用途（表1）","url":"https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6"}]},
  "プロピレングリコール":{"use":"保湿・溶剤","summary":"水によく溶け、水分を取り込みやすい液体です。肌のうるおいを保つ保湿剤のほか、他の成分を溶かして製品中に均一に行き渡らせる溶剤として使われます。","refs":[{"label":"Dow：化粧品用プロピレングリコールの用途","url":"https://www.dow.com/en-us/pdp.propylene-glycol-cosmetic-grade-jsqi.385174z.html"}]},
  "ポリクオタニウム-6":{"use":"帯電防止・皮膜形成","summary":"水に溶ける、プラスの電荷を持った合成高分子です。髪の静電気を抑えたり、薄い膜を作ってスタイリングを保ちやすくしたりする目的で使われます。","refs":[{"label":"CIR：ポリクオタニウム-6の定義・配合目的","url":"https://www.cir-safety.org/sites/default/files/polyqu092021.pdf"}]},
  "ポリクオタニウム-10":{"use":"髪の指通り・感触を整える","summary":"植物の繊維を構成するセルロースをもとに、プラスの電荷を持たせた水溶性の高分子です。シャンプーやコンディショナーなどに使われ、ぬれた髪や乾いた髪をとかしやすくします。","refs":[{"label":"Dow：ポリクオタニウム-10の原料資料","url":"https://www.dow.com/ja-jp/pdp.ucare-polymer-jr-400.084959z.html"}]},
  "ポリビニルアルコール":{"use":"皮膜形成・増粘","summary":"水に溶ける合成樹脂です。パックなどで乾いたときに薄い膜を作るほか、液が流れすぎないよう製品にとろみを付ける目的でも使われます。","note":"同じ名称でも、水に溶かしたときの粘りなどが異なる規格があります。","refs":[{"label":"三菱ケミカル：ゴーセノールEGの化粧品用途","url":"https://www.m-chemical.co.jp/products/departments/mcc/food/product/1205825_9356.html"}]},
  "モノパルミチン酸ソルビタン":{"use":"乳化","summary":"ソルビタンにパルミチン酸が一つ結びついた脂肪酸エステルです。水となじむ部分と油となじむ部分を持ち、両方が入った化粧品を均一に混ぜるのを助けます。","refs":[{"label":"CIR：ソルビタン脂肪酸エステルの定義・化粧品用途（表1）","url":"https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6"}]},
  "ラウリン酸ソルビタン":{"use":"乳化","summary":"ソルビタンにパルミチン酸より炭素の鎖が短いラウリン酸が結びついた成分です。製品中で水と油を混ぜ合わせ、分離しにくい状態にするために使われます。","refs":[{"label":"CIR：ソルビタン脂肪酸エステルの定義・化粧品用途（表1）","url":"https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6"}]},
  "ラウリン酸プロピレングリコール":{"use":"肌をやわらかく保つ・乳化","summary":"ラウリン酸とプロピレングリコールから作る脂肪酸エステルです。肌の感触をやわらかく整える油分として、また処方によっては水と油を混ぜる補助として使われます。","refs":[{"label":"CIR：プロピレングリコール脂肪酸エステルの定義と用途（表1）","url":"https://www.cir-safety.org/sites/default/files/PGEste_122014_FR.pdf"}]},
  "アケビ茎エキス":{"use":"保湿","summary":"つる性の植物、アケビの茎から得られるエキスです。化粧品では、肌の表面に近い角層のうるおいを保つ目的で使われます。","note":"原料資料に出てくるミツバアケビは別種で、同じ表示名とは限りません。","refs":[{"label":"日油：アケビの茎を原料とする保湿用エキス","url":"https://www.nof.co.jp/contents/cosmeticlounge/material/akebiabg.html"},{"label":"日本公開特許：アケビ茎エキスの原料と処方例","url":"https://patents.google.com/patent/JP2003300818A/ja"}]},
  "アジピン酸":{"use":"pH調整・緩衝","summary":"酸として働く部分を一分子に二つ持つ有機酸です。製品の酸性・アルカリ性の度合い（pH）を調整したり、pHが変わりにくくなるようにしたりするために使われます。","refs":[{"label":"Cosmetics Europe：アジピン酸の配合目的","url":"https://cosmileeurope.eu/inci/detail/494/adipic-acid/"},{"label":"CIR：ジカルボン酸とそのエステルの定義・配合目的","url":"https://journals.sagepub.com/doi/full/10.1177/1091581812447203"}]},
  "アスコフィルムノドスムエキス":{"use":"整肌","summary":"アスコフィルム・ノドスムという褐藻から得られる抽出物です。肌の状態を整える目的で使われ、別の海藻エキスと組み合わせた原料もあります。","note":"混合原料の試験結果は、このエキス単独の働きを示すものではありません。","refs":[{"label":"CIR：褐藻由来成分の定義と配合目的（表2）","url":"https://cir-safety.org/sites/default/files/broalg092019FR.pdf"},{"label":"Clariant：2種の海藻エキスを組み合わせた原料","url":"https://www.clariant.com/en/Solutions/Products/2025/08/12/12/26/Aldavine-5X"}]},
  "アスタキサンチンH":{"use":"保湿（メーカーの配合例）","summary":"アスタキサンチンは赤系の色素であるカロテノイドの一種です。メーカー資料では、この表示名の成分を植物エキスやグリセリンと組み合わせ、肌のうるおいを保つ目的で配合しています。","note":"この配合例では、医薬部外品のシワ改善を担う有効成分とは別です。","refs":[{"label":"コーセー：アスタキサンチンHを含む保湿成分の説明","url":"https://koseholdings.co.jp/ja/media/2021/08/20210810-.pdf"},{"label":"医薬基盤・健康・栄養研究所：アスタキサンチンの分類","url":"https://www.nibn.go.jp/eiken/info/pdf/k026.pdf"}]},
  "アスパラゴプシスアルマタエキス":{"use":"整肌","summary":"アスパラゴプシス・アルマタという紅藻から得られる抽出物です。肌の状態を整える目的で使われ、目元用などに向けた複数の海藻エキスの混合原料にも使われます。","note":"このエキスをさらに分解して作る加水分解物とは区別されます。","refs":[{"label":"CIR：紅藻由来成分の定義と配合目的（表1）","url":"https://www.cir-safety.org/sites/default/files/redalg092021FR.pdf"},{"label":"Clariant：2種の海藻エキスを組み合わせた原料","url":"https://www.clariant.com/en/Solutions/Products/2025/08/12/12/26/Aldavine-5X"}]},
  "アセチルヒドロキシプロリン":{"use":"保湿","summary":"コラーゲンの構成にも関わるアミノ酸の一種、L-ヒドロキシプロリンを化学的に加工した成分です。化粧品には、肌のうるおいを保つ目的で配合されます。","refs":[{"label":"協和発酵バイオ：アセチルヒドロキシプロリンの定義","url":"https://www.kyowahakko-bio.co.jp/rd/aminonavi/function/modal_23.html"},{"label":"伸和製薬：アセチルヒドロキシプロリンの保湿用途","url":"https://www.shinwa-seiyaku.co.jp/product/ahyplena_liposome_beautycream/"}]},
  "イソステアリン酸イソステアリル":{"use":"肌をやわらかく保つ・粉体をまとめる","summary":"枝分かれのある脂肪酸と脂肪族アルコールが結びついた油性成分です。肌の表面をなめらかに整える油分として使われるほか、粉状の原料をつなぎとめる用途にも使われます。","refs":[{"label":"CIR：アルキルエステルの定義と配合目的（表3）","url":"https://cir-safety.org/sites/default/files/alkyle032013rep.pdf"}]},
  "イソステアリン酸イソセチル":{"use":"肌をやわらかく保つ","summary":"枝分かれのある脂肪酸のイソステアリン酸と、イソセチルアルコールからなるエステル（両者が結びついた成分）です。油分を補い、肌をなめらかに整えます。","refs":[{"label":"CIR：アルキルエステルの定義と配合目的（表3）","url":"https://cir-safety.org/sites/default/files/alkyle032013rep.pdf"}]},
  "イソステアリン酸ヘキシルデシル":{"use":"肌の水分蒸発を抑える","summary":"イソステアリン酸と、枝分かれのあるヘキシルデカノールが結びついた油性成分です。肌を油分の薄い層で覆い、水分が逃げにくくなるようにする目的で使われます。","refs":[{"label":"CIR：アルキルエステルの定義と配合目的（表3）","url":"https://cir-safety.org/sites/default/files/alkyle032013rep.pdf"}]},
  "イソノナン酸イソトリデシル":{"use":"肌をやわらかく保つ","summary":"イソノナン酸とイソトリデシルアルコールから作る、枝分かれのある油性のエステルです。肌の表面に油分を補い、なめらかな感触に整えます。","refs":[{"label":"CIR：アルキルエステルの定義と配合目的（表3）","url":"https://cir-safety.org/sites/default/files/alkyle032013rep.pdf"}]},
  "オレイン酸エチル":{"use":"肌をやわらかく保つ・溶剤","summary":"脂肪酸の一種であるオレイン酸とエタノールが結びついた液状の油性成分です。肌に油分を補うほか、処方中の他の成分を溶かす油剤として使われます。","refs":[{"label":"Croda：オレイン酸エチルの用途","url":"https://www.crodabeauty.com/en-gb/products/product/507-crodamol_1_eo"}]},
  "オレイン酸オレイル":{"use":"肌をやわらかく保つ","summary":"脂肪酸のオレイン酸と、長い炭素の鎖を持つオレイルアルコールからなるエステルです。油分として肌の表面をなめらかに整えます。","refs":[{"label":"CIR：アルキルエステルの定義と配合目的（表3）","url":"https://cir-safety.org/sites/default/files/alkyle032013rep.pdf"}]},
  "オレイン酸デシル":{"use":"肌をやわらかく保つ","summary":"オレイン酸とデシルアルコールが結びついた油性成分です。クリームなどの油分として使われ、肌をなめらかな感触に整えます。","refs":[{"label":"CIR：アルキルエステルの定義と配合目的（表3）","url":"https://cir-safety.org/sites/default/files/alkyle032013rep.pdf"}]},
  "コハク酸ジエチルヘキシル":{"use":"肌をやわらかく保つ・溶剤","summary":"コハク酸の二つの結合部位に、枝分かれのある2-エチルヘキサノールがそれぞれ結びついた油性成分です。肌の感触をやわらかく整えるほか、他の原料を溶かすためにも使われます。","refs":[{"label":"CIR：ジカルボン酸とそのエステルの定義・配合目的","url":"https://journals.sagepub.com/doi/full/10.1177/1091581812447203"},{"label":"Croda：コハク酸ジエチルヘキシルの用途","url":"https://www.crodabeauty.com/en-gb/products/product/2505-crodamol_1_osu"}]},
  "コハク酸ジエトキシエチル":{"use":"製品の油分を構成する","summary":"コハク酸の二つの結合部位にエトキシエタノールがそれぞれ結びついたエステルです。化粧品では製品の油分の一部を構成する原料として使われます。","refs":[{"label":"PMDA：コハク酸ジエトキシエチルの構造","url":"https://www.pmda.go.jp/files/000240227.pdf#page=1199"},{"label":"青木油脂工業：エステル油剤一覧","url":"https://blaunon.co.jp/wp/wp-content/uploads/2024/12/a5138ea1f63ad3c6861e7718bfa106b2.pdf#page=9"}]},
  "ステアリン酸ステアリル":{"use":"肌の水分蒸発を抑える・油分にとろみを付ける","summary":"ステアリン酸とステアリルアルコールが結びついた油性成分です。肌を油分で覆い、水分が逃げにくいようにするほか、製品の油性部分にとろみを付けるときにも使われます。","refs":[{"label":"CIR：アルキルエステルの定義と配合目的（表3）","url":"https://cir-safety.org/sites/default/files/alkyle032013rep.pdf"}]},
  "セチルエステルズ":{"use":"肌をやわらかく保つ","summary":"長い炭素の鎖を持つ脂肪酸とアルコールから作る、複数のエステルを混ぜたワックス状の原料です。肌に油分を補い、やわらかくなめらかな感触に整えます。","note":"単一の成分ではなく、パルミチン酸セチルなどを含むことがあります。","refs":[{"label":"CIR：アルキルエステルの定義と配合目的（表3）","url":"https://cir-safety.org/sites/default/files/alkyle032013rep.pdf"}]},
  "セバシン酸ジイソプロピル":{"use":"肌をやわらかく保つ・溶剤","summary":"セバシン酸の二つの結合部位にイソプロパノールがそれぞれ結びついた油性成分です。肌をなめらかな感触に整えるほか、処方中の他の成分を溶かすためにも使われます。","refs":[{"label":"CIR：ジカルボン酸とそのエステルの定義・配合目的","url":"https://journals.sagepub.com/doi/full/10.1177/1091581812447203"}]},
  "パルミチン酸イソプロピル":{"use":"肌をやわらかく保つ","summary":"パルミチン酸とイソプロパノールから作る、液状で広がりやすい油性成分です。乳液などで肌に油分を補い、なめらかに整えるために使われます。","refs":[{"label":"BASF：パルミチン酸イソプロピルの技術資料","url":"https://promo.basf.com/campaign/Projetos/CaringForYou/Documentos/Geral/Isopropyl%20Palmitate.pdf"}]},
  "パルミチン酸セチル":{"use":"肌の水分蒸発を抑える","summary":"長い炭素の鎖を持つパルミチン酸とセチルアルコールが結びついた、ワックス状の油性成分です。肌を薄く覆って水分が逃げにくくなるように使われます。","refs":[{"label":"CIR：アルキルエステルの定義と配合目的（表3）","url":"https://cir-safety.org/sites/default/files/alkyle032013rep.pdf"}]},
  "ピバリン酸イソデシル":{"use":"油分の感触を調整・顔料の分散","summary":"ピバリン酸（ネオペンタン酸）とイソデシルアルコールからなる油性成分です。軽い感触を出したり、色を付ける粉を製品中に均一に散らしたりするために使われます。","refs":[{"label":"厚生労働省：ピバリン酸イソデシルの外原規","url":"https://www.mhlw.go.jp/content/001455270.pdf#page=2223"},{"label":"不二化成：ネオライト100Pの表示名称と用途","url":"https://fuji-kasei-database.com/materials/00347/"}]},
  "ミリスチン酸イソセチル":{"use":"肌の水分蒸発を抑える","summary":"ミリスチン酸と、枝分かれのあるイソセチルアルコールからなる油性成分です。薄い油の層で肌を覆い、水分が逃げにくくなるように配合されます。","refs":[{"label":"CIR：アルキルエステルの定義と配合目的（表3）","url":"https://cir-safety.org/sites/default/files/alkyle032013rep.pdf"}]},
  "ミリスチン酸オクチルドデシル":{"use":"肌の水分蒸発を抑える","summary":"ミリスチン酸と、長い枝分かれのあるオクチルドデカノールが結びついた油性成分です。肌の表面に油分を補い、水分の蒸発を抑える目的で使われます。","refs":[{"label":"CIR：アルキルエステルの定義と配合目的（表3）","url":"https://cir-safety.org/sites/default/files/alkyle032013rep.pdf"}]},
  "ミリスチン酸ミリスチル":{"use":"肌の水分蒸発を抑える","summary":"ミリスチン酸とミリスチルアルコールが結びついた油性成分です。肌の表面を油分で覆って、角層の水分が逃げにくいようにする目的で使われます。","refs":[{"label":"CIR：アルキルエステルの定義と配合目的（表3）","url":"https://cir-safety.org/sites/default/files/alkyle032013rep.pdf"}]},
  "リシノレイン酸セチル":{"use":"肌の水分蒸発を抑える","summary":"水酸基を持つ脂肪酸のリシノレイン酸とセチルアルコールが結びついた油性成分です。肌の表面に薄い油の層を作り、水分が逃げにくいようにするために使われます。","refs":[{"label":"CIR：アルキルエステルの定義と配合目的（表3）","url":"https://cir-safety.org/sites/default/files/alkyle032013rep.pdf"}]},
  "リンゴ酸ジイソステアリル":{"use":"肌をやわらかく保つ","summary":"リンゴ酸の二つの結合部位に、枝分かれのあるイソステアリルアルコールがそれぞれ結びついた液状の油性成分です。肌に油分を補い、なめらかに整えます。","refs":[{"label":"CIR：リンゴ酸ジエステルの定義・配合目的（表1）","url":"https://www.cir-safety.org/sites/default/files/Malate092012rep.pdf#page=9"}]},
  // バッチ03：増粘・皮膜形成などの処方成分。
  "アクリル酸・メタクリル酸アルキル共重合体":{use:"増粘・乳化安定",summary:"アクリル酸と、油になじむ部分をもつメタクリル酸アルキルをつないだ高分子です。水系の製品にとろみをつけたり、水と油を混ぜた状態を保ちやすくしたりします。",note:"住友精化が示す日本の外原規名に基づく説明です。原料の規格や処方でとろみの出方は変わります。",refs:[{label:"外原規名と製剤での役割（住友精化）",url:"https://www.sumitomoseika.co.jp/productarticles/seq12/"}]},
  "アクリレーツ・酢酸ビニル共重合体":{use:"皮膜形成",summary:"アクリル系の成分と酢酸ビニルをつないだ高分子です。塗ったところに薄い膜を作るために使われます。",note:"膜の強さや落としやすさは、原料やほかの成分との組み合わせで変わります。",refs:[{label:"薄い膜を作る配合例（公開特許 US11291618B2）",url:"https://patents.google.com/patent/US11291618B2/en"}]},
  "アクリレーツクロスポリマー-2-ナトリウム":{use:"吸収",summary:"アクリル系の高分子を網目状につなぎ、ナトリウム塩にした原料です。化粧品で液体を取り込む吸収剤として使われます。",note:"名称が似た他のアクリル系ポリマーと、同じ用途や規格とは限りません。",refs:[{label:"成分の定義と吸収剤としての用途（CIR評価報告・表2）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817707927"}]},
  "アクリロイルジメチルタウリンアンモニウム・ビニルピロリドン共重合体":{use:"増粘・ゲル化",summary:"水になじむ合成高分子です。水を含む製品にとろみをつけ、化粧水をジェル状にしたり、乳液の硬さや感触を調整したりするために配合されます。",refs:[{label:"表示名と水系ゲル・乳液での役割（Clariant）",url:"https://www.clariant.com/en/products/aristoflex-avc"}]},
  "ポリアクリルアミド":{use:"増粘・質感調整",summary:"アクリルアミドが多数つながった高分子です。化粧品用の混合原料では、とろみをつけ、ジェルや乳液の硬さや手ざわりを調整するのに使われます。",note:"高分子とその材料であるアクリルアミドは別です。例示資料は油分や界面活性剤も含む混合原料の資料です。",refs:[{label:"化粧品用増粘原料の組成と用途（Seppic原料資料）",url:"https://www.seppic.com/sites/seppic/files/2020/03/17/2020-seppic_index-beauty-care.pdf.pdf#page=25"}]},
  "ポリアクリレート-13":{use:"増粘・質感調整",summary:"アクリル系の高分子です。乳液やジェルのとろみや塗ったときのすべりを調整する混合原料に使われます。",note:"例示資料の混合原料は、ポリイソブテンとポリソルベート20も含みます。混合原料全体の感触を、この成分だけの効果とはみなしません。",refs:[{label:"配合原料の中身と質感の調整例（Seppic原料資料）",url:"https://www.seppic.com/sites/seppic/files/2020/03/17/2020-seppic_index-beauty-care.pdf.pdf#page=25"}]},
  "ポリアクリロイルジメチルタウリンナトリウム":{use:"増粘・質感調整",summary:"アクリロイルジメチルタウリンのナトリウム塩をもとにつくる高分子です。水を含む化粧品の流れやすさを調整し、ジェルやクリームの質感をつくるために使われます。",refs:[{label:"INCI名と質感調整の用途（Clariant Aristoflex Silk）",url:"https://www.clariant.com/en/Solutions/Products/2018/03/16/11/16/Aristoflex-Silk"}]},
  "ポリアクリル酸ナトリウム":{use:"増粘・乳化安定",summary:"アクリル酸が多数つながった高分子のナトリウム塩です。水を含む製品にとろみをつけ、原料によっては水と油が混ざった状態を保つのも助けます。",note:"別の成分と共重合したものや、網目状につないだ原料とは区別します。",refs:[{label:"INCI名と増粘・乳化での用途（BASF Cosmedia SP）",url:"https://my.basf.com/en-US/pdp/30531250"}]},
  "(アクリルアミド/アクリロイルジメチルタウリンナトリウム)コポリマー":{use:"増粘・質感調整",summary:"アクリルアミドとアクリロイルジメチルタウリンのナトリウム塩をつないだ高分子です。乳液やジェルのとろみをつけ、なめらかな質感に整えるために配合されます。",note:"製品には、油分や乳化剤とあらかじめ混ぜた原料として配合する例があります。",refs:[{label:"化粧品用増粘原料の組成と用途（Seppic原料資料）",url:"https://www.seppic.com/sites/seppic/files/2020/03/17/2020-seppic_index-beauty-care.pdf.pdf#page=25"}]},
  "(アクリル酸ヒドロキシエチル/アクリロイルジメチルタウリンナトリウム)コポリマー":{use:"増粘・乳化安定",summary:"二種類のアクリル系成分をつないだ高分子です。水系ジェルやクリームにとろみをつけたり、乳液が分離しにくいようにしたりするために使われます。",note:"粉末の原料と、油などに分散させた混合原料があります。",refs:[{label:"同じINCIの粉末・混合原料と用途（Seppic原料資料）",url:"https://www.seppic.com/sites/seppic/files/2020/03/17/2020-seppic_index-beauty-care.pdf.pdf#page=25"}]},
  "(アクリレーツ/アクリル酸アルキル(C10-30))クロスポリマー":{use:"増粘・乳化安定",summary:"アクリル系の成分を網目状にした高分子です。水の多いジェルや乳液にとろみをつけ、水と油が混ざった状態を保つのを助けます。",note:"C10-30は油になじむ部分の炭素数の範囲です。原料の種類や処方によって質感は変わります。",refs:[{label:"定義と増粘・乳化安定の用途（CIR評価報告・表2）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817707927"}]},
  "(アクリロイルジメチルタウリンアンモニウム/メタクリル酸ベヘネス-25)クロスポリマー":{use:"増粘・ゲル化",summary:"水になじむ部分と油になじむ部分を組み合わせた、網目状の合成高分子です。水系の処方をゲル状にしたり、乳液のとろみやのびを整えたりします。",refs:[{label:"INCI名とゲル化・乳液の増粘用途（Clariant Aristoflex HMB）",url:"https://www.clariant.com/en/products/aristoflex-hmb"}]},
  "ジメチコンクロスポリマー":{use:"増粘・感触調整",summary:"シリコーンの鎖を網目状につないで、弾力を持たせた高分子です。油分の多い化粧品のとろみを調整し、肌に塗るときのすべりをなめらかにするために使われます。",note:"液状のジメチコンそのものとは区別します。例示資料はジメチコンと混合した原料の資料です。",refs:[{label:"シリコーン混合原料の組成と油性処方での用途（Dow 9041）",url:"https://www.dow.com/en-us/pdp.dowsil-9041-silicone-elastomer-blend.03169677z.html"}]},
  "(ジメチコン/ビニルジメチコン)クロスポリマー":{use:"増粘・感触調整",summary:"ジメチコンとビニル基を含むジメチコンを網目状につないだシリコーン系高分子です。ゲルや粉体型の原料として、油分のとろみや塗ったときのなめらかさを調整します。",note:"原料の形や混合する油分によって、使用感は異なります。",refs:[{label:"成分名・シリコーンゲルの増粘と使用感（信越化学工業）",url:"https://www.shinetsusilicone-global.com/products/personalcare/products/silicone_gels.shtml"}]},
  "アラビアゴム":{use:"増粘・処方安定",summary:"アカシア属の木から出る樹液に由来する多糖類です。水になじむゴム質の原料で、ほかの増粘剤と組み合わせ、とろみをつけて製品の状態を保つ処方に使われます。",note:"出典の原料はアカシアセネガルガムとキサンタンガムの混合物です。",refs:[{label:"化粧品用の増粘・安定化原料（Seppic SOLAGUM AX）",url:"https://www.seppic.com/sites/seppic/files/2023/07/11/2023%20Index%20-%20Seiwa%20_compressed.pdf#page=18"}]},
  "アルギン酸ナトリウム":{use:"増粘・結着",summary:"海藻由来の多糖類であるアルギン酸のナトリウム塩です。水になじんで液体にとろみをつけたり、製品中の成分をまとまりやすくしたりするために使われます。",note:"アルギン酸そのものや他の塩とは、溶け方などが異なります。",refs:[{label:"化粧品での用途とアルギンの説明（CIR評価報告・表2）",url:"https://cir-safety.org/sites/default/files/plpogu092015final.pdf"}]},
  "カラギーナン":{use:"増粘",summary:"紅藻（赤い系統の海藻）から得られる多糖類です。化粧品では水の多い処方にとろみをつけ、液やジェルの感触を調整するために使われます。",note:"種類によって、とろみや固まり方は異なります。加水分解カラギーナンとは区別します。",refs:[{label:"カラギーナンの定義と化粧品での用途（CIR評価報告・表2）",url:"https://cir-safety.org/sites/default/files/plpogu092015final.pdf"}]},
  "イソブタン":{use:"噴射剤",summary:"常温で気体になる炭化水素です。容器から中身を押し出して、スプレーや泡として出すために使われます。",note:"肌に作用させるためではなく、製品を出す仕組みを支える成分です。",refs:[{label:"化粧品の噴射剤としての用途（CIR再評価資料）",url:"https://www.cir-safety.org/sites/default/files/RRSum_Isobutane_122023.pdf"}]},
  "イソペンタン":{use:"噴射剤",summary:"蒸発しやすい炭化水素です。エアゾール製品では中身を押し出す噴射剤として使われます。",note:"イソブタンとは別の化合物で、蒸発しやすさなどが異なります。",refs:[{label:"化粧品の噴射剤としての用途（CIR再評価資料）",url:"https://www.cir-safety.org/sites/default/files/RRSum_Isobutane_122023.pdf"}]},
  "イソプロパノール":{use:"溶剤",summary:"イソプロピルアルコールとも呼ばれる、蒸発しやすい液体です。化粧品では、ほかの成分を溶かして製品に混ぜるために使われます。",note:"化粧品に配合されていても、消毒用の製品と同じ濃度や作用を意味しません。",refs:[{label:"化学名と化粧品の溶剤用途（米国国立医学図書館 PubChem）",url:"https://pubchem.ncbi.nlm.nih.gov/compound/isopropyl-alcohol"}]},
  // バッチ02：整肌原料、植物油、高級アルコールの用途。
  "エゴマ油":{use:"油分を補う・肌をやわらかく保つ",summary:"エゴマの種子から得られる油です。化粧品では肌表面の油分を補い、かさつく肌をなめらかに保つ目的で使われます。",note:"葉エキスなど、種子から得る油ではない原料とは別です。",refs:[{label:"植物油の由来と化粧品での用途（CIR評価報告、表1・Use）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "オオアザミ種子油":{use:"油分を補う・肌をやわらかく保つ",summary:"オオアザミ（ミルクシスル）の種子から得られる油です。乳液やクリームなどで、肌に油分を補い、やわらかく保つために使われます。",note:"オオアザミの果実エキスとは別の原料です。",refs:[{label:"植物油の由来と化粧品での用途（CIR評価報告、表1・Use）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "カニナバラ果実油":{use:"油分を補う・肌をやわらかく保つ",summary:"カニナバラの果実に由来する油です。肌の表面に油分を補って、なめらかに整えるために配合されます。",note:"ここでは表示名が示すカニナバラの果実油を扱います。",refs:[{label:"植物油の由来と化粧品での用途（CIR評価報告、表1・Use）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "カノラ油":{use:"油分を補う・肌をやわらかく保つ",summary:"カノラと呼ばれるナタネから得られる油です。化粧品では肌表面に油分を補い、やわらかい感触に整えるために使われます。",note:"水添カノラ油とは加工が異なります。",refs:[{label:"植物油の由来と化粧品での用途（CIR評価報告、表1・Use）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "月見草油":{use:"油分を補う・肌をやわらかく保つ",summary:"月見草油と呼ばれる、イブニングプリムローズの種子から得られる油です。肌に油分を補い、なめらかに保つ目的で使われます。",refs:[{label:"植物油の由来と化粧品での用途（CIR評価報告、表1・Use）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "ツバキ種子油":{use:"油分を補う・肌をやわらかく保つ",summary:"ツバキの種子から得られる油です。乳液やクリームなどで油分を補い、肌をやわらかく整える目的で使われます。",refs:[{label:"植物油の由来と化粧品での用途（CIR評価報告、表1・Use）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "チャ種子油":{use:"油分を補う・肌をやわらかく保つ",summary:"茶の木の種子から得られる油です。スキンケアでは製品の油分として配合され、肌表面をなめらかに保ちます。",note:"茶葉から取るエキスとは別です。",refs:[{label:"植物油の由来と化粧品での用途（CIR評価報告、表1・Use）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "パーム油":{use:"油分を補う・肌をやわらかく保つ",summary:"アブラヤシの果実の果肉に由来する油です。スキンケアでは肌に油分を補い、やわらかく保つために配合されます。",note:"同じ実でも核の中身を使うパーム核油とは別です。",refs:[{label:"植物油の由来と化粧品での用途（CIR評価報告、表1・Use）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "パーム核油":{use:"油分を補う・肌をやわらかく保つ",summary:"アブラヤシの実の核の中身から得られる油です。油分を補って、肌をなめらかに保つために使われます。",note:"果肉から得るパーム油や、この油を原料とする脂肪酸・石けんと同じものではありません。",refs:[{label:"植物油の由来と化粧品での用途（CIR評価報告、表1・Use）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "水添パーム油":{use:"油分を補う・肌をやわらかく保つ",summary:"アブラヤシの果肉に由来するパーム油に水素を加えて加工した油です。化粧品の油分として、肌をやわらかく保つ目的で使われます。",note:"水添パーム核油とは出発原料の部位が異なります。",refs:[{label:"植物油の由来と化粧品での用途（CIR評価報告、表1・Use）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "水添パーム核油":{use:"油分を補う・肌をやわらかく保つ",summary:"パーム核油に水素を加えて加工した油です。製品に油分を補い、肌表面をなめらかに整える目的で配合されます。",note:"果肉の油を加工した水添パーム油とは別です。",refs:[{label:"植物油の由来と化粧品での用途（CIR評価報告、表1・Use）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "水添ヤシ油":{use:"油分を補う・肌をやわらかく保つ",summary:"ココヤシの果実から得られる油に水素を加えて加工した原料です。化粧品で油分を補い、肌や唇をなめらかに保つ目的などに使われます。",note:"パーム油を加工した原料とは別です。",refs:[{label:"植物油の由来と化粧品での用途（CIR評価報告、表1・Use）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "水添野菜油":{use:"油分を補う・肌をやわらかく保つ",summary:"植物由来の油に水素を加えて加工した油です。クリームなどの油分として配合され、肌をやわらかくなめらかに保つために使われます。",note:"この表示だけでは原料植物や加工の程度は分かりません。",refs:[{label:"植物油の由来と化粧品での用途（CIR評価報告、表1・Use）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "シア脂油":{use:"油分を補う・肌をやわらかく保つ",summary:"シアの種子に由来する油です。肌表面に油分を補い、やわらかくなめらかな感触に整えるために配合されます。",note:"シア脂油とシア脂は、用途が重なることがあっても表示上は別です。",refs:[{label:"植物油の由来と化粧品での用途（CIR評価報告、表1・Use）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "アクアフィルスドロミエエキス液":{use:"整肌",summary:"アベンヌ温泉水から見つかった細菌、アクアフィルス・ドロミエに由来するエキス液です。肌をすこやかに保つ目的の化粧品に使われます。",note:"メーカーがエキス液を含む組み合わせを整肌成分として説明している例です。培養液の表示と同じ原料規格とはみなしません。",refs:[{label:"整肌目的と温泉水の細菌由来の説明（アベンヌ）",url:"https://www.avene.co.jp/products/bc/23/"}]},
  "アクアフィルスドロミエ培養液":{use:"整肌",summary:"アクアフィルス・ドロミエという細菌の培養に由来する原料です。肌をすこやかに整えるための化粧品に配合されます。",note:"原料メーカーの説明と製品における整肌目的を根拠としています。細菌そのものを肌に増やす用途という意味ではありません。",refs:[{label:"原料の由来（ピエール ファーブル）",url:"https://pierrefabreformed.com/en/asset/c-restoretm-avene"},{label:"日本の製品における整肌目的（資生堂公式）",url:"https://www.shiseido.co.jp/sw/onlinestore/products/H43001.html"}]},
  "セテアリルアルコール":{use:"油性の基剤",summary:"セタノールやステアリルアルコールなどを含む油性の高級アルコールです。化粧品ではクリームの油分や、製品の質感をつくる基剤として使われます。",note:"「アルコール」といっても、エタノールとは性質も用途も異なります。",refs:[{label:"原料の組成とクリーム基剤としての用途（花王ケミカル）",url:"https://chemical.kao.com/ja/products/B0002289_ja/"}]},
  "ステアリルアルコール":{use:"乳化安定・質感調整",summary:"油になじむ高級アルコールです。乳液やクリームにとろみやコクを出し、水と油を混ぜた状態を保つのを助けます。",note:"エタノールのような揮発性の溶剤ではありません。",refs:[{label:"乳液・クリームの乳化安定と質感の調整（花王ケミカル）",url:"https://chemical.kao.com/ja/products/B0002310_ja/"}]},
  "ミリスチルアルコール":{use:"油性の基剤",summary:"油になじむ高級アルコールの一つです。化粧品では、クリームの油分や製品の質感をつくる基剤として使われます。",note:"名前が似たミリスチン酸や、エタノールとは別の成分です。",refs:[{label:"クリーム基剤と油性剤としての用途（花王ケミカル）",url:"https://chemical.kao.com/ja/products/B0002271_ja/"}]},
  "オクチルドデカノール":{use:"油性の基剤・感触調整",summary:"枝分かれした構造の油性アルコールです。クリームなどの油分や感触を調整するほか、水と油を混ぜた処方が分離しにくくなるように使われます。",refs:[{label:"原料の組成と油性剤・乳化安定補助としての用途（花王ケミカル）",url:"https://chemical.kao.com/ja/products/B0002243_ja/"}]},
  // バッチ01：用途未確認だった植物油・アミノ酸・保存料。
  "アーモンド油":{use:"油分を補う・肌をやわらかく保つ",summary:"スイートアーモンドの種子から得られる植物油です。肌の表面に油分を補い、水分が逃げにくくしたり、肌をやわらかく保ったりするために使われます。",note:"スイートアーモンド油（Prunus Amygdalus Dulcis Oil）についての説明です。",refs:[{label:"植物油の由来と化粧品用途（CIR評価報告・表1およびUse）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "アルガンオイル":{use:"油分を補う・感触調整",summary:"アルガンの種子の中身から得られる油です。クリームなどの油分として配合し、肌をしっとりなめらかに整えたり、製品ののびを整えたりします。",note:"水添アルガン油とは区別します。",refs:[{label:"植物油の由来と化粧品用途（CIR評価報告・表1およびUse）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "アンズ核油":{use:"油分を補う・肌をやわらかく保つ",summary:"アンズの硬い核の内側にある種子から得られる油です。乳液やクリームの油分として、肌をやわらかくなめらかに保つために使われます。",note:"アンズ果実エキスなど、果肉に由来する原料とは別です。",refs:[{label:"植物油の由来と化粧品用途（CIR評価報告・表1およびUse）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "コーン油":{use:"油分を補う・肌をやわらかく保つ",summary:"トウモロコシの種子に由来する植物油です。化粧品では肌表面に油分を補い、乾燥でかさつく肌をなめらかに保つ用途があります。",note:"CIR資料はコーン油とコーン胚芽油を別の成分名でも挙げています。ここではコーン油の説明です。",refs:[{label:"植物油の由来と化粧品用途（CIR評価報告・表1およびUse）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "コムギ胚芽油":{use:"油分を補う・肌をやわらかく保つ",summary:"コムギの胚芽（発芽すると芽や根になる部分）から得られる油です。油分を補って肌をやわらかく保つ目的で、クリームなどに配合されます。",note:"小麦タンパクやその加水分解物ではなく、胚芽から得た油の説明です。",refs:[{label:"植物油の由来と化粧品用途（CIR評価報告・表1およびUse）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "ブドウ種子油":{use:"油分を補う・感触調整",summary:"ブドウの種子から得られる油です。肌の表面に油分を補ってなめらかな感触にするため、乳液や美容オイルなどに使われます。",note:"ブドウ種子エキスとは別で、油としての用途です。",refs:[{label:"植物油の由来と化粧品用途（CIR評価報告・表1およびUse）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "メドウフォーム油":{use:"油分を補う・肌をやわらかく保つ",summary:"メドウフォームという植物の種子から得られる油です。クリームなどの油分として、肌表面をなめらかに整え、水分が逃げにくくなるように使われます。",refs:[{label:"植物油の由来と化粧品用途（CIR評価報告・表1およびUse）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "ザクロ種子油":{use:"油分を補う・肌をやわらかく保つ",summary:"ザクロの種子から得られる植物油です。肌の表面に油分を残して、肌をやわらかく保つ目的で配合されます。",note:"果汁や果実エキスではなく種子油です。",refs:[{label:"植物油の由来と化粧品用途（CIR評価報告・表1およびUse）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "サチャインチ油":{use:"油分を補う・肌をやわらかく保つ",summary:"サチャインチ（プルケネチア・ボルビリス）の種子から得られる油です。乳液やクリームなどの油分として、肌をなめらかに保つ用途があります。",refs:[{label:"植物油の由来と化粧品用途（CIR評価報告・表1およびUse）",url:"https://journals.sagepub.com/doi/full/10.1177/1091581817740569"}]},
  "アスパラギン酸":{use:"整肌・保湿",summary:"たんぱく質をつくるアミノ酸の一つで、別の側鎖にも酸性の性質をもつ部分があります。化粧品では肌の水分を保ち、肌をすこやかに整える処方に使われます。",note:"アスパラギンとは別のアミノ酸です。",refs:[{label:"アミノ酸の性質と化粧品用途（CIR評価報告・表2およびUse）",url:"https://journals.sagepub.com/doi/10.1177/1091581813507090"}]},
  "アラニン":{use:"整肌・保湿",summary:"たんぱく質をつくる、水に溶けやすいアミノ酸です。化粧水などの水になじむ成分として、肌のうるおいを保つために配合されます。",note:"ココイルアラニンナトリウムなど、脂肪酸と結合させた洗浄成分とは用途が異なります。",refs:[{label:"アミノ酸の性質と化粧品用途（CIR評価報告・表2およびUse）",url:"https://journals.sagepub.com/doi/10.1177/1091581813507090"}]},
  "イソロイシン":{use:"整肌・保湿",summary:"構造に枝分かれをもつアミノ酸の一つです。化粧品では、肌のうるおいを保つ成分としてほかのアミノ酸と組み合わせることがあります。",note:"構造が似たロイシンとは別のアミノ酸です。",refs:[{label:"アミノ酸の性質と化粧品用途（CIR評価報告・表2およびUse）",url:"https://journals.sagepub.com/doi/10.1177/1091581813507090"}]},
  "グリシン":{use:"整肌・保湿・pH調整",summary:"構造が最も単純なアミノ酸です。肌のうるおいを保つ目的のほか、処方によっては製品の酸性・アルカリ性の度合いを整えるために使われます。",note:"グリシンが二つ結合したグリシルグリシンとは別の成分です。",refs:[{label:"アミノ酸の性質と化粧品用途（CIR評価報告・表2およびUse）",url:"https://journals.sagepub.com/doi/10.1177/1091581813507090"}]},
  "トレオニン":{use:"整肌・保湿",summary:"水となじみやすいヒドロキシ基をもつアミノ酸です。化粧水やクリームなどで、肌表面のうるおいを保つ目的で使われます。",refs:[{label:"アミノ酸の性質と化粧品用途（CIR評価報告・表2およびUse）",url:"https://journals.sagepub.com/doi/10.1177/1091581813507090"}]},
  "フェニルアラニン":{use:"整肌・保湿",summary:"ベンゼン環と呼ばれる輪の構造をもつアミノ酸です。化粧品ではアミノ酸系の整肌・保湿成分として、肌のうるおいを保つ処方に配合されます。",note:"食品としてとった場合の体内での働きとは別の説明です。",refs:[{label:"アミノ酸の性質と化粧品用途（CIR評価報告・表2およびUse）",url:"https://journals.sagepub.com/doi/10.1177/1091581813507090"}]},
  "エチルパラベン":{use:"防腐",summary:"パラベンの一種で、化学名はパラヒドロキシ安息香酸エチルです。化粧品の中で微生物が増えにくくなるように配合し、製品の品質を保ちます。",note:"肌を殺菌するための成分という意味ではありません。",refs:[{label:"化粧品用の保存料に関するEU資料（附属書V、12・12a）",url:"https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:02009R1223-20160512"}]},
  "メチルパラベン":{use:"防腐",summary:"パラヒドロキシ安息香酸にメチル基が結び付いた保存料です。化粧水などで、製品中の微生物の増殖を抑える目的で配合されます。",refs:[{label:"化粧品用の保存料に関するEU資料（附属書V、12・12a）",url:"https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:02009R1223-20160512"}]},
  "プロピルパラベン":{use:"防腐",summary:"パラヒドロキシ安息香酸にプロピル基が結び付いた保存料です。ほかの保存料と併用することもあり、製品中で微生物が増えるのを抑えるために使われます。",refs:[{label:"化粧品用の保存料に関するEU資料（附属書V、12・12a）",url:"https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:02009R1223-20160512"}]},
  "ブチルパラベン":{use:"防腐",summary:"パラヒドロキシ安息香酸にブチル基が結び付いた保存料です。製品の中で、品質の低下につながる微生物の増殖を抑える目的で配合されます。",note:"メチルパラベンなどとは構造が異なります。",refs:[{label:"化粧品用の保存料に関するEU資料（附属書V、12・12a）",url:"https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:02009R1223-20160512"}]},
  "パラベン":{use:"防腐",summary:"パラヒドロキシ安息香酸のエステル類を指す総称です。化粧品の品質を保つために、製品中の微生物の増殖を抑える保存料として使われます。",note:"メチル、エチル、プロピル、ブチルなど種類があります。「パラベン」という名前だけでは、どの種類か分かりません。",refs:[{label:"化粧品用の保存料に関するEU資料（附属書V、12・12a）",url:"https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:02009R1223-20160512"}]},
  '合成着色料（タール色素）':{
    use:'着色',
    summary:'製品に色を付ける成分です。黄色4号（黄4）や赤色227号（赤227）など、色と番号で表示されるタール色素をまとめて選べます。',
    note:'食用色素としても指定されている種類と、化粧品などに使われる種類を含みます。配合されている色素の名前は各商品の全成分欄で確認できます。',
    refs:[{label:'医薬品等に使用することができるタール色素を定める省令',url:'https://laws.e-gov.go.jp/law/341M50000100030'},{label:'食用タール色素について（消費者庁）',url:'https://www.caa.go.jp/policies/council/fssc/meeting_materials/assets/fscc_cms101_250602_09.pdf'}],
  },
  'アロエエキス':{use:'保湿・整肌',summary:'アロエの葉に由来するエキスで、肌にうるおいを補い、すこやかに整える目的などで配合されます。',note:'メーカー表示の「アロエエキス(2)」の(2)は、原料規格を区別する番号です。脚注や2%という意味ではありません。この区分は、葉の液汁からアロインを除去して得た粉末を、水・エタノール・PG・BGなどで抽出または溶解した原料を指します。植物の種類・加工方法まで同一とみなすものではありません。',refs:[{label:'アロエエキス(2)の原料規格（PMDA掲載資料）',url:'https://www.pmda.go.jp/files/000240227.pdf'},{label:'原料名と成分コード520095（厚生労働省）',url:'https://www.mhlw.go.jp/web/t_doc?dataId=00tc5776&dataType=1&pageNo=1'},{label:'アロエエキス（2）のメーカー表示例（ファイントゥデイ uno）',url:'https://onlineshop.finetoday.com/products/uno-54'}]},
  '油溶性甘草エキス':{use:'保湿・整肌',summary:'甘草に由来するエキスです。肌のうるおいを保つ、肌をすこやかに整えるなどの目的で配合されます。',note:'「油溶性甘草エキス(2)」の(2)も原料の区分を示す表記で、脚注ではありません。選択欄では番号を省きますが、商品欄にはメーカー表示を残します。甘草由来でも、グリチルリチン酸ジカリウムなどとは別の項目です。',refs:[{label:'医薬部外品原料名の表示（原料供給元 岩瀬コスファ）',url:'https://www.cosfa.co.jp/business/cosmetics/products/amakusa/'},{label:'メーカー成分表示（小林製薬 オードムーゲ）',url:'https://www.kobayashi.co.jp/seihin/edm_bgel/'}]},
  'コエンザイムQ10':{use:'整肌',summary:'コエンザイムQ10として知られる成分です。メーカーの成分表示では「ユビキノン」「ユビデカレノン」と記載され、肌を整える目的などで配合されます。'},
  'ココイルグリシン':{use:'洗浄',summary:'ヤシ油由来の脂肪酸とグリシンをもとにつくられる洗浄成分です。Na塩・K塩をひとつの項目で選べます。',note:'同じ洗浄成分の骨格をもつ塩類としてまとめています。対イオンや製品のpH・濃度によって、溶解性や泡立ちなどは異なります。',refs:[{label:'Na塩・K塩の名称と用途（原料メーカー 味の素）',url:'https://www.ahs.ajinomoto.com/products/cosme/cosme_list.html'}]},
  'ココイルグルタミン酸':{use:'洗浄',summary:'ヤシ油由来の脂肪酸とグルタミン酸をもとにつくられる洗浄成分です。Na塩・2Na塩・TEA塩をまとめて選べます。',note:'Na・2Naは中和度、TEAは対イオンの違いです。TEAはトリエタノールアミンを表します。製品のpHや処方によって溶解性・泡立ちは変わり、同じ使用感とは限りません。',refs:[{label:'各塩類の名称と用途（原料メーカー 味の素）',url:'https://www.ahs.ajinomoto.com/products/cosme/cosme_list.html'}]},
  'ラウロイルグルタミン酸':{use:'洗浄',summary:'ラウリン酸とグルタミン酸をもとにつくられる洗浄成分です。Na塩・K塩をひとつの項目にまとめています。',note:'ラウロイルは脂肪酸側の構造を示します。ココイル・ミリストイルなどとは分け、NaとKの違いをまとめています。塩の種類や処方によって性質は異なります。',refs:[{label:'アミノ酸系洗浄成分の用途（原料メーカー 味の素）',url:'https://www.ahs.ajinomoto.com/products/cosme/cosme_list.html'},{label:'ラウロイルグルタミン酸とそのK塩の原料名（厚生労働省）',url:'https://www.mhlw.go.jp/web/t_doc?dataId=00tc5773&dataType=1&pageNo=2'}]},
  'パーム核脂肪酸':{use:'洗浄（石けん成分）',summary:'パームの核から得る脂肪酸をもとにした石けん成分です。Na塩・K塩を同じ項目で選べます。',note:'同じ脂肪酸由来でも、Na塩とK塩は水への溶けやすさなどが異なります。原料の脂肪酸組成や製品の処方によって、泡や使用感も変わります。',refs:[{label:'脂肪酸のNa塩・K塩と溶解性（日本石鹸洗剤工業会）',url:'https://jsda.org/w/06_clage/4clean_199-4.html'}]},
  'ミリスチン酸':{use:'質感調整／塩類は洗浄',summary:'脂肪酸の一種で、クリームの質感調整や石けん系洗顔料などに使われます。Na塩のミリスチン酸Naも同じ項目で選べます。',note:'脂肪酸そのものと、洗浄を担う石けんの塩では性質が異なります。洗顔料ではアルカリで中和して使う場合もあり、働きは製品のpH・中和度・処方によって決まります。油性成分のミリスチン酸イソプロピルは別項目です。',refs:[{label:'脂肪酸の中和・石けんと酸の影響（原料メーカー 三洋化成）',url:'https://solutions.sanyo-chemical.co.jp/technology/2024/03/102510/'}]},
  'シリカ':{use:'吸着・感触調整',summary:'二酸化ケイ素を主成分とする粉体です。シリカ・含水シリカ・無水ケイ酸をひとつにまとめ、皮脂の吸着やさらっとした感触の調整などの用途を紹介します。',note:'含水量や粒子の大きさ・形・多孔性によって、吸着や感触は変わります。同じ粒子・同じ性能を意味する分類ではありません。',refs:[{label:'シリカの形状・粒径と化粧品用途（原料メーカー 富士シリシア化学）',url:'https://www.fuji-silysia.co.jp/products/p484/'},{label:'含水二酸化ケイ素と無水ケイ酸の規格（原料メーカー 水澤化学工業）',url:'https://www.mizusawa-chem.co.jp/product/mizukasil.html'}]},
  'セルロース':{use:'粉体による感触・質感の調整',summary:'植物由来のセルロースをもとにした粉体です。結晶セルロースも含め、製品の質感や使用感を整える目的などで使われます。',note:'結晶セルロースは、セルロースの結晶領域を取り出して精製した原料です。粒子の形や大きさで性質が変わり、ヒドロキシエチルセルロースなどの誘導体はこの分類に含めません。',refs:[{label:'結晶セルロースの構造・粉体の特性（原料メーカー 旭化成）',url:'https://www.ceolus.com/ja/industry/products/ceolus_outline/'}]},
  'マカデミア種子油':{use:'油分を補う・肌をやわらかくする',summary:'マカデミアの種子から得られる油で、肌をやわらかくなめらかに保つために使われます。マカデミアナッツ油という表示名も同じ項目にまとめています。',note:'原料の精製度や製品の処方によって性質は異なります。油を加工したマカデミアナッツ脂肪酸フィトステリルは別項目です。',refs:[{label:'化粧品名と医薬部外品原料名の対応（原料供給元 スタンダードケミックス）',url:'https://www.ssoh.jp/mobil/baseoil/animalvegitable_oil/macadaia-nut-oil/'}]},
  'ヒアルロン酸':{use:'保湿',summary:uses.hyaluronate[1],note:'ヒアルロン酸Na、加水分解ヒアルロン酸、アセチルヒアルロン酸Naなどの種類があります。同じヒアルロン酸の仲間でも、分子量や処方によって使用感は異なります。'},
  'コラーゲン':{use:'保湿・皮膜形成',summary:'肌表面のうるおいとなめらかさを保つために配合されます。水溶性や加水分解などの種類があります。',note:'塗るコラーゲンは、真皮のコラーゲンをそのまま補充するものではありません。'},
  'セラミド':{use:uses.ceramide[0],summary:uses.ceramide[1],note:'セラミドNP・NG・APなどに加え、セラミドの働きに似せた「セラミド機能成分」もあります。種類や製品ごとの処方で性質は異なります。'},
  'グリセリン':{note:'濃グリセリンも同じ項目で扱います。「濃」は原料の規格名で、製品そのものの配合濃度を示すものではありません。'},
  'ビタミンC':{use:'整肌・保湿／薬用ではシミ予防',summary:'ビタミンCそのもののアスコルビン酸や、安定性などを工夫したビタミンC誘導体です。肌を整えるために配合されます。',note:'アスコルビルグルコシドやリン酸アスコルビルMgなど、複数の種類があります。薬用美白の効能は、その商品の有効成分表示で確認します。'},
  'ビタミンE':{use:uses['vitamin-e'][0],summary:uses['vitamin-e'][1],note:'トコフェロールと酢酸トコフェロールなどの誘導体があります。製品を酸化から守る用途と、肌への用途は区別して表示されます。'},
  'DPG':{summary:'ジプロピレングリコールの略称です。保湿のほか、成分を溶かす、製品ののび・なじみをよくする目的でも使われます。'},
  'BG':{summary:'水になじむ保湿成分です。肌にうるおいを補うほか、植物エキスなどを溶かす溶剤としても使われます。'},
  'アルギニン':{use:'保湿・pH調整',summary:'アミノ酸の一種です。肌のうるおいを保つほか、製品のpHを調整する目的にも使われます。'},
  'セリン':{summary:'アミノ酸の一種です。角層の水分を保ち、肌のうるおいを補うために配合されます。'},
  'ベタイン':{summary:'肌の水分を保つ保湿成分です。洗浄成分の「ラウリルベタイン」などとは別の成分です。'},
  'ソルビトール':{summary:'糖アルコールの一種で、保湿や製品の感触調整に使われます。ソルビット液という溶液の原料名もあります。'},
  '酢酸レチノール':{use:'整肌',summary:'レチノールに酢酸を結合したビタミンA誘導体です。肌を整える目的で配合されます。',note:'レチノールそのものとは別の成分です。レチノールでのシワ研究の結果を、同じものとして当てはめることはできません。'},
  'GABOB':{use:'肌荒れ防止（薬用）',summary:'ガンマ-アミノ-ベータ-ヒドロキシ酪酸の略称です。肌荒れを防ぐ薬用有効成分として配合する製品があります。'},
  'イプシロン-アミノカプロン酸':{use:'肌荒れ・ニキビの予防（薬用）',summary:'炎症に着目した肌荒れ防止成分です。薬用化粧水などで、肌荒れやニキビを防ぐために使われます。'},
  'グアイアズレンスルホン酸Na':{use:'整肌',summary:'アズレンに関連する成分です。肌をすこやかに整える目的などで使われます。'},
  '10-ヒドロキシウンデカン酸':{use:'整肌',summary:'皮脂が気になる肌向けの処方に使われる整肌成分です。肌荒れ防止の有効成分とは区別して表示される場合があります。'},
  'ツボクサエキス':{summary:'ツボクサから得る保湿・整肌原料です。CICAの呼び方でも知られ、肌をすこやかに整える目的で配合されます。',note:'葉・茎などの部位や抽出方法によって原料は異なります。'},
  'ハトムギエキス':{summary:'ハトムギに由来する保湿・整肌原料です。ヨクイニンエキスという表示もあり、肌のうるおいを保つなどの目的で使われます。'},
  'カミツレエキス':{summary:'カミツレの花などから得る保湿・整肌原料です。肌をすこやかに整える処方に使われます。',note:'美白有効成分のカモミラETや、別の植物であるローマカミツレとは分けて扱います。'},
  'ユーカリエキス':{summary:'ユーカリの葉などから得る保湿・整肌原料です。香りのために使うユーカリ葉油とは異なります。'},
  'ショウガエキス':{summary:'ショウガの根茎などから得る整肌原料です。ショウキョウエキスという表示名もあります。'},
  'チャ葉エキス':{summary:'チャの葉などから得る保湿・整肌原料です。肌をすこやかに整える処方に使われます。'},
  'カキタンニン':{summary:'カキに由来するタンニンを含む原料です。肌を整える処方などに使われます。'},
  'D-パントテニルアルコール':{summary:'ビタミンB5に関連するパンテノールの名称です。肌のうるおいを保ち、肌を整える目的などで配合されます。'},
  'ピリドキシン塩酸塩':{summary:'ビタミンB6の一種です。肌をすこやかに整える目的などで配合されます。薬用有効成分かどうかは商品表示で確認します。'},
  'ポリクオタニウム-51':{summary:'肌表面にうるおいを保つ膜をつくる保湿成分です。リピジュアという原料の代表的な表示名のひとつです。'},
  'ポリクオタニウム-61':{summary:'肌表面の皮膜や使用感を整える高分子成分です。ポリクオタニウム-51とは種類が異なります。'},
  'ヒドロキシプロピルシクロデキストリン':{use:'成分を包み込む・処方の安定化など',summary:'環状の糖に由来する成分です。ほかの成分を包み込む性質などを利用して、製品の処方を支えます。'},
  'プロテアーゼ':{summary:'タンパク質を分解する酵素です。洗顔料で、タンパク質に由来する古い角質汚れなどの洗浄を助けます。'},
  'パパイン':{summary:'タンパク質に作用する酵素です。洗顔料で古い角質などの汚れを落とす目的に使われます。'},
  'リパーゼ':{summary:'脂質を分解する酵素です。洗顔料で皮脂に由来する汚れなどの洗浄を助けます。'},
  '酸化亜鉛':{use:'粉体・皮脂が気になる処方の調整',summary:'酸化Znとも表記する白い粉体です。皮脂が気になる肌向けのパウダーなどに使われます。'},
  'カラミン':{summary:'酸化亜鉛に関連する粉体原料です。肌をさらさらに整える処方などに使われます。'},
  'サリチル酸':{use:'殺菌・ニキビ予防／角質ケア',summary:'薬用のニキビ予防製品などで殺菌成分として使われます。角質への働きは、製品の配合量やpHによっても変わります。'},
  'イソプロピルメチルフェノール':{use:'殺菌・ニキビ予防（薬用）',summary:'薬用化粧水などで殺菌成分として使われ、ニキビを防ぐために配合されます。'},
  'グリコール酸':{use:'角質ケア・pH調整',summary:'AHAと呼ばれる有機酸のひとつです。角質ケアやpH調整に使われますが、働きは配合量や製品のpHで変わります。'},
  '乳酸':{use:'保湿・角質ケア・pH調整',summary:'有機酸の一種です。保湿やpH調整、角質ケアなどに使われ、主な役割は処方によって変わります。'},
  'エチルヘキシルグリセリン':{use:'保湿・品質保持の補助',summary:'グリセリンに関連する成分です。保湿や、製品の品質を保つ処方の補助などに使われます。'},
  'エトキシジグリコール':{use:'溶剤・クレンジングの補助',summary:'ほかの成分を溶かすために使われる、軽い感触の液体です。クレンジングなどの処方にも使われます。'},
  '変性アルコール':{use:'溶剤・使用感の調整',summary:'成分を溶かしたり、さらっとした使用感に整えたりするための原料です。'},
  'メントール':{use:'清涼感・香り',summary:'すっとした清涼感や爽快な香りを与えるために使われます。清涼感の強さと保湿力は別のものです。'},
  'カンフル':{use:'清涼感・香り',summary:'清涼感や特徴のある香りを与えるためなどに使われる成分です。'},
  'ティーツリー葉油':{use:'香り・整肌',summary:'ティーツリーの葉から得られる精油です。香りや肌を整える処方などに使われます。'},
  'ユーカリ葉油':{use:'香り',summary:'ユーカリの葉から得られる精油です。主に香りなどの目的に使われ、ユーカリのエキスとは別の原料です。'},
  '温泉水':{use:'水性の基剤・保湿',summary:'温泉に由来する水性の原料です。肌にうるおいを補う製品などの基剤として使われます。'},
  '二酸化炭素':{use:'泡・製品の処方を支える',summary:'炭酸ガスの別名です。泡をつくるなど、製品の処方に使われます。炭酸があるだけで製品の効能は決まりません。'},
  '窒素':{use:'スプレーの噴射など',summary:'スプレー容器から内容物を噴射するガスなどとして使われます。保湿成分そのものではありません。'},
};
const groupUsage=(names,use,summary,note)=>{for(const name of names){const prior=specific[name]||{};specific[name]={use,summary:summary.replaceAll('{name}',name),note:note+(prior.note?' '+prior.note:''),...prior};}};
groupUsage(["クエン酸","乳酸","グリコール酸","コハク酸","リン酸","安息香酸","ソルビン酸","エチドロン酸"],'pH調整・緩衝など','{name}とナトリウム塩・カリウム塩などを、選択用にまとめています。製品のpHや品質を整える目的などで使われます。','酸と塩ではpH・溶解性・用途が異なります。中和度と処方による違いを同一視せず、エステル類は含めません。');
groupUsage(["ステアリン酸","ラウリン酸","パルミチン酸","オレイン酸","イソステアリン酸","パーム脂肪酸","ヤシ脂肪酸"],'油性成分・洗浄・質感調整','{name}を元にした脂肪酸と、石けんなどに使うNa・K塩をまとめています。','遊離酸と塩では溶解性・泡立ち・pHが異なります。脂肪酸エステルやステアリン酸Mgなどは別項目です。');
groupUsage(["ステアロイルグルタミン酸","POEラウリルエーテル酢酸","ラウレス-4カルボン酸"],'洗浄・乳化','{name}とその塩類をひとつの選択項目にまとめています。水と油をなじませる、洗浄を助ける目的などに使います。','対イオン・中和度・処方によって性質が変わり、同一の使用感ではありません。');
groupUsage(["シャクヤクエキス","ダイズエキス","ローズマリーエキス","ローマカミツレエキス","アマチャヅルエキス","イチョウエキス","ウコンエキス","オウゴンエキス","オウレンエキス","カワラヨモギエキス","グレープフルーツエキス","ジオウエキス","シカクマメエキス","セイヨウサンザシエキス","セイヨウハッカエキス","セージエキス","トウキンセンカエキス","トルメンチラエキス","ニンジンエキス","ハマメリスエキス","マヨラナエキス","ムクロジエキス","メロスリアエキス","ヤグルマギクエキス","ヨモギエキス","リンゴエキス","レモンエキス"],'保湿・整肌','{name}と同じ植物に由来する葉・根・花・果実などのエキスを選択用にまとめています。','同じ植物でも抽出部位・製法・含有物は異なります。精油・種子油・培養細胞由来の原料は別です。');
groupUsage(["ソルビトール","マルチトール","フィチン酸","エチルグルコシド","グリセリルグルコシド"],'保湿・処方調整','{name}と液状原料の表示名をまとめています。','液状原料は基剤などを含む場合があり、配合濃度を意味しません。');
groupUsage(["塩化ナトリウム","塩化マグネシウム","塩化カルシウム"],'電解質・処方調整','{name}の化学式による表示と日本語名をまとめています。','Na・Mg・Caは別の金属イオンであり、塩化物すべてを統合したものではありません。');
Object.assign(specific,{
 'EDTA':{use:'金属イオンの捕捉・品質保持',summary:'EDTAと2Na・3Na・4Na塩を一つの項目にまとめています。',note:'Na塩の数で中和度や溶解性が異なります。化学的に同一ではありません。'},
 '水酸化ナトリウム・カリウム':{use:'pH調整',summary:'水酸化Naと水酸化KをpH調整用のアルカリとしてまとめています。',note:'水中では水酸化物イオンを供給しますが、NaとKは異なる対イオンで、配合量も同一とは限りません。'},
 'カルボマー':{use:'ゲル形成・とろみ調整',summary:'カルボマーとカルボキシビニルポリマー、Na塩をひとつにまとめています。',note:'中和状態や高分子グレードで粘度や感触は変わります。'},
 'グルタミン酸':{use:'保湿・pH調整',summary:'グルタミン酸とL-グルタミン酸、ナトリウム塩をまとめています。',note:'D-グルタミン酸とアシル化誘導体は別です。'},
 'パンテノール':{use:'保湿・整肌',summary:'ビタミンB5に関連するパンテノールの表示です。D-パントテニルアルコールも含めます。',note:'パントテン酸Caは別の物質です。'},
 'ポリエチレングリコール':{use:'保湿・溶剤・質感調整',summary:'PEGとポリエチレングリコールの鎖長や分子量が異なる種類をまとめています。',note:'PEG-4とPEG4000などは分子量や用途が異なります。PEG誘導体の界面活性剤などは含めません。'},
 'シルク':{use:'保湿・皮膜形成',summary:'シルクと加水分解シルクをひとつの選択項目にまとめています。',note:'加水分解によって分子量と性質が変わります。'},
 'ゴマ油':{use:'エモリエント',summary:'ゴマ油とゴマ種子油の表示をまとめています。'},
 'サフラワー油':{use:'エモリエント',summary:'サフラワー油と原料規格番号付きの表示をまとめています。',note:'(2)は原料区分であり配合率ではありません。'},
});

Object.assign(specific,{
  'エチルヘキシルグリセリン':{use:'保湿・製品の品質保持を助ける',summary:'グリセリンからつくられるエーテルで、肌のうるおいを補うほか、品質保持を補助する用途に使われます。',note:'「グリセリンエチルヘキシルエーテル」「グリセリンモノ2-エチルヘキシルエーテル」「グリセリルエチルヘキシルエーテル」「オクトキシグリセリン」は同じ原料の表示名です。グリセリンそのものとは異なります。',refs:[{label:'化粧品名と医薬部外品名の対応（不二化成）',url:'https://fuji-kasei-database.com/materials/1159/'}]},
  'ベタイン':{use:'保湿・感触調整',summary:'アミノ酸由来の保湿成分で、トリメチルグリシンとも呼ばれます。うるおいを保ち、肌の感触を整える目的に使われます。',note:'「ラウリルベタイン」「コカミドプロピルベタイン」などは別の洗浄成分です。',refs:[{label:'ベタイン＝トリメチルグリシン（旭化成ファインケム）',url:'https://www.asahikasei-fc.jp/product/amino/aminocoat/'}]},
  'BG':{use:'保湿・溶剤',summary:'1,3-ブチレングリコールの略称です。肌にうるおいを補うほか、他の成分を溶かす目的にも使われます。',note:'PG（プロピレングリコール）、DPG（ジプロピレングリコール）とは別の成分です。'},
  'グリセレス-26':{use:'保湿・感触調整',summary:'グリセリンに酸化エチレンを付加した保湿用の原料です。POE(26)グリセリン・POE(26)グリセリルなどの表記をまとめます。',note:'26は平均付加モル数を示すもので、通常のグリセリンや他のPEG系誘導体と同一の成分ではありません。'},
  'ステアリン酸グリセリル':{use:'乳化・油性感触の調整',summary:'ステアリン酸とグリセリンからつくられる脂肪酸エステルで、乳化やなめらかな感触の調整に使われます。',note:'モノステアリン酸グリセリンなどをまとめます。グリセリンそのものでも、自己乳化型のSEタイプでもありません。'},
  'ステアリン酸グリセリル(SE)':{use:'乳化・処方の安定化',summary:'自己乳化型のステアリン酸グリセリルです。モノステアリン酸グリセリルに石けん成分などを加え、乳化しやすくした原料です。',note:'SEは自己乳化型を表します。通常のステアリン酸グリセリルと同じ原料規格ではないため、選択欄でも分けています。',refs:[{label:'自己乳化型モノステアリン酸グリセリルの原料表示（花王）',url:'https://chemical.kao.com/content/dam/sites/kao/chemical-kao-com/jpja/pdf/catalog/cosmetic.pdf'}]},
  'トリ(カプリル酸/カプリン酸)グリセリル':{use:'油分補給・感触調整',summary:'カプリル酸・カプリン酸とグリセリンからなるトリグリセリドです。油分を補い、肌をなめらかにするために使われます。',note:'カプリル酸・カプリン酸以外の脂肪酸も含む混合エステルは、別項目です。'},
  'α-オレフィンオリゴマー':{use:'油分補給・なめらかさの調整',summary:'オレフィンからつくられたオリゴマー状の油性原料です。肌にのびを与え、なめらかな感触を整える目的で使われます。',note:'原料によって炭素数や重合度などが異なります。α・a・オレフィンオリゴマーを広い選択グループとしてまとめています。'},
  'ジメチコン':{use:'なめらかさ・皮膜形成',summary:'シリコーン油の一種です。医薬部外品で使われる「メチルポリシロキサン」も同じ系列の選択に含めています。',note:'分子量や粘度で性質は変わります。架橋型ジメチコンやPEG結合型シリコーンなどは別です。'},
  '水':{use:'水性の基剤・溶剤',summary:'化粧品の水性の基剤となる水です。「精製水」「常水」も選択用にまとめています。',note:'精製度や水質が同一であるという意味ではありません。温泉水など由来が異なる原料は別にしています。'},
  'エタノール':{use:'溶剤・使用感調整',summary:'製品中の成分を溶かしたり、さらっとした感触をつくったりするアルコールです。',note:'「無水エタノール」は原料の水分規格を示す名称です。製品中の配合濃度は分かりません。'},
  'ジステアリン酸グリコール':{use:'乳化・製品の外観調整',summary:'エチレングリコールにステアリン酸が2つ結び付いたエステルで、乳白色や光沢の調整に使われます。',note:'「ジステアリン酸エチレングリコール」は同じ原料の別表記です。グリセリンとは別の成分です。'},
  'トリエチルヘキサン酸グリセリル':{use:'油分補給・感触調整',summary:'グリセリンと2-エチルヘキサン酸による油性エステルです。トリ2-エチルヘキサン酸グリセリルの表示も含めます。',note:'医薬部外品の旧規格名「トリオクタン酸グリセリル」もこの成分に対応します。'},
  'EDTA':{use:'金属イオンの捕捉・品質保持',summary:'EDTA（エデト酸）とそのナトリウム塩をまとめ、製品中の金属イオンを捕捉するための用途を説明します。',note:'2Na・3Na・4Naなどの中和度、水和物、配合規格には違いがあります。グリセリン類とは別の処方補助成分です。',refs:[{label:'エデト酸二ナトリウムとEDTA-2Naの対応（マツモト交商）',url:'https://matsumoto-trd.com/material/materialdetail.php?materialid=12'}]},
});


Object.assign(specific,{
 'アーティチョークエキス':{use:'保湿・整肌',summary:'アーティチョーク（チョウセンアザミ）の葉を抽出した植物エキスです。肌を整える目的で配合されます。',note:'化粧品の「アーチチョーク葉エキス」と医薬部外品の「アーティチョークエキス」は同じ植物部位の表示名としてまとめています。抽出法・製剤規格まで同一とは限りません。',refs:[{label:'原料メーカーによる化粧品・医薬部外品表示名の対応',url:'https://www.ichimaru.co.jp/dev/cosmetics/261'}]},
 'レチノール(ビタミンA)':{use:'整肌／薬用ではレチノールのシワ改善',summary:'ビタミンA系成分の総称です。レチノール、酢酸レチノール、パルミチン酸レチノール、ビタミンA油などを「使ってみたい成分」ではひとつにまとめています。',note:'それぞれ異なる化合物・原料規格です。シワ改善の薬用有効成分であるレチノールについての研究を、酢酸レチノール・パルミチン酸レチノール・ビタミンA油にそのまま当てはめません。'},
 'ビタミンB6':{use:'整肌・保湿など',summary:'ビタミンB6の一形態であるピリドキシン塩酸塩（ピリドキシンHCl）を含む成分群です。肌をすこやかに保つ目的などで配合されます。',note:'ピリドキシンHCl、塩酸ピリドキシン、ピリドキシン塩酸塩は同じ塩の表示名です。「ビタミンB6」は選択用の親しみやすい名称で、ほかのB6形態との完全な化学的同一性は主張しません。',refs:[{label:'医薬部外品原料規格・塩酸ピリドキシン（厚生労働省）',url:'https://www.mhlw.go.jp/content/000839905.pdf'}]},
 'アクリル酸ナトリウム・アクリロイルジメチルタウリン酸ナトリウム共重合体':{use:'増粘・乳化安定化',summary:'水や油を含む製品のとろみや安定性を調整する高分子成分です。',note:'この共重合体・イソヘキサデカン・ポリソルベート80を組み合わせた原料はSIMULGEL EGとして供給されています。製品の原文は1つの複合原料名のまま保持し、使ってみたい成分では3つの構成成分をそれぞれ検索できます。',refs:[{label:'原料メーカーSEPPIC：SIMULGEL EG',url:'https://www.seppic.com/en-IN/product/simulgel-eg'}]},
});
specific['ビタミンC']={...specific['ビタミンC'],note:'アスコルビン酸、硫酸塩・リン酸塩、配糖体や油溶性誘導体を選択画面ではまとめています。研究結果と薬用での効能を各誘導体へ一律に当てはめず、元の配合成分名はメーカー表示どおりに保持します。'};
specific['ビタミンE']={...specific['ビタミンE'],note:'天然ビタミンE、トコフェロール、酢酸トコフェロール、トコフェリルグルコシドなどを選択用にまとめています。天然ビタミンEは原料規格・異性体組成が異なりうるため、化学的に同一ではありません。'};


Object.assign(specific,{
  'オリーブ油':{use:'エモリエント・油分補給',summary:'オリーブ由来の植物油です。オリーブ油、オリブ油、オリーブ果実油の表示をひとつの選択項目にまとめています。',note:'抽出方法や精製度などの原料規格まで一致するとは限りません。オリーブ葉エキスは別です。'},
  'ローズマリー油':{use:'香り・整肌',summary:'ローズマリーに由来する精油類をまとめた選択項目です。',note:'ローズマリー葉油とローズマリー油を含みます。水系のローズマリーエキスとは別の原料です。'},
  'アスナロエキス':{use:'保湿・整肌',summary:'アスナロ由来の植物エキスです。アスナロ枝エキスも選択上は同じ植物の仲間として扱います。',note:'抽出部位・方法・含有成分が必ずしも同一とは限りません。'},
  'ツバキエキス':{use:'保湿・整肌',summary:'ツバキの花または葉から得られるエキスです。植物名で探せるよう同じ選択見出しにまとめています。',note:'花と葉の抽出物の化学組成・主用途は異なり得ます。ツバキ種子油とは別に扱います。'},
  '加水分解コンキオリン':{use:'保湿・皮膜形成',summary:'貝殻に由来するコンキオリンを加水分解した原料で、肌のうるおいを保つ目的などで用いられます。',note:'「加水分解コンキオリン液」は溶液の原料表示です。原料に基剤を含む場合があり、単一成分と含有濃度が同じとは限りません。'},
  'コレステロール':{use:'エモリエント・肌の保湿を補う',summary:'角層にも存在する脂質の一つです。コレステロール(羊毛)も選択上は同じ項目とします。',note:'「(羊毛)」は原料由来の注記です。植物由来のフィトステロールとは別成分です。'},
  'フィトステロール':{use:'エモリエント・乳化補助',summary:'植物由来のステロール類です。フィトステロールズという複数形の表示も選択上まとめています。',note:'植物ステロールは複数の分子からなる場合があり、組成は原料規格により異なります。コレステロールとは別の項目です。'},
  'ラウロイルアスパラギン酸Na':{use:'洗浄・界面活性',summary:'アミノ酸に由来する洗浄補助成分です。液状の原料表記も含めています。',note:'「液」は溶媒などを含む原料形態を表す場合があり、配合濃度は同一と限りません。'},
  'サクシノグリカン':{use:'増粘・皮膜形成',summary:'多糖類系の増粘・安定化原料です。サクシノグリカンとサクシノグルカンを選択用にまとめています。',note:'原料名の揺れを一つの分類にしたもので、使用するグレードが同一という意味ではありません。'},
  'メチルセリン':{use:'保湿・整肌',summary:'セリンにメチル基を導入した誘導体の表示をまとめています。',note:'「N-メチル-L-セリン」は構造がより明示された名称です。単なるセリンとは別で、立体配置の違いも一律に同一視しません。'},
  'オレイン酸ソルビタン':{use:'乳化・感触調整',summary:'オレイン酸とソルビタンによる脂肪酸エステル類です。モノオレイン酸ソルビタンの表示を選択用にまとめています。',note:'組成・エステル化度の違いまで一致するとは限りません。トリオレイン酸類は別です。'},
  'イソステアリン酸ソルビタン':{use:'乳化・感触調整',summary:'イソステアリン酸とソルビタンによる界面活性原料です。モノイソステアリン酸ソルビタンとまとめています。',note:'原料規格・エステル化度の差があり得るため、種類は元の原文から確認できます。'},
  'ステアリン酸ソルビタン':{use:'乳化・感触調整',summary:'ステアリン酸とソルビタンによる乳化成分です。モノステアリン酸ソルビタンも選択上含めます。',note:'ジステアリン酸・トリステアリン酸ソルビタンは別で、原料グレードの違いも一律に同一視しません。'},
  'ポリグリセリン':{use:'保湿・感触調整',summary:'グリセリンが複数結合した原料で、ポリグリセリン-3も選択用に含めます。',note:'重合度が変わると分子量や使用感も変わり、グリセリンやジグリセリンとは別の選択項目です。'},
  'PEG水添ヒマシ油':{use:'乳化・可溶化',summary:'水添ヒマシ油にポリオキシエチレン基を付加した系列の乳化・可溶化成分です。PEG-20、30、40、50、60、80などをまとめます。',note:'数字は平均付加数などの違いを示し、親水性・HLB・用途が異なります。POE硬化ヒマシ油など付加数が省略された表記も、選択用にこの系列へ含めます。普通のヒマシ油やPEGそのものとは別です。'},
});
specific['グリチルリチン酸ジカリウム']={
  ...(specific['グリチルリチン酸ジカリウム']||{}),
  note:((specific['グリチルリチン酸ジカリウム']||{}).note||'')+' 「グリチルリチリン酸ジカリウム」は登録商品に残る表記で、正規名との1文字違いを選択・検索上は同じ成分として扱います。メーカー記載原文は保持します。グリチルリチン酸アンモニウムやグリチルレチン酸ステアリルは別原料です。',
  refs:[...((specific['グリチルリチン酸ジカリウム']||{}).refs||[]),{label:'厚生労働省・医薬部外品添加物リスト（Dipotassium Glycyrrhizinate）',url:'https://www.mhlw.go.jp/web/t_doc?dataId=00tc7231&dataType=1&pageNo=1'}],
};
specific['レチノール(ビタミンA)']={
  ...specific['レチノール(ビタミンA)'],
  note:'一般に知られるレチノール名でビタミンAの選択項目を表示しています。ビタミンA油、酢酸レチノール、パルミチン酸レチノールは種類・安定性・効果が異なるため、薬用レチノールのシワ改善データはそれらへ一律に適用しません。',
};


Object.assign(specific,{
  'ナイアシンアミド':{
    ...(specific['ナイアシンアミド']||{}),
    note:'「ニコチン酸アミド」はナイアシンアミドの別名です。似た名前の「ニコチン酸」は別の化合物です。薬用効能は個別の商品表示で判断します。',
    refs:[...((specific['ナイアシンアミド']||{}).refs||[]),{label:'ナイアシンアミド・ニコチン酸アミドの対応（厚生労働省）',url:'https://www.mhlw.go.jp/content/11130500/001133981.pdf'}],
  },
  'トリエチルヘキサン酸グリセリル':{
    ...(specific['トリエチルヘキサン酸グリセリル']||{}),
    note:'「トリエチルヘキサノイン」と「トリ2-エチルヘキサン酸グリセリル」は同一のトリエステルの名称です。医薬部外品にある「トリオクタン酸グリセリル」も、この分岐型エステルの旧規格名です。直鎖型のトリカプリリンは別の成分です。',
    refs:[...((specific['トリエチルヘキサン酸グリセリル']||{}).refs||[]),{label:'トリエチルヘキサノインの別名（東京化成工業）',url:'https://www.tcichemicals.com/JP/ja/p/T4161'}],
  },
  'シクロペンタシロキサン':{use:'使用感調整・揮発性シリコーン油',summary:'揮発性の環状シリコーン油で、のびやさらっとした使用感をつくるために用いられます。',note:'医薬部外品名「デカメチルシクロペンタシロキサン」は同じD5を指します。ジメチコンやシクロヘキサシロキサンは別の成分です。',refs:[{label:'シリコーン原料メーカーの化粧品・部外品表示対応（不二化成）',url:'https://fuji-kasei-database.com/materials/00108/'}]},
  'マカデミアナッツ脂肪酸フィトステリル':{use:'エモリエント・油性の感触調整',summary:'マカデミアナッツ油由来の脂肪酸とフィトステロールによるエステルです。',note:'「マカデミアナッツ油脂肪酸フィトステリル」は医薬部外品の原料表示名。マカデミア種子油やフィトステロールそのものとは区別します。',refs:[{label:'日本精化（Plandool-MAS）化粧品・医薬部外品表示の対応',url:'https://nipponseika-cosme.com/products/plandool-mas'}]},
  'ジラウロイルグルタミン酸リシンNa':{use:'整肌・皮膚や毛髪のコンディショニング',summary:'アミノ酸に由来する両親媒性の成分で、保湿やコンディショニング目的に配合されます。',note:'INCI名「Sodium Dilauramidoglutamide Lysine」に対応する「ジラウラミドグルタミドリシンNa」という表記も同一原料名にまとめました。',refs:[{label:'開発元・旭化成ファインケム（ペリセア）',url:'https://www.asahikasei-fc.jp/product/amino/pellicer/'}]},
  'PPG-9ジグリセリル':{use:'保湿・質感調整',summary:'ジグリセリンにプロピレンオキシドを平均9個付加した保湿・感触調整原料です。',note:'化粧品名「PPG-9ジグリセリル」は部外品名「ポリオキシプロピレンジグリセリルエーテル」に対応します。「(9)」が付く旧表示も含めます。名称から付加数が省略されている原料は一律に同じ分子量とは限りません。',refs:[{label:'原料メーカー阪本薬品工業・SY-DP9',url:'https://www.sy-kogyo.co.jp/division/cosmetic/product/'},{label:'不二化成・化粧品名と部外品名の対応',url:'https://fuji-kasei-database.com/materials/00467/'}]},
  'トリ(カプリル酸/カプリン酸/ミリスチン酸/ステアリン酸)グリセリル':{use:'エモリエント・感触調整',summary:'カプリル酸・カプリン酸・ミリスチン酸・ステアリン酸を主に含む混合脂肪酸のトリグリセリドです。',note:'括弧内を「カプリル・カプリン・ミリスチン・ステアリン酸」と省略した表示も同じ系列の原料名として扱います。カプリル酸/カプリン酸だけのトリグリセリドとは異なります。'},
  'PCA-Na':{use:'保湿・NMFの補給',summary:'肌の天然保湿因子（NMF）に関連するPCA（ピロリドンカルボン酸）のナトリウム塩です。',note:'医薬部外品の液状原料名「DL-PCA・Na液」「DL-ピロリドンカルボン酸ナトリウム液」を選択上まとめています。DLの立体異性体比や水溶液中の濃度は原料によって異なります。PCA（遊離酸）やPCA亜鉛は別の項目です。'},
  'イソステアリン酸POEグリセリル':{use:'乳化・感触調整',summary:'イソステアリン酸とポリオキシエチレングリセリルによる乳化成分です。',note:'POEとポリオキシエチレン、PEG-8・20・60などを同じ選択用系列に含めます。平均付加数や親水性が異なるため、化学的同義語としては扱いません。'},
  'トウキエキス(1)':{use:'保湿・整肌',summary:'トウキ（当帰）の根から得られる抽出原料です。「トウキエキス-1」も成分の選択上まとめています。',note:'原料規格(1)は配合濃度や脚注を示すものではありません。抽出法による成分組成の違いがあるため元の成分表記は保持します。',refs:[{label:'原料メーカー一丸ファルコス・トウキエキス(1)',url:'https://www.ichimaru.co.jp/dev/cosmetics/180'}]},
});
specific['ヒアルロン酸']={
  ...(specific['ヒアルロン酸']||{}),
  note:'「スーパーヒアルロン酸」「3Dヒアルロン酸」「肌吸着型ヒアルロン酸」など、登録済みの説明付き表示も選択用のヒアルロン酸の仲間にまとめました。化学的な誘導体や架橋度は同じではありません。',
};


Object.assign(specific,{
 'ポリソルベート20':{use:'乳化・可溶化',summary:'ラウリン酸由来のポリオキシエチレンソルビタン型界面活性剤です。',note:'「ラウリン酸POE(20)ソルビタン」「モノラウリン酸ポリオキシエチレンソルビタン(20E.O.)」は同じ原料系列の表示名です。ポリソルベート60・80・85とは脂肪酸が異なります。',refs:[{label:'東邦化学工業・ソルボンT-20',url:'https://www.toho-chem.co.jp/products/industry/6/detail/168'}]},
 'ポリソルベート60':{use:'乳化・可溶化',summary:'ステアリン酸由来のポリオキシエチレンソルビタン型界面活性剤です。',note:'「モノステアリン酸ポリオキシエチレンソルビタン」は部外品原料名です。POEを含まないステアリン酸ソルビタンとは別の原料です。',refs:[{label:'花王ケミカル・レオドールTW-S120V',url:'https://chemical.kao.com/ja/products/B0008738_ja/'}]},
 'ポリソルベート80':{use:'乳化・可溶化',summary:'オレイン酸由来のポリオキシエチレンソルビタン型界面活性剤です。',note:'「オレイン酸POE(20)ソルビタン」「モノオレイン酸ポリオキシエチレンソルビタン(20E.O.)」と同じ系列です。酸化エチレン6単位の原料やPOEなしのオレイン酸ソルビタンとは区別します。',refs:[{label:'東邦化学工業・ソルボンT-80',url:'https://www.toho-chem.co.jp/products/industry/6/detail/171'}]},
 'ポリソルベート85':{use:'乳化・可溶化',summary:'トリオレイン酸由来のポリオキシエチレンソルビタン型界面活性剤です。',note:'「トリオレイン酸POE(20)ソルビタン」は対応する原料名です。モノオレイン酸由来のポリソルベート80とはエステル化数が異なります。',refs:[{label:'花王ケミカル・レオドールTW-O320V',url:'https://chemical.kao.com/ja/products/B0008751_ja/'}]},
 'PVP':{use:'皮膜形成・粘度調整',summary:'ポリビニルピロリドンという水溶性の高分子成分の略称です。肌表面の膜形成や製品の処方安定化などに使われます。',note:'PVPとポリビニルピロリドンは同じ高分子の呼び方です。分子量や原料グレードは異なる場合があります。',refs:[{label:'日本触媒・化粧品用ポリビニルピロリドン',url:'https://www.shokubai.co.jp/ja/products/detail/cosmetics-filmformer/'}]},
 'ビスジグリセリルポリアシルアジペート-2':{use:'エモリエント・感触調整',summary:'混合脂肪酸とアジピン酸・ジグリセリンによるエステル油です。',note:'「アジピン酸ジグリセリル混合脂肪酸エステル」は医薬部外品の原料名称です。ジグリセリンそのものとは別成分です。',refs:[{label:'日本精化・Plandool-DPの表示名',url:'https://nipponseika-cosme.com/products/plandool-dp'}]},
 'リシン':{use:'保湿・整肌',summary:'アミノ酸のリシンと、その塩酸塩を選択用にまとめています。',note:'「リシンHCl」「塩酸リジン」は塩酸塩の表示名です。遊離のリシンと塩酸塩は化学的に同一ではなく、溶解性・原料規格も変わります。'},
});
specific['加水分解コンキオリン']={
  ...(specific['加水分解コンキオリン']||{}),
  note:'「加水分解コンキオリンタンパク」と「加水分解コンキオリン液」も、真珠層由来の加水分解タンパクという選択用の仲間に含めます。液状原料の溶媒や加水分解度、原料の純度などは異なり得ます。',
  refs:[...((specific['加水分解コンキオリン']||{}).refs||[]),{label:'不二化成・コンキオリン原料の化粧品／部外品表示名',url:'https://fuji-kasei-database.com/materials/1016/'}],
};

const rice={
  'ライスパワーNo.11(米エキスNo.11)':['皮膚水分保持能の改善（薬用）','肌が水分を保つ力を改善する薬用有効成分として使われる米由来の発酵原料です。'],
  'ライスパワーNo.11+':['シワ改善・皮膚水分保持能の改善（薬用）','皮膚水分保持能の改善に加え、シワ改善の効能で使われる薬用有効成分です。'],
  'ライスパワーNo.6(米エキスNo.6)':['皮脂分泌の抑制（薬用）','皮脂の分泌を抑える薬用有効成分として使われる、米由来の発酵原料です。'],
  'ライスパワーNo.7-A(米発酵エキスNo.7-A)':['保湿','米由来の発酵原料で、肌のうるおいを保つ保湿成分として使われます。No.11などとは用途が異なります。'],
};
for(const [name,[use,summary]] of Object.entries(rice))specific[name]={use,summary};

// v0.9.39: 同一原料の名称対応と、近い名前でも分ける成分を明記する。
Object.assign(specific,{
  'ココイルメチルタウリンタウリンナトリウム':{
    use:'洗浄',
    summary:'ココイルメチルタウリンを主骨格とし、タウリンナトリウムを対イオンに持つ洗浄成分です。',
    note:'タウリンが2回現れるのは誤記ではありません。ココイルメチルタウリンナトリウムとは原料の組成・表示名称が異なるため、選択項目を分けています。配合製品で同じ刺激性や使用感になるとは限りません。',
    refs:[{label:'日油・ダイヤポン K-SG（対イオンと表示名称の説明）',url:'https://www.nof.co.jp/contents/cosmeticlounge/newsletter/letrter_20200617.html'},{label:'NOF America・DIAPON K-SG（INCI）',url:'https://nofamerica.com/products/diapon-k-sg'}],
  },
  'イソステアリルグリセリル':{
    use:'乳化・処方の安定化',
    summary:'グリセリンとイソステアリルアルコールからなるエーテルで、水と油をなじませる乳化剤として使われます。',
    note:'医薬部外品名のイソステアリルグリセリルエーテルと表示を統一しています。イソステアリン酸グリセリルというエステルや、ペンタエリスリトールを含む別のエーテルは含めません。',
    refs:[{label:'花王・ペネトール GE-IS（成分名と表示名の対応）',url:'https://chemical.kao.com/ja/products/Z0000250_ja/'}],
  },
  'ヒドロキシステアリン酸水添ヒマシ油':{
    use:'油分を補う・感触や粘度の調整',
    summary:'水添ヒマシ油の脂肪酸エステルで、製品の感触や粘度、乳化の安定性を整えるために使われます。',
    note:'部外品名のモノヒドロキシステアリン酸硬化ヒマシ油に対応します。水添ヒマシ油そのもの、ステアリン酸水添ヒマシ油、イソステアリン酸水添ヒマシ油は別項目です。',
    refs:[{label:'ナショナル美松・キャストライド MH（化粧品名・部外品名・INCIの対応）',url:'https://nationalmimatsu.co.jp/product-details-ester1.html'}],
  },
  'コハク酸ジグリコールグアニジン':{
    use:'保湿',
    summary:'肌のうるおいを保つために配合される成分です。',
    note:'製品メーカーが示すコハク酸2-(2-ヒドロキシエトキシ)エチルグアニジンとの名称対応を反映しています。コハク酸そのものや別のコハク酸エステルとは区別します。この名称対応だけで薬用有効成分や効能とは判断しません。',
    refs:[{label:'花王・エストの成分説明（化粧品名と部外品名の対応）',url:'https://www.kao.com/jp/newsroom/news/release/2025/20250807-001/'}],
  },
  'ステアロキシプロピレングリコールヒドロキシエチルセルローススルホン酸ナトリウム':{
    use:'増粘・質感の調整',
    summary:'ヒドロキシエチルセルロースに疎水基とスルホン酸塩の構造を導入した高分子で、製品の粘度などを調整するために使われます。',
    note:'花王の特許に示された長い原料名とステアロキシPGヒドロキシエチルセルローススルホン酸Naの対応を反映し、PG・Naは選択欄では日本語で表示しています。無変性のヒドロキシエチルセルロースや、スルホン酸塩を持たない別のセルロース誘導体とは区別します。',
    refs:[{label:'花王・特許 JP6514872B2（成分(A)の名称対応）',url:'https://patents.google.com/patent/JP6514872B2/ja'}],
  },
  'ポリメチルシルセスキオキサン':{
    use:'感触の調整',
    summary:'シリコーン系の粉体で、製品の感触を整えるために使われます。',
    note:'部外品名のメチルシロキサン網状重合体に対応します。トリメチルシロキシケイ酸、ジメチコン、架橋型メチルポリシロキサンは別成分です。',
    refs:[{label:'信越化学工業・化粧品用シリコーン（冊子36ページ KMP-590・591）',url:'https://www.silicone.jp/catalog/pdf/pc_j.pdf'}],
  },
});

// v0.9.40: 化学名の別表記と、原料液・高分子の名称対応を追加。
Object.assign(specific,{
  'イソペンチルジオール':{
    use:'保湿・溶剤',
    summary:'水になじむ多価アルコールで、うるおいを保つ保湿基剤や、ほかの成分を溶かす溶剤として使われます。',
    note:'イソプレングリコール、3-メチル-1,3-ブタンジオールは同じ成分の別名です。原料メーカーと試薬メーカーのCAS番号2568-33-4を照合しています。ペンチレングリコールやプロピレングリコールなど、別の構造のジオールは含めません。',
    refs:[{label:'クラレ・イソプレングリコール（表示名称・CAS）',url:'https://isoprene.kuraray.com/ja/products/ipg/'},{label:'東京化成工業・3-メチル-1,3-ブタンジオール（CAS）',url:'https://www.tcichemicals.com/JP/ja/p/M0818'}],
  },
  'ポリクオタニウム-39':{
    use:'洗浄製品などの感触の調整',
    summary:'カチオン性の高分子で、洗浄製品などの感触を整えるために使われます。',
    note:'原料名アクリルアミド・アクリル酸・塩化ジメチルジアリルアンモニウム共重合体液は、ポリクオタニウム-39を含む原料液に対応するため選択用にまとめています。原料液の水や濃度まで同じという意味ではありません。ポリクオタニウム-7・51など番号の異なる高分子は別項目です。',
    refs:[{label:'東邦化学工業・MEポリマー T-343PF（原料液と主成分の対応）',url:'https://www.toho-chem.co.jp/products/industry/6/detail/104'}],
  },
  'ポリエチレングリコール・デシルテトラデセス-20・ヘキサメチレンジイソシアネート共重合体':{
    use:'増粘・乳化や分散の安定化',
    summary:'製品の粘度やゲルの質感を整え、油分や粉体を安定に保つためなどに使われる高分子です。',
    note:'化粧品名の(PEG-240/デシルテトラデセス-20/HDI)コポリマーとの名称対応が確認できる原料です。略称を展開した名称で表示しています。鎖長・結合相手が違う別の高分子や、ポリエチレングリコールそのものをまとめるものではありません。原料液の水・BGや有効分濃度も推定しません。',
    refs:[{label:'富士フイルム・特許 JP2022086863A（化粧品名と部外品名の対応）',url:'https://patents.google.com/patent/JP2022086863A/en'},{label:'ADEKA・化粧品原料カタログ（GT-700・GT-730）',url:'https://www.adeka.co.jp/chemical/catalog/pdf/1904_Cosmetic_Materials_JPN.pdf'}],
  },
  '(メタクリル酸グリセリルアミドエチル/メタクリル酸ステアリル)コポリマー':{
    use:'保湿・皮膜や感触の調整',
    summary:'肌のうるおいや製品の感触を保つために使われる高分子です。',
    note:'グリセリル-N-(2-メタクリロイルオキシエチル)カルバメート・メタクリル酸ステアリル共重合体との名称対応を原料メーカーの表で照合しています。原料液のグリセリン・BGは別成分です。セラミドを参考に設計された高分子でも、セラミドそのものとは区別し、薬用のシワ改善効能を示すものとは扱いません。',
    refs:[{label:'日油・化粧品総合カタログ（CERACUTEの化粧品名・部外品名対応）',url:'https://www.nof.co.jp/contents/cosmeticlounge/pdf/20230701.pdf'}],
  },
});

Object.assign(specific,{
  'カプリリルグリコール':{
    use:'製品の品質保持',
    summary:'炭素が8個並んだ鎖の1番目と2番目に水酸基があるジオールです。抗菌性を生かし、製品の品質を保つために使われます。',
    note:'医薬部外品の表示名は1,2-オクタンジオールです。1,2-ヘキサンジオールは炭素が6個の別成分です。',
    refs:[{label:'オーケム通商・OC-ジオール（化粧品名・部外品名・CAS）',url:'https://www.ohchem.net/oc-diol'}],
  },
  'メントキシプロパンジオール':{
    use:'清涼感の付与',
    summary:'肌につけたときに、ひんやりした感触を与える清涼成分です。',
    note:'医薬部外品のl-メンチルグリセリルエーテルに対応します。メントールは別の清涼成分です。',
    refs:[{label:'PMDA・医薬部外品原料規格（l-メンチルグリセリルエーテル）',url:'https://www.pmda.go.jp/files/000240227.pdf'},
      {label:'マンダム・清涼成分の化粧品表示名',url:'https://www.mandom.co.jp/release/pdf/2021052801.pdf'}],
  },
  'ワイルドタイムエキス':{
    use:'整肌',
    summary:'ワイルドタイム（Thymus serpyllum）の地上部から得られる植物エキスです。',
    note:'部外品のタイムエキス(1)に対応します。タイムエキス(2)はタチジャコウソウ（Thymus vulgaris）由来で、原料植物が異なります。',
    refs:[{label:'厚生労働省・医薬部外品原料規格2021（タイムエキス）',url:'https://www.mhlw.go.jp/content/000839905.pdf'},
      {label:'丸善製薬・ワイルドタイム抽出液の表示名称',url:'https://www.maruzenpcy.co.jp/productguide/list/cosmetics/'}],
  },
  'ヒドロキシプロピルメチルセルロースステアロキシエーテル':{
    use:'増粘',
    summary:'セルロース誘導体にステアリル基を含む側鎖を導入した高分子で、製品にとろみをつけます。',
    note:'部外品の規格名「疎水化ヒドロキシプロピルメチルセルロース」はこの誘導体を指します。原料によって粘度や側鎖の割合に幅があります。',
    refs:[{label:'厚生労働省・医薬部外品添加物規格集 IB-0020',url:'https://www.mhlw.go.jp/file/06-Seisakujouhou-11120000-Iyakushokuhinkyoku/291206kikaku_1.pdf'},
      {label:'特許 JP7587928B2（規格名・別名・CAS）',url:'https://patents.google.com/patent/JP7587928B2/ja'}],
  },
  'ビスメトキシプロピルアミドイソドコサン':{
    use:'保湿',
    summary:'花王が保湿処方に用いるアミド系の成分です。',
    note:'キュレルの「長鎖二塩基酸ビス3-メトキシプロピルアミド」に対応します。同じ製品に配合されることがあるセチルPGヒドロキシエチルパルミタミドは別成分です。',
    refs:[{label:'皮膚科の臨床（2020年）・同じ成分の和名と英名',url:'https://doi.org/10.18888/hi.0000002062'},
      {label:'花王・キュレル皮脂トラブルケア 保湿ジェルの配合成分',url:'https://www.kao-kirei.com/ja/item/kbb/curel/4901301264350/'},
      {label:'花王・キュレル皮脂トラブルケアの成分解説',url:'https://web.kao.com/my/curel/products/face_sebum/features/'}],
  },
});

const tornare={label:'ナガセグループ・トルナーレの構成成分と表示名',url:'https://www.nagase.com/jp/ja/products/tornare'};
const montanov={label:'不二化成・MONTANOV 202の構成成分と部外品名',url:'https://fuji-kasei-database.com/materials/1125/'};
Object.assign(specific,{
  '分岐脂肪酸(C12-31)コレステリル':{
    use:'エモリエント',summary:'炭素数12～31の分岐脂肪酸とコレステロールからなるエステルで、肌をしっとりさせる油性成分です。',
    note:'「長鎖分岐脂肪酸コレステリル」はこの部外品原料の別名です。イソステアリン酸コレステリルなど、個々の脂肪酸のエステルは別の項目で選べます。',
    refs:[{label:'厚生労働省・医薬部外品原料規格2021（長鎖分岐脂肪酸コレステリル）',url:'https://www.mhlw.go.jp/content/000839905.pdf'},
      {label:'日本精化・Ecolano CLE-NHの化粧品表示名称と部外品名称',url:'https://nipponseika-cosme.com/products/ecolano-cle-nh'}],
  },
  'ジメトキシジ-p-クレゾール':{
    use:'酸化防止',summary:'酸化防止の目的で使われるビフェニル化合物です。',
    note:'デヒドロジクレオソールは同じ化合物の別名です。CAS登録番号は13990-86-8です。',
    refs:[{label:'大韓化粧品協会・成分辞典（INCI名・CAS・配合目的）',url:'https://kcia.or.kr/cid/search/ingd_view.php?no=14114'},
      {label:'Kolevaほか（2018）・デヒドロジクレオソールの構造と合成',url:'https://bcc.bas.bg/BCC_Volumes/Volume_50_Special_C_2018/pdf/BCC-50-C-2018-238-246-Kolevai-41.pdf'},
      {label:'Indagoo Research Chemicals・化学名とCAS登録番号',url:'https://static.cymitquimica.com/products/IN/pdf/sds-DA001BS9.pdf'}],
  },
  'グリコシルトレハロース':{
    use:'保湿',summary:'トレハロースにブドウ糖が結合した糖質で、保湿原料に使われます。',
    note:'部外品の「グリコシルトレハロース・水添デンプン分解物混合溶液」には、加水分解水添デンプンも含まれます。',refs:[tornare],
  },
  '加水分解水添デンプン':{
    note:'グリコシルトレハロースと一緒に混合原料として配合されることもあります。',refs:[tornare],
  },
  'アラキジルグルコシド':{
    use:'乳化',summary:'油と水を混ぜ合わせるための乳化剤に使われます。',
    note:'部外品の「アラキルグルコシド・アラキルアルコール・ベヘニルアルコール」には、アラキジルグルコシドと2種類の高級アルコールが含まれます。',refs:[montanov],
  },
  'アラキジルアルコール':{
    use:'乳化基剤の構成成分',summary:'高級アルコールの一種です。アラキジルグルコシドやベヘニルアルコールとともに乳化基剤に用いられます。',refs:[montanov],
  },
  'ベヘニルアルコール':{
    use:'乳化基剤の構成成分',summary:'高級アルコールの一種です。クリームや乳液で使われる乳化基剤にも含まれます。',refs:[montanov],
  },
});

// 旧表示名に付いていた解説・一次資料を新見出しにも引き継ぐ。
for(const [oldName,newName] of INGREDIENT_DISPLAY_NAMES){if(specific[oldName])specific[newName]={...specific[oldName],...specific[newName],refs:[...(specific[oldName].refs||[]),...(specific[newName]?.refs||[])]};}
Object.assign(specific,{
 'ヒスチジン':{use:'保湿・整肌',summary:'アミノ酸のヒスチジンとその塩酸塩を選択用にまとめています。',note:'遊離アミノ酸と塩酸塩は同一化合物ではありません。',refs:[{label:'不二化成・アミノ酸原料の表示名',url:'https://fuji-kasei-database.com/materials/1109/'}]},
 'アルギニン':{...specific['アルギニン'],use:'保湿・整肌',summary:'アミノ酸のアルギニンと塩酸塩を選択用にまとめています。',note:'遊離アミノ酸と塩酸塩はpHや溶解性が異なります。'},
 'アラニン':{...specific['アラニン'],note:'DL-アラニンも選択上まとめています。立体異性体の組成には違いがあります。'},
 'メチオニン':{...specific['メチオニン'],note:'DL-メチオニンも選択上まとめています。立体異性体の組成には違いがあります。'},
 'ポリエチレングリコール':{...specific['ポリエチレングリコール'],note:'PEG、分子量違い、高重合PEGを選択用にまとめています。分子量や粘度、用途は異なります。'},
});
// v0.9.35: 生薬名と和名、商品名付き表記を統合。食用ニンジンは分離。
for(const [name,info] of Object.entries({"高麗人参エキス":{"use":"保湿・整肌","summary":"オタネニンジン（高麗人参）の根から得られるエキスです。部外品名のニンジンエキス、人参エキスを含みます。","note":"食用ニンジン（セリ科 Daucus carota）のニンジン根エキスは別項目です。","refs":[{"label":"一丸ファルコス・ファルコレックス ニンジン B","url":"https://www.ichimaru.co.jp/cosmetics/165"}]},"ニンジン根エキス":{"use":"整肌","summary":"食用ニンジンの根から得られるエキスです。","note":"オタネニンジン（高麗人参）とは別の植物です。"},"ミカン果皮エキス":{"use":"保湿・整肌","summary":"ウンシュウミカン、マンダリンオレンジなどの果皮のエキスを選択上まとめています。","note":"同じ植物由来の名称・原料規格を選択上まとめています。抽出部位、抽出方法、原料組成や配合量が同じという意味ではありません。","refs":[{"label":"一丸ファルコス・原材料名一覧","url":"https://www.ichimaru.co.jp/dev/cosmetics/material/"},{"label":"丸善製薬・化粧品原料一覧（化粧品・部外品名称対応）","url":"https://www.maruzenpcy.co.jp/productguide/list/cosmetics/"}]},"コラーゲン":{"note":"水溶性・魚由来・加水分解・架橋型・アテロコラーゲン等を選択用にまとめています。構造・分子量・原料規格や作用は異なります。"},"加水分解ダイズタンパク":{"use":"保湿・整肌","summary":"大豆由来のタンパク質を加水分解した原料です。","note":"商品名併記や規格番号は選択名では省略します。加水分解度・溶媒などは異なります。"},"リン酸":{"note":"リン酸とそのナトリウム・カリウム塩を選択上まとめています。中和度・pHは異なります。"},"メントール":{"note":"メントールとl-メントールを選択上まとめています。立体異性体の組成には違いがあります。"},"カンフル":{"note":"カンフルとdl-カンフルを選択上まとめています。立体異性体の組成には違いがあります。"},"クレソンエキス":{"use":"保湿・整肌","summary":"クレソンエキスに対応する植物由来の原料名称をまとめています。","note":"同じ植物由来の名称・原料規格を選択上まとめています。抽出部位、抽出方法、原料組成や配合量が同じという意味ではありません。","refs":[{"label":"一丸ファルコス・原材料名一覧","url":"https://www.ichimaru.co.jp/dev/cosmetics/material/"},{"label":"丸善製薬・化粧品原料一覧（化粧品・部外品名称対応）","url":"https://www.maruzenpcy.co.jp/productguide/list/cosmetics/"}]},"ニーム葉エキス":{"use":"保湿・整肌","summary":"ニーム葉エキスに対応する植物由来の原料名称をまとめています。","note":"同じ植物由来の名称・原料規格を選択上まとめています。抽出部位、抽出方法、原料組成や配合量が同じという意味ではありません。","refs":[{"label":"一丸ファルコス・原材料名一覧","url":"https://www.ichimaru.co.jp/dev/cosmetics/material/"},{"label":"丸善製薬・化粧品原料一覧（化粧品・部外品名称対応）","url":"https://www.maruzenpcy.co.jp/productguide/list/cosmetics/"}]},"ノイバラ果実エキス":{"use":"保湿・整肌","summary":"ノイバラ果実エキスに対応する植物由来の原料名称をまとめています。","note":"同じ植物由来の名称・原料規格を選択上まとめています。抽出部位、抽出方法、原料組成や配合量が同じという意味ではありません。","refs":[{"label":"一丸ファルコス・原材料名一覧","url":"https://www.ichimaru.co.jp/dev/cosmetics/material/"},{"label":"丸善製薬・化粧品原料一覧（化粧品・部外品名称対応）","url":"https://www.maruzenpcy.co.jp/productguide/list/cosmetics/"}]},"キハダ樹皮エキス":{"use":"保湿・整肌","summary":"キハダ樹皮エキスに対応する植物由来の原料名称をまとめています。","note":"同じ植物由来の名称・原料規格を選択上まとめています。抽出部位、抽出方法、原料組成や配合量が同じという意味ではありません。","refs":[{"label":"一丸ファルコス・原材料名一覧","url":"https://www.ichimaru.co.jp/dev/cosmetics/material/"},{"label":"丸善製薬・化粧品原料一覧（化粧品・部外品名称対応）","url":"https://www.maruzenpcy.co.jp/productguide/list/cosmetics/"}]},"スターフルーツ葉エキス":{"use":"保湿・整肌","summary":"スターフルーツ葉エキスに対応する植物由来の原料名称をまとめています。","note":"同じ植物由来の名称・原料規格を選択上まとめています。抽出部位、抽出方法、原料組成や配合量が同じという意味ではありません。","refs":[{"label":"一丸ファルコス・原材料名一覧","url":"https://www.ichimaru.co.jp/dev/cosmetics/material/"},{"label":"丸善製薬・化粧品原料一覧（化粧品・部外品名称対応）","url":"https://www.maruzenpcy.co.jp/productguide/list/cosmetics/"}]},"モモ種子エキス":{"use":"保湿・整肌","summary":"モモ種子エキスに対応する植物由来の原料名称をまとめています。","note":"同じ植物由来の名称・原料規格を選択上まとめています。抽出部位、抽出方法、原料組成や配合量が同じという意味ではありません。","refs":[{"label":"一丸ファルコス・原材料名一覧","url":"https://www.ichimaru.co.jp/dev/cosmetics/material/"},{"label":"丸善製薬・化粧品原料一覧（化粧品・部外品名称対応）","url":"https://www.maruzenpcy.co.jp/productguide/list/cosmetics/"}]},"ビターオレンジ果皮エキス":{"use":"保湿・整肌","summary":"ビターオレンジ果皮エキスに対応する植物由来の原料名称をまとめています。","note":"同じ植物由来の名称・原料規格を選択上まとめています。抽出部位、抽出方法、原料組成や配合量が同じという意味ではありません。","refs":[{"label":"一丸ファルコス・原材料名一覧","url":"https://www.ichimaru.co.jp/dev/cosmetics/material/"},{"label":"丸善製薬・化粧品原料一覧（化粧品・部外品名称対応）","url":"https://www.maruzenpcy.co.jp/productguide/list/cosmetics/"}]},"マロニエエキス":{"use":"保湿・整肌","summary":"マロニエエキスに対応する植物由来の原料名称をまとめています。","note":"同じ植物由来の名称・原料規格を選択上まとめています。抽出部位、抽出方法、原料組成や配合量が同じという意味ではありません。","refs":[{"label":"一丸ファルコス・原材料名一覧","url":"https://www.ichimaru.co.jp/dev/cosmetics/material/"},{"label":"丸善製薬・化粧品原料一覧（化粧品・部外品名称対応）","url":"https://www.maruzenpcy.co.jp/productguide/list/cosmetics/"}]},"冬虫夏草エキス":{"use":"保湿・整肌","summary":"冬虫夏草エキスに対応する植物由来の原料名称をまとめています。","note":"同じ植物由来の名称・原料規格を選択上まとめています。抽出部位、抽出方法、原料組成や配合量が同じという意味ではありません。","refs":[{"label":"一丸ファルコス・原材料名一覧","url":"https://www.ichimaru.co.jp/dev/cosmetics/material/"},{"label":"丸善製薬・化粧品原料一覧（化粧品・部外品名称対応）","url":"https://www.maruzenpcy.co.jp/productguide/list/cosmetics/"}]},"クララ根エキス":{"use":"保湿・整肌","summary":"クララ根エキスに対応する植物由来の原料名称をまとめています。","note":"同じ植物由来の名称・原料規格を選択上まとめています。抽出部位、抽出方法、原料組成や配合量が同じという意味ではありません。","refs":[{"label":"一丸ファルコス・原材料名一覧","url":"https://www.ichimaru.co.jp/dev/cosmetics/material/"},{"label":"丸善製薬・化粧品原料一覧（化粧品・部外品名称対応）","url":"https://www.maruzenpcy.co.jp/productguide/list/cosmetics/"}]}}))specific[name]={...specific[name],...info,refs:[...(specific[name]?.refs||[]),...(info.refs||[])]};
// v0.9.36 表示名称・原料系列の追加整理。
for(const [name,info] of Object.entries({"トリイソステアリン酸グリセリル":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。","refs":[{"label":"高級アルコール工業 TISG","url":"https://www.kak.co.jp/product/vegetable_derived_esters/item_32"}]},"ラウリルヒドロキシスルタイン":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。","refs":[{"label":"花王 アンヒトール20HD","url":"https://chemical.kao.com/ja/products/B0001639_ja/"}]},"ポリソルベート60":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。","refs":[{"label":"花王 レオドールTW-S120V","url":"https://chemical.kao.com/ja/products/B0008738_ja/"}]},"トリイソステアリン酸ポリグリセリル-2":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。","refs":[{"label":"日清オイリオ 化粧品原料検索","url":"https://finechemical-cosmetics.nisshin-oillio.com/product/search/"}]},"ポリオキシエチレンセチルエーテル":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。","refs":[{"label":"日本エマルジョン EMALEX一覧","url":"https://www.nihon-emulsion.co.jp/products/emalex"}]},"ポリオキシエチレンステアリルエーテル":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。","refs":[{"label":"日本エマルジョン EMALEX一覧","url":"https://www.nihon-emulsion.co.jp/products/emalex"}]},"ポリオキシエチレンベヘニルエーテル":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。","refs":[{"label":"日本エマルジョン EMALEX一覧","url":"https://www.nihon-emulsion.co.jp/products/emalex"}]},"ポリオキシエチレンイソセチルエーテル":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。","refs":[{"label":"日本エマルジョン EMALEX一覧","url":"https://www.nihon-emulsion.co.jp/products/emalex"}]},"ポリオキシエチレンオクチルドデシルエーテル":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。","refs":[{"label":"日本エマルジョン EMALEX一覧","url":"https://www.nihon-emulsion.co.jp/products/emalex"}]},"ポリオキシエチレンラウリルエーテル":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。","refs":[{"label":"花王 エマルゲン106","url":"https://chemical.kao.com/ja/products/B0001906_ja/"}]},"ポリオキシエチレンラウリルエーテル酢酸":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。","refs":[{"label":"花王 カオーアキポRLM-45","url":"https://chemical.kao.com/ja/products/A0002828_ja/"}]},"ポリオキシエチレンコレステリルエーテル":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。","refs":[{"label":"日本エマルジョン EMALEX一覧","url":"https://www.nihon-emulsion.co.jp/products/emalex"}]},"ラウリルベタイン":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。","refs":[{"label":"花王 アンヒトール20BS","url":"https://chemical.kao.com/ja/products/B0001637_ja/"}]},"ダイマージリノール酸(フィトステリル/イソステアリル/セチル/ステアリル/ベヘニル)":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。","refs":[{"label":"マツモト交商 Plandool-H","url":"https://matsumoto-trd.com/material/materialdetail.php?materialid=2048"}]},"ラウロイルグルタミン酸ジ(オクチルドデシル/フィトステリル/ベヘニル)":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。","refs":[{"label":"マツモト交商 Plandool-LG1","url":"https://matsumoto-trd.com/material/materialdetail.php?materialid=2092"}]},"ラウロイルグルタミン酸ジ(フィトステリル/オクチルドデシル)":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。","refs":[{"label":"マツモト交商 Plandool-LG2","url":"https://matsumoto-trd.com/material/materialdetail.php?materialid=2093"}]},"トリイソステアリン酸ポリオキシエチレングリセリル":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。","refs":[{"label":"不二化成 トリイソステアリン酸PEG-20グリセリル","url":"https://fuji-kasei-database.com/materials/00885/"}]},"ポリオキシエチレン・ポリオキシプロピレンデシルテトラデシルエーテル":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。","refs":[{"label":"日油 化粧品原料総合カタログ","url":"https://www.nof.co.jp/contents/cosmeticlounge/pdf/cosmetics_general_catalog.pdf"}]},"ポリオキシエチレン・ポリオキシプロピレンブチルエーテル":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"イソステアリン酸ポリオキシエチレンソルビタン":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"イソステアリン酸ポリオキシエチレン水添ヒマシ油":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"ステアリン酸水添ヒマシ油":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"ピログルタミン酸イソステアリン酸ポリオキシエチレン水添ヒマシ油":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。","refs":[{"label":"不二化成 PCAイソステアリン酸PEG-40水添ヒマシ油","url":"https://fuji-kasei-database.com/materials/00996/"}]},"ヤシ油脂肪酸ポリオキシエチレングリセリル":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"ヤシ油脂肪酸ポリオキシエチレンソルビタン":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"ステアリン酸ポリオキシエチレングリセリル":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"ポリオキシエチレンコカミド":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"ポリオキシエチレンフィトステロール":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"ポリオキシエチレンメチルグルコシド":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"ポリオキシプロピレンメチルグルコシド":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"ポリオキシエチレンジメチコン":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"ポリオキシエチレンメチルエーテルジメチコン":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"ジステアルジモニウムヘクトライト":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"テトラオレイン酸ポリオキシエチレンソルビット":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"アクリル酸ナトリウム・アクリロイルジメチルタウリン酸ナトリウム共重合体":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"(ジメチルアクリルアミド/アクリロイルジメチルタウリンナトリウム)クロスポリマー":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"アクリレーツ・酢酸ビニル共重合体":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"アクリロイルジメチルタウリンアンモニウム・ビニルピロリドン共重合体":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"パラベン":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"香料":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"},"プラセンタエキス":{"note":"化粧品・医薬部外品の表示違いまたは同系列の原料規格を選択上まとめています。付加モル数、分子量、原料組成等が同じとは限りません。"}}))specific[name]={...specific[name],...info,refs:[...(specific[name]?.refs||[]),...(info.refs||[])]};
// v0.9.37 シリコーン・ポリグリセリン・部外品表示の追加整理。
for(const [name,info] of Object.entries({"イソステアリン酸ポリグリセリル":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。","refs":[{"label":"阪本薬品工業 化粧原料一覧","url":"https://www.sy-kogyo.co.jp/division/cosmetic/product/"}]},"ジイソステアリン酸ポリグリセリル":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。","refs":[{"label":"ナショナル美松 原料名称対応","url":"https://nationalmimatsu.co.jp/product-details-ester3.html"}]},"ステアリン酸ポリグリセリル":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。","refs":[{"label":"不二化成 原料検索","url":"https://fuji-kasei-database.com/materials/00433/"}]},"ラウリン酸ポリグリセリル":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。"},"(ジメチコン/ビニルジメチコン)クロスポリマー":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。","refs":[{"label":"信越シリコーン KSG-15","url":"https://www.silicone.jp/guide/cosme/products/ksg-15/"}]},"ジメチコンクロスポリマー":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。","refs":[{"label":"化粧品ビジネスハブ 表示名称","url":"https://cosme-hub.com/ingredients/3015"}]},"水添リゾレシチン":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。","refs":[{"label":"日本精化 LP70H","url":"https://nipponseika-cosme.com/products/lp70h"}]},"水酸化レシチン":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。","refs":[{"label":"成分名対応","url":"https://www.ishampoo.jp/kaiseki/ingredients/484"}]},"セルロースガム":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。","refs":[{"label":"成分名対応","url":"https://www.ishampoo.jp/kaiseki/ingredients/1226"}]},"トウキ根エキス":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。","refs":[{"label":"一丸ファルコス トウキ B","url":"https://www.ichimaru.co.jp/cosmetics/180"}]},"シクロヘキサンジカルボン酸ビスエトキシジグリコール":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。","refs":[{"label":"厚生労働省 医薬部外品の添加物リスト","url":"https://www.mhlw.go.jp/web/t_doc?dataId=00tb3720&dataType=1&pageNo=1"}]},"オレンジ果皮油":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。","refs":[{"label":"成分名対応","url":"https://www.ishampoo.jp/kaiseki/ingredients/1962"}]},"ポリオキシエチレン・ポリオキシプロピレンジメチルエーテル":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。","refs":[{"label":"油性化粧料 特許 JP5927328B2","url":"https://patents.google.com/patent/JP5927328B2/ja"}]},"ポリオキシエチレンラウリルエーテルリン酸":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。"},"ポリオキシエチレンセテアリルエーテル":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。"},"ポリオキシエチレンアラキジルエーテル":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。"},"ポリオキシエチレン・ポリオキシプロピレンセチルエーテル":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。"},"(スチレン/ビニルピロリドン)コポリマー":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。"},"トリイソノナン酸グリセリル":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。"},"トリベヘン酸グリセリル":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。"},"アスパラゴプシスアルマタエキス":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。"},"クリサンテルムインジクムエキス":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。"},"テトラペプチド-5":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。"},"1,2-オクタンジオール":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。"},"ビタミンB12(シアノコバラミン)":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。"},"アルガンオイル":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。"},"チアシード油":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。"},"サチャインチ油":{"note":"旧表示名・別名または同系列の原料規格を選択上まとめています。付加モル数、組成、原料規格まで同じという意味ではありません。"}}))specific[name]={...specific[name],...info,refs:[...(specific[name]?.refs||[]),...(info.refs||[])]};
// v0.9.38 確認済みの別名と同一規格の表記整理。
for(const [name,info] of Object.entries({"海藻エキス(1)":{"use":"保湿・整肌","summary":"医薬部外品の海藻エキス(1)に該当する褐藻由来の抽出原料。","note":"原料規格の番号を保持する。個々の海藻種はこの表示だけでは特定できない。","refs":[{"label":"一丸ファルコス ヒバマタ","url":"https://www.ichimaru.co.jp/dev/cosmetics/96"}]},"海藻エキス(4)":{"use":"保湿・整肌","summary":"褐藻・紅藻・緑藻由来の抽出原料に対応する医薬部外品規格。","note":"原料規格の番号を保持する。(1)や(5)とは分ける。","refs":[{"label":"一丸ファルコス アルジェレックス","url":"https://www.ichimaru.co.jp/cosmetics/75"}]},"海藻エキス(5)":{"note":"番号は原料規格の区分であり、他番号や特定の海藻種とは統合しない。","refs":[{"label":"厚生労働省 医薬部外品添加物リスト","url":"https://www.mhlw.go.jp/web/t_doc?dataId=00tc7231&dataType=1&pageNo=1"}]},"ナツメ果実エキス":{"use":"保湿・整肌","summary":"ナツメの果実から得られるエキス。","refs":[{"label":"丸善製薬 化粧品原料一覧（タイソウ）","url":"https://www.maruzenpcy.co.jp/productguide/list/cosmetics/"}]},"セイヨウオトギリソウ花/葉/茎エキス":{"use":"整肌","summary":"セイヨウオトギリソウ由来のエキス。部外品のオトギリソウエキスという名称に対応する原料がある。","note":"日本産オトギリソウなど別種のエキスが明示された場合は区別する。","refs":[{"label":"丸善製薬 化粧品原料一覧（オトギリソウ）","url":"https://www.maruzenpcy.co.jp/productguide/list/cosmetics/"}]},"クズ根エキス":{"use":"保湿・整肌","summary":"クズの根（葛根）から得られるエキス。","refs":[{"label":"テクノーブル 濃縮葛根イソフラボン","url":"https://technoble.co.jp/catalog/products/detail/138"}]},"ジオウエキス":{"use":"保湿・整肌","summary":"アカヤジオウの根に由来する抽出物。","note":"抽出法などの違いはメーカー原文で保持する。","refs":[{"label":"一丸ファルコス ジオウ","url":"https://www.ichimaru.co.jp/cosmetics/103"}]},"アセチルグルコサミン":{"use":"保湿・整肌","summary":"N-アセチルグルコサミン。ヒアルロン酸などを構成するアミノ糖の誘導体。","refs":[{"label":"カネボウ DEW ブライトニングエマルジョン","url":"https://www.kanebo-cosmetics.jp/dew/products/brightening/emulsion/"}]},"ペンチレングリコール":{"use":"保湿・製品の安定化","summary":"1,2-ペンタンジオール。多価アルコールであり、保湿などに使用される。","refs":[{"label":"高級アルコール工業 ジオールPD","url":"https://www.kak.co.jp/product/petroleum-based_polyol/item_80"}]},"プロパンジオール":{"use":"保湿・溶剤","summary":"化粧品表示名称のプロパンジオールは1,3-プロパンジオール。","note":"1,2-プロパンジオール（プロピレングリコール）は別成分。"},"トロメタミン":{"use":"pH調整","summary":"トリス(ヒドロキシメチル)アミノメタン。","refs":[{"label":"化粧品成分表示名対応","url":"https://cosme-hub.com/ingredients/3080"}]},"トリシロキサン":{"use":"油性基剤・使用感調整","summary":"揮発性のある低分子の直鎖シロキサン。","refs":[{"label":"厚生労働省 医薬部外品添加物リスト","url":"https://www.mhlw.go.jp/web/t_doc?dataId=00tc7231&dataType=1&pageNo=1"}]},"カニナバラ果実エキス":{"use":"保湿・整肌","summary":"カニナバラ（ローズヒップ）の果実から得られるエキス。","note":"ノイバラ果実エキス、バラエキス、ローズヒップ油は別項目。","refs":[{"label":"一丸ファルコス エコファーム ノバラB","url":"https://www.ichimaru.co.jp/cosmetics/365"}]},"ミネラルオイル":{"use":"油性基剤・エモリエント","summary":"流動パラフィン。飽和炭化水素の混合物で、粘度の異なる規格がある。","note":"選択用に粘度違いをまとめる。固形パラフィン、イソパラフィン、ワセリンとは別項目。","refs":[{"label":"日本化粧品技術者会 流動パラフィン","url":"https://www.sccj-ifscc.com/library/glossary_detail/1879"}]}}))specific[name]={...specific[name],...info,refs:[...(specific[name]?.refs||[]),...(info.refs||[])]};
// 現行カタログで再照合した表示名。原料の用途と個々の商品の効能は区別する。
const officialNames = {label:'厚生労働省・医薬部外品原料の旧名と新名',url:'https://www.mhlw.go.jp/web/t_doc?dataId=00tb3089&dataType=1&pageNo=1'};
const quasiDrugSpecs = {label:'厚生労働省・医薬部外品原料規格',url:'https://www.mhlw.go.jp/content/000839905.pdf'};
const quasiDrugLabels = {label:'日本化粧品工業会・医薬部外品の成分名と簡略名',url:'https://www.jcia.org/user/common/download/business/ingredients/qdlnl.pdf'};
const oliveMixture = {label:'ミキ薬局・オリーブ由来の混合乳化剤の表示',url:'https://miki-ph.jp/tabe_info/tabe07/2024/9695'};
const bloomioCream = {label:'ロート製薬・ブルーミオ モイストリペアクリームの全成分',url:'https://www.shop.rohto.co.jp/category/skincare/bloomio/174560.html'};
const bloomioSeparated = {label:'楽天24・同クリームの成分表示（サンプル付きセット）',url:'https://item.rakuten.co.jp/rakuten24/302346/'};
const reviewedLabels = {
  'トリエチルヘキサン酸グリセリル':{refs:[officialNames]},
  'エチルヘキサン酸セチル':{note:'部外品で使われる「オクタン酸セチル」は、2-エチルヘキサン酸セチルの旧規格名です。',refs:[officialNames]},
  'テトラエチルヘキサン酸ペンタエリスリチル':{note:'部外品の旧規格名「テトラオクタン酸ペンタエリスリット」を含みます。分岐型の2-エチルヘキサン酸とペンタエリトリトールのエステルです。',refs:[quasiDrugSpecs]},
  'イソステアリルグリセリルペンタエリスリチル':{
    use:"肌をやわらかく保つ・髪の感触を整える",
    summary:'イソステアリルアルコール、グリセリン、ペンタエリトリトールに由来するエーテルです。ビオレとキュレルのクレンジングオイルに、それぞれ化粧品名と医薬部外品名で記載されています。',
    refs:[{"label": "厚生労働省：原料規格の名称と定義", "url": "https://www.mhlw.go.jp/web/t_doc?dataId=00tb6088&dataType=1&pageNo=1"},{"label": "欧州委員会：化粧品原料名と用途の資料（196ページ）", "url": "https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=196"},quasiDrugSpecs,{label:'花王・キュレルの英語成分表示',url:'https://www.curel.com/en-gb/products/makeup-cleansing-oil/'}]},
  'ポリエチレングリコール・デシルテトラデセス-20・ヘキサメチレンジイソシアネート共重合体':{
    refs:[{label:'特許 JP4889795B2・実施例6のPEG11000共重合体とGT-700の対応',url:'https://patents.google.com/patent/JP4889795B2/ja'}]},
  'アクリレーツコポリマー':{
    use:'皮膜形成',summary:'アクリル酸・メタクリル酸やそれらのエステルを組み合わせた高分子で、化粧品の皮膜を作る目的などに使われます。',
    note:'部外品の「アクリル酸アルキル共重合体エマルション-1」は主成分の系列に含めています。原料ごとにモノマーの組成や分散液の濃度が異なります。',
    refs:[{label:'マツモト交商・DERMACRYL AQFの表示名と原料規格',url:'https://matsumoto-trd.com/material/materialdetail.php?materialid=1439'},{label:'マツモト交商・BALANCE CRの表示名と原料規格',url:'https://matsumoto-trd.com/material/materialdetail.php?materialid=2851'}]},
  'ポリオキシエチレン・ポリオキシプロピレンジメチコン共重合体':{
    use:'乳化・感触調整',summary:'シリコーンにポリオキシエチレン・ポリオキシプロピレンの部分を持たせた原料です。油と水を乳化する目的などに使われます。',
    note:'部外品名とその簡略名をまとめています。この表示だけでは各部分の長さや末端の構造を特定できません。',
    refs:[quasiDrugLabels,{label:'信越化学工業・KF-6012の用途と表示名',url:'https://www.silicone.jp/guide/cosme/products/kf-6012/'}]},
  'ポリクオタニウム-52':{
    use:'感触調整',summary:'化粧品の使用感を調整する高分子です。登録されたキュレルの2品では、ポリエチレングリコールとともに一つの混合原料名で表示されています。',
    refs:[{label:'花王・ソフケア KG-301Wの構成成分・規格と用途',url:'https://chemical.kao.com/ja/products/A0002638_ja/'}]},
  '加水分解シロガラシ種子エキス':{
    use:'整肌',summary:'シロガラシの種子を抽出し、加水分解した成分です。「ハクガイシ」はこの種子の生薬名です。',
    refs:[quasiDrugLabels,{label:'テクノーブル・シナブランカ-WHの原植物・部位と名称対応',url:'https://technoble.co.jp/catalog/pdf/SINABLANCA-WH_leaf.pdf'}]},
  'ハトムギ発酵液':{
    use:'保湿・整肌',summary:'登録商品では、ハトムギの種子を酵母で発酵させて得た液をこの項目から選べます。化粧品名のサッカロミセスは発酵に使う酵母を示します。',
    refs:[{label:'テクノーブル・白様雪-Wの化粧品名と医薬部外品名',url:'https://technoble.co.jp/catalog/products/detail/152'}]},
  'ヨーロッパブナ芽エキス':{
    use:'保湿・整肌',summary:'ヨーロッパブナの芽から得られるエキスです。部外品名「ブナエキス」には、幼芽から水で抽出し、濃縮後に有機酸を除く規格があります。',
    refs:[quasiDrugSpecs,{label:'池田物産・ガチュリン RCの基原と名称対応',url:'https://www.ikedabussan.com/itemindex/itemdetail/35'}]},
  'ショウガエキス':{note:'花王の「水溶性ショウキョウエキス（K）」を含みます。水溶性という原料の区別は商品の全成分に表示されます。',
    refs:[{label:'花王・ショウキョウ（ショウガ）エキスと全成分の表示',url:'https://www.kao-kirei.com/ja/item/kbb/sofina-grace/4901301325532/'}]},
  'メロスリアエキス':{note:'雪肌精のメロスリア根エキスと部外品表示のHCを、由来する植物・部位でまとめています。HCの抽出条件や濃度は商品表示から推定していません。',
    refs:[{label:'雪肌精・ブライトニング エッセンス ローションの表示',url:'https://sekkisei.jp/site/blue/g/gMTSC/'},{label:'雪肌精・同シリーズの根由来成分のINCI表示',url:'https://sekkiseibeauty.com/products/brightening-essence-lotion'}]},
  '加水分解エラスチン':{use:'保湿',summary:'エラスチンを加水分解して得られるペプチドを含む保湿原料です。ブリエラスチンはブリの心臓動脈球を酵素分解して得たペプチドの水溶液です。',
    refs:[{label:'厚生労働省・ブリエラスチンの基原と製法（IB-0033）',url:'https://www.mhlw.go.jp/file/06-Seisakujouhou-11120000-Iyakushokuhinkyoku/291206kikaku_1.pdf'},{label:'コーセー・低分子エラスチンの配合表示',url:'https://maison.kose.co.jp/site/onebykose/g/gMUVP/'}]},
  'ビオサッカリドガム-1':{use:'保湿・感触調整',summary:'ソルビトールを発酵させて得る多糖です。部外品の「ソルビトール発酵多糖液」は、この多糖を含む液として検索できます。',
    refs:[quasiDrugSpecs,{label:'Solabia・FucogelのINCIと用途',url:'https://www.solabia.com/cosmetics/product/fucogel/'}]},
  'リン酸セチル':{use:'乳化',summary:'セチルアルコールのリン酸エステルです。選択にはモノエステルとそのカリウム塩を含みます。原文では塩の形を確認できます。',
    refs:[quasiDrugSpecs,{label:'MICトレーディング・ColaFax CPEとCPE-Kの表示名称',url:'https://mic-trd.co.jp/colonial-chem/'}]},
  'エデト酸':{refs:[{label:'マツキヨココカラ・50の恵 養潤液プレミアムの「エデト酸塩」表示',url:'https://www.matsukiyococokara-online.com/store/catalog/product/view/id/4987241171484'}]},
  '安息香酸':{use:'防腐',summary:'安息香酸とその塩は、製品中の微生物の増殖を抑えるために使われます。「安息香酸塩」という表示もここに含みます。',
    refs:[{label:'厚生省・安息香酸及びその塩類の成分例と略称',url:'https://www.mhlw.go.jp/web/t_doc?dataId=00ta6826&dataType=1'}]},
  'オリーブ油脂肪酸セテアリル':{use:'乳化',summary:'オリーブ油由来の脂肪酸とセテアリルアルコールのエステルです。混合原料に記された「オリーブ油脂肪酸セトステアリル」も含みます。',refs:[oliveMixture]},
  'オリーブ油脂肪酸ソルビット':{use:'混合乳化剤の構成成分',summary:'ロート製薬の2品にあるオリーブ油由来の混合乳化剤の構成成分です。選択名には、原料表示に記された「ソルビット」を用いています。',refs:[oliveMixture]},
  'カルボマー':{refs:[bloomioCream,bloomioSeparated]},
  '(C13,14)イソパラフィン':{use:"溶剤・エモリエント（肌を柔らかく保つ）",summary:"炭素数13～14の枝分かれした炭化水素の混合物です。油になじむ成分を溶かして混ぜやすくするほか、製品ののびを整え、肌を柔らかく保つ目的で配合されます。",refs:[{"label": "COSMILE Europe：C13 14 ISOPARAFFIN", "url": "https://cosmileeurope.eu/inci/detail/2193/c13-14-isoparaffin/"},bloomioCream,bloomioSeparated]},
};
for(const [name,{refs,...details}] of Object.entries(reviewedLabels)){
  const prior=specific[name]||{};
  specific[name]={...prior,...details,refs:[...(prior.refs||[]),...refs]};
}

const stableIds=new Map([
  ['アラントイン','allantoin'],['グリチルリチン酸ジカリウム','glycyrrhizate'],['グリチルレチン酸ステアリル','glycyrrhetinate'],
  ['ナイアシンアミド','niacinamide'],['レチノール','retinol'],['トラネキサム酸','tranexamic'],
  ['ビタミンC','vitamin-c'],['アルブチン','arbutin'],['コウジ酸','kojic-acid'],['4-メトキシサリチル酸カリウム塩','four-msk'],
  ['カモミラET','chamomila'],['プラセンタエキス-1','placenta'],['セラミド','ceramide'],['ヒアルロン酸','hyaluronate'],
  ['ヘパリン類似物質','heparinoid'],['グリセリン','glycerin'],['コラーゲン','collagen'],['グリシルグリシン','glycylglycine'],
  ['スクワラン','squalane'],['ワセリン','petrolatum'],['ビタミンE','vitamin-e'],['ユビキノン','coenzyme-q10'],['コエンザイムQ10','coenzyme-q10'],
]);
const byName=new Map();
const ingredientId=name=>stableIds.get(name)||`ingredient-${createHash('sha256').update(name).digest('hex').slice(0,12)}`;
for(const source of guides){
  if(!uses[source.id])throw Error(`配合目的を登録してください: ${source.id}`);
  for(const value of source.names){
    const raw=canonicalIngredient(value),name=ingredientSelection(value);
    if(!byName.has(name))byName.set(name,{name,members:new Set(),sources:new Map()});
    byName.get(name).members.add(raw);byName.get(name).sources.set(source.id,source);
  }
}
export const dictionaryEntries=[...byName.values()].sort((a,b)=>compareIngredients(a.name,b.name)).map(item=>{
  const sources=[...item.sources.values()],primary=sources[0],override=specific[item.name]||{};
  const [use,summary]=uses[primary.id];
  const research=sources.filter(source=>source.evidence&&!(item.name==='酢酸レチノール'&&source.id==='retinol'));
  const refs=[...sources.flatMap(source=>source.refs),...(override.refs||[])].filter(source=>!(item.name==='酢酸レチノール'&&(source.pmid||source.label.includes('原著論文'))));
  const seen=new Set();
  return {
    name:item.name,title:item.name,id:ingredientId(item.name),
    reading:ingredientReading(item.name),members:[...item.members],sourceIds:sources.map(source=>source.id),
    use:override.use||use,summary:override.summary||summary,note:override.note||'',
    research,refs:refs.filter(source=>{const key=source.url||source.pmid;if(seen.has(key))return false;seen.add(key);return true;}),legacyIds:[],
  };
});
// 細分化されていた成分名のブックマークも、統合後の解説へ到達させる。
// メーカー記録は変えず、旧名から生成した見出しIDだけを互換用に残す。
const usedIds=new Set(dictionaryEntries.map(entry=>entry.id));
for(const entry of dictionaryEntries)for(const name of entry.members){
  const id=ingredientId(name);
  if(!usedIds.has(id)){entry.legacyIds.push(id);usedIds.add(id);}
}
// 旧URLからも近い成分へ到達できるようにする。新しい一覧の分類には使わない。
for(const source of guides){
  if(usedIds.has(source.id))continue;
  const entry=dictionaryEntries.find(entry=>entry.sourceIds.includes(source.id));
  if(entry){entry.legacyIds.push(source.id);usedIds.add(source.id);}
}

export const kanaRows=[
  ['a','あ行','あいうえお'],['ka','か行','かきくけこ'],['sa','さ行','さしすせそ'],['ta','た行','たちつてと'],['na','な行','なにぬねの'],
  ['ha','は行','はひふへほ'],['ma','ま行','まみむめも'],['ya','や行','やゆよ'],['ra','ら行','らりるれろ'],['wa','わ行','わをん'],
  ['other','その他',''],
];
export function dictionaryKanaRow(name){
  const initial=ingredientReading(name).normalize('NFD').replace(/[\u3099\u309a]/g,'')[0];
  return kanaRows.find(([, ,letters])=>letters.includes(initial))?.[0]||'other';
}

// Registration does not depend on this dictionary. Newly recorded ingredient
// names remain selectable and get their actual label source without inventing a use.
export function dictionaryForCatalog(catalog){
  const entries=new Map(dictionaryEntries.map(entry=>[entry.name,{...entry,members:[...entry.members],legacyIds:[...entry.legacyIds]}]));
  const occupiedIds=new Set([...entries.values()].flatMap(e=>[e.id,...e.legacyIds]));
  const groups=new Map();
  for(const product of catalog)for(const value of product.ingredients||[]){
    const names=ingredientSelections(value);
    for(const name of names){
      if(!name||!/[A-Za-zぁ-んァ-ヶ一-龯]/u.test(name))continue;
      if(!groups.has(name))groups.set(name,{members:new Set(),rawNames:new Set(),urls:new Set()});
      const group=groups.get(name);
      group.members.add(names.length===1?canonicalIngredient(value):name);
      // 旧URLは保存設定と同じ先頭成分へ。商品の登録順に左右されないようにする。
      if(name===names[0])group.rawNames.add(value.normalize('NFKC').trim());
      const url=product.ingredientSourceUrl||product.sourceUrl;
      if(url)group.urls.add(url);
    }
  }

  // 選択カテゴリ名を変更した場合、旧カテゴリ名のハッシュリンクも維持する。
  // 旧名が元のメーカー成分欄に存在しない場合は、通常のrawNamesから生成されない。
  const previousLabels=new Map([['レチノール(ビタミンA)',['ビタミンA']]]);
  for(const [oldName,newName] of INGREDIENT_DISPLAY_NAMES){if(!previousLabels.has(newName))previousLabels.set(newName,[]);previousLabels.get(newName).push(oldName);}
  for(const [current,names] of previousLabels){
    const group=groups.get(current);
    if(group)for(const name of names)group.rawNames.add(name);
  }

  // 個別の旧アンカーを残す前に、全カードの主IDを予約する。
  for(const name of groups.keys())occupiedIds.add(ingredientId(name));
  for(const [name,{members,rawNames,urls:allUrls}] of groups){
    const prior=entries.get(name),legacyIds=[...(prior?.legacyIds||[])],merged=[...new Set([...(prior?.members||[]),...members])];
    for(const member of [...rawNames,...members]){
      const id=ingredientId(member);
      if(!occupiedIds.has(id)){legacyIds.push(id);occupiedIds.add(id);}
    }
    if(prior){entries.set(name,{...prior,members:merged,legacyIds});continue;}
    const urls=[...allUrls].slice(0,2),info=specific[name]||{};
    entries.set(name,{name,title:name,id:ingredientId(name),reading:ingredientReading(name),members:merged,sourceIds:[],
      use:info.use||'用途の確認中',summary:info.summary||'商品に表示されている配合成分です。配合目的の解説は確認できしだい追加します。',note:info.note||'',research:[],
      refs:[...(info.refs||[]),...urls.map(url=>({label:'配合成分の表示を確認する',url}))],legacyIds,fromCatalog:true});
  }
  return [...entries.values()].sort((a,b)=>compareIngredients(a.name,b.name));
}
