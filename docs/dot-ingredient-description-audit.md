# 成分解説の調査台帳

- 基点: `54c0e5da1fd868cda3afd58f15c567b4969af75a`（v0.9.44）
- 開始日: 2026-12-04（日本時間）
- 対象: 男女両カタログを現行の `dictionaryForCatalog()` で展開した959項目のうち、用途が未確認だった643項目。既存解説316項目は維持。
- 内訳: 未調査0 / 調査中0 / 解説追加済み638 / 判断保留5
- 並び: 現行の成分索引と同じ順。対象643件の調査は全件完了。判断保留の行は根拠不足の理由を記載し、アプリ上は従来どおり「用途の確認中」を維持。
- 出典校正: バッチ04のアジピン酸・コハク酸ジエチルヘキシル・セバシン酸ジイソプロピル・アスパラゴプシスアルマタエキスについて、審議段階の資料から同じ定義・用途を確認した最終報告へリンクを更新。解説本文は不変。
- 出典追認: ポリオキシプロピレンメチルグルコシドのPPG-10規格の保湿用途は、原料メーカーLubrizolの Glucam P-10 Humectant の資料（https://www.lubrizol.com/solutions/products/beauty/detail-pages/glucam-p-10-humectant ）も確認。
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
| 酵母培養上澄液 | 判断保留 | 配合目的は未確認 | https://www.mhlw.go.jp/web/t_doc?dataId=00tc5776&dataType=1&pageNo=1、https://maison.kose.co.jp/site/onebykose/g/gMUVE、https://patents.google.com/patent/JP6523615B2/ja | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | 添加物名と製品表示は確認。特許の特定の培養上澄液と同じ原料規格・配合目的とは確認できず、酵母固形分や溶解質の用途は流用しなかった。 |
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
| サイコエキスBS | 解説追加済み | 保湿 | https://www.shiseido.co.jp/dprogram/product/lotion_emulsion/vitalizing_clear_lotion/ | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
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
| ジオレス-8リン酸ナトリウム | 解説追加済み | 乳化 | https://www.nikkol.cn/index.asp?categoryid=69&page=category、https://patents.google.com/patent/JP2026016767A/en | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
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
| ジメチルシロキサン・メチル(ウンデシルグリセリルエーテル)シロキサン共重合体 | 解説追加済み | 油性基剤・感触調整 | https://www.pmda.go.jp/files/000240227.pdf#page=1477、https://patents.google.com/patent/JP6037715B2/ja | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
| ジモルホリノピリダジノン | 解説追加済み | 光安定化 | https://cosmileeurope.eu/de/inci/inhaltsstoff/4752/dimorpholinopyridazinone/ | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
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
| タチバナ果皮エキス | 解説追加済み | 保湿 | https://club.cosmeonline.com/product/849 | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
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
| テトライソブタン | 解説追加済み | 油性基剤 | https://patents.google.com/patent/JP2021172607A/en | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
| テトラオレイン酸ポリオキシエチレンソルビット | 解説追加済み | 乳化・すすぎ補助 | https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| テトラデセン | 解説追加済み | 溶剤・エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/16007/tetradecene/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| テトラヒドロキシプロピルエチレンジアミン | 解説追加済み | キレート | https://cosmileeurope.eu/inci/detail/16034/tetrahydroxypropyl-ethylenediamine/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| テトラヒドロテトラメチルシクロテトラシロキサン | 解説追加済み | 粉体の表面処理 | https://patents.google.com/patent/WO2022019144A1/ja、https://www.mhlw.go.jp/content/000839905.pdf#page=1877 | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
| テトラペプチド-5 | 解説追加済み | 保湿 | https://www.obagi.co.jp/derma-powerx | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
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
| 2-アルキル-N-カルボキシメチル-N-ヒドロキシエチルイミダゾリニウムベタイン | 解説追加済み | 洗浄・起泡補助 | https://chemical.kao.com/ja/products/B0001644_ja/、https://www.mhlw.go.jp/content/000839905.pdf#page=466 | 2026-12-04 | `3102f0c36dac8b3ac31a8931b4505611204aff9a` | |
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
| ヒドロキシメトキシベンゾフェノンスルホン酸3水塩 | 解説追加済み | 紫外線吸収・光安定化 | https://www.pmda.go.jp/files/000240227.pdf#page=2191、https://cosmileeurope.eu/inci/detail/1578/benzophenone-4/ | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
| ヒドロキシメトキシベンゾフェノンスルホン酸ナトリウム | 解説追加済み | 紫外線吸収・光安定化 | https://cosmileeurope.eu/inci/detail/1579/benzophenone-5/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| ヒバマタエキス | 解説追加済み | 整肌・エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/5727/fucus-vesiculosus-extract/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| ピバリン酸イソデシル | 解説追加済み | 油分の感触を調整・顔料の分散 | https://www.mhlw.go.jp/content/001455270.pdf#page=2223、https://fuji-kasei-database.com/materials/00347/ | 2026-12-04 | `8cfe16b3b45c80a74eef5f639a15c128e71c5370` | |
| ビブリオアルギノリチクス培養液 | 解説追加済み | 保湿 | https://www.zenyaku.co.jp/product/detail/geleerich_lueur_em.html | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| ヒマシ油 | 解説追加済み | 肌の水分蒸発を抑える | https://journals.sagepub.com/doi/pdf/10.1080/10915810701663150#page=6 | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| ヒマシ油脂肪酸 | 解説追加済み | 洗浄（ナトリウム塩・カリウム塩の例） | https://cosmileeurope.eu/inci/detail/14668/sodium-castorate/、https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=320 | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
| ヒメフウロエキス | 解説追加済み | 整肌 | https://www.ichimaru.co.jp/cosmetics/257 | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| ヒラマメ種子エキス | 解説追加済み | 皮膚保護 | https://cosmileeurope.eu/inci/detail/8217/lens-esculenta-seed-extract/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| ビルベリー果実エキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/16782/vaccinium-myrtillus-fruit-extract/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| ビルベリー葉エキス | 解説追加済み | 整肌・収れん | https://cosmileeurope.eu/inci/detail/16786/vaccinium-myrtillus-leaf-extract/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| ピログルタミン酸イソステアリン酸ポリオキシエチレン水添ヒマシ油 | 解説追加済み | 可溶化 | https://www.nihon-emulsion.co.jp/products/detail/PYROTER%20CPI-40 | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
| ピロリドンカルボン酸 | 解説追加済み | 保湿 | https://cosmileeurope.eu/inci/detail/10309/pca/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| ピロロキノリンジオントリカルボン酸二ナトリウム | 解説追加済み | 保湿・整肌 | https://www.obagi.co.jp/derma-powerx、https://episteme-net.com/products/detail/stemscience_oil | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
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
| ヘーゼルナッツ油 | 解説追加済み | 保湿・エモリエント（肌を柔らかく保つ） | https://www.kaseihin.co.jp/securewp/wp-content/uploads/2025/06/TX008022_Hazelnut_Oil_Refined_JPN_ver2.pdf | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
| ヘキサ(ヒドロキシステアリン酸/ステアリン酸/ロジン酸)ジペンタエリスリチル | 解説追加済み | 油性基剤・つや | https://finechemical-cosmetics.nisshin-oillio.com/product/detail/427/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| ヘキサヒドロキシステアリン酸ジペンタエリスリチル | 解説追加済み | 油性基剤・感触調整 | https://finechemical-cosmetics.nisshin-oillio.com/product/detail/429/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| ヘチマエキス | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/8413/luffa-cylindrica-fruit-extract/ | 2026-12-04 | `04532efe42b3f01eafc9aacd1cc7c165fa15d2a2` | |
| ベヘン酸 | 解説追加済み | 乳化・洗浄 | https://cosmileeurope.eu/inci/detail/1525/behenic-acid/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| ベヘン酸グリセリル | 解説追加済み | 乳化・肌をやわらかく保つ | https://cir-safety.org/sites/default/files/glyest122015FAR.pdf | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| ペポカボチャ種子油 | 解説追加済み | エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/3950/cucurbita-pepo-seed-oil/ | 2026-12-04 | `a3db597e18b58c0a45c9ec32722ddbb2c1e542e8` | |
| ベンガラ | 解説追加済み | 着色 | https://cosmileeurope.eu/inci/detail/3304/ci-77491/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| ペンテト酸5ナトリウム | 解説追加済み | キレート | https://cosmileeurope.eu/inci/detail/11412/pentasodium-pentetate/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| ホオノキ抽出液 | 解説追加済み | 保湿 | https://www.kobayashi.co.jp/seihin/kmn_lq/、https://patents.google.com/patent/JP2024005500A/ja | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
| ホスホリルオリゴ糖カルシウム | 解説追加済み | 保湿・整肌 | https://www.glico.com/nutrition/product/cosmetic/posca/ | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| ボタンエキス | 解説追加済み | 保湿・整肌 | https://www.ichimaru.co.jp/dev/cosmetics/126、https://www.anvj.co.jp/docs/2019%E6%A4%8D%E7%89%A9%E5%9B%B3%E9%91%91%E5%85%A8%E6%88%90%E5%88%86.pdf | 2026-12-04 | `3102f0c36dac8b3ac31a8931b4505611204aff9a` | |
| ホップエキス | 解説追加済み | 保湿 | https://www.co-op.ne.jp/cosmetics/stuff/detail.html?JAN=4902220591435、https://www.ichimaru.co.jp/dev/cosmetics/66 | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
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
| ポリエチレングリコール-20グリセリル | 判断保留 | 配合目的は未確認 | https://prtimes.jp/main/html/rd/p/000000143.000089283.html、https://precision.fda.gov/uniisearch/srs/unii/MJV0165YY8 | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | 現行の採録名の配合目的は未確認。参照資料で見つかったPEG-20グリセリル脂肪酸エステル類は、脂肪酸名を含まない対象表示と同一だと確認できないため流用しなかった。 |
| ポリエチレングリコール/ポリオキシプロピレン-20/22ブチルエーテルジメチコン | 解説追加済み | 乳化・感触調整 | https://www.shinetsusilicone-global.com/products/personalcare/products/polyether_modified_silicones.shtml | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| ポリエチレングリコール/ポリオキシプロピレン-300/55コポリマー | 解説追加済み | 界面活性剤 | https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=290 | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| ポリエチレングリコール/ポリオキシプロピレン/ポリブチレングリコール-8/5/3グリセリン | 解説追加済み | 保湿 | https://cosmileeurope.eu/inci/detail/11304/peg-ppg-polybutylene-glycol-8-5-3-glycerin/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| ポリエチレンワックス | 解説追加済み | 油性基剤・粉体の感触調整 | https://patents.google.com/patent/JP2003201216A/ja、https://jp.mitsuichemicals.com/jp/special/hi-wax/index.htm | 2026-12-04 | `3102f0c36dac8b3ac31a8931b4505611204aff9a` | |
| ポリオキシエチレン・ポリオキシプロピレンジメチルエーテル | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/11191/peg-ppg-14-7-dimethyl-ether/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| ポリオキシエチレン・ポリオキシプロピレンセチルエーテル | 解説追加済み | 乳化 | https://www.nof.co.jp/files/product/catalog/sogo/20190501.pdf#page=63、https://cosmileeurope.eu/inci/detail/13070/ppg-4-ceteth-20/ | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
| ポリオキシエチレン・ポリオキシプロピレンデシルテトラデシルエーテル | 解説追加済み | 乳化・可溶化 | https://blaunon.co.jp/wp/wp-content/uploads/2022/08/4e56ec8b3ac80b94af997b175d1a4f21.pdf#page=22 | 2026-12-04 | `3102f0c36dac8b3ac31a8931b4505611204aff9a` | |
| ポリオキシエチレン・ポリオキシプロピレンブチルエーテル | 解説追加済み | 可溶化・整肌 | https://www.nof.co.jp/files/product/catalog/sogo/20190501.pdf#page=63、https://cosmileeurope.eu/inci/detail/12896/ppg-17-buteth-17/ | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
| ポリオキシエチレン・メチルポリシロキサン共重合体 | 解説追加済み | 乳化 | https://www.silicone.jp/catalog/pdf/pc_j.pdf、https://www.co-op.ne.jp/cosmetics/element/detail.html?CD=8008211 | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| ポリオキシエチレンアラキジルエーテル | 解説追加済み | 乳化・洗浄 | https://cosmileeurope.eu/inci/detail/1106/arachideth-20/ | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| ポリオキシエチレンアルキル(12~15)エーテルリン酸(8E.O.) | 判断保留 | 配合目的は未確認 | https://www.pmda.go.jp/files/000240227.pdf#page=2467、https://sekkisei.jp/site/blue/g/gMESV/ | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | 外原規で炭素数とリン酸エステルの定義を確認。類似のアルキル鎖や付加数の異なる原料の用途は見つかったが、本規格に対応する化粧品用途の根拠は確認できなかった。 |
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
| ポリオキシエチレンフィトスタノール | 解説追加済み | 乳化 | https://www.pmda.go.jp/files/000240227.pdf#page=2533、https://cosmileeurope.eu/inci/detail/17821/peg-25-phytostanol/ | 2026-12-04 | `3102f0c36dac8b3ac31a8931b4505611204aff9a` | |
| ポリオキシエチレンフィトステロール | 解説追加済み | 乳化・可溶化 | https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| ポリオキシエチレンベヘニルエーテル | 解説追加済み | 乳化 | https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| ポリオキシエチレンポリオキシプロピレングリセリルエーテル(24E.O.)(24P.O.) | 解説追加済み | 保湿・溶剤 | https://www.nof.co.jp/files/product/catalog/sogo/20190501.pdf#page=54、https://www.pmda.go.jp/files/000240227.pdf#page=2592 | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| ポリオキシエチレンメチルエーテルジメチコン | 解説追加済み | 乳化・整肌 | https://cosmileeurope.eu/inci/detail/10389/peg-11-methyl-ether-dimethicone/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| ポリオキシエチレンメチルグルコシド | 解説追加済み | 保湿 | https://www.nof.co.jp/contents/cosmeticlounge/material/macbiobridemg.html、https://cosmileeurope.eu/inci/detail/8946/methyl-gluceth-10/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| ポリオキシエチレンラウリルエーテル | 解説追加済み | 乳化・洗浄 | https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf | 2026-12-04 | `2a9a365081b8faee3a434b9c99e723f18b4d2117` | |
| ポリオキシエチレンラウリルエーテルリン酸 | 解説追加済み | 洗浄・乳化 | https://cosmileeurope.eu/inci/detail/14868/sodium-laureth-4-phosphate/ | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| ポリオキシブチレン(15)ポリオキシエチレン(44)ジメチルダイマージオールエーテル | 解説追加済み | 使用感の調整 | https://patents.google.com/patent/JP2026043846A/ja | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
| ポリオキシブチレンポリグリセリンステアリルエーテル | 判断保留 | 配合目的は未確認 | https://patents.google.com/patent/JP5068091B2/ja、https://patents.google.com/patent/JP4630496B2/ja | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | 同系列のポリオキシブチレンポリグリセリンアルキルエーテルは乳化用途があるが、ステアリル品の規格と役割を直接対応づけられる資料を確認できなかった。 |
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
| ポリメタクリロイルオキシエチルホスホリルコリン液 | 解説追加済み | 保湿 | https://www.cbon.co.jp/net/g/gA0001958/ | 2026-12-04 | `3102f0c36dac8b3ac31a8931b4505611204aff9a` | |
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
| メチル・トリフロロプロピルシクロポリシロキサン | 解説追加済み | 油性基剤・はっ水性の調整 | https://patents.google.com/patent/JP2020132527A/ja | 2026-12-04 | `3102f0c36dac8b3ac31a8931b4505611204aff9a` | |
| メチルタウリンナトリウム | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/14943/sodium-methyltaurate/ | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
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
| ライチー種子エキス | 解説追加済み | 整肌 | https://wave-b2b.com/product.php?id=239、https://www.oryza.co.jp/cms/wp-content/uploads/2019/07/EN-FLY-CosmeHerbest-LITCHI-T-701HN.pdf | 2026-12-04 | `3102f0c36dac8b3ac31a8931b4505611204aff9a` | |
| ラウラミドプロピルベタイン | 解説追加済み | 洗浄・起泡補助 | https://cosmileeurope.eu/inci/detail/8005/lauramidopropyl-betaine/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| ラウラミンオキシド | 解説追加済み | 洗浄・起泡補助 | https://cosmileeurope.eu/inci/detail/8012/lauramine-oxide/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| ラウリルグリコール酢酸ナトリウム | 解説追加済み | 洗浄 | https://patents.google.com/patent/JP2008231346A/ja | 2026-12-04 | `3102f0c36dac8b3ac31a8931b4505611204aff9a` | |
| ラウリルグルコースカルボン酸ナトリウム | 解説追加済み | 洗浄 | https://cosmileeurope.eu/inci/detail/14902/sodium-lauryl-glucose-carboxylate/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| ラウリルグルコシド | 解説追加済み | 洗浄 | https://cosmileeurope.eu/inci/detail/8133/lauryl-glucoside/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| ラウリル硫酸ナトリウム | 解説追加済み | 洗浄・起泡 | https://cosmileeurope.eu/inci/detail/14906/sodium-lauryl-sulfate/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| ラウリン酸グリセリル | 解説追加済み | 乳化・肌をやわらかく保つ | https://cir-safety.org/sites/default/files/glyest122015FAR.pdf | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| ラウリン酸ソルビタン | 解説追加済み | 乳化 | https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6 | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| ラウリン酸プロピレングリコール | 解説追加済み | 肌をやわらかく保つ・乳化 | https://www.cir-safety.org/sites/default/files/PGEste_122014_FR.pdf | 2026-12-04 | `1698300f5356a90eebf2f829849a7873f910d06d` | |
| ラウリン酸ポリエチレングリコール-80ソルビタン | 解説追加済み | 洗浄 | https://cosmileeurope.eu/inci/detail/11128/peg-80-sorbitan-laurate/ | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| ラウリン酸ミリスチン酸ジエタノールアミド | 解説追加済み | 起泡補助・粘度調整 | https://cosmileeurope.eu/inci/detail/8001/lauramide-myristamide-dea/ | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
| ラウレス硫酸ナトリウム | 解説追加済み | 洗浄・起泡 | https://cosmileeurope.eu/inci/detail/14857/sodium-laureth-sulfate/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| ラウロイルグルタミン酸ジ(オクチルドデシル/フィトステリル/ベヘニル) | 解説追加済み | 肌をやわらかく保つ | https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| ラウロイルグルタミン酸ジ(コレステリル・オクチルドデシル) | 解説追加済み | 肌をやわらかく保つ | https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| ラウロイルグルタミン酸ジ(フィトステリル/オクチルドデシル) | 解説追加済み | 肌をやわらかく保つ | https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf | 2026-12-04 | `ebd4693fe2481a72906b8b374bf3effab90d105f` | |
| ラウロイルグルタミン酸ジオクチルドデセス-2 | 解説追加済み | 溶剤・処方の安定化 | https://ahs-amisoft.jp/html/user_data/assets/pdf/others/inci/LGOD-2%28H%29_INCI_JP.pdf、https://cores-ec.site/ceralabo/products/detail/1163 | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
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
| レモングラス葉/茎エキス | 解説追加済み | 保湿 | https://www.seims.co.jp/shop/g/g4582692463272/、https://www.ichimaru.co.jp/dev/cosmetics/222 | 2026-12-04 | `3102f0c36dac8b3ac31a8931b4505611204aff9a` | |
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
| (アクリル酸/アクリル酸アルキル(C10-30))コポリマー | 解説追加済み | 増粘 | https://patents.google.com/patent/JP2016023150A/ja | 2026-12-04 | `3102f0c36dac8b3ac31a8931b4505611204aff9a` | |
| (アクリル酸ヒドロキシエチル/アクリロイルジメチルタウリンナトリウム)コポリマー | 解説追加済み | 増粘・乳化安定 | https://www.seppic.com/sites/seppic/files/2020/03/17/2020-seppic_index-beauty-care.pdf.pdf#page=25 | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| (アクリレーツ/アクリル酸アルキル(C10-30))クロスポリマー | 解説追加済み | 増粘・乳化安定 | https://journals.sagepub.com/doi/full/10.1177/1091581817707927 | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| (アクリロイルジメチルタウリンアンモニウム/メタクリル酸ベヘネス-25)クロスポリマー | 解説追加済み | 増粘・ゲル化 | https://www.clariant.com/en/products/aristoflex-hmb | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| (エイコサン二酸/テトラデカン二酸)ポリグリセリル-10 | 解説追加済み | 肌の水分蒸発を抑える・髪の感触を整える | https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf | 2026-12-04 | `6a5b7aba647c2a77312521dcab9631d933080ea4` | |
| (カプリル酸/カプリン酸)ヤシアルキル | 解説追加済み | エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/3639/coco-caprylate-caprate/ | 2026-12-04 | `5596cdb1666c20f23a33d72bee9512f76b670cfd` | |
| (ジメチコン/ビニルジメチコン)クロスポリマー | 解説追加済み | 増粘・感触調整 | https://www.shinetsusilicone-global.com/products/personalcare/products/silicone_gels.shtml | 2026-12-04 | `b07d2cb678b38e2e60089b356188d5d5b65e9c56` | |
| (ジメチルアクリルアミド/アクリロイルジメチルタウリンナトリウム)クロスポリマー | 解説追加済み | 増粘 | https://patentimages.storage.googleapis.com/d6/88/f2/0b9d3c40a9b294/JP2015120682A.pdf#page=13 | 2026-12-04 | `3102f0c36dac8b3ac31a8931b4505611204aff9a` | |
| (スチレン/ビニルピロリドン)コポリマー | 解説追加済み | 皮膜形成・不透明化 | https://cosmileeurope.eu/inci/detail/15652/styrene-vp-copolymer/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| (チタン/酸化チタン)焼結物 | 解説追加済み | 着色 | https://patents.google.com/patent/JP2021063051A/ja | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
| (フッ化/水酸化/酸化)/(マグネシウム/K/ケイ素) | 解説追加済み | 粉体基剤・色調調整 | https://www.cosfa.co.jp/business/cosmetics/products/sst6/ | 2026-12-04 | `3102f0c36dac8b3ac31a8931b4505611204aff9a` | |
| (ベヘン酸/エイコサン二酸)グリセリル | 解説追加済み | エモリエント（肌を柔らかく保つ）・乳化 | https://cosmileeurope.eu/inci/detail/5974/glyceryl-behenate-eicosadioate/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| (マレイン酸/ビニルアルコール)コポリマーナトリウム | 解説追加済み | 皮膜形成・結合 | https://cosmileeurope.eu/inci/detail/14915/sodium-ma-vinyl-alcohol-copolymer/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| (ラウリン酸/ミリスチン酸)トリエタノールアミン | 解説追加済み | 洗浄・起泡 | https://www.pmda.go.jp/files/000240227.pdf#page=3118、https://patents.google.com/patent/JP2537060B2/ja | 2026-12-04 | `15c21f7cb6119dfb97a66394cfb1ea8d5c2ed654` | |
| (乳酸/グリコール酸)コポリマー | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/7750/lactic-acid-glycolic-acid-copolymer/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| 1,2-ヘキサンジオール | 解説追加済み | 溶剤・整肌 | https://cosmileeurope.eu/inci/detail/5/1-2-hexanediol/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| 亜硫酸水素ナトリウム | 解説追加済み | 酸化防止 | https://cosmileeurope.eu/inci/detail/14570/sodium-bisulfite/ | 2026-12-04 | `58c1c64c691e0b54fbeb2bb89d33be05684b0a5c` | |
| 異性化糖 | 解説追加済み | 保湿 | https://cosmileeurope.eu/inci/detail/13941/saccharide-isomerate/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| 雲母チタン | 解説追加済み | 真珠光沢・色調調整 | https://www.sccj-ifscc.com/library/glossary_detail/1197 | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| 液化石油ガス | 解説追加済み | 噴射剤 | https://patentimages.storage.googleapis.com/e9/dd/54/0b8de2299ab620/EP4331685A1.pdf#page=6 | 2026-12-04 | `a3ff2f9bbe88774398c6e88a508b0654b4a5f414` | |
| 架橋ポリスチレン | 解説追加済み | 粉体基剤・感触調整 | https://patents.google.com/patent/JP3587759B2/ja | 2026-12-04 | `5274d479b419a9458879b5b590bd2fd4fd324387` | |
| 架橋型アルキルポリエーテル変性シリコーン | 解説追加済み | 乳化・油相の増粘 | https://www.silicone.jp/guide/cosme/products/ksg-310/、https://patents.google.com/patent/JP2024033067A/ja | 2026-12-04 | `3102f0c36dac8b3ac31a8931b4505611204aff9a` | |
| 架橋型シリコーン・網状型シリコーンブロック共重合体 | 解説追加済み | 粘度・使用感の調整 | https://www.silicone.jp/catalog/pdf/pc_j.pdf、https://cosmileeurope.eu/inci/detail/16873/vinyl-dimethicone-methicone-silsesquioxane-crosspolymer/ | 2026-12-04 | `21506c178f913edc7f7577a24e93f9652b3b57e7` | |
| 架橋型ポリエーテル変性シリコーン混合物 | 解説追加済み | 乳化・油相の増粘 | https://www.silicone.jp/guide/cosme/products/ksg-210/ | 2026-12-04 | `3102f0c36dac8b3ac31a8931b4505611204aff9a` | |
| 海塩 | 解説追加済み | 洗浄補助（スクラブ）・整肌 | https://cosmileeurope.eu/inci/detail/22800/sea-salt/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| 海藻エキス(5) | 解説追加済み | 保湿 | https://www.ichimaru.co.jp/cosmetics/266 | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| 甘草フラボノイド | 解説追加済み | 保湿 | https://www.acseine.co.jp/shop/g/g4900421003610/ | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| 吸着精製ラノリン | 解説追加済み | クリームなどの油性基材 | https://www.mhlw.go.jp/file/06-Seisakujouhou-11120000-Iyakushokuhinkyoku/300329yakutenki_1.pdf#page=250、https://yamakei.b-smile.jp/item-detail/1634355 | 2026-12-04 | `d56ebf6acb22dbe68c65b23488b9f215e18d56c2` | |
| 桑黄抽出液 | 解説追加済み | 保湿・整肌 | https://www.sansho-pharma.com/products/materialslist/pdf/sanshopharma_materialslist.pdf#page=2 | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| 軽質イソパラフィン | 解説追加済み | 油性基剤・溶剤 | https://www.silicone.jp/guide/cosme/products/ksg-42a/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| 軽質流動イソパラフィン | 解説追加済み | 溶剤・油性基剤 | https://patents.google.com/patent/JP2008184413A/ja | 2026-12-04 | `3102f0c36dac8b3ac31a8931b4505611204aff9a` | |
| 月見草油 | 解説追加済み | 油分を補う・肌をやわらかく保つ | https://journals.sagepub.com/doi/full/10.1177/1091581817740569 | 2026-12-04 | `eb584da8a3ae3016896914ffd5ab827f39338d01` | |
| 硬化油 | 解説追加済み | エモリエント（肌を柔らかく保つ） | https://cosmileeurope.eu/inci/detail/6760/hydrogenated-vegetable-oil/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| 紅茶エキス | 解説追加済み | 保湿 | https://www.c-roland.co.jp/products/tea-beaute/ | 2026-12-04 | `90af6b441aec766e8c8462c05b23ec565566f9c6` | |
| 高融点パラフィン(2) | 解説追加済み | 油性基剤・硬さ調整 | https://www.mhlw.go.jp/content/000839905.pdf#page=1228、https://patents.google.com/patent/JP2024093109A/ja | 2026-12-04 | `3102f0c36dac8b3ac31a8931b4505611204aff9a` | |
| 高融点マイクロクリスタリンワックス | 解説追加済み | 硬さ・粘度調整 | https://www.pmda.go.jp/files/000240227.pdf#page=1193、https://patents.google.com/patent/JP2022110846A/ja | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| 合成ワックス | 解説追加済み | 硬さ・粘度調整・結合 | https://cosmileeurope.eu/inci/detail/15771/synthetic-wax/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| 合成金雲母 | 解説追加済み | 粉体基剤・粘度調整 | https://cosmileeurope.eu/inci/detail/15764/synthetic-fluorphlogopite/ | 2026-12-04 | `e38525e904921c3f696c70a637557f16000bf764` | |
| 重質流動イソパラフィン | 解説追加済み | 油性基剤・感触調整 | https://www.pmda.go.jp/files/000240227.pdf#page=1506、https://patents.google.com/patent/JP5855330B2/ja | 2026-12-04 | `3102f0c36dac8b3ac31a8931b4505611204aff9a` | |
| 銅クロロフィリンナトリウム | 解説追加済み | 着色 | https://precision.fda.gov/uniisearch/srs/unii/1D276TYV9O、https://cosmileeurope.eu/inci/detail/3285/ci-75810/ | 2026-12-04 | `6ee78d8075f17224811ffdb22cb5031ad7dc2bc6` | |
| 粘度調整剤 | 解説追加済み | 粘度調整 | https://www.sccj-ifscc.com/library/glossary_detail/967 | 2026-12-04 | `3102f0c36dac8b3ac31a8931b4505611204aff9a` | |
| 白金 | 解説追加済み | 整肌 | https://cosmileeurope.eu/inci/detail/17262/platinum/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |
| 飽和脂肪酸グリセリル | 解説追加済み | 乳化 | https://www.mhlw.go.jp/content/000839905.pdf#page=2407、https://patents.google.com/patent/WO2018194179A1/ja | 2026-12-04 | `3102f0c36dac8b3ac31a8931b4505611204aff9a` | |
| β-カロチン | 解説追加済み | 着色 | https://cosmileeurope.eu/inci/detail/1640/beta-carotene/ | 2026-12-04 | `f1980feffa895a8c796794cffa3855b1d4653ca9` | |

### 名称対応の確認候補（範囲外・未変更）

- `アクリル酸・メタクリル酸アルキル共重合体` と `(アクリレーツ/アクリル酸アルキル(C10-30))クロスポリマー` は別の選択名として残っています。[住友精化の原料解説](https://www.sumitomoseika.co.jp/productarticles/seq12/)では、同社の該当原料について外原規名と化粧品表示名の対応を明示。カタログ全製品の原料規格や採用理由が同じとは未確認なので、今回の統合は行いません。

- 表示名の確認候補（バッチ24、変更なし）: サクラ葉エキス／ソメイヨシノ葉エキス。一丸ファルコスの「サクラエキス B」は一つの原料規格で「サクラ葉抽出液」（部外品）と「ソメイヨシノ葉エキス」（化粧品）を併記する。各製品で同じ樹種・部位・規格を用いるとは確認できないため、統合・改名せず、出典の確認できた用途のみ追記した。 https://www.ichimaru.co.jp/dev/cosmetics/248

- 表示名の確認候補（バッチ29、変更なし）: ヒマシ油脂肪酸は表示上、ヒマシ脂肪酸Naとヒマシ油脂肪酸Kを含む。脂肪酸そのものとそれぞれの塩は化学的に同一とはいえないため、解説では塩の場合の用途に限定した。

## 中間監査対応：最初の60成分（2026-12-04）

- 報告書：`ingredient-audit-2026-12-04.md`。監査対象の固定コミット：`1ff7731ca75413199fd1a2957f93550fccb467f4`。修正前の専用ブランチ先端：`d94d3658cdb44f0a917fe8a71ce5a4f02780ca23`。確認時の main：`54c0e5da1fd868cda3afd58f15c567b4969af75a`。
- 下表の19件だけを監査修正専用コミットにまとめる。成分名、表示統合、旧アンカー、商品データは変更しない。上表の対応コミット列は当初の解説追加履歴として維持し、修正時の出典・判断はこの節に記録する。残りの独立監査の範囲は変更しない。
- 共通フッターの「出典確認：2026/11/23」は19件の外にあり、全成分を再確認したと誤解されないよう変更していない。この節に今回の確認日を記録した。フッターの対象明示は別件とする。

| 成分 | 所見 | 修正内容・確認した根拠 | 対応 |
|---|---|---|---|
| ポリアクリル酸ナトリウム | 重大：架橋体を除外する注記と原料例が矛盾 | 架橋体を除外せず、Cosmedia SPの粒子が水を吸って膨らむ例に限定。[BASF仕様・1ページ](https://promo.basf.com/campaign/Projetos/CaringForYou/Documentos/Protecci%C3%B3n%20Solar/Cosmedia%C2%AE%20SP.pdf#page=1)で表示名・増粘等、[BASF技術資料10ページ](https://carecreations.basf.us/files/pdf/Cosmedia-SP_PRES_13-04-2012.WCC.pdf#page=10)で架橋・膨潤を確認。資料が示さない他の規格の粘度や架橋度までは一般化しない。 | 修正済み |
| アクアフィルスドロミエ培養液 | 軽微：同一URLが3本 | [ピエール ファーブル](https://pierrefabreformed.com/en/asset/c-restoretm-avene)は培養由来の資料として維持。[資生堂 H43001](https://www.shiseido.co.jp/sw/onlinestore/products/H43001.html)の全成分表示と整肌目的の注記を確認。用途と配合例を兼ねる旨を注記し、H43001のリンクをカード内で1本にした。配合例に載らない場合は出典として残る。 | 修正済み |
| アクリレーツ・酢酸ビニル共重合体 | 軽微：個別注記の上書き | 最終注記で膜の強さ・落としやすさが他成分との組み合わせで変わることを明示。[特許 US11291618B2](https://patents.google.com/patent/US11291618B2/en)は併用処方の例。[COSMILE Europe・同一INCI](https://cosmileeurope.eu/inci/detail/427/acrylates-va-copolymer/)で皮膜形成用途も照合。 | 修正済み |
| アクリレーツクロスポリマー-2-ナトリウム | 軽微：出典の表番号 | [CIR評価報告の表1](https://journals.sagepub.com/doi/full/10.1177/1091581817707927)で Sodium Acrylates Crosspolymer-2 の Absorbent を確認。表番号と行名を出典ラベルに記載。 | 修正済み |
| アクリロイルジメチルタウリンアンモニウム・ビニルピロリドン共重合体 | 軽微：汎用注記 | 「付加モル数」の汎用注記を表示名の例とVPの意味に変更。[Clariant Aristoflex AVC](https://www.clariant.com/en/products/aristoflex-avc)のINCIと現行辞書の表示名を照合。 | 修正済み |
| アスパラギン酸 | 軽微：側鎖が複数あるように読める | 「酸性の性質をもつアミノ酸」に簡略化。[CIR α-アミノ酸評価報告](https://journals.sagepub.com/doi/10.1177/1091581813507090)の Aspartic Acid 行と構造を確認。 | 修正済み |
| アラニン | 軽微：個別注記の上書き | DL体についての既存注記を残し、脂肪酸と結合させた洗浄成分は用途が異なると併記。[CIR α-アミノ酸評価報告](https://journals.sagepub.com/doi/10.1177/1091581813507090)の Alanine 行および[味の素 AMILITE ACS-12](https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-AMILITE-ACS-12-E-200729.pdf)の Sodium Cocoyl Alaninate と用途を照合。 | 修正済み |
| アルガンオイル | 軽微：個別注記の上書き | 表示名の例と、水添アルガン油は加工が異なる旨を最終注記に記載。[CIR植物油評価報告](https://journals.sagepub.com/doi/full/10.1177/1091581817740569)の Argania Spinosa Kernel Oil と Hydrogenated Argania Spinosa Kernel Oil を確認。 | 修正済み |
| アンズ核油 | 軽微：比較対象の抽出部位を断定 | 比較先をアンズの果実から得るエキスとし、果肉に限定しない。[CIR植物油評価報告](https://journals.sagepub.com/doi/full/10.1177/1091581817740569)の Prunus Armeniaca (Apricot) Kernel Oil は核油の根拠として維持。 | 修正済み |
| イソプロパノール | 軽微：用途出典の本文にアクセスしづらい | PubChemは化合物情報に限定して残し、本文を取得できた[COSMILE Europe・ISOPROPYL ALCOHOL の SOLVENT 欄](https://cosmileeurope.eu/inci/detail/7488/isopropyl-alcohol/)を併記。 | 修正済み |
| サチャインチ油 | 軽微：汎用注記 | 「付加モル数」の汎用注記を表示別名の例に変更。[CIR植物油評価報告](https://journals.sagepub.com/doi/full/10.1177/1091581817740569)の Plukenetia Volubilis Seed Oil と現行辞書の表示名を照合。 | 修正済み |
| シア脂油 | 軽微：シア脂との違いが伝わらない | シア脂から分け取った液状部分と明記。[CIRシア由来原料評価報告の表1](https://doi.org/10.1177/10915818231224230)の Butyrospermum Parkii (Shea) Oil 行の定義と機能を追加。 | 修正済み |
| ジメチコンクロスポリマー | 軽微：個別注記の上書き | [Dow DOWSIL 9041のINCI・製品説明](https://www.dow.com/en-us/pdp.dowsil-9041-silicone-elastomer-blend.03169677z.html)を確認し、液状ジメチコンと架橋体の混合原料の例を最終注記に記載。 | 修正済み |
| パラベン | 軽微：個別注記の上書き | 総称だけでは種類を特定できない旨を最終注記に記載。[EU化粧品規則・附属書Vの12・12a](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:02009R1223-20160512)の防腐剤の種類を照合。現行規制の説明には使わない。 | 修正済み |
| ブチルパラベン | 軽微：結合の説明が曖昧 | ブチルエステルと明記。[EU化粧品規則・附属書Vの12a](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:02009R1223-20160512)の Butyl 4-hydroxybenzoate / Butylparaben を照合。 | 修正済み |
| プロピルパラベン | 軽微：結合の説明が曖昧 | プロピルエステルと明記。[EU化粧品規則・附属書Vの12a](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:02009R1223-20160512)の Propyl 4-hydroxybenzoate / Propylparaben を照合。 | 修正済み |
| メチルパラベン | 軽微：結合の説明が曖昧 | メチルエステルと明記。[EU化粧品規則・附属書Vの12](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:02009R1223-20160512)の 4-Hydroxybenzoic acid and its Methyl- and Ethyl-esters / Methylparaben を照合。 | 修正済み |
| (アクリレーツ/アクリル酸アルキル(C10-30))クロスポリマー | 軽微：出典の表番号 | [CIR評価報告の表1](https://journals.sagepub.com/doi/full/10.1177/1091581817707927)で Acrylates/C10-30 Alkyl Acrylate Crosspolymer の乳化安定・増粘を確認。表番号と行名を記載。ナトリウム塩の別の行は根拠にしていない。 | 修正済み |
| (ジメチコン/ビニルジメチコン)クロスポリマー | 軽微：個別注記の上書き | [信越化学工業・KSGシリーズ](https://www.shinetsusilicone-global.com/products/personalcare/products/silicone_gels.shtml)と[KSG-15](https://www.silicone.jp/guide/cosme/products/ksg-15/)で組成・油分による違いを確認。形状・油分により感触が変わる旨を最終注記に記載。 | 修正済み |

### 次回以降の調査・生成チェック

1. 資料を開き、INCI／規格名、表番号と行名、製品名を記録する。単体の用途、混合原料の用途、配合例を区別する。架橋などの構造や原料規格を否定・断定する前に、同じグレードのメーカー資料で確認する。用途資料が直接取れない場合は、本文を読める補足資料を出典に加える。
2. 変更した各成分の本文・注記・出典を、男女両カタログ展開後の辞書と生成済みカードで照合する。後段の代入で注記が消えていないこと、同一URLをカード内で重複掲載していないことを確認する。既存の固有注記に必要な情報がある場合は個別注記に残す。
3. 各バッチで、変更したカードの集合、既存のID・順序・アンカー、生成物の一致を修正前と比較し、既存テストも実行する。確認日はバッチや修正単位で台帳に記録し、未確認項目までまとめて再確認した扱いにしない。

### 検証結果

- `npm run guide:build`、`npm run guide:check`、`npm run ingredients:check`、`npm run search:verify`（396ケース）、`npm test`（187件合格）、`git diff --check`：すべて成功。
- 生成HTMLを修正前と比較し、指摘対象19カードだけが変わり、残り940カードとカード外のHTMLは一致。全959カードの順序・ID、旧アンカー881件、索引は維持。対象19カードの本文・注記または出典ラベルが表示され、既存のリンク先は失われていない。H43001は3本から1本。配合例に当該リンクが出ないときの出典保持も確認した。今回指摘されていない既存のリンク重複は変更していない。

## 横展開監査：残り583成分（2026-12-04）

- 修正前の専用ブランチ：`9377947a0969e2d307cf65495f5436122d77adf3`。最初の60件とWorkの独立監査の固定コミットは変更しない。上の初回調査表は当時の履歴。以下が横展開の差分と再確認結果。
- 対象583（初回本文あり578・保留5）を全数確認。本文の配合用途を確認できた580、配合用途の保留3、未確認0。用途とは別に根拠資料の植物種名だけを保留した1件は580件に含む。案内全体は959項目、本文あり956・用途の保留3。初回調査643件の累計は本文あり640・保留3。
- 最初の19指摘を発生原因で分類：構造・物質の同定7、出典が示す表・行の誤判定2、出典本文の取得と確認1、同一URLの重複1、後段の上書きで固有注記が消える6、汎用注記の誤適用2（1件につき主因1つ）。

### 原因別の検証結果

| 類型 | 確認範囲 | 発見件数 | 修正件数と内容 |
|---|---:|---:|---|
| 構造・化学同定の混同、物質群／原料等級の一般化 | 583 | 14件（うち架橋1）。別に種名の不一致1件 | 14件。架橋例、塩・エステル、平均鎖長、原料部位などを資料に合わせた。植物種の不一致1件は保留 |
| 用途・説明・出典の対応、配合例の過大解釈、根拠への到達性 | 583 | 99カードで修正または根拠の補強が必要。誤記だけの件数ではない | 99カード。説明の限定、同一規格や一次根拠の追加、誤った参照先・行ラベルの差し替え。別に既存保留を再調査し、5件のうち2件で本文を追加 |
| 番号付き表の位置／同一原料行 | 50（残り533に元の表番号指定なし） | 15カード（表3→表5が13、同一規格の行でない引用が2） | 15カード。正しい表・行、または製法節と同一原料の用途資料へ変更 |
| 生成カード内の同じURL | 583 | 442カード・693組 | 440カード・691組を整理。残る2組は用途保留の2カード。出典枠と配合例を保持する現行生成仕様では、代替出典を追加できるまでそのまま |
| 後段の辞書展開による固有注記の消失 | 583 | 4カード | 4カードを有効な注記に復元。修正中に新たな上書き候補3件も検出し、最終HTMLで上書き0を確認 |
| 汎用の付加モル数・規格注記 | 583（定型該当51） | 規格・表示の説明を置き換えるべき26カード | 26カード。具体的な規格差・構造・表示例の注記に変更。根拠のある25カードのPEG/PPG等の鎖長の注意は維持 |

同じ成分で複数の問題があるので、この表の件数は足し合わせない。根拠の補強を誤記と数えていない。原料名の部分不一致、配合目的、個別用途を確かめられなかった資料は、誤った根拠として数えず次項に記録した。

### 判断保留と出典の差し替え


- オレイン酸(トリエチレングリコール/プロピレングリコール)：原料規格でオレイン酸モノ・ジエステルの混合物と同定。添加物リストと製品表示はあるが、この混合物自体の用途を明示する化粧品向け資料は確認できず。  ／検索と外原規でモノ／ジエステル混合物の定義。個別成分や別鎖のグリコールエステルではなく、当該混合物そのものに対応する化粧品用途を確認できず。
- 酵母培養上澄液：添加物名と製品表示は確認。特許の特定の培養上澄液と同じ原料規格・配合目的とは確認できず、酵母固形分や溶解質の用途は流用しなかった。  ／添加物名、メーカー配合表示および特許の別の培養上澄液を区別。対象製品にある原料の同一性・用途が提示されていないため維持。
- ポリエチレングリコール-20グリセリル：現行の採録名の配合目的は未確認。参照資料で見つかったPEG-20グリセリル脂肪酸エステル類は、脂肪酸名を含まない対象表示と同一だと確認できないため流用しなかった。  ／化学的な実体と用途の対応が不足。PEG-20グリセリン脂肪酸エステルなどの異なる名称の情報を流用せず維持。
- レモングラス葉/茎エキス：メーカーの部位・保湿用途は確認。原料説明の学名（C. citratus）とINCI表示（C. schoenanthus）を同一種と断定できないため種レベル同定のみ保留。名称統合や分離はしない。 [https://www.seims.co.jp/shop/g/g4582692463272/ ; https://www.ichimaru.co.jp/dev/cosmetics/222]

生成HTMLから除いた旧出典（履歴として保持）：
- α-グルカン：https://www.nite.go.jp/data/000103622.pdf#page=38。採用した資料と判断は下表。
- ジオレス-8リン酸ナトリウム：https://patents.google.com/patent/JP2026016767A/en。採用した資料と判断は下表。
- ジメチルシロキサン・メチル(ウンデシルグリセリルエーテル)シロキサン共重合体：https://patents.google.com/patent/JP6037715B2/ja。採用した資料と判断は下表。
- ポリアクリル酸塩：https://patents.google.com/patent/JP6632056B2/ja。採用した資料と判断は下表。
- ミツイシコンブ/ワカメエキス：https://patents.google.com/patent/WO2018074606A1/ja。採用した資料と判断は下表。
- メチル・トリフロロプロピルシクロポリシロキサン：https://patents.google.com/patent/JP2020132527A/ja。採用した資料と判断は下表。
- 飽和脂肪酸グリセリル：https://patents.google.com/patent/WO2018194179A1/ja。採用した資料と判断は下表。

### 修正・根拠追加の明細

| 成分 | 原因／対応 | 内容・根拠 | 関連資料（差し替え前を含む） |
| --- | --- | --- | --- |
| イソステアリン酸イソステアリル | 表番号 | 表3→定義・用途を載せる表5、PDFページと該当行を明記 | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf |
| イソステアリン酸イソセチル | 表番号 | 表3→定義・用途を載せる表5、PDFページと該当行を明記 | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf |
| イソステアリン酸ヘキシルデシル | 表番号 | 表3→定義・用途を載せる表5、PDFページと該当行を明記 | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf |
| イソノナン酸イソトリデシル | 表番号 | 表3→定義・用途を載せる表5、PDFページと該当行を明記 | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf |
| オレイン酸オレイル | 表番号 | 表3→定義・用途を載せる表5、PDFページと該当行を明記 | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf |
| オレイン酸デシル | 表番号 | 表3→定義・用途を載せる表5、PDFページと該当行を明記 | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf |
| ステアリン酸ステアリル | 表番号 | 表3→定義・用途を載せる表5、PDFページと該当行を明記 | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf |
| セチルエステルズ | 表番号 | 表3→定義・用途を載せる表5、PDFページと該当行を明記 | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf |
| パルミチン酸セチル | 表番号 | 表3→定義・用途を載せる表5、PDFページと該当行を明記 | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf |
| ミリスチン酸イソセチル | 表番号 | 表3→定義・用途を載せる表5、PDFページと該当行を明記 | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf |
| ミリスチン酸オクチルドデシル | 表番号 | 表3→定義・用途を載せる表5、PDFページと該当行を明記 | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf |
| ミリスチン酸ミリスチル | 表番号 | 表3→定義・用途を載せる表5、PDFページと該当行を明記 | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf |
| リシノレイン酸セチル | 表番号 | 表3→定義・用途を載せる表5、PDFページと該当行を明記 | https://cir-safety.org/sites/default/files/alkyle032013rep.pdf |
| オクタステアリン酸ポリグリセリル-6 | 構造・同定 | グリセリン部分の個数を平均と明示。CIRの製法節にて数字の意味を確認 | https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf |
| ジオレイン酸ポリグリセリル-10 | 構造・同定 | グリセリン部分の個数を平均と明示。CIRの製法節にて数字の意味を確認 | https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf |
| ジカプリン酸ポリグリセリル-6 | 説明・出典 | 最終CIR表の近縁成分から感触用途は推定せず、同一INCIで確認できる乳化用途を記載 | https://cosmileeurope.eu/inci/detail/12252/polyglyceryl-6-dicaprate/ |
| ジカプリン酸ポリグリセリル-6 | 構造・同定 | グリセリン部分の個数を平均と明示。CIRの製法節にて数字の意味を確認 | https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf |
| トリイソステアリン酸ポリグリセリル-2 | 構造・同定 | グリセリン部分の個数を平均と明示。CIRの製法節にて数字の意味を確認 | https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf |
| ミリスチン酸ポリグリセリル-10 | 構造・同定 | グリセリン部分の個数を平均と明示。CIRの製法節にて数字の意味を確認 | https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf |
| (エイコサン二酸/テトラデカン二酸)ポリグリセリル-10 | 構造・同定 | グリセリン部分の個数を平均と明示。CIRの製法節にて数字の意味を確認 | https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf |
| β-カロチン | 説明・出典 | 既存のCOSMILE本文の機能欄は着色を挙げないため、FDAの化粧品着色用途の資料を追加 | https://www.fda.gov/industry/color-additives/summary-color-additives-use-united-states-foods-drugs-cosmetics-and-medical-devices |
| (アクリル酸/アクリル酸アルキル(C10-30))コポリマー | 構造・同定（重大） | 架橋型を除外していたが特許の成分(G)に架橋と明記。特許の例と同一のPemulen TR-1/TR-2をメーカー資料で照合し、架橋型の例があると修正。表示名・統合は変更しない。 | https://patents.google.com/patent/JP2016023150A/ja、https://www.lubrizol.com/-/media/Lubrizol/Personal-Care/Documents/Literature/TDS-309_Pemulen-TR1-TR2.pdf#page=2 |
| イソヘキサデカン | 説明・出典 | 単独特許に加えて原料メーカーと同一INCIの用途資料を追加。元の用途は維持。 | https://www.ineos.com/products/?fs=isohexadecane、https://cosmileeurope.eu/inci/detail/7437/isohexadecane/ |
| ステアリン酸ポリエチレングリコール-6ソルビタン | 説明・出典 | 特許例に加え、CIRの当該行で平均6モル、モノステアリン酸由来、乳化機能を確認。 | https://cir-safety.org/sites/default/files/PSorba_062015_FR_0.pdf#page=15 |
| 水添ナタネ油アルコール | 説明・出典 | 成分の出所を、化粧品原料メーカーが確認するナタネ油由来の飽和高級アルコールに絞り、発明での具体的な油の役割と区別。メーカー用途を併記。 | https://www.kak.co.jp/product/saturated_higher_alcohol/item_68 |
| シリコーン樹脂 | 説明・出典 | 特許に加え同じ樹脂タイプの一例（トリメチルシロキシケイ酸）のメーカーの皮膜形成用途を追加。樹脂すべての用途としない。 | https://www.shinetsusilicone-global.com/guide/cosme/product/category/?_sft_p_category=trimethylsiloxysilicate |
| ラウリルグリコール酢酸ナトリウム | 説明・出典 | 特許中の同一品名ビューライトSHAAに対し、原料メーカーの旧名称および洗浄原料としての用途を併記。 | https://www.sanyo-chemical.co.jp/wp/wp-content/uploads/2019/03/pdf007.pdf#page=4 |
| 架橋ポリスチレン | 説明・出典 | 特許JP3587759B2は架橋ポリスチレンの比較例を掲載。他の多層粒子の伸びや光学効果を転用せず、粉体としての配合例までに限定。 | https://patents.google.com/patent/JP3587759B2/ja |
| クエン酸トリエチル | 説明・出典 | COSMILEの香料機能欄は防臭を挙げないため、メーカーのクエン酸トリエチル原料の防臭製剤への配合用途を併記。 | https://www.jungbunzlauer.com/application/deodorants/ |
| ポリオキシエチレンステアリルエーテルリン酸 | 説明・出典 | ステアレス-3リン酸の洗浄とステアレス-10リン酸の乳化を区別し、 -3 の出典から乳化を外挿しない。 | https://cosmileeurope.eu/inci/detail/28967/steareth-10-phosphate/ |
| ポリオキシプロピレンメチルグルコシド | 説明・出典 | 既存の根拠追認のうち、同じ PPG-10 Methyl Glucose Ether を記載するメーカー技術資料PDFの保湿用原料欄を追加。 | https://www.lubrizol.com/-/media/Lubrizol/Personal-Care/Documents/Literature/PC-0010-Methyl-Glucoside-Derivatives.pdf#page=5 |
| イソステアリン酸ポリオキシエチレンソルビタン | 説明・出典 | PMDA外原規で20が平均付加モル数であると確認。特許の乳化用途例と構造資料を分けて追記。 | https://www.pmda.go.jp/files/000240227.pdf#page=510 |
| オリーブ油脂肪酸ソルビタン | 説明・出典 | CIRポータルに本文が取れない経路があり、同じ表1の該当行を確認できるCIRの掲載論文を併記。表番号と役割の記述は維持。 | https://journals.sagepub.com/doi/full/10.1177/1091581819871877 |
| ジステアリン酸ソルビタン | 説明・出典 | CIRポータルに本文が取れない経路があり、同じ表1の該当行を確認できるCIRの掲載論文を併記。表番号と役割の記述は維持。 | https://journals.sagepub.com/doi/full/10.1177/1091581819871877 |
| セスキイソステアリン酸ソルビタン | 説明・出典 | CIRポータルに本文が取れない経路があり、同じ表1の該当行を確認できるCIRの掲載論文を併記。表番号と役割の記述は維持。 | https://journals.sagepub.com/doi/full/10.1177/1091581819871877 |
| セスキオレイン酸ソルビタン | 説明・出典 | CIRポータルに本文が取れない経路があり、同じ表1の該当行を確認できるCIRの掲載論文を併記。表番号と役割の記述は維持。 | https://journals.sagepub.com/doi/full/10.1177/1091581819871877 |
| トリステアリン酸ソルビタン | 説明・出典 | CIRポータルに本文が取れない経路があり、同じ表1の該当行を確認できるCIRの掲載論文を併記。表番号と役割の記述は維持。 | https://journals.sagepub.com/doi/full/10.1177/1091581819871877 |
| モノパルミチン酸ソルビタン | 説明・出典 | CIRポータルに本文が取れない経路があり、同じ表1の該当行を確認できるCIRの掲載論文を併記。表番号と役割の記述は維持。 | https://journals.sagepub.com/doi/full/10.1177/1091581819871877 |
| ラウリン酸ソルビタン | 説明・出典 | CIRポータルに本文が取れない経路があり、同じ表1の該当行を確認できるCIRの掲載論文を併記。表番号と役割の記述は維持。 | https://journals.sagepub.com/doi/full/10.1177/1091581819871877 |
| オクタステアリン酸ポリグリセリル-6 | 表の適用範囲 | CIRの表3で同一規格の行を確認できないため製法節と用途を分け、COSMILEの当該用途に合わせて乳化に限定した。 | https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf ; https://cosmileeurope.eu/inci/detail/12264/polyglyceryl-6-octastearate/ |
| トリイソステアリン酸ポリオキシエチレングリセリル | 説明・出典 | 出典ラベルのGWS（ステアリン酸）をGWIS-300（イソステアリン酸）に訂正。 | https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=18 |
| ジイソステアリン酸ポリエチレングリコール | 説明・出典 | 油相原料と乳化機能を区別し、乳化を確認したPEG-8規格を例示。 | https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20400di-IS ; https://cosmileeurope.eu/inci/detail/11075/peg-8-diisostearate/ |
| トゲキリンサイ/ヒヂリメン/ミツイシコンブ/ウスバアオノリ/ワカメエキス | 説明・出典 | アルジェレックスに当該五種と別の二種のエキスが共存。資生堂の当該五種の化粧品配合用途の記述を追加。 | https://www.ichimaru.co.jp/cosmetics/75 ; https://kohana-cosmetics.jp/product/ ; https://brand.shiseido.co.jp/shiseido-perfect-sun-protector-hydro-gelcream-4514254201473.html?cgid=S2_Category_SunProtection |
| トゲキリンサイ/ミツイシコンブ/ウスバアオノリエキス | 説明・出典 | 三種の組成は一丸、当該表示名でうるおい用途はOEMメーカーの原料情報を確認。 | https://cathy.co.jp/products_series/herbe-de-mer/ ; https://www.ichimaru.co.jp/cosmetics/88 ; https://pointpyuru.co.jp/ingredients/benimo-kassou-ryokusouekisu/ |
| プルーン分解物 | 説明・出典 | メーカーの部外品表示にプルーン酵素分解物、同一INCIのCOSMILEに加水分解物の説明と整肌。 | https://www.ichimaru.co.jp/cosmetics/252 ; https://cosmileeurope.eu/inci/detail/6952/hydrolyzed-prunus-domestica/ |
| ミツイシコンブ/ワカメエキス | 説明・出典 | メーカー資料で海藻エキス(1)と対応。Mary Quant製品資料で五種と二種を合わせた複合原料を整肌（肌を引きしめるケア）に使用。二種単独の保湿へ外挿しない。旧WO2018074606A1は一致する配合目的を確認できず、商品例に差し替え。 | https://www.ichimaru.co.jp/cosmetics/75 ; https://patents.google.com/patent/WO2018074606A1/ja ; https://prtimes.jp/a/?c=52030&f=d52030-123-ade1652f8b9f1e83632e79b447133633.pdf&r=123#page=4 |
| N-ラウロイル-L-グルタミン酸ジ(コレステリル・ベヘニル・オクチルドデシル) | 説明・出典 | 味の素の製品比較表のCL-301行（同一INCI、グルタミン酸系のワックス状エモリエント）。APS-307本体はβ-アラニンの別成分。 | https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf#page=1 |
| ラウロイルグルタミン酸ジ(オクチルドデシル/フィトステリル/ベヘニル) | 説明・出典 | 比較表のPS-304・PS-306は同じINCI表示でエステル比率が異なるワックス状グレード。メーカーのPS-304個別ページはエモリエント用途。 | https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf#page=1 ; https://ajiaminoscience.eu/personalcare/produit/eldew-ps-304/ |
| ラウロイルグルタミン酸ジ(コレステリル・オクチルドデシル) | 説明・出典 | 味の素の製品比較表のCL-202行。グルタミン酸とコレステロール系の液状エモリエント。 | https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf#page=1 |
| ラウロイルグルタミン酸ジ(フィトステリル/オクチルドデシル) | 説明・出典 | 味の素の製品比較表のPS-203行。フィトステロール系の液状エモリエントで、PS-203製品ページでも照合。 | https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf#page=1 ; https://ajiaminoscience.eu/personalcare/produit/eldew-ps-203/ |
| ココイルアラニンナトリウム | 構造・同定 | INCIのcocoylはCOSMILEでヤシ油脂肪酸を含むと記載、一方味の素ACS-12資料はpalm fatty acidとの記載。単一の由来を断定せず脂肪酸とアラニンの結合、ナトリウム塩、洗浄・起泡に限定。 | https://cosmileeurope.eu/inci/detail/14706/sodium-cocoyl-alaninate/ ; https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-AMILITE-ACS-12-E-200729.pdf#page=1 |
| コハク酸ジエトキシエチル | 説明・出典 | PMDA p1199はコハク酸とエチレングリコールモノエチルエーテルのジエステル。同一INCIの用途は溶剤で、供給元が製品を油剤群に分類することと配合目的を区別。 | https://www.pmda.go.jp/files/000240227.pdf#page=1199 ; https://blaunon.co.jp/wp/wp-content/uploads/2024/12/a5138ea1f63ad3c6861e7718bfa106b2.pdf#page=9 ; https://cosmileeurope.eu/inci/detail/4382/diethoxyethyl-succinate/ |
| ジペンタエリトリット脂肪酸エステル(1) | 説明・出典 | 外原規p1463で三種類の酸を主成分とする混合酸とのエステル。日清オイリオの対応商品・リーフレットでペースト状と光沢用途。 | https://www.pmda.go.jp/files/000240227.pdf#page=1463 ; https://finechemical-cosmetics.nisshin-oillio.com/product/detail/427/ ; https://finechemical-cosmetics.nisshin-oillio.com/news/2520/ |
| ジメチルシロキサン・メチル(ウンデシルグリセリルエーテル)シロキサン共重合体 | 構造・同定 | PMDA p1477で当該共重合体の同定。別構造の口紅基剤を根拠にせず、JP2022081227Aの成分(D)に同名で挙げられるシリコーン系界面活性剤の乳化配合例に差し替え。旧JP6037715B2は異なる末端変性規格の資料として監査記録に残す。 | https://www.pmda.go.jp/files/000240227.pdf#page=1477 ; https://patents.google.com/patent/JP6037715B2/ja ; https://patents.google.com/patent/JP2022081227A/ja |
| ヒキオコシエキス(1) | 構造・同定 | 外原規p2140でヒキオコシに加えクロバナヒキオコシの地上部も基原。資生堂の当該規格とグリセリンをハリ保湿と明記した例に限定。 | https://www.pmda.go.jp/files/000240227.pdf#page=2140 ; https://www.shiseido.co.jp/sw/onlinestore/campaign/haku/all/20261201/ ; https://www.shiseido.co.jp/sw/onlinestore/servicegarden/beautytopics/20260512/article01.html |
| ポリオキシエチレンポリオキシプロピレングリセリルエーテル(24E.O.)(24P.O.) | 説明・出典 | 外原規p2592で平均付加数はそれぞれ約24。日油p54の同一規格と保湿用途。同一INCIの溶剤用途をCOSMILE本文で別に確認。 | https://www.nof.co.jp/files/product/catalog/sogo/20190501.pdf#page=54 ; https://www.pmda.go.jp/files/000240227.pdf#page=2592 ; https://cosmileeurope.eu/inci/detail/12980/ppg-24-glycereth-24/ |
| 高融点マイクロクリスタリンワックス | 説明・出典 | PMDA p1193は石油系炭化水素混合物の高融点規格。JP2022110846Aの睫毛用ワックス原料例と増粘剤の記載は別段落。当該規格に粘度調整の役割を断定せず、処方のワックス原料として説明。 | https://www.pmda.go.jp/files/000240227.pdf#page=1193 ; https://patents.google.com/patent/JP2022110846A/ja |
| 重質流動イソパラフィン | 説明・出典 | PMDA p1506でイソブテンとn-ブテンの共重合体を水添して得る分岐炭化水素の混合物。JP5855330B2の候補列に一致するが、掲載品全体の感触やつやを単独成分の効果にしない。 | https://www.pmda.go.jp/files/000240227.pdf#page=1506 ; https://patents.google.com/patent/JP5855330B2/ja |
| トリポリヒドロキシステアリン酸ジペンタエリスリチル | 説明・出典 | 日清オイリオのサラコスWO-6の表示名称を確認。JP2013136546A 成分(D)で同一製品が油溶性皮膜形成剤。顔料分散と耐水性はこの根拠から断定せず削除。 | https://finechemical-cosmetics.nisshin-oillio.com/product/detail/422/ ; https://patents.google.com/patent/JP2013136546A/ja |
| ヘキサ(ヒドロキシステアリン酸/ステアリン酸/ロジン酸)ジペンタエリスリチル | 説明・出典 | 日清オイリオの当該名称168ARV。光沢のあるペースト油剤とリップ用途を公式リーフレット紹介で確認。 | https://finechemical-cosmetics.nisshin-oillio.com/product/detail/427/ ; https://finechemical-cosmetics.nisshin-oillio.com/news/2520/ |
| ヘキサヒドロキシステアリン酸ジペンタエリスリチル | 説明・出典 | 日清オイリオの168M。同一名称の公式リーフレット紹介で、油剤と混合した際に厚みのある感触にする作用を照合。 | https://finechemical-cosmetics.nisshin-oillio.com/product/detail/429/ ; https://finechemical-cosmetics.nisshin-oillio.com/news/2520/ |
| コハク酸ジエチルヘキシル | 説明・出典 | Croda OSUにコハク酸と2-エチルヘキサノールのジエステル、エモリエントを確認。COSMILEには同じINCIで溶剤用途。 | https://journals.sagepub.com/doi/full/10.1177/1091581812447203 ; https://www.crodabeauty.com/en-gb/products/product/2505-crodamol_1_osu ; https://cosmileeurope.eu/inci/detail/4425/diethylhexyl-succinate/ |
| ジポリヒドロキシステアリン酸ポリエチレングリコール-30 | 説明・出典 | CrodaのCithrol DPHSで同一INCIと乳化剤分類。同社の油中水型処方例で用途裏付け。 | https://www.crodabeauty.com/ja-jp/products/product/701-cithrol_1_dphs ; https://www.crodabeauty.com/en-gb/formulations/formulation/3000-sprayable-emulsion-wo |
| トリメチルシロキシケイ酸 | 説明・出典 | 信越化学KF-7312JのPDFは溶剤で希釈した原料、乾いた膜と耐水・色移りを抑える用途を記載。既存表現の摩擦一般ではなく色移りに限定。 | https://www.shinetsusilicone-global.com/products/personalcare/pdf/KF/KF-7312J.pdf |
| ポリオキシエチレン・メチルポリシロキサン共重合体 | 説明・出典 | JP5666817B2で同一名称と乳化に用いる市販規格の例を確認。信越化学のKF-6017は別のPPG共重合体ではない。 | https://www.silicone.jp/catalog/pdf/pc_j.pdf ; https://www.co-op.ne.jp/cosmetics/element/detail.html?CD=8008211 ; https://patents.google.com/patent/JP5666817B2/ja |
| メチルフェニルポリシロキサン | 説明・出典 | 信越化学のメチルフェニルシリコーン群に光沢用途と低粘度油の相溶性。特定化粧品の規格や効果は断定しない。 | https://patentimages.storage.googleapis.com/f2/2b/04/74786863cd52cb/WO2020209169A1.pdf#page=7 ; https://www.silicone.jp/catalog/pdf/pc_j.pdf ; https://www.shinetsusilicone-global.com/guide/cosme/product/category/phenyl-silicone/ |
| 架橋型アルキルポリエーテル変性シリコーン | 説明・出典 | KSG-310のA成分はPEG-15/LAURYL DIMETHICONE CROSSPOLYMER、B成分は鉱物油。メーカー技術資料で当該系の構造と乳化・油相増粘の用途を確認。 | https://www.silicone.jp/guide/cosme/products/ksg-310/ ; https://patents.google.com/patent/JP2024033067A/ja ; https://www.shinetsusilicone-global.com/products/personalcare/products/silicone_gels.shtml |
| 架橋型ポリエーテル変性シリコーン混合物 | 説明・出典 | 信越化学KSG-210でDIMETHICONE/PEG-10/15 CROSSPOLYMERとジメチコン油の別表示、組合せの乳化・油相増粘用途。 | https://www.silicone.jp/guide/cosme/products/ksg-210/ ; https://www.shinetsusilicone-global.com/guide/cosme/products/ksg-210/ |
| 軽質イソパラフィン | 説明・出典 | KSG-42Aの英語資料のゲル媒体はイソドデカン。同社の日本語原料資料では個別規格の化粧品名イソドデカンに対し外原規「軽質イソパラフィン」。軽質流動イソパラフィンと同一規格としない。 | https://www.silicone.jp/guide/cosme/products/ksg-42a/ ; https://www.shinetsusilicone-global.com/products/personalcare/products/silicone_gels.shtml |
| オレンジラフィー油 | 説明・出典 | 外原規p874は魚由来で不飽和脂肪酸と高級アルコールのロウエステルを含む液状油。ファンケル成分用途表がエモリエントを確認。「ロウ状」を固体の意味と誤読させないよう、ロウエステルと液状を明示。 | https://www.mhlw.go.jp/content/000839905.pdf#page=874 ; https://www.fancl.co.jp/item/Seibun?category=01&item_id=3793-11 |
| 2-アルキル-N-カルボキシメチル-N-ヒドロキシエチルイミダゾリニウムベタイン | 説明・出典 | 外原規p466、花王の商品20Y-Bの外原規名称を照合。公開特許で当該成分を毛髪洗浄剤の両性界面活性剤として泡とすすぎを調整する配合例を確認。 | https://chemical.kao.com/ja/products/B0001644_ja/ ; https://www.mhlw.go.jp/content/000839905.pdf#page=466 ; https://patents.google.com/patent/JP2021102586A/ja |
| ポリアクリル酸塩 | 説明・出典 | 外原規p2433の塩の種類を確認。旧特許JP6632056B2本文では同一名の用途を確認できず、代表的なナトリウム塩のCOSMILE用途欄（吸収・粘度調整）に差し替え。架橋は表示群の全規格に断定しない。 | https://www.mhlw.go.jp/content/000839905.pdf#page=2433 ; https://patents.google.com/patent/JP6632056B2/ja ; https://cosmileeurope.eu/inci/detail/15040/sodium-polyacrylate/ |
| アルキル(C20-22)リン酸 | 説明・出典 | Seppic SENSANOV WRのINCIはC20-22 Alkyl PhosphateとC20-22 Alcohols。処方例の乳化剤はこの組合せを指し、リン酸エステル単独の性能とはしていない。 | https://www.seppic.com/sites/seppic/files/2024/04/15/beauty-care-index-2024.pdf ; https://www.seppic.com/sites/seppic/files/2017/07/28/form-eu07360-energizing-essence.pdf#page=1 |
| アルキルグリコシド | 説明・出典 | 花王の構造及び洗浄料用途、Seppic MONTANOVの糖と脂肪族アルコールを組み合わせた乳化用原料を確認。単独効果と混合原料の用途を区別。 | https://chemical.kao.com/content/dam/sites/kao/chemical-kao-com/jpja/pdf/technology/saicm/article_05/SafetySummary_jpja_AG.pdf ; https://www.seppic.com/sites/seppic/files/2024/04/15/beauty-care-index-2024.pdf#page=23 ; https://www.seppic.com/sites/seppic/files/2023/04/19/10736_GB_01_March%202023%20-%20Montanov%20range%20-%20formulas%20booklet%20GB%20%282%29_compressed.pdf#page=2 |
| イソステアリン酸水添ヒマシ油 | 説明・出典 | ナショナル美松のMIS-Pは同一名称で水を抱え込む作用となめらかな感触。特許の粉体用油剤候補は増粘を示さないため、増粘の断定を避ける。 | https://nationalmimatsu.co.jp/product-details-ester1.html ; https://patents.google.com/patent/JP7907037B2/en |
| グリセリン脂肪酸エステル | 説明・出典 | 花王の資料は1つの脂肪酸と結合したモノエステル品のみに乳化、乳化安定化の根拠がある。表示全体と代表例を区別。 | https://chemical.kao.com/content/dam/sites/kao/chemical-kao-com/jpja/pdf/technology/saicm/article_05/SafetySummary_jpja_GMFAE.pdf |
| ジイソステアリン酸グリセリル | 説明・出典 | 日本エマルジョンの当該INCI品はクレンジングオイルや油中水型クリームの油相原料。以前のCIR書誌から口紅の使用例・肌への目的を追認できないので直接確認した製剤用途に限定。 | https://pubmed.ncbi.nlm.nih.gov/18273450/ ; https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GWIS-200EX |
| ジベヘン酸グリセリル | 説明・出典 | 同一INCIのCOSMILE本文でエモリエントを確認。モノエステルのベヘン酸グリセリルやトリベヘン酸グリセリルとは区別。 | https://pubmed.ncbi.nlm.nih.gov/18273450/ ; https://webprod.hc-sc.gc.ca/nhpid-bdipsn/ingredReq?id=15985&lang=eng ; https://cosmileeurope.eu/inci/detail/5987/glyceryl-dibehenate/ |
| ステアリン酸水添ヒマシ油 | 説明・出典 | ナショナル美松のキャストライドMSの同一表示を確認。硬さを付けるという断定より、メーカーが記載する水を抱え込んでクリーム状にする油性原料に限定。 | https://nationalmimatsu.co.jp/product-details-ester1.html |
| (C14-22)アルコール | 説明・出典 | Seppic MONTANOV LはC14-22アルコールを糖由来アルキルグルコシドと混合したO/W乳化原料。成分単独の保湿効果に拡張していない。 | https://www.seppic.com/sites/seppic/files/2024/04/15/beauty-care-index-2024.pdf ; https://www.seppic.com/en-DE/product/montanov-l |
| (C20-22)アルコール | 説明・出典 | SENSANOV WR処方例に当該長鎖アルコールとC20-22リン酸エステルの組成、混合原料の乳化用途。アルコール単独や無関係なMONTANOVの架橋等は説明しない。 | https://www.seppic.com/sites/seppic/files/2024/04/15/beauty-care-index-2024.pdf ; https://www.seppic.com/sites/seppic/files/2017/07/28/form-eu07360-energizing-essence.pdf#page=1 |
| アケビ茎エキス | 構造・同定 | 日油の原料定義はアケビまたはミツバアケビの茎。技術資料p13の一例で日本表示アケビ茎エキス、INCIは AKEBIA TRIFOLIATA STEM EXTRACT、別ファイルの原料情報ではミツバアケビ茎エキスとも表示。単一種からと断定せず、原料規格を注記。表示名の統合や改名はしない。 | https://www.nof.co.jp/contents/cosmeticlounge/material/akebiabg.html ; https://patents.google.com/patent/JP2003300818A/ja ; https://www.nof.co.jp/files/product/catalog/kobetsu/AKEBIA.pdf#page=13 |
| α-グルカン | 説明・出典 | シャンプー原料資料はα-グルカンを保湿剤と明記。NITEの元リンクの本文で当該記述の位置を確認できないため、構造の定義はEPOの公報の段落0014に差し替え、製剤の例と区別。 | https://www.nite.go.jp/data/000103622.pdf#page=38 ; https://kankyo-hozen.biz/wp-content/themes/code_kankyou/files/miduha/miduha%20pure%20shampoo_CDT.pdf#page=2 ; https://data.epo.org/publication-server/rest/v1.2/publication-dates/20230419/patents/EP3512955NWB1/document.pdf#page=6 |
| ジオレス-8リン酸ナトリウム | 説明・出典 | 日光ケミカルズ（上海）のDOP-8NVの同一INCIと、WO2025205042A1の当該原料がイオン性界面活性剤として処方に入る例を確認。現段階の資料から単独乳化機能は断定しない。旧特許JP2026016767Aは当該成分の名称・機能を確認できず差し替え。 | https://www.nikkol.cn/index.asp?categoryid=69&page=category ; https://patents.google.com/patent/JP2026016767A/en ; https://patents.google.com/patent/WO2025205042A1/ja |
| ヒドロキシステアリン酸コレステリル | 説明・出典 | PMDA p2177のコレステロールとヒドロキシステアリン酸のエステル、特許JP7907037B2の粉体表面に付着させる油剤候補リストの当該成分。個別の感触効果を断定しない。 | https://www.pmda.go.jp/files/000240227.pdf#page=2177 ; https://patents.google.com/patent/JP7907037B2/en |
| ポリエチレンワックス | 説明・出典 | JP2003201216Aの段落0008以降はワックス入り化粧料用粒子の例にポリエチレンワックスを挙げる。完成品の油性基剤としての用途は別根拠のため、確認済みの粉体用途に限定。 | https://patents.google.com/patent/JP2003201216A/ja ; https://jp.mitsuichemicals.com/jp/special/hi-wax/index.htm |
| ポリオキシブチレン(15)ポリオキシエチレン(44)ジメチルダイマージオールエーテル | 説明・出典 | JP2026043846A成分Bの同一数字44／15の水添ダイマージオールを確認。ニコチン酸アミドを含む特定処方での感触調整であり、すべての製品での作用ではない。 | https://patents.google.com/patent/JP2026043846A/ja |
| (チタン/酸化チタン)焼結物 | 説明・出典 | PMDA p1771の該当規格は加熱による焼結と黒色粉末の記述。特許JP7365193B2の黒色酸化チタン原料成分Aも一致。未処理酸化チタンの白色や紫外線防御を転用しない。 | https://patents.google.com/patent/JP2021063051A/ja ; https://www.pmda.go.jp/files/000240227.pdf#page=1771 ; https://patents.google.com/patent/JP7365193B2/ja |
| ベヘン酸グリセリル | 説明・出典 | CIR表2のモノエステルの乳化とエモリエント、原料製造元では同表記の油相増粘の処方例を確認。薬局方で同じ英語名を用いる混合物の例は、モノエステルの用途を裏付けるものではない。個別注記に規格の違いを明記する。 | https://cir-safety.org/sites/default/files/glyest122015FAR.pdf ; https://www.gattefosse.com/shield?rf=&u=%2Fpersonal-care%2Fformulation-finder%2Fprimer-to-powder ; https://www.gattefosse.com/files/1088/gattefosse_brochure_lubricants_for_challenging_tablets_and_capsules_2025_3k_0.pdf#page=5 |
| オクテニルコハク酸デンプンアルミニウム | 説明・出典 | 原料流通元のINCI欄はAluminum Starch Octenylsuccinate。Nouryonの原料本文にトウモロコシ系加工デンプンの吸油、べたつき軽減。アルミニウムを含まない別品TS PUREの説明ではない。旧Stepan資料は本文が取得できず、処方例として独立確認できていない。 | https://www.stepan.com/content/dam/stepan-dot-com/webdam/website-product-documents/starter-formulations/StepanFormulation1520.pdf ; https://www.essentialingredients.com/Products/Detail/AN-DryFloPure-050-CT ; https://www.nouryon.com/ja-jp/product/dry-flo-pure/ |
| ラノリン | 説明・出典 | 山桂産業の当該ページで精製羊毛脂と水との乳化性、COSMILEのLANOLINのエモリエント・ハンドクリーム基剤を確認。ラノリン油や水添ラノリンの用途だけから推定していない。 | https://www.yamakei.jp/product/lanolin/ ; https://cosmileeurope.eu/inci/detail/7960/lanolin/ |
| ローズ水 | 説明・出典 | 着香は製品の全成分表示では裏付けられない。COSMILEのダマスクバラ花水の花・水蒸気蒸留・FRAGRANCE欄を確認し、着香を例示した。 | https://www.to-plan.co.jp/product/beauty/lotion.html ; https://cosmileeurope.eu/inci/detail/13810/rosa-damascena-flower-water/ |
| イヌリン | 説明・出典 | 日本精化のInulin-SC資料と同社執筆記事のJST収録抄録で、サトウキビ由来のショ糖を原料にしたこの規格で保湿・べたつき調整を確認。その他の規格や完成品の効果へ広げない。 | https://www.nipponseika-cosme.com/pdf/tds/Inulin-SC.pdf ; https://jglobal.jst.go.jp/detail?JGLOBAL_ID=202302244400240460 |
| アセチルヒドロキシプロリン | 説明・出典 | 協和発酵バイオの当該ページはL-ヒドロキシプロリンのアセチル化を明記。伸和製薬が保湿成分として配合した品を確認。医薬品の外用・経口の用途を転用していない。 | https://www.kyowahakko-bio.co.jp/rd/aminonavi/function/modal_23.html ; https://www.shinwa-seiyaku.co.jp/product/ahyplena_liposome_beautycream/ ; https://www.shinwa-seiyaku.co.jp/news/ahyplena_lipocream/ |
| イチヤクソウエキス | 説明・出典 | 資生堂の報道資料の注記は整肌・保湿の4成分混合（イチヤクソウ、オトギリソウ、トルメンチラ、グリセリン）。個別成分だけで保湿・整肌が確認されたように見える冒頭を限定。 | https://corp.shiseido.com/jp/newsimg/3051_p1o04_jp.pdf ; https://corp.shiseido.com/jp/releimg/1750-j.pdf |
| ウメ果実エキス | 説明・出典 | 丸善製薬の製品情報でPrunus Mume Fruit Extract、果実、BG・水の三成分を確認。ヒト試験の対象は混合原料を配合した特定クリーム。肌色や弾力の改善を一般化せず、試験対象を本文でも明確化。 | https://www.maruzenpcy.co.jp/english/product/cosmetics/ume/ |
| 加水分解イネ葉エキス | 説明・出典 | コーセーのイネ出穂前葉抽出加水分解物と配合説明を確認。保湿原料名「コラゲサポートCPX」は7成分または表示上の複合成分であり、単独の働きを保証しない。 | https://prtimes.jp/main/html/rd/p/000000030.000049980.html |
| アセロラ果実エキス | 説明・出典 | 江原道の資料脚注3「アセロラチェリー発酵液、アセロラ果実エキス＜保湿成分＞」を確認。果実抽出物と発酵液は別物で、保湿は両者を組み合わせた配合例。 | https://www.kohgendo.com/brand/the_skinwake/ |
| グルコシルルチン | 説明・出典 | 東洋精糖の化粧品素材αGルチンPS-Cで、表示名・酵素による水溶化・酸化防止剤用途を同じ資料で確認。食品での機能や肌での抗酸化効果に置き換えていない。 | https://www.toyosugar.co.jp/functional_ingredients/item/cosmetic/rutin/ |
| ココイルアルギニンエチルPCA | 構造・同定 | アクセーヌで保湿用途、コープ成分説明・公開特許で脂肪酸とアルギニンの縮合物のエチルエステルにPCAを対イオンとする塩を照合。単なる混合物と読めないようエチルエステルと塩を記載。 | https://www.acseine.co.jp/shop/pages/counseling_ingredient_detail_702.aspx ; https://www.co-op.ne.jp/cosmetics/element/detail.html?CD=7240201 |
| シクロメチコン | 説明・出典 | CIR最終論文のDefinitionおよびPurpose in Cosmeticsで環状シリコーンの混合物、溶剤、エモリエント用途。混合割合が異なる規格の注記を維持。 | https://cir-reports.cir-safety.org/view-attachment/?id=dfd2fe01-8d74-ec11-8943-0022482f06a6 ; https://journals.sagepub.com/doi/full/10.1177/1091581811428184 |
| ダイマージリノール酸(フィトステリル/イソステアリル/セチル/ステアリル/ベヘニル) | 個別注記 | 付加モル数を述べる定型注記を、同じ原料の化粧品／医薬部外品表示違いの実例に修正。 | https://nipponseika-cosme.com/products/plandool-s |
| テトラペプチド-5 | 個別注記 | 根拠のない付加モル数の定型注記を、別ペプチド・誘導体と混同しない説明に置換。 | https://www.obagi.co.jp/derma-powerx |
| ホスホリルオリゴ糖カルシウム | 説明・出典 | グリコの資料記載の植物由来・構造と、化粧品用原料（塩化Caも含む）の保湿・整肌用途を照合。経口用の歯に対する効果や細胞試験は採用しない。混合原料での用途に限定。 | https://www.glico.com/nutrition/product/cosmetic/posca/ |
| ポリメタクリロイルオキシエチルホスホリルコリン液 | 説明・出典 | シーボン公式の保湿成分の脚注、日油のHM規格表の同一ポリマーと水溶液。リピジュア名で販売される別の共重合体（ポリクオタニウム-51等）を同じ物質とはしない。 | https://www.cbon.co.jp/net/g/gA0001958/ ; https://www.nof.co.jp/files/product/catalog/sogo/20190501.pdf#page=9 |
| ヤシ脂肪酸アルギニン | 説明・出典 | 味の素原料AR-12はヤシ脂肪酸アルギニン、水酸化K、水の混合原料。洗顔料・ボディソープ等の用途は同混合品の例であり、中和状態や純品の性能を一般化しない。 | https://www.ahs.ajinomoto.com/products/cosme/cosme_list.html |
| (ジメチルアクリルアミド/アクリロイルジメチルタウリンナトリウム)クロスポリマー | 説明・出典 | JP7076373B2の増粘剤の列挙で同一原料かつSU-GELを確認。その同じ特許で三成分型SEPINOV P88が別原料として並ぶので区別した。数字のない成分名に定型の付加モル数を当てはめない。 | https://patentimages.storage.googleapis.com/d6/88/f2/0b9d3c40a9b294/JP2015120682A.pdf#page=13 ; https://patents.google.com/patent/JP7076373B2/ja |
| カリンエキス | 説明・出典 | PMDAのp946にChaenomeles sinensisの果実を明記。COSMILEの同一INCIは湿潤を製品の水分保持、整肌を肌の状態維持と定義。皮膚の水分量が増えるという記述にはしない。 | https://kcia.or.kr/cid/search/ingd_view.php?no=261 ; https://www.pmda.go.jp/files/000240227.pdf#page=946 ; https://cosmileeurope.eu/fr/inci/ingredient/3029/chaenomeles-sinensis-fruit-extract/ |
| ジカプリン酸ネオペンチルグリコール | 説明・出典 | メーカー成和化成のVistanol NPGCのINCIがジエステルと一致し、スキンケアの軽い感触・なじみ・広がりを確認。関連する別エステルを根拠にしていない。 | https://cosmetic-material-database.custhelp.com/app/answers/detail/a_id/559/~/vistanol-npgc ; https://seiwakasei.jp/en/product/seiwa_product/vistanol |
| セリサイト | 説明・出典 | ジャパンセリサイト会社案内の天然絹雲母自体の感触・透明感・ファンデーション用途を確認。製品ページ冒頭に載る酸化チタン被覆複合粉体の効果だけを流用しない。 | https://www.tayca.co.jp/jsc/product.html ; https://www.tayca.co.jp/jsc/company.html |
| チューベロース多糖体 | 構造・同定 | Ishikawaらの本文でチューベロースの花弁から誘導したカルスが作る多糖の皮膜形成、保湿評価（外用、人・左右比較）を確認。培養3D表皮の機序とヒト試験を区分。由来をカルスに具体化し、深い作用を主張しない。 | https://doi.org/10.1111/ics.70124 |
| 乳酸桿菌/ハイビスカス花発酵液 | 説明・出典 | オルビス公式成分表の保湿行を目視し、NITEの基質・乳酸桿菌・ろ過の定義を確認。別のハイビスカス抽出物や生菌の配合と同一視しない。 | https://www.orbis.co.jp/cms/small/11010504/%E3%82%A2%E3%83%B3%E3%82%B3%E3%83%BC%E3%83%AB%EF%BC%86%E3%83%A6%E3%83%BC%E3%82%A6%E3%82%A9%E3%83%83%E3%82%B7%E3%83%A5%E9%85%8D%E5%90%88%E6%88%90%E5%88%86.pdf ; https://www.nite.go.jp/data/000123350.pdf#page=121 |
| ヒオウギエキス | 説明・出典 | イプサの本文でヒオウギエキスGLはヒオウギエキスとグリセリンの保湿用の組み合わせ。用途例と単独成分の性能を区別した。 | https://www.ipsa.co.jp/products/skincare/emulsion/43374.html?color=3&lang=ja |
| ポリビニルアルコール | 説明・出典 | 三菱ケミカルの化粧品用グレードとクラレの化粧品用途で水溶性、皮膜形成と粘度調整。公開特許 JPS61263904A にポリビニルアルコール入りパックの例。規格間の粘度差の注記は維持。 | https://www.m-chemical.co.jp/products/departments/mcc/food/product/1205825_9356.html ; https://poval.kuraray.com/en/applications/cosmetics/ |
| ライチー種子エキス | 説明・出典 | ウェーブ公式の脚注1は保湿成分で、透明感はうるおいでキメが整った状態（脚注3）。種子の同定はオリザ原料規格でも確認。果皮や複合試験を引用しない。用途は確認できる配合例に限定。 | https://wave-b2b.com/product.php?id=239 ; https://www.oryza.co.jp/cms/wp-content/uploads/2019/07/EN-FLY-CosmeHerbest-LITCHI-T-701HN.pdf |
| 紅茶エキス | 説明・出典 | ティーボーテ公式の紅茶エキスはアッサムのチャ葉エキスの保湿原料例で、製品香の説明とは別。メーカー公式例で確認できた肌用の配合に限定。 | https://www.c-roland.co.jp/products/tea-beaute/ |
| ラフィノース水和物 | 説明・出典 | 外原規のラフィノース水和物 PDF p3213 を定義の根拠に追加。COSMILEのRaffinose用途は整肌。原料の結晶形の定義と化粧品の用途は同じ資料の所見ではない。 | https://cosmileeurope.eu/inci/detail/13599/raffinose/ ; https://www.mhlw.go.jp/content/000839905.pdf#page=3213 |
| ショ糖脂肪酸エステル | 説明・出典 | 三菱ケミカルの食品用資料はショ糖・脂肪酸・種類と結合数の差の定義だけに使用。JP2022075265Aもステアリン酸スクロースを化粧品の乳化用界面活性剤の例として明示。 | https://www.m-chemical.co.jp/products/departments/mcc/food/product/1200072_9356.html ; https://cosmileeurope.eu/inci/detail/15694/sucrose-stearate/ ; https://patents.google.com/patent/JP2022075265A/ja |
| ヒマシ油脂肪酸 | 説明・出典 | COSMILEのSodium CastorateとPotassium Castorateそれぞれの塩種・ヒマシ由来・洗浄欄を照合。脂肪酸本体を洗浄用の塩と同一視しない。 | https://cosmileeurope.eu/inci/detail/14668/sodium-castorate/ ; https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=320 ; https://cosmileeurope.eu/fr/inci/ingredient/12637/potassium-castorate/ |
| ポリオキシエチレンラウリルエーテルリン酸 | 個別注記 | 定型の付加モル数・組成注記を、本文に用いたラウレス-4リン酸ナトリウムと遊離酸の区別に修正。 | https://cosmileeurope.eu/inci/detail/14868/sodium-laureth-4-phosphate/ |
| 架橋型シリコーン・網状型シリコーンブロック共重合体 | 説明・出典 | 信越化学KSP-100に旧名と同じ現行INCI、球状ゴム粉体のレジン被覆と潤滑・分散、COSMILEに粘度調整。架橋型メチルポリシロキサン（KSG-16）の表示と混同せず、具体例を追加。 | https://www.silicone.jp/catalog/pdf/pc_j.pdf ; https://cosmileeurope.eu/inci/detail/16873/vinyl-dimethicone-methicone-silsesquioxane-crosspolymer/ ; https://www.silicone.jp/guide/cosme/products/ksp-100/ |
| 硬化油 | 説明・出典 | SOFTISANの国内TDSで154を部外品名「硬化油」、メーカー本体は水添パーム油とエモリエント用途を明記。硬化油全部を水添パーム油と見なさず、他規格との区別は維持。 | https://cosmileeurope.eu/inci/detail/6760/hydrogenated-vegetable-oil/ ; https://www.ioioleo.de/en/personal-care/product/softisan-154/ ; https://tr.organic-materials.com/cms/wp-content/uploads/2020/09/1_TDSC_SOFTISAN_100_142_154_final%E5%92%8C%E6%96%87.pdf#page=5 |
| イソステアリルグリセリルペンタエリスリチル | 構造・同定 | 使用製品の列挙を、同一INCIの肌・毛髪の用途と外原規に沿った構造の説明に変更。 | https://www.mhlw.go.jp/content/000839905.pdf#page=527 ; https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=196 ; https://us.curel.com/kao-ingredients |
| メチル・トリフロロプロピルシクロポリシロキサン | 説明・出典 | 旧JP2020132527Aは別の複数のフッ素系油の列挙で、当該物の粉末はっ水・はつ油を確認できず。JP2004059580Aの段落0023の実施例6で同一原料をメイク落としの油性成分として特定。その製品の仕上がりを原料に帰属させない。 | https://patents.google.com/patent/JP2020132527A/ja ; https://patents.google.com/patent/JP2004059580A/ja |
| 高融点パラフィン(2) | 説明・出典 | 厚労省外原規p1228の規格の定義を確認。JP6793531B2の原料表示・パラフィンの配合箇所でSP-0165の等級（2）を確認、硬さは整髪料の処方例として扱う。 | https://www.mhlw.go.jp/content/000839905.pdf#page=1228 ; https://patents.google.com/patent/JP2024093109A/ja ; https://patents.google.com/patent/JP6793531B2/ja |
| 飽和脂肪酸グリセリル | 説明・出典 | 外原規p2407で飽和脂肪酸のモノ・ジ・トリエステル混合物。国内TDS p5でSOFTISAN 100／142の部外品表示、IOIの100の機能欄でエモリエントと増粘を確認。旧WO2018194179A1では同じ混合規格の乳化用途を確認できず差し替えた。 | https://www.mhlw.go.jp/content/000839905.pdf#page=2407 ; https://patents.google.com/patent/WO2018194179A1/ja ; https://www.ioioleo.de/en/personal-care/product/softisan-100/ ; https://tr.organic-materials.com/cms/wp-content/uploads/2020/09/1_TDSC_SOFTISAN_100_142_154_final%E5%92%8C%E6%96%87.pdf#page=5 |
| ポリオキシエチレンアルキル(12~15)エーテルリン酸(8E.O.) | 保留解消 | 既存保留を解消。JP2022075265Aの界面活性剤の追記欄と実施例26の5番（8E.O.）を確認。別規格10E.O.や単独の乳化性能、電荷の分類は説明していない。 | https://www.pmda.go.jp/files/000240227.pdf#page=2467 ; https://patents.google.com/patent/JP2022075265A/ja |
| ポリオキシブチレンポリグリセリンステアリルエーテル | 保留解消 | 既存保留を解消。JP4630496B2はステアリルタイプと品名を明記。JP4889260B2に同一物を水中油型乳化の親水性界面活性剤に用いる例。単独での効果を断定しない。 | https://patents.google.com/patent/JP4630496B2/ja ; https://patents.google.com/patent/JP4889260B2/ja |
| シクロヘキサンジカルボン酸ビスエトキシジグリコール | 説明・出典 | 同一INCIはシクロヘキサン1,4型で、COSMILEの湿潤と乳化安定に対応。湿潤は製品中の水分を保つ目的。 | https://cosmileeurope.eu/inci/detail/1741/bis-ethoxydiglycol-cyclohexane-1-4-dicarboxylate/ |
| シクロヘキサンジカルボン酸ビスエトキシジグリコール | 個別注記 | 汎用の付加モル数ではなく、根拠としたINCIの1,4の意味を明示。 | https://cosmileeurope.eu/inci/detail/1741/bis-ethoxydiglycol-cyclohexane-1-4-dicarboxylate/ |
| ジステアルジモニウムヘクトライト | 説明・出典 | Elementisの化粧品用の混合原料BENTONE GEL ISD V (J)の当該INCI、油相の粘度調整用途を確認。処理していない水系ヘクトライトと区別。 | https://cosmileeurope.eu/inci/detail/5050/disteardimonium-hectorite/ ; https://www.elementis.com/products/bentone-gel-isd-v-j/ |
| ジステアルジモニウムヘクトライト | 個別注記 | 分子量定型文を、未処理の粘土との違いとメーカーの油分散品の例へ置換。 | https://www.elementis.com/products/bentone-gel-isd-v-j/ |
| 水酸化レシチン | 個別注記 | 付加モル数の定型文は当該原料の違いを説明しない。COSMILEの加工違いを明記。 | https://cosmileeurope.eu/inci/detail/7124/hydroxylated-lecithin/ |
| 水添リゾレシチン | 個別注記 | 付加モル数ではなくリゾレシチン・水添レシチンの区別を記載。 | https://cosmileeurope.eu/inci/detail/6656/hydrogenated-lysolecithin/ |
| ステアリン酸水添ヒマシ油 | 個別注記 | ナショナル美松の原料表示でステアリン酸由来の違いを確認。 | https://nationalmimatsu.co.jp/product-details-ester1.html |
| セルロースガム | 個別注記 | 付加モル数を、無加工セルロースとの違いに置き換え。 | https://cosmileeurope.eu/inci/detail/2796/cellulose-gum/ |
| (スチレン/ビニルピロリドン)コポリマー | 個別注記 | COSMILEのSTYRENE/VP COPOLYMERは皮膜形成・不透明化。ポリビニルピロリドンと区別。 | https://cosmileeurope.eu/inci/detail/15652/styrene-vp-copolymer/ |
| イソステアリルアルコール | 説明・出典 | COSMILEの同一INCIのエモリエント用途は確認済み。旧特許は複数成分を使う乳化処方例であり、当該成分単独の乳化安定化を示すものではないため、用途欄はエモリエント、処方での使用は本文の例に限定。 | https://cosmileeurope.eu/inci/detail/7589/isostearyl-alcohol/ ; https://patents.google.com/patent/JP7886118B2/ja |
| トリイソステアリン酸ポリグリセリル-2 | 個別注記 | CIR製法節の平均鎖長に即して注記。一般的な付加モル数とは区別。 | https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf |
| ポリオキシエチレン・ポリオキシプロピレンデシルテトラデシルエーテル | 個別注記 | 原料の例をカタログの同一行に限定。 | https://blaunon.co.jp/wp/wp-content/uploads/2022/08/4e56ec8b3ac80b94af997b175d1a4f21.pdf#page=22 |
| ポリオキシエチレン・ポリオキシプロピレンデシルテトラデシルエーテル | 説明・出典 | PDF p22の上の行SRP-0430Bは別のステアリルエーテル。正しいDC-620の行名に出典ラベルを訂正。 | https://blaunon.co.jp/wp/wp-content/uploads/2022/08/4e56ec8b3ac80b94af997b175d1a4f21.pdf#page=22 |
| ラウロイルグルタミン酸ジ(オクチルドデシル/フィトステリル/ベヘニル) | 個別注記 | 製品比較表のPS-304とPS-306の差を注記。付加モル数を外した。 | https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf |
| ラウロイルグルタミン酸ジ(フィトステリル/オクチルドデシル) | 個別注記 | 製品比較表のPS-203とPS-304等を区別。付加モル数ではなく構成の差を注記。 | https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf |

### 全583項目の個別照合と生成表示

出典本文の用途欄、表の行、製造元の該当規格、または特定処方を照合。保留3件は用途を推定していない。「カード変更」は重複URLや注記のみの差分も含む。出典は上の元台帳、差分明細、この欄の3か所で対応を追える。

| 成分 | 判定・最終用途 | 表の照合 | 本文確認のメモ | 生成HTML |
| --- | --- | --- | --- | --- |
| アケビ茎エキス | 出典と修正方針を確認（メモ参照）／保湿 | 該当なし | 日油の原料定義はアケビまたはミツバアケビの茎。技術資料p13の一例で日本表示アケビ茎エキス、INCIは AKEBIA TRIFOLIATA STEM EXTRACT、別ファイルの原料情報ではミツバアケビ茎エキスとも表示。単一種からと断定せず、原料規格を注記。表示名の統合や改名はしない。 [https://www.nof.co.jp/contents/cosmeticlounge/material/akebiabg.html ; https://patents.google.com/patent/JP2003300818A/ja ; https://www.nof.co.jp/files/product/catalog/kobetsu/AKEBIA.pdf#page=13] | 一致・変更あり |
| アジピン酸 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／pH調整・緩衝 | 該当なし | ADIPIC ACID: BUFFERING, FRAGRANCE [https://cosmileeurope.eu/inci/detail/494/adipic-acid/] | 一致・変更あり |
| アスコフィルムノドスムエキス | 同一原料の定義・用途の該当行を確認／整肌 | 該当行対照済み：褐藻報告 表2 PDF p17 Ascophyllum Nodosum Extract | 元の台帳記載の用途と出典を対照。 | 一致・変更なし |
| アスタキサンチンH | 規格の定義と用途を資料本文で確認／保湿（メーカーの配合例） | 該当なし | コーセー公式プレスリリース脚注4・8で「アスタキサンチン H」の名と複合保湿配合を確認。色素の定義と保湿の配合例、別の有効成分によるシワ改善を区別。 [https://koseholdings.co.jp/ja/media/2021/08/20210810-.pdf ; https://www.nibn.go.jp/eiken/info/pdf/k026.pdf] | 一致・変更あり |
| アスパラゴプシスアルマタエキス | 同一原料の定義・用途の該当行を確認／整肌 | 該当行対照済み：紅藻報告 表1 PDF p16 Asparagopsis Armata Extract（加水分解物は別行） | 元の台帳記載の用途と出典を対照。 | 一致・変更あり |
| アスペルギルス/ツバキ種子発酵エキス液 | 規格の定義と用途を資料本文で確認／保湿 | 該当なし | NITE資料89頁の当該成分の由来と資生堂の保湿複合原料（ツバキ種子発酵エキス及びグリセリン）を照合。グリセリンとの処方全体の効果を単独原料に帰属していない。 [https://www.nite.go.jp/data/000123350.pdf#page=89 ; https://www.shiseido.co.jp/aqua/aquawellness/aqualotion/] | 一致・変更あり |
| アセチルヒドロキシプロリン | 出典と修正方針を確認（メモ参照）／保湿 | 該当なし | 協和発酵バイオの当該ページはL-ヒドロキシプロリンのアセチル化を明記。伸和製薬が保湿成分として配合した品を確認。医薬品の外用・経口の用途を転用していない。 [https://www.kyowahakko-bio.co.jp/rd/aminonavi/function/modal_23.html ; https://www.shinwa-seiyaku.co.jp/product/ahyplena_liposome_beautycream/ ; https://www.shinwa-seiyaku.co.jp/news/ahyplena_lipocream/] | 一致・変更あり |
| アセチルヘキサペプチド-8 | 規格の定義と用途を資料本文で確認／整肌 | 該当なし | Lubrizol資料1頁のINCIと、表情による肌表面の変化を扱う化粧品向けの油性複合原料を確認。複合原料の試験や個別の作用機序を単成分・全製品の効果に流用していない。 [https://www.lubrizol.com/-/media/Lubrizol/Personal-Care/Documents/Literature/Argireline-YOUth_E_23A.pdf] | 一致・変更あり |
| アセロラ果実エキス | 出典と修正方針を確認（メモ参照）／保湿 | 該当なし | 江原道の資料脚注3「アセロラチェリー発酵液、アセロラ果実エキス＜保湿成分＞」を確認。果実抽出物と発酵液は別物で、保湿は両者を組み合わせた配合例。 [https://www.kohgendo.com/brand/the_skinwake/] | 一致・変更あり |
| アッケシソウエキス | 規格の定義と用途を資料本文で確認／保湿・整肌 | 該当なし | テクノーブルのサンゴ草抽出液の同一表示名と組成（エキス、水、BG）および保湿分類を確認。生育環境は原料植物の特徴で、原料の人体での治療効果とは別。 [https://technoble.co.jp/catalog/products/detail/90] | 一致・変更なし |
| アデノシン | 規格の定義と用途を資料本文で確認／整肌 | 該当なし | CIR報告PMID 38146080の整肌用途、PMID 18489289の抄録でアデノシン配合クリーム・フィルムとプラセボのヒト試験を照合。製剤試験であり、成分単独や他製品のシワ改善を保証しない。 [https://pubmed.ncbi.nlm.nih.gov/38146080/ ; https://pubmed.ncbi.nlm.nih.gov/18489289/] | 一致・変更あり |
| アボカドエキス | 原料同定・当該用途の出典を確認／保湿 | 該当なし | 原料メーカー記載のPersea americana果実、水とBGの配合原料、保湿用途。果実油そのものの出典ではない。 [https://www.ichimaru.co.jp/cosmetics/179] | 一致・変更あり |
| アマニ脂肪酸カプリリルグリコール | 規格の定義と用途を資料本文で確認／微生物の増殖を抑える・整肌用原料の一部 | 該当なし | CAPRYLYL GLYCOL LINSEEDATE: ANTIMICROBIAL [https://cosmileeurope.eu/inci/detail/17227/caprylyl-glycol-linseedate/] / COSMILEの同一INCIのANTIMICROBIALを確認。アベンヌの整肌混合原料の成分対応は再確認する。 / アベンヌの公式ページ脚注2のディオレニルの3成分（対象、カプリリルグリコール、ソルビン酸K）と整肌目的を確認。COSMILEの当該原料の抗微生物用途と複合の整肌を分離。 [https://cosmileeurope.eu/inci/detail/17227/caprylyl-glycol-linseedate/ ; https://www.avene.co.jp/products/bc/20/] | 一致・変更あり |
| アミノプロピルジメチコン | 同一原料の定義・用途の該当行を確認／髪の感触を整える・整肌 | 該当行対照済み：Methicones報告 表1 PDF p17 Aminopropyl Dimethicone | 元の台帳記載の用途と出典を対照。 | 一致・変更あり |
| アミノメチルプロパノール | 原料同定・当該用途の出典を確認／pH調整・処方の安定化 | 該当なし | メーカーの構造図で水酸基1個とアミノ基1個。カルボマー、脂肪酸系乳化剤と併用する処方と中和用途を照合。 [https://www.advancionsciences.com/wp-content/uploads/2021/03/ADV_8935_12_1_PersonalCareBrochure_Final_LR.pdf#page=2] | 一致・変更あり |
| アミノメチルプロパンジオール | 原料同定・当該用途の出典を確認／pH調整・顔料の分散安定 | 該当なし | メーカーの構造図で水酸基2個とアミノ基1個。製品詳細で中和と顔料分散の安定化を確認。 [https://www.advancionsciences.com/wp-content/uploads/2021/03/ADV_8935_12_1_PersonalCareBrochure_Final_LR.pdf#page=2 ; https://www.advancionsciences.com/products/ampd-ultra-pc/] | 一致・変更あり |
| アルカリゲネス産生多糖体 | 同一原料の定義・用途の該当行を確認／増粘・保湿・分散安定 | 該当行対照済み：微生物多糖 表1 PDF p28 Alcaligenes Polysaccharides | 元の台帳記載の用途と出典を対照。 | 一致・変更あり |
| アルキル-1,3-ジメチルブチルエーテル | 根拠を確認（メモ参照）／製品の油分を構成する | 該当なし | WO2024095918A1の成分(B)に同じ物質名とエーテル油／油相用途。肌への性能には拡張していない。 | 一致・変更あり |
| アルキル(C20-22)リン酸 | 出典と修正方針を確認（メモ参照）／乳化用原料の一部 | 該当なし | Seppic SENSANOV WRのINCIはC20-22 Alkyl PhosphateとC20-22 Alcohols。処方例の乳化剤はこの組合せを指し、リン酸エステル単独の性能とはしていない。 [https://www.seppic.com/sites/seppic/files/2024/04/15/beauty-care-index-2024.pdf ; https://www.seppic.com/sites/seppic/files/2017/07/28/form-eu07360-energizing-essence.pdf#page=1] | 一致・変更あり |
| アルキルグリコシド | 出典と修正方針を確認（メモ参照）／洗浄・乳化 | 該当なし | 花王の構造及び洗浄料用途、Seppic MONTANOVの糖と脂肪族アルコールを組み合わせた乳化用原料を確認。単独効果と混合原料の用途を区別。 [https://chemical.kao.com/content/dam/sites/kao/chemical-kao-com/jpja/pdf/technology/saicm/article_05/SafetySummary_jpja_AG.pdf ; https://www.seppic.com/sites/seppic/files/2024/04/15/beauty-care-index-2024.pdf#page=23 ; https://www.seppic.com/sites/seppic/files/2023/04/19/10736_GB_01_March%202023%20-%20Montanov%20range%20-%20formulas%20booklet%20GB%20%282%29_compressed.pdf#page=2] | 一致・変更あり |
| アルゲエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿・整肌 | 該当なし | ALGAE EXTRACT: FRAGRANCE, HUMECTANT, ORAL CARE, SKIN CONDITIONING - EMOLLIENT, SKIN CONDITIONING - MISCELLANEOUS [https://cosmileeurope.eu/inci/detail/627/algae-extract/] | 一致・変更あり |
| アルテア根エキス | 根拠を確認（メモ参照）／保湿・整肌 | 該当なし | ALTHAEA OFFICINALIS ROOT EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/734/althaea-officinalis-root-extract/] / アキュライズ公式の個別用途表19行が保湿・整肌、COSMILEは同一根エキスのSKIN CONDITIONING。 | 一致・変更あり |
| アルテロモナス発酵エキス | 規格の定義と用途を資料本文で確認／保湿・整肌 | 該当なし | 原料を使うIPSの成分解説が多糖類と保湿目的を明記。資生堂は酵母エキス・当該成分・グリセリンの組合せの保湿保護と記載し、単独効果の根拠にしていない。 [https://www.ips-cosmetics.co.jp/products/ingredients.html ; https://www.shiseido.co.jp/dprogram/product/lotion_emulsion/vitalizing_clear_emulsion/] | 一致・変更あり |
| α-グルカン | 出典と修正方針を確認（メモ参照）／保湿 | 該当なし | シャンプー原料資料はα-グルカンを保湿剤と明記。NITEの元リンクの本文で当該記述の位置を確認できないため、構造の定義はEPOの公報の段落0014に差し替え、製剤の例と区別。 [https://www.nite.go.jp/data/000103622.pdf#page=38 ; https://kankyo-hozen.biz/wp-content/themes/code_kankyou/files/miduha/miduha%20pure%20shampoo_CDT.pdf#page=2 ; https://data.epo.org/publication-server/rest/v1.2/publication-dates/20230419/patents/EP3512955NWB1/document.pdf#page=6] | 一致・変更あり |
| アルミナ | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／研磨・不透明化 | 該当なし | ALUMINA: ABRASIVE, ABSORBENT, ANTICAKING, BULKING, OPACIFYING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/738/alumina/] | 一致・変更なし |
| アロエベラ葉エキス | 原料同定・当該用途の出典を確認／保湿 | 該当なし | メーカー製品特徴の葉汁とアロイン除去は当該製品に限定。原料用途の保湿。 [https://www.ichimaru.co.jp/cosmetics/345] | 一致・変更なし |
| イザヨイバラエキス | 原料同定・当該用途の出典を確認／整肌 | 該当なし | 果実由来を原料メーカーの製品特徴で確認。別の公式技術紹介で紫外線を浴びる肌のケア用の提案例を照合。日焼け止め効果を記載しない。 https://www.ichimaru.co.jp/research/featured/19 [https://www.ichimaru.co.jp/cosmetics/317] | 一致・変更なし |
| イソステアリルアルコール | 出典と修正方針を確認（メモ参照）／肌をやわらかく保つ | 該当なし | ISOSTEARYL ALCOHOL: FRAGRANCE FUNCTIONAL, SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/7589/isostearyl-alcohol/] / COSMILEの同一INCIはエモリエントを確認。特許 JP7886118B2 の成分 B は当該高級アルコールを挙げ、経時安定性を評価する乳化処方の原料である。 / COSMILEの同一INCIのエモリエント用途は確認済み。旧特許は複数成分を使う乳化処方例であり、当該成分単独の乳化安定化を示すものではないため、用途欄はエモリエント、処方での使用は本文の例に限定。 [https://cosmileeurope.eu/inci/detail/7589/isostearyl-alcohol/ ; https://patents.google.com/patent/JP7886118B2/ja] | 一致・変更あり |
| イソステアリルグリセリルペンタエリスリチル | 出典と修正方針を確認（メモ参照）／肌をやわらかく保つ・髪の感触を整える | 該当なし | 既存の解説は一次辞書で定義されておらずガイド独自項目。厚労省の名称対応・ECのエモリエントとヘア用途欄が正確に同一成分か、追加調査を継続。 ／厚労省外原規p527のペンタエリスリトールのイソステアリルグリセリルエーテル、欧州インベントリPDF p196に同一INCI・エモリエント・ヘアコンディショニング。花王Q&Aでは製品の名称対応、英語の成分資料に同じINCIの肌・毛髪のコンディショニング。クレンジング油に載ることだけを機能の根拠にしない。 | 一致・変更あり |
| イソステアリン酸イソステアリル | 出典と修正方針を確認（メモ参照）／肌をやわらかく保つ・粉体をまとめる | 対応済み：表5の該当行と定義・用途を確認 | table: 表3→定義・用途を載せる表5、PDFページと該当行を明記 [https://cir-safety.org/sites/default/files/alkyle032013rep.pdf] | 一致・変更あり |
| イソステアリン酸イソセチル | 出典と修正方針を確認（メモ参照）／肌をやわらかく保つ | 対応済み：表5の該当行と定義・用途を確認 | table: 表3→定義・用途を載せる表5、PDFページと該当行を明記 [https://cir-safety.org/sites/default/files/alkyle032013rep.pdf] | 一致・変更あり |
| イソステアリン酸コレステリル | 規格の定義と用途を資料本文で確認／肌をやわらかく保つ | 該当なし | 花王B0011969の当該名称、分岐脂肪酸のエステル、クリーム・乳液・口紅などのエモリエントを照合。 [https://chemical.kao.com/ja/products/B0011969_ja/] | 一致・変更あり |
| イソステアリン酸ヘキシルデシル | 出典と修正方針を確認（メモ参照）／肌の水分蒸発を抑える | 対応済み：表5の該当行と定義・用途を確認 | table: 表3→定義・用途を載せる表5、PDFページと該当行を明記 [https://cir-safety.org/sites/default/files/alkyle032013rep.pdf] | 一致・変更あり |
| イソステアリン酸ポリエチレングリコール-10 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化・洗浄 | 該当なし | PEG-10 ISOSTEARATE: SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/10350/peg-10-isostearate/] | 一致・変更あり |
| イソステアリン酸ポリオキシエチレンソルビタン | 出典と修正方針を確認（メモ参照）／乳化 | 該当なし | source: PMDA外原規で20が平均付加モル数であると確認。特許の乳化用途例と構造資料を分けて追記。 [https://www.pmda.go.jp/files/000240227.pdf#page=510] | 一致・変更あり |
| イソステアリン酸ポリオキシエチレン水添ヒマシ油 | 当該品の化学名と用途を原料メーカーで確認／乳化・可溶化 | 該当なし | RWIS-120系は乳化・分散、RWIS-150は油や香料の可溶化。モノエステル化と規格の違いを確認。 [https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=19] | 一致・変更あり |
| イソステアリン酸ポリグリセリル | 同一原料または表示群の例示規格の定義・用途を確認／乳化・肌をやわらかく保つ | 該当行対照済み：CIR表3 PDF p36 Polyglyceryl-10 Isostearate | イソステアリン酸のエステル。-10規格の乳化・エモリエントを例として確認。 https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf#page=36 | 一致・変更あり |
| イソステアリン酸水添ヒマシ油 | 出典と修正方針を確認（メモ参照）／油分の感触を調整 | 該当なし | ナショナル美松のMIS-Pは同一名称で水を抱え込む作用となめらかな感触。特許の粉体用油剤候補は増粘を示さないため、増粘の断定を避ける。 [https://nationalmimatsu.co.jp/product-details-ester1.html ; https://patents.google.com/patent/JP7907037B2/en] | 一致・変更あり |
| イソノナン酸イソトリデシル | 出典と修正方針を確認（メモ参照）／肌をやわらかく保つ | 対応済み：表5の該当行と定義・用途を確認 | table: 表3→定義・用途を載せる表5、PDFページと該当行を明記 [https://cir-safety.org/sites/default/files/alkyle032013rep.pdf] | 一致・変更あり |
| イソヘキサデカン | 出典と修正方針を確認（メモ参照）／製品の油分を構成する | 該当なし | source: 単独特許に加えて原料メーカーと同一INCIの用途資料を追加。元の用途は維持。 [https://www.ineos.com/products/?fs=isohexadecane、https://cosmileeurope.eu/inci/detail/7437/isohexadecane/] | 一致・変更あり |
| イソマルト | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿・吸湿 | 該当なし | ISOMALT: HUMECTANT [https://cosmileeurope.eu/inci/detail/7451/isomalt/] | 一致・変更なし |
| イチヤクソウエキス | 出典と修正方針を確認（メモ参照）／保湿・整肌 | 該当なし | 資生堂の報道資料の注記は整肌・保湿の4成分混合（イチヤクソウ、オトギリソウ、トルメンチラ、グリセリン）。個別成分だけで保湿・整肌が確認されたように見える冒頭を限定。 [https://corp.shiseido.com/jp/newsimg/3051_p1o04_jp.pdf ; https://corp.shiseido.com/jp/releimg/1750-j.pdf] | 一致・変更あり |
| イヌリン | 出典と修正方針を確認（メモ参照）／保湿・感触調整 | 該当なし | 日本精化のInulin-SC資料と同社執筆記事のJST収録抄録で、サトウキビ由来のショ糖を原料にしたこの規格で保湿・べたつき調整を確認。その他の規格や完成品の効果へ広げない。 [https://www.nipponseika-cosme.com/pdf/tds/Inulin-SC.pdf ; https://jglobal.jst.go.jp/detail?JGLOBAL_ID=202302244400240460] | 一致・変更あり |
| イノノツスオブリクウスエキス | 規格の定義と用途を資料本文で確認／保湿 | 該当なし | BASF原料情報でチャーガ／カバノアナタケの抽出物。BULK HOMMEは当該成分を個別に保湿と記載。原料メーカーの作用説明を人への一般的美容効果として流用しない。 [https://www.basf.com/jp/ja/products/personal-care/bioactives/Inolixir ; https://bulk.co.jp/shop/pages/sp_ingredient_beauty] | 一致・変更あり |
| イリス根エキス | 規格の定義と用途を資料本文で確認／保湿・整肌 | 該当なし | オルビスの原料説明でイリス根エキスのうるおい、キメ、保湿の用途。別のモモ果実エキスの記載を使っていない。 [https://corp.orbis.co.jp/wp-content/uploads/2024/03/20240319_clnce.pdf] | 一致・変更なし |
| ウメ果実エキス | 出典と修正方針を確認（メモ参照）／整肌 | 該当なし | 丸善製薬の製品情報でPrunus Mume Fruit Extract、果実、BG・水の三成分を確認。ヒト試験の対象は混合原料を配合した特定クリーム。肌色や弾力の改善を一般化せず、試験対象を本文でも明確化。 [https://www.maruzenpcy.co.jp/english/product/cosmetics/ume/] | 一致・変更あり |
| エクトイン | 規格の定義と用途を資料本文で確認／保湿 | 該当なし | スペックケムのSpecBio EctoineのINCI、発酵で得る環状化合物と保湿用途を確認。他のメーカー主張（紫外線防御や治療）は転用していない。 [https://specchemjp.com/product6/] | 一致・変更あり |
| エチルセルロース | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／皮膜形成・粘度調整 | 該当なし | ETHYLCELLULOSE: BINDING, FILM FORMING, FRAGRANCE FUNCTIONAL, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/5430/ethylcellulose/] | 一致・変更あり |
| エチレンジアミンジコハク酸三ナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／キレート（金属イオンをとらえる） | 該当なし | TRISODIUM ETHYLENEDIAMINE DISUCCINATE: CHELATING [https://cosmileeurope.eu/inci/detail/16590/trisodium-ethylenediamine-disuccinate/] | 一致・変更あり |
| エナンチアクロランタ樹皮エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | ENANTIA CHLORANTHA BARK EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/5234/enantia-chlorantha-bark-extract/] | 一致・変更あり |
| N-オクタノイルグリシン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄・皮脂ケア | 該当なし | CAPRYLOYL GLYCINE: ANTI-SEBORRHEIC, ANTI-SEBUM, ANTIMICROBIAL, DEODORANT, HAIR CONDITIONING, SURFACTANT - CLEANSING [https://cosmileeurope.eu/inci/detail/2595/capryloyl-glycine/] | 一致・変更あり |
| n-オクチルシリル化ベンガラ | 規格の定義と用途を資料本文で確認／赤系の着色・顔料の分散 | 該当なし | JP5285984B2のPDF 8頁の画像表1にオクチルシリル化酸化鉄（黄色、ベンガラ、黒）。FDAのIron oxidesは母材の着色用途、三好化成ALTは類似する表面処理技術で油への分散性を説明。処理済み顔料をFDAが個別に評価したとは述べない。 [https://patentimages.storage.googleapis.com/aa/85/42/1512da4b9f51df/JP5285984B2.pdf#page=8 ; https://miyoshiamerica.com/products/alt-treatment/ ; https://www.fda.gov/cosmetics/cosmetic-ingredient-names/color-additives-permitted-use-cosmetics ; https://patents.google.com/patent/JP6815066B2/ja] | 一致・変更あり |
| n-オクチルシリル化黒酸化鉄 | 規格の定義と用途を資料本文で確認／暗い色の着色・顔料の分散 | 該当なし | JP5285984B2のPDF 8頁の画像表1に当該黒色の表面処理品。FDAのIron oxidesは母材の着色用途。三好化成ALTの処理用途とJP6815066B2の化粧品用酸化鉄の疎水化処理を分けて確認。 [https://patentimages.storage.googleapis.com/aa/85/42/1512da4b9f51df/JP5285984B2.pdf#page=8 ; https://miyoshiamerica.com/products/alt-treatment/ ; https://www.fda.gov/cosmetics/cosmetic-ingredient-names/color-additives-permitted-use-cosmetics ; https://patents.google.com/patent/JP6815066B2/ja] | 一致・変更あり |
| n-オクチルシリル化酸化チタン | 規格の定義と用途を資料本文で確認／粉体の分散・紫外線防御用原料 | 該当なし | JPWO2003015723A1の表5の実施処方に、同名の表面処理品を使う日焼け止め兼下地の例。三好化成ALTの油相への分散技術と組み合わせて確認し、製品の紫外線防御性能を言い切らない。 [https://miyoshiamerica.com/products/alt-treatment/ ; https://patents.google.com/patent/JPWO2003015723A1/en] | 一致・変更あり |
| N-ラウロイル-L-グルタミン酸ジ(コレステリル・ベヘニル・オクチルドデシル) | 出典と修正方針を確認（メモ参照）／肌をやわらかく保つ | 該当なし | 味の素の製品比較表のCL-301行（同一INCI、グルタミン酸系のワックス状エモリエント）。APS-307本体はβ-アラニンの別成分。 [https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf#page=1] | 一致・変更あり |
| MA・ジイソブチレン共重合体ナトリウム液 | 規格の定義と用途を資料本文で確認／皮膜形成 | 該当なし | PMDA p2819はナトリウム塩の水溶液。欧州委員会PDF p378の SODIUM MA/DIISOBUTYLENE COPOLYMER 行で皮膜形成。規格の定義と配合機能は別資料。 [https://www.pmda.go.jp/files/000240227.pdf#page=2819 ; https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=378] | 一致・変更あり |
| 塩化アルキルトリメチルアンモニウム | 規格の定義と用途を資料本文で確認／毛髪コンディショニング・帯電防止 | 該当なし | BEHENTRIMONIUM CHLORIDE: ANTISTATIC, HAIR CONDITIONING, PRESERVATIVE [https://cosmileeurope.eu/inci/detail/1530/behentrimonium-chloride/] / 外原規p652にRは主にC20〜22と記載。COSMILEはベヘントリモニウムクロリドの毛髪用途を確認。配合製品ごとの用途と炭素鎖の内訳は断定しない。 [https://www.mhlw.go.jp/content/001455270.pdf#page=652 ; https://cosmileeurope.eu/inci/detail/1530/behentrimonium-chloride/] | 一致・変更あり |
| 塩化カリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／粘度調整 | 該当なし | POTASSIUM CHLORIDE: VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/12641/potassium-chloride/] | 一致・変更なし |
| 塩化亜鉛 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／収れん | 該当なし | ZINC CHLORIDE: ADSTRINGENT, ANTIMICROBIAL, ORAL CARE, SOOTHING [https://cosmileeurope.eu/inci/detail/17098/zinc-chloride/] | 一致・変更あり |
| エンテロコッカスフェカリス | 規格の定義と用途を資料本文で確認／保湿 | 該当なし | ロート製薬RESTAの成分別説明と※8（保湿成分）を確認。一般に乳酸菌であることと当該化粧品の生菌・死菌は別判断。 [https://jp.rohto.com/resta/] | 一致・変更なし |
| 黄酸化鉄 | 規格の定義と用途を資料本文で確認／黄色系の着色 | 該当なし | FDAの酸化鉄着色欄とJP6815066B2の成分Bの黄・ベンガラ・黒の三種類を照合。黄系の色と調整の説明で規格配合濃度を断定しない。 [https://www.fda.gov/cosmetics/cosmetic-ingredient-names/color-additives-permitted-use-cosmetics ; https://patents.google.com/patent/JP6815066B2/ja] | 一致・変更あり |
| オオアザミ果実エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | SILYBUM MARIANUM FRUIT EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/14481/silybum-marianum-fruit-extract/] | 一致・変更あり |
| オークエキス | 規格の定義と用途を資料本文で確認／保湿・整肌 | 該当なし | コーセー公式の脚注1でヨーロッパナラ木エキスと、他の抽出物やグリセリンと組み合わせた保湿目的を確認。ヨーロッパナラの木部に限定できるのは当該資料の例。 [https://corp.kose.co.jp/ja/media/2018/08/20180816.pdf] | 一致・変更あり |
| オクタステアリン酸ポリグリセリル-6 | 出典と修正方針を確認（メモ参照）／乳化 | 対応済み：表3の引用を製法節に限定し、同一INCIの用途をCOSMILEで確認 | structure: グリセリン部分の個数を平均と明示。CIRの製法節にて数字の意味を確認 [https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf] / CIR表3の一致行を確認できない。COSMILEの個別用途は乳化。 https://cosmileeurope.eu/inci/detail/12264/polyglyceryl-6-octastearate/ | 一致・変更あり |
| オクテニルコハク酸デンプンアルミニウム | 出典と修正方針を確認（メモ参照）／油分の吸着・感触調整 | 該当なし | 原料流通元のINCI欄はAluminum Starch Octenylsuccinate。Nouryonの原料本文にトウモロコシ系加工デンプンの吸油、べたつき軽減。アルミニウムを含まない別品TS PUREの説明ではない。旧Stepan資料は本文が取得できず、処方例として独立確認できていない。 [https://www.stepan.com/content/dam/stepan-dot-com/webdam/website-product-documents/starter-formulations/StepanFormulation1520.pdf ; https://www.essentialingredients.com/Products/Detail/AN-DryFloPure-050-CT ; https://www.nouryon.com/ja-jp/product/dry-flo-pure/] | 一致・変更あり |
| オクラ果実エキス | 規格の定義と用途を資料本文で確認／保湿 | 該当なし | 一丸ファルコス「フィトヒアロンB」同一表示、原料メーカーシントー化学のオクラ果実由来多糖の保水性と用途を対照。リポソームによる浸透や他のメーカー機能をエキス全体に転用していない。 [https://www.shinto-c.com/botanicalmaterial/] | 一致・変更あり |
| オドリコソウエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／収れん・着香 | 該当なし | LAMIUM ALBUM EXTRACT: ADSTRINGENT, FRAGRANCE [https://cosmileeurope.eu/inci/detail/7940/lamium-album-extract/] | 一致・変更あり |
| オノニスエキス | 規格の定義と用途を資料本文で確認／皮脂ケア・整肌 | 該当なし | ONONIS SPINOSA ROOT EXTRACT: ANTI-SEBUM, SOOTHING [https://cosmileeurope.eu/inci/detail/9877/ononis-spinosa-root-extract/] / COSMILEのOnonis Spinosa Root Extractの根・ANTI-SEBUM・SOOTHING欄。当該種の根の原料例として限定している。 [https://cosmileeurope.eu/inci/detail/9877/ononis-spinosa-root-extract/] | 一致・変更あり |
| オリーブ油脂肪酸ソルビタン | 出典と修正方針を確認（メモ参照）／乳化安定・肌をやわらかく保つ | 掲載論文の表1の該当行を照合 | source: CIRポータルに本文が取れない経路があり、同じ表1の該当行を確認できるCIRの掲載論文を併記。表番号と役割の記述は維持。 [https://journals.sagepub.com/doi/full/10.1177/1091581819871877] | 一致・変更あり |
| オリーブ葉エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | OLEA EUROPAEA LEAF EXTRACT: FRAGRANCE, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/9694/olea-europaea-leaf-extract/] | 一致・変更あり |
| オリゴペプチド-24 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | OLIGOPEPTIDE-24: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/9805/oligopeptide-24/] | 一致・変更なし |
| オリザノール | 同じURLの用途欄を別の取得経路で照合／整肌 | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：ANTISTATIC, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/9980/oryzanol/] | 一致・変更なし |
| オレアノール酸 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | OLEANOLIC ACID: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/9720/oleanolic-acid/] | 一致・変更あり |
| オレイン酸(トリエチレングリコール/プロピレングリコール) | 判断保留（再確認済み）／用途の確認中 | 該当なし | ／検索と外原規でモノ／ジエステル混合物の定義。個別成分や別鎖のグリコールエステルではなく、当該混合物そのものに対応する化粧品用途を確認できず。 | 一致・変更あり・重複保留 |
| オレイン酸エチル | 規格の定義と用途を資料本文で確認／肌をやわらかく保つ・溶剤 | 該当なし | Croda EOの Ethyl Oleate 行と溶剤・エモリエントエステル分類を照合。 [https://www.crodabeauty.com/en-gb/products/product/507-crodamol_1_eo] | 一致・変更あり |
| オレイン酸オレイル | 出典と修正方針を確認（メモ参照）／肌をやわらかく保つ | 対応済み：表5の該当行と定義・用途を確認 | table: 表3→定義・用途を載せる表5、PDFページと該当行を明記 [https://cir-safety.org/sites/default/files/alkyle032013rep.pdf] | 一致・変更あり |
| オレイン酸グリセリル | 同一原料の定義・用途の該当行を確認／乳化・肌をやわらかく保つ | 該当行対照済み：グリセリン脂肪酸モノエステル 表2 PDF p18 Glyceryl Oleate | 元の台帳記載の用途と出典を対照。 | 一致・変更あり |
| オレイン酸コレステリル | 規格の定義と用途を資料本文で確認／肌をやわらかく保つ | 該当なし | ナショナル美松Mの単独品で当該INCI・抱水性とエモリエントを確認。別製品MIXに含まれる遊離コレステロールの効果を流用していない。 [https://nationalmimatsu.co.jp/product-details-ester5.html] | 一致・変更なし |
| オレイン酸デシル | 出典と修正方針を確認（メモ参照）／肌をやわらかく保つ | 対応済み：表5の該当行と定義・用途を確認 | table: 表3→定義・用途を載せる表5、PDFページと該当行を明記 [https://cir-safety.org/sites/default/files/alkyle032013rep.pdf] | 一致・変更あり |
| オレイン酸フィトステリル | 規格の定義と用途を資料本文で確認／肌をやわらかく保つ | 該当なし | 外原規p825でフィトステロールとオレイン酸のエステル。メーカーの成分解説がエモリエント、COSMILEは整肌欄。 [https://feelherb.s-herb.com/component_dictionary/c10050/ ; https://www.pmda.go.jp/files/000240227.pdf#page=825] | 一致・変更あり |
| オレイン酸ポリオキシエチレン(6)ソルビタン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化 | 該当なし | PEG-6 SORBITAN OLEATE: FRAGRANCE FUNCTIONAL, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/10975/peg-6-sorbitan-oleate/] | 一致・変更あり |
| オレフィン(C14-16)スルホン酸ナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄・起泡 | 該当なし | SODIUM C14-16 OLEFIN SULFONATE: CLEANSING, FOAMING, SURFACTANT - CLEANSING [https://cosmileeurope.eu/inci/detail/14614/sodium-c14-16-olefin-sulfonate/] | 一致・変更あり |
| オレンジラフィー油 | 出典と修正方針を確認（メモ参照）／エモリエント（肌を柔らかく保つ） | 該当なし | 外原規p874は魚由来で不飽和脂肪酸と高級アルコールのロウエステルを含む液状油。ファンケル成分用途表がエモリエントを確認。「ロウ状」を固体の意味と誤読させないよう、ロウエステルと液状を明示。 [https://www.mhlw.go.jp/content/000839905.pdf#page=874 ; https://www.fancl.co.jp/item/Seibun?category=01&item_id=3793-11] | 一致・変更あり |
| オレンジ果実エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・酸化防止 | 該当なし | CITRUS SINENSIS FRUIT EXTRACT: ANTIOXIDANT, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/20349/citrus-sinensis-fruit-extract/] | 一致・変更あり |
| オレンジ果皮油 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／着香 | 該当なし | CITRUS AURANTIUM DULCIS PEEL OIL: FRAGRANCE, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/21738/citrus-aurantium-dulcis-peel-oil/] | 一致・変更あり |
| カシア樹皮エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／着香 | 該当なし | CINNAMOMUM CASSIA BARK EXTRACT: FRAGRANCE, HAIR CONDITIONING, ORAL CARE [https://cosmileeurope.eu/inci/detail/3341/cinnamomum-cassia-bark-extract/] | 一致・変更あり |
| 加水分解イネ葉エキス | 出典と修正方針を確認（メモ参照）／保湿 | 該当なし | コーセーのイネ出穂前葉抽出加水分解物と配合説明を確認。保湿原料名「コラゲサポートCPX」は7成分または表示上の複合成分であり、単独の働きを保証しない。 [https://prtimes.jp/main/html/rd/p/000000030.000049980.html] | 一致・変更あり |
| 加水分解キシラン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | HYDROLYZED XYLAN: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/7041/hydrolyzed-xylan/] | 一致・変更なし |
| 加水分解クチナシエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／酸化防止 | 該当なし | HYDROLYZED GARDENIA FLORIDA EXTRACT: ANTIOXIDANT [https://cosmileeurope.eu/inci/detail/6861/hydrolyzed-gardenia-florida-extract/] | 一致・変更なし |
| 加水分解コーンスターチ | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿・粘度調整 | 該当なし | HYDROLYZED CORN STARCH: BINDING, FRAGRANCE FUNCTIONAL, HUMECTANT, SKIN CONDITIONING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/6835/hydrolyzed-corn-starch/] | 一致・変更あり |
| 加水分解コメエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・毛髪コンディショニング | 該当なし | HYDROLYZED RICE EXTRACT: HAIR CONDITIONING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/6962/hydrolyzed-rice-extract/] | 一致・変更あり |
| 加水分解シロバナルーピンタンパク | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・毛髪コンディショニング | 該当なし | HYDROLYZED LUPINE PROTEIN: ANTISTATIC, HAIR CONDITIONING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/6897/hydrolyzed-lupine-protein/] | 一致・変更なし |
| 加水分解酵母 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・毛髪コンディショニング | 該当なし | HYDROLYZED YEAST: HAIR CONDITIONING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/7042/hydrolyzed-yeast/] | 一致・変更あり |
| 加水分解酵母エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | HYDROLYZED YEAST EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/7043/hydrolyzed-yeast-extract/] | 一致・変更あり |
| 加水分解卵殻膜 | 規格の定義と用途を資料本文で確認／保湿 | 該当なし | アルマード資料の※2「加水分解卵殻膜（保湿成分）」を確認。ナイアシンアミドなどと区別し、医薬部外品の承認効能を帰属させていない。 [https://www.almado.jp/news/pdf/250822_pr_almado_ODEMODE_skinvveilfoundation_newproduct.pdf#page=4] | 一致・変更なし |
| カフェイン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | CAFFEINE: FRAGRANCE, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/2351/caffeine/] | 一致・変更あり |
| カプリルヒドロキサム酸 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／キレート | 該当なし | CAPRYLHYDROXAMIC ACID: CHELATING [https://cosmileeurope.eu/inci/detail/2579/caprylhydroxamic-acid/] | 一致・変更なし |
| カプリル酸グリセリル | 同一原料の定義・用途の該当行を確認／乳化・肌をやわらかく保つ | 該当行対照済み：グリセリン脂肪酸モノエステル 表2 PDF p16 Glyceryl Caprylate | 元の台帳記載の用途と出典を対照。 | 一致・変更あり |
| カプロオイルスフィンゴシン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・毛髪コンディショニング | 該当なし | CAPROOYL SPHINGOSINE: HAIR CONDITIONING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/2565/caprooyl-sphingosine/] | 一致・変更なし |
| カプロオイルフィトスフィンゴシン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・毛髪コンディショニング | 該当なし | CAPROOYL PHYTOSPHINGOSINE: HAIR CONDITIONING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/2564/caprooyl-phytosphingosine/] | 一致・変更なし |
| カムカムエキス | 規格の定義と用途を資料本文で確認／保湿 | 該当なし | アルビオン製品説明はカムカムエキスを個別に保湿成分として明記し、ナイアシンアミドの承認効能を区分。文中では使用部位を追加断定しない。 [https://albion.co.jp/site/g/gAAAORC/] | 一致・変更あり |
| ガラクトアラビナン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／皮膜形成 | 該当なし | GALACTOARABINAN: FILM FORMING [https://cosmileeurope.eu/inci/detail/5746/galactoarabinan/] | 一致・変更なし |
| カラメル | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／着色 | 該当なし | CARAMEL: COLORANT, FRAGRANCE FUNCTIONAL [https://cosmileeurope.eu/inci/detail/2640/caramel/] | 一致・変更あり |
| カリンエキス | 出典と修正方針を確認（メモ参照）／湿潤・整肌 | 該当なし | PMDAのp946にChaenomeles sinensisの果実を明記。COSMILEの同一INCIは湿潤を製品の水分保持、整肌を肌の状態維持と定義。皮膚の水分量が増えるという記述にはしない。 [https://kcia.or.kr/cid/search/ingd_view.php?no=261 ; https://www.pmda.go.jp/files/000240227.pdf#page=946 ; https://cosmileeurope.eu/fr/inci/ingredient/3029/chaenomeles-sinensis-fruit-extract/] | 一致・変更あり |
| カリ含有石ケン素地 | 規格の定義と用途を資料本文で確認／洗浄 | 該当なし | 製品の原料名・役割を対にした環境保全研究所資料1頁に洗浄剤・皮脂の洗浄。カリ含有は石ケン脂肪酸のカリウム塩を含む意味で、遊離水酸化カリウム単独の用途と混同しない。 [https://www.kankyo-hozen.co.jp/khlweb/wp-content/uploads/2022/02/Awaomoi-Makeup-soap-All-ingredients.pdf#page=1] | 一致・変更あり |
| カルナウバロウ | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／皮膜形成・エモリエント（肌を柔らかく保つ） | 該当なし | COPERNICIA CERIFERA CERA: FILM FORMING, SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT [https://cosmileeurope.eu/inci/detail/3787/copernicia-cerifera-cera/] | 一致・変更あり |
| カルボキシメチルグルカンナトリウム | 規格の定義と用途を資料本文で確認／増粘・粉体をまとめる | 該当行対照済み：微生物多糖 表1 PDF p27 Sodium Carboxymethyl Beta-Glucan（例示されるβ型） | CIR表1 p27 の当該β型でカルボキシメチルエーテルのNa塩、結合剤および増粘を確認。CMグルカンメーカーの配合品はフェノキシエタノール入りなので組成と機能を別に扱う。 [https://cir-safety.org/sites/default/files/microb092012rep.pdf] | 一致・変更なし |
| カンゾウ根エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・肌をなめらかに保つ | 該当なし | GLYCYRRHIZA GLABRA ROOT EXTRACT: BLEACHING, FRAGRANCE, SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT, SMOOTHING, SOOTHING [https://cosmileeurope.eu/inci/detail/6154/glycyrrhiza-glabra-root-extract/] | 一致・変更あり |
| カンゾウ抽出末 | 規格の定義と用途を資料本文で確認／湿潤 | 該当なし | ヴァーナルの成分・用途の対応表でカンゾウ抽出末の湿潤剤を確認。有効成分欄や別の甘草由来成分と区別している。 [https://www.vernal.co.jp/shop/g/g158533/] | 一致・変更あり |
| カンゾウ葉エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | GLYCYRRHIZA GLABRA LEAF EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/6150/glycyrrhiza-glabra-leaf-extract/] | 一致・変更あり |
| カンテン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／粘度調整・結合 | 該当なし | AGAR: BINDING, FRAGRANCE, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/533/agar/] | 一致・変更なし |
| キイチゴエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | RUBUS IDAEUS FRUIT EXTRACT: ADSTRINGENT, KERATOLYTIC, SKIN CONDITIONING, SMOOTHING, TONIC [https://cosmileeurope.eu/inci/detail/27044/rubus-idaeus-fruit-extract/] | 一致・変更あり |
| キサンタンガム | 同一原料の定義・用途の該当行を確認／増粘・乳化安定 | 該当行対照済み：微生物多糖 表1 PDF p17 Xanthan Gum | 元の台帳記載の用途と出典を対照。 | 一致・変更あり |
| キサンタンヒドロキシプロピルトリモニウムクロリド | 同一原料の定義・用途の該当行を確認／増粘・保湿・髪の感触を整える | 該当行対照済み：微生物多糖 表1 PDF p19 Xanthan Hydroxypropyl Trimonium Chloride | 元の台帳記載の用途と出典を対照。 | 一致・変更なし |
| キシリチルグルコシド | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿 | 該当なし | XYLITYLGLUCOSIDE: HUMECTANT, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/17014/xylitylglucoside/] | 一致・変更なし |
| キダチアロエ葉エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿・整肌 | 該当なし | ALOE ARBORESCENS LEAF EXTRACT: MOISTURISING, SKIN CONDITIONING, SOOTHING [https://cosmileeurope.eu/inci/detail/682/aloe-arborescens-leaf-extract/] | 一致・変更なし |
| キャンデリラロウ | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／硬さ・粘度調整・皮膜形成 | 該当なし | EUPHORBIA CERIFERA CERA: EMULSION STABILISING, FILM FORMING, GEL FORMING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/17595/euphorbia-cerifera-cera/] | 一致・変更あり |
| キュウリ果実エキス | 同じURLの用途欄を別の取得経路で照合／整肌・エモリエント（肌を柔らかく保つ） | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT [https://cosmileeurope.eu/inci/detail/3938/cucumis-sativus-fruit-extract/] | 一致・変更あり |
| クインスシードエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・着香 | 該当なし | PYRUS CYDONIA SEED EXTRACT: FRAGRANCE, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/13479/pyrus-cydonia-seed-extract/] | 一致・変更あり |
| クエン酸トリエチル | 出典と修正方針を確認（メモ参照）／香料の基剤・防臭製品の処方 | 該当なし | TRIETHYL CITRATE: FRAGRANCE FUNCTIONAL, PLASTICISER [https://cosmileeurope.eu/inci/detail/16392/triethyl-citrate/] / source: COSMILEの香料機能欄は防臭を挙げないため、メーカーのクエン酸トリエチル原料の防臭製剤への配合用途を併記。 [https://www.jungbunzlauer.com/application/deodorants/] | 一致・変更あり |
| クマザサエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | SASA VEITCHII LEAF EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/14192/sasa-veitchii-leaf-extract/] | 一致・変更あり |
| グリコーゲン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿・整肌 | 該当なし | GLYCOGEN: HUMECTANT, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/6112/glycogen/] | 一致・変更あり |
| クリサンテルムインジクムエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | CHRYSANTHELLUM INDICUM EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/3151/chrysanthellum-indicum-extract/] | 一致・変更あり |
| クリスマムマリチマムカルス培養液 | 規格の定義と用途を資料本文で確認／保湿 | 該当なし | アスカの成分説明本文に同一名称、植物カルス培養液をろ過して得る原料と水分保持。Beの報道資料は製品レベルで他の保湿成分も含むので単独作用の根拠にしない。 [https://www.aska-corp.jp/askanet/NetServlet?HD_ingredientCode=5479&bn=searchIngredientDetail ; https://www.a-ms2.com/cms/wp-content/uploads/2020/05/be_release_facesheet.pdf] | 一致・変更あり |
| グリセリン脂肪酸エステル | 出典と修正方針を確認（メモ参照）／乳化・乳化安定化 | 該当なし | 花王の資料は1つの脂肪酸と結合したモノエステル品のみに乳化、乳化安定化の根拠がある。表示全体と代表例を区別。 [https://chemical.kao.com/content/dam/sites/kao/chemical-kao-com/jpja/pdf/technology/saicm/article_05/SafetySummary_jpja_GMFAE.pdf] | 一致・変更あり |
| グリチルリチン酸アンモニウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | AMMONIUM GLYCYRRHIZATE: FLAVOURING, FRAGRANCE FUNCTIONAL, SKIN CONDITIONING - MISCELLANEOUS [https://cosmileeurope.eu/inci/detail/904/ammonium-glycyrrhizate/] | 一致・変更なし |
| グルコース | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿 | 該当なし | GLUCOSE: FRAGRANCE FUNCTIONAL, HUMECTANT [https://cosmileeurope.eu/inci/detail/5897/glucose/] | 一致・変更なし |
| グルコサミン塩酸塩 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／毛髪コンディショニング・帯電防止 | 該当なし | GLUCOSAMINE HCL: ANTISTATIC, HAIR CONDITIONING [https://cosmileeurope.eu/inci/detail/5893/glucosamine-hcl/] | 一致・変更あり |
| グルコシルヘスペリジン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿・整肌 | 該当なし | GLUCOSYL HESPERIDIN: HUMECTANT, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/5903/glucosyl-hesperidin/] | 一致・変更あり |
| グルコシルルチン | 出典と修正方針を確認（メモ参照）／酸化防止 | 該当なし | 東洋精糖の化粧品素材αGルチンPS-Cで、表示名・酵素による水溶化・酸化防止剤用途を同じ資料で確認。食品での機能や肌での抗酸化効果に置き換えていない。 [https://www.toyosugar.co.jp/functional_ingredients/item/cosmetic/rutin/] | 一致・変更あり |
| グルコマンナン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・皮膚保護 | 該当なし | GLUCOMANNAN: SKIN CONDITIONING, SKIN PROTECTING [https://cosmileeurope.eu/inci/detail/5887/glucomannan/] | 一致・変更あり |
| グルコン酸亜鉛 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・防臭 | 該当なし | ZINC GLUCONATE: ANTIMICROBIAL, DEODORANT, ORAL CARE, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/17111/zinc-gluconate/] | 一致・変更あり |
| グルタミン酸ジ酢酸四ナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／キレート | 該当なし | TETRASODIUM GLUTAMATE DIACETATE: CHELATING [https://cosmileeurope.eu/inci/detail/17638/tetrasodium-glutamate-diacetate/] | 一致・変更なし |
| クロルヒドロキシアルミニウム | 規格の定義と用途を資料本文で確認／制汗 | 該当なし | ライオンの制汗剤の効能（制汗）と当該有効成分欄を照合。既存解説は制汗剤での配合目的に限り、ここで化粧品の全製品に法的効能を認めるものではない。 [https://www.lion.co.jp/ja/products/329] | 一致・変更なし |
| クロルフェネシン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／防腐 | 該当なし | CHLORPHENESIN: ANTIMICROBIAL, PRESERVATIVE [https://cosmileeurope.eu/inci/detail/3114/chlorphenesin/] | 一致・変更あり |
| クロレラエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | CHLORELLA VULGARIS EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/3095/chlorella-vulgaris-extract/] | 一致・変更なし |
| グンジョウ | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／着色 | 該当なし | CI 77007: COLORANT [https://cosmileeurope.eu/inci/detail/3289/ci-77007/] | 一致・変更あり |
| ケイ酸アルミニウム・マグネシウム | 規格の定義と用途を資料本文で確認／増粘・分散安定 | 該当なし | VanderbiltのVE​​EGUM Pureの同一名称と精製スメクタイト懸濁安定化・レオロジー調整、および技術資料で該当グレードの増粘を確認。低粘度の他グレードまで同じ増粘を保証しない。 [https://www.vanderbiltminerals.com/products/veegum-pure/pc-veegum-magnesium-aluminum-silicate] | 一致・変更あり |
| ゲッケイジュ葉エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／着香・使用感の調整 | 該当なし | LAURUS NOBILIS LEAF EXTRACT: FRAGRANCE, REFRESHING, TONIC [https://cosmileeurope.eu/inci/detail/8110/laurus-nobilis-leaf-extract/] | 一致・変更あり |
| ゲットウ葉エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／皮脂ケア | 該当なし | ALPINIA ZERUMBET LEAF EXTRACT: ANTI-SEBUM, ANTIMICROBIAL [https://cosmileeurope.eu/inci/detail/21480/alpinia-zerumbet-leaf-extract/] | 一致・変更あり |
| ゲンチアナエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | GENTIANA LUTEA ROOT EXTRACT: SKIN CONDITIONING - MISCELLANEOUS [https://cosmileeurope.eu/inci/detail/5824/gentiana-lutea-root-extract/] | 一致・変更あり |
| ゲンノショウコエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | GERANIUM THUNBERGII FLOWER/LEAF/STEM EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/5841/geranium-thunbergii-flower-leaf-stem-extract/] | 一致・変更あり |
| 酵母培養上澄液 | 判断保留（再確認済み）／用途の確認中 | 該当なし | ／添加物名、メーカー配合表示および特許の別の培養上澄液を区別。対象製品にある原料の同一性・用途が提示されていないため維持。 | 一致・変更あり・重複保留 |
| 香料 | 規格の定義と用途を資料本文で確認／着香・原料臭のマスキング | 該当なし | COSMILEの香料群解説は英語版を取得。マスキングの直接根拠は次回再確認。 / COSMILEの香料群本文の目的説明に製品自体のにおいを覆うと明記。単品・混合の両方、天然／合成を含む。においの発生を抑える作用とは区別する。 [https://cosmileeurope.eu/inci/substancegroup/18/perfume-fragrances/] | 一致・変更あり |
| コカミドプロピルベタイン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄・起泡補助 | 該当なし | COCAMIDOPROPYL BETAINE: ANTISTATIC, HAIR CONDITIONING, SURFACTANT - CLEANSING, SURFACTANT - FOAM BOOSTING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/3599/cocamidopropyl-betaine/] | 一致・変更あり |
| ココイルアラニンナトリウム | 出典と修正方針を確認（メモ参照）／洗浄・起泡 | 該当なし | INCIのcocoylはCOSMILEでヤシ油脂肪酸を含むと記載、一方味の素ACS-12資料はpalm fatty acidとの記載。単一の由来を断定せず脂肪酸とアラニンの結合、ナトリウム塩、洗浄・起泡に限定。 [https://cosmileeurope.eu/inci/detail/14706/sodium-cocoyl-alaninate/ ; https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-AMILITE-ACS-12-E-200729.pdf#page=1] | 一致・変更あり |
| ココイルアルギニンエチルPCA | 出典と修正方針を確認（メモ参照）／保湿 | 該当なし | アクセーヌで保湿用途、コープ成分説明・公開特許で脂肪酸とアルギニンの縮合物のエチルエステルにPCAを対イオンとする塩を照合。単なる混合物と読めないようエチルエステルと塩を記載。 [https://www.acseine.co.jp/shop/pages/counseling_ingredient_detail_702.aspx ; https://www.co-op.ne.jp/cosmetics/element/detail.html?CD=7240201] | 一致・変更あり |
| ココイルイセチオン酸ナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄 | 該当なし | SODIUM COCOYL ISETHIONATE: CLEANSING, HAIR CONDITIONING, SURFACTANT - CLEANSING [https://cosmileeurope.eu/inci/detail/14723/sodium-cocoyl-isethionate/] | 一致・変更あり |
| コハク酸ジエチルヘキシル | 出典と修正方針を確認（メモ参照）／肌をやわらかく保つ・溶剤 | 該当なし | Croda OSUにコハク酸と2-エチルヘキサノールのジエステル、エモリエントを確認。COSMILEには同じINCIで溶剤用途。 [https://journals.sagepub.com/doi/full/10.1177/1091581812447203 ; https://www.crodabeauty.com/en-gb/products/product/2505-crodamol_1_osu ; https://cosmileeurope.eu/inci/detail/4425/diethylhexyl-succinate/] | 一致・変更あり |
| コハク酸ジエトキシエチル | 出典と修正方針を確認（メモ参照）／溶剤 | 該当なし | PMDA p1199はコハク酸とエチレングリコールモノエチルエーテルのジエステル。同一INCIの用途は溶剤で、供給元が製品を油剤群に分類することと配合目的を区別。 [https://www.pmda.go.jp/files/000240227.pdf#page=1199 ; https://blaunon.co.jp/wp/wp-content/uploads/2024/12/a5138ea1f63ad3c6861e7718bfa106b2.pdf#page=9 ; https://cosmileeurope.eu/inci/detail/4382/diethoxyethyl-succinate/] | 一致・変更あり |
| コメデンプン | 同じURLの用途欄を別の取得経路で照合／吸収・基剤・粘度調整 | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：ABSORBENT, BINDING, BULKING, FRAGRANCE FUNCTIONAL, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/9979/oryza-sativa-starch/] | 一致・変更なし |
| コメヌカエキス | 同じURLの用途欄を別の取得経路で照合／整肌 | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：SKIN CONDITIONING, SKIN PROTECTING [https://cosmileeurope.eu/inci/detail/9955/oryza-sativa-bran-extract/] | 一致・変更あり |
| コメヌカロウ | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | ORYZA SATIVA BRAN WAX: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/22413/oryza-sativa-bran-wax/] | 一致・変更あり |
| コンフリーカルス培養エキス | 規格の定義と用途を資料本文で確認／整肌 | 該当なし | ホルスタインの表示名・Symphytum Officinale Callus Culture Extractと整肌の原料用途。詳細なターンオーバーの主張は使わず、根や葉の直接抽出物と区別。 [https://www.holstein.co.jp/products/cosmetics/phytocelltec-symphytum/] | 一致・変更なし |
| サイコエキスBS | 規格の定義と用途を資料本文で確認／保湿 | 該当なし | 資生堂の当該製品表示と、サイコエキス、グリセリンのハリ保湿用途の説明を照合。異なるミシマサイコ原料や部位への読み替えはしていない。 [https://www.shiseido.co.jp/dprogram/product/lotion_emulsion/vitalizing_clear_lotion/] | 一致・変更あり |
| 酢酸ビニル・ビニルピロリドン共重合体 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／皮膜形成・結合 | 該当なし | VP/VA COPOLYMER: BINDING, FILM FORMING, HAIR FIXING [https://cosmileeurope.eu/inci/detail/16954/vp-va-copolymer/] | 一致・変更あり |
| サクラ葉エキス | 原料同定・当該用途の出典を確認／保湿 | 該当なし | ソメイヨシノの葉、Prunus Yedoensis Leaf Extract、化粧品原料の保湿コンセプトを確認。 [https://www.shiseido.co.jp/sw/onlinestore/campaign/haku/all/20261201/ ; https://www.ichimaru.co.jp/dev/cosmetics/248] | 一致・変更なし |
| サッカロミセス培養溶解質液 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | SACCHAROMYCES FERMENT LYSATE FILTRATE: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/13946/saccharomyces-ferment-lysate-filtrate/] | 一致・変更あり |
| サトウカエデエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | ACER SACCHARUM EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/194/acer-saccharum-extract/] | 一致・変更あり |
| サトウキビエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿・整肌 | 該当なし | SACCHARUM OFFICINARUM EXTRACT: MOISTURISING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/14058/saccharum-officinarum-extract/] | 一致・変更あり |
| サボンソウエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄 | 該当なし | SAPONARIA OFFICINALIS LEAF EXTRACT: ANTIMICROBIAL, CLEANSING [https://cosmileeurope.eu/inci/detail/14158/saponaria-officinalis-leaf-extract/] | 一致・変更あり |
| サリチル酸亜鉛 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／微生物の増殖抑制 | 該当なし | ZINC SALICYLATE: ANTIMICROBIAL [https://cosmileeurope.eu/inci/detail/17143/zinc-salicylate/] | 一致・変更あり |
| 酸化クロム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／緑色の着色 | 該当なし | CI 77288: COLORANT [https://cosmileeurope.eu/inci/detail/3298/ci-77288/] | 一致・変更なし |
| 酸化スズ | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／不透明化・基剤 | 該当なし | TIN OXIDE: ABRASIVE, BULKING, OPACIFYING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/16202/tin-oxide/] | 一致・変更なし |
| 酸化鉄 | 規格の定義と用途を資料本文で確認／着色・色味の調整 | 該当なし | FDAのIron oxides行とJP6815066B2の成分B（三色と混合・処理の処方）を照合。黄色まで単一の化学式の酸化物とは述べていない。 [https://www.fda.gov/cosmetics/cosmetic-ingredient-names/color-additives-permitted-use-cosmetics ; https://patents.google.com/patent/JP6815066B2/ja] | 一致・変更あり |
| 酸化マグネシウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／吸収・pH調整 | 該当なし | MAGNESIUM OXIDE: ABSORBENT, BUFFERING, OPACIFYING [https://cosmileeurope.eu/inci/detail/8548/magnesium-oxide/] | 一致・変更あり |
| サンシュユ果実エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | CORNUS OFFICINALIS FRUIT EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/3848/cornus-officinalis-fruit-extract/] | 一致・変更なし |
| サンショウエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | ZANTHOXYLUM PIPERITUM FRUIT EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/17057/zanthoxylum-piperitum-fruit-extract/] | 一致・変更あり |
| ジ(カプリル酸/カプリン酸)プロパンジオール | 規格の定義と用途を資料本文で確認／油性基剤・クレンジング基剤 | 該当なし | 日清オイリオPR-85の表示名称と低粘度のクレンジング用油剤を確認。クレンジング効果の程度を一般化しない。 [https://finechemical-cosmetics.nisshin-oillio.com/product/detail/413/] | 一致・変更あり |
| ジ(カプリル酸/カプリン酸)プロピレングリコール | 同一原料の定義・用途の該当行を確認／肌の水分蒸発を抑える | 該当行対照済み：プロピレングリコールエステル 表1 PDF p9 Propylene Glycol Dicaprylate/Dicaprate | 元の台帳記載の用途と出典を対照。 | 一致・変更あり |
| ジイソステアリン酸グリセリル | 出典と修正方針を確認（メモ参照）／油性基剤 | 該当なし | 日本エマルジョンの当該INCI品はクレンジングオイルや油中水型クリームの油相原料。以前のCIR書誌から口紅の使用例・肌への目的を追認できないので直接確認した製剤用途に限定。 [https://pubmed.ncbi.nlm.nih.gov/18273450/ ; https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GWIS-200EX] | 一致・変更あり |
| ジイソステアリン酸ポリエチレングリコール | 出典と修正方針を確認（メモ参照）／乳化・可溶化 | 該当なし | EMALEX 400di-ISの表示はPEG-8、用途欄はクレンジング油の分散・可溶化。別途同一PEG-8の乳化区分を確認。 [https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20400di-IS ; https://cosmileeurope.eu/inci/detail/11075/peg-8-diisostearate/] | 一致・変更あり |
| ジイソステアリン酸ポリグリセリル | 同一原料または表示群の例示規格の定義・用途を確認／乳化・肌をやわらかく保つ | 該当行対照済み：CIR表3 PDF p38 Polyglyceryl-2 Diisostearate | ジエステル。-2規格の乳化・エモリエントを例として確認（-10規格も46頁）。 https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf#page=38 | 一致・変更あり |
| ジエチルアミノヒドロキシベンゾイル安息香酸ヘキシル | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／紫外線吸収（UVA） | 該当なし | DIETHYLAMINO HYDROXYBENZOYL HEXYL BENZOATE: FRAGRANCE FUNCTIONAL, LIGHT STABILIZER, UV ABSORBER, UV FILTER [https://cosmileeurope.eu/inci/detail/4397/diethylamino-hydroxybenzoyl-hexyl-benzoate/] | 一致・変更あり |
| ジェランガム | 同一原料の定義・用途の該当行を確認／増粘・乳化安定 | 該当行対照済み：微生物多糖 表1 PDF p19 Gellan Gum | 元の台帳記載の用途と出典を対照。 | 一致・変更あり |
| ジオレイン酸ポリグリセリル-10 | 同一原料または表示群の例示規格の定義・用途を確認／乳化・肌をやわらかく保つ | 該当行対照済み：CIR表3 PDF p46 Polyglyceryl-10 Dioleate | structure: グリセリン部分の個数を平均と明示。CIRの製法節にて数字の意味を確認 [https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf] / ジエステル、乳化・エモリエント。 https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf#page=46 | 一致・変更あり |
| ジオレス-8リン酸ナトリウム | 出典と修正方針を確認（メモ参照）／界面活性剤 | 該当なし | 日光ケミカルズ（上海）のDOP-8NVの同一INCIと、WO2025205042A1の当該原料がイオン性界面活性剤として処方に入る例を確認。現段階の資料から単独乳化機能は断定しない。旧特許JP2026016767Aは当該成分の名称・機能を確認できず差し替え。 [https://www.nikkol.cn/index.asp?categoryid=69&page=category ; https://patents.google.com/patent/JP2026016767A/en ; https://patents.google.com/patent/WO2025205042A1/ja] | 一致・変更あり |
| ジカプリリルエーテル | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／エモリエント（肌を柔らかく保つ）・溶剤 | 該当なし | DICAPRYLYL ETHER: SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT, SOLVENT [https://cosmileeurope.eu/inci/detail/4342/dicaprylyl-ether/] | 一致・変更あり |
| ジカプリン酸ネオペンチルグリコール | 出典と修正方針を確認（メモ参照）／油分の感触を調整 | 該当なし | メーカー成和化成のVistanol NPGCのINCIがジエステルと一致し、スキンケアの軽い感触・なじみ・広がりを確認。関連する別エステルを根拠にしていない。 [https://cosmetic-material-database.custhelp.com/app/answers/detail/a_id/559/~/vistanol-npgc ; https://seiwakasei.jp/en/product/seiwa_product/vistanol] | 一致・変更あり |
| ジカプリン酸プロピレングリコール | 同一原料の定義・用途の該当行を確認／肌の水分蒸発を抑える・乳化 | 該当行対照済み：プロピレングリコールエステル 表1 PDF p9 Propylene Glycol Dicaprate | 元の台帳記載の用途と出典を対照。 | 一致・変更あり |
| ジカプリン酸ポリグリセリル-6 | 出典と修正方針を確認（メモ参照）／乳化 | 対応済み：表3の引用を製法節に限定し、同一INCIの用途をCOSMILEで確認 | source: 最終CIR表の近縁成分から感触用途は推定せず、同一INCIで確認できる乳化用途を記載 [https://cosmileeurope.eu/inci/detail/12252/polyglyceryl-6-dicaprate/] / structure: グリセリン部分の個数を平均と明示。CIRの製法節にて数字の意味を確認 [https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf] / CIR表3の一致行を確認できない。COSMILEの個別用途は乳化。 https://cosmileeurope.eu/inci/detail/12252/polyglyceryl-6-dicaprate/ | 一致・変更あり |
| シクロデキストリン | 根拠を確認（メモ参照）／吸収・成分の保持 | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：ABSORBENT, CHELATING [https://cosmileeurope.eu/inci/detail/4013/cyclodextrin/] / COSMILEの当該名のABSORBENTとEMAの環状糖・分子を包接し得る構造の記述を別々に対照。薬剤での効能を化粧品へ転用していない。 | 一致・変更なし |
| シクロヘキサンジカルボン酸ビスエトキシジグリコール | 出典と修正方針を確認（メモ参照）／湿潤・乳化安定 | 該当なし | BIS-ETHOXYDIGLYCOL CYCLOHEXANE 1,4-DICARBOXYLATE: EMULSION STABILISING, HAIR CONDITIONING, HUMECTANT, SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT [https://cosmileeurope.eu/inci/detail/1741/bis-ethoxydiglycol-cyclohexane-1-4-dicarboxylate/] / 同一INCIはシクロヘキサン1,4型で、COSMILEの湿潤と乳化安定に対応。湿潤は製品中の水分を保つ目的。 [https://cosmileeurope.eu/inci/detail/1741/bis-ethoxydiglycol-cyclohexane-1-4-dicarboxylate/] ／注記：汎用の付加モル数ではなく、根拠としたINCIの1,4の意味を明示。 | 一致・変更あり |
| シクロメチコン | 出典と修正方針を確認（メモ参照）／感触調整・溶剤 | 該当なし | CIR最終論文のDefinitionおよびPurpose in Cosmeticsで環状シリコーンの混合物、溶剤、エモリエント用途。混合割合が異なる規格の注記を維持。 [https://cir-reports.cir-safety.org/view-attachment/?id=dfd2fe01-8d74-ec11-8943-0022482f06a6 ; https://journals.sagepub.com/doi/full/10.1177/1091581811428184] | 一致・変更あり |
| シスツスモンスペリエンシス花/葉/茎エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | CISTUS MONSPELIENSIS FLOWER/LEAF/STEM EXTRACT: SKIN CONDITIONING - MISCELLANEOUS [https://cosmileeurope.eu/inci/detail/29807/cistus-monspeliensis-flower-leaf-stem-extract/] | 一致・変更あり |
| ジステアリルジモニウムクロリド | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／毛髪コンディショニング・帯電防止 | 該当なし | DISTEARYLDIMONIUM CHLORIDE: ANTISTATIC, HAIR CONDITIONING [https://cosmileeurope.eu/inci/detail/5067/distearyldimonium-chloride/] | 一致・変更あり |
| ジステアリン酸アルミニウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／粘度調整・乳化安定化 | 該当なし | ALUMINUM DISTEARATE: ANTICAKING, EMULSION STABILISING, OPACIFYING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/763/aluminum-distearate/] | 一致・変更あり |
| ジステアリン酸ソルビタン | 出典と修正方針を確認（メモ参照）／乳化 | 掲載論文の表1の該当行を照合 | source: CIRポータルに本文が取れない経路があり、同じ表1の該当行を確認できるCIRの掲載論文を併記。表番号と役割の記述は維持。 [https://journals.sagepub.com/doi/full/10.1177/1091581819871877] | 一致・変更あり |
| ジステアリン酸ポリエチレングリコール | 当該品の化学名と用途を原料メーカーで確認／乳化・増粘 | 該当なし | PEG-di-S系はジエステル。600di-SVの表示はPEG-12、乳化・増粘用途。 [https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20600di-SV ; https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=15] | 一致・変更なし |
| ジステアルジモニウムヘクトライト | 出典と修正方針を確認（メモ参照）／粘度調整 | 該当なし | DISTEARDIMONIUM HECTORITE: LIGHT STABILIZER, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/5050/disteardimonium-hectorite/] / Elementisの化粧品用の混合原料BENTONE GEL ISD V (J)の当該INCI、油相の粘度調整用途を確認。処理していない水系ヘクトライトと区別。 [https://cosmileeurope.eu/inci/detail/5050/disteardimonium-hectorite/ ; https://www.elementis.com/products/bentone-gel-isd-v-j/] ／注記：分子量定型文を、未処理の粘土との違いとメーカーの油分散品の例へ置換。 | 一致・変更あり |
| システイン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／還元・酸化防止 | 該当なし | CYSTEINE: ANTIOXIDANT, ANTISTATIC, FRAGRANCE, HAIR CONDITIONING, HAIR WAVING OR STRAIGHTENING, REDUCING [https://cosmileeurope.eu/inci/detail/4094/cysteine/] | 一致・変更あり |
| シソ葉エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・着香 | 該当なし | PERILLA FRUTESCENS LEAF EXTRACT: FRAGRANCE, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/11457/perilla-frutescens-leaf-extract/] | 一致・変更あり |
| シナノキエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・使用感の調整 | 該当なし | TILIA CORDATA EXTRACT: REFRESHING, SKIN CONDITIONING, SKIN PROTECTING, SMOOTHING, SOOTHING [https://cosmileeurope.eu/inci/detail/16180/tilia-cordata-extract/] | 一致・変更なし |
| ジヒドロキシプロピルアルギニン塩酸塩 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿・毛髪コンディショニング | 該当なし | DIHYDROXYPROPYL ARGININE HCL: HAIR CONDITIONING, HUMECTANT, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/4514/dihydroxypropyl-arginine-hcl/] | 一致・変更なし |
| ジヒドロキシリグノセロイルフィトスフィンゴシン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・毛髪コンディショニング | 該当なし | DIHYDROXYLIGNOCEROYL PHYTOSPHINGOSINE: HAIR CONDITIONING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/24082/dihydroxylignoceroyl-phytosphingosine/] | 一致・変更なし |
| ジピバリン酸トリプロピレングリコール | 根拠を確認（メモ参照）／油性基剤 | 該当なし | JP2026146482Aのエステル油候補列に同一表示名あり。名が示すエステル、油相用途の範囲。個別の性能は記載しない。 | 一致・変更あり |
| ジフェニルシロキシフェニルトリメチコン | 規格の定義と用途を資料本文で確認／製品の油分を構成する | 該当なし | 信越化学KF-56Aで当該INCIと低粘度・非揮発性シリコーン油の原料分類を確認。 [https://www.shinetsusilicone-global.com/guide/cosme/products/kf-56a/] | 一致・変更あり |
| ジブチルヒドロキシトルエン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／酸化防止 | 該当なし | BHT: ANTIOXIDANT, FRAGRANCE FUNCTIONAL [https://cosmileeurope.eu/inci/detail/1672/bht/] | 一致・変更あり |
| ジペプチド-15 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・毛髪コンディショニング | 該当なし | DIPEPTIDE-15: HAIR CONDITIONING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/17986/dipeptide-15/] | 一致・変更あり |
| ジベヘン酸グリセリル | 出典と修正方針を確認（メモ参照）／肌をやわらかく保つ | 該当なし | 同一INCIのCOSMILE本文でエモリエントを確認。モノエステルのベヘン酸グリセリルやトリベヘン酸グリセリルとは区別。 [https://pubmed.ncbi.nlm.nih.gov/18273450/ ; https://webprod.hc-sc.gc.ca/nhpid-bdipsn/ingredReq?id=15985&lang=eng ; https://cosmileeurope.eu/inci/detail/5987/glyceryl-dibehenate/] | 一致・変更あり |
| ジペンタエリトリット脂肪酸エステル(1) | 出典と修正方針を確認（メモ参照）／油性基剤・つや | 該当なし | 外原規p1463で三種類の酸を主成分とする混合酸とのエステル。日清オイリオの対応商品・リーフレットでペースト状と光沢用途。 [https://www.pmda.go.jp/files/000240227.pdf#page=1463 ; https://finechemical-cosmetics.nisshin-oillio.com/product/detail/427/ ; https://finechemical-cosmetics.nisshin-oillio.com/news/2520/] | 一致・変更あり |
| ジポリヒドロキシステアリン酸ポリエチレングリコール-30 | 出典と修正方針を確認（メモ参照）／乳化 | 該当なし | CrodaのCithrol DPHSで同一INCIと乳化剤分類。同社の油中水型処方例で用途裏付け。 [https://www.crodabeauty.com/ja-jp/products/product/701-cithrol_1_dphs ; https://www.crodabeauty.com/en-gb/formulations/formulation/3000-sprayable-emulsion-wo] | 一致・変更あり |
| ジポリヒドロキシステアリン酸ポリグリセリル-2 | 規格の定義と用途を資料本文で確認／乳化 | 該当なし | BASF Dehymuls PGPHの原料名と実際のW/O乳化用途を製品仕様で確認。しっとりする等の製品の効能を説明しない。 [https://promo.basf.com/campaign/Projetos/CaringForYou/Documentos/Cuidados%20de%20la%20Piel/Dehymuls%C2%AE%20PGPH.pdf] | 一致・変更あり |
| ジメチコノール | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／エモリエント（肌を柔らかく保つ）・消泡 | 該当なし | DIMETHICONOL: ANTIFOAMING, MOISTURISING, SKIN CONDITIONING - EMOLLIENT [https://cosmileeurope.eu/inci/detail/4638/dimethiconol/] | 一致・変更あり |
| シメチコン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／消泡 | 該当なし | SIMETHICONE: ANTIFOAMING, HAIR CONDITIONING, SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT [https://cosmileeurope.eu/inci/detail/14485/simethicone/] | 一致・変更なし |
| ジメチルイソソルバイド | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／溶剤・粘度調整 | 該当なし | DIMETHYL ISOSORBIDE: SOLVENT, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/4692/dimethyl-isosorbide/] | 一致・変更なし |
| ジメチルシロキサン・メチル(ウンデシルグリセリルエーテル)シロキサン共重合体 | 出典と修正方針を確認（メモ参照）／乳化 | 該当なし | PMDA p1477で当該共重合体の同定。別構造の口紅基剤を根拠にせず、JP2022081227Aの成分(D)に同名で挙げられるシリコーン系界面活性剤の乳化配合例に差し替え。旧JP6037715B2は異なる末端変性規格の資料として監査記録に残す。 [https://www.pmda.go.jp/files/000240227.pdf#page=1477 ; https://patents.google.com/patent/JP6037715B2/ja ; https://patents.google.com/patent/JP2022081227A/ja] | 一致・変更あり |
| ジモルホリノピリダジノン | 規格の定義と用途を資料本文で確認／光安定化 | 該当なし | COSMILE独語本文のUV-ABSORBER用途の説明は製品を紫外線から保護すること。下段の物質群名「Sonnenschutz-/UV-Filter」と機能欄を混同しない。 [https://cosmileeurope.eu/de/inci/inhaltsstoff/4752/dimorpholinopyridazinone/] | 一致・変更あり |
| ショ糖脂肪酸エステル | 出典と修正方針を確認（メモ参照）／乳化 | 該当なし | SUCROSE STEARATE: SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT, SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/15694/sucrose-stearate/] / 三菱ケミカルの食品用資料はショ糖・脂肪酸・種類と結合数の差の定義だけに使用。JP2022075265Aもステアリン酸スクロースを化粧品の乳化用界面活性剤の例として明示。 [https://www.m-chemical.co.jp/products/departments/mcc/food/product/1200072_9356.html ; https://cosmileeurope.eu/inci/detail/15694/sucrose-stearate/ ; https://patents.google.com/patent/JP2022075265A/ja] | 一致・変更あり |
| シラカバエキス | 規格の定義と用途を資料本文で確認／着香（樹皮エキスの例） | 該当なし | BETULA ALBA BARK EXTRACT: FLAVOURING, FRAGRANCE [https://cosmileeurope.eu/inci/detail/1651/betula-alba-bark-extract/] / COSMILEのBetula Alba Bark Extractの樹皮・着香欄を確認。辞書の着香は「樹皮エキスの例」に限定しており、他の樹種・部位に一般化なし。 [https://cosmileeurope.eu/inci/detail/1651/betula-alba-bark-extract/] | 一致・変更あり |
| シリコーン樹脂 | 出典と修正方針を確認（メモ参照）／皮膜形成 | 該当なし | source: 特許に加え同じ樹脂タイプの一例（トリメチルシロキシケイ酸）のメーカーの皮膜形成用途を追加。樹脂すべての用途としない。 [https://www.shinetsusilicone-global.com/guide/cosme/product/category/?_sft_p_category=trimethylsiloxysilicate] | 一致・変更あり |
| シリル化処理無水ケイ酸 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／粘度調整・粉体の固まり防止 | 該当なし | SILICA SILYLATE: ANTICAKING, ANTIFOAMING, BULKING, EMULSION STABILISING, SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/14428/silica-silylate/] | 一致・変更あり |
| シロツメクサエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・酸化防止 | 該当なし | TRIFOLIUM REPENS EXTRACT: ANTIOXIDANT, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/16424/trifolium-repens-extract/] | 一致・変更あり |
| スイカズラ花エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | LONICERA JAPONICA FLOWER EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/8401/lonicera-japonica-flower-extract/] | 一致・変更あり |
| 水酸化アルミニウム | 同じURLの用途欄を別の取得経路で照合／不透明化・粘度調整 | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：OPACIFYING, SKIN PROTECTING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/767/aluminum-hydroxide/] | 一致・変更あり |
| 水酸化レシチン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化・整肌 | 該当なし | HYDROXYLATED LECITHIN: SKIN CONDITIONING, SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/7124/hydroxylated-lecithin/] ／注記：付加モル数の定型文は当該原料の違いを説明しない。COSMILEの加工違いを明記。 | 一致・変更あり |
| スイゼンジノリ多糖体(サクラン) | 規格の定義と用途を資料本文で確認／保湿 | 該当なし | GS美研の製品情報に淡水性スイゼンジノリ由来の多糖、保水・保湿用途。水中の保水倍率を人の肌への効果に換算していない。 [https://www.gsmi.co.jp/product/] | 一致・変更なし |
| 水添ココグリセリル | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／エモリエント（肌を柔らかく保つ） | 該当なし | HYDROGENATED COCO-GLYCERIDES: SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT [https://cosmileeurope.eu/inci/detail/6603/hydrogenated-coco-glycerides/] | 一致・変更あり |
| 水添ナタネ油アルコール | 出典と修正方針を確認（メモ参照）／乳化を安定させる・油分を補う | 該当なし | source: 成分の出所を、化粧品原料メーカーが確認するナタネ油由来の飽和高級アルコールに絞り、発明での具体的な油の役割と区別。メーカー用途を併記。 [https://www.kak.co.jp/product/saturated_higher_alcohol/item_68] | 一致・変更あり |
| 水添ナタネ油脂肪酸グリセリズ | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化 | 該当なし | HYDROGENATED RAPESEED GLYCERIDES: SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/6707/hydrogenated-rapeseed-glycerides/] | 一致・変更あり |
| 水添ヒマシ油 | 規格の定義と用途を資料本文で確認／油分にとろみを付ける・肌の水分蒸発を抑える | 該当なし | CIR本文のCHEMISTRY、Method of Manufacture、USEで水添によるワックス化、油性部分の増粘、水分蒸発を抑える用途を確認。 [https://journals.sagepub.com/doi/pdf/10.1080/10915810701663150#page=6] | 一致・変更あり |
| 水添ホスファチジルコリン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化・整肌 | 該当なし | HYDROGENATED PHOSPHATIDYLCHOLINE: SKIN CONDITIONING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/6692/hydrogenated-phosphatidylcholine/] | 一致・変更なし |
| 水添ポリイソブテン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／エモリエント（肌を柔らかく保つ）・粘度調整 | 該当なし | HYDROGENATED POLYISOBUTENE: SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/6702/hydrogenated-polyisobutene/] | 一致・変更あり |
| 水添リゾレシチン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化・洗浄 | 該当なし | HYDROGENATED LYSOLECITHIN: SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/6656/hydrogenated-lysolecithin/] ／注記：付加モル数ではなくリゾレシチン・水添レシチンの区別を記載。 | 一致・変更あり |
| 水添レシチン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化・整肌 | 該当なし | HYDROGENATED LECITHIN: SKIN CONDITIONING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/6653/hydrogenated-lecithin/] | 一致・変更あり |
| スーパーオキシドジスムターゼ | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／酸化防止・整肌 | 該当なし | SUPEROXIDE DISMUTASE: ANTIOXIDANT, REDUCING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/15738/superoxide-dismutase/] | 一致・変更あり |
| スギナエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／収れん・エモリエント（肌を柔らかく保つ） | 該当なし | EQUISETUM ARVENSE EXTRACT: ADSTRINGENT, SKIN CONDITIONING - EMOLLIENT, SOOTHING, TONIC [https://cosmileeurope.eu/inci/detail/5271/equisetum-arvense-extract/] | 一致・変更あり |
| スクレロチウムガム | 同一原料の定義・用途の該当行を確認／増粘・乳化安定 | 該当行対照済み：微生物多糖 表1 PDF p20 Sclerotium Gum | 元の台帳記載の用途と出典を対照。 | 一致・変更あり |
| ステアラルコニウムヘクトライト | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／増粘・ゲル化 | 該当なし | STEARALKONIUM HECTORITE: GEL FORMING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/15435/stearalkonium-hectorite/] | 一致・変更あり |
| ステアリン酸コレステリル | 規格の定義と用途を資料本文で確認／肌をやわらかく保つ・感触調整 | 該当なし | 日本化粧品技術者会の同一名の項目本文が、ステアリン酸コレステロールエステル、クリーム等のエモリエントおよび口紅の展延性・付着性への使用を記載。 [https://www.sccj-ifscc.com/library/glossary_detail/869] | 一致・変更なし |
| ステアリン酸ジメチルアミノプロピルアミド | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／毛髪コンディショニング・帯電防止 | 該当なし | STEARAMIDOPROPYL DIMETHYLAMINE: ANTISTATIC, HAIR CONDITIONING, SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/15455/stearamidopropyl-dimethylamine/] | 一致・変更あり |
| ステアリン酸スクロース | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化 | 該当なし | SUCROSE STEARATE: SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT, SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/15694/sucrose-stearate/] | 一致・変更あり |
| ステアリン酸ステアリル | 出典と修正方針を確認（メモ参照）／肌の水分蒸発を抑える・油分にとろみを付ける | 対応済み：表5の該当行と定義・用途を確認 | table: 表3→定義・用途を載せる表5、PDFページと該当行を明記 [https://cir-safety.org/sites/default/files/alkyle032013rep.pdf] | 一致・変更あり |
| ステアリン酸ポリエチレングリコール | 当該品の化学名と用途を原料メーカーで確認／乳化・乳化安定化 | 該当なし | モノステアリン酸エステル、800系で乳化と乳化安定化。代表例はPEG-10。 [https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=11] | 一致・変更あり |
| ステアリン酸ポリエチレングリコール-6ソルビタン | 出典と修正方針を確認（メモ参照）／乳化 | 該当なし | source: 特許例に加え、CIRの当該行で平均6モル、モノステアリン酸由来、乳化機能を確認。 [https://cir-safety.org/sites/default/files/PSorba_062015_FR_0.pdf#page=15] | 一致・変更あり |
| ステアリン酸ポリオキシエチレングリセリル | 当該品の化学名と用途を原料メーカーで確認／乳化 | 該当なし | GM-20の表示はステアリン酸PEG-20グリセリル。クリーム・乳液の乳化。 [https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GM-20] | 一致・変更あり |
| ステアリン酸ポリグリセリル | 同一原料または表示群の例示規格の定義・用途を確認／乳化 | 該当行対照済み：CIR表3 PDF p36 Polyglyceryl-10 Stearate | ステアリン酸のエステル。-10規格の乳化を例として確認。 https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf#page=36 | 一致・変更あり |
| ステアリン酸マグネシウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／粉体の固まり防止・基剤 | 該当なし | MAGNESIUM STEARATE: ANTICAKING, BULKING, COLORANT, MOISTURISING [https://cosmileeurope.eu/inci/detail/8561/magnesium-stearate/] | 一致・変更あり |
| ステアリン酸水添ヒマシ油 | 出典と修正方針を確認（メモ参照）／油性基剤・感触調整 | 該当なし | ナショナル美松のキャストライドMSの同一表示を確認。硬さを付けるという断定より、メーカーが記載する水を抱え込んでクリーム状にする油性原料に限定。 [https://nationalmimatsu.co.jp/product-details-ester1.html] ／注記：ナショナル美松の原料表示でステアリン酸由来の違いを確認。 | 一致・変更あり |
| ステアロイルオキシステアリン酸イソセチル | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／エモリエント（肌を柔らかく保つ）・粘度調整 | 該当なし | ISOCETYL STEAROYL STEARATE: SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/7410/isocetyl-stearoyl-stearate/] | 一致・変更あり |
| ステアロイルメチルタウリンナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄・起泡 | 該当なし | SODIUM METHYL STEAROYL TAURATE: CLEANSING, FOAMING, SURFACTANT - CLEANSING [https://cosmileeurope.eu/inci/detail/14939/sodium-methyl-stearoyl-taurate/] | 一致・変更あり |
| スピルリナプラテンシスエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／皮膚保護 | 該当なし | SPIRULINA PLATENSIS EXTRACT: SKIN PROTECTING [https://cosmileeurope.eu/inci/detail/15409/spirulina-platensis-extract/] | 一致・変更なし |
| スフィンゴモナスエキス | 規格の定義と用途を資料本文で確認／保湿 | 該当なし | コープ公式の成分説明は微生物発酵由来の擬似セラミドと保湿。皮膚での抗炎症等は採らず、発酵由来の脂質を含む原料の使用例に限定。 [https://www.co-op.ne.jp/cosmetics/element/detail.html?CD=8003211] | 一致・変更あり |
| スルホコハク酸セテアリル二ナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄・起泡・乳化 | 該当なし | DISODIUM CETEARYL SULFOSUCCINATE: CLEANSING, FOAMING, SKIN CONDITIONING, SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING, SURFACTANT - FOAM BOOSTING, SURFACTANT - HYDROTROPE [https://cosmileeurope.eu/inci/detail/4909/disodium-cetearyl-sulfosuccinate/] | 一致・変更あり |
| セイヨウシロヤナギ樹皮エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・収れん | 該当なし | SALIX ALBA BARK EXTRACT: ADSTRINGENT, HAIR CONDITIONING, SKIN CONDITIONING, SOOTHING, TONIC [https://cosmileeurope.eu/inci/detail/14080/salix-alba-bark-extract/] | 一致・変更なし |
| セイヨウニワトコエキス | 規格の定義と用途を資料本文で確認／整肌 | 該当なし | SAMBUCUS NIGRA FLOWER EXTRACT: REFRESHING, SKIN CONDITIONING, SOOTHING, TONIC [https://cosmileeurope.eu/inci/detail/14125/sambucus-nigra-flower-extract/] / COSMILEのSambucus Nigra Flower Extractは花の抽出物と整肌分類を記載。花エキスの用途に限定し、果実エキスの効能を含めない。 [https://cosmileeurope.eu/inci/detail/14125/sambucus-nigra-flower-extract/] | 一致・変更あり |
| セイヨウネズ果実エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／着香・整肌 | 該当なし | JUNIPERUS COMMUNIS FRUIT EXTRACT: FRAGRANCE, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/7669/juniperus-communis-fruit-extract/] | 一致・変更なし |
| セスキイソステアリン酸ソルビタン | 出典と修正方針を確認（メモ参照）／乳化 | 掲載論文の表1の該当行を照合 | source: CIRポータルに本文が取れない経路があり、同じ表1の該当行を確認できるCIRの掲載論文を併記。表番号と役割の記述は維持。 [https://journals.sagepub.com/doi/full/10.1177/1091581819871877] | 一致・変更あり |
| セスキオレイン酸ソルビタン | 出典と修正方針を確認（メモ参照）／乳化 | 掲載論文の表1の該当行を照合 | source: CIRポータルに本文が取れない経路があり、同じ表1の該当行を確認できるCIRの掲載論文を併記。表番号と役割の記述は維持。 [https://journals.sagepub.com/doi/full/10.1177/1091581819871877] | 一致・変更あり |
| セタノール | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化安定化・粘度調整 | 該当なし | CETYL ALCOHOL: EMULSION STABILISING, FRAGRANCE, OPACIFYING, SKIN CONDITIONING - EMOLLIENT, SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING, SURFACTANT - FOAM BOOSTING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/2973/cetyl-alcohol/] | 一致・変更あり |
| セチルエステルズ | 出典と修正方針を確認（メモ参照）／肌をやわらかく保つ | 対応済み：表5の該当行と定義・用途を確認 | table: 表3→定義・用途を載せる表5、PDFページと該当行を明記 [https://cir-safety.org/sites/default/files/alkyle032013rep.pdf] | 一致・変更あり |
| セチルジメチルブチル | 規格の定義と用途を資料本文で確認／エモリエント（肌を柔らかく保つ） | 該当なし | CIR表1のCetyl Dimethylbutyl Etherの構造・エモリエント欄、製法節のセタノールを確認。「エーテル」を省略した表示を元素だけの名称と見なさない。 [https://www.cir-safety.org/sites/default/files/FR_FattyEthers_122022.pdf] | 一致・変更あり |
| セチルポリエチレングリコール/ポリオキシプロピレン-10/1ジメチコン | 規格の定義と用途を資料本文で確認／乳化 | 該当なし | 信越化学KF-6048行が同一INCI、アルキル分岐・ポリエーテル変性とW/O乳化を明記。 [https://www.shinetsusilicone-global.com/products/personalcare/products/polyether_modified_silicones.shtml] | 一致・変更あり |
| セチル硫酸ナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄・乳化 | 該当なし | SODIUM CETYL SULFATE: CLEANSING, FOAMING, SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/14674/sodium-cetyl-sulfate/] | 一致・変更あり |
| セテアリルグルコシド | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化 | 該当なし | CETEARYL GLUCOSIDE: SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/2903/cetearyl-glucoside/] | 一致・変更あり |
| セテアレス-60ミリスチルグリコール | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化・洗浄 | 該当なし | CETEARETH-60 MYRISTYL GLYCOL: SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/2888/ceteareth-60-myristyl-glycol/] | 一致・変更あり |
| ゼニアオイエキス | 同じURLの用途欄を別の取得経路で照合／整肌・エモリエント（肌を柔らかく保つ） | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：ADSTRINGENT, SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT, SMOOTHING, SOOTHING [https://cosmileeurope.eu/inci/detail/8637/malva-sylvestris-extract/] | 一致・変更あり |
| セバシン酸ジイソプロピル | 規格の定義と用途を資料本文で確認／肌をやわらかく保つ・溶剤 | 該当なし | CIR最終報告のSebacic Ester Ingredients、Branched Diestersの同一行でジエステル・エモリエント・溶剤の3点を確認。 [https://journals.sagepub.com/doi/full/10.1177/1091581812447203] | 一致・変更あり |
| セリサイト | 出典と修正方針を確認（メモ参照）／粉体基剤・感触調整 | 該当なし | ジャパンセリサイト会社案内の天然絹雲母自体の感触・透明感・ファンデーション用途を確認。製品ページ冒頭に載る酸化チタン被覆複合粉体の効果だけを流用しない。 [https://www.tayca.co.jp/jsc/product.html ; https://www.tayca.co.jp/jsc/company.html] | 一致・変更あり |
| セリシン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・毛髪コンディショニング | 該当なし | SERICIN: ANTISTATIC, HAIR CONDITIONING, SKIN CONDITIONING, SMOOTHING [https://cosmileeurope.eu/inci/detail/14314/sericin/] | 一致・変更あり |
| セルロースガム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／増粘・皮膜形成 | 該当なし | CELLULOSE GUM: BINDING, EMULSION STABILISING, FILM FORMING, FRAGRANCE FUNCTIONAL, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/2796/cellulose-gum/] ／注記：付加モル数を、無加工セルロースとの違いに置き換え。 | 一致・変更あり |
| セレシン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／硬さ・粘度調整・結合 | 該当なし | CERESIN: ANTISTATIC, BINDING, EMULSION STABILISING, HAIR CONDITIONING, OPACIFYING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/2840/ceresin/] | 一致・変更あり |
| センキュウエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | CNIDIUM OFFICINALE ROOT EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/3583/cnidium-officinale-root-extract/] | 一致・変更あり |
| センチフォリアバラ花エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／着香・整肌 | 該当なし | ROSA CENTIFOLIA FLOWER EXTRACT: ADSTRINGENT, FRAGRANCE, SKIN CONDITIONING, TONIC [https://cosmileeurope.eu/inci/detail/13797/rosa-centifolia-flower-extract/] | 一致・変更あり |
| センプクカエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | INULA BRITANNICA FLOWER EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/7292/inula-britannica-flower-extract/] | 一致・変更あり |
| センブリエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | SWERTIA JAPONICA EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/15747/swertia-japonica-extract/] | 一致・変更あり |
| ソメイヨシノ葉エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | PRUNUS YEDOENSIS LEAF EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/13365/prunus-yedoensis-leaf-extract/] | 一致・変更あり |
| ダイズステロール | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／エモリエント（肌を柔らかく保つ）・整肌 | 該当なし | GLYCINE SOJA STEROLS: SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT [https://cosmileeurope.eu/inci/detail/6110/glycine-soja-sterols/] | 一致・変更なし |
| ダイマージリノール酸(フィトステリル/イソステアリル/セチル/ステアリル/ベヘニル) | 規格の定義と用途を資料本文で確認／油性基剤・つや | 該当なし | 日本精化のPlandool Sの表示名・医薬部外品表示名・INCI、ペースト油剤のつやとエモリエントを確認。定型「付加モル数・分子量」に根拠がなく、資料で実証できる表示差を記載。 [https://nipponseika-cosme.com/products/plandool-s] ／生成HTMLで上書きされる配置を解消。注記：同じメーカー原料でも、医薬部外品の資料では「ジリノール酸ジ（フィトステリル／イソステアリル／セチル／ステアリル／ベヘニル）」と表示される例があります。 | 一致・変更あり |
| ダイマージリノール酸ダイマージリノレイル | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／エモリエント（肌を柔らかく保つ） | 該当なし | DIMER DILINOLEYL DIMER DILINOLEATE: BINDING, HAIR CONDITIONING, SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/4580/dimer-dilinoleyl-dimer-dilinoleate/] | 一致・変更なし |
| タウリン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／pHの安定化 | 該当なし | TAURINE: BUFFERING [https://cosmileeurope.eu/inci/detail/15877/taurine/] | 一致・変更あり |
| タチジャコウソウ花/葉エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／着香・整肌 | 該当なし | THYMUS VULGARIS FLOWER/LEAF EXTRACT: FRAGRANCE, SKIN CONDITIONING, TONIC [https://cosmileeurope.eu/inci/detail/16168/thymus-vulgaris-flower-leaf-extract/] | 一致・変更なし |
| タチバナ果皮エキス | 規格の定義と用途を資料本文で確認／保湿 | 該当なし | クラブコスメ公式店の※2、※4に同名で保湿成分。柑橘の香料や完成品の全成分表だけを目的の根拠としていない。 [https://club.cosmeonline.com/product/849] | 一致・変更あり |
| タベブイアインペチギノサ樹皮エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | TABEBUIA IMPETIGINOSA BARK EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/15796/tabebuia-impetiginosa-bark-extract/] | 一致・変更なし |
| ダマスクバラ花水 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／着香・整肌 | 該当なし | ROSA DAMASCENA FLOWER WATER: FRAGRANCE, SKIN CONDITIONING, SKIN PROTECTING [https://cosmileeurope.eu/inci/detail/13810/rosa-damascena-flower-water/] | 一致・変更あり |
| タマリンドシードガム | 規格の定義と用途を資料本文で確認／増粘・泡の感触調整 | 該当なし | グリロイド原料資料の構造欄に水溶性キシログルカン、洗浄剤の増粘と泡質向上。食品の用途を製品説明に使用していない。 [https://www.glyloid.com/report/kiso_1/] | 一致・変更なし |
| タルク | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／粉体基剤・すべりの調整 | 該当なし | TALC: ABRASIVE, ABSORBENT, ANTICAKING, BULKING, OPACIFYING, SKIN PROTECTING, SLIP MODIFIER [https://cosmileeurope.eu/inci/detail/15804/talc/] | 一致・変更あり |
| 炭酸ジアルキル(14,15) | 規格の定義と用途を資料本文で確認／製品の油分を構成する | 該当なし | 厚労省PDFの1769頁は炭素数14・15のアルコールとの炭酸ジエステル。特許JP7907037B2は油剤として粉体を覆う例で、全製品での用途とはしない。 [https://www.mhlw.go.jp/content/001455270.pdf#page=1769 ; https://patents.google.com/patent/JP7907037B2/en] | 一致・変更あり |
| 炭酸ナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／pH調整 | 該当なし | SODIUM CARBONATE: BUFFERING, BULKING [https://cosmileeurope.eu/inci/detail/14651/sodium-carbonate/] | 一致・変更あり |
| チアシード油 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿・整肌 | 該当なし | SALVIA HISPANICA SEED OIL: MOISTURISING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/14096/salvia-hispanica-seed-oil/] | 一致・変更あり |
| チオタウリン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／酸化防止 | 該当なし | THIOTAURINE: ANTIOXIDANT [https://cosmileeurope.eu/inci/detail/16133/thiotaurine/] | 一致・変更あり |
| チューベロース多糖体 | 出典と修正方針を確認（メモ参照）／保湿・皮膜形成 | 該当なし | Ishikawaらの本文でチューベロースの花弁から誘導したカルスが作る多糖の皮膜形成、保湿評価（外用、人・左右比較）を確認。培養3D表皮の機序とヒト試験を区分。由来をカルスに具体化し、深い作用を主張しない。 [https://doi.org/10.1111/ics.70124] | 一致・変更あり |
| チョウジエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／着香・収れん | 該当なし | EUGENIA CARYOPHYLLUS FLOWER EXTRACT: ADSTRINGENT, FRAGRANCE, ORAL CARE, TONIC [https://cosmileeurope.eu/inci/detail/5532/eugenia-caryophyllus-flower-extract/] | 一致・変更あり |
| テアニン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿・整肌 | 該当なし | THEANINE: HUMECTANT, SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT [https://cosmileeurope.eu/inci/detail/16087/theanine/] | 一致・変更あり |
| D-グルタミン酸 | 規格の定義と用途を資料本文で確認／整肌 | 該当なし | 資生堂のD体の紹介で肌の状態を整えるケアへの応用に対応。実験の効果を一般の製剤やL型に転用していない。 [https://www.shiseido.co.jp/aqua/d-amino/01/] | 一致・変更あり |
| ディオスコレアパンタイカ根エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿・エモリエント（肌を柔らかく保つ） | 該当なし | DIOSCOREA PANTHAICA ROOT EXTRACT: HUMECTANT, SKIN CONDITIONING - EMOLLIENT [https://cosmileeurope.eu/inci/detail/4790/dioscorea-panthaica-root-extract/] | 一致・変更あり |
| デキストラン | 同一原料の定義・用途の該当行を確認／粉体をまとめる・かさを補う | 該当行対照済み：微生物多糖 表1 PDF p24 Dextran | 元の台帳記載の用途と出典を対照。 | 一致・変更なし |
| デキストリン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／結合・粘度調整 | 該当なし | DEXTRIN: ABSORBENT, BINDING, BULKING, FRAGRANCE FUNCTIONAL, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/4244/dextrin/] | 一致・変更なし |
| デシルグルコシド | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄 | 該当なし | DECYL GLUCOSIDE: CLEANSING, EMULSION STABILISING, FRAGRANCE FUNCTIONAL, SURFACTANT - CLEANSING [https://cosmileeurope.eu/inci/detail/4177/decyl-glucoside/] | 一致・変更あり |
| デシルテトラデカノール | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／エモリエント（肌を柔らかく保つ）・粘度調整 | 該当なし | DECYLTETRADECANOL: SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/4192/decyltetradecanol/] | 一致・変更あり |
| テトラ(カプリル/カプリン酸)ペンタエリスリチル | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／エモリエント（肌を柔らかく保つ） | 該当なし | PENTAERYTHRITYL TETRACAPRYLATE/TETRACAPRATE: SKIN CONDITIONING - EMOLLIENT [https://cosmileeurope.eu/inci/detail/17697/pentaerythrityl-tetracaprylate-tetracaprate/] | 一致・変更あり |
| テトライソステアリン酸ソルベス-30 | 規格の定義と用途を資料本文で確認／乳化・すすぎ補助 | 該当なし | 日油ST-30ISの同名INCI、中国語INCIのテトラエステルと、クレンジングオイル・液のすすぎの機能を確認。 [https://www.nof.co.jp/contents/cosmeticlounge/material/unioxst30is.html] | 一致・変更あり |
| テトライソステアリン酸ペンタエリトリット | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／エモリエント（肌を柔らかく保つ） | 該当なし | PENTAERYTHRITYL TETRAISOSTEARATE: SKIN CONDITIONING - EMOLLIENT, SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/11374/pentaerythrityl-tetraisostearate/] | 一致・変更あり |
| テトライソブタン | 根拠を確認（メモ参照）／油性基剤 | 該当なし | JP2021172607A本文の化粧料に用いられる炭化水素油の列挙に同一名あり。イソブタンの噴射作用は転用していない。 | 一致・変更あり |
| テトラオレイン酸ポリオキシエチレンソルビット | 当該品の化学名と用途を原料メーカーで確認／乳化・すすぎ補助 | 該当なし | 構造式はポリオキシエチレンソルビットの脂肪酸エステル。PESO-430はクレンジングオイル等の乳化剤。 [https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=12] | 一致・変更あり |
| テトラデセン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／溶剤・エモリエント（肌を柔らかく保つ） | 該当なし | TETRADECENE: SKIN CONDITIONING - EMOLLIENT, SOLVENT, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/16007/tetradecene/] | 一致・変更あり |
| テトラヒドロキシプロピルエチレンジアミン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／キレート | 該当なし | TETRAHYDROXYPROPYL ETHYLENEDIAMINE: CHELATING [https://cosmileeurope.eu/inci/detail/16034/tetrahydroxypropyl-ethylenediamine/] | 一致・変更あり |
| テトラヒドロテトラメチルシクロテトラシロキサン | 規格の定義と用途を資料本文で確認／粉体の表面処理 | 該当なし | 厚労省外原規p1877で環状シロキサン骨格。WO2022019144A1の顔料の疎水化処理に当該化合物名で明記。 [https://patents.google.com/patent/WO2022019144A1/ja ; https://www.mhlw.go.jp/content/000839905.pdf#page=1877] | 一致・変更あり |
| テトラペプチド-5 | 規格の定義と用途を資料本文で確認／保湿 | 該当なし | ロート・オバジがエラスグロウの表示をテトラペプチド-5、機能を保湿成分と明記。アセチル体など配合が異なる誘導体を帰属させる定型注記を除く。 [https://www.obagi.co.jp/derma-powerx] ／生成HTMLで上書きされる配置を解消。注記：配合例のロート製薬は、「エラスグロウ」をテトラペプチド-5と記載しています。この資料は製品中の保湿目的の例です。アミノ酸の数が同じ別のペプチドや、アセチル基を付けた誘導体とは区別します。 | 一致・変更あり |
| デヒドロ酢酸ナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／防腐 | 該当なし | SODIUM DEHYDROACETATE: PRESERVATIVE [https://cosmileeurope.eu/inci/detail/14746/sodium-dehydroacetate/] | 一致・変更なし |
| テンチャエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | RUBUS SUAVISSIMUS LEAF EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/13913/rubus-suavissimus-leaf-extract/] | 一致・変更あり |
| テンニンカ果実エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿 | 該当なし | RHODOMYRTUS TOMENTOSA FRUIT EXTRACT: HUMECTANT [https://cosmileeurope.eu/inci/detail/13705/rhodomyrtus-tomentosa-fruit-extract/] | 一致・変更あり |
| ドクダミエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | HOUTTUYNIA CORDATA EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/6534/houttuynia-cordata-extract/] | 一致・変更なし |
| トゲキリンサイ/ヒヂリメン/ミツイシコンブ/ウスバアオノリ/ワカメエキス | 出典と修正方針を確認（メモ参照）／保湿 | 該当なし | アルジェレックスに当該五種と別の二種のエキスが共存。資生堂の当該五種の化粧品配合用途の記述を追加。 [https://www.ichimaru.co.jp/cosmetics/75 ; https://kohana-cosmetics.jp/product/ ; https://brand.shiseido.co.jp/shiseido-perfect-sun-protector-hydro-gelcream-4514254201473.html?cgid=S2_Category_SunProtection] | 一致・変更あり |
| トゲキリンサイ/ミツイシコンブ/ウスバアオノリエキス | 出典と修正方針を確認（メモ参照）／保湿 | 該当なし | 三種の組成は一丸、当該表示名でうるおい用途はOEMメーカーの原料情報を確認。 [https://cathy.co.jp/products_series/herbe-de-mer/ ; https://www.ichimaru.co.jp/cosmetics/88 ; https://pointpyuru.co.jp/ingredients/benimo-kassou-ryokusouekisu/] | 一致・変更あり |
| トランス-レスベラトロール | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／酸化防止・皮膚保護 | 該当なし | RESVERATROL: ANTIOXIDANT, SKIN PROTECTING [https://cosmileeurope.eu/inci/detail/13641/resveratrol/] | 一致・変更あり |
| トリイソステアリン酸イソプロピルチタン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化・エモリエント（肌を柔らかく保つ） | 該当なし | ISOPROPYL TITANIUM TRIISOSTEARATE: SKIN CONDITIONING - EMOLLIENT, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/7522/isopropyl-titanium-triisostearate/] | 一致・変更あり |
| トリイソステアリン酸グリセリル | 同一原料の定義・用途の該当行を確認／肌の水分蒸発を抑える・油性部分の増粘 | 該当行対照済み：グリセリントリエステル 表2 PDF p19 Triisostearin | 元の台帳記載の用途と出典を対照。 | 一致・変更あり |
| トリイソステアリン酸トリメチロールプロパン | 規格の定義と用途を資料本文で確認／製品の油分を構成する | 該当なし | 高級アルコール工業KAK TTIの同一表示名、エステル油剤としての特徴を照合。 [https://www.kak.co.jp/product/plant_petroleum_derived_ester/item_33 ; https://patents.google.com/patent/JP7714326B2/ja] | 一致・変更あり |
| トリイソステアリン酸ポリエチレングリコール-50水添ヒマシ油 | 当該品の化学名と用途を原料メーカーで確認／可溶化 | 該当なし | RWIS-350は当該PEG-50のトリイソステアリン酸エステル。油性成分や香料の可溶化。 [https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20RWIS-350 ; https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=19] | 一致・変更あり |
| トリイソステアリン酸ポリオキシエチレングリセリル | 出典と修正方針を確認（メモ参照）／乳化・可溶化 | 該当なし | GWIS-300系のトリエステル。GWIS-303/305は油相、310/320/330は乳化、340/350/360は可溶化。GWSは別のステアリン酸系。 [https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=18] | 一致・変更あり |
| トリイソステアリン酸ポリグリセリル-2 | 同一原料または表示群の例示規格の定義・用途を確認／乳化・肌をやわらかく保つ | 該当行対照済み：CIR表3 PDF p38 Polyglyceryl-2 Triisostearate | structure: グリセリン部分の個数を平均と明示。CIRの製法節にて数字の意味を確認 [https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf] / トリエステル、乳化・エモリエント。 https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf#page=38 ／注記：CIR製法節の平均鎖長に即して注記。一般的な付加モル数とは区別。 | 一致・変更あり |
| トリイソステアリン酸水添ヒマシ油 | 規格の定義と用途を資料本文で確認／油分・感触の調整 | 該当なし | メーカーの当該名称と感触を変える油剤の使い方、コンディショナーへの原料使用例を確認。他の水添ヒマシ油エステルと混同していない。 [https://nationalmimatsu.co.jp/product-details-ester1.html] | 一致・変更あり |
| トリエタノールアミン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／pH調整・乳化補助 | 該当なし | TRIETHANOLAMINE: BUFFERING, FRAGRANCE FUNCTIONAL, SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/16384/triethanolamine/] | 一致・変更なし |
| トリステアリン酸ソルビタン | 出典と修正方針を確認（メモ参照）／乳化 | 掲載論文の表1の該当行を照合 | source: CIRポータルに本文が取れない経路があり、同じ表1の該当行を確認できるCIRの掲載論文を併記。表番号と役割の記述は維持。 [https://journals.sagepub.com/doi/full/10.1177/1091581819871877] | 一致・変更あり |
| トリセテアレス-4リン酸 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化・洗浄 | 該当なし | TRICETEARETH-4 PHOSPHATE: SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/16319/triceteareth-4-phosphate/] | 一致・変更あり |
| トリプロピレングリコール | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿・乳化安定化 | 該当なし | TRIPROPYLENE GLYCOL: ANTIOXIDANT, EMULSION STABILISING, HUMECTANT [https://cosmileeurope.eu/inci/detail/16566/tripropylene-glycol/] | 一致・変更なし |
| トリベヘン酸グリセリル | 同一原料の定義・用途の該当行を確認／肌の水分蒸発を抑える | 該当行対照済み：グリセリントリエステル 表2 PDF p17 Tribehenin | 元の台帳記載の用途と出典を対照。 | 一致・変更あり |
| トリポリヒドロキシステアリン酸ジペンタエリスリチル | 出典と修正方針を確認（メモ参照）／皮膜形成 | 該当なし | 日清オイリオのサラコスWO-6の表示名称を確認。JP2013136546A 成分(D)で同一製品が油溶性皮膜形成剤。顔料分散と耐水性はこの根拠から断定せず削除。 [https://finechemical-cosmetics.nisshin-oillio.com/product/detail/422/ ; https://patents.google.com/patent/JP2013136546A/ja] | 一致・変更あり |
| トリメチルシロキシケイ酸 | 出典と修正方針を確認（メモ参照）／皮膜形成・化粧持ちの調整 | 該当なし | 信越化学KF-7312JのPDFは溶剤で希釈した原料、乾いた膜と耐水・色移りを抑える用途を記載。既存表現の摩擦一般ではなく色移りに限定。 [https://www.shinetsusilicone-global.com/products/personalcare/pdf/KF/KF-7312J.pdf] | 一致・変更あり |
| トリラウレス-4リン酸 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化・洗浄 | 該当なし | TRILAURETH-4 PHOSPHATE: SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/16452/trilaureth-4-phosphate/] | 一致・変更あり |
| 2-アルキル-N-カルボキシメチル-N-ヒドロキシエチルイミダゾリニウムベタイン | 出典と修正方針を確認（メモ参照）／洗浄・起泡補助 | 該当なし | 外原規p466、花王の商品20Y-Bの外原規名称を照合。公開特許で当該成分を毛髪洗浄剤の両性界面活性剤として泡とすすぎを調整する配合例を確認。 [https://chemical.kao.com/ja/products/B0001644_ja/ ; https://www.mhlw.go.jp/content/000839905.pdf#page=466 ; https://patents.google.com/patent/JP2021102586A/ja] | 一致・変更あり |
| ニオイテンジクアオイ油 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／着香 | 該当なし | PELARGONIUM GRAVEOLENS OIL: FRAGRANCE [https://cosmileeurope.eu/inci/detail/18151/pelargonium-graveolens-oil/] | 一致・変更あり |
| 乳酸桿菌/ハイビスカス花発酵液 | 出典と修正方針を確認（メモ参照）／保湿 | 該当なし | オルビス公式成分表の保湿行を目視し、NITEの基質・乳酸桿菌・ろ過の定義を確認。別のハイビスカス抽出物や生菌の配合と同一視しない。 [https://www.orbis.co.jp/cms/small/11010504/%E3%82%A2%E3%83%B3%E3%82%B3%E3%83%BC%E3%83%AB%EF%BC%86%E3%83%A6%E3%83%BC%E3%82%A6%E3%82%A9%E3%83%83%E3%82%B7%E3%83%A5%E9%85%8D%E5%90%88%E6%88%90%E5%88%86.pdf ; https://www.nite.go.jp/data/000123350.pdf#page=121] | 一致・変更あり |
| 乳酸桿菌/ローヤルゼリー発酵液 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | LACTOBACILLUS/ROYAL JELLY FERMENT FILTRATE: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/7859/lactobacillus-royal-jelly-ferment-filtrate/] | 一致・変更あり |
| 乳酸桿菌/豆乳発酵液 | 規格の定義と用途を資料本文で確認／保湿 | 該当なし | ロート製薬RESTAの同一表示と※8（保湿成分）を確認。UV乳液には当該成分を使用しないとも明記。一処方での使用を全製品に広げない。 [https://jp.rohto.com/resta/] | 一致・変更あり |
| ノニ果汁 | 同じURLの用途欄を別の取得経路で照合／整肌 | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/9150/morinda-citrifolia-fruit-juice/] | 一致・変更あり |
| パーム核脂肪酸ポリエチレングリコール-45グリセリル | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化 | 該当なし | PEG-45 PALM KERNEL GLYCERIDES: SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/10847/peg-45-palm-kernel-glycerides/] | 一致・変更あり |
| バクチオール | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・エモリエント（肌を柔らかく保つ） | 該当なし | BAKUCHIOL: ANTIMICROBIAL, ANTIOXIDANT, SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT [https://cosmileeurope.eu/inci/detail/1440/bakuchiol/] | 一致・変更あり |
| バクモンドウエキス | 規格の定義と用途を資料本文で確認／保湿 | 該当なし | 日油原料資料の原植物・貯蔵根・保湿液としての用途を確認。メーカー資料の生理作用や医薬部外品の用途は外挿していない。 [https://www.nof.co.jp/contents/cosmeticlounge/material/ophiopogonbg.html] | 一致・変更あり |
| ハス種子乳酸菌発酵液 | 規格の定義と用途を資料本文で確認／整肌 | 該当なし | 江原道がハス種子乳酸菌発酵液を整肌成分に明記。他の植物原料や別の発酵液に由来する機能は引用していない。 [https://shop.kohgendo.com/Form/Product/ProductDetail.aspx?cat=SUB&pid=MV-SK0404-SD01&shop=0] | 一致・変更あり |
| ハチミツ | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿 | 該当なし | HONEY: FLAVOURING, HUMECTANT, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/22038/honey/] | 一致・変更なし |
| ハチミツエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿・整肌 | 該当なし | HONEY EXTRACT: FLAVOURING, HUMECTANT, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/22039/honey-extract/] | 一致・変更なし |
| パチョリ葉油 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／着香 | 該当なし | POGOSTEMON CABLIN LEAF OIL: FRAGRANCE [https://cosmileeurope.eu/inci/detail/11887/pogostemon-cablin-leaf-oil/] | 一致・変更なし |
| バチルアルコール | 規格の定義と用途を資料本文で確認／乳化安定・油分の調整 | 該当なし | 日本界面活性剤工業会のNIKKOL製品票にステアリル・グリセリンエーテル、油相成分調整剤・乳化安定剤を確認。ステアリルアルコールそのものではない。 [https://jp-surfactant.jp/proddb/product/30000088/] | 一致・変更あり |
| ハベルレアロドペンシス葉エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | HABERLEA RHODOPENSIS LEAF EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/6228/haberlea-rhodopensis-leaf-extract/] | 一致・変更なし |
| バラエキス | 規格の定義と用途を資料本文で確認／保湿 | 該当なし | 資生堂の出典は製品の成分列だけでなく同名を保湿成分として明記。原料の種・部位と精油の同一視なし。 [https://www.shiseido.co.jp/sw/onlinestore/campaign/haku/all/20261201/] | 一致・変更あり |
| パラフィン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／硬さ・粘度調整 | 該当なし | PARAFFIN: FRAGRANCE FUNCTIONAL, SKIN CONDITIONING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/18766/paraffin/] | 一致・変更あり |
| パラフェノールスルホン酸ナトリウム(二水和物) | 規格の定義と用途を資料本文で確認／防臭・微生物の増殖抑制 | 該当なし | PMDA p2087でpara位置および結晶水2分子。欧州委員会インベントリp383のSODIUM PHENOLSULFONATE行は防臭・抗菌用途。用途は一般名に関する資料で、二水和物に独自の効果があるとは述べていない。 [https://www.pmda.go.jp/files/000240227.pdf#page=2087 ; https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=383] | 一致・変更あり |
| バリン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・毛髪コンディショニング | 該当なし | VALINE: ANTISTATIC, FRAGRANCE, HAIR CONDITIONING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/16808/valine/] | 一致・変更あり |
| ハルパゴフィタム根エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | HARPAGOPHYTUM PROCUMBENS ROOT EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/6247/harpagophytum-procumbens-root-extract/] | 一致・変更なし |
| パルミチン酸イソプロピル | 規格の定義と用途を資料本文で確認／肌をやわらかく保つ | 該当なし | BASF製品資料に、イソプロピルアルコールとパルミチン酸のエステル、エモリエントおよび広がりやすい性質。別エステルや製剤効果に拡張しない。 [https://promo.basf.com/campaign/Projetos/CaringForYou/Documentos/Geral/Isopropyl%20Palmitate.pdf] | 一致・変更あり |
| パルミチン酸グリコール | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／不透明化・乳化 | 該当なし | GLYCOL PALMITATE: OPACIFYING, SKIN CONDITIONING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/6130/glycol-palmitate/] | 一致・変更あり |
| パルミチン酸セチル | 出典と修正方針を確認（メモ参照）／肌の水分蒸発を抑える | 対応済み：表5の該当行と定義・用途を確認 | table: 表3→定義・用途を載せる表5、PDFページと該当行を明記 [https://cir-safety.org/sites/default/files/alkyle032013rep.pdf] | 一致・変更あり |
| パルミチン酸デキストリン | 規格の定義と用途を資料本文で確認／油の増粘・ゲル化 | 該当なし | 千葉製粉のレオパールKL2およびTL2の同名表示、油の種類ごとの溶解性とゲル化・粘度を確認。別名ミリスチン酸デキストリンMKL2から用途を流用していない。 [https://www.chiba-seifun.co.jp/ct01/sc01_10/sc01_10_1/] | 一致・変更あり |
| パルミトイルサルコシンナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄 | 該当なし | SODIUM PALMITOYL SARCOSINATE: CLEANSING, HAIR CONDITIONING, SURFACTANT - CLEANSING [https://cosmileeurope.eu/inci/detail/15002/sodium-palmitoyl-sarcosinate/] | 一致・変更あり |
| パルミトイルテトラペプチド-7 | 同じURLの用途欄を別の取得経路で照合／整肌 | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：SKIN CONDITIONING - MISCELLANEOUS [https://cosmileeurope.eu/inci/detail/10194/palmitoyl-tetrapeptide-7/] | 一致・変更あり |
| パルミトイルトリペプチド-1 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | PALMITOYL TRIPEPTIDE-1: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/26603/palmitoyl-tripeptide-1/] | 一致・変更あり |
| バンブサアルンジナセア茎 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／研磨（茎の粉末の例） | 該当なし | BAMBUSA ARUNDINACEA STEM POWDER: ABRASIVE [https://cosmileeurope.eu/inci/detail/1450/bambusa-arundinacea-stem-powder/] | 一致・変更なし |
| ヒアルロン酸ジメチルシラノール | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿・整肌 | 該当なし | DIMETHYLSILANOL HYALURONATE: HUMECTANT, MOISTURISING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/4748/dimethylsilanol-hyaluronate/] | 一致・変更あり |
| ビート根エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | BETA VULGARIS ROOT EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/1635/beta-vulgaris-root-extract/] | 一致・変更なし |
| ヒオウギエキス | 出典と修正方針を確認（メモ参照）／保湿 | 該当なし | イプサの本文でヒオウギエキスGLはヒオウギエキスとグリセリンの保湿用の組み合わせ。用途例と単独成分の性能を区別した。 [https://www.ipsa.co.jp/products/skincare/emulsion/43374.html?color=3&lang=ja] | 一致・変更あり |
| ヒキオコシエキス(1) | 出典と修正方針を確認（メモ参照）／保湿 | 該当なし | 外原規p2140でヒキオコシに加えクロバナヒキオコシの地上部も基原。資生堂の当該規格とグリセリンをハリ保湿と明記した例に限定。 [https://www.pmda.go.jp/files/000240227.pdf#page=2140 ; https://www.shiseido.co.jp/sw/onlinestore/campaign/haku/all/20261201/ ; https://www.shiseido.co.jp/sw/onlinestore/servicegarden/beautytopics/20260512/article01.html] | 一致・変更あり |
| ビサボロール | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | BISABOLOL: FRAGRANCE, SKIN CONDITIONING, SOOTHING [https://cosmileeurope.eu/inci/detail/1814/bisabolol/] | 一致・変更なし |
| ビスポリエチレングリコール-18メチルエーテルジメチルシラン | 規格の定義と用途を資料本文で確認／保湿・べたつきの調整 | 該当なし | Dow DOWSIL 2501の一致するINCI、水分散性ワックス、保湿剤・べたつきの低減用途を本文で確認。 [https://www.dow.com/en-us/pdp.dowsil-2501-cosmetic-wax.02364352z.html] | 一致・変更あり |
| ビターオレンジ花油 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／着香・整肌 | 該当なし | CITRUS AURANTIUM AMARA FLOWER OIL: FRAGRANCE, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/3406/citrus-aurantium-amara-flower-oil/] | 一致・変更なし |
| ビターオレンジ葉/枝油 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／着香 | 該当なし | CITRUS AURANTIUM AMARA LEAF/TWIG OIL: FLAVOURING, FRAGRANCE [https://cosmileeurope.eu/inci/detail/3411/citrus-aurantium-amara-leaf-twig-oil/] | 一致・変更なし |
| ビタミンB12(シアノコバラミン) | 同じURLの用途欄を別の取得経路で照合／整肌 | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/3997/cyanocobalamin/] | 一致・変更あり |
| ヒドロキシエチルウレア | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿 | 該当なし | HYDROXYETHYL UREA: HAIR CONDITIONING, HUMECTANT, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/7106/hydroxyethyl-urea/] | 一致・変更なし |
| ヒドロキシエチルセルロース | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／増粘・皮膜形成 | 該当なし | HYDROXYETHYLCELLULOSE: BINDING, EMULSION STABILISING, FILM FORMING, FRAGRANCE FUNCTIONAL, LIGHT STABILIZER, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/7114/hydroxyethylcellulose/] | 一致・変更なし |
| ヒドロキシステアリン酸コレステリル | 出典と修正方針を確認（メモ参照）／油性基剤・粉体の表面処理 | 該当なし | PMDA p2177のコレステロールとヒドロキシステアリン酸のエステル、特許JP7907037B2の粉体表面に付着させる油剤候補リストの当該成分。個別の感触効果を断定しない。 [https://www.pmda.go.jp/files/000240227.pdf#page=2177 ; https://patents.google.com/patent/JP7907037B2/en] | 一致・変更あり |
| ヒドロキシプロピルグアーガム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／増粘・乳化安定化 | 該当なし | HYDROXYPROPYL GUAR: ANTISTATIC, BINDING, EMULSION STABILISING, FILM FORMING, SURFACTANT - CLEANSING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/7166/hydroxypropyl-guar/] | 一致・変更あり |
| ヒドロキシプロピルセルロース | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／皮膜形成・粘度調整 | 該当なし | HYDROXYPROPYLCELLULOSE: BINDING, EMULSION STABILISING, FILM FORMING, SURFACTANT - EMULSIFYING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/7182/hydroxypropylcellulose/] | 一致・変更あり |
| ヒドロキシプロピルデンプン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／粘度調整 | 該当なし | HYDROXYPROPYL STARCH: VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/7176/hydroxypropyl-starch/] | 一致・変更あり |
| ヒドロキシプロピルデンプンリン酸 | 規格の定義と用途を資料本文で確認／増粘・分散安定 | 該当なし | Roquette技術資料のST 325で同一INCI、ワキシーコーン由来、増粘・懸濁機能、ジェルと乳化処方の用途を確認。由来の断定は一規格に限定したまま。 [https://www.roquette.com/jp/view/content/35778/full/1/35506] | 一致・変更あり |
| ヒドロキシプロピルメチルセルロース | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／粘度調整・皮膜形成 | 該当なし | HYDROXYPROPYL METHYLCELLULOSE: ANTISTATIC, BINDING, EMULSION STABILISING, FILM FORMING, SURFACTANT - CLEANSING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/7169/hydroxypropyl-methylcellulose/] | 一致・変更あり |
| ヒドロキシプロリン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・毛髪コンディショニング | 該当なし | HYDROXYPROLINE: ANTISTATIC, HAIR CONDITIONING, SKIN CONDITIONING, SURFACTANT - CLEANSING [https://cosmileeurope.eu/inci/detail/7143/hydroxyproline/] | 一致・変更あり |
| ヒドロキシメトキシベンゾフェノンスルホン酸3水塩 | 根拠を確認（メモ参照）／紫外線吸収・光安定化 | 該当なし | BENZOPHENONE-4: LIGHT STABILIZER, UV ABSORBER, UV FILTER [https://cosmileeurope.eu/inci/detail/1578/benzophenone-4/] / PMDA外原規PDF 2191頁の当該定義の分子式は C14H18O9S（ナトリウムなし）。COSMILEの親化合物BENZOPHENONE-4用途と、BENZOPHENONE-5のナトリウム塩は区別できている。 | 一致・変更あり |
| ヒドロキシメトキシベンゾフェノンスルホン酸ナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／紫外線吸収・光安定化 | 該当なし | BENZOPHENONE-5: LIGHT STABILIZER, UV ABSORBER, UV FILTER [https://cosmileeurope.eu/inci/detail/1579/benzophenone-5/] | 一致・変更あり |
| ヒバマタエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・エモリエント（肌を柔らかく保つ） | 該当なし | FUCUS VESICULOSUS EXTRACT: SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT, SMOOTHING, SOOTHING [https://cosmileeurope.eu/inci/detail/5727/fucus-vesiculosus-extract/] | 一致・変更あり |
| ピバリン酸イソデシル | 規格の定義と用途を資料本文で確認／油分の感触を調整・顔料の分散 | 該当なし | 外原規p2223にピバリン酸とイソデシルアルコールのエステル。不二化成の同じ製品の部外品表示と顔料分散・軽い感触の技術説明を確認。 [https://www.mhlw.go.jp/content/001455270.pdf#page=2223 ; https://fuji-kasei-database.com/materials/00347/] | 一致・変更あり |
| ビブリオアルギノリチクス培養液 | 規格の定義と用途を資料本文で確認／保湿 | 該当なし | 全薬グループのエッセンスミルク本文の保湿成分明記と公式ブランドの微生物由来の多糖を含む説明。生菌は成分名だけでは判断しない。 [https://www.zenyaku.co.jp/product/detail/geleerich_lueur_em.html] | 一致・変更なし |
| ヒマシ油 | 規格の定義と用途を資料本文で確認／肌の水分蒸発を抑える | 該当なし | CIR本文の製法節で圧搾、組成節でリシノレイン酸由来の脂肪酸組成、USEで水分蒸発を抑える用途を確認。水添油の増粘用途と混同していない。 [https://journals.sagepub.com/doi/pdf/10.1080/10915810701663150#page=6] | 一致・変更あり |
| ヒマシ油脂肪酸 | 出典と修正方針を確認（メモ参照）／洗浄（ナトリウム塩・カリウム塩の例） | 該当なし | SODIUM CASTORATE: SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/14668/sodium-castorate/] / COSMILEのSodium CastorateとPotassium Castorateそれぞれの塩種・ヒマシ由来・洗浄欄を照合。脂肪酸本体を洗浄用の塩と同一視しない。 [https://cosmileeurope.eu/inci/detail/14668/sodium-castorate/ ; https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=320 ; https://cosmileeurope.eu/fr/inci/ingredient/12637/potassium-castorate/] | 一致・変更あり |
| ヒメフウロエキス | 原料同定・当該用途の出典を確認／整肌 | 該当なし | メーカーが当該Geranium robertianum由来の抽出エキスを原料にし、保湿や敏感肌向け等に供給。香りを採る別植物との同一視なし。 [https://www.ichimaru.co.jp/cosmetics/257] | 一致・変更なし |
| ヒラマメ種子エキス | 同じURLの用途欄を別の取得経路で照合／皮膚保護 | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：SKIN PROTECTING [https://cosmileeurope.eu/inci/detail/8217/lens-esculenta-seed-extract/] | 一致・変更あり |
| ビルベリー果実エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | VACCINIUM MYRTILLUS FRUIT EXTRACT: SKIN CONDITIONING - MISCELLANEOUS [https://cosmileeurope.eu/inci/detail/16782/vaccinium-myrtillus-fruit-extract/] | 一致・変更あり |
| ビルベリー葉エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・収れん | 該当なし | VACCINIUM MYRTILLUS LEAF EXTRACT: ADSTRINGENT, HAIR CONDITIONING, NAIL CONDITIONING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/16786/vaccinium-myrtillus-leaf-extract/] | 一致・変更なし |
| ピログルタミン酸イソステアリン酸ポリオキシエチレン水添ヒマシ油 | 当該品の化学名と用途を原料メーカーで確認／可溶化 | 該当なし | PYROTER CPI-40の化粧品表示、ピログルタミン酸エステル、可溶化を確認。 [https://www.nihon-emulsion.co.jp/products/detail/PYROTER%20CPI-40] | 一致・変更あり |
| ピロリドンカルボン酸 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿 | 該当なし | PCA: HUMECTANT, MOISTURISING [https://cosmileeurope.eu/inci/detail/10309/pca/] | 一致・変更あり |
| ピロロキノリンジオントリカルボン酸二ナトリウム | 規格の定義と用途を資料本文で確認／保湿・整肌 | 該当なし | エピステーム製品公式本文のPQQと「2Na（整肌保湿成分）」を確認。経口PQQの研究は根拠にしない。 [https://www.obagi.co.jp/derma-powerx ; https://episteme-net.com/products/detail/stemscience_oil] | 一致・変更なし |
| ピロ亜硫酸ナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／酸化防止 | 該当なし | SODIUM METABISULFITE: ANTIOXIDANT, FRAGRANCE FUNCTIONAL, PRESERVATIVE, REDUCING [https://cosmileeurope.eu/inci/detail/14925/sodium-metabisulfite/] | 一致・変更あり |
| ビワ葉エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・皮膚保護 | 該当なし | ERIOBOTRYA JAPONICA LEAF EXTRACT: SKIN CONDITIONING, SKIN PROTECTING, TONIC [https://cosmileeurope.eu/inci/detail/5291/eriobotrya-japonica-leaf-extract/] | 一致・変更あり |
| フィトグリコーゲン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿・整肌 | 該当なし | GLYCOGEN: HUMECTANT, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/6112/glycogen/] | 一致・変更あり |
| フィトスフィンゴシン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・毛髪コンディショニング | 該当なし | PHYTOSPHINGOSINE: HAIR CONDITIONING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/11660/phytosphingosine/] | 一致・変更あり |
| フェノールスルホン酸ナトリウム | 規格の定義と用途を資料本文で確認／防臭・微生物の増殖抑制 | 該当なし | 欧州委員会のインベントリ PDF p383 の同一行で sodium hydroxybenzenesulphonate、deodorant、antimicrobial を確認。インベントリの機能であり、日本の承認効能・規制の判断には用いない。 [https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=383] | 一致・変更あり |
| フェノキシエタノール | 同じURLの用途欄を別の取得経路で照合／防腐 | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：ANTIMICROBIAL, PRESERVATIVE [https://cosmileeurope.eu/inci/detail/11555/phenoxyethanol/] | 一致・変更あり |
| ブチルカルバミン酸ヨウ化プロピニル | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／防腐 | 該当なし | IODOPROPYNYL BUTYLCARBAMATE: PRESERVATIVE [https://cosmileeurope.eu/inci/detail/7307/iodopropynyl-butylcarbamate/] | 一致・変更なし |
| ブッチャーブルームエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・収れん | 該当なし | RUSCUS ACULEATUS ROOT EXTRACT: ADSTRINGENT, LIGHT STABILIZER, REFRESHING, SKIN CONDITIONING, SOOTHING, TONIC [https://cosmileeurope.eu/inci/detail/13929/ruscus-aculeatus-root-extract/] | 一致・変更あり |
| フユボダイジュ花エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | TILIA CORDATA FLOWER EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/16182/tilia-cordata-flower-extract/] | 一致・変更なし |
| フラーレン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | FULLERENES: ANTIMICROBIAL, SKIN CONDITIONING - MISCELLANEOUS [https://cosmileeurope.eu/inci/detail/5729/fullerenes/] | 一致・変更なし |
| プルーン分解物 | 出典と修正方針を確認（メモ参照）／整肌 | 該当なし | メーカーの部外品表示にプルーン酵素分解物、同一INCIのCOSMILEに加水分解物の説明と整肌。 [https://www.ichimaru.co.jp/cosmetics/252 ; https://cosmileeurope.eu/inci/detail/6952/hydrolyzed-prunus-domestica/] | 一致・変更あり |
| フルオロケイ酸(マグネシウム/K) | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／研磨 | 該当なし | MAGNESIUM POTASSIUM FLUOROSILICATE: ABRASIVE [https://cosmileeurope.eu/inci/detail/8555/magnesium-potassium-fluorosilicate/] | 一致・変更あり |
| フルクトース | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿 | 該当なし | FRUCTOSE: HUMECTANT [https://cosmileeurope.eu/inci/detail/5723/fructose/] | 一致・変更あり |
| プルラン | 同一原料の定義・用途の該当行を確認／皮膜形成・結合 | 該当行対照済み：微生物多糖 表1 PDF p27 Pullulan | 元の台帳記載の用途と出典を対照。 | 一致・変更あり |
| プロピレングリコール | 規格の定義と用途を資料本文で確認／保湿・溶剤 | 該当なし | Dowの化粧品グレードで同一原料の保湿剤・溶剤を明記。膜形成効果や規格濃度の推測なし。 [https://www.dow.com/en-us/pdp.propylene-glycol-cosmetic-grade-jsqi.385174z.html] | 一致・変更あり |
| プロポリスエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | PROPOLIS EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/13177/propolis-extract/] | 一致・変更なし |
| プロリン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・毛髪コンディショニング | 該当なし | PROLINE: HAIR CONDITIONING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/13164/proline/] | 一致・変更あり |
| ヘーゼルナッツ油 | 規格の定義と用途を資料本文で確認／保湿・エモリエント（肌を柔らかく保つ） | 該当なし | 化成品商事のHazelnut Oil Refinedの正式INCI・種子の搾油・オレイン酸／リノール酸・化粧品のエモリエントを照合。メーカー資料の傷跡への主張は採らない。 [https://www.kaseihin.co.jp/securewp/wp-content/uploads/2025/06/TX008022_Hazelnut_Oil_Refined_JPN_ver2.pdf] | 一致・変更なし |
| ヘキサ(ヒドロキシステアリン酸/ステアリン酸/ロジン酸)ジペンタエリスリチル | 出典と修正方針を確認（メモ参照）／油性基剤・つや | 該当なし | 日清オイリオの当該名称168ARV。光沢のあるペースト油剤とリップ用途を公式リーフレット紹介で確認。 [https://finechemical-cosmetics.nisshin-oillio.com/product/detail/427/ ; https://finechemical-cosmetics.nisshin-oillio.com/news/2520/] | 一致・変更あり |
| ヘキサヒドロキシステアリン酸ジペンタエリスリチル | 出典と修正方針を確認（メモ参照）／油性基剤・感触調整 | 該当なし | 日清オイリオの168M。同一名称の公式リーフレット紹介で、油剤と混合した際に厚みのある感触にする作用を照合。 [https://finechemical-cosmetics.nisshin-oillio.com/product/detail/429/ ; https://finechemical-cosmetics.nisshin-oillio.com/news/2520/] | 一致・変更あり |
| ヘチマエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | LUFFA CYLINDRICA FRUIT EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/8413/luffa-cylindrica-fruit-extract/] | 一致・変更あり |
| ベヘン酸 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化・洗浄 | 該当なし | BEHENIC ACID: CLEANSING, OPACIFYING, SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/1525/behenic-acid/] | 一致・変更なし |
| ベヘン酸グリセリル | 出典と修正方針を確認（メモ参照）／乳化・肌をやわらかく保つ | 該当行対照済み：グリセリン脂肪酸モノエステル 表2 PDF p15 Glyceryl Behenate（ジエステル・トリエステルは別名） | CIR表2のモノエステルの乳化とエモリエント、原料製造元では同表記の油相増粘の処方例を確認。薬局方で同じ英語名を用いる混合物の例は、モノエステルの用途を裏付けるものではない。個別注記に規格の違いを明記する。 [https://cir-safety.org/sites/default/files/glyest122015FAR.pdf ; https://www.gattefosse.com/shield?rf=&u=%2Fpersonal-care%2Fformulation-finder%2Fprimer-to-powder ; https://www.gattefosse.com/files/1088/gattefosse_brochure_lubricants_for_challenging_tablets_and_capsules_2025_3k_0.pdf#page=5] | 一致・変更あり |
| ペポカボチャ種子油 | 同じURLの用途欄を別の取得経路で照合／エモリエント（肌を柔らかく保つ） | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT [https://cosmileeurope.eu/inci/detail/3950/cucurbita-pepo-seed-oil/] | 一致・変更あり |
| ベンガラ | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／着色 | 該当なし | CI 77491: COLORANT [https://cosmileeurope.eu/inci/detail/3304/ci-77491/] | 一致・変更あり |
| ペンテト酸5ナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／キレート | 該当なし | PENTASODIUM PENTETATE: CHELATING [https://cosmileeurope.eu/inci/detail/11412/pentasodium-pentetate/] | 一致・変更あり |
| ホオノキ抽出液 | 規格の定義と用途を資料本文で確認／保湿 | 該当なし | 公開特許の例示原料はMagnolia obovataの樹皮。小林製薬は当該抽出液を含む3成分を保湿配合と明示。特許の別の有効性を保湿や承認効能へ流用していない。 [https://www.kobayashi.co.jp/seihin/kmn_lq/ ; https://patents.google.com/patent/JP2024005500A/ja] | 一致・変更あり |
| ホスホリルオリゴ糖カルシウム | 出典と修正方針を確認（メモ参照）／保湿・整肌 | 該当なし | グリコの資料記載の植物由来・構造と、化粧品用原料（塩化Caも含む）の保湿・整肌用途を照合。経口用の歯に対する効果や細胞試験は採用しない。混合原料での用途に限定。 [https://www.glico.com/nutrition/product/cosmetic/posca/] | 一致・変更あり |
| ボタンエキス | 原料同定・当該用途の出典を確認／保湿・整肌 | 該当なし | 根皮由来と原料コンセプトの保湿をメーカーの当該原料情報で確認。根皮は例に限る。 [https://www.ichimaru.co.jp/dev/cosmetics/126 ; https://www.anvj.co.jp/docs/2019%E6%A4%8D%E7%89%A9%E5%9B%B3%E9%91%91%E5%85%A8%E6%88%90%E5%88%86.pdf] | 一致・変更あり |
| ホップエキス | 原料同定・当該用途の出典を確認／保湿 | 該当なし | メーカーで雌花穂から抽出する原料、コープ当該処方が同名を保湿剤と個別明記。持田の化粧品説明も同じ部位と保湿を明記。 [https://www.co-op.ne.jp/cosmetics/stuff/detail.html?JAN=4902220591435 ; https://www.ichimaru.co.jp/dev/cosmetics/66] | 一致・変更なし |
| ポリアクリル酸アルキル | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／粘度調整・乳化安定化 | 該当なし | POLY C10-30 ALKYL ACRYLATE: EMULSION STABILISING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/11948/poly-c10-30-alkyl-acrylate/] | 一致・変更あり |
| ポリアクリル酸塩 | 出典と修正方針を確認（メモ参照）／粘度調整 | 該当なし | 外原規p2433の塩の種類を確認。旧特許JP6632056B2本文では同一名の用途を確認できず、代表的なナトリウム塩のCOSMILE用途欄（吸収・粘度調整）に差し替え。架橋は表示群の全規格に断定しない。 [https://www.mhlw.go.jp/content/000839905.pdf#page=2433 ; https://patents.google.com/patent/JP6632056B2/ja ; https://cosmileeurope.eu/inci/detail/15040/sodium-polyacrylate/] | 一致・変更あり |
| ポリアスパラギン酸ナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿・整肌 | 該当なし | SODIUM POLYASPARTATE: HAIR CONDITIONING, HUMECTANT, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/15043/sodium-polyaspartate/] | 一致・変更あり |
| ポリイソブテン | 同じURLの用途欄を別の取得経路で照合／皮膜形成・粘度調整 | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：BINDING, FILM FORMING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/12319/polyisobutene/] | 一致・変更あり |
| ポリエチレン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／皮膜形成・粘度調整 | 該当なし | POLYETHYLENE: ABRASIVE, FILM FORMING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/12056/polyethylene/] | 一致・変更なし |
| ポリエチレングリコール-9ポリジメチルシロキシエチルジメチコン | 規格の定義と用途を資料本文で確認／乳化 | 該当なし | 信越化学KF-6028行に同一INCI・分岐型シリコーン、W/Si乳化の説明。 [https://www.shinetsusilicone-global.com/products/personalcare/products/polyether_modified_silicones.shtml] | 一致・変更あり |
| ポリエチレングリコール-20グリセリル | 判断保留（再確認済み）／用途の確認中 | 該当なし | ／化学的な実体と用途の対応が不足。PEG-20グリセリン脂肪酸エステルなどの異なる名称の情報を流用せず維持。 | 一致・変更なし |
| ポリエチレングリコール/ポリオキシプロピレン-20/22ブチルエーテルジメチコン | 規格の定義と用途を資料本文で確認／乳化・感触調整 | 該当なし | 信越化学KF-6012行に同一INCI、ポリエーテル変性、乳化剤および使用感調整。 [https://www.shinetsusilicone-global.com/products/personalcare/products/polyether_modified_silicones.shtml] | 一致・変更あり |
| ポリエチレングリコール/ポリオキシプロピレン-300/55コポリマー | 規格の定義と用途を資料本文で確認／界面活性剤 | 該当なし | 欧州委員会インベントリPDF p290のPEG/PPG-300/55かつsurfactantを確認。296/57（溶剤）や他の比率を同一機能としていない。 [https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=290] | 一致・変更なし |
| ポリエチレングリコール/ポリオキシプロピレン/ポリブチレングリコール-8/5/3グリセリン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿 | 該当なし | PEG/PPG/POLYBUTYLENE GLYCOL-8/5/3 GLYCERIN: HUMECTANT [https://cosmileeurope.eu/inci/detail/11304/peg-ppg-polybutylene-glycol-8-5-3-glycerin/] | 一致・変更あり |
| ポリエチレンワックス | 出典と修正方針を確認（メモ参照）／粉体の感触調整 | 該当なし | JP2003201216Aの段落0008以降はワックス入り化粧料用粒子の例にポリエチレンワックスを挙げる。完成品の油性基剤としての用途は別根拠のため、確認済みの粉体用途に限定。 [https://patents.google.com/patent/JP2003201216A/ja ; https://jp.mitsuichemicals.com/jp/special/hi-wax/index.htm] | 一致・変更あり |
| ポリオキシエチレン・ポリオキシプロピレンジメチルエーテル | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | PEG/PPG-14/7 DIMETHYL ETHER: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/11191/peg-ppg-14-7-dimethyl-ether/] | 一致・変更あり |
| ポリオキシエチレン・ポリオキシプロピレンセチルエーテル | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化 | 該当なし | PPG-4-CETETH-20: FRAGRANCE FUNCTIONAL, SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/13070/ppg-4-ceteth-20/] | 一致・変更あり |
| ポリオキシエチレン・ポリオキシプロピレンデシルテトラデシルエーテル | 規格の定義と用途を資料本文で確認／乳化・可溶化 | 該当なし | 青木油脂のカタログの該当品DC-620の正式名称と乳化剤・可溶化剤の用途を確認。数字のない表示から付加モル数を断定しない。 [https://blaunon.co.jp/wp/wp-content/uploads/2022/08/4e56ec8b3ac80b94af997b175d1a4f21.pdf#page=22] ／注記：原料の例をカタログの同一行に限定。 | 一致・変更あり |
| ポリオキシエチレン・ポリオキシプロピレンブチルエーテル | 根拠を確認（メモ参照）／可溶化・整肌 | 該当なし | PPG-17-BUTETH-17: FRAGRANCE FUNCTIONAL, HAIR CONDITIONING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/12896/ppg-17-buteth-17/] / 日油カタログ63ページに当該ブチルエーテル群、用途区分に可溶化剤等。COSMILEの PPG-17-BUTETH-17 には SKIN CONDITIONING。役割は規格ごとに限定。 | 一致・変更あり |
| ポリオキシエチレン・メチルポリシロキサン共重合体 | 出典と修正方針を確認（メモ参照）／乳化 | 該当なし | JP5666817B2で同一名称と乳化に用いる市販規格の例を確認。信越化学のKF-6017は別のPPG共重合体ではない。 [https://www.silicone.jp/catalog/pdf/pc_j.pdf ; https://www.co-op.ne.jp/cosmetics/element/detail.html?CD=8008211 ; https://patents.google.com/patent/JP5666817B2/ja] | 一致・変更あり |
| ポリオキシエチレンアラキジルエーテル | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化・洗浄 | 該当なし | ARACHIDETH-20: SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/1106/arachideth-20/] | 一致・変更なし |
| ポリオキシエチレンアルキル(12~15)エーテルリン酸(8E.O.) | 既存保留を解消（同一規格の配合例）／界面活性剤（乳化処方の例） | 該当なし | 既存保留を解消。JP2022075265Aの界面活性剤の追記欄と実施例26の5番（8E.O.）を確認。別規格10E.O.や単独の乳化性能、電荷の分類は説明していない。 [https://www.pmda.go.jp/files/000240227.pdf#page=2467 ; https://patents.google.com/patent/JP2022075265A/ja] | 一致・変更あり |
| ポリオキシエチレンイソセチルエーテル | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化・洗浄 | 該当なし | ISOCETETH-20: SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/7394/isoceteth-20/] | 一致・変更あり |
| ポリオキシエチレンオクチルドデシルエーテル | 当該品の化学名と用途を原料メーカーで確認／乳化・可溶化 | 該当なし | OD-20のオクチルドデセス-20、乳化・可溶化の用途欄を照合。 [https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20OD-20] | 一致・変更あり |
| ポリオキシエチレンコカミド | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄・乳化 | 該当なし | PEG-6 COCAMIDE: SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/10946/peg-6-cocamide/] | 一致・変更あり |
| ポリオキシエチレンコレステリルエーテル | 当該品の化学名と用途を原料メーカーで確認／乳化・可溶化 | 該当なし | CS-20の組成と化粧品用途（乳化・可溶化）を確認。 [https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20CS-20] | 一致・変更あり |
| ポリオキシエチレンジメチコン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・毛髪コンディショニング | 該当なし | PEG-10 DIMETHICONE: HAIR CONDITIONING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/10333/peg-10-dimethicone/] | 一致・変更あり |
| ポリオキシエチレンステアリルエーテル | 当該品の化学名と用途を原料メーカーで確認／乳化 | 該当なし | 600系のステアリルアルコール由来と、規格による乳化・分散・増粘を確認。 [https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=5] | 一致・変更あり |
| ポリオキシエチレンステアリルエーテルリン酸 | 出典と修正方針を確認（メモ参照）／乳化・洗浄 | 該当なし | STEARETH-3 PHOSPHATE: CLEANSING, SURFACTANT - CLEANSING [https://cosmileeurope.eu/inci/detail/15500/steareth-3-phosphate/] / source: ステアレス-3リン酸の洗浄とステアレス-10リン酸の乳化を区別し、 -3 の出典から乳化を外挿しない。 [https://cosmileeurope.eu/inci/detail/28967/steareth-10-phosphate/] | 一致・変更あり |
| ポリオキシエチレンセチルエーテル | 当該品の化学名と用途を原料メーカーで確認／乳化・可溶化 | 該当なし | 120の外原規名は当該セチルエーテル。用途欄は化粧品での乳化・可溶化。 [https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20120] | 一致・変更あり |
| ポリオキシエチレンセチルエーテルリン酸 | 規格の定義と用途を資料本文で確認／乳化 | 該当なし | 医薬品添加剤協会のSHIFT_JIS本文の名称「ナトリウム（5E.O.）」、用途「乳化剤」を確認。自由酸そのものではなく、その塩・5E.O.の規格例であることを維持。 [https://www.jpec.gr.jp/detail%3Dnormal%26date%3Dsafetydata/ha/dapo19.html] | 一致・変更あり |
| ポリオキシエチレンセテアリルエーテル | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化・洗浄 | 該当なし | CETEARETH-20: CLEANSING, SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/2865/ceteareth-20/] | 一致・変更なし |
| ポリオキシエチレンフィトスタノール | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化 | 該当なし | PEG-25 PHYTOSTANOL: SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/17821/peg-25-phytostanol/] | 一致・変更あり |
| ポリオキシエチレンフィトステロール | 当該品の化学名と用途を原料メーカーで確認／乳化・可溶化 | 該当なし | PS系のフィトステロールのエーテル、規格による乳化・可溶化を確認。 [https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=7] | 一致・変更なし |
| ポリオキシエチレンベヘニルエーテル | 当該品の化学名と用途を原料メーカーで確認／乳化 | 該当なし | BHA-20のベヘネス-20、ベヘニルエーテルを確認し、メーカーが挙げる乳化技術に限定。 [https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20BHA-20 ; https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=7] | 一致・変更なし |
| ポリオキシエチレンポリオキシプロピレングリセリルエーテル(24E.O.)(24P.O.) | 出典と修正方針を確認（メモ参照）／保湿・溶剤 | 該当なし | 外原規p2592で平均付加数はそれぞれ約24。日油p54の同一規格と保湿用途。同一INCIの溶剤用途をCOSMILE本文で別に確認。 [https://www.nof.co.jp/files/product/catalog/sogo/20190501.pdf#page=54 ; https://www.pmda.go.jp/files/000240227.pdf#page=2592 ; https://cosmileeurope.eu/inci/detail/12980/ppg-24-glycereth-24/] | 一致・変更あり |
| ポリオキシエチレンメチルエーテルジメチコン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化・整肌 | 該当なし | PEG-11 METHYL ETHER DIMETHICONE: HAIR CONDITIONING, SKIN CONDITIONING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/10389/peg-11-methyl-ether-dimethicone/] | 一致・変更なし |
| ポリオキシエチレンメチルグルコシド | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿 | 該当なし | METHYL GLUCETH-10: HUMECTANT, MOISTURISING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/8946/methyl-gluceth-10/] | 一致・変更あり |
| ポリオキシエチレンラウリルエーテル | 当該品の化学名と用途を原料メーカーで確認／乳化・洗浄 | 該当なし | 700系はラウリルエーテル。規格による乳化・洗浄を確認、化粧品用途の中心は乳化。 [https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=6] | 一致・変更あり |
| ポリオキシエチレンラウリルエーテルリン酸 | 規格の定義と用途を資料本文で確認／洗浄・乳化 | 該当なし | SODIUM LAURETH-4 PHOSPHATE: CLEANSING, FOAMING, SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/14868/sodium-laureth-4-phosphate/] / COSMILEの当該Na塩のINCIと用途のみを例示し、酸そのもの・他付加数では機能を断定しない。従来の定型注記は当該ナトリウム塩の具体的な違いに変更。 [https://cosmileeurope.eu/inci/detail/14868/sodium-laureth-4-phosphate/] | 一致・変更あり |
| ポリオキシブチレン(15)ポリオキシエチレン(44)ジメチルダイマージオールエーテル | 出典と修正方針を確認（メモ参照）／使用感の調整 | 該当なし | JP2026043846A成分Bの同一数字44／15の水添ダイマージオールを確認。ニコチン酸アミドを含む特定処方での感触調整であり、すべての製品での作用ではない。 [https://patents.google.com/patent/JP2026043846A/ja] | 一致・変更あり |
| ポリオキシブチレンポリグリセリンステアリルエーテル | 既存保留を解消（同一規格の配合例）／乳化 | 該当なし | 既存保留を解消。JP4630496B2はステアリルタイプと品名を明記。JP4889260B2に同一物を水中油型乳化の親水性界面活性剤に用いる例。単独での効果を断定しない。 [https://patents.google.com/patent/JP4630496B2/ja ; https://patents.google.com/patent/JP4889260B2/ja] | 一致・変更あり |
| ポリオキシプロピレン-2コカミド | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄・粘度調整 | 該当なし | PPG-2 COCAMIDE: SURFACTANT - CLEANSING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/12907/ppg-2-cocamide/] | 一致・変更あり |
| ポリオキシプロピレンメチルグルコシド | 出典と修正方針を確認（メモ参照）／保湿・整肌 | 該当なし | PPG-10 METHYL GLUCOSE ETHER: HAIR CONDITIONING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/12852/ppg-10-methyl-glucose-ether/] / source: 既存の根拠追認のうち、同じ PPG-10 Methyl Glucose Ether を記載するメーカー技術資料PDFの保湿用原料欄を追加。 [https://www.lubrizol.com/-/media/Lubrizol/Personal-Care/Documents/Literature/PC-0010-Methyl-Glucoside-Derivatives.pdf#page=5] | 一致・変更あり |
| ポリクオタニウム-6 | 規格の定義と用途を資料本文で確認／帯電防止・皮膜形成 | 該当なし | CIR本文のCHEMISTRY・図1でDADMACの単独重合体、性状で水溶性、USEで帯電防止、皮膜形成、ヘアセットの用途。別番号のポリクオタニウムの配合目的を外挿していない。 [https://www.cir-safety.org/sites/default/files/polyqu092021.pdf] | 一致・変更あり |
| ポリクオタニウム-7 | 同じURLの用途欄を別の取得経路で照合／皮膜形成・帯電防止 | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：ANTISTATIC, FILM FORMING, FRAGRANCE FUNCTIONAL [https://cosmileeurope.eu/inci/detail/12438/polyquaternium-7/] | 一致・変更あり |
| ポリクオタニウム-10 | 規格の定義と用途を資料本文で確認／髪の指通り・感触を整える | 該当なし | Dow UCARE JR-400はセルロース由来の水溶性カチオン性ポリマーで、同じ表示名、濡れた髪・乾いた髪の指通り改善用途を確認。 [https://www.dow.com/ja-jp/pdp.ucare-polymer-jr-400.084959z.html] | 一致・変更あり |
| ポリグリセリル-4ラウリルエーテル | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化 | 該当なし | POLYGLYCERYL-4 LAURYL ETHER: SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/12219/polyglyceryl-4-lauryl-ether/] | 一致・変更あり |
| ポリソルベート65 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化 | 該当なし | POLYSORBATE 65: SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/12496/polysorbate-65/] | 一致・変更あり |
| ポリビニルアルコール | 出典と修正方針を確認（メモ参照）／皮膜形成・増粘 | 該当なし | 三菱ケミカルの化粧品用グレードとクラレの化粧品用途で水溶性、皮膜形成と粘度調整。公開特許 JPS61263904A にポリビニルアルコール入りパックの例。規格間の粘度差の注記は維持。 [https://www.m-chemical.co.jp/products/departments/mcc/food/product/1205825_9356.html ; https://poval.kuraray.com/en/applications/cosmetics/] | 一致・変更あり |
| ポリプロピレングリコール | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／溶剤・整肌 | 該当なし | PPG-7: FRAGRANCE FUNCTIONAL, SKIN CONDITIONING, SOLVENT [https://cosmileeurope.eu/inci/detail/13125/ppg-7/] | 一致・変更あり |
| ポリメタクリル酸メチル | 同じURLの用途欄を別の取得経路で照合／皮膜形成 | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：FILM FORMING [https://cosmileeurope.eu/inci/detail/12336/polymethyl-methacrylate/] | 一致・変更あり |
| ポリメタクリロイルオキシエチルホスホリルコリン液 | 出典と修正方針を確認（メモ参照）／保湿 | 該当なし | シーボン公式の保湿成分の脚注、日油のHM規格表の同一ポリマーと水溶液。リピジュア名で販売される別の共重合体（ポリクオタニウム-51等）を同じ物質とはしない。 [https://www.cbon.co.jp/net/g/gA0001958/ ; https://www.nof.co.jp/files/product/catalog/sogo/20190501.pdf#page=9] | 一致・変更あり |
| ポリリシノレイン酸ポリグリセリル-6 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化 | 該当なし | POLYGLYCERYL-6 POLYRICINOLEATE: SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/12272/polyglyceryl-6-polyricinoleate/] | 一致・変更なし |
| マイクロクリスタリンワックス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／硬さ・粘度調整 | 該当なし | MICROCRYSTALLINE WAX: BINDING, BULKING, EMULSION STABILISING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/22305/microcrystalline-wax/] | 一致・変更あり |
| マルトデキストリン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／結合・吸収 | 該当なし | MALTODEXTRIN: ABSORBENT, BINDING, EMULSION STABILISING, FILM FORMING, FRAGRANCE FUNCTIONAL, HAIR CONDITIONING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/8624/maltodextrin/] | 一致・変更なし |
| マンゴスチン樹皮エキス | 規格の定義と用途を資料本文で確認／保湿 | 該当なし | イプサの公式資料で複合保湿成分CP-S-MEの一原料としての使用。樹皮エキスの単独効果や果皮抽出物の研究を転用していない。 [https://www.ipsa.co.jp/on/demandware.static/-/Sites-IPSA-Library/ja_JP/dwf1104c54/mig/release/pdf/20250528_2.pdf] | 一致・変更あり |
| マンニトール | 同じURLの用途欄を別の取得経路で照合／保湿・結合 | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：BINDING, FRAGRANCE FUNCTIONAL, HUMECTANT, MOISTURISING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/8681/mannitol/] | 一致・変更あり |
| ミシマサイコ根エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | BUPLEURUM FALCATUM ROOT EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/1947/bupleurum-falcatum-root-extract/] | 一致・変更あり |
| ミツイシコンブ/ワカメエキス | 出典と修正方針を確認（メモ参照）／整肌用原料の構成成分 | 該当なし | メーカー資料で海藻エキス(1)と対応。Mary Quant製品資料で五種と二種を合わせた複合原料を整肌（肌を引きしめるケア）に使用。二種単独の保湿へ外挿しない。旧WO2018074606A1は一致する配合目的を確認できず、商品例に差し替え。 [https://www.ichimaru.co.jp/cosmetics/75 ; https://patents.google.com/patent/WO2018074606A1/ja ; https://prtimes.jp/a/?c=52030&f=d52030-123-ade1652f8b9f1e83632e79b447133633.pdf&r=123#page=4] | 一致・変更あり |
| ミリスチン酸イソセチル | 出典と修正方針を確認（メモ参照）／肌の水分蒸発を抑える | 対応済み：表5の該当行と定義・用途を確認 | table: 表3→定義・用途を載せる表5、PDFページと該当行を明記 [https://cir-safety.org/sites/default/files/alkyle032013rep.pdf] | 一致・変更あり |
| ミリスチン酸オクチルドデシル | 出典と修正方針を確認（メモ参照）／肌の水分蒸発を抑える | 対応済み：表5の該当行と定義・用途を確認 | table: 表3→定義・用途を載せる表5、PDFページと該当行を明記 [https://cir-safety.org/sites/default/files/alkyle032013rep.pdf] | 一致・変更あり |
| ミリスチン酸ポリグリセリル-10 | 同一原料または表示群の例示規格の定義・用途を確認／乳化・肌をやわらかく保つ | 該当行対照済み：CIR表3 PDF p36 Polyglyceryl-10 Myristate | structure: グリセリン部分の個数を平均と明示。CIRの製法節にて数字の意味を確認 [https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf] / エステル、乳化・エモリエント。 https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf#page=36 | 一致・変更あり |
| ミリスチン酸ミリスチル | 出典と修正方針を確認（メモ参照）／肌の水分蒸発を抑える | 対応済み：表5の該当行と定義・用途を確認 | table: 表3→定義・用途を載せる表5、PDFページと該当行を明記 [https://cir-safety.org/sites/default/files/alkyle032013rep.pdf] | 一致・変更あり |
| ミリストイルメチルタウリンナトリウム | 規格の定義と用途を資料本文で確認／洗浄・起泡 | 該当なし | 日光化学中国のMMT本文に同一INCI、表示名と清潔剤・起泡剤。脂肪酸の鎖の違いに言及してもステアロイル型を同一物としない。 [https://www.nikkol.cn/index.asp?categoryid=73&id=420&page=details] | 一致・変更あり |
| 無水亜硫酸ナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／酸化防止 | 該当なし | SODIUM SULFITE: ANTIOXIDANT, FRAGRANCE FUNCTIONAL, HAIR WAVING OR STRAIGHTENING, PRESERVATIVE, REDUCING [https://cosmileeurope.eu/inci/detail/15126/sodium-sulfite/] | 一致・変更あり |
| ムラサキ根エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | LITHOSPERMUM ERYTHRORHIZON ROOT EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/8378/lithospermum-erythrorhizon-root-extract/] | 一致・変更あり |
| メタリン酸ナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／キレート・pHの安定化 | 該当なし | SODIUM METAPHOSPHATE: BUFFERING, CHELATING, ORAL CARE [https://cosmileeurope.eu/inci/detail/14926/sodium-metaphosphate/] | 一致・変更あり |
| メチオニン | 同じURLの用途欄を別の取得経路で照合／整肌・毛髪コンディショニング | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：ANTYSTATYCZNY, ODŻYWIAJĄCY WŁOSY, PIELĘGNUJĄCY SKÓRĘ, L80: #### Baza danych [https://cosmileeurope.eu/pl/inci/szczegoly/8874/methionine/] | 一致・変更あり |
| メチコン | 規格の定義と用途を資料本文で確認／粉体の表面を水になじみにくくする | 該当なし | 信越化学KF-99-Pの同一INCIと、化粧品用粉体の疎水化処理の用途。製品一般での保証ではない。 [https://www.shinetsusilicone-global.com/guide/cosme/products/kf-99-p/] | 一致・変更あり |
| メチル・トリフロロプロピルシクロポリシロキサン | 出典と修正方針を確認（メモ参照）／油性基剤 | 該当なし | 出典特許のHTML本文で旧表示名称の一致行を確認できず。フッ素置換したシリコーン一般と、当該環状物の用途の同定を分けて調べる。 / 旧JP2020132527Aは別の複数のフッ素系油の列挙で、当該物の粉末はっ水・はつ油を確認できず。JP2004059580Aの段落0023の実施例6で同一原料をメイク落としの油性成分として特定。その製品の仕上がりを原料に帰属させない。 [https://patents.google.com/patent/JP2020132527A/ja ; https://patents.google.com/patent/JP2004059580A/ja] | 一致・変更あり |
| メチルタウリンナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | SODIUM METHYLTAURATE: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/14943/sodium-methyltaurate/] | 一致・変更あり |
| メチルトリメチコン | 規格の定義と用途を資料本文で確認／感触調整・揮発性の基材 | 該当なし | 信越化学のTMF-1.5に揮発性・分岐の構造図、KP-549のB成分に同一INCIの分散媒。膜を作るアクリル・シリコーン共重合体はA成分であり当該基材の効果と取り違えていない。 [https://www.shinetsusilicone-global.com/products/personalcare/pdf/TMF/TMF-1.5.pdf ; https://www.shinetsusilicone-global.com/guide/cosme/products/kp-549/] | 一致・変更あり |
| メチルハイドロジェンポリシロキサン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／皮膜形成 | 該当なし | HYDROGEN DIMETHICONE: FILM FORMING [https://cosmileeurope.eu/inci/detail/6570/hydrogen-dimethicone/] | 一致・変更あり |
| メチルフェニルポリシロキサン | 出典と修正方針を確認（メモ参照）／つや・油分のなじみの調整 | 該当なし | 信越化学のメチルフェニルシリコーン群に光沢用途と低粘度油の相溶性。特定化粧品の規格や効果は断定しない。 [https://patentimages.storage.googleapis.com/f2/2b/04/74786863cd52cb/WO2020209169A1.pdf#page=7 ; https://www.silicone.jp/catalog/pdf/pc_j.pdf ; https://www.shinetsusilicone-global.com/guide/cosme/product/category/phenyl-silicone/] | 一致・変更あり |
| メトキシケイヒ酸エチルヘキシル | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／紫外線吸収（UVB） | 該当なし | ETHYLHEXYL METHOXYCINNAMATE: FRAGRANCE FUNCTIONAL, LIGHT STABILIZER, UV ABSORBER, UV FILTER [https://cosmileeurope.eu/inci/detail/5484/ethylhexyl-methoxycinnamate/] | 一致・変更あり |
| メマツヨイグサ種子エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | OENOTHERA BIENNIS SEED EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/9673/oenothera-biennis-seed-extract/] | 一致・変更なし |
| メリロートエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／着香・収れん | 該当なし | MELILOTUS OFFICINALIS EXTRACT: ADSTRINGENT, FRAGRANCE, SOOTHING [https://cosmileeurope.eu/inci/detail/8779/melilotus-officinalis-extract/] | 一致・変更あり |
| モノパルミチン酸ソルビタン | 出典と修正方針を確認（メモ参照）／乳化 | 掲載論文の表1の該当行を照合 | source: CIRポータルに本文が取れない経路があり、同じ表1の該当行を確認できるCIRの掲載論文を併記。表番号と役割の記述は維持。 [https://journals.sagepub.com/doi/full/10.1177/1091581819871877] | 一致・変更あり |
| モモ葉エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿・整肌 | 該当なし | PRUNUS PERSICA LEAF EXTRACT: MOISTURISING, SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT [https://cosmileeurope.eu/inci/detail/13339/prunus-persica-leaf-extract/] | 一致・変更あり |
| ヤシ脂肪酸アルギニン | 出典と修正方針を確認（メモ参照）／洗浄 | 該当なし | 味の素原料AR-12はヤシ脂肪酸アルギニン、水酸化K、水の混合原料。洗顔料・ボディソープ等の用途は同混合品の例であり、中和状態や純品の性能を一般化しない。 [https://www.ahs.ajinomoto.com/products/cosme/cosme_list.html] | 一致・変更あり |
| ヤシ脂肪酸スクロース | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化・整肌 | 該当なし | SUCROSE COCOATE: ANTISTATIC, SKIN CONDITIONING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/15671/sucrose-cocoate/] | 一致・変更なし |
| ヤシ油アルキルグルコシド | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄・起泡 | 該当なし | COCO-GLUCOSIDE: CLEANSING, FOAMING, SURFACTANT - CLEANSING [https://cosmileeurope.eu/inci/detail/3641/coco-glucoside/] | 一致・変更なし |
| ヤシ油脂肪酸N-メチルエタノールアミド | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／起泡補助・粘度調整 | 該当なし | COCAMIDE METHYL MEA: SURFACTANT - CLEANSING, SURFACTANT - FOAM BOOSTING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/3595/cocamide-methyl-mea/] | 一致・変更あり |
| ヤシ油脂肪酸ジエタノールアミド | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／起泡補助・増粘 | 該当なし | COCAMIDE DEA: EMULSION STABILISING, SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING, SURFACTANT - FOAM BOOSTING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/3592/cocamide-dea/] | 一致・変更なし |
| ヤシ油脂肪酸ポリオキシエチレンソルビタン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化・洗浄 | 該当なし | PEG-20 SORBITAN COCOATE: SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/10616/peg-20-sorbitan-cocoate/] | 一致・変更あり |
| ユズ果実エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | CITRUS JUNOS FRUIT EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/3478/citrus-junos-fruit-extract/] | 一致・変更あり |
| ユリエキス | 同じURLの用途欄を別の取得経路で照合／整肌 | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/8283/lilium-candidum-bulb-extract/] | 一致・変更あり |
| ヨーグルト液(牛乳) | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／毛髪コンディショニング・皮膚保護 | 該当なし | YOGURT FILTRATE: HAIR CONDITIONING, SKIN PROTECTING [https://cosmileeurope.eu/inci/detail/17029/yogurt-filtrate/] | 一致・変更なし |
| ライチー種子エキス | 出典と修正方針を確認（メモ参照）／保湿 | 該当なし | ウェーブ公式の脚注1は保湿成分で、透明感はうるおいでキメが整った状態（脚注3）。種子の同定はオリザ原料規格でも確認。果皮や複合試験を引用しない。用途は確認できる配合例に限定。 [https://wave-b2b.com/product.php?id=239 ; https://www.oryza.co.jp/cms/wp-content/uploads/2019/07/EN-FLY-CosmeHerbest-LITCHI-T-701HN.pdf] | 一致・変更あり |
| ラウラミドプロピルベタイン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄・起泡補助 | 該当なし | LAURAMIDOPROPYL BETAINE: ANTISTATIC, CLEANSING, HAIR CONDITIONING, SKIN CONDITIONING, SURFACTANT - CLEANSING, SURFACTANT - FOAM BOOSTING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/8005/lauramidopropyl-betaine/] | 一致・変更あり |
| ラウラミンオキシド | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄・起泡補助 | 該当なし | LAURAMINE OXIDE: ANTISTATIC, CLEANSING, FRAGRANCE, HAIR CONDITIONING, SURFACTANT - CLEANSING, SURFACTANT - FOAM BOOSTING, SURFACTANT - HYDROTROPE, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/8012/lauramine-oxide/] | 一致・変更あり |
| ラウリルグリコール酢酸ナトリウム | 出典と修正方針を確認（メモ参照）／洗浄 | 該当なし | source: 特許中の同一品名ビューライトSHAAに対し、原料メーカーの旧名称および洗浄原料としての用途を併記。 [https://www.sanyo-chemical.co.jp/wp/wp-content/uploads/2019/03/pdf007.pdf#page=4] | 一致・変更あり |
| ラウリルグルコースカルボン酸ナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄 | 該当なし | SODIUM LAURYL GLUCOSE CARBOXYLATE: CLEANSING, SURFACTANT - CLEANSING [https://cosmileeurope.eu/inci/detail/14902/sodium-lauryl-glucose-carboxylate/] | 一致・変更あり |
| ラウリルグルコシド | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄 | 該当なし | LAURYL GLUCOSIDE: CLEANSING, SURFACTANT - CLEANSING [https://cosmileeurope.eu/inci/detail/8133/lauryl-glucoside/] | 一致・変更あり |
| ラウリル硫酸ナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄・起泡 | 該当なし | SODIUM LAURYL SULFATE: CLEANSING, FOAMING, SURFACTANT - CLEANSING [https://cosmileeurope.eu/inci/detail/14906/sodium-lauryl-sulfate/] | 一致・変更なし |
| ラウリン酸グリセリル | 同一原料の定義・用途の該当行を確認／乳化・肌をやわらかく保つ | 該当行対照済み：グリセリン脂肪酸モノエステル 表2 PDF p17 Glyceryl Laurate | 元の台帳記載の用途と出典を対照。 | 一致・変更あり |
| ラウリン酸ソルビタン | 出典と修正方針を確認（メモ参照）／乳化 | 掲載論文の表1の該当行を照合 | source: CIRポータルに本文が取れない経路があり、同じ表1の該当行を確認できるCIRの掲載論文を併記。表番号と役割の記述は維持。 [https://journals.sagepub.com/doi/full/10.1177/1091581819871877] | 一致・変更あり |
| ラウリン酸プロピレングリコール | 同一原料の定義・用途の該当行を確認／肌をやわらかく保つ・乳化 | 該当行対照済み：プロピレングリコールエステル 表1 PDF p11 Propylene Glycol Laurate | 元の台帳記載の用途と出典を対照。 | 一致・変更あり |
| ラウリン酸ポリエチレングリコール-80ソルビタン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄 | 該当なし | PEG-80 SORBITAN LAURATE: FRAGRANCE FUNCTIONAL, SURFACTANT - CLEANSING [https://cosmileeurope.eu/inci/detail/11128/peg-80-sorbitan-laurate/] | 一致・変更あり |
| ラウリン酸ミリスチン酸ジエタノールアミド | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／起泡補助・粘度調整 | 該当なし | LAURAMIDE/MYRISTAMIDE DEA: ANTISTATIC, SURFACTANT - CLEANSING, SURFACTANT - FOAM BOOSTING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/8001/lauramide-myristamide-dea/] | 一致・変更あり |
| ラウレス硫酸ナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄・起泡 | 該当なし | SODIUM LAURETH SULFATE: CLEANSING, FOAMING, SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/14857/sodium-laureth-sulfate/] | 一致・変更あり |
| ラウロイルグルタミン酸ジ(オクチルドデシル/フィトステリル/ベヘニル) | 出典と修正方針を確認（メモ参照）／肌をやわらかく保つ | 該当なし | 比較表のPS-304・PS-306は同じINCI表示でエステル比率が異なるワックス状グレード。メーカーのPS-304個別ページはエモリエント用途。 [https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf#page=1 ; https://ajiaminoscience.eu/personalcare/produit/eldew-ps-304/] ／注記：製品比較表のPS-304とPS-306の差を注記。付加モル数を外した。 | 一致・変更あり |
| ラウロイルグルタミン酸ジ(コレステリル・オクチルドデシル) | 出典と修正方針を確認（メモ参照）／肌をやわらかく保つ | 該当なし | 味の素の製品比較表のCL-202行。グルタミン酸とコレステロール系の液状エモリエント。 [https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf#page=1] | 一致・変更あり |
| ラウロイルグルタミン酸ジ(フィトステリル/オクチルドデシル) | 出典と修正方針を確認（メモ参照）／肌をやわらかく保つ | 該当なし | 味の素の製品比較表のPS-203行。フィトステロール系の液状エモリエントで、PS-203製品ページでも照合。 [https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf#page=1 ; https://ajiaminoscience.eu/personalcare/produit/eldew-ps-203/] ／注記：製品比較表のPS-203とPS-304等を区別。付加モル数ではなく構成の差を注記。 | 一致・変更あり |
| ラウロイルグルタミン酸ジオクチルドデセス-2 | 規格の定義と用途を資料本文で確認／溶剤・処方の安定化 | 該当なし | 味の素の規格票でラウロイルグルタミン酸のジエステル、CeraLaboの個別成分欄で溶剤およびテクスチャー調整用途を照合。配合成分全体の役割を当該成分に帰属させていない。 [https://ahs-amisoft.jp/html/user_data/assets/pdf/others/inci/LGOD-2%28H%29_INCI_JP.pdf ; https://cores-ec.site/ceralabo/products/detail/1163] | 一致・変更あり |
| ラウロイルリシン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌・粘度調整 | 該当なし | LAUROYL LYSINE: HAIR CONDITIONING, SKIN CONDITIONING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/8096/lauroyl-lysine/] | 一致・変更あり |
| ラノリン | 出典と修正方針を確認（メモ参照）／油分を補い、肌をやわらかく保つ | 該当なし | 山桂産業の当該ページで精製羊毛脂と水との乳化性、COSMILEのLANOLINのエモリエント・ハンドクリーム基剤を確認。ラノリン油や水添ラノリンの用途だけから推定していない。 [https://www.yamakei.jp/product/lanolin/ ; https://cosmileeurope.eu/inci/detail/7960/lanolin/] | 一致・変更あり |
| ラノリンアルコール | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／肌をやわらかく保つ・乳化 | 該当なし | LANOLIN ALCOHOL: ANTISTATIC, BINDING, HAIR CONDITIONING, SKIN CONDITIONING - EMOLLIENT, SURFACTANT - EMULSIFYING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/7962/lanolin-alcohol/] | 一致・変更あり |
| ラフィノース水和物 | 出典と修正方針を確認（メモ参照）／整肌 | 該当なし | RAFFINOSE: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/13599/raffinose/] / 外原規のラフィノース水和物 PDF p3213 を定義の根拠に追加。COSMILEのRaffinose用途は整肌。原料の結晶形の定義と化粧品の用途は同じ資料の所見ではない。 [https://cosmileeurope.eu/inci/detail/13599/raffinose/ ; https://www.mhlw.go.jp/content/000839905.pdf#page=3213] | 一致・変更あり |
| ラベンダー花エキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／着香・使用感の調整 | 該当なし | LAVANDULA ANGUSTIFOLIA FLOWER EXTRACT: CLEANSING, DEODORANT, FRAGRANCE, REFRESHING, TONIC [https://cosmileeurope.eu/inci/detail/8184/lavandula-angustifolia-flower-extract/] | 一致・変更あり |
| ラベンダー油 | 同じURLの用途欄を別の取得経路で照合／着香 | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：FRAGRANCE, TONIC [https://cosmileeurope.eu/inci/detail/8190/lavandula-angustifolia-oil/] | 一致・変更あり |
| リシノレイン酸セチル | 出典と修正方針を確認（メモ参照）／肌の水分蒸発を抑える | 対応済み：表5の該当行と定義・用途を確認 | table: 表3→定義・用途を載せる表5、PDFページと該当行を明記 [https://cir-safety.org/sites/default/files/alkyle032013rep.pdf] | 一致・変更あり |
| 硫酸アルミニウムカリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／制汗・収れん | 該当なし | POTASSIUM ALUM: ADSTRINGENT, ANTIPERSPIRANT [https://cosmileeurope.eu/inci/detail/12604/potassium-alum/] | 一致・変更あり |
| 硫酸ナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／粘度調整・基剤 | 該当なし | SODIUM SULFATE: BULKING, FRAGRANCE FUNCTIONAL, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/15123/sodium-sulfate/] | 一致・変更あり |
| 硫酸バリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／白色着色・不透明化 | 該当なし | BARIUM SULFATE: COLORANT, OPACIFYING [https://cosmileeurope.eu/inci/detail/1465/barium-sulfate/] | 一致・変更あり |
| 硫酸マグネシウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／粘度調整・基剤 | 該当なし | MAGNESIUM SULFATE: BULKING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/8562/magnesium-sulfate/] | 一致・変更あり |
| 硫酸亜鉛 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／収れん | 該当なし | ZINC SULFATE: ADSTRINGENT, ANTIMICROBIAL, ANTIPLAQUE, ORAL CARE [https://cosmileeurope.eu/inci/detail/17146/zinc-sulfate/] | 一致・変更あり |
| 硫酸銅 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | COPPER SULFATE: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/3802/copper-sulfate/] | 一致・変更あり |
| リンゴ果実培養細胞エキス | 同じURLの用途欄を別の取得経路で照合／整肌 | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/8630/malus-domestica-fruit-cell-culture-extract/] | 一致・変更あり |
| リンゴ酸 | 同じURLの用途欄を別の取得経路で照合／pH調整 | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：BUFFERING [https://cosmileeurope.eu/inci/detail/8603/malic-acid/] | 一致・変更あり |
| リンゴ酸ジイソステアリル | 同一原料の定義・用途の該当行を確認／肌をやわらかく保つ | 該当行対照済み：リンゴ酸ジエステル 表1 PDF p9 Diisostearyl Malate | 元の台帳記載の用途と出典を対照。 | 一致・変更あり |
| ルイボスエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | ASPALATHUS LINEARIS EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/1254/aspalathus-linearis-extract/] | 一致・変更あり |
| レイシエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／皮膚保護 | 該当なし | GANODERMA LUCIDUM EXTRACT: SKIN PROTECTING [https://cosmileeurope.eu/inci/detail/5772/ganoderma-lucidum-extract/] | 一致・変更あり |
| レシチン | 同じURLの用途欄を別の取得経路で照合／乳化・エモリエント（肌を柔らかく保つ） | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：ANTISTATIC, FRAGRANCE FUNCTIONAL, SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/8209/lecithin/] | 一致・変更あり |
| レモングラス葉/茎エキス | 用途確認、出典内の学名とINCI不一致を報告用に保留／保湿 | 該当なし | メーカーの部位・保湿用途は確認。原料説明の学名（C. citratus）とINCI表示（C. schoenanthus）を同一種と断定できないため種レベル同定のみ保留。名称統合や分離はしない。 [https://www.seims.co.jp/shop/g/g4582692463272/ ; https://www.ichimaru.co.jp/dev/cosmetics/222] | 一致・変更あり |
| レンゲソウエキス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | ASTRAGALUS SINICUS EXTRACT: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/1326/astragalus-sinicus-extract/] | 一致・変更あり |
| ロイシン | 同じURLの用途欄を別の取得経路で照合／整肌・毛髪コンディショニング | 該当なし | 公開ウェブで同じ出典の用途欄を再取得：ANTISTATIC, HAIR CONDITIONING, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/8252/leucine/] | 一致・変更あり |
| ローズヒップ油 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／エモリエント（肌を柔らかく保つ） | 該当なし | ROSA CANINA FRUIT OIL: SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT [https://cosmileeurope.eu/inci/detail/13789/rosa-canina-fruit-oil/] | 一致・変更なし |
| ローズ水 | 出典と修正方針を確認（メモ参照）／着香 | 該当なし | 着香は製品の全成分表示では裏付けられない。COSMILEのダマスクバラ花水の花・水蒸気蒸留・FRAGRANCE欄を確認し、着香を例示した。 [https://www.to-plan.co.jp/product/beauty/lotion.html ; https://cosmileeurope.eu/inci/detail/13810/rosa-damascena-flower-water/] | 一致・変更あり |
| ローマカミツレ花油 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／着香・整肌 | 該当なし | ANTHEMIS NOBILIS FLOWER OIL: FRAGRANCE, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/1068/anthemis-nobilis-flower-oil/] | 一致・変更なし |
| (C9-12)アルカン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／溶剤・エモリエント（肌を柔らかく保つ） | 該当なし | C9-12 ALKANE: SKIN CONDITIONING - EMOLLIENT, SOLVENT [https://cosmileeurope.eu/inci/detail/2333/c9-12-alkane/] | 一致・変更あり |
| (C12-20)アルキルグルコシド | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化・洗浄 | 該当なし | C12-20 ALKYL GLUCOSIDE: SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/2189/c12-20-alkyl-glucoside/] | 一致・変更あり |
| (C13,14)イソパラフィン | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／溶剤・エモリエント（肌を柔らかく保つ） | 該当なし | C13-14 ISOPARAFFIN: SKIN CONDITIONING - EMOLLIENT, SOLVENT [https://cosmileeurope.eu/inci/detail/2193/c13-14-isoparaffin/] | 一致・変更あり |
| (C14-22)アルコール | 出典と修正方針を確認（メモ参照）／乳化用原料の一部 | 該当なし | Seppic MONTANOV LはC14-22アルコールを糖由来アルキルグルコシドと混合したO/W乳化原料。成分単独の保湿効果に拡張していない。 [https://www.seppic.com/sites/seppic/files/2024/04/15/beauty-care-index-2024.pdf ; https://www.seppic.com/en-DE/product/montanov-l] | 一致・変更あり |
| (C20-22)アルコール | 出典と修正方針を確認（メモ参照）／乳化用原料の一部 | 該当なし | SENSANOV WR処方例に当該長鎖アルコールとC20-22リン酸エステルの組成、混合原料の乳化用途。アルコール単独や無関係なMONTANOVの架橋等は説明しない。 [https://www.seppic.com/sites/seppic/files/2024/04/15/beauty-care-index-2024.pdf ; https://www.seppic.com/sites/seppic/files/2017/07/28/form-eu07360-energizing-essence.pdf#page=1] | 一致・変更あり |
| (C20-40)パレス-10 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／乳化・洗浄 | 該当なし | C20-40 PARETH-10: SURFACTANT - CLEANSING, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/2258/c20-40-pareth-10/] | 一致・変更あり |
| (アクリル酸/アクリル酸アルキル(C10-30))コポリマー | 出典と修正方針を確認（メモ参照）／増粘 | 該当なし | structure-major: 架橋型を除外していたが特許の成分(G)に架橋と明記。特許の例と同一のPemulen TR-1/TR-2をメーカー資料で照合し、架橋型の例があると修正。表示名・統合は変更しない。 [https://patents.google.com/patent/JP2016023150A/ja、https://www.lubrizol.com/-/media/Lubrizol/Personal-Care/Documents/Literature/TDS-309_Pemulen-TR1-TR2.pdf#page=2] | 一致・変更あり |
| (エイコサン二酸/テトラデカン二酸)ポリグリセリル-10 | 同一原料または表示群の例示規格の定義・用途を確認／肌の水分蒸発を抑える・髪の感触を整える | 該当行対照済み：CIR表3 PDF p37 Polyglyceryl-10 Eicosanedioate/Tetradecanedioate | structure: グリセリン部分の個数を平均と明示。CIRの製法節にて数字の意味を確認 [https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf] / 二つの脂肪酸の混合物とのエステル。皮膚の閉塞性コンディショニングとヘアコンディショニング。 https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf#page=37 | 一致・変更あり |
| (カプリル酸/カプリン酸)ヤシアルキル | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／エモリエント（肌を柔らかく保つ） | 該当なし | COCO-CAPRYLATE/CAPRATE: SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT [https://cosmileeurope.eu/inci/detail/3639/coco-caprylate-caprate/] | 一致・変更あり |
| (ジメチルアクリルアミド/アクリロイルジメチルタウリンナトリウム)クロスポリマー | 出典と修正方針を確認（メモ参照）／増粘 | 該当なし | JP7076373B2の増粘剤の列挙で同一原料かつSU-GELを確認。その同じ特許で三成分型SEPINOV P88が別原料として並ぶので区別した。数字のない成分名に定型の付加モル数を当てはめない。 [https://patentimages.storage.googleapis.com/d6/88/f2/0b9d3c40a9b294/JP2015120682A.pdf#page=13 ; https://patents.google.com/patent/JP7076373B2/ja] ／生成HTMLで上書きされる配置を解消。注記：名称が似ていても、アクリル酸ナトリウムも構成単位に含む別のクロスポリマーとは区別します。 | 一致・変更あり |
| (スチレン/ビニルピロリドン)コポリマー | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／皮膜形成・不透明化 | 該当なし | STYRENE/VP COPOLYMER: FILM FORMING, OPACIFYING [https://cosmileeurope.eu/inci/detail/15652/styrene-vp-copolymer/] ／注記：COSMILEのSTYRENE/VP COPOLYMERは皮膜形成・不透明化。ポリビニルピロリドンと区別。 | 一致・変更あり |
| (チタン/酸化チタン)焼結物 | 出典と修正方針を確認（メモ参照）／着色 | 該当なし | PMDA p1771の該当規格は加熱による焼結と黒色粉末の記述。特許JP7365193B2の黒色酸化チタン原料成分Aも一致。未処理酸化チタンの白色や紫外線防御を転用しない。 [https://patents.google.com/patent/JP2021063051A/ja ; https://www.pmda.go.jp/files/000240227.pdf#page=1771 ; https://patents.google.com/patent/JP7365193B2/ja] | 一致・変更あり |
| (フッ化/水酸化/酸化)/(マグネシウム/K/ケイ素) | 規格の定義と用途を資料本文で確認／粉体基剤・色調調整 | 該当なし | COSFAのソフトセリサイトT-6原料の表示と人工無機粉体、白色度を高めた規格による感触・色味の調整を確認。天然セリサイトや処理済み混合粉体と同一としない。 [https://www.cosfa.co.jp/business/cosmetics/products/sst6/] | 一致・変更あり |
| (ベヘン酸/エイコサン二酸)グリセリル | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／エモリエント（肌を柔らかく保つ）・乳化 | 該当なし | GLYCERYL BEHENATE/EICOSADIOATE: SKIN CONDITIONING - EMOLLIENT, SURFACTANT - EMULSIFYING [https://cosmileeurope.eu/inci/detail/5974/glyceryl-behenate-eicosadioate/] | 一致・変更あり |
| (マレイン酸/ビニルアルコール)コポリマーナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／皮膜形成・結合 | 該当なし | SODIUM MA/VINYL ALCOHOL COPOLYMER: BINDING, FILM FORMING [https://cosmileeurope.eu/inci/detail/14915/sodium-ma-vinyl-alcohol-copolymer/] | 一致・変更あり |
| (ラウリン酸/ミリスチン酸)トリエタノールアミン | 規格の定義と用途を資料本文で確認／洗浄・起泡 | 該当なし | 外原規p3118はラウリン酸とミリスチン酸の混合脂肪酸のトリエタノールアミン塩。JP2537060B2試験例3で両塩を含む皮膚洗浄料を確認。泡の性能を当該二成分だけに帰属しない。 [https://www.pmda.go.jp/files/000240227.pdf#page=3118 ; https://patents.google.com/patent/JP2537060B2/ja] | 一致・変更あり |
| (乳酸/グリコール酸)コポリマー | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | LACTIC ACID/GLYCOLIC ACID COPOLYMER: SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/7750/lactic-acid-glycolic-acid-copolymer/] | 一致・変更なし |
| 1,2-ヘキサンジオール | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／溶剤・整肌 | 該当なし | 1,2-HEXANEDIOL: FRAGRANCE FUNCTIONAL, SKIN CONDITIONING, SOLVENT [https://cosmileeurope.eu/inci/detail/5/1-2-hexanediol/] | 一致・変更あり |
| 亜硫酸水素ナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／酸化防止 | 該当なし | SODIUM BISULFITE: ANTIOXIDANT, HAIR WAVING OR STRAIGHTENING, PRESERVATIVE, REDUCING [https://cosmileeurope.eu/inci/detail/14570/sodium-bisulfite/] | 一致・変更あり |
| 異性化糖 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／保湿 | 該当なし | SACCHARIDE ISOMERATE: HUMECTANT [https://cosmileeurope.eu/inci/detail/13941/saccharide-isomerate/] | 一致・変更なし |
| 雲母チタン | 規格の定義と用途を資料本文で確認／真珠光沢・色調調整 | 該当なし | 日本化粧品技術者会の同一名の項目本文が雲母の二酸化チタン層と反射・干渉による真珠光沢、色調の調整を記載。 [https://www.sccj-ifscc.com/library/glossary_detail/1197] | 一致・変更あり |
| 液化石油ガス | 規格の定義と用途を資料本文で確認／噴射剤 | 該当なし | EP4331685A1 p6 に一般的なエアゾール化粧料の噴射剤候補としてLPG。単体のイソブタンとは異なる混合ガスの扱いを維持。 [https://patentimages.storage.googleapis.com/e9/dd/54/0b8de2299ab620/EP4331685A1.pdf#page=6] | 一致・変更なし |
| 架橋ポリスチレン | 出典と修正方針を確認（メモ参照）／粉体原料 | 該当なし | source: 特許JP3587759B2は架橋ポリスチレンの比較例を掲載。他の多層粒子の伸びや光学効果を転用せず、粉体としての配合例までに限定。 [https://patents.google.com/patent/JP3587759B2/ja] | 一致・変更あり |
| 架橋型アルキルポリエーテル変性シリコーン | 出典と修正方針を確認（メモ参照）／乳化・油相の増粘 | 該当なし | KSG-310のA成分はPEG-15/LAURYL DIMETHICONE CROSSPOLYMER、B成分は鉱物油。メーカー技術資料で当該系の構造と乳化・油相増粘の用途を確認。 [https://www.silicone.jp/guide/cosme/products/ksg-310/ ; https://patents.google.com/patent/JP2024033067A/ja ; https://www.shinetsusilicone-global.com/products/personalcare/products/silicone_gels.shtml] | 一致・変更あり |
| 架橋型シリコーン・網状型シリコーンブロック共重合体 | 出典と修正方針を確認（メモ参照）／粘度・使用感の調整 | 該当なし | VINYL DIMETHICONE/METHICONE SILSESQUIOXANE CROSSPOLYMER: VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/16873/vinyl-dimethicone-methicone-silsesquioxane-crosspolymer/] / 信越化学KSP-100に旧名と同じ現行INCI、球状ゴム粉体のレジン被覆と潤滑・分散、COSMILEに粘度調整。架橋型メチルポリシロキサン（KSG-16）の表示と混同せず、具体例を追加。 [https://www.silicone.jp/catalog/pdf/pc_j.pdf ; https://cosmileeurope.eu/inci/detail/16873/vinyl-dimethicone-methicone-silsesquioxane-crosspolymer/ ; https://www.silicone.jp/guide/cosme/products/ksp-100/] | 一致・変更あり |
| 架橋型ポリエーテル変性シリコーン混合物 | 出典と修正方針を確認（メモ参照）／乳化・油相の増粘 | 該当なし | 信越化学KSG-210でDIMETHICONE/PEG-10/15 CROSSPOLYMERとジメチコン油の別表示、組合せの乳化・油相増粘用途。 [https://www.silicone.jp/guide/cosme/products/ksg-210/ ; https://www.shinetsusilicone-global.com/guide/cosme/products/ksg-210/] | 一致・変更あり |
| 海塩 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／洗浄補助（スクラブ）・整肌 | 該当なし | SEA SALT: ABRASIVE, FRAGRANCE FUNCTIONAL, HUMECTANT, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/22800/sea-salt/] | 一致・変更あり |
| 海藻エキス(5) | 原料同定・当該用途の出典を確認／保湿 | 該当なし | メーカーの当該部外品表示／スサビノリとポルフィラン／原料保湿用途を照合。外原規番号を他規格に移さない。 [https://www.ichimaru.co.jp/cosmetics/266] | 一致・変更あり |
| 甘草フラボノイド | 規格の定義と用途を資料本文で確認／保湿 | 該当なし | アクセーヌが個別に甘草抽出の保湿成分と明記。グリチルリチン酸・塩や甘草全体に基づく薬理作用を使っていない。 [https://www.acseine.co.jp/shop/g/g4900421003610/] | 一致・変更なし |
| 吸着精製ラノリン | 規格の定義と用途を資料本文で確認／クリームなどの油性基材 | 該当なし | 厚労省PDF p250の羊毛から得た脂肪様物質、活性白土での精製を確認。山桂産業の同一名原料のクリーム・口紅の用途を照合。 [https://www.mhlw.go.jp/file/06-Seisakujouhou-11120000-Iyakushokuhinkyoku/300329yakutenki_1.pdf#page=250 ; https://yamakei.b-smile.jp/item-detail/1634355] | 一致・変更あり |
| 桑黄抽出液 | 規格の定義と用途を資料本文で確認／保湿・整肌 | 該当なし | 三省製薬のリストPDF p2に該当原料の美肌・保湿、公式製品資料にも保湿と明記。承認済み美白有効成分であるかのようには説明しない。 [https://www.sansho-pharma.com/products/materialslist/pdf/sanshopharma_materialslist.pdf#page=2] | 一致・変更あり |
| 軽質イソパラフィン | 出典と修正方針を確認（メモ参照）／油性基剤・溶剤 | 該当なし | KSG-42Aの英語資料のゲル媒体はイソドデカン。同社の日本語原料資料では個別規格の化粧品名イソドデカンに対し外原規「軽質イソパラフィン」。軽質流動イソパラフィンと同一規格としない。 [https://www.silicone.jp/guide/cosme/products/ksg-42a/ ; https://www.shinetsusilicone-global.com/products/personalcare/products/silicone_gels.shtml] | 一致・変更あり |
| 軽質流動イソパラフィン | 根拠を確認（メモ参照）／溶剤・油性基剤 | 該当なし | JP2008184413A ¶0013–0018の油分・メイク洗浄用途および分岐炭化水素の混合物の説明に対応。成分を単一分子としない。 | 一致・変更あり |
| 硬化油 | 出典と修正方針を確認（メモ参照）／エモリエント（肌を柔らかく保つ） | 該当なし | HYDROGENATED VEGETABLE OIL: SKIN CONDITIONING, SKIN CONDITIONING - EMOLLIENT [https://cosmileeurope.eu/inci/detail/6760/hydrogenated-vegetable-oil/] / SOFTISANの国内TDSで154を部外品名「硬化油」、メーカー本体は水添パーム油とエモリエント用途を明記。硬化油全部を水添パーム油と見なさず、他規格との区別は維持。 [https://cosmileeurope.eu/inci/detail/6760/hydrogenated-vegetable-oil/ ; https://www.ioioleo.de/en/personal-care/product/softisan-154/ ; https://tr.organic-materials.com/cms/wp-content/uploads/2020/09/1_TDSC_SOFTISAN_100_142_154_final%E5%92%8C%E6%96%87.pdf#page=5] | 一致・変更あり |
| 紅茶エキス | 出典と修正方針を確認（メモ参照）／保湿 | 該当なし | ティーボーテ公式の紅茶エキスはアッサムのチャ葉エキスの保湿原料例で、製品香の説明とは別。メーカー公式例で確認できた肌用の配合に限定。 [https://www.c-roland.co.jp/products/tea-beaute/] | 一致・変更あり |
| 高融点パラフィン(2) | 出典と修正方針を確認（メモ参照）／油性基剤・硬さ調整 | 該当なし | 厚労省外原規p1228で石油系ワックスの同定は済み。特許はSP-0165を高融点パラフィンとするが（2）の規格まで一致するか及び硬さ調整の用途に限定できるかを次回確認。 / 厚労省外原規p1228の規格の定義を確認。JP6793531B2の原料表示・パラフィンの配合箇所でSP-0165の等級（2）を確認、硬さは整髪料の処方例として扱う。 [https://www.mhlw.go.jp/content/000839905.pdf#page=1228 ; https://patents.google.com/patent/JP2024093109A/ja ; https://patents.google.com/patent/JP6793531B2/ja] | 一致・変更あり |
| 高融点マイクロクリスタリンワックス | 出典と修正方針を確認（メモ参照）／ワックス原料 | 該当なし | PMDA p1193は石油系炭化水素混合物の高融点規格。JP2022110846Aの睫毛用ワックス原料例と増粘剤の記載は別段落。当該規格に粘度調整の役割を断定せず、処方のワックス原料として説明。 [https://www.pmda.go.jp/files/000240227.pdf#page=1193 ; https://patents.google.com/patent/JP2022110846A/ja] | 一致・変更あり |
| 合成ワックス | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／硬さ・粘度調整・結合 | 該当なし | SYNTHETIC WAX: ABRASIVE, BINDING, EMULSION STABILISING, FRAGRANCE FUNCTIONAL, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/15771/synthetic-wax/] | 一致・変更あり |
| 合成金雲母 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／粉体基剤・粘度調整 | 該当なし | SYNTHETIC FLUORPHLOGOPITE: BULKING, VISCOSITY CONTROLLING [https://cosmileeurope.eu/inci/detail/15764/synthetic-fluorphlogopite/] | 一致・変更あり |
| 重質流動イソパラフィン | 出典と修正方針を確認（メモ参照）／油性基剤 | 該当なし | PMDA p1506でイソブテンとn-ブテンの共重合体を水添して得る分岐炭化水素の混合物。JP5855330B2の候補列に一致するが、掲載品全体の感触やつやを単独成分の効果にしない。 [https://www.pmda.go.jp/files/000240227.pdf#page=1506 ; https://patents.google.com/patent/JP5855330B2/ja] | 一致・変更あり |
| 銅クロロフィリンナトリウム | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／着色 | 該当なし | CI 75810: COLORANT, FRAGRANCE FUNCTIONAL [https://cosmileeurope.eu/inci/detail/3285/ci-75810/] | 一致・変更あり |
| 粘度調整剤 | 規格の定義と用途を資料本文で確認／粘度調整 | 該当なし | 日本化粧品技術者会の項目本文に、乳液やリキッドファンデーションを扱いやすい粘度に整え乳化粒子や粉末の分離を防ぐ用途を確認。特定成分でない。 [https://www.sccj-ifscc.com/library/glossary_detail/967] | 一致・変更なし |
| 白金 | INCI・用途欄を照合（含有部位や派生規格はカード内の限定に留意）／整肌 | 該当なし | PLATINUM: ANTIMICROBIAL, ANTIOXIDANT, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/17262/platinum/] | 一致・変更なし |
| 飽和脂肪酸グリセリル | 出典と修正方針を確認（メモ参照）／肌をやわらかく保つ・油分にとろみをつける | 該当なし | 厚労省外原規p2407は複数飽和脂肪酸のモノ、ジ、トリグリセリドの混合物。旧特許で同一規格を確認できず、単一のモノエステルの機能で混合物を説明せず追加根拠を探す。 / 外原規p2407で飽和脂肪酸のモノ・ジ・トリエステル混合物。国内TDS p5でSOFTISAN 100／142の部外品表示、IOIの100の機能欄でエモリエントと増粘を確認。旧WO2018194179A1では同じ混合規格の乳化用途を確認できず差し替えた。 [https://www.mhlw.go.jp/content/000839905.pdf#page=2407 ; https://patents.google.com/patent/WO2018194179A1/ja ; https://www.ioioleo.de/en/personal-care/product/softisan-100/ ; https://tr.organic-materials.com/cms/wp-content/uploads/2020/09/1_TDSC_SOFTISAN_100_142_154_final%E5%92%8C%E6%96%87.pdf#page=5] | 一致・変更あり |
| β-カロチン | 出典と修正方針を確認（メモ参照）／着色 | 該当なし | source: 既存のCOSMILE本文の機能欄は着色を挙げないため、FDAの化粧品着色用途の資料を追加 [https://www.fda.gov/industry/color-additives/summary-color-additives-use-united-states-foods-drugs-cosmetics-and-medical-devices] / BETA-CAROTENE: FRAGRANCE FUNCTIONAL, SKIN CONDITIONING [https://cosmileeurope.eu/inci/detail/1640/beta-carotene/] | 一致・変更あり |

### 検証と再発防止

- `npm run guide:build`、`npm run guide:check`、`npm run ingredients:check`、`npm run search:verify`（396ケース）、`npm test`（187件全合格）、`git diff --check`。実際の生成HTMLを修正前と照合し、変更は対象内476カードだけ。残る483カードおよびカード外HTMLは一致。全959件のIDと順序、旧アンカー881件、成分索引を維持。男女のカタログ原本と検索の既存検証も合格。
- 変更は `data/ingredient-dictionary.mjs`、`dist/ingredients.html`（既存コマンドで生成）、この台帳のみ。既存テスト、生成コマンド、商品データ、UI、成分名の統合・分離・改名、選択肢、アンカー、バージョンに手を加えていない。
- 資料は「一致するINCIまたは国内規格」「同じ行・等級」「本文が裏付ける用途」を別々に記録する。名称から架橋の有無や塩種を推測しない。PDFはページと行を実際に確認し、画像表は表示して読む。
- 用途の証拠と配合表示を別にする。混合原料や完成品の試験はその対象と条件に限り、成分単独の効果としない。根拠のない主張は弱めるか判断保留とする。費用・安全性・承認効能を外挿しない。
- 辞書の宣言だけでなく、男女カタログを合わせた最終辞書と生成カードの本文・注記・出典を確認する。固有注記は最終的に採用される位置に一度だけ置く。既存URLは出典・配合例のどちらかで保持し、同じURLはカード内で1回。根拠の差し替えでは旧URLと理由を台帳に残す。生成後は対象外カード、旧アンカーと索引を差分で照合する。

## 第2回独立監査：個別指摘の是正

- 独立監査の固定版：`d94d3658cdb44f0a917fe8a71ce5a4f02780ca23`。是正開始時の専用ブランチ：`eb0027a52a7240d9470c325246a8e53b05eb7fea`。main：`54c0e5da1fd868cda3afd58f15c567b4969af75a`。
- 入力は `ingredient-audit-round02.md` 第7版。60成分のうち指摘あり16（重大1・軽微15）。第1回水平展開で指摘を解消済み6、今回是正10（うち前回一部対応4）。以下の変更10件はすべて独立監査済み120成分の差分監査対象。前回処置は今回の変更件数に含めない。

| 台帳番号・成分 | 現行確認と対応 | 根拠・差分 |
|---|---|---|
| 8 アケビ茎エキス | 一部対応済み→今回ラベルを是正 | 日油の化粧品INCIはミツバアケビの茎。JP2003300818A 段落0022〜0023はアケビの茎を使う保湿用の組み合わせ。種を区別した現行注記は維持。 |
| 11 アスタキサンチンH | 今回是正 | 分類資料の旧PDF `https://www.nibn.go.jp/eiken/info/pdf/k026.pdf` を PubChem CID 5281224 に交換。コーセー資料の保湿用混合物と薬用有効成分の区別は維持。 |
| 13 アスパラゴプシスアルマタエキス | 前回解消済み、今回変更なし | CIR表1の対象行と加水分解物の別行を照合。最終注記に両者の区別が表示され、「付加モル数」は出ない。 |
| 16 アセチルヘキサペプチド-8 | 今回是正 | 旧 `Argireline-YOUth_E_23A.pdf` は検索本文があっても直接GETで /404 に転送。Lubrizol現行一覧のArgireline AmplifiedのINCIと用途に差し替え。原料試験の但し書きを維持。 |
| 30 アルキル(C20-22)リン酸 | 一部対応済み→今回ラベル・配布先を是正 | 旧 `beauty-care-index-2024.pdf` と補足処方 `form-eu07360-energizing-essence.pdf` は404。SENSANOV WRの同一組成（カネダ）とSeppic提供の機能欄へ変更。MONTANOV Lは対象外。乳化は混合原料の用途。 |
| 31 アルキルグリコシド | 一部対応済み→今回リンクを是正 | 花王の洗浄用途は維持。旧 `beauty-care-index-2024.pdf#page=23` と旧処方冊子の代わりに、成分・水中油型乳化が明記されたSeppic MONTANOV L製品ページへ。旧23頁の正否は未確認のまま、現行説明には不要。 |
| 34 アルテア根エキス | 今回是正 | アキュライズの成分一覧は検索収録には該当行があるが直接GET 503。Lipoid Kosmetikの同一INCI・根・保湿向け規格例に差し替え、製品一般の実証と混同しない説明に変更。COSMILEの整肌用途は維持。 |
| 43 イソステアリン酸イソステアリル | 前回解消済み、今回変更なし | CIR表5 PDF 48頁 Isostearyl Isostearate。 |
| 44 イソステアリン酸イソセチル | 前回解消済み、今回変更なし | CIR表5 PDF 47頁 Isocetyl Isostearate。 |
| 46 イソステアリン酸ヘキシルデシル | 前回解消済み、今回変更なし | CIR表5 PDF 46頁 Hexyldecyl Isostearate。 |
| 50 イソステアリン酸ポリグリセリル | 前回解消済み、今回変更なし | CIR表3の2行、最終注記の-2と-10、両方の商品例が維持されている。 |
| 52 イソノナン酸イソトリデシル | 前回解消済み、今回変更なし | CIR表5 PDF 48頁 Isotridecyl Isononanoate。 |
| 62 イリス根エキス | **重大・今回是正** | 厚労省『医薬部外品原料規格2021』PDF 579頁の現物でシロバナイリスの根茎を確認。部外品規格に限定して根茎を説明し、個々の化粧品の抽出部位は断定しない。オルビスPDF 2頁の保湿・整肌配合例を維持。 |
| 74 N-ラウロイル-L-グルタミン酸ジ(コレステリル・ベヘニル・オクチルドデシル) | 一部対応済み→今回化学形を是正 | 味の素ELDEW比較表1頁のCL-301行と表示名称552627の定義に限定。「ジ」は二か所の酸部分のエステル化。資料表紙の別原料APS-307の分子図・リップ用途は借用しない。 |
| 77 塩化カリウム | 今回是正 | PubChem CID 4873で組成確認。金属元素とイオンを混在させず、水中の両イオンを明記。COSMILEの粘度調整を維持。 |
| 78 塩化亜鉛 | 今回是正 | PubChem CID 5727で組成確認。化学形は亜鉛の無機塩とし、溶液中の存在形を一律に断定しない。COSMILEの収れんを維持。 |

表番号・注記上書き・汎用注記は第1回と同種で6件とも前回解消。出典範囲・化学形・閲覧性も同種だが、前回は関連資料が一つでも補えれば、残存URLの直接遷移、ラベルが指す原料、元素とイオンの記述まで独立した確認項目にしなかった。イリスは一般的な同定不足と同根だが、表示名の器官を原料規格と取り違えた具体例は第2回で新たに判明。植物の名前・器官と出典の種・器官・規格区分を独立に対応させる。化学形は個別行・化学形・混合物かどうかまで、リンクは本文を返すかと根拠の所在を別々に判定する。

是正のみの生成結果：差分は上の10カードのみ。対象643の有効な用途・本文・注記と生成HTMLが一致。guide:build、guide:check、ingredients:check、search:verify（396件）、npm test（187件）、git diff --check 合格。

## 第2回独立監査：643成分への水平展開

- 2026-12-05（JST）。開始：`eb0027a52a7240d9470c325246a8e53b05eb7fea`。個別是正コミット：`efbefcfb9ecc91b25308d52d4b10491017cb5986`。水平展開の完了版はこの節を含むコミット（最終ハッシュは公開結果で通知）。独立監査固定版 d94d3658 は不変。
- 原対象643件を母集団として、独立監査120件と前回の候補別記録を出発点に、有効な辞書と生成HTMLを全件対照。前回の出典確認を再利用した行と新規に根拠を確認した行を区別し、アクセス不能または同定不能を合格にしない。
- 第2回の16指摘は、前回解消6（表4・注記2）、今回是正10。うち前回一部対応4。水平展開では90カード（用途・本文・注記の変更21、同じ配合例URLの重複解消44カード／69組、各分類は重複あり）。
- Work差分対象：個別是正10件に加え、水平展開で第1回の54件・第2回の0件に変更（個別是正と水平展開の重複は0件）。表の「第1回／第2回」を参照。独立監査未実施分の変更は36件。

### 類型ごとの点検範囲と結果

母数の643件は各類型の一次スクリーニング。候補件数は調査・目視の優先範囲で、出典未確認の項目を確認済みに数えない。発見数と修正数は個別是正10件を除く。保留は特定の主張・参照についてのものも含み、その他の用途まで未確認であるとは限らない。複数類型にまたがるカードはそれぞれに数える。

| 類型 | 確認した範囲 | 今回の発見・修正 | 保留 |
|---|---|---|---|
| 植物部位・由来・規格差 | 643成分、植物・発酵等203候補、器官の明示114候補、日欧規格・薬用表示61候補。正式表示とメーカー品の規格行を別に照合 | 7成分に記述修正 | ディオスコレアの地下部の同定1、既存のレモングラス学名1。用途とは分ける |
| 化学構造と化学形、類似原料の参照 | 643成分、構造・化学形の語を持つ254候補 | 化学形・同定4成分を修正。塩／イオンとジエステルの定義を確認 | 既存の成分同定保留（下記）。名称の統合・分離は対象外 |
| 出典の適用範囲、用途の外挿 | 643成分、配合例・原料規格などの表示500候補 | 用途・参照範囲6成分を修正、GWISの等級別用途1、根拠ラベルのみの変更は下表のとおり | 用途の保留3成分を維持（下記） |
| 表・ページ・行 | 643成分、明示された参照位置173件（153成分）。同一規格・同一行を照合し冊子頁とPDF頁を区別 | 典拠位置・閲覧性で39成分、GWISとクロスポリマーの頁表記2成分を修正（同じ旧PDFを複数成分が引用するため成分単位） | 取得障害で現行閲覧性を確認できなかった位置は下表に区別 |
| URLの閲覧性・重複 | 643成分、配合例を除いて元URL683件、配合例の重複は全HTMLを比較 | 旧根拠URLの差し替え・削除が57成分。配合例の重複69組を修正 | 到達性は下記集計。出典が配合例だけになる用途保留2カードでは同じ商品URLを各2回表示する既存仕様を維持 |
| 個別・汎用注記 | 643成分の宣言・展開後・HTMLを比較 | 個別注記の意図しない消失0件。汎用注記25成分のうち3成分を固有注記へ | 規格の根拠がない追記は行わず、22成分は従来の範囲の注記を維持 |

### 見落とした原因と次回の手順

- 第1回と同型：表番号・上書きによる注記消失・URL重複。前回で解消した6件は再修正せず、今回のスクリーニングの対照例とした。前回の重複除去は主に残り583件だったため、最初の60件にも同じ重複が残っていた。
- 第1回で検出できなかった同型：URLを1本補った時点で旧リンクを再検査しなかった、原料資料の見出しと実際の規格行を独立に確認しなかった、塩の金属元素と水中のイオンを一括で扱った。次回は残存URLすべての最終到達先を確認し、同一INCI／規格、根拠の該当行、本文の確かめられる範囲を別欄に記録する。
- 第2回で新たに具体化した型：表示名の「根」を植物学上の根と読んだ器官の誤認、化粧品INCIと国内医薬部外品規格の混同、実際の登録表示に合わない定型注記。表示名だけでは判定せず、地下部は根・根茎、実は果肉・果皮・種子を分け、出典の原料規格名・学名・器官を照合する。成分単独・混合原料・完成品と、原料の特性・一般配合目的・臨床結果は別扱いとする。
- 表は版・PDF頁・冊子頁・当該行まで記録。画像しかない表は表示して照合する。HTTP 200は本文確認の代用にしない。前回の本文の保存や代替資料がある場合も「現行URLで本文取得」と区別する。
- コミット前に最終辞書とHTMLを全数比較し、対象外カード・旧アンカー・索引の不変、個別注記の維持、出典の差分、男女双方の検索経路を確認。独立監査済みのカードは次回の差分監査用に抽出する。

### 全変更カードと根拠の差分

| 成分 | Work既監査 | 変更した箇所 | 変更理由 | 旧出典・ラベル | 新出典・ラベル |
|---|---|---|---|---|---|
| アーモンド油 | 第1回 | 出典・配合例の表示 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 配合例の同一URL 1組を1回だけ表示。URL自体は維持。 | [植物油の由来と化粧品用途（CIR評価報告・表1およびUse）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569)<br>[配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/khg/nivea/4901301043764/) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| アクアフィルスドロミエエキス液 | 第1回 | 出典・配合例の表示 | 配合例の同一URL 1組を1回だけ表示。URL自体は維持。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/G21701.html) | なし |
| アクリル酸・メタクリル酸アルキル共重合体 | 第1回 | 出典・配合例の表示 | 配合例の同一URL 1組を1回だけ表示。URL自体は維持。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/kbb/curel/4901301264350/) | なし |
| アクリレーツクロスポリマー-2-ナトリウム | 第1回 | 出典 | CIR報告本文の表1・PDF32にある Sodium Acrylates Crosspolymer-2 の定義と用途。 | [定義と吸収用途（CIR評価報告・表1：Sodium Acrylates Crosspolymer-2）](https://journals.sagepub.com/doi/full/10.1177/1091581817707927) | [CIR：定義と吸収用途（表1・PDF 32ページ：Sodium Acrylates Crosspolymer-2）](https://www.cir-safety.org/sites/default/files/crossl092011final_for%20posting.pdf#page=32) |
| アスパラギン酸 | 第1回 | 出典・配合例の表示 | CIRアミノ酸表2の個別行とUseを確認し、本文PDFに変更。 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 | [アミノ酸の性質と化粧品用途（CIR評価報告・表2およびUse）](https://journals.sagepub.com/doi/10.1177/1091581813507090)<br>[配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/H90502.html)<br>[配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/J07402.html) | [CIR：アミノ酸の定義（表2・PDF 8ページ：Aspartic Acid）と用途（Use）](https://cir-safety.org/sites/default/files/amacid092012rep.pdf) |
| アラニン | 第1回 | 出典・配合例の表示 | CIRアミノ酸表2の個別行とUseを確認し、本文PDFに変更。 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 | [アミノ酸の性質と化粧品用途（CIR評価報告・表2およびUse）](https://journals.sagepub.com/doi/10.1177/1091581813507090)<br>[配合成分の表示を確認する](https://online.daiichisankyo-hc.co.jp/shop/g/g670236/)<br>[配合成分の表示を確認する](https://online.daiichisankyo-hc.co.jp/shop/g/g670335/) | [CIR：アミノ酸の定義（表2・PDF 8ページ：Alanine）と用途（Use）](https://cir-safety.org/sites/default/files/amacid092012rep.pdf) |
| アラビアゴム | 第1回 | 出典・配合例の表示 | 旧Seppic冊子・処方の失効を現行の各原料の製品資料に差し替え。混合原料の用途を単独成分の効果としない。 配合例の同一URL 1組を1回だけ表示。URL自体は維持。 | [化粧品用の増粘・安定化原料（Seppic SOLAGUM AX）](https://www.seppic.com/sites/seppic/files/2023/07/11/2023%20Index%20-%20Seiwa%20_compressed.pdf#page=18)<br>[配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/H77201.html) | [Seppic：SOLAGUM AX の構成と増粘・安定化用途](https://www.seppic.com/en-DE/product/solagum-ax) |
| アルガンオイル | 第1回 | 出典・配合例の表示 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 配合例の同一URL 1組を1回だけ表示。URL自体は維持。 | [植物油の由来と化粧品用途（CIR評価報告・表1およびUse）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569)<br>[配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/khg/nivea/4901301388902/) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| アンズ核油 | 第1回 | 出典・配合例の表示 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 配合例の同一URL 1組を1回だけ表示。URL自体は維持。 | [植物油の由来と化粧品用途（CIR評価報告・表1およびUse）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569)<br>[配合成分の表示を確認する](https://sekkisei.jp/site/blue/g/gMECA/) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| イソプロパノール | 第1回 | 出典・配合例の表示 | 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/kbb/curel/4901301236203/)<br>[配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/kbb/curel/4901301463937/) | なし |
| イソペンタン | 第1回 | 出典・配合例の表示 | 配合例の同一URL 1組を1回だけ表示。URL自体は維持。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/783401.html) | なし |
| イソロイシン | 第1回 | 出典・配合例の表示 | CIRアミノ酸表2の個別行とUseを確認し、本文PDFに変更。 配合例の同一URL 1組を1回だけ表示。URL自体は維持。 | [アミノ酸の性質と化粧品用途（CIR評価報告・表2およびUse）](https://journals.sagepub.com/doi/10.1177/1091581813507090)<br>[配合成分の表示を確認する](https://online.daiichisankyo-hc.co.jp/shop/g/g670465/) | [CIR：アミノ酸の定義（表2・PDF 11ページ：Isoleucine）と用途（Use）](https://cir-safety.org/sites/default/files/amacid092012rep.pdf) |
| エゴマ油 | 第1回 | 出典・配合例の表示 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 | [植物油の由来と化粧品での用途（CIR評価報告、表1・Use）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569)<br>[配合成分の表示を確認する](https://sekkisei.jp/site/clearwellness/g/gMTBL/)<br>[配合成分の表示を確認する](https://sekkisei.jp/site/clearwellness/g/gMTBM/) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| エチルパラベン | 第1回 | 出典・配合例の表示 | 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/050601.html?sweb_shohin_cd=4901872241248)<br>[配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/124401.html) | なし |
| オオアザミ種子油 | 第1回 | 出典・配合例の表示 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 | [植物油の由来と化粧品での用途（CIR評価報告、表1・Use）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569)<br>[配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/H77302.html)<br>[配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/H77402.html) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| オクチルドデカノール | 第1回 | 出典・配合例の表示 | 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/khg/nivea/4901301008497/)<br>[配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/khg/nivea/4901301388902/) | なし |
| カニナバラ果実油 | 第1回 | 出典 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 | [植物油の由来と化粧品での用途（CIR評価報告、表1・Use）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| カノラ油 | 第1回 | 出典・配合例の表示 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 配合例の同一URL 1組を1回だけ表示。URL自体は維持。 | [植物油の由来と化粧品での用途（CIR評価報告、表1・Use）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569)<br>[配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/khg/nivea/4901301043764/) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| カラギーナン | 第1回 | 出典・配合例の表示 | 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/kbb/suisai/4973167030141/)<br>[配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/kbb/suisai/4973167823859/) | なし |
| グリシン | 第1回 | 出典・配合例の表示 | CIRアミノ酸表2の個別行とUseを確認し、本文PDFに変更。 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 | [アミノ酸の性質と化粧品用途（CIR評価報告・表2およびUse）](https://journals.sagepub.com/doi/10.1177/1091581813507090)<br>[配合成分の表示を確認する](https://online.daiichisankyo-hc.co.jp/shop/g/g670236/)<br>[配合成分の表示を確認する](https://online.daiichisankyo-hc.co.jp/shop/g/g670335/) | [CIR：アミノ酸の定義（表2・PDF 10ページ：Glycine）と用途（Use）](https://cir-safety.org/sites/default/files/amacid092012rep.pdf) |
| コーン油 | 第1回 | 出典・配合例の表示 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 | [植物油の由来と化粧品用途（CIR評価報告・表1およびUse）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569)<br>[配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/H15901.html?sweb_shohin_cd=4909978198237)<br>[配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/H15901.html?sweb_shohin_cd=4909978198992) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| コムギ胚芽油 | 第1回 | 出典・配合例の表示 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 配合例の同一URL 1組を1回だけ表示。URL自体は維持。 | [植物油の由来と化粧品用途（CIR評価報告・表1およびUse）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569)<br>[配合成分の表示を確認する](https://sekkisei.jp/site/blue/g/gMEEM/) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| ザクロ種子油 | 第1回 | 出典 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 | [植物油の由来と化粧品用途（CIR評価報告・表1およびUse）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| サチャインチ油 | 第1回 | 出典 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 | [植物油の由来と化粧品用途（CIR評価報告・表1およびUse）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| シア脂油 | 第1回 | 出典 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 別のCIR確定評価の表1・PDF11でシア脂の液状分画と用途を確認。 | [シア脂油の定義と用途（CIR・シア由来原料評価報告、表1：Butyrospermum Parkii (Shea) Oil）](https://doi.org/10.1177/10915818231224230)<br>[植物油の由来と化粧品での用途（CIR評価報告、表1・Use）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf)<br>[CIR：シア脂の液状分画と用途（確定評価・表1、PDF 11ページ）](https://www.cir-safety.org/sites/default/files/shea092017final.pdf#page=11) |
| ジメチコンクロスポリマー | 第1回 | 出典・配合例の表示 | 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/kbb/curel/4901301334534/)<br>[配合成分の表示を確認する](https://www.kobayashi.co.jp/seihin/kmn_rcjc/) | なし |
| 水添パーム核油 | 第1回 | 出典・配合例の表示 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 配合例の同一URL 1組を1回だけ表示。URL自体は維持。 | [植物油の由来と化粧品での用途（CIR評価報告、表1・Use）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569)<br>[配合成分の表示を確認する](https://online.daiichisankyo-hc.co.jp/shop/g/g670465/) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| 水添パーム油 | 第1回 | 出典・配合例の表示 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 配合例の同一URL 1組を1回だけ表示。URL自体は維持。 | [植物油の由来と化粧品での用途（CIR評価報告、表1・Use）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569)<br>[配合成分の表示を確認する](https://online.daiichisankyo-hc.co.jp/shop/g/g670465/) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| 水添ヤシ油 | 第1回 | 出典・配合例の表示 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 | [植物油の由来と化粧品での用途（CIR評価報告、表1・Use）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569)<br>[配合成分の表示を確認する](https://online.daiichisankyo-hc.co.jp/shop/g/g670465/)<br>[配合成分の表示を確認する](https://sekkisei.jp/site/blue/g/gMTEA/) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| 水添野菜油 | 第1回 | 出典・配合例の表示 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 | [植物油の由来と化粧品での用途（CIR評価報告、表1・Use）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569)<br>[配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/050701.html?sweb_shohin_cd=4901872241347)<br>[配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/H64001.html) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| ステアリルアルコール | 第1回 | 出典・配合例の表示 | 配合例の同一URL 1組を1回だけ表示。URL自体は維持。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/kbb/curel/4901301236173/) | なし |
| セテアリルアルコール | 第1回 | 出典・配合例の表示 | 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/kbb/dew/4973167022726/)<br>[配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/khg/nivea/4901301043764/) | なし |
| チャ種子油 | 第1回 | 出典・配合例の表示 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 配合例の同一URL 1組を1回だけ表示。URL自体は維持。 | [植物油の由来と化粧品での用途（CIR評価報告、表1・Use）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569)<br>[配合成分の表示を確認する](https://sekkisei.jp/site/blue/g/gMECA/) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| ツバキ種子油 | 第1回 | 出典 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 | [植物油の由来と化粧品での用途（CIR評価報告、表1・Use）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| トレオニン | 第1回 | 出典・配合例の表示 | CIRアミノ酸表2の個別行とUseを確認し、本文PDFに変更。 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 | [アミノ酸の性質と化粧品用途（CIR評価報告・表2およびUse）](https://journals.sagepub.com/doi/10.1177/1091581813507090)<br>[配合成分の表示を確認する](https://online.daiichisankyo-hc.co.jp/shop/g/g670236/)<br>[配合成分の表示を確認する](https://online.daiichisankyo-hc.co.jp/shop/g/g670335/) | [CIR：アミノ酸の定義（表2・PDF 12ページ：Threonine）と用途（Use）](https://cir-safety.org/sites/default/files/amacid092012rep.pdf) |
| パーム核油 | 第1回 | 出典・配合例の表示 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 | [植物油の由来と化粧品での用途（CIR評価報告、表1・Use）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569)<br>[配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/H16301.html?sweb_shohin_cd=4909978199302)<br>[配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/H16301.html?sweb_shohin_cd=4909978199470) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| パーム油 | 第1回 | 出典・配合例の表示 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 | [植物油の由来と化粧品での用途（CIR評価報告、表1・Use）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569)<br>[配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/H16301.html?sweb_shohin_cd=4909978199302)<br>[配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/H16301.html?sweb_shohin_cd=4909978199470) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| パラベン | 第1回 | 出典・配合例の表示 | 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/kbb/curel/4901301264336/)<br>[配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/kbb/curel/4901301269348/) | なし |
| フェニルアラニン | 第1回 | 出典・配合例の表示 | CIRアミノ酸表2の個別行とUseを確認し、本文PDFに変更。 配合例の同一URL 1組を1回だけ表示。URL自体は維持。 | [アミノ酸の性質と化粧品用途（CIR評価報告・表2およびUse）](https://journals.sagepub.com/doi/10.1177/1091581813507090)<br>[配合成分の表示を確認する](https://online.daiichisankyo-hc.co.jp/shop/g/g670465/) | [CIR：アミノ酸の定義（表2・PDF 12ページ：Phenylalanine）と用途（Use）](https://cir-safety.org/sites/default/files/amacid092012rep.pdf) |
| ブチルパラベン | 第1回 | 出典・配合例の表示 | 配合例の同一URL 1組を1回だけ表示。URL自体は維持。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [配合成分の表示を確認する](https://www.kobayashi.co.jp/seihin/mj_em/) | なし |
| ブドウ種子油 | 第1回 | 出典 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 | [植物油の由来と化粧品用途（CIR評価報告・表1およびUse）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| プロピルパラベン | 第1回 | 出典・配合例の表示 | 配合例の同一URL 1組を1回だけ表示。URL自体は維持。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [配合成分の表示を確認する](https://www.kobayashi.co.jp/seihin/kmn_c/) | なし |
| ポリアクリルアミド | 第1回 | 出典・配合例の表示 | 旧Seppic冊子・処方の失効を現行の各原料の製品資料に差し替え。混合原料の用途を単独成分の効果としない。 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 | [配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/kbb/dew/4973167383452/)<br>[配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/kbb/dew/4973167383476/)<br>[化粧品用増粘原料の組成と用途（Seppic原料資料）](https://www.seppic.com/sites/seppic/files/2020/03/17/2020-seppic_index-beauty-care.pdf.pdf#page=25) | [Seppic：SEPIGEL 305 の構成と増粘用途](https://www.seppic.com/pt-BR/product/sepigel-305) |
| ポリアクリル酸ナトリウム | 第1回 | 出典・配合例の表示 | 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/H75102.html?sweb_shohin_cd=4909978227227)<br>[配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/H89902.html?sweb_shohin_cd=4909978229566) | なし |
| ポリアクリレート-13 | 第1回 | 出典・配合例の表示 | 旧Seppic冊子・処方の失効を現行の各原料の製品資料に差し替え。混合原料の用途を単独成分の効果としない。 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 | [配合原料の中身と質感の調整例（Seppic原料資料）](https://www.seppic.com/sites/seppic/files/2020/03/17/2020-seppic_index-beauty-care.pdf.pdf#page=25)<br>[配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/807201.html)<br>[配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/893701.html) | [Seppic：SEPIPLUS 400 の構成と質感の調整用途](https://www.seppic.com/en-IT/product/sepiplus-400) |
| ミリスチルアルコール | 第1回 | 出典・配合例の表示 | 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/kbb/sofina-ip/4901301463968/)<br>[配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/khg/nivea/4901301043764/) | なし |
| メチルパラベン | 第1回 | 出典・配合例の表示 | 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/kbb/sofina-ip/4901301422750/)<br>[配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/khg/biore/4901301287656/) | なし |
| メドウフォーム油 | 第1回 | 出典 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 | [植物油の由来と化粧品用途（CIR評価報告・表1およびUse）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| (アクリルアミド/アクリロイルジメチルタウリンナトリウム)コポリマー | 第1回 | 出典 | 旧Seppic冊子・処方の失効を現行の各原料の製品資料に差し替え。混合原料の用途を単独成分の効果としない。 | [化粧品用増粘原料の組成と用途（Seppic原料資料）](https://www.seppic.com/sites/seppic/files/2020/03/17/2020-seppic_index-beauty-care.pdf.pdf#page=25) | [Seppic：SIMULGEL 600 の構成と用途](https://www.seppic.com/en-IN/product/simulgel-600) |
| (アクリル酸ヒドロキシエチル/アクリロイルジメチルタウリンナトリウム)コポリマー | 第1回 | 出典・配合例の表示 | 旧Seppic冊子・処方の失効を現行の各原料の製品資料に差し替え。混合原料の用途を単独成分の効果としない。 配合例の同一URL 1組を1回だけ表示。URL自体は維持。 | [配合成分の表示を確認する](https://online.daiichisankyo-hc.co.jp/shop/g/g670465/)<br>[同じINCIの粉末・混合原料と用途（Seppic原料資料）](https://www.seppic.com/sites/seppic/files/2020/03/17/2020-seppic_index-beauty-care.pdf.pdf#page=25) | [Seppic：同じINCIの粉末原料 SEPINOV EMT 10](https://www.seppic.com/en-DE/product/sepinov-emt10)<br>[Seppic：同じINCIを含む液状混合原料 SIMULGEL FL](https://www.seppic.com/en-US/product/simulgel-fl) |
| (アクリレーツ/アクリル酸アルキル(C10-30))クロスポリマー | 第1回 | 出典・配合例の表示 | 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/kbb/sofina-ip/4901301412829/)<br>[配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/khg/biore/4901301463890/) | なし |
| (アクリロイルジメチルタウリンアンモニウム/メタクリル酸ベヘネス-25)クロスポリマー | 第1回 | 出典・配合例の表示 | 配合例の同一URL 1組を1回だけ表示。URL自体は維持。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [配合成分の表示を確認する](https://www.shiseido.co.jp/sw/onlinestore/products/E50802.html) | なし |
| (ジメチコン/ビニルジメチコン)クロスポリマー | 第1回 | 出典・配合例の表示 | 配合例の同一URL 2組を1回だけ表示。URL自体は維持。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/kbb/dew/4973167323939/)<br>[配合成分の表示を確認する](https://www.kao-kirei.com/ja/item/kbb/dew/4973167550601/) | なし |
| 月見草油 | 第1回 | 出典 | CIR植物油の原報と同じDOIの公開本文PDFに変更。該当種名とUseを確認。 | [植物油の由来と化粧品での用途（CIR評価報告、表1・Use）](https://journals.sagepub.com/doi/full/10.1177/1091581817740569) | [CIR：植物油の由来・化粧品用途（査読済み本文PDF、表1・Use）](https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf) |
| オクラ果実エキス | 未監査 | 本文・出典 | 旧シントー配布先の代わりに一丸ファルコスの果実・保湿の資料。多糖類の寄与をこの出典だけでは断定しない。 | [シントー化学：オクラ果実と保湿用原料](https://www.shinto-c.com/botanicalmaterial/) | [一丸ファルコス：オクラ果実から得る保湿用原料の例](https://www.ichimaru.co.jp/cosmetics/44) |
| オリーブ油脂肪酸ソルビタン | 未監査 | 用途・本文・出典 | CIR・COSMILEの同一INCIは乳化を支持。根拠のない肌をやわらかくするとの記載を外した。 取得しやすいCIR確定評価PDFの表1の当該行へ。査読版は維持。 | [CIR：ソルビタン脂肪酸エステルの定義・化粧品用途（表1）](https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6) | [CIR：同一成分の定義と乳化用途（表1・PDF 13ページ）](https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=13) |
| オリザノール | 未監査 | 出典 | オリザ油化の現行原料規格書で組成を確認。化粧品用途はCOSMILE、食品の効果を転用しない。 | [オリザ油化：γ-オリザノール技術資料（成分組成）](https://www.oryza.co.jp/pdf/japanese/gamma-oryzanolj%203.0.pdf) | [オリザ油化：γ-オリザノールの組成（原料規格書）](https://oryza.co.jp/wp-content/uploads/2024/04/438ce75a35fafeb7f3790561bd4f50ba.pdf) |
| カンゾウ抽出末 | 未監査 | 本文・出典 | JCIA No.613の根および根茎からの水抽出。隣の抽出液No.612と異なる。 メーカーが明記した医薬部外品の湿潤用途に限定。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | なし | [日本化粧品工業会：医薬部外品の規格の定義（PDF 26ページ・連番613）](https://www.jcia.org/user/common/download/business/ingredients/qdlnl.pdf#page=26) |
| グルコシルルチン | 未監査 | 本文・出典 | 製剤の酸化防止の組み合わせに用途を限定。PubChemは構造確認のみ。 旧東洋精糖リンクに代えPubChemの同一成分と韓国公開特許を分ける。 | [東洋精糖：αGルチンPS-C（構造・機能）](https://www.toyosugar.co.jp/functional_ingredients/item/cosmetic/rutin/) | [韓国特許：グルコシルルチンを含む酸化防止用の組み合わせ](https://patents.google.com/patent/KR102301123B1/en)<br>[PubChem：α-グルコシルルチンの構造（CID 5489459）](https://pubchem.ncbi.nlm.nih.gov/compound/5489459) |
| ゲンチアナエキス | 未監査 | 本文・注記・出典 | JCIA No.776の根と根茎を、化粧品の根抽出物と区別。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | なし | [日本化粧品工業会：医薬部外品表示名「ゲンチアナエキス」（PDF 32ページ、No.776）](https://www.jcia.org/user/common/download/business/ingredients/drugexplain/qdlnl.pdf#page=32) |
| サイコエキスBS | 未監査 | 用途・本文・注記・出典 | メーカーが示すサイコエキスとグリセリンの組み合わせに限定。BS単独の用途や別規格との一致を断定しない。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [資生堂：サイコエキスGLの配合目的とサイコエキスBSの表示](https://www.shiseido.co.jp/dprogram/product/lotion_emulsion/vitalizing_clear_lotion/) | [資生堂：サイコエキスとグリセリンの保湿配合例（注1）・成分欄のBS表示](https://www.shiseido.co.jp/dprogram/product/lotion_emulsion/vitalizing_clear_lotion/) |
| ジステアリン酸ソルビタン | 未監査 | 出典 | 取得しやすいCIR確定評価PDFの表1の当該行へ。査読版は維持。 | [CIR：ソルビタン脂肪酸エステルの定義・化粧品用途（表1）](https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6) | [CIR：同一成分の定義と乳化用途（表1・PDF 12ページ）](https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=12) |
| シソ葉エキス | 未監査 | 本文・注記・出典 | 外原規1464頁の葉と枝先を化粧品の葉と区別。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | なし | [厚生労働省：医薬部外品「シソエキス（1）」の原料部位（PDF 1464ページ）](https://www.mhlw.go.jp/content/000839905.pdf#page=1464) |
| 水添ヒマシ油 | 未監査 | 用途・本文・出典 | 使用報告と用途の個別資料を分離。ヒマシ油は整肌、水添品は増粘・感触、根拠のない水分蒸発の具体的説明を削除。 同じ査読済み報告の本文表示ページへ変更。 | [CIR：ヒマシ油、水添ヒマシ油の化粧品用途](https://journals.sagepub.com/doi/pdf/10.1080/10915810701663150#page=6) | [COSMILE Europe：水添ヒマシ油の定義・粘度調整・エモリエント用途](https://cosmileeurope.eu/inci/detail/6589/hydrogenated-castor-oil/)<br>[CIR：ヒマシの種子由来の油と水添油の化粧品使用報告](https://journals.sagepub.com/doi/abs/10.1080/10915810701663150)<br>[Kahl：水添ヒマシ油の固形規格と油の増粘用途（KAHLWAX 2178）](https://pub-mediabox-storage.rxweb-prd.com/exhibitor/document/exh-bdc82576-1b77-405b-95be-b6e9ea936910/0ca993cc-11d9-46b7-95ff-93ff012bfb5a.pdf#page=10) |
| セスキイソステアリン酸ソルビタン | 未監査 | 出典 | 取得しやすいCIR確定評価PDFの表1の当該行へ。査読版は維持。 | [CIR：ソルビタン脂肪酸エステルの定義・化粧品用途（表1）](https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6) | [CIR：同一成分の定義と乳化用途（表1・PDF 11ページ）](https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=11) |
| セスキオレイン酸ソルビタン | 未監査 | 出典 | 取得しやすいCIR確定評価PDFの表1の当該行へ。査読版は維持。 | [CIR：ソルビタン脂肪酸エステルの定義・化粧品用途（表1）](https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6) | [CIR：同一成分の定義と乳化用途（表1・PDF 11ページ）](https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=11) |
| センキュウエキス | 未監査 | 本文・注記・出典 | JCIAの同名の部外品原料は根茎。化粧品原料のINCI表記ROOTから外原規の器官を導かない。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | なし | [日本化粧品工業会：医薬部外品表示名「センキュウエキス」（PDF 51ページ、No.1300）](https://www.jcia.org/user/common/download/business/ingredients/drugexplain/qdlnl.pdf#page=51) |
| ディオスコレアパンタイカ根エキス | 未監査 | 本文・注記・出典 | 原料メーカーの化粧品・薬用表示欄を確認。由来植物と用途を維持し、実際の抽出部位が根か根茎か保留。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | なし | [三省製薬：黄山薬抽出液の化粧品・医薬部外品の表示欄](https://www.sansho-pharma.com/products/materialslist/pdf/sanshopharma_materialslist.pdf#page=15) |
| トリイソステアリン酸ポリオキシエチレングリセリル | 未監査 | 本文・出典 | 画像PDFで誌面27–28/PDF18を確認、重複リンクを整理。-20は洗浄油の乳化、別等級の油性基剤・可溶化と区別。 | [日本エマルジョン：EMALEX GWIS-300系（カタログ18頁）](https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf)<br>[日本エマルジョン：GWIS-300系の種類別の使い方](https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=18) | [日本エマルジョン：PEG-20の製品例（EMALEX GWIS-320）](https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GWIS-320)<br>[日本エマルジョン：GWIS-300系の規格別用途（PDF 18ページ・誌面27–28ページ）](https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=18) |
| トリステアリン酸ソルビタン | 未監査 | 出典 | 取得しやすいCIR確定評価PDFの表1の当該行へ。査読版は維持。 | [CIR：ソルビタン脂肪酸エステルの定義・化粧品用途（表1）](https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6) | [CIR：同一成分の定義と乳化用途（表1・PDF 12ページ）](https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=12) |
| ヒマシ油 | 未監査 | 用途・本文・出典 | 使用報告と用途の個別資料を分離。ヒマシ油は整肌、水添品は増粘・感触、根拠のない水分蒸発の具体的説明を削除。 同じ査読済み報告の本文表示ページへ変更。 | [CIR：ヒマシ油、水添ヒマシ油の化粧品用途](https://journals.sagepub.com/doi/pdf/10.1080/10915810701663150#page=6) | [COSMILE Europe：ヒマシの種子油の整肌用途](https://cosmileeurope.eu/inci/detail/13770/ricinus-communis-seed-oil/)<br>[CIR：ヒマシの種子由来の油と水添油の化粧品使用報告](https://journals.sagepub.com/doi/abs/10.1080/10915810701663150) |
| ピログルタミン酸イソステアリン酸ポリオキシエチレン水添ヒマシ油 | 未監査 | 注記・出典 | 登録のPEG-40と、同じ部外品表示名を持つ別品種PEG-60の区別を注記。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | なし | [日本エマルジョン：同じ医薬部外品規格名の別品種PYROTER CPI-60](https://www.nihon-emulsion.co.jp/products/detail/PYROTER%20CPI-60) |
| ブッチャーブルームエキス | 未監査 | 本文・注記・出典 | JCIAの同名の部外品原料は根茎。化粧品原料のINCI表記ROOTから外原規の器官を導かない。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | なし | [日本化粧品工業会：医薬部外品表示名「ブッチャーブルームエキス」（PDF 70ページ、No.1807）](https://www.jcia.org/user/common/download/business/ingredients/drugexplain/qdlnl.pdf#page=70) |
| ベヘン酸グリセリル | 未監査 | 出典 | Evidentの同一INCIの例を採用、薬局方の別規格の説明は維持。 | [Gattefossé：同一INCIの化粧品原料を油相増粘に用いる例](https://www.gattefosse.com/shield?rf=&u=%2Fpersonal-care%2Fformulation-finder%2Fprimer-to-powder) | [Evident Ingredients：同一INCIの化粧品原料の乳化補助・増粘用途](https://evident-ingredients.com/products/emulsifiers-co-emulsifiers/evicare-gb) |
| ポリオキシエチレンアラキジルエーテル | 未監査 | 注記 | 登録表示はアラキデス-20。平均の鎖長を説明し、登録商品に複数規格があるとは書かない。 | なし | なし |
| ポリオキシエチレンセテアリルエーテル | 未監査 | 本文・注記・出典 | 登録表示はセテアレス-25とその表記違い。例と出典を同じ-25規格にそろえた。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | [COSMILE Europe：CETEARETH 20](https://cosmileeurope.eu/inci/detail/2865/ceteareth-20/) | [COSMILE Europe：セテアレス-25の定義と用途](https://cosmileeurope.eu/inci/detail/2869/ceteareth-25/) |
| ポリオキシプロピレンメチルグルコシド | 未監査 | 出典 | Glucam P-10の現行URL。同一INCIの保湿用途。 | [Lubrizol：PPG-10 Methyl Glucose Ether（Glucam P-10）の保湿用途](https://www.lubrizol.com/-/media/Lubrizol/Personal-Care/Documents/Literature/PC-0010-Methyl-Glucoside-Derivatives.pdf#page=5) | [Lubrizol：PPG-10 Methyl Glucose Ether（Glucam P-10）の保湿用途](https://www.lubrizol.com/solutions/products/beauty/detail-pages/glucam-p-10-humectant) |
| モノパルミチン酸ソルビタン | 未監査 | 出典 | 取得しやすいCIR確定評価PDFの表1の当該行へ。査読版は維持。 | [CIR：ソルビタン脂肪酸エステルの定義・化粧品用途（表1）](https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6) | [CIR：同一成分の定義と乳化用途（表1・PDF 10ページ）](https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=10) |
| ライチー種子エキス | 未監査 | 出典 | オリザ油化は種子の由来のみ、ウェーブの商品注1は複合保湿の配合例。経口の結果は援用しない。 | [ウェーブコーポレーション：ライチー種子由来原料の配合例](https://wave-b2b.com/product.php?id=239)<br>[オリザ油化：ライチー種子抽出物の原料資料](https://www.oryza.co.jp/cms/wp-content/uploads/2019/07/EN-FLY-CosmeHerbest-LITCHI-T-701HN.pdf) | [オリザ油化：ライチの種子を原料とする抽出物](https://oryza.co.jp/product/litchi-seed/)<br>[ウェーブコーポレーション：ライチー種子エキスの保湿配合例（注1）](https://wave-b2b.com/product.php?id=239) |
| ラウリルグリコール酢酸ナトリウム | 未監査 | 出典 | 同じ品名ビューライトSHAAの旧資料に酢酸Na、現行製品ページにカルボン酸Na。旧資料は検索索引で確認したが取得不能、現行資料は個別表示の同一性を一般化せず製品例として維持。 | [三洋化成：ビューライトSHAA（ラウリルグリコール酢酸ナトリウム）の名称と洗浄用途](https://www.sanyo-chemical.co.jp/wp/wp-content/uploads/2019/03/pdf007.pdf#page=4) | [三洋化成：ビューライトSHAAの洗浄用途（現行のカルボン酸Na表記）](https://solutions.sanyo-chemical.co.jp/products/beaulightshaa/) |
| ラウリン酸ソルビタン | 未監査 | 出典 | 取得しやすいCIR確定評価PDFの表1の当該行へ。査読版は維持。 | [CIR：ソルビタン脂肪酸エステルの定義・化粧品用途（表1）](https://cir-reports.cir-safety.org/view-attachment/?id=f1eeb9a7-8e74-ec11-8943-0022482f06a6) | [CIR：同一成分の定義と乳化用途（表1・PDF 10ページ）](https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=10) |
| ラウロイルグルタミン酸ジ(オクチルドデシル/フィトステリル/ベヘニル) | 未監査 | 本文・出典 | 表示名称555115のジエステル。列記の3種がすべて同じ分子に付くとはしない。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | なし | [表示名称の定義：混合アルコールとのジエステル](https://beaker.media/jsln_ingredients/555115) |
| ラウロイルグルタミン酸ジ(コレステリル・オクチルドデシル) | 未監査 | 本文・出典 | 味の素製品表12頁のCL-202固有行でジエステルと液状規格を確認。CL-301・PS-203と混同しない。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | なし | [味の素：CL-202のジエステルの名称・INCI・液状規格（製品一覧・PDF 12ページ）](https://pub-mediabox-storage.rxweb-prd.com/exhibitor/document/exh-99da9055-2472-422a-ae41-159c4e339d77/5304556f-8198-4116-8c1e-3a1feddf8769.pdf#page=12) |
| ラウロイルグルタミン酸ジ(フィトステリル/オクチルドデシル) | 未監査 | 本文・出典 | CIR表1のPS-203に対応する混合エステルの行で確認。類似原料・ベヘニル系と区別。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | なし | [CIR：対象の混合エステルの定義と用途（表1・PDF 9ページ）](https://www.cir-safety.org/sites/default/files/TR_PhytosterylGlutamates_122022.pdf#page=9) |
| 硫酸銅 | 未監査 | 本文・出典 | PubChemの組成に基づき、金属の銅ではなく銅イオンと硫酸イオンの塩と表現。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | なし | [PubChem：硫酸銅(II)の組成（CID 24462）](https://pubchem.ncbi.nlm.nih.gov/compound/24462) |
| ローズヒップ油 | 未監査 | 本文・注記・出典 | 外原規3354頁は種子。果皮・果肉由来とはしない。 新旧欄参照。本文の対象に合う規格・用途の根拠を区別。 | なし | [厚生労働省：医薬部外品「ローズヒップ油」の原料部位（PDF 3354ページ）](https://www.mhlw.go.jp/content/000839905.pdf#page=3354) |
| (C14-22)アルコール | 未監査 | 出典 | 旧Seppic冊子・処方の失効を現行の各原料の製品資料に差し替え。混合原料の用途を単独成分の効果としない。 | [Seppic：化粧品用の水中油型乳化原料（Montanov L・Sensanov WR）](https://www.seppic.com/sites/seppic/files/2024/04/15/beauty-care-index-2024.pdf) | なし |
| (C20-22)アルコール | 未監査 | 出典 | 旧Seppic冊子・処方の失効を現行の各原料の製品資料に差し替え。混合原料の用途を単独成分の効果としない。 | [Seppic：C20-22アルコールを含む乳化用原料の配合例](https://www.seppic.com/sites/seppic/files/2017/07/28/form-eu07360-energizing-essence.pdf#page=1)<br>[Seppic：化粧品用の水中油型乳化原料（Montanov L・Sensanov WR）](https://www.seppic.com/sites/seppic/files/2024/04/15/beauty-care-index-2024.pdf) | [カネダ：SENSANOV WRの表示成分](https://cosmetic-material-database.custhelp.com/app/answers/detail/a_id/1352/~/sensanov-wr)<br>[Seppic提供データ：SENSANOV WRの水中油型乳化用途](https://www.specialchem.com/cosmetics/product/seppic-sensanov-wr) |
| (アクリル酸/アクリル酸アルキル(C10-30))コポリマー | 未監査 | 出典 | Pemulen TR-1の現行URL。旧メーカー資料が失効。特許に記された架橋品の例としてのみ使う。 | [Lubrizol：同じ原料例 Pemulen TR-1／TR-2 の組成と架橋構造（技術資料）](https://www.lubrizol.com/-/media/Lubrizol/Personal-Care/Documents/Literature/TDS-309_Pemulen-TR1-TR2.pdf#page=2) | [Lubrizol：Pemulen TR-1 の規格と架橋構造の例](https://www.lubrizol.com/solutions/products/beauty/detail-pages/pemulen-tr-1-polymer) |
| (ジメチルアクリルアミド/アクリロイルジメチルタウリンナトリウム)クロスポリマー | 未監査 | 出典 | 公報の旧PDF13頁は当該原料の記載前。PDF8頁の0036–0037で同一クロスポリマーが水相増粘剤として列挙される。実施例20の成分名はPDF14頁。 | [化粧料の増粘剤としての使用例（JP2015120682A）](https://patentimages.storage.googleapis.com/d6/88/f2/0b9d3c40a9b294/JP2015120682A.pdf#page=13) | [日本公開特許JP2015120682A：増粘剤の該当箇所（PDF 8ページ・段落0036–0037）](https://patentimages.storage.googleapis.com/d6/88/f2/0b9d3c40a9b294/JP2015120682A.pdf#page=8) |

### 保留と到達性（本文の正否とは分離）

- 用途保留3成分：オレイン酸(トリエチレングリコール/プロピレングリコール)（同一の混合原料の用途未確認）、酵母培養上澄液（当該上澄液の原料仕様と化粧品用途が未確認）、ポリエチレングリコール-20グリセリル（表示名と同一の規格・使い方を裏付けられない）。今回の新規用途保留なし。640/643件は一般的用途を掲載。ディオスコレアの部位とレモングラスの種は用途とは分けて保留。
- 現行の根拠URLの別集計：直接取得で本文を抽出542件、前回本文取得だが今回直接取得できない35件、特許等の同一ドメインでの一括直接取得障害40件、それ以外の前回本文なし・今回直接未取得66件。直接取得できないものには別経路で照合した文書を含む。アクセス制限・画像資料・技術上の取得失敗は失効と断定していない。
- 以下は直接未取得の参照一覧。既存の根拠は、同一資料の本文または代替で裏付けを取れない限り、似た別成分の資料に置き換えない。これらを一律に新規の成分保留には数えない。

| 成分 | 参照先（URL） | 現行の直接取得・照合の扱い |
|---|---|---|
| ポリエチレンワックス | [化粧料用粒子に使うワックスの例（JP2003201216A）](https://patents.google.com/patent/JP2003201216A/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| アケビ茎エキス | [公開特許：アケビの茎と保湿用の組み合わせ（段落0022〜0023）](https://patents.google.com/patent/JP2003300818A/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| メチル・トリフロロプロピルシクロポリシロキサン | [日本公開特許：同名の環状シリコーンの油性配合例（実施例6）](https://patents.google.com/patent/JP2004059580A/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| 軽質流動イソパラフィン | [クレンジング用の低粘度油剤の例（JP2008184413A）](https://patents.google.com/patent/JP2008184413A/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| ラウリルグリコール酢酸ナトリウム | [洗浄料での界面活性剤の使用例（JP2008231346A）](https://patents.google.com/patent/JP2008231346A/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| トリポリヒドロキシステアリン酸ジペンタエリスリチル | [日本公開特許：同一原料の油溶性皮膜形成剤としての配合例（成分D）](https://patents.google.com/patent/JP2013136546A/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| (アクリル酸/アクリル酸アルキル(C10-30))コポリマー | [化粧料の水溶性増粘剤としての使用例（JP2016023150A）](https://patents.google.com/patent/JP2016023150A/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| (チタン/酸化チタン)焼結物 | [口唇化粧料の黒色顔料としての使用例（JP2021063051A）](https://patents.google.com/patent/JP2021063051A/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| 2-アルキル-N-カルボキシメチル-N-ヒドロキシエチルイミダゾリニウムベタイン | [日本公開特許：毛髪洗浄剤での当該両性界面活性剤の用途](https://patents.google.com/patent/JP2021102586A/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| テトライソブタン | [肌用組成物での炭化水素油の使用例（JP2021172607A）](https://patents.google.com/patent/JP2021172607A/en) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| ショ糖脂肪酸エステル、ポリオキシエチレンアルキル(12~15)エーテルリン酸(8E.O.) | [日本公開特許：ステアリン酸スクロースを含む乳化用界面活性剤の例 / 日本公開特許：同じ8E.O.の界面活性剤と水中油型クリーム実施例26](https://patents.google.com/patent/JP2022075265A/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| ジメチルシロキサン・メチル(ウンデシルグリセリルエーテル)シロキサン共重合体 | [日本公開特許：当該共重合体の油中水型乳化処方での用途（成分D）](https://patents.google.com/patent/JP2022081227A/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| 高融点マイクロクリスタリンワックス | [睫毛用化粧料での使用例（JP2022110846A）](https://patents.google.com/patent/JP2022110846A/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| ホオノキ抽出液 | [ホオノキ樹皮の原料例（JP2024005500A）](https://patents.google.com/patent/JP2024005500A/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| 架橋型アルキルポリエーテル変性シリコーン | [原料規格の対応例（JP2024033067A）](https://patents.google.com/patent/JP2024033067A/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| 高融点パラフィン(2) | [高融点パラフィンを用いる化粧料の例（JP2024093109A）](https://patents.google.com/patent/JP2024093109A/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| ポリオキシブチレン(15)ポリオキシエチレン(44)ジメチルダイマージオールエーテル | [化粧料における同規格成分の使用感調整例（JP2026043846A）](https://patents.google.com/patent/JP2026043846A/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| ジピバリン酸トリプロピレングリコール | [化粧料でのエステル油の使用例（JP2026146482A）](https://patents.google.com/patent/JP2026146482A/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| (ラウリン酸/ミリスチン酸)トリエタノールアミン | [両脂肪酸塩を用いる洗浄料の例（JP2537060B2）](https://patents.google.com/patent/JP2537060B2/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| 架橋ポリスチレン | [パウダーファンデーションの比較例3（特許JP3587759B2）](https://patents.google.com/patent/JP3587759B2/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| ポリオキシブチレンポリグリセリンステアリルエーテル | [日本特許：ステアリル型ハイグリオールS-26の同定と乳化処方](https://patents.google.com/patent/JP4630496B2/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| ポリオキシブチレンポリグリセリンステアリルエーテル | [日本特許：ステアリル型の水中油型乳化剤としての用途](https://patents.google.com/patent/JP4889260B2/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| イソステアリン酸ポリオキシエチレンソルビタン、ステアリン酸ポリエチレングリコール-6ソルビタン | [日本国特許 JP5053557B2：ポリオキシエチレンソルビタン脂肪酸エステルの使用例 / 日本国特許 JP5053557B2：PEG-6ソルビタンステアレートの使用例](https://patents.google.com/patent/JP5053557B2/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| ポリオキシエチレン・メチルポリシロキサン共重合体 | [日本特許：当該ポリオキシエチレン共重合体の乳化処方例](https://patents.google.com/patent/JP5666817B2/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| 重質流動イソパラフィン | [オイルゲル化粧料での油性基剤の使用例（JP5855330B2）](https://patents.google.com/patent/JP5855330B2/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| ポリオキシエチレン・ポリオキシプロピレンジメチルエーテル | [油性化粧料 特許 JP5927328B2](https://patents.google.com/patent/JP5927328B2/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| 高融点パラフィン(2) | [日本特許：高融点パラフィン（2）の等級を明記した整髪料の例](https://patents.google.com/patent/JP6793531B2/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| n-オクチルシリル化ベンガラ、n-オクチルシリル化黒酸化鉄、黄酸化鉄、酸化鉄 | [日本特許：黄・赤・黒の酸化鉄と化粧品への分散](https://patents.google.com/patent/JP6815066B2/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| (ジメチルアクリルアミド/アクリロイルジメチルタウリンナトリウム)クロスポリマー | [日本特許：同名のクロスポリマー（SU-GEL）を増粘剤として挙げた箇所](https://patents.google.com/patent/JP7076373B2/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| (チタン/酸化チタン)焼結物 | [日本特許：黒色顔料としての配合例（成分A）](https://patents.google.com/patent/JP7365193B2/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| トリイソステアリン酸トリメチロールプロパン | [日本特許：化粧品の油性原料としての配合例](https://patents.google.com/patent/JP7714326B2/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| イソステアリルアルコール、水添ナタネ油アルコール | [日本特許：脂肪族アルコールの乳化処方例](https://patents.google.com/patent/JP7886118B2/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| イソステアリン酸水添ヒマシ油、炭酸ジアルキル(14、15)、ヒドロキシステアリン酸コレステリル | [日本特許：油剤の配合目的と表面処理](https://patents.google.com/patent/JP7907037B2/en) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| n-オクチルシリル化酸化チタン | [日本特許：オクチルシリル化酸化チタンの配合例](https://patents.google.com/patent/JPWO2003015723A1/en) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| グルコシルルチン | [韓国特許：グルコシルルチンを含む酸化防止用の組み合わせ](https://patents.google.com/patent/KR102301123B1/en) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| アクリレーツ・酢酸ビニル共重合体 | [薄い膜を作る配合例（公開特許 US11291618B2）](https://patents.google.com/patent/US11291618B2/en) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| テトラヒドロテトラメチルシクロテトラシロキサン | [顔料の疎水化処理としての使用例（WO2022019144A1）](https://patents.google.com/patent/WO2022019144A1/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| アルキル-1、3-ジメチルブチルエーテル、イソヘキサデカン | [国際公開特許：洗浄剤に用いる液状油の例](https://patents.google.com/patent/WO2024095918A1/en) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| シリコーン樹脂 | [化粧料に用いるシリコーン皮膜形成剤の例（WO2024228379A1）](https://patents.google.com/patent/WO2024228379A1) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| ジオレス-8リン酸ナトリウム | [国際公開特許：DOP-8をイオン性界面活性剤として用いた処方例](https://patents.google.com/patent/WO2025205042A1/ja) | ドメイン側の直接取得障害。既存記録または別経路を照合、直接閲覧性は保留。 |
| N-ラウロイル-L-グルタミン酸ジ(コレステリル・ベヘニル・オクチルドデシル)、ラウロイルグルタミン酸ジ(オクチルドデシル/フィトステリル/ベヘニル)、ラウロイルグルタミン酸ジ(コレステリル・オクチルドデシル)、ラウロイルグルタミン酸ジ(フィトステリル/オクチルドデシル) | [味の素：ELDEW比較表のCL-301行（PDF 1ページ） / 味の素：ELDEW品種の比較資料（APS-307とは別成分） / 味の素：製品比較表のPS-304（PS-306も同一INCI、組成比は別） / 味の素：製品比較表のCL-202（同一INCIのグレード） / 味の素：製品比較表のPS-203（同一INCIのグレード）](https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。メーカーPDF1頁の規格比較表を確認。別品種の表紙の効能を転用しない。 |
| N-ラウロイル-L-グルタミン酸ジ(コレステリル・ベヘニル・オクチルドデシル) | [表示名称の定義：ラウロイルグルタミン酸とアルコール混合物のジエステル](https://beaker.media/jsln_ingredients/552627) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ラウロイルグルタミン酸ジ(オクチルドデシル/フィトステリル/ベヘニル) | [表示名称の定義：混合アルコールとのジエステル](https://beaker.media/jsln_ingredients/555115) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| コハク酸ジエトキシエチル | [青木油脂工業：エステル油剤一覧](https://blaunon.co.jp/wp/wp-content/uploads/2024/12/a5138ea1f63ad3c6861e7718bfa106b2.pdf) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。画像PDF9頁（誌面13–14頁）でKDEEの同一INCIと溶剤の欄を確認。 |
| ポリアクリル酸ナトリウム | [Cosmedia SPの架橋粒子と水による膨潤（BASF技術資料・10ページ）](https://carecreations.basf.us/files/pdf/Cosmedia-SP_PRES_13-04-2012.WCC.pdf) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| シクロメチコン | [CIR：シクロメチコンの定義・化粧品用途](https://cir-reports.cir-safety.org/view-attachment/?id=dfd2fe01-8d74-ec11-8943-0022482f06a6) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| タチバナ果皮エキス | [クラブコスメチックス：保湿成分としての配合例](https://club.cosmeonline.com/product/849) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| イチヤクソウエキス | [資生堂：イチヤクソウエキスを含む保湿用原料の例](https://corp.shiseido.com/jp/releimg/1750-j.pdf) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ジメチコンクロスポリマー | [化粧品ビジネスハブ 表示名称](https://cosme-hub.com/ingredients/3015) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| アルキル(C20-22)リン酸、(C20-22)アルコール | [カネダ：SENSANOV WRの表示成分](https://cosmetic-material-database.custhelp.com/app/answers/detail/a_id/1352/~/sensanov-wr) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ジカプリン酸ネオペンチルグリコール | [カネダ：成和化成Vistanol NPGCの原料資料](https://cosmetic-material-database.custhelp.com/app/answers/detail/a_id/559/~/vistanol-npgc) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| α-グルカン | [欧州特許公報：α-グルカンのグルコースの結合の定義](https://data.epo.org/publication-server/rest/v1.2/publication-dates/20230419/patents/EP3512955NWB1/document.pdf) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。欧州公報PDF 6頁、[0022]以降は結合型を記す。用途の出典ではない。 |
| チューベロース多糖体 | [Ishikawaら：チューベロース多糖体の皮膜と保湿用途](https://doi.org/10.1111/ics.70124) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| エチルパラベン、パラベン、ブチルパラベン、プロピルパラベン、メチルパラベン | [化粧品用の保存料に関するEU資料（附属書V、12・12a）](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:02009R1223-20160512) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ベヘン酸グリセリル | [Evident Ingredients：同一INCIの化粧品原料の乳化補助・増粘用途](https://evident-ingredients.com/products/emulsifiers-co-emulsifiers/evicare-gb) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ジペンタエリトリット脂肪酸エステル(1)、ヘキサ(ヒドロキシステアリン酸/ステアリン酸/ロジン酸)ジペンタエリスリチル、ヘキサヒドロキシステアリン酸ジペンタエリスリチル | [日清オイリオ：168ARVの光沢を調整するペースト油剤としての用途 / 日清オイリオ：168ARVの原料名と油剤用途 / 日清オイリオ：168Mの原料名と感触調整用途](https://finechemical-cosmetics.nisshin-oillio.com/news/2520/) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ジ(カプリル酸/カプリン酸)プロパンジオール | [日清オイリオ：サラコスPR-85](https://finechemical-cosmetics.nisshin-oillio.com/product/detail/413/) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| トリポリヒドロキシステアリン酸ジペンタエリスリチル | [日清オイリオ：サラコスWO-6](https://finechemical-cosmetics.nisshin-oillio.com/product/detail/422/) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ジペンタエリトリット脂肪酸エステル(1)、ヘキサ(ヒドロキシステアリン酸/ステアリン酸/ロジン酸)ジペンタエリスリチル | [日清オイリオ：同規格原料の用途（コスモール168ARV） / 日清オイリオ：コスモール168ARV](https://finechemical-cosmetics.nisshin-oillio.com/product/detail/427/) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ヘキサヒドロキシステアリン酸ジペンタエリスリチル | [日清オイリオ：コスモール168M](https://finechemical-cosmetics.nisshin-oillio.com/product/detail/429/) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| トリイソステアリン酸ポリグリセリル-2 | [日清オイリオ 化粧品原料検索](https://finechemical-cosmetics.nisshin-oillio.com/product/search/) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| イヌリン | [JST J-GLOBAL：日本精化によるサトウキビ由来イヌリンの用途報告（抄録）](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=202302244400240460) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| 水添ヒマシ油、ヒマシ油 | [CIR：ヒマシの種子由来の油と水添油の化粧品使用報告](https://journals.sagepub.com/doi/abs/10.1080/10915810701663150) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| シクロメチコン | [CIR最終論文：シクロメチコンの定義と溶剤・エモリエント用途](https://journals.sagepub.com/doi/full/10.1177/1091581811428184) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| アジピン酸、コハク酸ジエチルヘキシル、セバシン酸ジイソプロピル | [CIR：ジカルボン酸とそのエステルの定義・配合目的](https://journals.sagepub.com/doi/full/10.1177/1091581812447203) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| (アクリレーツ/アクリル酸アルキル(C10-30))クロスポリマー | [定義と増粘・乳化安定の用途（CIR評価報告・表1：Acrylates/C10-30 Alkyl Acrylate Crosspolymer）](https://journals.sagepub.com/doi/full/10.1177/1091581817707927) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。出版誌の本文：表1の未中和タイプと塩の別行、Use節。 |
| オリーブ油脂肪酸ソルビタン、ジステアリン酸ソルビタン、セスキイソステアリン酸ソルビタン、セスキオレイン酸ソルビタン、トリステアリン酸ソルビタン、モノパルミチン酸ソルビタン、ラウリン酸ソルビタン | [CIR論文（表1）：Sorbitan Olivateの定義と機能 / CIR論文（表1）：Sorbitan Distearateの定義と機能 / CIR論文（表1）：Sorbitan Sesquiisostearateの定義と機能 / CIR論文（表1）：Sorbitan Sesquioleateの定義と機能 / CIR論文（表1）：Sorbitan Tristearateの定義と機能 / CIR論文（表1）：Sorbitan Palmitateの定義と機能 / CIR論文（表1）：Sorbitan Laurateの定義と機能](https://journals.sagepub.com/doi/full/10.1177/1091581819871877) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。出版誌の表1とCIRの静的PDFを照合。 |
| カリンエキス | [大韓化粧品協会：カリン果実エキスの由来と化粧品用途](https://kcia.or.kr/cid/search/ingd_view.php?no=261) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ポリオキシエチレンステアリルエーテルリン酸 | [厚生労働科学研究成果：原料の乳化用途](https://mhlw-grants.niph.go.jp/system/files/2006/064041/200637057A/200637057A0012.pdf) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。画像PDF3頁（資料7）で原料名の行と乳化用途を確認。 |
| ポリアクリル酸ナトリウム | [INCI名と増粘・乳化での用途（BASF Cosmedia SP）](https://my.basf.com/en-US/pdp/30531250) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ヒドロキシエチルセルロース | [Ashland：水溶性ヒドロキシエチルセルロースの増粘特性](https://origin-www.ashland.com/industries/personal-and-home-care/oral-care/natrosol-hydroxyethylcellulose) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| (ジメチルアクリルアミド/アクリロイルジメチルタウリンナトリウム)クロスポリマー | [化粧料の増粘剤としての使用例（JP2015120682A）](https://patentimages.storage.googleapis.com/d6/88/f2/0b9d3c40a9b294/JP2015120682A.pdf) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。公報PDFを直接取得、8頁の0036–0037と14頁の実施例20を確認。 |
| メチルフェニルポリシロキサン | [化粧料での用途例（WO2020209169A1）](https://patentimages.storage.googleapis.com/f2/2b/04/74786863cd52cb/WO2020209169A1.pdf) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。画像PDF7頁（誌面6頁）にメチルフェニル系とKF-56Aの配合用途を確認。 |
| 銅クロロフィリンナトリウム | [米国FDA：銅クロロフィリンナトリウムとCI番号の対応](https://precision.fda.gov/uniisearch/srs/unii/1D276TYV9O) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ジベヘン酸グリセリル | [Health Canada：ジベヘン酸グリセリルの用途](https://webprod.hc-sc.gc.ca/nhpid-bdipsn/ingredReq?id=15985&lang=eng) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ボタンエキス | [ビーバンジョア：ボタンエキスを含む製品の配合目的](https://www.anvj.co.jp/docs/2019%E6%A4%8D%E7%89%A9%E5%9B%B3%E9%91%91%E5%85%A8%E6%88%90%E5%88%86.pdf) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| パルミチン酸デキストリン | [千葉製粉：レオパール（パルミチン酸デキストリンの規格・用途）](https://www.chiba-seifun.co.jp/ct01/sc01_10/sc01_10_1/) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ジポリヒドロキシステアリン酸ポリエチレングリコール-30 | [Croda：Cithrol DPHSを使う油中水型の処方例](https://www.crodabeauty.com/en-gb/formulations/formulation/3000-sprayable-emulsion-wo) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| コハク酸ジエチルヘキシル | [Croda：コハク酸ジエチルヘキシルの用途](https://www.crodabeauty.com/en-gb/products/product/2505-crodamol_1_osu) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| オレイン酸エチル | [Croda：オレイン酸エチルの用途](https://www.crodabeauty.com/en-gb/products/product/507-crodamol_1_eo) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ジポリヒドロキシステアリン酸ポリエチレングリコール-30 | [Croda Beauty：Cithrol DPHS](https://www.crodabeauty.com/ja-jp/products/product/701-cithrol_1_dphs) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| クエン酸トリエチル | [Jungbunzlauer：クエン酸トリエチル（CITROFOL AI）の防臭製剤への用途](https://www.jungbunzlauer.com/application/deodorants/) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ポリオキシプロピレンメチルグルコシド | [Lubrizol：PPG-10 Methyl Glucose Ether（Glucam P-10）の保湿用途](https://www.lubrizol.com/solutions/products/beauty/detail-pages/glucam-p-10-humectant) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| (アクリル酸/アクリル酸アルキル(C10-30))コポリマー | [Lubrizol：Pemulen TR-1 の規格と架橋構造の例](https://www.lubrizol.com/solutions/products/beauty/detail-pages/pemulen-tr-1-polymer) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| アセチルヘキサペプチド-8 | [Lubrizol：Argireline Amplified の成分欄・配合目的（原料一覧）](https://www.lubrizol.com/solutions/products/beauty?product+range=Peptides+%26+molecules) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ショ糖脂肪酸エステル | [三菱ケミカル：ショ糖脂肪酸エステルの構造](https://www.m-chemical.co.jp/products/departments/mcc/food/product/1200072_9356.html) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| イソステアリン酸ポリオキシエチレン水添ヒマシ油、ジイソステアリン酸ポリエチレングリコール、ジステアリン酸ポリエチレングリコール、ステアリン酸ポリエチレングリコール、ステアリン酸ポリオキシエチレングリセリル、テトラオレイン酸ポリオキシエチレンソルビット、トリイソステアリン酸ポリエチレングリコール-50水添ヒマシ油、トリイソステアリン酸ポリオキシエチレングリセリル、ポリオキシエチレンコレステリルエーテル、ポリオキシエチレンステアリルエーテル、ポリオキシエチレンセチルエーテル、ポリオキシエチレンフィトステロール、ポリオキシエチレンベヘニルエーテル、ポリオキシエチレンラウリルエーテル | [日本エマルジョン：EMALEX RWIS-100系 / 日本エマルジョン：EMALEX PEG-di-IS系 / 日本エマルジョン：EMALEX PEG-di-S系 / 日本エマルジョン：EMALEX 800系 / 日本エマルジョン：EMALEX GM系 / 日本エマルジョン：ポリオキシエチレンソルビットオレイン酸エステル / 日本エマルジョン：EMALEX RWIS-350 / 日本エマルジョン：GWIS-300系の規格別用途（PDF 18ページ・誌面27–28ページ） / 日本エマルジョン：EMALEX CS系 / 日本エマルジョン：EMALEX 600系 / 日本エマルジョン：EMALEX 100系 / 日本エマルジョン：EMALEX PS系 / 日本エマルジョン：EMALEX BHA系 / 日本エマルジョン：EMALEX 700系](https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。32頁の画像カタログを取得。PDF18のGWIS-300系は画像で確認。 |
| ポリオキシエチレン・ポリオキシプロピレンデシルテトラデシルエーテル | [日油 化粧品原料総合カタログ](https://www.nof.co.jp/contents/cosmeticlounge/pdf/cosmetics_general_catalog.pdf) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ディオスコレアパンタイカ根エキス、桑黄抽出液 | [三省製薬：黄山薬抽出液の化粧品・医薬部外品の表示欄 / 三省製薬：桑黄抽出液-Pの用途・原料規格](https://www.sansho-pharma.com/products/materialslist/pdf/sanshopharma_materialslist.pdf) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。索引経路で規格・表示欄本文を確認。配布PDFは容量のため直接取得未完。 |
| アルキルグリコシド | [Seppic：MONTANOV Lの成分と水中油型乳化用途](https://www.seppic.com/el/product/montanov-l) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| (C14-22)アルコール | [Seppic：MONTANOV Lの組成と油を水中に分散させる用途](https://www.seppic.com/en-DE/product/montanov-l) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| (アクリル酸ヒドロキシエチル/アクリロイルジメチルタウリンナトリウム)コポリマー | [Seppic：同じINCIの粉末原料 SEPINOV EMT 10](https://www.seppic.com/en-DE/product/sepinov-emt10) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| アラビアゴム | [Seppic：SOLAGUM AX の構成と増粘・安定化用途](https://www.seppic.com/en-DE/product/solagum-ax) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| (アクリルアミド/アクリロイルジメチルタウリンナトリウム)コポリマー | [Seppic：SIMULGEL 600 の構成と用途](https://www.seppic.com/en-IN/product/simulgel-600) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ポリアクリレート-13 | [Seppic：SEPIPLUS 400 の構成と質感の調整用途](https://www.seppic.com/en-IT/product/sepiplus-400) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| (アクリル酸ヒドロキシエチル/アクリロイルジメチルタウリンナトリウム)コポリマー | [Seppic：同じINCIを含む液状混合原料 SIMULGEL FL](https://www.seppic.com/en-US/product/simulgel-fl) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ポリアクリルアミド | [Seppic：SEPIGEL 305 の構成と増粘用途](https://www.seppic.com/pt-BR/product/sepigel-305) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ジフェニルシロキシフェニルトリメチコン | [信越化学工業：ジフェニルシロキシフェニルトリメチコンの物性](https://www.shinetsusilicone-global.com/guide/cosme/products/kf-56a/) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ポリオキシエチレン・メチルポリシロキサン共重合体、メチルフェニルポリシロキサン、架橋型シリコーン・網状型シリコーンブロック共重合体 | [信越化学工業：ポリエーテル変性シリコーンオイル / 信越化学工業：メチルフェニルシリコーンオイル / 信越化学工業：網状型シリコーンの粉体原料](https://www.silicone.jp/catalog/pdf/pc_j.pdf) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| (ジメチコン/ビニルジメチコン)クロスポリマー | [信越シリコーン KSG-15](https://www.silicone.jp/guide/cosme/products/ksg-15/) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| 架橋型ポリエーテル変性シリコーン混合物 | [信越化学工業：KSG-210（油性媒体と架橋型シリコーンの例）](https://www.silicone.jp/guide/cosme/products/ksg-210/) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| 架橋型アルキルポリエーテル変性シリコーン | [信越化学工業：KSG-310の原料特性と用途](https://www.silicone.jp/guide/cosme/products/ksg-310/) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| 軽質イソパラフィン | [信越化学工業：KSG-42A（軽質イソパラフィンを含む原料規格）](https://www.silicone.jp/guide/cosme/products/ksg-42a/) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| 架橋型シリコーン・網状型シリコーンブロック共重合体 | [信越化学：旧表示名称に対応する球状複合パウダーの構造と使用感](https://www.silicone.jp/guide/cosme/products/ksp-100/) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| アルキル(C20-22)リン酸、(C20-22)アルコール | [Seppic提供データ：SENSANOV WRの成分と水中油型乳化用途 / Seppic提供データ：SENSANOV WRの水中油型乳化用途](https://www.specialchem.com/cosmetics/product/seppic-sensanov-wr) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| オクテニルコハク酸デンプンアルミニウム | [Stepan：オクテニルコハク酸デンプンアルミニウムの吸収剤用途](https://www.stepan.com/content/dam/stepan-dot-com/webdam/website-product-documents/starter-formulations/StepanFormulation1520.pdf) | 直接本文未取得。別経路でも確認できなかった場合は閲覧性を判断保留。 |
| ラウロイルグルタミン酸ジオクチルドデセス-2 | [日本エマルジョン：AMITER LGOD-2(H)の規格](https://ahs-amisoft.jp/html/user_data/assets/pdf/others/inci/LGOD-2%28H%29_INCI_JP.pdf) | 前回本文取得・今回未取得。 |
| ラウロイルグルタミン酸ジオクチルドデセス-2 | [セララボ：製品での配合目的](https://cores-ec.site/ceralabo/products/detail/1163) | 前回本文取得・今回未取得。 |
| オークエキス | [コーセー：ヨーロッパナラ木エキスの配合目的](https://corp.kose.co.jp/ja/media/2018/08/20180816.pdf) | 前回本文取得・今回未取得。 |
| イリス根エキス | [オルビス：イリス根エキスの保湿・整肌配合例](https://corp.orbis.co.jp/wp-content/uploads/2024/03/20240319_clnce.pdf) | 前回本文取得・今回未取得。 |
| イチヤクソウエキス | [資生堂：イチヤクソウエキスの整肌・保湿配合例](https://corp.shiseido.com/jp/newsimg/3051_p1o04_jp.pdf) | 前回本文取得・今回未取得。 |
| ジモルホリノピリダジノン | [COSMILE Europe：Dimorpholinopyridazinoneの機能](https://cosmileeurope.eu/de/inci/inhaltsstoff/4752/dimorpholinopyridazinone/) | 前回本文取得・今回未取得。 |
| パチョリ葉油 | [COSMILE Europe：POGOSTEMON CABLIN LEAF OIL](https://cosmileeurope.eu/inci/detail/11887/pogostemon-cablin-leaf-oil/) | 前回本文取得・今回未取得。 |
| ポリアクリル酸アルキル | [COSMILE Europe：POLY C10 30 ALKYL ACRYLATE](https://cosmileeurope.eu/inci/detail/11948/poly-c10-30-alkyl-acrylate/) | 前回本文取得・今回未取得。 |
| ポリエチレン | [COSMILE Europe：POLYETHYLENE](https://cosmileeurope.eu/inci/detail/12056/polyethylene/) | 前回本文取得・今回未取得。 |
| ポリグリセリル-4ラウリルエーテル | [COSMILE Europe：POLYGLYCERYL 4 LAURYL ETHER](https://cosmileeurope.eu/inci/detail/12219/polyglyceryl-4-lauryl-ether/) | 前回本文取得・今回未取得。 |
| ショ糖脂肪酸エステル、ステアリン酸スクロース | [COSMILE Europe：ステアリン酸スクロースの乳化用途 / COSMILE Europe：SUCROSE STEARATE](https://cosmileeurope.eu/inci/detail/15694/sucrose-stearate/) | 前回本文取得・今回未取得。 |
| スーパーオキシドジスムターゼ | [COSMILE Europe：SUPEROXIDE DISMUTASE](https://cosmileeurope.eu/inci/detail/15738/superoxide-dismutase/) | 前回本文取得・今回未取得。 |
| センブリエキス | [COSMILE Europe：SWERTIA JAPONICA EXTRACT](https://cosmileeurope.eu/inci/detail/15747/swertia-japonica-extract/) | 前回本文取得・今回未取得。 |
| 合成金雲母 | [COSMILE Europe：SYNTHETIC FLUORPHLOGOPITE](https://cosmileeurope.eu/inci/detail/15764/synthetic-fluorphlogopite/) | 前回本文取得・今回未取得。 |
| 合成ワックス | [COSMILE Europe：SYNTHETIC WAX](https://cosmileeurope.eu/inci/detail/15771/synthetic-wax/) | 前回本文取得・今回未取得。 |
| ビルベリー葉エキス | [COSMILE Europe：VACCINIUM MYRTILLUS LEAF EXTRACT](https://cosmileeurope.eu/inci/detail/16786/vaccinium-myrtillus-leaf-extract/) | 前回本文取得・今回未取得。 |
| バリン | [COSMILE Europe：VALINE](https://cosmileeurope.eu/inci/detail/16808/valine/) | 前回本文取得・今回未取得。 |
| 架橋型シリコーン・網状型シリコーンブロック共重合体 | [COSMILE Europe：ビニルジメチコン／メチコンシルセスキオキサンクロスポリマーの用途](https://cosmileeurope.eu/inci/detail/16873/vinyl-dimethicone-methicone-silsesquioxane-crosspolymer/) | 前回本文取得・今回未取得。 |
| 酢酸ビニル・ビニルピロリドン共重合体 | [COSMILE Europe：VP VA COPOLYMER](https://cosmileeurope.eu/inci/detail/16954/vp-va-copolymer/) | 前回本文取得・今回未取得。 |
| キシリチルグルコシド | [COSMILE Europe：XYLITYLGLUCOSIDE](https://cosmileeurope.eu/inci/detail/17014/xylitylglucoside/) | 前回本文取得・今回未取得。 |
| 水酸化レシチン | [COSMILE Europe：HYDROXYLATED LECITHIN](https://cosmileeurope.eu/inci/detail/7124/hydroxylated-lecithin/) | 前回本文取得・今回未取得。 |
| ヒドロキシプロリン | [COSMILE Europe：HYDROXYPROLINE](https://cosmileeurope.eu/inci/detail/7143/hydroxyproline/) | 前回本文取得・今回未取得。 |
| ヒドロキシプロピルグアーガム | [COSMILE Europe：HYDROXYPROPYL GUAR](https://cosmileeurope.eu/inci/detail/7166/hydroxypropyl-guar/) | 前回本文取得・今回未取得。 |
| ヒドロキシプロピルメチルセルロース | [Cosmetics Europe：ヒドロキシプロピルメチルセルロースの化粧品用途](https://cosmileeurope.eu/inci/detail/7169/hydroxypropyl-methylcellulose/) | 前回本文取得・今回未取得。 |
| ヒドロキシプロピルデンプン | [COSMILE Europe：HYDROXYPROPYL STARCH](https://cosmileeurope.eu/inci/detail/7176/hydroxypropyl-starch/) | 前回本文取得・今回未取得。 |
| ヒドロキシプロピルセルロース | [Cosmetics Europe：ヒドロキシプロピルセルロースの化粧品用途](https://cosmileeurope.eu/inci/detail/7182/hydroxypropylcellulose/) | 前回本文取得・今回未取得。 |
| センプクカエキス | [COSMILE Europe：INULA BRITANNICA FLOWER EXTRACT](https://cosmileeurope.eu/inci/detail/7292/inula-britannica-flower-extract/) | 前回本文取得・今回未取得。 |
| ブチルカルバミン酸ヨウ化プロピニル | [COSMILE Europe：IODOPROPYNYL BUTYLCARBAMATE](https://cosmileeurope.eu/inci/detail/7307/iodopropynyl-butylcarbamate/) | 前回本文取得・今回未取得。 |
| アルテア根エキス | [Cosmetics Europe：ビロウドアオイ根抽出物の用途](https://cosmileeurope.eu/inci/detail/734/althaea-officinalis-root-extract/) | 前回本文取得・今回未取得。 |
| アルミナ | [Cosmetics Europe：アルミナの定義・化粧品用途](https://cosmileeurope.eu/inci/detail/738/alumina/) | 前回本文取得・今回未取得。 |
| イソステアリルグリセリルペンタエリスリチル、MA・ジイソブチレン共重合体ナトリウム液、パラフェノールスルホン酸ナトリウム(二水和物)、ヒマシ油脂肪酸、フェノールスルホン酸ナトリウム、ポリエチレングリコール/ポリオキシプロピレン-300/55コポリマー | [欧州委員会：化粧品原料名と用途の資料（196ページ） / 欧州委員会：化粧品成分インベントリの用途 / 欧州委員会：フェノールスルホン酸ナトリウムの用途 / 欧州委員会：ヒマシ油脂肪酸カリウムの定義・用途 / 欧州委員会：化粧品成分インベントリ（Sodium Phenolsulfonate） / 欧州委員会：化粧品成分インベントリ・PEG/PPG-300/55 Copolymer](https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf) | 前回本文取得・今回未取得。 |
| ピロロキノリンジオントリカルボン酸二ナトリウム | [ロート製薬：エピステームでの整肌・保湿用途](https://episteme-net.com/products/detail/stemscience_oil) | 前回本文取得・今回未取得。 |
| タマリンドシードガム | [MP五協フード＆ケミカル：タマリンドシードガムの構造と用途](https://www.glyloid.com/report/kiso_1/) | 前回本文取得・今回未取得。 |
| アスペルギルス/ツバキ種子発酵エキス液、乳酸桿菌/ハイビスカス花発酵液 | [NITE掲載の化粧品表示名称資料：発酵エキスの定義 / NITE：ローゼルの花を乳酸桿菌で発酵し、ろ過する原料の定義](https://www.nite.go.jp/data/000123350.pdf) | 前回本文取得・今回未取得。 |
| イソステアリン酸ポリオキシエチレンソルビタン、N-オクタノイルグリシン、MA・ジイソブチレン共重合体ナトリウム液、オレイン酸フィトステリル、カリンエキス、コハク酸ジエトキシエチル、ジペンタエリトリット脂肪酸エステル(1)、ジメチルシロキサン・メチル(ウンデシルグリセリルエーテル)シロキサン共重合体、パラフェノールスルホン酸ナトリウム(二水和物)、ヒキオコシエキス(1)、ヒドロキシステアリン酸コレステリル、ヒドロキシメトキシベンゾフェノンスルホン酸3水塩、ポリオキシエチレンアルキル(12~15)エーテルリン酸(8E.O.)、ポリオキシエチレンフィトスタノール、ポリオキシエチレンポリオキシプロピレングリセリルエーテル(24E.O.)(24P.O.)、(チタン/酸化チタン)焼結物、(ラウリン酸/ミリスチン酸)トリエタノールアミン、高融点マイクロクリスタリンワックス、重質流動イソパラフィン | [PMDA：イソステアリン酸ポリオキシエチレンソルビタン（20E.O.）の原料規格 / PMDA掲載の医薬部外品原料規格：N-オクタノイルグリシン / PMDA掲載の医薬部外品原料規格：成分の定義 / PMDA：オレイン酸フィトステリルの定義 / PMDA：カリンの学名と果実からの抽出 / PMDA：コハク酸ジエトキシエチルの構造 / PMDA掲載の医薬部外品原料規格：共重合体の定義 / PMDA掲載の医薬部外品原料規格：二水和物の定義 / PMDA掲載の医薬部外品原料規格：ヒキオコシエキス（1） / PMDA：ヒドロキシステアリン酸コレステリルの定義 / PMDA掲載の医薬部外品原料規格：三水塩の定義 / PMDA：外原規の定義と8E.O.の原料規格 / PMDA掲載の医薬部外品原料規格：ポリオキシエチレンフィトスタノール / PMDA：チタン・酸化チタン焼結物の原料規格と黒色粉末の性状 / PMDA掲載の医薬部外品原料規格：脂肪酸塩の定義 / PMDA掲載の医薬部外品原料規格：重質流動イソパラフィン](https://www.pmda.go.jp/files/000240227.pdf) | 前回本文取得・今回未取得。 |

### 検証結果

- `npm run guide:build`、`npm run guide:check`、`npm run ingredients:check`、`npm run search:verify`（396ケース）、`npm test`（187件全合格）、`git diff --check`。
- 全959カードのID・五十音順、旧アンカー881件、カード外のHTML、成分索引を維持。対象外316カードは変更なし。有効辞書と生成HTMLの対象643カードは用途・本文・注記が一致。男女のカタログ・成分原本検証も成功。
- 変更ファイルは辞書、生成されたHTML、台帳の3つ。既存リンク先のうち成分ページへのリンク・保存値を維持。履歴の書き換え、mainへのマージ、デプロイ設定の変更は行っていない。

## 第3回独立監査：個別指摘の是正

- 2026-12-05（JST）。監査固定版と是正開始時の専用ブランチは `6065b193ef67dcf49052699d0a1877d030638dd1`。mainは `54c0e5da1fd868cda3afd58f15c567b4969af75a`。入力は `ingredient-audit-round03.md` 第6版。
- 30成分の判定は問題なし23、軽微6、重大0、根拠確認不能1。軽微6は開始時点の生成HTMLにも残っていたため今回是正。根拠確認不能1は用途を保留したまま同定出典と表示を改善。以下7成分はすべて、第3回で新たに監査済みとなった30成分の差分監査対象。指摘なしの23成分はこのコミットでは変更しない。

| 台帳番号・成分 | 対応・変更点 | 確認根拠 |
|---|---|---|
| 83 オークエキス | 用途の「整肌」を外し「保湿（配合例）」に限定。出典は転送先の同一PDF・該当頁に更新 | [コーセー資料1頁脚注1](https://koseholdings.co.jp/ja/media/2018/08/20180816.pdf#page=1)はヨーロッパナラ木エキスを含む組み合わせを保湿と説明。成分単独やナラ属一般についての試験ではない。 |
| 86 オクテニルコハク酸デンプンアルミニウム | 吸油・べたつき調整の現行メーカー資料を主出典にした。直接取得できないStepan処方の旧URLを下記に記録し、カードから外した | [Nouryon Dry-Flo Pure](https://www.nouryon.com/ja-jp/product/dry-flo-pure/)の吸油・感触調整の説明と[販売元の同一グレード](https://www.essentialingredients.com/Products/Detail/AN-DryFloPure-050-CT)のINCIを照合。旧[Stepan 1520](https://www.stepan.com/content/dam/stepan-dot-com/webdam/website-product-documents/starter-formulations/StepanFormulation1520.pdf)は直接閲覧できる安定した同一処方のURLを確認できず、恒久的な失効とは断定しない。 |
| 95 オレイン酸(トリエチレングリコール/プロピレングリコール) | 用途保留を維持。同一混合原料の同定だけを示す資料と注記を追加。資生堂の商品URLは配合例に1回だけ残した | [日本化粧品工業会PDF20頁・連番466・509027](https://www.jcia.org/user/common/download/business/ingredients/qdlnl.pdf#page=20)は2種類のグリコールそれぞれのオレイン酸モノ／ジエステルが主体と定義。部外品の添加可能区分や実際の成分表示は補助資料で、当該混合原料の用途は示さない。名称・別表記・成分コードで再検索し、用途を確定できる資料は得られなかった。 |
| 105 オレンジ果実エキス | 見出しと本文で、肌をすこやかに保つ用途と、製品中の成分の酸化防止を分けた | [COSMILEの当該果実エキス](https://cosmileeurope.eu/inci/detail/20349/citrus-sinensis-fruit-extract/)はANTIOXIDANTとSKIN CONDITIONINGを別に掲げる。 |
| 109 加水分解キシラン | 加水分解物の整肌用途と、出発原料の植物細胞壁について出典を分けて表示 | [COSMILEの同一INCI](https://cosmileeurope.eu/inci/detail/7041/hydrolyzed-xylan/)は加水分解と整肌。[原料キシランの総説](https://pubmed.ncbi.nlm.nih.gov/36748082/)の要旨は植物の細胞壁中に含まれることを扱う。総説から化粧品用途を推定しない。 |
| 110 加水分解クチナシエキス | 見出しと本文に、酸化防止の対象が化粧品に含まれる成分であることを明示 | [COSMILEの同一INCI](https://cosmileeurope.eu/inci/detail/6861/hydrolyzed-gardenia-florida-extract/)のANTIOXIDANTは配合成分の酸化・劣化防止。肌に対する抗酸化や着色は導かない。 |
| 111 加水分解コーンスターチ | 見出し・本文とも保水・粘度調整を製品側の用途とし、結合は粉状の製品をまとめることに限定 | [COSMILEの同一INCI](https://cosmileeurope.eu/inci/detail/6835/hydrolyzed-corn-starch/)のHUMECTANT・VISCOSITY CONTROLLING・BINDINGを照合。整肌の欄は製品の保水とは別で、今回の説明には含めない。 |

前回の全数点検では規格・部位・同一INCI・引用行とURLを重点化した。一方、段落単位で用途が概ね合う場合、見出しの全用途を個別に照合しないケースと、「酸化」「水分」「結合」の作用対象を省いても通すケースが残った。さらに、同一カードで有効な出典がある場合の冗長なURLや、用途保留カードの例外重複を分離して追跡できていなかった。水平展開では用途見出し・本文の命題ごとに、出典の原料、作用対象、機能、適用範囲を対応させ、役割別の出典と生成HTMLのリンクを再点検する。

## 第3回独立監査：643成分への水平展開

- 2026-12-05 JST。開始と監査固定版：`6065b193ef67dcf49052699d0a1877d030638dd1`。個別是正：`404025937f37c36509b7c0c005858c9fc7a26b82`。水平展開の最終版はこの節を含むコミット。公開した最終SHAは別途報告する。main及び独立監査の固定版は不変。
- 対象は初回に用途未確認だった全643。第1回60・第2回60・第3回30の独立監査済み150の集合は各報告にある成分名で突合。今回水平展開では**58成分**を更新（第1回8・第2回5・第3回1、独立監査前44）。個別是正の7成分とは重複なし。差分監査対象は両コミットで**21成分**。
- 第3回の軽微6件は今回すべて修正。根拠確認不能1件の用途は保留維持。水平展開後も「用途の確認中」は従前の同じ3成分（640/643件は用途掲載）。これは独立監査済み件数とは別。

### 点検範囲・結果

643成分すべての有効辞書、本文、用途見出し、注記・参照を生成HTMLと対照。以前確認した原料規格・引用位置・出典本文は、現行の説明が同じ範囲かを確認して再利用した。次表の候補件数は機械抽出・重複あり。候補数、確定した修正、根拠不足による保留は別。取得時の状態と文献が裏付ける内容も別に扱った。

| 類型 | 全643からの優先候補と判定方法 | 修正・判断保留 |
|---|---|---|
| 用途見出しと本文・出典の範囲 | 複数用途の見出し330、機能データベースだけを根拠とする275。各用途を本文と照合し、由来・化学構造と機能を別に確認。分類名の表記差と実質の欠落を区別 | 用途の範囲10成分。原料そのものの用途に確認が取れない既存3件は保留 |
| 酸化防止と作用対象 | 酸化関連12候補。化粧品中の成分の劣化防止、毛髪に作用する還元、肌の保護を分けて再照合 | 作用対象を明示4、組み合わせに限定1。本文ですでに製品側と明示したものは維持 |
| 保水・保湿／製品と肌 | 保水・湿潤・保湿の近接候補137、製品と肌・髪の対象語が近接59。COSMILE HUMECTANTの製品側、MOISTURISINGや成分別資料の肌側を分離。団体資料の定義が異なる場合はその資料の説明を優先 | 保水の対象16、保水と皮膚を別の根拠にした3、その他の作用対象1成分。用途がないとは断定せず、裏付けた範囲に限定 |
| 結合・粉体 | 結合・粉体・まとまり関連66候補。分子の化学結合、粉状製品をまとめる用途、粘度等を区別 | 10成分の本文・見出し。化学結合のみの記載、別途用途が裏付けられるケースは維持 |
| 同一混合原料・配合例 | 混合や配合例86候補。同一INCI・同一組成の技術資料、規格書、製品の配合目的を突合。類似混合物や含有成分単独を根拠にしない | 混合物の範囲を明示11成分。オレイン酸の当該混合原料は個別是正で同定のみ、用途は保留 |
| URL閲覧性 | 現行の根拠URL（配合例・表示出典を除き、同じPDFのページ指定はURL単位で束ねる）693件を直接取得と閲覧性に分けて検査 | 個別是正でStepan文書をメーカーの現行情報に切り替え。水平展開での閲覧性のみの修正は0成分。直接抽出できない資料186件は下表で区別 |
| 同一URLの重複 | 展開後の全643カードの出典・配合例の実際のリンクを比較 | 開始時に2カード2組。個別是正のオレイン酸と、水平展開の酵母培養上澄液で各1組を解消し、商品URLは保持。終了時0 |

### 原因・再発防止

1. 前回は原料の同定・リンク・引用行を点検したが、「同じ原料の資料がある」と「見出し・本文が言うすべての用途をその資料が示す」を分け切れなかった。群全体・混合原料の用途が、個別見出しで単独の用途に見える場合もあった。今後は見出しを用途ごと、本文を由来・化学構造・作用の命題ごとに分け、同一原料／該当行／作用対象／試験対象や配合例の範囲を照合する。
2. 作用を表す単語が合っていると、読み手が肌への効果と受け取り得る「酸化を抑える」「水分を保つ」「原料をまとめる」を通していた。製品・粉体・肌・髪は主語や目的語で必ず明示する。英語の機能ラベルは資料ごとの定義を読み、単語だけで翻訳しない。
3. URLの一時取得失敗、後継ページ、PDFの画像表、取得上限は別々に扱う。旧リンクを安易に死活判定せず、別の出典に代える場合も同一規格・命題を確認し、旧URLと理由を台帳に残す。
4. 用途保留カードで商品表示リンクを最低1本残す従来の分岐が、同じ配合例との二重表示を起こした。用途を捏造せず、同定できる規格資料をその目的に限定して表示し、生成カードで商品URLを1回にした。次回も宣言・展開後・HTMLで三重に見て、URLの消失と重複を切り分ける。
5. 前回の最終確認は出典と文章の大まかな一致だった。今後はPDF内の参照行だけでなく、適用範囲の限定表現が用途見出し、本文、注記のすべてで保たれることを確認してからコミットする。

### 全変更成分と差分

「第1〜3回」はWorkの独立監査済みの範囲。個別是正の7成分は前節、以下は水平展開の全変更成分。

| 成分 | 独立監査 | 変更箇所 | 変更理由・根拠の範囲 | 変更した代表出典 |
|---|---|---|---|---|
| アクアフィルスドロミエエキス液 | 第1回 | 用途：整肌 → 整肌用の組み合わせの一部、本文、注記 | 混合：Avene／資生堂の整肌の出典は複数原料の組み合わせ。本文と見出しを同じ範囲に限定 | [整肌目的と温泉水の細菌由来の説明（アベンヌ）](<https://www.avene.co.jp/products/bc/23/>) |
| アクアフィルスドロミエ培養液 | 第1回 | 用途：整肌 → 整肌用の組み合わせの一部、本文、注記 | 混合：Avene／資生堂の整肌の出典は複数原料の組み合わせ。本文と見出しを同じ範囲に限定 | [原料の由来（ピエール ファーブル）](<https://pierrefabreformed.com/en/asset/c-restoretm-avene>) |
| アスパラギン酸 | 第1回 | 用途：整肌・保湿 → 整肌、本文、出典 | 用途の範囲：CIRのアミノ酸群の用途を個別の保湿に外挿せず、同一INCIの個別機能を採用 | [COSMILE Europe：同一INCIの個別の化粧品用途](<https://cosmileeurope.eu/inci/detail/1271/aspartic-acid/>) |
| アラニン | 第1回 | 用途：整肌・保湿 → 整肌、本文、出典 | 用途の範囲：CIRのアミノ酸群の用途を個別の保湿に外挿せず、同一INCIの個別機能を採用 | [COSMILE Europe：同一INCIの個別の化粧品用途](<https://cosmileeurope.eu/inci/detail/572/alanine/>) |
| イソロイシン | 第1回 | 用途：整肌・保湿 → 整肌、本文、出典 | 用途の範囲：CIRのアミノ酸群の用途を個別の保湿に外挿せず、同一INCIの個別機能を採用 | [COSMILE Europe：同一INCIの個別の化粧品用途](<https://cosmileeurope.eu/inci/detail/7448/isoleucine/>) |
| グリシン | 第1回 | 用途：整肌・保湿・pH調整 → 整肌・pH調整、本文、出典 | 用途の範囲：CIRのアミノ酸群の用途を個別の保湿に外挿せず、同一INCIの個別機能を採用 | [COSMILE Europe：同一INCIの個別の化粧品用途](<https://cosmileeurope.eu/inci/detail/6084/glycine/>) |
| トレオニン | 第1回 | 用途：整肌・保湿 → 毛髪コンディショニング、本文、出典 | 用途の範囲：CIRのアミノ酸群の用途を個別の保湿に外挿せず、同一INCIの個別機能を採用 | [COSMILE Europe：同一INCIの個別の化粧品用途](<https://cosmileeurope.eu/inci/detail/16137/threonine/>) |
| フェニルアラニン | 第1回 | 用途：整肌・保湿 → 整肌、本文、出典 | 用途の範囲：CIRのアミノ酸群の用途を個別の保湿に外挿せず、同一INCIの個別機能を採用 | [COSMILE Europe：同一INCIの個別の化粧品用途](<https://cosmileeurope.eu/inci/detail/11575/phenylalanine/>) |
| アスペルギルス/ツバキ種子発酵エキス液 | 第2回 | 用途：保湿 → 保湿用の組み合わせの一部、本文 | 混合：資生堂資料の保湿の主語を発酵エキスとグリセリンの組み合わせに限定 | [NITE掲載の化粧品表示名称資料：発酵エキスの定義](<https://www.nite.go.jp/data/000123350.pdf#page=89>)、[資生堂：ツバキ種子発酵エキスの保湿用途](<https://www.shiseido.co.jp/aqua/aquawellness/aqualotion/>) |
| アセロラ果実エキス | 第2回 | 用途：保湿 → 保湿用の組み合わせの一部 | 混合：本文が限定した複合原料・配合例の用途を見出しにも反映 | [江原道：アセロラ果実エキスの保湿用途](<https://www.kohgendo.com/brand/the_skinwake/>) |
| アルゲエキス | 第2回 | 用途：保湿・整肌 → 製品の保水・整肌、本文 | 保水：COSMILE HUMECTANTを製品の水分に限定 | [Cosmetics Europe：藻類抽出物の定義と化粧品用途](<https://cosmileeurope.eu/inci/detail/627/algae-extract/>) |
| イソマルト | 第2回 | 用途：保湿・吸湿 → 製品の保水、本文 | 保水：COSMILE HUMECTANTを製品の水分に限定 | [Cosmetics Europe：イソマルトの保湿用途](<https://cosmileeurope.eu/inci/detail/7451/isomalt/>)、[恵比須化学工業：イソマルトの原料情報](<https://www.ebisukagaku.com/%E8%A3%BD%E5%93%81%E6%83%85%E5%A0%B1-products/%E5%8C%96%E7%B2%A7%E5%93%81%E5%8E%9F%E6%96%99-cosmetic/>) |
| イチヤクソウエキス | 第2回 | 用途：保湿・整肌 → 保湿・整肌（組み合わせの例） | 混合：本文が限定した複合原料・配合例の用途を見出しにも反映 | [資生堂：イチヤクソウエキスの整肌・保湿配合例](<https://corp.shiseido.com/jp/newsimg/3051_p1o04_jp.pdf>)、[資生堂：イチヤクソウエキスを含む保湿用原料の例](<https://corp.shiseido.com/jp/releimg/1750-j.pdf>) |
| 加水分解イネ葉エキス | 第3回 | 用途：保湿 → 保湿用の組み合わせの一部 | 混合：メーカーが用途を示す組み合わせの一部と明記 | [ドクターフィル コスメティクス：保湿成分の原料名と配合目的](<https://prtimes.jp/main/html/rd/p/000000030.000049980.html>) |
| カンテン | 未監査 | 用途：粘度調整・結合 → 粘度調整・粉体の結合、本文 | 結合：COSMILE BINDINGの範囲を粉状製品に明記 | [COSMILE Europe：AGAR](<https://cosmileeurope.eu/inci/detail/533/agar/>) |
| キシリチルグルコシド | 未監査 | 用途：保湿 → 製品の保水・整肌、本文、注記、出典 | 保水と皮膚の区別：COSMILEの単一原料とメーカーの三種混合の用途を分離 | [Seppic：キシリチルグルコシドを含む三種混合原料の保湿用途](<https://www.seppic.com/en-DE/product/aquaxyl/01t20000000YnTdAAK>) |
| グリコーゲン | 未監査 | 用途：保湿・整肌 → 製品の保水・整肌、本文 | 保水：COSMILE HUMECTANTを製品の水分に限定 | [COSMILE Europe：GLYCOGEN](<https://cosmileeurope.eu/inci/detail/6112/glycogen/>) |
| グルコース | 未監査 | 用途：保湿 → 製品の保水、本文 | 保水：COSMILE HUMECTANTを製品の水分に限定 | [COSMILE Europe：GLUCOSE](<https://cosmileeurope.eu/inci/detail/5897/glucose/>) |
| グルコシルヘスペリジン | 未監査 | 用途：保湿・整肌 → 製品の保水・整肌、本文 | 保水：COSMILE HUMECTANTを製品の水分に限定 | [COSMILE Europe：GLUCOSYL HESPERIDIN](<https://cosmileeurope.eu/inci/detail/5903/glucosyl-hesperidin/>) |
| グルコシルルチン | 未監査 | 用途：酸化防止 → 製品中の成分の酸化防止（組み合わせの例） | 組み合わせ限定：韓国特許の配合例を見出しにも反映 | [韓国特許：グルコシルルチンを含む酸化防止用の組み合わせ](<https://patents.google.com/patent/KR102301123B1/en>)、[PubChem：α-グルコシルルチンの構造（CID 5489459）](<https://pubchem.ncbi.nlm.nih.gov/compound/5489459>) |
| 酵母培養上澄液 | 未監査 | 注記、出典、リンク表示 | 重複：同名規格の同定資料を追加し商品URLは1回、用途保留維持 | [日本化粧品工業会：医薬部外品原料の定義（PDF 33ページ、連番812・520410）](<https://www.jcia.org/user/common/download/business/ingredients/qdlnl.pdf#page=33>) |
| コメデンプン | 未監査 | 用途：吸収・基剤・粘度調整 → 吸収・粉体の結合・かさや粘度の調整、本文 | 結合：COSMILE BINDINGの範囲を粉状製品に明記 | [COSMILE Europe：ORYZA SATIVA STARCH](<https://cosmileeurope.eu/inci/detail/9979/oryza-sativa-starch/>) |
| 酢酸ビニル・ビニルピロリドン共重合体 | 未監査 | 用途：皮膜形成・結合 → 皮膜形成・粉体の結合、本文 | 結合：COSMILE BINDINGの範囲を粉状製品に明記 | [COSMILE Europe：VP VA COPOLYMER](<https://cosmileeurope.eu/inci/detail/16954/vp-va-copolymer/>) |
| シクロヘキサンジカルボン酸ビスエトキシジグリコール | 未監査 | 用途：湿潤・乳化安定 → 製品の保水・乳化安定 | 保水：見出しの湿潤が製品水分を指すと明示 | [COSMILE Europe：BIS ETHOXYDIGLYCOL CYCLOHEXANE 1 4 DICARBOXYLATE](<https://cosmileeurope.eu/inci/detail/1741/bis-ethoxydiglycol-cyclohexane-1-4-dicarboxylate/>)、[厚生労働省 医薬部外品の添加物リスト](<https://www.mhlw.go.jp/web/t_doc?dataId=00tb3720&dataType=1&pageNo=1>) |
| ジヒドロキシプロピルアルギニン塩酸塩 | 未監査 | 用途：保湿・毛髪コンディショニング → 製品の保水・毛髪コンディショニング、本文 | 保水：COSMILE HUMECTANTを製品の水分に限定 | [COSMILE Europe：DIHYDROXYPROPYL ARGININE HCL](<https://cosmileeurope.eu/inci/detail/4514/dihydroxypropyl-arginine-hcl/>) |
| シロツメクサエキス | 未監査 | 用途：整肌・酸化防止 → 整肌・製品中の成分の酸化防止、本文 | 酸化防止：COSMILEの作用対象を明示 | [COSMILE Europe：TRIFOLIUM REPENS EXTRACT](<https://cosmileeurope.eu/inci/detail/16424/trifolium-repens-extract/>) |
| スーパーオキシドジスムターゼ | 未監査 | 用途：酸化防止・整肌 → 製品中の成分の酸化防止・整肌、本文 | 酸化防止：COSMILEの作用対象を明示 | [COSMILE Europe：SUPEROXIDE DISMUTASE](<https://cosmileeurope.eu/inci/detail/15738/superoxide-dismutase/>) |
| セレシン | 未監査 | 用途：硬さ・粘度調整・結合 → 粘度調整・粉体の結合、本文 | 結合：COSMILE BINDINGの範囲を粉状製品に明記 | [COSMILE Europe：CERESIN](<https://cosmileeurope.eu/inci/detail/2840/ceresin/>) |
| チオタウリン | 未監査 | 用途：酸化防止 → 製品中の成分の酸化防止、本文 | 酸化防止：COSMILEの作用対象を明示 | [COSMILE Europe：THIOTAURINE](<https://cosmileeurope.eu/inci/detail/16133/thiotaurine/>) |
| テアニン | 未監査 | 用途：保湿・整肌 → 製品の保水・整肌、本文 | 保水：COSMILE HUMECTANTを製品の水分に限定 | [COSMILE Europe：THEANINE](<https://cosmileeurope.eu/inci/detail/16087/theanine/>) |
| ディオスコレアパンタイカ根エキス | 未監査 | 用途：保湿・エモリエント（肌を柔らかく保つ） → 製品の保水・エモリエント（肌を柔らかく保つ）、本文 | 保水：COSMILE HUMECTANTを製品の水分に限定 | [COSMILE Europe：DIOSCOREA PANTHAICA ROOT EXTRACT](<https://cosmileeurope.eu/inci/detail/4790/dioscorea-panthaica-root-extract/>)、[三省製薬：黄山薬抽出液の化粧品・医薬部外品の表示欄](<https://www.sansho-pharma.com/products/materialslist/pdf/sanshopharma_materialslist.pdf#page=15>) |
| デキストリン | 未監査 | 用途：結合・粘度調整 → 粉体の結合・粘度調整、本文 | 結合：COSMILE BINDINGの範囲を粉状製品に明記 | [COSMILE Europe：DEXTRIN](<https://cosmileeurope.eu/inci/detail/4244/dextrin/>) |
| テンニンカ果実エキス | 未監査 | 用途：保湿 → 製品の保水、本文 | 保水：COSMILE HUMECTANTを製品の水分に限定 | [COSMILE Europe：RHODOMYRTUS TOMENTOSA FRUIT EXTRACT](<https://cosmileeurope.eu/inci/detail/13705/rhodomyrtus-tomentosa-fruit-extract/>) |
| トランス-レスベラトロール | 未監査 | 用途：酸化防止・皮膚保護 → 製品中の成分の酸化防止・皮膚保護、本文 | 酸化防止：COSMILEの作用対象を明示 | [COSMILE Europe：RESVERATROL](<https://cosmileeurope.eu/inci/detail/13641/resveratrol/>) |
| トリプロピレングリコール | 未監査 | 用途：保湿・乳化安定化 → 製品の保水・乳化安定化、本文 | 保水：COSMILE HUMECTANTを製品の水分に限定 | [COSMILE Europe：TRIPROPYLENE GLYCOL](<https://cosmileeurope.eu/inci/detail/16566/tripropylene-glycol/>) |
| ハチミツ | 未監査 | 用途：保湿 → 製品の保水・整肌、本文 | 保水：COSMILE HUMECTANTを製品の水分に限定 | [COSMILE Europe：HONEY](<https://cosmileeurope.eu/inci/detail/22038/honey/>) |
| ハチミツエキス | 未監査 | 用途：保湿・整肌 → 製品の保水・整肌、本文 | 保水：COSMILE HUMECTANTを製品の水分に限定 | [COSMILE Europe：HONEY EXTRACT](<https://cosmileeurope.eu/inci/detail/22039/honey-extract/>) |
| パラフェノールスルホン酸ナトリウム(二水和物) | 未監査 | 用途：防臭・微生物の増殖抑制 → 防臭（同系列原料の用途）、本文、注記 | 用途の範囲：二水和物の規格定義と、一般名の用途資料を分離 | [欧州委員会：フェノールスルホン酸ナトリウムの用途](<https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=383>)、[PMDA掲載の医薬部外品原料規格：二水和物の定義](<https://www.pmda.go.jp/files/000240227.pdf#page=2087>) |
| ヒオウギエキス | 未監査 | 用途：保湿 → 保湿用の組み合わせの一部 | 混合：本文が限定した複合原料・配合例の用途を見出しにも反映 | [イプサ：ヒオウギエキスを含む保湿成分の配合例](<https://www.ipsa.co.jp/products/skincare/emulsion/43374.html?color=3&lang=ja>) |
| ヒドロキシエチルウレア | 未監査 | 用途：保湿 → 製品の保水・保湿（原料例）、本文、出典 | 保水と皮膚の区別：特定規格の皮膚保湿用途と一般用途を区別 | [Nouryon技術資料：ヒドロキシエチルウレアの保湿向け原料例（Hydrovance）](<https://cms.safic-alcan.com/app/uploads/2026/01/tds_HYDROVANCE_TDS_2021_EN-59900.pdf#page=1>) |
| フィトグリコーゲン | 未監査 | 用途：保湿・整肌 → 製品の保水・整肌（グリコーゲンの一般用途）、本文、出典 | 用途中の作用対象：グリコーゲンの一般用途を肌の保湿へ外挿しない | [キユーピー：トウモロコシ由来の化粧品原料の例](<https://www.kewpie.co.jp/finechemical/plant/glycogen.html>) |
| フルクトース | 未監査 | 用途：保湿 → 製品の保水、本文 | 保水：COSMILE HUMECTANTを製品の水分に限定 | [COSMILE Europe：FRUCTOSE](<https://cosmileeurope.eu/inci/detail/5723/fructose/>) |
| ヘーゼルナッツ油 | 未監査 | 用途：保湿・エモリエント（肌を柔らかく保つ） → エモリエント（肌を柔らかく保つ） | 用途の範囲：化成品商事の同じ油の原料資料に記載があるエモリエントに限定。独立した保湿効果とはしない | [化成品商事：精製ヘーゼルナッツ油の原料資料](<https://www.kaseihin.co.jp/securewp/wp-content/uploads/2025/06/TX008022_Hazelnut_Oil_Refined_JPN_ver2.pdf>) |
| ホオノキ抽出液 | 未監査 | 用途：保湿 → 保湿用の組み合わせの一部 | 混合：本文が限定した複合原料・配合例の用途を見出しにも反映 | [ホオノキ樹皮の原料例（JP2024005500A）](<https://patents.google.com/patent/JP2024005500A/ja>)、[小林製薬：複合保湿成分の内訳](<https://www.kobayashi.co.jp/seihin/kmn_lq/>) |
| ポリアスパラギン酸ナトリウム | 未監査 | 用途：保湿・整肌 → 製品の保水・整肌、本文 | 保水：COSMILE HUMECTANTを製品の水分に限定 | [COSMILE Europe：SODIUM POLYASPARTATE](<https://cosmileeurope.eu/inci/detail/15043/sodium-polyaspartate/>) |
| ポリイソブテン | 未監査 | 用途：皮膜形成・粘度調整 → 皮膜形成・粘度調整・粉体の結合、本文 | 結合：COSMILE BINDINGの範囲を粉状製品に明記 | [COSMILE Europe：POLYISOBUTENE](<https://cosmileeurope.eu/inci/detail/12319/polyisobutene/>) |
| ポリエチレングリコール/ポリオキシプロピレン/ポリブチレングリコール-8/5/3グリセリン | 未監査 | 用途：保湿 → 製品の保水、本文 | 保水：COSMILE HUMECTANTを製品の水分に限定 | [COSMILE Europe：PEG PPG POLYBUTYLENE GLYCOL 8 5 3 GLYCERIN](<https://cosmileeurope.eu/inci/detail/11304/peg-ppg-polybutylene-glycol-8-5-3-glycerin/>) |
| ポリオキシエチレンポリオキシプロピレングリセリルエーテル(24E.O.)(24P.O.) | 未監査 | 出典 | 用途の範囲：皮膚の保湿は日油の同一仕様、溶剤はCOSMILEと出典ラベルを分離 | [日油：同一24E.O./24P.O.規格の保湿用途（PDF 54ページ）](<https://www.nof.co.jp/files/product/catalog/sogo/20190501.pdf#page=54>)（旧：[日油：化粧品用グリセリン誘導体の規格・用途](<https://www.nof.co.jp/files/product/catalog/sogo/20190501.pdf#page=54>)） |
| マイクロクリスタリンワックス | 未監査 | 用途：硬さ・粘度調整 → 粘度調整・粉体の結合、本文 | 用途の範囲：粘度調整と粉体の結合を別に説明し、同じ出典からスティックの特性を外挿しない | [COSMILE Europe：MICROCRYSTALLINE WAX](<https://cosmileeurope.eu/inci/detail/22305/microcrystalline-wax/>) |
| マルトデキストリン | 未監査 | 用途：結合・吸収 → 粉体の結合・吸収、本文 | 結合：COSMILE BINDINGの範囲を粉状製品に明記 | [COSMILE Europe：MALTODEXTRIN](<https://cosmileeurope.eu/inci/detail/8624/maltodextrin/>) |
| マンゴスチン樹皮エキス | 未監査 | 用途：保湿 → 保湿用の組み合わせの一部 | 混合：本文が限定した複合原料・配合例の用途を見出しにも反映 | [イプサ：CP-S-ME成分（保湿成分）の内訳](<https://www.ipsa.co.jp/on/demandware.static/-/Sites-IPSA-Library/ja_JP/dwf1104c54/mig/release/pdf/20250528_2.pdf>) |
| マンニトール | 未監査 | 用途：保湿・結合 → 製品の保水・肌の保湿・粉体の結合、本文 | 結合：COSMILE BINDINGの範囲を粉状製品に明記 | [COSMILE Europe：MANNITOL](<https://cosmileeurope.eu/inci/detail/8681/mannitol/>) |
| ヤシ脂肪酸アルギニン | 未監査 | 用途：洗浄 → 洗浄用原料の一部 | 混合：本文が限定した複合原料・配合例の用途を見出しにも反映 | [味の素ヘルシーサプライ：ヤシ脂肪酸アルギニン（AR-12）](<https://www.ahs.ajinomoto.com/products/cosme/cosme_list.html>) |
| ライチー種子エキス | 未監査 | 用途：保湿 → 保湿用の組み合わせの一部、本文 | 混合：ウェーブの保湿配合例は複数原料の組み合わせ。オリザ油化の資料は種子の同定に限定 | [オリザ油化：ライチの種子を原料とする抽出物](<https://oryza.co.jp/product/litchi-seed/>)、[ウェーブコーポレーション：ライチー種子エキスの保湿配合例（注1）](<https://wave-b2b.com/product.php?id=239>) |
| (マレイン酸/ビニルアルコール)コポリマーナトリウム | 未監査 | 用途：皮膜形成・結合 → 皮膜形成・粉体の結合、本文 | 結合：COSMILE BINDINGの範囲を粉状製品に明記 | [COSMILE Europe：SODIUM MA VINYL ALCOHOL COPOLYMER](<https://cosmileeurope.eu/inci/detail/14915/sodium-ma-vinyl-alcohol-copolymer/>) |
| 異性化糖 | 未監査 | 用途：保湿 → 製品の保水・保湿（原料例）、本文、出典 | 保水と皮膚の区別：同一INCIの肌の保湿用の原料を別に確認 | [dsm-firmenich：同一INCIの異性化糖の肌の保湿向け原料例](<https://www.dsm-firmenich.com/en/businesses/perfumery-beauty/beauty-care/products/pentavitin.html>) |
| 海塩 | 未監査 | 本文 | 同一INCIの機能と本文の欠落：粒の研磨と整肌は別の用途 | [COSMILE Europe：Sea Salt](<https://cosmileeurope.eu/inci/detail/22800/sea-salt/>) |
| 合成ワックス | 未監査 | 用途：硬さ・粘度調整・結合 → 硬さ・粘度調整・粉体の結合、本文 | 結合：COSMILE BINDINGの範囲を粉状製品に明記 | [COSMILE Europe：SYNTHETIC WAX](<https://cosmileeurope.eu/inci/detail/15771/synthetic-wax/>) |

### 保留と出典への到達性

- 用途保留：オレイン酸(トリエチレングリコール/プロピレングリコール)・酵母培養上澄液・ポリエチレングリコール-20グリセリル。前二者の規格資料は同定用で、化粧品の用途を示さない。3件目は同一の表示に直接対応する規格と用途の組み合わせを確認できていない。植物部位・種の前回の保留も変更しない。
- 直接取得で本文を抽出 507 URL。今回の直接本文抽出不可だが既取得本文あり 86、既取得本文なし 100、404系応答 0、今回の直接記録なし 0。以下は閲覧性・抽出上の保留。別経路で本文確認できた資料や、他の有効な根拠で用途を確認したカードを成分単位の用途保留に含めない。

| 成分 | 参照URL | 直接取得または確認の状況 |
|---|---|---|
| ラウロイルグルタミン酸ジオクチルドデセス-2 | [ahs-amisoft.jp](<https://ahs-amisoft.jp/html/user_data/assets/pdf/others/inci/LGOD-2%28H%29_INCI_JP.pdf>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| アラニン、ココイルアラニンナトリウム | [ajiaminoscience.eu](<https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-AMILITE-ACS-12-E-200729.pdf>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| カムカムエキス | [albion.co.jp](<https://albion.co.jp/site/g/gAAAORC/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| リンゴ酸 | [anzeninfo.mhlw.go.jp](<https://anzeninfo.mhlw.go.jp/anzen/gmsds/6915-15-7.html>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| N-ラウロイル-L-グルタミン酸ジ(コレステリル・ベヘニル・オクチルドデシル) | [beaker.media](<https://beaker.media/jsln_ingredients/552627>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| ポリオキシエチレン・ポリオキシプロピレンデシルテトラデシルエーテル | [blaunon.co.jp](<https://blaunon.co.jp/wp/wp-content/uploads/2022/08/4e56ec8b3ac80b94af997b175d1a4f21.pdf>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| コハク酸ジエトキシエチル | [blaunon.co.jp](<https://blaunon.co.jp/wp/wp-content/uploads/2024/12/a5138ea1f63ad3c6861e7718bfa106b2.pdf>) | 直接抽出不可・既取得本文なし。テキスト抽出ができないPDF。画像資料や文字レイヤーの有無を区別。前回は画像PDF9頁のKDEE該当行を目視。 |
| トゲキリンサイ/ヒヂリメン/ミツイシコンブ/ウスバアオノリ/ワカメエキス | [brand.shiseido.co.jp](<https://brand.shiseido.co.jp/shiseido-perfect-sun-protector-hydro-gelcream-4514254201473.html?cgid=S2_Category_SunProtection>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| イノノツスオブリクウスエキス | [bulk.co.jp](<https://bulk.co.jp/shop/pages/sp_ingredient_beauty>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ポリアクリル酸ナトリウム | [carecreations.basf.us](<https://carecreations.basf.us/files/pdf/Cosmedia-SP_PRES_13-04-2012.WCC.pdf>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| トゲキリンサイ/ミツイシコンブ/ウスバアオノリエキス | [cathy.co.jp](<https://cathy.co.jp/products_series/herbe-de-mer/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| アルキルグリコシド | [chemical.kao.com](<https://chemical.kao.com/content/dam/sites/kao/chemical-kao-com/jpja/pdf/technology/saicm/article_05/SafetySummary_jpja_AG.pdf>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| イソステアリン酸コレステリル | [chemical.kao.com](<https://chemical.kao.com/ja/products/B0011969_ja/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| シクロメチコン | [cir-reports.cir-safety.org](<https://cir-reports.cir-safety.org/view-attachment/?id=dfd2fe01-8d74-ec11-8943-0022482f06a6>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| アミノプロピルジメチコン | [cir-safety.org](<https://cir-safety.org/sites/default/files/FAR_Methicones_032022.pdf>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| アルギン酸ナトリウム、カラギーナン | [cir-safety.org](<https://cir-safety.org/sites/default/files/plpogu092015final.pdf>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| オリーブ油脂肪酸ソルビタン、ジステアリン酸ソルビタン、セスキイソステアリン酸ソルビタン、セスキオレイン酸ソルビタン、トリステアリン酸ソルビタン、モノパルミチン酸ソルビタン、ラウリン酸ソルビタン | [cir-safety.org](<https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| タチバナ果皮エキス | [club.cosmeonline.com](<https://club.cosmeonline.com/product/849>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| ラウロイルグルタミン酸ジオクチルドデセス-2 | [cores-ec.site](<https://cores-ec.site/ceralabo/products/detail/1163>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| イリス根エキス | [corp.orbis.co.jp](<https://corp.orbis.co.jp/wp-content/uploads/2024/03/20240319_clnce.pdf>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| イチヤクソウエキス | [corp.shiseido.com](<https://corp.shiseido.com/jp/newsimg/3051_p1o04_jp.pdf>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ジメチコンクロスポリマー | [cosme-hub.com](<https://cosme-hub.com/ingredients/3015>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| アルキル(C20-22)リン酸、(C20-22)アルコール | [cosmetic-material-database.custhelp.com](<https://cosmetic-material-database.custhelp.com/app/answers/detail/a_id/1352/~/sensanov-wr>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| ジカプリン酸ネオペンチルグリコール | [cosmetic-material-database.custhelp.com](<https://cosmetic-material-database.custhelp.com/app/answers/detail/a_id/559/~/vistanol-npgc>) | 直接抽出不可・既取得本文なし。応答は200だが抽出本文が不足。スクリプト表示等の可能性。 |
| ジモルホリノピリダジノン | [cosmileeurope.eu](<https://cosmileeurope.eu/de/inci/inhaltsstoff/4752/dimorpholinopyridazinone/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| イソステアリン酸ポリエチレングリコール-10 | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/10350/peg-10-isostearate/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ポリオキシエチレンメチルエーテルジメチコン | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/10389/peg-11-methyl-ether-dimethicone/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ヤシ油脂肪酸ポリオキシエチレンソルビタン | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/10616/peg-20-sorbitan-cocoate/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ローマカミツレ花油 | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/1068/anthemis-nobilis-flower-oil/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| パーム核脂肪酸ポリエチレングリコール-45グリセリル | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/10847/peg-45-palm-kernel-glycerides/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ポリオキシエチレンコカミド | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/10946/peg-6-cocamide/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| オレイン酸ポリオキシエチレン(6)ソルビタン | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/10975/peg-6-sorbitan-oleate/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ポリオキシエチレンアラキジルエーテル | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/1106/arachideth-20/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ジイソステアリン酸ポリエチレングリコール | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/11075/peg-8-diisostearate/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ラウリン酸ポリエチレングリコール-80ソルビタン | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/11128/peg-80-sorbitan-laurate/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ポリオキシエチレン・ポリオキシプロピレンジメチルエーテル | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/11191/peg-ppg-14-7-dimethyl-ether/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ポリエチレングリコール/ポリオキシプロピレン/ポリブチレングリコール-8/5/3グリセリン | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/11304/peg-ppg-polybutylene-glycol-8-5-3-glycerin/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| テトライソステアリン酸ペンタエリトリット | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/11374/pentaerythrityl-tetraisostearate/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| カプリルヒドロキサム酸 | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/2579/caprylhydroxamic-acid/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| N-オクタノイルグリシン | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/2595/capryloyl-glycine/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| カラメル | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/2640/caramel/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| パルミトイルトリペプチド-1 | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/26603/palmitoyl-tripeptide-1/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| キイチゴエキス | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/27044/rubus-idaeus-fruit-extract/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ヒバマタエキス | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/5727/fucus-vesiculosus-extract/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| フラーレン | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/5729/fullerenes/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ガラクトアラビナン | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/5746/galactoarabinan/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| レイシエキス | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/5772/ganoderma-lucidum-extract/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ゲンチアナエキス | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/5824/gentiana-lutea-root-extract/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| (ベヘン酸/エイコサン二酸)グリセリル | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/5974/glyceryl-behenate-eicosadioate/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ジベヘン酸グリセリル | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/5987/glyceryl-dibehenate/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ダイズステロール | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/6110/glycine-soja-sterols/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| グリコーゲン、フィトグリコーゲン | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/6112/glycogen/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| プルーン分解物 | [cosmileeurope.eu](<https://cosmileeurope.eu/inci/detail/6952/hydrolyzed-prunus-domestica/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| α-グルカン | [data.epo.org](<https://data.epo.org/publication-server/rest/v1.2/publication-dates/20230419/patents/EP3512955NWB1/document.pdf>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| チューベロース多糖体 | [doi.org](<https://doi.org/10.1111/ics.70124>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| イソステアリルグリセリルペンタエリスリチル、MA・ジイソブチレン共重合体ナトリウム液、パラフェノールスルホン酸ナトリウム(二水和物)、ヒマシ油脂肪酸、フェノールスルホン酸ナトリウム、ポリエチレングリコール/ポリオキシプロピレン-300/55コポリマー | [ec.europa.eu](<https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ピロロキノリンジオントリカルボン酸二ナトリウム | [episteme-net.com](<https://episteme-net.com/products/detail/stemscience_oil>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| エチルパラベン、パラベン、ブチルパラベン、プロピルパラベン、メチルパラベン | [eur-lex.europa.eu](<https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:02009R1223-20160512>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| ベヘン酸グリセリル | [evident-ingredients.com](<https://evident-ingredients.com/products/emulsifiers-co-emulsifiers/evicare-gb>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| オレイン酸フィトステリル | [feelherb.s-herb.com](<https://feelherb.s-herb.com/component_dictionary/c10050/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ジペンタエリトリット脂肪酸エステル(1)、ヘキサ(ヒドロキシステアリン酸/ステアリン酸/ロジン酸)ジペンタエリスリチル、ヘキサヒドロキシステアリン酸ジペンタエリスリチル | [finechemical-cosmetics.nisshin-oillio.com](<https://finechemical-cosmetics.nisshin-oillio.com/news/2520/>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| ジ(カプリル酸/カプリン酸)プロパンジオール | [finechemical-cosmetics.nisshin-oillio.com](<https://finechemical-cosmetics.nisshin-oillio.com/product/detail/413/>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| トリポリヒドロキシステアリン酸ジペンタエリスリチル | [finechemical-cosmetics.nisshin-oillio.com](<https://finechemical-cosmetics.nisshin-oillio.com/product/detail/422/>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| ジペンタエリトリット脂肪酸エステル(1)、ヘキサ(ヒドロキシステアリン酸/ステアリン酸/ロジン酸)ジペンタエリスリチル | [finechemical-cosmetics.nisshin-oillio.com](<https://finechemical-cosmetics.nisshin-oillio.com/product/detail/427/>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| ヘキサヒドロキシステアリン酸ジペンタエリスリチル | [finechemical-cosmetics.nisshin-oillio.com](<https://finechemical-cosmetics.nisshin-oillio.com/product/detail/429/>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| トリイソステアリン酸ポリグリセリル-2 | [finechemical-cosmetics.nisshin-oillio.com](<https://finechemical-cosmetics.nisshin-oillio.com/product/search/>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| ピバリン酸イソデシル | [fuji-kasei-database.com](<https://fuji-kasei-database.com/materials/00347/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| (C13,14)イソパラフィン | [item.rakuten.co.jp](<https://item.rakuten.co.jp/rakuten24/302346/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| イヌリン | [jglobal.jst.go.jp](<https://jglobal.jst.go.jp/detail?JGLOBAL_ID=202302244400240460>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| 水添ヒマシ油、ヒマシ油 | [journals.sagepub.com](<https://journals.sagepub.com/doi/abs/10.1080/10915810701663150>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| シクロメチコン | [journals.sagepub.com](<https://journals.sagepub.com/doi/full/10.1177/1091581811428184>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 403。恒久的な失効とは未確定。 |
| アジピン酸、コハク酸ジエチルヘキシル、セバシン酸ジイソプロピル | [journals.sagepub.com](<https://journals.sagepub.com/doi/full/10.1177/1091581812447203>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 403。恒久的な失効とは未確定。 |
| (アクリレーツ/アクリル酸アルキル(C10-30))クロスポリマー | [journals.sagepub.com](<https://journals.sagepub.com/doi/full/10.1177/1091581817707927>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 403。恒久的な失効とは未確定。出版誌の本文の表1・Useを別経路から照合。 |
| オリーブ油脂肪酸ソルビタン、ジステアリン酸ソルビタン、セスキイソステアリン酸ソルビタン、セスキオレイン酸ソルビタン、トリステアリン酸ソルビタン、モノパルミチン酸ソルビタン、ラウリン酸ソルビタン | [journals.sagepub.com](<https://journals.sagepub.com/doi/full/10.1177/1091581819871877>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 403。恒久的な失効とは未確定。 |
| バチルアルコール | [jp-surfactant.jp](<https://jp-surfactant.jp/proddb/product/30000088/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ポリエチレンワックス | [jp.mitsuichemicals.com](<https://jp.mitsuichemicals.com/jp/special/hi-wax/index.htm>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| エンテロコッカスフェカリス、乳酸桿菌/豆乳発酵液 | [jp.rohto.com](<https://jp.rohto.com/resta/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| α-グルカン | [kankyo-hozen.biz](<https://kankyo-hozen.biz/wp-content/themes/code_kankyou/files/miduha/miduha%20pure%20shampoo_CDT.pdf>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| カリンエキス | [kcia.or.kr](<https://kcia.or.kr/cid/search/ingd_view.php?no=261>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| トゲキリンサイ/ヒヂリメン/ミツイシコンブ/ウスバアオノリ/ワカメエキス | [kohana-cosmetics.jp](<https://kohana-cosmetics.jp/product/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ダイマージリノール酸(フィトステリル/イソステアリル/セチル/ステアリル/ベヘニル) | [matsumoto-trd.com](<https://matsumoto-trd.com/material/materialdetail.php?materialid=2048>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ポリオキシエチレンステアリルエーテルリン酸 | [mhlw-grants.niph.go.jp](<https://mhlw-grants.niph.go.jp/system/files/2006/064041/200637057A/200637057A0012.pdf>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| n-オクチルシリル化ベンガラ、n-オクチルシリル化黒酸化鉄、n-オクチルシリル化酸化チタン | [miyoshiamerica.com](<https://miyoshiamerica.com/products/alt-treatment/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ポリアクリル酸ナトリウム | [my.basf.com](<https://my.basf.com/en-US/pdp/30531250>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| イソステアリン酸水添ヒマシ油、ステアリン酸水添ヒマシ油、トリイソステアリン酸水添ヒマシ油 | [nationalmimatsu.co.jp](<https://nationalmimatsu.co.jp/product-details-ester1.html>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| 水添リゾレシチン | [nipponseika-cosme.com](<https://nipponseika-cosme.com/products/lp70h>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ヒドロキシエチルセルロース | [origin-www.ashland.com](<https://origin-www.ashland.com/industries/personal-and-home-care/oral-care/natrosol-hydroxyethylcellulose>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| ライチー種子エキス | [oryza.co.jp](<https://oryza.co.jp/product/litchi-seed/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| n-オクチルシリル化ベンガラ、n-オクチルシリル化黒酸化鉄 | [patentimages.storage.googleapis.com](<https://patentimages.storage.googleapis.com/aa/85/42/1512da4b9f51df/JP5285984B2.pdf>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| メチルフェニルポリシロキサン | [patentimages.storage.googleapis.com](<https://patentimages.storage.googleapis.com/f2/2b/04/74786863cd52cb/WO2020209169A1.pdf>) | 直接抽出不可・既取得本文なし。テキスト抽出ができないPDF。画像資料や文字レイヤーの有無を区別。前回は画像PDF7頁を直接目視。 |
| ポリエチレンワックス | [patents.google.com](<https://patents.google.com/patent/JP2003201216A/ja>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| アケビ茎エキス | [patents.google.com](<https://patents.google.com/patent/JP2003300818A/ja>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| メチル・トリフロロプロピルシクロポリシロキサン | [patents.google.com](<https://patents.google.com/patent/JP2004059580A/ja>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| 軽質流動イソパラフィン | [patents.google.com](<https://patents.google.com/patent/JP2008184413A/ja>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| ラウリルグリコール酢酸ナトリウム | [patents.google.com](<https://patents.google.com/patent/JP2008231346A/ja>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| トリポリヒドロキシステアリン酸ジペンタエリスリチル | [patents.google.com](<https://patents.google.com/patent/JP2013136546A/ja>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| (アクリル酸/アクリル酸アルキル(C10-30))コポリマー | [patents.google.com](<https://patents.google.com/patent/JP2016023150A/ja>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| (チタン/酸化チタン)焼結物 | [patents.google.com](<https://patents.google.com/patent/JP2021063051A/ja>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| 2-アルキル-N-カルボキシメチル-N-ヒドロキシエチルイミダゾリニウムベタイン | [patents.google.com](<https://patents.google.com/patent/JP2021102586A/ja>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| テトライソブタン | [patents.google.com](<https://patents.google.com/patent/JP2021172607A/en>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| ショ糖脂肪酸エステル、ポリオキシエチレンアルキル(12~15)エーテルリン酸(8E.O.) | [patents.google.com](<https://patents.google.com/patent/JP2022075265A/ja>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| ジメチルシロキサン・メチル(ウンデシルグリセリルエーテル)シロキサン共重合体 | [patents.google.com](<https://patents.google.com/patent/JP2022081227A/ja>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| 高融点マイクロクリスタリンワックス | [patents.google.com](<https://patents.google.com/patent/JP2022110846A/ja>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| ホオノキ抽出液 | [patents.google.com](<https://patents.google.com/patent/JP2024005500A/ja>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| 架橋型アルキルポリエーテル変性シリコーン | [patents.google.com](<https://patents.google.com/patent/JP2024033067A/ja>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| 高融点パラフィン(2) | [patents.google.com](<https://patents.google.com/patent/JP2024093109A/ja>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| ポリオキシブチレン(15)ポリオキシエチレン(44)ジメチルダイマージオールエーテル | [patents.google.com](<https://patents.google.com/patent/JP2026043846A/ja>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| ジピバリン酸トリプロピレングリコール | [patents.google.com](<https://patents.google.com/patent/JP2026146482A/ja>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| (ラウリン酸/ミリスチン酸)トリエタノールアミン | [patents.google.com](<https://patents.google.com/patent/JP2537060B2/ja>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| 架橋ポリスチレン | [patents.google.com](<https://patents.google.com/patent/JP3587759B2/ja>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| ポリオキシブチレンポリグリセリンステアリルエーテル | [patents.google.com](<https://patents.google.com/patent/JP4630496B2/ja>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| ポリオキシブチレンポリグリセリンステアリルエーテル | [patents.google.com](<https://patents.google.com/patent/JP4889260B2/ja>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| イソステアリン酸ポリオキシエチレンソルビタン、ステアリン酸ポリエチレングリコール-6ソルビタン | [patents.google.com](<https://patents.google.com/patent/JP5053557B2/ja>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| ポリオキシエチレン・メチルポリシロキサン共重合体 | [patents.google.com](<https://patents.google.com/patent/JP5666817B2/ja>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| 重質流動イソパラフィン | [patents.google.com](<https://patents.google.com/patent/JP5855330B2/ja>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| ポリオキシエチレン・ポリオキシプロピレンジメチルエーテル | [patents.google.com](<https://patents.google.com/patent/JP5927328B2/ja>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| 高融点パラフィン(2) | [patents.google.com](<https://patents.google.com/patent/JP6793531B2/ja>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| n-オクチルシリル化ベンガラ、n-オクチルシリル化黒酸化鉄、黄酸化鉄、酸化鉄 | [patents.google.com](<https://patents.google.com/patent/JP6815066B2/ja>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| (ジメチルアクリルアミド/アクリロイルジメチルタウリンナトリウム)クロスポリマー | [patents.google.com](<https://patents.google.com/patent/JP7076373B2/ja>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| (チタン/酸化チタン)焼結物 | [patents.google.com](<https://patents.google.com/patent/JP7365193B2/ja>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| トリイソステアリン酸トリメチロールプロパン | [patents.google.com](<https://patents.google.com/patent/JP7714326B2/ja>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| イソステアリルアルコール、水添ナタネ油アルコール | [patents.google.com](<https://patents.google.com/patent/JP7886118B2/ja>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| イソステアリン酸水添ヒマシ油、炭酸ジアルキル(14,15)、ヒドロキシステアリン酸コレステリル | [patents.google.com](<https://patents.google.com/patent/JP7907037B2/en>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| n-オクチルシリル化酸化チタン | [patents.google.com](<https://patents.google.com/patent/JPWO2003015723A1/en>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| グルコシルルチン | [patents.google.com](<https://patents.google.com/patent/KR102301123B1/en>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| アクリレーツ・酢酸ビニル共重合体 | [patents.google.com](<https://patents.google.com/patent/US11291618B2/en>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| テトラヒドロテトラメチルシクロテトラシロキサン | [patents.google.com](<https://patents.google.com/patent/WO2022019144A1/ja>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| アルキル-1,3-ジメチルブチルエーテル、イソヘキサデカン | [patents.google.com](<https://patents.google.com/patent/WO2024095918A1/en>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| シリコーン樹脂 | [patents.google.com](<https://patents.google.com/patent/WO2024228379A1>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| ジオレス-8リン酸ナトリウム | [patents.google.com](<https://patents.google.com/patent/WO2025205042A1/ja>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| アクアフィルスドロミエ培養液 | [pierrefabreformed.com](<https://pierrefabreformed.com/en/asset/c-restoretm-avene>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| 銅クロロフィリンナトリウム | [precision.fda.gov](<https://precision.fda.gov/uniisearch/srs/unii/1D276TYV9O>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 403。恒久的な失効とは未確定。 |
| ジベヘン酸グリセリル | [webprod.hc-sc.gc.ca](<https://webprod.hc-sc.gc.ca/nhpid-bdipsn/ingredReq?id=15985&lang=eng>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| ボタンエキス | [www.anvj.co.jp](<https://www.anvj.co.jp/docs/2019%E6%A4%8D%E7%89%A9%E5%9B%B3%E9%91%91%E5%85%A8%E6%88%90%E5%88%86.pdf>) | 直接抽出不可・既取得本文なし。テキスト抽出ができないPDF。画像資料や文字レイヤーの有無を区別。 |
| パルミチン酸デキストリン | [www.chiba-seifun.co.jp](<https://www.chiba-seifun.co.jp/ct01/sc01_10/sc01_10_1/>) | 直接抽出不可・既取得本文なし。応答は200だが抽出本文が不足。スクリプト表示等の可能性。 |
| ポリクオタニウム-6 | [www.cir-safety.org](<https://www.cir-safety.org/sites/default/files/polyqu092021.pdf>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| アスパラゴプシスアルマタエキス | [www.cir-safety.org](<https://www.cir-safety.org/sites/default/files/redalg092021FR.pdf>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| シア脂油 | [www.cir-safety.org](<https://www.cir-safety.org/sites/default/files/shea092017final.pdf>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| トリイソステアリン酸グリセリル、トリベヘン酸グリセリル | [www.cir-safety.org](<https://www.cir-safety.org/sites/default/files/trygly122017FAR.pdf>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ジポリヒドロキシステアリン酸ポリエチレングリコール-30 | [www.crodabeauty.com](<https://www.crodabeauty.com/en-gb/formulations/formulation/3000-sprayable-emulsion-wo>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 403。恒久的な失効とは未確定。 |
| コハク酸ジエチルヘキシル | [www.crodabeauty.com](<https://www.crodabeauty.com/en-gb/products/product/2505-crodamol_1_osu>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 403。恒久的な失効とは未確定。 |
| オレイン酸エチル | [www.crodabeauty.com](<https://www.crodabeauty.com/en-gb/products/product/507-crodamol_1_eo>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 403。恒久的な失効とは未確定。 |
| ジポリヒドロキシステアリン酸ポリエチレングリコール-30 | [www.crodabeauty.com](<https://www.crodabeauty.com/ja-jp/products/product/701-cithrol_1_dphs>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 403。恒久的な失効とは未確定。 |
| トゲキリンサイ/ミツイシコンブ/ウスバアオノリエキス | [www.ichimaru.co.jp](<https://www.ichimaru.co.jp/cosmetics/88>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ボタンエキス | [www.ichimaru.co.jp](<https://www.ichimaru.co.jp/dev/cosmetics/126>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| レモングラス葉/茎エキス | [www.ichimaru.co.jp](<https://www.ichimaru.co.jp/dev/cosmetics/222>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| サクラ葉エキス | [www.ichimaru.co.jp](<https://www.ichimaru.co.jp/dev/cosmetics/248>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ホップエキス | [www.ichimaru.co.jp](<https://www.ichimaru.co.jp/dev/cosmetics/66>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| クエン酸トリエチル | [www.jungbunzlauer.com](<https://www.jungbunzlauer.com/application/deodorants/>) | 直接抽出不可・既取得本文なし。応答は200だが抽出本文が不足。スクリプト表示等の可能性。 |
| トリイソステアリン酸トリメチロールプロパン | [www.kak.co.jp](<https://www.kak.co.jp/product/plant_petroleum_derived_ester/item_33>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ヘーゼルナッツ油 | [www.kaseihin.co.jp](<https://www.kaseihin.co.jp/securewp/wp-content/uploads/2025/06/TX008022_Hazelnut_Oil_Refined_JPN_ver2.pdf>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| フィトグリコーゲン | [www.kewpie.co.jp](<https://www.kewpie.co.jp/finechemical/pdf/plant/glycogen_sds.pdf>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ホオノキ抽出液 | [www.kobayashi.co.jp](<https://www.kobayashi.co.jp/seihin/kmn_lq/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| アセロラ果実エキス | [www.kohgendo.com](<https://www.kohgendo.com/brand/the_skinwake/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| アセチルヒドロキシプロリン | [www.kyowahakko-bio.co.jp](<https://www.kyowahakko-bio.co.jp/rd/aminonavi/function/modal_23.html>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| アルテア根エキス | [www.lipoid-kosmetik.com](<https://www.lipoid-kosmetik.com/wp-content/plugins/lipkos-product-finder/public/pdf.php?id=12612&single=1>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ポリオキシプロピレンメチルグルコシド | [www.lubrizol.com](<https://www.lubrizol.com/solutions/products/beauty/detail-pages/glucam-p-10-humectant>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| (アクリル酸/アクリル酸アルキル(C10-30))コポリマー | [www.lubrizol.com](<https://www.lubrizol.com/solutions/products/beauty/detail-pages/pemulen-tr-1-polymer>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 403。恒久的な失効とは未確定。 |
| アセチルヘキサペプチド-8 | [www.lubrizol.com](<https://www.lubrizol.com/solutions/products/beauty?product+range=Peptides+%26+molecules>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 403。恒久的な失効とは未確定。 |
| ショ糖脂肪酸エステル | [www.m-chemical.co.jp](<https://www.m-chemical.co.jp/products/departments/mcc/food/product/1200072_9356.html>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。 |
| ウメ果実エキス | [www.maruzenpcy.co.jp](<https://www.maruzenpcy.co.jp/english/product/cosmetics/ume/>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| イソステアリルグリセリルペンタエリスリチル、イリス根エキス、オレンジラフィー油、シソ葉エキス、テトラヒドロテトラメチルシクロテトラシロキサン、2-アルキル-N-カルボキシメチル-N-ヒドロキシエチルイミダゾリニウムベタイン、ポリアクリル酸塩、ラフィノース水和物、ローズヒップ油、高融点パラフィン(2)、飽和脂肪酸グリセリル | [www.mhlw.go.jp](<https://www.mhlw.go.jp/content/000839905.pdf>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| イソステアリン酸ポリオキシエチレン水添ヒマシ油、ジイソステアリン酸ポリエチレングリコール、ジステアリン酸ポリエチレングリコール、ステアリン酸ポリエチレングリコール、ステアリン酸ポリオキシエチレングリセリル、テトラオレイン酸ポリオキシエチレンソルビット、トリイソステアリン酸ポリエチレングリコール-50水添ヒマシ油、トリイソステアリン酸ポリオキシエチレングリセリル、ポリオキシエチレンコレステリルエーテル、ポリオキシエチレンステアリルエーテル、ポリオキシエチレンセチルエーテル、ポリオキシエチレンフィトステロール、ポリオキシエチレンベヘニルエーテル、ポリオキシエチレンラウリルエーテル | [www.nihon-emulsion.co.jp](<https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf>) | 直接抽出不可・既取得本文なし。テキスト抽出ができないPDF。画像資料や文字レイヤーの有無を区別。前回取得した画像PDFの該当表等、既存記録で本文を照合。 |
| テトライソステアリン酸ソルベス-30 | [www.nof.co.jp](<https://www.nof.co.jp/contents/cosmeticlounge/material/unioxst30is.html>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ポリオキシエチレン・ポリオキシプロピレンデシルテトラデシルエーテル | [www.nof.co.jp](<https://www.nof.co.jp/contents/cosmeticlounge/pdf/cosmetics_general_catalog.pdf>) | 直接抽出不可・既取得本文なし。取得上限を超過。リンク失効とは別。 |
| ディオスコレアパンタイカ根エキス、桑黄抽出液 | [www.sansho-pharma.com](<https://www.sansho-pharma.com/products/materialslist/pdf/sanshopharma_materialslist.pdf>) | 直接抽出不可・既取得本文なし。取得上限を超過。リンク失効とは別。メーカー資料の索引本文を照合。PDF通しの直接取得は未完。 |
| アルキルグリコシド | [www.seppic.com](<https://www.seppic.com/el/product/montanov-l>) | 直接抽出不可・既取得本文なし。応答は200だが抽出本文が不足。スクリプト表示等の可能性。メーカーの該当製品の索引本文も参照。直接HTML本文を抽出した扱いにはしない。 |
| キシリチルグルコシド | [www.seppic.com](<https://www.seppic.com/en-DE/product/aquaxyl/01t20000000YnTdAAK>) | 直接抽出不可・既取得本文なし。応答は200だが抽出本文が不足。スクリプト表示等の可能性。メーカー公式ページの表示本文を別経路で照合。三成分のINCIと複合保湿の範囲を確認。 |
| (C14-22)アルコール | [www.seppic.com](<https://www.seppic.com/en-DE/product/montanov-l>) | 直接抽出不可・既取得本文なし。応答は200だが抽出本文が不足。スクリプト表示等の可能性。メーカーの該当製品の索引本文も参照。直接HTML本文を抽出した扱いにはしない。 |
| (アクリル酸ヒドロキシエチル/アクリロイルジメチルタウリンナトリウム)コポリマー | [www.seppic.com](<https://www.seppic.com/en-DE/product/sepinov-emt10>) | 直接抽出不可・既取得本文なし。応答は200だが抽出本文が不足。スクリプト表示等の可能性。メーカーの該当製品の索引本文も参照。直接HTML本文を抽出した扱いにはしない。 |
| アラビアゴム | [www.seppic.com](<https://www.seppic.com/en-DE/product/solagum-ax>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。メーカーの該当製品の索引本文も参照。直接HTML本文を抽出した扱いにはしない。 |
| (アクリルアミド/アクリロイルジメチルタウリンナトリウム)コポリマー | [www.seppic.com](<https://www.seppic.com/en-IN/product/simulgel-600>) | 直接抽出不可・既取得本文なし。応答は200だが抽出本文が不足。スクリプト表示等の可能性。メーカーの該当製品の索引本文も参照。直接HTML本文を抽出した扱いにはしない。 |
| ポリアクリレート-13 | [www.seppic.com](<https://www.seppic.com/en-IT/product/sepiplus-400>) | 直接抽出不可・既取得本文なし。応答は200だが抽出本文が不足。スクリプト表示等の可能性。メーカーの該当製品の索引本文も参照。直接HTML本文を抽出した扱いにはしない。 |
| (アクリル酸ヒドロキシエチル/アクリロイルジメチルタウリンナトリウム)コポリマー | [www.seppic.com](<https://www.seppic.com/en-US/product/simulgel-fl>) | 直接抽出不可・既取得本文なし。応答は200だが抽出本文が不足。スクリプト表示等の可能性。メーカーの該当製品の索引本文も参照。直接HTML本文を抽出した扱いにはしない。 |
| ポリアクリルアミド | [www.seppic.com](<https://www.seppic.com/pt-BR/product/sepigel-305>) | 直接抽出不可・既取得本文なし。時間内に本文を取得できず。メーカーの該当製品の索引本文も参照。直接HTML本文を抽出した扱いにはしない。 |
| メチルトリメチコン | [www.shinetsusilicone-global.com](<https://www.shinetsusilicone-global.com/guide/cosme/products/kp-549/>) | 直接抽出不可・既取得本文あり。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| メチルトリメチコン | [www.shinetsusilicone-global.com](<https://www.shinetsusilicone-global.com/products/personalcare/pdf/TMF/TMF-1.5.pdf>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| セチルポリエチレングリコール/ポリオキシプロピレン-10/1ジメチコン、ポリエチレングリコール-9ポリジメチルシロキシエチルジメチコン、ポリエチレングリコール/ポリオキシプロピレン-20/22ブチルエーテルジメチコン | [www.shinetsusilicone-global.com](<https://www.shinetsusilicone-global.com/products/personalcare/products/polyether_modified_silicones.shtml>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| (ジメチコン/ビニルジメチコン)クロスポリマー、架橋型アルキルポリエーテル変性シリコーン、軽質イソパラフィン | [www.shinetsusilicone-global.com](<https://www.shinetsusilicone-global.com/products/personalcare/products/silicone_gels.shtml>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| ヒキオコシエキス(1) | [www.shiseido.co.jp](<https://www.shiseido.co.jp/sw/onlinestore/servicegarden/beautytopics/20260512/article01.html>) | 直接抽出不可・既取得本文あり。時間内に本文を取得できず。 |
| (ジメチコン/ビニルジメチコン)クロスポリマー | [www.silicone.jp](<https://www.silicone.jp/guide/cosme/products/ksg-15/>) | 直接抽出不可・既取得本文なし。応答は200だが抽出本文が不足。スクリプト表示等の可能性。 |
| 架橋型ポリエーテル変性シリコーン混合物 | [www.silicone.jp](<https://www.silicone.jp/guide/cosme/products/ksg-210/>) | 直接抽出不可・既取得本文なし。応答は200だが抽出本文が不足。スクリプト表示等の可能性。 |
| 架橋型アルキルポリエーテル変性シリコーン | [www.silicone.jp](<https://www.silicone.jp/guide/cosme/products/ksg-310/>) | 直接抽出不可・既取得本文なし。応答は200だが抽出本文が不足。スクリプト表示等の可能性。 |
| 軽質イソパラフィン | [www.silicone.jp](<https://www.silicone.jp/guide/cosme/products/ksg-42a/>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 503。恒久的な失効とは未確定。 |
| 架橋型シリコーン・網状型シリコーンブロック共重合体 | [www.silicone.jp](<https://www.silicone.jp/guide/cosme/products/ksp-100/>) | 直接抽出不可・既取得本文なし。応答は200だが抽出本文が不足。スクリプト表示等の可能性。 |
| アルキル(C20-22)リン酸、(C20-22)アルコール | [www.specialchem.com](<https://www.specialchem.com/cosmetics/product/seppic-sensanov-wr>) | 直接抽出不可・既取得本文なし。直接取得時にHTTP 403。恒久的な失効とは未確定。 |

### 検証

- `npm run guide:build`、`npm run guide:check`、`npm run ingredients:check`、`npm run search:verify` 396ケース、`npm test` 187件、`git diff --check` 合格。
- 生成HTMLと展開辞書は643件で一致。全959件のID・五十音順と旧アンカー881件、索引・カード外HTMLは維持。対象外316カード、商品・男女の原本、既存の選択・検索・成分解説へのリンクは変更なし。
- 変更は辞書、この台帳、既存コマンドで再生成したHTMLのみ。main・本番・独立監査固定版は変更せず、マージや履歴書き換えも行っていない。

## 第4回独立監査：個別指摘の是正

固定監査対象・開始コミット：`fa73cddd47583be75a03786ac1b1daa9f88347bb`。開始時の main：`54c0e5da1fd868cda3afd58f15c567b4969af75a`。原報 `ingredient-audit-round04.md` v10（2026-12-05）。50件中、問題なし31、軽微19、重大・根拠確認不能0。19件は下表に個別記録。一次の用途資料と背景資料を区別し、薬用規格・特許・メーカーの混合原料を一般的な化粧品用途に外挿しない。

| 台帳・成分 | 点検した主張と掲載出典の箇所／是正した内容 | 判定 |
|---|---|---|
| 119 カフェイン | [COSMILE](https://cosmileeurope.eu/inci/detail/2351/caffeine/) Function欄 SKIN CONDITIONING→整肌。コーヒー豆／茶葉の二つの含有例と化合物の説明は [EFSA](https://www.efsa.europa.eu/en/corporate/pub/efsaexplainscaffeine150527) “What is caffeine?” で確認し追加。食用資料から外用作用は推定しない。 | 追加出典 |
| 120 カプリルヒドロキサム酸 | [AICIS](https://cdnservices.industrialchemicals.gov.au/statements/EVA00022%20-%20Evaluation%20Statement%20-%2022%20December%202022.pdf#page=10) 同物質の評価、化学名N-hydroxyoctanamide・化学構造／キレートの記載。製造原料まで示唆する「由来」を構造の対応に修正。[COSMILE](https://cosmileeurope.eu/inci/detail/2579/caprylhydroxamic-acid/) CHELATING は製品の安定性・外観と金属イオン。 | 追加・限定 |
| 126 ガラクトアラビナン | [CIR](https://incipedia.personalcarecouncil.org/view-attachment/?id=0334b6a1-8c74-ec11-8943-0022482f06a6#page=29) 表1 Galactoarabinan行でカラマツ属の抽出／多糖類を確認。[COSMILE](https://cosmileeurope.eu/inci/detail/5746/galactoarabinan/) FILM FORMINGは皮膚・毛髪等の皮膜。乾燥のタイミングには言及がないため限定。 | 追加・限定 |
| 127 カラメル | [COSMILE](https://cosmileeurope.eu/inci/detail/2640/caramel/) COLORANT・背景欄→褐色着色。[米国規則§73.2085(a)(b)](https://www.law.cornell.edu/cfr/text/21/73.2085) 化粧品用途と同一の定義・規格を参照し、[§73.85(a)(1)](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-73/subpart-A/section-73.85) の糖質の加熱による褐色原料の定義をリンク。食品規格の他の規定は外挿しない。 | 追加出典 |
| 130 カルナウバロウ | [EU規格 E903](https://faolex.fao.org/docs/pdf/eur82156.pdf#page=153) Definition・Description→カルナウバヤシの葉・葉芽、硬いロウ。[COSMILE](https://cosmileeurope.eu/inci/detail/3787/copernicia-cerifera-cera/) FILM FORMING・EMOLLIENT→皮膜と肌を柔らかく保つ用途。食品規格は由来と性状だけ。 | 追加出典 |
| 133 カンゾウ抽出末 | [JCIA PDF26頁、連番613・520321](https://www.jcia.org/user/common/download/business/ingredients/qdlnl.pdf#page=26) の規格→甘草根／根茎・水抽出・抽出物（単離成分ではない）。[ヴァーナル](https://www.vernal.co.jp/shop/g/g158533/) 当該成分行の「湿潤剤」は作用対象を特定しない。見出しも薬用洗顔料の例、本文の「うるおいを保つ」は削除。 | 限定 |
| 136 キイチゴエキス | [外原規 PDF998頁 キイチゴエキス](https://www.pmda.go.jp/files/000240227.pdf#page=998) の本文→部外品規格の Rubus idaeus の果実。[COSMILE](https://cosmileeurope.eu/inci/detail/27044/rubus-idaeus-fruit-extract/) のFruit欄とSKIN CONDITIONING→同種・同部位の化粧品原料の用途。他規格を未確認のまま例示しない。 | 追加・限定 |
| 139 キシリチルグルコシド | [COSMILE](https://cosmileeurope.eu/inci/detail/17014/xylitylglucoside/) Substance information→キシリトールとグルコース、HUMECTANT→製品保水、SKIN CONDITIONING→肌を整える。[Seppic技術資料PDF11頁](https://img.cosmeticsandtoiletries.com/files/base/allured/all/document/2023/01/Seppic_REVISED_DOWNLOAD.63c9a5e02136e.pdf#page=11) INCI NAME／CLAIMS→AQUAXYLの三成分と混合物の肌保湿。同社公式商品ページは直接本文抽出不可のため閲覧できた資料を追加。単独試験にしない注記は保持。 | 追加出典 |
| 145 クマザサエキス | [外原規PDF1091頁](https://www.mhlw.go.jp/content/000839905.pdf#page=1091) クマザサエキスの定義→Sasa veitchii の葉とエタノール溶液。[COSMILE](https://cosmileeurope.eu/inci/detail/14192/sasa-veitchii-leaf-extract/) の葉・溶媒抽出欄／SKIN CONDITIONING→同一葉由来の整肌。部外品規格に限定して学名を示し、部位「など」や未確認の他規格／溶媒差の主張を削除。 | 追加・限定 |
| 146 グリコーゲン | [ChEBI 28087の定義（ZFIN）](https://www.zfin.org/action/ontology/term/CHEBI:28087)→ブドウ糖残基の分岐多糖。[COSMILE](https://cosmileeurope.eu/inci/detail/6112/glycogen/) HUMECTANT／SKIN CONDITIONING→製品保水と肌の整肌を分離。具体的な出典のない原料規格差の付記は削除。 | 追加・限定 |
| 147 クリサンテルムインジクムエキス | [Kew](https://mpns.science.kew.org/mpns-portal/plantDetail?dbs=wcsCmp&plantId=3116248) の該当学名と Asteraceae→キク科。[COSMILE](https://cosmileeurope.eu/inci/detail/3151/chrysanthellum-indicum-extract/) 原料名／SKIN CONDITIONING→同植物抽出物と整肌。商品原文の括弧書きは配合例の同定だけに使用し個別注記を保持。 | 追加出典 |
| 150 グリセリン脂肪酸エステル | [花王PDF1頁§1–2・2頁§3](https://chemical.kao.com/content/dam/sites/kao/chemical-kao-com/jpja/pdf/technology/saicm/article_05/SafetySummary_jpja_GMFAE.pdf) はモノ脂肪酸のみ、乳化／安定化と代表2種の物性比較。見出しにも「モノエステルの例」。[CIR 表1](https://www.cir-safety.org/sites/default/files/monoglyceryl%20monoesters.pdf#page=12) のモノ・ジ・トリの構造例を総称の根拠に追加。性質の説明は比較が確認できたモノエステルに限定。 | 限定・追加 |
| 151 グリチルリチン酸アンモニウム | [EMA PDF5頁§1.1](https://www.ema.europa.eu/en/documents/herbal-report/draft-assessment-report-glycyrrhiza-glabra-l-gycyrrhiza-inflata-bat-glycyrrhiza-uralensis-fisch-radix-revision-1_en.pdf#page=5) は甘草とグリチルリチン酸の関係のみ。[COSMILE](https://cosmileeurope.eu/inci/detail/904/ammonium-glycyrrhizate/) Substance informationと機能欄でアンモニウム塩・整肌、[別項目](https://cosmileeurope.eu/inci/detail/4862/dipotassium-glycyrrhizate/) Substance informationで比較対象のジカリウム塩を確認し、塩の出自は推定しない。 | 追加出典 |
| 152 グルコース | [WHO国際薬局方](https://digicollections.net/phint/en/d/Jb/6.1.167.html) 名称・Solubility→別名と水溶性。[FDA掲載の仕様説明](https://www.accessdata.fda.gov/drugsatfda_docs/label/2013/018883s044%2C020171s026lbl.pdf#page=7) DESCRIPTIONで単糖（ヘキソース）の化学的同定。[COSMILE](https://cosmileeurope.eu/inci/detail/5897/glucose/) HUMECTANT→製品保水。医薬品の用途は引用しない。 | 追加出典 |
| 154 グルコシルヘスペリジン | [TOPCO](https://www.topcocorp.com/jp/product/detail/sales1_cosmetic_Alpha_Glucosyl_Hesperidin) 同一INCI・概要→柑橘由来ヘスペリジンとグルコースの結合。[COSMILE](https://cosmileeurope.eu/inci/detail/5903/glucosyl-hesperidin/) HUMECTANT・SKIN CONDITIONING→製品保水と整肌。原料資料の効能主張は転用しない。 | 追加出典 |
| 155 グルコシルルチン | [PubChemLite](https://pubchemlite.lcsb.uni.lu/e/compound/5489459) 同一CID名・構造図→ルチンとグルコースの結合。[特許 KR102301123B1](https://patents.google.com/patent/KR102301123B1/en) Description・実施例1・請求項の混合抗酸化剤→製品内レチノールの安定化。対象と組み合わせの条件を見出しにも出し、直接閲覧できる構造図への導線を追加。 | 追加・限定 |
| 156 グルコマンナン | [CIR 表1](https://incipedia.personalcarecouncil.org/view-attachment/?id=0334b6a1-8c74-ec11-8943-0022482f06a6#page=29) 当該行→マンノース・グルコースの多糖、[E425(ii)](https://eur-lex.europa.eu/eli/reg/2012/231/2022-09-01/eng) Definition/Solubility→コンニャク由来規格に限定した水との親和性。[COSMILE](https://cosmileeurope.eu/inci/detail/5887/glucomannan/) SKIN CONDITIONING／PROTECTING→整肌／皮膚保護。 | 追加・限定 |
| 157 グルコン酸亜鉛 | [COSMILE](https://cosmileeurope.eu/inci/detail/17111/zinc-gluconate/) Substance information・DEODORANT・SKIN CONDITIONING→グルコン酸塩・防臭・整肌。製造原料とも取れる「糖に由来する」は削除し、亜鉛塩の同定と用途は維持。 | 限定 |
| 165 ゲットウ葉エキス | [Kew](https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:872083-1) Classification→ショウガ科。[COSMILE](https://cosmileeurope.eu/inci/detail/21480/alpinia-zerumbet-leaf-extract/) Used plant parts・Type of preparation→葉の抽出物、ANTI-SEBUM→皮脂が気になる肌向けの用途。比較する精油の根拠のないプロセスは本文から削除。 | 追加・限定 |

Workの差分監査用：上表の19成分が独立監査済み200のうち個別是正で変更した全成分。水平展開の変更は別途記録する。

検証：既存 `guide:build`・`guide:check`・`ingredients:check`・`search:verify`（396検索）・`npm test`（187件合格）・`git diff --check` に合格。展開後の辞書と生成HTMLは対象643件で一致。変更は上表の19カードのみで固有注記・商品掲載リンクを保持。959 ID・順序・旧アンカー881・索引・カード外表示・対象外316カードは変更なし。用途保留3件・同一URL重複0件を維持。
