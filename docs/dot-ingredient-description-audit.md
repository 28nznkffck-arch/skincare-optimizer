# 成分解説の調査台帳

- 基点: `54c0e5da1fd868cda3afd58f15c567b4969af75a`（v0.9.44）
- 開始日: 2026-12-04（日本時間）
- 対象: 男女両カタログを現行の `dictionaryForCatalog()` で展開した959項目のうち、用途が未確認だった643項目。既存解説316項目は維持。
- 内訳: 未調査47 / 調査中0 / 解説追加済み595 / 判断保留1
- 並び: 現行の成分索引と同じ順。次回は未調査先頭の酵母培養上澄液から。資料が複数成分を直接扱う場合は同一資料内をまとめて調査する。
- 出典校正: バッチ04のアジピン酸・コハク酸ジエチルヘキシル・セバシン酸ジイソプロピル・アスパラゴプシスアルマタエキスについて、審議段階の資料から同じ定義・用途を確認した最終報告へリンクを更新。解説本文は不変。
- 基点検証: `npm test` 187件合格（カタログ、成分監査、解説生成物検証を含む）。
- デプロイ: READMEがGitHub Pagesの公開元としてmainのルートを指定。公開デプロイ履歴の取得分はmainのみ、基点にはリポジトリ内のデプロイワークフローなし。設定は変更しない。

用途と配合表示は区別する。追加済みの場合は用途を裏付ける資料をリンクし、判断保留の場合は確認できなかった範囲を記録する。

| 成分名 | 状態 | 確認した配合目的 | 出典URL | 調査日 | 対応コミット | 保留理由 |
|---|---|---|---|---|---|---|
| アーモンド油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `b370796253e5a47ae2058aaefdcd4b71d4cac39d` | |
| アクアフィルスドロミエエキス液 | 解説追加済み | 整肌 | https://www.avene.co.jp/products/bc/23/ | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| アクアフィルスドロミエ培養液 | 解説追加済み | 整肌 | https://pierrefabreformed.com/en/asset/c-restoretm-avene、https://www.shiseido.co.jp/sw/onlinestore/products/H43001.html | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| アクリル酸・メタクリル酸アルキル共重合体 | 解説追加済み | 増粘・乳化安定 | https://www.sumitomoseika.co.jp/productarticles/seq12/ | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| アクリレーツ・酢酸ビニル共重合体 | 解説追加済み | 皮膜形成 | https://patents.google.com/patent/US11291618B2/en | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| アクリレーツクロスポリマー-2-ナトリウム | 解説追加済み | 吸収 | https://journals.sagepub.com/doi/full/10.1177/1091581817707927 | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| アクリロイルジメチルタウリンアンモニウム・ビニルピロリドン共重合体 | 解説追加済み | 増粘・ゲル化 | https://www.clariant.com/en/products/aristoflex-avc | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| アケビ茎エキス | 解説追加済み | 保湿 | https://www.nof.co.jp/contents/cosmeticlounge/material/akebiabg.html、https://patents.google.com/patent/JP2003300818A/ja | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| アジピン酸 | 解説追加済み | pH調整・緩衝 | https://cosmileeurope.eu/inci/detail/494/adipic-acid/、https://journals.sagepub.com/doi/full/10.1177/1091581812447203 | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| アスコフィルムノドスムエキス | 解説追加済み | 整肌 | https://cir-safety.org/sites/default/files/broalg092019FR.pdf、https://www.clariant.com/en/Solutions/Products/2025/08/12/12/26/Aldavine-5X | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| アスタキサンチンH | 解説追加済み | 保湿（メーカーの配合例） | https://koseholdings.co.jp/ja/media/2021/08/20210810-.pdf、https://www.nibn.go.jp/eiken/info/pdf/k026.pdf | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| アスパラギン酸 | 解説追加済み | 整肌・保湿 | https://journals.sagepub.com/doi/10.1177/1091581813507090 | 2026-12-04 | `b370796253e5a47ae2058aaefdcd4b71d4cac39d` | |
| アスパラゴプシスアルマタエキス | 解説追加済み | 整肌 | https://www.cir-safety.org/sites/default/files/redalg092021FR.pdf、https://www.clariant.com/en/Solutions/Products/2025/08/12/12/26/Aldavine-5X | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| アスペルギルス/ツバキ種子発酵エキス液 | 解説追加済み | 保湿 | https://www.nite.go.jp/data/000123350.pdf#page=89、https://www.shiseido.co.jp/aqua/aquawellness/aqualotion/ | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| アセチルヒドロキシプロリン | 解説追加済み | 保湿 | https://www.kyowahakko-bio.co.jp/rd/aminonavi/function/modal_23.html、https://www.shinwa-seiyaku.co.jp/product/ahyplena_liposome_beautycream/ | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| アセチルヘキサペプチド-8 | 解説追加済み | 整肌 | https://www.lubrizol.com/-/media/Lubrizol/Personal-Care/Documents/Literature/Argireline-YOUth_E_23A.pdf | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| アセロラ果実エキス | 解説追加済み | 保湿 | https://www.kohgendo.com/brand/the_skinwake/ | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| アッケシソウエキス | 解説追加済み | 保湿・整肌 | https://technoble.co.jp/catalog/products/detail/90 | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| アデノシン | 解説追加済み | 整肌 | https://pubmed.ncbi.nlm.nih.gov/38146080/、https://pubmed.ncbi.nlm.nih.gov/18489289/ | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| アボカドエキス | 解説追加済み | 保湿 | https://www.ichimaru.co.jp/cosmetics/179 | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| アマニ脂肪酸カプリリルグリコール | 解説追加済み | 微生物の増殖を抑える・整肌用原料の一部 | https://cosmileeurope.eu/inci/detail/17227/caprylyl-glycol-linseedate/、https://www.avene.co.jp/products/bc/20/ | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| アミノプロピルジメチコン | 解説追加済み | 髪の感触を整える・整肌 | https://cir-safety.org/sites/default/files/FAR_Methicones_032022.pdf | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| アミノメチルプロパノール | 解説追加済み | pH調整・処方の安定化 | https://www.advancionsciences.com/products/amp-ultra-pc/ | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| アミノメチルプロパンジオール | 解説追加済み | pH調整・顔料の分散安定 | https://www.advancionsciences.com/products/ampd-ultra-pc/ | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| アラニン | 解説追加済み | 整肌・保湿 | https://journals.sagepub.com/doi/10.1177/1091581813507090 | 2026-12-04 | `b370796253e5a47ae2058aaefdcd4b71d4cac39d` | |
| アラビアゴム | 解説追加済み | 増粘・処方安定 | https://www.seppic.com/sites/seppic/files/2023/07/11/2023%20Index%20-%20Seiwa%20_compressed.pdf#page=18 | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| アルカリゲネス産生多糖体 | 解説追加済み | 増粘・保湿・分散安定 | https://www.hakuto.co.jp/products/chemicals/cosmetics/、https://cir-safety.org/sites/default/files/microb092012rep.pdf | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| アルガンオイル | 解説追加済み | 油分を補う・感触調整 | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `b370796253e5a47ae2058aaefdcd4b71d4cac39d` | |
| アルキル-1,3-ジメチルブチルエーテル | 解説追加済み | 製品の油分を構成する | https://patents.google.com/patent/WO2024095918A1/en | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| アルキル(C20-22)リン酸 | 解説追加済み | 乳化用原料の一部 | https://www.seppic.com/sites/seppic/files/2024/04/15/beauty-care-index-2024.pdf | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| アルキルグリコシド | 解説追加済み | 洗浄・乳化 | https://chemical.kao.com/content/dam/sites/kao/chemical-kao-com/jpja/pdf/technology/saicm/article_05/SafetySummary_jpja_AG.pdf、https://www.seppic.com/sites/seppic/files/2024/04/15/beauty-care-index-2024.pdf#page=23 | 2026-12-04 | `428c84fc53bf5959a55edc7601f374b7999ac4cf` | |
| アルギン酸ナトリウム | 解説追加済み | 増粘・結着 | https://cir-safety.org/sites/default/files/plpogu092015final.pdf | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| アルゲエキス | 解説追加済み | 保湿・整肌 | https://cosmileeurope.eu/inci/detail/627/algae-extract/ | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| アルテア根エキス | 解説追加済み | 保湿・整肌 | https://es.akyrise.jp/item/ingredient_list.cgi、https://cosmileeurope.eu/inci/detail/734/althaea-officinalis-root-extract/ | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| アルテロモナス発酵エキス | 解説追加済み | 保湿・整肌 | https://www.ips-cosmetics.co.jp/products/ingredients.html、https://www.shiseido.co.jp/dprogram/product/lotion_emulsion/vitalizing_clear_emulsion/ | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| α-グルカン | 解説追加済み | 保湿 | https://www.nite.go.jp/data/000103622.pdf#page=38、https://kankyo-hozen.biz/wp-content/themes/code_kankyou/files/miduha/miduha%20pure%20shampoo_CDT.pdf#page=2 | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| アルミナ | 解説追加済み | 研磨・不透明化 | https://cosmileeurope.eu/inci/detail/738/alumina/ | 2026-12-04 | `428c84fc53bf5959a55edc7601f374b7999ac4cf` | |
| アロエベラ葉エキス | 解説追加済み | 保湿 | https://www.ichimaru.co.jp/cosmetics/345 | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| アンズ核油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `b370796253e5a47ae2058aaefdcd4b71d4cac39d` | |
| イザヨイバラエキス | 解説追加済み | 整肌 | https://www.ichimaru.co.jp/cosmetics/317 | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| イソステアリルアルコール | 解説追加済み | 肌をやわらかく保つ・乳化を安定させる | https://cosmileeurope.eu/inci/detail/7589/isostearyl-alcohol/、https://patents.google.com/patent/JP7886118B2/ja | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| イソステアリルグリセリルペンタエリスリチル | 解説追加済み | 肌をやわらかく保つ・髪の感触を整える | https://www.mhlw.go.jp/web/t_doc?dataId=00tb6088&dataType=1&pageNo=1、https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=196 | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| イソステアリン酸イソステアリル | 解説追加済み | 肌をやわらかく保つ・粉体をまとめる | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| イソステアリン酸イソセチル | 解説追加済み | 肌をやわらかく保つ | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| イソステアリン酸コレステリル | 解説追加済み | 肌をやわらかく保つ | https://chemical.kao.com/ja/products/B0011969_ja/ | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| イソステアリン酸ヘキシルデシル | 解説追加済み | 肌の水分蒸発を抑える | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| イソステアリン酸ポリエチレングリコール-10 | 解説追加済み | 乳化・洗浄 | https://cosmileeurope.eu/inci/detail/10350/peg-10-isostearate/ | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| イソステアリン酸ポリオキシエチレンソルビタン | 解説追加済み | 乳化 | https://patents.google.com/patent/JP5053557B2/ja | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| イソステアリン酸ポリオキシエチレン水添ヒマシ油 | 解説追加済み | 乳化・可溶化 | https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| イソステアリン酸ポリグリセリル | 解説追加済み | 乳化・肌をやわらかく保つ | https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| イソステアリン酸水添ヒマシ油 | 解説追加済み | 油分の感触を調整・とろみを付ける | https://nationalmimatsu.co.jp/product-details-ester1.html、https://patents.google.com/patent/JP7907037B2/en | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| イソノナン酸イソトリデシル | 解説追加済み | 肌をやわらかく保つ | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| イソブタン | 解説追加済み | 噴射剤 | https://www.cir-safety.org/sites/default/files/RRSum_Isobutane_122023.pdf | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| イソプロパノール | 解説追加済み | 溶剤 | https://pubchem.ncbi.nlm.nih.gov/compound/isopropyl-alcohol | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| イソヘキサデカン | 解説追加済み | 製品の油分を構成する | https://patents.google.com/patent/WO2024095918A1/en | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| イソペンタン | 解説追加済み | 噴射剤 | https://www.cir-safety.org/sites/default/files/RRSum_Isobutane_122023.pdf | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| イソマルト | 解説追加済み | 保湿・吸湿 | https://cosmileeurope.eu/inci/detail/7451/isomalt/、https://www.ebisukagaku.com/%E8%A3%BD%E5%93%81%E6%83%85%E5%A0%B1-products/%E5%8C%96%E7%B2%A7%E5%93%81%E5%8E%9F%E6%96%99-cosmetic/ | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| イソロイシン | 解説追加済み | 整肌・保湿 | https://journals.sagepub.com/doi/10.1177/1091581813507090 | 2026-12-04 | `b370796253e5a47ae2058aaefdcd4b71d4cac39d` | |
| イチヤクソウエキス | 解説追加済み | 保湿・整肌 | https://corp.shiseido.com/jp/newsimg/3051_p1o04_jp.pdf、https://corp.shiseido.com/jp/releimg/1750-j.pdf | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| イヌリン | 解説追加済み | 保湿・感触調整 | https://www.nipponseika-cosme.com/pdf/tds/Inulin-SC.pdf | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| イノノツスオブリクウスエキス | 解説追加済み | 保湿 | https://www.basf.com/jp/ja/products/personal-care/bioactives/Inolixir、https://bulk.co.jp/shop/pages/sp_ingredient_beauty | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| イリス根エキス | 解説追加済み | 保湿・整肌 | https://corp.orbis.co.jp/wp-content/uploads/2024/03/20240319_clnce.pdf | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| ウメ果実エキス | 解説追加済み | 整肌 | https://www.maruzenpcy.co.jp/english/product/cosmetics/ume/ | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| エクトイン | 解説追加済み | 保湿 | https://specchemjp.com/product6/ | 2026-12-04 | `428c84fc53bf5959a55edc7601f374b7999ac4cf` | |
| エゴマ油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| エチルセルロース | 解説追加済み | 皮膜形成・粘度調整 | https://cosmileeurope.eu/inci/detail/5430/ethylcellulose/ | 2026-12-04 | `428c84fc53bf5959a55edc7601f374b7999ac4cf` | |
| エチルパラベン | 解説追加済み | 防腐 | https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:02009R1223-20160512 | 2026-12-04 | `b370796253e5a47ae2058aaefdcd4b71d4cac39d` | |
| エチレンジアミンジコハク酸三ナトリウム | 解説追加済み | キレート（金属イオンをとらえる） | https://cosmileeurope.eu/inci/detail/16590/trisodium-ethylenediamine-disuccinate/ | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| エナンチアクロランタ樹皮エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/5234/enantia-chlorantha-bark-extract/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| N-オクタノイルグリシン | 解説追加済み | 洗浄・皮脂ケア | https://cosmileeurope.eu/inci/detail/2595/capryloyl-glycine/、https://www.pmda.go.jp/files/000240227.pdf#page=778 | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| n-オクチルシリル化ベンガラ | 解説追加済み | 赤系の着色・顔料の分散 | https://patentimages.storage.googleapis.com/aa/85/42/1512da4b9f51df/JP5285984B2.pdf#page=8、https://miyoshiamerica.com/products/alt-treatment/、https://www.fda.gov/cosmetics/cosmetic-ingredient-names/color-additives-permitted-use-cosmetics、https://patents.google.com/patent/JP6815066B2/ja | 2026-12-04 | `428c84fc53bf5959a55edc7601f374b7999ac4cf` | |
| n-オクチルシリル化黒酸化鉄 | 解説追加済み | 暗い色の着色・顔料の分散 | https://patentimages.storage.googleapis.com/aa/85/42/1512da4b9f51df/JP5285984B2.pdf#page=8、https://miyoshiamerica.com/products/alt-treatment/、https://www.fda.gov/cosmetics/cosmetic-ingredient-names/color-additives-permitted-use-cosmetics、https://patents.google.com/patent/JP6815066B2/ja | 2026-12-04 | `428c84fc53bf5959a55edc7601f374b7999ac4cf` | |
| n-オクチルシリル化酸化チタン | 解説追加済み | 粉体の分散・紫外線防御用原料 | https://miyoshiamerica.com/products/alt-treatment/、https://patents.google.com/patent/JPWO2003015723A1/en | 2026-12-04 | `428c84fc53bf5959a55edc7601f374b7999ac4cf` | |
| N-ラウロイル-L-グルタミン酸ジ(コレステリル・ベヘニル・オクチルドデシル) | 解説追加済み | 肌をやわらかく保つ | https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| MA・ジイソブチレン共重合体ナトリウム液 | 解説追加済み | 皮膜形成 | https://www.pmda.go.jp/files/000240227.pdf#page=2819、https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=378 | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| 塩化アルキルトリメチルアンモニウム | 解説追加済み | 毛髪コンディショニング・帯電防止 | https://www.mhlw.go.jp/content/001455270.pdf#page=652、https://cosmileeurope.eu/inci/detail/1530/behentrimonium-chloride/ | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| 塩化カリウム | 解説追加済み | 粘度調整 | https://cosmileeurope.eu/inci/detail/12641/potassium-chloride/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| 塩化亜鉛 | 解説追加済み | 収れん | https://cosmileeurope.eu/inci/detail/17098/zinc-chloride/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| エンテロコッカスフェカリス | 解説追加済み | 保湿 | https://jp.rohto.com/resta/ | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| 黄酸化鉄 | 解説追加済み | 黄色系の着色 | https://www.fda.gov/cosmetics/cosmetic-ingredient-names/color-additives-permitted-use-cosmetics、https://patents.google.com/patent/JP6815066B2/ja | 2026-12-04 | `428c84fc53bf5959a55edc7601f374b7999ac4cf` | |
| オオアザミ果実エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/14481/silybum-marianum-fruit-extract/ | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| オオアザミ種子油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| オークエキス | 解説追加済み | 保湿・整肌 | https://corp.kose.co.jp/ja/media/2018/08/20180816.pdf | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| オクタステアリン酸ポリグリセリル-6 | 解説追加済み | 乳化・肌をやわらかく保つ | https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| オクチルドデカノール | 解説追加済み | 油性の基剤・感触調整 | https://chemical.kao.com/ja/products/B0002243_ja/ | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| オクテニルコハク酸デンプンアルミニウム | 解説追加済み | 油分の吸着・感触調整 | https://www.stepan.com/content/dam/stepan-dot-com/webdam/website-product-documents/starter-formulations/StepanFormulation1520.pdf、https://www.essentialingredients.com/Products/Detail/AN-DryFloPure-050-CT | 2026-12-04 | `428c84fc53bf5959a55edc7601f374b7999ac4cf` | |
| オクラ果実エキス | 解説追加済み | 保湿 | https://www.shinto-c.com/botanicalmaterial/ | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| オドリコソウエキス | 解説追加済み | 収れん・着香 | https://cosmileeurope.eu/inci/detail/7940/lamium-album-extract/ | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| オノニスエキス | 解説追加済み | 皮脂ケア・整肌 | https://cosmileeurope.eu/inci/detail/9877/ononis-spinosa-root-extract/ | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| オリーブ油脂肪酸ソルビタン | 解説追加済み | 乳化安定・肌をやわらかく保つ | https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6 | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| オリーブ葉エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/9694/olea-europaea-leaf-extract/ | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| オリゴペプチド-24 | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/9805/oligopeptide-24/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| オリザノール | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/9980/oryzanol/、https://www.oryza.co.jp/pdf/japanese/gamma-oryzanolj%203.0.pdf | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| オレアノール酸 | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/9720/oleanolic-acid/、https://www.ebi.ac.uk/chebi/CHEBI:37659 | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| オレイン酸(トリエチレングリコール/プロピレングリコール) | 判断保留 | 配合目的は未確認 | https://www.pmda.go.jp/files/000240227.pdf#page=823、https://www.mhlw.go.jp/content/11120000/tp0407-2a_0001.pdf#page=28 | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | 原料規格でオレイン酸モノ・ジエステルの混合物と同定。添加物リストと製品表示はあるが、この混合物自体の用途を明示する化粧品向け資料は確認できず。 |
| オレイン酸エチル | 解説追加済み | 肌をやわらかく保つ・溶剤 | https://www.crodabeauty.com/en-gb/products/product/507-crodamol_1_eo | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| オレイン酸オレイル | 解説追加済み | 肌をやわらかく保つ | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| オレイン酸グリセリル | 解説追加済み | 乳化・肌をやわらかく保つ | https://cir-safety.org/sites/default/files/glyest122015FAR.pdf | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| オレイン酸コレステリル | 解説追加済み | 肌をやわらかく保つ | https://nationalmimatsu.co.jp/product-details-ester5.html | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| オレイン酸デシル | 解説追加済み | 肌をやわらかく保つ | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| オレイン酸フィトステリル | 解説追加済み | 肌をやわらかく保つ | https://feelherb.s-herb.com/component_dictionary/c10050/、https://www.pmda.go.jp/files/000240227.pdf#page=825 | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| オレイン酸ポリオキシエチレン(6)ソルビタン | 解説追加済み | 乳化 | https://cosmileeurope.eu/inci/detail/10975/peg-6-sorbitan-oleate/ | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| オレフィン(C14-16)スルホン酸ナトリウム | 解説追加済み | 洗浄・起泡 | https://cosmileeurope.eu/inci/detail/14614/sodium-c14-16-olefin-sulfonate/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| オレンジラフィー油 | 解説追加済み | エモリエント（肌を柔らかく保つ） | https://www.mhlw.go.jp/content/000839905.pdf#page=874、https://www.fancl.co.jp/item/Seibun?category=01&item_id=3793-11 | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| オレンジ果実エキス | 解説追加済み | 整肌・酸化防止 | https://cosmileeurope.eu/inci/detail/20349/citrus-sinensis-fruit-extract/ | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| オレンジ果皮油 | 解説追加済み | 着香 | https://cosmileeurope.eu/inci/detail/21738/citrus-aurantium-dulcis-peel-oil/ | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| カシア樹皮エキス | 解説追加済み | 着香 | https://cosmileeurope.eu/inci/detail/3341/cinnamomum-cassia-bark-extract/ | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| 加水分解イネ葉エキス | 解説追加済み | 保湿 | https://prtimes.jp/main/html/rd/p/000000030.000049980.html | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| 加水分解キシラン | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/7041/hydrolyzed-xylan/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| 加水分解クチナシエキス | 解説追加済み | 酸化防止 | https://cosmileeurope.eu/inci/detail/6861/hydrolyzed-gardenia-florida-extract/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| 加水分解コーンスターチ | 解説追加済み | 保湿・粘度調整 | https://cosmileeurope.eu/inci/detail/6835/hydrolyzed-corn-starch/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| 加水分解コメエキス | 解説追加済み | 整肌・毛髪コンディショニング | https://cosmileeurope.eu/inci/detail/6962/hydrolyzed-rice-extract/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| 加水分解シロバナルーピンタンパク | 解説追加済み | 整肌・毛髪コンディショニング | https://cosmileeurope.eu/inci/detail/6897/hydrolyzed-lupine-protein/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| 加水分解酵母 | 解説追加済み | 整肌・毛髪コンディショニング | https://cosmileeurope.eu/inci/detail/7042/hydrolyzed-yeast/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| 加水分解酵母エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/7043/hydrolyzed-yeast-extract/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| 加水分解卵殻膜 | 解説追加済み | 保湿 | https://www.almado.jp/news/pdf/250822_pr_almado_ODEMODE_skinvveilfoundation_newproduct.pdf#page=4 | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| カニナバラ果実油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| カノラ油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| カフェイン | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/2351/caffeine/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| カプリルヒドロキサム酸 | 解説追加済み | キレート | https://cosmileeurope.eu/inci/detail/2579/caprylhydroxamic-acid/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| カプリル酸グリセリル | 解説追加済み | 乳化・肌をやわらかく保つ | https://cir-safety.org/sites/default/files/glyest122015FAR.pdf | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| カプロオイルスフィンゴシン | 解説追加済み | 整肌・毛髪コンディショニング | https://cosmileeurope.eu/inci/detail/2565/caprooyl-sphingosine/ | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| カプロオイルフィトスフィンゴシン | 解説追加済み | 整肌・毛髪コンディショニング | https://cosmileeurope.eu/inci/detail/2564/caprooyl-phytosphingosine/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| カムカムエキス | 解説追加済み | 保湿 | https://albion.co.jp/site/g/gAAAORC/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| カラギーナン | 解説追加済み | 増粘 | https://cir-safety.org/sites/default/files/plpogu092015final.pdf | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| ガラクトアラビナン | 解説追加済み | 皮膜形成 | https://cosmileeurope.eu/inci/detail/5746/galactoarabinan/ | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| カラメル | 解説追加済み | 着色 | https://cosmileeurope.eu/inci/detail/2640/caramel/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| カリンエキス | 解説追加済み | 保湿・整肌 | https://kcia.or.kr/cid/search/ingd_view.php?no=261 | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| カリ含有石ケン素地 | 解説追加済み | 洗浄 | https://www.kankyo-hozen.co.jp/khlweb/wp-content/uploads/2022/02/Awaomoi-Makeup-soap-All-ingredients.pdf#page=1 | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| カルナウバロウ | 解説追加済み | 皮膜形成・エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/3787/copernicia-cerifera-cera/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| カルボキシメチルグルカンナトリウム | 解説追加済み | 増粘・粉体をまとめる | https://cir-safety.org/sites/default/files/microb092012rep.pdf | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| カンゾウ根エキス | 解説追加済み | 整肌・肌をなめらかに保つ | https://cosmileeurope.eu/inci/detail/6154/glycyrrhiza-glabra-root-extract/ | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| カンゾウ抽出末 | 解説追加済み | 湿潤 | https://www.vernal.co.jp/shop/g/g158533/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| カンゾウ葉エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/6150/glycyrrhiza-glabra-leaf-extract/ | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| カンテン | 解説追加済み | 粘度調整・結合 | https://cosmileeurope.eu/inci/detail/533/agar/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| キイチゴエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/27044/rubus-idaeus-fruit-extract/ | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| キサンタンガム | 解説追加済み | 増粘・乳化安定 | https://cir-safety.org/sites/default/files/microb092012rep.pdf | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| キサンタンヒドロキシプロピルトリモニウムクロリド | 解説追加済み | 増粘・保湿・髪の感触を整える | https://cir-safety.org/sites/default/files/microb092012rep.pdf | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| キシリチルグルコシド | 解説追加済み | 保湿 | https://cosmileeurope.eu/inci/detail/17014/xylitylglucoside/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| キダチアロエ葉エキス | 解説追加済み | 保湿・整肌 | https://cosmileeurope.eu/inci/detail/682/aloe-arborescens-leaf-extract/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| キャンデリラロウ | 解説追加済み | 硬さ・粘度調整・皮膜形成 | https://cosmileeurope.eu/inci/detail/17595/euphorbia-cerifera-cera/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| キュウリ果実エキス | 解説追加済み | 整肌・エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/3938/cucumis-sativus-fruit-extract/ | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| クインスシードエキス | 解説追加済み | 整肌・着香 | https://cosmileeurope.eu/inci/detail/13479/pyrus-cydonia-seed-extract/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| クエン酸トリエチル | 解説追加済み | 香料の基剤・防臭製品の処方 | https://cosmileeurope.eu/inci/detail/16392/triethyl-citrate/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| クマザサエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/14192/sasa-veitchii-leaf-extract/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| グリコーゲン | 解説追加済み | 保湿・整肌 | https://cosmileeurope.eu/inci/detail/6112/glycogen/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| クリサンテルムインジクムエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/3151/chrysanthellum-indicum-extract/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| グリシン | 解説追加済み | 整肌・保湿・pH調整 | https://journals.sagepub.com/doi/10.1177/1091581813507090 | 2026-12-04 | `b370796253e5a47ae2058aaefdcd4b71d4cac39d` | |
| クリスマムマリチマムカルス培養液 | 解説追加済み | 保湿 | https://www.aska-corp.jp/askanet/NetServlet?HD_ingredientCode=5479&bn=searchIngredientDetail、https://www.a-ms2.com/cms/wp-content/uploads/2020/05/be_release_facesheet.pdf | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| グリセリン脂肪酸エステル | 解説追加済み | 乳化・乳化安定化 | https://chemical.kao.com/content/dam/sites/kao/chemical-kao-com/jpja/pdf/technology/saicm/article_05/SafetySummary_jpja_GMFAE.pdf | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| グリチルリチン酸アンモニウム | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/904/ammonium-glycyrrhizate/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| グルコース | 解説追加済み | 保湿 | https://cosmileeurope.eu/inci/detail/5897/glucose/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| グルコサミン塩酸塩 | 解説追加済み | 毛髪コンディショニング・帯電防止 | https://cosmileeurope.eu/inci/detail/5893/glucosamine-hcl/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| グルコシルヘスペリジン | 解説追加済み | 保湿・整肌 | https://cosmileeurope.eu/inci/detail/5903/glucosyl-hesperidin/ | 2026-12-04 | `9fc6c4aab10f3051e549057efaa97ccf58bfb41c` | |
| グルコシルルチン | 解説追加済み | 酸化防止 | https://www.toyosugar.co.jp/functional_ingredients/item/cosmetic/rutin/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| グルコマンナン | 解説追加済み | 整肌・皮膚保護 | https://cosmileeurope.eu/inci/detail/5887/glucomannan/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| グルコン酸亜鉛 | 解説追加済み | 整肌・防臭 | https://cosmileeurope.eu/inci/detail/17111/zinc-gluconate/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| グルタミン酸ジ酢酸四ナトリウム | 解説追加済み | キレート | https://cosmileeurope.eu/inci/detail/17638/tetrasodium-glutamate-diacetate/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| クロルヒドロキシアルミニウム | 解説追加済み | 制汗 | https://www.lion.co.jp/ja/products/329 | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| クロルフェネシン | 解説追加済み | 防腐 | https://cosmileeurope.eu/inci/detail/3114/chlorphenesin/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| クロレラエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/3095/chlorella-vulgaris-extract/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| グンジョウ | 解説追加済み | 着色 | https://cosmileeurope.eu/inci/detail/3289/ci-77007/ | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| ケイ酸アルミニウム・マグネシウム | 解説追加済み | 増粘・分散安定 | https://www.vanderbiltminerals.com/products/veegum-pure/pc-veegum-magnesium-aluminum-silicate | 2026-12-04 | `428c84fc53bf5959a55edc7601f374b7999ac4cf` | |
| ゲッケイジュ葉エキス | 解説追加済み | 着香・使用感の調整 | https://cosmileeurope.eu/inci/detail/8110/laurus-nobilis-leaf-extract/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| ゲットウ葉エキス | 解説追加済み | 皮脂ケア | https://cosmileeurope.eu/inci/detail/21480/alpinia-zerumbet-leaf-extract/ | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| ゲンチアナエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/5824/gentiana-lutea-root-extract/ | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| ゲンノショウコエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/5841/geranium-thunbergii-flower-leaf-stem-extract/ | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| 酵母培養上澄液 | 未調査 | | | | | |
| 香料 | 解説追加済み | 着香・原料臭のマスキング | https://cosmileeurope.eu/inci/substancegroup/18/perfume-fragrances/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| コーン油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `b370796253e5a47ae2058aaefdcd4b71d4cac39d` | |
| コカミドプロピルベタイン | 解説追加済み | 洗浄・起泡補助 | https://cosmileeurope.eu/inci/detail/3599/cocamidopropyl-betaine/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| ココイルアラニンナトリウム | 解説追加済み | 洗浄・起泡 | https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-AMILITE-ACS-12-E-200729.pdf | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| ココイルアルギニンエチルPCA | 解説追加済み | 保湿 | https://www.acseine.co.jp/shop/pages/counseling_ingredient_detail_702.aspx | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| ココイルイセチオン酸ナトリウム | 解説追加済み | 洗浄 | https://cosmileeurope.eu/inci/detail/14723/sodium-cocoyl-isethionate/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| コハク酸ジエチルヘキシル | 解説追加済み | 肌をやわらかく保つ・溶剤 | https://journals.sagepub.com/doi/full/10.1177/1091581812447203、https://www.crodabeauty.com/en-gb/products/product/2505-crodamol_1_osu | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| コハク酸ジエトキシエチル | 解説追加済み | 製品の油分を構成する | https://www.pmda.go.jp/files/000240227.pdf#page=1199、https://blaunon.co.jp/wp/wp-content/uploads/2024/12/a5138ea1f63ad3c6861e7718bfa106b2.pdf#page=9 | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| コムギ胚芽油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `b370796253e5a47ae2058aaefdcd4b71d4cac39d` | |
| コメデンプン | 解説追加済み | 吸収・基剤・粘度調整 | https://cosmileeurope.eu/inci/detail/9979/oryza-sativa-starch/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| コメヌカエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/9955/oryza-sativa-bran-extract/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| コメヌカロウ | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/22413/oryza-sativa-bran-wax/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| コンフリーカルス培養エキス | 解説追加済み | 整肌 | https://www.holstein.co.jp/products/cosmetics/phytocelltec-symphytum/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| サイコエキスBS | 未調査 | | | | | |
| 酢酸ビニル・ビニルピロリドン共重合体 | 解説追加済み | 皮膜形成・結合 | https://cosmileeurope.eu/inci/detail/16954/vp-va-copolymer/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| サクラ葉エキス | 解説追加済み | 保湿 | https://www.shiseido.co.jp/sw/onlinestore/campaign/haku/all/20261201/、https://www.ichimaru.co.jp/dev/cosmetics/248 | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| ザクロ種子油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `b370796253e5a47ae2058aaefdcd4b71d4cac39d` | |
| サチャインチ油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `b370796253e5a47ae2058aaefdcd4b71d4cac39d` | |
| サッカロミセス培養溶解質液 | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/13946/saccharomyces-ferment-lysate-filtrate/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| サトウカエデエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/194/acer-saccharum-extract/ | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| サトウキビエキス | 解説追加済み | 保湿・整肌 | https://cosmileeurope.eu/inci/detail/14058/saccharum-officinarum-extract/ | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| サボンソウエキス | 解説追加済み | 洗浄 | https://cosmileeurope.eu/inci/detail/14158/saponaria-officinalis-leaf-extract/ | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| サリチル酸亜鉛 | 解説追加済み | 微生物の増殖抑制 | https://cosmileeurope.eu/inci/detail/17143/zinc-salicylate/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| 酸化クロム | 解説追加済み | 緑色の着色 | https://www.fda.gov/cosmetics/cosmetic-ingredient-names/color-additives-permitted-use-cosmetics、https://cosmileeurope.eu/inci/detail/3298/ci-77288/ | 2026-12-04 | `428c84fc53bf5959a55edc7601f374b7999ac4cf` | |
| 酸化スズ | 解説追加済み | 不透明化・基剤 | https://cosmileeurope.eu/inci/detail/16202/tin-oxide/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| 酸化鉄 | 解説追加済み | 着色・色味の調整 | https://www.fda.gov/cosmetics/cosmetic-ingredient-names/color-additives-permitted-use-cosmetics、https://patents.google.com/patent/JP6815066B2/ja | 2026-12-04 | `428c84fc53bf5959a55edc7601f374b7999ac4cf` | |
| 酸化マグネシウム | 解説追加済み | 吸収・pH調整 | https://cosmileeurope.eu/inci/detail/8548/magnesium-oxide/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| サンシュユ果実エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/3848/cornus-officinalis-fruit-extract/ | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| サンショウエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/17057/zanthoxylum-piperitum-fruit-extract/ | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| ジ(カプリル酸/カプリン酸)プロパンジオール | 解説追加済み | 油性基剤・クレンジング基剤 | https://finechemical-cosmetics.nisshin-oillio.com/product/detail/413/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| ジ(カプリル酸/カプリン酸)プロピレングリコール | 解説追加済み | 肌の水分蒸発を抑える | https://www.cir-safety.org/sites/default/files/PGEste_122014_FR.pdf | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| シア脂油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| ジイソステアリン酸グリセリル | 解説追加済み | 肌をやわらかく保つ | https://pubmed.ncbi.nlm.nih.gov/18273450/ | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| ジイソステアリン酸ポリエチレングリコール | 解説追加済み | 乳化・可溶化 | https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| ジイソステアリン酸ポリグリセリル | 解説追加済み | 乳化・肌をやわらかく保つ | https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| ジエチルアミノヒドロキシベンゾイル安息香酸ヘキシル | 解説追加済み | 紫外線吸収（UVA） | https://cosmileeurope.eu/inci/detail/4397/diethylamino-hydroxybenzoyl-hexyl-benzoate/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| ジェランガム | 解説追加済み | 増粘・乳化安定 | https://cir-safety.org/sites/default/files/microb092012rep.pdf | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| ジオレイン酸ポリグリセリル-10 | 解説追加済み | 乳化・肌をやわらかく保つ | https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| ジオレス-8リン酸ナトリウム | 未調査 | | | | | |
| ジカプリリルエーテル | 解説追加済み | エモリエント（肌を柔らかく保つ）・溶剤 | https://cosmileeurope.eu/inci/detail/4342/dicaprylyl-ether/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| ジカプリン酸ネオペンチルグリコール | 解説追加済み | 油分の感触を調整 | https://cosmetic-material-database.custhelp.com/app/answers/detail/a_id/559/~/vistanol-npgc | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| ジカプリン酸プロピレングリコール | 解説追加済み | 肌の水分蒸発を抑える・乳化 | https://www.cir-safety.org/sites/default/files/PGEste_122014_FR.pdf | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| ジカプリン酸ポリグリセリル-6 | 解説追加済み | 乳化・肌をやわらかく保つ | https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| シクロデキストリン | 解説追加済み | 吸収・成分の保持 | https://cosmileeurope.eu/inci/detail/4013/cyclodextrin/、https://www.ema.europa.eu/en/documents/scientific-guideline/questions-and-answers-cyclodextrins-used-excipients-medicinal-products-human-use_en.pdf#page=4 | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| シクロヘキサンジカルボン酸ビスエトキシジグリコール | 解説追加済み | 保湿・乳化安定化 | https://cosmileeurope.eu/inci/detail/1741/bis-ethoxydiglycol-cyclohexane-1-4-dicarboxylate/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| シクロメチコン | 解説追加済み | 感触調整・溶剤 | https://cir-reports.cir-safety.org/view-attachment/?id=dfd2fe01-8d74-ec11-8943-0022482f06a6 | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| シスツスモンスペリエンシス花/葉/茎エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/29807/cistus-monspeliensis-flower-leaf-stem-extract/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| ジステアリルジモニウムクロリド | 解説追加済み | 毛髪コンディショニング・帯電防止 | https://cosmileeurope.eu/inci/detail/5067/distearyldimonium-chloride/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| ジステアリン酸アルミニウム | 解説追加済み | 粘度調整・乳化安定化 | https://cosmileeurope.eu/inci/detail/763/aluminum-distearate/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| ジステアリン酸ソルビタン | 解説追加済み | 乳化 | https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6 | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| ジステアリン酸ポリエチレングリコール | 解説追加済み | 乳化・増粘 | https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| ジステアルジモニウムヘクトライト | 解説追加済み | 粘度調整 | https://cosmileeurope.eu/inci/detail/5050/disteardimonium-hectorite/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| システイン | 解説追加済み | 還元・酸化防止 | https://cosmileeurope.eu/inci/detail/4094/cysteine/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| シソ葉エキス | 解説追加済み | 整肌・着香 | https://cosmileeurope.eu/inci/detail/11457/perilla-frutescens-leaf-extract/ | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| シナノキエキス | 解説追加済み | 整肌・使用感の調整 | https://cosmileeurope.eu/inci/detail/16180/tilia-cordata-extract/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| ジヒドロキシプロピルアルギニン塩酸塩 | 解説追加済み | 保湿・毛髪コンディショニング | https://cosmileeurope.eu/inci/detail/4514/dihydroxypropyl-arginine-hcl/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| ジヒドロキシリグノセロイルフィトスフィンゴシン | 解説追加済み | 整肌・毛髪コンディショニング | https://cosmileeurope.eu/inci/detail/24082/dihydroxylignoceroyl-phytosphingosine/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| ジピバリン酸トリプロピレングリコール | 解説追加済み | 油性基剤 | https://patents.google.com/patent/JP2026146482A/ja | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| ジフェニルシロキシフェニルトリメチコン | 解説追加済み | 製品の油分を構成する | https://www.shinetsusilicone-global.com/guide/cosme/products/kf-56a/ | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| ジブチルヒドロキシトルエン | 解説追加済み | 酸化防止 | https://cosmileeurope.eu/inci/detail/1672/bht/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| ジペプチド-15 | 解説追加済み | 整肌・毛髪コンディショニング | https://cosmileeurope.eu/inci/detail/17986/dipeptide-15/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| ジベヘン酸グリセリル | 解説追加済み | 肌をやわらかく保つ | https://pubmed.ncbi.nlm.nih.gov/18273450/、https://webprod.hc-sc.gc.ca/nhpid-bdipsn/ingredReq?id=15985&lang=eng | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| ジペンタエリトリット脂肪酸エステル(1) | 解説追加済み | 油性基剤・つや | https://www.pmda.go.jp/files/000240227.pdf#page=1463、https://finechemical-cosmetics.nisshin-oillio.com/product/detail/427/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| ジポリヒドロキシステアリン酸ポリエチレングリコール-30 | 解説追加済み | 乳化 | https://www.crodabeauty.com/ja-jp/products/product/701-cithrol_1_dphs | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| ジポリヒドロキシステアリン酸ポリグリセリル-2 | 解説追加済み | 乳化 | https://promo.basf.com/campaign/Projetos/CaringForYou/Documentos/Cuidados%20de%20la%20Piel/Dehymuls%C2%AE%20PGPH.pdf | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| ジメチコノール | 解説追加済み | エモリエント（肌を柔らかく保つ）・消泡 | https://cosmileeurope.eu/inci/detail/4638/dimethiconol/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| シメチコン | 解説追加済み | 消泡 | https://cosmileeurope.eu/inci/detail/14485/simethicone/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| ジメチコンクロスポリマー | 解説追加済み | 増粘・感触調整 | https://www.dow.com/en-us/pdp.dowsil-9041-silicone-elastomer-blend.03169677z.html | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| ジメチルイソソルバイド | 解説追加済み | 溶剤・粘度調整 | https://cosmileeurope.eu/inci/detail/4692/dimethyl-isosorbide/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| ジメチルシロキサン・メチル(ウンデシルグリセリルエーテル)シロキサン共重合体 | 未調査 | | | | | |
| ジモルホリノピリダジノン | 未調査 | | | | | |
| ショ糖脂肪酸エステル | 解説追加済み | 乳化 | https://www.m-chemical.co.jp/products/departments/mcc/food/product/1200072_9356.html、https://cosmileeurope.eu/inci/detail/15694/sucrose-stearate/ | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| シラカバエキス | 解説追加済み | 着香（樹皮エキスの例） | https://cosmileeurope.eu/inci/detail/1651/betula-alba-bark-extract/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| シリコーン樹脂 | 解説追加済み | 皮膜形成 | https://patents.google.com/patent/WO2024228379A1 | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| シリル化処理無水ケイ酸 | 解説追加済み | 粘度調整・粉体の固まり防止 | https://cosmileeurope.eu/inci/detail/14428/silica-silylate/、https://products.evonik.com/assets/n_/us/AEROSIL_R_812_EN_TDS_GEN_52001199_en_US.pdf | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| シロツメクサエキス | 解説追加済み | 整肌・酸化防止 | https://cosmileeurope.eu/inci/detail/16424/trifolium-repens-extract/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| スイカズラ花エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/8401/lonicera-japonica-flower-extract/ | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| 水酸化アルミニウム | 解説追加済み | 不透明化・粘度調整 | https://cosmileeurope.eu/inci/detail/767/aluminum-hydroxide/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| 水酸化レシチン | 解説追加済み | 乳化・整肌 | https://cosmileeurope.eu/inci/detail/7124/hydroxylated-lecithin/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| スイゼンジノリ多糖体(サクラン) | 解説追加済み | 保湿 | https://www.gsmi.co.jp/product/ | 2026-12-04 | `428c84fc53bf5959a55edc7601f374b7999ac4cf` | |
| 水添ココグリセリル | 解説追加済み | エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/6603/hydrogenated-coco-glycerides/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| 水添ナタネ油アルコール | 解説追加済み | 乳化を安定させる・油分を補う | https://patents.google.com/patent/JP7886118B2/ja | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| 水添ナタネ油脂肪酸グリセリズ | 解説追加済み | 乳化 | https://cosmileeurope.eu/inci/detail/6707/hydrogenated-rapeseed-glycerides/ | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| 水添パーム核油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| 水添パーム油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| 水添ヒマシ油 | 解説追加済み | 油分にとろみを付ける・肌の水分蒸発を抑える | https://journals.sagepub.com/doi/pdf/10.1080/10915810701663150#page=6 | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| 水添ホスファチジルコリン | 解説追加済み | 乳化・整肌 | https://cosmileeurope.eu/inci/detail/6692/hydrogenated-phosphatidylcholine/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| 水添ポリイソブテン | 解説追加済み | エモリエント（肌を柔らかく保つ）・粘度調整 | https://cosmileeurope.eu/inci/detail/6702/hydrogenated-polyisobutene/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| 水添ヤシ油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| 水添リゾレシチン | 解説追加済み | 乳化・洗浄 | https://cosmileeurope.eu/inci/detail/6656/hydrogenated-lysolecithin/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| 水添レシチン | 解説追加済み | 乳化・整肌 | https://cosmileeurope.eu/inci/detail/6653/hydrogenated-lecithin/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| 水添野菜油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| スーパーオキシドジスムターゼ | 解説追加済み | 酸化防止・整肌 | https://cosmileeurope.eu/inci/detail/15738/superoxide-dismutase/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| スギナエキス | 解説追加済み | 収れん・エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/5271/equisetum-arvense-extract/ | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| スクレロチウムガム | 解説追加済み | 増粘・乳化安定 | https://cir-safety.org/sites/default/files/microb092012rep.pdf | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| ステアラルコニウムヘクトライト | 解説追加済み | 増粘・ゲル化 | https://cosmileeurope.eu/inci/detail/15435/stearalkonium-hectorite/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| ステアリルアルコール | 解説追加済み | 乳化安定・質感調整 | https://chemical.kao.com/ja/products/B0002310_ja/ | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| ステアリン酸コレステリル | 解説追加済み | 肌をやわらかく保つ・感触調整 | https://www.sccj-ifscc.com/library/glossary_detail/869 | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| ステアリン酸ジメチルアミノプロピルアミド | 解説追加済み | 毛髪コンディショニング・帯電防止 | https://cosmileeurope.eu/inci/detail/15455/stearamidopropyl-dimethylamine/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| ステアリン酸スクロース | 解説追加済み | 乳化 | https://cosmileeurope.eu/inci/detail/15694/sucrose-stearate/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| ステアリン酸ステアリル | 解説追加済み | 肌の水分蒸発を抑える・油分にとろみを付ける | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| ステアリン酸ポリエチレングリコール | 解説追加済み | 乳化・乳化安定化 | https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| ステアリン酸ポリエチレングリコール-6ソルビタン | 解説追加済み | 乳化 | https://patents.google.com/patent/JP5053557B2/ja | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| ステアリン酸ポリオキシエチレングリセリル | 解説追加済み | 乳化 | https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| ステアリン酸ポリグリセリル | 解説追加済み | 乳化 | https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| ステアリン酸マグネシウム | 解説追加済み | 粉体の固まり防止・基剤 | https://cosmileeurope.eu/inci/detail/8561/magnesium-stearate/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| ステアリン酸水添ヒマシ油 | 解説追加済み | 油分に硬さや粘りを付ける | https://nationalmimatsu.co.jp/product-details-ester1.html | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| ステアロイルオキシステアリン酸イソセチル | 解説追加済み | エモリエント（肌を柔らかく保つ）・粘度調整 | https://cosmileeurope.eu/inci/detail/7410/isocetyl-stearoyl-stearate/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| ステアロイルメチルタウリンナトリウム | 解説追加済み | 洗浄・起泡 | https://cosmileeurope.eu/inci/detail/14939/sodium-methyl-stearoyl-taurate/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| スピルリナプラテンシスエキス | 解説追加済み | 皮膚保護 | https://cosmileeurope.eu/inci/detail/15409/spirulina-platensis-extract/ | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| スフィンゴモナスエキス | 解説追加済み | 保湿 | https://www.co-op.ne.jp/cosmetics/element/detail.html?CD=8003211 | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| スルホコハク酸セテアリル二ナトリウム | 解説追加済み | 洗浄・起泡・乳化 | https://cosmileeurope.eu/inci/detail/4909/disodium-cetearyl-sulfosuccinate/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| セイヨウシロヤナギ樹皮エキス | 解説追加済み | 整肌・収れん | https://cosmileeurope.eu/inci/detail/14080/salix-alba-bark-extract/ | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| セイヨウニワトコエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/14125/sambucus-nigra-flower-extract/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| セイヨウネズ果実エキス | 解説追加済み | 着香・整肌 | https://cosmileeurope.eu/inci/detail/7669/juniperus-communis-fruit-extract/ | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| セスキイソステアリン酸ソルビタン | 解説追加済み | 乳化 | https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6 | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| セスキオレイン酸ソルビタン | 解説追加済み | 乳化 | https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6 | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| セタノール | 解説追加済み | 乳化安定化・粘度調整 | https://cosmileeurope.eu/inci/detail/2973/cetyl-alcohol/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| セチルエステルズ | 解説追加済み | 肌をやわらかく保つ | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| セチルジメチルブチル | 解説追加済み | エモリエント（肌を柔らかく保つ） | https://www.cir-safety.org/sites/default/files/FR_FattyEthers_122022.pdf | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| セチルポリエチレングリコール/ポリオキシプロピレン-10/1ジメチコン | 解説追加済み | 乳化 | https://www.shinetsusilicone-global.com/products/personalcare/products/polyether_modified_silicones.shtml | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| セチル硫酸ナトリウム | 解説追加済み | 洗浄・乳化 | https://cosmileeurope.eu/inci/detail/14674/sodium-cetyl-sulfate/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| セテアリルアルコール | 解説追加済み | 油性の基剤 | https://chemical.kao.com/ja/products/B0002289_ja/ | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| セテアリルグルコシド | 解説追加済み | 乳化 | https://cosmileeurope.eu/inci/detail/2903/cetearyl-glucoside/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| セテアレス-60ミリスチルグリコール | 解説追加済み | 乳化・洗浄 | https://cosmileeurope.eu/inci/detail/2888/ceteareth-60-myristyl-glycol/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| ゼニアオイエキス | 解説追加済み | 整肌・エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/8637/malva-sylvestris-extract/ | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| セバシン酸ジイソプロピル | 解説追加済み | 肌をやわらかく保つ・溶剤 | https://journals.sagepub.com/doi/full/10.1177/1091581812447203 | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| セリサイト | 解説追加済み | 粉体基剤・感触調整 | https://www.tayca.co.jp/jsc/product.html | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| セリシン | 解説追加済み | 整肌・毛髪コンディショニング | https://cosmileeurope.eu/inci/detail/14314/sericin/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| セルロースガム | 解説追加済み | 増粘・皮膜形成 | https://cosmileeurope.eu/inci/detail/2796/cellulose-gum/ | 2026-12-04 | `428c84fc53bf5959a55edc7601f374b7999ac4cf` | |
| セレシン | 解説追加済み | 硬さ・粘度調整・結合 | https://cosmileeurope.eu/inci/detail/2840/ceresin/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| センキュウエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/3583/cnidium-officinale-root-extract/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| センチフォリアバラ花エキス | 解説追加済み | 着香・整肌 | https://cosmileeurope.eu/inci/detail/13797/rosa-centifolia-flower-extract/ | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| センプクカエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/7292/inula-britannica-flower-extract/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| センブリエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/15747/swertia-japonica-extract/ | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| ソメイヨシノ葉エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/13365/prunus-yedoensis-leaf-extract/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| ダイズステロール | 解説追加済み | エモリエント（肌を柔らかく保つ）・整肌 | https://cosmileeurope.eu/inci/detail/6110/glycine-soja-sterols/ | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| ダイマージリノール酸(フィトステリル/イソステアリル/セチル/ステアリル/ベヘニル) | 解説追加済み | 油性基剤・つや | https://nipponseika-cosme.com/products/plandool-s | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| ダイマージリノール酸ダイマージリノレイル | 解説追加済み | エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/4580/dimer-dilinoleyl-dimer-dilinoleate/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| タウリン | 解説追加済み | pHの安定化 | https://cosmileeurope.eu/inci/detail/15877/taurine/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| タチジャコウソウ花/葉エキス | 解説追加済み | 着香・整肌 | https://cosmileeurope.eu/inci/detail/16168/thymus-vulgaris-flower-leaf-extract/ | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| タチバナ果皮エキス | 未調査 | | | | | |
| タベブイアインペチギノサ樹皮エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/15796/tabebuia-impetiginosa-bark-extract/ | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| ダマスクバラ花水 | 解説追加済み | 着香・整肌 | https://cosmileeurope.eu/inci/detail/13810/rosa-damascena-flower-water/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| タマリンドシードガム | 解説追加済み | 増粘・泡の感触調整 | https://www.glyloid.com/report/kiso_1/ | 2026-12-04 | `428c84fc53bf5959a55edc7601f374b7999ac4cf` | |
| タルク | 解説追加済み | 粉体基剤・すべりの調整 | https://cosmileeurope.eu/inci/detail/15804/talc/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| 炭酸ジアルキル(14,15) | 解説追加済み | 製品の油分を構成する | https://www.mhlw.go.jp/content/001455270.pdf#page=1769、https://patents.google.com/patent/JP7907037B2/en | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| 炭酸ナトリウム | 解説追加済み | pH調整 | https://cosmileeurope.eu/inci/detail/14651/sodium-carbonate/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| チアシード油 | 解説追加済み | 保湿・整肌 | https://cosmileeurope.eu/inci/detail/14096/salvia-hispanica-seed-oil/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| チオタウリン | 解説追加済み | 酸化防止 | https://cosmileeurope.eu/inci/detail/16133/thiotaurine/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| チャ種子油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| チューベロース多糖体 | 解説追加済み | 保湿・皮膜形成 | https://doi.org/10.1111/ics.70124 | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| チョウジエキス | 解説追加済み | 着香・収れん | https://cosmileeurope.eu/inci/detail/5532/eugenia-caryophyllus-flower-extract/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| ツバキ種子油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| テアニン | 解説追加済み | 保湿・整肌 | https://cosmileeurope.eu/inci/detail/16087/theanine/ | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| D-グルタミン酸 | 解説追加済み | 整肌 | https://www.shiseido.co.jp/aqua/d-amino/01/ | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| ディオスコレアパンタイカ根エキス | 解説追加済み | 保湿・エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/4790/dioscorea-panthaica-root-extract/ | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| デキストラン | 解説追加済み | 粉体をまとめる・かさを補う | https://cir-safety.org/sites/default/files/microb092012rep.pdf | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| デキストリン | 解説追加済み | 結合・粘度調整 | https://cosmileeurope.eu/inci/detail/4244/dextrin/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| デシルグルコシド | 解説追加済み | 洗浄 | https://cosmileeurope.eu/inci/detail/4177/decyl-glucoside/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| デシルテトラデカノール | 解説追加済み | エモリエント（肌を柔らかく保つ）・粘度調整 | https://cosmileeurope.eu/inci/detail/4192/decyltetradecanol/ | 2026-12-04 | `049a4db9255f83b7153bd9a5ea2b94771d3e3834` | |
| テトラ(カプリル/カプリン酸)ペンタエリスリチル | 解説追加済み | エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/17697/pentaerythrityl-tetracaprylate-tetracaprate/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| テトライソステアリン酸ソルベス-30 | 解説追加済み | 乳化・すすぎ補助 | https://www.nof.co.jp/contents/cosmeticlounge/material/unioxst30is.html | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| テトライソステアリン酸ペンタエリトリット | 解説追加済み | エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/11374/pentaerythrityl-tetraisostearate/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| テトライソブタン | 未調査 | | | | | |
| テトラオレイン酸ポリオキシエチレンソルビット | 解説追加済み | 乳化・すすぎ補助 | https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| テトラデセン | 解説追加済み | 溶剤・エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/16007/tetradecene/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| テトラヒドロキシプロピルエチレンジアミン | 解説追加済み | キレート | https://cosmileeurope.eu/inci/detail/16034/tetrahydroxypropyl-ethylenediamine/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| テトラヒドロテトラメチルシクロテトラシロキサン | 未調査 | | | | | |
| テトラペプチド-5 | 未調査 | | | | | |
| デヒドロ酢酸ナトリウム | 解説追加済み | 防腐 | https://cosmileeurope.eu/inci/detail/14746/sodium-dehydroacetate/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| テンチャエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/13913/rubus-suavissimus-leaf-extract/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| テンニンカ果実エキス | 解説追加済み | 保湿 | https://cosmileeurope.eu/inci/detail/13705/rhodomyrtus-tomentosa-fruit-extract/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| ドクダミエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/6534/houttuynia-cordata-extract/ | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| トゲキリンサイ/ヒヂリメン/ミツイシコンブ/ウスバアオノリ/ワカメエキス | 解説追加済み | 保湿 | https://www.ichimaru.co.jp/cosmetics/75、https://kohana-cosmetics.jp/product/ | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| トゲキリンサイ/ミツイシコンブ/ウスバアオノリエキス | 解説追加済み | 保湿 | https://cathy.co.jp/products_series/herbe-de-mer/、https://www.ichimaru.co.jp/cosmetics/88 | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| トランス-レスベラトロール | 解説追加済み | 酸化防止・皮膚保護 | https://cosmileeurope.eu/inci/detail/13641/resveratrol/ | 2026-12-04 | `80954f3e0608066ae7ccd5a87afed8cebb12f331` | |
| トリイソステアリン酸イソプロピルチタン | 解説追加済み | 乳化・エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/7522/isopropyl-titanium-triisostearate/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| トリイソステアリン酸グリセリル | 解説追加済み | 肌の水分蒸発を抑える・油性部分の増粘 | https://www.cir-safety.org/sites/default/files/trygly122017FAR.pdf | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| トリイソステアリン酸トリメチロールプロパン | 解説追加済み | 製品の油分を構成する | https://www.kak.co.jp/product/plant_petroleum_derived_ester/item_33、https://patents.google.com/patent/JP7714326B2/ja | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| トリイソステアリン酸ポリエチレングリコール-50水添ヒマシ油 | 解説追加済み | 可溶化 | https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| トリイソステアリン酸ポリオキシエチレングリセリル | 解説追加済み | 乳化・可溶化 | https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| トリイソステアリン酸ポリグリセリル-2 | 解説追加済み | 乳化・肌をやわらかく保つ | https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| トリイソステアリン酸水添ヒマシ油 | 解説追加済み | 油分・感触の調整 | https://nationalmimatsu.co.jp/product-details-ester1.html | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| トリエタノールアミン | 解説追加済み | pH調整・乳化補助 | https://cosmileeurope.eu/inci/detail/16384/triethanolamine/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| トリステアリン酸ソルビタン | 解説追加済み | 乳化 | https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6 | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| トリセテアレス-4リン酸 | 解説追加済み | 乳化・洗浄 | https://cosmileeurope.eu/inci/detail/16319/triceteareth-4-phosphate/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| トリプロピレングリコール | 解説追加済み | 保湿・乳化安定化 | https://cosmileeurope.eu/inci/detail/16566/tripropylene-glycol/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| トリベヘン酸グリセリル | 解説追加済み | 肌の水分蒸発を抑える | https://www.cir-safety.org/sites/default/files/trygly122017FAR.pdf | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| トリポリヒドロキシステアリン酸ジペンタエリスリチル | 解説追加済み | 皮膜形成・顔料分散 | https://finechemical-cosmetics.nisshin-oillio.com/product/detail/422/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| トリメチルシロキシケイ酸 | 解説追加済み | 皮膜形成・化粧持ちの調整 | https://www.shinetsusilicone-global.com/products/personalcare/pdf/KF/KF-7312J.pdf | 2026-12-04 | `428c84fc53bf5959a55edc7601f374b7999ac4cf` | |
| トリラウレス-4リン酸 | 解説追加済み | 乳化・洗浄 | https://cosmileeurope.eu/inci/detail/16452/trilaureth-4-phosphate/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| トレオニン | 解説追加済み | 整肌・保湿 | https://journals.sagepub.com/doi/10.1177/1091581813507090 | 2026-12-04 | `b370796253e5a47ae2058aaefdcd4b71d4cac39d` | |
| 2-アルキル-N-カルボキシメチル-N-ヒドロキシエチルイミダゾリニウムベタイン | 未調査 | | | | | |
| ニオイテンジクアオイ油 | 解説追加済み | 着香 | https://cosmileeurope.eu/inci/detail/18151/pelargonium-graveolens-oil/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| 乳酸桿菌/ハイビスカス花発酵液 | 解説追加済み | 保湿 | https://www.orbis.co.jp/cms/small/11010504/%E3%82%A2%E3%83%B3%E3%82%B3%E3%83%BC%E3%83%AB%EF%BC%86%E3%83%A6%E3%83%BC%E3%82%A6%E3%82%A9%E3%83%83%E3%82%B7%E3%83%A5%E9%85%8D%E5%90%88%E6%88%90%E5%88%86.pdf | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| 乳酸桿菌/ローヤルゼリー発酵液 | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/7859/lactobacillus-royal-jelly-ferment-filtrate/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| 乳酸桿菌/豆乳発酵液 | 解説追加済み | 保湿 | https://jp.rohto.com/resta/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| ノニ果汁 | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/9150/morinda-citrifolia-fruit-juice/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| パーム核脂肪酸ポリエチレングリコール-45グリセリル | 解説追加済み | 乳化 | https://cosmileeurope.eu/inci/detail/10847/peg-45-palm-kernel-glycerides/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| パーム核油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| パーム油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| バクチオール | 解説追加済み | 整肌・エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/1440/bakuchiol/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| バクモンドウエキス | 解説追加済み | 保湿 | https://www.nof.co.jp/contents/cosmeticlounge/material/ophiopogonbg.html | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| ハス種子乳酸菌発酵液 | 解説追加済み | 整肌 | https://shop.kohgendo.com/Form/Product/ProductDetail.aspx?cat=SUB&pid=MV-SK0404-SD01&shop=0 | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| ハチミツ | 解説追加済み | 保湿 | https://cosmileeurope.eu/inci/detail/22038/honey/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| ハチミツエキス | 解説追加済み | 保湿・整肌 | https://cosmileeurope.eu/inci/detail/22039/honey-extract/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| パチョリ葉油 | 解説追加済み | 着香 | https://cosmileeurope.eu/inci/detail/11887/pogostemon-cablin-leaf-oil/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| バチルアルコール | 解説追加済み | 乳化安定・油分の調整 | https://jp-surfactant.jp/proddb/product/30000088/ | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| ハベルレアロドペンシス葉エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/6228/haberlea-rhodopensis-leaf-extract/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| バラエキス | 解説追加済み | 保湿 | https://www.shiseido.co.jp/sw/onlinestore/campaign/haku/all/20261201/ | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| パラフィン | 解説追加済み | 硬さ・粘度調整 | https://cosmileeurope.eu/inci/detail/18766/paraffin/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| パラフェノールスルホン酸ナトリウム(二水和物) | 解説追加済み | 防臭・微生物の増殖抑制 | https://www.pmda.go.jp/files/000240227.pdf#page=2087、https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=383 | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| パラベン | 解説追加済み | 防腐 | https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:02009R1223-20160512 | 2026-12-04 | `b370796253e5a47ae2058aaefdcd4b71d4cac39d` | |
| バリン | 解説追加済み | 整肌・毛髪コンディショニング | https://cosmileeurope.eu/inci/detail/16808/valine/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| ハルパゴフィタム根エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/6247/harpagophytum-procumbens-root-extract/ | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| パルミチン酸イソプロピル | 解説追加済み | 肌をやわらかく保つ | https://promo.basf.com/campaign/Projetos/CaringForYou/Documentos/Geral/Isopropyl%20Palmitate.pdf | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| パルミチン酸グリコール | 解説追加済み | 不透明化・乳化 | https://cosmileeurope.eu/inci/detail/6130/glycol-palmitate/ | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| パルミチン酸セチル | 解説追加済み | 肌の水分蒸発を抑える | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| パルミチン酸デキストリン | 解説追加済み | 油の増粘・ゲル化 | https://www.chiba-seifun.co.jp/ct01/sc01_10/sc01_10_1/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| パルミトイルサルコシンナトリウム | 解説追加済み | 洗浄 | https://cosmileeurope.eu/inci/detail/15002/sodium-palmitoyl-sarcosinate/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| パルミトイルテトラペプチド-7 | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/10194/palmitoyl-tetrapeptide-7/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| パルミトイルトリペプチド-1 | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/26603/palmitoyl-tripeptide-1/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| バンブサアルンジナセア茎 | 解説追加済み | 研磨（茎の粉末の例） | https://cosmileeurope.eu/inci/detail/1450/bambusa-arundinacea-stem-powder/ | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| ヒアルロン酸ジメチルシラノール | 解説追加済み | 保湿・整肌 | https://cosmileeurope.eu/inci/detail/4748/dimethylsilanol-hyaluronate/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| ビート根エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/1635/beta-vulgaris-root-extract/ | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| ヒオウギエキス | 解説追加済み | 保湿 | https://www.ipsa.co.jp/products/skincare/emulsion/43374.html?color=3&lang=ja | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| ヒキオコシエキス(1) | 解説追加済み | 保湿 | https://www.pmda.go.jp/files/000240227.pdf#page=2140、https://www.shiseido.co.jp/sw/onlinestore/campaign/haku/all/20261201/ | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| ビサボロール | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/1814/bisabolol/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| ビスポリエチレングリコール-18メチルエーテルジメチルシラン | 解説追加済み | 保湿・べたつきの調整 | https://www.dow.com/en-us/pdp.dowsil-2501-cosmetic-wax.02364352z.html | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| ビターオレンジ花油 | 解説追加済み | 着香・整肌 | https://cosmileeurope.eu/inci/detail/3406/citrus-aurantium-amara-flower-oil/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| ビターオレンジ葉/枝油 | 解説追加済み | 着香 | https://cosmileeurope.eu/inci/detail/3411/citrus-aurantium-amara-leaf-twig-oil/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| ビタミンB12(シアノコバラミン) | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/3997/cyanocobalamin/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| ヒドロキシエチルウレア | 解説追加済み | 保湿 | https://cosmileeurope.eu/inci/detail/7106/hydroxyethyl-urea/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| ヒドロキシエチルセルロース | 解説追加済み | 増粘・皮膜形成 | https://cosmileeurope.eu/inci/detail/7114/hydroxyethylcellulose/、https://origin-www.ashland.com/industries/personal-and-home-care/oral-care/natrosol-hydroxyethylcellulose | 2026-12-04 | `428c84fc53bf5959a55edc7601f374b7999ac4cf` | |
| ヒドロキシステアリン酸コレステリル | 解説追加済み | 油分を補う・感触調整 | https://www.pmda.go.jp/files/000240227.pdf#page=2177、https://patents.google.com/patent/JP7907037B2/en | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| ヒドロキシプロピルグアーガム | 解説追加済み | 増粘・乳化安定化 | https://cosmileeurope.eu/inci/detail/7166/hydroxypropyl-guar/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| ヒドロキシプロピルセルロース | 解説追加済み | 皮膜形成・粘度調整 | https://cosmileeurope.eu/inci/detail/7182/hydroxypropylcellulose/ | 2026-12-04 | `428c84fc53bf5959a55edc7601f374b7999ac4cf` | |
| ヒドロキシプロピルデンプン | 解説追加済み | 粘度調整 | https://cosmileeurope.eu/inci/detail/7176/hydroxypropyl-starch/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| ヒドロキシプロピルデンプンリン酸 | 解説追加済み | 増粘・分散安定 | https://www.roquette.com/jp/view/content/35778/full/1/35506 | 2026-12-04 | `428c84fc53bf5959a55edc7601f374b7999ac4cf` | |
| ヒドロキシプロピルメチルセルロース | 解説追加済み | 粘度調整・皮膜形成 | https://cosmileeurope.eu/inci/detail/7169/hydroxypropyl-methylcellulose/ | 2026-12-04 | `428c84fc53bf5959a55edc7601f374b7999ac4cf` | |
| ヒドロキシプロリン | 解説追加済み | 整肌・毛髪コンディショニング | https://cosmileeurope.eu/inci/detail/7143/hydroxyproline/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| ヒドロキシメトキシベンゾフェノンスルホン酸3水塩 | 未調査 | | | | | |
| ヒドロキシメトキシベンゾフェノンスルホン酸ナトリウム | 解説追加済み | 紫外線吸収・光安定化 | https://cosmileeurope.eu/inci/detail/1579/benzophenone-5/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| ヒバマタエキス | 解説追加済み | 整肌・エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/5727/fucus-vesiculosus-extract/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| ピバリン酸イソデシル | 解説追加済み | 油分の感触を調整・顔料の分散 | https://www.mhlw.go.jp/content/001455270.pdf#page=2223、https://fuji-kasei-database.com/materials/00347/ | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| ビブリオアルギノリチクス培養液 | 解説追加済み | 保湿 | https://www.zenyaku.co.jp/product/detail/geleerich_lueur_em.html | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| ヒマシ油 | 解説追加済み | 肌の水分蒸発を抑える | https://journals.sagepub.com/doi/pdf/10.1080/10915810701663150#page=6 | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| ヒマシ油脂肪酸 | 未調査 | | | | | |
| ヒメフウロエキス | 解説追加済み | 整肌 | https://www.ichimaru.co.jp/cosmetics/257 | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| ヒラマメ種子エキス | 解説追加済み | 皮膚保護 | https://cosmileeurope.eu/inci/detail/8217/lens-esculenta-seed-extract/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| ビルベリー果実エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/16782/vaccinium-myrtillus-fruit-extract/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| ビルベリー葉エキス | 解説追加済み | 整肌・収れん | https://cosmileeurope.eu/inci/detail/16786/vaccinium-myrtillus-leaf-extract/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| ピログルタミン酸イソステアリン酸ポリオキシエチレン水添ヒマシ油 | 未調査 | | | | | |
| ピロリドンカルボン酸 | 解説追加済み | 保湿 | https://cosmileeurope.eu/inci/detail/10309/pca/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| ピロロキノリンジオントリカルボン酸二ナトリウム | 未調査 | | | | | |
| ピロ亜硫酸ナトリウム | 解説追加済み | 酸化防止 | https://cosmileeurope.eu/inci/detail/14925/sodium-metabisulfite/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| ビワ葉エキス | 解説追加済み | 整肌・皮膚保護 | https://cosmileeurope.eu/inci/detail/5291/eriobotrya-japonica-leaf-extract/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| フィトグリコーゲン | 解説追加済み | 保湿・整肌 | https://www.kewpie.co.jp/finechemical/pdf/plant/glycogen_sds.pdf、https://cosmileeurope.eu/inci/detail/6112/glycogen/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| フィトスフィンゴシン | 解説追加済み | 整肌・毛髪コンディショニング | https://cosmileeurope.eu/inci/detail/11660/phytosphingosine/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| フェニルアラニン | 解説追加済み | 整肌・保湿 | https://journals.sagepub.com/doi/10.1177/1091581813507090 | 2026-12-04 | `b370796253e5a47ae2058aaefdcd4b71d4cac39d` | |
| フェノールスルホン酸ナトリウム | 解説追加済み | 防臭・微生物の増殖抑制 | https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=383 | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| フェノキシエタノール | 解説追加済み | 防腐 | https://cosmileeurope.eu/inci/detail/11555/phenoxyethanol/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| ブチルカルバミン酸ヨウ化プロピニル | 解説追加済み | 防腐 | https://cosmileeurope.eu/inci/detail/7307/iodopropynyl-butylcarbamate/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| ブチルパラベン | 解説追加済み | 防腐 | https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:02009R1223-20160512 | 2026-12-04 | `b370796253e5a47ae2058aaefdcd4b71d4cac39d` | |
| ブッチャーブルームエキス | 解説追加済み | 整肌・収れん | https://cosmileeurope.eu/inci/detail/13929/ruscus-aculeatus-root-extract/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| ブドウ種子油 | 解説追加済み | 油分を補う・感触調整 | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `b370796253e5a47ae2058aaefdcd4b71d4cac39d` | |
| フユボダイジュ花エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/16182/tilia-cordata-flower-extract/ | 2026-12-04 | `2e7ab8f0107423c8e889dbda81ae9b0f1c18877b` | |
| フラーレン | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/5729/fullerenes/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| プルーン分解物 | 解説追加済み | 整肌 | https://www.ichimaru.co.jp/cosmetics/252 | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| フルオロケイ酸(マグネシウム/K) | 解説追加済み | 研磨 | https://cosmileeurope.eu/inci/detail/8555/magnesium-potassium-fluorosilicate/ | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| フルクトース | 解説追加済み | 保湿 | https://cosmileeurope.eu/inci/detail/5723/fructose/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| プルラン | 解説追加済み | 皮膜形成・結合 | https://cir-safety.org/sites/default/files/microb092012rep.pdf | 2026-12-04 | `59b8ed865d926fbaca74181884e750ea6e878597` | |
| プロピルパラベン | 解説追加済み | 防腐 | https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:02009R1223-20160512 | 2026-12-04 | `b370796253e5a47ae2058aaefdcd4b71d4cac39d` | |
| プロピレングリコール | 解説追加済み | 保湿・溶剤 | https://www.dow.com/en-us/pdp.propylene-glycol-cosmetic-grade-jsqi.385174z.html | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| プロポリスエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/13177/propolis-extract/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| プロリン | 解説追加済み | 整肌・毛髪コンディショニング | https://cosmileeurope.eu/inci/detail/13164/proline/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| ヘーゼルナッツ油 | 未調査 | | | | | |
| ヘキサ(ヒドロキシステアリン酸/ステアリン酸/ロジン酸)ジペンタエリスリチル | 解説追加済み | 油性基剤・つや | https://finechemical-cosmetics.nisshin-oillio.com/product/detail/427/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| ヘキサヒドロキシステアリン酸ジペンタエリスリチル | 解説追加済み | 油性基剤・感触調整 | https://finechemical-cosmetics.nisshin-oillio.com/product/detail/429/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| ヘチマエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/8413/luffa-cylindrica-fruit-extract/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| ベヘン酸 | 解説追加済み | 乳化・洗浄 | https://cosmileeurope.eu/inci/detail/1525/behenic-acid/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| ベヘン酸グリセリル | 解説追加済み | 乳化・肌をやわらかく保つ | https://cir-safety.org/sites/default/files/glyest122015FAR.pdf | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| ペポカボチャ種子油 | 解説追加済み | エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/3950/cucurbita-pepo-seed-oil/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| ベンガラ | 解説追加済み | 着色 | https://cosmileeurope.eu/inci/detail/3304/ci-77491/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| ペンテト酸5ナトリウム | 解説追加済み | キレート | https://cosmileeurope.eu/inci/detail/11412/pentasodium-pentetate/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| ホオノキ抽出液 | 未調査 | | | | | |
| ホスホリルオリゴ糖カルシウム | 解説追加済み | 保湿・整肌 | https://www.glico.com/nutrition/product/cosmetic/posca/ | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| ボタンエキス | 未調査 | | | | | |
| ホップエキス | 未調査 | | | | | |
| ポリアクリルアミド | 解説追加済み | 増粘・質感調整 | https://www.seppic.com/sites/seppic/files/2020/03/17/2020-seppic_index-beauty-care.pdf.pdf#page=25 | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| ポリアクリル酸アルキル | 解説追加済み | 粘度調整・乳化安定化 | https://cosmileeurope.eu/inci/detail/11948/poly-c10-30-alkyl-acrylate/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| ポリアクリル酸ナトリウム | 解説追加済み | 増粘・乳化安定 | https://my.basf.com/en-US/pdp/30531250 | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| ポリアクリル酸塩 | 解説追加済み | 粘度調整 | https://www.mhlw.go.jp/content/000839905.pdf#page=2433、https://patents.google.com/patent/JP6632056B2/ja | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| ポリアクリレート-13 | 解説追加済み | 増粘・質感調整 | https://www.seppic.com/sites/seppic/files/2020/03/17/2020-seppic_index-beauty-care.pdf.pdf#page=25 | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| ポリアクリロイルジメチルタウリンナトリウム | 解説追加済み | 増粘・質感調整 | https://www.clariant.com/en/Solutions/Products/2018/03/16/11/16/Aristoflex-Silk | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| ポリアスパラギン酸ナトリウム | 解説追加済み | 保湿・整肌 | https://cosmileeurope.eu/inci/detail/15043/sodium-polyaspartate/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| ポリイソブテン | 解説追加済み | 皮膜形成・粘度調整 | https://cosmileeurope.eu/inci/detail/12319/polyisobutene/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| ポリエチレン | 解説追加済み | 皮膜形成・粘度調整 | https://cosmileeurope.eu/inci/detail/12056/polyethylene/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| ポリエチレングリコール-9ポリジメチルシロキシエチルジメチコン | 解説追加済み | 乳化 | https://www.shinetsusilicone-global.com/products/personalcare/products/polyether_modified_silicones.shtml | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| ポリエチレングリコール-20グリセリル | 未調査 | | | | | |
| ポリエチレングリコール/ポリオキシプロピレン-20/22ブチルエーテルジメチコン | 解説追加済み | 乳化・感触調整 | https://www.shinetsusilicone-global.com/products/personalcare/products/polyether_modified_silicones.shtml | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| ポリエチレングリコール/ポリオキシプロピレン-300/55コポリマー | 解説追加済み | 界面活性剤 | https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=290 | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| ポリエチレングリコール/ポリオキシプロピレン/ポリブチレングリコール-8/5/3グリセリン | 解説追加済み | 保湿 | https://cosmileeurope.eu/inci/detail/11304/peg-ppg-polybutylene-glycol-8-5-3-glycerin/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| ポリエチレンワックス | 未調査 | | | | | |
| ポリオキシエチレン・ポリオキシプロピレンジメチルエーテル | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/11191/peg-ppg-14-7-dimethyl-ether/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| ポリオキシエチレン・ポリオキシプロピレンセチルエーテル | 未調査 | | | | | |
| ポリオキシエチレン・ポリオキシプロピレンデシルテトラデシルエーテル | 未調査 | | | | | |
| ポリオキシエチレン・ポリオキシプロピレンブチルエーテル | 未調査 | | | | | |
| ポリオキシエチレン・メチルポリシロキサン共重合体 | 解説追加済み | 乳化 | https://www.silicone.jp/catalog/pdf/pc_j.pdf、https://www.co-op.ne.jp/cosmetics/element/detail.html?CD=8008211 | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| ポリオキシエチレンアラキジルエーテル | 解説追加済み | 乳化・洗浄 | https://cosmileeurope.eu/inci/detail/1106/arachideth-20/ | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| ポリオキシエチレンアルキル(12~15)エーテルリン酸(8E.O.) | 未調査 | | | | | |
| ポリオキシエチレンイソセチルエーテル | 解説追加済み | 乳化・洗浄 | https://cosmileeurope.eu/inci/detail/7394/isoceteth-20/ | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| ポリオキシエチレンオクチルドデシルエーテル | 解説追加済み | 乳化・可溶化 | https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20OD-20 | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| ポリオキシエチレンコカミド | 解説追加済み | 洗浄・乳化 | https://cosmileeurope.eu/inci/detail/10946/peg-6-cocamide/ | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| ポリオキシエチレンコレステリルエーテル | 解説追加済み | 乳化・可溶化 | https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| ポリオキシエチレンジメチコン | 解説追加済み | 整肌・毛髪コンディショニング | https://cosmileeurope.eu/inci/detail/10333/peg-10-dimethicone/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| ポリオキシエチレンステアリルエーテル | 解説追加済み | 乳化 | https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| ポリオキシエチレンステアリルエーテルリン酸 | 解説追加済み | 乳化・洗浄 | https://mhlw-grants.niph.go.jp/system/files/2006/064041/200637057A/200637057A0012.pdf#page=3、https://cosmileeurope.eu/inci/detail/15500/steareth-3-phosphate/ | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| ポリオキシエチレンセチルエーテル | 解説追加済み | 乳化・可溶化 | https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| ポリオキシエチレンセチルエーテルリン酸 | 解説追加済み | 乳化 | https://www.jpec.gr.jp/detail%3Dnormal%26date%3Dsafetydata/ha/dapo19.html | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| ポリオキシエチレンセテアリルエーテル | 解説追加済み | 乳化・洗浄 | https://cosmileeurope.eu/inci/detail/2865/ceteareth-20/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| ポリオキシエチレンフィトスタノール | 未調査 | | | | | |
| ポリオキシエチレンフィトステロール | 解説追加済み | 乳化・可溶化 | https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| ポリオキシエチレンベヘニルエーテル | 解説追加済み | 乳化 | https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| ポリオキシエチレンポリオキシプロピレングリセリルエーテル(24E.O.)(24P.O.) | 解説追加済み | 保湿・溶剤 | https://www.nof.co.jp/files/product/catalog/sogo/20190501.pdf#page=54、https://www.pmda.go.jp/files/000240227.pdf#page=2592 | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| ポリオキシエチレンメチルエーテルジメチコン | 解説追加済み | 乳化・整肌 | https://cosmileeurope.eu/inci/detail/10389/peg-11-methyl-ether-dimethicone/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| ポリオキシエチレンメチルグルコシド | 解説追加済み | 保湿 | https://www.nof.co.jp/contents/cosmeticlounge/material/macbiobridemg.html、https://cosmileeurope.eu/inci/detail/8946/methyl-gluceth-10/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| ポリオキシエチレンラウリルエーテル | 解説追加済み | 乳化・洗浄 | https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| ポリオキシエチレンラウリルエーテルリン酸 | 解説追加済み | 洗浄・乳化 | https://cosmileeurope.eu/inci/detail/14868/sodium-laureth-4-phosphate/ | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| ポリオキシブチレン(15)ポリオキシエチレン(44)ジメチルダイマージオールエーテル | 未調査 | | | | | |
| ポリオキシブチレンポリグリセリンステアリルエーテル | 未調査 | | | | | |
| ポリオキシプロピレン-2コカミド | 解説追加済み | 洗浄・粘度調整 | https://cosmileeurope.eu/inci/detail/12907/ppg-2-cocamide/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| ポリオキシプロピレンメチルグルコシド | 解説追加済み | 保湿・整肌 | https://www.nof.co.jp/contents/cosmeticlounge/material/macbiobridemg.html、https://cosmileeurope.eu/inci/detail/12852/ppg-10-methyl-glucose-ether/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| ポリクオタニウム-6 | 解説追加済み | 帯電防止・皮膜形成 | https://www.cir-safety.org/sites/default/files/polyqu092021.pdf | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| ポリクオタニウム-7 | 解説追加済み | 皮膜形成・帯電防止 | https://cosmileeurope.eu/inci/detail/12438/polyquaternium-7/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| ポリクオタニウム-10 | 解説追加済み | 髪の指通り・感触を整える | https://www.dow.com/ja-jp/pdp.ucare-polymer-jr-400.084959z.html | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| ポリグリセリル-4ラウリルエーテル | 解説追加済み | 乳化 | https://cosmileeurope.eu/inci/detail/12219/polyglyceryl-4-lauryl-ether/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| ポリソルベート65 | 解説追加済み | 乳化 | https://cosmileeurope.eu/inci/detail/12496/polysorbate-65/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| ポリビニルアルコール | 解説追加済み | 皮膜形成・増粘 | https://www.m-chemical.co.jp/products/departments/mcc/food/product/1205825_9356.html | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| ポリプロピレングリコール | 解説追加済み | 溶剤・整肌 | https://cosmileeurope.eu/inci/detail/13125/ppg-7/ | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| ポリメタクリル酸メチル | 解説追加済み | 皮膜形成 | https://cosmileeurope.eu/inci/detail/12336/polymethyl-methacrylate/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| ポリメタクリロイルオキシエチルホスホリルコリン液 | 未調査 | | | | | |
| ポリリシノレイン酸ポリグリセリル-6 | 解説追加済み | 乳化 | https://cosmileeurope.eu/inci/detail/12272/polyglyceryl-6-polyricinoleate/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| マイクロクリスタリンワックス | 解説追加済み | 硬さ・粘度調整 | https://cosmileeurope.eu/inci/detail/22305/microcrystalline-wax/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| マルトデキストリン | 解説追加済み | 結合・吸収 | https://cosmileeurope.eu/inci/detail/8624/maltodextrin/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| マンゴスチン樹皮エキス | 解説追加済み | 保湿 | https://www.ipsa.co.jp/on/demandware.static/-/Sites-IPSA-Library/ja_JP/dwf1104c54/mig/release/pdf/20250528_2.pdf | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| マンニトール | 解説追加済み | 保湿・結合 | https://cosmileeurope.eu/inci/detail/8681/mannitol/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| ミシマサイコ根エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/1947/bupleurum-falcatum-root-extract/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| ミツイシコンブ/ワカメエキス | 解説追加済み | 保湿用原料の構成成分 | https://www.ichimaru.co.jp/cosmetics/75、https://patents.google.com/patent/WO2018074606A1/ja | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| ミリスチルアルコール | 解説追加済み | 油性の基剤 | https://chemical.kao.com/ja/products/B0002271_ja/ | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| ミリスチン酸イソセチル | 解説追加済み | 肌の水分蒸発を抑える | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| ミリスチン酸オクチルドデシル | 解説追加済み | 肌の水分蒸発を抑える | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| ミリスチン酸ポリグリセリル-10 | 解説追加済み | 乳化・肌をやわらかく保つ | https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| ミリスチン酸ミリスチル | 解説追加済み | 肌の水分蒸発を抑える | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| ミリストイルメチルタウリンナトリウム | 解説追加済み | 洗浄・起泡 | https://www.nikkol.cn/index.asp?categoryid=73&id=420&page=details | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| 無水亜硫酸ナトリウム | 解説追加済み | 酸化防止 | https://cosmileeurope.eu/inci/detail/15126/sodium-sulfite/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| ムラサキ根エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/8378/lithospermum-erythrorhizon-root-extract/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| メタリン酸ナトリウム | 解説追加済み | キレート・pHの安定化 | https://cosmileeurope.eu/inci/detail/14926/sodium-metaphosphate/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| メチオニン | 解説追加済み | 整肌・毛髪コンディショニング | https://cosmileeurope.eu/pl/inci/szczegoly/8874/methionine/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| メチコン | 解説追加済み | 粉体の表面を水になじみにくくする | https://www.shinetsusilicone-global.com/guide/cosme/products/kf-99-p/ | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| メチル・トリフロロプロピルシクロポリシロキサン | 未調査 | | | | | |
| メチルタウリンナトリウム | 未調査 | | | | | |
| メチルトリメチコン | 解説追加済み | 感触調整・揮発性の基材 | https://www.shinetsusilicone-global.com/products/personalcare/pdf/TMF/TMF-1.5.pdf、https://www.shinetsusilicone-global.com/guide/cosme/products/kp-549/ | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| メチルハイドロジェンポリシロキサン | 解説追加済み | 皮膜形成 | https://cosmileeurope.eu/inci/detail/6570/hydrogen-dimethicone/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| メチルパラベン | 解説追加済み | 防腐 | https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:02009R1223-20160512 | 2026-12-04 | `b370796253e5a47ae2058aaefdcd4b71d4cac39d` | |
| メチルフェニルポリシロキサン | 解説追加済み | つや・油分のなじみの調整 | https://patentimages.storage.googleapis.com/f2/2b/04/74786863cd52cb/WO2020209169A1.pdf#page=7、https://www.silicone.jp/catalog/pdf/pc_j.pdf | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| メドウフォーム油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `b370796253e5a47ae2058aaefdcd4b71d4cac39d` | |
| メトキシケイヒ酸エチルヘキシル | 解説追加済み | 紫外線吸収（UVB） | https://cosmileeurope.eu/inci/detail/5484/ethylhexyl-methoxycinnamate/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| メマツヨイグサ種子エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/9673/oenothera-biennis-seed-extract/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| メリロートエキス | 解説追加済み | 着香・収れん | https://cosmileeurope.eu/inci/detail/8779/melilotus-officinalis-extract/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| モノパルミチン酸ソルビタン | 解説追加済み | 乳化 | https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6 | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| モモ葉エキス | 解説追加済み | 保湿・整肌 | https://cosmileeurope.eu/inci/detail/13339/prunus-persica-leaf-extract/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| ヤシ脂肪酸アルギニン | 解説追加済み | 洗浄 | https://www.ahs.ajinomoto.com/products/cosme/cosme_list.html | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| ヤシ脂肪酸スクロース | 解説追加済み | 乳化・整肌 | https://cosmileeurope.eu/inci/detail/15671/sucrose-cocoate/ | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| ヤシ油アルキルグルコシド | 解説追加済み | 洗浄・起泡 | https://cosmileeurope.eu/inci/detail/3641/coco-glucoside/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| ヤシ油脂肪酸N-メチルエタノールアミド | 解説追加済み | 起泡補助・粘度調整 | https://cosmileeurope.eu/inci/detail/3595/cocamide-methyl-mea/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| ヤシ油脂肪酸ジエタノールアミド | 解説追加済み | 起泡補助・増粘 | https://cosmileeurope.eu/inci/detail/3592/cocamide-dea/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| ヤシ油脂肪酸ポリオキシエチレンソルビタン | 解説追加済み | 乳化・洗浄 | https://cosmileeurope.eu/inci/detail/10616/peg-20-sorbitan-cocoate/ | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| ユズ果実エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/3478/citrus-junos-fruit-extract/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| ユリエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/8283/lilium-candidum-bulb-extract/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| ヨーグルト液(牛乳) | 解説追加済み | 毛髪コンディショニング・皮膚保護 | https://cosmileeurope.eu/inci/detail/17029/yogurt-filtrate/ | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| ライチー種子エキス | 未調査 | | | | | |
| ラウラミドプロピルベタイン | 解説追加済み | 洗浄・起泡補助 | https://cosmileeurope.eu/inci/detail/8005/lauramidopropyl-betaine/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| ラウラミンオキシド | 解説追加済み | 洗浄・起泡補助 | https://cosmileeurope.eu/inci/detail/8012/lauramine-oxide/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| ラウリルグリコール酢酸ナトリウム | 未調査 | | | | | |
| ラウリルグルコースカルボン酸ナトリウム | 解説追加済み | 洗浄 | https://cosmileeurope.eu/inci/detail/14902/sodium-lauryl-glucose-carboxylate/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| ラウリルグルコシド | 解説追加済み | 洗浄 | https://cosmileeurope.eu/inci/detail/8133/lauryl-glucoside/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| ラウリル硫酸ナトリウム | 解説追加済み | 洗浄・起泡 | https://cosmileeurope.eu/inci/detail/14906/sodium-lauryl-sulfate/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| ラウリン酸グリセリル | 解説追加済み | 乳化・肌をやわらかく保つ | https://cir-safety.org/sites/default/files/glyest122015FAR.pdf | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| ラウリン酸ソルビタン | 解説追加済み | 乳化 | https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6 | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| ラウリン酸プロピレングリコール | 解説追加済み | 肌をやわらかく保つ・乳化 | https://www.cir-safety.org/sites/default/files/PGEste_122014_FR.pdf | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| ラウリン酸ポリエチレングリコール-80ソルビタン | 解説追加済み | 洗浄 | https://cosmileeurope.eu/inci/detail/11128/peg-80-sorbitan-laurate/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| ラウリン酸ミリスチン酸ジエタノールアミド | 未調査 | | | | | |
| ラウレス硫酸ナトリウム | 解説追加済み | 洗浄・起泡 | https://cosmileeurope.eu/inci/detail/14857/sodium-laureth-sulfate/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| ラウロイルグルタミン酸ジ(オクチルドデシル/フィトステリル/ベヘニル) | 解説追加済み | 肌をやわらかく保つ | https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| ラウロイルグルタミン酸ジ(コレステリル・オクチルドデシル) | 解説追加済み | 肌をやわらかく保つ | https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| ラウロイルグルタミン酸ジ(フィトステリル/オクチルドデシル) | 解説追加済み | 肌をやわらかく保つ | https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| ラウロイルグルタミン酸ジオクチルドデセス-2 | 未調査 | | | | | |
| ラウロイルリシン | 解説追加済み | 整肌・粘度調整 | https://cosmileeurope.eu/inci/detail/8096/lauroyl-lysine/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| ラノリン | 解説追加済み | 油分を補い、肌をやわらかく保つ | https://www.yamakei.jp/product/lanolin/ | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| ラノリンアルコール | 解説追加済み | 肌をやわらかく保つ・乳化 | https://cosmileeurope.eu/inci/detail/7962/lanolin-alcohol/ | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| ラフィノース水和物 | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/13599/raffinose/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| ラベンダー花エキス | 解説追加済み | 着香・使用感の調整 | https://cosmileeurope.eu/inci/detail/8184/lavandula-angustifolia-flower-extract/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| ラベンダー油 | 解説追加済み | 着香 | https://cosmileeurope.eu/inci/detail/8190/lavandula-angustifolia-oil/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| リシノレイン酸セチル | 解説追加済み | 肌の水分蒸発を抑える | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| 硫酸アルミニウムカリウム | 解説追加済み | 制汗・収れん | https://cosmileeurope.eu/inci/detail/12604/potassium-alum/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| 硫酸ナトリウム | 解説追加済み | 粘度調整・基剤 | https://cosmileeurope.eu/inci/detail/15123/sodium-sulfate/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| 硫酸バリウム | 解説追加済み | 白色着色・不透明化 | https://cosmileeurope.eu/inci/detail/1465/barium-sulfate/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| 硫酸マグネシウム | 解説追加済み | 粘度調整・基剤 | https://cosmileeurope.eu/inci/detail/8562/magnesium-sulfate/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| 硫酸亜鉛 | 解説追加済み | 収れん | https://cosmileeurope.eu/inci/detail/17146/zinc-sulfate/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| 硫酸銅 | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/3802/copper-sulfate/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| リンゴ果実培養細胞エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/8630/malus-domestica-fruit-cell-culture-extract/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| リンゴ酸 | 解説追加済み | pH調整 | https://cosmileeurope.eu/inci/detail/8603/malic-acid/、https://anzeninfo.mhlw.go.jp/anzen/gmsds/6915-15-7.html | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| リンゴ酸ジイソステアリル | 解説追加済み | 肌をやわらかく保つ | https://www.cir-safety.org/sites/default/files/Malate092012rep.pdf#page=9 | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| ルイボスエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/1254/aspalathus-linearis-extract/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| レイシエキス | 解説追加済み | 皮膚保護 | https://cosmileeurope.eu/inci/detail/5772/ganoderma-lucidum-extract/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| レシチン | 解説追加済み | 乳化・エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/8209/lecithin/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| レモングラス葉/茎エキス | 未調査 | | | | | |
| レンゲソウエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/1326/astragalus-sinicus-extract/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| ロイシン | 解説追加済み | 整肌・毛髪コンディショニング | https://cosmileeurope.eu/inci/detail/8252/leucine/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| ローズヒップ油 | 解説追加済み | エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/13789/rosa-canina-fruit-oil/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| ローズ水 | 解説追加済み | 着香 | https://www.to-plan.co.jp/product/beauty/lotion.html | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| ローマカミツレ花油 | 解説追加済み | 着香・整肌 | https://cosmileeurope.eu/inci/detail/1068/anthemis-nobilis-flower-oil/ | 2026-12-04 | `08a55b53aa18c8ca77ca4d0e2d215569f78f67ca` | |
| (C9-12)アルカン | 解説追加済み | 溶剤・エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/2333/c9-12-alkane/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| (C12-20)アルキルグルコシド | 解説追加済み | 乳化・洗浄 | https://cosmileeurope.eu/inci/detail/2189/c12-20-alkyl-glucoside/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| (C13,14)イソパラフィン | 解説追加済み | 溶剤・エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/2193/c13-14-isoparaffin/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| (C14-22)アルコール | 解説追加済み | 乳化用原料の一部 | https://www.seppic.com/sites/seppic/files/2024/04/15/beauty-care-index-2024.pdf | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| (C20-22)アルコール | 解説追加済み | 乳化用原料の一部 | https://www.seppic.com/sites/seppic/files/2024/04/15/beauty-care-index-2024.pdf | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| (C20-40)パレス-10 | 解説追加済み | 乳化・洗浄 | https://cosmileeurope.eu/inci/detail/2258/c20-40-pareth-10/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| (アクリルアミド/アクリロイルジメチルタウリンナトリウム)コポリマー | 解説追加済み | 増粘・質感調整 | https://www.seppic.com/sites/seppic/files/2020/03/17/2020-seppic_index-beauty-care.pdf.pdf#page=25 | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| (アクリル酸/アクリル酸アルキル(C10-30))コポリマー | 未調査 | | | | | |
| (アクリル酸ヒドロキシエチル/アクリロイルジメチルタウリンナトリウム)コポリマー | 解説追加済み | 増粘・乳化安定 | https://www.seppic.com/sites/seppic/files/2020/03/17/2020-seppic_index-beauty-care.pdf.pdf#page=25 | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| (アクリレーツ/アクリル酸アルキル(C10-30))クロスポリマー | 解説追加済み | 増粘・乳化安定 | https://journals.sagepub.com/doi/full/10.1177/1091581817707927 | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| (アクリロイルジメチルタウリンアンモニウム/メタクリル酸ベヘネス-25)クロスポリマー | 解説追加済み | 増粘・ゲル化 | https://www.clariant.com/en/products/aristoflex-hmb | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| (エイコサン二酸/テトラデカン二酸)ポリグリセリル-10 | 解説追加済み | 肌の水分蒸発を抑える・髪の感触を整える | https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| (カプリル酸/カプリン酸)ヤシアルキル | 解説追加済み | エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/3639/coco-caprylate-caprate/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| (ジメチコン/ビニルジメチコン)クロスポリマー | 解説追加済み | 増粘・感触調整 | https://www.shinetsusilicone-global.com/products/personalcare/products/silicone_gels.shtml | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| (ジメチルアクリルアミド/アクリロイルジメチルタウリンナトリウム)クロスポリマー | 未調査 | | | | | |
| (スチレン/ビニルピロリドン)コポリマー | 解説追加済み | 皮膜形成・不透明化 | https://cosmileeurope.eu/inci/detail/15652/styrene-vp-copolymer/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| (チタン/酸化チタン)焼結物 | 未調査 | | | | | |
| (フッ化/水酸化/酸化)/(マグネシウム/K/ケイ素) | 未調査 | | | | | |
| (ベヘン酸/エイコサン二酸)グリセリル | 解説追加済み | エモリエント（肌を柔らかく保つ）・乳化 | https://cosmileeurope.eu/inci/detail/5974/glyceryl-behenate-eicosadioate/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| (マレイン酸/ビニルアルコール)コポリマーナトリウム | 解説追加済み | 皮膜形成・結合 | https://cosmileeurope.eu/inci/detail/14915/sodium-ma-vinyl-alcohol-copolymer/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| (ラウリン酸/ミリスチン酸)トリエタノールアミン | 未調査 | | | | | |
| (乳酸/グリコール酸)コポリマー | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/7750/lactic-acid-glycolic-acid-copolymer/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| 1,2-ヘキサンジオール | 解説追加済み | 溶剤・整肌 | https://cosmileeurope.eu/inci/detail/5/1-2-hexanediol/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| 亜硫酸水素ナトリウム | 解説追加済み | 酸化防止 | https://cosmileeurope.eu/inci/detail/14570/sodium-bisulfite/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| 異性化糖 | 解説追加済み | 保湿 | https://cosmileeurope.eu/inci/detail/13941/saccharide-isomerate/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| 雲母チタン | 解説追加済み | 真珠光沢・色調調整 | https://www.sccj-ifscc.com/library/glossary_detail/1197 | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| 液化石油ガス | 解説追加済み | 噴射剤 | https://patentimages.storage.googleapis.com/e9/dd/54/0b8de2299ab620/EP4331685A1.pdf#page=6 | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| 架橋ポリスチレン | 解説追加済み | 粉体基剤・感触調整 | https://patents.google.com/patent/JP3587759B2/ja | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| 架橋型アルキルポリエーテル変性シリコーン | 未調査 | | | | | |
| 架橋型シリコーン・網状型シリコーンブロック共重合体 | 解説追加済み | 粘度・使用感の調整 | https://www.silicone.jp/catalog/pdf/pc_j.pdf、https://cosmileeurope.eu/inci/detail/16873/vinyl-dimethicone-methicone-silsesquioxane-crosspolymer/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| 架橋型ポリエーテル変性シリコーン混合物 | 未調査 | | | | | |
| 海塩 | 解説追加済み | 洗浄補助（スクラブ）・整肌 | https://cosmileeurope.eu/inci/detail/22800/sea-salt/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| 海藻エキス(5) | 解説追加済み | 保湿 | https://www.ichimaru.co.jp/cosmetics/266 | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| 甘草フラボノイド | 解説追加済み | 保湿 | https://www.acseine.co.jp/shop/g/g4900421003610/ | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| 吸着精製ラノリン | 解説追加済み | クリームなどの油性基材 | https://www.mhlw.go.jp/file/06-Seisakujouhou-11120000-Iyakushokuhinkyoku/300329yakutenki_1.pdf#page=250、https://yamakei.b-smile.jp/item-detail/1634355 | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| 桑黄抽出液 | 解説追加済み | 保湿・整肌 | https://www.sansho-pharma.com/products/materialslist/pdf/sanshopharma_materialslist.pdf#page=2 | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| 軽質イソパラフィン | 解説追加済み | 油性基剤・溶剤 | https://www.silicone.jp/guide/cosme/products/ksg-42a/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| 軽質流動イソパラフィン | 未調査 | | | | | |
| 月見草油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| 硬化油 | 解説追加済み | エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/6760/hydrogenated-vegetable-oil/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| 紅茶エキス | 解説追加済み | 保湿 | https://www.c-roland.co.jp/products/tea-beaute/ | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| 高融点パラフィン(2) | 未調査 | | | | | |
| 高融点マイクロクリスタリンワックス | 解説追加済み | 硬さ・粘度調整 | https://www.pmda.go.jp/files/000240227.pdf#page=1193、https://patents.google.com/patent/JP2022110846A/ja | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| 合成ワックス | 解説追加済み | 硬さ・粘度調整・結合 | https://cosmileeurope.eu/inci/detail/15771/synthetic-wax/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| 合成金雲母 | 解説追加済み | 粉体基剤・粘度調整 | https://cosmileeurope.eu/inci/detail/15764/synthetic-fluorphlogopite/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| 重質流動イソパラフィン | 未調査 | | | | | |
| 銅クロロフィリンナトリウム | 解説追加済み | 着色 | https://precision.fda.gov/uniisearch/srs/unii/1D276TYV9O、https://cosmileeurope.eu/inci/detail/3285/ci-75810/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| 粘度調整剤 | 未調査 | | | | | |
| 白金 | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/17262/platinum/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| 飽和脂肪酸グリセリル | 未調査 | | | | | |
| β-カロチン | 解説追加済み | 着色 | https://cosmileeurope.eu/inci/detail/1640/beta-carotene/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |

### 名称対応の確認候補（範囲外・未変更）

- `アクリル酸・メタクリル酸アルキル共重合体` と `(アクリレーツ/アクリル酸アルキル(C10-30))クロスポリマー` は別の選択名として残っています。[住友精化の原料解説](https://www.sumitomoseika.co.jp/productarticles/seq12/)では、同社の該当原料について外原規名と化粧品表示名の対応を明示。カタログ全製品の原料規格や採用理由が同じとは未確認なので、今回の統合は行いません。

- 表示名の確認候補（バッチ24、変更なし）: サクラ葉エキス／ソメイヨシノ葉エキス。一丸ファルコスの「サクラエキス B」は一つの原料規格で「サクラ葉抽出液」（部外品）と「ソメイヨシノ葉エキス」（化粧品）を併記する。各製品で同じ樹種・部位・規格を用いるとは確認できないため、統合・改名せず、出典の確認できた用途のみ追記した。 https://www.ichimaru.co.jp/dev/cosmetics/248
