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

## 第4回独立監査：全643成分への主張別点検

基点 `fa73cddd47583be75a03786ac1b1daa9f88347bb`。調査対象は v0.9.44 で用途未解説だった643成分。前回確認済みも対象に含む。個別是正19成分と区別して、この節では水平展開で確認した主張と差分を記録する。Work独立監査済み200件は第1〜4回の報告書の項目名を照合して定義する。

### 前回の見落としと点検手順の変更

| 前回どこで見落としたか | 今回の検出方法 |
|---|---|
| 用途の根拠URLがあればカード全体が支持されるように扱った。背景を別の列に分けず、構造や植物科名なども用途資料で裏付け済みに見えた。 | 見出し・本文・注記を列挙した上で、同じ文の定義、由来、構造、性状、用途を個別命題に分ける。各命題に直接支持する本文のページ・行・節の特定が要る。 |
| 辞書と生成表示の一致は崩れた注記を検知できるが、同じ限定不足をそのまま出力しても一致判定を通る。 | 見出しと本文で作用対象／規格／単独か混合かを別々に検証。本文だけにある限定がなくても見出し単体で読めるか確認。 |
| 「保湿」「酸化防止」等の対象をキーワードで拾っていたため、「うるおいを保つ」など同義表現や目的語の欠落を逃した。 | 述語ごとに目的語を抽出し、製品・配合成分・皮膚・毛髪・混合原料のいずれかを出典の定義と比較する。出典が作用対象を特定しないときは肌の作用に置き換えない。 |
| 機能欄がない出典を一般知識で補い、原料企業の別製品、薬用規格や類似INCIの背景が混ざり得た。 | 同じ表示名・INCIか、別規格・混合原料か、構造説明と実際の製法かを最初に区別する。種・部位・溶媒・CAS・配合目的は該当する資料の同じ行から採る。製造例／規格例はその旨を表示する。 |
| URLが到達すること、過去に別経路で本文を見たこと、読者が掲載リンクから直接読めることを別々に記録しなかった。 | 読者のリンクと検証経路を分離。HTTP 200でも認証画面・JS枠・目次のみ・本文不明や抄録だけなら本文照合完了に数えない。正しい同一文書か、同じ物質を扱う読める資料かを記録。 |
| 前回の集計はカード単位で、個々の主張がすべて検査対象になったかを再現できなかった。 | 元と最終データの表現を採取し、各見出し・文・注記の番号を保持する。複数主張があれば同じ番号を複数行に使う。対応のない文・根拠なしの支持判定を抽出してレビューし、生成HTMLも別に突合する。 |

「現行で支持」「追加出典で支持」「範囲を限定」「削除」「判断保留」を主張単位で記録する。「記録上の注意」は用途を推定しないなどの編集上の境界であり、有効性の裏付けとして数えない。用途保留と、用途は載せられるが背景命題のみ未確認の保留を区別する。書き換えで有用な記述を一律には落とさず、一次資料の追加を先に検討する。

<!-- round04-claims-result-start -->

### 点検・変更の集計
対象 643 成分／命題別判定を記入 643 成分／保留なし 632 成分／保留を含む 11 成分／未点検 0 成分。台帳の初回調査結果と別の集計。水平展開において起点から変更したカードのうち本記録の対象は 575 成分。Work の既監査200への水平展開差分 156 成分。
| 類型（命題数） | 現行で支持 | 追加出典で支持 | 範囲を限定 | 削除 | 判断保留 | 記録上の注意 |
|---|---:|---:|---:|---:|---:|---:|
| 作用対象 | 445 | 90 | 261 | 1 | 1 | 0 |
| 分類 | 16 | 43 | 0 | 0 | 1 | 0 |
| 定義 | 19 | 29 | 7 | 2 | 0 | 0 |
| 性状 | 30 | 40 | 8 | 2 | 0 | 0 |
| 構造 | 144 | 233 | 33 | 1 | 0 | 1 |
| 注記 | 5 | 8 | 0 | 0 | 0 | 7 |
| 用途 | 51 | 37 | 47 | 0 | 6 | 0 |
| 由来 | 52 | 48 | 7 | 0 | 0 | 0 |
| 製法 | 30 | 38 | 5 | 0 | 1 | 0 |
| 規格 | 40 | 64 | 25 | 5 | 0 | 7 |
| 部位 | 81 | 38 | 9 | 1 | 1 | 0 |
| 閲覧性 | 0 | 0 | 0 | 0 | 0 | 4 |
| 限定 | 17 | 27 | 12 | 4 | 1 | 68 |


### 検証・提出記録
- 個別是正19成分のコミットは `1dbf098e4beede42d3fc6467a78a2108b863ca3a`。水平展開は、そのコミットの子にあたる本節を含む独立コミットを最終監査点とする。
- 水平展開で変更した575カードの内訳は、見出し・本文・注記のいずれかを変更した423カードと、出典欄のみ変更した152カード。命題ごとに数えると、追加根拠で支持した695、範囲を限定した414、削除した16。限定・削除・保留を少なくとも一つ記録した成分は338（重複なし）。追加根拠の補強と事実の訂正は同じ数にしない。
- 保留は11成分の11命題。そのうちカード全体で「用途の確認中」を表示するのは、オレイン酸(トリエチレングリコール/プロピレングリコール)とポリエチレングリコール-20グリセリルの2成分。残る9成分は背景または一部用途の保留。酵母培養上澄液は同一表示の用途例が確認できたため解消した。
- 変更カードは開始コミットとの比較で合計591成分（個別是正・水平展開の重複を除く）。Workの独立監査済み200成分のうち変更172成分（個別是正19、水平展開156、重複3）。後日の差分監査は個別是正表と下記の変更欄に加え、開始点とこの最終監査点とのコード差分を用いる。
- 最終状態で `npm run guide:build`、`npm run guide:check`、`npm run ingredients:check`、`npm run search:verify`（396ケース）、`npm test`（187件合格、失敗0）、`git diff --check` に合格。展開辞書と生成HTMLは対象643件で一致、同一出典URLのカード内重複0。カード959・順序・旧アンカー881・索引・カード外表示・対象外316カード・商品配合例を保持。変更は辞書、生成HTML、この台帳のみ。

### 水平展開の変更成分とWork差分
| 水平展開で変更した成分 | Work 監査回 | 変更欄 |
|---|---|---|
| アーモンド油 | 第1回 | 出典 |
| アクアフィルスドロミエエキス液 | 第1回 | 本文 |
| アクアフィルスドロミエ培養液 | 第1回 | 出典 |
| アクリル酸・メタクリル酸アルキル共重合体 | 第1回 | 見出し・注記 |
| アクリレーツ・酢酸ビニル共重合体 | 第1回 | 出典 |
| アクリロイルジメチルタウリンアンモニウム・ビニルピロリドン共重合体 | 第1回 | 見出し・本文・出典 |
| アラニン | 第1回 | 本文・出典 |
| アラビアゴム | 第1回 | 見出し・本文・注記・出典 |
| アルガンオイル | 第1回 | 見出し・本文・注記・出典 |
| アルギン酸ナトリウム | 第1回 | 見出し・本文・注記・出典 |
| アンズ核油 | 第1回 | 見出し・本文・出典 |
| イソブタン | 第1回 | 出典 |
| イソプロパノール | 第1回 | 出典 |
| イソペンタン | 第1回 | 注記・出典 |
| エゴマ油 | 第1回 | 見出し・本文・出典 |
| エチルパラベン | 第1回 | 出典 |
| オオアザミ種子油 | 第1回 | 見出し・本文・出典 |
| オクチルドデカノール | 第1回 | 注記・出典 |
| カニナバラ果実油 | 第1回 | 出典 |
| カノラ油 | 第1回 | 出典 |
| カラギーナン | 第1回 | 出典 |
| グリシン | 第1回 | 本文・出典 |
| コーン油 | 第1回 | 見出し・本文・注記・出典 |
| コムギ胚芽油 | 第1回 | 出典 |
| ザクロ種子油 | 第1回 | 出典 |
| サチャインチ油 | 第1回 | 出典 |
| シア脂油 | 第1回 | 出典 |
| ジメチコンクロスポリマー | 第1回 | 見出し・本文・出典 |
| 水添パーム核油 | 第1回 | 出典 |
| 水添パーム油 | 第1回 | 出典 |
| 水添ヤシ油 | 第1回 | 本文・出典 |
| 水添野菜油 | 第1回 | 出典 |
| ステアリルアルコール | 第1回 | 注記・出典 |
| セテアリルアルコール | 第1回 | 本文・注記・出典 |
| チャ種子油 | 第1回 | 見出し・本文・出典 |
| ツバキ種子油 | 第1回 | 出典 |
| トレオニン | 第1回 | 本文 |
| パーム核油 | 第1回 | 出典 |
| パーム油 | 第1回 | 出典 |
| パラベン | 第1回 | 出典 |
| ブチルパラベン | 第1回 | 出典 |
| ブドウ種子油 | 第1回 | 出典 |
| プロピルパラベン | 第1回 | 出典 |
| ポリアクリルアミド | 第1回 | 見出し・本文・出典 |
| ポリアクリル酸ナトリウム | 第1回 | 見出し・本文・出典 |
| ポリアクリレート-13 | 第1回 | 見出し・出典 |
| ポリアクリロイルジメチルタウリンナトリウム | 第1回 | 見出し・本文・出典 |
| ミリスチルアルコール | 第1回 | 注記・出典 |
| メチルパラベン | 第1回 | 本文・出典 |
| メドウフォーム油 | 第1回 | 出典 |
| (アクリルアミド/アクリロイルジメチルタウリンナトリウム)コポリマー | 第1回 | 見出し・本文・出典 |
| (アクリル酸ヒドロキシエチル/アクリロイルジメチルタウリンナトリウム)コポリマー | 第1回 | 見出し・出典 |
| (アクリレーツ/アクリル酸アルキル(C10-30))クロスポリマー | 第1回 | 出典 |
| (アクリロイルジメチルタウリンアンモニウム/メタクリル酸ベヘネス-25)クロスポリマー | 第1回 | 見出し・本文・出典 |
| (ジメチコン/ビニルジメチコン)クロスポリマー | 第1回 | 見出し・本文・注記・出典 |
| 月見草油 | 第1回 | 出典 |
| アケビ茎エキス | 第2回 | 見出し・本文 |
| アスタキサンチンH | 第2回 | 出典 |
| アセチルヒドロキシプロリン | 第2回 | 見出し・本文・出典 |
| アセチルヘキサペプチド-8 | 第2回 | 見出し・本文・出典 |
| アッケシソウエキス | 第2回 | 見出し・本文 |
| アデノシン | 第2回 | 出典 |
| アボカドエキス | 第2回 | 見出し・本文・出典 |
| アマニ脂肪酸カプリリルグリコール | 第2回 | 本文 |
| アミノメチルプロパノール | 第2回 | 見出し・出典 |
| アミノメチルプロパンジオール | 第2回 | 見出し・出典 |
| アルカリゲネス産生多糖体 | 第2回 | 見出し・本文 |
| アルキル-1,3-ジメチルブチルエーテル | 第2回 | 見出し・本文・出典 |
| アルキル(C20-22)リン酸 | 第2回 | 出典 |
| アルキルグリコシド | 第2回 | 見出し・出典 |
| アルゲエキス | 第2回 | 本文 |
| アルテア根エキス | 第2回 | 見出し・本文 |
| アルテロモナス発酵エキス | 第2回 | 見出し・本文・出典 |
| α-グルカン | 第2回 | 見出し・本文・出典 |
| アルミナ | 第2回 | 本文 |
| アロエベラ葉エキス | 第2回 | 見出し |
| イザヨイバラエキス | 第2回 | 見出し・本文・出典 |
| イソステアリルアルコール | 第2回 | 出典 |
| イソステアリルグリセリルペンタエリスリチル | 第2回 | 本文・出典 |
| イソステアリン酸コレステリル | 第2回 | 見出し・出典 |
| イソステアリン酸ポリエチレングリコール-10 | 第2回 | 出典 |
| イソステアリン酸ポリオキシエチレンソルビタン | 第2回 | 見出し・本文・出典 |
| イソステアリン酸ポリオキシエチレン水添ヒマシ油 | 第2回 | 見出し・出典 |
| イソステアリン酸ポリグリセリル | 第2回 | 見出し・本文 |
| イソステアリン酸水添ヒマシ油 | 第2回 | 見出し・本文・出典 |
| イソヘキサデカン | 第2回 | 出典 |
| イソマルト | 第2回 | 出典 |
| イヌリン | 第2回 | 見出し・本文・出典 |
| イノノツスオブリクウスエキス | 第2回 | 見出し・本文 |
| イリス根エキス | 第2回 | 見出し |
| ウメ果実エキス | 第2回 | 見出し |
| エクトイン | 第2回 | 見出し・本文 |
| エチルセルロース | 第2回 | 出典 |
| エチレンジアミンジコハク酸三ナトリウム | 第2回 | 本文・出典 |
| n-オクチルシリル化ベンガラ | 第2回 | 出典 |
| n-オクチルシリル化黒酸化鉄 | 第2回 | 出典 |
| n-オクチルシリル化酸化チタン | 第2回 | 見出し・出典 |
| N-ラウロイル-L-グルタミン酸ジ(コレステリル・ベヘニル・オクチルドデシル) | 第2回 | 見出し・出典 |
| MA・ジイソブチレン共重合体ナトリウム液 | 第2回 | 見出し・本文 |
| 塩化アルキルトリメチルアンモニウム | 第2回 | 見出し |
| 塩化カリウム | 第2回 | 出典 |
| エンテロコッカスフェカリス | 第2回 | 見出し |
| 黄酸化鉄 | 第3回 | 本文・出典 |
| オオアザミ果実エキス | 第3回 | 出典 |
| オークエキス | 第3回 | 本文 |
| オクテニルコハク酸デンプンアルミニウム | 第3回 | 見出し・出典 |
| オクラ果実エキス | 第3回 | 見出し |
| オドリコソウエキス | 第3回 | 出典 |
| オノニスエキス | 第3回 | 見出し・出典 |
| オリーブ葉エキス | 第3回 | 本文・出典 |
| オリゴペプチド-24 | 第3回 | 本文・出典 |
| オリザノール | 第3回 | 本文・出典 |
| オレイン酸エチル | 第3回 | 見出し・本文・出典 |
| オレイン酸オレイル | 第3回 | 本文 |
| オレイン酸グリセリル | 第3回 | 出典 |
| オレイン酸コレステリル | 第3回 | 見出し・出典 |
| オレイン酸デシル | 第3回 | 本文 |
| オレイン酸ポリオキシエチレン(6)ソルビタン | 第3回 | 本文 |
| オレフィン(C14-16)スルホン酸ナトリウム | 第3回 | 本文・出典 |
| オレンジラフィー油 | 第3回 | 見出し・本文・出典 |
| オレンジ果実エキス | 第3回 | 出典 |
| オレンジ果皮油 | 第3回 | 本文・注記・出典 |
| カシア樹皮エキス | 第3回 | 本文・出典 |
| 加水分解イネ葉エキス | 第3回 | 出典 |
| 加水分解キシラン | 第3回 | 出典 |
| 加水分解クチナシエキス | 第3回 | 本文・出典 |
| 加水分解コーンスターチ | 第3回 | 出典 |
| 加水分解コメエキス | 第4回 | 本文・出典 |
| 加水分解シロバナルーピンタンパク | 第4回 | 出典 |
| 加水分解酵母 | 第4回 | 出典 |
| 加水分解酵母エキス | 第4回 | 出典 |
| 加水分解卵殻膜 | 第4回 | 見出し・本文・出典 |
| カプロオイルスフィンゴシン | 第4回 | 出典 |
| カプロオイルフィトスフィンゴシン | 第4回 | 出典 |
| カムカムエキス | 第4回 | 見出し・本文・出典 |
| カリンエキス | 第4回 | 出典 |
| カリ含有石ケン素地 | 第4回 | 本文・出典 |
| カンゾウ根エキス | 第4回 | 本文・出典 |
| カンゾウ抽出末 | 第4回 | 本文・出典 |
| カンゾウ葉エキス | 第4回 | 出典 |
| カンテン | 第4回 | 本文・出典 |
| キシリチルグルコシド | 第4回 | 出典 |
| キダチアロエ葉エキス | 第4回 | 見出し・本文・出典 |
| キャンデリラロウ | 第4回 | 見出し・本文・出典 |
| キュウリ果実エキス | 第4回 | 出典 |
| クインスシードエキス | 第4回 | 本文・出典 |
| クエン酸トリエチル | 第4回 | 見出し・本文・出典 |
| クリサンテルムインジクムエキス | 第4回 | 出典 |
| クリスマムマリチマムカルス培養液 | 第4回 | 見出し・本文・出典 |
| グルコサミン塩酸塩 | 第4回 | 出典 |
| グルタミン酸ジ酢酸四ナトリウム | 第4回 | 本文・出典 |
| クロルヒドロキシアルミニウム | 第4回 | 見出し・本文・出典 |
| クロルフェネシン | 第4回 | 出典 |
| クロレラエキス | 第4回 | 本文・出典 |
| グンジョウ | 第4回 | 本文・出典 |
| ケイ酸アルミニウム・マグネシウム | 第4回 | 見出し・本文 |
| ゲンチアナエキス | 未監査 | 見出し |
| ゲンノショウコエキス | 未監査 | 見出し・出典 |
| 酵母培養上澄液 | 未監査 | 見出し・本文・注記・出典 |
| 香料 | 未監査 | 出典 |
| コカミドプロピルベタイン | 未監査 | 本文・出典 |
| ココイルアラニンナトリウム | 未監査 | 見出し・本文 |
| ココイルアルギニンエチルPCA | 未監査 | 見出し |
| ココイルイセチオン酸ナトリウム | 未監査 | 出典 |
| コハク酸ジエトキシエチル | 未監査 | 本文 |
| コメデンプン | 未監査 | 本文 |
| コメヌカエキス | 未監査 | 本文・出典 |
| コメヌカロウ | 未監査 | 出典 |
| コンフリーカルス培養エキス | 未監査 | 見出し・本文・出典 |
| 酢酸ビニル・ビニルピロリドン共重合体 | 未監査 | 出典 |
| サクラ葉エキス | 未監査 | 見出し・本文 |
| サッカロミセス培養溶解質液 | 未監査 | 本文・出典 |
| サトウカエデエキス | 未監査 | 出典 |
| サトウキビエキス | 未監査 | 出典 |
| サボンソウエキス | 未監査 | 見出し・出典 |
| サリチル酸亜鉛 | 未監査 | 本文・出典 |
| 酸化クロム | 未監査 | 出典 |
| 酸化スズ | 未監査 | 見出し・本文・出典 |
| 酸化鉄 | 未監査 | 本文・出典 |
| 酸化マグネシウム | 未監査 | 本文・出典 |
| サンシュユ果実エキス | 未監査 | 出典 |
| サンショウエキス | 未監査 | 見出し・出典 |
| ジ(カプリル酸/カプリン酸)プロパンジオール | 未監査 | 見出し・本文・出典 |
| ジ(カプリル酸/カプリン酸)プロピレングリコール | 未監査 | 出典 |
| ジイソステアリン酸グリセリル | 未監査 | 見出し・出典 |
| ジイソステアリン酸ポリエチレングリコール | 未監査 | 見出し・本文・出典 |
| ジイソステアリン酸ポリグリセリル | 未監査 | 見出し・注記 |
| ジエチルアミノヒドロキシベンゾイル安息香酸ヘキシル | 未監査 | 見出し |
| ジオレイン酸ポリグリセリル-10 | 未監査 | 本文 |
| ジオレス-8リン酸ナトリウム | 未監査 | 見出し・本文 |
| ジカプリリルエーテル | 未監査 | 本文・出典 |
| ジカプリン酸ネオペンチルグリコール | 未監査 | 見出し・本文・出典 |
| ジカプリン酸プロピレングリコール | 未監査 | 出典 |
| ジカプリン酸ポリグリセリル-6 | 未監査 | 出典 |
| シクロデキストリン | 未監査 | 見出し・本文・出典 |
| シクロヘキサンジカルボン酸ビスエトキシジグリコール | 未監査 | 出典 |
| シクロメチコン | 未監査 | 本文 |
| シスツスモンスペリエンシス花/葉/茎エキス | 未監査 | 出典 |
| ジステアリルジモニウムクロリド | 未監査 | 出典 |
| ジステアリン酸アルミニウム | 未監査 | 本文・出典 |
| ジステアリン酸ソルビタン | 未監査 | 本文 |
| ジステアリン酸ポリエチレングリコール | 未監査 | 見出し・本文・出典 |
| ジステアルジモニウムヘクトライト | 未監査 | 本文・出典 |
| システイン | 未監査 | 見出し・本文・出典 |
| シソ葉エキス | 未監査 | 本文・出典 |
| シナノキエキス | 未監査 | 見出し・出典 |
| ジヒドロキシプロピルアルギニン塩酸塩 | 未監査 | 本文・出典 |
| ジヒドロキシリグノセロイルフィトスフィンゴシン | 未監査 | 本文・出典 |
| ジピバリン酸トリプロピレングリコール | 未監査 | 見出し・本文 |
| ジフェニルシロキシフェニルトリメチコン | 未監査 | 見出し・本文 |
| ジブチルヒドロキシトルエン | 未監査 | 見出し・出典 |
| ジペプチド-15 | 未監査 | 本文・出典 |
| ジベヘン酸グリセリル | 未監査 | 出典 |
| ジペンタエリトリット脂肪酸エステル(1) | 未監査 | 見出し・本文・出典 |
| ジポリヒドロキシステアリン酸ポリエチレングリコール-30 | 未監査 | 見出し・本文・出典 |
| ジポリヒドロキシステアリン酸ポリグリセリル-2 | 未監査 | 見出し・本文・出典 |
| ジメチコノール | 未監査 | 出典 |
| シメチコン | 未監査 | 本文・出典 |
| ジメチルイソソルバイド | 未監査 | 出典 |
| ジメチルシロキサン・メチル(ウンデシルグリセリルエーテル)シロキサン共重合体 | 未監査 | 見出し・本文 |
| ジモルホリノピリダジノン | 未監査 | 見出し・出典 |
| ショ糖脂肪酸エステル | 未監査 | 見出し・出典 |
| シラカバエキス | 未監査 | 本文・出典 |
| シリコーン樹脂 | 未監査 | 見出し・本文・出典 |
| シロツメクサエキス | 未監査 | 出典 |
| スイカズラ花エキス | 未監査 | 出典 |
| 水酸化アルミニウム | 未監査 | 出典 |
| 水酸化レシチン | 未監査 | 本文・出典 |
| スイゼンジノリ多糖体(サクラン) | 未監査 | 見出し・本文 |
| 水添ココグリセリル | 未監査 | 本文・出典 |
| 水添ナタネ油アルコール | 未監査 | 見出し・本文 |
| 水添ヒマシ油 | 未監査 | 見出し・本文・出典 |
| 水添ホスファチジルコリン | 未監査 | 本文・出典 |
| 水添ポリイソブテン | 未監査 | 本文・出典 |
| 水添リゾレシチン | 未監査 | 本文・出典 |
| 水添レシチン | 未監査 | 本文・出典 |
| スーパーオキシドジスムターゼ | 未監査 | 出典 |
| スギナエキス | 未監査 | 出典 |
| スクレロチウムガム | 未監査 | 本文 |
| ステアラルコニウムヘクトライト | 未監査 | 見出し・本文・出典 |
| ステアリン酸ジメチルアミノプロピルアミド | 未監査 | 出典 |
| ステアリン酸スクロース | 未監査 | 本文・出典 |
| ステアリン酸ステアリル | 未監査 | 出典 |
| ステアリン酸ポリエチレングリコール | 未監査 | 見出し・本文・出典 |
| ステアリン酸ポリエチレングリコール-6ソルビタン | 未監査 | 本文・出典 |
| ステアリン酸ポリオキシエチレングリセリル | 未監査 | 見出し・本文・出典 |
| ステアリン酸マグネシウム | 未監査 | 見出し・本文・出典 |
| ステアリン酸水添ヒマシ油 | 未監査 | 見出し・本文・出典 |
| ステアロイルオキシステアリン酸イソセチル | 未監査 | 見出し・本文・出典 |
| ステアロイルメチルタウリンナトリウム | 未監査 | 本文・出典 |
| スピルリナプラテンシスエキス | 未監査 | 本文・出典 |
| スフィンゴモナスエキス | 未監査 | 見出し・本文・出典 |
| スルホコハク酸セテアリル二ナトリウム | 未監査 | 本文 |
| セイヨウシロヤナギ樹皮エキス | 未監査 | 出典 |
| セイヨウニワトコエキス | 未監査 | 見出し・出典 |
| セイヨウネズ果実エキス | 未監査 | 本文・出典 |
| セスキイソステアリン酸ソルビタン | 未監査 | 出典 |
| セタノール | 未監査 | 本文・出典 |
| セチルポリエチレングリコール/ポリオキシプロピレン-10/1ジメチコン | 未監査 | 見出し・本文 |
| セチル硫酸ナトリウム | 未監査 | 本文・出典 |
| セテアリルグルコシド | 未監査 | 出典 |
| セテアレス-60ミリスチルグリコール | 未監査 | 本文・出典 |
| ゼニアオイエキス | 未監査 | 出典 |
| セバシン酸ジイソプロピル | 未監査 | 出典 |
| セリサイト | 未監査 | 見出し・本文 |
| セリシン | 未監査 | 出典 |
| セルロースガム | 未監査 | 本文・出典 |
| セレシン | 未監査 | 本文 |
| センキュウエキス | 未監査 | 見出し・本文・出典 |
| センチフォリアバラ花エキス | 未監査 | 出典 |
| センプクカエキス | 未監査 | 見出し・本文・出典 |
| センブリエキス | 未監査 | 本文・出典 |
| ソメイヨシノ葉エキス | 未監査 | 本文 |
| ダイズステロール | 未監査 | 出典 |
| ダイマージリノール酸(フィトステリル/イソステアリル/セチル/ステアリル/ベヘニル) | 未監査 | 見出し・本文・出典 |
| ダイマージリノール酸ダイマージリノレイル | 未監査 | 本文・出典 |
| タウリン | 未監査 | 本文・出典 |
| タチバナ果皮エキス | 未監査 | 見出し・本文・出典 |
| タベブイアインペチギノサ樹皮エキス | 未監査 | 本文・出典 |
| ダマスクバラ花水 | 未監査 | 本文・出典 |
| タマリンドシードガム | 未監査 | 見出し・本文・出典 |
| タルク | 未監査 | 本文・出典 |
| 炭酸ジアルキル(14,15) | 未監査 | 見出し・本文・出典 |
| 炭酸ナトリウム | 未監査 | 出典 |
| チアシード油 | 未監査 | 出典 |
| チオタウリン | 未監査 | 出典 |
| チューベロース多糖体 | 未監査 | 見出し・本文・出典 |
| チョウジエキス | 未監査 | 見出し |
| テアニン | 未監査 | 本文・出典 |
| D-グルタミン酸 | 未監査 | 見出し・本文・出典 |
| ディオスコレアパンタイカ根エキス | 未監査 | 注記・出典 |
| デキストリン | 未監査 | 出典 |
| デシルグルコシド | 未監査 | 出典 |
| デシルテトラデカノール | 未監査 | 本文・出典 |
| テトラ(カプリル/カプリン酸)ペンタエリスリチル | 未監査 | 出典 |
| テトライソステアリン酸ソルベス-30 | 未監査 | 見出し・本文・出典 |
| テトライソステアリン酸ペンタエリトリット | 未監査 | 出典 |
| テトライソブタン | 未監査 | 見出し・本文・出典 |
| テトラオレイン酸ポリオキシエチレンソルビット | 未監査 | 見出し・本文・出典 |
| テトラデセン | 未監査 | 見出し・本文・出典 |
| テトラヒドロキシプロピルエチレンジアミン | 未監査 | 本文・出典 |
| テトラヒドロテトラメチルシクロテトラシロキサン | 未監査 | 見出し・本文 |
| テトラペプチド-5 | 未監査 | 見出し・出典 |
| テンチャエキス | 未監査 | 見出し・本文・出典 |
| テンニンカ果実エキス | 未監査 | 本文・出典 |
| トゲキリンサイ/ヒヂリメン/ミツイシコンブ/ウスバアオノリ/ワカメエキス | 未監査 | 見出し・本文 |
| トゲキリンサイ/ミツイシコンブ/ウスバアオノリエキス | 未監査 | 見出し |
| トランス-レスベラトロール | 未監査 | 出典 |
| トリイソステアリン酸イソプロピルチタン | 未監査 | 本文・出典 |
| トリイソステアリン酸グリセリル | 未監査 | 出典 |
| トリイソステアリン酸トリメチロールプロパン | 未監査 | 見出し・本文 |
| トリイソステアリン酸ポリエチレングリコール-50水添ヒマシ油 | 未監査 | 見出し・本文・出典 |
| トリイソステアリン酸ポリオキシエチレングリセリル | 未監査 | 見出し・本文・出典 |
| トリイソステアリン酸ポリグリセリル-2 | 未監査 | 出典 |
| トリイソステアリン酸水添ヒマシ油 | 未監査 | 見出し・本文・出典 |
| トリエタノールアミン | 未監査 | 見出し・本文・出典 |
| トリステアリン酸ソルビタン | 未監査 | 本文 |
| トリセテアレス-4リン酸 | 未監査 | 本文・出典 |
| トリプロピレングリコール | 未監査 | 出典 |
| トリベヘン酸グリセリル | 未監査 | 出典 |
| トリポリヒドロキシステアリン酸ジペンタエリスリチル | 未監査 | 見出し・本文・出典 |
| トリメチルシロキシケイ酸 | 未監査 | 見出し・本文 |
| トリラウレス-4リン酸 | 未監査 | 本文・出典 |
| 2-アルキル-N-カルボキシメチル-N-ヒドロキシエチルイミダゾリニウムベタイン | 未監査 | 見出し・本文 |
| ニオイテンジクアオイ油 | 未監査 | 本文・出典 |
| 乳酸桿菌/ハイビスカス花発酵液 | 未監査 | 見出し・本文 |
| 乳酸桿菌/ローヤルゼリー発酵液 | 未監査 | 見出し・本文・出典 |
| 乳酸桿菌/豆乳発酵液 | 未監査 | 見出し・本文・出典 |
| ノニ果汁 | 未監査 | 出典 |
| パーム核脂肪酸ポリエチレングリコール-45グリセリル | 未監査 | 本文・出典 |
| バクチオール | 未監査 | 出典 |
| バクモンドウエキス | 未監査 | 見出し・本文 |
| ハス種子乳酸菌発酵液 | 未監査 | 見出し・本文・出典 |
| ハチミツ | 未監査 | 出典 |
| ハチミツエキス | 未監査 | 出典 |
| パチョリ葉油 | 未監査 | 本文・出典 |
| バチルアルコール | 未監査 | 見出し・本文 |
| バラエキス | 未監査 | 見出し・本文・出典 |
| パラフィン | 未監査 | 見出し・本文・出典 |
| パラフェノールスルホン酸ナトリウム(二水和物) | 未監査 | 本文・出典 |
| バリン | 未監査 | 本文・出典 |
| ハルパゴフィタム根エキス | 未監査 | 本文・出典 |
| パルミチン酸イソプロピル | 未監査 | 見出し・本文 |
| パルミチン酸グリコール | 未監査 | 本文・出典 |
| パルミチン酸セチル | 未監査 | 出典 |
| パルミチン酸デキストリン | 未監査 | 見出し・本文・出典 |
| パルミトイルサルコシンナトリウム | 未監査 | 本文 |
| パルミトイルテトラペプチド-7 | 未監査 | 出典 |
| パルミトイルトリペプチド-1 | 未監査 | 出典 |
| バンブサアルンジナセア茎 | 未監査 | 出典 |
| ヒアルロン酸ジメチルシラノール | 未監査 | 見出し・本文・出典 |
| ビート根エキス | 未監査 | 本文・出典 |
| ヒオウギエキス | 未監査 | 見出し・本文・出典 |
| ヒキオコシエキス(1) | 未監査 | 見出し・本文 |
| ビサボロール | 未監査 | 本文・出典 |
| ビスポリエチレングリコール-18メチルエーテルジメチルシラン | 未監査 | 見出し・本文 |
| ビターオレンジ花油 | 未監査 | 出典 |
| ビターオレンジ葉/枝油 | 未監査 | 出典 |
| ビタミンB12(シアノコバラミン) | 未監査 | 出典 |
| ヒドロキシエチルウレア | 未監査 | 本文・出典 |
| ヒドロキシエチルセルロース | 未監査 | 本文・出典 |
| ヒドロキシステアリン酸コレステリル | 未監査 | 見出し・本文・出典 |
| ヒドロキシプロピルグアーガム | 未監査 | 本文・出典 |
| ヒドロキシプロピルセルロース | 未監査 | 本文・出典 |
| ヒドロキシプロピルデンプン | 未監査 | 本文・出典 |
| ヒドロキシプロピルデンプンリン酸 | 未監査 | 見出し・本文 |
| ヒドロキシプロピルメチルセルロース | 未監査 | 出典 |
| ヒドロキシプロリン | 未監査 | 出典 |
| ヒドロキシメトキシベンゾフェノンスルホン酸3水塩 | 未監査 | 見出し・本文・出典 |
| ヒドロキシメトキシベンゾフェノンスルホン酸ナトリウム | 未監査 | 見出し・本文 |
| ヒバマタエキス | 未監査 | 本文 |
| ピバリン酸イソデシル | 未監査 | 見出し・本文 |
| ビブリオアルギノリチクス培養液 | 未監査 | 見出し・本文 |
| ヒマシ油 | 未監査 | 本文・出典 |
| ヒマシ油脂肪酸 | 未監査 | 本文・出典 |
| ヒメフウロエキス | 未監査 | 見出し・本文・出典 |
| ビルベリー果実エキス | 未監査 | 出典 |
| ビルベリー葉エキス | 未監査 | 本文・出典 |
| ピログルタミン酸イソステアリン酸ポリオキシエチレン水添ヒマシ油 | 未監査 | 見出し・本文 |
| ピロリドンカルボン酸 | 未監査 | 見出し・本文 |
| ピロロキノリンジオントリカルボン酸二ナトリウム | 未監査 | 見出し・本文・出典 |
| ピロ亜硫酸ナトリウム | 未監査 | 見出し・本文・出典 |
| ビワ葉エキス | 未監査 | 本文 |
| フィトグリコーゲン | 未監査 | 本文 |
| フィトスフィンゴシン | 未監査 | 本文・出典 |
| フェノールスルホン酸ナトリウム | 未監査 | 本文・出典 |
| フェノキシエタノール | 未監査 | 出典 |
| ブチルカルバミン酸ヨウ化プロピニル | 未監査 | 本文 |
| ブッチャーブルームエキス | 未監査 | 見出し・本文・出典 |
| フユボダイジュ花エキス | 未監査 | 本文・出典 |
| フラーレン | 未監査 | 出典 |
| プルーン分解物 | 未監査 | 見出し・本文 |
| フルオロケイ酸(マグネシウム/K) | 未監査 | 出典 |
| フルクトース | 未監査 | 本文・出典 |
| プルラン | 未監査 | 本文 |
| プロピレングリコール | 未監査 | 見出し・本文・出典 |
| プロポリスエキス | 未監査 | 出典 |
| プロリン | 未監査 | 出典 |
| ヘーゼルナッツ油 | 未監査 | 本文・出典 |
| ヘキサ(ヒドロキシステアリン酸/ステアリン酸/ロジン酸)ジペンタエリスリチル | 未監査 | 見出し・本文・出典 |
| ヘキサヒドロキシステアリン酸ジペンタエリスリチル | 未監査 | 見出し・本文・出典 |
| ヘチマエキス | 未監査 | 見出し・出典 |
| ベヘン酸 | 未監査 | 出典 |
| ベヘン酸グリセリル | 未監査 | 見出し・出典 |
| ベンガラ | 未監査 | 本文・出典 |
| ペンテト酸5ナトリウム | 未監査 | 見出し・本文 |
| ホオノキ抽出液 | 未監査 | 見出し・本文・出典 |
| ホスホリルオリゴ糖カルシウム | 未監査 | 見出し・本文 |
| ボタンエキス | 未監査 | 見出し・本文・出典 |
| ホップエキス | 未監査 | 見出し・本文 |
| ポリアクリル酸アルキル | 未監査 | 見出し・本文・出典 |
| ポリアクリル酸塩 | 未監査 | 見出し・本文 |
| ポリイソブテン | 未監査 | 出典 |
| ポリエチレン | 未監査 | 本文・出典 |
| ポリエチレングリコール-9ポリジメチルシロキシエチルジメチコン | 未監査 | 見出し・本文 |
| ポリエチレングリコール/ポリオキシプロピレン-20/22ブチルエーテルジメチコン | 未監査 | 見出し・本文・出典 |
| ポリエチレングリコール/ポリオキシプロピレン-300/55コポリマー | 未監査 | 見出し・本文・出典 |
| ポリエチレングリコール/ポリオキシプロピレン/ポリブチレングリコール-8/5/3グリセリン | 未監査 | 本文・出典 |
| ポリエチレンワックス | 未監査 | 見出し |
| ポリオキシエチレン・ポリオキシプロピレンジメチルエーテル | 未監査 | 見出し・本文 |
| ポリオキシエチレン・ポリオキシプロピレンセチルエーテル | 未監査 | 見出し・本文 |
| ポリオキシエチレン・ポリオキシプロピレンデシルテトラデシルエーテル | 未監査 | 見出し・本文・注記 |
| ポリオキシエチレン・ポリオキシプロピレンブチルエーテル | 未監査 | 見出し・本文 |
| ポリオキシエチレン・メチルポリシロキサン共重合体 | 未監査 | 見出し・本文 |
| ポリオキシエチレンアラキジルエーテル | 未監査 | 見出し・出典 |
| ポリオキシエチレンアルキル(12~15)エーテルリン酸(8E.O.) | 未監査 | 本文 |
| ポリオキシエチレンイソセチルエーテル | 未監査 | 見出し・本文 |
| ポリオキシエチレンオクチルドデシルエーテル | 未監査 | 見出し・本文 |
| ポリオキシエチレンコカミド | 未監査 | 見出し・本文・出典 |
| ポリオキシエチレンコレステリルエーテル | 未監査 | 見出し・本文・出典 |
| ポリオキシエチレンジメチコン | 未監査 | 見出し・本文・出典 |
| ポリオキシエチレンステアリルエーテル | 未監査 | 本文・出典 |
| ポリオキシエチレンステアリルエーテルリン酸 | 未監査 | 見出し |
| ポリオキシエチレンセチルエーテル | 未監査 | 見出し・本文・出典 |
| ポリオキシエチレンセチルエーテルリン酸 | 未監査 | 見出し・本文・出典 |
| ポリオキシエチレンセテアリルエーテル | 未監査 | 見出し・出典 |
| ポリオキシエチレンフィトスタノール | 未監査 | 見出し・本文 |
| ポリオキシエチレンフィトステロール | 未監査 | 見出し・本文・出典 |
| ポリオキシエチレンベヘニルエーテル | 未監査 | 見出し・本文・出典 |
| ポリオキシエチレンポリオキシプロピレングリセリルエーテル(24E.O.)(24P.O.) | 未監査 | 本文 |
| ポリオキシエチレンメチルエーテルジメチコン | 未監査 | 見出し |
| ポリオキシエチレンメチルグルコシド | 未監査 | 見出し・本文・出典 |
| ポリオキシエチレンラウリルエーテル | 未監査 | 見出し・本文・出典 |
| ポリオキシエチレンラウリルエーテルリン酸 | 未監査 | 見出し・本文 |
| ポリオキシブチレン(15)ポリオキシエチレン(44)ジメチルダイマージオールエーテル | 未監査 | 見出し・本文 |
| ポリオキシブチレンポリグリセリンステアリルエーテル | 未監査 | 見出し・本文 |
| ポリオキシプロピレン-2コカミド | 未監査 | 本文 |
| ポリオキシプロピレンメチルグルコシド | 未監査 | 見出し・本文・出典 |
| ポリクオタニウム-6 | 未監査 | 本文 |
| ポリクオタニウム-7 | 未監査 | 本文 |
| ポリクオタニウム-10 | 未監査 | 見出し・本文・出典 |
| ポリグリセリル-4ラウリルエーテル | 未監査 | 本文 |
| ポリソルベート65 | 未監査 | 本文・出典 |
| ポリプロピレングリコール | 未監査 | 見出し・本文 |
| ポリメタクリル酸メチル | 未監査 | 本文・出典 |
| ポリメタクリロイルオキシエチルホスホリルコリン液 | 未監査 | 見出し・本文 |
| ポリリシノレイン酸ポリグリセリル-6 | 未監査 | 出典 |
| マイクロクリスタリンワックス | 未監査 | 出典 |
| マルトデキストリン | 未監査 | 見出し・本文・出典 |
| マンゴスチン樹皮エキス | 未監査 | 本文 |
| マンニトール | 未監査 | 出典 |
| ミシマサイコ根エキス | 未監査 | 出典 |
| ミツイシコンブ/ワカメエキス | 未監査 | 見出し・本文・出典 |
| ミリスチン酸イソセチル | 未監査 | 本文・出典 |
| ミリスチン酸オクチルドデシル | 未監査 | 本文・出典 |
| ミリスチン酸ポリグリセリル-10 | 未監査 | 出典 |
| ミリスチン酸ミリスチル | 未監査 | 本文・出典 |
| ミリストイルメチルタウリンナトリウム | 未監査 | 見出し・本文・出典 |
| 無水亜硫酸ナトリウム | 未監査 | 見出し・本文・出典 |
| ムラサキ根エキス | 未監査 | 出典 |
| メタリン酸ナトリウム | 未監査 | 見出し・本文・出典 |
| メチオニン | 未監査 | 本文・出典 |
| メチコン | 未監査 | 見出し・本文 |
| メチル・トリフロロプロピルシクロポリシロキサン | 未監査 | 見出し |
| メチルタウリンナトリウム | 未監査 | 本文・出典 |
| メチルトリメチコン | 未監査 | 見出し・本文 |
| メチルハイドロジェンポリシロキサン | 未監査 | 見出し・出典 |
| メチルフェニルポリシロキサン | 未監査 | 見出し・本文 |
| メマツヨイグサ種子エキス | 未監査 | 出典 |
| メリロートエキス | 未監査 | 見出し・本文・出典 |
| モノパルミチン酸ソルビタン | 未監査 | 本文 |
| モモ葉エキス | 未監査 | 見出し・本文・出典 |
| ヤシ脂肪酸アルギニン | 未監査 | 本文 |
| ヤシ脂肪酸スクロース | 未監査 | 出典 |
| ヤシ油アルキルグルコシド | 未監査 | 見出し・本文・出典 |
| ヤシ油脂肪酸N-メチルエタノールアミド | 未監査 | 本文・出典 |
| ヤシ油脂肪酸ポリオキシエチレンソルビタン | 未監査 | 見出し |
| ユズ果実エキス | 未監査 | 見出し・本文・出典 |
| ユリエキス | 未監査 | 見出し・本文 |
| ヨーグルト液(牛乳) | 未監査 | 見出し・本文・出典 |
| ラウラミドプロピルベタイン | 未監査 | 本文・出典 |
| ラウラミンオキシド | 未監査 | 見出し・本文・出典 |
| ラウリルグリコール酢酸ナトリウム | 未監査 | 見出し・本文 |
| ラウリルグルコースカルボン酸ナトリウム | 未監査 | 本文・出典 |
| ラウリルグルコシド | 未監査 | 本文 |
| ラウリル硫酸ナトリウム | 未監査 | 出典 |
| ラウリン酸グリセリル | 未監査 | 出典 |
| ラウリン酸ソルビタン | 未監査 | 出典 |
| ラウリン酸プロピレングリコール | 未監査 | 出典 |
| ラウリン酸ポリエチレングリコール-80ソルビタン | 未監査 | 本文 |
| ラウリン酸ミリスチン酸ジエタノールアミド | 未監査 | 本文・出典 |
| ラウレス硫酸ナトリウム | 未監査 | 本文 |
| ラウロイルグルタミン酸ジ(オクチルドデシル/フィトステリル/ベヘニル) | 未監査 | 見出し・本文・出典 |
| ラウロイルグルタミン酸ジ(コレステリル・オクチルドデシル) | 未監査 | 見出し・出典 |
| ラウロイルグルタミン酸ジ(フィトステリル/オクチルドデシル) | 未監査 | 見出し・出典 |
| ラウロイルグルタミン酸ジオクチルドデセス-2 | 未監査 | 見出し・本文 |
| ラウロイルリシン | 未監査 | 出典 |
| ラノリン | 未監査 | 本文・出典 |
| ラノリンアルコール | 未監査 | 出典 |
| ラフィノース水和物 | 未監査 | 見出し・本文 |
| ラベンダー花エキス | 未監査 | 見出し・本文・出典 |
| ラベンダー油 | 未監査 | 本文・出典 |
| リシノレイン酸セチル | 未監査 | 本文・出典 |
| 硫酸アルミニウムカリウム | 未監査 | 本文・出典 |
| 硫酸ナトリウム | 未監査 | 見出し・本文・出典 |
| 硫酸バリウム | 未監査 | 出典 |
| 硫酸マグネシウム | 未監査 | 見出し・本文 |
| 硫酸亜鉛 | 未監査 | 出典 |
| 硫酸銅 | 未監査 | 出典 |
| リンゴ果実培養細胞エキス | 未監査 | 本文 |
| リンゴ酸 | 未監査 | 本文 |
| リンゴ酸ジイソステアリル | 未監査 | 本文・出典 |
| ルイボスエキス | 未監査 | 出典 |
| レイシエキス | 未監査 | 見出し・本文・出典 |
| レシチン | 未監査 | 出典 |
| レモングラス葉/茎エキス | 未監査 | 見出し・本文 |
| レンゲソウエキス | 未監査 | 出典 |
| ロイシン | 未監査 | 出典 |
| ローズヒップ油 | 未監査 | 見出し・本文・注記・出典 |
| ローズ水 | 未監査 | 見出し・出典 |
| ローマカミツレ花油 | 未監査 | 出典 |
| (C9-12)アルカン | 未監査 | 本文・出典 |
| (C12-20)アルキルグルコシド | 未監査 | 出典 |
| (C13,14)イソパラフィン | 未監査 | 本文・出典 |
| (C14-22)アルコール | 未監査 | 見出し・本文・出典 |
| (C20-22)アルコール | 未監査 | 見出し・本文・出典 |
| (C20-40)パレス-10 | 未監査 | 本文・出典 |
| (アクリル酸/アクリル酸アルキル(C10-30))コポリマー | 未監査 | 見出し・本文・出典 |
| (エイコサン二酸/テトラデカン二酸)ポリグリセリル-10 | 未監査 | 本文・出典 |
| (カプリル酸/カプリン酸)ヤシアルキル | 未監査 | 出典 |
| (ジメチルアクリルアミド/アクリロイルジメチルタウリンナトリウム)クロスポリマー | 未監査 | 見出し・本文・出典 |
| (スチレン/ビニルピロリドン)コポリマー | 未監査 | 見出し・本文 |
| (チタン/酸化チタン)焼結物 | 未監査 | 見出し・本文・出典 |
| (フッ化/水酸化/酸化)/(マグネシウム/K/ケイ素) | 未監査 | 見出し・本文 |
| (ベヘン酸/エイコサン二酸)グリセリル | 未監査 | 本文・出典 |
| (マレイン酸/ビニルアルコール)コポリマーナトリウム | 未監査 | 本文・出典 |
| (ラウリン酸/ミリスチン酸)トリエタノールアミン | 未監査 | 見出し・本文・出典 |
| (乳酸/グリコール酸)コポリマー | 未監査 | 出典 |
| 1,2-ヘキサンジオール | 未監査 | 出典 |
| 亜硫酸水素ナトリウム | 未監査 | 見出し・本文・出典 |
| 雲母チタン | 未監査 | 出典 |
| 液化石油ガス | 未監査 | 見出し・出典 |
| 架橋ポリスチレン | 未監査 | 見出し・出典 |
| 架橋型アルキルポリエーテル変性シリコーン | 未監査 | 見出し・本文・出典 |
| 架橋型シリコーン・網状型シリコーンブロック共重合体 | 未監査 | 見出し・本文・出典 |
| 架橋型ポリエーテル変性シリコーン混合物 | 未監査 | 見出し・本文 |
| 海塩 | 未監査 | 出典 |
| 海藻エキス(5) | 未監査 | 見出し・本文 |
| 甘草フラボノイド | 未監査 | 見出し・本文・出典 |
| 吸着精製ラノリン | 未監査 | 見出し・本文 |
| 桑黄抽出液 | 未監査 | 見出し・本文・出典 |
| 軽質イソパラフィン | 未監査 | 見出し・本文・出典 |
| 軽質流動イソパラフィン | 未監査 | 見出し・本文・出典 |
| 硬化油 | 未監査 | 見出し・本文 |
| 紅茶エキス | 未監査 | 見出し・本文・出典 |
| 高融点パラフィン(2) | 未監査 | 見出し・本文 |
| 高融点マイクロクリスタリンワックス | 未監査 | 見出し・本文 |
| 合成ワックス | 未監査 | 本文・出典 |
| 合成金雲母 | 未監査 | 出典 |
| 重質流動イソパラフィン | 未監査 | 見出し・本文 |
| 銅クロロフィリンナトリウム | 未監査 | 見出し・本文・出典 |
| 粘度調整剤 | 未監査 | 見出し |
| 白金 | 未監査 | 出典 |
| 飽和脂肪酸グリセリル | 未監査 | 見出し・本文 |
| β-カロチン | 未監査 | 出典 |

### 成分別・主張別の照合

| 成分 | 項目 | 確認した主張 | 掲載出典・該当箇所と根拠 | 判定 | 修正理由・未確認事項 |
|---|---|---|---|---|---|
| アーモンド油 | 由来 (S1→S1) | スイートアーモンドの種子の植物油 | [Background information](<https://cosmileeurope.eu/inci/detail/13265/prunus-amygdalus-dulcis-oil/>)（直接本文：スイートアーモンド種子の植物油で肌を柔らかく感じさせる） | 追加出典で支持 | 現行CIRの表1は主にINCI名を列挙。採取部位を明記する出典を併記。 |
| アーモンド油 | 用途 (U1,S2→U1,S2) | 油分を補って肌を柔らかく保つ化粧品用途 | [Background information](<https://cosmileeurope.eu/inci/detail/13265/prunus-amygdalus-dulcis-oil/>)（直接本文：スイートアーモンド種子の植物油で肌を柔らかく感じさせる） | 追加出典で支持 | 個別原料の皮膚用途を確認。 |
| アーモンド油 | 作用対象 (S2→S2) | 肌からの水分蒸発を抑える | [Introduction/Use](<https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf>)（既取得の本文：植物油群の閉塞用途は確認できるが、当該原料単独の詳しい条件は明記しない） | 判断保留 | ヒト試験の抄録（PMID 19250485、前腕6人・単独油）で測定記載は得たが原著本文は未取得。原著入手か説明範囲を限定するまで確認済みにしない。 |
| アーモンド油 | 限定 (N1→N1) | 本稿の対象は Prunus Amygdalus Dulcis Oil | [表1 PDF3頁](<https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf>)（既取得の本文：Sweet almond oil の該当INCI行） | 現行で支持 |  |
| アクアフィルスドロミエエキス液 | 由来 (S1→S1) | エキス液はアベンヌ温泉水の細菌叢由来 | [製品説明の脚注※2](<https://www.avene.co.jp/products/bc/23/>)（既取得の本文：温泉水の細菌叢由来の整肌成分としてエキス液、アルギニン、トロメタミン、水を並記） | 範囲を限定 | 同じ脚注が直接支持する細菌叢までとし、特定の種が分離されたという説明をエキス液に外挿しない。 |
| アクアフィルスドロミエエキス液 | 用途 (U1,S2,N1→U1,S2,N1) | メーカーが示すアルギニン等との組み合わせで整肌 | [製品説明の脚注※2](<https://www.avene.co.jp/products/bc/23/>)（既取得の本文：温泉水の細菌叢由来の整肌成分としてエキス液、アルギニン、トロメタミン、水を並記） | 現行で支持 |  |
| アクアフィルスドロミエエキス液 | 限定 (N2→N2) | この出典は培養液との原料規格の同一性を検証しない | [製品説明の脚注※2](<https://www.avene.co.jp/products/bc/23/>)（既取得の本文：温泉水の細菌叢由来の整肌成分としてエキス液、アルギニン、トロメタミン、水を並記） | 記録上の注意 | 別名・規格の同一性を積極的には主張していない。 |
| アクアフィルスドロミエ培養液 | 由来 (S1→S1) | アクアフィルス・ドロミエの培養に由来する原料 | [Recent research / C+-Restore](<https://pierrefabreformed.com/en/asset/c-restoretm-avene>)（既取得の本文：温泉水中の当該細菌とその培養物からの抽出を記載） | 現行で支持 |  |
| アクアフィルスドロミエ培養液 | 用途 (U1,S2,N1→U1,S2,N1) | 培養液＋アルギニン＋トロメタミンの組み合わせの整肌 | [セープラスリストアの注記](<https://www.avene.co.jp/knowhow/ingredients_dermatologist/c-restore/>)（直接本文：培養液、アルギニン、トロメタミンを整肌成分として同一脚注で列挙） | 追加出典で支持 | 由来サイトだけでは日本語の配合成分リストと整肌用途を同時に示さないため、同一組み合わせを明示する説明を追加。 |
| アクアフィルスドロミエ培養液 | 限定 (N2→N2) | 原料の説明を細菌自体の皮膚上での増殖とは読まない | [C+-Restoreの開発](<https://pierrefabreformed.com/en/asset/c-restoretm-avene>)（既取得の本文：培養物からの原料成分の抽出であり、増殖の説明ではない） | 記録上の注意 | 培養の対象と外用した肌の区別。 |
| アクリル酸・メタクリル酸アルキル共重合体 | 構造 (S1→S1) | アクリル酸とメタクリル酸アルキルの共重合体 | [アクリル酸・メタクリル酸アルキル共重合体とは？](<https://www.sumitomoseika.co.jp/productarticles/seq12/>)（既取得の本文：外原規名、アクリル酸とメタクリル酸アルキルの共重合・疎水基の会合、増粘、乳化安定性、架橋度で性状を調節） | 現行で支持 |  |
| アクリル酸・メタクリル酸アルキル共重合体 | 性状 (S1→S1) | 長鎖アルキル基の疎水性を油になじむ部分と説明 | [アクリル酸・メタクリル酸アルキル共重合体とは？](<https://www.sumitomoseika.co.jp/productarticles/seq12/>)（既取得の本文：外原規名、アクリル酸とメタクリル酸アルキルの共重合・疎水基の会合、増粘、乳化安定性、架橋度で性状を調節） | 現行で支持 |  |
| アクリル酸・メタクリル酸アルキル共重合体 | 用途 (U1,S2→U1,S2) | 水系処方の増粘 | [アクリル酸・メタクリル酸アルキル共重合体とは？](<https://www.sumitomoseika.co.jp/productarticles/seq12/>)（既取得の本文：外原規名、アクリル酸とメタクリル酸アルキルの共重合・疎水基の会合、増粘、乳化安定性、架橋度で性状を調節） | 範囲を限定 | メーカーの外原規名資料に限定することを見出しにも記載。 |
| アクリル酸・メタクリル酸アルキル共重合体 | 作用対象 (U1,S2→U1,S2) | 乳化安定：製品の水相と油相の分離を抑える | [アクリル酸・メタクリル酸アルキル共重合体とは？](<https://www.sumitomoseika.co.jp/productarticles/seq12/>)（既取得の本文：外原規名、アクリル酸とメタクリル酸アルキルの共重合・疎水基の会合、増粘、乳化安定性、架橋度で性状を調節） | 範囲を限定 | メーカーが説明する規格の例。 |
| アクリル酸・メタクリル酸アルキル共重合体 | 規格 (N1→N1) | 住友精化が示す日本の医薬部外品原料規格名に基づく | [アクリル酸・メタクリル酸アルキル共重合体とは？](<https://www.sumitomoseika.co.jp/productarticles/seq12/>)（既取得の本文：外原規名、アクリル酸とメタクリル酸アルキルの共重合・疎水基の会合、増粘、乳化安定性、架橋度で性状を調節） | 現行で支持 |  |
| アクリル酸・メタクリル酸アルキル共重合体 | 性状 (N2→N2) | 架橋度によって増粘時の性質が変わる | [アクリル酸・メタクリル酸アルキル共重合体とは？](<https://www.sumitomoseika.co.jp/productarticles/seq12/>)（既取得の本文：外原規名、アクリル酸とメタクリル酸アルキルの共重合・疎水基の会合、増粘、乳化安定性、架橋度で性状を調節） | 範囲を限定 | 一般的な原料・処方差を記した旧注記から、同資料で読める架橋度と増粘時の性質に限定。 |
| アクリレーツ・酢酸ビニル共重合体 | 構造 (S1→S1) | アクリル系成分と酢酸ビニルをつないだ高分子 | [PDF4頁 Acrylates/VA Copolymer](<https://www.cir-safety.org/sites/default/files/119_tent_crosslinked_suppl1.pdf#page=4>)（直接本文：酢酸ビニルとアクリル酸・メタクリル酸または単純エステルの構造） | 追加出典で支持 | 機能欄から酢酸ビニルの構成までは読み取れないため。 |
| アクリレーツ・酢酸ビニル共重合体 | 用途 (U1,S2→U1,S2) | 塗った箇所に皮膜を作る | [FILM FORMING](<https://cosmileeurope.eu/inci/detail/427/acrylates-va-copolymer/>)（既取得の本文：皮膚・毛髪または爪に連続した皮膜を作る） | 現行で支持 |  |
| アクリレーツ・酢酸ビニル共重合体 | 限定 (N1→N1) | 膜の強さや落としやすさは単一成分だけでは決まらない | [Description、compositions/kits の段落](<https://patents.google.com/patent/US11291618B2/en>)（直接本文：複数ポリマーを含む特許処方で皮膜の乾燥と水などによる除去を説明） | 記録上の注意 | 組成例の説明としての注記。単独原料と完成処方の挙動を区別。 |
| アクリレーツクロスポリマー-2-ナトリウム | 構造 (S1→S1) | アクリル系高分子の架橋構造 | [表1 PDF32頁 上段、表2 PDF36頁](<https://www.cir-safety.org/sites/default/files/crossl092011final_for%20posting.pdf#page=32>)（既取得の本文：当該行はアクリル酸系の架橋重合物のNa塩・吸収剤、水で膨潤） | 現行で支持 |  |
| アクリレーツクロスポリマー-2-ナトリウム | 定義 (S1→S1) | 該当重合体のナトリウム塩 | [表1 PDF32頁 上段、表2 PDF36頁](<https://www.cir-safety.org/sites/default/files/crossl092011final_for%20posting.pdf#page=32>)（既取得の本文：当該行はアクリル酸系の架橋重合物のNa塩・吸収剤、水で膨潤） | 現行で支持 |  |
| アクリレーツクロスポリマー-2-ナトリウム | 用途 (U1,S2→U1,S2) | 製品中で液体を取り込む吸収剤（資料の水での膨潤は水の例） | [表1 PDF32頁 上段、表2 PDF36頁](<https://www.cir-safety.org/sites/default/files/crossl092011final_for%20posting.pdf#page=32>)（既取得の本文：当該行はアクリル酸系の架橋重合物のNa塩・吸収剤、水で膨潤） | 現行で支持 |  |
| アクリレーツクロスポリマー-2-ナトリウム | 限定 (N1→N1) | 似た名前の別ポリマーと同一規格・用途とみなさない | [表1 PDF32頁 上・下段](<https://www.cir-safety.org/sites/default/files/crossl092011final_for%20posting.pdf#page=32>)（既取得の本文：最上段は吸収剤、似た名称の別Naクロスポリマーは皮膜形成剤） | 現行で支持 |  |
| アクリロイルジメチルタウリンアンモニウム・ビニルピロリドン共重合体 | 性状 (S1→S1) | 水系に適した合成ポリマー | [Description／Product information／Applications](<https://www.clariant.com/en/products/aristoflex-avc>)（既取得の本文：合成ポリマーで水系処方に用い、水中油型乳化物の増粘・テクスチャを調整） | 現行で支持 |  |
| アクリロイルジメチルタウリンアンモニウム・ビニルピロリドン共重合体 | 用途 (U1,S2→U1,S2) | 水系／水中油型乳化物の増粘と硬さ・感触の調整 | [Description／Product information／Applications](<https://www.clariant.com/en/products/aristoflex-avc>)（既取得の本文：合成ポリマーで水系処方に用い、水中油型乳化物の増粘・テクスチャを調整） | 範囲を限定 | メーカーの特定原料例と明示。 |
| アクリロイルジメチルタウリンアンモニウム・ビニルピロリドン共重合体 | 用途 (U1,S2→U1,S2) | 同じメーカー原料は水系ジェルの形成にも用いる | [Clariant PDF2頁 Aqueous gels](<https://soap-formula.ru/assets/sertifikati_new/emulgatiri_zagustiteli/Aristoflex_AVC/Aristoflex_AVC_PFS.pdf#page=2>)（直接本文：同品を水系ジェルに用いる例） | 範囲を限定 | 化粧水に特定せず、メーカーが明記する水系ジェルの例に限定して出典を追加。 |
| アクリロイルジメチルタウリンアンモニウム・ビニルピロリドン共重合体 | 定義 (N1→N1) | 表示名に対応するINCIは Ammonium Acryloyldimethyltaurate/VP Copolymer | [Description／Product information／Applications](<https://www.clariant.com/en/products/aristoflex-avc>)（既取得の本文：合成ポリマーで水系処方に用い、水中油型乳化物の増粘・テクスチャを調整） | 現行で支持 |  |
| アクリロイルジメチルタウリンアンモニウム・ビニルピロリドン共重合体 | 構造 (N2→N2) | VPはビニルピロリドンの略 | [Substance information](<https://cosmileeurope.eu/inci/detail/875/ammonium-acryloyldimethyltaurate-vp-copolymer/>)（直接本文：ビニルピロリドンを構成単位とする重合体と記載） | 追加出典で支持 | 製品ページのINCI略記だけでは化学名が展開されない。 |
| アスパラギン酸 | 定義 (S1→S1) | タンパク質を構成するアミノ酸 | [表2 PDF8頁 Aspartic Acid と Asparagine](<https://cir-safety.org/sites/default/files/amacid092012rep.pdf>)（既取得の本文：側鎖にカルボキシル基を含むアスパラギン酸の定義とタンパク質のアミノ酸、アスパラギンのアミド構造とは別） | 現行で支持 |  |
| アスパラギン酸 | 性状 (S1→S1) | 酸性の性質をもつ | [表2 PDF8頁 Aspartic Acid と Asparagine](<https://cir-safety.org/sites/default/files/amacid092012rep.pdf>)（既取得の本文：側鎖にカルボキシル基を含むアスパラギン酸の定義とタンパク質のアミノ酸、アスパラギンのアミド構造とは別） | 現行で支持 |  |
| アスパラギン酸 | 用途 (U1,S2→U1,S2) | 化粧品で肌をすこやかに整える | [Function欄 SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/1271/aspartic-acid/>)（既取得の本文：同一INCIの整肌用途） | 現行で支持 |  |
| アスパラギン酸 | 構造 (N1→N1) | アスパラギンとは別のアミノ酸 | [表2 PDF8頁 Aspartic Acid と Asparagine](<https://cir-safety.org/sites/default/files/amacid092012rep.pdf>)（既取得の本文：側鎖にカルボキシル基を含むアスパラギン酸の定義とタンパク質のアミノ酸、アスパラギンのアミド構造とは別） | 現行で支持 |  |
| アラニン | 定義 (S1→S1) | アミノ酸でありタンパク質を構成するのはここではL体 | [表2 PDF8頁 Alanine行](<https://cir-safety.org/sites/default/files/amacid092012rep.pdf>)（既取得の本文：タンパク質を構成するL体（CAS 56-41-7）の構造） | 範囲を限定 | 検索のまとまりにはDL体があるため、L体に限定。 |
| アラニン | 性状 (S1→S2) | L-アラニンは水に溶けやすい | [Description](<https://doi.usp.org/USPFCC/FCC_F100886_03_01.html>)（直接本文：L体は水に溶けやすい） | 追加出典で支持 | 用途資料からは直接読めない物性。 |
| アラニン | 用途 (U1,S2→U1,S3) | 化粧品で肌をすこやかに整える | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/572/alanine/>)（既取得の本文：同一INCIの整肌用途） | 現行で支持 |  |
| アラニン | 構造 (N1→N1) | DL-アラニンに立体形の異なるD体・L体を含む | [PDF4頁のDL-Alanine / Racemateの欄](<https://pubs.rsc.org/en/content/articlepdf/2022/dt/d2dt00834c#page=4>)（直接本文：D/L体のラセミ体として扱う） | 追加出典で支持 | 検索上の統合と化学的同一性を区別。 |
| アラニン | 注記 (N1→N1) | アプリではDL-アラニンを同じ選択上のまとまりにする | なし | 記録上の注意 | dist/ingredient-options.js L270 の選択上の対応を検証。正規化ルールは変更なし。 |
| アラニン | 構造 (N2→N2) | ココイルアラニンNaは脂肪酸と結合させた別原料 | [製品概要と成分名](<https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-AMILITE-ACS-12-E-200729.pdf>)（既取得の本文：L-アラニンと脂肪酸に由来するココイルアラニンNaの洗浄剤） | 現行で支持 |  |
| アラニン | 用途 (N2→N2) | ココイルアラニンNaは洗浄剤の例 | [製品概要と成分名](<https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-AMILITE-ACS-12-E-200729.pdf>)（既取得の本文：L-アラニンと脂肪酸に由来するココイルアラニンNaの洗浄剤） | 現行で支持 |  |
| アラビアゴム | 由来 (S1→S1) | アカシア属の木の樹液由来 | [Definition・Solubility](<https://www.fao.org/4/w6355e/w6355e0g.htm>)（直接本文：アカシア属の樹液由来、多糖類が主体で水に溶ける） | 追加出典で支持 | 混合物の用途資料と単独の規格資料を分離。 |
| アラビアゴム | 定義 (S1→S1) | 主要成分は多糖類 | [Definition・Solubility](<https://www.fao.org/4/w6355e/w6355e0g.htm>)（直接本文：アカシア属の樹液由来、多糖類が主体で水に溶ける） | 追加出典で支持 | 単一多糖と断定せず、多糖類主体に修正。 |
| アラビアゴム | 性状 (S2→S1) | 原料が水に溶ける | [Definition・Solubility](<https://www.fao.org/4/w6355e/w6355e0g.htm>)（直接本文：アカシア属の樹液由来、多糖類が主体で水に溶ける） | 追加出典で支持 | 水に溶ける性質の拠り所を追加。 |
| アラビアゴム | 用途 (U1,S2,N1→U1,S2,N1) | アカシアセネガルガムとキサンタンガムの混合原料の増粘・安定化 | [EU07742 PDF1頁、SOLAGUM AX説明とINCI](<https://www.seppic.com/sites/seppic/files/2022/04/04/EU07742%20GB.pdf#page=1>)（直接本文：アカシアセネガルガムとキサンタンガムの混合・増粘・安定化） | 範囲を限定 | 見出しと本文を同一混合物に限定。メーカー配合例のPDFで確認。 |
| アラビアゴム | 限定 (N1→N2) | アラビアゴム単独での同じ用途／性能の証明ではない | [EU07742 PDF1頁、SOLAGUM AX説明とINCI](<https://www.seppic.com/sites/seppic/files/2022/04/04/EU07742%20GB.pdf#page=1>)（直接本文：アカシアセネガルガムとキサンタンガムの混合・増粘・安定化） | 記録上の注意 | 混合原料と単独成分を区別。 |
| アルガンオイル | 由来 (S1→S1) | 種子の中身から得るアルガン油 | [Used plant parts／Background／EMOLLIENT](<https://cosmileeurope.eu/inci/detail/1152/argania-spinosa-kernel-oil/>)（直接本文：同一INCI、アルガンの種子・核と肌を柔らかくなめらかにする用途） | 追加出典で支持 | 種・器官に対応する個別出典を明記。 |
| アルガンオイル | 用途 (U1,S2→U1,S2) | 肌に油分を補い、やわらかくなめらかに保つ | [Used plant parts／Background／EMOLLIENT](<https://cosmileeurope.eu/inci/detail/1152/argania-spinosa-kernel-oil/>)（直接本文：同一INCI、アルガンの種子・核と肌を柔らかくなめらかにする用途） | 追加出典で支持 | 油性感触の対象を皮膚に特定。 |
| アルガンオイル | 作用対象 (U1,S2→) | 製品ののびを整える | [Used plant parts／Background／EMOLLIENT](<https://cosmileeurope.eu/inci/detail/1152/argania-spinosa-kernel-oil/>)（直接本文：同一INCI、アルガンの種子・核と肌を柔らかくなめらかにする用途） | 削除 | エモリエントは皮膚のなめらかさで、製品の展延性は直接の裏付けなし。 |
| アルガンオイル | 定義 (N1→N1) | アルガニアスピノサ核油（同一INCI） | [Used plant parts／Background／EMOLLIENT](<https://cosmileeurope.eu/inci/detail/1152/argania-spinosa-kernel-oil/>)（直接本文：同一INCI、アルガンの種子・核と肌を柔らかくなめらかにする用途） | 現行で支持 |  |
| アルガンオイル | 限定 (N2→N2) | 水添アルガン油とは区別 | [表1 PDF2頁 Argania spinosaの2行](<https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf>)（既取得の本文：アルガン核油と水添品が別々に列記） | 範囲を限定 | 化粧品資料の名称区別は保持し、当該原料の製造方法まで推定しない。 |
| アルギン酸ナトリウム | 由来 (S1→S1) | アルギン酸は海藻由来の多糖類 | [表1 Algin行・Alginic Acid行](<https://cir-safety.org/sites/default/files/plpogu092015final.pdf>)（既取得の本文：褐藻由来のアルギン酸とそのナトリウム塩を別に定義） | 現行で支持 |  |
| アルギン酸ナトリウム | 構造 (S1,N1→S1,N1) | アルギン酸とそのナトリウム塩の区別 | [表1 Algin行・Alginic Acid行](<https://cir-safety.org/sites/default/files/plpogu092015final.pdf>)（既取得の本文：褐藻由来のアルギン酸とそのナトリウム塩を別に定義） | 現行で支持 |  |
| アルギン酸ナトリウム | 性状 (S2,N1→S2,N2) | アルギン酸Naは水に溶解する | [Definition／Solubility](<https://www.fao.org/4/W6355E/w6355e0x.htm>)（直接本文：アルギン酸Naは水に徐々に溶け粘性のある液になる） | 追加出典で支持 | 個別の溶解性の根拠を追加。 |
| アルギン酸ナトリウム | 用途 (U1,S2→U1,S2) | 水系の製品の増粘 | [Definition／Solubility](<https://www.fao.org/4/W6355E/w6355e0x.htm>)（直接本文：アルギン酸Naは水に徐々に溶け粘性のある液になる）／[表2 Algin行](<https://cir-safety.org/sites/default/files/plpogu092015final.pdf>)（既取得の本文：水系増粘用途） | 現行で支持 |  |
| アルギン酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 粉体の結合 | [BINDING／VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/630/algin/>)（直接本文：対象は粉状製品の結合／化粧品の粘度調整） | 範囲を限定 | 製品全般の成分にも読める結着用途から、明示される粉状製品を特定。 |
| アルギン酸ナトリウム | 限定 (N1→) | すべての他の塩と溶け方等が異なるという一般化 | [Definition／Solubility](<https://www.fao.org/4/W6355E/w6355e0x.htm>)（直接本文：アルギン酸Naは水に徐々に溶け粘性のある液になる） | 削除 | 塩によっては水への溶解性が類似する。比較は取らず最終記載はナトリウム塩についてのみ。 |
| アンズ核油 | 部位 (S1→S1) | アンズの核の内側の種子から得られる油 | [Used plant parts／SKIN CONDITIONING／Occurrence](<https://cosmileeurope.eu/inci/detail/13280/prunus-armeniaca-kernel-oil/>)（直接本文：アンズの核と整肌用途・化粧品中に油分として使う例） | 追加出典で支持 | 核の説明を個別の部位欄で照合。 |
| アンズ核油 | 用途 (U1,S2→U1,S2) | 乳液・クリームなどの油分として肌を整える | [Used plant parts／SKIN CONDITIONING／Occurrence](<https://cosmileeurope.eu/inci/detail/13280/prunus-armeniaca-kernel-oil/>)（直接本文：アンズの核と整肌用途・化粧品中に油分として使う例） | 範囲を限定 | CIRの油類全般の記述でなく、同一INCIのSKIN CONDITIONINGを見出し・本文に採用。 |
| アンズ核油 | 限定 (N1→N1) | アンズ果実エキスは果肉抽出で核油とは異なる | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/13276/prunus-armeniaca-fruit-extract/>)（直接本文：別INCIで果肉の溶媒抽出物） | 追加出典で支持 | 別原料の器官・製法を確認。 |
| イソブタン | 定義 (S1→S1) | 炭化水素（炭素と水素からなる） | [Formula・Physical Description・Boiling Point](<https://www.cdc.gov/niosh/npg/npgd0350.html>)（直接本文：C4H10、常温気体で、加圧下で液化したガスとして扱われる） | 追加出典で支持 | 物質情報を指す出典を追加。 |
| イソブタン | 性状 (S1→S1) | 常温で気体 | [Formula・Physical Description・Boiling Point](<https://www.cdc.gov/niosh/npg/npgd0350.html>)（直接本文：C4H10、常温気体で、加圧下で液化したガスとして扱われる） | 追加出典で支持 | CIRの揮発性だけでは常温の相を特定しない。 |
| イソブタン | 用途 (U1,S2,N1→U1,S2,N1) | 皮膚の作用とは別に容器から製品を出す噴射剤 | [本文最後の段落・表1](<https://www.cir-safety.org/sites/default/files/RRSum_Isobutane_122023.pdf>)（既取得の本文：揮発性の噴射剤、スプレー製品の記録と製品用の用途） | 現行で支持 |  |
| イソブタン | 限定 (S2→S2) | 泡状エアゾールの噴射剤候補でもある | [明細書「噴射剤」節](<https://patents.google.com/patent/JP7882883B2/ja>)（同一資料の別経路：泡状エアゾール化粧料の製剤上の噴射剤候補としてイソブタンを列記） | 追加出典で支持 | 泡製品用途の実装とポンプの形態は別。特許記載の候補であり単独で全ての泡を作るという主張ではない。 |
| イソプロパノール | 定義 (S1→S1) | イソプロピルアルコールという別名 | [Name・Background・SOLVENT](<https://cosmileeurope.eu/inci/detail/7488/isopropyl-alcohol/>)（既取得の本文：同一物質の別名と他の成分を溶かす溶剤機能） | 現行で支持 |  |
| イソプロパノール | 性状 (S1→S1) | 蒸発しやすい液体 | [Synonyms・Physical Description・Vapor Pressure](<https://www.cdc.gov/niosh/npg/npgd0359.html>)（直接本文：isopropanol / isopropyl alcohol、液体、蒸気圧33 mmHg） | 追加出典で支持 | 既掲PubChemの読者画面は確認ページのみ。状態と蒸気圧が読める同物質資料を追加。 |
| イソプロパノール | 用途 (U1,S2→U1,S2) | 化粧品中の他成分の溶剤 | [Name・Background・SOLVENT](<https://cosmileeurope.eu/inci/detail/7488/isopropyl-alcohol/>)（既取得の本文：同一物質の別名と他の成分を溶かす溶剤機能） | 現行で支持 |  |
| イソプロパノール | 限定 (N1→N1) | 化粧品での配合だけから消毒用と同じ濃度・用途は分からない | [Name・Background・SOLVENT](<https://cosmileeurope.eu/inci/detail/7488/isopropyl-alcohol/>)（既取得の本文：同一物質の別名と他の成分を溶かす溶剤機能） | 記録上の注意 | 成分名から濃度や消毒作用を推定しない。 |
| イソペンタン | 定義 (S1→S1) | 炭化水素 | [Formula／Normal boiling point](<https://webbook.nist.gov/cgi/cbook.cgi?ID=C78784&Type=TBOIL>)（直接本文：イソペンタンはC5H12で標準沸点約28℃） | 追加出典で支持 | 分子式を同定資料で確認。 |
| イソペンタン | 性状 (S1→S1) | 蒸発しやすい | [Formula／Normal boiling point](<https://webbook.nist.gov/cgi/cbook.cgi?ID=C78784&Type=TBOIL>)（直接本文：イソペンタンはC5H12で標準沸点約28℃） | 追加出典で支持 | 低沸点とCIR本文の揮発性の記載を区別して確認。 |
| イソペンタン | 用途 (U1,S2→U1,S2) | エアゾール製品の噴射剤 | [Function欄 PROPELLANT](<https://cosmileeurope.eu/inci/detail/7471/isopentane/>)（直接本文：化粧品をエアゾール容器から出すための用途） | 追加出典で支持 | 同一INCIの機能欄を追加。 |
| イソペンタン | 限定 (N1→N1) | イソブタンは組成と沸点が異なる別化合物 | [Formula／Normal boiling point](<https://webbook.nist.gov/cgi/cbook.cgi?ID=C78784&Type=TBOIL>)（直接本文：イソペンタンはC5H12で標準沸点約28℃）／[Formula／Boiling Point](<https://www.cdc.gov/niosh/npg/npgd0350.html>)（直接本文：イソブタンはC4H10で別の沸点を持つ） | 範囲を限定 | 定義できる比較値を確認したので比較を沸点に置き換え。 |
| イソロイシン | 定義 (S1→S1) | 分岐した構造を持つアミノ酸 | [表2 PDF11頁 Isoleucine と Leucine](<https://cir-safety.org/sites/default/files/amacid092012rep.pdf>)（既取得の本文：側鎖は分岐したsec-ブチル。ロイシンはイソブチル側鎖と別に定義） | 現行で支持 |  |
| イソロイシン | 用途 (U1,S2→U1,S2) | 化粧品で肌をすこやかに整える | [Function欄 SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/7448/isoleucine/>)（既取得の本文：同一INCIの整肌用途） | 現行で支持 |  |
| イソロイシン | 構造 (N1→N1) | ロイシンとは別のアミノ酸 | [表2 PDF11頁 Isoleucine と Leucine](<https://cir-safety.org/sites/default/files/amacid092012rep.pdf>)（既取得の本文：側鎖は分岐したsec-ブチル。ロイシンはイソブチル側鎖と別に定義） | 現行で支持 |  |
| エゴマ油 | 由来 (S1→S1) | エゴマの種子から得られる油 | [Used plant parts／Type of preparation／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/11461/perilla-ocymoides-seed-oil/>)（直接本文：エゴマの種子（核）、油類、同一INCIの整肌機能） | 追加出典で支持 | 同一INCIの採取部位を直接照合。 |
| エゴマ油 | 用途 (U1,S2→U1,S2) | 油分を補い、肌をすこやかに整える用途 | [Used plant parts／Type of preparation／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/11461/perilla-ocymoides-seed-oil/>)（直接本文：エゴマの種子（核）、油類、同一INCIの整肌機能） | 範囲を限定 | CIRの油類全体のエモリエント機能を当該INCI一律に外挿せず、資料上の機能である整肌を採用。 |
| エゴマ油 | 限定 (N1→N1) | 葉の抽出物と種子油とは異なる原料 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/11458/perilla-ocymoides-leaf-extract/>)（直接本文：別INCIでエゴマの葉の溶媒抽出物） | 追加出典で支持 | 別原料の部位と調製方法を確認。 |
| エチルパラベン | 定義 (S1→S1) | パラベンの一種 | [Name / description、Background](<https://cosmileeurope.eu/inci/detail/5504/ethylparaben/>)（直接本文：4-ヒドロキシ安息香酸エチルとパラベン類の定義） | 追加出典で支持 | 同一INCIの資料から分類と個別名を直接確認。 |
| エチルパラベン | 構造 (S1→S1) | パラヒドロキシ安息香酸のエチルエステル | [Name / description、Background](<https://cosmileeurope.eu/inci/detail/5504/ethylparaben/>)（直接本文：4-ヒドロキシ安息香酸エチルとパラベン類の定義） | 追加出典で支持 | 読みやすい名称資料を追加。 |
| エチルパラベン | 用途 (U1,S2→U1,S2) | 製品中の微生物による品質劣化を抑える防腐 | [PRESERVATIVE／Background](<https://cosmileeurope.eu/inci/detail/5504/ethylparaben/>)（直接本文：化粧品製品の微生物による変敗防止） | 追加出典で支持 | 定義に加え、製品に対する用途の説明を同じページで確認。 |
| エチルパラベン | 作用対象 (N1→N1) | 防腐は化粧品自体を対象にし、肌の殺菌用途を示さない | [PRESERVATIVE／Background](<https://cosmileeurope.eu/inci/detail/5504/ethylparaben/>)（直接本文：化粧品製品の微生物による変敗防止） | 現行で支持 |  |
| オオアザミ種子油 | 由来 (S1→S1) | オオアザミの種子から得られる油 | [Used plant parts／Type of preparation／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/14483/silybum-marianum-seed-oil/>)（直接本文：オオアザミの種子（核）、油類、同一INCIの整肌機能） | 追加出典で支持 | 同一INCIの採取部位を直接照合。 |
| オオアザミ種子油 | 用途 (U1,S2→U1,S2) | 油分を補い、肌をすこやかに整える用途 | [Used plant parts／Type of preparation／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/14483/silybum-marianum-seed-oil/>)（直接本文：オオアザミの種子（核）、油類、同一INCIの整肌機能） | 範囲を限定 | CIRの油類全体のエモリエント機能を当該INCI一律に外挿せず、資料上の機能である整肌を採用。 |
| オオアザミ種子油 | 限定 (N1→N1) | 果肉の抽出物と種子油とは異なる原料 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/14481/silybum-marianum-fruit-extract/>)（直接本文：別INCIでオオアザミの果肉の溶媒抽出物） | 追加出典で支持 | 別原料の部位と調製方法を確認。 |
| オクチルドデカノール | 構造 (S1→S1) | 枝分かれしたアルコール | [PDF7頁 §15](<https://ec.europa.eu/health/ph_risk/committees/sccp/documents/out123_en.pdf#page=7>)（直接本文：分岐したGuerbetアルコールの命名例に当該名） | 追加出典で支持 | 「アルコール」の種類・構造を別資料で裏付ける。 |
| オクチルドデカノール | 用途 (U1,S1,S2→U1,S1,S2) | 油性の基剤としてクリームなどに使う | [原料組成・用途、医薬品/香粧品用途の段落](<https://chemical.kao.com/ja/products/B0002243_ja/>)（既取得の本文：2-オクチルドデカノールと、油性剤・クリーム/乳液の乳化安定補助・さらりとした感触を記載） | 現行で支持 |  |
| オクチルドデカノール | 作用対象 (U1,S2→U1,S2) | 皮膚に塗った際の感触を整える | [原料組成・用途、医薬品/香粧品用途の段落](<https://chemical.kao.com/ja/products/B0002243_ja/>)（既取得の本文：2-オクチルドデカノールと、油性剤・クリーム/乳液の乳化安定補助・さらりとした感触を記載） | 現行で支持 |  |
| オクチルドデカノール | 限定 (S2→S2,N1) | 水と油を含むクリーム・乳液の分離を抑える補助の例 | [原料組成・用途、医薬品/香粧品用途の段落](<https://chemical.kao.com/ja/products/B0002243_ja/>)（既取得の本文：2-オクチルドデカノールと、油性剤・クリーム/乳液の乳化安定補助・さらりとした感触を記載） | 範囲を限定 | 同社の原料資料に示される例であり、単独効果・全ての処方への一般化を避ける。 |
| カニナバラ果実油 | 部位 (S1→S1) | カニナバラ果実由来の油 | [Name／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/13789/rosa-canina-fruit-oil/>)（直接本文：Rosa canina、果肉由来、油として掲載） | 追加出典で支持 | 植物油群の一覧ではなく同一INCIの果肉欄を併記。 |
| カニナバラ果実油 | 用途 (U1,S2→U1,S2) | 肌に油分を補い、柔らかくなめらかに保つ | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/13789/rosa-canina-fruit-oil/>)（直接本文：肌を柔らかくなめらかに保つ用途） | 追加出典で支持 | 同一果実油の機能欄を採用。 |
| カニナバラ果実油 | 限定 (N1→N1) | ここで扱うのはカニナバラ果実油 | [Name／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/13789/rosa-canina-fruit-oil/>)（直接本文：Rosa canina、果肉由来、油として掲載） | 現行で支持 |  |
| カノラ油 | 由来 (S1→S1) | カノラに使うナタネの油 | [Substance information](<https://cosmileeurope.eu/inci/detail/2549/canola-oil/>)（直接本文：Brassica napus seed oil に基づく原料） | 追加出典で支持 | 同一INCIの由来を明示。 |
| カノラ油 | 用途 (U1,S2→U1,S2) | 肌に油分を補い、やわらかい感触を保つ油 | [EMOLLIENT](<https://cosmileeurope.eu/inci/detail/2549/canola-oil/>)（直接本文：肌を柔らかくなめらかに保つ機能） | 追加出典で支持 | 個別資料で整肌と対象を確認。 |
| カノラ油 | 製法 (N1→N1) | 水添カノラ油は水素で処理する別原料 | [Substance information](<https://cosmileeurope.eu/inci/detail/6588/hydrogenated-canola-oil/>)（直接本文：水素処理をしたナタネ由来の油） | 追加出典で支持 | 非水添と水添を別に照合。 |
| カラギーナン | 由来 (S1→S1) | 赤い系統の海藻の一群から得る | [表1 Carrageenan行](<https://cir-safety.org/sites/default/files/plpogu092015final.pdf>)（既取得の本文：紅藻から得る） | 現行で支持 |  |
| カラギーナン | 構造 (S1→S1) | 多糖類 | [表1 Carrageenan行](<https://cir-safety.org/sites/default/files/plpogu092015final.pdf>)（既取得の本文：赤藻から得る硫酸化多糖） | 現行で支持 |  |
| カラギーナン | 用途 (U1,S2→U1,S2) | 水の多い化粧品にとろみをつけ質感を調整 | [表2 Carrageenan行](<https://cir-safety.org/sites/default/files/plpogu092015final.pdf>)（既取得の本文：水系の粘度を高める用途） | 現行で支持 |  |
| カラギーナン | 性状 (N1→N1) | 種類によってゲル化と固さが異なる | [PDF2頁 IDENTIFICATION](<https://www.fao.org/fileadmin/user_upload/jecfa_additives/docs/monograph16/additive-117-m16.pdf#page=2>)（直接本文：カッパ・イオタ・ラムダのゲルの性質の違い） | 追加出典で支持 | 用途の別ではなく、規格資料の物性だけを採用。 |
| カラギーナン | 限定 (N2→N2) | 加水分解カラギーナンと区別 | [表1 Hydrolyzed Carrageenan行](<https://cir-safety.org/sites/default/files/plpogu092015final.pdf>)（既取得の本文：酸・酵素等によるカラギーナンの加水分解物を別項目で定義） | 現行で支持 |  |
| グリシン | 構造 (S1→S1) | タンパク質を構成するアミノ酸の中で最も単純な構造 | [ChEBI Definition](<https://www.zfin.org/action/ontology/term/CHEBI:15428>)（直接本文：側鎖に水素がある最も単純なタンパク質構成アミノ酸） | 範囲を限定 | 比較範囲を「たんぱく質を構成する」に明示。 |
| グリシン | 用途 (U1,S2→U1,S2) | 肌をすこやかに整える | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/6084/glycine/>)（既取得の本文：肌のコンディションを保つ用途） | 現行で支持 |  |
| グリシン | 作用対象 (U1,S2→U1,S2) | 製品のpHを調整する | [BUFFERING](<https://cosmileeurope.eu/inci/detail/6084/glycine/>)（既取得の本文：化粧品自体のpH調整） | 現行で支持 |  |
| グリシン | 構造 (N1→N1) | グリシルグリシンはグリシン2残基の別化合物 | [Other names／Chemical structure](<https://webbook.nist.gov/cgi/cbook.cgi?ID=C556503&Mask=D>)（直接本文：Glycine dipeptide と構造図） | 追加出典で支持 | 比較対象を明示する個別資料を追加。 |
| コーン油 | 由来 (S1→S1) | トウモロコシの種子に由来する油 | [Description](<https://doi.usp.org/USPFCC/FCC_F100315_03_01.html>)（直接本文：通常はトウモロコシ胚芽から得る油） | 追加出典で支持 | 胚芽由来の例を定義と一緒に確認。 |
| コーン油 | 作用対象 (U1,S2→U1,S2) | 肌に油分を補って整肌する | [Type of preparation／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/17074/zea-mays-oil/>)（直接本文：油状原料と肌を整える機能） | 範囲を限定 | 旧文の乾燥・かさつきとエモリエント機能への特定は個別機能欄から読めないため、整肌に範囲を合わせる。 |
| コーン油 | 限定 (N1→N1) | CIRではコーン油とコーン胚芽油を別名称として掲載 | [表1 最終ページ Zea mays 2行](<https://static1.squarespace.com/static/5b904ffd25bf02d259d1a6b1/t/5f10822d741f581f61ad8d56/1594917430204/CIR-Sclerocarya_Birrea_Seed_Oil.pdf>)（既取得の本文：油と胚芽油の名称が別に列記） | 現行で支持 |  |
| コーン油 | 由来 (N2→N2) | 名称が別でもコーン油は通常胚芽由来の規格がある | [Description](<https://doi.usp.org/USPFCC/FCC_F100315_03_01.html>)（直接本文：通常はトウモロコシ胚芽から得る油） | 追加出典で支持 | 名称の別と組成・採取部位の違いを混同しない。 |
| コムギ胚芽油 | 部位 (S1→S1) | コムギの胚芽から得る油 | [Name／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/16621/triticum-vulgare-germ-oil/>)（直接本文：コムギの胚芽からの油） | 追加出典で支持 | 同一INCIの部位を照合。 |
| コムギ胚芽油 | 定義 (S1→S1) | コムギの胚芽は発芽時の芽・根になる組織を含む | [THE SEED, GERMINATION AND SEEDLING EMERGENCE／Figure 2.3](<https://www.fao.org/4/y4011e/y4011e05.htm>)（直接本文：胚芽に幼芽・幼根があり発芽時に現れる） | 追加出典で支持 | 油の用途資料の外にある植物学的説明を別に裏付け。 |
| コムギ胚芽油 | 用途 (U1,S2→U1,S2) | 油分を補って肌を柔らかく保つ油 | [EMOLLIENT](<https://cosmileeurope.eu/inci/detail/16621/triticum-vulgare-germ-oil/>)（直接本文：肌を柔らかくなめらかに保つ用途） | 追加出典で支持 | 単独INCIの用途資料。 |
| コムギ胚芽油 | 限定 (N1→N1) | タンパクやその加水分解品の説明でなく胚芽油 | [Name／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/16621/triticum-vulgare-germ-oil/>)（直接本文：コムギの胚芽からの油） | 記録上の注意 | 原料の対象を油に限定する注記。 |
| ザクロ種子油 | 部位 (S1→S1) | ザクロの種子から得られる油 | [Name／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/13428/punica-granatum-seed-oil/>)（直接本文：ザクロの種子油） | 追加出典で支持 | 個別の由来を併記。 |
| ザクロ種子油 | 作用対象 (U1,S2→U1,S2) | 肌表面の油分として、肌を柔らかく保つ | [EMOLLIENT](<https://cosmileeurope.eu/inci/detail/13428/punica-granatum-seed-oil/>)（直接本文：肌を柔らかくなめらかに保つ用途） | 追加出典で支持 | 肌の感触の目的を同一INCIのエモリエント機能と照合。 |
| ザクロ種子油 | 限定 (N1→N1) | 果汁と種子油は異なる | [Name／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/13428/punica-granatum-seed-oil/>)（直接本文：ザクロの種子油）／[INCIとType of preparation](<https://cosmileeurope.eu/inci/detail/13421/punica-granatum-fruit-juice/>)（直接本文：果汁の別INCI） | 追加出典で支持 | 同じ植物の異なる調製に対応するURL。 |
| ザクロ種子油 | 限定 (N1→N1) | 果実エキスと種子油は異なる | [Name／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/13428/punica-granatum-seed-oil/>)（直接本文：ザクロの種子油）／[INCIとType of preparation](<https://cosmileeurope.eu/inci/detail/13420/punica-granatum-fruit-extract/>)（直接本文：果実エキスの別INCI） | 追加出典で支持 | 同一植物の部位・調製を区別。 |
| サチャインチ油 | 定義 (S1→S1) | サチャインチはプルケネチア・ボルビリスの通称 | [INCI／Name／Used plant parts](<https://cosmileeurope.eu/inci/detail/11870/plukenetia-volubilis-seed-oil/>)（直接本文：サチャインチ（Plukenetia volubilis）の種子の油） | 追加出典で支持 | 学名を同一成分資料で照合。 |
| サチャインチ油 | 部位 (S1,N2→S1,N2) | サチャインチの種子の油 | [INCI／Name／Used plant parts](<https://cosmileeurope.eu/inci/detail/11870/plukenetia-volubilis-seed-oil/>)（直接本文：サチャインチ（Plukenetia volubilis）の種子の油） | 追加出典で支持 | 対象は種子由来。 |
| サチャインチ油 | 用途 (U1,S2→U1,S2) | 化粧品の油分として肌をなめらかに保つ | [EMOLLIENT](<https://cosmileeurope.eu/inci/detail/11870/plukenetia-volubilis-seed-oil/>)（直接本文：肌を柔らかくなめらかに保つ用途） | 追加出典で支持 | 化粧品としてのエモリエントを個別資料で確認。 |
| サチャインチ油 | 定義 (N1→N1) | プルケネチアボルビリス種子油の表示に対応 | [INCI／Name／Used plant parts](<https://cosmileeurope.eu/inci/detail/11870/plukenetia-volubilis-seed-oil/>)（直接本文：サチャインチ（Plukenetia volubilis）の種子の油） | 現行で支持 |  |
| シア脂油 | 由来 (S1→S1) | シア脂はシアの種子・核から得られる | [表1 Butyrospermum Parkii (Shea) Butter 行](<https://www.cir-safety.org/sites/default/files/shea092017final.pdf#page=11>)（既取得の本文：核由来の脂と植物名） | 現行で支持 |  |
| シア脂油 | 製法 (S1→S1) | シア脂油はシア脂から得る液状分画 | [表1 PDF11頁 Butyrospermum Parkii (Shea) Oil行](<https://www.cir-safety.org/sites/default/files/shea092017final.pdf#page=11>)（既取得の本文：同一油をシア脂から得られる液状分画と定義） | 現行で支持 |  |
| シア脂油 | 用途 (U1,S2→U1,S2) | 油分を補い肌を柔らかくなめらかにする | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/2055/butyrospermum-parkii-oil/>)（直接本文：シア脂油の皮膚エモリエント用途） | 追加出典で支持 | 既掲CIR当該行では閉塞性・整肌。エモリエント表現の直接根拠を追加。 |
| ジメチコンクロスポリマー | 構造 (S1→S1) | ジメチコンの鎖を架橋した高分子 | [Substance information](<https://cosmileeurope.eu/inci/detail/4584/dimethicone-crosspolymer/>)（直接本文：ジメチコン由来で網目状に架橋した重合体） | 追加出典で支持 | 混合物資料と成分自体の構造資料を分け、弾力を全ての規格に一般化しない。 |
| ジメチコンクロスポリマー | 作用対象 (U1,S2→U1,S2) | 油分の多い処方にとろみをつける混合原料の例 | [製品説明／Benefits](<https://www.dow.com/en-us/pdp.dowsil-9041-silicone-elastomer-blend.03169677z.html>)（既取得の本文：低粘度ジメチコンと架橋型ジメチコンの混合物、無水・油中水型処方の増粘と感触） | 範囲を限定 | Dowの混合物についての記載。 |
| ジメチコンクロスポリマー | 作用対象 (U1,S2→U1,S2) | 肌に塗ったときのなめらかな感触を与える混合原料の例 | [製品説明／Benefits](<https://www.dow.com/en-us/pdp.dowsil-9041-silicone-elastomer-blend.03169677z.html>)（既取得の本文：低粘度ジメチコンと架橋型ジメチコンの混合物、無水・油中水型処方の増粘と感触） | 範囲を限定 | 成分単独の効果でなく、見出し・本文の両方を混合例に限定。 |
| ジメチコンクロスポリマー | 定義 (N1→N1) | DOWSIL 9041＝液状ジメチコンと架橋体の混合物 | [製品説明／Benefits](<https://www.dow.com/en-us/pdp.dowsil-9041-silicone-elastomer-blend.03169677z.html>)（既取得の本文：低粘度ジメチコンと架橋型ジメチコンの混合物、無水・油中水型処方の増粘と感触） | 現行で支持 |  |
| ジメチコンクロスポリマー | 限定 (N2→N2) | 混合物の感触を単独原料に帰さない | [製品説明／Benefits](<https://www.dow.com/en-us/pdp.dowsil-9041-silicone-elastomer-blend.03169677z.html>)（既取得の本文：低粘度ジメチコンと架橋型ジメチコンの混合物、無水・油中水型処方の増粘と感触） | 記録上の注意 | 同一処方の物性と単独の機能を分離。 |
| 水添パーム核油 | 製法 (S1→S1) | パーム核油に水素を加えて得る | [CXS 210 §2.1.8, §2.1.9](<https://www.fao.org/4/y2774e/y2774e04.htm>)（直接本文：パーム核油は実の核、パーム油は実の果肉）／[PDF3頁 Hydrogenated Palm Oil・Hydrogenated Palm Kernel Oil](<https://cir-reports.cir-safety.org/view-attachment?id=bf7ec8b6-8d74-ec11-8943-0022482f06a6#page=3>)（直接本文：パーム油と核油はそれぞれを水素処理して得る別原料） | 追加出典で支持 | 個別原料の調製方法を当該CIR節で照合。 |
| 水添パーム核油 | 用途 (U1,S2→U1,S2) | 化粧品の油分として肌をなめらか・やわらかく保つ | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/27921/hydrogenated-palm-kernel-oil/>)（直接本文：同一化粧品原料で皮膚を柔らかくなめらかにする用途） | 追加出典で支持 | 同一INCIのエモリエント機能を追加。 |
| 水添パーム核油 | 部位 (N1→N1) | 水添パーム油と水添パーム核油は出発原料の部位が異なる | [CXS 210 §2.1.8, §2.1.9](<https://www.fao.org/4/y2774e/y2774e04.htm>)（直接本文：パーム核油は実の核、パーム油は実の果肉）／[PDF3頁 Hydrogenated Palm Oil・Hydrogenated Palm Kernel Oil](<https://cir-reports.cir-safety.org/view-attachment?id=bf7ec8b6-8d74-ec11-8943-0022482f06a6#page=3>)（直接本文：パーム油と核油はそれぞれを水素処理して得る別原料） | 追加出典で支持 | 核と果肉を別に記録。 |
| 水添パーム油 | 製法 (S1→S1) | パーム油に水素を加えて得る | [CXS 210 §2.1.8, §2.1.9](<https://www.fao.org/4/y2774e/y2774e04.htm>)（直接本文：パーム核油は実の核、パーム油は実の果肉）／[PDF3頁 Hydrogenated Palm Oil・Hydrogenated Palm Kernel Oil](<https://cir-reports.cir-safety.org/view-attachment?id=bf7ec8b6-8d74-ec11-8943-0022482f06a6#page=3>)（直接本文：パーム油と核油はそれぞれを水素処理して得る別原料） | 追加出典で支持 | 個別原料の調製方法を当該CIR節で照合。 |
| 水添パーム油 | 用途 (U1,S2→U1,S2) | 化粧品の油分として肌をなめらか・やわらかく保つ | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/6687/hydrogenated-palm-oil/>)（直接本文：同一化粧品原料で皮膚を柔らかくなめらかにする用途） | 追加出典で支持 | 同一INCIのエモリエント機能を追加。 |
| 水添パーム油 | 部位 (N1→N1) | 水添パーム油と水添パーム核油は出発原料の部位が異なる | [CXS 210 §2.1.8, §2.1.9](<https://www.fao.org/4/y2774e/y2774e04.htm>)（直接本文：パーム核油は実の核、パーム油は実の果肉）／[PDF3頁 Hydrogenated Palm Oil・Hydrogenated Palm Kernel Oil](<https://cir-reports.cir-safety.org/view-attachment?id=bf7ec8b6-8d74-ec11-8943-0022482f06a6#page=3>)（直接本文：パーム油と核油はそれぞれを水素処理して得る別原料） | 追加出典で支持 | 核と果肉を別に記録。 |
| 水添ヤシ油 | 由来 (S1→S1) | ココヤシの果実の油が出発原料 | [Substance information／Background](<https://cosmileeurope.eu/inci/detail/6605/hydrogenated-coconut-oil/>)（直接本文：ココヤシ油は果実由来で同一水添品の出発原料） | 追加出典で支持 | 部位の説明を独立して裏付ける。 |
| 水添ヤシ油 | 製法 (S1→S1) | ココヤシ油を水素処理 | [Substance information](<https://cosmileeurope.eu/inci/detail/6605/hydrogenated-coconut-oil/>)（直接本文：ココヤシ油の水素処理） | 追加出典で支持 | 水添の説明の明記がある個別資料。 |
| 水添ヤシ油 | 用途 (U1,S2→U1,S2) | 肌に油分を補い、柔らかくなめらかに保つ | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/6605/hydrogenated-coconut-oil/>)（直接本文：同一化粧品原料で皮膚を柔らかくなめらかにする用途） | 範囲を限定 | 個別機能欄を採用し、唇の用途までは一般化しない。 |
| 水添ヤシ油 | 限定 (N1→N1) | 水添パーム油とは出発原料が異なる | [PDF3頁 Hydrogenated Palm Oil・Hydrogenated Palm Kernel Oil](<https://cir-reports.cir-safety.org/view-attachment?id=bf7ec8b6-8d74-ec11-8943-0022482f06a6#page=3>)（直接本文：パーム油と核油はそれぞれを水素処理して得る別原料） | 追加出典で支持 | 別原料の定義資料を併記。 |
| 水添野菜油 | 由来 (S1→S1) | 植物油由来の原料 | [Name／Origin](<https://cosmileeurope.eu/inci/detail/6760/hydrogenated-vegetable-oil/>)（直接本文：水添植物油の名称と植物/合成由来の欄） | 追加出典で支持 | 対象INCIと区分を確認。 |
| 水添野菜油 | 製法 (S1→S1) | 植物油への水素処理 | [DEFINITION 公開範囲](<https://doi.usp.org/USPNF/USPNF_M88070_06_01.html>)（直接本文：水添植物油のトリグリセリド混合物と、規格タイプによる物性差） | 判断保留 | 定義の公開部分は剤の組成・タイプを示すが、当該包括INCIの加工方法を説明する一次資料本文は別途確認が必要。 |
| 水添野菜油 | 用途 (U1,S2→U1,S2) | 肌を柔らかくなめらかに保つ油性の用途 | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/6760/hydrogenated-vegetable-oil/>)（直接本文：同一化粧品原料で皮膚を柔らかくなめらかにする用途） | 追加出典で支持 | 同一INCIの個別用途。 |
| 水添野菜油 | 限定 (N1→N1) | 表示だけから原料植物や加工の程度を特定しない | [DEFINITION 公開範囲](<https://doi.usp.org/USPNF/USPNF_M88070_06_01.html>)（直接本文：分類タイプによって性状が異なり、名称だけで製造タイプは指定しない） | 記録上の注意 | 薬局方の個別規格を化粧品全体に一般化せず、表示からの推定を避ける。 |
| ステアリルアルコール | 定義 (S1→S1) | 油性の高級アルコール | [製品組成と香粧品用途](<https://chemical.kao.com/ja/products/B0002310_ja/>)（既取得の本文：高級アルコールで油性剤、乳化安定補助および稠度付与） | 現行で支持 |  |
| ステアリルアルコール | 用途 (U1,S2→U1,S2) | 乳液やクリームでとろみ・質感を調整する | [製品組成と香粧品用途](<https://chemical.kao.com/ja/products/B0002310_ja/>)（既取得の本文：高級アルコールで油性剤、乳化安定補助および稠度付与） | 現行で支持 |  |
| ステアリルアルコール | 作用対象 (U1,S2→U1,S2) | 水と油を混ぜた製品を安定に保つのを助ける | [Name / description・EMULSION STABILISING](<https://cosmileeurope.eu/inci/detail/15539/stearyl-alcohol/>)（直接本文：1-オクタデカノールと製品の乳化安定用途） | 追加出典で支持 | 同一INCIの乳化安定機能を照合。 |
| ステアリルアルコール | 限定 (N1→N1) | エタノールとは別の1-オクタデカノールで、油性の基剤として使われる | [製品組成と香粧品用途](<https://chemical.kao.com/ja/products/B0002310_ja/>)（既取得の本文：高級アルコールで油性剤、乳化安定補助および稠度付与）／[Name / description・EMULSION STABILISING](<https://cosmileeurope.eu/inci/detail/15539/stearyl-alcohol/>)（直接本文：1-オクタデカノールと製品の乳化安定用途） | 範囲を限定 | 曖昧な揮発性の比較ではなく、物質の同定と役割を記述。 |
| セテアリルアルコール | 構造 (S1→S1) | セタノールとステアリルアルコールの混合物 | [Name / description・Background](<https://cosmileeurope.eu/inci/detail/2895/cetearyl-alcohol/>)（直接本文：セタノールとステアリルアルコールの混合物） | 追加出典で支持 | 二成分の混合として同定し、「など」を外す。 |
| セテアリルアルコール | 用途 (S1,U1,S2→S1,U1,S2) | 油性の高級アルコールでクリームの基剤や製品の質感を整えるために使う | [組成・一般用途・香粧品用途](<https://chemical.kao.com/ja/products/B0002289_ja/>)（既取得の本文：セテアリルアルコールで、油性剤とクリーム基剤、稠度の調整） | 現行で支持 |  |
| セテアリルアルコール | 定義 (N1→N1) | 高級アルコールの混合物でエタノールの別名ではない | [Name / description・Background](<https://cosmileeurope.eu/inci/detail/2895/cetearyl-alcohol/>)（直接本文：セタノールとステアリルアルコールの混合物） | 範囲を限定 | 「性質も用途も異なる」とする幅広い比較は、同定が異なるという確認可能な記載に変更。 |
| チャ種子油 | 部位 (S1→S1) | チャの種子から得られる油 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/2504/camellia-sinensis-seed-oil/>)（直接本文：チャの種子油） | 追加出典で支持 | 同一INCIの部位と調製を照合。 |
| チャ種子油 | 作用対象 (U1,S2→U1,S2) | 油分を補い、肌をすこやかに整える | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/2504/camellia-sinensis-seed-oil/>)（直接本文：化粧品での整肌用途） | 範囲を限定 | 同一INCIの機能は整肌であり、背景欄の茶葉の説明や広いエモリエント作用を流用しない。 |
| チャ種子油 | 限定 (N1→N1) | チャの葉エキスは種子油とは別原料 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/2504/camellia-sinensis-seed-oil/>)（直接本文：チャの種子油）／[Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/2499/camellia-sinensis-leaf-extract/>)（直接本文：葉の抽出物） | 追加出典で支持 | 葉の部位と抽出を別資料で確認。 |
| ツバキ種子油 | 部位 (S1→S1) | ツバキの種子から得る油 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/2482/camellia-japonica-seed-oil/>)（直接本文：Camellia japonica の種子と油） | 追加出典で支持 | 原料の部位を個別資料に対応付け。 |
| ツバキ種子油 | 作用対象 (U1,S2→U1,S2) | 化粧品の油分として肌を柔らかく整える | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/2482/camellia-japonica-seed-oil/>)（直接本文：同一化粧品原料で皮膚を柔らかくなめらかにする用途） | 追加出典で支持 | CIR全体の用途と同一原料の機能欄を分ける。 |
| トレオニン | 構造 (S1→S1) | ヒドロキシ基（水酸基）があるアミノ酸 | [表2 PDF12頁 Threonine行](<https://cir-safety.org/sites/default/files/amacid092012rep.pdf>)（既取得の本文：ヒドロキシ側鎖をもつアミノ酸の定義） | 範囲を限定 | 構造は読み取れるが水との親和性はこの箇所にないためここでは断定しない。 |
| トレオニン | 作用対象 (U1,S2→U1,S2) | 毛髪の手触りを整える | [HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/16137/threonine/>)（既取得の本文：毛髪をなめらかにする用途） | 現行で支持 |  |
| パーム核油 | 部位 (S1→S1) | アブラヤシの実の核から得る油 | [CXS 210 §2.1.8–2.1.9](<https://www.fao.org/4/y2774e/y2774e04.htm>)（直接本文：果肉由来パーム油と核由来パーム核油を別々に定義） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| パーム核油 | 作用対象 (U1,S2→U1,S2) | 化粧品の油分を補い肌を柔らかくなめらかにする | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/5206/elaeis-guineensis-kernel-oil/>)（直接本文：同一INCIの肌への用途） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| パーム核油 | 限定 (N1→N1) | 果肉を使うパーム油と核を使うパーム核油の区別 | [CXS 210 §2.1.8–2.1.9](<https://www.fao.org/4/y2774e/y2774e04.htm>)（直接本文：果肉由来パーム油と核由来パーム核油を別々に定義） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| パーム核油 | 構造 (N1→N1) | パーム核油自体と油由来の脂肪酸・脂肪酸塩の区別 | [Substance information](<https://cosmileeurope.eu/inci/detail/14993/sodium-palm-kernelate/>)（直接本文：パーム核油由来脂肪酸のNa塩として油とは別に定義） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| パーム油 | 部位 (S1→S1) | アブラヤシの果肉から得る油 | [CXS 210 §2.1.8–2.1.9](<https://www.fao.org/4/y2774e/y2774e04.htm>)（直接本文：果肉由来パーム油と核由来パーム核油を別々に定義） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| パーム油 | 作用対象 (U1,S2→U1,S2) | 化粧品の油分を補い肌を柔らかくなめらかにする | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/5207/elaeis-guineensis-oil/>)（直接本文：同一INCIの肌への用途） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| パーム油 | 限定 (N1→N1) | 果肉を使うパーム油と核を使うパーム核油の区別 | [CXS 210 §2.1.8–2.1.9](<https://www.fao.org/4/y2774e/y2774e04.htm>)（直接本文：果肉由来パーム油と核由来パーム核油を別々に定義） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| パラベン | 構造 (S1→S1) | パラヒドロキシ安息香酸エステル類の総称 | [Background information](<https://cosmileeurope.eu/inci/detail/5504/ethylparaben/>)（直接本文：酸に由来するエステルおよび関連する塩の分類） | 追加出典で支持 | 該当エステル類についての説明に限り、酸そのものをエステルとしない。 |
| パラベン | 作用対象 (U1,S2→U1,S2) | 化粧品の品質維持のため製品中の微生物の増殖を抑える | [Background information／PRESERVATIVE](<https://cosmileeurope.eu/inci/detail/5504/ethylparaben/>)（直接本文：微生物による製品の変敗防止） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| パラベン | 限定 (N1→N1) | メチル、エチルなどがあり総称では型を特定しない | [Background information](<https://cosmileeurope.eu/inci/detail/5504/ethylparaben/>)（直接本文：用途の説明中に代表例を列挙） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| フェニルアラニン | 構造 (S1→S1) | ベンゼン環を含むアミノ酸 | [表2 PDF12頁 Phenylalanine行](<https://cir-safety.org/sites/default/files/amacid092012rep.pdf>)（既取得の本文：ベンジル側鎖の定義と構造図） | 現行で支持 |  |
| フェニルアラニン | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに整える | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/11575/phenylalanine/>)（既取得の本文：同一INCIの整肌用途） | 現行で支持 |  |
| フェニルアラニン | 限定 (N1→N1) | 食品として摂ったときの体内での働きとは別の説明 | [Function in cosmetic products](<https://cosmileeurope.eu/inci/detail/11575/phenylalanine/>)（既取得の本文：示されるのは化粧品の目的） | 記録上の注意 | 外用と経口を別に扱う編集注記。 |
| ブチルパラベン | 構造 (S1→S1) | パラヒドロキシ安息香酸のブチルエステル | [Name／PRESERVATIVE／Background](<https://cosmileeurope.eu/inci/detail/2044/butylparaben/>)（直接本文：同一のエステル名と、製品の微生物による変敗防止） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| ブチルパラベン | 作用対象 (U1,S1,S2→U1,S1,S2) | 製品の品質を保つため微生物の増殖を抑える化粧品保存料の用途 | [Name／PRESERVATIVE／Background](<https://cosmileeurope.eu/inci/detail/2044/butylparaben/>)（直接本文：同一のエステル名と、製品の微生物による変敗防止） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| ブチルパラベン | 限定 (N1→N1) | メチルエステルとは異なる化学構造 | [Name／PRESERVATIVE／Background](<https://cosmileeurope.eu/inci/detail/2044/butylparaben/>)（直接本文：同一のエステル名と、製品の微生物による変敗防止）／[Name / description](<https://cosmileeurope.eu/inci/detail/9041/methylparaben/>)（直接本文：同じ酸のメチルエステルとして同定） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| ブドウ種子油 | 部位 (S1→S1) | ブドウの種子由来の油 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/16930/vitis-vinifera-seed-oil/>)（直接本文：ブドウの種子油） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| ブドウ種子油 | 作用対象 (U1,S2→U1,S2) | 肌に油分を補い、なめらかな感触に整える | [EMOLLIENT](<https://cosmileeurope.eu/inci/detail/16930/vitis-vinifera-seed-oil/>)（直接本文：肌を柔らかくなめらかに保つ用途） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| ブドウ種子油 | 限定 (N1→N1) | 種子油は種子エキスとは別 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/16930/vitis-vinifera-seed-oil/>)（直接本文：ブドウの種子油）／[Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/16929/vitis-vinifera-seed-extract/>)（直接本文：ブドウ種子の別の抽出物） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| プロピルパラベン | 構造 (S1→S1) | パラヒドロキシ安息香酸のプロピルエステル | [Name／PRESERVATIVE／Background](<https://cosmileeurope.eu/inci/detail/13237/propylparaben/>)（直接本文：同一のエステル名と、製品の微生物による変敗防止） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| プロピルパラベン | 作用対象 (U1,S1,S2→U1,S1,S2) | 製品の品質を保つため微生物の増殖を抑える化粧品保存料の用途 | [Name／PRESERVATIVE／Background](<https://cosmileeurope.eu/inci/detail/13237/propylparaben/>)（直接本文：同一のエステル名と、製品の微生物による変敗防止） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| プロピルパラベン | 限定 (S2→S2) | 他の保存料と併用される場合がある | [Name／PRESERVATIVE／Background](<https://cosmileeurope.eu/inci/detail/13237/propylparaben/>)（直接本文：同一のエステル名と、製品の微生物による変敗防止） | 追加出典で支持 | 背景欄の事例は保存料一般。製品別に併用されると断定しない。 |
| ポリアクリルアミド | 構造 (S1→S1) | アクリルアミドをもとに作る高分子 | [Substance information](<https://cosmileeurope.eu/inci/detail/11964/polyacrylamide/>)（直接本文：アクリルアミド等をもとにした重合体） | 追加出典で支持 | 用途資料は原料混合物であり高分子の定義は別資料から。 |
| ポリアクリルアミド | 用途 (U1,S2→U1,S2) | ジェルや乳液の増粘・質感調整をする混合原料の例 | [PDF20頁 SEPIGEL 305 行のINCI／Function](<https://www.seppic.com/sites/seppic/files/2023/07/11/2023%20Index%20-%20Seiwa%20_compressed.pdf#page=20>)（直接本文：Polyacrylamide・イソパラフィン・Laureth-7の混合物、増粘・質感調整） | 範囲を限定 | 見出しでも混合物に限定。 |
| ポリアクリルアミド | 限定 (N1→N1) | 重合体と材料のモノマーは別の物質 | [Substance information](<https://cosmileeurope.eu/inci/detail/11964/polyacrylamide/>)（直接本文：アクリルアミド等をもとにした重合体） | 現行で支持 |  |
| ポリアクリルアミド | 定義 (N2→N2) | 例示の化粧品原料には油分と界面活性剤も含む | [PDF20頁 SEPIGEL 305 行のINCI／Function](<https://www.seppic.com/sites/seppic/files/2023/07/11/2023%20Index%20-%20Seiwa%20_compressed.pdf#page=20>)（直接本文：Polyacrylamide・イソパラフィン・Laureth-7の混合物、増粘・質感調整） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| ポリアクリル酸ナトリウム | 構造 (S1→S1) | アクリル酸をもとにした高分子のナトリウム塩 | [Substance information](<https://cosmileeurope.eu/inci/detail/15040/sodium-polyacrylate/>)（直接本文：アクリル酸系の重合体及びナトリウム塩の記述） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| ポリアクリル酸ナトリウム | 用途 (U1,S2→U1,S2) | 水系製品の増粘 | [PDF1頁 INCI､Properties](<https://promo.basf.com/campaign/Projetos/CaringForYou/Documentos/Protecci%C3%B3n%20Solar/Cosmedia%C2%AE%20SP.pdf#page=1>)（既取得の本文：Cosmedia SPのSodium Polyacrylate表示と増粘、乳化、安定化） | 範囲を限定 | 資料にあるメーカー原料例に限定。 |
| ポリアクリル酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 水と油が混ざった状態を保つ | [PDF1頁 INCI､Properties](<https://promo.basf.com/campaign/Projetos/CaringForYou/Documentos/Protecci%C3%B3n%20Solar/Cosmedia%C2%AE%20SP.pdf#page=1>)（既取得の本文：Cosmedia SPのSodium Polyacrylate表示と増粘、乳化、安定化） | 範囲を限定 | 製品の乳化・安定化を示し、皮膚には外挿しない。 |
| ポリアクリル酸ナトリウム | 構造 (N1→N1) | 同一INCIの原料に架橋タイプがある | [PDF1頁 INCI､Properties](<https://promo.basf.com/campaign/Projetos/CaringForYou/Documentos/Protecci%C3%B3n%20Solar/Cosmedia%C2%AE%20SP.pdf#page=1>)（既取得の本文：Cosmedia SPのSodium Polyacrylate表示と増粘、乳化、安定化）／[PDF10頁 Thickening Properties](<https://carecreations.basf.us/files/pdf/Cosmedia-SP_PRES_13-04-2012.WCC.pdf#page=10>)（直接本文：Cosmedia SPの架橋粒子が水で膨潤する仕組み） | 現行で支持 |  |
| ポリアクリル酸ナトリウム | 性状 (N2→N2) | BASFのCosmedia SPの架橋粒子は水で膨らむ | [PDF10頁 Thickening Properties](<https://carecreations.basf.us/files/pdf/Cosmedia-SP_PRES_13-04-2012.WCC.pdf#page=10>)（直接本文：Cosmedia SPの架橋粒子が水で膨潤する仕組み） | 現行で支持 |  |
| ポリアクリレート-13 | 構造 (S1→S1) | アクリル系の高分子 | [Substance information](<https://cosmileeurope.eu/inci/detail/11976/polyacrylate-13/>)（直接本文：アクリル酸等を基とする重合体） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| ポリアクリレート-13 | 用途 (U1,S2→U1,S2) | 乳液やジェルの粘度・塗布感を調整する混合物の例 | [PDF1頁 SEPIPLUS 400説明](<https://www.seppic.com/sites/seppic/files/2017/03/21/form-eu07064s_velvety-care-for-men-without-silicones.pdf#page=1>)（直接本文：ポリアクリレート-13、ポリイソブテン、ポリソルベート20の混合と増粘用途・質感） | 範囲を限定 | 製品例と成分単独の機能を区別し見出しも限定。 |
| ポリアクリレート-13 | 定義 (N1→N1) | 他の2成分はポリイソブテンとポリソルベート20 | [PDF1頁 SEPIPLUS 400説明](<https://www.seppic.com/sites/seppic/files/2017/03/21/form-eu07064s_velvety-care-for-men-without-silicones.pdf#page=1>)（直接本文：ポリアクリレート-13、ポリイソブテン、ポリソルベート20の混合と増粘用途・質感） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| ポリアクリレート-13 | 限定 (N2→N2) | 混合物の感触を単独の効果とみなさない | [PDF1頁 SEPIPLUS 400説明](<https://www.seppic.com/sites/seppic/files/2017/03/21/form-eu07064s_velvety-care-for-men-without-silicones.pdf#page=1>)（直接本文：ポリアクリレート-13、ポリイソブテン、ポリソルベート20の混合と増粘用途・質感） | 記録上の注意 | 同一製品の混合組成を確認。 |
| ポリアクリロイルジメチルタウリンナトリウム | 構造 (S1→S1) | ナトリウム塩の形をとるアクリル系高分子 | [Substance information](<https://cosmileeurope.eu/inci/detail/15042/sodium-polyacryloyldimethyl-taurate/>)（直接本文：Na塩、アクリル系の重合体の記述） | 範囲を限定 | 同一INCIの定義は重合体とNa塩まで。製造時に特定の対イオン形を出発原料にするという記述は外す。 |
| ポリアクリロイルジメチルタウリンナトリウム | 用途 (U1,S2→U1,S2) | 流れやすさを整えるために使う | [Benefits／INCI／Product Information](<https://www.clariant.com/en/Solutions/Products/2018/03/16/11/16/Aristoflex-Silk>)（既取得の本文：Aristoflex SilkのINCI、幅広いpHでの粘度と絹のような感触） | 範囲を限定 | 原料の例としジェル／クリームを一律に列挙しない。 |
| ポリアクリロイルジメチルタウリンナトリウム | 作用対象 (U1,S2→U1,S2) | 塗ったときのなめらかな質感を調整 | [Benefits／INCI／Product Information](<https://www.clariant.com/en/Solutions/Products/2018/03/16/11/16/Aristoflex-Silk>)（既取得の本文：Aristoflex SilkのINCI、幅広いpHでの粘度と絹のような感触） | 範囲を限定 | 同一メーカー原料例。 |
| ミリスチルアルコール | 性状 (S1→S1) | 油性の高級アルコールの一つ | [原料名・香粧品用途](<https://chemical.kao.com/ja/products/B0002271_ja/>)（既取得の本文：高級アルコールの油性剤、稠度調整、クリーム基剤） | 現行で支持 |  |
| ミリスチルアルコール | 用途 (U1,S2→U1,S2) | クリームの油分・質感を形成する基剤 | [原料名・香粧品用途](<https://chemical.kao.com/ja/products/B0002271_ja/>)（既取得の本文：高級アルコールの油性剤、稠度調整、クリーム基剤） | 現行で支持 |  |
| ミリスチルアルコール | 定義 (N1→N1) | 1-テトラデカノールというアルコール | [Name / description](<https://cosmileeurope.eu/inci/detail/9316/myristyl-alcohol/>)（直接本文：1-テトラデカノールの化学名） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| ミリスチルアルコール | 構造 (N1→N1) | ミリスチン酸は脂肪酸で別物 | [Name / description](<https://cosmileeurope.eu/inci/detail/9316/myristyl-alcohol/>)（直接本文：1-テトラデカノールの化学名）／[Name / description](<https://cosmileeurope.eu/inci/detail/9266/myristic-acid/>)（直接本文：ミリスチン酸＝テトラデカン酸） | 範囲を限定 | 名称の似た物質との違いを定義。エタノールとの用途比較はこの資料にないため省く。 |
| メチルパラベン | 構造 (S1→S1) | パラヒドロキシ安息香酸のメチルエステル | [Name／PRESERVATIVE／Background](<https://cosmileeurope.eu/inci/detail/9041/methylparaben/>)（直接本文：同一のエステル名と、製品の微生物による変敗防止） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| メチルパラベン | 作用対象 (U1,S1,S2→U1,S1,S2) | 水を含む化粧品などの製品防腐 | [Name／PRESERVATIVE／Background](<https://cosmileeurope.eu/inci/detail/9041/methylparaben/>)（直接本文：同一のエステル名と、製品の微生物による変敗防止） | 範囲を限定 | 同頁に水系処方の微生物変敗を説明。化粧水に限定する根拠はないため、用途は水系化粧品の一般的な説明とした。 |
| メドウフォーム油 | 部位 (S1→S1) | メドウフォーム種子から得られる油 | [PDF1頁 INCI・Description・Category](<https://meadowfoam.com/wp-content/uploads/2019/04/MSO_PDS_LTR_ENG_02102017.pdf#page=1>)（直接本文：Limnanthes albaの種子由来の油、同一原料のエモリエント） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| メドウフォーム油 | 用途 (U1,S2→U1,S2) | 肌を柔らかくなめらかにする油性成分 | [PDF1頁 INCI・Description・Category](<https://meadowfoam.com/wp-content/uploads/2019/04/MSO_PDS_LTR_ENG_02102017.pdf#page=1>)（直接本文：Limnanthes albaの種子由来の油、同一原料のエモリエント） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| メドウフォーム油 | 作用対象 (S2→S2) | 肌表面を油分で覆い水分が逃げにくくする閉塞用途 | [Roles／non-medicinal](<https://webprod.hc-sc.gc.ca/nhpid-bdipsn/ingredReq?id=11506>)（直接本文：種子油に対する皮膚の閉塞剤用途） | 追加出典で支持 | 国の非薬用原料データの用途を参照し、処方の保湿効能は保証しない。 |
| (アクリルアミド/アクリロイルジメチルタウリンナトリウム)コポリマー | 構造 (S1→S1) | 2つの構成単位からなる共重合体 | [PDF21頁 SIMULGEL 600 INCI／Function](<https://www.seppic.com/sites/seppic/files/2023/07/11/2023%20Index%20-%20Seiwa%20_compressed.pdf#page=21>)（直接本文：アクリルアミドとアクリロイルジメチルタウリン酸Naの共重合体、イソヘキサデカン、ポリソルベート80。増粘、安定化、質感調整） | 追加出典で支持 | 製品のINCIの組成欄に示される。合成法は説明しない。 |
| (アクリルアミド/アクリロイルジメチルタウリンナトリウム)コポリマー | 作用対象 (U1,S2→U1,S2) | 増粘と質感調整は油と乳化剤を含む化粧品原料の例 | [PDF21頁 SIMULGEL 600 INCI／Function](<https://www.seppic.com/sites/seppic/files/2023/07/11/2023%20Index%20-%20Seiwa%20_compressed.pdf#page=21>)（直接本文：アクリルアミドとアクリロイルジメチルタウリン酸Naの共重合体、イソヘキサデカン、ポリソルベート80。増粘、安定化、質感調整） | 範囲を限定 | 混合原料の用途と見出し・本文に明示。 |
| (アクリルアミド/アクリロイルジメチルタウリンナトリウム)コポリマー | 定義 (N1→N1) | 混合原料には油分や乳化剤も含まれる | [PDF21頁 SIMULGEL 600 INCI／Function](<https://www.seppic.com/sites/seppic/files/2023/07/11/2023%20Index%20-%20Seiwa%20_compressed.pdf#page=21>)（直接本文：アクリルアミドとアクリロイルジメチルタウリン酸Naの共重合体、イソヘキサデカン、ポリソルベート80。増粘、安定化、質感調整） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| (アクリル酸ヒドロキシエチル/アクリロイルジメチルタウリンナトリウム)コポリマー | 構造 (S1→S1) | 2種のアクリル系成分の共重合体 | [PDF21頁 SEPINOV EMT 10](<https://www.seppic.com/sites/seppic/files/2023/07/11/2023%20Index%20-%20Seiwa%20_compressed.pdf#page=21>)（直接本文：原料INCI、粉末、増粘・安定化・質感調整） | 追加出典で支持 | 同一物質のINCIで構成を確認。 |
| (アクリル酸ヒドロキシエチル/アクリロイルジメチルタウリンナトリウム)コポリマー | 用途 (U1,S2→U1,S2) | メーカー例で水系の増粘と乳化安定を目的に配合 | [PDF21頁 SEPINOV EMT 10](<https://www.seppic.com/sites/seppic/files/2023/07/11/2023%20Index%20-%20Seiwa%20_compressed.pdf#page=21>)（直接本文：原料INCI、粉末、増粘・安定化・質感調整） | 範囲を限定 | 原料例を見出しに限定し、混合液には単品と同じ性能を保証しない。 |
| (アクリル酸ヒドロキシエチル/アクリロイルジメチルタウリンナトリウム)コポリマー | 規格 (N1→N1) | 粉末原料と油に分散した混合原料の両方の例 | [PDF21頁 SEPINOV EMT 10](<https://www.seppic.com/sites/seppic/files/2023/07/11/2023%20Index%20-%20Seiwa%20_compressed.pdf#page=21>)（直接本文：原料INCI、粉末、増粘・安定化・質感調整）／[PDF22頁 SIMULGEL FL](<https://www.seppic.com/sites/seppic/files/2023/07/11/2023%20Index%20-%20Seiwa%20_compressed.pdf#page=21>)（直接本文：同一ポリマーとイソヘキサデカン、ポリソルベート60の混合液） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| (アクリレーツ/アクリル酸アルキル(C10-30))クロスポリマー | 構造 (S1→S1) | アクリル系の成分を網目状にした高分子 | [表1 PDF19頁の当該INCI行](<https://www.cir-safety.org/sites/default/files/crossl092011final_for%20posting.pdf#page=19>)（直接本文：C10–30のアルキルアクリレートとアクリル系原料を架橋した高分子。水・油系増粘と乳化安定） | 追加出典で支持 | 出版社の動的ページに加え表を直接読める著者側PDF。 |
| (アクリレーツ/アクリル酸アルキル(C10-30))クロスポリマー | 用途 (U1,S2→U1,S2) | 水系などにとろみをつける | [表1 PDF19頁の当該INCI行](<https://www.cir-safety.org/sites/default/files/crossl092011final_for%20posting.pdf#page=19>)（直接本文：C10–30のアルキルアクリレートとアクリル系原料を架橋した高分子。水・油系増粘と乳化安定） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| (アクリレーツ/アクリル酸アルキル(C10-30))クロスポリマー | 作用対象 (U1,S2→U1,S2) | 製品の乳化状態を保つ | [表1 PDF19頁の当該INCI行](<https://www.cir-safety.org/sites/default/files/crossl092011final_for%20posting.pdf#page=19>)（直接本文：C10–30のアルキルアクリレートとアクリル系原料を架橋した高分子。水・油系増粘と乳化安定） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| (アクリレーツ/アクリル酸アルキル(C10-30))クロスポリマー | 構造 (N1→N1) | C10–30はアルキル鎖の炭素数の範囲 | [表1 PDF19頁の当該INCI行](<https://www.cir-safety.org/sites/default/files/crossl092011final_for%20posting.pdf#page=19>)（直接本文：C10–30のアルキルアクリレートとアクリル系原料を架橋した高分子。水・油系増粘と乳化安定） | 追加出典で支持 | 炭素数と対象の部位を区別。 |
| (アクリレーツ/アクリル酸アルキル(C10-30))クロスポリマー | 限定 (N2→N2) | 原料や処方の違いで処方の質感まで同じとはいえない | [表1 PDF19頁の当該INCI行](<https://www.cir-safety.org/sites/default/files/crossl092011final_for%20posting.pdf#page=19>)（直接本文：C10–30のアルキルアクリレートとアクリル系原料を架橋した高分子。水・油系増粘と乳化安定） | 記録上の注意 | 当該行は複数の構造・用途の範囲であり、同一性能を保証しない。 |
| (アクリロイルジメチルタウリンアンモニウム/メタクリル酸ベヘネス-25)クロスポリマー | 構造 (S1→S1) | 水になじむ部分と油になじむ部分をもつ架橋合成高分子 | [Substance information](<https://cosmileeurope.eu/inci/detail/870/ammonium-acryloyldimethyltaurate-beheneth-25-methacrylate-crosspolymer/>)（直接本文：PEGエーテルと長鎖アルコールの由来、架橋重合体の定義）／[Introduction／INCI](<https://www.clariant.com/en/products/aristoflex-hmb>)（既取得の本文：疎水性修飾の合成ポリマー、水系ゲル化、およびO/W乳液の質感調整と増粘） | 追加出典で支持 | 同一INCIの構造とメーカー物性資料を別に採用。 |
| (アクリロイルジメチルタウリンアンモニウム/メタクリル酸ベヘネス-25)クロスポリマー | 用途 (U1,S2→U1,S2) | メーカー例で水系ゲル化 | [Introduction／INCI](<https://www.clariant.com/en/products/aristoflex-hmb>)（既取得の本文：疎水性修飾の合成ポリマー、水系ゲル化、およびO/W乳液の質感調整と増粘） | 範囲を限定 | メーカーの原料例であることを見出しにも明示。 |
| (アクリロイルジメチルタウリンアンモニウム/メタクリル酸ベヘネス-25)クロスポリマー | 作用対象 (U1,S2→U1,S2) | 水中油型乳液の増粘・テクスチャ調整 | [Introduction／INCI](<https://www.clariant.com/en/products/aristoflex-hmb>)（既取得の本文：疎水性修飾の合成ポリマー、水系ゲル化、およびO/W乳液の質感調整と増粘） | 範囲を限定 | のびの改善と断定せず原料資料の質感調整に合わせる。 |
| (ジメチコン/ビニルジメチコン)クロスポリマー | 構造 (S1→S1) | ジメチコン系を網目状につないだ高分子 | [Substance information](<https://cosmileeurope.eu/inci/detail/4636/dimethicone-vinyl-dimethicone-crosspolymer/>)（直接本文：ジメチコンを基とするシリコーン系の架橋重合体） | 範囲を限定 | 比較した個別資料の記述を採用し、未確定の製造時反応物までは断定しない。 |
| (ジメチコン/ビニルジメチコン)クロスポリマー | 作用対象 (U1,S2→U1,S2) | ゲル状の混合原料で製品の増粘と感触調整 | [Silicone Gels 説明・KSG-15等の製品表](<https://www.shinetsusilicone-global.com/products/personalcare/products/silicone_gels.shtml>)（既取得の本文：ゲル製品の増粘と感触の説明、当該INCIと混合油の組成）／[標準タイプの一覧：KSG-15の行](<https://www.silicone.jp/guide/cosme/products/ksg-15/>)（直接本文：架橋体とシクロペンタシロキサンを別欄に記載） | 範囲を限定 | ゲル型の例に限定。粉末型として掲載する原料は今回の資料では同一INCIと確認できなかった。 |
| (ジメチコン/ビニルジメチコン)クロスポリマー | 限定 (N1→N1,N2) | 同一架橋体を含む混合原料の感触の説明 | [Silicone Gels 説明・KSG-15等の製品表](<https://www.shinetsusilicone-global.com/products/personalcare/products/silicone_gels.shtml>)（既取得の本文：ゲル製品の増粘と感触の説明、当該INCIと混合油の組成）／[標準タイプの一覧：KSG-15の行](<https://www.silicone.jp/guide/cosme/products/ksg-15/>)（直接本文：架橋体とシクロペンタシロキサンを別欄に記載） | 範囲を限定 | 製品例で選べる混合油の違いを確認。一般化した粉末型との差は削除。 |
| 月見草油 | 部位 (S1→S1) | 月見草（イブニングプリムローズ）の種子から得る油 | [Background information](<https://cosmileeurope.eu/inci/detail/9670/oenothera-biennis-oil/>)（直接本文：イブニングプリムローズの種子由来） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| 月見草油 | 作用対象 (U1,S2→U1,S2) | 油分を補い肌をなめらかにする化粧品用途 | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/9670/oenothera-biennis-oil/>)（直接本文：同一INCIの皮膚エモリエント機能） | 追加出典で支持 | 個別の原料資料で読者が直接たどれるよう出典を追加。 |
| アケビ茎エキス | 部位 (S1→S1) | アケビの仲間のつる性の茎の抽出物 | [PDF2頁「アケビア エキスBGの起源」、表示名称のページ](<https://www.nof.co.jp/files/product/catalog/kobetsu/AKEBIA.pdf#page=13>)（既取得の本文：Akebia quinata・Akebia trifoliataの区別とつるの茎の抽出） | 現行で支持 |  |
| アケビ茎エキス | 作用対象 (U1,S2→U1,S2) | 肌の保湿に使う原料例 | [原料の定義・表示名称と保湿目的](<https://www.nof.co.jp/contents/cosmeticlounge/material/akebiabg.html>)（既取得の本文：日油は別の2種から得る茎の抽出物とBGを混合した原料を保湿として掲載） | 範囲を限定 | メーカーの原料例と見出しにも記し、一般用途・剤型の具体例に広げない。 |
| アケビ茎エキス | 分類 (N1,N2→N1,N2) | アケビとミツバアケビは別の植物種で、使用された種は原料資料で個別確認が必要 | [PDF2頁「アケビア エキスBGの起源」、表示名称のページ](<https://www.nof.co.jp/files/product/catalog/kobetsu/AKEBIA.pdf#page=13>)（既取得の本文：Akebia quinata・Akebia trifoliataの区別とつるの茎の抽出） | 現行で支持 |  |
| アジピン酸 | 構造 (S1→S1) | 有機酸のうちカルボキシ基を2個もつ酸 | [Name／description](<https://cosmileeurope.eu/inci/detail/494/adipic-acid/>)（既取得の本文：Butane-1,4-dicarboxylic Acidという構造名） | 現行で支持 |  |
| アジピン酸 | 作用対象 (U1,S2→U1,S2) | 製品pHを調整し緩衝する | [BUFFERING](<https://cosmileeurope.eu/inci/detail/494/adipic-acid/>)（既取得の本文：化粧品自身のpHを調整する緩衝機能） | 現行で支持 |  |
| アスコフィルムノドスムエキス | 分類 (S1→S1) | 褐藻のAscophyllum由来の抽出物 | [表2 PDF17頁 当該INCI行](<https://cir-safety.org/sites/default/files/broalg092019FR.pdf>)（既取得の本文：褐藻の同一種抽出と整肌用途） | 現行で支持 |  |
| アスコフィルムノドスムエキス | 作用対象 (U1,S2→U1,S2) | 整肌の化粧品用途 | [表2 PDF17頁 当該INCI行](<https://cir-safety.org/sites/default/files/broalg092019FR.pdf>)（既取得の本文：褐藻の同一種抽出と整肌用途） | 現行で支持 |  |
| アスコフィルムノドスムエキス | 限定 (S2→S2) | 別の海藻エキスと組み合わせた原料の例 | [Aldavine 5XのINCI欄／Applications（Eye Care）](<https://www.clariant.com/en/Solutions/Products/2025/08/12/12/26/Aldavine-5X>)（既取得の本文：同一INCIの海藻2種を含む混合原料と目元への原料用途） | 現行で支持 |  |
| アスコフィルムノドスムエキス | 限定 (N1→N1) | 混合物の試験結果はこのエキス単独の作用とは扱わない | [Aldavine 5XのINCI欄／Applications（Eye Care）](<https://www.clariant.com/en/Solutions/Products/2025/08/12/12/26/Aldavine-5X>)（既取得の本文：同一INCIの海藻2種を含む混合原料と目元への原料用途） | 記録上の注意 | 複数INCIが含まれる特定原料の評価。 |
| アスタキサンチンH | 定義 (S1→S1) | アスタキサンチンは赤色を示すカロテノイドの一種 | [Definition](<https://www.ebi.ac.uk/chebi/CHEBI:40968>)（直接本文：遊離形の赤いカロテノイド色素。H規格の製造や由来は特定しない。） | 追加出典で支持 | 既掲PubChemの環境では確認画面だけ。定義本文を別経路で読めるようにする。 |
| アスタキサンチンH | 作用対象 (U1,S2→U1,S2) | アスタキサンチンHを含む複数原料の肌向けの保湿用途 | [コーセーPDF1頁 脚注4、6、8](<https://koseholdings.co.jp/ja/media/2021/08/20210810-.pdf>)（既取得の本文：植物エキスとグリセリンと当該表示名の組合せを保湿とし、薬用有効成分はナイアシンアミド） | 現行で支持 |  |
| アスタキサンチンH | 規格 (N1→N1) | 製品のシワ改善を担う承認有効成分とは異なる | [コーセーPDF1頁 脚注4、6、8](<https://koseholdings.co.jp/ja/media/2021/08/20210810-.pdf>)（既取得の本文：植物エキスとグリセリンと当該表示名の組合せを保湿とし、薬用有効成分はナイアシンアミド） | 現行で支持 |  |
| アスパラゴプシスアルマタエキス | 分類 (S1→S1) | 紅藻のAsparagopsis由来の抽出物 | [表1 PDF16頁 当該INCI行](<https://www.cir-safety.org/sites/default/files/redalg092021FR.pdf>)（既取得の本文：紅藻の同一種抽出と整肌用途） | 現行で支持 |  |
| アスパラゴプシスアルマタエキス | 作用対象 (U1,S2→U1,S2) | 整肌の化粧品用途 | [表1 PDF16頁 当該INCI行](<https://www.cir-safety.org/sites/default/files/redalg092021FR.pdf>)（既取得の本文：紅藻の同一種抽出と整肌用途） | 現行で支持 |  |
| アスパラゴプシスアルマタエキス | 限定 (S2→S2) | 別の海藻エキスと組み合わせた原料の例 | [Aldavine 5XのINCI欄／Applications（Eye Care）](<https://www.clariant.com/en/Solutions/Products/2025/08/12/12/26/Aldavine-5X>)（既取得の本文：同一INCIの海藻2種を含む混合原料と目元への原料用途） | 現行で支持 |  |
| アスパラゴプシスアルマタエキス | 構造 (N1→N1) | エキスとその加水分解物は別物 | [表1 PDF16頁 AsparagopsisとHydrolyzedの2行](<https://www.cir-safety.org/sites/default/files/redalg092021FR.pdf>)（既取得の本文：元の紅藻抽出物とその加水分解物の定義が別々） | 現行で支持 |  |
| アスペルギルス/ツバキ種子発酵エキス液 | 部位 (S1→S1) | ツバキの種子を使う | [NITE掲載資料 PDF89頁 番号51](<https://www.nite.go.jp/data/000123350.pdf#page=89>)（既取得の本文：カメリア・ジャポニカの種子とアスペルギルス属、発酵物のエキスをろ過した液の定義） | 現行で支持 |  |
| アスペルギルス/ツバキ種子発酵エキス液 | 製法 (S1→S1) | アスペルギルス属による発酵物の抽出液をろ過した原料 | [NITE掲載資料 PDF89頁 番号51](<https://www.nite.go.jp/data/000123350.pdf#page=89>)（既取得の本文：カメリア・ジャポニカの種子とアスペルギルス属、発酵物のエキスをろ過した液の定義） | 現行で支持 |  |
| アスペルギルス/ツバキ種子発酵エキス液 | 作用対象 (U1,S2→U1,S2) | 同種の発酵エキスとグリセリンの組み合わせによる保湿目的 | [アクアウエルネスの保湿成分脚注](<https://www.shiseido.co.jp/aqua/aquawellness/aqualotion/>)（既取得の本文：ツバキ種子発酵エキスとグリセリンからなる保湿成分と明示） | 現行で支持 |  |
| アセチルヒドロキシプロリン | 定義 (S1→S1) | コラーゲンに含まれるアミノ酸の一つがL-ヒドロキシプロリン | [PDF1頁序論](<https://bif.wisc.edu/wp-content/uploads/sites/389/2017/11/Jenkins2003.pdf#page=1>)（直接本文：天然コラーゲンのヒドロキシ-L-プロリン残基） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| アセチルヒドロキシプロリン | 構造 (S1→S1) | L-ヒドロキシプロリンのアセチル化誘導体 | [L-Acetylhydroxyproline 定義](<https://www.kyowahakko-bio.co.jp/rd/aminonavi/function/modal_23.html>)（既取得の本文：アセチル化誘導体と明記。薬用効能の項目は引用しない。） | 現行で支持 |  |
| アセチルヒドロキシプロリン | 作用対象 (U1,S2→U1,S2) | 化粧品の保湿成分として用いたメーカー例 | [アイプリーナの保湿成分欄](<https://www.shinwa-seiyaku.co.jp/product/ahyplena_liposome_beautycream/>)（既取得の本文：当該原料の保湿用途を明示） | 範囲を限定 | メーカーの特定処方の根拠であり用途見出し・本文を配合例に限定。 |
| アセチルヘキサペプチド-8 | 構造 (S1→S1) | 6アミノ酸のペプチドとアセチル基 | [Substance information](<https://cosmileeurope.eu/inci/detail/246/acetyl-hexapeptide-8/>)（直接本文：アセチル基と6アミノ酸のヘキサペプチドを説明） | 追加出典で支持 | 配合目的からは化学的構造を読めないため同一INCIの説明を追加。 |
| アセチルヘキサペプチド-8 | 用途 (U1,S2→U1,S2) | 表情による肌表面の変化が気になる部分の整肌を目的とするメーカーの混合原料例 | [Argireline YOUthのINCI欄／原料用途・評価](<https://www.lubrizol.com/-/media/Lubrizol/Personal-Care/Documents/Literature/Argireline-YOUth_E_23A.pdf#page=1>)（直接本文：同一アセチルヘキサペプチド-8を含む混合原料、表情による見た目の変化に対する原料評価） | 範囲を限定 | 直接読める同一ペプチドを含む別資料で、製品を限定し眼周り特定の一般化は避ける。 |
| アセチルヘキサペプチド-8 | 限定 (N1→N1) | 混合原料を対象とする企業評価を、全製品の効果に転用しない | [Argireline YOUthのINCI欄／原料用途・評価](<https://www.lubrizol.com/-/media/Lubrizol/Personal-Care/Documents/Literature/Argireline-YOUth_E_23A.pdf#page=1>)（直接本文：同一アセチルヘキサペプチド-8を含む混合原料、表情による見た目の変化に対する原料評価） | 記録上の注意 | 原料試験の対象範囲に限定。 |
| アセロラ果実エキス | 部位 (S1→S1) | アセロラの果実由来の抽出物 | [保湿成分脚注3・「発酵液」「濃縮エキス」の説明](<https://www.kohgendo.com/brand/the_skinwake/>)（既取得の本文：果実由来抽出物と果実発酵液は別原料で、組合せは肌の保湿成分） | 現行で支持 |  |
| アセロラ果実エキス | 作用対象 (U1,S2→U1,S2) | 別の果実発酵液と組み合わせた保湿用途例 | [保湿成分脚注3・「発酵液」「濃縮エキス」の説明](<https://www.kohgendo.com/brand/the_skinwake/>)（既取得の本文：果実由来抽出物と果実発酵液は別原料で、組合せは肌の保湿成分） | 現行で支持 |  |
| アッケシソウエキス | 由来 (S1→S1) | 汽水環境のアッケシソウ／サンゴ草のエキス | [コーラル グラス概要・化粧品表示名称・原料の特徴](<https://technoble.co.jp/catalog/products/detail/90>)（既取得の本文：汽水環境のサンゴ草のエキスとメーカーの保湿・乾燥肌向けの用途） | 現行で支持 |  |
| アッケシソウエキス | 作用対象 (U1,S2→U1,S2) | メーカー例の保湿と乾燥肌の整肌 | [コーラル グラス概要・化粧品表示名称・原料の特徴](<https://technoble.co.jp/catalog/products/detail/90>)（既取得の本文：汽水環境のサンゴ草のエキスとメーカーの保湿・乾燥肌向けの用途） | 範囲を限定 | 同じ表示名の全原料に企業評価を一般化せず、見出しも含めメーカーの原料例に限定。 |
| アデノシン | 構造 (S1→S1) | リボースとアデニンの結合 | [Definition](<https://www.ebi.ac.uk/chebi/CHEBI:16335>)（直接本文：アデニンとリボフラノースの結合） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| アデノシン | 用途 (U1,S2→U1,S2) | 肌をなめらかに整える化粧品用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/484/adenosine/>)（直接本文：肌をすこやかに整える化粧品用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| アデノシン | 作用対象 (S2→S2) | 外用アデノシン配合クリームで目元の肌表面のなめらかさを測ったヒト試験 | [Abella 2006 原著 Materials and methods・Results](<https://magistralbr.caldic.com/storage/product-files/1582866893.pdf#page=1>)（直接本文：目の周りの肌表面を、アデノシンを含む外用クリーム・フィルムを用いた特定処方の試験で測定） | 追加出典で支持 | 抄録とは別に原著の方法と測定対象を直接確認。 |
| アデノシン | 限定 (N1→N1) | 特定処方の試験であり全部の配合製品の結果を保証しない | [Abella 2006 原著 Materials and methods・Results](<https://magistralbr.caldic.com/storage/product-files/1582866893.pdf#page=1>)（直接本文：目の周りの肌表面を、アデノシンを含む外用クリーム・フィルムを用いた特定処方の試験で測定） | 記録上の注意 | 試験と市販品での成分単独効果を区別。 |
| アボカドエキス | 部位 (S1→S1) | アボカド果実の抽出物 | [原料名・用途・化粧品表示名称](<https://www.ichimaru.co.jp/cosmetics/179>)（既取得の本文：アボカドの果実抽出・保湿・水とBGを含む当該メーカー原料） | 現行で支持 |  |
| アボカドエキス | 作用対象 (U1,S2→U1,S2) | 肌の保湿のため、水とBGを含むメーカー原料の例 | [原料名・用途・化粧品表示名称](<https://www.ichimaru.co.jp/cosmetics/179>)（既取得の本文：アボカドの果実抽出・保湿・水とBGを含む当該メーカー原料） | 範囲を限定 | 個別の供給形として表記し全メーカーが同じ溶媒と断定しない。 |
| アボカドエキス | 限定 (S3→S3) | アボカド油とは別の抽出物 | [原料名・用途・化粧品表示名称](<https://www.ichimaru.co.jp/cosmetics/179>)（既取得の本文：アボカドの果実抽出・保湿・水とBGを含む当該メーカー原料）／[CXS 210 Named Vegetable Oilsの規格表](<https://www.fao.org/4/y2774e/y2774e04.htm>)（直接本文：アボカド由来油脂。） | 追加出典で支持 | 抽出物のメーカー資料と、油の規格を区別。 |
| アマニ脂肪酸カプリリルグリコール | 由来 (S1→S1) | 亜麻種子の油由来脂肪酸を含む成分 | [Substance information／ANTIMICROBIAL](<https://cosmileeurope.eu/inci/detail/17227/caprylyl-glycol-linseedate/>)（既取得の本文：亜麻種子油由来の原料、名前のカプリリルグリコール部分、微生物に対する機能） | 現行で支持 |  |
| アマニ脂肪酸カプリリルグリコール | 構造 (S1→S1) | カプリリルグリコールを組み合わせた成分 | [Substance information／ANTIMICROBIAL](<https://cosmileeurope.eu/inci/detail/17227/caprylyl-glycol-linseedate/>)（既取得の本文：亜麻種子油由来の原料、名前のカプリリルグリコール部分、微生物に対する機能） | 範囲を限定 | 材料起源と、資料の明示しない製造方法・物性を区別。 |
| アマニ脂肪酸カプリリルグリコール | 作用対象 (U1,S2→U1,S2) | 微生物の増殖を抑える用途 | [Substance information／ANTIMICROBIAL](<https://cosmileeurope.eu/inci/detail/17227/caprylyl-glycol-linseedate/>)（既取得の本文：亜麻種子油由来の原料、名前のカプリリルグリコール部分、微生物に対する機能） | 現行で支持 |  |
| アマニ脂肪酸カプリリルグリコール | 限定 (U1,S2→U1,S2) | 混合原料の一部として整肌用の配合例 | [整肌成分の脚注](<https://www.avene.co.jp/products/bc/20/>)（既取得の本文：当該成分を含む組み合わせについて整肌目的を記載） | 現行で支持 |  |
| アミノプロピルジメチコン | 構造 (S1→S1) | アミノ基のついたシリコーン重合体 | [表1 PDF17頁 Aminopropyl Dimethicone行](<https://cir-safety.org/sites/default/files/FAR_Methicones_032022.pdf>)（既取得の本文：シロキサン重合体の構造式、毛髪コンディショニングと整肌） | 現行で支持 |  |
| アミノプロピルジメチコン | 作用対象 (U1,S2→U1,S2) | 毛髪を扱いやすくする | [表1 PDF17頁 Aminopropyl Dimethicone行](<https://cir-safety.org/sites/default/files/FAR_Methicones_032022.pdf>)（既取得の本文：シロキサン重合体の構造式、毛髪コンディショニングと整肌） | 現行で支持 |  |
| アミノプロピルジメチコン | 用途 (U1,S2→U1,S2) | 化粧品で肌の感触を整える | [表1 PDF17頁 Aminopropyl Dimethicone行](<https://cir-safety.org/sites/default/files/FAR_Methicones_032022.pdf>)（既取得の本文：シロキサン重合体の構造式、毛髪コンディショニングと整肌） | 現行で支持 |  |
| アミノメチルプロパノール | 構造 (S1→S1) | アミノ基と一つの水酸基を持つ | [PDF2頁 製品・構造対照表 AMP](<https://advancionsciences.com/wp-content/uploads/2021/03/5086_1_1_5405_ADV_PersonalCareBrochure_mech-LR.pdf#page=2>)（直接本文：化学名と構造図でアミノ基、水酸基、アミノアルコールと同定） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| アミノメチルプロパノール | 性状 (S1→S1) | 塩基性で酸性原料を中和する用途 | [製品Technical Information／Benefits](<https://www.advancionsciences.com/products/amp-ultra-pc/>)（既取得の本文：酸性原料を中和し、化粧品処方のpHを整える） | 現行で支持 |  |
| アミノメチルプロパノール | 作用対象 (U1,S2→U1,S2) | 製品のpH調整 | [製品Technical Information／Benefits](<https://www.advancionsciences.com/products/amp-ultra-pc/>)（既取得の本文：酸性原料を中和し、化粧品処方のpHを整える） | 範囲を限定 | 併記される製剤機能はメーカーの例に限定。 |
| アミノメチルプロパノール | 用途 (U1,S3→U1,S3) | 増粘剤のある処方や乳化処方の調整例 | [Technical Information／Benefits](<https://www.advancionsciences.com/products/amp-ultra-pc/>)（既取得の本文：酸性増粘剤の中和、乳化物の安定性調整） | 範囲を限定 | メーカーの具体例。 |
| アミノメチルプロパンジオール | 構造 (S1→S1) | アミノ基と2つの水酸基を持つ | [PDF2頁 製品・構造対照表 AMPD](<https://advancionsciences.com/wp-content/uploads/2021/03/5086_1_1_5405_ADV_PersonalCareBrochure_mech-LR.pdf#page=2>)（直接本文：化学名と構造図でアミノ基、水酸基、アミノアルコールと同定） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| アミノメチルプロパンジオール | 性状 (S1→S1) | 塩基性で酸性原料を中和する用途 | [製品Technical Information／Benefits](<https://www.advancionsciences.com/products/ampd-ultra-pc/>)（既取得の本文：酸性原料を中和し、化粧品処方のpHを整える） | 現行で支持 |  |
| アミノメチルプロパンジオール | 作用対象 (U1,S2→U1,S2) | 製品のpH調整 | [製品Technical Information／Benefits](<https://www.advancionsciences.com/products/ampd-ultra-pc/>)（既取得の本文：酸性原料を中和し、化粧品処方のpHを整える） | 範囲を限定 | 併記される製剤機能はメーカーの例に限定。 |
| アミノメチルプロパンジオール | 作用対象 (U1,S2→U1,S2) | 顔料を製品中で均一に分散させる | [Benefits／Aids in pigment dispersion](<https://www.advancionsciences.com/products/ampd-ultra-pc/>)（既取得の本文：製品における顔料分散・安定化の補助） | 範囲を限定 | メーカーの具体例。 |
| アルカリゲネス産生多糖体 | 定義 (S1→S1) | アルカリゲネス属の細菌が産生する多糖類 | [表1 PDF28頁 Alcaligenes Polysaccharides行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：当該細菌起源の多糖を定義） | 現行で支持 |  |
| アルカリゲネス産生多糖体 | 作用対象 (U1,S2→U1,S2) | 製品の増粘と油などの分散の維持 | [「化粧品原料 アルカシーラン」「化粧品」](<https://www.hakuto.co.jp/products/chemicals/cosmetics/>)（既取得の本文：アルカリゲネス産生多糖体の表示、増粘・分散安定および肌の保湿を原料・製品例として説明） | 範囲を限定 | メーカーの例に限定。本文・見出しで保湿対象と区別。 |
| アルカリゲネス産生多糖体 | 作用対象 (U1,S2→U1,S2) | 肌のうるおいを保つ配合例 | [「化粧品原料 アルカシーラン」「化粧品」](<https://www.hakuto.co.jp/products/chemicals/cosmetics/>)（既取得の本文：アルカリゲネス産生多糖体の表示、増粘・分散安定および肌の保湿を原料・製品例として説明） | 範囲を限定 | CIRのhumectant分類は製品保水と読めるため肌へ外挿せず、肌への保湿を示す企業の例に限る。 |
| アルキル-1,3-ジメチルブチルエーテル | 構造 (S1→S1) | 炭化水素鎖同士が酸素でつながったエーテル油のグループ | [成分（E）のエーテル油](<https://patents.google.com/patent/JP2015227305A/ja>)（直接本文：同系列のアルキル-1,3-ジメチルブチルエーテルが油剤の候補）／[Definition ROR](<https://goldbook.iupac.org/terms/view/E02221>)（直接本文：2つの有機基を酸素がつなぐエーテル結合） | 範囲を限定 | 油性と結合の定義を別々に照合、個別の製造方法は推定しない。 |
| アルキル-1,3-ジメチルブチルエーテル | 用途 (U1,S2→U1,S2) | クレンジングの液状油としての配合例 | [明細書の液状油剤の段落](<https://patents.google.com/patent/WO2024095918A1/en>)（直接本文：同系列をクレンジングなどに使う液状エーテル油の配合候補に記載） | 範囲を限定 | 特許の処方例であることを見出しに限定。 |
| アルキル(C20-22)リン酸 | 構造 (S1→S1) | 炭素数20–22のアルコールとリン酸をもとにした成分 | [Substance information](<https://cosmileeurope.eu/inci/detail/2243/c20-22-alkyl-phosphate/>)（直接本文：C20–22の炭素鎖範囲とアルカノール・リン酸の関係） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| アルキル(C20-22)リン酸 | 定義 (S2→S2) | 同じ長さの系列のC20–22アルコールとの混合例 | [PDF1頁 SENSANOV WR行](<https://www.seppic.com/sites/seppic/files/2020/11/06/US20112%20-%20WATER-RESISTANT%20INORGANIC%20SUNSCREEN%20-%20GB%20%283%29.pdf#page=1>)（直接本文：C20-22 Alkyl PhosphateとC20-22 Alcohols、乳化剤の組み合わせ） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| アルキル(C20-22)リン酸 | 作用対象 (U1,S2→U1,S2) | 水中に油を分散するための混合乳化原料の一部 | [PDF1頁 SENSANOV WR行](<https://www.seppic.com/sites/seppic/files/2020/11/06/US20112%20-%20WATER-RESISTANT%20INORGANIC%20SUNSCREEN%20-%20GB%20%283%29.pdf#page=1>)（直接本文：C20-22 Alkyl PhosphateとC20-22 Alcohols、乳化剤の組み合わせ） | 追加出典で支持 | 同一混合物の使用例を読める文書で併記。 |
| アルキルグリコシド | 構造 (S1→S1) | 糖と長い炭素鎖を組み合わせた原料群 | [花王の安全性要約 PDF1頁 物質の特定・使用用途](<https://chemical.kao.com/content/dam/sites/kao/chemical-kao-com/jpja/pdf/technology/saicm/article_05/SafetySummary_jpja_AG.pdf>)（既取得の本文：糖と脂肪族アルコールに基づく構造、洗浄の界面活性剤としての用途） | 現行で支持 |  |
| アルキルグリコシド | 用途 (U1,S2→U1,S2) | 洗浄を助ける界面活性剤 | [花王の安全性要約 PDF1頁 物質の特定・使用用途](<https://chemical.kao.com/content/dam/sites/kao/chemical-kao-com/jpja/pdf/technology/saicm/article_05/SafetySummary_jpja_AG.pdf>)（既取得の本文：糖と脂肪族アルコールに基づく構造、洗浄の界面活性剤としての用途） | 現行で支持 |  |
| アルキルグリコシド | 限定 (U1,S3→U1,S3) | 脂肪族アルコールとの混合原料の一部として乳化に使う | [PDF27頁 MONTANOV LのINCIとFunction](<https://www.seppic.com/sites/seppic/files/2023/07/11/2023%20Index%20-%20Seiwa%20_compressed.pdf#page=27>)（直接本文：脂肪族アルコールとアルキルグルコシドの水中油型乳化原料） | 範囲を限定 | 単独の乳化機能と読めない見出しにし、同一INCI構成のPDFを追加。 |
| アルゲエキス | 定義 (S1→S1) | 藻類の抽出物 | [Name／Background](<https://cosmileeurope.eu/inci/detail/627/algae-extract/>)（既取得の本文：アルゲエキスは藻類抽出物の包括的な名称／属や起源によって異なる） | 現行で支持 |  |
| アルゲエキス | 作用対象 (U1,S2→U1,S2) | 製品自身の保水 | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/627/algae-extract/>)（既取得の本文：製品中の水分を保つ） | 現行で支持 |  |
| アルゲエキス | 作用対象 (U1,S2→U1,S2) | 肌の感触や状態を整える | [SKIN CONDITIONING／Background](<https://cosmileeurope.eu/inci/detail/627/algae-extract/>)（既取得の本文：肌のコンディションを保つ用途） | 現行で支持 |  |
| アルゲエキス | 限定 (S3→S3) | ひとつの表示名で原料の藻・抽出方法までは特定できない | [Name／Background](<https://cosmileeurope.eu/inci/detail/627/algae-extract/>)（既取得の本文：アルゲエキスは藻類抽出物の包括的な名称／属や起源によって異なる） | 範囲を限定 | 抽出方法ごとの成分差という別の主張は出典なしに一般化しない。 |
| アルテア根エキス | 部位 (S1→S1) | ビロウドアオイ（アルテア）の根のエキス | [Used plant parts／Type of preparation／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/734/althaea-officinalis-root-extract/>)（既取得の本文：Althaea officinalis の根の抽出物、整肌） | 現行で支持 |  |
| アルテア根エキス | 用途 (U1,S2→U1,S2) | 肌をすこやかに整える化粧品用途 | [Used plant parts／Type of preparation／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/734/althaea-officinalis-root-extract/>)（既取得の本文：Althaea officinalis の根の抽出物、整肌） | 現行で支持 |  |
| アルテア根エキス | 限定 (U1,S2→U1,S2) | 保湿向けはグリセリン等を含むメーカー原料の例 | [PDF1頁 Solvent System／Description／Cosmetic Claims](<https://www.lipoid-kosmetik.com/wp-content/plugins/lipkos-product-finder/public/pdf.php?id=12612&single=1#page=1>)（既取得の本文：根抽出物・グリセリン・保存料の原料例。保湿向けは文献ベースの用途、独自データ欄はなし） | 範囲を限定 | 保湿を成分単独の試験・一般用途として読ませず見出しと本文で条件を明示。 |
| アルテロモナス発酵エキス | 由来 (S1→S1) | アルテロモナス属細菌を使った発酵に由来するエキス | [Substance information／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/729/alteromonas-ferment-extract/>)（直接本文：同一INCIの発酵由来の分類と整肌用途）／[アルテロモナス発酵エキスの説明](<https://www.ips-cosmetics.co.jp/products/ingredients.html>)（既取得の本文：海洋のアルテロモナスに由来する多糖原料例と肌の保湿） | 追加出典で支持 | 海洋性の例を個別原料に限定し、一般定義と区分。 |
| アルテロモナス発酵エキス | 作用対象 (U1,S2→U1,S2) | 肌を整える用途 | [Substance information／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/729/alteromonas-ferment-extract/>)（直接本文：同一INCIの発酵由来の分類と整肌用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| アルテロモナス発酵エキス | 定義 (S2→S3) | 海洋細菌由来の多糖類を含む原料の例 | [アルテロモナス発酵エキスの説明](<https://www.ips-cosmetics.co.jp/products/ingredients.html>)（既取得の本文：海洋のアルテロモナスに由来する多糖原料例と肌の保湿） | 範囲を限定 | 単独INCIで常に同じ原料組成とは限らない。 |
| アルテロモナス発酵エキス | 作用対象 (U1,S2→U1,S3) | 肌の保湿向けの配合例 | [アルテロモナス発酵エキスの説明](<https://www.ips-cosmetics.co.jp/products/ingredients.html>)（既取得の本文：海洋のアルテロモナスに由来する多糖原料例と肌の保湿） | 範囲を限定 | 肌の保湿は企業資料の例に限定し見出しにも条件を付す。 |
| α-グルカン | 構造 (S1→S1) | グルコースのα型結合でつながる糖質 | [Descriptionのalphaグルカンの説明](<https://patents.google.com/patent/EP3512955B1/en>)（直接本文：α結合でつながるグルコースの重合体、結合位置と枝分かれ／鎖長の異なる例） | 追加出典で支持 | 該当する同一特許本文の直接読める資料。定義のみ。 |
| α-グルカン | 作用対象 (U1,S2→U1,S2) | シャンプー資料で保湿剤の配合例 | [PDF2頁 α-グルカン行](<https://kankyo-hozen.biz/wp-content/themes/code_kankyou/files/miduha/miduha%20pure%20shampoo_CDT.pdf#page=2>)（既取得の本文：シャンプーの保湿剤という配合目的。肌・頭皮・毛髪のどれを対象にするかは当該行だけでは特定できない。） | 範囲を限定 | 作用対象を頭皮・毛髪などに推定しない。 |
| α-グルカン | 限定 (N1→N1) | 糖鎖の長さや結合に種類があり、α-グルカンオリゴサッカリドは別表示 | [Descriptionのalphaグルカンの説明](<https://patents.google.com/patent/EP3512955B1/en>)（直接本文：α結合でつながるグルコースの重合体、結合位置と枝分かれ／鎖長の異なる例）／[INCI／Substance information](<https://cosmileeurope.eu/inci/detail/25304/alpha-glucan-oligosaccharide/>)（直接本文：別のINCIで短いオリゴ糖の原料） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| アルミナ | 定義 (S1→S1) | 酸化アルミニウム | [Name / description](<https://cosmileeurope.eu/inci/detail/738/alumina/>)（既取得の本文：Alumina = Aluminium Oxide） | 範囲を限定 | 粉末に限られる定義ではないので物質を先に定義。研磨粒子の用途の説明は残す。 |
| アルミナ | 作用対象 (U1,S2→U1,S2) | 表面の物理的研磨 | [ABRASIVE](<https://cosmileeurope.eu/inci/detail/738/alumina/>)（既取得の本文：物理的な研磨用途） | 現行で支持 |  |
| アルミナ | 作用対象 (U1,S2→U1,S2) | 製品の見た目の不透明化 | [OPACIFYING](<https://cosmileeurope.eu/inci/detail/738/alumina/>)（既取得の本文：製品の透明性を下げる） | 現行で支持 |  |
| アロエベラ葉エキス | 部位 (S1→S1) | アロエベラの葉のエキス | [原料の基原・表示名称・用途](<https://www.ichimaru.co.jp/cosmetics/345>)（既取得の本文：アロエベラ葉の液汁の抽出物で、保湿向け。原料例にアロイン除去がある。） | 現行で支持 |  |
| アロエベラ葉エキス | 作用対象 (U1,S2→U1,S2) | メーカーが示す肌の保湿用途 | [原料の基原・表示名称・用途](<https://www.ichimaru.co.jp/cosmetics/345>)（既取得の本文：アロエベラ葉の液汁の抽出物で、保湿向け。原料例にアロイン除去がある。） | 範囲を限定 | 個別原料資料なので見出しに範囲を追加。 |
| アロエベラ葉エキス | 製法 (S3→S3) | 葉の液汁からアロインを除いた規格の例 | [原料の基原・表示名称・用途](<https://www.ichimaru.co.jp/cosmetics/345>)（既取得の本文：アロエベラ葉の液汁の抽出物で、保湿向け。原料例にアロイン除去がある。） | 現行で支持 |  |
| イザヨイバラエキス | 分類 (S1→S1) | イザヨイバラがバラ科 | [Classification → Family](<https://powo.science.kew.org/taxon/734056-1>)（直接本文：Rosa roxburghii、Rosaceae） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| イザヨイバラエキス | 部位 (S1→S1) | イザヨイバラの果実の抽出物 | [IZAYOIの基原・コンセプト「UVケア」](<https://www.ichimaru.co.jp/cosmetics/317>)（既取得の本文：Rosa Roxburghii Fruit Extractの同定と企業の用途） | 現行で支持 |  |
| イザヨイバラエキス | 用途 (U1,S2→U1,S2) | 紫外線を浴びた肌を整えるケア向け原料の例 | [IZAYOIの基原・コンセプト「UVケア」](<https://www.ichimaru.co.jp/cosmetics/317>)（既取得の本文：Rosa Roxburghii Fruit Extractの同定と企業の用途） | 範囲を限定 | 企業の案内の用途に限定し、日焼け止め機能とはしない。 |
| イザヨイバラエキス | 限定 (N1→N1) | 成分配合単独で日焼け止め効果を示すわけではない | [IZAYOIの基原・コンセプト「UVケア」](<https://www.ichimaru.co.jp/cosmetics/317>)（既取得の本文：Rosa Roxburghii Fruit Extractの同定と企業の用途） | 記録上の注意 | 当該資料はUVケア向け原料のコンセプト、UVフィルター作用や完成製品のSPFの証明ではない。 |
| イソステアリルアルコール | 構造 (S1→S1) | C18の分岐した脂肪族アルコール | [Name / description](<https://cosmileeurope.eu/inci/detail/7589/isostearyl-alcohol/>)（既取得の本文：Isooctadecan-1-ol）／[文書の命名規則 §15・§17](<https://ec.europa.eu/health/ph_risk/committees/sccp/documents/out123_en.pdf#page=7>)（直接本文：iso接頭辞と分岐鎖の規則） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| イソステアリルアルコール | 作用対象 (U1,S2→U1,S2) | 肌をやわらかく保つ油性のエモリエント | [EMOLLIENT](<https://cosmileeurope.eu/inci/detail/7589/isostearyl-alcohol/>)（既取得の本文：皮膚をやわらかくなめらかに保つ） | 現行で支持 |  |
| イソステアリルアルコール | 用途 (S3→S3) | 水と油を混ぜた乳化処方にも入る例 | [実施例・成分（B）](<https://patents.google.com/patent/JP7886118B2/ja>)（直接本文：液状水中油型乳化化粧料の候補・実施例に同一原料） | 現行で支持 |  |
| イソステアリルグリセリルペンタエリスリチル | 規格 (S1→S1) | ペンタエリスリトールのグリセリルエーテル系・イソステアリル部分 | [厚労省2006原料規格の2010年改正・当該各条](<https://www.mhlw.go.jp/web/t_doc?dataId=00tb6088&dataType=1&pageNo=1>)（直接本文：イソステアリルペンタエリスリルグリセリルエーテルを主体とする部外品規格の定義） | 範囲を限定 | 医薬部外品の関連規格の主成分の説明に限定し、化粧品表示全体の製法に一般化しない。 |
| イソステアリルグリセリルペンタエリスリチル | 用途 (U1,S2→U1,S2) | 皮膚をやわらかく整える目的の記載 | [旧欧州リストPDF196頁 ISOSTEARYL GLYCERYL PENTAERYTHRITYL行](<https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=196>)（既取得の本文：emollient／hair conditioning の用途） | 範囲を限定 | 旧欧州の資料の用途と本文で明示。 |
| イソステアリルグリセリルペンタエリスリチル | 作用対象 (U1,S2→U1,S2) | 髪の感触を整える目的の記載 | [旧欧州リストPDF196頁 ISOSTEARYL GLYCERYL PENTAERYTHRITYL行](<https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=196>)（既取得の本文：emollient／hair conditioning の用途） | 範囲を限定 | 別原料の同名語を流用しない。 |
| イソステアリン酸イソステアリル | 構造 (S1→S1) | 分岐ステアリルアルコールと分岐ステアリン酸のエステル | [表5 PDF48頁 Isostearyl Isostearateの定義欄](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：分岐ステアリルアルコールと分岐ステアリン酸のエステル） | 現行で支持 |  |
| イソステアリン酸イソステアリル | 作用対象 (U1,S2→U1,S2) | 肌表面の油分として、肌を柔らかくなめらかに保つ | [表5 PDF48頁 同一行の機能欄](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：skin conditioning - emol；binderも併記） | 現行で支持 |  |
| イソステアリン酸イソステアリル | 作用対象 (U1,S2→U1,S2) | 粉体をまとめる結合剤用途 | [表5 PDF48頁 同一行の機能欄](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：skin conditioning - emol；binderも併記） | 現行で支持 |  |
| イソステアリン酸イソセチル | 構造 (S1→S1) | イソステアリン酸と分岐イソセチルアルコールのエステル | [表5 PDF47頁 Isocetyl Isostearateの定義欄](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：イソステアリン酸と分岐イソセチルアルコールのエステル） | 現行で支持 |  |
| イソステアリン酸イソセチル | 作用対象 (U1,S2→U1,S2) | 肌表面の油分として、肌を柔らかくなめらかに保つ | [表5 PDF47頁 同一行の機能欄](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：skin conditioning - emol） | 現行で支持 |  |
| イソステアリン酸コレステリル | 構造 (S1→S1) | コレステロールと分岐脂肪酸のエステル油 | [Cholesteryl Isostearate の定義／構造式](<https://kcia.or.kr/cid/search/ingd_view.php?no=3101>)（直接本文：コレステロールとイソステアリン酸のエステル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| イソステアリン酸コレステリル | 用途 (U1,S2→U1,S2) | クリーム・乳液・口紅で肌／唇の感触を整えるメーカー原料例 | [製品説明](<https://chemical.kao.com/ja/products/B0011969_ja/>)（既取得の本文：同一INCIのエステル油、クリーム・乳液・口紅でエモリエント） | 範囲を限定 | 個別メーカー原料の用途と見出しに明示。 |
| イソステアリン酸ヘキシルデシル | 構造 (S1→S1) | 2-ヘキシルデカノールと分岐イソステアリン酸のエステル | [表5 PDF46頁 Hexyldecyl Isostearateの定義欄](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：2-ヘキシルデカノールと分岐イソステアリン酸のエステル） | 現行で支持 |  |
| イソステアリン酸ヘキシルデシル | 作用対象 (U1,S2→U1,S2) | 肌表面で閉塞性の膜をつくり水分蒸発を抑える用途 | [表5 PDF46頁 同一行の機能欄](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：skin conditioning - oc） | 現行で支持 |  |
| イソステアリン酸ポリエチレングリコール-10 | 構造 (S1→S1) | 分岐脂肪酸のイソステアリン酸とPEGの結合した成分 | [Substance information／COSMILE名称](<https://cosmileeurope.eu/inci/detail/10350/peg-10-isostearate/>)（既取得の本文：PEG部分およびイソステアリン酸のエステル系の説明）／[CIR 表5 Isostearyl Isostearate等の定義](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf#page=48>)（既取得の本文：イソステアリン酸側の鎖は分岐。PEG-10とは別の例で、ここから用途は推定しない） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| イソステアリン酸ポリエチレングリコール-10 | 作用対象 (U1,S2→U1,S2) | 油水乳化と洗浄料での汚れのすすぎを助ける用途 | [SURFACTANT - CLEANSING／EMULSIFYING](<https://cosmileeurope.eu/inci/detail/10350/peg-10-isostearate/>)（既取得の本文：化粧品の清浄化・油水の微細分散） | 現行で支持 |  |
| イソステアリン酸ポリオキシエチレンソルビタン | 構造 (S1→S1) | ソルビタンをもとにイソステアリン酸とポリオキシエチレン鎖を結びつけた原料 | [外原規 PDF510頁 20E.O.当該規格](<https://www.pmda.go.jp/files/000240227.pdf#page=510>)（既取得の本文：イソステアリン酸とソルビタン、酸化エチレンの付加数20の定義） | 範囲を限定 | 界面活性剤のうち本来の作用範囲を別に確認し、親水・親油部位の機序は一般化しない。 |
| イソステアリン酸ポリオキシエチレンソルビタン | 作用対象 (U1,S2→U1,S2) | 平均付加数20の規格例の水中油型乳化 | [外原規 PDF510頁 20E.O.当該規格](<https://www.pmda.go.jp/files/000240227.pdf#page=510>)（既取得の本文：イソステアリン酸とソルビタン、酸化エチレンの付加数20の定義）／[EMULSIFYING](<https://cosmileeurope.eu/inci/detail/10617/peg-20-sorbitan-isostearate/>)（直接本文：20 E.O.相当のPEG-20 Sorbitan Isostearateの乳化用途）／[水中油型乳化・非イオン界面活性剤の例](<https://patents.google.com/patent/WO2023162101A1/ja>)（直接本文：同一20E.O.モノイソステアリン酸ソルビタンを水中油型乳化用に列挙） | 範囲を限定 | 外原規の構造・種類と化粧品での用途を分離し、見出しも対象規格のみ。 |
| イソステアリン酸ポリオキシエチレンソルビタン | 規格 (N1,N2→N1,N2) | 選択上の統合は付加数・原料規格の同一を意味しない | [外原規 PDF510頁 20E.O.当該規格](<https://www.pmda.go.jp/files/000240227.pdf#page=510>)（既取得の本文：イソステアリン酸とソルビタン、酸化エチレンの付加数20の定義） | 記録上の注意 | 個別資料は20E.O.の規格だけで、まとめた表示全体の物性までは分からない。 |
| イソステアリン酸ポリオキシエチレン水添ヒマシ油 | 構造 (S1→S1) | 水添ヒマシ油にポリオキシエチレン鎖およびイソステアリン酸を含む原料 | [EMALEX RWIS-100 Seriesの組成](<https://www.nihon-emulsion.co.jp/products/emalex>)（直接本文：ポリオキシエチレン硬化ヒマシ油エーテルとイソステアリン酸のエステル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| イソステアリン酸ポリオキシエチレン水添ヒマシ油 | 用途 (U1,S2→U1,S2) | PEG-40品の乳化用途 | [表示名称／特徴と主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20RWIS-140>)（直接本文：PEG-40水添ヒマシ油イソステアリン酸の乳化・分散用途） | 範囲を限定 | 規格差を見出しにも明示。 |
| イソステアリン酸ポリオキシエチレン水添ヒマシ油 | 作用対象 (U1,S2→U1,S2) | PEG-50品による油分・香料の可溶化 | [表示名称／特徴と主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20RWIS-150>)（直接本文：PEG-50水添ヒマシ油イソステアリン酸の油分・香料の可溶化用途） | 範囲を限定 | 少量油分や香料を水系に均一化する用途例として別規格を明示。 |
| イソステアリン酸ポリオキシエチレン水添ヒマシ油 | 規格 (N1,N2→N1,N2) | 同系列の成分をまとめるが付加数などの規格差がある | [表示名称／特徴と主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20RWIS-140>)（直接本文：PEG-40水添ヒマシ油イソステアリン酸の乳化・分散用途）／[表示名称／特徴と主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20RWIS-150>)（直接本文：PEG-50水添ヒマシ油イソステアリン酸の油分・香料の可溶化用途） | 記録上の注意 | 国内原料規格と個別表示を区別し、同じ働きとは扱わない。 |
| イソステアリン酸ポリグリセリル | 構造 (S1→S1) | ポリグリセリンとイソステアリン酸から作る原料群 | [CIR表3 Polyglyceryl-2 Isostearate／Polyglyceryl-10 Isostearate行](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：ジグリセリンまたはポリグリセリン10とイソステアリン酸のエステル、それぞれ乳化・エモリエント） | 現行で支持 |  |
| イソステアリン酸ポリグリセリル | 作用対象 (U1,S2→U1,S2) | 規格2と10の例で油水を混ぜる用途と皮膚のエモリエント用途 | [CIR表3 Polyglyceryl-2 Isostearate／Polyglyceryl-10 Isostearate行](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：ジグリセリンまたはポリグリセリン10とイソステアリン酸のエステル、それぞれ乳化・エモリエント） | 範囲を限定 | 包括名の全規格が同じ用途と読めないよう、確認した規格を本文・見出しに限定。 |
| イソステアリン酸ポリグリセリル | 規格 (N1,N2→N1,N2) | グリセリン鎖の異なる規格名を選択上まとめる | [CIR表3 Polyglyceryl-2 Isostearate／Polyglyceryl-10 Isostearate行](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：ジグリセリンまたはポリグリセリン10とイソステアリン酸のエステル、それぞれ乳化・エモリエント） | 記録上の注意 | 選択名は化学的同一性を意味しない。種類別の定義を照合。 |
| イソステアリン酸水添ヒマシ油 | 構造 (S1→S1) | 水添ヒマシ油とイソステアリン酸のエステル | [定義欄](<https://kcia.or.kr/cid/search/ingd_view.php?no=4591>)（直接本文：水添ヒマシ油とイソステアリン酸とのエステル） | 範囲を限定 | 元のヒマシ油の詳細製法や硬化の程度まで一般化しない。 |
| イソステアリン酸水添ヒマシ油 | 用途 (U1,S2→U1,S2) | なめらかな感触を与える油分、水を取り込む規格例 | [イソステアリン酸水添ヒマシ油の製品行と特徴](<https://nationalmimatsu.co.jp/product-details-ester1.html>)（既取得の本文：なめらかな感触で、水を取り込んでクリーム状になるメーカー原料） | 範囲を限定 | 作用対象は製品の性状。メーカー原料の例に見出しも限定。 |
| イソステアリン酸水添ヒマシ油 | 構造 (N1→N1) | トリエステルの別表示原料との区別 | [定義欄](<https://kcia.or.kr/cid/search/ingd_view.php?no=4591>)（直接本文：水添ヒマシ油とイソステアリン酸とのエステル）／[別のトリイソステアリン酸エステル定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=4592>)（直接本文：脂肪酸とのトリエステルで別のINCI） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| イソノナン酸イソトリデシル | 構造 (S1→S1) | 分岐イソトリデシルアルコールと分岐イソノナン酸のエステル | [表5 PDF48頁 Isotridecyl Isononanoateの定義欄](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：分岐イソトリデシルアルコールと分岐イソノナン酸のエステル） | 現行で支持 |  |
| イソノナン酸イソトリデシル | 作用対象 (U1,S2→U1,S2) | 肌表面の油分として、肌を柔らかくなめらかに保つ | [表5 PDF48頁 同一行の機能欄](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：skin conditioning - emol） | 現行で支持 |  |
| イソヘキサデカン | 構造 (S1→S1) | 枝分かれした炭化水素からなる液状油 | [Isohexadecane節](<https://ifl.ineos.com/pt/empresas/oligomers-ineos/products/specialty-oligomers/>)（直接本文：分岐C16炭化水素が主な液状原料） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| イソヘキサデカン | 用途 (U1,S2→U1,S2) | 乳液やクレンジングなどで製品の油性部分をつくる | [Isohexadecane節](<https://ifl.ineos.com/pt/empresas/oligomers-ineos/products/specialty-oligomers/>)（直接本文：分岐C16炭化水素が主な液状原料）／[INEOS商品一覧のIsohexadecane行](<https://www.ineos.com/products/?fs=isohexadecane>)（既取得の本文：クリーム、乳液型製品、メイク落としなどの化粧品用途） | 現行で支持 |  |
| イソマルト | 製法 (S1→S1) | 砂糖を加工して得る糖アルコールの混合物 | [PDF47頁 ISOMALT / Definition](<https://www.fao.org/4/i0345e/i0345e.pdf#page=47>)（直接本文：水素添加糖の混合物、スクロースを出発原料とするイソマルツロース由来） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| イソマルト | 作用対象 (U1,S2→U1,S2) | 化粧品の中の水分を保つ | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/7451/isomalt/>)（既取得の本文：製品自身の水分を保つ機能） | 現行で支持 |  |
| イチヤクソウエキス | 由来 (S1→S1) | イチヤクソウの抽出物 | [イチヤクソウエキスの注記と成分例](<https://corp.shiseido.com/jp/newsimg/3051_p1o04_jp.pdf>)（既取得の本文：植物エキスの表示とメーカーの整肌・保湿の配合例） | 現行で支持 |  |
| イチヤクソウエキス | 作用対象 (U1,S2→U1,S2) | 他成分と組み合わせて肌を保湿する配合例 | [保湿成分の資料](<https://corp.shiseido.com/jp/releimg/1750-j.pdf>)（既取得の本文：植物エキスとグリセリンを含む保湿用組合せ） | 現行で支持 |  |
| イチヤクソウエキス | 作用対象 (U1,S2→U1,S2) | 他の植物エキス等と組み合わせた整肌配合例 | [イチヤクソウエキスの注記と成分例](<https://corp.shiseido.com/jp/newsimg/3051_p1o04_jp.pdf>)（既取得の本文：植物エキスの表示とメーカーの整肌・保湿の配合例） | 現行で支持 |  |
| イヌリン | 構造 (S1→S1) | 主に果糖で構成される多糖 | [Definition](<https://doi.usp.org/USPNF/USPNF_M41020_03_01.html>)（直接本文：加水分解で主に果糖を生じる多糖） | 範囲を限定 | 果糖のみの鎖と断定せず、定義資料を追加。 |
| イヌリン | 製法 (S2→S2) | メーカー例でサトウキビ由来の糖を用いる | [Inulin-SC PDF 製品説明／特長](<https://www.nipponseika-cosme.com/pdf/tds/Inulin-SC.pdf>)（既取得の本文：サトウキビ由来ショ糖を原料にする例、保湿とポリオール等のべたつき緩和） | 現行で支持 |  |
| イヌリン | 作用対象 (U1,S2→U1,S2) | メーカー原料例では保湿とべたつき緩和の用途 | [Inulin-SC PDF 製品説明／特長](<https://www.nipponseika-cosme.com/pdf/tds/Inulin-SC.pdf>)（既取得の本文：サトウキビ由来ショ糖を原料にする例、保湿とポリオール等のべたつき緩和） | 範囲を限定 | 見出しも資料の原料例に限定。 |
| イノノツスオブリクウスエキス | 由来 (S1→S1) | カバノアナタケ／チャーガの抽出物 | [Inolixir 原料説明](<https://www.basf.com/jp/ja/products/personal-care/bioactives/Inolixir>)（既取得の本文：同一キノコ名、キノコ抽出物） | 現行で支持 |  |
| イノノツスオブリクウスエキス | 作用対象 (U1,S2→U1,S2) | 化粧品の肌の保湿の配合例 | [成分詳細（イノノツスオブリクウスエキス）](<https://bulk.co.jp/shop/pages/sp_ingredient_beauty>)（既取得の本文：保湿と直接記載） | 範囲を限定 | 企業の該当製品で確認した目的に限定。 |
| イリス根エキス | 分類 (S1→S1) | アヤメの仲間に由来するエキス | [外原規 PDF579頁 イリス根エキスの定義](<https://www.mhlw.go.jp/content/000839905.pdf#page=579>)（既取得の本文：シロバナイリス、根と異なる根茎を抽出） | 現行で支持 |  |
| イリス根エキス | 作用対象 (U1,S2→U1,S2) | 製品への配合でうるおいを補いキメを整える例 | [PDF製品説明／イリス根エキスの注記](<https://corp.orbis.co.jp/wp-content/uploads/2024/03/20240319_clnce.pdf>)（既取得の本文：同名表示を肌のうるおい・キメを整える目的で使用する例） | 範囲を限定 | 薬用規格の定義と化粧品の個別用途を区別して見出しを限定。 |
| イリス根エキス | 部位 (N1→N1) | 医薬部外品規格はシロバナイリスの根茎 | [外原規 PDF579頁 イリス根エキスの定義](<https://www.mhlw.go.jp/content/000839905.pdf#page=579>)（既取得の本文：シロバナイリス、根と異なる根茎を抽出） | 現行で支持 |  |
| イリス根エキス | 規格 (N2→N2) | 個々の化粧品の原料部位はこの外原規だけでは特定できない | [外原規 PDF579頁 イリス根エキスの定義](<https://www.mhlw.go.jp/content/000839905.pdf#page=579>)（既取得の本文：シロバナイリス、根と異なる根茎を抽出） | 記録上の注意 | 適用範囲の注記。第2回の是正で明示した部分を保持。 |
| ウメ果実エキス | 部位 (S1→S1) | ウメの果実の抽出物 | [Product information／Part of use／INCI](<https://www.maruzenpcy.co.jp/english/product/cosmetics/ume/>)（既取得の本文：Prunus mume 果実由来、原料は水、BG、抽出物） | 現行で支持 |  |
| ウメ果実エキス | 用途 (U1,S2→U1,S2) | メーカー例で化粧品の見た目を整える用途 | [Study / Clinical data](<https://www.maruzenpcy.co.jp/english/product/cosmetics/ume/>)（既取得の本文：同じ混合原料を用いたクリームで肌色や弾力を調べた企業試験） | 範囲を限定 | メーカーの原料例と見出しに明記。 |
| ウメ果実エキス | 限定 (S3→S3) | 試験は混合原料を配合した特定のクリームで肌色・弾力を調べた | [Study / Clinical data](<https://www.maruzenpcy.co.jp/english/product/cosmetics/ume/>)（既取得の本文：同じ混合原料を用いたクリームで肌色や弾力を調べた企業試験） | 現行で支持 |  |
| ウメ果実エキス | 限定 (N1→N1) | すべての製品に結果を一般化しない | [Study / Clinical data](<https://www.maruzenpcy.co.jp/english/product/cosmetics/ume/>)（既取得の本文：同じ混合原料を用いたクリームで肌色や弾力を調べた企業試験） | 記録上の注意 | 試験対象の配合範囲に限定。 |
| エクトイン | 構造 (S1→S1) | ピリミジン由来の環状の構造を持つ | [概要・成分・推奨用途](<https://specchemjp.com/product6/>)（既取得の本文：テトラヒドロメチルピリミジンカルボン酸（環状）、発酵法の原料例、肌の保湿向け） | 現行で支持 |  |
| エクトイン | 製法 (S1→S2) | メーカーの発酵由来原料の例 | [概要・成分・推奨用途](<https://specchemjp.com/product6/>)（既取得の本文：テトラヒドロメチルピリミジンカルボン酸（環状）、発酵法の原料例、肌の保湿向け） | 範囲を限定 | 全規格が同じ製法と断定しない。 |
| エクトイン | 作用対象 (U1,S2→U1,S2) | 肌の保湿向けの配合例 | [概要・成分・推奨用途](<https://specchemjp.com/product6/>)（既取得の本文：テトラヒドロメチルピリミジンカルボン酸（環状）、発酵法の原料例、肌の保湿向け） | 範囲を限定 | 角層への作用と剤型を限定する根拠がないためメーカーが示す目的まで。 |
| エチルセルロース | 由来 (S1→S1) | 植物の繊維を構成するセルロースをもとにする | [PDF14頁 ETHYL CELLULOSE／原料と定義](<https://www.fao.org/fileadmin/user_upload/agns/pdf/JECFA_Monograph_13.pdf#page=14>)（直接本文：植物繊維由来セルロースの一部にエチル基が結合） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| エチルセルロース | 構造 (S1→S1) | エチル基を付けたセルロース誘導体 | [PDF14頁 ETHYL CELLULOSE／原料と定義](<https://www.fao.org/fileadmin/user_upload/agns/pdf/JECFA_Monograph_13.pdf#page=14>)（直接本文：植物繊維由来セルロースの一部にエチル基が結合） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| エチルセルロース | 作用対象 (U1,S2→U1,S2) | 塗った表面の皮膜形成 | [FILM FORMING](<https://cosmileeurope.eu/inci/detail/5430/ethylcellulose/>)（既取得の本文：皮膚・毛髪などの皮膜形成） | 現行で支持 |  |
| エチルセルロース | 作用対象 (U1,S2→U1,S2) | 製品の粘度調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/5430/ethylcellulose/>)（既取得の本文：化粧品自体の粘りを調整） | 現行で支持 |  |
| エチレンジアミンジコハク酸三ナトリウム | 構造 (S1→S1) | エチレンジアミンジコハク酸の三ナトリウム塩 | [Substance information／CHELATING](<https://cosmileeurope.eu/inci/detail/16590/trisodium-ethylenediamine-disuccinate/>)（既取得の本文：コハク酸部分とエチレンジアミンに基づくキレート剤。製品の品質・見た目に影響する金属イオンを捕捉） | 範囲を限定 | 成分名と構造を確認。水溶性を当該資料は示さないので、製品形態から推定しない。 |
| エチレンジアミンジコハク酸三ナトリウム | 作用対象 (U1,S2→U1,S2) | 金属イオンを捕捉して製品の見た目と品質を保つ | [Substance information／CHELATING](<https://cosmileeurope.eu/inci/detail/16590/trisodium-ethylenediamine-disuccinate/>)（既取得の本文：コハク酸部分とエチレンジアミンに基づくキレート剤。製品の品質・見た目に影響する金属イオンを捕捉） | 現行で支持 |  |
| エチレンジアミンジコハク酸三ナトリウム | 限定 (S2→S3) | メーカーの原料例では鉄・銅イオンが対象 | [Natrlquest E30のINCIと説明](<https://innospec.com/personal-care/chelating-agents/>)（直接本文：同一INCIの原料例に鉄・銅イオンの捕捉用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| エナンチアクロランタ樹皮エキス | 定義 (S1→S1) | アフリカンイエローウッドの別名 | [Name of the plant／Used plant parts／Type](<https://cosmileeurope.eu/inci/detail/5234/enantia-chlorantha-bark-extract/>)（既取得の本文：African Yellow Wood、樹皮の抽出物） | 現行で支持 |  |
| エナンチアクロランタ樹皮エキス | 部位 (S1→S1) | 樹皮からの抽出物 | [Name of the plant／Used plant parts／Type](<https://cosmileeurope.eu/inci/detail/5234/enantia-chlorantha-bark-extract/>)（既取得の本文：African Yellow Wood、樹皮の抽出物） | 現行で支持 |  |
| エナンチアクロランタ樹皮エキス | 用途 (U1,S2→U1,S2) | 肌をすこやかに保つ整肌用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/5234/enantia-chlorantha-bark-extract/>)（既取得の本文：肌のコンディションを保つ） | 現行で支持 |  |
| N-オクタノイルグリシン | 構造 (S1→S1) | グリシンとカプリル酸が結びついた成分 | [外原規 PDF778頁 N-オクタノイルグリシン](<https://www.pmda.go.jp/files/000240227.pdf#page=778>)（既取得の本文：グリシンをカプリル酸でアシル化。カプリロイル系名称の別記） | 現行で支持 |  |
| N-オクタノイルグリシン | 定義 (S2→S2) | カプリロイルグリシンの表示名 | [外原規 PDF778頁 N-オクタノイルグリシン](<https://www.pmda.go.jp/files/000240227.pdf#page=778>)（既取得の本文：グリシンをカプリル酸でアシル化。カプリロイル系名称の別記）／[CAPRYLOYL GLYCINE／CLEANSING／ANTI-SEBUM](<https://cosmileeurope.eu/inci/detail/2595/capryloyl-glycine/>)（既取得の本文：同一INCIの洗浄と皮脂を対象とする機能） | 現行で支持 |  |
| N-オクタノイルグリシン | 作用対象 (U1,S2→U1,S2) | 洗浄と、皮脂が気になる肌・頭皮向けの用途 | [CAPRYLOYL GLYCINE／CLEANSING／ANTI-SEBUM](<https://cosmileeurope.eu/inci/detail/2595/capryloyl-glycine/>)（既取得の本文：同一INCIの洗浄と皮脂を対象とする機能） | 現行で支持 |  |
| n-オクチルシリル化ベンガラ | 製法 (S1→S1) | 赤系酸化鉄を表面処理した顔料の例 | [処方例3 ベンガラ行](<https://patents.google.com/patent/JP2013209315A/en>)（直接本文：同じ処理をした酸化鉄が化粧料の例に掲載）／[ALT TREATMENT／Characteristics](<https://miyoshiamerica.com/products/alt-treatment/>)（既取得の本文：オクチルシラン系表面処理を施す粉体が疎水的で化粧品の油性成分への分散に役立つ技術） | 追加出典で支持 | 酸化鉄一般ではなく同じ色・処理の例を付けた。 |
| n-オクチルシリル化ベンガラ | 作用対象 (U1,S2→U1,S2) | 赤系酸化鉄で製品の色を調整する用途 | [FDA table Iron oxides](<https://www.fda.gov/cosmetics/cosmetic-ingredient-names/color-additives-permitted-use-cosmetics>)（既取得の本文：酸化鉄の色材用途）／[処方例3 ベンガラ行](<https://patents.google.com/patent/JP2013209315A/en>)（直接本文：同じ処理をした酸化鉄が化粧料の例に掲載） | 現行で支持 |  |
| n-オクチルシリル化ベンガラ | 作用対象 (U1,S2→U1,S2) | 油分のある処方で顔料を分散させやすくする | [処方例3 ベンガラ行](<https://patents.google.com/patent/JP2013209315A/en>)（直接本文：同じ処理をした酸化鉄が化粧料の例に掲載）／[ALT TREATMENT／Characteristics](<https://miyoshiamerica.com/products/alt-treatment/>)（既取得の本文：オクチルシラン系表面処理を施す粉体が疎水的で化粧品の油性成分への分散に役立つ技術） | 現行で支持 |  |
| n-オクチルシリル化黒酸化鉄 | 製法 (S1→S1) | 黒色酸化鉄を表面処理した顔料の例 | [PDF21頁 表 B-18](<https://patentimages.storage.googleapis.com/65/9b/33/0ddf15063e4e35/JP2024095590A.pdf#page=21>)（直接本文：同じ処理をした酸化鉄が化粧料の例に掲載）／[ALT TREATMENT／Characteristics](<https://miyoshiamerica.com/products/alt-treatment/>)（既取得の本文：オクチルシラン系表面処理を施す粉体が疎水的で化粧品の油性成分への分散に役立つ技術） | 追加出典で支持 | 酸化鉄一般ではなく同じ色・処理の例を付けた。 |
| n-オクチルシリル化黒酸化鉄 | 作用対象 (U1,S2→U1,S2) | 黒色酸化鉄で製品の色を調整する用途 | [FDA table Iron oxides](<https://www.fda.gov/cosmetics/cosmetic-ingredient-names/color-additives-permitted-use-cosmetics>)（既取得の本文：酸化鉄の色材用途）／[PDF21頁 表 B-18](<https://patentimages.storage.googleapis.com/65/9b/33/0ddf15063e4e35/JP2024095590A.pdf#page=21>)（直接本文：同じ処理をした酸化鉄が化粧料の例に掲載） | 現行で支持 |  |
| n-オクチルシリル化黒酸化鉄 | 作用対象 (U1,S2→U1,S2) | 油分のある処方で顔料を分散させやすくする | [PDF21頁 表 B-18](<https://patentimages.storage.googleapis.com/65/9b/33/0ddf15063e4e35/JP2024095590A.pdf#page=21>)（直接本文：同じ処理をした酸化鉄が化粧料の例に掲載）／[ALT TREATMENT／Characteristics](<https://miyoshiamerica.com/products/alt-treatment/>)（既取得の本文：オクチルシラン系表面処理を施す粉体が疎水的で化粧品の油性成分への分散に役立つ技術） | 現行で支持 |  |
| n-オクチルシリル化酸化チタン | 製法 (S1→S1) | 酸化チタン粉体をオクチルシラン系で表面処理した例 | [ALT TREATMENT／Characteristics](<https://miyoshiamerica.com/products/alt-treatment/>)（既取得の本文：オクチルシラン処理の親油・耐水性および分散の技術）／[実施例1・表2](<https://patents.google.com/patent/JP2002205914A/en>)（直接本文：同一処理の微粒子酸化チタンを含む油性分散物を日焼け止め処方で例示） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| n-オクチルシリル化酸化チタン | 作用対象 (U1,S2→U1,S2) | 製品中での粉体の分散 | [ALT TREATMENT／Characteristics](<https://miyoshiamerica.com/products/alt-treatment/>)（既取得の本文：オクチルシラン処理の親油・耐水性および分散の技術）／[実施例1・表2](<https://patents.google.com/patent/JP2002205914A/en>)（直接本文：同一処理の微粒子酸化チタンを含む油性分散物を日焼け止め処方で例示） | 範囲を限定 | 処方例に限定。 |
| n-オクチルシリル化酸化チタン | 用途 (U1,S2→U1,S2) | 紫外線防御用の化粧品の処方に使った例 | [実施例1・表2](<https://patents.google.com/patent/JP2002205914A/en>)（直接本文：同一処理の微粒子酸化チタンを含む油性分散物を日焼け止め処方で例示） | 範囲を限定 | UVの役割を完成処方の例として記載。 |
| n-オクチルシリル化酸化チタン | 限定 (N1→N1) | 日焼け止め効果は製品全体の評価 | [実施例1・表2](<https://patents.google.com/patent/JP2002205914A/en>)（直接本文：同一処理の微粒子酸化チタンを含む油性分散物を日焼け止め処方で例示） | 記録上の注意 | 表面処理剤の分散機能と完成品の紫外線防御の強さを分離。 |
| N-ラウロイル-L-グルタミン酸ジ(コレステリル・ベヘニル・オクチルドデシル) | 構造 (S1→S1) | ラウロイルグルタミン酸の2箇所をアルコールでエステル化した油性原料 | [PDF102頁 連番2601／523283 本質](<https://www.jcia.org/user/common/download/business/ingredients/qdlnl.pdf#page=102>)（既取得の本文：3種の混合アルコールとN-ラウロイル-L-グルタミン酸のジエステル。隣の連番2600は2種なので別）／[PDF1頁 ELDEW CL-301行](<https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf#page=1>)（既取得の本文：同一INCI、ワックス状・エモリエント） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| N-ラウロイル-L-グルタミン酸ジ(コレステリル・ベヘニル・オクチルドデシル) | 用途 (U1,S2→U1,S2) | ワックス状原料の例とその皮膚エモリエント用途 | [PDF1頁 ELDEW CL-301行](<https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf#page=1>)（既取得の本文：同一INCI、ワックス状・エモリエント） | 範囲を限定 | メーカー例に見出しも限定。 |
| N-ラウロイル-L-グルタミン酸ジ(コレステリル・ベヘニル・オクチルドデシル) | 構造 (N1→N1) | ジエステルは酸のエステル化部位が2つ | [PDF102頁 連番2601／523283 本質](<https://www.jcia.org/user/common/download/business/ingredients/qdlnl.pdf#page=102>)（既取得の本文：3種の混合アルコールとN-ラウロイル-L-グルタミン酸のジエステル。隣の連番2600は2種なので別） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| N-ラウロイル-L-グルタミン酸ジ(コレステリル・ベヘニル・オクチルドデシル) | 構造 (N2→N2) | 3種類が一分子すべてに結合する意味ではない | [PDF102頁 連番2601／523283 本質](<https://www.jcia.org/user/common/download/business/ingredients/qdlnl.pdf#page=102>)（既取得の本文：3種の混合アルコールとN-ラウロイル-L-グルタミン酸のジエステル。隣の連番2600は2種なので別） | 記録上の注意 | 原料の混合アルコールと一分子の2箇所のエステル化を区別。 |
| MA・ジイソブチレン共重合体ナトリウム液 | 構造 (S1→S1) | 無水マレイン酸とジイソブチレンの共重合体のNa塩 | [外原規PDF2819頁 定義](<https://www.pmda.go.jp/files/000240227.pdf#page=2819>)（既取得の本文：無水マレイン酸とジイソブチレンの共重合体Na塩の水溶液） | 現行で支持 |  |
| MA・ジイソブチレン共重合体ナトリウム液 | 規格 (S1→S1) | 医薬部外品規格品は当該塩の水溶液 | [外原規PDF2819頁 定義](<https://www.pmda.go.jp/files/000240227.pdf#page=2819>)（既取得の本文：無水マレイン酸とジイソブチレンの共重合体Na塩の水溶液） | 範囲を限定 | 医薬部外品と化粧品の定義を混同しない。 |
| MA・ジイソブチレン共重合体ナトリウム液 | 用途 (U1,S2→U1,S2) | 皮膜形成は共重合体塩の用途として旧欧州資料が掲載 | [旧欧州インベントリPDF378頁 SODIUM MA/DIISOBUTYLENE COPOLYMER行](<https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=378>)（既取得の本文：水溶液の原料でなく同重合体塩のfilm forming用途） | 範囲を限定 | 水溶液の国内規格には一般的な化粧品用途までは記載されない。 |
| 塩化アルキルトリメチルアンモニウム | 構造 (S1→S1) | 正に帯電する界面活性剤 | [外原規PDF652頁 塩化アルキルトリメチルアンモニウム](<https://www.mhlw.go.jp/content/001455270.pdf#page=652>)（既取得の本文：第四級アンモニウムのカチオン、アルキル基は主にC20–22） | 現行で支持 |  |
| 塩化アルキルトリメチルアンモニウム | 規格 (S2→S2) | 外原規では主に炭素数20–22の鎖 | [外原規PDF652頁 塩化アルキルトリメチルアンモニウム](<https://www.mhlw.go.jp/content/001455270.pdf#page=652>)（既取得の本文：第四級アンモニウムのカチオン、アルキル基は主にC20–22） | 現行で支持 |  |
| 塩化アルキルトリメチルアンモニウム | 作用対象 (U1,S3→U1,S3) | 代表のC22ベヘントリモニウムクロリドの毛髪の帯電防止・感触調整 | [ANTISTATIC／HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/1530/behentrimonium-chloride/>)（既取得の本文：個別のベヘントリモニウムクロリドの毛髪用途） | 範囲を限定 | 個別原料用途の一般化を防ぐため見出しを代表規格に限定。 |
| 塩化カリウム | 性状 (S1→S1) | 水溶性の無機塩 | [Definition／Solubility／Identification](<https://digicollections.net/phint/en/d/Jb/6.1.282.html>)（直接本文：KCl、水溶性、カリウムと塩化物の同定） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 塩化カリウム | 構造 (S2→S2) | 水に溶けるとカリウムと塩化物イオンを生じる | [Definition／Solubility／Identification](<https://digicollections.net/phint/en/d/Jb/6.1.282.html>)（直接本文：KCl、水溶性、カリウムと塩化物の同定） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 塩化カリウム | 作用対象 (U1,S3→U1,S3) | 製品によって粘度を調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/12641/potassium-chloride/>)（既取得の本文：製品自体の粘りを増減） | 現行で支持 |  |
| 塩化亜鉛 | 構造 (S1→S1) | 亜鉛の無機塩 | [Substance information](<https://cosmileeurope.eu/inci/detail/17098/zinc-chloride/>)（既取得の本文：亜鉛塩と塩化物の定義） | 現行で支持 |  |
| 塩化亜鉛 | 用途 (U1,S2→U1,S2) | 化粧品で皮膚を引き締める意味での収れん | [ADSTRINGENT](<https://cosmileeurope.eu/inci/detail/17098/zinc-chloride/>)（既取得の本文：皮膚を引き締める用途） | 現行で支持 |  |
| エンテロコッカスフェカリス | 由来 (S1→S1) | メーカーが乳酸菌に由来すると記す原料 | [乳酸菌ラ・フローラの表示／脚注8](<https://jp.rohto.com/resta/>)（既取得の本文：企業は該当名の乳酸菌に由来する原料を保湿成分として配合） | 現行で支持 |  |
| エンテロコッカスフェカリス | 作用対象 (U1,S2→U1,S2) | 肌の保湿を目的としたメーカーの配合例 | [乳酸菌ラ・フローラの表示／脚注8](<https://jp.rohto.com/resta/>)（既取得の本文：企業は該当名の乳酸菌に由来する原料を保湿成分として配合） | 範囲を限定 | メーカー用途の個別例に限定して見出しにも条件を明示。 |
| エンテロコッカスフェカリス | 限定 (S3→S3) | 表示名だけから生菌含有を判断しない | [乳酸菌ラ・フローラの表示／脚注8](<https://jp.rohto.com/resta/>)（既取得の本文：企業は該当名の乳酸菌に由来する原料を保湿成分として配合） | 記録上の注意 | 資料は配合目的を明示し、生菌・無菌の規格は明示しない。 |
| 黄酸化鉄 | 性状 (S1→S1) | 黄色系の無機鉄顔料 | [附属書IV PDF132頁 行136](<https://health.ec.europa.eu/system/files/2016-11/cosmetic_1223_2009_regulation_en_0.pdf#page=132>)（直接本文：CI 77492は黄色酸化鉄の着色材）／[着色材一覧 Iron oxides 行](<https://www.fda.gov/cosmetics/cosmetic-ingredient-names/color-additives-permitted-use-cosmetics>)（既取得の本文：化粧品用の無機酸化鉄として掲載） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 黄酸化鉄 | 作用対象 (U1,S2→U1,S2) | 製品を黄色系に調整する用途 | [附属書IV PDF132頁 行136](<https://health.ec.europa.eu/system/files/2016-11/cosmetic_1223_2009_regulation_en_0.pdf#page=132>)（直接本文：CI 77492は黄色酸化鉄の着色材） | 範囲を限定 | 色と用途が直接対応するEUの資料を追記。 |
| 黄酸化鉄 | 限定 (S2→S2) | 他の色の酸化鉄と使い分ける処方例 | [段落の成分 (B) 酸化鉄／実施例・特徴](<https://patents.google.com/patent/JP6815066B2/ja>)（直接本文：赤、黄、黒を用途に応じ単独又は複数で使用） | 範囲を限定 | 併用が常に必要とはしない。 |
| オオアザミ果実エキス | 部位 (S1→S1) | ミルクシスルの果実の抽出物 | [Plant name / Type / Used plant parts](<https://cosmileeurope.eu/inci/detail/14481/silybum-marianum-fruit-extract/>)（既取得の本文：Milk Thistleの果実の抽出物（記載の部位は果肉）） | 現行で支持 |  |
| オオアザミ果実エキス | 作用対象 (U1,S2→U1,S2) | 肌を整える配合目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/14481/silybum-marianum-fruit-extract/>)（既取得の本文：肌の状態を整える） | 現行で支持 |  |
| オオアザミ果実エキス | 部位 (S3→S3) | 同一植物の種子油とは別原料 | [Plant name / Type / Used plant parts](<https://cosmileeurope.eu/inci/detail/14481/silybum-marianum-fruit-extract/>)（既取得の本文：Milk Thistleの果実の抽出物（記載の部位は果肉））／[Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/14483/silybum-marianum-seed-oil/>)（直接本文：別の原料名の、種子からの油） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| オークエキス | 由来 (S1→S1) | オークのエキスという原料名称 | [PDF1頁 保湿成分／脚注1](<https://koseholdings.co.jp/ja/media/2018/08/20180816.pdf#page=1>)（既取得の本文：ヨーロッパナラ木エキスを含む5成分の保湿用複合物） | 現行で支持 |  |
| オークエキス | 部位 (S2→S2) | コーセー原料例はヨーロッパナラの木部 | [PDF1頁 保湿成分／脚注1](<https://koseholdings.co.jp/ja/media/2018/08/20180816.pdf#page=1>)（既取得の本文：ヨーロッパナラ木エキスを含む5成分の保湿用複合物） | 現行で支持 |  |
| オークエキス | 作用対象 (U1,S2→U1,S2) | メーカーの例は他成分と組み合わせて肌の保湿に使う | [PDF1頁 保湿成分／脚注1](<https://koseholdings.co.jp/ja/media/2018/08/20180816.pdf#page=1>)（既取得の本文：ヨーロッパナラ木エキスを含む5成分の保湿用複合物） | 範囲を限定 | 当該エキス単独の用途に一般化しない。 |
| オークエキス | 規格 (S3→) | 樹種や部位が個別規格により異なるという一般説明 | [PDF1頁 保湿成分／脚注1](<https://koseholdings.co.jp/ja/media/2018/08/20180816.pdf#page=1>)（既取得の本文：ヨーロッパナラ木エキスを含む5成分の保湿用複合物） | 削除 | 掲載資料から確認できるのはメーカー例の種と木部のみ。 |
| オクタステアリン酸ポリグリセリル-6 | 構造 (S1→S1) | ポリグリセリンの重合度が平均で6 | [Method of Manufacture](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：INCIの数値はグリセロール繰返し単位の平均） | 現行で支持 |  |
| オクタステアリン酸ポリグリセリル-6 | 構造 (S1→S1) | ステアリン酸との複数エステル | [Substance information](<https://cosmileeurope.eu/inci/detail/12264/polyglyceryl-6-octastearate/>)（既取得の本文：Octastearatesはステアリン酸の複数エステル） | 現行で支持 |  |
| オクタステアリン酸ポリグリセリル-6 | 作用対象 (U1,S2→U1,S2) | 製品中で水と油を混ぜる乳化目的 | [EMULSIFYING](<https://cosmileeurope.eu/inci/detail/12264/polyglyceryl-6-octastearate/>)（既取得の本文：異なる相の混合を助ける） | 現行で支持 |  |
| オクテニルコハク酸デンプンアルミニウム | 構造 (S1→S1) | 化学的に加工したデンプンのアルミニウム塩 | [Definition and Structure](<https://cir-reports.cir-safety.org/view-attachment/?id=afca1f11-8e74-ec11-8943-0022482f06a6#page=1>)（直接本文：オクテニルコハク酸加工デンプンのアルミニウム塩） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| オクテニルコハク酸デンプンアルミニウム | 作用対象 (U1,S2→U1,S2) | メーカー原料例で粉末が油分を吸着する | [製品説明 Dry-Flo Pure／用途](<https://www.nouryon.com/ja-jp/product/dry-flo-pure/>)（既取得の本文：粉末原料に、油分によるべたつきやテカリを抑える配合例）／[About／INCI／技術資料](<https://www.essentialingredients.com/Products/Detail/AN-DryFloPure-050-CT>)（既取得の本文：同じ原料について油の吸収と化粧品への応用を掲載） | 範囲を限定 | 剤型を問わず保証する機能ではないため見出しを限定。 |
| オクテニルコハク酸デンプンアルミニウム | 作用対象 (U1,S2→U1,S2) | メーカー原料例で粉状化粧品やメイク製品のべたつき・油っぽさを調整 | [製品説明 Dry-Flo Pure／用途](<https://www.nouryon.com/ja-jp/product/dry-flo-pure/>)（既取得の本文：粉末原料に、油分によるべたつきやテカリを抑える配合例）／[About／INCI／技術資料](<https://www.essentialingredients.com/Products/Detail/AN-DryFloPure-050-CT>)（既取得の本文：同じ原料について油の吸収と化粧品への応用を掲載） | 現行で支持 |  |
| オクラ果実エキス | 部位 (S1→S1) | オクラの果実の抽出物 | [オクラエキス：植物原料部位／主な機能](<https://www.ichimaru.co.jp/cosmetics/44>)（既取得の本文：果実部、保湿などの用途を掲載） | 現行で支持 |  |
| オクラ果実エキス | 作用対象 (U1,S2→U1,S2) | 肌を保湿する配合例 | [オクラエキス：植物原料部位／主な機能](<https://www.ichimaru.co.jp/cosmetics/44>)（既取得の本文：果実部、保湿などの用途を掲載） | 範囲を限定 | 単独のメーカー原料の根拠なので見出しにも限定。 |
| オドリコソウエキス | 分類 (S1→S1) | 原料植物はシソ科 | [Lamium album / Family](<https://powo.science.kew.org/taxon/448792-1>)（直接本文：シソ科 Lamium album）／[Name of the plant / Type](<https://cosmileeurope.eu/inci/detail/7940/lamium-album-extract/>)（既取得の本文：Lamium albumの抽出物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| オドリコソウエキス | 作用対象 (U1,S2→U1,S2) | 肌を引き締める収れん目的 | [ASTRINGENT](<https://cosmileeurope.eu/inci/detail/7940/lamium-album-extract/>)（既取得の本文：肌の引き締め） | 現行で支持 |  |
| オドリコソウエキス | 作用対象 (U1,S2→U1,S2) | 製品に香りを付ける | [FRAGRANCE](<https://cosmileeurope.eu/inci/detail/7940/lamium-album-extract/>)（既取得の本文：香り付け） | 現行で支持 |  |
| オノニスエキス | 分類 (S1→S1) | 例として扱うオノニスはマメ科 | [Ononis spinosa / Family](<https://powo.science.kew.org/taxon/332101-2>)（直接本文：オノニス・スピノサのマメ科分類）／[Used plant parts / ANTI-SEBUM](<https://cosmileeurope.eu/inci/detail/9877/ononis-spinosa-root-extract/>)（既取得の本文：オノニス・スピノサの根の抽出物、皮脂ケア用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| オノニスエキス | 部位 (S2→S2) | オノニス・スピノサの根のエキスの例 | [Used plant parts / ANTI-SEBUM](<https://cosmileeurope.eu/inci/detail/9877/ononis-spinosa-root-extract/>)（既取得の本文：オノニス・スピノサの根の抽出物、皮脂ケア用途） | 現行で支持 |  |
| オノニスエキス | 作用対象 (U1,S2→U1,S2) | オノニスの根エキスの皮脂ケア用途 | [Used plant parts / ANTI-SEBUM](<https://cosmileeurope.eu/inci/detail/9877/ononis-spinosa-root-extract/>)（既取得の本文：オノニス・スピノサの根の抽出物、皮脂ケア用途） | 範囲を限定 | 別種や別部位には見出しの用途を適用しない。 |
| オノニスエキス | 作用対象 (U1,S2→U1,S2) | 同じ根のエキスの整肌用途 | [Proper name / Non-medicinal role](<https://webprod.hc-sc.gc.ca/nhpid-bdipsn/ingredReq?id=17689>)（直接本文：Ononis spinosa root extract の skin-conditioning agent） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| オリーブ油脂肪酸ソルビタン | 構造 (S1→S1) | ソルビトール由来のソルビタンに脂肪酸が結びつく | [表1 PDF13頁 Sorbitan Olivate](<https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=13>)（既取得の本文：オリーブ油の脂肪酸とソルビトール由来の脱水物からなるモノエステル、乳化剤） | 現行で支持 |  |
| オリーブ油脂肪酸ソルビタン | 由来 (S1→S1) | 結びつく脂肪酸はオリーブ油由来 | [表1 PDF13頁 Sorbitan Olivate](<https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=13>)（既取得の本文：オリーブ油の脂肪酸とソルビトール由来の脱水物からなるモノエステル、乳化剤） | 現行で支持 |  |
| オリーブ油脂肪酸ソルビタン | 作用対象 (U1,S2→U1,S2) | 水と油の乳化を助ける | [表1 PDF13頁 Sorbitan Olivate](<https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=13>)（既取得の本文：オリーブ油の脂肪酸とソルビトール由来の脱水物からなるモノエステル、乳化剤） | 現行で支持 |  |
| オリーブ葉エキス | 部位 (S1→S1) | オリーブ葉の抽出物 | [Plant Type／Used plant parts](<https://cosmileeurope.eu/inci/detail/9694/olea-europaea-leaf-extract/>)（既取得の本文：オリーブ葉の抽出物） | 現行で支持 |  |
| オリーブ葉エキス | 作用対象 (U1,S2→U1,S2) | 肌の状態を整える用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/9694/olea-europaea-leaf-extract/>)（既取得の本文：肌の状態を保つ） | 現行で支持 |  |
| オリーブ葉エキス | 作用対象 (S2→S2) | 化粧品自体に香りを付ける用途 | [FRAGRANCE](<https://cosmileeurope.eu/inci/detail/9694/olea-europaea-leaf-extract/>)（既取得の本文：製品への着香） | 範囲を限定 | 香りを付ける目的と明示。 |
| オリーブ葉エキス | 部位 (S3→S3) | 果実から得るオリーブ油と使用部位が異なる | [Plant Type／Used plant parts](<https://cosmileeurope.eu/inci/detail/9694/olea-europaea-leaf-extract/>)（既取得の本文：オリーブ葉の抽出物）／[Plant Type／Used plant parts](<https://cosmileeurope.eu/inci/detail/9687/olea-europaea-fruit-oil/>)（直接本文：別原料であるオリーブ果実由来の油） | 追加出典で支持 | 部位は裏付けられるが製法を断定しない。 |
| オリゴペプチド-24 | 構造 (S1→S1) | 13個のアミノ酸がつながった合成ペプチド | [기원 및 정의（由来と定義）](<https://kcia.or.kr/cid/search/ingd_view.php?no=2298>)（直接本文：13アミノ酸残基からなる合成ペプチド） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| オリゴペプチド-24 | 作用対象 (U1,S2→U1,S2) | 肌の整肌目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/9805/oligopeptide-24/>)（既取得の本文：肌へのコンディショニング） | 現行で支持 |  |
| オリゴペプチド-24 | 定義 (S3→S3) | 24は識別番号で残基数とは違う | [기원 및 정의（由来と定義）](<https://kcia.or.kr/cid/search/ingd_view.php?no=2298>)（直接本文：13アミノ酸残基からなる合成ペプチド）／[PDF28頁 61b](<https://www.personalcarecouncil.org/wp-content/uploads/2023/03/INCI-Nomenclature-Conventions-and-Reference-Information-2023.pdf#page=28>)（直接本文：合成オリゴペプチドの番号は任意の識別番号） | 追加出典で支持 | 識別と組成の根拠を分け、広い「働き」までは注記しない。 |
| オリザノール | 由来 (S1→S1) | 米ぬか・米胚芽油の成分 | [PDF3頁 γ-oryzanolと米ぬか・米胚芽](<https://oryza.co.jp/wp-content/uploads/2024/11/5ccd4824cb2a4233caa05eded86a2592.pdf#page=3>)（直接本文：米ぬか・胚芽に含まれ、フェルラ酸とステロール・トリテルペンアルコールのエステルの混合物）／[原料規格書冒頭 製品定義](<https://oryza.co.jp/wp-content/uploads/2024/04/438ce75a35fafeb7f3790561bd4f50ba.pdf>)（既取得の本文：米ぬか又は胚芽油から得る規格例。フェルラ酸のエステル類を含有） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| オリザノール | 構造 (S1→S1) | 植物ステロールなどとフェルラ酸のエステルの混合物 | [PDF3頁 γ-oryzanolと米ぬか・米胚芽](<https://oryza.co.jp/wp-content/uploads/2024/11/5ccd4824cb2a4233caa05eded86a2592.pdf#page=3>)（直接本文：米ぬか・胚芽に含まれ、フェルラ酸とステロール・トリテルペンアルコールのエステルの混合物）／[原料規格書冒頭 製品定義](<https://oryza.co.jp/wp-content/uploads/2024/04/438ce75a35fafeb7f3790561bd4f50ba.pdf>)（既取得の本文：米ぬか又は胚芽油から得る規格例。フェルラ酸のエステル類を含有） | 現行で支持 |  |
| オリザノール | 性状 (S1→) | 脂溶性の一般化 | [原料規格書冒頭 製品定義](<https://oryza.co.jp/wp-content/uploads/2024/04/438ce75a35fafeb7f3790561bd4f50ba.pdf>)（既取得の本文：米ぬか又は胚芽油から得る規格例。フェルラ酸のエステル類を含有） | 削除 | 掲載した原料規格は測定用溶媒の情報が中心で、化粧品の油分全般への溶解は示さない。 |
| オリザノール | 作用対象 (U1,S2→U1,S2) | 化粧品で肌を整える | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/9980/oryzanol/>)（既取得の本文：肌を整える用途） | 現行で支持 |  |
| オレアノール酸 | 構造 (S1→S1) | 炭素の骨格が5環のトリテルペン | [Definition](<https://www.ebi.ac.uk/chebi/CHEBI:37659>)（既取得の本文：pentacyclic triterpenoid） | 現行で支持 |  |
| オレアノール酸 | 作用対象 (U1,S2→U1,S2) | 肌の状態を整える用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/9720/oleanolic-acid/>)（既取得の本文：肌のコンディショニング） | 現行で支持 |  |
| オレイン酸(トリエチレングリコール/プロピレングリコール) | 注記 (S1→S1) | 商品原文の成分欄にある表示 | [ドルックス レーデボーの全成分欄](<https://www.shiseido.co.jp/sw/onlinestore/products/050601.html?sweb_shohin_cd=4901872241248>)（商品原文：商品照合で当該成分を確認） | 現行で支持 |  |
| オレイン酸(トリエチレングリコール/プロピレングリコール) | 用途 (U1,S2,N2→U1,S2,N2) | 同じ混合原料そのものを配合する目的 | [PDF20頁 連番466／509027 本質](<https://www.jcia.org/user/common/download/business/ingredients/qdlnl.pdf#page=20>)（既取得の本文：グリコール2種とオレイン酸からなるモノエステル・ジエステル等の混合原料の定義） | 判断保留 | 当該規格には用途の記載なし、構成成分単体や別のエステルの用途は代用不可。 |
| オレイン酸(トリエチレングリコール/プロピレングリコール) | 規格 (N1→N1) | 規格資料は原料の成分の裏付けで用途の根拠ではない | [PDF20頁 連番466／509027 本質](<https://www.jcia.org/user/common/download/business/ingredients/qdlnl.pdf#page=20>)（既取得の本文：グリコール2種とオレイン酸からなるモノエステル・ジエステル等の混合原料の定義） | 記録上の注意 | 現行の限定を維持。 |
| オレイン酸エチル | 構造 (S1→S1) | オレイン酸とエタノールのエステル | [Substance information／EMOLLIENT](<https://cosmileeurope.eu/inci/detail/5400/ethyl-oleate/>)（直接本文：オレイン酸のエチルエステル、皮膚のエモリエント用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| オレイン酸エチル | 性状 (S1→S1) | 液状の油性成分 | [Crodamol EO Product details / Physical form](<https://www.crodabeauty.com/en-gb/products/product/507-crodamol_1_eo>)（直接本文：同じINCIの液状原料、溶剤としての利用を記載） | 現行で支持 |  |
| オレイン酸エチル | 作用対象 (U1,S2→U1,S2) | 肌をやわらかく保つ用途 | [Substance information／EMOLLIENT](<https://cosmileeurope.eu/inci/detail/5400/ethyl-oleate/>)（直接本文：オレイン酸のエチルエステル、皮膚のエモリエント用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| オレイン酸エチル | 作用対象 (U1,S2→U1,S2) | 製品中の他成分を溶かすメーカー原料の例 | [Crodamol EO Product details / Physical form](<https://www.crodabeauty.com/en-gb/products/product/507-crodamol_1_eo>)（直接本文：同じINCIの液状原料、溶剤としての利用を記載） | 範囲を限定 | 見出し、本文ともメーカーで確認した範囲に限定。 |
| オレイン酸オレイル | 構造 (S1→S1) | オレイン酸とオレイルアルコールのエステル | [表5 PDF50頁 Oleyl Oleate](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：オレイルアルコールとオレイン酸のエステル、皮膚エモリエント） | 範囲を限定 | 同資料の成分行で検証できる構造に整理。 |
| オレイン酸オレイル | 作用対象 (U1,S2→U1,S2) | 皮膚をやわらかく・なめらかに整える用途 | [表5 PDF50頁 Oleyl Oleate](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：オレイルアルコールとオレイン酸のエステル、皮膚エモリエント） | 現行で支持 |  |
| オレイン酸グリセリル | 構造 (S1→S1) | グリセリンにオレイン酸1つのエステル | [表2 Glyceryl Oleate](<https://cir-safety.org/sites/default/files/glyest122015FAR.pdf>)（既取得の本文：グリセリンとオレイン酸のモノエステル、乳化・エモリエント） | 現行で支持 |  |
| オレイン酸グリセリル | 作用対象 (U1,S2→U1,S2) | 化粧品の水と油を乳化 | [表2 Glyceryl Oleate](<https://cir-safety.org/sites/default/files/glyest122015FAR.pdf>)（既取得の本文：グリセリンとオレイン酸のモノエステル、乳化・エモリエント） | 現行で支持 |  |
| オレイン酸グリセリル | 作用対象 (U1,S2→U1,S2) | 皮膚の感触をなめらかに整える | [表2 Glyceryl Oleate](<https://cir-safety.org/sites/default/files/glyest122015FAR.pdf>)（既取得の本文：グリセリンとオレイン酸のモノエステル、乳化・エモリエント） | 現行で支持 |  |
| オレイン酸グリセリル | 規格 (N1→N1) | 自己乳化型は界面活性剤を含む別の原料規格 | [Substance information](<https://cosmileeurope.eu/inci/detail/6038/glyceryl-oleate-se/>)（直接本文：自己乳化型はステアリン酸塩ではなくオレイン酸塩（Na／K）を含む） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| オレイン酸コレステリル | 構造 (S1→S1) | コレステロールとオレイン酸の油性エステル | [コレステリルオレート (M) 製品欄](<https://nationalmimatsu.co.jp/product-details-ester5.html>)（既取得の本文：同一INCIの原料が抱水性、皮膚・毛髪へのエモリエントを記載。別の混合品ではない）／[Substance information](<https://cosmileeurope.eu/inci/detail/3131/cholesteryl-oleate/>)（直接本文：コレステロールとオレイン酸のエステル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| オレイン酸コレステリル | 性状 (S2→S2) | 水を保持する油性原料の例 | [コレステリルオレート (M) 製品欄](<https://nationalmimatsu.co.jp/product-details-ester5.html>)（既取得の本文：同一INCIの原料が抱水性、皮膚・毛髪へのエモリエントを記載。別の混合品ではない） | 現行で支持 |  |
| オレイン酸コレステリル | 作用対象 (U1,S2→U1,S2) | 肌や毛髪の感触調整に用いるメーカー原料例 | [コレステリルオレート (M) 製品欄](<https://nationalmimatsu.co.jp/product-details-ester5.html>)（既取得の本文：同一INCIの原料が抱水性、皮膚・毛髪へのエモリエントを記載。別の混合品ではない） | 範囲を限定 | 水を抱く性質のある油性原料の見出しをメーカー例に限定。 |
| オレイン酸デシル | 構造 (S1→S1) | オレイン酸とデシルアルコールの油性エステル | [表5 PDF45頁 Decyl Oleate／表7 同原料](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：デシルアルコールとオレイン酸のエステル、皮膚のエモリエント、淡黄色液体で水に不溶） | 現行で支持 |  |
| オレイン酸デシル | 作用対象 (U1,S2→U1,S2) | 肌表面の感触をなめらかにする油分として使う | [表5 PDF45頁 Decyl Oleate／表7 同原料](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：デシルアルコールとオレイン酸のエステル、皮膚のエモリエント、淡黄色液体で水に不溶） | 範囲を限定 | 確認した配合目的に限り、説明には剤型を指定しない。 |
| オレイン酸フィトステリル | 構造 (S1→S1) | 植物ステロールとオレイン酸の油性エステル | [PDF825頁 オレイン酸フィトステリルの定義](<https://www.pmda.go.jp/files/000240227.pdf#page=825>)（既取得の本文：植物性ステロールとオレイン酸のエステル。ワックス様の性状） | 現行で支持 |  |
| オレイン酸フィトステリル | 作用対象 (U1,S2→U1,S2) | 油分を補い肌表面の感触を整えるエモリエント | [成分の解説／エモリエント用途](<https://feelherb.s-herb.com/component_dictionary/c10050/>)（既取得の本文：該当名を肌のうるおいを保ちやわらかくする油剤として説明） | 現行で支持 |  |
| オレイン酸ポリオキシエチレン(6)ソルビタン | 構造 (S1→S1) | ソルビタンをベースにオレイン酸とポリオキシエチレン鎖を含む | [Substance information: PEG, Sorbitan, Oleate](<https://cosmileeurope.eu/inci/detail/10975/peg-6-sorbitan-oleate/>)（既取得の本文：ソルビタン、オレイン酸、平均6単位のポリオキシエチレン鎖の組成） | 範囲を限定 | 組成の記載までとし、分子内の個々の部分の親水性・親油性は本項の根拠が示す範囲外とした。 |
| オレイン酸ポリオキシエチレン(6)ソルビタン | 構造 (S2→S2) | 6は平均繰り返し単位数 | [Substance information: PEG, Sorbitan, Oleate](<https://cosmileeurope.eu/inci/detail/10975/peg-6-sorbitan-oleate/>)（既取得の本文：ソルビタン、オレイン酸、平均6単位のポリオキシエチレン鎖の組成） | 現行で支持 |  |
| オレイン酸ポリオキシエチレン(6)ソルビタン | 作用対象 (U1,S3→U1,S3) | 乳化として製品の水と油を混合・保持する | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/10975/peg-6-sorbitan-oleate/>)（既取得の本文：水と油の分散・乳化） | 現行で支持 |  |
| オレフィン(C14-16)スルホン酸ナトリウム | 構造 (S1→S1) | 炭素数14～16の鎖を持つスルホン酸Na塩の混合物 | [収録された1998年公刊最終報告冒頭と Uses節（PDF17・20頁）](<https://www.cir-safety.org/sites/default/files/_olefin_sulfonates.pdf#page=17>)（直接本文：C14–16成分は長鎖スルホン酸Na塩の混合、洗顔料・シャンプーなどの利用例） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| オレフィン(C14-16)スルホン酸ナトリウム | 作用対象 (U1,S1,S2→U1,S1,S2) | 肌・毛髪の洗浄と起泡 | [CLEANSING / FOAMING / Background information](<https://cosmileeurope.eu/inci/detail/14614/sodium-c14-16-olefin-sulfonate/>)（既取得の本文：洗浄・起泡、界面活性剤が油性の汚れを洗い落とす説明） | 現行で支持 |  |
| オレフィン(C14-16)スルホン酸ナトリウム | 限定 (S2→S2) | 洗顔料・シャンプーへの配合例 | [収録された1998年公刊最終報告冒頭と Uses節（PDF17・20頁）](<https://www.cir-safety.org/sites/default/files/_olefin_sulfonates.pdf#page=17>)（直接本文：C14–16成分は長鎖スルホン酸Na塩の混合、洗顔料・シャンプーなどの利用例） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| オレフィン(C14-16)スルホン酸ナトリウム | 作用対象 (S2→S2) | 油汚れを水となじませて落とすのを助ける | [CLEANSING / FOAMING / Background information](<https://cosmileeurope.eu/inci/detail/14614/sodium-c14-16-olefin-sulfonate/>)（既取得の本文：洗浄・起泡、界面活性剤が油性の汚れを洗い落とす説明） | 現行で支持 |  |
| オレンジラフィー油 | 由来 (S1→S1) | オレンジラフィーという魚から得られる油 | [外原規 PDF874頁 オレンジラフィー油 定義／性状](<https://www.mhlw.go.jp/content/000839905.pdf#page=874>)（既取得の本文：オレンジラフィー由来、長鎖脂肪酸とアルコールのロウエステル、淡色の液体） | 範囲を限定 | 外原規の定義であると本文に明記。 |
| オレンジラフィー油 | 性状 (S1→S1) | 液状の油 | [外原規 PDF874頁 オレンジラフィー油 定義／性状](<https://www.mhlw.go.jp/content/000839905.pdf#page=874>)（既取得の本文：オレンジラフィー由来、長鎖脂肪酸とアルコールのロウエステル、淡色の液体） | 現行で支持 |  |
| オレンジラフィー油 | 構造 (S2→S1) | 長鎖脂肪酸とアルコールが結びついたロウエステルの混合物 | [外原規 PDF874頁 オレンジラフィー油 定義／性状](<https://www.mhlw.go.jp/content/000839905.pdf#page=874>)（既取得の本文：オレンジラフィー由来、長鎖脂肪酸とアルコールのロウエステル、淡色の液体） | 現行で支持 |  |
| オレンジラフィー油 | 作用対象 (U1,S2→U1,S2) | 肌を柔らかく保つメーカー配合例 | [オレンジラフィー油／エモリエント剤行](<https://www.fancl.co.jp/item/Seibun?category=01&item_id=3793-11>)（既取得の本文：メーカーのエモリエント配合例） | 範囲を限定 | メーカー1社の資料を一般配合の根拠にはせず見出しも限定。 |
| オレンジラフィー油 | 由来 (S3→S3) | 柑橘果皮の精油とは別原料 | [外原規 PDF874頁 オレンジラフィー油 定義／性状](<https://www.mhlw.go.jp/content/000839905.pdf#page=874>)（既取得の本文：オレンジラフィー由来、長鎖脂肪酸とアルコールのロウエステル、淡色の液体）／[Introduction / sweet orange ingredient](<https://journals.sagepub.com/doi/full/10.1177/1091581819862504>)（直接本文：オレンジ果皮油は植物 Citrus sinensis の果皮由来） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| オレンジ果実エキス | 部位 (S1→S1) | オレンジ果実の抽出物 | [Plant name / Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/20349/citrus-sinensis-fruit-extract/>)（既取得の本文：オレンジの果実抽出物） | 現行で支持 |  |
| オレンジ果実エキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/20349/citrus-sinensis-fruit-extract/>)（既取得の本文：肌のコンディショニング） | 現行で支持 |  |
| オレンジ果実エキス | 作用対象 (U1,S2→U1,S2) | 配合成分の酸化と劣化を抑える用途 | [ANTIOXIDANT](<https://cosmileeurope.eu/inci/detail/20349/citrus-sinensis-fruit-extract/>)（既取得の本文：化粧品に含まれる配合成分の酸化劣化） | 現行で支持 |  |
| オレンジ果実エキス | 部位 (S3→S3) | 果皮から得られる精油は別の原料 | [Plant name / Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/20349/citrus-sinensis-fruit-extract/>)（既取得の本文：オレンジの果実抽出物）／[Introduction / sweet orange ingredient](<https://journals.sagepub.com/doi/full/10.1177/1091581819862504>)（直接本文：別の原料としてスイートオレンジの果皮油） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| オレンジ果皮油 | 由来 (S1→S1) | スイートオレンジの果皮から得る精油 | [Introduction／Chemistry／Method of Manufacture](<https://journals.sagepub.com/doi/full/10.1177/1091581819862504>)（直接本文：Citrus sinensisの果皮から得る精油と分類） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| オレンジ果皮油 | 作用対象 (U1,S2→U1,S2) | 製品に柑橘の香りを付ける | [Introduction／Chemistry／Method of Manufacture](<https://journals.sagepub.com/doi/full/10.1177/1091581819862504>)（直接本文：Citrus sinensisの果皮から得る精油と分類）／[Used plant parts / FRAGRANCE](<https://cosmileeurope.eu/inci/detail/21738/citrus-aurantium-dulcis-peel-oil/>)（既取得の本文：果皮、製品又は皮膚の着香目的） | 現行で支持 |  |
| オレンジ果皮油 | 部位 (S3→S3) | 果実エキスとは部位と原料の形が異なる | [Introduction／Chemistry／Method of Manufacture](<https://journals.sagepub.com/doi/full/10.1177/1091581819862504>)（直接本文：Citrus sinensisの果皮から得る精油と分類）／[Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/20349/citrus-sinensis-fruit-extract/>)（直接本文：果実の抽出物） | 追加出典で支持 | 原料を特定できない別の種子油との一般比較から直接照合できる比較に変更。 |
| オレンジ果皮油 | 注記 (N1→N1) | 登録商品でオレンジ油という表示例がある | [ウエルシアの製品「全成分」欄](<https://www.e-welcia.com/product/162104>)（商品原文：当該商品の表示はオレンジ油） | 現行で支持 |  |
| オレンジ果皮油 | 部位 (N2→S1) | 果皮由来の油 | [Introduction／Chemistry／Method of Manufacture](<https://journals.sagepub.com/doi/full/10.1177/1091581819862504>)（直接本文：Citrus sinensisの果皮から得る精油と分類）／[Used plant parts / FRAGRANCE](<https://cosmileeurope.eu/inci/detail/21738/citrus-aurantium-dulcis-peel-oil/>)（既取得の本文：果皮、製品又は皮膚の着香目的） | 範囲を限定 | 同じ説明が本文にあるため注記に重複させない。 |
| オレンジ果皮油 | 限定 (N2→) | 香りの強さと配合量・処方の関係 | [Used plant parts / FRAGRANCE](<https://cosmileeurope.eu/inci/detail/21738/citrus-aurantium-dulcis-peel-oil/>)（既取得の本文：果皮、製品又は皮膚の着香目的） | 削除 | 原料個別の資料は製品でどの程度香るかを検証していない。表示名の注記は保持。 |
| カシア樹皮エキス | 分類 (S1→S1) | カシア（チャイニーズシナモン）のエキス | [Name / Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/3341/cinnamomum-cassia-bark-extract/>)（既取得の本文：チャイニーズシナモン、樹皮の溶媒抽出物） | 現行で支持 |  |
| カシア樹皮エキス | 部位 (S1→S1) | カシアの樹皮の抽出物 | [Name / Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/3341/cinnamomum-cassia-bark-extract/>)（既取得の本文：チャイニーズシナモン、樹皮の溶媒抽出物） | 現行で支持 |  |
| カシア樹皮エキス | 作用対象 (U1,S2→U1,S2) | 製品等に香りをつける用途 | [FRAGRANCE](<https://cosmileeurope.eu/inci/detail/3341/cinnamomum-cassia-bark-extract/>)（既取得の本文：着香目的） | 現行で支持 |  |
| カシア樹皮エキス | 限定 (S3→S3) | 同じ樹皮でも精油とは別原料 | [Name / Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/3341/cinnamomum-cassia-bark-extract/>)（既取得の本文：チャイニーズシナモン、樹皮の溶媒抽出物）／[Plant name / Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/17237/cinnamomum-cassia-bark-oil/>)（直接本文：同じ樹皮の精油は別の名称・原料） | 追加出典で支持 | 詳細な成分組成差は載せず、確認できる原料種別の区別を保持。 |
| 加水分解イネ葉エキス | 部位 (S1→S1) | イネ葉が出発原料 | [由来・定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=7714>)（直接本文：イネ葉の抽出物を加水分解） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 加水分解イネ葉エキス | 製法 (S1→S1) | 葉の抽出物を加水分解した原料 | [由来・定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=7714>)（直接本文：イネ葉の抽出物を加水分解） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 加水分解イネ葉エキス | 作用対象 (U1,S2→U1,S2) | 肌の保湿を目的とする複数原料の組み合わせの一部 | [Point1 コラゲサポートCPX、注記 保湿成分](<https://prtimes.jp/main/html/rd/p/000000030.000049980.html>)（既取得の本文：加水分解イネ葉エキスなどを含む組み合わせが保湿成分） | 現行で支持 |  |
| 加水分解イネ葉エキス | 部位 (S3→S3) | 米や米ぬかのエキスと使用部位が異なる | [由来・定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=7714>)（直接本文：イネ葉の抽出物を加水分解）／[由来・定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=4771>)（直接本文：米の抽出物を加水分解）／[由来・定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=4769>)（直接本文：米ぬかの抽出物を加水分解） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 加水分解キシラン | 由来 (S1→S1) | 植物の細胞壁に含まれる多糖類がキシラン | [Introduction／Results](<https://pmc.ncbi.nlm.nih.gov/articles/PMC4528235/>)（直接本文：植物細胞壁に含まれるキシラン多糖の確認と構造） | 追加出典で支持 | 既存の概要に加えて閲覧可能な原著の本文を示す。 |
| 加水分解キシラン | 製法 (S1→S1) | キシランを水との反応で分解する | [Substance information](<https://cosmileeurope.eu/inci/detail/7041/hydrolyzed-xylan/>)（既取得の本文：hydrolysateと加水分解の定義） | 現行で支持 |  |
| 加水分解キシラン | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ配合目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/7041/hydrolyzed-xylan/>)（既取得の本文：皮膚へのコンディショニング） | 現行で支持 |  |
| 加水分解クチナシエキス | 製法 (S1→S1) | クチナシエキスを加水分解した成分 | [Type of preparation / ANTIOXIDANT](<https://cosmileeurope.eu/inci/detail/6861/hydrolyzed-gardenia-florida-extract/>)（既取得の本文：クチナシの加水分解された抽出物、配合成分の酸化劣化を防ぐ） | 現行で支持 |  |
| 加水分解クチナシエキス | 作用対象 (U1,S2→U1,S2) | 化粧品に配合される成分の酸化を抑える | [Type of preparation / ANTIOXIDANT](<https://cosmileeurope.eu/inci/detail/6861/hydrolyzed-gardenia-florida-extract/>)（既取得の本文：クチナシの加水分解された抽出物、配合成分の酸化劣化を防ぐ） | 現行で支持 |  |
| 加水分解クチナシエキス | 規格 (S3→S3) | 食品添加物クチナシ黄色素とは用途と規格として区別 | [Type of preparation / ANTIOXIDANT](<https://cosmileeurope.eu/inci/detail/6861/hydrolyzed-gardenia-florida-extract/>)（既取得の本文：クチナシの加水分解された抽出物、配合成分の酸化劣化を防ぐ）／[PDF318頁 食品添加物クチナシ黄色素の定義・成分](<https://www.caa.go.jp/policies/policy/standards_evaluation/food_additives/official_documents_002/assets/001208483.pdf#page=318>)（直接本文：食品添加物として規定するクチナシ果実由来の黄色素） | 追加出典で支持 | 製法が常に異なるという含意を避け、非加水分解品一般との曖昧な比較を具体化。 |
| 加水分解コーンスターチ | 製法 (S1→S1) | トウモロコシのデンプンを加水分解 | [原料・定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=4781>)（直接本文：トウモロコシデンプンの加水分解） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 加水分解コーンスターチ | 作用対象 (U1,S2→U1,S2) | 製品の水分を保持する | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/6835/hydrolyzed-corn-starch/>)（既取得の本文：化粧品そのものの保水） | 現行で支持 |  |
| 加水分解コーンスターチ | 作用対象 (U1,S2→U1,S2) | 製品の粘度・とろみを調節する | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/6835/hydrolyzed-corn-starch/>)（既取得の本文：化粧品の粘度の増減） | 現行で支持 |  |
| 加水分解コーンスターチ | 作用対象 (U1,S2→U1,S2) | 粉状製品をまとめる | [BINDING](<https://cosmileeurope.eu/inci/detail/6835/hydrolyzed-corn-starch/>)（既取得の本文：粉状製品の結合） | 現行で支持 |  |
| 加水分解コメエキス | 由来 (S1→S1) | 米の抽出物が出発原料 | [由来・定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=4771>)（直接本文：米の抽出物を加水分解する）／[Substance information](<https://cosmileeurope.eu/inci/detail/6962/hydrolyzed-rice-extract/>)（既取得の本文：米由来の抽出物、加水分解は水と反応して分解すること） | 追加出典で支持 | 米以外まで含みうる「など」を外す。 |
| 加水分解コメエキス | 製法 (S1→S1) | 水との反応で分解する加水分解を行う | [由来・定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=4771>)（直接本文：米の抽出物を加水分解する）／[Substance information](<https://cosmileeurope.eu/inci/detail/6962/hydrolyzed-rice-extract/>)（既取得の本文：米由来の抽出物、加水分解は水と反応して分解すること） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 加水分解コメエキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/6962/hydrolyzed-rice-extract/>)（既取得の本文：皮膚のコンディショニング） | 現行で支持 |  |
| 加水分解コメエキス | 作用対象 (U1,S2→U1,S2) | 髪の感触を整える用途 | [HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/6962/hydrolyzed-rice-extract/>)（既取得の本文：髪の手触りやくし通りを整える） | 現行で支持 |  |
| 加水分解シロバナルーピンタンパク | 由来 (S1→S1) | シロバナルーピンのタンパク質を用いる | [Proper name / Source material](<https://webprod.hc-sc.gc.ca/nhpid-bdipsn/ingredReq?id=17182>)（直接本文：Lupinus albus の種子とタンパク質加水分解物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 加水分解シロバナルーピンタンパク | 製法 (S1→S1) | タンパク質を細かく分解する | [Substance information「Hydrolyzed」「Protein」](<https://cosmileeurope.eu/inci/detail/6897/hydrolyzed-lupine-protein/>)（既取得の本文：タンパク質および加水分解物の定義） | 現行で支持 |  |
| 加水分解シロバナルーピンタンパク | 作用対象 (U1,S2→U1,S2) | 肌の整肌 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/6897/hydrolyzed-lupine-protein/>)（既取得の本文：肌のコンディショニング） | 現行で支持 |  |
| 加水分解シロバナルーピンタンパク | 作用対象 (U1,S2→U1,S2) | 髪の手触り調整 | [HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/6897/hydrolyzed-lupine-protein/>)（既取得の本文：毛髪の感触を整える） | 現行で支持 |  |
| 加水分解酵母 | 製法 (S1→S1) | 酵母の成分を加水分解 | [Substance information](<https://cosmileeurope.eu/inci/detail/7042/hydrolyzed-yeast/>)（既取得の本文：酵母由来の成分と加水分解） | 現行で支持 |  |
| 加水分解酵母 | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/7042/hydrolyzed-yeast/>)（既取得の本文：皮膚のコンディショニング） | 現行で支持 |  |
| 加水分解酵母 | 作用対象 (U1,S2→U1,S2) | 髪の手触りを整える用途 | [HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/7042/hydrolyzed-yeast/>)（既取得の本文：毛髪の手触り・くし通りを整える） | 現行で支持 |  |
| 加水分解酵母 | 規格 (S3→S3) | 酵母エキスを先に取り出し加水分解した別原料と表示名が異なる | [Substance information](<https://cosmileeurope.eu/inci/detail/7042/hydrolyzed-yeast/>)（既取得の本文：酵母由来の成分と加水分解）／[名称／Substance information](<https://cosmileeurope.eu/inci/detail/7043/hydrolyzed-yeast-extract/>)（既取得の本文：酵母の抽出物の加水分解には名称上 Extract が付く） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 加水分解酵母エキス | 製法 (S1→S1) | 酵母エキスを加水分解した製品 | [由来・定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=4820>)（直接本文：先に得る酵母抽出物を加水分解した原料） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 加水分解酵母エキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/7043/hydrolyzed-yeast-extract/>)（既取得の本文：皮膚コンディショニング） | 現行で支持 |  |
| 加水分解酵母エキス | 限定 (S2→S2) | 名称は生きた酵母そのものを指さない | [由来・定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=4820>)（直接本文：先に得る酵母抽出物を加水分解した原料） | 追加出典で支持 | 原料の菌数保証ではなく名称の定義として確認。 |
| 加水分解卵殻膜 | 部位 (S1→S1) | 原料の膜は卵の殻の内側にある | [PDF4頁 卵殻膜の説明と脚注2](<https://www.almado.jp/news/pdf/250822_pr_almado_ODEMODE_skinvveilfoundation_newproduct.pdf#page=4>)（既取得の本文：卵殻内側の薄い膜、メーカーは加水分解卵殻膜を保湿成分として配合） | 現行で支持 |  |
| 加水分解卵殻膜 | 製法 (S1→S1) | 卵殻膜を加水分解する | [Emlastic 商品仕様](<https://www.kewpie.co.jp/finechemical/egg/em-p.html>)（直接本文：卵殻膜を加水分解した化粧品用原料） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 加水分解卵殻膜 | 作用対象 (U1,S2→U1,S2) | 肌を保湿するための配合例 | [PDF4頁 卵殻膜の説明と脚注2](<https://www.almado.jp/news/pdf/250822_pr_almado_ODEMODE_skinvveilfoundation_newproduct.pdf#page=4>)（既取得の本文：卵殻内側の薄い膜、メーカーは加水分解卵殻膜を保湿成分として配合） | 範囲を限定 | メーカー例に限定。卵殻自体の粉という根拠を持たない別原料の説明はせず、膜の説明にまとめる。 |
| 加水分解卵殻膜 | 部位 (S2→S1) | 卵殻そのものではなく内側の膜を使う | [PDF4頁 卵殻膜の説明と脚注2](<https://www.almado.jp/news/pdf/250822_pr_almado_ODEMODE_skinvveilfoundation_newproduct.pdf#page=4>)（既取得の本文：卵殻内側の薄い膜、メーカーは加水分解卵殻膜を保湿成分として配合）／[Emlastic 商品仕様](<https://www.kewpie.co.jp/finechemical/egg/em-p.html>)（直接本文：卵殻膜を加水分解した化粧品用原料） | 範囲を限定 | 比較は具体的な原料の部位で示す。 |
| カフェイン | 由来 (S1→S1) | コーヒー豆や茶に含まれる化合物 | [カフェインとは何か／豆と葉の例](<https://www.efsa.europa.eu/en/corporate/pub/efsaexplainscaffeine150527>)（直接本文：コーヒーの豆・茶の葉などに含まれる化合物。資料は食べ物の評価） | 追加出典で支持 | 個別是正で追加済み。今回、独立の由来主張として再照合。 |
| カフェイン | 作用対象 (U1,S2→U1,S2) | 整肌を目的とする化粧品の配合 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/2351/caffeine/>)（既取得の本文：化粧品で肌の状態を整える） | 現行で支持 |  |
| カフェイン | 限定 (S3→S3) | 摂取の資料から外用効果は判断しない | [カフェインとは何か／豆と葉の例](<https://www.efsa.europa.eu/en/corporate/pub/efsaexplainscaffeine150527>)（直接本文：コーヒーの豆・茶の葉などに含まれる化合物。資料は食べ物の評価）／[SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/2351/caffeine/>)（既取得の本文：化粧品で肌の状態を整える） | 記録上の注意 | 対象と経路が異なることを示す留保であり、外用効果の有無の断定ではない。 |
| カプリルヒドロキサム酸 | 構造 (S1→S1) | カプリル酸に対応するヒドロキサム酸 | [PDF10頁 Chemical identity／Structure](<https://cdnservices.industrialchemicals.gov.au/statements/EVA00022%20-%20Evaluation%20Statement%20-%2022%20December%202022.pdf#page=10>)（既取得の本文：同一物質はN-hydroxyoctanamide、カプリル酸に化学構造が対応） | 追加出典で支持 | 個別是正で追加済み。出発原料や製造法の主張とは同一視しない。 |
| カプリルヒドロキサム酸 | 作用対象 (U1,S2→U1,S2) | 製品の安定性や見た目に影響しうる金属イオンを捕まえるキレート | [CHELATING](<https://cosmileeurope.eu/inci/detail/2579/caprylhydroxamic-acid/>)（既取得の本文：化粧品の見た目や安定性に影響しうる金属イオンを捕捉） | 範囲を限定 | 個別是正後の製品対象の記載が用途欄と一致することを再照合。 |
| カプリル酸グリセリル | 構造 (S1→S1) | 炭素数8のカプリル酸がグリセリンと1つ結合 | [表2 Glyceryl Caprylate 定義／構造式／機能](<https://cir-safety.org/sites/default/files/glyest122015FAR.pdf>)（既取得の本文：グリセリンにカプリル酸が1つ結合。構造式の脂肪酸部分は8炭素。乳化およびエモリエント用途） | 現行で支持 |  |
| カプリル酸グリセリル | 作用対象 (U1,S2→U1,S2) | 化粧品の水と油の乳化 | [表2 Glyceryl Caprylate 定義／構造式／機能](<https://cir-safety.org/sites/default/files/glyest122015FAR.pdf>)（既取得の本文：グリセリンにカプリル酸が1つ結合。構造式の脂肪酸部分は8炭素。乳化およびエモリエント用途） | 現行で支持 |  |
| カプリル酸グリセリル | 作用対象 (U1,S2→U1,S2) | 塗布した肌を柔らかくなめらかな感触にする | [表2 Glyceryl Caprylate 定義／構造式／機能](<https://cir-safety.org/sites/default/files/glyest122015FAR.pdf>)（既取得の本文：グリセリンにカプリル酸が1つ結合。構造式の脂肪酸部分は8炭素。乳化およびエモリエント用途） | 現行で支持 |  |
| カプロオイルスフィンゴシン | 構造 (S1→S1) | スフィンゴシンはこの脂質の骨格で、脂肪酸カプロン酸由来部分と結合 | [表1 Caprooyl Sphingosine／Caprooyl Phytosphingosine](<https://journals.sagepub.com/doi/full/10.1177/1091581820958692>)（直接本文：カプロン酸に対応する基が結びつくスフィンゴイド塩基は別種。化学構造図と定義あり） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| カプロオイルスフィンゴシン | 作用対象 (U1,S2→U1,S2) | 肌の状態を整える目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/2565/caprooyl-sphingosine/>)（既取得の本文：皮膚のコンディショニング） | 現行で支持 |  |
| カプロオイルスフィンゴシン | 作用対象 (U1,S2→U1,S2) | 髪の感触を整える目的 | [HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/2565/caprooyl-sphingosine/>)（既取得の本文：手触りやくし通り） | 現行で支持 |  |
| カプロオイルスフィンゴシン | 構造 (S3→S3) | フィトスフィンゴシンを使う別原料と異なる | [表1 Caprooyl Sphingosine／Caprooyl Phytosphingosine](<https://journals.sagepub.com/doi/full/10.1177/1091581820958692>)（直接本文：カプロン酸に対応する基が結びつくスフィンゴイド塩基は別種。化学構造図と定義あり） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| カプロオイルフィトスフィンゴシン | 構造 (S1→S1) | フィトスフィンゴシンはこの脂質の骨格で、脂肪酸カプロン酸由来部分と結合 | [表1 Caprooyl Sphingosine／Caprooyl Phytosphingosine](<https://journals.sagepub.com/doi/full/10.1177/1091581820958692>)（直接本文：カプロン酸に対応する基が結びつくスフィンゴイド塩基は別種。化学構造図と定義あり） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| カプロオイルフィトスフィンゴシン | 作用対象 (U1,S2→U1,S2) | 肌の状態を整える目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/2564/caprooyl-phytosphingosine/>)（既取得の本文：皮膚のコンディショニング） | 現行で支持 |  |
| カプロオイルフィトスフィンゴシン | 作用対象 (U1,S2→U1,S2) | 髪の感触を整える目的 | [HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/2564/caprooyl-phytosphingosine/>)（既取得の本文：手触りやくし通り） | 現行で支持 |  |
| カムカムエキス | 由来 (S1→S1) | 果樹カムカムの抽出物 | [由来・定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=2881>)（直接本文：Myrciaria dubia の果実の抽出物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| カムカムエキス | 作用対象 (U1,S2→U1,S2) | メーカー製品で他の植物エキスと肌を保湿する目的 | [特徴／全成分](<https://albion.co.jp/site/g/gAAAORC/>)（既取得の本文：カムカムエキスほか2種の植物エキスを保湿と説明。別項にビタミンC誘導体） | 範囲を限定 | 規格・他社原料に用途を一般化せず見出しを限定。 |
| カムカムエキス | 限定 (S3→) | ビタミンC単体の配合とは異なる | [由来・定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=2881>)（直接本文：Myrciaria dubia の果実の抽出物）／[特徴／全成分](<https://albion.co.jp/site/g/gAAAORC/>)（既取得の本文：カムカムエキスほか2種の植物エキスを保湿と説明。別項にビタミンC誘導体） | 削除 | 本文の植物抽出物の定義で原料は区別でき、出典が直接対比しているのは当該製品の抽出物と誘導体。 |
| ガラクトアラビナン | 由来 (S1→S1) | カラマツ属の樹木から抽出する多糖 | [PDF29頁 表1 Galactoarabinan](<https://incipedia.personalcarecouncil.org/view-attachment/?id=0334b6a1-8c74-ec11-8943-0022482f06a6#page=29>)（既取得の本文：カラマツ属の樹木由来の多糖類） | 追加出典で支持 | 個別是正で追加済み。用途出典とは別に由来・定義を確認。 |
| ガラクトアラビナン | 作用対象 (U1,S2→U1,S2) | 肌や髪に皮膜をつくる | [FILM FORMING](<https://cosmileeurope.eu/inci/detail/5746/galactoarabinan/>)（既取得の本文：肌、髪、爪等に膜を作る） | 範囲を限定 | 乾燥条件による限定を除いた個別是正後の表現を確認。 |
| カラメル | 製法 (S1→S1) | 糖を加熱して作る褐色原料 | [21 CFR §73.2085(a),(c)](<https://www.law.cornell.edu/cfr/text/21/73.2085>)（既取得の本文：化粧品用着色料で、同じ規格を参照）／[21 CFR §73.85(a)(1) Identity](<https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-73/subpart-A/section-73.85>)（既取得の本文：食用糖質の加熱により得る濃褐色の固体又は液体で、§73.2085から規格参照される） | 追加出典で支持 | 個別是正で原料定義の該当箇所に直接リンクを追加済み。 |
| カラメル | 作用対象 (U1,S2→U1,S2) | 化粧品自体の色を褐色に整える | [COSMETIC COLORANT](<https://cosmileeurope.eu/inci/detail/2640/caramel/>)（既取得の本文：化粧品の着色）／[21 CFR §73.85(a)(1) Identity](<https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-73/subpart-A/section-73.85>)（既取得の本文：食用糖質の加熱により得る濃褐色の固体又は液体で、§73.2085から規格参照される）／[21 CFR §73.2085(a),(c)](<https://www.law.cornell.edu/cfr/text/21/73.2085>)（既取得の本文：化粧品用着色料で、同じ規格を参照） | 現行で支持 |  |
| カリンエキス | 分類 (S1→S1) | カリンはバラ科 | [外原規 PDF946頁 カリンエキスの定義](<https://www.pmda.go.jp/files/000240227.pdf#page=946>)（既取得の本文：Chaenomeles sinensis（Rosaceae）の果実抽出物）／[Taxonomy / Synonyms](<https://powo.science.kew.org/taxon/730448-1>)（直接本文：バラ科。Chaenomeles sinensis は Pseudocydonia sinensis のシノニム） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| カリンエキス | 部位 (S1→S1) | カリンの果実から得る抽出物 | [外原規 PDF946頁 カリンエキスの定義](<https://www.pmda.go.jp/files/000240227.pdf#page=946>)（既取得の本文：Chaenomeles sinensis（Rosaceae）の果実抽出物）／[由来・定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=261>)（直接本文：同一学名の果実抽出物） | 現行で支持 |  |
| カリンエキス | 作用対象 (U1,S2→U1,S2) | 化粧品自身の水分を保つ用途 | [HUMECTANT](<https://cosmileeurope.eu/fr/inci/ingredient/3029/chaenomeles-sinensis-fruit-extract/>)（既取得の本文：製品の水分を保つ） | 現行で支持 |  |
| カリンエキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに整える目的 | [AGENT D’ENTRETIEN DE LA PEAU](<https://cosmileeurope.eu/fr/inci/ingredient/3029/chaenomeles-sinensis-fruit-extract/>)（既取得の本文：皮膚をよい状態に保つ） | 現行で支持 |  |
| カリンエキス | 分類 (S3→S3) | マルメロの果実・種子由来原料と区別 | [Taxonomy / Synonyms](<https://powo.science.kew.org/taxon/730448-1>)（直接本文：バラ科。Chaenomeles sinensis は Pseudocydonia sinensis のシノニム）／[Taxonomy](<https://powo.science.kew.org/taxon/724549-1>)（直接本文：バラ科でも Cydonia oblonga は別種）／[Plant name / Used plant parts](<https://cosmileeurope.eu/inci/detail/13479/pyrus-cydonia-seed-extract/>)（既取得の本文：クインスの種子から得る別のエキス） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| カリ含有石ケン素地 | 構造 (S1→S1) | 脂肪酸のカリウム塩を含む石けん用素地 | [PDF25頁 連番579／507027 本質と簡略名](<https://www.jcia.org/user/common/download/business/ingredients/qdlnl.pdf#page=25>)（既取得の本文：カリウム含有石けん用素地は主として脂肪酸のNa・K塩。カリ単独の石けん素地の別規格は参照しない） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| カリ含有石ケン素地 | 作用対象 (U1,S2→U1,S2) | 化粧石けんで肌の汚れを洗浄 | [PDF1頁 カリ含有石ケン素地行](<https://www.kankyo-hozen.co.jp/khlweb/wp-content/uploads/2022/02/Awaomoi-Makeup-soap-All-ingredients.pdf#page=1>)（既取得の本文：当該名称を化粧石けんの洗浄剤として配合） | 範囲を限定 | 別の同系列原料の界面挙動は引用せず当該製品の用途を示す。 |
| カルナウバロウ | 部位 (S1→S1) | カルナウバヤシの葉由来の植物性ロウ | [PDF153頁 E903 Definition / Description](<https://faolex.fao.org/docs/pdf/eur82156.pdf#page=153>)（直接本文：Copernicia ceriferaの葉と葉芽から得る、精製ロウの固体は硬く脆い） | 追加出典で支持 | 個別是正で追加済みの定義を再点検。 |
| カルナウバロウ | 性状 (S1→S1) | 硬いロウ | [PDF153頁 E903 Definition / Description](<https://faolex.fao.org/docs/pdf/eur82156.pdf#page=153>)（直接本文：Copernicia ceriferaの葉と葉芽から得る、精製ロウの固体は硬く脆い） | 追加出典で支持 | 個別是正で追加済みの性状を再点検。 |
| カルナウバロウ | 作用対象 (U1,S2→U1,S2) | 肌に薄い膜を作る | [FILM FORMING](<https://cosmileeurope.eu/inci/detail/3787/copernicia-cerifera-cera/>)（既取得の本文：塗られた表面への皮膜形成） | 現行で支持 |  |
| カルナウバロウ | 作用対象 (U1,S2→U1,S2) | 肌をやわらかくなめらかに保つ | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/3787/copernicia-cerifera-cera/>)（既取得の本文：肌の感触を整える） | 現行で支持 |  |
| カルボキシメチルグルカンナトリウム | 構造 (S1→S1) | 糖のつながったβ-グルカンの誘導体のNa塩 | [表1 Sodium Carboxymethyl Beta-Glucan行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：β-グルカンのカルボキシメチルエーテルNa塩、構造図で糖単位、粘度増加・結合剤用途） | 現行で支持 |  |
| カルボキシメチルグルカンナトリウム | 作用対象 (U1,S2→U1,S2) | 化粧品のとろみを増す | [表1 Sodium Carboxymethyl Beta-Glucan行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：β-グルカンのカルボキシメチルエーテルNa塩、構造図で糖単位、粘度増加・結合剤用途） | 現行で支持 |  |
| カルボキシメチルグルカンナトリウム | 作用対象 (U1,S2→U1,S2) | 粉を含む製品をまとめる結合用途 | [表1 Sodium Carboxymethyl Beta-Glucan行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：β-グルカンのカルボキシメチルエーテルNa塩、構造図で糖単位、粘度増加・結合剤用途） | 現行で支持 |  |
| カンゾウ根エキス | 部位 (S1→S1) | カンゾウの根の抽出物 | [Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/6154/glycyrrhiza-glabra-root-extract/>)（既取得の本文：カンゾウの根の抽出物） | 現行で支持 |  |
| カンゾウ根エキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/6154/glycyrrhiza-glabra-root-extract/>)（既取得の本文：整肌用途） | 現行で支持 |  |
| カンゾウ根エキス | 作用対象 (U1,S2→U1,S2) | 肌をなめらかに保つ | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/6154/glycyrrhiza-glabra-root-extract/>)（既取得の本文：肌を柔らかくなめらかにする） | 現行で支持 |  |
| カンゾウ根エキス | 構造 (S3→S3) | 根の抽出物は酸の特定の塩とは別原料 | [Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/6154/glycyrrhiza-glabra-root-extract/>)（既取得の本文：カンゾウの根の抽出物）／[Substance information](<https://cosmileeurope.eu/inci/detail/4862/dipotassium-glycyrrhizate/>)（直接本文：グリチルリチン酸のジカリウム塩という化学形の別原料） | 追加出典で支持 | 比較対象を具体化。 |
| カンゾウ抽出末 | 部位 (S1→S1) | 医薬部外品規格の使用部位は根および根茎 | [外原規 PDF26頁 連番613 カンゾウ抽出末](<https://www.jcia.org/user/common/download/business/ingredients/qdlnl.pdf#page=26>)（既取得の本文：甘草の根及び根茎の水抽出に由来） | 現行で支持 |  |
| カンゾウ抽出末 | 製法 (S1→S1) | 医薬部外品規格の抽出は水 | [外原規 PDF26頁 連番613 カンゾウ抽出末](<https://www.jcia.org/user/common/download/business/ingredients/qdlnl.pdf#page=26>)（既取得の本文：甘草の根及び根茎の水抽出に由来） | 現行で支持 |  |
| カンゾウ抽出末 | 用途 (U1,S2→U1,S2) | 薬用洗顔料で湿潤剤として使う例 | [薬用ウォッシュパウダー 全成分／湿潤剤](<https://www.vernal.co.jp/shop/g/g158533/>)（既取得の本文：カンゾウ抽出末を同名で湿潤剤として配合） | 範囲を限定 | 個別是正時に製剤例に限定済み。肌保湿効果は根拠範囲外。 |
| カンゾウ抽出末 | 規格 (S3→S3) | 抽出末をグリチルリチン酸のジカリウム塩という個別成分名と区別 | [外原規 PDF26頁 連番613 カンゾウ抽出末](<https://www.jcia.org/user/common/download/business/ingredients/qdlnl.pdf#page=26>)（既取得の本文：甘草の根及び根茎の水抽出に由来）／[Substance information](<https://cosmileeurope.eu/inci/detail/4862/dipotassium-glycyrrhizate/>)（直接本文：グリチルリチン酸のジカリウム塩） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| カンゾウ葉エキス | 部位 (S1→S1) | 甘草の葉の抽出物 | [Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/6150/glycyrrhiza-glabra-leaf-extract/>)（既取得の本文：カンゾウの葉の抽出物） | 現行で支持 |  |
| カンゾウ葉エキス | 作用対象 (U1,S1→U1,S1) | 肌をすこやかに保つ用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/6150/glycyrrhiza-glabra-leaf-extract/>)（既取得の本文：皮膚の状態を整える） | 現行で支持 |  |
| カンゾウ葉エキス | 部位 (S2→S2) | カンゾウ根エキスとは使用部位が異なる | [Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/6150/glycyrrhiza-glabra-leaf-extract/>)（既取得の本文：カンゾウの葉の抽出物）／[Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/6154/glycyrrhiza-glabra-root-extract/>)（既取得の本文：カンゾウ根エキスが使う部位は根） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| カンテン | 由来 (S1→S1) | 紅藻類から抽出 | [Definition／Gel formation](<https://www.fao.org/4/W6355E/w6355e03.htm>)（直接本文：紅藻由来の多糖。水溶液を冷やすとゲル化する性質） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| カンテン | 構造 (S1→S1) | 多糖類を含む原料 | [Definition／Gel formation](<https://www.fao.org/4/W6355E/w6355e03.htm>)（直接本文：紅藻由来の多糖。水溶液を冷やすとゲル化する性質） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| カンテン | 性状 (S2→S2) | 水に溶かして冷やすとゲルになる | [Definition／Gel formation](<https://www.fao.org/4/W6355E/w6355e03.htm>)（直接本文：紅藻由来の多糖。水溶液を冷やすとゲル化する性質） | 追加出典で支持 | ゲル化条件を補って用途の主張と分けた。 |
| カンテン | 作用対象 (U1,S2→U1,S3) | 製品のとろみを調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/533/agar/>)（既取得の本文：化粧品自体の粘度調整） | 現行で支持 |  |
| カンテン | 作用対象 (U1,S2→U1,S3) | 粉状製品をまとめる | [BINDING](<https://cosmileeurope.eu/inci/detail/533/agar/>)（既取得の本文：粉状製品の粒子をまとめる） | 現行で支持 |  |
| キイチゴエキス | 規格 (S1→S1) | 医薬部外品の規格はヨーロッパキイチゴの果実抽出物を定義 | [外原規 PDF998頁 キイチゴエキスの定義](<https://www.pmda.go.jp/files/000240227.pdf#page=998>)（既取得の本文：ヨーロッパキイチゴ（Rubus idaeus）の果実の抽出物） | 追加出典で支持 | 個別是正で追加済み。一般の種・規格の話とは分ける。 |
| キイチゴエキス | 作用対象 (U1,S2→U1,S2) | 同じ植物の果実エキスを化粧品で整肌目的に使う | [Plant name / Used plant parts / SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/27044/rubus-idaeus-fruit-extract/>)（既取得の本文：Rubus idaeus の果実の抽出物の整肌用途） | 現行で支持 |  |
| キイチゴエキス | 規格 (S3→) | 種・部位は規格によるという一般化 | [外原規 PDF998頁 キイチゴエキスの定義](<https://www.pmda.go.jp/files/000240227.pdf#page=998>)（既取得の本文：ヨーロッパキイチゴ（Rubus idaeus）の果実の抽出物） | 削除 | 個別是正で削除済み。公開するのは根拠で特定できる規格のみ。 |
| キサンタンガム | 製法 (S1→S1) | 細菌の発酵で得る多糖類 | [表1 Xanthan Gum行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：糖を原料とした Xanthomonas campestris 発酵由来の多糖、水相の増粘・乳化安定・乳化機能） | 現行で支持 |  |
| キサンタンガム | 作用対象 (U1,S2→U1,S2) | 水相を増粘する | [表1 Xanthan Gum行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：糖を原料とした Xanthomonas campestris 発酵由来の多糖、水相の増粘・乳化安定・乳化機能） | 現行で支持 |  |
| キサンタンガム | 作用対象 (U1,S2→U1,S2) | 乳化した製品を分離しにくくする | [表1 Xanthan Gum行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：糖を原料とした Xanthomonas campestris 発酵由来の多糖、水相の増粘・乳化安定・乳化機能） | 現行で支持 |  |
| キサンタンヒドロキシプロピルトリモニウムクロリド | 構造 (S1→S1) | キサンタンガムにプラスに帯電する基を付けた誘導体 | [表1 Xanthan Hydroxypropyl Trimonium Chloride行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：キサンタンガムの第四級アンモニウム塩型の誘導体。水相増粘、肌の保湿、毛髪コンディショニング） | 現行で支持 |  |
| キサンタンヒドロキシプロピルトリモニウムクロリド | 作用対象 (U1,S2→U1,S2) | 水相の増粘 | [表1 Xanthan Hydroxypropyl Trimonium Chloride行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：キサンタンガムの第四級アンモニウム塩型の誘導体。水相増粘、肌の保湿、毛髪コンディショニング） | 現行で支持 |  |
| キサンタンヒドロキシプロピルトリモニウムクロリド | 作用対象 (U1,S2→U1,S2) | 肌のうるおいを保つ | [表1 Xanthan Hydroxypropyl Trimonium Chloride行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：キサンタンガムの第四級アンモニウム塩型の誘導体。水相増粘、肌の保湿、毛髪コンディショニング） | 現行で支持 |  |
| キサンタンヒドロキシプロピルトリモニウムクロリド | 作用対象 (U1,S2→U1,S2) | 髪の感触を整える | [表1 Xanthan Hydroxypropyl Trimonium Chloride行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：キサンタンガムの第四級アンモニウム塩型の誘導体。水相増粘、肌の保湿、毛髪コンディショニング） | 現行で支持 |  |
| キシリチルグルコシド | 構造 (S1→S1) | 糖アルコールのキシリトールとグルコースが結合 | [Structure／名称 D-Xylitol 5-O-beta-D-glucopyranosyl](<https://pubchem.ncbi.nlm.nih.gov/compound/71587930>)（直接本文：キシリトールとグルコースのグルコシド結合） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| キシリチルグルコシド | 作用対象 (U1,S2→U1,S2) | 化粧品そのものの水分を保つ | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/17014/xylitylglucoside/>)（既取得の本文：製品の水分保持） | 現行で支持 |  |
| キシリチルグルコシド | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに整える | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/17014/xylitylglucoside/>)（既取得の本文：皮膚のコンディショニング） | 現行で支持 |  |
| キシリチルグルコシド | 構造 (S3,N1→S3,N1) | AQUAXYLは当該成分と無水キシリトール、キシリトールの混合原料 | [PDF11頁 AQUAXYL／INCI と皮膚保湿用途](<https://img.cosmeticsandtoiletries.com/files/base/allured/all/document/2023/01/Seppic_REVISED_DOWNLOAD.63c9a5e02136e.pdf#page=11>)（既取得の本文：三成分の混合原料の保湿用途で、単一成分を試験するものではない） | 現行で支持 |  |
| キシリチルグルコシド | 作用対象 (S3,N2→S3,N2) | 肌への保湿は混合原料の説明 | [PDF11頁 AQUAXYL／INCI と皮膚保湿用途](<https://img.cosmeticsandtoiletries.com/files/base/allured/all/document/2023/01/Seppic_REVISED_DOWNLOAD.63c9a5e02136e.pdf#page=11>)（既取得の本文：三成分の混合原料の保湿用途で、単一成分を試験するものではない） | 現行で支持 |  |
| キシリチルグルコシド | 限定 (N2→N2) | 単体試験の結果に読み替えない | [PDF11頁 AQUAXYL／INCI と皮膚保湿用途](<https://img.cosmeticsandtoiletries.com/files/base/allured/all/document/2023/01/Seppic_REVISED_DOWNLOAD.63c9a5e02136e.pdf#page=11>)（既取得の本文：三成分の混合原料の保湿用途で、単一成分を試験するものではない） | 記録上の注意 | 混合物と単体の根拠区分を保持。製造元の動的ページに加えて個別是正済みPDFでも確認できる。 |
| キダチアロエ葉エキス | 部位 (S1→S1) | キダチアロエの葉の抽出物 | [Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/682/aloe-arborescens-leaf-extract/>)（既取得の本文：Aloe arborescens の葉の抽出物） | 現行で支持 |  |
| キダチアロエ葉エキス | 作用対象 (U1,S2→U1,S2) | 肌のコンディションを整える | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/682/aloe-arborescens-leaf-extract/>)（既取得の本文：整肌） | 現行で支持 |  |
| キダチアロエ葉エキス | 作用対象 (U1,S2→U1,S2) | メーカー製品の肌の保湿 | [アロヴィヴィ アロエ化粧水／保湿成分の説明](<https://tokyo-aloe.jp/products/aloe-lotion/>)（直接本文：同一表示名の保湿配合例） | 追加出典で支持 | 例であることを見出しと本文に明記。 |
| キダチアロエ葉エキス | 分類 (S3→S3) | 別種のアロエベラの葉のエキスとは別原料 | [Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/682/aloe-arborescens-leaf-extract/>)（既取得の本文：Aloe arborescens の葉の抽出物）／[Plant name / Used plant parts](<https://cosmileeurope.eu/inci/detail/689/aloe-barbadensis-leaf-extract/>)（直接本文：Aloe barbadensis の葉の抽出物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| キャンデリラロウ | 由来 (S1→S1) | キャンデリラという植物のロウ | [Name of plant／Type](<https://cosmileeurope.eu/inci/detail/17595/euphorbia-cerifera-cera/>)（既取得の本文：Candelilla、植物由来のロウ） | 現行で支持 |  |
| キャンデリラロウ | 作用対象 (U1,S2→U1,S2) | 製品の粘度を調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/17595/euphorbia-cerifera-cera/>)（既取得の本文：製品自体の粘度調整） | 現行で支持 |  |
| キャンデリラロウ | 作用対象 (U1,S2→U1,S2) | 塗った表面に皮膜をつくる | [FILM FORMING](<https://cosmileeurope.eu/inci/detail/17595/euphorbia-cerifera-cera/>)（既取得の本文：皮膚・毛髪等の皮膜形成） | 現行で支持 |  |
| キャンデリラロウ | 作用対象 (U1,S2→U1,S3) | メーカー原料例で他のロウを混ぜる処方の硬さを調整 | [About／Properties](<https://www.kosterkeunen.com/waxes/candelilla-wax/>)（直接本文：他のロウと配合して硬さを加える用途の原料例） | 追加出典で支持 | 粘度、皮膜と同一視しない。メーカー例の限定を該当する用途だけに付けた。 |
| キュウリ果実エキス | 部位 (S1→S1) | キュウリ果実の抽出物 | [Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/3938/cucumis-sativus-fruit-extract/>)（既取得の本文：キュウリ果実の抽出物） | 現行で支持 |  |
| キュウリ果実エキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/3938/cucumis-sativus-fruit-extract/>)（既取得の本文：肌へのコンディショニング） | 現行で支持 |  |
| キュウリ果実エキス | 作用対象 (U1,S2→U1,S2) | 肌を柔らかく保つ | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/3938/cucumis-sativus-fruit-extract/>)（既取得の本文：肌を柔らかくなめらかにする） | 現行で支持 |  |
| キュウリ果実エキス | 定義 (S3→S3) | 果実を原料とする抽出物は果汁と区別する | [Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/3938/cucumis-sativus-fruit-extract/>)（既取得の本文：キュウリ果実の抽出物）／[Plant name / Type](<https://cosmileeurope.eu/inci/detail/3940/cucumis-sativus-juice/>)（直接本文：別原料のキュウリ果汁を Juice として掲載） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| クインスシードエキス | 分類 (S1→S1) | クインス（マルメロ）の原料植物 | [Plant name / Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/13479/pyrus-cydonia-seed-extract/>)（既取得の本文：Quinceの種子の抽出物）／[Common names／Taxonomy](<https://powo.science.kew.org/taxon/724549-1>)（直接本文：Quince（Cydonia oblonga）の原料植物の分類） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| クインスシードエキス | 部位 (S1→S1) | 原料に使うのは種子 | [Plant name / Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/13479/pyrus-cydonia-seed-extract/>)（既取得の本文：Quinceの種子の抽出物） | 現行で支持 |  |
| クインスシードエキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに整える用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/13479/pyrus-cydonia-seed-extract/>)（既取得の本文：肌を整える） | 現行で支持 |  |
| クインスシードエキス | 作用対象 (U1,S2→U1,S2) | 製品への着香用途 | [FRAGRANCE](<https://cosmileeurope.eu/inci/detail/13479/pyrus-cydonia-seed-extract/>)（既取得の本文：化粧品の香り付け） | 現行で支持 |  |
| クインスシードエキス | 部位 (S3→) | 果肉の別エキスとの比較 | [Plant name / Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/13479/pyrus-cydonia-seed-extract/>)（既取得の本文：Quinceの種子の抽出物） | 削除 | 本項の資料が示すのは種子由来。果実エキスの原料範囲は果肉に限定できず、種子の明示にまとめる。 |
| クエン酸トリエチル | 構造 (S1→S1) | クエン酸とエタノールのエステル。クエン酸とは別の物質 | [Name／Description／FRAGRANCE FUNCTIONAL](<https://cosmileeurope.eu/inci/detail/16392/triethyl-citrate/>)（既取得の本文：クエン酸のトリエチルエステル、香料の基剤）／[PDF5頁 CITROFOL AI／PDF6頁処方表](<https://www.jungbunzlauer.com/wp-content/uploads/2025/04/Multifunctional-ingredients-for-a-minimalist-deodorant-CITROFOL-AI-and-Zinc-Lactate-.pdf#page=5>)（直接本文：クエン酸とエタノールのエステル、香料用途、防臭用の同一成分とメーカーの配合） | 追加出典で支持 | 原料と構造はメーカー資料に対応。性質の不特定な比較は避ける。 |
| クエン酸トリエチル | 作用対象 (U1,S2→U1,S2) | 香料の基剤の用途 | [Name／Description／FRAGRANCE FUNCTIONAL](<https://cosmileeurope.eu/inci/detail/16392/triethyl-citrate/>)（既取得の本文：クエン酸のトリエチルエステル、香料の基剤） | 現行で支持 |  |
| クエン酸トリエチル | 作用対象 (U1,S2→U1,S2) | メーカーの防臭処方の原料例でにおいの発生を抑える | [PDF5頁 CITROFOL AI／PDF6頁処方表](<https://www.jungbunzlauer.com/wp-content/uploads/2025/04/Multifunctional-ingredients-for-a-minimalist-deodorant-CITROFOL-AI-and-Zinc-Lactate-.pdf#page=5>)（直接本文：クエン酸とエタノールのエステル、香料用途、防臭用の同一成分とメーカーの配合） | 追加出典で支持 | 着香とは別の配合目的。見出しもメーカー例の限定。 |
| クマザサエキス | 部位 (S1→S1) | 外原規の定義で使用部位はクマザサの葉 | [外原規 PDF1091頁 クマザサエキス](<https://www.mhlw.go.jp/content/000839905.pdf#page=1091>)（既取得の本文：Sasa veitchii の葉の抽出物の定義） | 追加出典で支持 | 個別是正で規格と根拠を限定済み。 |
| クマザサエキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ整肌目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/14192/sasa-veitchii-leaf-extract/>)（既取得の本文：皮膚をすこやかに保つ用途） | 現行で支持 |  |
| クマザサエキス | 規格 (S3→) | 抽出溶媒は規格により異なる | [外原規 PDF1091頁 クマザサエキス](<https://www.mhlw.go.jp/content/000839905.pdf#page=1091>)（既取得の本文：Sasa veitchii の葉の抽出物の定義） | 削除 | 個別是正で削除済み。根拠は対象原料の個別規格であり、他規格の比較は示さない。 |
| グリコーゲン | 構造 (S1→S1) | ブドウ糖多数が枝分かれしてつながる多糖 | [ChEBI:28087 / Definition](<https://www.zfin.org/action/ontology/term/CHEBI:28087>)（直接本文：ブドウ糖残基がつながった分岐状の多糖） | 追加出典で支持 | 個別是正で構造の資料を追加済み。 |
| グリコーゲン | 作用対象 (U1,S2→U1,S2) | 製品の水分を保つ | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/6112/glycogen/>)（既取得の本文：化粧品そのものの水分保持） | 現行で支持 |  |
| グリコーゲン | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ整肌目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/6112/glycogen/>)（既取得の本文：皮膚をすこやかに保つ用途） | 現行で支持 |  |
| グリコーゲン | 規格 (S3→) | 由来や規格は原料ごとに異なる | [ChEBI:28087 / Definition](<https://www.zfin.org/action/ontology/term/CHEBI:28087>)（直接本文：ブドウ糖残基がつながった分岐状の多糖） | 削除 | 個別是正で削除済み。現行は構造の共通定義まで。 |
| クリサンテルムインジクムエキス | 分類 (S1→S1) | クリサンテルム・インジクムはキク科 | [Taxonomic Name／Asteraceae](<https://mpns.science.kew.org/mpns-portal/plantDetail?dbs=wcsCmp&plantId=3116248>)（既取得の本文：Chrysanthellum indicum はキク科で、似た綴りのChrysanthemumとは別の属） | 追加出典で支持 | 個別是正追加の根拠を再確認。 |
| クリサンテルムインジクムエキス | 由来 (S1→S1) | 同植物由来の抽出物 | [Ingredient／Name of plant／Type](<https://cosmileeurope.eu/inci/detail/3151/chrysanthellum-indicum-extract/>)（既取得の本文：同植物の抽出物） | 現行で支持 |  |
| クリサンテルムインジクムエキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ整肌目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/3151/chrysanthellum-indicum-extract/>)（既取得の本文：皮膚をすこやかに保つ用途） | 現行で支持 |  |
| クリサンテルムインジクムエキス | 注記 (N1→N1) | 登録製品で原料呼び名を併記 | [ステムシャープアイ 成分欄](<https://www.shop.rohto.co.jp/category/skincare/159741.html?cgid=skincare>)（直接本文：同一成分の後にメーカーが原料の呼び名を括弧書き） | 追加出典で支持 | 一般向けに全成分が直接表示されるメーカー別経路を追加。 |
| クリサンテルムインジクムエキス | 限定 (N2→N2) | 呼び名だけから濃度や効能は推定しない | [ステムシャープアイ 成分欄](<https://www.shop.rohto.co.jp/category/skincare/159741.html?cgid=skincare>)（直接本文：同一成分の後にメーカーが原料の呼び名を括弧書き） | 記録上の注意 | 個別注記を維持。配合量や効果を説明する出典ではない。 |
| クリスマムマリチマムカルス培養液 | 由来 (S1→S1) | 原料植物は海岸に生えるクリスマム・マリチマム | [配合原料名／由来と定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=6753>)（直接本文：Crithmum maritimum のカルスを培養しろ過した成分）／[Distribution and occurrence](<https://plantnet.rbgsyd.nsw.gov.au/cgi-bin/NSWfl.pl?lvl=sp&name=Crithmum~maritimum&page=nswfl>)（直接本文：海沿いの岩および崖に生育する） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| クリスマムマリチマムカルス培養液 | 製法 (S1→S1) | 植物カルスを培養してろ過 | [配合原料名／由来と定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=6753>)（直接本文：Crithmum maritimum のカルスを培養しろ過した成分） | 追加出典で支持 | 読者が原料定義を直接確認できる出典を追加し、傷口の例の説明は培養の文脈に限定。 |
| クリスマムマリチマムカルス培養液 | 作用対象 (U1,S2→U1,S2) | メーカー製品で肌のうるおいを保つ配合例 | [フェイスアンドボディシート 主な配合成分](<https://www.a-ms2.com/cms/wp-content/uploads/2020/05/be_release_facesheet.pdf>)（既取得の本文：該当原料を保湿成分として掲載） | 範囲を限定 | メーカー例の範囲を見出しに明記。 |
| グリセリン脂肪酸エステル | 構造 (S1→S1) | モノエステルの根拠はグリセリンに脂肪酸がエステル結合する例 | [グリセリンモノ脂肪酸エステルの概要・用途](<https://chemical.kao.com/content/dam/sites/kao/chemical-kao-com/jpja/pdf/technology/saicm/article_05/SafetySummary_jpja_GMFAE.pdf>)（既取得の本文：グリセリンに脂肪酸が一つ結合する型、乳化作用・分散安定を説明） | 現行で支持 |  |
| グリセリン脂肪酸エステル | 作用対象 (U1,S2→U1,S2) | モノエステル例で化粧品の水と油を混ぜる | [グリセリンモノ脂肪酸エステルの概要・用途](<https://chemical.kao.com/content/dam/sites/kao/chemical-kao-com/jpja/pdf/technology/saicm/article_05/SafetySummary_jpja_GMFAE.pdf>)（既取得の本文：グリセリンに脂肪酸が一つ結合する型、乳化作用・分散安定を説明） | 範囲を限定 | 個別是正で用途の見出しもモノエステル例に限定。 |
| グリセリン脂肪酸エステル | 作用対象 (U1,S2→U1,S2) | モノエステル例で分離しにくくする | [グリセリンモノ脂肪酸エステルの概要・用途](<https://chemical.kao.com/content/dam/sites/kao/chemical-kao-com/jpja/pdf/technology/saicm/article_05/SafetySummary_jpja_GMFAE.pdf>)（既取得の本文：グリセリンに脂肪酸が一つ結合する型、乳化作用・分散安定を説明） | 現行で支持 |  |
| グリセリン脂肪酸エステル | 性状 (S3→S3) | 同じモノエステルでも脂肪酸の種類により水への溶けやすさが異なる | [PDF12頁 表2 individual glyceryl monoesters](<https://www.cir-safety.org/sites/default/files/monoglyceryl%20monoesters.pdf#page=12>)（既取得の本文：脂肪酸が異なるモノエステル原料の溶解性に違いがある） | 追加出典で支持 | 個別是正で裏付けられない全エステル一般の説明から具体的な比較に置換。 |
| グリチルリチン酸アンモニウム | 由来 (S1→S1) | グリチルリチン酸は甘草の根に含まれる | [PDF5頁 Constituents](<https://www.ema.europa.eu/en/documents/herbal-report/draft-assessment-report-glycyrrhiza-glabra-l-gycyrrhiza-inflata-bat-glycyrrhiza-uralensis-fisch-radix-revision-1_en.pdf#page=5>)（既取得の本文：甘草根の構成成分にグリチルリチン酸） | 追加出典で支持 | 個別是正で添加済みの根拠。製造原料全般を保証しない。 |
| グリチルリチン酸アンモニウム | 構造 (S1→S1) | グリチルリチン酸のアンモニウム塩 | [Substance information](<https://cosmileeurope.eu/inci/detail/904/ammonium-glycyrrhizate/>)（既取得の本文：グリチルリチン酸のアンモニウム塩） | 現行で支持 |  |
| グリチルリチン酸アンモニウム | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ整肌目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/904/ammonium-glycyrrhizate/>)（既取得の本文：皮膚をすこやかに保つ用途） | 現行で支持 |  |
| グリチルリチン酸アンモニウム | 構造 (S3→S3) | ジカリウム塩と組み合わさるイオンが異なる | [Substance information](<https://cosmileeurope.eu/inci/detail/904/ammonium-glycyrrhizate/>)（既取得の本文：グリチルリチン酸のアンモニウム塩）／[Substance information](<https://cosmileeurope.eu/inci/detail/4862/dipotassium-glycyrrhizate/>)（既取得の本文：ジカリウム塩は別のイオン組成） | 追加出典で支持 | 個別是正で比較先を追加済み。 |
| グルコース | 定義 (S1→S1) | グルコースはブドウ糖という名でも呼ばれる単糖 | [国際薬局方 Glucose／名称／Solubility](<https://digicollections.net/phint/en/d/Jb/6.1.167.html>)（既取得の本文：Dextroseと同義。水に溶けやすいことを示す）／[PDF7頁 Description Dextrose](<https://www.accessdata.fda.gov/drugsatfda_docs/label/2013/018883s044%2C020171s026lbl.pdf#page=7>)（既取得の本文：Monosaccharide と化学形を記載） | 追加出典で支持 | 個別是正で追加済み。用途の根拠として医薬品資料を代用しない。 |
| グルコース | 性状 (S1→S1) | 水に溶ける性質 | [国際薬局方 Glucose／名称／Solubility](<https://digicollections.net/phint/en/d/Jb/6.1.167.html>)（既取得の本文：Dextroseと同義。水に溶けやすいことを示す） | 追加出典で支持 | 個別是正で追加済み。 |
| グルコース | 作用対象 (U1,S2→U1,S2) | 化粧品そのものの水分を保つ | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/5897/glucose/>)（既取得の本文：製品の水分保持） | 範囲を限定 | 個別是正後は水分を引きつける機序の断定をしない。 |
| グルコサミン塩酸塩 | 構造 (S1→S1) | アミノ基を持つ糖グルコサミンの塩酸塩 | [IUPAC Name / Structure / D-Glucosamine hydrochloride](<https://pubchem.ncbi.nlm.nih.gov/compound/91431>)（直接本文：2-アミノ-2-デオキシグルコースの塩酸塩） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| グルコサミン塩酸塩 | 作用対象 (U1,S2→U1,S2) | 髪の手触りを整える | [HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/5893/glucosamine-hcl/>)（既取得の本文：毛髪の感触とくし通りの調整） | 現行で支持 |  |
| グルコサミン塩酸塩 | 作用対象 (U1,S2→U1,S2) | 静電気の発生を抑える | [ANTISTATIC](<https://cosmileeurope.eu/inci/detail/5893/glucosamine-hcl/>)（既取得の本文：毛髪等の帯電を抑える） | 現行で支持 |  |
| グルコシルヘスペリジン | 由来 (S1→S1) | ヘスペリジンは柑橘に含まれる | [製品紹介／INCI・原料・構造](<https://www.topcocorp.com/jp/product/detail/sales1_cosmetic_Alpha_Glucosyl_Hesperidin>)（直接本文：同一INCIでヘスペリジン（柑橘から得る）にグルコースを結びつける） | 追加出典で支持 | 個別是正で追加済み。柑橘由来であることと効果を混同しない。 |
| グルコシルヘスペリジン | 構造 (S1→S1) | ヘスペリジンとグルコースを結びつけた誘導体 | [製品紹介／INCI・原料・構造](<https://www.topcocorp.com/jp/product/detail/sales1_cosmetic_Alpha_Glucosyl_Hesperidin>)（直接本文：同一INCIでヘスペリジン（柑橘から得る）にグルコースを結びつける） | 追加出典で支持 | 個別是正で追加済みの構造を別主張として確認。 |
| グルコシルヘスペリジン | 作用対象 (U1,S2→U1,S2) | 化粧品の水分を保つ | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/5903/glucosyl-hesperidin/>)（既取得の本文：製品自体の保水） | 現行で支持 |  |
| グルコシルヘスペリジン | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ整肌目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/5903/glucosyl-hesperidin/>)（既取得の本文：皮膚をすこやかに保つ用途） | 現行で支持 |  |
| グルコシルルチン | 構造 (S1→S1) | ルチンにグルコースが結合 | [CID5489459 構造、名称](<https://pubchemlite.lcsb.uni.lu/e/compound/5489459>)（既取得の本文：グルコシルルチンのグルコースとルチンの結合） | 追加出典で支持 | 個別是正で植物由来の一般記述を省き、閲覧可能な構造の経路を追加済み。 |
| グルコシルルチン | 作用対象 (U1,S2→U1,S2) | 他の酸化防止成分を含む特許処方でレチノールを安定化 | [特許本文 Abstract／Description／配合例](<https://patents.google.com/patent/KR102301123B1/en>)（直接本文：複数酸化防止成分が一緒に入った製品中のレチノールを安定化する処方） | 範囲を限定 | 個別是正で作用対象・混合条件を限定済み。単体作用に読み替えない。 |
| グルコマンナン | 構造 (S1→S1) | グルコースとマンノースがつながった多糖 | [PDF29頁 表1 Glucomannan行](<https://incipedia.personalcarecouncil.org/view-attachment/?id=0334b6a1-8c74-ec11-8943-0022482f06a6#page=29>)（既取得の本文：グルコースとマンノースで構成される多糖） | 追加出典で支持 | 個別是正で追加済み。 |
| グルコマンナン | 性状 (S2→S2) | コンニャク由来の規格品は水になじむ | [E425(ii) Konjac glucomannan／Definition](<https://eur-lex.europa.eu/eli/reg/2012/231/2022-09-01/eng>)（直接本文：コンニャクグルコマンナン規格品は水溶性） | 追加出典で支持 | 個別是正で限定済み。整肌・皮膚保護に直結する機序として扱わない。 |
| グルコマンナン | 作用対象 (U1,S2→U1,S3) | 肌をすこやかに保つ整肌目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/5887/glucomannan/>)（既取得の本文：皮膚をすこやかに保つ用途） | 現行で支持 |  |
| グルコマンナン | 作用対象 (U1,S2→U1,S3) | 皮膚保護の用途 | [SKIN PROTECTING](<https://cosmileeurope.eu/inci/detail/5887/glucomannan/>)（既取得の本文：皮膚を保護する用途） | 現行で支持 |  |
| グルコン酸亜鉛 | 構造 (S1→S1) | グルコン酸の亜鉛塩 | [Substance information](<https://cosmileeurope.eu/inci/detail/17111/zinc-gluconate/>)（既取得の本文：亜鉛の塩、グルコン酸塩） | 範囲を限定 | 糖から作るという製法の含意は個別是正で削除済み。 |
| グルコン酸亜鉛 | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ整肌目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/17111/zinc-gluconate/>)（既取得の本文：皮膚をすこやかに保つ用途） | 現行で支持 |  |
| グルコン酸亜鉛 | 作用対象 (U1,S2→U1,S2) | 防臭製品でのにおい対策 | [DEODORANT](<https://cosmileeurope.eu/inci/detail/17111/zinc-gluconate/>)（既取得の本文：においを抑える用途） | 現行で支持 |  |
| グルタミン酸ジ酢酸四ナトリウム | 構造 (S1→S1) | グルタミン酸をもとにしたナトリウム塩 | [PDF2頁 Chemical name／INCI name](<https://www.nouryon.com/globalassets/inriver/resources/brochure-chelates-dissolvine-gl-global-en.pdf#page=2>)（直接本文：グルタミン酸ジ酢酸の四Na塩、同一のINCIを明記） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| グルタミン酸ジ酢酸四ナトリウム | 作用対象 (U1,S2→U1,S2) | 化粧品の安定性や見た目に影響しうる金属イオンを捕まえる | [CHELATING](<https://cosmileeurope.eu/inci/detail/17638/tetrasodium-glutamate-diacetate/>)（既取得の本文：金属イオンが製品の安定性や見た目に及ぼす影響を抑える） | 範囲を限定 | 金属の混入経路・存在量は説明の範囲外なので限定。 |
| クロルヒドロキシアルミニウム | 構造 (S1→S1) | アルミニウムを含む無機成分 | [Substance name / Chemical identity](<https://precision.fda.gov/ginas/app/ui/substances/a3ca20c6-54ca-4344-9e0e-5ed17180c4fe>)（直接本文：Aluminum Chlorohydrate のアルミニウム化合物としての物質識別） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| クロルヒドロキシアルミニウム | 作用対象 (U1,S2→U1,S2) | 薬用制汗剤で汗を抑える有効成分の配合例 | [バンロールオン／有効成分と制汗の説明](<https://www.lion.co.jp/ja/products/329>)（既取得の本文：同名称を有効成分として使う） | 範囲を限定 | 日本の医薬部外品の配合例と見出し・本文で明示。一般化粧品と混同しない。 |
| クロルヒドロキシアルミニウム | 構造 (S3→S3) | 硫酸アルミニウムカリウムと別原料 | [Substance name / Chemical identity](<https://precision.fda.gov/ginas/app/ui/substances/a3ca20c6-54ca-4344-9e0e-5ed17180c4fe>)（直接本文：Aluminum Chlorohydrate のアルミニウム化合物としての物質識別）／[Chemical classification / Definition](<https://pubchem.ncbi.nlm.nih.gov/compound/24856>)（直接本文：ミョウバンは無機の硫酸アルミニウムカリウム） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| クロルフェネシン | 構造 (S1→S1) | 塩素を含む芳香環と水酸基が2つの部分が結合 | [PDF14頁 N°3 Structural formula](<https://ec.europa.eu/health/scientific_committees/consumer_safety/docs/scc_o_6.pdf#page=14>)（直接本文：塩素つきの芳香環とヒドロキシ基2つを含む部分が酸素で結合） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| クロルフェネシン | 作用対象 (U1,S2→U1,S2) | 化粧品中の細菌やカビなどの微生物の増殖による劣化を防ぐ目的 | [PRESERVATIVE／Background](<https://cosmileeurope.eu/inci/detail/3114/chlorphenesin/>)（既取得の本文：防腐剤は化粧品の微生物汚染による劣化防止に使う） | 現行で支持 |  |
| クロレラエキス | 分類 (S1→S1) | 原料は緑藻の仲間のクロレラ | [MeSH Tree / Algae taxonomy](<https://www.ncbi.nlm.nih.gov/mesh/68048408>)（直接本文：Chlorella vulgaris は緑藻の Chlorophyta） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| クロレラエキス | 由来 (S1→S1) | そのクロレラからの抽出物 | [Name of plant／Type](<https://cosmileeurope.eu/inci/detail/3095/chlorella-vulgaris-extract/>)（既取得の本文：当該クロレラの抽出物） | 現行で支持 |  |
| クロレラエキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ整肌目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/3095/chlorella-vulgaris-extract/>)（既取得の本文：皮膚をすこやかに保つ用途） | 現行で支持 |  |
| クロレラエキス | 規格 (S3→) | 食品用粉末との区別 | [Name of plant／Type](<https://cosmileeurope.eu/inci/detail/3095/chlorella-vulgaris-extract/>)（既取得の本文：当該クロレラの抽出物） | 削除 | 使用目的・原料規格の異なる食品についての出典を特定できないため、化粧品の抽出物の定義にとどめる。 |
| グンジョウ | 定義 (S1→S1) | CI 77007はウルトラマリン系の無機顔料 | [§73.2725(a),(b), PDF48頁](<https://www.govinfo.gov/content/pkg/CFR-2024-title21-vol1/pdf/CFR-2024-title21-vol1-part73.pdf#page=48>)（直接本文：ウルトラマリンの無機顔料としての定義、青等の色の化粧品顔料用途）／[Name／COLORANT](<https://cosmileeurope.eu/inci/detail/3289/ci-77007/>)（既取得の本文：CI 77007 ultramarines、色材用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| グンジョウ | 作用対象 (U1,S2→U1,S2) | 青系など化粧品の色を調整する目的 | [§73.2725(a),(b), PDF48頁](<https://www.govinfo.gov/content/pkg/CFR-2024-title21-vol1/pdf/CFR-2024-title21-vol1-part73.pdf#page=48>)（直接本文：ウルトラマリンの無機顔料としての定義、青等の色の化粧品顔料用途）／[Name／COLORANT](<https://cosmileeurope.eu/inci/detail/3289/ci-77007/>)（既取得の本文：CI 77007 ultramarines、色材用途） | 範囲を限定 | 必ず他の色材と併用する含意は出典が示さないため削除。 |
| ケイ酸アルミニウム・マグネシウム | 構造 (S1→S1) | アルミニウムとマグネシウムを含む粘土系ケイ酸塩 | [VEEGUM Pure ／ Category／Description](<https://www.vanderbiltminerals.com/products/veegum-pure/pc-veegum-magnesium-aluminum-silicate>)（既取得の本文：Magnesium Aluminum Silicateを含むスメクタイト系の粘土、懸濁安定剤、乳化の補助、レオロジー調整） | 現行で支持 |  |
| ケイ酸アルミニウム・マグネシウム | 作用対象 (U1,S2→U1,S2) | 水の入る製品の増粘 | [VEEGUM Pure ／ Category／Description](<https://www.vanderbiltminerals.com/products/veegum-pure/pc-veegum-magnesium-aluminum-silicate>)（既取得の本文：Magnesium Aluminum Silicateを含むスメクタイト系の粘土、懸濁安定剤、乳化の補助、レオロジー調整） | 範囲を限定 | 用途は原料メーカーの該当品の例に限定。 |
| ケイ酸アルミニウム・マグネシウム | 作用対象 (U1,S2→U1,S2) | 製品に入った粉体の沈降を抑える | [VEEGUM Pure ／ Category／Description](<https://www.vanderbiltminerals.com/products/veegum-pure/pc-veegum-magnesium-aluminum-silicate>)（既取得の本文：Magnesium Aluminum Silicateを含むスメクタイト系の粘土、懸濁安定剤、乳化の補助、レオロジー調整） | 現行で支持 |  |
| ケイ酸アルミニウム・マグネシウム | 作用対象 (U1,S2→U1,S2) | 乳液のようなエマルションの分離の抑制 | [VEEGUM Pure ／ Category／Description](<https://www.vanderbiltminerals.com/products/veegum-pure/pc-veegum-magnesium-aluminum-silicate>)（既取得の本文：Magnesium Aluminum Silicateを含むスメクタイト系の粘土、懸濁安定剤、乳化の補助、レオロジー調整） | 現行で支持 |  |
| ゲッケイジュ葉エキス | 部位 (S1→S1) | ローリエの名でも知られるゲッケイジュの葉の抽出物 | [Plant name / Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/8110/laurus-nobilis-leaf-extract/>)（既取得の本文：Bay laurel（Laurus nobilis）葉の抽出物） | 現行で支持 |  |
| ゲッケイジュ葉エキス | 作用対象 (U1,S2→U1,S2) | 製品に香りをつける | [FRAGRANCE](<https://cosmileeurope.eu/inci/detail/8110/laurus-nobilis-leaf-extract/>)（既取得の本文：製品への着香） | 現行で支持 |  |
| ゲッケイジュ葉エキス | 作用対象 (U1,S2→U1,S2) | 肌にさっぱりした使用感を与える | [REFRESHING](<https://cosmileeurope.eu/inci/detail/8110/laurus-nobilis-leaf-extract/>)（既取得の本文：肌の清涼感という化粧品用途） | 現行で支持 |  |
| ゲットウ葉エキス | 分類 (S1→S1) | ゲットウはショウガ科 | [Alpinia zerumbet Taxonomy](<https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:872083-1>)（既取得の本文：ゲットウはショウガ科） | 追加出典で支持 | 個別是正で追加済みの分類。 |
| ゲットウ葉エキス | 部位 (S1→S1) | 抽出するのは葉 | [Used plant parts／Type／ANTI-SEBUM](<https://cosmileeurope.eu/inci/detail/21480/alpinia-zerumbet-leaf-extract/>)（既取得の本文：葉の抽出物、皮脂ケア目的） | 現行で支持 |  |
| ゲットウ葉エキス | 作用対象 (U1,S2→U1,S2) | 皮脂が気になる肌に用いる化粧品 | [Used plant parts／Type／ANTI-SEBUM](<https://cosmileeurope.eu/inci/detail/21480/alpinia-zerumbet-leaf-extract/>)（既取得の本文：葉の抽出物、皮脂ケア目的） | 現行で支持 |  |
| ゲットウ葉エキス | 定義 (S3→) | 精油との比較 | [Used plant parts／Type／ANTI-SEBUM](<https://cosmileeurope.eu/inci/detail/21480/alpinia-zerumbet-leaf-extract/>)（既取得の本文：葉の抽出物、皮脂ケア目的） | 削除 | 個別是正で削除済み。出典は葉のエキスを定義し、異なる原料の精油までは確認していない。 |
| ゲンチアナエキス | 由来 (S1→S1) | ゲンチアナの抽出物 | [Plant name / Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/5824/gentiana-lutea-root-extract/>)（既取得の本文：ゲンチアナ・ルテアの根の抽出物）／[PDF32頁 No.776／医薬部外品規格の本質](<https://www.jcia.org/user/common/download/business/ingredients/drugexplain/qdlnl.pdf#page=32>)（既取得の本文：ゲンチアナ・ルテアの根と地下茎に当たる根茎を用いる規格） | 現行で支持 |  |
| ゲンチアナエキス | 部位 (S2→S2) | 化粧品原料の例はゲンチアナ・ルテアの根 | [Plant name / Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/5824/gentiana-lutea-root-extract/>)（既取得の本文：ゲンチアナ・ルテアの根の抽出物） | 現行で支持 |  |
| ゲンチアナエキス | 作用対象 (U1,S2→U1,S2) | 根のエキスの整肌 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/5824/gentiana-lutea-root-extract/>)（既取得の本文：肌の状態を整える） | 範囲を限定 | 化粧品用途が確認できた根のエキスに見出しも限定。 |
| ゲンチアナエキス | 規格 (N1→N1) | 医薬部外品の同名規格はゲンチアナ・ルテアの根と根茎 | [PDF32頁 No.776／医薬部外品規格の本質](<https://www.jcia.org/user/common/download/business/ingredients/drugexplain/qdlnl.pdf#page=32>)（既取得の本文：ゲンチアナ・ルテアの根と地下茎に当たる根茎を用いる規格） | 現行で支持 |  |
| ゲンノショウコエキス | 分類 (S1→S1) | ゲンノショウコはフウロソウ科 | [Accepted name／Other names](<https://mpns.science.kew.org/mpns-portal/plantDetail?dbs=wcsCmp&plantId=2824168>)（直接本文：Geranium thunbergii はフウロソウ科、ゲンノショウコの名を収載） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ゲンノショウコエキス | 部位 (S1,S2→S1,S2) | ゲンノショウコの花・葉・茎の抽出物 | [Plant name / Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/5841/geranium-thunbergii-flower-leaf-stem-extract/>)（既取得の本文：花・葉・茎由来の溶媒抽出物） | 現行で支持 |  |
| ゲンノショウコエキス | 作用対象 (U1,S2→U1,S2) | 同じ生育部位の抽出物を整肌に用いる | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/5841/geranium-thunbergii-flower-leaf-stem-extract/>)（既取得の本文：肌の状態を整える） | 範囲を限定 | 花・葉・茎の原料例と見出しに明記。 |
| 酵母培養上澄液 | 規格 (N1→S1) | 医薬部外品規格は酵母の培養液の上澄みのろ過物と定義 | [PDF33頁 連番812／520410](<https://www.jcia.org/user/common/download/business/ingredients/qdlnl.pdf#page=33>)（既取得の本文：医薬部外品規格の同名原料は酵母の培養上澄液をろ過したもの） | 範囲を限定 | 用途の根拠ではなく定義を確認し、本文へ。 |
| 酵母培養上澄液 | 作用対象 (U1,S1,S2,N2→U1,S2) | 薬用製品で同名原料を肌の保湿用の配合成分の一つとして使用 | [配合成分（保湿）の欄／注記／成分欄](<https://maison.kose.co.jp/site/onebykose/g/gMUUF/>)（直接本文：同じページが販促上の呼称と成分表示の対応を示し、同原料を含む数成分を保湿成分として記載） | 追加出典で支持 | 商品成分欄だけで判断せず、保湿欄と同名への注記を突き合わせ、保湿の配合例として従来の用途保留を解消。 |
| 酵母培養上澄液 | 注記 (→N1) | メーカーの「発酵ヒアルロン酸」は同製品の酵母培養上澄液の呼称 | [配合成分（保湿）の欄／注記／成分欄](<https://maison.kose.co.jp/site/onebykose/g/gMUUF/>)（直接本文：同じページが販促上の呼称と成分表示の対応を示し、同原料を含む数成分を保湿成分として記載） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 酵母培養上澄液 | 限定 (→N2) | 別原料のヒアルロン酸単体との化学的同一性や単体の作用は示さない | [PDF33頁 連番812／520410](<https://www.jcia.org/user/common/download/business/ingredients/qdlnl.pdf#page=33>)（既取得の本文：医薬部外品規格の同名原料は酵母の培養上澄液をろ過したもの）／[配合成分（保湿）の欄／注記／成分欄](<https://maison.kose.co.jp/site/onebykose/g/gMUUF/>)（直接本文：同じページが販促上の呼称と成分表示の対応を示し、同原料を含む数成分を保湿成分として記載） | 記録上の注意 | メーカーの個別配合例と原料規格の定義を区別。 |
| 香料 | 用途 (U1,S1,N1→U1,S1,N1) | 製品や肌への着香に用いる原料の総称 | [Perfume/fragrances 説明](<https://cosmileeurope.eu/inci/substancegroup/18/perfume-fragrances/>)（既取得の本文：化粧品用の香料には天然・半合成・合成、単独又は混合がある） | 現行で支持 |  |
| 香料 | 作用対象 (U1,S1→U1,S1) | 化粧品の他原料由来のにおいを目立ちにくくする | [Fragrances in Cosmetics／unscentedの説明](<https://www.fda.gov/cosmetics/cosmetic-ingredients/fragrances-cosmetics>)（直接本文：他成分のにおいを覆う、製品で目立つ香りを残さない場合もある） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 香料 | 由来 (S2→S2) | 天然・合成等を単独または混合で用いる | [Perfume/fragrances 説明](<https://cosmileeurope.eu/inci/substancegroup/18/perfume-fragrances/>)（既取得の本文：化粧品用の香料には天然・半合成・合成、単独又は混合がある） | 現行で支持 |  |
| 香料 | 注記 (S3,N2→S3,N2) | 香料という表示だけでは各成分の内訳がわからない | [全成分表示 方法 (6)](<https://www.mhlw.go.jp/web/t_doc?dataId=00ta7768&dataType=1&pageNo=1>)（直接本文：着香用の香料は香料と一括表示でき、個々の成分名は同表示内に現れない） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| コカミドプロピルベタイン | 構造 (S1→S1) | ヤシ油脂肪酸由来部分とベタイン型構造を持つ界面活性剤 | [PDF1頁 chemical structure／product attributes](<https://pt.stepan.com/content/dam/stepan-dot-com/webdam/website-product-documents/product-bulletins/surfactants/AMPHOSOLCG.pdf#page=1>)（直接本文：同一INCI、ヤシ油脂肪酸由来の部分、ベタイン構造と起泡補助、粘度調整用途） | 追加出典で支持 | 構造図で確認できる部分とし、配合での分子の向き等は推測しない。 |
| コカミドプロピルベタイン | 作用対象 (U1,S2→U1,S2) | 洗顔料・シャンプーで洗浄に使われる | [SURFACTANT - CLEANSING / Occurrence](<https://cosmileeurope.eu/inci/detail/3599/cocamidopropyl-betaine/>)（既取得の本文：皮膚と毛髪の洗浄、シャンプー等に使用される） | 現行で支持 |  |
| コカミドプロピルベタイン | 作用対象 (U1,S2→U1,S2) | 泡立ちを助ける | [SURFACTANT - FOAM BOOSTING](<https://cosmileeurope.eu/inci/detail/3599/cocamidopropyl-betaine/>)（既取得の本文：泡を増やしたり保ったりする） | 現行で支持 |  |
| コカミドプロピルベタイン | 作用対象 (S2→S2) | 製品の粘度を変える | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/3599/cocamidopropyl-betaine/>)（既取得の本文：化粧品自体の粘度を調整） | 範囲を限定 | 他原料との組み合わせが必須とはしない。 |
| ココイルアラニンナトリウム | 構造 (S1→S1) | 脂肪酸とアラニンが結びついたナトリウム塩 | [AMILITE ACS-12 / Molecular Structure / Characteristics](<https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-AMILITE-ACS-12-E-200729.pdf>)（既取得の本文：L-アラニンと脂肪酸からなるNa塩。メーカー例は洗顔料等で泡立ちに使用）／[Substance information / SURFACTANT CLEANSING](<https://cosmileeurope.eu/inci/detail/14706/sodium-cocoyl-alaninate/>)（既取得の本文：脂肪酸、アラニン、Na塩の成分情報と洗浄の用途） | 現行で支持 |  |
| ココイルアラニンナトリウム | 作用対象 (U1,S2→U1,S2) | 洗顔料で皮脂などの汚れを洗浄 | [AMILITE ACS-12 / Molecular Structure / Characteristics](<https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-AMILITE-ACS-12-E-200729.pdf>)（既取得の本文：L-アラニンと脂肪酸からなるNa塩。メーカー例は洗顔料等で泡立ちに使用）／[Substance information / SURFACTANT CLEANSING](<https://cosmileeurope.eu/inci/detail/14706/sodium-cocoyl-alaninate/>)（既取得の本文：脂肪酸、アラニン、Na塩の成分情報と洗浄の用途） | 現行で支持 |  |
| ココイルアラニンナトリウム | 作用対象 (U1,S2→U1,S3) | メーカー原料で洗浄時の泡立ちを助ける | [AMILITE ACS-12 / Molecular Structure / Characteristics](<https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-AMILITE-ACS-12-E-200729.pdf>)（既取得の本文：L-アラニンと脂肪酸からなるNa塩。メーカー例は洗顔料等で泡立ちに使用） | 範囲を限定 | 起泡用途だけメーカー例に限定。 |
| ココイルアルギニンエチルPCA | 構造 (S1→S1) | ヤシ油脂肪酸とアルギニンが結びついたエチルエステル | [同名成分の説明](<https://www.co-op.ne.jp/cosmetics/element/detail.html?CD=7240201>)（既取得の本文：ヤシ油脂肪酸とL-アルギニンを縮合、エチルエステル化、ピロリドンカルボン酸の塩） | 現行で支持 |  |
| ココイルアルギニンエチルPCA | 構造 (S1→S1) | そのPCA（ピロリドンカルボン酸）塩 | [同名成分の説明](<https://www.co-op.ne.jp/cosmetics/element/detail.html?CD=7240201>)（既取得の本文：ヤシ油脂肪酸とL-アルギニンを縮合、エチルエステル化、ピロリドンカルボン酸の塩） | 現行で支持 |  |
| ココイルアルギニンエチルPCA | 作用対象 (U1,S2→U1,S2) | 化粧品メーカーが保湿成分として配合 | [CAEの配合目的](<https://www.acseine.co.jp/shop/pages/counseling_ingredient_detail_702.aspx>)（既取得の本文：保湿成分の説明） | 範囲を限定 | メーカー配合例と見出しに明記。 |
| ココイルイセチオン酸ナトリウム | 構造 (S1→S1) | ヤシ油脂肪酸とイセチオン酸のエステルのNa塩 | [PDF10頁 表2 Sodium Cocoyl Isethionate行](<https://www.cir-safety.org/sites/default/files/iseth092013final.pdf#page=10>)（直接本文：ヤシ油脂肪酸とイセチオン酸のエステルのNa塩。洗浄用界面活性剤） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ココイルイセチオン酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 洗い流す化粧品で皮脂等の汚れを洗浄 | [SURFACTANT - CLEANSING／Background](<https://cosmileeurope.eu/inci/detail/14723/sodium-cocoyl-isethionate/>)（既取得の本文：界面活性剤が皮脂を水ですすぎやすくする） | 現行で支持 |  |
| コハク酸ジエチルヘキシル | 構造 (S1→S1) | コハク酸の2箇所に分岐型2-エチルヘキサノールがエステル結合 | [定義・構造と用途の表 Diethylhexyl Succinate行](<https://journals.sagepub.com/doi/full/10.1177/1091581812447203>)（直接本文：2-エチルヘキサノールとコハク酸のジエステル、エモリエントと溶剤） | 現行で支持 |  |
| コハク酸ジエチルヘキシル | 性状 (S1→S1) | 油性成分 | [Product details／Chemistry](<https://www.crodabeauty.com/en-gb/products/product/2505-crodamol_1_osu>)（直接本文：液状のエモリエントエステル原料） | 現行で支持 |  |
| コハク酸ジエチルヘキシル | 作用対象 (U1,S2→U1,S2) | 肌の感触をやわらかく整える | [定義・構造と用途の表 Diethylhexyl Succinate行](<https://journals.sagepub.com/doi/full/10.1177/1091581812447203>)（直接本文：2-エチルヘキサノールとコハク酸のジエステル、エモリエントと溶剤） | 現行で支持 |  |
| コハク酸ジエチルヘキシル | 作用対象 (U1,S2→U1,S2) | 製品の他の原料を溶かす溶剤 | [定義・構造と用途の表 Diethylhexyl Succinate行](<https://journals.sagepub.com/doi/full/10.1177/1091581812447203>)（直接本文：2-エチルヘキサノールとコハク酸のジエステル、エモリエントと溶剤） | 現行で支持 |  |
| コハク酸ジエトキシエチル | 構造 (S1→S1) | コハク酸の2箇所にエトキシエタノールがエステルとして結合 | [PDF1199頁 コハク酸ジエトキシエチルの定義／性状](<https://www.pmda.go.jp/files/000240227.pdf#page=1199>)（既取得の本文：コハク酸とエチレングリコールモノエチルエーテルのジエステル、無色の液） | 現行で支持 |  |
| コハク酸ジエトキシエチル | 規格 (S1→S2) | 医薬部外品の原料規格は液状 | [PDF1199頁 コハク酸ジエトキシエチルの定義／性状](<https://www.pmda.go.jp/files/000240227.pdf#page=1199>)（既取得の本文：コハク酸とエチレングリコールモノエチルエーテルのジエステル、無色の液） | 範囲を限定 | 性状は外原規で確認し、一般化粧品規格と同一視しない。 |
| コハク酸ジエトキシエチル | 作用対象 (U1,S2→U1,S3) | 製品中の原料を溶かす | [SOLVENT](<https://cosmileeurope.eu/inci/detail/4382/diethoxyethyl-succinate/>)（既取得の本文：化粧品の溶剤） | 現行で支持 |  |
| コメデンプン | 由来 (S1→S1) | 米から得られるデンプン | [Plant name / Type](<https://cosmileeurope.eu/inci/detail/9979/oryza-sativa-starch/>)（既取得の本文：Oryza sativa のデンプン） | 現行で支持 |  |
| コメデンプン | 作用対象 (U1,S2→U1,S2) | 製品中の成分を取り込む吸収用途 | [ABSORBENT](<https://cosmileeurope.eu/inci/detail/9979/oryza-sativa-starch/>)（既取得の本文：分散した物質を取り込む） | 範囲を限定 | 油・水のいずれにも同様に働くとの指定は、当該資料で示される一般用途の範囲を超える。 |
| コメデンプン | 作用対象 (U1,S2→U1,S2) | 粉状化粧品をまとめる | [BINDING](<https://cosmileeurope.eu/inci/detail/9979/oryza-sativa-starch/>)（既取得の本文：粉体を結合） | 現行で支持 |  |
| コメデンプン | 作用対象 (U1,S3→U1,S3) | 製品のかさを調整 | [BULKING](<https://cosmileeurope.eu/inci/detail/9979/oryza-sativa-starch/>)（既取得の本文：化粧品自体のかさ・密度の調整） | 現行で支持 |  |
| コメデンプン | 作用対象 (U1,S4→U1,S4) | 製品の粘度を調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/9979/oryza-sativa-starch/>)（既取得の本文：化粧品自体の粘度を調整） | 現行で支持 |  |
| コメヌカエキス | 由来 (S1→S1) | 精米時の米の表層を含む米ぬか由来 | [米ぬかとこめ油の説明](<https://www.maff.go.jp/j/syouan/keikaku/soukatu/okome_summary/04/functio_nality_07.html>)（直接本文：精米工程で米ぬかが発生し、米ぬかはこめ油の原料） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| コメヌカエキス | 製法 (S1→S1) | 米ぬかの抽出物 | [Plant / Plant parts / Type](<https://cosmileeurope.eu/inci/detail/9955/oryza-sativa-bran-extract/>)（既取得の本文：米のぬかの抽出物） | 現行で支持 |  |
| コメヌカエキス | 作用対象 (U1,S2→U1,S2) | 肌の整肌用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/9955/oryza-sativa-bran-extract/>)（既取得の本文：肌の状態を整える） | 現行で支持 |  |
| コメヌカエキス | 定義 (S3→S3) | 米ぬかの抽出物、由来油、ロウを別の原料として区別 | [米ぬかとこめ油の説明](<https://www.maff.go.jp/j/syouan/keikaku/soukatu/okome_summary/04/functio_nality_07.html>)（直接本文：精米工程で米ぬかが発生し、米ぬかはこめ油の原料）／[Plant / Plant parts / Type](<https://cosmileeurope.eu/inci/detail/9955/oryza-sativa-bran-extract/>)（既取得の本文：米のぬかの抽出物）／[表示名称／ライスワックス](<https://www.boso.co.jp/products/list/items.html?pdid1=59>)（直接本文：米ぬか由来の別原料であるコメヌカロウ） | 追加出典で支持 | 出典が特定しない搾油法は断定しない。 |
| コメヌカロウ | 由来 (S1→S1) | 米ぬかに含まれるロウを取り出した原料 | [INCI／ライスワックスの由来](<https://www.boso.co.jp/products/list/items.html?pdid1=59>)（直接本文：米ぬか油を精製する際に得るロウで、コメヌカロウの表示） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| コメヌカロウ | 性状 (S1→S1) | 固形のロウ | [Rice Bran Wax / Description](<https://doi.usp.org/USPFCC/FCC_F101073_03_01.html>)（直接本文：FCCで固体の硬い結晶性物質） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| コメヌカロウ | 作用対象 (U1,S2→U1,S2) | 肌の整肌用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/22413/oryza-sativa-bran-wax/>)（既取得の本文：肌の状態を整える） | 現行で支持 |  |
| コメヌカロウ | 定義 (S3→S3) | 米ぬかエキスと液状の米ぬか油とは区別 | [INCI／ライスワックスの由来](<https://www.boso.co.jp/products/list/items.html?pdid1=59>)（直接本文：米ぬか油を精製する際に得るロウで、コメヌカロウの表示）／[表示名称／物性](<https://www.tsuno.co.jp/products/fine-chemical/fine-chemicals/rice-bran-oil-biz/>)（直接本文：コメヌカ油は米ぬかから得た脂肪油で液状の原料例）／[Type / Used plant parts](<https://cosmileeurope.eu/inci/detail/9955/oryza-sativa-bran-extract/>)（既取得の本文：米ぬかの抽出物は別原料） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| コンフリーカルス培養エキス | 製法 (S1→S1) | コンフリーのカルス（細胞群）を培養しエキスにする | [Cultivation、Proven efficacy／INCI (EU/PCPC)](<https://mibellebiochemistry.com/phytocelltectm-symphytum>)（直接本文：コンフリーの培養細胞由来のエキス、混合原料の全組成と肌のなめらかさに関する用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| コンフリーカルス培養エキス | 作用対象 (U1,S2→U1,S2) | エキスを含む混合原料の、肌をなめらかに整えるメーカー用途 | [Cultivation、Proven efficacy／INCI (EU/PCPC)](<https://mibellebiochemistry.com/phytocelltectm-symphytum>)（直接本文：コンフリーの培養細胞由来のエキス、混合原料の全組成と肌のなめらかさに関する用途）／[原料の名称・評価例](<https://www.holstein.co.jp/products/cosmetics/phytocelltec-symphytum/>)（既取得の本文：同名の混合原料を肌の感触で評価） | 範囲を限定 | 混合原料の配合目的に限定。葉・根の直接抽出物を比較した実験とはしない。 |
| サイコエキスBS | 定義 (S1→S1) | 材料は資生堂の医薬部外品の成分欄でBSと表示 | [成分欄／配合目的の注記1](<https://www.shiseido.co.jp/dprogram/product/lotion_emulsion/vitalizing_clear_lotion/>)（既取得の本文：BS表示、サイコエキスとグリセリンの組み合わせを肌の保湿用に説明） | 現行で支持 |  |
| サイコエキスBS | 作用対象 (U1,S2,N1→U1,S2,N1) | 同社の製品ではサイコエキスとグリセリンの組み合わせが保湿用 | [成分欄／配合目的の注記1](<https://www.shiseido.co.jp/dprogram/product/lotion_emulsion/vitalizing_clear_lotion/>)（既取得の本文：BS表示、サイコエキスとグリセリンの組み合わせを肌の保湿用に説明） | 現行で支持 |  |
| サイコエキスBS | 限定 (N2→N2) | 同じ規格であることや単独効果を断定しない | [成分欄／配合目的の注記1](<https://www.shiseido.co.jp/dprogram/product/lotion_emulsion/vitalizing_clear_lotion/>)（既取得の本文：BS表示、サイコエキスとグリセリンの組み合わせを肌の保湿用に説明） | 記録上の注意 | 別規格や単体試験の資料は示されないという境界を保持。 |
| 酢酸ビニル・ビニルピロリドン共重合体 | 構造 (S1→S1) | 酢酸ビニルとビニルピロリドンの共重合体 | [PDF1頁 Chemical description・構造、整髪用途](<https://promo.basf.com/campaign/Projetos/CaringForYou/Documentos/Geral/Luviskol%C2%AE%20VA%2064%20Powder.pdf#page=1>)（直接本文：VPとVAの共重合体。整髪剤の皮膜形成・毛髪固定に使われるメーカー原料） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 酢酸ビニル・ビニルピロリドン共重合体 | 作用対象 (U1,S2→U1,S2) | 塗布した表面に皮膜をつくる | [FILM FORMING](<https://cosmileeurope.eu/inci/detail/16954/vp-va-copolymer/>)（既取得の本文：皮膚・毛髪等に皮膜形成） | 現行で支持 |  |
| 酢酸ビニル・ビニルピロリドン共重合体 | 作用対象 (S2→S2) | 整髪料で髪形を固定する用途 | [PDF1頁 Chemical description・構造、整髪用途](<https://promo.basf.com/campaign/Projetos/CaringForYou/Documentos/Geral/Luviskol%C2%AE%20VA%2064%20Powder.pdf#page=1>)（直接本文：VPとVAの共重合体。整髪剤の皮膜形成・毛髪固定に使われるメーカー原料） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 酢酸ビニル・ビニルピロリドン共重合体 | 作用対象 (U1,S2→U1,S2) | 粉状の製品をまとめる | [BINDING](<https://cosmileeurope.eu/inci/detail/16954/vp-va-copolymer/>)（既取得の本文：粉状製品の成分をまとめる） | 現行で支持 |  |
| サクラ葉エキス | 部位 (S1,S2→S1) | 原料は桜の葉、例はソメイヨシノ | [サクラエキス B / 原料植物 / 概要](<https://www.ichimaru.co.jp/dev/cosmetics/248>)（既取得の本文：ソメイヨシノの葉から得たエキスを原料例として掲載） | 範囲を限定 | メーカーが異なる二例を同じ種・規格とみなさない。 |
| サクラ葉エキス | 作用対象 (U1,S2→U1,S2) | 資生堂製品で他成分と肌を保湿する例 | [HAKU 配合目的と注3](<https://www.shiseido.co.jp/sw/onlinestore/campaign/haku/all/20261201/>)（既取得の本文：サクラ葉エキスをバラ等とともに配合する保湿成分の例） | 範囲を限定 | 見出しも製品例に限定。 |
| サッカロミセス培養溶解質液 | 製法 (S1→S1) | サッカロミセス属の酵母の培養で得たものを溶解してろ過 | [Saccharomyces Ferment Lysate Filtrate / 由来・定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=5006>)（直接本文：酵母の培養・発酵で得た生成物を溶解してからろ過）／[Substance information](<https://cosmileeurope.eu/inci/detail/13946/saccharomyces-ferment-lysate-filtrate/>)（既取得の本文：サッカロミセス属酵母の発酵と溶解物の説明） | 追加出典で支持 | 特定の成分が回収されるとの断定はせず工程の区別を維持。 |
| サッカロミセス培養溶解質液 | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ配合目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/13946/saccharomyces-ferment-lysate-filtrate/>)（既取得の本文：肌の状態を整える） | 現行で支持 |  |
| サッカロミセス培養溶解質液 | 規格 (S3→S3) | 溶解を指定しない酵母培養ろ過液は別原料 | [Saccharomyces Ferment Lysate Filtrate / 由来・定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=5006>)（直接本文：酵母の培養・発酵で得た生成物を溶解してからろ過）／[Saccharomyces Ferment Filtrate / 由来・定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=5004>)（直接本文：培養発酵生成物をろ過する別原料の定義。溶解を指定しない） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| サトウカエデエキス | 由来 (S1→S1) | サトウカエデの抽出物 | [Plant / Type](<https://cosmileeurope.eu/inci/detail/194/acer-saccharum-extract/>)（既取得の本文：同種の溶媒抽出物） | 現行で支持 |  |
| サトウカエデエキス | 定義 (S1,S2→S1,S2) | サトウカエデは食用シロップの原料でもあるが抽出物はシロップそのものではない | [Sugar maple / Special Uses](<https://research.fs.usda.gov/silvics/sugar-maple>)（直接本文：Acer saccharum の樹液を濃縮したものがメープルシロップ）／[Plant / Type](<https://cosmileeurope.eu/inci/detail/194/acer-saccharum-extract/>)（既取得の本文：同種の溶媒抽出物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| サトウカエデエキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに整える | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/194/acer-saccharum-extract/>)（既取得の本文：肌の状態を整える） | 現行で支持 |  |
| サトウキビエキス | 由来 (S1→S1) | サトウキビから得る抽出物 | [Plant / Type](<https://cosmileeurope.eu/inci/detail/14058/saccharum-officinarum-extract/>)（既取得の本文：サトウキビ抽出物） | 現行で支持 |  |
| サトウキビエキス | 作用対象 (U1,S2→U1,S2) | 肌のうるおいを保つ | [MOISTURISING](<https://cosmileeurope.eu/inci/detail/14058/saccharum-officinarum-extract/>)（既取得の本文：肌の水分に関する目的） | 現行で支持 |  |
| サトウキビエキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/14058/saccharum-officinarum-extract/>)（既取得の本文：肌の状態を整える） | 現行で支持 |  |
| サトウキビエキス | 定義 (S3→S3) | 植物の抽出物は精製砂糖そのものとは異なる | [Sugar / Refined sugar](<https://dts.fsa.usda.gov/programs-and-services/economic-and-policy-analysis/dairy-and-sweeteners-analysis/sugar-glossary/index>)（直接本文：サトウキビ等に由来する砂糖、精製して得た結晶糖の分類）／[Plant / Type](<https://cosmileeurope.eu/inci/detail/14058/saccharum-officinarum-extract/>)（既取得の本文：サトウキビ抽出物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| サボンソウエキス | 由来 (S1→S1) | サボンソウから得るエキス | [Name / Used plant parts / Type / CLEANSING](<https://cosmileeurope.eu/inci/detail/14158/saponaria-officinalis-leaf-extract/>)（既取得の本文：サボンソウの葉の抽出物の洗浄用途） | 現行で支持 |  |
| サボンソウエキス | 部位 (S2→S2) | 例に挙げたエキスの原料は葉 | [Name / Used plant parts / Type / CLEANSING](<https://cosmileeurope.eu/inci/detail/14158/saponaria-officinalis-leaf-extract/>)（既取得の本文：サボンソウの葉の抽出物の洗浄用途） | 現行で支持 |  |
| サボンソウエキス | 作用対象 (U1,S2→U1,S2) | 葉エキスを洗浄に用いる | [Name / Used plant parts / Type / CLEANSING](<https://cosmileeurope.eu/inci/detail/14158/saponaria-officinalis-leaf-extract/>)（既取得の本文：サボンソウの葉の抽出物の洗浄用途） | 範囲を限定 | 別の部位は同一用途とみなさず見出しに範囲を明示。 |
| サボンソウエキス | 定義 (S3→S3) | 植物の葉エキスは脂肪酸のアルカリ塩の石けんと別の原料 | [Name / Used plant parts / Type / CLEANSING](<https://cosmileeurope.eu/inci/detail/14158/saponaria-officinalis-leaf-extract/>)（既取得の本文：サボンソウの葉の抽出物の洗浄用途）／[PDF66頁 表4-40 石けんの定義](<https://www.meti.go.jp/meti_lib/report/2021FY/000140.pdf#page=66>)（直接本文：石けんの主成分は脂肪酸のアルカリ金属塩） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| サリチル酸亜鉛 | 構造 (S1→S1) | サリチル酸と亜鉛からなる塩 | [Chemical names / structure](<https://pubchem.ncbi.nlm.nih.gov/compound/54693468>)（直接本文：サリチル酸の亜鉛塩を化学名と構造で示す） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| サリチル酸亜鉛 | 作用対象 (U1,S2→U1,S2) | 化粧品で微生物の増殖を抑える用途 | [ANTIMICROBIAL](<https://cosmileeurope.eu/inci/detail/17143/zinc-salicylate/>)（既取得の本文：細菌・真菌などの増殖抑制） | 現行で支持 |  |
| サリチル酸亜鉛 | 定義 (S3→S3) | サリチル酸単体とは別の物質 | [Chemical names / structure](<https://pubchem.ncbi.nlm.nih.gov/compound/54693468>)（直接本文：サリチル酸の亜鉛塩を化学名と構造で示す） | 範囲を限定 | 用途の一致・不一致ではなく物質の違いに限定。 |
| 酸化クロム | 定義 (S1→S1) | 酸化クロム(III)は緑色をつける無機顔料 | [§73.2327(a)／(b)](<https://www.govinfo.gov/content/pkg/CFR-2024-title21-vol1/xhtml/CFR-2024-title21-vol1-sec73-2327.html>)（直接本文：緑色顔料は主に酸化クロム(III)（Cr2O3）で外用化粧品の着色に使う） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 酸化クロム | 作用対象 (U1,S2→U1,S2) | メイク等の製品の着色 | [§73.2327(a)／(b)](<https://www.govinfo.gov/content/pkg/CFR-2024-title21-vol1/xhtml/CFR-2024-title21-vol1-sec73-2327.html>)（直接本文：緑色顔料は主に酸化クロム(III)（Cr2O3）で外用化粧品の着色に使う）／[Name / COSMETIC COLORANT](<https://cosmileeurope.eu/inci/detail/3298/ci-77288/>)（既取得の本文：緑色のCI 77288、化粧品着色） | 現行で支持 |  |
| 酸化クロム | 限定 (S3→S3) | すべてのクロム化合物を指すわけではない | [§73.2327(a)／(b)](<https://www.govinfo.gov/content/pkg/CFR-2024-title21-vol1/xhtml/CFR-2024-title21-vol1-sec73-2327.html>)（直接本文：緑色顔料は主に酸化クロム(III)（Cr2O3）で外用化粧品の着色に使う） | 記録上の注意 | 異なる物質の用途を区別。 |
| 酸化スズ | 構造 (S1→S1) | スズと酸素からなる無機粉体 | [分子式／Chemical and Physical Properties](<https://pubchem.ncbi.nlm.nih.gov/compound/Tin-oxide-_SnO2>)（直接本文：二酸化スズはスズと酸素で構成され粉体で存在） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 酸化スズ | 作用対象 (U1,S2→U1,S2) | 化粧品自体のかさを調整 | [BULKING](<https://cosmileeurope.eu/inci/detail/16202/tin-oxide/>)（既取得の本文：化粧品のかさを調整） | 範囲を限定 | 用途を曖昧にする「基剤」ではなく機能を明示。 |
| 酸化スズ | 作用対象 (U1,S2→U1,S2) | 化粧品の透明感を抑えて不透明にする | [OPACIFYING](<https://cosmileeurope.eu/inci/detail/16202/tin-oxide/>)（既取得の本文：製品自体を不透明化） | 範囲を限定 | 光学機序ではなく目的に限定。 |
| 酸化鉄 | 構造 (S1→S1) | 鉄と酸素を主成分とする無機着色材群 | [§73.2250 Identity / Uses](<https://www.govinfo.gov/content/pkg/CFR-2024-title21-vol1/xhtml/CFR-2024-title21-vol1-sec73-2250.html>)（直接本文：酸化鉄、含水酸化鉄を主とした化粧品用着色材） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 酸化鉄 | 性状 (S2→S2) | 赤・黄・黒などの種類がある | [段落 (B) 酸化鉄と化粧品の例](<https://patents.google.com/patent/JP6815066B2/ja>)（直接本文：赤黄黒の酸化鉄を単独又は組み合わせて使う処方） | 現行で支持 |  |
| 酸化鉄 | 作用対象 (U1,S2→U1,S2) | メイク用品の色を作るために単独または組み合わせる | [§73.2250 Identity / Uses](<https://www.govinfo.gov/content/pkg/CFR-2024-title21-vol1/xhtml/CFR-2024-title21-vol1-sec73-2250.html>)（直接本文：酸化鉄、含水酸化鉄を主とした化粧品用着色材）／[段落 (B) 酸化鉄と化粧品の例](<https://patents.google.com/patent/JP6815066B2/ja>)（直接本文：赤黄黒の酸化鉄を単独又は組み合わせて使う処方） | 範囲を限定 | 必ず組み合わせるという含意を避ける。 |
| 酸化マグネシウム | 構造 (S1→S1) | マグネシウムと酸素の無機成分で粉体形態もある | [PDF7頁 Magnesium Oxide／Description](<https://www.mhlw.go.jp/content/11120000/001372349.pdf#page=7>)（直接本文：MgO。白い粉または粒の形態を示す） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 酸化マグネシウム | 作用対象 (U1,S2→U1,S2) | 製品中にある成分を吸収する | [ABSORBENT](<https://cosmileeurope.eu/inci/detail/8548/magnesium-oxide/>)（既取得の本文：分散した物質を取り込む） | 範囲を限定 | 液体に限る根拠はないので対象を限定しすぎない。 |
| 酸化マグネシウム | 作用対象 (U1,S2→U1,S2) | 製品の酸性・アルカリ性の度合いを調整する | [BUFFERING](<https://cosmileeurope.eu/inci/detail/8548/magnesium-oxide/>)（既取得の本文：化粧品自体のpH調整） | 現行で支持 |  |
| サンシュユ果実エキス | 分類 (S1→S1) | サンシュユはミズキ科 | [Taxonomy / Family](<https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A271629-1>)（直接本文：サンシュユの科はミズキ科） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| サンシュユ果実エキス | 部位 (S1→S1) | サンシュユの果実由来の抽出物 | [Plant name / Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/3848/cornus-officinalis-fruit-extract/>)（既取得の本文：同一名の果実の抽出物） | 現行で支持 |  |
| サンシュユ果実エキス | 作用対象 (U1,S2→U1,S2) | 果実エキスは肌の整肌目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/3848/cornus-officinalis-fruit-extract/>)（既取得の本文：皮膚の状態を保つ用途） | 現行で支持 |  |
| サンショウエキス | 分類 (S1→S1) | サンショウはミカン科 | [Taxonomy / Family](<https://powo.science.kew.org/taxon/775951-1>)（直接本文：サンショウの科はミカン科） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| サンショウエキス | 部位 (S1,S2→S1,S2) | サンショウの果実由来の抽出物 | [Plant name / Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/17057/zanthoxylum-piperitum-fruit-extract/>)（既取得の本文：同一名の果実の抽出物） | 現行で支持 |  |
| サンショウエキス | 作用対象 (U1,S2→U1,S2) | 果実エキスは肌の整肌目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/17057/zanthoxylum-piperitum-fruit-extract/>)（既取得の本文：皮膚の状態を保つ用途） | 範囲を限定 | 果実のエキス例に見出しも限定。 |
| サンショウエキス | 製法 (S3→S3) | 果実エキスはサンショウの精油と別の原料 | [Plant name / Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/17057/zanthoxylum-piperitum-fruit-extract/>)（既取得の本文：同一名の果実の抽出物）／[PDF44頁 3・7・18](<https://jffma-jp.org/wp/wp-content/themes/jffma/img/profile/overview/ct_part02_07.pdf#page=44>)（直接本文：サンショウ果実の精油は蒸留で得る原料） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ジ(カプリル酸/カプリン酸)プロパンジオール | 構造 (S1→S1) | プロパンジオールとカプリル酸・カプリン酸のエステル | [成分Bの定義](<https://patents.google.com/patent/JP2020007379A/en>)（直接本文：1,3-プロパンジオールと混合脂肪酸とのジエステル、同名の市販原料例） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ジ(カプリル酸/カプリン酸)プロパンジオール | 性状 (S1→S2) | 粘りの少ない原料例 | [サラコスPR-85 概要／用途](<https://finechemical-cosmetics.nisshin-oillio.com/product/detail/413/>)（直接本文：同じ表示の油剤で低粘度、クレンジング向け） | 範囲を限定 | 一般規格ではなくメーカー原料の特徴に限定。 |
| ジ(カプリル酸/カプリン酸)プロパンジオール | 作用対象 (U1,S2→U1,S2) | 油性基剤として処方しメイク等の油性汚れとなじませる | [サラコスPR-85 概要／用途](<https://finechemical-cosmetics.nisshin-oillio.com/product/detail/413/>)（直接本文：同じ表示の油剤で低粘度、クレンジング向け）／[サラコスPR-85 原料とメイクアップのクレンジング例](<https://column.cosfa.co.jp/materials/2358/>)（直接本文：同じ表示名の原料をメイクとなじむ油性成分として説明） | 範囲を限定 | メーカーのクレンジング用油剤の例であると明示。 |
| ジ(カプリル酸/カプリン酸)プロピレングリコール | 構造 (S1→S1) | カプリル酸・カプリン酸のプロピレングリコールジエステルの混合物 | [表1 Propylene Glycol Dicaprylate/Dicaprate行](<https://www.cir-safety.org/sites/default/files/PGEste_122014_FR.pdf>)（既取得の本文：プロピレングリコールとカプリル酸・カプリン酸のジエステルの混合物、整肌剤の閉塞性用途） | 現行で支持 |  |
| ジ(カプリル酸/カプリン酸)プロピレングリコール | 作用対象 (U1,S2→U1,S2) | 肌表面を覆い、肌から水分が蒸発しにくくする配合目的 | [表1 Propylene Glycol Dicaprylate/Dicaprate行](<https://www.cir-safety.org/sites/default/files/PGEste_122014_FR.pdf>)（既取得の本文：プロピレングリコールとカプリル酸・カプリン酸のジエステルの混合物、整肌剤の閉塞性用途）／[PDF3頁 SKIN CONDITIONING - OCCLUSIVE](<https://api.tech.ec.europa.eu/cosing20/1.0/api/functions/export-pdf#page=3>)（直接本文：肌表面から水分が蒸発するのを遅らせる機能の定義） | 追加出典で支持 | 製品自身の水分保持ではなく皮膚を対象とする機能。 |
| ジイソステアリン酸グリセリル | 構造 (S1→S1) | グリセリンとイソステアリン酸2つからなる油性エステル | [PDF40頁 連番972／504151](<https://www.jcia.org/user/common/download/business/ingredients/qdlnl.pdf#page=40>)（既取得の本文：イソステアリン酸とグリセリンのジエステル）／[EMALEX GWIS-200EX／INCI／原料用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GWIS-200EX>)（既取得の本文：同一INCI、クレンジングオイルやW/Oクリームの油相用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ジイソステアリン酸グリセリル | 用途 (U1,S2→U1,S2) | クレンジングオイル・クリームの油相に使うメーカー原料例 | [EMALEX GWIS-200EX／INCI／原料用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GWIS-200EX>)（既取得の本文：同一INCI、クレンジングオイルやW/Oクリームの油相用途） | 範囲を限定 | 剤型が出典の用途範囲に一致するよう見出しに限定。 |
| ジイソステアリン酸ポリエチレングリコール | 構造 (S1→S1) | PEGにイソステアリン酸が2つ結合する成分群 | [PEG-di-ISの原料表（PEG-8、PEG-12）](<https://www.nihon-emulsion.co.jp/products/emalex/emalex_pegdi-is?lang=en>)（直接本文：PEGジイソステアリン酸エステルのグループの例と、水油へのなじみやすさの指標HLBの比較）／[EMALEX 400di-IS 原料説明／用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20400di-IS>)（既取得の本文：PEG-8原料をクレンジングオイルの分散・可溶化剤と記載） | 範囲を限定 | 結合位置の追加断定を避け、同じジエステルの原料群と説明。 |
| ジイソステアリン酸ポリエチレングリコール | 作用対象 (U1,S2→U1,S2) | PEG-8の例では製品の水油の乳化 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/11075/peg-8-diisostearate/>)（既取得の本文：PEG-8の乳化目的） | 範囲を限定 | 見出しもPEG-8の用途例。 |
| ジイソステアリン酸ポリエチレングリコール | 作用対象 (U1,S2→U1,S2) | PEG-8の例ではクレンジングで成分を分散・可溶化 | [EMALEX 400di-IS 原料説明／用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20400di-IS>)（既取得の本文：PEG-8原料をクレンジングオイルの分散・可溶化剤と記載） | 現行で支持 |  |
| ジイソステアリン酸ポリエチレングリコール | 性状 (S3→S3) | PEG鎖長が異なり水油へのなじみやすさの指標も違うメーカー例 | [PEG-di-ISの原料表（PEG-8、PEG-12）](<https://www.nihon-emulsion.co.jp/products/emalex/emalex_pegdi-is?lang=en>)（直接本文：PEGジイソステアリン酸エステルのグループの例と、水油へのなじみやすさの指標HLBの比較） | 追加出典で支持 | PEG-8と-12の実際の指標を照合。 |
| ジイソステアリン酸ポリグリセリル | 構造 (S1→S1) | ポリグリセリンと分岐脂肪酸イソステアリン酸のジエステル | [表3 Polyglyceryl-2 Diisostearate行・Polyglyceryl-10 Diisostearate行／製法節](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：イソステアリン酸2つとのエステル、ポリグリセリン数字は平均、当該2種は乳化・エモリエント用途） | 現行で支持 |  |
| ジイソステアリン酸ポリグリセリル | 作用対象 (U1,S2→U1,S2) | 水と油を乳化 | [表3 Polyglyceryl-2 Diisostearate行・Polyglyceryl-10 Diisostearate行／製法節](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：イソステアリン酸2つとのエステル、ポリグリセリン数字は平均、当該2種は乳化・エモリエント用途） | 範囲を限定 | 確認したポリグリセリル-2・-10の用途例に見出しを限定。 |
| ジイソステアリン酸ポリグリセリル | 作用対象 (U1,S2→U1,S2) | 油分で肌の感触を整える用途 | [表3 Polyglyceryl-2 Diisostearate行・Polyglyceryl-10 Diisostearate行／製法節](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：イソステアリン酸2つとのエステル、ポリグリセリン数字は平均、当該2種は乳化・エモリエント用途） | 現行で支持 |  |
| ジイソステアリン酸ポリグリセリル | 規格 (N1→N1) | ポリグリセリンの平均長さが異なる規格が含まれる | [表3 Polyglyceryl-2 Diisostearate行・Polyglyceryl-10 Diisostearate行／製法節](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：イソステアリン酸2つとのエステル、ポリグリセリン数字は平均、当該2種は乳化・エモリエント用途） | 現行で支持 |  |
| ジイソステアリン酸ポリグリセリル | 性状 (N2→) | 規格間の水や油へのなじみ方の一般化 | [表3 Polyglyceryl-2 Diisostearate行・Polyglyceryl-10 Diisostearate行／製法節](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：イソステアリン酸2つとのエステル、ポリグリセリン数字は平均、当該2種は乳化・エモリエント用途） | 削除 | 鎖長と用途は個別行で示すが、商品群全般の親水親油性の差はこの出典では直接示さない。 |
| ジエチルアミノヒドロキシベンゾイル安息香酸ヘキシル | 定義 (S1→S1) | DHHBと呼ばれる有機の紫外線吸収剤 | [Background information / UV FILTER](<https://cosmileeurope.eu/inci/detail/4397/diethylamino-hydroxybenzoyl-hexyl-benzoate/>)（既取得の本文：DHHBという略称、UVAを吸収する有機剤。日焼け止めその他の皮膚等を紫外線から守る目的） | 現行で支持 |  |
| ジエチルアミノヒドロキシベンゾイル安息香酸ヘキシル | 作用対象 (U1,S1,S2→U1,S1,S2) | UVAを吸収して日焼け止めなどで肌の紫外線防御に用いる | [Background information / UV FILTER](<https://cosmileeurope.eu/inci/detail/4397/diethylamino-hydroxybenzoyl-hexyl-benzoate/>)（既取得の本文：DHHBという略称、UVAを吸収する有機剤。日焼け止めその他の皮膚等を紫外線から守る目的） | 現行で支持 |  |
| ジエチルアミノヒドロキシベンゾイル安息香酸ヘキシル | 作用対象 (S2→U1,S2) | 製品自体を光による変化から守る光安定化 | [LIGHT STABILIZER](<https://cosmileeurope.eu/inci/detail/4397/diethylamino-hydroxybenzoyl-hexyl-benzoate/>)（既取得の本文：化粧品自体を光による劣化から保護） | 範囲を限定 | 人体と製品を区別して見出しにも用途を記載。 |
| ジェランガム | 製法 (S1→S1) | 細菌の発酵で得る多糖類 | [PDF19頁 表1 Gellan Gum行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：発酵由来の多糖、乳化安定、水相の粘度増加） | 現行で支持 |  |
| ジェランガム | 作用対象 (U1,S2→U1,S2) | 水を含む製品の増粘 | [PDF19頁 表1 Gellan Gum行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：発酵由来の多糖、乳化安定、水相の粘度増加） | 現行で支持 |  |
| ジェランガム | 作用対象 (U1,S2→U1,S2) | 乳化製品が分離しにくくする | [PDF19頁 表1 Gellan Gum行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：発酵由来の多糖、乳化安定、水相の粘度増加） | 現行で支持 |  |
| ジオレイン酸ポリグリセリル-10 | 構造 (S1→S1) | 平均で10のグリセリンがつながるポリグリセリン | [PDF46頁 表3 Polyglyceryl-10 Dioleate行／製法節](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：ポリグリセリン10の平均重合度、オレイン酸ジエステル、乳化とエモリエント） | 現行で支持 |  |
| ジオレイン酸ポリグリセリル-10 | 構造 (S1→S1) | オレイン酸が2つ結びつくジエステル | [PDF46頁 表3 Polyglyceryl-10 Dioleate行／製法節](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：ポリグリセリン10の平均重合度、オレイン酸ジエステル、乳化とエモリエント） | 現行で支持 |  |
| ジオレイン酸ポリグリセリル-10 | 作用対象 (U1,S2→U1,S2) | 水と油の乳化 | [PDF46頁 表3 Polyglyceryl-10 Dioleate行／製法節](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：ポリグリセリン10の平均重合度、オレイン酸ジエステル、乳化とエモリエント） | 範囲を限定 | 親水・親油の分子内帰属の断定をせず機能の説明に整理。 |
| ジオレイン酸ポリグリセリル-10 | 作用対象 (U1,S2→U1,S2) | 肌を柔らかくなめらかに保つ | [PDF46頁 表3 Polyglyceryl-10 Dioleate行／製法節](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：ポリグリセリン10の平均重合度、オレイン酸ジエステル、乳化とエモリエント） | 現行で支持 |  |
| ジオレス-8リン酸ナトリウム | 構造 (S1→S1) | オレイルアルコールに由来する部分とポリオキシエチレン鎖のあるリン酸エステルNa塩 | [聚氧乙烯烷基醚磷酸酯 NIKKOL DOP-8NV行](<https://www.nikkol.cn/index.asp?categoryid=69&page=category>)（既取得の本文：オレイルアルコールのポリオキシエチレンエーテルを含むリン酸エステルのナトリウム塩） | 範囲を限定 | 分子部分の性質ではなく、資料に明示された構造に限定。 |
| ジオレス-8リン酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 水性・油性成分を含む製品に界面活性剤として配合する処方例 | [［1-1］調製例1・2／表1の材料「イオン性界面活性剤1」](<https://patents.google.com/patent/WO2025205042A1/ja>)（直接本文：ジオレス-8リン酸Naを含水性・油性成分を含む外用剤に配合） | 範囲を限定 | 完成処方の結果を単体の作用に読み替えず、処方例と見出しに明記。 |
| ジカプリリルエーテル | 構造 (S1→S1) | 2本の炭素8個の鎖を酸素原子で結んだ油性成分 | [分子式／Dioctyl ether 構造](<https://pubchem.ncbi.nlm.nih.gov/compound/12399>)（直接本文：炭素8つの鎖が酸素をはさんで二つ結合しているエーテル）／[Cetiol OE／INCI／Emollient](<https://care360.basf.com/global/en/Product-Finder/30527880>)（直接本文：同一INCIの化粧品用エモリエント油剤） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ジカプリリルエーテル | 作用対象 (U1,S2→U1,S2) | 肌をなめらかに保つ | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/4342/dicaprylyl-ether/>)（既取得の本文：肌をなめらかに整える用途） | 現行で支持 |  |
| ジカプリリルエーテル | 作用対象 (U1,S2→U1,S2) | 化粧品の他の原料を溶かす | [SOLVENT](<https://cosmileeurope.eu/inci/detail/4342/dicaprylyl-ether/>)（既取得の本文：他成分を溶かす溶剤） | 範囲を限定 | 油性原料だけに限る形ではない。 |
| ジカプリン酸ネオペンチルグリコール | 構造 (S1→S1) | ネオペンチルグリコールとカプリン酸が2つ結合するエステル | [原料名／由来・定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=2226>)（直接本文：ネオペンチルグリコールとカプリン酸のジエステル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ジカプリン酸ネオペンチルグリコール | 性状 (S1→S2) | メーカー原料例で粘りが少なく広がりやすい油剤 | [Vistanol NPGC／INCI／Verification](<https://seiwakasei.jp/en/product/seiwa_product/vistanol>)（既取得の本文：同一原料の低粘度・広がりやすさ・スキンケアとメイク用の感触評価） | 範囲を限定 | メーカー原料の性状を例に限定。 |
| ジカプリン酸ネオペンチルグリコール | 作用対象 (U1,S2→U1,S2) | スキンケアやメイク製品の感触を調整 | [Vistanol NPGC／INCI／Verification](<https://seiwakasei.jp/en/product/seiwa_product/vistanol>)（既取得の本文：同一原料の低粘度・広がりやすさ・スキンケアとメイク用の感触評価） | 範囲を限定 | 比較条件を超え一律に油っぽさが減るとはしない。 |
| ジカプリン酸プロピレングリコール | 構造 (S1→S1) | プロピレングリコールにカプリン酸2つが結合したエステル | [表1 Propylene Glycol Dicaprate行](<https://www.cir-safety.org/sites/default/files/PGEste_122014_FR.pdf>)（既取得の本文：プロピレングリコールとカプリン酸のジエステル、閉塞性と乳化） | 現行で支持 |  |
| ジカプリン酸プロピレングリコール | 作用対象 (U1,S2→U1,S2) | 肌表面からの水分蒸発を抑える整肌用途 | [表1 Propylene Glycol Dicaprate行](<https://www.cir-safety.org/sites/default/files/PGEste_122014_FR.pdf>)（既取得の本文：プロピレングリコールとカプリン酸のジエステル、閉塞性と乳化）／[PDF3頁 SKIN CONDITIONING - OCCLUSIVE](<https://api.tech.ec.europa.eu/cosing20/1.0/api/functions/export-pdf#page=3>)（直接本文：肌表面から水分が蒸発するのを遅らせる機能の定義） | 追加出典で支持 | 機能名からの推測でなくCosIngの定義で作用対象を確認。 |
| ジカプリン酸プロピレングリコール | 作用対象 (U1,S2→U1,S2) | 製品の水と油の乳化 | [表1 Propylene Glycol Dicaprate行](<https://www.cir-safety.org/sites/default/files/PGEste_122014_FR.pdf>)（既取得の本文：プロピレングリコールとカプリン酸のジエステル、閉塞性と乳化） | 現行で支持 |  |
| ジカプリン酸ポリグリセリル-6 | 構造 (S1→S1) | 平均でグリセリンが6個つながる | [Method of Manufacture](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：数字はグリセリンの鎖長の平均） | 現行で支持 |  |
| ジカプリン酸ポリグリセリル-6 | 構造 (S1→S1) | カプリン酸が2つ結合したジエステル | [由来と定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=8638>)（直接本文：カプリン酸とポリグリセリン-6のジエステル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ジカプリン酸ポリグリセリル-6 | 作用対象 (U1,S2→U1,S2) | 化粧品の水と油の乳化 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/12252/polyglyceryl-6-dicaprate/>)（既取得の本文：乳化用途） | 現行で支持 |  |
| シクロデキストリン | 由来 (S1→S1) | 出発原料はデンプン | [Substance information / ABSORBENT](<https://cosmileeurope.eu/inci/detail/4013/cyclodextrin/>)（既取得の本文：デンプン由来。取り込み用途） | 現行で支持 |  |
| シクロデキストリン | 構造 (S1→S1) | ブドウ糖が環状につながる | [PDF4頁 Introduction / Fig. 1](<https://www.ema.europa.eu/en/documents/scientific-guideline/questions-and-answers-cyclodextrins-used-excipients-medicinal-products-human-use_en.pdf#page=4>)（既取得の本文：ブドウ糖が環を作ってつながり、適合する分子を内側に取り込む） | 現行で支持 |  |
| シクロデキストリン | 性状 (U1,S2→U1,S2) | 環の内側に収まる分子を取り込む | [PDF4頁 Introduction / Fig. 1](<https://www.ema.europa.eu/en/documents/scientific-guideline/questions-and-answers-cyclodextrins-used-excipients-medicinal-products-human-use_en.pdf#page=4>)（既取得の本文：ブドウ糖が環を作ってつながり、適合する分子を内側に取り込む）／[Substance information / ABSORBENT](<https://cosmileeurope.eu/inci/detail/4013/cyclodextrin/>)（既取得の本文：デンプン由来。取り込み用途） | 現行で支持 |  |
| シクロデキストリン | 作用対象 (U1,S2→U1,S2) | 化粧品中の香料を保持するメーカー原料例 | [INCI / Functional properties / perfume release](<https://www.roquette.com/cosmetics/product-catalog/beaute-by-roquette-cd-102>)（直接本文：同じINCIの環状成分の香料保持と放出調整用途） | 追加出典で支持 | 原料例で確認できた保持と、分子取り込みの一般的な性質を区別。 |
| シクロヘキサンジカルボン酸ビスエトキシジグリコール | 構造 (S1→S1) | シクロヘキサンジカルボン酸とエトキシジグリコールのエステル | [成分Aの定義／INCI](<https://patents.google.com/patent/JP2016044180A/en>)（直接本文：シクロヘキサン-1,4-ジカルボン酸とジエチレングリコールモノエチルエーテルのジエステル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| シクロヘキサンジカルボン酸ビスエトキシジグリコール | 作用対象 (U1,S2→U1,S2) | 製品そのものの水分を保つ | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/1741/bis-ethoxydiglycol-cyclohexane-1-4-dicarboxylate/>)（既取得の本文：肌ではなく化粧品の保水） | 現行で支持 |  |
| シクロヘキサンジカルボン酸ビスエトキシジグリコール | 作用対象 (U1,S2→U1,S2) | 製品に混ざった水と油の乳化安定 | [EMULSION STABILISING](<https://cosmileeurope.eu/inci/detail/1741/bis-ethoxydiglycol-cyclohexane-1-4-dicarboxylate/>)（既取得の本文：製品の乳化を安定化） | 現行で支持 |  |
| シクロヘキサンジカルボン酸ビスエトキシジグリコール | 構造 (N1→N1) | 1,4はシクロヘキサン環への結合位置 | [成分Aの定義／INCI](<https://patents.google.com/patent/JP2016044180A/en>)（直接本文：シクロヘキサン-1,4-ジカルボン酸とジエチレングリコールモノエチルエーテルのジエステル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| シクロメチコン | 構造 (S1→S1) | 環状シリコーンの混合物を指す | [Cyclomethicone definition／Chemical and Physical Properties／表1](<https://journals.sagepub.com/doi/full/10.1177/1091581811428184>)（直接本文：環状のシリコーン成分で、環の大きさが違う成分の配合と比率が原料例ごとに異なる） | 現行で支持 |  |
| シクロメチコン | 作用対象 (U1,S2→U1,S2) | 化粧品の広がりや感触を整える油分 | [Cyclomethicone definition／Chemical and Physical Properties／表1](<https://journals.sagepub.com/doi/full/10.1177/1091581811428184>)（直接本文：環状のシリコーン成分で、環の大きさが違う成分の配合と比率が原料例ごとに異なる）／[Purpose in Cosmetics](<https://journals.sagepub.com/doi/full/10.1177/1091581811428184>)（直接本文：同一成分の皮膚のエモリエントおよび製品中の溶剤用途） | 現行で支持 |  |
| シクロメチコン | 作用対象 (U1,S2→U1,S2) | 製品の他成分を溶かす | [Purpose in Cosmetics](<https://journals.sagepub.com/doi/full/10.1177/1091581811428184>)（直接本文：同一成分の皮膚のエモリエントおよび製品中の溶剤用途） | 範囲を限定 | 溶かす対象を油になじむ成分に限定しない。 |
| シクロメチコン | 規格 (N1→N1) | 環の大きさと配合比が異なる原料規格がある | [Cyclomethicone definition／Chemical and Physical Properties／表1](<https://journals.sagepub.com/doi/full/10.1177/1091581811428184>)（直接本文：環状のシリコーン成分で、環の大きさが違う成分の配合と比率が原料例ごとに異なる） | 現行で支持 |  |
| シスツスモンスペリエンシス花/葉/茎エキス | 由来 (S1→S1) | 地中海域に分布するシスツス・モンスペリエンシス | [Overview / Notes](<https://gd.eppo.int/taxon/CSTMO>)（直接本文：地中海域に分布する原料植物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| シスツスモンスペリエンシス花/葉/茎エキス | 部位 (S1→S1) | 花・葉・茎から得るエキス | [Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/29807/cistus-monspeliensis-flower-leaf-stem-extract/>)（既取得の本文：同一植物の花・葉・茎の抽出物） | 現行で支持 |  |
| シスツスモンスペリエンシス花/葉/茎エキス | 作用対象 (U1,S2→U1,S2) | 肌の状態を整える | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/29807/cistus-monspeliensis-flower-leaf-stem-extract/>)（既取得の本文：肌のコンディショニング） | 現行で支持 |  |
| ジステアリルジモニウムクロリド | 構造 (S1→S1) | ステアリル基2つを持つ正に帯電する界面活性剤 | [Names／Structure](<https://pubchem.ncbi.nlm.nih.gov/compound/7879>)（直接本文：炭素数18の長鎖2本、正電荷を持つアンモニウムの塩）／[Substance information](<https://cosmileeurope.eu/inci/detail/5067/distearyldimonium-chloride/>)（既取得の本文：第四級アンモニウム塩とステアリル基の説明） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ジステアリルジモニウムクロリド | 作用対象 (U1,S2→U1,S2) | 髪の静電気を抑制する | [ANTISTATIC](<https://cosmileeurope.eu/inci/detail/5067/distearyldimonium-chloride/>)（既取得の本文：髪などの帯電を防ぐ） | 現行で支持 |  |
| ジステアリルジモニウムクロリド | 作用対象 (U1,S2→U1,S2) | 髪の手触りを整える | [HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/5067/distearyldimonium-chloride/>)（既取得の本文：髪の感触・くし通りを整える） | 現行で支持 |  |
| ジステアリン酸アルミニウム | 構造 (S1→S1) | ステアリン酸のアルミニウム塩 | [PDF17頁 表1 Aluminum Distearate行](<https://www.accessdata.fda.gov/drugsatfda_docs/omuf/order/supportDoc/OTC000039/3.3_Literature_References/rev_cir2019-magnesium-stearate_090026f88e126456.pdf#page=17>)（直接本文：ステアリン酸アルミニウム塩、乳化安定と非水相増粘） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ジステアリン酸アルミニウム | 作用対象 (U1,S2→U1,S2) | 乳化製品の分離を抑える | [PDF17頁 表1 Aluminum Distearate行](<https://www.accessdata.fda.gov/drugsatfda_docs/omuf/order/supportDoc/OTC000039/3.3_Literature_References/rev_cir2019-magnesium-stearate_090026f88e126456.pdf#page=17>)（直接本文：ステアリン酸アルミニウム塩、乳化安定と非水相増粘） | 現行で支持 |  |
| ジステアリン酸アルミニウム | 作用対象 (U1,S2→U1,S2) | 化粧品の油性部分の粘度調整 | [PDF17頁 表1 Aluminum Distearate行](<https://www.accessdata.fda.gov/drugsatfda_docs/omuf/order/supportDoc/OTC000039/3.3_Literature_References/rev_cir2019-magnesium-stearate_090026f88e126456.pdf#page=17>)（直接本文：ステアリン酸アルミニウム塩、乳化安定と非水相増粘） | 追加出典で支持 | CIRの増粘対象は非水系という範囲を反映。 |
| ジステアリン酸ソルビタン | 構造 (S1→S1) | ソルビタンにステアリン酸が2つ結合 | [PDF12頁 表1 Sorbitan Distearate](<https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=12>)（既取得の本文：ソルビタン由来部分とステアリン酸のジエステル、乳化用途） | 現行で支持 |  |
| ジステアリン酸ソルビタン | 作用対象 (U1,S2→U1,S2) | 製品中で水と油を分散させる乳化剤 | [PDF12頁 表1 Sorbitan Distearate](<https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=12>)（既取得の本文：ソルビタン由来部分とステアリン酸のジエステル、乳化用途） | 範囲を限定 | 資料が直接確認する機能に限定し、分子内の各部分の親水親油性の断定をしない。 |
| ジステアリン酸ポリエチレングリコール | 構造 (S1→S1) | PEGとステアリン酸のジエステルの原料群 | [PDF15頁 PEG-di-S系の名称・特徴（PEG-2／4／6ほか）](<https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=15>)（直接本文：ジステアリン酸PEGのタイプ別の表示と原料群の乳化・粘度改良用途） | 追加出典で支持 | 具体的な結合位置や規格の一律化をせず同系列の説明に限定。 |
| ジステアリン酸ポリエチレングリコール | 作用対象 (U1,S2→U1,S2) | メーカー原料例では製品の水と油を乳化 | [PDF15頁 PEG-di-S系の名称・特徴（PEG-2／4／6ほか）](<https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=15>)（直接本文：ジステアリン酸PEGのタイプ別の表示と原料群の乳化・粘度改良用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ジステアリン酸ポリエチレングリコール | 作用対象 (U1,S2→U1,S2) | メーカー原料例では製品のとろみの調整 | [PDF15頁 PEG-di-S系の名称・特徴（PEG-2／4／6ほか）](<https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=15>)（直接本文：ジステアリン酸PEGのタイプ別の表示と原料群の乳化・粘度改良用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ジステアルジモニウムヘクトライト | 製法 (S1→S1) | ヘクトライトを長い炭素鎖の成分で処理した原料 | [PDF7頁 Disteardimonium Hectorite の定義](<https://www.cir-safety.org/sites/default/files/Hector032012FR.pdf#page=7>)（直接本文：ヘクトライトに長鎖のアンモニウム系成分を付けた原料） | 追加出典で支持 | 流通原料の状態が常に粉体ではない点を考慮。 |
| ジステアルジモニウムヘクトライト | 作用対象 (U1,S2→U1,S2) | 化粧品の油性部分の粘りや流れ方を調整 | [BENTONE GEL ISD V／Product description／INCI](<https://www.elementis.com/products/bentone-gel-isd-v-j/>)（既取得の本文：同成分をイソドデカンに分散して供給し、油相・シリコーン系化粧品の粘度調整に使用） | 範囲を限定 | 用途の対象は油相と明示。 |
| ジステアルジモニウムヘクトライト | 規格 (N1→N1) | 処理前のヘクトライトと区別する | [PDF7頁 Disteardimonium Hectorite の定義](<https://www.cir-safety.org/sites/default/files/Hector032012FR.pdf#page=7>)（直接本文：ヘクトライトに長鎖のアンモニウム系成分を付けた原料） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ジステアルジモニウムヘクトライト | 性状 (N2→N2) | あらかじめ油に分散した原料がある | [BENTONE GEL ISD V／Product description／INCI](<https://www.elementis.com/products/bentone-gel-isd-v-j/>)（既取得の本文：同成分をイソドデカンに分散して供給し、油相・シリコーン系化粧品の粘度調整に使用） | 現行で支持 |  |
| システイン | 構造 (S1→S1) | 硫黄を含むアミノ酸 | [ChEBI definition / structure](<https://pubchem.ncbi.nlm.nih.gov/compound/594>)（直接本文：硫黄を含むアミノ酸） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| システイン | 作用対象 (U1,S2→U1,S2) | 化粧品中の成分に対する酸化抑制 | [ANTIOXIDANT](<https://cosmileeurope.eu/inci/detail/4094/cysteine/>)（既取得の本文：製品に含まれる成分の酸化を抑える） | 範囲を限定 | 酸化防止と還元を同じ説明にまとめず作用対象を明確化。 |
| システイン | 作用対象 (U1,S2→U1,S3) | 薬用パーマ剤の毛髪の形状変更に使う還元剤 | [PDF12頁 2剤式パーマ剤区分](<https://www.mhlw.go.jp/content/000836281.pdf#page=12>)（直接本文：第1剤にシステイン等を用い第2剤に酸化剤を使う規格）／[HAIR WAVING OR STRAIGHTENING／REDUCING](<https://cosmileeurope.eu/inci/detail/4094/cysteine/>)（既取得の本文：毛髪成形と還元機能） | 追加出典で支持 | 薬用製品の例に限定。 |
| シソ葉エキス | 部位 (S1→S1) | 化粧品原料の例はシソの葉のエキス | [Used plant parts / SKIN CONDITIONING / FRAGRANCE](<https://cosmileeurope.eu/inci/detail/11457/perilla-frutescens-leaf-extract/>)（既取得の本文：シソ葉の抽出物で整肌と着香の用途） | 現行で支持 |  |
| シソ葉エキス | 作用対象 (U1,S1→U1,S1) | 肌をすこやかに保つ目的 | [Used plant parts / SKIN CONDITIONING / FRAGRANCE](<https://cosmileeurope.eu/inci/detail/11457/perilla-frutescens-leaf-extract/>)（既取得の本文：シソ葉の抽出物で整肌と着香の用途） | 現行で支持 |  |
| シソ葉エキス | 作用対象 (U1,S1→U1,S1) | 製品への着香目的 | [Used plant parts / SKIN CONDITIONING / FRAGRANCE](<https://cosmileeurope.eu/inci/detail/11457/perilla-frutescens-leaf-extract/>)（既取得の本文：シソ葉の抽出物で整肌と着香の用途） | 現行で支持 |  |
| シソ葉エキス | 部位 (S2→S2) | 種子を使う植物油のエゴマ油とは別原料 | [Used plant parts / SKIN CONDITIONING / FRAGRANCE](<https://cosmileeurope.eu/inci/detail/11457/perilla-frutescens-leaf-extract/>)（既取得の本文：シソ葉の抽出物で整肌と着香の用途）／[Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/11461/perilla-ocymoides-seed-oil/>)（直接本文：区別するエゴマ油の使用部位は種子） | 追加出典で支持 | 種の推測や製法の断定を避け、使う部位を区別。 |
| シソ葉エキス | 注記 (N1→N1) | 登録医薬部外品に「シソエキス（1）」の表示がある | [ザ セラム aa 成分欄](<https://www.shiseido.co.jp/sw/onlinestore/products/H42401.html>)（商品原文：その他の成分に「シソエキス（1）」の表示） | 現行で支持 |  |
| シソ葉エキス | 規格 (N2→N2) | その規格ではシソや近縁種の葉と枝先を使うため、葉だけとは区別する | [PDF1464頁 シソエキス（1）](<https://www.mhlw.go.jp/content/000839905.pdf#page=1464>)（既取得の本文：シソ又は近縁植物の葉と枝先の抽出物） | 現行で支持 |  |
| シナノキエキス | 由来 (S1,S2→S1,S2) | シナノキ属の抽出物で、フユボダイジュを原料の例とする | [PDF1頁 名称・学名](<https://www.nibiohn.go.jp/eiken/info/pdf/k565.pdf#page=1>)（直接本文：フユボダイジュは Tilia cordata、シナノキの仲間）／[Plant name / Type](<https://cosmileeurope.eu/inci/detail/16180/tilia-cordata-extract/>)（既取得の本文：Tilia cordataの抽出物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| シナノキエキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/16180/tilia-cordata-extract/>)（既取得の本文：フユボダイジュの整肌） | 範囲を限定 | 用途対象の植物例を明記。 |
| シナノキエキス | 作用対象 (U1,S2→U1,S2) | 肌にさっぱりした使用感を与える | [REFRESHING](<https://cosmileeurope.eu/inci/detail/16180/tilia-cordata-extract/>)（既取得の本文：フユボダイジュの清涼感用途） | 現行で支持 |  |
| ジヒドロキシプロピルアルギニン塩酸塩 | 構造 (S1→S1) | 水酸基が2箇所ある炭素鎖がアルギニンに結合した塩酸塩 | [Names / Structure](<https://pubchem.ncbi.nlm.nih.gov/compound/71587788>)（直接本文：アルギニンにヒドロキシ基2個を持つ置換基が結合した塩酸塩） | 追加出典で支持 | 原料自体の水へのなじみ方と構成部分を混同しない。 |
| ジヒドロキシプロピルアルギニン塩酸塩 | 作用対象 (U1,S2→U1,S2) | 化粧品そのものの水分保持 | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/4514/dihydroxypropyl-arginine-hcl/>)（既取得の本文：化粧品中の水分を保持） | 現行で支持 |  |
| ジヒドロキシプロピルアルギニン塩酸塩 | 作用対象 (U1,S2→U1,S2) | 髪の手触りを整える | [HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/4514/dihydroxypropyl-arginine-hcl/>)（既取得の本文：髪の感触・くし通りを整える） | 現行で支持 |  |
| ジヒドロキシリグノセロイルフィトスフィンゴシン | 構造 (S1→) | 詳細な長鎖脂肪酸とフィトスフィンゴシンの結合 | [Substance information](<https://cosmileeurope.eu/inci/detail/24082/dihydroxylignoceroyl-phytosphingosine/>)（既取得の本文：水酸基の用語説明が中心で、同原料の結合構造は示さない） | 削除 | 正確な構造を掲載資料に結びつけられず、根拠のある用途と製品例を残す。 |
| ジヒドロキシリグノセロイルフィトスフィンゴシン | 作用対象 (U1,S2→U1,S1) | 肌の状態を整える | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/24082/dihydroxylignoceroyl-phytosphingosine/>)（既取得の本文：肌のコンディショニング） | 現行で支持 |  |
| ジヒドロキシリグノセロイルフィトスフィンゴシン | 作用対象 (U1,S2→U1,S1) | 髪の手触りを整える | [HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/24082/dihydroxylignoceroyl-phytosphingosine/>)（既取得の本文：髪の感触・くし通りを整える） | 現行で支持 |  |
| ジヒドロキシリグノセロイルフィトスフィンゴシン | 定義 (S3→) | フィトスフィンゴシン単体との詳細な構造比較 | [Substance information](<https://cosmileeurope.eu/inci/detail/24082/dihydroxylignoceroyl-phytosphingosine/>)（既取得の本文：水酸基の用語説明が中心で、同原料の結合構造は示さない） | 削除 | 構造の別個の裏付けが不足。配合例に差し替える。 |
| ジヒドロキシリグノセロイルフィトスフィンゴシン | 用途 (→S2) | メーカーの例ではセラミドとともに配合される保湿成分の一つ | [配合成分の脚注（ceramide moisturizing ingredients）](<https://jp.rohto.com/en/carecera/ceramide/>)（直接本文：同一成分を複数のセラミド等と併記した保湿成分の製品例） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ジピバリン酸トリプロピレングリコール | 定義 (S1→S1) | エステル油の一種 | [「（C）エステル油」／ジピバリン酸トリプロピレングリコール](<https://patents.google.com/patent/JP2026146482A/ja>)（直接本文：同名原料を乳化化粧料で油相を形成するエステル油の候補の一つとして記載） | 範囲を限定 | 掲載根拠の範囲に合わせ、成分名だけからの分岐や結合数の説明を採用しない。 |
| ジピバリン酸トリプロピレングリコール | 作用対象 (U1,S2→U1,S2) | 製品の油相を構成しうる特許の処方例 | [「（C）エステル油」／ジピバリン酸トリプロピレングリコール](<https://patents.google.com/patent/JP2026146482A/ja>)（直接本文：同名原料を乳化化粧料で油相を形成するエステル油の候補の一つとして記載） | 範囲を限定 | メーカーや全製品にわたる一般用途とは断定しない。 |
| ジフェニルシロキシフェニルトリメチコン | 構造 (S1→S1) | フェニル基を持つ環状部分があるシリコーン | [KF-56A／Features and Applications／INCI](<https://www.shinetsusilicone-global.com/guide/cosme/products/kf-56a/>)（既取得の本文：同一成分のフェニル基を持つシリコーン油、低粘度・低揮発性の液状原料例） | 現行で支持 |  |
| ジフェニルシロキシフェニルトリメチコン | 性状 (S1,S2→S2) | 液状・低粘度・低揮発性のメーカー原料例 | [KF-56A／Features and Applications／INCI](<https://www.shinetsusilicone-global.com/guide/cosme/products/kf-56a/>)（既取得の本文：同一成分のフェニル基を持つシリコーン油、低粘度・低揮発性の液状原料例） | 範囲を限定 | フェニル基の形状と、原料グレードの性状を分ける。 |
| ジフェニルシロキシフェニルトリメチコン | 作用対象 (U1,S2→U1,S2) | メーカーの原料例として化粧品の油分を構成 | [KF-56A／Features and Applications／INCI](<https://www.shinetsusilicone-global.com/guide/cosme/products/kf-56a/>)（既取得の本文：同一成分のフェニル基を持つシリコーン油、低粘度・低揮発性の液状原料例） | 範囲を限定 | 商品グレードの性質と用途を見出しで例に限定。 |
| ジブチルヒドロキシトルエン | 構造 (S1→S1) | BHTとも呼ばれるフェノール系の成分 | [PDF13頁 Introduction／Chemical structure](<https://ntp.niehs.nih.gov/sites/default/files/ntp/htdocs/lt_rpts/tr150.pdf#page=13>)（直接本文：BHTの名称、フェノール系酸化防止剤の構造） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ジブチルヒドロキシトルエン | 作用対象 (U1,S1,S2→U1,S1,S2) | 製品に含まれる成分の酸化・劣化を抑える | [ANTIOXIDANT／Background information](<https://cosmileeurope.eu/inci/detail/1672/bht/>)（既取得の本文：油分等の化粧品成分を酸化劣化から保護する製品向け用途） | 範囲を限定 | 肌への抗酸化作用ではないことを見出しでも明示。 |
| ジペプチド-15 | 構造 (S1→S1) | グリシンが2つつながったペプチド | [由来・定義／別名グリシルグリシン](<https://kcia.or.kr/cid/search/ingd_view.php?no=494>)（直接本文：グリシンで構成される合成のペプチドで、グリシルグリシンを掲載） | 追加出典で支持 | 具体的な2つのアミノ酸がどちらもグリシンと分かる一次出典を追加。 |
| ジペプチド-15 | 作用対象 (U1,S2→U1,S2) | 肌の状態を整える | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/17986/dipeptide-15/>)（既取得の本文：肌のコンディショニング） | 現行で支持 |  |
| ジペプチド-15 | 作用対象 (U1,S2→U1,S2) | 髪の手触りを整える | [HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/17986/dipeptide-15/>)（既取得の本文：髪の感触・くし通りを整える） | 現行で支持 |  |
| ジベヘン酸グリセリル | 構造 (S1→S1) | 炭素22のベヘン酸2つとグリセリンのエステル | [Chemical structure / Glyceryl 1,3-dibehenate](<https://pubchem.ncbi.nlm.nih.gov/compound/9810617>)（直接本文：ベヘン酸2つとのグリセリンエステルの結合位置の例）／[Substance information／SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/5987/glyceryl-dibehenate/>)（既取得の本文：グリセリンとベヘン酸（n-docosanoic acid、C22）、肌の感触調整） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ジベヘン酸グリセリル | 作用対象 (U1,S2→U1,S2) | 肌をやわらかくなめらかな感触に保つ | [Substance information／SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/5987/glyceryl-dibehenate/>)（既取得の本文：グリセリンとベヘン酸（n-docosanoic acid、C22）、肌の感触調整） | 現行で支持 |  |
| ジベヘン酸グリセリル | 構造 (N1→N1) | 脂肪酸の結合が1つ及び3つの原料とは異なる | [Chemical structure / Glyceryl 1,3-dibehenate](<https://pubchem.ncbi.nlm.nih.gov/compound/9810617>)（直接本文：ベヘン酸2つとのグリセリンエステルの結合位置の例）／[PDF15頁 表2 Glyceryl Behenate](<https://cir-safety.org/sites/default/files/glyest122015FAR.pdf#page=15>)（既取得の本文：ベヘン酸のモノエステルの定義）／[Name / description](<https://cosmileeurope.eu/inci/detail/16302/tribehenin/>)（直接本文：ベヘン酸とグリセリンの3対1のエステル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ジペンタエリトリット脂肪酸エステル(1) | 規格 (S1→S1) | 医薬部外品の規格はジペンタエリトリットと特定の混合酸のエステル | [PDF1463頁 ジペンタエリトリット脂肪酸エステル(1) 本質](<https://www.pmda.go.jp/files/000240227.pdf#page=1463>)（既取得の本文：ジペンタエリトリットと主にヒドロキシステアリン酸、ステアリン酸、ロジン酸からなる混合酸のエステル） | 現行で支持 |  |
| ジペンタエリトリット脂肪酸エステル(1) | 性状 (S2→S2) | 光沢目的の半固形油剤の具体例 | [成分(B) 半固形油剤の定義／市販原料名](<https://patents.google.com/patent/JP2017075119A/en>)（直接本文：コスモール168ARVを例示、液状口唇化粧料に光沢のある仕上がりを与える半固形油剤群） | 追加出典で支持 | メーカーのリンクで閲覧エラーがあるため、原料名を明示した別定義・処方を読者が確認できるリンクにした。 |
| ジペンタエリトリット脂肪酸エステル(1) | 作用対象 (U1,S2→U1,S2) | リップ化粧品の仕上がりの光沢を調整する油分の例 | [成分(B) 半固形油剤の定義／市販原料名](<https://patents.google.com/patent/JP2017075119A/en>)（直接本文：コスモール168ARVを例示、液状口唇化粧料に光沢のある仕上がりを与える半固形油剤群） | 範囲を限定 | 特許に記載の原料例。全グレードの独立した効果とはしない。 |
| ジポリヒドロキシステアリン酸ポリエチレングリコール-30 | 構造 (S1→S1) | PEGとヒドロキシステアリン酸の鎖が結合した成分 | [Synonyms and Mappings／Cithrol DPHS](<https://precision.fda.gov/uniisearch/srs/unii/9713Q0S7FO>)（直接本文：ヒドロキシステアリン酸のポリマーとPEGのジエステルの構造） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ジポリヒドロキシステアリン酸ポリエチレングリコール-30 | 作用対象 (U1,S2→U1,S2) | メーカーの原料例では油の中に水を微細に分散するW/O乳化 | [INCI／Cithrol DPHS の概要](<https://www.crodabeauty.com/en-gb/products/product/701-cithrol_1_dphs>)（直接本文：同一原料を油中水型の化粧品の乳化剤に使用） | 範囲を限定 | 油中水型の原料・処方例と見出しに明記。 |
| ジポリヒドロキシステアリン酸ポリグリセリル-2 | 構造 (S1→S1) | ポリグリセリル-2とヒドロキシステアリン酸鎖が結びつく | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=3759>)（直接本文：ポリグリセリル-2とポリヒドロキシステアリン酸のジエステル）／[Dehymuls PGPH Chemical description／Applications](<https://promo.basf.com/campaign/Projetos/CaringForYou/Documentos/Cuidados%20de%20la%20Piel/Dehymuls%C2%AE%20PGPH.pdf>)（既取得の本文：ポリグリセリンとヒドロキシステアリン酸鎖。油中水の乳化剤の原料例） | 追加出典で支持 | 鎖長の数は平均であり、全分子が一律に2ではない。 |
| ジポリヒドロキシステアリン酸ポリグリセリル-2 | 作用対象 (U1,S2→U1,S2) | メーカー品で油中に水の粒を散らし油中水型を安定させる | [Dehymuls PGPH Chemical description／Applications](<https://promo.basf.com/campaign/Projetos/CaringForYou/Documentos/Cuidados%20de%20la%20Piel/Dehymuls%C2%AE%20PGPH.pdf>)（既取得の本文：ポリグリセリンとヒドロキシステアリン酸鎖。油中水の乳化剤の原料例） | 範囲を限定 | 根拠の対象となる乳化形式を見出しに書く。 |
| ジメチコノール | 構造 (S1→S1) | ジメチコンと類似するが末端に水酸基があるシリコーン | [表1 Dimethiconol／Fig.1A](<https://journals.sagepub.com/doi/full/10.1177/1091581817739429>)（直接本文：末端水酸基を持つジメチルシロキサン、比較されるジメチコンの構造、消泡・エモリエント用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ジメチコノール | 作用対象 (U1,S2→U1,S2) | 肌表面の感触を整える | [表1 Dimethiconol／Fig.1A](<https://journals.sagepub.com/doi/full/10.1177/1091581817739429>)（直接本文：末端水酸基を持つジメチルシロキサン、比較されるジメチコンの構造、消泡・エモリエント用途） | 現行で支持 |  |
| ジメチコノール | 作用対象 (U1,S2→U1,S2) | 処方の不要な泡を抑える | [表1 Dimethiconol／Fig.1A](<https://journals.sagepub.com/doi/full/10.1177/1091581817739429>)（直接本文：末端水酸基を持つジメチルシロキサン、比較されるジメチコンの構造、消泡・エモリエント用途） | 現行で支持 |  |
| シメチコン | 構造 (S1→S1) | シリコーンと二酸化ケイ素の混合物 | [USP Simethicone／Definition](<https://doi.usp.org/USPNF/USPNF_M75400_04_01.html>)（直接本文：メチル化シロキサンのポリマーと二酸化ケイ素の混合物） | 追加出典で支持 | 原料の粒径が固定のように読める「微細」を外し、組成を明示。 |
| シメチコン | 作用対象 (U1,S2→U1,S2) | 化粧品の中の不要な泡を抑える | [ANTIFOAMING](<https://cosmileeurope.eu/inci/detail/14485/simethicone/>)（既取得の本文：化粧品の中の不要な泡を抑える） | 現行で支持 |  |
| ジメチルイソソルバイド | 構造 (S1→S1) | イソソルバイドをもとにした有機化合物 | [CID62990 構造と化学名](<https://pubchemlite.lcsb.uni.lu/e/compound/62990>)（直接本文：イソソルバイドのジメチルエーテル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ジメチルイソソルバイド | 作用対象 (U1,S1,S2→U1,S1,S2) | 製品中の他の成分を溶かす溶剤 | [SOLVENT](<https://cosmileeurope.eu/inci/detail/4692/dimethyl-isosorbide/>)（既取得の本文：製品中の他の成分を溶かす溶剤） | 現行で支持 |  |
| ジメチルイソソルバイド | 作用対象 (U1,S2→U1,S2) | 製品の粘度を整える | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/4692/dimethyl-isosorbide/>)（既取得の本文：製品の粘度を整える） | 現行で支持 |  |
| ジメチルシロキサン・メチル(ウンデシルグリセリルエーテル)シロキサン共重合体 | 規格 (S1→S1) | 医薬部外品原料規格はグリセリン由来部分を含むシリコーン共重合体と定義 | [PDF1477頁 医薬部外品規格の本質](<https://www.pmda.go.jp/files/000240227.pdf#page=1477>)（既取得の本文：ウンデシルグリセリルエーテルを含むシロキサンとジメチルシロキサンの共重合体） | 範囲を限定 | 原料規格の説明と用途を分離。 |
| ジメチルシロキサン・メチル(ウンデシルグリセリルエーテル)シロキサン共重合体 | 作用対象 (U1,S2→U1,S2) | 油の中で水を分散する化粧品の乳化処方の界面活性剤例 | [成分（D）油中水型乳化化粧料／非イオン性界面活性剤](<https://patents.google.com/patent/JP2022081227A/ja>)（直接本文：該当の共重合体を油中水型処方の界面活性剤として例示） | 範囲を限定 | 仕上がり・性能を原料単体に適用せず、処方例に限定。 |
| ジモルホリノピリダジノン | 構造 (S1→S1) | モルホリン環を含む有機化合物 | [IUPAC name／構造](<https://pubchem.ncbi.nlm.nih.gov/compound/9878472>)（直接本文：モルホリンの環を含む有機化合物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ジモルホリノピリダジノン | 作用対象 (U1,S2→U1,S2) | 日光の紫外線から製品そのものを守る光安定化用途 | [UV-ABSORBER](<https://cosmileeurope.eu/de/inci/inhaltsstoff/4752/dimorpholinopyridazinone/>)（既取得の本文：製品を紫外線による変化から保護すると記載） | 範囲を限定 | 製品が作用対象であることを見出しでも明記。 |
| ジモルホリノピリダジノン | 限定 (S3→S3) | 皮膚の紫外線防御の用途や効能は同資料の説明ではない | [UV-ABSORBER](<https://cosmileeurope.eu/de/inci/inhaltsstoff/4752/dimorpholinopyridazinone/>)（既取得の本文：製品を紫外線による変化から保護すると記載） | 記録上の注意 | UV吸収と表示されても出典が明示する対象は製品。 |
| ショ糖脂肪酸エステル | 構造 (S1→S1) | ショ糖脂肪酸エステルはショ糖と脂肪酸のエステル群 | [Chemical structure / HLB の製品一覧](<https://www.m-chemical.co.jp/en/products/departments/mcc/food/product/1201443_9380.html>)（直接本文：スクロースのエステルと脂肪酸の種類・置換度の相違に応じた親水親油性の指標） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ショ糖脂肪酸エステル | 作用対象 (U1,S2→U1,S2) | 同群のステアリン酸スクロースは乳化用途 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/15694/sucrose-stearate/>)（既取得の本文：同群のステアリン酸スクロースは乳化用途） | 範囲を限定 | 同群全体ではなく成分例として見出しも限定。 |
| ショ糖脂肪酸エステル | 性状 (S3→S3) | 脂肪酸の種類と結合数が異なる原料例では水油へのなじみやすさの指標も変わる | [Chemical structure / HLB の製品一覧](<https://www.m-chemical.co.jp/en/products/departments/mcc/food/product/1201443_9380.html>)（直接本文：スクロースのエステルと脂肪酸の種類・置換度の相違に応じた親水親油性の指標） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| シラカバエキス | 由来 (S1→S1) | シラカバの仲間の抽出物 | [Plant name / Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/1651/betula-alba-bark-extract/>)（既取得の本文：シラカバの仲間の樹皮の抽出物） | 現行で支持 |  |
| シラカバエキス | 部位 (S2→S2) | 例に挙げた抽出物の部位は樹皮 | [Plant name / Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/1651/betula-alba-bark-extract/>)（既取得の本文：シラカバの仲間の樹皮の抽出物） | 現行で支持 |  |
| シラカバエキス | 作用対象 (U1,S2→U1,S2) | 樹皮エキスを製品に香りをつけるために使う | [FRAGRANCE](<https://cosmileeurope.eu/inci/detail/1651/betula-alba-bark-extract/>)（既取得の本文：樹皮エキスを製品に香りをつけるために使う） | 現行で支持 |  |
| シラカバエキス | 部位 (S3→S3) | 樹皮と葉のエキスを使用部位で区別する | [Plant name / Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/1651/betula-alba-bark-extract/>)（既取得の本文：シラカバの仲間の樹皮の抽出物）／[Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/1657/betula-alba-leaf-extract/>)（直接本文：別の原料の Betula alba の葉の抽出物） | 追加出典で支持 | 別種すべての性質・用途の違いは一般化しない。 |
| シリコーン樹脂 | 構造 (S1→S1) | 製品例のトリメチルシロキシケイ酸はケイ素と酸素を骨格に持つ樹脂 | [Trimethylsiloxysilicates／Product Features and Molecular Structure Model](<https://www.shinetsusilicone-global.com/guide/cosme/product/category/silicone-coating-agent/>)（直接本文：ケイ素と酸素のつながりを骨格とする皮膜形成用樹脂の具体例） | 追加出典で支持 | 一般化された全シリコーン樹脂でなく例の構造を提示。 |
| シリコーン樹脂 | 作用対象 (U1,S2→U1,S2) | 例に挙げる樹脂は塗布表面に膜を作る | [Trimethylsiloxysilicates／Product Features and Molecular Structure Model](<https://www.shinetsusilicone-global.com/guide/cosme/product/category/silicone-coating-agent/>)（直接本文：ケイ素と酸素のつながりを骨格とする皮膜形成用樹脂の具体例）／[成分(5) 皮膜形成剤／原料例](<https://patents.google.com/patent/WO2024228379A1>)（直接本文：トリメチルシロキシケイ酸を耐水性等を目的とした皮膜形成剤の例とする） | 範囲を限定 | 確認できるのは化粧品用の原料例。 |
| シリコーン樹脂 | 規格 (S3→S3) | メーカー原料の例では膜の硬さと溶剤が異なる | [Trimethylsiloxysilicates 製品一覧と説明](<https://www.shinetsusilicone-global.com/guide/cosme/product/category/?_sft_p_category=trimethylsiloxysilicate>)（既取得の本文：膜の硬さと溶剤の異なる複数原料を比較） | 範囲を限定 | 製品で使う全溶剤に一般化しない。 |
| シリル化処理無水ケイ酸 | 製法 (S1→S1) | 無水ケイ酸の表面を処理した粉体 | [AEROSIL R812／INCI／PRODUCT DESCRIPTION](<https://products.evonik.com/assets/n_/us/AEROSIL_R_812_EN_TDS_GEN_52001199_en_US.pdf>)（既取得の本文：表面を処理した疎水性のシリカ粉体）／[Name／description](<https://cosmileeurope.eu/inci/detail/14428/silica-silylate/>)（既取得の本文：トリメチルシランで処理したシリカ） | 現行で支持 |  |
| シリル化処理無水ケイ酸 | 性状 (S1→S1) | 油性系で分散するよう表面を調整した粉体 | [AEROSIL R812／INCI／PRODUCT DESCRIPTION](<https://products.evonik.com/assets/n_/us/AEROSIL_R_812_EN_TDS_GEN_52001199_en_US.pdf>)（既取得の本文：表面を処理した疎水性のシリカ粉体） | 現行で支持 |  |
| シリル化処理無水ケイ酸 | 作用対象 (U1,S2→U1,S2) | 製品のとろみを調整する | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/14428/silica-silylate/>)（既取得の本文：製品のとろみを調整する） | 現行で支持 |  |
| シリル化処理無水ケイ酸 | 作用対象 (U1,S2→U1,S2) | 粉体の固まりを防止する | [ANTICAKING](<https://cosmileeurope.eu/inci/detail/14428/silica-silylate/>)（既取得の本文：粉体の固まりを防止する） | 現行で支持 |  |
| シロツメクサエキス | 由来 (S1→S1) | ホワイトクローバーの抽出物 | [Plant name／Type](<https://cosmileeurope.eu/inci/detail/16424/trifolium-repens-extract/>)（既取得の本文：ホワイトクローバー Trifolium repens の抽出物） | 現行で支持 |  |
| シロツメクサエキス | 作用対象 (U1,S2→U1,S2) | 肌の状態をすこやかに整える | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/16424/trifolium-repens-extract/>)（既取得の本文：肌の状態をすこやかに整える） | 現行で支持 |  |
| シロツメクサエキス | 作用対象 (U1,S2→U1,S2) | 製品中の成分の酸化を抑える | [ANTIOXIDANT](<https://cosmileeurope.eu/inci/detail/16424/trifolium-repens-extract/>)（既取得の本文：製品中の成分の酸化を抑える） | 現行で支持 |  |
| シロツメクサエキス | 分類 (S3→S3) | アカツメクサの抽出物とは原料の植物種が異なる | [Plant name／Type](<https://cosmileeurope.eu/inci/detail/16424/trifolium-repens-extract/>)（既取得の本文：ホワイトクローバー Trifolium repens の抽出物）／[Plant name and INCI](<https://cosmileeurope.eu/inci/detail/16417/trifolium-pratense-extract/>)（直接本文：アカツメクサ Trifolium pratense は別種） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| スイカズラ花エキス | 性状 (S1→S1) | スイカズラは花が白・黄色の植物 | [Japanese Honeysuckle／花の特徴](<https://research.fs.usda.gov/treesearch/5240>)（直接本文：Lonicera japonicaは白〜黄色の花をつける） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| スイカズラ花エキス | 部位 (S1→S1) | 使う部位は花 | [Used plant parts / Type](<https://cosmileeurope.eu/inci/detail/8401/lonicera-japonica-flower-extract/>)（既取得の本文：同一種の花の抽出物） | 現行で支持 |  |
| スイカズラ花エキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/8401/lonicera-japonica-flower-extract/>)（既取得の本文：肌をすこやかに保つ目的） | 現行で支持 |  |
| 水酸化アルミニウム | 構造 (S1→S1) | アルミニウムを含む無機化合物 | [Aluminum Hydroxide Gel Definition／活性部分の式](<https://doi.usp.org/USPNF/USPNF_M2100_03_01.html>)（直接本文：水酸化アルミニウムはAl(OH)3と表される無機化合物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 水酸化アルミニウム | 作用対象 (U1,S2→U1,S2) | 製品の透明感を抑え不透明にする | [OPACIFYING](<https://cosmileeurope.eu/inci/detail/767/aluminum-hydroxide/>)（既取得の本文：製品の透明感を抑え不透明にする） | 現行で支持 |  |
| 水酸化アルミニウム | 作用対象 (U1,S2→U1,S2) | 製品の粘度を調整する | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/767/aluminum-hydroxide/>)（既取得の本文：製品の粘度を調整する） | 現行で支持 |  |
| 水酸化レシチン | 製法 (S1,N1→S1,N1) | レシチンの水酸化により水酸基を付けた原料 | [FCC／Definition](<https://doi.usp.org/USPFCC/FCC_F100381_04_01.html>)（直接本文：レシチンを水酸化して得る原料） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 水酸化レシチン | 作用対象 (U1,S2→U1,S2) | 製品で水と油を乳化する | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/7124/hydroxylated-lecithin/>)（既取得の本文：製品で水と油を乳化する） | 範囲を限定 | 分子各部の親水親油性ではなく対象用途を示す。 |
| 水酸化レシチン | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに整える配合目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/7124/hydroxylated-lecithin/>)（既取得の本文：肌をすこやかに整える配合目的） | 範囲を限定 | 見出しにあった整肌用途を本文にも明示。 |
| 水酸化レシチン | 製法 (S3,N2→S3,N2) | 水添レシチンは水素添加であり別の加工 | [FCC／Definition](<https://doi.usp.org/USPFCC/FCC_F100381_04_01.html>)（直接本文：レシチンを水酸化して得る原料）／[Hydrogenated Lecithin definition](<https://journals.sagepub.com/doi/pdf/10.1080/109158101750300937#page=3>)（直接本文：水添レシチンは制御された水素添加で得る） | 追加出典で支持 | 有用な個別注記を残し、比較対象の定義も追加。 |
| スイゼンジノリ多糖体(サクラン) | 由来 (S1→S1) | スイゼンジノリから抽出される多糖類 | [サクランとは／高保湿力／化粧品用途](<https://www.gsmi.co.jp/product/>)（既取得の本文：スイゼンジノリ由来の多糖類と水の保持特性、メーカーが化粧品保湿原料として提供） | 範囲を限定 | 記事の淡水分布は必須の原料同定ではないので原料定義を中心にした。 |
| スイゼンジノリ多糖体(サクラン) | 性状 (S2→S2) | 原料の吸水・保水特性 | [サクランとは／高保湿力／化粧品用途](<https://www.gsmi.co.jp/product/>)（既取得の本文：スイゼンジノリ由来の多糖類と水の保持特性、メーカーが化粧品保湿原料として提供） | 現行で支持 |  |
| スイゼンジノリ多糖体(サクラン) | 作用対象 (U1,S2→U1,S2) | 化粧品の保湿成分としてのメーカー原料例 | [サクランとは／高保湿力／化粧品用途](<https://www.gsmi.co.jp/product/>)（既取得の本文：スイゼンジノリ由来の多糖類と水の保持特性、メーカーが化粧品保湿原料として提供） | 範囲を限定 | 原料の保水性を、全ての配合済み製品の保湿効果の保証にしない。 |
| 水添ココグリセリル | 構造 (S1→S1) | ヤシ油の脂肪酸とグリセリンが結合した混合エステル | [PDF7頁 Hydrogenated Coco-Glyceridesの定義と製法節](<https://cir-safety.org/sites/default/files/119_draft_decylg_suppl1.pdf#page=7>)（直接本文：ヤシ油脂肪酸とグリセロールの混合エステル、油性成分で水素添加品）／[Name / description／SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/6603/hydrogenated-coco-glycerides/>)（既取得の本文：水素添加したヤシ油脂肪酸の混合グリセリルエステル、皮膚のエモリエント用途） | 追加出典で支持 | 脂肪酸とグリセリンを単に混ぜたものとは区別。 |
| 水添ココグリセリル | 製法 (S1→S1) | 水素添加して得られる油性原料 | [Name / description／SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/6603/hydrogenated-coco-glycerides/>)（既取得の本文：水素添加したヤシ油脂肪酸の混合グリセリルエステル、皮膚のエモリエント用途） | 現行で支持 |  |
| 水添ココグリセリル | 作用対象 (U1,S2→U1,S2) | 油分として肌を柔らかくなめらかに保つ | [Name / description／SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/6603/hydrogenated-coco-glycerides/>)（既取得の本文：水素添加したヤシ油脂肪酸の混合グリセリルエステル、皮膚のエモリエント用途） | 現行で支持 |  |
| 水添ナタネ油アルコール | 由来 (S1→S1) | ナタネ油に由来する成分 | [NAA-60／原料の説明／用途](<https://www.kak.co.jp/product/saturated_higher_alcohol/item_68>)（既取得の本文：同一名、ナタネ油に由来する飽和高級アルコール。乳化物の過脂肪剤で流動性を改良） | 現行で支持 |  |
| 水添ナタネ油アルコール | 構造 (S1→S1) | 長鎖の飽和脂肪族アルコールの原料 | [NAA-60／原料の説明／用途](<https://www.kak.co.jp/product/saturated_higher_alcohol/item_68>)（既取得の本文：同一名、ナタネ油に由来する飽和高級アルコール。乳化物の過脂肪剤で流動性を改良） | 範囲を限定 | 炭素鎖組成の混合比まで示す説明はしない。 |
| 水添ナタネ油アルコール | 作用対象 (U1,S2→U1,S2) | 乳化製品に油分を補い、流れや感触を整えるメーカー原料例 | [NAA-60／原料の説明／用途](<https://www.kak.co.jp/product/saturated_higher_alcohol/item_68>)（既取得の本文：同一名、ナタネ油に由来する飽和高級アルコール。乳化物の過脂肪剤で流動性を改良） | 範囲を限定 | 流動性の改良は乳化・乳化安定性とは異なる。油分と物性の目的に是正。 |
| 水添ナタネ油脂肪酸グリセリズ | 由来 (S1→S1) | ナタネ油に由来する脂肪酸 | [Substance information／Glycerides／Hydrogenated](<https://cosmileeurope.eu/inci/detail/6707/hydrogenated-rapeseed-glycerides/>)（既取得の本文：ナタネ油に由来する脂肪酸のグリセリンエステルと水素添加の説明） | 現行で支持 |  |
| 水添ナタネ油脂肪酸グリセリズ | 構造 (S1→S1) | 脂肪酸とグリセリンのエステル | [Substance information／Glycerides／Hydrogenated](<https://cosmileeurope.eu/inci/detail/6707/hydrogenated-rapeseed-glycerides/>)（既取得の本文：ナタネ油に由来する脂肪酸のグリセリンエステルと水素添加の説明） | 現行で支持 |  |
| 水添ナタネ油脂肪酸グリセリズ | 製法 (S1→S1) | 水素添加した原料 | [Substance information／Glycerides／Hydrogenated](<https://cosmileeurope.eu/inci/detail/6707/hydrogenated-rapeseed-glycerides/>)（既取得の本文：ナタネ油に由来する脂肪酸のグリセリンエステルと水素添加の説明） | 現行で支持 |  |
| 水添ナタネ油脂肪酸グリセリズ | 作用対象 (U1,S2→U1,S2) | 製品中で水と油を乳化する用途 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/6707/hydrogenated-rapeseed-glycerides/>)（既取得の本文：製品中で水と油を乳化する用途） | 現行で支持 |  |
| 水添ヒマシ油 | 部位 (S1→S1) | 出発原料のヒマシ油は種子から採れる | [PDF1ページ CASTOR OIL／DEFINITION](<https://www.fao.org/fileadmin/user_upload/jecfa_additives/docs/Monograph1/Additive-120.pdf#page=1>)（直接本文：未水添のヒマシ油はトウゴマの種子から得る） | 追加出典で支持 | 元の油の植物部位を直接明記した資料。食品規格は化粧品用途の根拠にしない。 |
| 水添ヒマシ油 | 製法 (S1→S1) | ヒマシ油に水素を加える | [PDF10ページ KAHLWAX 2178 CASTOR](<https://pub-mediabox-storage.rxweb-prd.com/exhibitor/document/exh-bdc82576-1b77-405b-95be-b6e9ea936910/0ca993cc-11d9-46b7-95ff-93ff012bfb5a.pdf#page=10>)（既取得の本文：水添ヒマシ油の同一INCI。完全水添した固いワックスを乳化製品やペーストの増粘剤に使用）／[Substance information／SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/6589/hydrogenated-castor-oil/>)（既取得の本文：水添の定義、および肌を柔らかくなめらかに保つ機能） | 現行で支持 |  |
| 水添ヒマシ油 | 性状 (S1→S2) | 固形ワックスになるメーカーの例 | [PDF10ページ KAHLWAX 2178 CASTOR](<https://pub-mediabox-storage.rxweb-prd.com/exhibitor/document/exh-bdc82576-1b77-405b-95be-b6e9ea936910/0ca993cc-11d9-46b7-95ff-93ff012bfb5a.pdf#page=10>)（既取得の本文：水添ヒマシ油の同一INCI。完全水添した固いワックスを乳化製品やペーストの増粘剤に使用） | 範囲を限定 | 全規格に固さを一般化しない。 |
| 水添ヒマシ油 | 作用対象 (U1,S2→U1,S2) | 製品の粘度調整、固形規格の例ではクリーム等の増粘 | [PDF10ページ KAHLWAX 2178 CASTOR](<https://pub-mediabox-storage.rxweb-prd.com/exhibitor/document/exh-bdc82576-1b77-405b-95be-b6e9ea936910/0ca993cc-11d9-46b7-95ff-93ff012bfb5a.pdf#page=10>)（既取得の本文：水添ヒマシ油の同一INCI。完全水添した固いワックスを乳化製品やペーストの増粘剤に使用） | 範囲を限定 | メーカー例を本文で限定。 |
| 水添ヒマシ油 | 用途 (U1,S2→U1,S3) | 肌を柔らかくなめらかに保つ | [Substance information／SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/6589/hydrogenated-castor-oil/>)（既取得の本文：水添の定義、および肌を柔らかくなめらかに保つ機能） | 現行で支持 |  |
| 水添ホスファチジルコリン | 構造 (S1→S1) | ホスファチジルコリンはリン脂質 | [PDF9ページ Definition of names and substances](<https://ec.europa.eu/health/ph_risk/committees/04_sccs/docs/sccs_o_002.pdf#page=9>)（直接本文：ホスファチジルコリンは脂肪酸部分を含むリン脂質で、その不飽和脂肪酸の水添に言及） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 水添ホスファチジルコリン | 製法 (S1→S1) | 脂肪酸部分への水素添加 | [PDF9ページ Definition of names and substances](<https://ec.europa.eu/health/ph_risk/committees/04_sccs/docs/sccs_o_002.pdf#page=9>)（直接本文：ホスファチジルコリンは脂肪酸部分を含むリン脂質で、その不飽和脂肪酸の水添に言及） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 水添ホスファチジルコリン | 作用対象 (U1,S2→U1,S2) | 製品の水と油の乳化 | [Function(s)／SURFACTANT - EMULSIFYING／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/6692/hydrogenated-phosphatidylcholine/>)（既取得の本文：乳化と整肌が別機能として掲載。乳化剤の水と油の分散に関する背景説明） | 範囲を限定 | 一般的な乳化機構を分子個別の断定に用いない。 |
| 水添ホスファチジルコリン | 用途 (U1,S2→U1,S2) | 肌をすこやかに保つ整肌目的 | [Function(s)／SURFACTANT - EMULSIFYING／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/6692/hydrogenated-phosphatidylcholine/>)（既取得の本文：乳化と整肌が別機能として掲載。乳化剤の水と油の分散に関する背景説明） | 範囲を限定 | 乳化とは別の目的として明記。 |
| 水添ポリイソブテン | 構造 (S1→S1) | 炭化水素系の油剤 | [Table 1／Method of Manufacture: Hydrogenated Polyisobutene](<https://journals.sagepub.com/doi/full/10.1177/1091581820952385>)（直接本文：炭化水素の構造式と、ポリイソブテンの水素添加を記述） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 水添ポリイソブテン | 製法 (S1→S1) | ポリイソブテンに水素を加える | [Table 1／Method of Manufacture: Hydrogenated Polyisobutene](<https://journals.sagepub.com/doi/full/10.1177/1091581820952385>)（直接本文：炭化水素の構造式と、ポリイソブテンの水素添加を記述） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 水添ポリイソブテン | 作用対象 (U1,S2→U1,S2) | 肌を柔らかくなめらかに保つ | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/6702/hydrogenated-polyisobutene/>)（既取得の本文：肌を柔らかくなめらかに保つ） | 現行で支持 |  |
| 水添ポリイソブテン | 作用対象 (U1,S2→U1,S2) | 製品の粘度調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/6702/hydrogenated-polyisobutene/>)（既取得の本文：製品の粘度調整） | 範囲を限定 | 粘度調整から直接は確認できない肌でののびは断定しない。 |
| 水添ポリイソブテン | 規格 (S2→S3) | メーカー原料の粘度規格の違い | [PDF62ページ 15 HYDROGENATED POLYISOBUTENE 表](<https://www.nof.co.jp/files/business/oleo/english/catalog.pdf#page=62>)（直接本文：同一INCIに複数の動粘度規格） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 水添リゾレシチン | 由来 (S1→S1) | レシチンを加水分解して得るリゾレシチンが出発原料 | [Table 1: Lysolecithin／Hydrogenated Lysolecithin／Hydrogenated Lecithin](<https://doi.org/10.1177/1091581820953123>)（直接本文：レシチンの加水分解、リゾレシチンへの水添、レシチン直接水添の定義を別行で記載） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 水添リゾレシチン | 製法 (S1→S1) | リゾレシチンを水添する | [Table 1: Lysolecithin／Hydrogenated Lysolecithin／Hydrogenated Lecithin](<https://doi.org/10.1177/1091581820953123>)（直接本文：レシチンの加水分解、リゾレシチンへの水添、レシチン直接水添の定義を別行で記載） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 水添リゾレシチン | 作用対象 (U1,S2→U1,S2) | 製品中の水と油を乳化 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/6656/hydrogenated-lysolecithin/>)（既取得の本文：製品中の水と油を乳化） | 現行で支持 |  |
| 水添リゾレシチン | 作用対象 (U1,S2→U1,S2) | 洗浄を助ける | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/6656/hydrogenated-lysolecithin/>)（既取得の本文：洗浄を助ける） | 現行で支持 |  |
| 水添リゾレシチン | 注記 (N1→N1) | 未水添のリゾレシチンとレシチン直接水添品から区別 | [Table 1: Lysolecithin／Hydrogenated Lysolecithin／Hydrogenated Lecithin](<https://doi.org/10.1177/1091581820953123>)（直接本文：レシチンの加水分解、リゾレシチンへの水添、レシチン直接水添の定義を別行で記載） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 水添レシチン | 構造 (S1→S1) | 出発原料はリン脂質を含むレシチン | [Table 1: Lecithin／Hydrogenated Lecithin](<https://doi.org/10.1177/1091581820953123>)（直接本文：出発原料は主にリン脂質を含む混合物。レシチンに水素を加える） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 水添レシチン | 製法 (S1→S1) | レシチンに水素を加える | [Table 1: Lecithin／Hydrogenated Lecithin](<https://doi.org/10.1177/1091581820953123>)（直接本文：出発原料は主にリン脂質を含む混合物。レシチンに水素を加える） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 水添レシチン | 作用対象 (U1,S2→U1,S2) | 製品中の油と水の乳化 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/6653/hydrogenated-lecithin/>)（既取得の本文：製品中の油と水の乳化） | 範囲を限定 | 機構の記述を、個別に確認できる化粧品用途の説明に変更。 |
| 水添レシチン | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/6653/hydrogenated-lecithin/>)（既取得の本文：肌をすこやかに保つ目的） | 現行で支持 |  |
| スーパーオキシドジスムターゼ | 定義 (S1→S1) | SODという酵素名と反応対象のスーパーオキシド | [EC 1.15.1.1 Accepted name／Reaction／Glossary／Other names](<https://iubmb.qmul.ac.uk/enzyme/EC1/15/1/1.html>)（直接本文：酵素名SOD、スーパーオキシドから過酸化水素と酸素が生じる反応を掲載） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| スーパーオキシドジスムターゼ | 作用対象 (U1,S2→U1,S2) | 化粧品の中の原料の酸化を防ぐ目的 | [ANTIOXIDANT](<https://cosmileeurope.eu/inci/detail/15738/superoxide-dismutase/>)（既取得の本文：化粧品の中の原料の酸化を防ぐ目的） | 現行で支持 |  |
| スーパーオキシドジスムターゼ | 作用対象 (U1,S2→U1,S2) | 整肌目的。酵素反応から人の肌での効果を外挿しない | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/15738/superoxide-dismutase/>)（既取得の本文：整肌目的。酵素反応から人の肌での効果を外挿しない） | 現行で支持 |  |
| スギナエキス | 分類 (S1→S1) | スギナとツクシは同じ植物。ツクシは胞子茎 | [学名・別名・植物解説](<https://www.pharm.kumamoto-u.ac.jp/yakusodb/detail/007224.php>)（直接本文：Equisetum arvense の胞子茎がツクシ。化粧品原料の抽出部位とは別）／[Name of plant／Type of preparation／ADSTRINGENT／SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/5271/equisetum-arvense-extract/>)（既取得の本文：同じ学名の抽出物で、引き締めと柔軟の機能） | 追加出典で支持 | ツクシ自体が原料の抽出部位だとはしない。 |
| スギナエキス | 製法 (S1→S1) | スギナから得るエキス | [Name of plant／Type of preparation／ADSTRINGENT／SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/5271/equisetum-arvense-extract/>)（既取得の本文：同じ学名の抽出物で、引き締めと柔軟の機能） | 現行で支持 |  |
| スギナエキス | 作用対象 (U1,S2→U1,S2) | 収れんとして肌を引き締める用途 | [Name of plant／Type of preparation／ADSTRINGENT／SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/5271/equisetum-arvense-extract/>)（既取得の本文：同じ学名の抽出物で、引き締めと柔軟の機能） | 現行で支持 |  |
| スギナエキス | 用途 (U1,S2→U1,S2) | 肌を柔らかく保つ用途 | [Name of plant／Type of preparation／ADSTRINGENT／SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/5271/equisetum-arvense-extract/>)（既取得の本文：同じ学名の抽出物で、引き締めと柔軟の機能） | 現行で支持 |  |
| スクレロチウムガム | 由来 (S1→S1) | スクレロチウム属の菌が作る | [表1 Sclerotium Gum 行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：Sclerotium rolfsiiの多糖。ブドウ糖の単位の構造と、水性増粘、乳化安定の各機能） | 現行で支持 |  |
| スクレロチウムガム | 構造 (S1→S1) | ブドウ糖がつながった多糖 | [表1 Sclerotium Gum 行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：Sclerotium rolfsiiの多糖。ブドウ糖の単位の構造と、水性増粘、乳化安定の各機能） | 現行で支持 |  |
| スクレロチウムガム | 作用対象 (U1,S2→U1,S2) | 製品の水性部分の増粘 | [表1 Sclerotium Gum 行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：Sclerotium rolfsiiの多糖。ブドウ糖の単位の構造と、水性増粘、乳化安定の各機能） | 範囲を限定 | 感触の一般化でなく水相への作用。 |
| スクレロチウムガム | 用途 (U1,S2→U1,S2) | 乳化製品で水と油を分離しにくくする | [表1 Sclerotium Gum 行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：Sclerotium rolfsiiの多糖。ブドウ糖の単位の構造と、水性増粘、乳化安定の各機能） | 現行で支持 |  |
| ステアラルコニウムヘクトライト | 定義 (S1→S1) | 粘土鉱物ヘクトライトを使用 | [表1 Stearalkonium Hectorite／Chemistry - Impurities](<https://www.cir-safety.org/sites/default/files/Hector032012FR.pdf#page=7>)（直接本文：ヘクトライトを塩化ステアラルコニウムで処理する定義と反応。別ヘクトライト誘導体は別行） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ステアラルコニウムヘクトライト | 製法 (S1→S1) | 塩化ステアラルコニウムで処理 | [表1 Stearalkonium Hectorite／Chemistry - Impurities](<https://www.cir-safety.org/sites/default/files/Hector032012FR.pdf#page=7>)（直接本文：ヘクトライトを塩化ステアラルコニウムで処理する定義と反応。別ヘクトライト誘導体は別行） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ステアラルコニウムヘクトライト | 作用対象 (U1,S2→U1,S2) | 製品を増粘 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/15435/stearalkonium-hectorite/>)（既取得の本文：製品を増粘） | 範囲を限定 | 掲載された一般用途としては相を断定しない。 |
| ステアラルコニウムヘクトライト | 作用対象 (U1,S2→U1,S2) | 製品をゲル状にする | [GEL FORMING](<https://cosmileeurope.eu/inci/detail/15435/stearalkonium-hectorite/>)（既取得の本文：製品をゲル状にする） | 範囲を限定 | 混合グレードの油のゲル化を、成分単独の一般的用途の証明としない。 |
| ステアリン酸コレステリル | 構造 (S1→S1) | ステアリン酸とコレステロールからなるエステル油 | [日本化粧品技術者会・当該用語本文](<https://www.sccj-ifscc.com/library/glossary_detail/869>)（既取得の本文：ステアリン酸とコレステロールのエステル油。乳化製品のエモリエント、スティック製品で展延性・付着性） | 現行で支持 |  |
| ステアリン酸コレステリル | 作用対象 (U1,S2→U1,S2) | クリーム等で肌を柔らかく整える用途 | [日本化粧品技術者会・当該用語本文](<https://www.sccj-ifscc.com/library/glossary_detail/869>)（既取得の本文：ステアリン酸とコレステロールのエステル油。乳化製品のエモリエント、スティック製品で展延性・付着性） | 現行で支持 |  |
| ステアリン酸コレステリル | 用途 (U1,S2→U1,S2) | 口紅等のスティックでのびと密着感を調整する用途 | [日本化粧品技術者会・当該用語本文](<https://www.sccj-ifscc.com/library/glossary_detail/869>)（既取得の本文：ステアリン酸とコレステロールのエステル油。乳化製品のエモリエント、スティック製品で展延性・付着性） | 現行で支持 |  |
| ステアリン酸ジメチルアミノプロピルアミド | 構造 (S1→S1) | ステアリン酸由来の鎖とアミン部分を持つ | [表1 Stearamidopropyl Dimethylamine／図2](<https://www.cir-safety.org/sites/default/files/amidoa062014final.pdf#page=14>)（直接本文：ステアリン酸とジメチルアミノプロピルアミンの反応物の定義・構造） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ステアリン酸ジメチルアミノプロピルアミド | 作用対象 (U1,S2→U1,S2) | 髪の静電気を抑える用途 | [ANTISTATIC／HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/15455/stearamidopropyl-dimethylamine/>)（既取得の本文：髪の帯電防止と髪の柔らかさ・くし通りを整える機能） | 現行で支持 |  |
| ステアリン酸ジメチルアミノプロピルアミド | 用途 (U1,S2→U1,S2) | 髪の手触りとくし通りを整える用途 | [ANTISTATIC／HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/15455/stearamidopropyl-dimethylamine/>)（既取得の本文：髪の帯電防止と髪の柔らかさ・くし通りを整える機能） | 現行で支持 |  |
| ステアリン酸スクロース | 構造 (S1→S1) | ショ糖とステアリン酸が結びついた原料 | [Sucrose Stearate／DEFINITION](<https://doi.usp.org/USPNF/USPNF_M1009_01_01.html>)（直接本文：スクロースのステアリン酸エステルを主とする原料の規格）／[Substance information／SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/15694/sucrose-stearate/>)（既取得の本文：スクロースの別名saccharose、乳化機能） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ステアリン酸スクロース | 作用対象 (U1,S2→U1,S2) | 製品の水と油を細かく混ぜる | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/15694/sucrose-stearate/>)（既取得の本文：製品の水と油を細かく混ぜる） | 範囲を限定 | 現行資料が個別に明示する乳化機能を優先し、分子部分の説明は一般論から断定しない。 |
| ステアリン酸ステアリル | 構造 (S1→S1) | ステアリン酸とステアリルアルコールのエステル | [表5・PDF50ページ Stearyl Stearate 同一行](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：ステアリルアルコールとステアリン酸のエステル。skin conditioning occlusive と非水系増粘） | 現行で支持 |  |
| ステアリン酸ステアリル | 作用対象 (U1,S2→U1,S2) | 油性成分が肌の表面に残り水分蒸発を抑える | [表5・PDF50ページ Stearyl Stearate 同一行](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：ステアリルアルコールとステアリン酸のエステル。skin conditioning occlusive と非水系増粘）／[PDF3ページ SKIN CONDITIONING - OCCLUSIVE](<https://api.tech.ec.europa.eu/cosing20/1.0/api/functions/export-pdf#page=3>)（直接本文：肌の表面からの水分蒸発を遅らせる機能定義） | 追加出典で支持 | 原料の役割と機能定義を結ぶ読者用リンクを補う。 |
| ステアリン酸ステアリル | 用途 (U1,S2→U1,S2) | 製品の非水性部分の増粘 | [表5・PDF50ページ Stearyl Stearate 同一行](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：ステアリルアルコールとステアリン酸のエステル。skin conditioning occlusive と非水系増粘） | 現行で支持 |  |
| ステアリン酸ポリエチレングリコール | 構造 (S1→S1) | PEGとステアリン酸が結びついた原料 | [製品情報・組成／INCI／HLB／特徴・主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20805V>)（直接本文：PEG-5モノステアリン酸、乳液・クリーム乳化、HLB 8）／[製品情報・組成／INCI／HLB／特徴・主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20810V>)（直接本文：PEG-10モノステアリン酸、乳液・クリーム乳化、HLB 11） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ステアリン酸ポリエチレングリコール | 作用対象 (U1,S2→U1,S2) | メーカー例では乳液とクリームで水と油を乳化 | [製品情報・組成／INCI／HLB／特徴・主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20805V>)（直接本文：PEG-5モノステアリン酸、乳液・クリーム乳化、HLB 8）／[製品情報・組成／INCI／HLB／特徴・主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20810V>)（直接本文：PEG-10モノステアリン酸、乳液・クリーム乳化、HLB 11） | 追加出典で支持 | 乳化剤と洗顔フォーム安定剤の記述を混同しない。見出しも原料例に限定。 |
| ステアリン酸ポリエチレングリコール | 規格 (S3→S3) | PEG鎖長・HLBが異なる規格 | [製品情報・組成／INCI／HLB／特徴・主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20805V>)（直接本文：PEG-5モノステアリン酸、乳液・クリーム乳化、HLB 8）／[製品情報・組成／INCI／HLB／特徴・主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20810V>)（直接本文：PEG-10モノステアリン酸、乳液・クリーム乳化、HLB 11） | 追加出典で支持 | 製品ページで比較できる仕様差に限定。用途の違いまで一律に推測しない。 |
| ステアリン酸ポリエチレングリコール-6ソルビタン | 構造 (S1→S1) | ソルビタン、ステアリン酸、ポリオキシエチレン鎖の組合せ | [由来および定義／配合目的](<https://kcia.or.kr/cid/search/ingd_view.php?no=4236>)（直接本文：ステアリン酸のエトキシ化ソルビタンエステル、EO平均6モル、界面活性剤（乳化剤）） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ステアリン酸ポリエチレングリコール-6ソルビタン | 規格 (S2→S1) | 平均6単位。個々の分子の数を断定しない | [由来および定義／配合目的](<https://kcia.or.kr/cid/search/ingd_view.php?no=4236>)（直接本文：ステアリン酸のエトキシ化ソルビタンエステル、EO平均6モル、界面活性剤（乳化剤）） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ステアリン酸ポリエチレングリコール-6ソルビタン | 作用対象 (U1,S2→U1,S2) | 製品の油と水を混ぜ合わせる乳化用途 | [由来および定義／配合目的](<https://kcia.or.kr/cid/search/ingd_view.php?no=4236>)（直接本文：ステアリン酸のエトキシ化ソルビタンエステル、EO平均6モル、界面活性剤（乳化剤）） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ステアリン酸ポリオキシエチレングリセリル | 構造 (S1→S1) | グリセリンにポリオキシエチレン鎖とステアリン酸を結合 | [組成／外原規成分名 540167／INCI／主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GM-15>)（直接本文：PEG-15グリセリルステアレート。乳液・クリームなどの乳化）／[組成／外原規成分名 540167／INCI／主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GM-40>)（直接本文：同一外原規分類のPEG-40グリセリルステアレート。同類の用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ステアリン酸ポリオキシエチレングリセリル | 作用対象 (U1,S2→U1,S2) | 乳液やクリームで油と水を混ぜ合わせるメーカー例 | [組成／外原規成分名 540167／INCI／主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GM-15>)（直接本文：PEG-15グリセリルステアレート。乳液・クリームなどの乳化）／[組成／外原規成分名 540167／INCI／主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GM-40>)（直接本文：同一外原規分類のPEG-40グリセリルステアレート。同類の用途） | 追加出典で支持 | 出典が示すグレード例に見出しも限定。 |
| ステアリン酸ポリオキシエチレングリセリル | 注記 (N1→N1) | 同じ外原規分類名でも製品の表示名は異なり、アプリではまとめて扱う | [組成／外原規成分名 540167／INCI／主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GM-15>)（直接本文：PEG-15グリセリルステアレート。乳液・クリームなどの乳化）／[組成／外原規成分名 540167／INCI／主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GM-40>)（直接本文：同一外原規分類のPEG-40グリセリルステアレート。同類の用途） | 記録上の注意 | 原料の化学的同一性を意味しない画面の取扱い。 |
| ステアリン酸ポリオキシエチレングリセリル | 規格 (N2→N2) | 同一分類に鎖長の異なる規格が含まれ得る | [組成／外原規成分名 540167／INCI／主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GM-15>)（直接本文：PEG-15グリセリルステアレート。乳液・クリームなどの乳化）／[組成／外原規成分名 540167／INCI／主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GM-40>)（直接本文：同一外原規分類のPEG-40グリセリルステアレート。同類の用途） | 追加出典で支持 | 15・40の別規格で鎖長を同一視しない。製品組成全体は不明。 |
| ステアリン酸ポリグリセリル | 構造 (S1→S1) | 複数単位がつながったグリセリンにステアリン酸が結合 | [表3 Polyglyceryl-5／-8／-10 Stearate の各行](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：ステアリン酸とポリグリセリンのエステル。単位数の違い、乳化剤） | 現行で支持 |  |
| ステアリン酸ポリグリセリル | 作用対象 (U1,S2→U1,S2) | 製品中で水と油の乳化に使用 | [表3 Polyglyceryl-5／-8／-10 Stearate の各行](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：ステアリン酸とポリグリセリンのエステル。単位数の違い、乳化剤） | 現行で支持 |  |
| ステアリン酸ポリグリセリル | 注記 (N1→N1) | グリセリン部分の平均長が異なるものを選択上まとめる | [表3 Polyglyceryl-5／-8／-10 Stearate の各行](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：ステアリン酸とポリグリセリンのエステル。単位数の違い、乳化剤）／[ポリグリセリル-10製品の表示名称・INCI・医薬部外品表示名](<https://fuji-kasei-database.com/materials/00433/>)（既取得の本文：-10の具体品に包括名を併記） | 記録上の注意 | 化学形の同一性ではなくアプリ上のグループ。 |
| ステアリン酸マグネシウム | 定義 (S1→S1) | ステアリン酸のマグネシウム塩を含む原料 | [Magnesium Stearate／DEFINITION](<https://doi.usp.org/USPNF/USPNF_M47010_01_01.html>)（直接本文：ステアリン酸Mgとパルミチン酸Mgを主体とする混合物の米国薬局方規格） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ステアリン酸マグネシウム | 規格 (→S2) | 米国薬局方の成分規格には他の脂肪酸のマグネシウム塩も含む | [Magnesium Stearate／DEFINITION](<https://doi.usp.org/USPNF/USPNF_M47010_01_01.html>)（直接本文：ステアリン酸Mgとパルミチン酸Mgを主体とする混合物の米国薬局方規格） | 追加出典で支持 | 規格上の混合物を化粧品のあらゆる原料規格に一般化しない。 |
| ステアリン酸マグネシウム | 作用対象 (U1,S2→U1,S3) | 粉末製品の固まり防止 | [ANTICAKING](<https://cosmileeurope.eu/inci/detail/8561/magnesium-stearate/>)（既取得の本文：製品粉の凝集を防ぐ） | 現行で支持 |  |
| ステアリン酸マグネシウム | 用途 (U1,S2→U1,S3) | 製品のかさの調整 | [BULKING](<https://cosmileeurope.eu/inci/detail/8561/magnesium-stearate/>)（既取得の本文：化粧品製品のかさの調整） | 範囲を限定 | 「基剤」という曖昧な見出しを具体化。 |
| ステアリン酸水添ヒマシ油 | 製法 (S1→S1) | 出発原料はヒマシ油を水素添加して得る水添ヒマシ油 | [対象の元原料 Substance information](<https://cosmileeurope.eu/inci/detail/6589/hydrogenated-castor-oil/>)（直接本文：ヒマシ油の水素添加原料） | 追加出典で支持 | 硬さの程度は当該資料からは一般化しない。 |
| ステアリン酸水添ヒマシ油 | 構造 (S1,N1→S1,N1) | 水添ヒマシ油にステアリン酸が結びつくため元の油とは異なる | [キャストライド MSの化粧品表示名称・INCI・特徴](<https://nationalmimatsu.co.jp/product-details-ester1.html>)（既取得の本文：水添ヒマシ油ステアリン酸エステルの同名グレード。水を抱えてクリーム状、感触改良用） | 現行で支持 |  |
| ステアリン酸水添ヒマシ油 | 作用対象 (U1,S2→U1,S2) | 製品中で水を抱えクリーム状になる原料例 | [キャストライド MSの化粧品表示名称・INCI・特徴](<https://nationalmimatsu.co.jp/product-details-ester1.html>)（既取得の本文：水添ヒマシ油ステアリン酸エステルの同名グレード。水を抱えてクリーム状、感触改良用） | 範囲を限定 | 例の物性であって肌の保水作用とはしない。見出しも限定。 |
| ステアロイルオキシステアリン酸イソセチル | 構造 (S1→S1) | イソセチルアルコールとステアリン酸を含むエステル | [由来および定義／配合目的](<https://kcia.or.kr/cid/search/ingd_view.php?no=2470>)（直接本文：対象はエステルであり、非水系の粘度増加剤に分類）／[Substance information／SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/7410/isocetyl-stearoyl-stearate/>)（既取得の本文：イソセチルアルコール部分とステアリン酸部分、および肌を柔らかくする用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ステアロイルオキシステアリン酸イソセチル | 作用対象 (U1,S2→U1,S2) | 肌の表面をなめらかに保つ用途 | [Substance information／SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/7410/isocetyl-stearoyl-stearate/>)（既取得の本文：イソセチルアルコール部分とステアリン酸部分、および肌を柔らかくする用途） | 現行で支持 |  |
| ステアロイルオキシステアリン酸イソセチル | 用途 (U1,S2→U1,S2) | 製品の油性部分の増粘 | [由来および定義／配合目的](<https://kcia.or.kr/cid/search/ingd_view.php?no=2470>)（直接本文：対象はエステルであり、非水系の粘度増加剤に分類） | 追加出典で支持 | 水性相にも一律に増粘を想定させない。 |
| ステアロイルメチルタウリンナトリウム | 構造 (S1→S1) | ステアリン酸とメチルタウリンがつながる | [表1・PDF11ページ Sodium Methyl Stearoyl Taurate](<https://www.cir-safety.org/sites/default/files/taurat122015FR.pdf#page=11>)（直接本文：ステアリン酸とN-メチルタウリンのアミドのナトリウム塩） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ステアロイルメチルタウリンナトリウム | 規格 (S1→S1) | 結合後の化合物のナトリウム塩 | [表1・PDF11ページ Sodium Methyl Stearoyl Taurate](<https://www.cir-safety.org/sites/default/files/taurat122015FR.pdf#page=11>)（直接本文：ステアリン酸とN-メチルタウリンのアミドのナトリウム塩） | 追加出典で支持 | 化合物の酸と塩の状態を区別。 |
| ステアロイルメチルタウリンナトリウム | 作用対象 (U1,S2→U1,S2) | 洗浄料に泡を立てる用途 | [FOAMING](<https://cosmileeurope.eu/inci/detail/14939/sodium-methyl-stearoyl-taurate/>)（既取得の本文：洗浄料に泡を立てる用途） | 現行で支持 |  |
| ステアロイルメチルタウリンナトリウム | 作用対象 (U1,S2→U1,S2) | 皮脂などの汚れを洗浄する用途 | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/14939/sodium-methyl-stearoyl-taurate/>)（既取得の本文：皮脂などの汚れを洗浄する用途） | 範囲を限定 | 油の溶解・化学反応ではなく洗浄用途として述べる。 |
| スピルリナプラテンシスエキス | 分類 (S1→S1) | スピルリナは光合成する藍藻（シアノバクテリア） | [PDF1ページ Synonym／Definition](<https://www.tga.gov.au/sites/default/files/cm-cg-arthrospira-platensis.pdf#page=1>)（直接本文：Spirulina platensis の別名。光合成を行うシアノバクテリアと乾燥全細胞粉末の定義） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| スピルリナプラテンシスエキス | 製法 (S1→S1) | 成分はスピルリナの抽出物 | [Type of preparation／SKIN PROTECTING](<https://cosmileeurope.eu/inci/detail/15409/spirulina-platensis-extract/>)（既取得の本文：抽出物であり、化粧品で皮膚保護に使う） | 現行で支持 |  |
| スピルリナプラテンシスエキス | 作用対象 (U1,S2→U1,S2) | 化粧品の皮膚保護用途であり、具体的効能を保証する記述ではない | [Type of preparation／SKIN PROTECTING](<https://cosmileeurope.eu/inci/detail/15409/spirulina-platensis-extract/>)（既取得の本文：抽出物であり、化粧品で皮膚保護に使う） | 現行で支持 |  |
| スピルリナプラテンシスエキス | 規格 (S3→S3) | 乾燥全細胞粉末と抽出物を区別 | [PDF1ページ Synonym／Definition](<https://www.tga.gov.au/sites/default/files/cm-cg-arthrospira-platensis.pdf#page=1>)（直接本文：Spirulina platensis の別名。光合成を行うシアノバクテリアと乾燥全細胞粉末の定義）／[Type of preparation／SKIN PROTECTING](<https://cosmileeurope.eu/inci/detail/15409/spirulina-platensis-extract/>)（既取得の本文：抽出物であり、化粧品で皮膚保護に使う） | 追加出典で支持 | 全細胞の粉末と化粧品のエキスを同一視しない。 |
| スフィンゴモナスエキス | 由来 (S1→S1) | スフィンゴモナスの発酵物から取り出した原料 | [PDF2ページ 表示名称関連情報](<https://www.dainihonkasei.com/products/pdf/biosera-gel.pdf#page=2>)（直接本文：スフィンゴモナスエキスとSphingomonas Ferment Extractのメーカー表記対応。ジェルは混合品）／[Substance information](<https://cosmileeurope.eu/inci/detail/15387/sphingomonas-ferment-extract/>)（直接本文：Ferment は発酵物、Extract は抽出物の表記）／[Description・Sphingomonas extract の定義](<https://patents.google.com/patent/JP2010208950A/en>)（直接本文：例示の発酵原料は培養菌体のスフィンゴ糖脂質・リン脂質を含む） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| スフィンゴモナスエキス | 構造 (S2→S2) | 菌体に由来する脂質を含む原料の例 | [Description・Sphingomonas extract の定義](<https://patents.google.com/patent/JP2010208950A/en>)（直接本文：例示の発酵原料は培養菌体のスフィンゴ糖脂質・リン脂質を含む） | 追加出典で支持 | 特許の原料例で、混合ジェルのデータから単独作用を推測しない。 |
| スフィンゴモナスエキス | 作用対象 (U1,S2→U1,S2) | 化粧品中で肌のうるおいを守る用途例 | [同一成分の配合目的本文](<https://www.co-op.ne.jp/cosmetics/element/detail.html?CD=8003211>)（既取得の本文：スフィンゴモナスエキスをうるおいを守る目的と説明） | 範囲を限定 | 配合目的の記載までとし、メーカー混合品の試験を単一成分の効果としない。 |
| スフィンゴモナスエキス | 限定 (S3→S3) | 表示名は菌の発酵物の抽出物を示す | [PDF2ページ 表示名称関連情報](<https://www.dainihonkasei.com/products/pdf/biosera-gel.pdf#page=2>)（直接本文：スフィンゴモナスエキスとSphingomonas Ferment Extractのメーカー表記対応。ジェルは混合品）／[Substance information](<https://cosmileeurope.eu/inci/detail/15387/sphingomonas-ferment-extract/>)（直接本文：Ferment は発酵物、Extract は抽出物の表記）／[Description・Sphingomonas extract の定義](<https://patents.google.com/patent/JP2010208950A/en>)（直接本文：例示の発酵原料は培養菌体のスフィンゴ糖脂質・リン脂質を含む） | 範囲を限定 | 生菌の有無や数を表示から判定できるとは述べない。 |
| スルホコハク酸セテアリル二ナトリウム | 由来 (S1→S1) | セチルアルコールやステアリルアルコールを出発部分とする | [Substance information／Disodium／Cetearyl／Sulfosuccinates](<https://cosmileeurope.eu/inci/detail/4909/disodium-cetearyl-sulfosuccinate/>)（既取得の本文：同名原料でセチル／ステアリルのC16／C18部分、スルホコハク酸、二ナトリウム塩を説明） | 範囲を限定 | 全原料が一律に一定組成の混合物であるとはしない。 |
| スルホコハク酸セテアリル二ナトリウム | 構造 (S1→S1) | スルホコハク酸由来の部分を持つナトリウム塩 | [Substance information／Disodium／Cetearyl／Sulfosuccinates](<https://cosmileeurope.eu/inci/detail/4909/disodium-cetearyl-sulfosuccinate/>)（既取得の本文：同名原料でセチル／ステアリルのC16／C18部分、スルホコハク酸、二ナトリウム塩を説明） | 現行で支持 |  |
| スルホコハク酸セテアリル二ナトリウム | 作用対象 (U1,S2→U1,S2) | 洗浄用途 | [CLEANSING／SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/4909/disodium-cetearyl-sulfosuccinate/>)（既取得の本文：洗浄用途） | 現行で支持 |  |
| スルホコハク酸セテアリル二ナトリウム | 作用対象 (U1,S2→U1,S2) | 泡立ちを助ける用途 | [FOAMING／FOAM BOOSTING](<https://cosmileeurope.eu/inci/detail/4909/disodium-cetearyl-sulfosuccinate/>)（既取得の本文：泡立ちを助ける用途） | 現行で支持 |  |
| スルホコハク酸セテアリル二ナトリウム | 作用対象 (U1,S2→U1,S2) | 製品の水と油を乳化 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/4909/disodium-cetearyl-sulfosuccinate/>)（既取得の本文：製品の水と油を乳化） | 現行で支持 |  |
| セイヨウシロヤナギ樹皮エキス | 部位 (S1→S1) | 樹皮から得る抽出物 | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/14080/salix-alba-bark-extract/>)（既取得の本文：セイヨウシロヤナギの樹皮からのエキス） | 現行で支持 |  |
| セイヨウシロヤナギ樹皮エキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/14080/salix-alba-bark-extract/>)（既取得の本文：肌をすこやかに保つ目的） | 現行で支持 |  |
| セイヨウシロヤナギ樹皮エキス | 作用対象 (U1,S2→U1,S2) | 肌を引き締める目的 | [ADSTRINGENT](<https://cosmileeurope.eu/inci/detail/14080/salix-alba-bark-extract/>)（既取得の本文：肌を引き締める目的） | 現行で支持 |  |
| セイヨウシロヤナギ樹皮エキス | 定義 (S3→S3) | 樹皮抽出物とサリチル酸単独の配合を区別 | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/14080/salix-alba-bark-extract/>)（既取得の本文：セイヨウシロヤナギの樹皮からのエキス）／[Name / description](<https://cosmileeurope.eu/inci/detail/14076/salicylic-acid/>)（直接本文：サリチル酸は定義された化合物で、樹皮抽出物の名称ではない） | 追加出典で支持 | 抽出物中のサリチル酸の有無や量は断定しない。 |
| セイヨウニワトコエキス | 分類 (S1→S1) | セイヨウニワトコはエルダーとも呼ぶ | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/14125/sambucus-nigra-flower-extract/>)（既取得の本文：エルダーと呼ぶ Sambucus nigra の花の原料例） | 現行で支持 |  |
| セイヨウニワトコエキス | 部位 (S2→S2) | 照合した原料例では花を抽出する | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/14125/sambucus-nigra-flower-extract/>)（既取得の本文：エルダーと呼ぶ Sambucus nigra の花の原料例） | 現行で支持 |  |
| セイヨウニワトコエキス | 作用対象 (U1,S2→U1,S2) | 花エキスの整肌用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/14125/sambucus-nigra-flower-extract/>)（既取得の本文：花エキスの整肌用途） | 範囲を限定 | 花の資料が用途根拠のため見出しにも花の例と記す。 |
| セイヨウニワトコエキス | 限定 (S3→S3) | 果実エキスは使用部位が異なる別の原料 | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/14125/sambucus-nigra-flower-extract/>)（既取得の本文：エルダーと呼ぶ Sambucus nigra の花の原料例）／[Used plant parts](<https://cosmileeurope.eu/inci/detail/14128/sambucus-nigra-fruit-extract/>)（直接本文：同種セイヨウニワトコの果肉由来のエキス） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| セイヨウネズ果実エキス | 部位 (S1→S1) | ジュニパーベリーはセイヨウネズの実のような部分 | [Key facts (Latin / Common / Botanical name)](<https://www.ema.europa.eu/en/medicines/herbal/juniperi-galbulus-pseudo-fructus>)（直接本文：Juniperus communis の実状の球果をジュニパー・コーンベリーと呼ぶ）／[Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/7669/juniperus-communis-fruit-extract/>)（既取得の本文：同じ種の実の部分から得る抽出物） | 追加出典で支持 | 植物学上の球果と果実の誤同定を避ける。 |
| セイヨウネズ果実エキス | 製法 (S1→S1) | 実の部分の抽出物である | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/7669/juniperus-communis-fruit-extract/>)（既取得の本文：同じ種の実の部分から得る抽出物） | 現行で支持 |  |
| セイヨウネズ果実エキス | 作用対象 (U1,S2→U1,S2) | 製品などに香りをつける目的 | [FRAGRANCE](<https://cosmileeurope.eu/inci/detail/7669/juniperus-communis-fruit-extract/>)（既取得の本文：製品などに香りをつける目的） | 現行で支持 |  |
| セイヨウネズ果実エキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/7669/juniperus-communis-fruit-extract/>)（既取得の本文：肌をすこやかに保つ目的） | 現行で支持 |  |
| セスキイソステアリン酸ソルビタン | 構造 (S1→S1) | ソルビタンとイソステアリン酸のモノ・ジエステルの混合物 | [PDF11ページ 表1 Sorbitan Sesquiisostearate](<https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=11>)（既取得の本文：ソルビトール由来のソルビタンにイソステアリン酸が一つ又は二つ結合した混合物。乳化用途） | 現行で支持 |  |
| セスキイソステアリン酸ソルビタン | 性状 (S1→S1) | イソステアリン酸は分岐脂肪酸 | [Definition](<https://www.cir-safety.org/sites/default/files/Fatty%20Acids.pdf#page=56>)（直接本文：分岐脂肪酸の定義） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| セスキイソステアリン酸ソルビタン | 作用対象 (U1,S2→U1,S2) | 製品の水と油を混ぜ合わせる乳化 | [PDF11ページ 表1 Sorbitan Sesquiisostearate](<https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=11>)（既取得の本文：ソルビトール由来のソルビタンにイソステアリン酸が一つ又は二つ結合した混合物。乳化用途） | 現行で支持 |  |
| セスキオレイン酸ソルビタン | 構造 (S1→S1) | ソルビタンと脂肪酸オレイン酸が一つ又は二つ結びついた混合物 | [PDF11ページ 表1 Sorbitan Sesquioleate](<https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=11>)（既取得の本文：ソルビトール由来のソルビタンとオレイン酸のモノ・ジエステルの混合物と乳化用途） | 現行で支持 |  |
| セスキオレイン酸ソルビタン | 作用対象 (U1,S2→U1,S2) | 製品の油と水を均一に混ぜ合わせる乳化 | [PDF11ページ 表1 Sorbitan Sesquioleate](<https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=11>)（既取得の本文：ソルビトール由来のソルビタンとオレイン酸のモノ・ジエステルの混合物と乳化用途） | 現行で支持 |  |
| セタノール | 構造 (S1→S1) | セタノールはセチルアルコール、炭素16個を持つ脂肪族アルコール | [Name / description](<https://cosmileeurope.eu/inci/detail/2973/cetyl-alcohol/>)（既取得の本文：同一名 Cetyl Alcohol、Hexadecan-1-ol） | 現行で支持 |  |
| セタノール | 性状 (S2→S2) | 室温で固形の脂肪族アルコール | [製品データ](<https://www.tcichemicals.com/JP/en/p/H0071>)（直接本文：セタノールの別名と常温性状） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| セタノール | 作用対象 (U1,S2→U1,S2) | 乳化製品の粘度調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/2973/cetyl-alcohol/>)（既取得の本文：乳化製品の粘度調整） | 現行で支持 |  |
| セタノール | 作用対象 (U1,S2→U1,S2) | 製品の水と油が分離しにくくなるようにする | [EMULSION STABILISING](<https://cosmileeurope.eu/inci/detail/2973/cetyl-alcohol/>)（既取得の本文：製品の水と油が分離しにくくなるようにする） | 現行で支持 |  |
| セタノール | 注記 (S3→S3) | エタノールとは化学構造が異なる | [製品データ](<https://www.tcichemicals.com/JP/en/p/H0071>)（直接本文：セタノールの別名と常温性状）／[ChEBI Name／Formula](<https://www.ebi.ac.uk/chebi/CHEBI:16236>)（直接本文：エタノールは炭素2個の別の化合物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| セチルエステルズ | 構造 (S1→S1) | 長い炭素鎖を持つ脂肪酸とアルコール由来の複数エステルの混合物 | [表5・PDF44ページ Cetyl Esters の行](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：飽和脂肪族アルコールおよび脂肪酸のエステルの合成ワックス。パルミチン酸セチルを含むことがある。emollient） | 現行で支持 |  |
| セチルエステルズ | 性状 (S1→S1) | ワックス状の油性原料 | [表5・PDF44ページ Cetyl Esters の行](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：飽和脂肪族アルコールおよび脂肪酸のエステルの合成ワックス。パルミチン酸セチルを含むことがある。emollient） | 現行で支持 |  |
| セチルエステルズ | 作用対象 (U1,S2→U1,S2) | 肌に油分を補って柔らかくなめらかにする用途 | [表5・PDF44ページ Cetyl Esters の行](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：飽和脂肪族アルコールおよび脂肪酸のエステルの合成ワックス。パルミチン酸セチルを含むことがある。emollient） | 現行で支持 |  |
| セチルエステルズ | 規格 (N1→N1) | パルミチン酸セチルなどを含み得る | [表5・PDF44ページ Cetyl Esters の行](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：飽和脂肪族アルコールおよび脂肪酸のエステルの合成ワックス。パルミチン酸セチルを含むことがある。emollient） | 現行で支持 |  |
| セチルジメチルブチル | 由来 (S1→S1) | セタノール由来の鎖を含む | [表2 Cetyl Dimethylbutyl Ether 構造と機能／Method of Manufacture](<https://www.cir-safety.org/sites/default/files/FR_FattyEthers_122022.pdf>)（既取得の本文：セチル鎖と枝分かれした炭素鎖の間に酸素原子があるエーテル。肌を柔らかくする） | 現行で支持 |  |
| セチルジメチルブチル | 構造 (S1→S1) | 枝分かれした鎖と酸素原子を介して結合した油性エーテル | [表2 Cetyl Dimethylbutyl Ether 構造と機能／Method of Manufacture](<https://www.cir-safety.org/sites/default/files/FR_FattyEthers_122022.pdf>)（既取得の本文：セチル鎖と枝分かれした炭素鎖の間に酸素原子があるエーテル。肌を柔らかくする） | 現行で支持 |  |
| セチルジメチルブチル | 作用対象 (U1,S2→U1,S2) | 肌を柔らかく保つ用途 | [表2 Cetyl Dimethylbutyl Ether 構造と機能／Method of Manufacture](<https://www.cir-safety.org/sites/default/files/FR_FattyEthers_122022.pdf>)（既取得の本文：セチル鎖と枝分かれした炭素鎖の間に酸素原子があるエーテル。肌を柔らかくする） | 現行で支持 |  |
| セチルポリエチレングリコール/ポリオキシプロピレン-10/1ジメチコン | 構造 (S1→S1) | ポリエーテル部分と分岐アルキル部分を持つシリコーン | [KF-6048 同一INCI の Features](<https://www.shinetsusilicone-global.com/products/personalcare/products/polyether_modified_silicones.shtml>)（既取得の本文：ポリエーテル変性・アルキル分岐のシリコーン。油へのなじみ。メーカー例の油中水型乳化） | 現行で支持 |  |
| セチルポリエチレングリコール/ポリオキシプロピレン-10/1ジメチコン | 性状 (S1→S1) | 油とのなじみが原料例で記載 | [KF-6048 同一INCI の Features](<https://www.shinetsusilicone-global.com/products/personalcare/products/polyether_modified_silicones.shtml>)（既取得の本文：ポリエーテル変性・アルキル分岐のシリコーン。油へのなじみ。メーカー例の油中水型乳化） | 範囲を限定 | 適用資料はKF-6048。独立した分子親水性の断定を外した。 |
| セチルポリエチレングリコール/ポリオキシプロピレン-10/1ジメチコン | 作用対象 (U1,S2→U1,S2) | 油中に水滴を分散させる油中水型乳化 | [KF-6048 同一INCI の Features](<https://www.shinetsusilicone-global.com/products/personalcare/products/polyether_modified_silicones.shtml>)（既取得の本文：ポリエーテル変性・アルキル分岐のシリコーン。油へのなじみ。メーカー例の油中水型乳化） | 範囲を限定 | 「主に」ではなくメーカーの確認できる原料例とする。 |
| セチル硫酸ナトリウム | 構造 (S1→S1) | 炭素鎖16のセチル硫酸エステルのナトリウム塩 | [Synonyms／Molecular Formula](<https://www.tcichemicals.com/OP/en/p/H0080>)（直接本文：対象の化学名は Sodium Hexadecyl Sulfate、16炭素の硫酸エステル塩。試薬品は別原料を含むため組成一般化はしない） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| セチル硫酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 汚れを落とす洗浄用途 | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/14674/sodium-cetyl-sulfate/>)（既取得の本文：汚れを落とす洗浄用途） | 現行で支持 |  |
| セチル硫酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 製品の水と油を混ぜ合わせる | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/14674/sodium-cetyl-sulfate/>)（既取得の本文：製品の水と油を混ぜ合わせる） | 範囲を限定 | 油を水に分散する形式限定は現行出典からは裏付けられない。 |
| セテアリルグルコシド | 構造 (S1→S1) | セチル・ステアリル相当の鎖とグルコースが結合した界面活性剤 | [PDF13ページ 表1 Cetearyl Glucoside](<https://www.cir-safety.org/sites/default/files/decylg122011FRx.pdf#page=13>)（直接本文：セテアリルアルコールとグルコースの縮合、C16またはC18の鎖、乳化機能） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| セテアリルグルコシド | 作用対象 (U1,S2→U1,S2) | 水と油を混ぜ合わせ乳液・クリーム等の分離を抑える用途 | [SURFACTANT - EMULSIFYING／Background（emulsions）](<https://cosmileeurope.eu/inci/detail/2903/cetearyl-glucoside/>)（既取得の本文：水と油を混ぜ合わせ乳液・クリーム等の分離を抑える用途） | 現行で支持 |  |
| セテアレス-60ミリスチルグリコール | 由来 (S1→S1) | セチル・ステアリルアルコール由来の部分 | [由来および定義／構造式](<https://kcia.or.kr/cid/search/ingd_view.php?no=965>)（直接本文：セチル・ステアリルアルコール由来のアルキル基、平均60のポリエチレン鎖） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| セテアレス-60ミリスチルグリコール | 構造 (S1→S1) | 平均60単位のポリオキシエチレン鎖 | [由来および定義／構造式](<https://kcia.or.kr/cid/search/ingd_view.php?no=965>)（直接本文：セチル・ステアリルアルコール由来のアルキル基、平均60のポリエチレン鎖） | 追加出典で支持 | 一般的な親水・親油の機構より同一分子の規定を記す。 |
| セテアレス-60ミリスチルグリコール | 作用対象 (U1,S2→U1,S2) | 製品中の水と油の乳化 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/2888/ceteareth-60-myristyl-glycol/>)（既取得の本文：製品中の水と油の乳化） | 現行で支持 |  |
| セテアレス-60ミリスチルグリコール | 作用対象 (U1,S2→U1,S2) | 洗浄を助ける | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/2888/ceteareth-60-myristyl-glycol/>)（既取得の本文：洗浄を助ける） | 現行で支持 |  |
| ゼニアオイエキス | 分類 (S1→S1) | ゼニアオイはアオイ科 | [Classification / Family](<https://powo.science.kew.org/taxon/561932-1>)（直接本文：Malva sylvestris L.はMalvaceae） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ゼニアオイエキス | 製法 (S1→S1) | ゼニアオイの抽出物 | [Name of plant／Type of preparation](<https://cosmileeurope.eu/inci/detail/8637/malva-sylvestris-extract/>)（既取得の本文：Tall Mallow の溶媒抽出物） | 現行で支持 |  |
| ゼニアオイエキス | 作用対象 (U1,S2→U1,S2) | 肌のきめを整える用途 | [SKIN CONDITIONING／SMOOTHING](<https://cosmileeurope.eu/inci/detail/8637/malva-sylvestris-extract/>)（既取得の本文：肌のきめを整える用途） | 現行で支持 |  |
| ゼニアオイエキス | 作用対象 (U1,S2→U1,S2) | 肌を柔らかくなめらかに保つ用途 | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/8637/malva-sylvestris-extract/>)（既取得の本文：肌を柔らかくなめらかに保つ用途） | 現行で支持 |  |
| セバシン酸ジイソプロピル | 構造 (S1→S1) | セバシン酸の二つの結合部位にイソプロピル部分が結びついた油性成分 | [PDF1705ページ セバシン酸ジイソプロピルの化学式・構造式](<https://www.pmda.go.jp/files/000240227.pdf#page=1705>)（直接本文：2つのイソプロピル部分でエステル化したセバシン酸） | 追加出典で支持 | 規格からは構造だけを採用し、化粧品用途を推測しない。 |
| セバシン酸ジイソプロピル | 作用対象 (U1,S2→U1,S2) | 肌をなめらかにするエモリエント目的 | [SKIN CONDITIONING - EMOLLIENT／SOLVENT](<https://cosmileeurope.eu/inci/detail/4540/diisopropyl-sebacate/>)（直接本文：肌をなめらかにする目的および製品中の他成分を溶かす用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| セバシン酸ジイソプロピル | 用途 (U1,S2→U1,S2) | 製品の他成分を溶かす溶剤用途 | [SKIN CONDITIONING - EMOLLIENT／SOLVENT](<https://cosmileeurope.eu/inci/detail/4540/diisopropyl-sebacate/>)（直接本文：肌をなめらかにする目的および製品中の他成分を溶かす用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| セリサイト | 定義 (S1→S1) | セリサイトは絹雲母の細かな粉体 | [社長挨拶／事業内容](<https://www.tayca.co.jp/jsc/company.html>)（既取得の本文：絹雲母の原料。ファンデーションに使用し、のび、なめらかさ、透明感に寄与）／[セリサイトパウダー・規格別の感触と透明感](<https://www.tayca.co.jp/jsc/product.html>)（既取得の本文：規格の差を実測グラフや特長で説明。コーティング例はセリサイト単独とは区別） | 現行で支持 |  |
| セリサイト | 用途 (U1,S2→U1,S2) | メーカーの原料例ではファンデーションの粉体に用いる | [社長挨拶／事業内容](<https://www.tayca.co.jp/jsc/company.html>)（既取得の本文：絹雲母の原料。ファンデーションに使用し、のび、なめらかさ、透明感に寄与） | 範囲を限定 | 粉末化粧品全体に一般化せず、出典が示すファンデーションに限定。 |
| セリサイト | 作用対象 (U1,S2→U1,S2) | 製品の塗布時のなめらかさや仕上がり | [セリサイトパウダー・規格別の感触と透明感](<https://www.tayca.co.jp/jsc/product.html>)（既取得の本文：規格の差を実測グラフや特長で説明。コーティング例はセリサイト単独とは区別） | 範囲を限定 | 粒径だけが理由とせずグレードの異なる例を説明。 |
| セリシン | 由来 (S1→S1) | カイコの繭糸を覆うタンパク質 | [用語説明：セリシン](<https://www.naro.go.jp/laboratory/nias/gmo/handbook/app/sa.html>)（直接本文：カイコの絹糸腺が作るタンパク質でフィブロイン（繊維）の外周を覆う） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| セリシン | 作用対象 (U1,S2→U1,S2) | 肌をすこやかになめらかに整える目的 | [SKIN CONDITIONING／SMOOTHING](<https://cosmileeurope.eu/inci/detail/14314/sericin/>)（既取得の本文：肌をすこやかになめらかに整える目的） | 現行で支持 |  |
| セリシン | 作用対象 (U1,S2→U1,S2) | 髪の毛の感触を整える目的 | [HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/14314/sericin/>)（既取得の本文：髪の毛の感触を整える目的） | 現行で支持 |  |
| セルロースガム | 構造 (S1→S1) | セルロースへのカルボキシメチル基の付加 | [PDF1ページ Chemical names／Definition](<https://www.fao.org/fileadmin/user_upload/jecfa_additives/docs/Monograph1/additive-396-m1.pdf#page=1>)（直接本文：加工したセルロースのカルボキシメチルエーテルのNa塩） | 追加出典で支持 | 一般的な性質より具体的な修飾部分を説明。 |
| セルロースガム | 規格 (S1,N2→S1,N2) | 修飾セルロースのナトリウム塩 | [PDF1ページ Chemical names／Definition](<https://www.fao.org/fileadmin/user_upload/jecfa_additives/docs/Monograph1/additive-396-m1.pdf#page=1>)（直接本文：加工したセルロースのカルボキシメチルエーテルのNa塩） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| セルロースガム | 作用対象 (U1,S2→U1,S2) | 化粧品の粘度調整 | [Name / description／FILM FORMING／VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/2796/cellulose-gum/>)（既取得の本文：Na塩、製品の粘度調整、肌・髪等の塗布面の皮膜形成） | 範囲を限定 | 水性相の限定の有無を文から除き、掲載用途に揃えた。 |
| セルロースガム | 作用対象 (U1,S2→U1,S2) | 塗った面に膜を作る用途 | [Name / description／FILM FORMING／VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/2796/cellulose-gum/>)（既取得の本文：Na塩、製品の粘度調整、肌・髪等の塗布面の皮膜形成） | 現行で支持 |  |
| セルロースガム | 注記 (N1→N1) | 未加工のセルロースから区別 | [PDF1ページ Chemical names／Definition](<https://www.fao.org/fileadmin/user_upload/jecfa_additives/docs/Monograph1/additive-396-m1.pdf#page=1>)（直接本文：加工したセルロースのカルボキシメチルエーテルのNa塩） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| セレシン | 製法 (S1→S1) | オゾケライトを精製して得る | [Name／description](<https://cosmileeurope.eu/inci/detail/2840/ceresin/>)（既取得の本文：オゾケライトの精製品である炭化水素の混合物） | 範囲を限定 | ロウの名前を明記し、産地・供給源を推測しない。 |
| セレシン | 構造 (S1→S1) | 炭化水素の混合物 | [Name／description](<https://cosmileeurope.eu/inci/detail/2840/ceresin/>)（既取得の本文：オゾケライトの精製品である炭化水素の混合物） | 現行で支持 |  |
| セレシン | 作用対象 (U1,S2→U1,S2) | 製品の粉体をまとめる機能 | [BINDING](<https://cosmileeurope.eu/inci/detail/2840/ceresin/>)（既取得の本文：製品の粉体をまとめる機能） | 現行で支持 |  |
| セレシン | 作用対象 (U1,S2→U1,S2) | 製品そのものの粘度調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/2840/ceresin/>)（既取得の本文：製品そのものの粘度調整） | 現行で支持 |  |
| センキュウエキス | 分類 (S1→S1) | センキュウはセリ科 | [分類・学名](<https://www.pharm.kumamoto-u.ac.jp/yakusodb/detail/003397.php>)（直接本文：Cnidium officinale はセリ科） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| センキュウエキス | 製法 (S1,S2→S1,S2) | 同じ植物の化粧品の根エキスの例 | [Used plant parts／Type of preparation／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/3583/cnidium-officinale-root-extract/>)（既取得の本文：化粧品用ROOT EXTRACT は根の抽出物で整肌用途） | 現行で支持 |  |
| センキュウエキス | 作用対象 (U1,S2→U1,S2) | 根エキスに限り化粧品での整肌用途を確認 | [Used plant parts／Type of preparation／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/3583/cnidium-officinale-root-extract/>)（既取得の本文：化粧品用ROOT EXTRACT は根の抽出物で整肌用途） | 範囲を限定 | 国内の根茎規格を根の化粧品原料と混同しない。見出しにも限定を残す。 |
| センキュウエキス | 部位 (N1→N1) | 医薬部外品規格 No.1300 は根茎 | [PDF51ページ No.1300 センキュウエキス](<https://www.jcia.org/user/common/download/business/ingredients/drugexplain/qdlnl.pdf#page=51>)（既取得の本文：医薬部外品表示名の規格では根でなく根茎を抽出） | 現行で支持 |  |
| センキュウエキス | 規格 (N2→N2) | 海外の化粧品表示名の根エキスと国内根茎規格を区別 | [Used plant parts／Type of preparation／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/3583/cnidium-officinale-root-extract/>)（既取得の本文：化粧品用ROOT EXTRACT は根の抽出物で整肌用途）／[PDF51ページ No.1300 センキュウエキス](<https://www.jcia.org/user/common/download/business/ingredients/drugexplain/qdlnl.pdf#page=51>)（既取得の本文：医薬部外品表示名の規格では根でなく根茎を抽出） | 現行で支持 |  |
| センチフォリアバラ花エキス | 性状 (S1→S1) | センチフォリアバラの花びらは重なる | [Flowers／Flower description](<https://plants.ces.ncsu.edu/plants/rosa-x-centifolia/common-name/cabbage-rose/>)（直接本文：センチフォリアバラは花びらが重なる花） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| センチフォリアバラ花エキス | 部位 (S1→S1) | 花から得るエキス | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/13797/rosa-centifolia-flower-extract/>)（既取得の本文：花の溶媒抽出物） | 現行で支持 |  |
| センチフォリアバラ花エキス | 作用対象 (U1,S2→U1,S2) | 着香に用いる | [FRAGRANCE](<https://cosmileeurope.eu/inci/detail/13797/rosa-centifolia-flower-extract/>)（既取得の本文：着香に用いる） | 現行で支持 |  |
| センチフォリアバラ花エキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つために用いる | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/13797/rosa-centifolia-flower-extract/>)（既取得の本文：肌をすこやかに保つために用いる） | 現行で支持 |  |
| センチフォリアバラ花エキス | 規格 (S3→S3) | 同種の花油や花水とは別の材料 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/13799/rosa-centifolia-flower-oil/>)（直接本文：同じ花を使う別の油性原料）／[Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/13801/rosa-centifolia-flower-water/>)（直接本文：同じ花を使う別の蒸留水原料） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| センプクカエキス | 分類 (S1→S1) | 化粧品資料のイヌラ・ブリタンニカはキク科 | [Family／Synonyms](<https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:77178407-1>)（直接本文：Pentanema britannica はキク科。旧学名 Inula britannica を含む） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| センプクカエキス | 部位 (S1→S1) | 旋覆花で使う花部のエキス | [旋覆花／基原植物／使用部位](<https://dentomed.toyama-wakan.net/ja/%E7%94%9F%E8%96%AC%E5%AD%A6%E8%A1%93%E6%83%85%E5%A0%B1/%E6%97%8B%E8%A6%86%E8%8A%B1/SCC000191?w=1>)（直接本文：Inula britannica 系の基原と別種候補、花の部位。生薬の用途は化粧品に流用しない）／[Used plant parts／Type of preparation／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/7292/inula-britannica-flower-extract/>)（既取得の本文：Inula britannica の花エキスの整肌目的） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| センプクカエキス | 作用対象 (U1,S2→U1,S2) | 同種の化粧品原料を整肌に使う | [Used plant parts／Type of preparation／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/7292/inula-britannica-flower-extract/>)（既取得の本文：Inula britannica の花エキスの整肌目的） | 範囲を限定 | 生薬の基原が一種類とは限らないため、確認した同一INCIの例とする。 |
| センブリエキス | 分類 (S1→S1) | センブリはリンドウ科 | [科名・和名・学名](<https://www.pharm.kumamoto-u.ac.jp/yakusodb/detail/003625.php>)（直接本文：Swertia japonica はリンドウ科のセンブリ） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| センブリエキス | 製法 (S1→S1) | センブリから得られる抽出物 | [Type of preparation](<https://cosmileeurope.eu/inci/detail/15747/swertia-japonica-extract/>)（既取得の本文：Swertia japonica の抽出物） | 現行で支持 |  |
| センブリエキス | 作用対象 (U1,S2→U1,S2) | 化粧品で肌をすこやかに保つ目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/15747/swertia-japonica-extract/>)（既取得の本文：化粧品で肌をすこやかに保つ目的） | 現行で支持 |  |
| センブリエキス | 限定 (S3→S3) | この説明は化粧品の用途であって医薬部外品の薬用効果ではない | なし | 記録上の注意 | 承認制度の一般論を個別成分に書くのではなく説明の対象範囲だけを示す。 |
| ソメイヨシノ葉エキス | 分類 (S1→S1) | ソメイヨシノは桜（Yoshino Cherry） | [Name of the plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/13365/prunus-yedoensis-leaf-extract/>)（既取得の本文：Yoshino Cherry の葉の溶媒抽出物） | 現行で支持 |  |
| ソメイヨシノ葉エキス | 部位 (S1,S3→S1,S3) | 使用部位は花でなく葉 | [Name of the plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/13365/prunus-yedoensis-leaf-extract/>)（既取得の本文：Yoshino Cherry の葉の溶媒抽出物） | 範囲を限定 | 別の植物・花エキスの対象範囲を断定せず、当該原料の部位を明示。 |
| ソメイヨシノ葉エキス | 作用対象 (U1,S2→U1,S2) | 化粧品の整肌用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/13365/prunus-yedoensis-leaf-extract/>)（既取得の本文：化粧品の整肌用途） | 現行で支持 |  |
| ダイズステロール | 由来 (S1→S1) | ダイズ由来の植物ステロール | [Type of preparation: Phytosterols／Name of the plant](<https://cosmileeurope.eu/inci/detail/6110/glycine-soja-sterols/>)（既取得の本文：ダイズの植物ステロール） | 現行で支持 |  |
| ダイズステロール | 作用対象 (U1,S2→U1,S2) | 肌を柔らかく保つ | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/6110/glycine-soja-sterols/>)（既取得の本文：肌を柔らかく保つ） | 現行で支持 |  |
| ダイズステロール | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに整える | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/6110/glycine-soja-sterols/>)（既取得の本文：肌をすこやかに整える） | 現行で支持 |  |
| ダイズステロール | 注記 (S2→S2) | ダイズ油そのものとは異なる原料 | [Type of preparation: Phytosterols／Name of the plant](<https://cosmileeurope.eu/inci/detail/6110/glycine-soja-sterols/>)（既取得の本文：ダイズの植物ステロール）／[Name of the plant／Type of preparation](<https://cosmileeurope.eu/inci/detail/6099/glycine-soja-oil/>)（直接本文：ダイズ原料の別INCIとしてダイズ油を記載） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ダイマージリノール酸(フィトステリル/イソステアリル/セチル/ステアリル/ベヘニル) | 構造 (S1→S1) | リノール酸二つがつながったジリノール酸と、植物ステロール等のエステル | [Chemistry: Definition and Structure／Figure 1](<https://www.cir-safety.org/sites/default/files/TR_DimerDilinoleates_032026.pdf#page=3>)（直接本文：ジリノール酸はリノール酸のダイマー。同一INCIのエステル化する成分群を説明）／[由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=4439>)（直接本文：同一INCIはジリノール酸と植物ステロール・名記の四種類の脂肪族アルコールのエステル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ダイマージリノール酸(フィトステリル/イソステアリル/セチル/ステアリル/ベヘニル) | 性状 (S2→S2) | メーカー原料例はペースト状の油剤 | [Plandool-S：製品基本情報／機能情報](<https://nipponseika-cosme.com/products/plandool-s>)（既取得の本文：同一表示、原料名、ペースト状エステル基剤、つや・光沢、スキンケアのエモリエント） | 現行で支持 |  |
| ダイマージリノール酸(フィトステリル/イソステアリル/セチル/ステアリル/ベヘニル) | 作用対象 (U1,S2→U1,S2) | 仕上がりのつやを整える油性基剤の例 | [Plandool-S：製品基本情報／機能情報](<https://nipponseika-cosme.com/products/plandool-s>)（既取得の本文：同一表示、原料名、ペースト状エステル基剤、つや・光沢、スキンケアのエモリエント） | 範囲を限定 | 見出しも特定のメーカー原料例に限定。 |
| ダイマージリノール酸(フィトステリル/イソステアリル/セチル/ステアリル/ベヘニル) | 用途 (U1,S2→U1,S2) | 肌の感触をなめらかに保つエモリエント例 | [Plandool-S：製品基本情報／機能情報](<https://nipponseika-cosme.com/products/plandool-s>)（既取得の本文：同一表示、原料名、ペースト状エステル基剤、つや・光沢、スキンケアのエモリエント） | 現行で支持 |  |
| ダイマージリノール酸(フィトステリル/イソステアリル/セチル/ステアリル/ベヘニル) | 規格 (N1→N1) | 同じメーカー原料の化粧品表示名と医薬部外品名称の実例 | [Plandool-S：製品基本情報／機能情報](<https://nipponseika-cosme.com/products/plandool-s>)（既取得の本文：同一表示、原料名、ペースト状エステル基剤、つや・光沢、スキンケアのエモリエント） | 現行で支持 |  |
| ダイマージリノール酸ダイマージリノレイル | 構造 (S1→S1) | ジリノール酸とダイマーアルコールが結合したエステル | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=2955>)（直接本文：ジリノール酸とダイマージリノレイルアルコールのジエステル） | 追加出典で支持 | 酸側だけでなくアルコール側もダイマーであることを明示。 |
| ダイマージリノール酸ダイマージリノレイル | 作用対象 (U1,S2→U1,S2) | 肌を柔らかくなめらかに保つ用途 | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/4580/dimer-dilinoleyl-dimer-dilinoleate/>)（既取得の本文：肌を柔らかくなめらかに保つ用途） | 現行で支持 |  |
| タウリン | 構造 (S1→S1) | 硫黄を含むアミノスルホン酸 | [Definition／Chemical classification](<https://www.ebi.ac.uk/chebi/CHEBI:15891>)（直接本文：化学分類はアミノスルホン酸） | 追加出典で支持 | 広いアミノ酸の類似表現から分類を明確化。 |
| タウリン | 作用対象 (U1,S2→U1,S2) | 製品そのもののpHを制御する用途 | [BUFFERING](<https://cosmileeurope.eu/inci/detail/15877/taurine/>)（既取得の本文：製品そのもののpHを制御する用途） | 現行で支持 |  |
| タチジャコウソウ花/葉エキス | 分類 (S1→S1) | タチジャコウソウはタイムの一種 | [Name of the plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/16168/thymus-vulgaris-flower-leaf-extract/>)（既取得の本文：Thymus vulgaris/Common Thyme の花、葉からの溶媒抽出物） | 現行で支持 |  |
| タチジャコウソウ花/葉エキス | 部位 (S1→S1) | 花および葉の抽出物 | [Name of the plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/16168/thymus-vulgaris-flower-leaf-extract/>)（既取得の本文：Thymus vulgaris/Common Thyme の花、葉からの溶媒抽出物） | 現行で支持 |  |
| タチジャコウソウ花/葉エキス | 作用対象 (U1,S2→U1,S2) | 製品に香りをつける | [FRAGRANCE](<https://cosmileeurope.eu/inci/detail/16168/thymus-vulgaris-flower-leaf-extract/>)（既取得の本文：製品に香りをつける） | 現行で支持 |  |
| タチジャコウソウ花/葉エキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/16168/thymus-vulgaris-flower-leaf-extract/>)（既取得の本文：肌をすこやかに保つ用途） | 現行で支持 |  |
| タチバナ果皮エキス | 分類 (S1→S1) | タチバナはミカン科の柑橘類 | [PDF2ページ 開発コンセプト](<https://www.nof.co.jp/files/product/catalog/kobetsu/CHINPI.pdf#page=2>)（直接本文：ミカン科タチバナ Citrus tachibana の果皮、BG水溶液で抽出するメーカー例） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| タチバナ果皮エキス | 部位 (S1→S1) | 果皮を抽出する同一原料 | [PDF2ページ 開発コンセプト](<https://www.nof.co.jp/files/product/catalog/kobetsu/CHINPI.pdf#page=2>)（直接本文：ミカン科タチバナ Citrus tachibana の果皮、BG水溶液で抽出するメーカー例） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| タチバナ果皮エキス | 作用対象 (U1,S2→U1,S2) | 当該化粧水で肌のうるおいを保つ配合目的 | [製品の保湿成分の説明／全成分欄](<https://shop.sansho-skincare.co.jp/item/115.html>)（直接本文：当該化粧水で保湿成分のタチバナエキスと記載し、全成分はタチバナ果皮エキスと特定） | 追加出典で支持 | 元リンクは本文未取得。別メーカーの全成分と用途を対照し、処方例に限定。 |
| タチバナ果皮エキス | 限定 (S3→S3) | 確認したのは果皮抽出物の用途であり、精油についてではない | [PDF2ページ 開発コンセプト](<https://www.nof.co.jp/files/product/catalog/kobetsu/CHINPI.pdf#page=2>)（直接本文：ミカン科タチバナ Citrus tachibana の果皮、BG水溶液で抽出するメーカー例）／[製品の保湿成分の説明／全成分欄](<https://shop.sansho-skincare.co.jp/item/115.html>)（直接本文：当該化粧水で保湿成分のタチバナエキスと記載し、全成分はタチバナ果皮エキスと特定） | 記録上の注意 | 特定せず別種の精油の資料を使うのを避ける。 |
| タベブイアインペチギノサ樹皮エキス | 分類 (S1→S1) | イペとも呼ぶ当該樹種の学名の対応 | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/15796/tabebuia-impetiginosa-bark-extract/>)（既取得の本文：Purple Tabebuia、Pink Ipê と呼ぶ植物の樹皮抽出物）／[Accepted name／Synonyms](<https://powo.science.kew.org/taxon/117330-2>)（直接本文：現在受容されている学名 Handroanthus impetiginosus と旧名 Tabebuia impetiginosa の対応） | 追加出典で支持 | 複数種に使われ得る別名を、この資料では確認できるイペに絞った。 |
| タベブイアインペチギノサ樹皮エキス | 部位 (S1→S1) | 樹皮から得られる抽出物 | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/15796/tabebuia-impetiginosa-bark-extract/>)（既取得の本文：Purple Tabebuia、Pink Ipê と呼ぶ植物の樹皮抽出物） | 現行で支持 |  |
| タベブイアインペチギノサ樹皮エキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/15796/tabebuia-impetiginosa-bark-extract/>)（既取得の本文：肌をすこやかに保つ用途） | 現行で支持 |  |
| ダマスクバラ花水 | 部位 (S1→S1) | ダマスクバラの花に由来 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/13810/rosa-damascena-flower-water/>)（既取得の本文：ダマスクバラの花の蒸留物） | 現行で支持 |  |
| ダマスクバラ花水 | 製法 (S1→S1) | 花から蒸留して得られる芳香水 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/13810/rosa-damascena-flower-water/>)（既取得の本文：ダマスクバラの花の蒸留物）／[PDF14ページ 表1 Flower Water／Flower Oil](<https://cir-safety.org/sites/default/files/FR_RosaDamascena_032022.pdf#page=14>)（直接本文：同種の花を水蒸気蒸留した芳香水と揮発性の精油を別行で定義） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ダマスクバラ花水 | 作用対象 (U1,S2→U1,S2) | 化粧品に香りをつける用途 | [FRAGRANCE](<https://cosmileeurope.eu/inci/detail/13810/rosa-damascena-flower-water/>)（既取得の本文：化粧品に香りをつける用途） | 現行で支持 |  |
| ダマスクバラ花水 | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/13810/rosa-damascena-flower-water/>)（既取得の本文：肌をすこやかに保つ用途） | 現行で支持 |  |
| ダマスクバラ花水 | 規格 (S3→S3) | 同じ植物の花精油とは異なる水性の原料 | [PDF14ページ 表1 Flower Water／Flower Oil](<https://cir-safety.org/sites/default/files/FR_RosaDamascena_032022.pdf#page=14>)（直接本文：同種の花を水蒸気蒸留した芳香水と揮発性の精油を別行で定義） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| タマリンドシードガム | 部位 (S1→S1) | タマリンドの種子から得られる | [PDF41ページ Tamarind Seed Gum](<https://www.nihs.go.jp/dfa/dfa_en/img/FY1996_research-report-of-existing-additives.pdf#page=41>)（直接本文：タマリンドの種子の胚乳を使う原料） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| タマリンドシードガム | 性状 (S1→S1) | 水に溶ける多糖類 | [グリロイドの基礎物性：水溶性キシログルカン／洗浄剤用途](<https://www.glyloid.com/report/kiso_1/>)（既取得の本文：水溶性多糖類。同一名原料と界面活性剤を併用した増粘と泡質改良） | 現行で支持 |  |
| タマリンドシードガム | 作用対象 (U1,S2→U1,S2) | メーカーの洗浄料の増粘用途 | [グリロイドの基礎物性：水溶性キシログルカン／洗浄剤用途](<https://www.glyloid.com/report/kiso_1/>)（既取得の本文：水溶性多糖類。同一名原料と界面活性剤を併用した増粘と泡質改良） | 範囲を限定 | メーカー原料例に限定。 |
| タマリンドシードガム | 用途 (U1,S2→U1,S2) | 界面活性剤併用時の泡の質・感触の調整 | [グリロイドの基礎物性：水溶性キシログルカン／洗浄剤用途](<https://www.glyloid.com/report/kiso_1/>)（既取得の本文：水溶性多糖類。同一名原料と界面活性剤を併用した増粘と泡質改良） | 範囲を限定 | ガム単独で泡立つという説明にせず、泡の質と併用条件を明示。 |
| タルク | 定義 (S1→S1) | マグネシウムとケイ素を含む鉱物 | [What is Talc?／How Talc Is Used in Cosmetics](<https://www.fda.gov/cosmetics/cosmetic-ingredients/talc>)（直接本文：天然の含水ケイ酸マグネシウムの鉱物であり、製品の感触の改良等に利用） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| タルク | 作用対象 (U1,S2→U1,S2) | 製品の粉体のかさの調整 | [BULKING](<https://cosmileeurope.eu/inci/detail/15804/talc/>)（既取得の本文：製品の粉体のかさの調整） | 現行で支持 |  |
| タルク | 作用対象 (U1,S2→U1,S2) | 粉がなめらかに広がるよう流動性・すべりを調整 | [SLIP MODIFIER](<https://cosmileeurope.eu/inci/detail/15804/talc/>)（既取得の本文：粉がなめらかに広がるよう流動性・すべりを調整） | 現行で支持 |  |
| 炭酸ジアルキル(14,15) | 規格 (S1→S1) | 医薬部外品規格ではC14/C15アルコールからなる炭酸のジエステルを主とする | [PDF1769ページ 炭酸ジアルキル（14,15） 本質・性状](<https://www.mhlw.go.jp/content/001455270.pdf#page=1769>)（既取得の本文：炭酸とC14/C15アルコールのジエステルを主体とする医薬部外品の規格） | 範囲を限定 | 規格文を全化粧品原料の同一性の保証に使わない。 |
| 炭酸ジアルキル(14,15) | 作用対象 (U1,S2→U1,S2) | 特許中では製品の油分・粉体表面を覆う油剤候補 | [油剤が粉体表面を物理的に被覆する段落・油剤候補一覧](<https://patents.google.com/patent/JP7907037B2/ja>)（直接本文：同一表示名が表面処理用の油剤候補に入る。好ましい材料の一覧と区別） | 追加出典で支持 | 個別成分が実施例で試験されたことまでは確認していない。候補と本文・見出しで限定。 |
| 炭酸ナトリウム | 構造 (S1→S1) | 炭酸のナトリウム塩 | [Substance information](<https://cosmileeurope.eu/inci/detail/14651/sodium-carbonate/>)（既取得の本文：Sodium Carbonateのナトリウム塩と炭酸塩の説明） | 現行で支持 |  |
| 炭酸ナトリウム | 性状 (S1→S1) | 水に溶けるとアルカリ性 | [Chemical data／pH value](<https://www.merckmillipore.com/MY/en/product/Sodium-carbonate,MDA_CHEM-137014>)（直接本文：同一物質の水溶液はアルカリ性。記載は特定条件の物性値） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 炭酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 製品のpHを整えるために使用 | [BUFFERING](<https://cosmileeurope.eu/inci/detail/14651/sodium-carbonate/>)（既取得の本文：製品のpHを整えるために使用） | 現行で支持 |  |
| チアシード油 | 部位 (S1,N2→S1,N2) | チアの種子から採る植物油 | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/14096/salvia-hispanica-seed-oil/>)（既取得の本文：Salvia hispanica はチア。種子から得る油） | 現行で支持 |  |
| チアシード油 | 作用対象 (U1,S2→U1,S2) | 肌のうるおいを保つ目的 | [MOISTURISING](<https://cosmileeurope.eu/inci/detail/14096/salvia-hispanica-seed-oil/>)（既取得の本文：肌のうるおいを保つ目的） | 現行で支持 |  |
| チアシード油 | 作用対象 (U1,S2→U1,S2) | 肌の状態を整える目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/14096/salvia-hispanica-seed-oil/>)（既取得の本文：肌の状態を整える目的） | 現行で支持 |  |
| チアシード油 | 規格 (N1→N1) | サルビアヒスパニカ種子油という表示例 | [植物オイルの説明／成分欄](<https://jcdc-online.net/products/jc-watery-booster-oil/detail>)（直接本文：チアとサルビア・ヒスパニカの同一植物表示、成分名の実例） | 追加出典で支持 | 販売名だけでなく成分表記との一致を示す。 |
| チオタウリン | 構造 (S1→S1) | タウリンと化学構造が似るが、硫黄原子数が異なる別化合物 | [分子式／体系名・構造](<https://jglobal.jst.go.jp/detail?JGLOBAL_ID=200907074847226726>)（直接本文：チオタウリン C2H7NO2S2）／[Definition／Formula](<https://www.ebi.ac.uk/chebi/CHEBI:15891>)（直接本文：タウリン C2H7NO3S） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| チオタウリン | 作用対象 (U1,S2→U1,S2) | 化粧品の中で原料の酸化を防ぐ用途 | [ANTIOXIDANT](<https://cosmileeurope.eu/inci/detail/16133/thiotaurine/>)（既取得の本文：化粧品の中で原料の酸化を防ぐ用途） | 現行で支持 |  |
| チューベロース多糖体 | 部位 (S1→S1) | 出発原料はチューベロースの花弁 | [Introduction: Tuberose polysaccharide (TPS)](<https://onlinelibrary.wiley.com/doi/full/10.1111/ics.70124>)（直接本文：花弁から誘導したカルス細胞が分泌する多糖。肌表面の膜形成と保湿剤としての使用報告を記す） | 追加出典で支持 | DOI先の論文本文に読者が直接到達できる経路を追加。 |
| チューベロース多糖体 | 製法 (S1→S1) | 花弁由来の培養細胞が作る多糖 | [Introduction: Tuberose polysaccharide (TPS)](<https://onlinelibrary.wiley.com/doi/full/10.1111/ics.70124>)（直接本文：花弁から誘導したカルス細胞が分泌する多糖。肌表面の膜形成と保湿剤としての使用報告を記す） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| チューベロース多糖体 | 作用対象 (U1,S2→U1,S2) | 同研究で取り扱う原料は肌表面に膜を作る | [Introduction: Tuberose polysaccharide (TPS)](<https://onlinelibrary.wiley.com/doi/full/10.1111/ics.70124>)（直接本文：花弁から誘導したカルス細胞が分泌する多糖。肌表面の膜形成と保湿剤としての使用報告を記す） | 追加出典で支持 | 研究で扱われた原料の範囲に限定。 |
| チューベロース多糖体 | 用途 (U1,S2→U1,S2) | 保湿剤として用いられた例 | [Introduction: Tuberose polysaccharide (TPS)](<https://onlinelibrary.wiley.com/doi/full/10.1111/ics.70124>)（直接本文：花弁から誘導したカルス細胞が分泌する多糖。肌表面の膜形成と保湿剤としての使用報告を記す） | 追加出典で支持 | 本論文の細胞レベルの結果を化粧品の効果として示さない。 |
| チョウジエキス | 分類 (S1→S1) | チョウジはクローブとも呼ぶ | [Name of the plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/5532/eugenia-caryophyllus-flower-extract/>)（既取得の本文：クローブと呼ばれる植物の花の溶媒抽出物） | 現行で支持 |  |
| チョウジエキス | 部位 (S1,S2→S1,S2) | 掲載出典の原料は花からのエキス | [Name of the plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/5532/eugenia-caryophyllus-flower-extract/>)（既取得の本文：クローブと呼ばれる植物の花の溶媒抽出物） | 現行で支持 |  |
| チョウジエキス | 作用対象 (U1,S2→U1,S2) | 花エキスの着香用途 | [FRAGRANCE](<https://cosmileeurope.eu/inci/detail/5532/eugenia-caryophyllus-flower-extract/>)（既取得の本文：花エキスの着香用途） | 範囲を限定 | 花エキスに見出しも限定。 |
| チョウジエキス | 作用対象 (U1,S2→U1,S2) | 花エキスの肌を引き締める用途 | [ADSTRINGENT](<https://cosmileeurope.eu/inci/detail/5532/eugenia-caryophyllus-flower-extract/>)（既取得の本文：花エキスの肌を引き締める用途） | 現行で支持 |  |
| テアニン | 分類 (S1→S1) | 茶に含まれるアミノ酸 | [PDF2ページ paragraph 2／PDF3ページ footnote 2](<https://www.fda.gov/media/195022/download?attachment=#page=3>)（直接本文：L-テアニンは茶の非タンパク質性アミノ酸で、茶の葉から抽出した実例） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| テアニン | 部位 (S1→S1) | お茶の葉から得られる例 | [PDF2ページ paragraph 2／PDF3ページ footnote 2](<https://www.fda.gov/media/195022/download?attachment=#page=3>)（直接本文：L-テアニンは茶の非タンパク質性アミノ酸で、茶の葉から抽出した実例） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| テアニン | 作用対象 (U1,S2→U1,S2) | 製品そのものの保水 | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/16087/theanine/>)（既取得の本文：製品そのものの保水） | 現行で支持 |  |
| テアニン | 作用対象 (U1,S2→U1,S2) | 肌をなめらかに整える用途 | [SKIN CONDITIONING／EMOLLIENT](<https://cosmileeurope.eu/inci/detail/16087/theanine/>)（既取得の本文：肌をなめらかに整える用途） | 現行で支持 |  |
| テアニン | 限定 (S3→S3) | 飲用の説明ではなく化粧品の配合目的 | なし | 記録上の注意 | 食品としての調査結果を、外用効果として読み替えない。 |
| D-グルタミン酸 | 構造 (S1→S1) | D-グルタミン酸はL型とは立体形が異なる | [Definition／D-configuration／enantiomer of L-glutamic acid](<https://www.ebi.ac.uk/chebi/CHEBI:15966>)（直接本文：グルタミン酸のD型とL型の鏡像関係） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| D-グルタミン酸 | 作用対象 (U1,S2→U1,S2) | メーカーの整肌の使用例 | [3つの「D-アミノ酸」の働き／D-グルタミン酸](<https://www.shiseido.co.jp/aqua/d-amino/01/>)（既取得の本文：メーカーによる同一成分の化粧品研究と肌の状態を整える用途の例） | 範囲を限定 | 複数アミノ酸の組み合わせの使用感を単一成分の効能に移さない。 |
| ディオスコレアパンタイカ根エキス | 分類 (S1→S1) | ディオスコレア・パンタイカはヤマノイモ属で中国名は黄山薬 | [Accepted name／別名](<https://mpns.science.kew.org/mpns-portal/plantDetail?dbs=wcs&plantId=240632>)（直接本文：Dioscorea panthaica はDioscoreaceae。黄山薬は同じ植物の中国名） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ディオスコレアパンタイカ根エキス | 製法 (S1→S1) | 当該植物のエキス | [同一INCI／Substance information／Function(s)](<https://cosmileeurope.eu/inci/detail/4790/dioscorea-panthaica-root-extract/>)（既取得の本文：ROOT EXTRACT は化粧品表示名。溶媒抽出、製品の保水およびエモリエント） | 現行で支持 |  |
| ディオスコレアパンタイカ根エキス | 作用対象 (U1,S2→U1,S2) | 化粧品自体の保水 | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/4790/dioscorea-panthaica-root-extract/>)（既取得の本文：化粧品自体の保水） | 現行で支持 |  |
| ディオスコレアパンタイカ根エキス | 作用対象 (U1,S2→U1,S2) | 肌を柔らかくなめらかに保つ用途 | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/4790/dioscorea-panthaica-root-extract/>)（既取得の本文：肌を柔らかくなめらかに保つ用途） | 現行で支持 |  |
| ディオスコレアパンタイカ根エキス | 規格 (N1→N1) | 表示名はROOT（根エキス）だが学術上の部位そのものの根拠ではない | [同一INCI／Substance information／Function(s)](<https://cosmileeurope.eu/inci/detail/4790/dioscorea-panthaica-root-extract/>)（既取得の本文：ROOT EXTRACT は化粧品表示名。溶媒抽出、製品の保水およびエモリエント） | 現行で支持 |  |
| ディオスコレアパンタイカ根エキス | 部位 (N2→N2) | 生薬は根茎を使うが化粧品原料に適用できない | [黄山药根茎／中国薬典の定義](<https://shennongalpha.westlake.edu.cn/zh/knowledge/nmm-01q1>)（直接本文：植物の生薬規格が乾燥根茎を指定する。化粧品原料の実際の部位は別） | 追加出典で支持 | 薬典の指定部位と化粧品を分けた。 |
| ディオスコレアパンタイカ根エキス | 部位 (N2→N2) | 化粧品原料に実際に使われる部位は判断保留 | [同一INCI／Substance information／Function(s)](<https://cosmileeurope.eu/inci/detail/4790/dioscorea-panthaica-root-extract/>)（既取得の本文：ROOT EXTRACT は化粧品表示名。溶媒抽出、製品の保水およびエモリエント）／[黄山药根茎／中国薬典の定義](<https://shennongalpha.westlake.edu.cn/zh/knowledge/nmm-01q1>)（直接本文：植物の生薬規格が乾燥根茎を指定する。化粧品原料の実際の部位は別） | 判断保留 | 「ROOT」という表示と生薬規格だけからは根か根茎かを確認できない。 |
| デキストラン | 由来 (S1→S1) | 細菌が砂糖をもとに作る | [表1 Dextran 行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：ショ糖を基質に細菌が作る、グルコース高分子。binder、bulking agent） | 現行で支持 |  |
| デキストラン | 構造 (S1→S1) | ブドウ糖がつながった多糖類 | [表1 Dextran 行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：ショ糖を基質に細菌が作る、グルコース高分子。binder、bulking agent） | 現行で支持 |  |
| デキストラン | 作用対象 (U1,S2→U1,S2) | 粉末等をまとめる結合剤 | [表1 Dextran 行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：ショ糖を基質に細菌が作る、グルコース高分子。binder、bulking agent） | 現行で支持 |  |
| デキストラン | 用途 (U1,S2→U1,S2) | 製品のかさを補う | [表1 Dextran 行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：ショ糖を基質に細菌が作る、グルコース高分子。binder、bulking agent） | 現行で支持 |  |
| デキストリン | 製法 (S1→S1) | デンプンの分解・加工で得る糖質 | [Dextrin／Definition](<https://doi.usp.org/USPNF/USPNF_M23950_03_01.html>)（直接本文：デンプン又は部分加水分解デンプンを乾燥状態で加熱して加工する） | 追加出典で支持 | デンプン由来を直接裏付ける規格を追加。医薬品添加物の用途は流用しない。 |
| デキストリン | 作用対象 (U1,S2→U1,S2) | 粉体をまとまりやすくする用途 | [BINDING](<https://cosmileeurope.eu/inci/detail/4244/dextrin/>)（既取得の本文：粉体をまとまりやすくする用途） | 現行で支持 |  |
| デキストリン | 作用対象 (U1,S2→U1,S2) | 製品の粘度調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/4244/dextrin/>)（既取得の本文：製品の粘度調整） | 現行で支持 |  |
| デシルグルコシド | 構造 (S1→S1) | グルコースとデシルアルコールがつながった界面活性剤 | [PDF11ページ 表1 Decyl Glucoside](<https://www.cir-safety.org/sites/default/files/decylg122011FRx.pdf#page=11>)（直接本文：デシルアルコールとグルコースの縮合、洗浄剤用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| デシルグルコシド | 作用対象 (U1,S2→U1,S2) | 皮脂等をすすぎやすくする化粧品の洗浄剤 | [SURFACTANT - CLEANSING／Background information](<https://cosmileeurope.eu/inci/detail/4177/decyl-glucoside/>)（既取得の本文：皮脂等をすすぎやすくする化粧品の洗浄剤） | 現行で支持 |  |
| デシルテトラデカノール | 構造 (S1→S1) | 炭素鎖が枝分かれした脂肪族アルコール | [Guerbet product Decyltetradecanol／CAS 58670-89-6／Chemical name](<https://kokuragousei.co.jp/en/products/f-index02.html>)（直接本文：2-デシルテトラデカノールは分岐鎖の脂肪族アルコール） | 追加出典で支持 | 構造の根拠に同一原料を追加し、油へのなじみを独立した一般物性としては断定しない。 |
| デシルテトラデカノール | 作用対象 (U1,S2→U1,S2) | 肌の表面を柔らかくなめらかに保つ用途 | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/4192/decyltetradecanol/>)（既取得の本文：肌の表面を柔らかくなめらかに保つ用途） | 現行で支持 |  |
| デシルテトラデカノール | 作用対象 (U1,S2→U1,S2) | 製品自体の粘度調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/4192/decyltetradecanol/>)（既取得の本文：製品自体の粘度調整） | 現行で支持 |  |
| テトラ(カプリル/カプリン酸)ペンタエリスリチル | 構造 (S1→S1) | ペンタエリスリトールにカプリル酸やカプリン酸が結合 | [表1 Pentaerythrityl Tetracaprylate/Tetracaprate](<https://www.cir-safety.org/sites/default/files/120_final_penttet.pdf#page=38>)（直接本文：ペンタエリスリトールとカプリル酸・カプリン酸のテトラエステル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| テトラ(カプリル/カプリン酸)ペンタエリスリチル | 作用対象 (U1,S2→U1,S2) | 肌を柔らかく保つ用途 | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/17697/pentaerythrityl-tetracaprylate-tetracaprate/>)（既取得の本文：肌を柔らかく保つ用途） | 現行で支持 |  |
| テトライソステアリン酸ソルベス-30 | 構造 (S1→S1) | ソルビトールに平均30単位の鎖とイソステアリン酸四つを結合 | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=8878>)（直接本文：平均30単位のエトキシ化ソルビトールとイソステアリン酸のテトラエステル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| テトライソステアリン酸ソルベス-30 | 用途 (U1,S2→U1,S2) | 原料例はクレンジングリキッド等の乳化に利用 | [ユニオックスST-30IS／構造／特徴／アプリケーション](<https://www.nof.co.jp/contents/cosmeticlounge/material/unioxst30is.html>)（既取得の本文：同一INCIの原料。洗浄用途。油膜感を低減する原料例と乳化の処方） | 範囲を限定 | メーカーが示したクレンジングの範囲に限定。 |
| テトライソステアリン酸ソルベス-30 | 作用対象 (U1,S2→U1,S2) | クレンジングオイルのすすぎ後の油膜感を残しにくくする例 | [ユニオックスST-30IS／構造／特徴／アプリケーション](<https://www.nof.co.jp/contents/cosmeticlounge/material/unioxst30is.html>)（既取得の本文：同一INCIの原料。洗浄用途。油膜感を低減する原料例と乳化の処方） | 範囲を限定 | 観察された使い心地と、直接検証していないすすぎ時の機構を分ける。 |
| テトライソステアリン酸ペンタエリトリット | 構造 (S1→S1) | ペンタエリトリットにイソステアリン酸四つが結合した油性成分 | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=3628>)（直接本文：ペンタエリトリットとイソステアリン酸四つのエステル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| テトライソステアリン酸ペンタエリトリット | 性状 (S1→S1) | イソステアリン酸は枝分かれした脂肪酸 | [成分表 Isostearic Acid](<https://www.cir-safety.org/sites/default/files/Fatty%20Acids.pdf#page=56>)（直接本文：分岐した18炭素の脂肪族酸の混合物の定義） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| テトライソステアリン酸ペンタエリトリット | 作用対象 (U1,S2→U1,S2) | 肌を柔らかくなめらかに保つ用途 | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/11374/pentaerythrityl-tetraisostearate/>)（既取得の本文：肌を柔らかくなめらかに保つ用途） | 現行で支持 |  |
| テトライソブタン | 定義 (S1→S1) | テトライソブタンは炭化水素油 | [炭化水素油の説明・候補一覧（L168–169）](<https://patents.google.com/patent/JP2021172607A/en>)（直接本文：化粧品の油分を構成する炭化水素油候補の一つ） | 現行で支持 |  |
| テトライソブタン | 作用対象 (U1,S2→U1,S2) | 特許では化粧品の油性基剤候補 | [炭化水素油の説明・候補一覧（L168–169）](<https://patents.google.com/patent/JP2021172607A/en>)（直接本文：化粧品の油分を構成する炭化水素油候補の一つ） | 範囲を限定 | 実際のクリームへの配合確認と、特許の列挙を区別。 |
| テトライソブタン | 規格 (S3→S3) | イソブタン噴射剤とは別成分 | [炭化水素油の説明・候補一覧（L168–169）](<https://patents.google.com/patent/JP2021172607A/en>)（直接本文：化粧品の油分を構成する炭化水素油候補の一つ）／[同一ページのIngredient Name／PROPELLANT](<https://cosmileeurope.eu/inci/detail/7363/isobutane/>)（直接本文：ISOBUTANE として別に掲載され、噴射剤用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| テトラオレイン酸ポリオキシエチレンソルビット | 構造 (S1→S1) | ソルビトールにポリオキシエチレン鎖とオレイン酸が結びつく | [Substance information／SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/15283/sorbeth-4-tetraoleate/>)（直接本文：ソルビトールのPEG誘導体で、平均4を表すソルベスとオレイン酸のエステル。乳化用途）／[Substance information／SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/15299/sorbeth-60-tetraoleate/>)（直接本文：同系列の鎖長平均60規格と乳化用途）／[原料一覧 (1)：レオドール430／液状クレンジング剤の処方](<https://patents.google.com/patent/JP2006306780A/ja>)（直接本文：同一のテトラオレイン酸POE(30)ソルビットをクレンジング処方に配合） | 追加出典で支持 | 原料構造と水へのなじみの一般化は分ける。 |
| テトラオレイン酸ポリオキシエチレンソルビット | 用途 (U1,S2→U1,S2) | 製品中で水と油を混ぜる乳化用途 | [Substance information／SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/15283/sorbeth-4-tetraoleate/>)（直接本文：ソルビトールのPEG誘導体で、平均4を表すソルベスとオレイン酸のエステル。乳化用途）／[Substance information／SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/15299/sorbeth-60-tetraoleate/>)（直接本文：同系列の鎖長平均60規格と乳化用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| テトラオレイン酸ポリオキシエチレンソルビット | 作用対象 (U1,S2→U1,S2) | 平均30単位の規格を配合したクレンジング料の処方例 | [原料一覧 (1)：レオドール430／液状クレンジング剤の処方](<https://patents.google.com/patent/JP2006306780A/ja>)（直接本文：同一のテトラオレイン酸POE(30)ソルビットをクレンジング処方に配合） | 追加出典で支持 | 処方のすすぎや洗浄の結果を本成分単独の作用へ移さない。 |
| テトラオレイン酸ポリオキシエチレンソルビット | 注記 (N1→N1) | 表示上は同系列の規格を選択肢にまとめている | [Substance information／SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/15283/sorbeth-4-tetraoleate/>)（直接本文：ソルビトールのPEG誘導体で、平均4を表すソルベスとオレイン酸のエステル。乳化用途）／[Substance information／SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/15299/sorbeth-60-tetraoleate/>)（直接本文：同系列の鎖長平均60規格と乳化用途）／[原料一覧 (1)：レオドール430／液状クレンジング剤の処方](<https://patents.google.com/patent/JP2006306780A/ja>)（直接本文：同一のテトラオレイン酸POE(30)ソルビットをクレンジング処方に配合） | 記録上の注意 | 銘柄や組成の同一性を意味しない。 |
| テトラオレイン酸ポリオキシエチレンソルビット | 規格 (N2→N2) | 平均鎖長などが異なり得る | [Substance information／SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/15283/sorbeth-4-tetraoleate/>)（直接本文：ソルビトールのPEG誘導体で、平均4を表すソルベスとオレイン酸のエステル。乳化用途）／[Substance information／SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/15299/sorbeth-60-tetraoleate/>)（直接本文：同系列の鎖長平均60規格と乳化用途）／[原料一覧 (1)：レオドール430／液状クレンジング剤の処方](<https://patents.google.com/patent/JP2006306780A/ja>)（直接本文：同一のテトラオレイン酸POE(30)ソルビットをクレンジング処方に配合） | 追加出典で支持 | 平均値4・30・60の実例を用いる。 |
| テトラデセン | 構造 (S1→S1) | 炭素数14で二重結合を持つ炭化水素 | [1-テトラデセン：分子式・構造図](<https://www.tcichemicals.com/JP/ja/p/T0087>)（直接本文：炭素14個で末端に二重結合が一つある炭化水素） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| テトラデセン | 作用対象 (U1,S2→U1,S2) | 処方中で他成分を溶かす | [SOLVENT](<https://cosmileeurope.eu/inci/detail/16007/tetradecene/>)（既取得の本文：処方中で他成分を溶かす） | 範囲を限定 | 油になじむ原料だけに限定した溶解性は掲載用途の範囲外。 |
| テトラデセン | 作用対象 (U1,S2→U1,S2) | 肌をなめらかに保つ | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/16007/tetradecene/>)（既取得の本文：肌をなめらかに保つ） | 現行で支持 |  |
| テトラデセン | 作用対象 (U1,S2→U1,S2) | 製品の粘度調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/16007/tetradecene/>)（既取得の本文：製品の粘度調整） | 範囲を限定 | 本文で示す作用対象を見出しにも記した。 |
| テトラヒドロキシプロピルエチレンジアミン | 構造 (S1→S1) | エチレンジアミンに四つのヒドロキシプロピル基 | [由来および定義／構造図／CAS 102-60-3](<https://kcia.or.kr/cid/search/ingd_view.php?no=3276>)（直接本文：エチレンジアミンにヒドロキシプロピルが置換した同一アミン）／[同じCAS番号と化学名](<https://www.tcichemicals.com/JP/en/p/T0781>)（直接本文：エチレンジアミンに四つの2-ヒドロキシプロピル基を持つ） | 追加出典で支持 | 親水性の推測を化学名の確認から分離。 |
| テトラヒドロキシプロピルエチレンジアミン | 作用対象 (U1,S2→U1,S2) | 製品中の金属イオンを捕らえて見た目や品質への影響を抑える | [CHELATING](<https://cosmileeurope.eu/inci/detail/16034/tetrahydroxypropyl-ethylenediamine/>)（既取得の本文：製品中の金属イオンを捕らえて見た目や品質への影響を抑える） | 現行で支持 |  |
| テトラヒドロテトラメチルシクロテトラシロキサン | 構造 (S1→S1) | 医薬部外品規格では輪状のシロキサン骨格を持つ | [PDF1877ページ：本品の定義](<https://www.mhlw.go.jp/content/000839905.pdf#page=1877>)（既取得の本文：医薬部外品原料規格は環状シロキサン化合物と定義） | 範囲を限定 | 規格の適用範囲を明示。 |
| テトラヒドロテトラメチルシクロテトラシロキサン | 作用対象 (U1,S2→U1,S2) | 化粧品特許で顔料表面の疎水化処理の例 | [顔料の表面処理の段落（L270）](<https://patents.google.com/patent/WO2022019144A1/ja>)（直接本文：同一名をEP-1疎水化処理の例として記載） | 範囲を限定 | 油性処方での分散や扱いやすさまで測定した根拠ではない。事例を本文と見出しに限定。 |
| テトラペプチド-5 | 構造 (S1→S1) | アミノ酸が四つつながったペプチド | [エラスグロウと保湿成分の脚注](<https://www.obagi.co.jp/derma-powerx>)（既取得の本文：メーカーの特定製品でエラスグロウ＝テトラペプチド-5、保湿成分と記載）／[Tetrapeptide／Definition](<https://www.ebi.ac.uk/chebi/CHEBI:48030>)（直接本文：アミノ酸残基四つをペプチド結合で連結した分子） | 追加出典で支持 | メーカーの表示と定義を突き合わせ、配列は推定しない。 |
| テトラペプチド-5 | 作用対象 (U1,S2,N2→U1,S2,N2) | 当該製品の肌の保湿目的 | [エラスグロウと保湿成分の脚注](<https://www.obagi.co.jp/derma-powerx>)（既取得の本文：メーカーの特定製品でエラスグロウ＝テトラペプチド-5、保湿成分と記載） | 範囲を限定 | 見出しも処方例に限定。 |
| テトラペプチド-5 | 規格 (S3,N3→S3,N3) | アセチル化された誘導体とは区別 | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=1707>)（直接本文：アセチルテトラペプチド-5は酢酸とテトラペプチド-5の反応物と定義） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| テトラペプチド-5 | 注記 (N3→N3) | アミノ酸数だけで別ペプチドを同一視しない | なし | 記録上の注意 | 四つという数と具体的な成分名の同定は別。 |
| テトラペプチド-5 | 注記 (N1→N1) | ロート製薬のエラスグロウ表示名はテトラペプチド-5 | [エラスグロウと保湿成分の脚注](<https://www.obagi.co.jp/derma-powerx>)（既取得の本文：メーカーの特定製品でエラスグロウ＝テトラペプチド-5、保湿成分と記載） | 現行で支持 |  |
| デヒドロ酢酸ナトリウム | 構造 (S1→S1) | デヒドロ酢酸のナトリウム塩 | [Name / description／PRESERVATIVE](<https://cosmileeurope.eu/inci/detail/14746/sodium-dehydroacetate/>)（既取得の本文：デヒドロ酢酸のナトリウム塩。製品の微生物による劣化を防ぐ） | 現行で支持 |  |
| デヒドロ酢酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 化粧品中で微生物増殖による変質を抑える防腐目的 | [Name / description／PRESERVATIVE](<https://cosmileeurope.eu/inci/detail/14746/sodium-dehydroacetate/>)（既取得の本文：デヒドロ酢酸のナトリウム塩。製品の微生物による劣化を防ぐ） | 現行で支持 |  |
| テンチャエキス | 分類 (S1,S2→S1,S2) | テンチャの例であるルブス・スアビッシムスはバラ科 | [Accepted name／Rosaceae／Synonyms](<https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:1014389-1>)（直接本文：Rubus suavissimus の受容名はRubus chingii var. suavissimus。バラ科）／[論文表題・抄録の原料名](<https://www.jstage.jst.go.jp/article/jsir1981/15/2/15_2_167/_article/-char/ja>)（直接本文：甜茶としてRubus suavissimusを使用） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| テンチャエキス | 部位 (S2→S2) | 照合できた原料例では葉を抽出 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/13913/rubus-suavissimus-leaf-extract/>)（既取得の本文：Rubus suavissimus の葉のエキス） | 現行で支持 |  |
| テンチャエキス | 作用対象 (U1,S2→U1,S2) | 当該葉エキスの化粧品での整肌用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/13913/rubus-suavissimus-leaf-extract/>)（既取得の本文：当該葉エキスの化粧品での整肌用途） | 範囲を限定 | 他のテンチャに一般化せず見出しにも葉の例と記す。 |
| テンチャエキス | 限定 (S3→S3) | 配合目的の説明であり飲用の効果ではない | なし | 記録上の注意 | 食品の研究の結果は化粧品用途に外挿しない。 |
| テンニンカ果実エキス | 分類 (S1→S1) | テンニンカはフトモモ科 | [Classification／Family](<https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:77560-3>)（直接本文：Rhodomyrtus tomentosa はフトモモ科） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| テンニンカ果実エキス | 部位 (S1→S1) | 当該原料は果実の抽出物 | [INCI／Substance information](<https://cosmileeurope.eu/inci/detail/13705/rhodomyrtus-tomentosa-fruit-extract/>)（既取得の本文：FRUIT EXTRACT、溶媒抽出物） | 現行で支持 |  |
| テンニンカ果実エキス | 作用対象 (U1,S2→U1,S2) | 化粧品そのものの水分を保つ | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/13705/rhodomyrtus-tomentosa-fruit-extract/>)（既取得の本文：化粧品そのものの水分を保つ） | 範囲を限定 | 水を引きつける機構の独立主張を用途の確認と分けた。 |
| ドクダミエキス | 由来 (S1→S1) | ドクダミに由来する抽出物 | [Name of plant／Type of preparation](<https://cosmileeurope.eu/inci/detail/6534/houttuynia-cordata-extract/>)（既取得の本文：ドクダミ (Houttuynia cordata) の溶媒抽出物） | 現行で支持 |  |
| ドクダミエキス | 作用対象 (U1,S1→U1,S1) | 肌をすこやかに保つ用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/6534/houttuynia-cordata-extract/>)（既取得の本文：肌をすこやかに保つ用途） | 現行で支持 |  |
| ドクダミエキス | 規格 (S2→S2) | 植物の抽出物を指す名称で、単離された成分の化学名ではない | [Name of plant／Type of preparation](<https://cosmileeurope.eu/inci/detail/6534/houttuynia-cordata-extract/>)（既取得の本文：ドクダミ (Houttuynia cordata) の溶媒抽出物） | 現行で支持 |  |
| トゲキリンサイ/ヒヂリメン/ミツイシコンブ/ウスバアオノリ/ワカメエキス | 由来 (S1→S1) | 同じ五つの海藻を含む混合エキス | [アルジェレックス：由来・化粧品成分表示名称](<https://www.ichimaru.co.jp/cosmetics/75>)（既取得の本文：紅藻・褐藻・緑藻の混合エキスの同一表示名。市販製剤には別エキスや溶媒もある） | 現行で支持 |  |
| トゲキリンサイ/ヒヂリメン/ミツイシコンブ/ウスバアオノリ/ワカメエキス | 分類 (S1→S1) | トゲキリンサイとヒヂリメンは紅藻、ミツイシコンブとワカメは褐藻、ウスバアオノリは緑藻 | [Point③ 高保湿ジェル美容液](<https://kohana-cosmetics.jp/product/>)（既取得の本文：各海藻の分類を表示：紅藻二種、褐藻二種、緑藻一種） | 現行で支持 |  |
| トゲキリンサイ/ヒヂリメン/ミツイシコンブ/ウスバアオノリ/ワカメエキス | 作用対象 (U1,S2→U1,S2) | 同一5種の混合エキスを保湿成分として配合する製品例 | [配合目的の本文および注記※3](<https://brand.shiseido.co.jp/shiseido-perfect-sun-protector-hydro-gelcream-4514254201473.html?cgid=S2_Category_SunProtection>)（既取得の本文：海藻エキスとグリセリンを保湿成分とし、海藻エキスは当該5種の混合表示） | 範囲を限定 | 構成成分単独や混合品全体の効果保証にしない。 |
| トゲキリンサイ/ミツイシコンブ/ウスバアオノリエキス | 由来 (S1→S1) | トゲキリンサイ・ミツイシコンブ・ウスバアオノリの混合抽出物 | [シーブレストホワイト：化粧品表示名](<https://www.ichimaru.co.jp/cosmetics/88>)（既取得の本文：三種の同一混合表示名を確認。溶媒等は別） | 現行で支持 |  |
| トゲキリンサイ/ミツイシコンブ/ウスバアオノリエキス | 作用対象 (U1,S2→U1,S2) | 同一3種の混合エキスを化粧品でうるおい目的に配合する例 | [成分詳細：表示名称／効果「うるおい」](<https://pointpyuru.co.jp/ingredients/benimo-kassou-ryokusouekisu/>)（既取得の本文：同一3種の表示名と製品に使用する保湿目的を明記（保存本文の文字化けは復号して確認）） | 範囲を限定 | 当該混合原料を明記した例であり、構成成分単独の効果ではない。 |
| トランス-レスベラトロール | 由来 (S1→S1) | 植物に含まれるフェノール系化合物 | [Definition／Structure／Role: plant metabolite](<https://www.ebi.ac.uk/chebi/CHEBI:45713>)（直接本文：trans-stilbeneのフェノール誘導体、植物代謝物。異性体の結合形） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| トランス-レスベラトロール | 構造 (S1→S1) | トランスは二重結合まわりの形を示す | [Definition／Structure／Role: plant metabolite](<https://www.ebi.ac.uk/chebi/CHEBI:45713>)（直接本文：trans-stilbeneのフェノール誘導体、植物代謝物。異性体の結合形） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| トランス-レスベラトロール | 作用対象 (U1,S2→U1,S2) | 製品中の成分の酸化抑制 | [ANTIOXIDANT](<https://cosmileeurope.eu/inci/detail/13641/resveratrol/>)（既取得の本文：製品中の成分の酸化抑制） | 現行で支持 |  |
| トランス-レスベラトロール | 作用対象 (U1,S2→U1,S2) | 皮膚保護目的。製品の酸化防止とは別の用途 | [SKIN PROTECTING](<https://cosmileeurope.eu/inci/detail/13641/resveratrol/>)（既取得の本文：皮膚保護目的。製品の酸化防止とは別の用途） | 現行で支持 |  |
| トリイソステアリン酸イソプロピルチタン | 構造 (S1→S1) | チタンとイソステアリン酸由来部分を含む | [由来および定義／構造図](<https://kcia.or.kr/cid/search/ingd_view.php?no=2540>)（直接本文：同一原料はチタンを含む有機化合物）／[Substance information](<https://cosmileeurope.eu/inci/detail/7522/isopropyl-titanium-triisostearate/>)（既取得の本文：イソステアリン酸の塩・エステルの説明） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| トリイソステアリン酸イソプロピルチタン | 作用対象 (U1,S2→U1,S2) | 製品の水と油を混ぜる用途 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/7522/isopropyl-titanium-triisostearate/>)（既取得の本文：製品の水と油を混ぜる用途） | 現行で支持 |  |
| トリイソステアリン酸イソプロピルチタン | 作用対象 (U1,S2→U1,S2) | 肌をなめらかに保つ用途 | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/7522/isopropyl-titanium-triisostearate/>)（既取得の本文：肌をなめらかに保つ用途） | 現行で支持 |  |
| トリイソステアリン酸イソプロピルチタン | 規格 (S2→S2) | 酸化チタンの粉体とは別の有機化合物 | [由来および定義／構造図](<https://kcia.or.kr/cid/search/ingd_view.php?no=2540>)（直接本文：同一原料はチタンを含む有機化合物）／[Definition／Formula](<https://www.ebi.ac.uk/chebi/CHEBI:32234>)（直接本文：酸化チタンはTiO2の無機化合物） | 範囲を限定 | 酸化チタンの紫外線散乱UV機能の比較は外し、物質区別を残した。 |
| トリイソステアリン酸グリセリル | 構造 (S1,N2→S1,N2) | グリセリンにイソステアリン酸が三つ結合した油 | [表2 Triisostearin 同一行](<https://www.cir-safety.org/sites/default/files/trygly122017FAR.pdf>)（既取得の本文：グリセリンとイソステアリン酸のトリエステル、閉塞性の整肌と非水系増粘） | 現行で支持 |  |
| トリイソステアリン酸グリセリル | 性状 (S1→S1) | イソステアリン酸の分岐 | [PDF56ページ Isostearic Acid](<https://www.cir-safety.org/sites/default/files/Fatty%20Acids.pdf#page=56>)（直接本文：分岐した脂肪族酸の定義） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| トリイソステアリン酸グリセリル | 作用対象 (U1,S2→U1,S2) | 肌表面からの水分蒸発を抑える用途 | [表2 Triisostearin 同一行](<https://www.cir-safety.org/sites/default/files/trygly122017FAR.pdf>)（既取得の本文：グリセリンとイソステアリン酸のトリエステル、閉塞性の整肌と非水系増粘）／[PDF3ページ SKIN CONDITIONING - OCCLUSIVE](<https://api.tech.ec.europa.eu/cosing20/1.0/api/functions/export-pdf#page=3>)（直接本文：肌表面の水分蒸発を遅らせる配合機能） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| トリイソステアリン酸グリセリル | 用途 (U1,S2→U1,S2) | 製品の油性部分の粘度調整 | [表2 Triisostearin 同一行](<https://www.cir-safety.org/sites/default/files/trygly122017FAR.pdf>)（既取得の本文：グリセリンとイソステアリン酸のトリエステル、閉塞性の整肌と非水系増粘） | 現行で支持 |  |
| トリイソステアリン酸グリセリル | 注記 (N1→N1) | トリイソステアリンの表示例 | [表示名称情報 TRIISOSTEARIN／化粧品／医薬部外品](<https://www.kak.co.jp/product/vegetable_derived_esters/item_32>)（既取得の本文：トリイソステアリンとトリイソステアリン酸グリセリルの同一原料の例） | 現行で支持 |  |
| トリイソステアリン酸トリメチロールプロパン | 構造 (S1→S1) | トリメチロールプロパンとイソステアリン酸の結合したエステル油 | [KAK TTI／成分表示名称・INCI／使用用途](<https://www.kak.co.jp/product/plant_petroleum_derived_ester/item_33>)（既取得の本文：同一表示名のイソステアリン酸エステル油、乳液・クリーム等に使用）／[成分(C)：油剤候補一覧](<https://patents.google.com/patent/JP7714326B2/ja>)（直接本文：当該材料はイソステアリン酸と多価アルコールからなるエステル油の候補） | 現行で支持 |  |
| トリイソステアリン酸トリメチロールプロパン | 作用対象 (U1,S2→U1,S2) | 乳液やクリームの油分として使うメーカーの原料例 | [KAK TTI／成分表示名称・INCI／使用用途](<https://www.kak.co.jp/product/plant_petroleum_derived_ester/item_33>)（既取得の本文：同一表示名のイソステアリン酸エステル油、乳液・クリーム等に使用）／[成分(C)：油剤候補一覧](<https://patents.google.com/patent/JP7714326B2/ja>)（直接本文：当該材料はイソステアリン酸と多価アルコールからなるエステル油の候補） | 範囲を限定 | 特許の候補列挙とメーカー例で支持される範囲に見出しも限定。 |
| トリイソステアリン酸ポリエチレングリコール-50水添ヒマシ油 | 構造 (S1→S1) | 水添ヒマシ油のPEG平均50単位とイソステアリン酸三つの結合 | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=4416>)（直接本文：同一原料の平均50単位とトリエステルの定義） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| トリイソステアリン酸ポリエチレングリコール-50水添ヒマシ油 | 作用対象 (U1,S2→U1,S2) | 水性製剤で油分や香料を可溶化するメーカーの原料例 | [RWIS-350／組成・INCI・特徴と主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20RWIS-350>)（直接本文：同一INCIはポリオキシエチレン硬化ヒマシ油のイソステアリン酸トリエステル。油成分や香料の可溶化用途） | 追加出典で支持 | 直接確認できる個別原料ページを採用。全処方での分離防止を保証しない。 |
| トリイソステアリン酸ポリオキシエチレングリセリル | 構造 (S1→S1) | ポリオキシエチレン鎖を持つグリセリンとイソステアリン酸の結合 | [GWIS-320 組成／INCI／外原規／HLB／主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GWIS-320>)（既取得の本文：PEG-20の同系列原料でクレンジングオイル向け）／[GWIS-350 組成／INCI／外原規／HLB／主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GWIS-350>)（直接本文：PEG-50の同系列原料で化粧水等の可溶化向け） | 現行で支持 |  |
| トリイソステアリン酸ポリオキシエチレングリセリル | 規格 (S2→S2) | 鎖長やHLBの異なる規格がある | [GWIS-320 組成／INCI／外原規／HLB／主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GWIS-320>)（既取得の本文：PEG-20の同系列原料でクレンジングオイル向け）／[GWIS-350 組成／INCI／外原規／HLB／主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GWIS-350>)（直接本文：PEG-50の同系列原料で化粧水等の可溶化向け） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| トリイソステアリン酸ポリオキシエチレングリセリル | 用途 (U1,S3→U1,S3) | PEG-20の原料をクレンジングオイルに使う例 | [GWIS-320 組成／INCI／外原規／HLB／主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GWIS-320>)（既取得の本文：PEG-20の同系列原料でクレンジングオイル向け） | 範囲を限定 | メーカー本文には配合することまでが明記される。 |
| トリイソステアリン酸ポリオキシエチレングリセリル | 作用対象 (U1,S3→U1,S3) | PEG-50原料は化粧水等に可溶化目的で使う | [GWIS-350 組成／INCI／外原規／HLB／主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GWIS-350>)（直接本文：PEG-50の同系列原料で化粧水等の可溶化向け） | 追加出典で支持 | 油性基剤としての一般化を避け、同一名グレードの根拠を追加。 |
| トリイソステアリン酸ポリオキシエチレングリセリル | 注記 (N1→N1) | 同系列名称を選択上の一項目にまとめる | [GWIS-320 組成／INCI／外原規／HLB／主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GWIS-320>)（既取得の本文：PEG-20の同系列原料でクレンジングオイル向け）／[GWIS-350 組成／INCI／外原規／HLB／主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GWIS-350>)（直接本文：PEG-50の同系列原料で化粧水等の可溶化向け） | 記録上の注意 | 化学的に同一とはしない。 |
| トリイソステアリン酸ポリオキシエチレングリセリル | 規格 (N2→N2) | 平均付加数の違う規格がある | [GWIS-320 組成／INCI／外原規／HLB／主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GWIS-320>)（既取得の本文：PEG-20の同系列原料でクレンジングオイル向け）／[GWIS-350 組成／INCI／外原規／HLB／主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20GWIS-350>)（直接本文：PEG-50の同系列原料で化粧水等の可溶化向け） | 追加出典で支持 | PEG-20とPEG-50の原料例を対照。 |
| トリイソステアリン酸ポリグリセリル-2 | 規格 (S1,N1,N2→S1,N1,N2) | -2は原料中の平均グリセリン単位数であって全分子の鎖長ではない | [Method of Manufacture／表3 Polyglyceryl-2 Triisostearate](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：平均のグリセリン単位数、ジグリセリンとイソステアリン酸のトリエステル。乳化、エモリエント） | 現行で支持 |  |
| トリイソステアリン酸ポリグリセリル-2 | 構造 (S1→S1) | グリセリン部分とイソステアリン酸のトリエステル | [Method of Manufacture／表3 Polyglyceryl-2 Triisostearate](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：平均のグリセリン単位数、ジグリセリンとイソステアリン酸のトリエステル。乳化、エモリエント） | 現行で支持 |  |
| トリイソステアリン酸ポリグリセリル-2 | 性状 (S1→S1) | イソステアリン酸の分岐鎖 | [PDF56ページ Isostearic Acid](<https://www.cir-safety.org/sites/default/files/Fatty%20Acids.pdf#page=56>)（直接本文：分岐した脂肪族酸） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| トリイソステアリン酸ポリグリセリル-2 | 作用対象 (U1,S2→U1,S2) | 水と油の乳化 | [Method of Manufacture／表3 Polyglyceryl-2 Triisostearate](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：平均のグリセリン単位数、ジグリセリンとイソステアリン酸のトリエステル。乳化、エモリエント） | 現行で支持 |  |
| トリイソステアリン酸ポリグリセリル-2 | 用途 (U1,S2→U1,S2) | 肌に油分を補って柔らかく保つ目的 | [Method of Manufacture／表3 Polyglyceryl-2 Triisostearate](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：平均のグリセリン単位数、ジグリセリンとイソステアリン酸のトリエステル。乳化、エモリエント） | 現行で支持 |  |
| トリイソステアリン酸水添ヒマシ油 | 製法 (S1→S1) | ヒマシ油に水素を加える | [Substance information](<https://cosmileeurope.eu/inci/detail/6589/hydrogenated-castor-oil/>)（直接本文：元の水添ヒマシ油は水素添加した油） | 追加出典で支持 | すべての原料の硬さまでは一般化しない。 |
| トリイソステアリン酸水添ヒマシ油 | 構造 (S1→S1) | イソステアリン酸と水添ヒマシ油のエステル | [キャストライド MISみ出し・同一表示名称・原料の特徴](<https://nationalmimatsu.co.jp/product-details-ester1.html>)（既取得の本文：水添ヒマシ油トリイソステアレート。少量の配合で製品感触を変更するメーカー例） | 現行で支持 |  |
| トリイソステアリン酸水添ヒマシ油 | 作用対象 (U1,S2→U1,S2) | 製品の油分・感触調整の原料例 | [キャストライド MISみ出し・同一表示名称・原料の特徴](<https://nationalmimatsu.co.jp/product-details-ester1.html>)（既取得の本文：水添ヒマシ油トリイソステアレート。少量の配合で製品感触を変更するメーカー例） | 範囲を限定 | メーカーの用途を範囲とし、毛髪の性能や肌での効果に一般化しない。 |
| トリエタノールアミン | 性状 (S1→S1) | 水になじむアルカリ性化合物 | [pH／CAS102-71-6](<https://www.merckmillipore.com/JP/ja/product/mm/108379>)（直接本文：同一原料の水溶液でpHがアルカリ性） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| トリエタノールアミン | 作用対象 (U1,S1→U1,S1) | 製品のpH調整 | [BUFFERING](<https://cosmileeurope.eu/inci/detail/16384/triethanolamine/>)（既取得の本文：製品のpH調整） | 現行で支持 |  |
| トリエタノールアミン | 構造 (S2→S2) | 脂肪酸の一例であるステアリン酸と塩を形成する | [TEA-stearate の形成・TEAとステアリン酸を用いたエマルション](<https://www.cir-safety.org/sites/default/files/120_final_tea.pdf#page=34>)（直接本文：ステアリン酸との塩と乳化物の処方例） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| トリエタノールアミン | 作用対象 (U1,S2→U1,S2) | ステアリン酸と組み合わせた製品の乳化 | [TEA-stearate の形成・TEAとステアリン酸を用いたエマルション](<https://www.cir-safety.org/sites/default/files/120_final_tea.pdf#page=34>)（直接本文：ステアリン酸との塩と乳化物の処方例） | 追加出典で支持 | TEA単独の効果として説明せず見出しも条件を付した。 |
| トリステアリン酸ソルビタン | 構造 (S1→S1) | ソルビタンにステアリン酸が三つ結びつくトリエステル | [PDF12ページ 表1 Sorbitan Tristearate](<https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=12>)（既取得の本文：ソルビトール由来の脱水糖アルコールとステアリン酸のトリエステル。乳化用途） | 現行で支持 |  |
| トリステアリン酸ソルビタン | 作用対象 (U1,S2→U1,S2) | 製品中の水と油を乳化する | [PDF12ページ 表1 Sorbitan Tristearate](<https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=12>)（既取得の本文：ソルビトール由来の脱水糖アルコールとステアリン酸のトリエステル。乳化用途） | 範囲を限定 | 原料に見られる用途の範囲を直接説明。 |
| トリセテアレス-4リン酸 | 構造 (S1→S1) | セテアレス-4とリン酸のエステル | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=3365>)（直接本文：リン酸とセテアレス-4のトリエステル）／[Name / description](<https://cosmileeurope.eu/inci/detail/16319/triceteareth-4-phosphate/>)（既取得の本文：セテアリルアルコールを基とし平均4単位のPEGエーテルとリン酸の結合） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| トリセテアレス-4リン酸 | 規格 (S1→S1) | ポリオキシエチレン鎖の平均4単位 | [Name / description](<https://cosmileeurope.eu/inci/detail/16319/triceteareth-4-phosphate/>)（既取得の本文：セテアリルアルコールを基とし平均4単位のPEGエーテルとリン酸の結合） | 範囲を限定 | 親水性の一般論ではなく規定に一致する構造を明記。 |
| トリセテアレス-4リン酸 | 作用対象 (U1,S2→U1,S2) | 製品中の水と油の乳化 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/16319/triceteareth-4-phosphate/>)（既取得の本文：製品中の水と油の乳化） | 現行で支持 |  |
| トリセテアレス-4リン酸 | 作用対象 (U1,S2→U1,S2) | 洗浄用途 | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/16319/triceteareth-4-phosphate/>)（既取得の本文：洗浄用途） | 現行で支持 |  |
| トリプロピレングリコール | 構造 (S1→S1) | プロピレングリコール系列の三単位の構造 | [Physical-chemical properties／CAS 24800-44-0（L1057）](<https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100YBFW.txt>)（直接本文：プロピレンオキシドの三単位がつながったグリコール構造） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| トリプロピレングリコール | 作用対象 (U1,S2→U1,S2) | 化粧品そのものの水分を保つ目的 | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/16566/tripropylene-glycol/>)（既取得の本文：化粧品そのものの水分を保つ目的） | 現行で支持 |  |
| トリプロピレングリコール | 作用対象 (U1,S2→U1,S2) | 製品で混ぜた水と油を分離しにくくする目的 | [EMULSION STABILISING](<https://cosmileeurope.eu/inci/detail/16566/tripropylene-glycol/>)（既取得の本文：製品で混ぜた水と油を分離しにくくする目的） | 現行で支持 |  |
| トリベヘン酸グリセリル | 構造 (S1,N2→S1,N2) | グリセリンとベヘン酸三つが結合した油 | [表2 Tribehenin の行](<https://www.cir-safety.org/sites/default/files/trygly122017FAR.pdf>)（既取得の本文：ベヘン酸とグリセリンのトリエステル、閉塞性の整肌用途） | 現行で支持 |  |
| トリベヘン酸グリセリル | 注記 (S1,N1→S1,N1) | トリベヘニンという同一成分名と登録商品の表示例 | [表2 Tribehenin の行](<https://www.cir-safety.org/sites/default/files/trygly122017FAR.pdf>)（既取得の本文：ベヘン酸とグリセリンのトリエステル、閉塞性の整肌用途）／[全成分欄](<https://www.obagi.co.jp/seib/ob_seib?kw=190713>)（直接本文：トリベヘニンの表示例。用途の根拠には用いない） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| トリベヘン酸グリセリル | 作用対象 (U1,S2→U1,S2) | 肌表面に油性成分が残り、水分蒸発を抑える用途 | [表2 Tribehenin の行](<https://www.cir-safety.org/sites/default/files/trygly122017FAR.pdf>)（既取得の本文：ベヘン酸とグリセリンのトリエステル、閉塞性の整肌用途）／[PDF3ページ SKIN CONDITIONING - OCCLUSIVE](<https://api.tech.ec.europa.eu/cosing20/1.0/api/functions/export-pdf#page=3>)（直接本文：肌表面の水分蒸発を遅らせる配合機能） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| トリポリヒドロキシステアリン酸ジペンタエリスリチル | 構造 (S1→S1) | ジペンタエリスリトールとヒドロキシステアリン酸の鎖の結合 | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=5245>)（直接本文：ペンタエリスリトール二量体とポリヒドロキシステアリン酸のトリエステル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| トリポリヒドロキシステアリン酸ジペンタエリスリチル | 作用対象 (U1,S2→U1,S2) | 肌に塗る製品での皮膜形成の処方例 | [成分(D)／実施例の当該原料](<https://patents.google.com/patent/JP2013136546A/ja>)（直接本文：皮膚外用剤に使う油溶性皮膜形成剤。実施例に同一名） | 範囲を限定 | 乾燥条件は一般化せず、特許事例に限定。 |
| トリメチルシロキシケイ酸 | 構造 (S1→S1) | ケイ素と酸素の網目を持つシリコーン樹脂 | [KF-7312J Technical Data Sheet／Structure／Features／INCI](<https://www.shinetsusilicone-global.com/products/personalcare/pdf/KF/KF-7312J.pdf>)（既取得の本文：トリメチルシロキシケイ酸のM・Q構造。シクロペンタシロキサンに溶解した原料例で耐水・色移り抑制） | 現行で支持 |  |
| トリメチルシロキシケイ酸 | 作用対象 (U1,S2→U1,S2) | 化粧膜を作るメーカー溶液原料例 | [KF-7312J Technical Data Sheet／Structure／Features／INCI](<https://www.shinetsusilicone-global.com/products/personalcare/pdf/KF/KF-7312J.pdf>)（既取得の本文：トリメチルシロキシケイ酸のM・Q構造。シクロペンタシロキサンに溶解した原料例で耐水・色移り抑制） | 範囲を限定 | 混合グレードの性能と成分単独の作用を分ける。 |
| トリメチルシロキシケイ酸 | 用途 (U1,S2→U1,S2) | メーカーの原料例の耐水性・色移り抑制 | [KF-7312J Technical Data Sheet／Structure／Features／INCI](<https://www.shinetsusilicone-global.com/products/personalcare/pdf/KF/KF-7312J.pdf>)（既取得の本文：トリメチルシロキシケイ酸のM・Q構造。シクロペンタシロキサンに溶解した原料例で耐水・色移り抑制） | 範囲を限定 | すべての処方に対して保証しない。 |
| トリラウレス-4リン酸 | 構造 (S1→S1) | ラウリルアルコール由来のラウレス-4とリン酸の結合 | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=3337>)（直接本文：リン酸とラウレス-4のトリエステル）／[Substance information](<https://cosmileeurope.eu/inci/detail/16452/trilaureth-4-phosphate/>)（既取得の本文：ラウリルアルコールのPEGエーテル。4は平均単位数） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| トリラウレス-4リン酸 | 規格 (S1→S1) | 鎖長は平均4単位 | [Substance information](<https://cosmileeurope.eu/inci/detail/16452/trilaureth-4-phosphate/>)（既取得の本文：ラウリルアルコールのPEGエーテル。4は平均単位数） | 現行で支持 |  |
| トリラウレス-4リン酸 | 作用対象 (U1,S2→U1,S2) | 製品の油と水を混ぜる乳化 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/16452/trilaureth-4-phosphate/>)（既取得の本文：製品の油と水を混ぜる乳化） | 現行で支持 |  |
| トリラウレス-4リン酸 | 作用対象 (U1,S2→U1,S2) | 化粧品での洗浄用途 | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/16452/trilaureth-4-phosphate/>)（既取得の本文：化粧品での洗浄用途） | 現行で支持 |  |
| 2-アルキル-N-カルボキシメチル-N-ヒドロキシエチルイミダゾリニウムベタイン | 規格 (S1→S1) | 長い炭素鎖を含むイミダゾリンを加工した原料 | [PDF466ページ 当該医薬部外品原料規格の本質](<https://www.mhlw.go.jp/content/000839905.pdf#page=466>)（既取得の本文：C11–17の鎖を持つヒドロキシエチルイミダゾリンをカルボキシメチル化。溶媒を通常含む） | 範囲を限定 | 医薬部外品の規格として記し、あらゆる化粧品原料に外挿しない。 |
| 2-アルキル-N-カルボキシメチル-N-ヒドロキシエチルイミダゾリニウムベタイン | 作用対象 (U1,S2→U1,S2) | 他の界面活性剤と併用するシャンプーの洗浄料原料の例 | [アンヒトール20Y-B／公定書／主な用途／製品特長](<https://chemical.kao.com/ja/products/B0001644_ja/>)（既取得の本文：同一外原規名。水・エタノールを含む材料で、陰イオン性界面活性剤と併用するシャンプー原料） | 範囲を限定 | 溶媒を含む原料例。個別の起泡補助や作用機構を十分に示す資料ではない。 |
| ニオイテンジクアオイ油 | 分類 (S1→S1) | Pelargonium graveolens はローズゼラニウムとも呼ぶ | [Accepted name／Reported names](<https://mpns.science.kew.org/mpns-portal/plantDetail?dbs=wcsCmp&plantId=2532552>)（直接本文：Pelargonium graveolens と Rose geranium、同植物に由来するoilの通称） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ニオイテンジクアオイ油 | 定義 (S1→S1) | ニオイテンジクアオイの精油 | [Name of plant／Type of preparation](<https://cosmileeurope.eu/inci/detail/18151/pelargonium-graveolens-oil/>)（既取得の本文：Rose geranium の油） | 現行で支持 |  |
| ニオイテンジクアオイ油 | 作用対象 (U1,S2→U1,S2) | 製品に香りをつける用途 | [FRAGRANCE](<https://cosmileeurope.eu/inci/detail/18151/pelargonium-graveolens-oil/>)（既取得の本文：製品に香りをつける用途） | 範囲を限定 | 具体的な香調は提示根拠の対象原料規格では確認できない。 |
| ニオイテンジクアオイ油 | 限定 (S3→S3) | カタログのダマスクバラ由来の油とは植物が異なる | [Accepted name／Reported names](<https://mpns.science.kew.org/mpns-portal/plantDetail?dbs=wcsCmp&plantId=2532552>)（直接本文：Pelargonium graveolens と Rose geranium、同植物に由来するoilの通称）／[Name of plant／Type of preparation](<https://cosmileeurope.eu/inci/detail/13808/rosa-damascena-flower-oil/>)（直接本文：異なる植物のダマスクバラ花精油） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 乳酸桿菌/ハイビスカス花発酵液 | 部位 (S1→S1) | 原料の花はローゼルの花 | [PDF121ページ No.331](<https://www.nite.go.jp/data/000123350.pdf#page=121>)（既取得の本文：ローゼル Hibiscus sabdariffa の花を基質とした乳酸桿菌の発酵後のろ液） | 現行で支持 |  |
| 乳酸桿菌/ハイビスカス花発酵液 | 製法 (S1→S1) | 乳酸桿菌を使う発酵物のろ液 | [PDF121ページ No.331](<https://www.nite.go.jp/data/000123350.pdf#page=121>)（既取得の本文：ローゼル Hibiscus sabdariffa の花を基質とした乳酸桿菌の発酵後のろ液） | 現行で支持 |  |
| 乳酸桿菌/ハイビスカス花発酵液 | 作用対象 (U1,S2→U1,S2) | メーカーの同一原料の配合例で肌の保湿 | [配合成分と配合目的の当該行](<https://www.orbis.co.jp/cms/small/11010504/%E3%82%A2%E3%83%B3%E3%82%B3%E3%83%BC%E3%83%AB%EF%BC%86%E3%83%A6%E3%83%BC%E3%82%A6%E3%82%A9%E3%83%83%E3%82%B7%E3%83%A5%E9%85%8D%E5%90%88%E6%88%90%E5%88%86.pdf>)（既取得の本文：同一表示名、保湿成分） | 範囲を限定 | 見出しも処方例に限定。 |
| 乳酸桿菌/ローヤルゼリー発酵液 | 由来 (S1→S1) | ローヤルゼリーはミツバチ由来 | [Substance information／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/7859/lactobacillus-royal-jelly-ferment-filtrate/>)（既取得の本文：ミツバチが作るローヤルゼリー。乳酸桿菌発酵物のろ液で整肌） | 現行で支持 |  |
| 乳酸桿菌/ローヤルゼリー発酵液 | 製法 (S1,S2→S1) | 乳酸桿菌で発酵させた物のろ液 | [PDF124ページ No.364](<https://www.nite.go.jp/data/000123350.pdf#page=124>)（直接本文：乳酸桿菌によるローヤルゼリー発酵物のろ液として定義） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 乳酸桿菌/ローヤルゼリー発酵液 | 作用対象 (U1,S2→U1,S2) | 化粧品では肌をすこやかに保つ用途 | [Substance information／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/7859/lactobacillus-royal-jelly-ferment-filtrate/>)（既取得の本文：ミツバチが作るローヤルゼリー。乳酸桿菌発酵物のろ液で整肌） | 範囲を限定 | 発酵液一般ではなく同一のろ液の用途に限定。 |
| 乳酸桿菌/豆乳発酵液 | 製法 (S1→S1) | 豆乳の乳酸桿菌発酵物のろ液 | [PDF120ページ No.320](<https://www.nite.go.jp/data/000123350.pdf#page=120>)（直接本文：豆乳を基質に乳酸桿菌で発酵させた後のろ液。隣の発酵物とは別） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 乳酸桿菌/豆乳発酵液 | 作用対象 (U1,S2→U1,S2) | メーカーの使用例で保湿成分 | [成分説明 ※18（乳酸桿菌/豆乳発酵液）](<https://jp.rohto.com/resta/>)（既取得の本文：製品で同一表示名の原料を保湿成分と明記） | 範囲を限定 | 見出しもメーカーの処方例に限定。 |
| 乳酸桿菌/豆乳発酵液 | 限定 (S3→S3) | 発酵物のろ液を指す名称で、生菌の有無までは判断できない | [PDF120ページ No.320](<https://www.nite.go.jp/data/000123350.pdf#page=120>)（直接本文：豆乳を基質に乳酸桿菌で発酵させた後のろ液。隣の発酵物とは別） | 追加出典で支持 | 生菌の存在や除菌を表示名だけから断定しない。 |
| ノニ果汁 | 分類 (S1→S1) | ノニはヤエヤマアオキ | [和名・学名](<https://www.jircas.go.jp/ja/database/thaivege/074>)（直接本文：ノニ／ヤエヤマアオキ、Morinda citrifolia） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ノニ果汁 | 部位 (S1→S1) | 果実の果肉由来の果汁 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/9150/morinda-citrifolia-fruit-juice/>)（既取得の本文：果肉から得る液体） | 現行で支持 |  |
| ノニ果汁 | 作用対象 (U1,S2→U1,S2) | 外用化粧品で肌をすこやかに保つ目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/9150/morinda-citrifolia-fruit-juice/>)（既取得の本文：外用化粧品で肌をすこやかに保つ目的） | 現行で支持 |  |
| ノニ果汁 | 限定 (S2→S2) | 飲用の効能を示す説明ではない | なし | 記録上の注意 | 本ページは外用の配合目的に限定。 |
| パーム核脂肪酸ポリエチレングリコール-45グリセリル | 部位 (S1→S1) | パーム核油を得る部分はアブラヤシの種の核 | [Substance information／PEG／Glycerides](<https://cosmileeurope.eu/inci/detail/10847/peg-45-palm-kernel-glycerides/>)（既取得の本文：アブラヤシの核油由来の脂肪酸のグリセリンエステルと平均45単位のPEG） | 現行で支持 |  |
| パーム核脂肪酸ポリエチレングリコール-45グリセリル | 構造 (S1→S1) | パーム核油系のグリセリンエステルに平均45単位を導入 | [Substance information／PEG／Glycerides](<https://cosmileeurope.eu/inci/detail/10847/peg-45-palm-kernel-glycerides/>)（既取得の本文：アブラヤシの核油由来の脂肪酸のグリセリンエステルと平均45単位のPEG）／[Table 2: PEG-45 Palm Kernel Glycerides 定義行](<https://doi.org/10.1177/1091581820951557>)（直接本文：同一PEG化パーム核グリセリド） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| パーム核脂肪酸ポリエチレングリコール-45グリセリル | 作用対象 (U1,S2→U1,S2) | 製品の油と水を細かく混ぜ合わせる乳化 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/10847/peg-45-palm-kernel-glycerides/>)（既取得の本文：製品の油と水を細かく混ぜ合わせる乳化） | 現行で支持 |  |
| バクチオール | 由来 (S1→S1) | 植物中に存在する成分 | [PDF1ページ Formal Name／Description](<https://cdn.caymanchem.com/cdn/insert/11684.pdf#page=1>)（直接本文：フェノールを骨格に持ち、植物Psoralea corylifoliaから得た例） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| バクチオール | 構造 (S1→S1) | フェノール性化合物 | [PDF1ページ Formal Name／Description](<https://cdn.caymanchem.com/cdn/insert/11684.pdf#page=1>)（直接本文：フェノールを骨格に持ち、植物Psoralea corylifoliaから得た例） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| バクチオール | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに整える | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/1440/bakuchiol/>)（既取得の本文：肌をすこやかに整える） | 現行で支持 |  |
| バクチオール | 作用対象 (U1,S2→U1,S2) | 肌を柔らかく保つ | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/1440/bakuchiol/>)（既取得の本文：肌を柔らかく保つ） | 現行で支持 |  |
| バクチオール | 規格 (S3→S3) | ビタミンAのレチノールとは別の化合物 | [PDF1ページ Formal Name／Description](<https://cdn.caymanchem.com/cdn/insert/11684.pdf#page=1>)（直接本文：フェノールを骨格に持ち、植物Psoralea corylifoliaから得た例）／[Definition／vitamin A](<https://www.ebi.ac.uk/chebi/CHEBI:17336>)（直接本文：レチノールはビタミンAに分類される別構造） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| バクモンドウエキス | 部位 (S1→S1) | ジャノヒゲの膨らんだ貯蔵根から得るエキス | [日油バクモンドウエキスBG／原料定義・特徴・用途](<https://www.nof.co.jp/contents/cosmeticlounge/material/ophiopogonbg.html>)（既取得の本文：同一成分の原料例。ジャノヒゲの根の膨大部を使い保湿目的に販売） | 現行で支持 |  |
| バクモンドウエキス | 作用対象 (U1,S2→U1,S2) | 肌にうるおいを与える原料例 | [日油バクモンドウエキスBG／原料定義・特徴・用途](<https://www.nof.co.jp/contents/cosmeticlounge/material/ophiopogonbg.html>)（既取得の本文：同一成分の原料例。ジャノヒゲの根の膨大部を使い保湿目的に販売） | 範囲を限定 | 細胞試験や生薬の作用を製品の効果とせず、メーカーの保湿配合例に限定。 |
| ハス種子乳酸菌発酵液 | 部位 (S1→S1) | ハスの種子に由来する原料 | [製品概要と化粧品・医薬部外品表示名称](<https://technoble.co.jp/catalog/products/detail/153>)（直接本文：ハス種子由来の発酵原料。同一の医薬部外品表示名で、化粧品では乳酸桿菌/ハス種子発酵液と表示） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ハス種子乳酸菌発酵液 | 製法 (S1,S2→S1,S3) | 乳酸菌発酵を行う点で直接抽出とは異なる | [PDF121ページ No.332](<https://www.nite.go.jp/data/000123350.pdf#page=121>)（直接本文：ハス種子を乳酸桿菌で発酵させた後のろ液） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ハス種子乳酸菌発酵液 | 作用対象 (U1,S2→U1,S2) | メーカーの処方で整肌目的の例 | [ホワイトニングCクリーム／整肌成分欄](<https://shop.kohgendo.com/Form/Product/ProductDetail.aspx?cat=SUB&pid=MV-SK0404-SD01&shop=0>)（既取得の本文：同一表示名を整肌成分として明記する薬用クリーム） | 範囲を限定 | 製品全体の薬用効能をこの原料単独に帰属しない。 |
| ハチミツ | 由来 (S1→S1) | ミツバチが花蜜などから作る | [Codex Standard for Honey §2.1～2.2](<https://www.fao.org/4/w0076e/w0076e30.htm>)（直接本文：ミツバチが花蜜等から作り、果糖やブドウ糖などの糖類が主体） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ハチミツ | 性状 (S1→S1) | 糖を多く含む | [Codex Standard for Honey §2.1～2.2](<https://www.fao.org/4/w0076e/w0076e30.htm>)（直接本文：ミツバチが花蜜等から作り、果糖やブドウ糖などの糖類が主体） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ハチミツ | 作用対象 (U1,S2→U1,S2) | 化粧品そのものの保水 | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/22038/honey/>)（既取得の本文：化粧品そのものの保水） | 現行で支持 |  |
| ハチミツ | 作用対象 (U1,S2→U1,S2) | 肌の状態を整える用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/22038/honey/>)（既取得の本文：肌の状態を整える用途） | 現行で支持 |  |
| ハチミツエキス | 由来 (S1→S1) | ハチミツの抽出物 | [Name / description: Honey Extract](<https://cosmileeurope.eu/inci/detail/22039/honey-extract/>)（既取得の本文：当該成分名はHoney Extract） | 現行で支持 |  |
| ハチミツエキス | 作用対象 (U1,S2→U1,S2) | 化粧品自体の水分を保つ用途 | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/22039/honey-extract/>)（既取得の本文：化粧品自体の水分を保つ用途） | 現行で支持 |  |
| ハチミツエキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに整える用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/22039/honey-extract/>)（既取得の本文：肌をすこやかに整える用途） | 現行で支持 |  |
| ハチミツエキス | 規格 (S3→S3) | ハチミツそのものとは区別される原料 | [Name / description: Honey Extract](<https://cosmileeurope.eu/inci/detail/22039/honey-extract/>)（既取得の本文：当該成分名はHoney Extract）／[Name / description: Honey](<https://cosmileeurope.eu/inci/detail/22038/honey/>)（直接本文：ハチミツ自体は別のINCI） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| パチョリ葉油 | 分類 (S1→S1) | パチョリはシソ科 | [Family／Classification](<https://powo.science.kew.org/taxon/454827-1>)（直接本文：Pogostemon cablin はLamiaceae（シソ科）） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| パチョリ葉油 | 部位 (S1→S1) | 原料となるのは葉 | [Used plant parts／Type of preparation／FRAGRANCE](<https://cosmileeurope.eu/inci/detail/11887/pogostemon-cablin-leaf-oil/>)（既取得の本文：パチョリの葉由来の油の着香目的） | 現行で支持 |  |
| パチョリ葉油 | 作用対象 (U1,S2→U1,S2) | 製品に香りをつける着香の用途 | [Used plant parts／Type of preparation／FRAGRANCE](<https://cosmileeurope.eu/inci/detail/11887/pogostemon-cablin-leaf-oil/>)（既取得の本文：パチョリの葉由来の油の着香目的） | 範囲を限定 | 他の種子油全体との用途の一般比較は外し、この葉油の用途を説明。 |
| バチルアルコール | 構造 (S1→S1) | ステアリル基がグリセリンとエーテル結合したもの | [構造・組成・特記事項／需要分野：香粧／特徴](<https://jp-surfactant.jp/proddb/product/30000088/>)（既取得の本文：ステアリル・グリセリンエーテル、油相成分調整剤・乳化安定剤） | 現行で支持 |  |
| バチルアルコール | 作用対象 (U1,S2→U1,S2) | 製品自体の油相成分を調整する例 | [構造・組成・特記事項／需要分野：香粧／特徴](<https://jp-surfactant.jp/proddb/product/30000088/>)（既取得の本文：ステアリル・グリセリンエーテル、油相成分調整剤・乳化安定剤） | 範囲を限定 | メーカー原料例に限定。 |
| バチルアルコール | 用途 (U1,S2→U1,S2) | 製品の乳化状態を保持する機能の例 | [構造・組成・特記事項／需要分野：香粧／特徴](<https://jp-surfactant.jp/proddb/product/30000088/>)（既取得の本文：ステアリル・グリセリンエーテル、油相成分調整剤・乳化安定剤） | 現行で支持 |  |
| ハベルレアロドペンシス葉エキス | 部位 (S1→S1) | ハベルレア・ロドペンシスの葉から得るエキス | [INCI／Substance information／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/6228/haberlea-rhodopensis-leaf-extract/>)（既取得の本文：Haberlea rhodopensis の葉の抽出物。化粧品の肌コンディショニング） | 現行で支持 |  |
| ハベルレアロドペンシス葉エキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに整える目的 | [INCI／Substance information／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/6228/haberlea-rhodopensis-leaf-extract/>)（既取得の本文：Haberlea rhodopensis の葉の抽出物。化粧品の肌コンディショニング） | 現行で支持 |  |
| バラエキス | 由来 (S1→S1) | バラの抽出物とする配合名称 | [ハリ保湿処方の脚注](<https://www.shiseido.co.jp/elixir/promotion/intense-moisture-lotion/>)（直接本文：バラエキスを部位や種を限定せず保湿成分の組合せの一つに表示） | 現行で支持 |  |
| バラエキス | 作用対象 (U1,S2→U1,S2) | メーカー処方でうるおいを保つための成分の一つ | [ハリ保湿処方の脚注](<https://www.shiseido.co.jp/elixir/promotion/intense-moisture-lotion/>)（直接本文：バラエキスを部位や種を限定せず保湿成分の組合せの一つに表示） | 追加出典で支持 | 複数成分の処方の説明であり単独の効果を断定しない。 |
| バラエキス | 規格 (S3→S3) | 花水と精油は区別される | [Type of preparation](<https://cosmileeurope.eu/inci/detail/13801/rosa-centifolia-flower-water/>)（直接本文：花水は別の調製法の原料）／[Type of preparation](<https://cosmileeurope.eu/inci/detail/13799/rosa-centifolia-flower-oil/>)（直接本文：バラ花油は別の油性原料） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| バラエキス | 限定 (S3→S3) | この配合資料だけでは種と部位は未特定 | [ハリ保湿処方の脚注](<https://www.shiseido.co.jp/elixir/promotion/intense-moisture-lotion/>)（直接本文：バラエキスを部位や種を限定せず保湿成分の組合せの一つに表示） | 記録上の注意 | 同葉・同花・同種を単にバラ名から推定しない。 |
| パラフィン | 由来 (S1→S1) | 石油から精製した原料 | [Hard paraffin／Definition](<https://digicollections.net/phint/en/d/Jb/6.1.175.html>)（直接本文：石油由来の固形炭化水素の精製混合物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| パラフィン | 性状 (S1→S1) | 固体の炭化水素の混合物 | [Hard paraffin／Definition](<https://digicollections.net/phint/en/d/Jb/6.1.175.html>)（直接本文：石油由来の固形炭化水素の精製混合物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| パラフィン | 作用対象 (U1,S2→U1,S2) | 製品の粘度調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/18766/paraffin/>)（既取得の本文：製品の粘度調整） | 現行で支持 |  |
| パラフィン | 作用対象 (U1,S2→U1,S2) | 油性化粧品の形を保つ処方例 | [炭化水素ワックス(B)／実施例2](<https://patents.google.com/patent/JP2024012081A/ja>)（直接本文：配合例の複数ワックス・油相において形を保つ用途） | 追加出典で支持 | 原料単独の効果は断定しない。 |
| パラフィン | 規格 (S3→S3) | 流動パラフィンとは物性が異なる | [Hard paraffin／Definition](<https://digicollections.net/phint/en/d/Jb/6.1.175.html>)（直接本文：石油由来の固形炭化水素の精製混合物）／[Background information／hard and liquid paraffin](<https://cosmileeurope.eu/inci/detail/10266/paraffinum-liquidum/>)（直接本文：固形のPARAFFINと液状のPARAFFINUM LIQUIDUMを区別） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| パラフェノールスルホン酸ナトリウム(二水和物) | 構造 (S1,N1→S1,N1) | パラ置換のフェノールスルホン酸ナトリウム | [PDF2087ページ 当該医薬部外品原料規格](<https://www.pmda.go.jp/files/000240227.pdf#page=2087>)（既取得の本文：p-フェノールスルホン酸ナトリウム、結晶に2水分子の化学式） | 範囲を限定 | 国内の医薬部外品の原料規格と明記。 |
| パラフェノールスルホン酸ナトリウム(二水和物) | 規格 (S1→S1) | 二水和物は結晶水を二つ含む | [PDF2087ページ 当該医薬部外品原料規格](<https://www.pmda.go.jp/files/000240227.pdf#page=2087>)（既取得の本文：p-フェノールスルホン酸ナトリウム、結晶に2水分子の化学式） | 現行で支持 |  |
| パラフェノールスルホン酸ナトリウム(二水和物) | 作用対象 (U1,S2,N2→U1,S2,N2) | 一般名の防臭目的。二水和物だけの作用は未確認 | [一般名 SODIUM PHENOLSULFONATE／DEODORANT](<https://cosmileeurope.eu/inci/detail/15029/sodium-phenolsulfonate/>)（直接本文：一般INCI名の用途で特定の水和状態の指定なし） | 追加出典で支持 | 一般INCIの用途の資料と規格資料を分け、見出しの範囲を維持。 |
| バリン | 構造 (S1→S1) | 枝分かれ構造のアミノ酸 | [Chemical classes: branched-chain amino acid](<https://www.ebi.ac.uk/chebi/CHEBI:27266>)（直接本文：バリンの分岐したアミノ酸構造） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| バリン | 規格 (S1→S2) | タンパク質を構成するのはL型 | [Chemical classes: proteinogenic amino acid](<https://www.ebi.ac.uk/chebi/CHEBI:16414>)（直接本文：タンパク質を作るのはバリンのL型） | 追加出典で支持 | 供給原料すべての立体配置を推定しない。 |
| バリン | 作用対象 (U1,S2→U1,S3) | 肌をすこやかに保つ | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/16808/valine/>)（既取得の本文：肌の整肌に配合） | 現行で支持 |  |
| バリン | 用途 (U1,S2→U1,S3) | 髪の手触りや状態を整える | [HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/16808/valine/>)（既取得の本文：髪を扱いやすくする目的） | 現行で支持 |  |
| ハルパゴフィタム根エキス | 分類 (S1→S1) | Harpagophytum procumbens はデビルズクローと呼ばれる | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/6247/harpagophytum-procumbens-root-extract/>)（既取得の本文：Harpagophytum procumbens 種の根の抽出物。デビルズクローの名称） | 現行で支持 |  |
| ハルパゴフィタム根エキス | 部位 (S1→S1) | 当該種の根のエキス | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/6247/harpagophytum-procumbens-root-extract/>)（既取得の本文：Harpagophytum procumbens 種の根の抽出物。デビルズクローの名称） | 現行で支持 |  |
| ハルパゴフィタム根エキス | 作用対象 (U1,S2→U1,S2) | 化粧品で肌をすこやかに保つ用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/6247/harpagophytum-procumbens-root-extract/>)（既取得の本文：化粧品で肌をすこやかに保つ用途） | 現行で支持 |  |
| ハルパゴフィタム根エキス | 限定 (S3→S3) | 生薬の抽出原料と化粧品の配合目的を区別 | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/6247/harpagophytum-procumbens-root-extract/>)（既取得の本文：Harpagophytum procumbens 種の根の抽出物。デビルズクローの名称）／[Overview／Key facts](<https://www.ema.europa.eu/en/medicines/herbal/harpagophyti-radix>)（直接本文：生薬の名称と、対象種が複数あり得る定義。化粧品と区別） | 記録上の注意 | 生薬規格の種や効能を化粧品用途に移さない。 |
| パルミチン酸イソプロピル | 構造 (S1→S1) | パルミチン酸とイソプロパノールの結合 | [BASF技術資料 p1 Chemical description／Physical form・製品用途 fast spreading emollient](<https://promo.basf.com/campaign/Projetos/CaringForYou/Documentos/Geral/Isopropyl%20Palmitate.pdf>)（既取得の本文：パルミチン酸とイソプロパノールのエステルの液状油。展延性と化粧品へのエモリエント用途） | 現行で支持 |  |
| パルミチン酸イソプロピル | 性状 (S1→S1) | 液状で広がりやすい油性原料 | [BASF技術資料 p1 Chemical description／Physical form・製品用途 fast spreading emollient](<https://promo.basf.com/campaign/Projetos/CaringForYou/Documentos/Geral/Isopropyl%20Palmitate.pdf>)（既取得の本文：パルミチン酸とイソプロパノールのエステルの液状油。展延性と化粧品へのエモリエント用途） | 現行で支持 |  |
| パルミチン酸イソプロピル | 作用対象 (U1,S2→U1,S2) | 肌に油分を補って整えるメーカーの原料例 | [BASF技術資料 p1 Chemical description／Physical form・製品用途 fast spreading emollient](<https://promo.basf.com/campaign/Projetos/CaringForYou/Documentos/Geral/Isopropyl%20Palmitate.pdf>)（既取得の本文：パルミチン酸とイソプロパノールのエステルの液状油。展延性と化粧品へのエモリエント用途） | 範囲を限定 | 確認原料例の範囲に限定。用途の説明に製品種を不必要に付さない。 |
| パルミチン酸グリコール | 構造 (S1→S1) | エチレングリコールとパルミチン酸が結合 | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=701>)（直接本文：エチレングリコールとパルミチン酸のエステル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| パルミチン酸グリコール | 作用対象 (U1,S2→U1,S2) | 製品の透明性を抑える用途 | [OPACIFYING](<https://cosmileeurope.eu/inci/detail/6130/glycol-palmitate/>)（既取得の本文：製品の透明性を抑える用途） | 現行で支持 |  |
| パルミチン酸グリコール | 作用対象 (U1,S2→U1,S2) | 製品の油と水の乳化 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/6130/glycol-palmitate/>)（既取得の本文：製品の油と水の乳化） | 現行で支持 |  |
| パルミチン酸セチル | 構造 (S1→S1) | 長鎖パルミチン酸とセチルアルコールのエステル | [表5 PDF44ページ Cetyl Palmitate 同一行](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：セチルアルコールとパルミチン酸のエステル、閉塞性の整肌）／[Cetyl Palmitate／DEFINITION](<https://doi.usp.org/USPNF/USPNF_M14735_05_01.html>)（直接本文：規格では長鎖の脂肪酸のエステルで、主にパルミチン酸エステル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| パルミチン酸セチル | 性状 (S1→S1) | ワックス状の油性成分の原料例 | [CUTINA CP／INCI／Product overview](<https://care360.basf.com/global/jp/Product-Finder/30527819>)（直接本文：同一INCIのワックス状原料例） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| パルミチン酸セチル | 作用対象 (U1,S2→U1,S2) | 肌からの水分蒸発を遅らせる閉塞性の用途 | [表5 PDF44ページ Cetyl Palmitate 同一行](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf>)（既取得の本文：セチルアルコールとパルミチン酸のエステル、閉塞性の整肌）／[PDF3ページ SKIN CONDITIONING - OCCLUSIVE](<https://api.tech.ec.europa.eu/cosing20/1.0/api/functions/export-pdf#page=3>)（直接本文：肌表面からの水分蒸発を抑える配合機能） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| パルミチン酸デキストリン | 由来 (S1→S1) | 出発原料のデキストリンはデンプン由来 | [Dextrin／DEFINITION](<https://doi.usp.org/USPNF/USPNF_M23950_03_01.html>)（直接本文：元のデキストリンはデンプンを加工したもの） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| パルミチン酸デキストリン | 構造 (S1→S1) | デキストリンとパルミチン酸の脂肪酸エステル | [Rheopearl KL2／TL2 同一INCI／Gelling ability](<https://www.chiba-seifun.co.jp/english/ct01/sc01_1/>)（直接本文：同一INCI Dextrin Palmitate と油のゲル化剤の原料例） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| パルミチン酸デキストリン | 作用対象 (U1,S2→U1,S2) | 同一INCI規格の原料で、製品の油の増粘とゲル化 | [Rheopearl KL2／TL2 同一INCI／Gelling ability](<https://www.chiba-seifun.co.jp/english/ct01/sc01_1/>)（直接本文：同一INCI Dextrin Palmitate と油のゲル化剤の原料例） | 追加出典で支持 | この用途は脂肪酸が違うRheopearlの他品に広げず、メーカーが示す原料例。 |
| パルミトイルサルコシンナトリウム | 構造 (S1→S1) | パルミチン酸とサルコシンがつながったナトリウム塩 | [Substance information／Sodium／Palmitoyl／Sarcosinates](<https://cosmileeurope.eu/inci/detail/15002/sodium-palmitoyl-sarcosinate/>)（既取得の本文：パルミチン酸とサルコシンのアシル誘導体、ナトリウム塩） | 現行で支持 |  |
| パルミトイルサルコシンナトリウム | 作用対象 (U1,S2→U1,S2) | 洗い流す化粧品の洗浄用界面活性剤 | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/15002/sodium-palmitoyl-sarcosinate/>)（既取得の本文：洗い流す化粧品の洗浄用界面活性剤） | 範囲を限定 | 皮脂の分散機構を当該成分の試験で確認したとはしない。 |
| パルミトイルテトラペプチド-7 | 構造 (S1→S1) | 四つのアミノ酸がつながったテトラペプチドにパルミチン酸由来部分を結合 | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=3548>)（直接本文：パルミチン酸とテトラペプチド-7の反応物）／[PDF3ページ Palmitoyl Tetrapeptide-7／Figure 1](<https://www.cir-safety.org/sites/default/files/tripep062014final.pdf#page=3>)（直接本文：Gly-Gln-Pro-Argの四残基のペプチド構造と脂肪酸結合） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| パルミトイルテトラペプチド-7 | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに整える用途 | [SKIN CONDITIONING - MISCELLANEOUS](<https://cosmileeurope.eu/inci/detail/10194/palmitoyl-tetrapeptide-7/>)（既取得の本文：肌をすこやかに整える用途） | 現行で支持 |  |
| パルミトイルトリペプチド-1 | 構造 (S1→S1) | 三つのアミノ酸からなるペプチドとパルミチン酸由来部の結合 | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=3549>)（直接本文：パルミチン酸とトリペプチド-1の反応物）／[PDF3ページ Palmitoyl tripeptide-1・Figure 1](<https://www.cir-safety.org/sites/default/files/tripep062014final.pdf#page=3>)（直接本文：GHKの三つのアミノ酸残基がつながるペプチド構造） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| パルミトイルトリペプチド-1 | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ配合用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/26603/palmitoyl-tripeptide-1/>)（既取得の本文：肌をすこやかに保つ配合用途） | 現行で支持 |  |
| バンブサアルンジナセア茎 | 分類 (S1→S1) | バンブサ・アルンジナセアは竹の一種 | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/1450/bambusa-arundinacea-stem-powder/>)（既取得の本文：バンブサ・アルンジナセアは竹の一種で、茎・稈の粉末を用いる） | 現行で支持 |  |
| バンブサアルンジナセア茎 | 部位 (S1,S2→S1,S2) | 茎に由来し、粉末の原料例 | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/1450/bambusa-arundinacea-stem-powder/>)（既取得の本文：バンブサ・アルンジナセアは竹の一種で、茎・稈の粉末を用いる） | 現行で支持 |  |
| バンブサアルンジナセア茎 | 作用対象 (U1,S2→U1,S2) | 茎の粉末原料は汚れ等をこする研磨用途 | [ABRASIVE](<https://cosmileeurope.eu/inci/detail/1450/bambusa-arundinacea-stem-powder/>)（既取得の本文：茎の粉末原料は汚れ等をこする研磨用途） | 現行で支持 |  |
| バンブサアルンジナセア茎 | 規格 (S3→S3) | 同植物の茎の抽出物とは区別 | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/1450/bambusa-arundinacea-stem-powder/>)（既取得の本文：バンブサ・アルンジナセアは竹の一種で、茎・稈の粉末を用いる）／[Type of preparation](<https://cosmileeurope.eu/inci/detail/1449/bambusa-arundinacea-stem-extract/>)（直接本文：同植物の茎抽出物は粉末と別のINCI） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヒアルロン酸ジメチルシラノール | 構造 (S1→S1) | ジメチルシラノールとヒアルロン酸が結合したエステル | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=4961>)（直接本文：ジメチルシラノールとヒアルロン酸のエステル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヒアルロン酸ジメチルシラノール | 作用対象 (U1,S2→U1,S2) | 肌のうるおいを保つ保湿目的 | [Name／HUMECTANT／MOISTURISING／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/4748/dimethylsilanol-hyaluronate/>)（既取得の本文：化粧品の保水、肌の保湿・整肌を別機能として列記） | 現行で支持 |  |
| ヒアルロン酸ジメチルシラノール | 用途 (U1,S2→U1,S2) | 整肌目的 | [Name／HUMECTANT／MOISTURISING／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/4748/dimethylsilanol-hyaluronate/>)（既取得の本文：化粧品の保水、肌の保湿・整肌を別機能として列記） | 現行で支持 |  |
| ヒアルロン酸ジメチルシラノール | 作用対象 (U1,S2→U1,S2) | 製品そのものの水分を保つ用途 | [Name／HUMECTANT／MOISTURISING／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/4748/dimethylsilanol-hyaluronate/>)（既取得の本文：化粧品の保水、肌の保湿・整肌を別機能として列記） | 範囲を限定 | 肌への保湿とは別に見出し・本文で表示。 |
| ヒアルロン酸ジメチルシラノール | 規格 (S3→S3) | ナトリウム塩ではなく独立したエステル | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=4961>)（直接本文：ジメチルシラノールとヒアルロン酸のエステル）／[Name / description](<https://cosmileeurope.eu/inci/detail/14809/sodium-hyaluronate/>)（直接本文：区別するヒアルロン酸のナトリウム塩） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ビート根エキス | 部位 (S1→S1) | ビートの根から得るエキス | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/1635/beta-vulgaris-root-extract/>)（既取得の本文：Beta vulgaris の根の抽出物） | 現行で支持 |  |
| ビート根エキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/1635/beta-vulgaris-root-extract/>)（既取得の本文：肌をすこやかに保つ用途） | 現行で支持 |  |
| ビート根エキス | 限定 (S3→S3) | 植物抽出物の説明であり別規格の色素用途とは区別 | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/1635/beta-vulgaris-root-extract/>)（既取得の本文：Beta vulgaris の根の抽出物）／[PDF1ページ BEET RED／DEFINITION](<https://www.fao.org/fileadmin/user_upload/jecfa_additives/docs/Monograph1/Additive-052.pdf#page=1>)（直接本文：食品用の色素ビートレッドの原料規格。ビート根由来だが別規格） | 追加出典で支持 | ベタインの含有量や作用の説明に転用しない。 |
| ヒオウギエキス | 分類 (S1→S1) | ヒオウギはアヤメ科 | [植物名・学名・科名](<https://www.pharm.kumamoto-u.ac.jp/yakusodb/detail/003548.php>)（直接本文：ヒオウギはアヤメ科の植物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヒオウギエキス | 由来 (S1→S1) | ヒオウギ抽出液の配合例 | [ME アルティメイトe 2：ヒオウギエキスGLの保湿成分説明](<https://www.ipsa.co.jp/products/skincare/emulsion/43373.html>)（直接本文：ヒオウギエキスとグリセリンの組合せを保湿成分とする同ブランドの処方例） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヒオウギエキス | 作用対象 (U1,S2→U1,S2) | グリセリンとの組み合わせで保湿目的に配合 | [ME アルティメイトe 2：ヒオウギエキスGLの保湿成分説明](<https://www.ipsa.co.jp/products/skincare/emulsion/43373.html>)（直接本文：ヒオウギエキスとグリセリンの組合せを保湿成分とする同ブランドの処方例） | 追加出典で支持 | 混合物の目的を単独成分の作用としない。本文を直接読める同シリーズの例を追加。 |
| ヒキオコシエキス(1) | 部位 (S1→S1) | 医薬部外品の規格ではヒキオコシまたはクロバナヒキオコシの地上部 | [PDF2140ページ：ヒキオコシエキス(1) 本質](<https://www.pmda.go.jp/files/000240227.pdf#page=2140>)（既取得の本文：指定された二種のヒキオコシの地上部の抽出物） | 範囲を限定 | 医薬部外品規格の範囲を明示。 |
| ヒキオコシエキス(1) | 規格 (S2→S2) | (1)は定義された抽出物原料の区別 | [PDF2140ページ：ヒキオコシエキス(1) 本質](<https://www.pmda.go.jp/files/000240227.pdf#page=2140>)（既取得の本文：指定された二種のヒキオコシの地上部の抽出物） | 現行で支持 |  |
| ヒキオコシエキス(1) | 作用対象 (U1,S3→U1,S3) | グリセリンとの一組として肌の保湿目的に配合 | [「ハリ保湿」脚注：ヒキオコシエキス(1)、グリセリン](<https://www.shiseido.co.jp/sw/onlinestore/servicegarden/beautytopics/20260512/article01.html>)（既取得の本文：原料規格番号を明記した製品の保湿成分の組合せ） | 範囲を限定 | 規格番号を確認した処方に限定し、単独の作用を断定しない。 |
| ビサボロール | 由来 (S1→S1) | カモミール精油に含まれる成分 | [原料の由来と同一成分](<https://www.cir-safety.org/sites/default/files/chamom062016rep.pdf#page=4>)（直接本文：カモミールの精油などにビサボロールが含まれる） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ビサボロール | 作用対象 (U1,S2→U1,S2) | 化粧品の整肌目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/1814/bisabolol/>)（既取得の本文：化粧品の整肌目的） | 現行で支持 |  |
| ビサボロール | 作用対象 (U1,S2→U1,S2) | 化粧品の着香目的 | [FRAGRANCE](<https://cosmileeurope.eu/inci/detail/1814/bisabolol/>)（既取得の本文：化粧品の着香目的） | 範囲を限定 | 与えられた規格については限定条件未確認。用途があると説明する。 |
| ビサボロール | 規格 (S3→S3) | 植物の精油の混合物と、その中の独立成分を区別 | [原料の由来と同一成分](<https://www.cir-safety.org/sites/default/files/chamom062016rep.pdf#page=4>)（直接本文：カモミールの精油などにビサボロールが含まれる） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ビスポリエチレングリコール-18メチルエーテルジメチルシラン | 性状 (S1→S1) | メーカー例の水分散型シリコーンワックス | [DOWSIL 2501：INCI／Product overview／Applications](<https://www.dow.com/en-us/pdp.dowsil-2501-cosmetic-wax.02364352z.html>)（既取得の本文：同一INCIワックスは水に分散する。肌の保湿向け、「detackification」はべたつく材料を含む処方） | 範囲を限定 | 同一原料の例に限定。 |
| ビスポリエチレングリコール-18メチルエーテルジメチルシラン | 作用対象 (U1,S2→U1,S2) | 肌のうるおいを保つ用途 | [DOWSIL 2501：INCI／Product overview／Applications](<https://www.dow.com/en-us/pdp.dowsil-2501-cosmetic-wax.02364352z.html>)（既取得の本文：同一INCIワックスは水に分散する。肌の保湿向け、「detackification」はべたつく材料を含む処方） | 範囲を限定 | 水を引き寄せる機構を独立の証拠なく断定しない。 |
| ビスポリエチレングリコール-18メチルエーテルジメチルシラン | 用途 (U1,S2→U1,S2) | べたつく原料を含む製品の感触を整える用途 | [DOWSIL 2501：INCI／Product overview／Applications](<https://www.dow.com/en-us/pdp.dowsil-2501-cosmetic-wax.02364352z.html>)（既取得の本文：同一INCIワックスは水に分散する。肌の保湿向け、「detackification」はべたつく材料を含む処方） | 範囲を限定 | 肌そのものの皮脂やべたつきの抑制とは別。 |
| ビターオレンジ花油 | 部位 (S1→S1) | ビターオレンジの花から採る精油 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/3406/citrus-aurantium-amara-flower-oil/>)（既取得の本文：Citrus aurantium amaraの花から得る精油） | 現行で支持 |  |
| ビターオレンジ花油 | 分類 (S1→S1) | 花の精油はネロリとしても知られる | [Citrus × aurantium／common and pharmaceutical names](<https://mpns.science.kew.org/mpns-portal/plantDetail?dbs=wcsCmp&plantId=2723957>)（直接本文：ビターオレンジの花油名称ネロリ）／[Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/3406/citrus-aurantium-amara-flower-oil/>)（既取得の本文：Citrus aurantium amaraの花から得る精油） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ビターオレンジ花油 | 作用対象 (U1,S2→U1,S2) | 製品に香りをつける目的 | [FRAGRANCE](<https://cosmileeurope.eu/inci/detail/3406/citrus-aurantium-amara-flower-oil/>)（既取得の本文：製品に香りをつける目的） | 現行で支持 |  |
| ビターオレンジ花油 | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/3406/citrus-aurantium-amara-flower-oil/>)（既取得の本文：肌をすこやかに保つ目的） | 現行で支持 |  |
| ビターオレンジ葉/枝油 | 部位 (S1→S1) | ビターオレンジの葉・枝の油 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/3411/citrus-aurantium-amara-leaf-twig-oil/>)（既取得の本文：葉・枝から得る精油） | 現行で支持 |  |
| ビターオレンジ葉/枝油 | 分類 (S2→S2) | 当該部位の油の通称プチグレン | [Citrus × aurantium／ISO の原料と通称](<https://mpns.science.kew.org/mpns-portal/drugDetail?drugName=bitter+orange+petitgrain>)（直接本文：ビターオレンジの葉や小枝のプチグレン油） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ビターオレンジ葉/枝油 | 作用対象 (U1,S2→U1,S2) | 製品に香りをつける配合目的 | [FRAGRANCE](<https://cosmileeurope.eu/inci/detail/3411/citrus-aurantium-amara-leaf-twig-oil/>)（既取得の本文：製品に香りをつける配合目的） | 現行で支持 |  |
| ビターオレンジ葉/枝油 | 部位 (S3→S3) | ネロリに使う部位は花であり葉・枝油とは別 | [Citrus × aurantium／ISO の原料と通称](<https://mpns.science.kew.org/mpns-portal/drugDetail?drugName=bitter+orange+petitgrain>)（直接本文：ビターオレンジの葉や小枝のプチグレン油）／[Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/3406/citrus-aurantium-amara-flower-oil/>)（直接本文：同じビターオレンジの花から得る別の精油） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ビタミンB12(シアノコバラミン) | 分類 (S1,N1,N2→S1,N1,N2) | シアノコバラミンは複数あるビタミンB12形態の一つ | [Introduction](<https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/>)（直接本文：ビタミンB12類はミネラルのコバルトを含み、シアノコバラミンはその形の一つ） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ビタミンB12(シアノコバラミン) | 構造 (S1→S1) | コバルトを含む | [Introduction](<https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/>)（直接本文：ビタミンB12類はミネラルのコバルトを含み、シアノコバラミンはその形の一つ） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ビタミンB12(シアノコバラミン) | 作用対象 (U1,S2→U1,S2) | 外用の化粧品で肌をすこやかに保つ用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/3997/cyanocobalamin/>)（既取得の本文：外用の化粧品で肌をすこやかに保つ用途） | 現行で支持 |  |
| ビタミンB12(シアノコバラミン) | 限定 (S3→S3) | 摂取時の栄養作用と外用を区別 | [Introduction](<https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/>)（直接本文：ビタミンB12類はミネラルのコバルトを含み、シアノコバラミンはその形の一つ） | 記録上の注意 | 栄養効果を化粧品の効果に流用しない。 |
| ヒドロキシエチルウレア | 構造 (S1→S1) | 尿素のヒドロキシエチル誘導体 | [同一英名／由来および定義／分子構造式](<https://kcia.or.kr/cid/search/ingd_view.php?no=4658>)（直接本文：尿素の窒素にヒドロキシエチル部分が結合する構造）／[Name / description／HUMECTANT](<https://cosmileeurope.eu/inci/detail/7106/hydroxyethyl-urea/>)（既取得の本文：2-(Hydroxyethyl)urea。製品の保水機能） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヒドロキシエチルウレア | 作用対象 (U1,S2→U1,S2) | 化粧品自体の保水 | [Name / description／HUMECTANT](<https://cosmileeurope.eu/inci/detail/7106/hydroxyethyl-urea/>)（既取得の本文：2-(Hydroxyethyl)urea。製品の保水機能） | 現行で支持 |  |
| ヒドロキシエチルウレア | 用途 (U1,S3→U1,S3) | 肌のうるおいを保つメーカー原料の例 | [Hydrovance TDS／原料名・Moisturization](<https://cms.safic-alcan.com/app/uploads/2026/01/tds_HYDROVANCE_TDS_2021_EN-59900.pdf#page=1>)（既取得の本文：同一原料を肌のうるおいを保つ製剤に使用） | 現行で支持 |  |
| ヒドロキシエチルウレア | 規格 (S4→S4) | 尿素そのものと異なる分子 | [同一英名／由来および定義／分子構造式](<https://kcia.or.kr/cid/search/ingd_view.php?no=4658>)（直接本文：尿素の窒素にヒドロキシエチル部分が結合する構造） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヒドロキシエチルセルロース | 構造 (S1→S1) | ヒドロキシエチル基を結合したセルロース高分子 | [Definition／Solubility](<https://www.mhlw.go.jp/content/11120000/000597173.pdf#page=69>)（直接本文：セルロースのヒドロキシエチルエーテルで水に溶ける） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヒドロキシエチルセルロース | 性状 (S1→S1) | 水に溶ける高分子 | [Definition／Solubility](<https://www.mhlw.go.jp/content/11120000/000597173.pdf#page=69>)（直接本文：セルロースのヒドロキシエチルエーテルで水に溶ける） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヒドロキシエチルセルロース | 作用対象 (U1,S2→U1,S2) | 製品にとろみをつける用途 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/7114/hydroxyethylcellulose/>)（既取得の本文：製品にとろみをつける用途） | 範囲を限定 | 塗り広げやすさは処方に依存するため、増粘機能を記す。 |
| ヒドロキシエチルセルロース | 作用対象 (U1,S3→U1,S3) | 塗布面で薄い膜を作る用途 | [FILM FORMING](<https://cosmileeurope.eu/inci/detail/7114/hydroxyethylcellulose/>)（既取得の本文：塗布面で薄い膜を作る用途） | 現行で支持 |  |
| ヒドロキシステアリン酸コレステリル | 規格 (S1→S1) | 国内医薬部外品ではヒドロキシステアリン酸とコレステロールのエステル | [PDF2177ページ 同一名医薬部外品規格](<https://www.pmda.go.jp/files/000240227.pdf#page=2177>)（既取得の本文：ヒドロキシステアリン酸とコレステロールのエステル） | 範囲を限定 | 医薬部外品の規格をスコープに明記。 |
| ヒドロキシステアリン酸コレステリル | 作用対象 (U1,S2→U1,S2) | 粉体表面の処理に使う油剤の候補 | [粉体に油剤を付ける段落：同一原料の候補](<https://patents.google.com/patent/JP7907037B2/ja>)（直接本文：粉体を覆う油剤候補に同一名がある） | 追加出典で支持 | 特許の候補一覧と成分単独の実測結果を区別。見出しに候補と表示。 |
| ヒドロキシプロピルグアーガム | 部位 (S1→S1) | グアーガムは種子の胚乳から得る多糖類 | [Summary／Description: Guar gum](<https://www.fao.org/fileadmin/templates/agns/pdf/jecfa/cta/69/Guar_gum.pdf#page=1>)（直接本文：グアー種子の胚乳由来の多糖類） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヒドロキシプロピルグアーガム | 構造 (S1→S1) | ヒドロキシプロピル基を付けたグアーガム | [PDF24ページ Hydroxypropyl Guar](<https://www.cir-safety.org/sites/default/files/Galact032012FR.pdf#page=24>)（直接本文：同一成分はグアーガムのプロピレングリコールエーテル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヒドロキシプロピルグアーガム | 作用対象 (U1,S2→U1,S2) | 製品の粘度を調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/7166/hydroxypropyl-guar/>)（既取得の本文：製品の粘度を調整） | 現行で支持 |  |
| ヒドロキシプロピルグアーガム | 作用対象 (U1,S2→U1,S2) | 乳化製品の分離を抑える用途 | [EMULSION STABILISING](<https://cosmileeurope.eu/inci/detail/7166/hydroxypropyl-guar/>)（既取得の本文：乳化製品の分離を抑える用途） | 現行で支持 |  |
| ヒドロキシプロピルセルロース | 構造 (S1→S1) | セルロースにヒドロキシプロピル基が結合 | [Chemical name／Requirements definition](<https://digicollections.net/phint/en/d/Jb/6.1.190.html>)（直接本文：セルロースのヒドロキシプロピルエーテル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヒドロキシプロピルセルロース | 作用対象 (U1,S2→U1,S2) | 化粧品の粘度を調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/7182/hydroxypropylcellulose/>)（既取得の本文：化粧品の粘度を調整） | 現行で支持 |  |
| ヒドロキシプロピルセルロース | 作用対象 (U1,S2→U1,S2) | 肌や髪等に薄い膜を作る | [FILM FORMING](<https://cosmileeurope.eu/inci/detail/7182/hydroxypropylcellulose/>)（既取得の本文：肌や髪等に薄い膜を作る） | 範囲を限定 | 溶媒の種類や蒸発を特定できないため、皮膜を作る一般用途のみ。 |
| ヒドロキシプロピルデンプン | 構造 (S1→S1) | デンプンにヒドロキシプロピル基を付けたもの | [§3.2.8 Hydroxypropyl starch／Definition](<https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2017.4911>)（直接本文：デンプンに2-ヒドロキシプロピルエーテル基を付けた加工でんぷん） | 追加出典で支持 | 食品当局の資料は構造のみの根拠。 |
| ヒドロキシプロピルデンプン | 作用対象 (U1,S2→U1,S2) | 製品の粘度を調整する用途 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/7176/hydroxypropyl-starch/>)（既取得の本文：製品の粘度を調整する用途） | 範囲を限定 | 特定の使い心地や性能を一律に断定しない。 |
| ヒドロキシプロピルデンプンリン酸 | 由来 (S1→S1) | とうもろこしのでんぷんを使うメーカーの原料例 | [ST325 の説明／INCI／water dispersible・stabilizer](<https://www.roquette.com/jp/view/content/35778/full/1/35506>)（既取得の本文：同一INCIのもちとうもろこし由来の原料例。水を含むゲルや乳化製品で増粘、懸濁・安定化） | 範囲を限定 | 出発原料が全製品で同一とはしない。 |
| ヒドロキシプロピルデンプンリン酸 | 作用対象 (U1,S2→U1,S2) | 原料例はゲル・乳液などの水性部の増粘用途 | [ST325 の説明／INCI／water dispersible・stabilizer](<https://www.roquette.com/jp/view/content/35778/full/1/35506>)（既取得の本文：同一INCIのもちとうもろこし由来の原料例。水を含むゲルや乳化製品で増粘、懸濁・安定化） | 範囲を限定 | 同一原料例に限定。 |
| ヒドロキシプロピルデンプンリン酸 | 用途 (U1,S2→U1,S2) | 製品に混ぜた材料の沈降・分離を抑えるための原料例 | [ST325 の説明／INCI／water dispersible・stabilizer](<https://www.roquette.com/jp/view/content/35778/full/1/35506>)（既取得の本文：同一INCIのもちとうもろこし由来の原料例。水を含むゲルや乳化製品で増粘、懸濁・安定化） | 現行で支持 |  |
| ヒドロキシプロピルメチルセルロース | 構造 (S1→S1) | セルロースにメチル基・ヒドロキシプロピル基が結合 | [Hypromellose／DEFINITION](<https://doi.usp.org/USPNF/USPNF_M39215_04_01.html>)（直接本文：セルロースのメチルとヒドロキシプロピルの混合エーテル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヒドロキシプロピルメチルセルロース | 作用対象 (U1,S2→U1,S2) | 製品の粘度調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/7169/hydroxypropyl-methylcellulose/>)（既取得の本文：製品の粘度調整） | 現行で支持 |  |
| ヒドロキシプロピルメチルセルロース | 作用対象 (U1,S2→U1,S2) | 塗布面の皮膜形成 | [FILM FORMING](<https://cosmileeurope.eu/inci/detail/7169/hydroxypropyl-methylcellulose/>)（既取得の本文：塗布面の皮膜形成） | 現行で支持 |  |
| ヒドロキシプロリン | 構造 (S1→S1) | アミノ酸のプロリンに水酸基を付けた構造 | [ChEBI:24741 Definition／Parents](<https://www.ebi.ac.uk/chebi/CHEBI:24741>)（直接本文：水酸基を置換基にもつプロリンの誘導体） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヒドロキシプロリン | 作用対象 (U1,S2→U1,S2) | 肌をすこやかにする用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/7143/hydroxyproline/>)（既取得の本文：肌をすこやかにする用途） | 現行で支持 |  |
| ヒドロキシプロリン | 作用対象 (U1,S2→U1,S2) | 髪の感触を整える用途 | [HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/7143/hydroxyproline/>)（既取得の本文：髪の感触を整える用途） | 現行で支持 |  |
| ヒドロキシメトキシベンゾフェノンスルホン酸3水塩 | 規格 (S1→S1) | 医薬部外品規格では水分子を三つ含むベンゾフェノン系成分 | [PDF2191ページ ヒドロキシメトキシベンゾフェノンスルホン酸（三水塩）](<https://www.pmda.go.jp/files/000240227.pdf#page=2191>)（既取得の本文：同一医薬部外品規格の化学式が3水分子を含む） | 範囲を限定 | 規格上の定義であり用途資料とは分ける。 |
| ヒドロキシメトキシベンゾフェノンスルホン酸3水塩 | 作用対象 (U1,S1,S2→U1,S2) | ベンゾフェノン-4一般名における製品への紫外線影響を抑える・光安定化 | [BENZOPHENONE-4／UV ABSORBER／LIGHT STABILIZER](<https://cosmileeurope.eu/inci/detail/1578/benzophenone-4/>)（既取得の本文：一般表示名の製品へのUV吸収と光安定化。水和状態指定なし） | 範囲を限定 | 三水塩での用途を直接裏付ける資料ではないため見出しにも一般名を表示。 |
| ヒドロキシメトキシベンゾフェノンスルホン酸3水塩 | 限定 (S2→S3) | 三水塩そのものの化粧品用途の直接確認は保留 | [PDF2191ページ ヒドロキシメトキシベンゾフェノンスルホン酸（三水塩）](<https://www.pmda.go.jp/files/000240227.pdf#page=2191>)（既取得の本文：同一医薬部外品規格の化学式が3水分子を含む）／[BENZOPHENONE-4／UV ABSORBER／LIGHT STABILIZER](<https://cosmileeurope.eu/inci/detail/1578/benzophenone-4/>)（既取得の本文：一般表示名の製品へのUV吸収と光安定化。水和状態指定なし） | 判断保留 | 規格の定義と一般INCIの用途のみでは特定規格の直接確認にならない。 |
| ヒドロキシメトキシベンゾフェノンスルホン酸3水塩 | 構造 (S2→S3) | ナトリウム塩の規格と区別 | [PDF2191ページ ヒドロキシメトキシベンゾフェノンスルホン酸（三水塩）](<https://www.pmda.go.jp/files/000240227.pdf#page=2191>)（既取得の本文：同一医薬部外品規格の化学式が3水分子を含む）／[PDF2192ページ ナトリウム塩規格](<https://www.pmda.go.jp/files/000240227.pdf#page=2192>)（既取得の本文：同関連化合物のナトリウム塩は別規格で化学式も異なる） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヒドロキシメトキシベンゾフェノンスルホン酸ナトリウム | 構造 (S1→S1) | スルホン酸のNa塩であるベンゾフェノン系成分 | [Name / description: Benzophenone-5, Sulisobenzone Sodium Salt](<https://cosmileeurope.eu/inci/detail/1579/benzophenone-5/>)（既取得の本文：当該物質はヒドロキシメトキシベンゾフェノンスルホン酸のナトリウム塩） | 範囲を限定 | 塩であることから溶解性を推定しない。 |
| ヒドロキシメトキシベンゾフェノンスルホン酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 紫外線を吸収して製品を守る用途 | [UV ABSORBER](<https://cosmileeurope.eu/inci/detail/1579/benzophenone-5/>)（既取得の本文：紫外線を吸収して製品を守る用途） | 範囲を限定 | 肌の紫外線防御の用途とは区別。 |
| ヒドロキシメトキシベンゾフェノンスルホン酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 製品そのものが光で変化しにくくなるための用途 | [LIGHT STABILIZER](<https://cosmileeurope.eu/inci/detail/1579/benzophenone-5/>)（既取得の本文：製品そのものが光で変化しにくくなるための用途） | 現行で支持 |  |
| ヒバマタエキス | 由来 (S1→S1) | 海藻ヒバマタに由来する抽出物 | [Name of plant／Type of preparation](<https://cosmileeurope.eu/inci/detail/5727/fucus-vesiculosus-extract/>)（既取得の本文：Fucus vesiculosus の海藻のエキス） | 現行で支持 |  |
| ヒバマタエキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに整える目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/5727/fucus-vesiculosus-extract/>)（既取得の本文：肌をすこやかに整える目的） | 現行で支持 |  |
| ヒバマタエキス | 作用対象 (U1,S2→U1,S2) | 肌をなめらかに保つ用途 | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/5727/fucus-vesiculosus-extract/>)（既取得の本文：肌をなめらかに保つ用途） | 現行で支持 |  |
| ヒバマタエキス | 限定 (S3→S3) | ここで対象は当該海藻から得た抽出物のみ | [Name of plant／Type of preparation](<https://cosmileeurope.eu/inci/detail/5727/fucus-vesiculosus-extract/>)（既取得の本文：Fucus vesiculosus の海藻のエキス） | 記録上の注意 | 他種を含む混合品へ一律適用しない。 |
| ピバリン酸イソデシル | 規格 (S1→S1) | ピバリン酸とイソデシルアルコールのエステル油 | [PDF2223ページ ピバリン酸イソデシル 本質](<https://www.mhlw.go.jp/content/001455270.pdf#page=2223>)（既取得の本文：国内医薬部外品規格はピバリン酸とイソデシルアルコールのエステル） | 範囲を限定 | 医薬部外品の原料規格の範囲を明記。 |
| ピバリン酸イソデシル | 作用対象 (U1,S2→U1,S2) | 製品の感触を軽くする原料の例 | [ネオライト100P／表示名称・INCI／特長](<https://fuji-kasei-database.com/materials/00347/>)（既取得の本文：ネオペンタン酸イソデシルの原料例では軽い使用感と顔料を分散する特性） | 範囲を限定 | メーカー例であることを見出しに明記。 |
| ピバリン酸イソデシル | 用途 (U1,S2→U1,S2) | 化粧品中で色粉を分散させる原料の例 | [ネオライト100P／表示名称・INCI／特長](<https://fuji-kasei-database.com/materials/00347/>)（既取得の本文：ネオペンタン酸イソデシルの原料例では軽い使用感と顔料を分散する特性） | 現行で支持 |  |
| ビブリオアルギノリチクス培養液 | 由来 (S1→S1) | 微生物名を含む液状の原料の表示 | [製品本文／保湿成分／全成分表示](<https://www.zenyaku.co.jp/product/detail/geleerich_lueur_em.html>)（既取得の本文：同一化粧品成分名を液状保湿原料の一つとして示す） | 現行で支持 |  |
| ビブリオアルギノリチクス培養液 | 作用対象 (U1,S2→U1,S2) | メーカーの美容乳液で保湿成分の例 | [製品本文／保湿成分／全成分表示](<https://www.zenyaku.co.jp/product/detail/geleerich_lueur_em.html>)（既取得の本文：同一化粧品成分名を液状保湿原料の一つとして示す） | 範囲を限定 | 複数保湿成分を含む処方であり、この原料単独の効果を断定しない。 |
| ビブリオアルギノリチクス培養液 | 限定 (S3→S3) | 名称から生菌を含むと判断できない | なし | 記録上の注意 | 当該表示だけから生菌の有無・製造条件を推定しない。 |
| ヒマシ油 | 部位 (S1→S1) | ヒマシの種子から得られる植物油 | [CASTOR OIL／DEFINITION](<https://www.fao.org/fileadmin/user_upload/jecfa_additives/docs/Monograph1/Additive-120.pdf#page=1>)（直接本文：トウゴマの種子由来の油で、主成分はリシノレイン酸トリグリセリド） | 追加出典で支持 | 種子の部位に絞り、すべての製法を搾油と断定しない。 |
| ヒマシ油 | 構造 (S2→S2) | リシノレイン酸に由来する油分を多く含む | [CASTOR OIL／DEFINITION](<https://www.fao.org/fileadmin/user_upload/jecfa_additives/docs/Monograph1/Additive-120.pdf#page=1>)（直接本文：トウゴマの種子由来の油で、主成分はリシノレイン酸トリグリセリド） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヒマシ油 | 作用対象 (U1,S2→U1,S2) | 化粧品で肌をすこやかに保つ機能 | [Used plant parts／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/13770/ricinus-communis-seed-oil/>)（既取得の本文：種子から得られる油の整肌用途） | 現行で支持 |  |
| ヒマシ油脂肪酸 | 由来 (S1→S1) | ヒマシ油に由来する脂肪酸の系列 | [CASTOR OIL：DEFINITION](<https://www.fao.org/fileadmin/user_upload/jecfa_additives/docs/Monograph1/Additive-120.pdf#page=1>)（直接本文：元の油に含まれる脂肪酸（主にリシノレイン酸）） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヒマシ油脂肪酸 | 作用対象 (U1,S2→U1,S2) | ナトリウム塩の洗浄用途 | [SODIUM CASTORATE／SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/14668/sodium-castorate/>)（既取得の本文：ヒマシ脂肪酸Naの洗浄機能） | 現行で支持 |  |
| ヒマシ油脂肪酸 | 用途 (U1,S2→U1,S2) | カリウム塩の洗浄用途 | [POTASSIUM CASTORATE／SURFACTANT - NETTOYANT](<https://cosmileeurope.eu/fr/inci/ingredient/12637/potassium-castorate/>)（既取得の本文：カリウム塩の洗浄機能） | 範囲を限定 | 油の水分散機構を断定せず明示された洗浄用途。 |
| ヒマシ油脂肪酸 | 規格 (S3→S3) | 元の脂肪酸とNa塩・K塩は区別 | [CASTOR OIL：DEFINITION](<https://www.fao.org/fileadmin/user_upload/jecfa_additives/docs/Monograph1/Additive-120.pdf#page=1>)（直接本文：元の油に含まれる脂肪酸（主にリシノレイン酸））／[SODIUM CASTORATE／SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/14668/sodium-castorate/>)（既取得の本文：ヒマシ脂肪酸Naの洗浄機能）／[POTASSIUM CASTORATE／SURFACTANT - NETTOYANT](<https://cosmileeurope.eu/fr/inci/ingredient/12637/potassium-castorate/>)（既取得の本文：カリウム塩の洗浄機能） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヒメフウロエキス | 分類 (S1→S1) | ヒメフウロはフウロソウ科 | [プリンセスケア：原材料名／製品特徴／基本情報](<https://www.ichimaru.co.jp/cosmetics/257>)（既取得の本文：Geranium robertianum、フウロソウ科のエキス。同一表示名） | 現行で支持 |  |
| ヒメフウロエキス | 由来 (S1→S1) | ヒメフウロから得る抽出物 | [プリンセスケア：原材料名／製品特徴／基本情報](<https://www.ichimaru.co.jp/cosmetics/257>)（既取得の本文：Geranium robertianum、フウロソウ科のエキス。同一表示名） | 現行で支持 |  |
| ヒメフウロエキス | 作用対象 (U1,S2→U1,S2) | メーカー処方の整肌目的 | [全成分一覧の配合目的欄](<https://www.marksandweb.com/products/bbmr001>)（直接本文：当該メーカーがヒメフウロエキスを「肌を整える」と記載） | 追加出典で支持 | 原料メーカーの幅広い宣伝文句でなく製品の具体的配合目的。 |
| ヒメフウロエキス | 規格 (S3→S3) | 別植物のニオイテンジクアオイ精油の用途とは異なる | [プリンセスケア：原材料名／製品特徴／基本情報](<https://www.ichimaru.co.jp/cosmetics/257>)（既取得の本文：Geranium robertianum、フウロソウ科のエキス。同一表示名）／[Name of plant／FRAGRANCE](<https://cosmileeurope.eu/inci/detail/18151/pelargonium-graveolens-oil/>)（直接本文：別種ニオイテンジクアオイに由来する精油の着香用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヒラマメ種子エキス | 分類 (S1→S1) | ヒラマメはレンズ豆とも呼ばれる | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/8217/lens-esculenta-seed-extract/>)（既取得の本文：ヒラマメ・Lentilの種子の溶媒抽出物） | 現行で支持 |  |
| ヒラマメ種子エキス | 部位 (S1→S1) | 使用部位は種子 | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/8217/lens-esculenta-seed-extract/>)（既取得の本文：ヒラマメ・Lentilの種子の溶媒抽出物） | 現行で支持 |  |
| ヒラマメ種子エキス | 作用対象 (U1,S2→U1,S2) | 肌を保護する化粧品用途 | [SKIN PROTECTING](<https://cosmileeurope.eu/inci/detail/8217/lens-esculenta-seed-extract/>)（既取得の本文：肌を保護する化粧品用途） | 現行で支持 |  |
| ビルベリー果実エキス | 分類 (S1→S1) | ビルベリーはブルーベリーの仲間の呼称 | [Name of plant／Used plant parts](<https://cosmileeurope.eu/inci/detail/16782/vaccinium-myrtillus-fruit-extract/>)（既取得の本文：Bilberry／European blueberry、使用は果実） | 現行で支持 |  |
| ビルベリー果実エキス | 部位 (S1→S1) | 果実から得るエキス | [Name of plant／Used plant parts](<https://cosmileeurope.eu/inci/detail/16782/vaccinium-myrtillus-fruit-extract/>)（既取得の本文：Bilberry／European blueberry、使用は果実） | 現行で支持 |  |
| ビルベリー果実エキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/16782/vaccinium-myrtillus-fruit-extract/>)（既取得の本文：肌をすこやかに保つ目的） | 現行で支持 |  |
| ビルベリー果実エキス | 限定 (S3→S3) | 同種の葉エキスとは部位が異なる | [Name of plant／Used plant parts](<https://cosmileeurope.eu/inci/detail/16782/vaccinium-myrtillus-fruit-extract/>)（既取得の本文：Bilberry／European blueberry、使用は果実）／[Same species／Used plant parts](<https://cosmileeurope.eu/inci/detail/16786/vaccinium-myrtillus-leaf-extract/>)（直接本文：同種の葉は別の部位） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ビルベリー葉エキス | 部位 (S1→S1) | ビルベリーの葉のエキス | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/16786/vaccinium-myrtillus-leaf-extract/>)（既取得の本文：ビルベリーの葉の抽出物） | 現行で支持 |  |
| ビルベリー葉エキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/16786/vaccinium-myrtillus-leaf-extract/>)（既取得の本文：肌をすこやかに保つ目的） | 現行で支持 |  |
| ビルベリー葉エキス | 作用対象 (U1,S2→U1,S2) | 肌を引き締める目的 | [ADSTRINGENT](<https://cosmileeurope.eu/inci/detail/16786/vaccinium-myrtillus-leaf-extract/>)（既取得の本文：肌を引き締める目的） | 現行で支持 |  |
| ビルベリー葉エキス | 限定 (S3→S3) | 果実エキスとは使う部位が異なる | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/16786/vaccinium-myrtillus-leaf-extract/>)（既取得の本文：ビルベリーの葉の抽出物）／[Used plant parts](<https://cosmileeurope.eu/inci/detail/16782/vaccinium-myrtillus-fruit-extract/>)（直接本文：同種の果実を使った別のINCI） | 追加出典で支持 | 抽出物中の化学成分差を比較データなしに断定しない。 |
| ピログルタミン酸イソステアリン酸ポリオキシエチレン水添ヒマシ油 | 構造 (S1→S1) | 水添ヒマシ油にPEG鎖・イソステアリン酸・PCAを組み合わせる | [CPI-40 の製品情報：組成／INCI／外原規／用途](<https://www.nihon-emulsion.co.jp/products/detail/PYROTER%20CPI-40>)（既取得の本文：PCAイソステアリン酸PEG-40水添ヒマシ油、可溶化を目的とする）／[CPI-60 の製品情報：組成／INCI／同一外原規](<https://www.nihon-emulsion.co.jp/products/detail/PYROTER%20CPI-60>)（既取得の本文：PEG-60の別規格の同じ外原規名、可溶化剤） | 現行で支持 |  |
| ピログルタミン酸イソステアリン酸ポリオキシエチレン水添ヒマシ油 | 作用対象 (U1,S2→U1,S2) | メーカー例の水性処方で油分の可溶化 | [CPI-40 の製品情報：組成／INCI／外原規／用途](<https://www.nihon-emulsion.co.jp/products/detail/PYROTER%20CPI-40>)（既取得の本文：PCAイソステアリン酸PEG-40水添ヒマシ油、可溶化を目的とする）／[CPI-60 の製品情報：組成／INCI／同一外原規](<https://www.nihon-emulsion.co.jp/products/detail/PYROTER%20CPI-60>)（既取得の本文：PEG-60の別規格の同じ外原規名、可溶化剤） | 範囲を限定 | 調製条件や可溶化できる量を一律に推測しない。 |
| ピログルタミン酸イソステアリン酸ポリオキシエチレン水添ヒマシ油 | 注記 (N1→N1) | 登録製品の表示例はPEG-40 | [CPI-40 の製品情報：組成／INCI／外原規／用途](<https://www.nihon-emulsion.co.jp/products/detail/PYROTER%20CPI-40>)（既取得の本文：PCAイソステアリン酸PEG-40水添ヒマシ油、可溶化を目的とする） | 記録上の注意 | 登録製品の表示値と全規格の名称は同一視しない。 |
| ピログルタミン酸イソステアリン酸ポリオキシエチレン水添ヒマシ油 | 規格 (N2→N2) | 同一外原規分類でもPEG-40とPEG-60は別表示 | [CPI-40 の製品情報：組成／INCI／外原規／用途](<https://www.nihon-emulsion.co.jp/products/detail/PYROTER%20CPI-40>)（既取得の本文：PCAイソステアリン酸PEG-40水添ヒマシ油、可溶化を目的とする）／[CPI-60 の製品情報：組成／INCI／同一外原規](<https://www.nihon-emulsion.co.jp/products/detail/PYROTER%20CPI-60>)（既取得の本文：PEG-60の別規格の同じ外原規名、可溶化剤） | 現行で支持 |  |
| ピロリドンカルボン酸 | 定義 (S1→S1) | PCAとピログルタミン酸は当該有機酸の名称 | [Name / description](<https://cosmileeurope.eu/inci/detail/10309/pca/>)（既取得の本文：PCA／Pyrrolidone Carboxylic Acid／Pyroglutamic Acid の対応） | 範囲を限定 | 保湿用途からあらゆる条件での親水性を断定しない。 |
| ピロリドンカルボン酸 | 作用対象 (U1,S2→U1,S2) | 肌へうるおいを保つ用途 | [MOISTURISING](<https://cosmileeurope.eu/inci/detail/10309/pca/>)（既取得の本文：肌へうるおいを保つ用途） | 現行で支持 |  |
| ピロリドンカルボン酸 | 作用対象 (U1,S2→U1,S2) | 製品自体の水分を保つ用途 | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/10309/pca/>)（既取得の本文：製品自体の水分を保つ用途） | 範囲を限定 | 肌と製品を区別して両方を記載。 |
| ピロロキノリンジオントリカルボン酸二ナトリウム | 構造 (S1→S1) | PQQの二ナトリウム塩 | [Definition／PQQ](<https://doi.usp.org/USPNF/USPNF_M10495_03_01.html>)（直接本文：当該化合物はピロロキノリンキノン二ナトリウム塩） | 追加出典で支持 | 食品用途は化粧品に外挿しない。 |
| ピロロキノリンジオントリカルボン酸二ナトリウム | 作用対象 (U1,S2→U1,S2) | メーカーの外用処方例で肌を保湿する目的 | [PQQ配合の成分注記と全成分](<https://episteme-net.com/products/detail/stemscience_oil>)（既取得の本文：同一成分名を整肌保湿成分と記す外用オイル） | 範囲を限定 | 製品の配合例に見出しも限定。 |
| ピロロキノリンジオントリカルボン酸二ナトリウム | 用途 (U1,S2→U1,S2) | メーカー処方で整肌目的 | [PQQ配合の成分注記と全成分](<https://episteme-net.com/products/detail/stemscience_oil>)（既取得の本文：同一成分名を整肌保湿成分と記す外用オイル） | 現行で支持 |  |
| ピロ亜硫酸ナトリウム | 構造 (S1→S1) | メタ重亜硫酸ナトリウムの無機塩 | [SODIUM METABISULFITE／Chemical names／Formula](<https://www.fao.org/fileadmin/user_upload/jecfa_additives/docs/Monograph1/Additive-414.pdf#page=1>)（直接本文：同一の無機ナトリウム塩。食品添加物規格は同定のみ） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ピロ亜硫酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 化粧品中の成分の酸化を抑える用途 | [ANTIOXIDANT](<https://cosmileeurope.eu/inci/detail/14925/sodium-metabisulfite/>)（既取得の本文：化粧品中の成分の酸化を抑える用途） | 範囲を限定 | 皮膚の酸化防止とは読めないように見出しで限定。 |
| ピロ亜硫酸ナトリウム | 作用対象 (S2→S2) | 還元剤としての機能 | [REDUCING](<https://cosmileeurope.eu/inci/detail/14925/sodium-metabisulfite/>)（既取得の本文：還元剤としての機能） | 現行で支持 |  |
| ビワ葉エキス | 部位 (S1,S3→S1,S3) | 使う部位はビワの葉で、果実または種子ではない | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/5291/eriobotrya-japonica-leaf-extract/>)（既取得の本文：ビワの葉の溶媒抽出物） | 範囲を限定 | 特定の果実・種子の成分を追加の出典なしに比較しない。 |
| ビワ葉エキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに整える用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/5291/eriobotrya-japonica-leaf-extract/>)（既取得の本文：肌をすこやかに整える用途） | 現行で支持 |  |
| ビワ葉エキス | 作用対象 (U1,S2→U1,S2) | 皮膚保護の配合目的 | [SKIN PROTECTING](<https://cosmileeurope.eu/inci/detail/5291/eriobotrya-japonica-leaf-extract/>)（既取得の本文：皮膚保護の配合目的） | 現行で支持 |  |
| フィトグリコーゲン | 構造 (S1→S1) | ブドウ糖の枝分かれ構造 | [フィトグリコーゲンとは：原料・構造](<https://www.kewpie.co.jp/finechemical/plant/glycogen.html>)（既取得の本文：種子由来の植物グリコーゲンと、ブドウ糖が枝分かれする構造） | 現行で支持 |  |
| フィトグリコーゲン | 由来 (S1→S1,S2) | 植物グリコーゲンで、とうもろこしの種子由来原料例がある | [フィトグリコーゲンとは：原料・構造](<https://www.kewpie.co.jp/finechemical/plant/glycogen.html>)（既取得の本文：種子由来の植物グリコーゲンと、ブドウ糖が枝分かれする構造） | 現行で支持 |  |
| フィトグリコーゲン | 作用対象 (U1,S2→U1,S3) | グリコーゲン一般の製品の保水 | [HUMECTANT／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/6112/glycogen/>)（既取得の本文：グリコーゲン一般の保水・整肌） | 現行で支持 |  |
| フィトグリコーゲン | 用途 (U1,S2→U1,S3) | グリコーゲン一般の整肌 | [HUMECTANT／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/6112/glycogen/>)（既取得の本文：グリコーゲン一般の保水・整肌） | 現行で支持 |  |
| フィトスフィンゴシン | 構造 (S1→S1) | フィトスフィンゴシンは一部のセラミドを構成する | [Definition／functional parent](<https://www.ebi.ac.uk/chebi/CHEBI:31998>)（直接本文：脂肪酸由来基が結合したN-アシルフィトスフィンゴシンはセラミドの一種） | 追加出典で支持 | すべてのセラミドに共通とはしない。 |
| フィトスフィンゴシン | 作用対象 (U1,S2→U1,S2) | 肌の状態を整える目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/11660/phytosphingosine/>)（既取得の本文：肌の状態を整える目的） | 現行で支持 |  |
| フィトスフィンゴシン | 作用対象 (U1,S2→U1,S2) | 毛髪の手触りを整える目的 | [HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/11660/phytosphingosine/>)（既取得の本文：毛髪の手触りを整える目的） | 現行で支持 |  |
| フィトスフィンゴシン | 規格 (S3→S3) | 脂肪酸部分が結合したセラミドそのものとは区別 | [Definition／functional parent](<https://www.ebi.ac.uk/chebi/CHEBI:31998>)（直接本文：脂肪酸由来基が結合したN-アシルフィトスフィンゴシンはセラミドの一種） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| フェノールスルホン酸ナトリウム | 構造 (S1→S1) | フェノールスルホン酸のナトリウム塩 | [Substance information／ANTIMICROBIAL／DEODORANT](<https://cosmileeurope.eu/inci/detail/15029/sodium-phenolsulfonate/>)（直接本文：ナトリウム塩、細菌・真菌等の増殖を抑える機能と防臭） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| フェノールスルホン酸ナトリウム | 作用対象 (U1,S2→U1,S2) | においを抑える化粧品用途 | [Substance information／ANTIMICROBIAL／DEODORANT](<https://cosmileeurope.eu/inci/detail/15029/sodium-phenolsulfonate/>)（直接本文：ナトリウム塩、細菌・真菌等の増殖を抑える機能と防臭） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| フェノールスルホン酸ナトリウム | 用途 (U1,S2→U1,S2) | 微生物の増殖を抑える用途 | [Substance information／ANTIMICROBIAL／DEODORANT](<https://cosmileeurope.eu/inci/detail/15029/sodium-phenolsulfonate/>)（直接本文：ナトリウム塩、細菌・真菌等の増殖を抑える機能と防臭） | 追加出典で支持 | 防腐剤と抗菌の機能表示を混同しない。 |
| フェノキシエタノール | 構造 (S1→S1) | フェノキシ基とアルコールの構造を併せ持つ | [Definition／Chemical classes／Structure](<https://www.ebi.ac.uk/chebi/CHEBI:64275>)（直接本文：2-フェノキシエタノール、フェノキシ基と末端アルコール） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| フェノキシエタノール | 作用対象 (U1,S2→U1,S2) | 製品中での微生物による劣化を防止する目的 | [PRESERVATIVE／ANTIMICROBIAL](<https://cosmileeurope.eu/inci/detail/11555/phenoxyethanol/>)（既取得の本文：製品中での微生物による劣化を防止する目的） | 現行で支持 |  |
| ブチルカルバミン酸ヨウ化プロピニル | 構造 (S1→S1) | ヨウ素を含む有機化合物でIPBCと略す | [Name / description／PRESERVATIVE](<https://cosmileeurope.eu/inci/detail/7307/iodopropynyl-butylcarbamate/>)（既取得の本文：同名化合物の略称はIPBC、ヨウ素を含み、防腐剤として製品を微生物劣化から守る） | 現行で支持 |  |
| ブチルカルバミン酸ヨウ化プロピニル | 作用対象 (U1,S2→U1,S2) | 微生物による製品の変質を抑える目的 | [Name / description／PRESERVATIVE](<https://cosmileeurope.eu/inci/detail/7307/iodopropynyl-butylcarbamate/>)（既取得の本文：同名化合物の略称はIPBC、ヨウ素を含み、防腐剤として製品を微生物劣化から守る） | 範囲を限定 | どの菌やカビに効くかを規格横断的に断定しない。 |
| ブッチャーブルームエキス | 分類 (S1→S1) | ナギイカダはブッチャーブルームとも呼ばれる | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/13929/ruscus-aculeatus-root-extract/>)（既取得の本文：Butcher’s Broomの根エキス）／[PDF70ページ No.1807](<https://www.jcia.org/user/common/download/business/ingredients/drugexplain/qdlnl.pdf#page=70>)（既取得の本文：医薬部外品表示名はナギイカダの根茎から得る原料）／[Overview／botanical name](<https://www.ema.europa.eu/en/medicines/herbal/rusci-rhizoma>)（直接本文：Ruscus aculeatus とブッチャーブルームを同定。生薬の資料） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ブッチャーブルームエキス | 部位 (S2→S2) | 原料例の化粧品用根エキス | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/13929/ruscus-aculeatus-root-extract/>)（既取得の本文：Butcher’s Broomの根エキス） | 現行で支持 |  |
| ブッチャーブルームエキス | 作用対象 (U1,S2→U1,S2) | 根エキスの整肌用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/13929/ruscus-aculeatus-root-extract/>)（既取得の本文：根エキスの整肌用途） | 範囲を限定 | 根茎の規格に用途を転用しない。見出しに根エキス例と記す。 |
| ブッチャーブルームエキス | 作用対象 (U1,S2→U1,S2) | 根エキスの収れん用途 | [ADSTRINGENT](<https://cosmileeurope.eu/inci/detail/13929/ruscus-aculeatus-root-extract/>)（既取得の本文：根エキスの収れん用途） | 現行で支持 |  |
| ブッチャーブルームエキス | 部位 (N1→N1) | 医薬部外品規格には根茎を使う | [PDF70ページ No.1807](<https://www.jcia.org/user/common/download/business/ingredients/drugexplain/qdlnl.pdf#page=70>)（既取得の本文：医薬部外品表示名はナギイカダの根茎から得る原料） | 現行で支持 |  |
| ブッチャーブルームエキス | 規格 (N2→N2) | ROOTの化粧品原料名から同一規格とはいえない | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/13929/ruscus-aculeatus-root-extract/>)（既取得の本文：Butcher’s Broomの根エキス）／[PDF70ページ No.1807](<https://www.jcia.org/user/common/download/business/ingredients/drugexplain/qdlnl.pdf#page=70>)（既取得の本文：医薬部外品表示名はナギイカダの根茎から得る原料） | 現行で支持 |  |
| フユボダイジュ花エキス | 分類 (S1→S1) | フユボダイジュは小葉のシナノキ | [Name of the plant／Used plant parts](<https://cosmileeurope.eu/inci/detail/16182/tilia-cordata-flower-extract/>)（既取得の本文：Small Leaf Lindenの花の抽出物） | 現行で支持 |  |
| フユボダイジュ花エキス | 部位 (S1→S1) | 花から得るエキス | [Name of the plant／Used plant parts](<https://cosmileeurope.eu/inci/detail/16182/tilia-cordata-flower-extract/>)（既取得の本文：Small Leaf Lindenの花の抽出物） | 現行で支持 |  |
| フユボダイジュ花エキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ配合目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/16182/tilia-cordata-flower-extract/>)（既取得の本文：肌をすこやかに保つ配合目的） | 現行で支持 |  |
| フユボダイジュ花エキス | 規格 (S3→S3) | 葉を使う原料とは部位を区別する | [Name of the plant／Used plant parts](<https://cosmileeurope.eu/inci/detail/16182/tilia-cordata-flower-extract/>)（既取得の本文：Small Leaf Lindenの花の抽出物）／[Used plant parts](<https://cosmileeurope.eu/inci/detail/29032/tilia-cordata-leaf-extract/>)（直接本文：同種シナノキの葉を使う別原料） | 追加出典で支持 | 対象外の他の近縁種や樹皮原料に関する推測はしない。 |
| フラーレン | 構造 (S1→S1) | 炭素原子がかご状につながる化合物群 | [Fullerenes の定義](<https://iupac.qmul.ac.uk/fullerene/>)（直接本文：炭素原子の閉じたかご状化合物の一群） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| フラーレン | 作用対象 (U1,S2→U1,S2) | 化粧品での整肌目的 | [SKIN CONDITIONING - MISCELLANEOUS](<https://cosmileeurope.eu/inci/detail/5729/fullerenes/>)（既取得の本文：化粧品での整肌目的） | 現行で支持 |  |
| フラーレン | 限定 (S3→S3) | 配合だけで製品の効能が決まるとはいえない | なし | 記録上の注意 | 原料の一般用途を製品の性能と区別。 |
| プルーン分解物 | 由来 (S1→S1) | 原料にはプルーンを使うメーカー例 | [クレアージュ／原材料名／化粧品・医薬部外品名称](<https://www.ichimaru.co.jp/cosmetics/252>)（既取得の本文：プルーン由来の「プルーン酵素分解物」としてのメーカー原料例） | 現行で支持 |  |
| プルーン分解物 | 製法 (S1→S1) | 酵素で分解して得るメーカー原料例 | [クレアージュ／原材料名／化粧品・医薬部外品名称](<https://www.ichimaru.co.jp/cosmetics/252>)（既取得の本文：プルーン由来の「プルーン酵素分解物」としてのメーカー原料例） | 範囲を限定 | 原料例に限り、製法や使用部位をすべての原料に外挿しない。 |
| プルーン分解物 | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ用途 | [同一INCI／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/6952/hydrolyzed-prunus-domestica/>)（既取得の本文：Hydrolyzed Prunus Domesticaの整肌用途） | 現行で支持 |  |
| フルオロケイ酸(マグネシウム/K) | 構造 (S1→S1) | マグネシウムとカリウムを含む無機のフルオロケイ酸塩 | [INCI／由来および定義・配合目的](<https://kcia.or.kr/cid/search/ingd_view.php?no=63>)（直接本文：同一表示名は無機塩、研磨剤） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| フルオロケイ酸(マグネシウム/K) | 作用対象 (U1,S2→U1,S2) | 化粧品で物理的に汚れを落とす研磨用途 | [ABRASIVE](<https://cosmileeurope.eu/inci/detail/8555/magnesium-potassium-fluorosilicate/>)（既取得の本文：化粧品で物理的に汚れを落とす研磨用途） | 現行で支持 |  |
| フルクトース | 定義 (S1→S1) | フルクトースは果糖 | [Fructose／DESCRIPTION](<https://doi.usp.org/USPFCC/FCC_F100974_07_01.html>)（直接本文：果糖の同定と水に溶けやすい性質） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| フルクトース | 性状 (S1→S1) | 水に溶けやすい糖 | [Fructose／DESCRIPTION](<https://doi.usp.org/USPFCC/FCC_F100974_07_01.html>)（直接本文：果糖の同定と水に溶けやすい性質） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| フルクトース | 作用対象 (U1,S2→U1,S2) | 製品の水分を保つ配合用途 | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/5723/fructose/>)（既取得の本文：製品の水分を保つ配合用途） | 範囲を限定 | 肌の水分保持とは区別。 |
| プルラン | 由来 (S1→S1) | 微生物がデンプンなどをもとに作る多糖 | [表1 Pullulan の行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：微生物由来のブドウ糖を構成単位とする高分子多糖。結合剤と皮膜形成剤） | 範囲を限定 | デンプンを用いる例は当該行で確認した。すべての出発材料を限定しない。 |
| プルラン | 構造 (S1→S1) | ブドウ糖がつながっている | [表1 Pullulan の行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：微生物由来のブドウ糖を構成単位とする高分子多糖。結合剤と皮膜形成剤） | 現行で支持 |  |
| プルラン | 作用対象 (U1,S2→U1,S2) | 塗った部分に薄い膜を作る | [表1 Pullulan の行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：微生物由来のブドウ糖を構成単位とする高分子多糖。結合剤と皮膜形成剤） | 範囲を限定 | 特定の乾燥条件の一般化を避ける。 |
| プルラン | 用途 (U1,S2→U1,S2) | 製品中で粉をまとめる用途 | [表1 Pullulan の行](<https://cir-safety.org/sites/default/files/microb092012rep.pdf>)（既取得の本文：微生物由来のブドウ糖を構成単位とする高分子多糖。結合剤と皮膜形成剤） | 現行で支持 |  |
| プロピレングリコール | 性状 (S1→S1) | 水と混ざり水分を取り込みやすい液体 | [DESCRIPTION／Solubility](<https://www.fao.org/fileadmin/user_upload/jecfa_additives/docs/Monograph1/Additive-359.pdf#page=1>)（直接本文：水と混ざる吸湿性のある液体） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| プロピレングリコール | 作用対象 (U1,S2→U1,S2) | 製品そのものの水分を保つ配合目的 | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/13188/propylene-glycol/>)（直接本文：同一成分の化粧品自体の保水機能） | 追加出典で支持 | メーカーのhumectant記載だけから肌の保湿を推測しない。 |
| プロピレングリコール | 用途 (U1,S2→U1,S2) | 製品に入れる他の成分を溶かす目的 | [Benefits：Solvent, coupling agent, carrier](<https://www.dow.com/en-us/pdp.propylene-glycol-cosmetic-grade-jsqi.385174z.html>)（既取得の本文：化粧品用原料例の溶剤用途） | 現行で支持 |  |
| プロポリスエキス | 由来 (S1→S1) | 蜂が植物樹脂などから作るプロポリス | [Background information／Name of ingredient](<https://cosmileeurope.eu/inci/detail/13177/propolis-extract/>)（既取得の本文：蜂が樹脂などから作るプロポリスのエキス） | 現行で支持 |  |
| プロポリスエキス | 製法 (S1→S1) | そのプロポリスの抽出物 | [Background information／Name of ingredient](<https://cosmileeurope.eu/inci/detail/13177/propolis-extract/>)（既取得の本文：蜂が樹脂などから作るプロポリスのエキス） | 現行で支持 |  |
| プロポリスエキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/13177/propolis-extract/>)（既取得の本文：肌をすこやかに保つ用途） | 現行で支持 |  |
| プロポリスエキス | 規格 (S2→S2) | 糖を多く含むハチミツを原料とした物とは異なる | [Background information／Name of ingredient](<https://cosmileeurope.eu/inci/detail/13177/propolis-extract/>)（既取得の本文：蜂が樹脂などから作るプロポリスのエキス）／[Codex Honey §2.1/2.2](<https://www.fao.org/4/w0076e/w0076e30.htm>)（直接本文：糖を主に含む蜂蜜の原料定義）／[Name / description](<https://cosmileeurope.eu/inci/detail/22039/honey-extract/>)（直接本文：蜂蜜抽出物は別の表示成分） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| プロリン | 構造 (S1→S1) | 環状構造を含むアミノ酸 | [Definition／Structure](<https://www.ebi.ac.uk/chebi/CHEBI:26271>)（直接本文：プロリンの環状構造を含むアミノ酸） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| プロリン | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/13164/proline/>)（既取得の本文：肌をすこやかに保つ目的） | 現行で支持 |  |
| プロリン | 作用対象 (U1,S2→U1,S2) | 毛髪の手触りを整える目的 | [HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/13164/proline/>)（既取得の本文：毛髪の手触りを整える目的） | 現行で支持 |  |
| ヘーゼルナッツ油 | 部位 (S1→S1) | ヘーゼルナッツの種子油 | [Hazelnut Oil Refined／INCI／特長](<https://www.kaseihin.co.jp/securewp/wp-content/uploads/2025/06/TX008022_Hazelnut_Oil_Refined_JPN_ver2.pdf>)（既取得の本文：同一原料の種子油、油分にオレイン酸・リノール酸、配合すると肌にうるおいを与え感触を滑らかにする原料例） | 範囲を限定 | 搾油は個別原料例であり全製品の一般製法とはしない。 |
| ヘーゼルナッツ油 | 構造 (S2→S2) | オレイン酸やリノール酸由来の油分を含む例 | [Hazelnut Oil Refined／INCI／特長](<https://www.kaseihin.co.jp/securewp/wp-content/uploads/2025/06/TX008022_Hazelnut_Oil_Refined_JPN_ver2.pdf>)（既取得の本文：同一原料の種子油、油分にオレイン酸・リノール酸、配合すると肌にうるおいを与え感触を滑らかにする原料例） | 範囲を限定 | 個別の精製油の原料情報の範囲。 |
| ヘーゼルナッツ油 | 作用対象 (U1,S2→U1,S2) | 油分として肌をなめらかに柔らかく整える目的 | [Hazelnut Oil Refined／INCI／特長](<https://www.kaseihin.co.jp/securewp/wp-content/uploads/2025/06/TX008022_Hazelnut_Oil_Refined_JPN_ver2.pdf>)（既取得の本文：同一原料の種子油、油分にオレイン酸・リノール酸、配合すると肌にうるおいを与え感触を滑らかにする原料例） | 現行で支持 |  |
| ヘキサ(ヒドロキシステアリン酸/ステアリン酸/ロジン酸)ジペンタエリスリチル | 構造 (S1→S1) | ジペンタエリスリトールと三種の脂肪酸等を結びつけたエステル | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=5252>)（直接本文：ジペンタエリスリトールとヒドロキシステアリン酸・ステアリン酸・ロジン酸由来成分のエステル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヘキサ(ヒドロキシステアリン酸/ステアリン酸/ロジン酸)ジペンタエリスリチル | 性状 (S1→S2) | メーカーの処方例のペースト状半固形油剤 | [成分(B) と原料名／実施例の原料注記※8](<https://patents.google.com/patent/JP2017075119A/en>)（直接本文：同一名称・コスモール168ARVのリップ処方。製品のつやを出す半固形油剤） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヘキサ(ヒドロキシステアリン酸/ステアリン酸/ロジン酸)ジペンタエリスリチル | 作用対象 (U1,S2→U1,S2) | リップの油性基剤として仕上がりのつやを整える処方例 | [成分(B) と原料名／実施例の原料注記※8](<https://patents.google.com/patent/JP2017075119A/en>)（直接本文：同一名称・コスモール168ARVのリップ処方。製品のつやを出す半固形油剤） | 追加出典で支持 | 個別の原料例・処方の記載を一般的機能に広げない。 |
| ヘキサヒドロキシステアリン酸ジペンタエリスリチル | 構造 (S1→S1) | ジペンタエリスリトールとヒドロキシステアリン酸を結合した油性原料 | [ペンタエリスリトールエステル油の段落／原料注記 コスモール168M](<https://patents.google.com/patent/JP5833812B2/ja>)（直接本文：同じ日本名・メーカー品をエステル油として列挙。複数油性成分を使う油性処方） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヘキサヒドロキシステアリン酸ジペンタエリスリチル | 作用対象 (U1,S2→U1,S2) | 油性製品の処方例でべたつきの少なさ等を評価 | [ペンタエリスリトールエステル油の段落／原料注記 コスモール168M](<https://patents.google.com/patent/JP5833812B2/ja>)（直接本文：同じ日本名・メーカー品をエステル油として列挙。複数油性成分を使う油性処方） | 追加出典で支持 | 油性処方での役割と単独の感触の測定を区別。原料の形状を一律に断定しない。 |
| ヘチマエキス | 分類 (S1→S1) | ヘチマはウリ科 | [植物名・科名・ヘチマ水の説明](<https://www.pharm.kumamoto-u.ac.jp/yakusodb/detail/005767.php>)（直接本文：ヘチマはウリ科。ヘチマ水は茎由来で果実の抽出物と異なる） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヘチマエキス | 部位 (S1,S2→S1,S2) | 化粧品原料例はヘチマの果実を用いる | [Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/8413/luffa-cylindrica-fruit-extract/>)（既取得の本文：ヘチマの果肉のエキス） | 現行で支持 |  |
| ヘチマエキス | 作用対象 (U1,S2→U1,S2) | 果実抽出物の整肌目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/8413/luffa-cylindrica-fruit-extract/>)（既取得の本文：果実抽出物の整肌目的） | 範囲を限定 | ヘチマ全体の原料に及ばないよう見出しにも果実を記す。 |
| ヘチマエキス | 規格 (S3→S3) | 茎から採るヘチマ水とは区別 | [植物名・科名・ヘチマ水の説明](<https://www.pharm.kumamoto-u.ac.jp/yakusodb/detail/005767.php>)（直接本文：ヘチマはウリ科。ヘチマ水は茎由来で果実の抽出物と異なる）／[Name of plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/8413/luffa-cylindrica-fruit-extract/>)（既取得の本文：ヘチマの果肉のエキス） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ベヘン酸 | 構造 (S1→S1) | 炭素22個の長い鎖を持つ脂肪酸 | [Name / description: Docosanoic Acid](<https://cosmileeurope.eu/inci/detail/1525/behenic-acid/>)（既取得の本文：ベヘン酸は炭素数22の長鎖脂肪酸） | 現行で支持 |  |
| ベヘン酸 | 作用対象 (U1,S2→U1,S2) | 製品で油と水を乳化する用途 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/1525/behenic-acid/>)（既取得の本文：製品で油と水を乳化する用途） | 現行で支持 |  |
| ベヘン酸 | 作用対象 (U1,S2→U1,S2) | 化粧品での洗浄用途 | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/1525/behenic-acid/>)（既取得の本文：化粧品での洗浄用途） | 現行で支持 |  |
| ベヘン酸 | 規格 (S3→S3) | 別物質のベヘニルアルコールとは末端官能基が違う | [Name / description: Docosanoic Acid](<https://cosmileeurope.eu/inci/detail/1525/behenic-acid/>)（既取得の本文：ベヘン酸は炭素数22の長鎖脂肪酸）／[Definition／Structure](<https://www.ebi.ac.uk/chebi/CHEBI:31000>)（直接本文：ベヘニルアルコールはドコサン-1-オールで、アルコール末端） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ベヘン酸グリセリル | 構造 (S1→S1) | グリセリンとベヘン酸のエステル | [表2 Glyceryl Behenate 同一行](<https://cir-safety.org/sites/default/files/glyest122015FAR.pdf>)（既取得の本文：狭義のモノエステルはグリセリン＋ベヘン酸。乳化・エモリエント用途） | 現行で支持 |  |
| ベヘン酸グリセリル | 作用対象 (U1,S2→U1,S2) | モノエステル型の乳化目的 | [表2 Glyceryl Behenate 同一行](<https://cir-safety.org/sites/default/files/glyest122015FAR.pdf>)（既取得の本文：狭義のモノエステルはグリセリン＋ベヘン酸。乳化・エモリエント用途） | 範囲を限定 | 規格が異なる混合原料と区別し、見出しにもモノ型の例。 |
| ベヘン酸グリセリル | 用途 (U1,S2→U1,S2) | モノエステル型は肌をなめらかに保つ目的 | [表2 Glyceryl Behenate 同一行](<https://cir-safety.org/sites/default/files/glyest122015FAR.pdf>)（既取得の本文：狭義のモノエステルはグリセリン＋ベヘン酸。乳化・エモリエント用途） | 現行で支持 |  |
| ベヘン酸グリセリル | 規格 (N1→N1) | 薬局方ではモノ・ジ・トリの混合物を指すことがある | [Glyceryl Behenate／DEFINITION](<https://doi.usp.org/USPNF/USPNF_M35488_03999_01.html>)（直接本文：USP規格ではベヘン酸のモノ・ジ・トリエステル混合物） | 追加出典で支持 | 医薬品添加物規格の混合組成と化粧品用途を分ける。 |
| ペポカボチャ種子油 | 部位 (S1→S1) | ペポカボチャ種子由来の植物油 | [Name／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/3950/cucurbita-pepo-seed-oil/>)（既取得の本文：ペポカボチャの種子を使う植物油） | 現行で支持 |  |
| ペポカボチャ種子油 | 作用対象 (U1,S2→U1,S2) | 肌に油分を補って柔らかくなめらかに保つ用途 | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/3950/cucurbita-pepo-seed-oil/>)（既取得の本文：肌に油分を補って柔らかくなめらかに保つ用途） | 現行で支持 |  |
| ベンガラ | 構造 (S1→S1) | ベンガラは赤色酸化鉄の無機顔料 | [CI77491 Name/description／COLORANT](<https://cosmileeurope.eu/inci/detail/3304/ci-77491/>)（既取得の本文：赤色酸化鉄の化学名と赤色顔料の用途） | 現行で支持 |  |
| ベンガラ | 作用対象 (U1,S2→U1,S2) | 製品に赤みをつける着色目的 | [CI77491 Name/description／COLORANT](<https://cosmileeurope.eu/inci/detail/3304/ci-77491/>)（既取得の本文：赤色酸化鉄の化学名と赤色顔料の用途） | 範囲を限定 | 混合による色調整の具体的な処方を断定せず、赤色着色の用途に照合。 |
| ベンガラ | 規格 (S3→S3) | 赤色以外に黄色や黒色の酸化鉄がある | [CI77491 Name/description／COLORANT](<https://cosmileeurope.eu/inci/detail/3304/ci-77491/>)（既取得の本文：赤色酸化鉄の化学名と赤色顔料の用途）／[Name / description](<https://cosmileeurope.eu/inci/detail/3305/ci-77492/>)（直接本文：別の黄色酸化鉄の表示）／[Name / description](<https://cosmileeurope.eu/inci/detail/3306/ci-77499/>)（直接本文：別の黒色酸化鉄の表示） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ペンテト酸5ナトリウム | 構造 (S1→S1) | ペンテト酸の五ナトリウム塩 | [Name / description／CHELATING](<https://cosmileeurope.eu/inci/detail/11412/pentasodium-pentetate/>)（既取得の本文：ペンテト酸の五ナトリウム塩、製品外観・安定性に影響する金属イオンの捕捉） | 現行で支持 |  |
| ペンテト酸5ナトリウム | 作用対象 (U1,S2→U1,S2) | 製品中の金属イオンを捕まえ、製品の見た目や品質への影響を抑える | [Name / description／CHELATING](<https://cosmileeurope.eu/inci/detail/11412/pentasodium-pentetate/>)（既取得の本文：ペンテト酸の五ナトリウム塩、製品外観・安定性に影響する金属イオンの捕捉） | 範囲を限定 | キレートという略語だけでなく配合目的と対象を見出しに示す。 |
| ホオノキ抽出液 | 分類 (S1→S1) | ホオノキはモクレン科 | [科名・学名](<https://www.pharm.kumamoto-u.ac.jp/yakusodb/detail/003426.php>)（直接本文：Magnolia obovata はモクレン科） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ホオノキ抽出液 | 由来 (S1→S1) | ホオノキの抽出物 | [モクレン属植物の原料／ホオノキ抽出物の実施例](<https://patents.google.com/patent/JP2024005500A/ja>)（直接本文：ホオノキの樹皮を使った抽出物の原料例） | 現行で支持 |  |
| ホオノキ抽出液 | 部位 (S2→S2) | 樹皮から抽出する原料の例 | [モクレン属植物の原料／ホオノキ抽出物の実施例](<https://patents.google.com/patent/JP2024005500A/ja>)（直接本文：ホオノキの樹皮を使った抽出物の原料例） | 現行で支持 |  |
| ホオノキ抽出液 | 作用対象 (U1,S2→U1,S3) | 複合保湿成分を構成する一つとしての製品例 | [複合保湿成分 ※2／全成分](<https://www.kobayashi.co.jp/seihin/kmn_lq/>)（既取得の本文：プルーンとセージ等と組み合わせた同名原料配合例） | 範囲を限定 | 樹皮の特許原料とメーカーの配合原料を同一規格とはしない。 |
| ホスホリルオリゴ糖カルシウム | 構造 (S1→S1) | リン酸基付きオリゴ糖のカルシウム塩 | [POs-Caとは／化粧品用原料の表示／特長](<https://www.glico.com/nutrition/product/cosmetic/posca/>)（既取得の本文：ジャガイモデンプン由来のリン酸化オリゴ糖のカルシウム塩を主成分とする原料、保湿・肌の状態を整える原料例） | 現行で支持 |  |
| ホスホリルオリゴ糖カルシウム | 由来 (S1→S2) | メーカーの原料例でジャガイモ由来 | [POs-Caとは／化粧品用原料の表示／特長](<https://www.glico.com/nutrition/product/cosmetic/posca/>)（既取得の本文：ジャガイモデンプン由来のリン酸化オリゴ糖のカルシウム塩を主成分とする原料、保湿・肌の状態を整える原料例） | 範囲を限定 | 純物質の呼称と同じ塩を主成分とする素材を区別。 |
| ホスホリルオリゴ糖カルシウム | 作用対象 (U1,S2→U1,S2) | 肌の保湿のための化粧品原料例 | [POs-Caとは／化粧品用原料の表示／特長](<https://www.glico.com/nutrition/product/cosmetic/posca/>)（既取得の本文：ジャガイモデンプン由来のリン酸化オリゴ糖のカルシウム塩を主成分とする原料、保湿・肌の状態を整える原料例） | 範囲を限定 | 他の食品・歯科用途と分ける。 |
| ホスホリルオリゴ糖カルシウム | 用途 (U1,S2→U1,S2) | 肌を整えるための化粧品原料例 | [POs-Caとは／化粧品用原料の表示／特長](<https://www.glico.com/nutrition/product/cosmetic/posca/>)（既取得の本文：ジャガイモデンプン由来のリン酸化オリゴ糖のカルシウム塩を主成分とする原料、保湿・肌の状態を整える原料例） | 現行で支持 |  |
| ボタンエキス | 由来 (S1→S1) | ボタンから得る抽出物 | [ファルコレックス ボタンピE／製品特徴／成分名](<https://www.ichimaru.co.jp/dev/cosmetics/126>)（既取得の本文：ボタンの根皮採用のメーカー例、同一表示名） | 現行で支持 |  |
| ボタンエキス | 部位 (S2→S2) | 使う部位が根皮の原料例 | [ファルコレックス ボタンピE／製品特徴／成分名](<https://www.ichimaru.co.jp/dev/cosmetics/126>)（既取得の本文：ボタンの根皮採用のメーカー例、同一表示名） | 現行で支持 |  |
| ボタンエキス | 作用対象 (U1,S2→U1,S3) | メーカー処方例で肌の保湿目的 | [配合成分と配合目的欄](<https://www.co-op.ne.jp/cosmetics/stuff/detail.html?JAN=4902220591152>)（直接本文：同名エキスを保湿剤と明示した化粧品の処方例） | 追加出典で支持 | 根皮例と処方での一般表示を同一規格と推定しない。 |
| ボタンエキス | 用途 (U1,S2→) | 整肌を示す元資料の厳密な該当行は未確認 | なし | 判断保留 | 保湿は確認できる。根皮エキスの整肌まで同じ出典から移さず、見出しを保湿例に修正。 |
| ホップエキス | 部位 (S1→S1) | ホップの雌花が集まった部分を抽出 | [ホップリキッド：製品特徴](<https://www.ichimaru.co.jp/dev/cosmetics/66>)（既取得の本文：ホップの雌花穂の抽出エキス） | 現行で支持 |  |
| ホップエキス | 作用対象 (U1,S2→U1,S2) | メーカーの処方例で肌の保湿成分 | [訴求成分：保湿成分の内訳、全成分・配合目的](<https://www.co-op.ne.jp/cosmetics/stuff/detail.html?JAN=4902220591435>)（既取得の本文：ホップエキスを含む洗顔フォームの保湿目的） | 範囲を限定 | 見出しも配合例に限定。 |
| ポリアクリル酸アルキル | 構造 (S1→S1) | アクリル酸のアルキルエステルの重合体 | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=3886>)（直接本文：アクリル酸とC10–30アルコールのエステルのポリマー） | 追加出典で支持 | ポリアクリル酸とアルキル基を単に混ぜるものではない。 |
| ポリアクリル酸アルキル | 作用対象 (U1,S2→U1,S2) | C10–30アルキル規格の粘度調整用途 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/11948/poly-c10-30-alkyl-acrylate/>)（既取得の本文：C10–30アルキル規格の粘度調整用途） | 範囲を限定 | 同系列規格すべてに広げないよう見出しを限定。 |
| ポリアクリル酸アルキル | 作用対象 (U1,S2→U1,S2) | 当該C10–30アルキル規格の乳化安定化 | [EMULSION STABILISING](<https://cosmileeurope.eu/inci/detail/11948/poly-c10-30-alkyl-acrylate/>)（既取得の本文：当該C10–30アルキル規格の乳化安定化） | 現行で支持 |  |
| ポリアクリル酸塩 | 規格 (S1→S1) | アクリル酸またはメタクリル酸の重合体の塩・混合物 | [PDF2433ページ 医薬部外品原料規格の定義](<https://www.mhlw.go.jp/content/000839905.pdf#page=2433>)（既取得の本文：アクリル酸又はメタクリル酸の重合体のアンモニウム・K・Na塩または混合物） | 範囲を限定 | 医薬部外品の規格名として記す。 |
| ポリアクリル酸塩 | 作用対象 (U1,S2→U1,S2) | ポリアクリル酸ナトリウムの製品の粘度調整 | [Sodium Polyacrylate／VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/15040/sodium-polyacrylate/>)（既取得の本文：ナトリウム塩に限った化粧品の粘度調整用途） | 範囲を限定 | 他の塩や一律の膨潤性を推測しない。 |
| ポリアクリル酸塩 | 限定 (S3→S3) | 規格名は個々の組成や構造を同じと定めない | [PDF2433ページ 医薬部外品原料規格の定義](<https://www.mhlw.go.jp/content/000839905.pdf#page=2433>)（既取得の本文：アクリル酸又はメタクリル酸の重合体のアンモニウム・K・Na塩または混合物） | 現行で支持 |  |
| ポリアスパラギン酸ナトリウム | 構造 (S1→S1) | アスパラギン酸系列の高分子のナトリウム塩 | [Name and Substance information](<https://cosmileeurope.eu/inci/detail/15043/sodium-polyaspartate/>)（既取得の本文：Sodium Polyaspartate のナトリウム塩。アスパラギン酸の名称） | 現行で支持 |  |
| ポリアスパラギン酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 製品自体の保水 | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/15043/sodium-polyaspartate/>)（既取得の本文：製品自体の保水） | 現行で支持 |  |
| ポリアスパラギン酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに整える目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/15043/sodium-polyaspartate/>)（既取得の本文：肌をすこやかに整える目的） | 現行で支持 |  |
| ポリイソブテン | 構造 (S1→S1) | イソブテンがつながった高分子 | [Table 1: Polyisobutene 化学構造](<https://journals.sagepub.com/doi/full/10.1177/1091581820952385>)（直接本文：イソブテンのホモポリマー） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリイソブテン | 作用対象 (U1,S2→U1,S2) | 化粧品の粉をまとめる | [BINDING](<https://cosmileeurope.eu/inci/detail/12319/polyisobutene/>)（既取得の本文：化粧品の粉をまとめる） | 現行で支持 |  |
| ポリイソブテン | 作用対象 (U1,S2→U1,S2) | 塗った表面に膜を作る | [FILM FORMING](<https://cosmileeurope.eu/inci/detail/12319/polyisobutene/>)（既取得の本文：塗った表面に膜を作る） | 現行で支持 |  |
| ポリイソブテン | 作用対象 (U1,S2→U1,S2) | 製品の粘度を調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/12319/polyisobutene/>)（既取得の本文：製品の粘度を調整） | 現行で支持 |  |
| ポリエチレン | 構造 (S1→S1) | エチレンが多数つながった高分子 | [Table 1: Polyethylene](<https://journals.sagepub.com/doi/full/10.1177/1091581820952385>)（直接本文：エチレンの重合体） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリエチレン | 作用対象 (U1,S2→U1,S2) | 表面に薄い膜を形成する用途 | [FILM FORMING](<https://cosmileeurope.eu/inci/detail/12056/polyethylene/>)（既取得の本文：表面に薄い膜を形成する用途） | 現行で支持 |  |
| ポリエチレン | 作用対象 (U1,S2→U1,S2) | 化粧品の粘度を調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/12056/polyethylene/>)（既取得の本文：化粧品の粘度を調整） | 現行で支持 |  |
| ポリエチレン | 性状 (S3→S3) | 微細な粉末状の化粧品原料例 | [製品情報／INCI／形状](<https://www.micropowders.com/micropoly-220.html>)（直接本文：メーカーの同一INCIの微細粉末例） | 追加出典で支持 | 粉末状の具体例に絞り、この資料で確認できないワックス状の規格まで例示しない。 |
| ポリエチレングリコール-9ポリジメチルシロキシエチルジメチコン | 構造 (S1→S1) | 枝分かれしたシリコーンとPEG部分 | [Branched Type／KF-6028・KF-6028P：INCI/Features](<https://www.shinetsusilicone-global.com/products/personalcare/products/polyether_modified_silicones.shtml>)（既取得の本文：同一表示名の分岐型ポリエーテル変性シリコーン。W/Si乳化のメーカー例） | 現行で支持 |  |
| ポリエチレングリコール-9ポリジメチルシロキシエチルジメチコン | 作用対象 (U1,S2→U1,S2) | シリコーン油に水の粒を分散させるメーカーの乳化原料例 | [Branched Type／KF-6028・KF-6028P：INCI/Features](<https://www.shinetsusilicone-global.com/products/personalcare/products/polyether_modified_silicones.shtml>)（既取得の本文：同一表示名の分岐型ポリエーテル変性シリコーン。W/Si乳化のメーカー例） | 範囲を限定 | 油中水型（シリコーン油）の原料例に見出しも限定。 |
| ポリエチレングリコール-20グリセリル | 用途 (U1,S1,S2→U1,S1,S2) | 採録表示の原料組成・化粧品用途 | [製品メーカー発表の原料一覧](<https://prtimes.jp/main/html/rd/p/000000143.000089283.html>)（照合不能：成分表示から配合目的は確認できない）／[PEG-20 Glyceryl Stearate 登録名](<https://precision.fda.gov/ginas/app/ui/substances/52a87738-fc7a-41dc-8840-84fd0c1d43e4>)（直接本文：脂肪酸を含むステアリン酸PEG-20グリセリルの別物質） | 判断保留 | 脂肪酸エステル名の粒度の違いを同一物質とみなさず、現行の確認中表示を維持。 |
| ポリエチレングリコール/ポリオキシプロピレン-20/22ブチルエーテルジメチコン | 構造 (S1→S1) | ジメチコンにポリエーテル鎖の付いた原料 | [KF-6012 INCI／Features](<https://www.shinetsusilicone-global.com/products/personalcare/products/polyether_modified_silicones.shtml>)（既取得の本文：ポリエーテル変性シリコーン、肌感触の調整および乳化に使う原料例） | 範囲を限定 | 個別の水・油への物性の変化を推測で記載しない。 |
| ポリエチレングリコール/ポリオキシプロピレン-20/22ブチルエーテルジメチコン | 作用対象 (U1,S2→U1,S2) | メーカーの原料例で製品中の水と油を乳化する | [KF-6012 INCI／Descriptions](<https://www.shinetsusilicone-global.com/guide/cosme/products/kf-6012/>)（直接本文：同一INCIと乳化剤・texture modifier の用途） | 追加出典で支持 | 当該規格の例として見出しに記載。 |
| ポリエチレングリコール/ポリオキシプロピレン-20/22ブチルエーテルジメチコン | 用途 (U1,S2→U1,S2) | 製剤の使用感を調整する同一原料例 | [KF-6012 INCI／Descriptions](<https://www.shinetsusilicone-global.com/guide/cosme/products/kf-6012/>)（直接本文：同一INCIと乳化剤・texture modifier の用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリエチレングリコール/ポリオキシプロピレン-300/55コポリマー | 構造 (S1→S1) | ポリエチレングリコールとポリオキシプロピレンの共重合体 | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=7337>)（直接本文：ポリオキシエチレン／ポリオキシプロピレンのブロック共重合体構造と洗浄剤の用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリエチレングリコール/ポリオキシプロピレン-300/55コポリマー | 作用対象 (U1,S2→U1,S2) | 製品の中の成分の界面に働く界面活性剤 | [PDF290ページ PEG/PPG-300/55 COPOLYMER の行](<https://ec.europa.eu/health/archive/ph_risk/committees/sccp/documents/out123cm_en.pdf#page=290>)（既取得の本文：同一INCIの化粧品でのsurfactant（主要作用分類）） | 範囲を限定 | 特定処方での機能を一般分類から推定しない。 |
| ポリエチレングリコール/ポリオキシプロピレン-300/55コポリマー | 用途 (→U1,S3) | 化粧品用途に洗浄が明記される | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=7337>)（直接本文：ポリオキシエチレン／ポリオキシプロピレンのブロック共重合体構造と洗浄剤の用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリエチレングリコール/ポリオキシプロピレン/ポリブチレングリコール-8/5/3グリセリン | 構造 (S1→S1) | グリセリンを土台に三種類の繰り返し単位を含む鎖 | [PDF41頁の④ 図・WILBRIDE S-753表](<https://www.nof.co.jp/files/business/oleo/english/catalog.pdf#page=41>)（直接本文：グリセリン骨格とEO/PO/BO 8/5/3。トコフェロールを含む別グレードではない） | 追加出典で支持 | 鎖が三種類それぞれ別ではなく、単位が三種。 |
| ポリエチレングリコール/ポリオキシプロピレン/ポリブチレングリコール-8/5/3グリセリン | 作用対象 (U1,S2→U1,S2) | 化粧品中の水分を保持する | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/11304/peg-ppg-polybutylene-glycol-8-5-3-glycerin/>)（既取得の本文：化粧品中の水分を保持する） | 現行で支持 |  |
| ポリエチレンワックス | 構造 (S1→S1) | エチレン重合体のワックスの規格例 | [ハイワックスとは・低分子量ポリエチレン](<https://jp.mitsuichemicals.com/jp/special/hi-wax/index.htm>)（既取得の本文：ポリエチレンの低分子量ワックス） | 現行で支持 |  |
| ポリエチレンワックス | 作用対象 (U1,S2→U1,S2) | 化粧料用粒子からなる粉体の感触調整例 | [段落0007–0009・請求項4](<https://patents.google.com/patent/JP2003201216A/ja>)（直接本文：化粧料用粒子の基材に用い、サラサラの手触りに関わるワックスの例） | 範囲を限定 | 特許の粒子設計例に限定。 |
| ポリオキシエチレン・ポリオキシプロピレンジメチルエーテル | 構造 (S1→S1) | ポリオキシエチレン／ポリオキシプロピレン部分、両端のメチルエーテル | [一般式I・POE/POPジメチルエーテルの規格列挙、処方例3](<https://patents.google.com/patent/JP5927328B2/ja>)（直接本文：両端のメチルエーテル、複数のEO/PO規格と14/7の正確な名称） | 現行で支持 |  |
| ポリオキシエチレン・ポリオキシプロピレンジメチルエーテル | 作用対象 (U1,S2→U1,S2) | 14/7規格の整肌用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/11191/peg-ppg-14-7-dimethyl-ether/>)（既取得の本文：14/7規格の整肌用途） | 範囲を限定 | 他の付加規格や発明の洗い落とし機能と混同しない。 |
| ポリオキシエチレン・ポリオキシプロピレンジメチルエーテル | 規格 (S3→S3) | 繰り返し単位数が異なる規格 | [一般式I・POE/POPジメチルエーテルの規格列挙、処方例3](<https://patents.google.com/patent/JP5927328B2/ja>)（直接本文：両端のメチルエーテル、複数のEO/PO規格と14/7の正確な名称） | 現行で支持 |  |
| ポリオキシエチレン・ポリオキシプロピレンジメチルエーテル | 限定 (N1,N2→N1,N2) | 選択名称でまとめたものは同一の付加モル数・原料規格とは限らない | [原料名称・規格または製品表示](<https://patents.google.com/patent/JP5927328B2/ja>)（既取得の本文：特定された付加規格の用例を示す。） | 記録上の注意 | 分類・画面表示の編集上の注記。異なる規格の用途を同一と扱わない。 |
| ポリオキシエチレン・ポリオキシプロピレンセチルエーテル | 構造 (S1→S1) | セチルアルコール骨格にポリオキシエチレン／ポリオキシプロピレン部分 | [PDF63頁④構造式およびユニセーフ20P-4、5P-4の行](<https://www.nof.co.jp/files/product/catalog/sogo/20190501.pdf#page=63>)（既取得の本文：セチルエーテルにEO・POが付き、繰り返し単位数が異なる規格） | 現行で支持 |  |
| ポリオキシエチレン・ポリオキシプロピレンセチルエーテル | 作用対象 (U1,S2→U1,S2) | PPG-4セテス-20の油水乳化用途 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/13070/ppg-4-ceteth-20/>)（既取得の本文：PPG-4セテス-20の油水乳化用途） | 範囲を限定 | 系列全体の乳化用途と断定しない。 |
| ポリオキシエチレン・ポリオキシプロピレンセチルエーテル | 規格 (S3→S3) | EO・POの付加数が異なる原料規格 | [PDF63頁④構造式およびユニセーフ20P-4、5P-4の行](<https://www.nof.co.jp/files/product/catalog/sogo/20190501.pdf#page=63>)（既取得の本文：セチルエーテルにEO・POが付き、繰り返し単位数が異なる規格） | 現行で支持 |  |
| ポリオキシエチレン・ポリオキシプロピレンセチルエーテル | 限定 (N1,N2→N1,N2) | 選択名称でまとめたものは同一の付加モル数・原料規格とは限らない | [原料名称・規格または製品表示](<https://www.nof.co.jp/files/product/catalog/sogo/20190501.pdf#page=63>)（既取得の本文：特定された付加規格の用例を示す。） | 記録上の注意 | 分類・画面表示の編集上の注記。異なる規格の用途を同一と扱わない。 |
| ポリオキシエチレン・ポリオキシプロピレンデシルテトラデシルエーテル | 構造 (S1→S1) | デシルテトラデシル骨格にEO・PO部分のあるエーテル系列 | [PDF22頁 BLAUNON DC-620 行の組成欄](<https://blaunon.co.jp/wp/wp-content/uploads/2022/08/4e56ec8b3ac80b94af997b175d1a4f21.pdf#page=22>)（既取得の本文：デシルテトラデシルエーテル、EO・PO部分） | 範囲を限定 | 個別の油への溶解度を推定しない。 |
| ポリオキシエチレン・ポリオキシプロピレンデシルテトラデシルエーテル | 作用対象 (U1,S2→U1,S2) | メーカー原料DC-620の製剤の乳化用途 | [同じ行の用途中「乳化剤、分散剤、可溶化剤、香粧品原料」](<https://blaunon.co.jp/wp/wp-content/uploads/2022/08/4e56ec8b3ac80b94af997b175d1a4f21.pdf#page=22>)（既取得の本文：同じ規格を香粧品の乳化・可溶化用途に使用） | 範囲を限定 | メーカー規格に限定。 |
| ポリオキシエチレン・ポリオキシプロピレンデシルテトラデシルエーテル | 用途 (U1,S2→U1,S2) | メーカー原料DC-620の可溶化用途 | [同じ行の用途中「乳化剤、分散剤、可溶化剤、香粧品原料」](<https://blaunon.co.jp/wp/wp-content/uploads/2022/08/4e56ec8b3ac80b94af997b175d1a4f21.pdf#page=22>)（既取得の本文：同じ規格を香粧品の乳化・可溶化用途に使用） | 現行で支持 |  |
| ポリオキシエチレン・ポリオキシプロピレンデシルテトラデシルエーテル | 規格 (N1→N1) | BLAUNON DC-620が同じ系列原料の例 | [PDF22頁 BLAUNON DC-620 行の組成欄](<https://blaunon.co.jp/wp/wp-content/uploads/2022/08/4e56ec8b3ac80b94af997b175d1a4f21.pdf#page=22>)（既取得の本文：デシルテトラデシルエーテル、EO・PO部分） | 現行で支持 |  |
| ポリオキシエチレン・ポリオキシプロピレンデシルテトラデシルエーテル | 限定 (N2→N2) | 当該資料のDC-620行にEO/PO平均付加数の記載なし | [PDF22頁 BLAUNON DC-620 行の組成欄](<https://blaunon.co.jp/wp/wp-content/uploads/2022/08/4e56ec8b3ac80b94af997b175d1a4f21.pdf#page=22>)（既取得の本文：デシルテトラデシルエーテル、EO・PO部分） | 範囲を限定 | 名称から絶対に判別できないとは言わず、引用元での記載範囲を示す。 |
| ポリオキシエチレン・ポリオキシプロピレンブチルエーテル | 構造 (S1→S1) | ブタノールの端とポリオキシエチレン／ポリオキシプロピレン部分 | [PDF63頁④アルキルエーテル一般式・50MBのブチルエーテル行](<https://www.nof.co.jp/files/product/catalog/sogo/20190501.pdf#page=63>)（既取得の本文：ブタノール構造の端とEO・PO部分、原料系列の可溶化用途） | 現行で支持 |  |
| ポリオキシエチレン・ポリオキシプロピレンブチルエーテル | 用途 (U1,S2→U1,S2) | 原料メーカーの系列資料に可溶化用途がある | [PDF63頁④アルキルエーテル一般式・50MBのブチルエーテル行](<https://www.nof.co.jp/files/product/catalog/sogo/20190501.pdf#page=63>)（既取得の本文：ブタノール構造の端とEO・PO部分、原料系列の可溶化用途） | 範囲を限定 | メーカー資料に載った系列内の用途であり、全規格が同じではない。 |
| ポリオキシエチレン・ポリオキシプロピレンブチルエーテル | 作用対象 (U1,S2→U1,S2) | PPG-17ブテス-17の整肌用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/12896/ppg-17-buteth-17/>)（既取得の本文：PPG-17ブテス-17の整肌用途） | 範囲を限定 | 整肌を同一規格に限定。 |
| ポリオキシエチレン・ポリオキシプロピレンブチルエーテル | 限定 (N1,N2→N1,N2) | 選択名称でまとめたものは同一の付加モル数・原料規格とは限らない | [原料名称・規格または製品表示](<https://www.nof.co.jp/files/product/catalog/sogo/20190501.pdf#page=63>)（既取得の本文：特定された付加規格の用例を示す。） | 記録上の注意 | 分類・画面表示の編集上の注記。異なる規格の用途を同一と扱わない。 |
| ポリオキシエチレン・メチルポリシロキサン共重合体 | 構造 (S1→S1) | シリコーン骨格にポリオキシエチレンを付けた系列 | [ポリエーテル変性シリコーン：KF-6015、6017の構造図・INCI行](<https://www.silicone.jp/catalog/pdf/pc_j.pdf>)（既取得の本文：シリコーン骨格、ポリオキシエチレン変性、PEG-3/PEG-10の異なる付加規格） | 現行で支持 |  |
| ポリオキシエチレン・メチルポリシロキサン共重合体 | 作用対象 (U1,S2→U1,S2) | 油の中に水を分散させる油中水型乳化の例 | [(e) シリコーン系界面活性剤とKF-6015／6017の市販例](<https://patents.google.com/patent/JP5666817B2/ja>)（直接本文：同じ共重合体を油中水型の乳化剤として明示） | 範囲を限定 | 一般乳化用途を当該特許で明示された向きに限定。 |
| ポリオキシエチレン・メチルポリシロキサン共重合体 | 規格 (S3→S3) | ポリオキシエチレン部分の長さが異なる規格 | [ポリエーテル変性シリコーン：KF-6015、6017の構造図・INCI行](<https://www.silicone.jp/catalog/pdf/pc_j.pdf>)（既取得の本文：シリコーン骨格、ポリオキシエチレン変性、PEG-3/PEG-10の異なる付加規格） | 範囲を限定 | 原料による鎖の位置の差をこの重合体の全規格の特性とはしない。 |
| ポリオキシエチレンアラキジルエーテル | 構造 (S1→S1) | アラキジルアルコールにポリオキシエチレン鎖が結合 | [ARACHIDETH-20／Substance information](<https://cosmileeurope.eu/inci/detail/1106/arachideth-20/>)（既取得の本文：アラキジルアルコールのポリエチレングリコールエーテル。数字は平均EO単位数） | 現行で支持 |  |
| ポリオキシエチレンアラキジルエーテル | 構造 (S1→S1) | アラキジルアルコールの長い炭素鎖 | [Formula／Other names／InChI](<https://webbook.nist.gov/cgi/cbook.cgi?ID=629-96-9>)（直接本文：アラキジルアルコールは直鎖炭素20個の1-エイコサノール） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシエチレンアラキジルエーテル | 作用対象 (U1,S2→U1,S2) | アラキデス-20の油水乳化用途 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/1106/arachideth-20/>)（既取得の本文：アラキデス-20の油水乳化用途） | 範囲を限定 | 見出しも確認の取れた20規格に限定。 |
| ポリオキシエチレンアラキジルエーテル | 作用対象 (U1,S2→U1,S2) | アラキデス-20の洗浄用途 | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/1106/arachideth-20/>)（既取得の本文：アラキデス-20の洗浄用途） | 現行で支持 |  |
| ポリオキシエチレンアラキジルエーテル | 限定 (N1→N1) | 収録製品で確認したアラキデス-20表記 | なし | 記録上の注意 | 収録対象の注記。原料の性質を述べる主張ではない。 |
| ポリオキシエチレンアラキジルエーテル | 規格 (N2→N2) | 20は平均の繰り返し単位数 | [ARACHIDETH-20／Substance information](<https://cosmileeurope.eu/inci/detail/1106/arachideth-20/>)（既取得の本文：アラキジルアルコールのポリエチレングリコールエーテル。数字は平均EO単位数） | 現行で支持 |  |
| ポリオキシエチレンアルキル(12~15)エーテルリン酸(8E.O.) | 構造 (S1→S1) | C12–15、ポリオキシエチレン、リン酸エステルの構造 | [外原規PDF2467頁の本品の定義・8E.O.欄](<https://www.pmda.go.jp/files/000240227.pdf#page=2467>)（既取得の本文：C12–15、ポリオキシエチレン部分8、リン酸エステル） | 範囲を限定 | 医薬部外品の定義として記載。 |
| ポリオキシエチレンアルキル(12~15)エーテルリン酸(8E.O.) | 作用対象 (U1,S2→U1,S2) | 水中油型クリームへの処方例、単独での乳化能は示さない | [実施例26：クリーム 成分1–6と標題・調製](<https://patents.google.com/patent/JP2022075265A/ja>)（直接本文：他の界面活性剤を含む乳化クリームに同じ8E.O.を配合） | 範囲を限定 | 実施例にある他成分との併用を本文に記載。 |
| ポリオキシエチレンイソセチルエーテル | 構造 (S1→S1) | イソセチルアルコールにポリオキシエチレンを付けた系列 | [ISOCETETH-20 の成分情報](<https://cosmileeurope.eu/inci/detail/7394/isoceteth-20/>)（既取得の本文：同一INCIとcetyl ether系列の繰り返し単位）／[エーテル型・ポリオキシエチレンイソセチルエーテル EMALEX 1600系](<https://www.nihon-emulsion.co.jp/products/emalex>)（既取得の本文：メーカーがイソセチル系列として示した組成） | 現行で支持 |  |
| ポリオキシエチレンイソセチルエーテル | 作用対象 (U1,S2→U1,S2) | イソセテス-20の油と水の乳化用途 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/7394/isoceteth-20/>)（既取得の本文：イソセテス-20の油と水の乳化用途） | 範囲を限定 | 特定規格に見出しを限定。 |
| ポリオキシエチレンイソセチルエーテル | 作用対象 (U1,S2→U1,S2) | イソセテス-20の洗浄用途 | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/7394/isoceteth-20/>)（既取得の本文：イソセテス-20の洗浄用途） | 現行で支持 |  |
| ポリオキシエチレンイソセチルエーテル | 限定 (N1,N2→N1,N2) | 選択名称でまとめたものは同一の付加モル数・原料規格とは限らない | [原料名称・規格または製品表示](<https://www.nihon-emulsion.co.jp/products/emalex>)（既取得の本文：特定された付加規格の用例を示す。） | 記録上の注意 | 分類・画面表示の編集上の注記。異なる規格の用途を同一と扱わない。 |
| ポリオキシエチレンオクチルドデシルエーテル | 構造 (S1→S1) | オクチルドデシル部分とポリオキシエチレン部分をエーテルで結合 | [EMALEX OD-20：組成・表示名称](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20OD-20>)（既取得の本文：オクチルドデセス-20、ポリオキシエチレンオクチルドデシルエーテル） | 現行で支持 |  |
| ポリオキシエチレンオクチルドデシルエーテル | 作用対象 (U1,S2→U1,S2) | OD-20の化粧品の乳化用途 | [特徴・主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20OD-20>)（既取得の本文：OD-20の化粧品の乳化用途） | 範囲を限定 | 見出しを確認した20規格の例に限定。 |
| ポリオキシエチレンオクチルドデシルエーテル | 作用対象 (U1,S2→U1,S2) | OD-20の可溶化用途 | [特徴・主用途](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20OD-20>)（既取得の本文：OD-20の可溶化用途） | 現行で支持 |  |
| ポリオキシエチレンオクチルドデシルエーテル | 限定 (N1,N2→N1,N2) | 選択名称でまとめたものは同一の付加モル数・原料規格とは限らない | [原料名称・規格または製品表示](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20OD-20>)（既取得の本文：特定された付加規格の用例を示す。） | 記録上の注意 | 分類・画面表示の編集上の注記。異なる規格の用途を同一と扱わない。 |
| ポリオキシエチレンコカミド | 構造 (S1→S1) | ヤシ油脂肪酸のアミドとポリオキシエチレン部分 | [表1 PEG-6、PEG-11 Cocamide 行](<https://cir-safety.org/sites/default/files/alkfat062019FR.pdf#page=11>)（直接本文：ヤシ由来脂肪酸のアミド、PEG付加数の違い。6は乳化、11は乳化・洗浄） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシエチレンコカミド | 規格 (S2→S2) | 平均付加数の異なるPEG-6・PEG-11規格 | [表1 PEG-6、PEG-11 Cocamide 行](<https://cir-safety.org/sites/default/files/alkfat062019FR.pdf#page=11>)（直接本文：ヤシ由来脂肪酸のアミド、PEG付加数の違い。6は乳化、11は乳化・洗浄） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシエチレンコカミド | 作用対象 (U1,S2→U1,S2) | PEG-6およびPEG-11の乳化用途 | [表1 PEG-6、PEG-11 Cocamide 行](<https://cir-safety.org/sites/default/files/alkfat062019FR.pdf#page=11>)（直接本文：ヤシ由来脂肪酸のアミド、PEG付加数の違い。6は乳化、11は乳化・洗浄） | 範囲を限定 | 欧州のデータベースだけに依存せず、科学評価の成分別表で確認。 |
| ポリオキシエチレンコカミド | 用途 (U1,S2→U1,S2) | PEG-11の洗浄用途 | [表1 PEG-6、PEG-11 Cocamide 行](<https://cir-safety.org/sites/default/files/alkfat062019FR.pdf#page=11>)（直接本文：ヤシ由来脂肪酸のアミド、PEG付加数の違い。6は乳化、11は乳化・洗浄） | 追加出典で支持 | 表1のPEG-6の乳化とPEG-11の洗浄を分け、後者の出典同定を明確にした。 |
| ポリオキシエチレンコカミド | 限定 (N1,N2→N1,N2) | 選択名称でまとめたものは同一の付加モル数・原料規格とは限らない | [原料名称・規格または製品表示](<https://cosmileeurope.eu/inci/detail/10946/peg-6-cocamide/>)（既取得の本文：特定された付加規格の用例を示す。） | 記録上の注意 | 分類・画面表示の編集上の注記。異なる規格の用途を同一と扱わない。 |
| ポリオキシエチレンコレステリルエーテル | 構造 (S1→S1) | コレステロールとポリオキシエチレン部分 | [CS系 起源と構造図・規格表のCS-5特徴欄](<https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=7>)（直接本文：コレステロールにEOを付加、各規格の例。シリーズの乳化・可溶化） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシエチレンコレステリルエーテル | 作用対象 (U1,S2→U1,S2) | メーカーの同じ系列の乳化用途 | [CS系 起源と構造図・規格表のCS-5特徴欄](<https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=7>)（直接本文：コレステロールにEOを付加、各規格の例。シリーズの乳化・可溶化） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシエチレンコレステリルエーテル | 用途 (U1,S2→U1,S2) | メーカーの同じ系列の可溶化用途 | [CS系 起源と構造図・規格表のCS-5特徴欄](<https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=7>)（直接本文：コレステロールにEOを付加、各規格の例。シリーズの乳化・可溶化） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシエチレンコレステリルエーテル | 限定 (N1,N2→N1,N2) | 選択名称でまとめたものは同一の付加モル数・原料規格とは限らない | [原料名称・規格または製品表示](<https://www.nihon-emulsion.co.jp/products/emalex>)（既取得の本文：特定された付加規格の用例を示す。） | 記録上の注意 | 分類・画面表示の編集上の注記。異なる規格の用途を同一と扱わない。 |
| ポリオキシエチレンジメチコン | 構造 (S1→S1) | ジメチコンとポリオキシエチレン部分 | [PEG-10 DIMETHICONE Substance information](<https://cosmileeurope.eu/inci/detail/10333/peg-10-dimethicone/>)（既取得の本文：ポリジメチルシロキサンとポリエチレングリコールの誘導体） | 現行で支持 |  |
| ポリオキシエチレンジメチコン | 作用対象 (U1,S2→U1,S2) | PEG-10ジメチコンの整肌用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/10333/peg-10-dimethicone/>)（既取得の本文：PEG-10ジメチコンの整肌用途） | 範囲を限定 | 特定INCIの用途に見出しを合わせる。 |
| ポリオキシエチレンジメチコン | 作用対象 (U1,S2→U1,S2) | PEG-10ジメチコンの毛髪コンディショニング用途 | [HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/10333/peg-10-dimethicone/>)（既取得の本文：PEG-10ジメチコンの毛髪コンディショニング用途） | 現行で支持 |  |
| ポリオキシエチレンジメチコン | 規格 (S3→S3) | 平均単位数の異なるPEG-3、PEG-10の例 | [Parameter表 KF-6015、KF-6017](<https://www.shinetsusilicone-global.com/guide/cosme/products/kf-6017/>)（直接本文：PEG-3およびPEG-10ジメチコンの製品例） | 追加出典で支持 | 漠然と性質が変わるとは書かず、構成に規格差があると説明。 |
| ポリオキシエチレンジメチコン | 限定 (N1,N2→N1,N2) | 選択名称でまとめたものは同一の付加モル数・原料規格とは限らない | [原料名称・規格または製品表示](<https://cosmileeurope.eu/inci/detail/10333/peg-10-dimethicone/>)（既取得の本文：特定された付加規格の用例を示す。） | 記録上の注意 | 分類・画面表示の編集上の注記。異なる規格の用途を同一と扱わない。 |
| ポリオキシエチレンステアリルエーテル | 構造 (S1→S1) | ステアリルアルコールにポリオキシエチレン部分を結びつける | [EMALEX 600系 起源・構造式・602行の特徴（系列全般）](<https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=5>)（直接本文：ステアリルアルコールのEOエーテル。付加モル数により系列に乳化・分散・増粘用途がある。主な化粧品用途は乳化） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシエチレンステアリルエーテル | 作用対象 (U1,S2→U1,S2) | 主な化粧品での用途は油と水の乳化 | [EMALEX 600系 起源・構造式・602行の特徴（系列全般）](<https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=5>)（直接本文：ステアリルアルコールのEOエーテル。付加モル数により系列に乳化・分散・増粘用途がある。主な化粧品用途は乳化） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシエチレンステアリルエーテル | 用途 (S2→S3) | 付加モル数により原料メーカーの系列例として分散・増粘 | [EMALEX 600系 起源・構造式・602行の特徴（系列全般）](<https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=5>)（直接本文：ステアリルアルコールのEOエーテル。付加モル数により系列に乳化・分散・増粘用途がある。主な化粧品用途は乳化） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシエチレンステアリルエーテル | 限定 (N1,N2→N1,N2) | 選択名称でまとめたものは同一の付加モル数・原料規格とは限らない | [原料名称・規格または製品表示](<https://www.nihon-emulsion.co.jp/products/emalex>)（既取得の本文：特定された付加規格の用例を示す。） | 記録上の注意 | 分類・画面表示の編集上の注記。異なる規格の用途を同一と扱わない。 |
| ポリオキシエチレンステアリルエーテルリン酸 | 構造 (S1→S1) | ステアリル系アルコールにポリオキシエチレンとリン酸由来部分が付く系列 | [STEARETH-3 PHOSPHATE／Substance information、SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/15500/steareth-3-phosphate/>)（既取得の本文：ステアリル系のPEGエーテルとリン酸由来部分。3規格は洗浄） | 現行で支持 |  |
| ポリオキシエチレンステアリルエーテルリン酸 | 作用対象 (U1,S2→U1,S2) | ステアレス-10リン酸の乳化の例 | [STEARETH-10 PHOSPHATE／SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/28967/steareth-10-phosphate/>)（既取得の本文：10規格は油水の乳化） | 範囲を限定 | 用途見出しも規格例に限定。 |
| ポリオキシエチレンステアリルエーテルリン酸 | 用途 (U1,S2→U1,S2) | ステアレス-3リン酸の洗浄の例 | [STEARETH-3 PHOSPHATE／Substance information、SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/15500/steareth-3-phosphate/>)（既取得の本文：ステアリル系のPEGエーテルとリン酸由来部分。3規格は洗浄） | 現行で支持 |  |
| ポリオキシエチレンセチルエーテル | 構造 (S1→S1) | セチルアルコールとポリオキシエチレン部分を結合 | [組成・表示名称・特徴・主用途（化粧品）](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20PA-10>)（直接本文：セチルアルコールのポリオキシエチレンエーテル。乳化・可溶化用途は化粧品でクリームなど） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシエチレンセチルエーテル | 作用対象 (U1,S2→U1,S2) | 化粧品のメーカー例セテス-10の乳化 | [組成・表示名称・特徴・主用途（化粧品）](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20PA-10>)（直接本文：セチルアルコールのポリオキシエチレンエーテル。乳化・可溶化用途は化粧品でクリームなど） | 追加出典で支持 | 片方の性質や配合の対象を推定せず化粧品用途を確認。 |
| ポリオキシエチレンセチルエーテル | 用途 (U1,S2→U1,S2) | 同じ規格の可溶化 | [組成・表示名称・特徴・主用途（化粧品）](<https://www.nihon-emulsion.co.jp/products/detail/EMALEX%20PA-10>)（直接本文：セチルアルコールのポリオキシエチレンエーテル。乳化・可溶化用途は化粧品でクリームなど） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシエチレンセチルエーテル | 限定 (N1,N2→N1,N2) | 選択名称でまとめたものは同一の付加モル数・原料規格とは限らない | [原料名称・規格または製品表示](<https://www.nihon-emulsion.co.jp/products/emalex>)（既取得の本文：特定された付加規格の用例を示す。） | 記録上の注意 | 分類・画面表示の編集上の注記。異なる規格の用途を同一と扱わない。 |
| ポリオキシエチレンセチルエーテルリン酸 | 構造 (S1→S1) | セチルエーテルのポリオキシエチレンとリン酸の系列 | [油中水型乳化化粧料の成分（B）以外の界面活性剤の段落](<https://patents.google.com/patent/JP5705521B2/ja>)（直接本文：化粧料に配合できるアニオン性界面活性剤のポリオキシエチレンアルキルエーテルリン酸エステルの例に同じ名称を明記） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシエチレンセチルエーテルリン酸 | 規格 (S2→S3) | 5E.O.ナトリウム塩は医薬品添加剤規格 | [日本医薬品添加剤協会の表題・公定書JPE2018・用途欄（Shift-JISで確認）](<https://www.jpec.gr.jp/detail%3Dnormal%26date%3Dsafetydata/ha/dapo19.html>)（既取得の本文：ナトリウム塩5E.O.は医薬品添加剤規格であり、乳化剤と明記） | 範囲を限定 | あらゆる塩の化粧品用途をこの資料から主張しない。 |
| ポリオキシエチレンセチルエーテルリン酸 | 作用対象 (U1,S2→S3) | 同じ添加剤規格で乳化に用いる例 | [日本医薬品添加剤協会の表題・公定書JPE2018・用途欄（Shift-JISで確認）](<https://www.jpec.gr.jp/detail%3Dnormal%26date%3Dsafetydata/ha/dapo19.html>)（既取得の本文：ナトリウム塩5E.O.は医薬品添加剤規格であり、乳化剤と明記） | 範囲を限定 | 特許の化粧品の成分候補とは分けて記載。 |
| ポリオキシエチレンセチルエーテルリン酸 | 用途 (→U1,S2) | 化粧品の油中水型処方での界面活性剤の候補 | [油中水型乳化化粧料の成分（B）以外の界面活性剤の段落](<https://patents.google.com/patent/JP5705521B2/ja>)（直接本文：化粧料に配合できるアニオン性界面活性剤のポリオキシエチレンアルキルエーテルリン酸エステルの例に同じ名称を明記） | 追加出典で支持 | 特許の配合候補であり、実製品の配合・機能を断定しない。 |
| ポリオキシエチレンセテアリルエーテル | 構造 (S1→S1) | 二種のアルコールの混合物を基にしたポリオキシエチレンエーテル | [CETEARETH-25／Substance information](<https://cosmileeurope.eu/inci/detail/2869/ceteareth-25/>)（既取得の本文：セテアリルアルコールのPEGエーテル、25はEOの平均単位数）／[Name／Background information](<https://cosmileeurope.eu/inci/detail/2895/cetearyl-alcohol/>)（直接本文：セテアリルアルコールはセチルおよびステアリルアルコールの混合物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシエチレンセテアリルエーテル | 作用対象 (U1,S2→U1,S2) | 当該25規格の油水乳化用途 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/2869/ceteareth-25/>)（既取得の本文：当該25規格の油水乳化用途） | 範囲を限定 | 他の付加数の規格と区別して見出しにも記載。 |
| ポリオキシエチレンセテアリルエーテル | 作用対象 (U1,S2→U1,S2) | 当該25規格の洗浄用途 | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/2869/ceteareth-25/>)（既取得の本文：当該25規格の洗浄用途） | 現行で支持 |  |
| ポリオキシエチレンセテアリルエーテル | 限定 (N1→N1) | 登録製品ではセテアレス-25とその表記違い | なし | 記録上の注意 | 収録製品に関する表示上の注記。 |
| ポリオキシエチレンセテアリルエーテル | 規格 (N2→N2) | 25はポリオキシエチレンの平均繰り返し単位数 | [CETEARETH-25／Substance information](<https://cosmileeurope.eu/inci/detail/2869/ceteareth-25/>)（既取得の本文：セテアリルアルコールのPEGエーテル、25はEOの平均単位数） | 現行で支持 |  |
| ポリオキシエチレンフィトスタノール | 構造 (S1→S1) | フィトスタノールとポリオキシエチレン部分 | [医薬部外品原料規格 PDF2533頁 定義](<https://www.pmda.go.jp/files/000240227.pdf#page=2533>)（既取得の本文：フィトスタノールに酸化エチレンを付加重合、平均15～30モル） | 範囲を限定 | 原料例を限定せず植物由来の工程を断定しない。 |
| ポリオキシエチレンフィトスタノール | 規格 (S1→S2) | 外原規では平均付加モル数15～30 | [医薬部外品原料規格 PDF2533頁 定義](<https://www.pmda.go.jp/files/000240227.pdf#page=2533>)（既取得の本文：フィトスタノールに酸化エチレンを付加重合、平均15～30モル） | 範囲を限定 | 規格の範囲を化粧品のPEG-25と分ける。 |
| ポリオキシエチレンフィトスタノール | 作用対象 (U1,S2→U1,S3) | PEG-25フィトスタノールの油水乳化用途 | [PEG-25 Phytostanol／SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/17821/peg-25-phytostanol/>)（既取得の本文：PEG-25の化粧品での乳化用途） | 範囲を限定 | 見出しに確認した化粧品規格の例を示す。 |
| ポリオキシエチレンフィトステロール | 構造 (S1→S1) | フィトステロールにポリオキシエチレンを付けた系列 | [PS系 起源、構造式、規格表の特徴](<https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=7>)（直接本文：植物ステロールのEOエーテル。PS系の乳化・可溶化用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシエチレンフィトステロール | 由来 (S1→S1) | フィトステロールは植物のステロール類 | [Definition](<https://webprod.hc-sc.gc.ca/nhpid-bdipsn/ingredReq?id=1656&lang=eng>)（直接本文：フィトステロールとは植物のステロール類の総称） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシエチレンフィトステロール | 作用対象 (U1,S2→U1,S2) | メーカー規格例で油水の乳化 | [PS系 起源、構造式、規格表の特徴](<https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=7>)（直接本文：植物ステロールのEOエーテル。PS系の乳化・可溶化用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシエチレンフィトステロール | 用途 (U1,S2→U1,S2) | メーカー規格例で可溶化 | [PS系 起源、構造式、規格表の特徴](<https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=7>)（直接本文：植物ステロールのEOエーテル。PS系の乳化・可溶化用途） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシエチレンフィトステロール | 限定 (N1,N2→N1,N2) | 選択名称でまとめたものは同一の付加モル数・原料規格とは限らない | [原料名称・規格または製品表示](<https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf>)（既取得の本文：特定された付加規格の用例を示す。） | 記録上の注意 | 分類・画面表示の編集上の注記。異なる規格の用途を同一と扱わない。 |
| ポリオキシエチレンベヘニルエーテル | 構造 (S1→S1) | 炭素22個のベヘニルアルコールにポリオキシエチレン部分 | [BHA系 起源、C22H45の構造式とシリーズの特徴](<https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=7>)（直接本文：ベヘニルアルコールのEOエーテル。製品の乳化剤） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシエチレンベヘニルエーテル | 作用対象 (U1,S2→U1,S2) | メーカー規格例の化粧品の油水乳化 | [BHA系 起源、C22H45の構造式とシリーズの特徴](<https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=7>)（直接本文：ベヘニルアルコールのEOエーテル。製品の乳化剤） | 追加出典で支持 | 特定製剤の分離防止を試験結果なしで断定しない。 |
| ポリオキシエチレンベヘニルエーテル | 限定 (N1,N2→N1,N2) | 選択名称でまとめたものは同一の付加モル数・原料規格とは限らない | [原料名称・規格または製品表示](<https://www.nihon-emulsion.co.jp/products/emalex>)（既取得の本文：特定された付加規格の用例を示す。） | 記録上の注意 | 分類・画面表示の編集上の注記。異なる規格の用途を同一と扱わない。 |
| ポリオキシエチレンポリオキシプロピレングリセリルエーテル(24E.O.)(24P.O.) | 構造 (S1→S1) | グリセリンとポリオキシエチレン・ポリオキシプロピレン | [外原規PDF2592頁の定義](<https://www.pmda.go.jp/files/000240227.pdf#page=2592>)（既取得の本文：グリセリンにEO・POを付加し、それぞれ平均24の医薬部外品規格） | 現行で支持 |  |
| ポリオキシエチレンポリオキシプロピレングリセリルエーテル(24E.O.)(24P.O.) | 規格 (S2→S2) | それぞれ平均付加数24の外原規 | [外原規PDF2592頁の定義](<https://www.pmda.go.jp/files/000240227.pdf#page=2592>)（既取得の本文：グリセリンにEO・POを付加し、それぞれ平均24の医薬部外品規格） | 範囲を限定 | 外原規の規格と用途資料を分ける。 |
| ポリオキシエチレンポリオキシプロピレングリセリルエーテル(24E.O.)(24P.O.) | 作用対象 (U1,S2→U1,S3) | 同一メーカー原料の肌の保湿用途 | [PDF54頁 50TG-32行と主用途](<https://www.nof.co.jp/files/product/catalog/sogo/20190501.pdf#page=54>)（既取得の本文：表示名が同じメーカー規格で保湿剤の用途） | 現行で支持 |  |
| ポリオキシエチレンポリオキシプロピレングリセリルエーテル(24E.O.)(24P.O.) | 用途 (U1,S2→U1,S3) | 同じINCIの製剤中の溶剤用途 | [PPG-24 GLYCERETH-24 SOLVENT](<https://cosmileeurope.eu/inci/detail/12980/ppg-24-glycereth-24/>)（既取得の本文：同一INCIは製剤の他の成分を溶かす） | 現行で支持 |  |
| ポリオキシエチレンメチルエーテルジメチコン | 構造 (S1→S1) | ジメチコンとメチルエーテル型ポリオキシエチレン部分 | [PEG-11 METHYL ETHER DIMETHICONE／Substance information](<https://cosmileeurope.eu/inci/detail/10389/peg-11-methyl-ether-dimethicone/>)（既取得の本文：ジメチコン骨格、メチルエーテルとポリエチレングリコール誘導体） | 現行で支持 |  |
| ポリオキシエチレンメチルエーテルジメチコン | 作用対象 (U1,S2→U1,S2) | PEG-11規格の油水乳化用途 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/10389/peg-11-methyl-ether-dimethicone/>)（既取得の本文：PEG-11規格の油水乳化用途） | 範囲を限定 | 確認できたPEG-11規格に見出しを限定。 |
| ポリオキシエチレンメチルエーテルジメチコン | 作用対象 (U1,S2→U1,S2) | PEG-11規格の整肌用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/10389/peg-11-methyl-ether-dimethicone/>)（既取得の本文：PEG-11規格の整肌用途） | 現行で支持 |  |
| ポリオキシエチレンメチルエーテルジメチコン | 限定 (N1,N2→N1,N2) | 選択名称でまとめたものは同一の付加モル数・原料規格とは限らない | [原料名称・規格または製品表示](<https://cosmileeurope.eu/inci/detail/10389/peg-11-methyl-ether-dimethicone/>)（既取得の本文：特定された付加規格の用例を示す。） | 記録上の注意 | 分類・画面表示の編集上の注記。異なる規格の用途を同一と扱わない。 |
| ポリオキシエチレンメチルグルコシド | 構造 (S1→S1) | グルコース骨格のメチルグルコシドのEO誘導体 | [MGシリーズの構造、MG-10EとMG-20Eの外原規・化粧品表示列](<https://www.nof.co.jp/contents/cosmeticlounge/material/macbiobridemg.html>)（直接本文：メチルグルコシドとEO、平均付加数が異なる10/20規格） | 現行で支持 |  |
| ポリオキシエチレンメチルグルコシド | 作用対象 (U1,S2→U1,S2) | メーカーのメチルグルセス-10原料例で肌の保湿 | [PDF4頁 HUMECTANTS：Glucam E-10と肌への用途（PDF2頁でINCI）](<https://www.lubrizol.com/-/media/Lubrizol/Personal-Care/Documents/Literature/PC-0010-Methyl-Glucoside-Derivatives.pdf#page=4>)（直接本文：同一原料の肌のうるおいを保つ用途） | 追加出典で支持 | 製品の保水の分類と肌の保湿を分けて一次資料を追加。 |
| ポリオキシエチレンメチルグルコシド | 規格 (S3→S3) | 平均付加数が異なる規格 | [MGシリーズの構造、MG-10EとMG-20Eの外原規・化粧品表示列](<https://www.nof.co.jp/contents/cosmeticlounge/material/macbiobridemg.html>)（直接本文：メチルグルコシドとEO、平均付加数が異なる10/20規格） | 現行で支持 |  |
| ポリオキシエチレンメチルグルコシド | 限定 (N1,N2→N1,N2) | 選択名称でまとめたものは同一の付加モル数・原料規格とは限らない | [原料名称・規格または製品表示](<https://www.nof.co.jp/contents/cosmeticlounge/material/macbiobridemg.html>)（既取得の本文：特定された付加規格の用例を示す。） | 記録上の注意 | 分類・画面表示の編集上の注記。異なる規格の用途を同一と扱わない。 |
| ポリオキシエチレンラウリルエーテル | 構造 (S1→S1) | ラウリルアルコールとポリオキシエチレンの部分 | [EMALEX 700系 起源・構造式](<https://www.nihon-emulsion.co.jp/shared/pdf/catalog.pdf#page=6>)（直接本文：ラウリルアルコールのEOエーテル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシエチレンラウリルエーテル | 作用対象 (U1,S2→U1,S2) | ラウレス-5の化粧品での油水乳化 | [エマルゲン106 成分名・LAURETH-5・主な用途](<https://chemical.kao.com/ja/products/B0001906_ja/>)（直接本文：ラウレス-5は化粧品の乳化に使用） | 範囲を限定 | 乳化の規格例を指定。 |
| ポリオキシエチレンラウリルエーテル | 用途 (U1,S2→U1,S3) | ラウレス-4の化粧品での洗浄用途 | [LAURETH-4／SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/8060/laureth-4/>)（直接本文：ラウレス-4は化粧品の洗浄に使用） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシエチレンラウリルエーテル | 限定 (N1,N2→N1,N2) | 選択名称でまとめたものは同一の付加モル数・原料規格とは限らない | [原料名称・規格または製品表示](<https://chemical.kao.com/ja/products/B0001906_ja/>)（既取得の本文：特定された付加規格の用例を示す。） | 記録上の注意 | 分類・画面表示の編集上の注記。異なる規格の用途を同一と扱わない。 |
| ポリオキシエチレンラウリルエーテルリン酸 | 構造 (S1→S1) | ラウリルアルコール由来部分とEO鎖、リン酸部分 | [Sodium Laureth-4 Phosphate／Substance information](<https://cosmileeurope.eu/inci/detail/14868/sodium-laureth-4-phosphate/>)（既取得の本文：ラウリルアルコールのEOエーテルとリン酸、4は平均EO単位、Na塩） | 現行で支持 |  |
| ポリオキシエチレンラウリルエーテルリン酸 | 作用対象 (U1,S2→U1,S2) | ラウレス-4リン酸Naの洗浄 | [SURFACTANT – CLEANSING](<https://cosmileeurope.eu/inci/detail/14868/sodium-laureth-4-phosphate/>)（既取得の本文：ラウレス-4リン酸Naの洗浄） | 範囲を限定 | 洗浄用途とすすぎ性能は区別する。 |
| ポリオキシエチレンラウリルエーテルリン酸 | 作用対象 (U1,S2→U1,S2) | ラウレス-4リン酸Naの油水乳化 | [SURFACTANT – EMULSIFYING](<https://cosmileeurope.eu/inci/detail/14868/sodium-laureth-4-phosphate/>)（既取得の本文：ラウレス-4リン酸Naの油水乳化） | 現行で支持 |  |
| ポリオキシエチレンラウリルエーテルリン酸 | 規格 (N1→N1) | ラウレス-4リン酸NaはEO平均4のNa塩の規格例 | [Sodium Laureth-4 Phosphate／Substance information](<https://cosmileeurope.eu/inci/detail/14868/sodium-laureth-4-phosphate/>)（既取得の本文：ラウリルアルコールのEOエーテルとリン酸、4は平均EO単位、Na塩） | 現行で支持 |  |
| ポリオキシエチレンラウリルエーテルリン酸 | 限定 (N2→N2) | Na塩と他の規格は区別する | [Sodium Laureth-4 Phosphate／Substance information](<https://cosmileeurope.eu/inci/detail/14868/sodium-laureth-4-phosphate/>)（既取得の本文：ラウリルアルコールのEOエーテルとリン酸、4は平均EO単位、Na塩） | 記録上の注意 | 同一名称の整理と原料規格の同一性は別。 |
| ポリオキシブチレン(15)ポリオキシエチレン(44)ジメチルダイマージオールエーテル | 構造 (S1→S1) | ダイマージオールとポリオキシブチレン、ポリオキシエチレン部分 | [成分(B) 一般式・同一44/15規格名、実施例と塗布後のべたつき評価](<https://patents.google.com/patent/JP2026043846A/ja>)（直接本文：ダイマージオール骨格＋BO/EO、ナイアシンアミド配合処方での感触について評価） | 現行で支持 |  |
| ポリオキシブチレン(15)ポリオキシエチレン(44)ジメチルダイマージオールエーテル | 作用対象 (U1,S2→U1,S2) | ナイアシンアミド配合処方における塗布後のべたつき調整 | [成分(B) 一般式・同一44/15規格名、実施例と塗布後のべたつき評価](<https://patents.google.com/patent/JP2026043846A/ja>)（直接本文：ダイマージオール骨格＋BO/EO、ナイアシンアミド配合処方での感触について評価） | 範囲を限定 | 処方全体の例として見出しを限定、使用感の評価を肌の生理作用と言わない。 |
| ポリオキシブチレンポリグリセリンステアリルエーテル | 構造 (S1→S1) | ステアリル基とポリグリセリン・ポリオキシブチレン部分 | [ハイグリオールS-26の定義、乳化組成物1の処方・比較例](<https://patents.google.com/patent/JP4630496B2/ja>)（直接本文：ステアリル基とポリグリセリン・ポリオキシブチレン、配合した乳化組成物） | 範囲を限定 | 由来や油への溶解性を名称で推測しない。 |
| ポリオキシブチレンポリグリセリンステアリルエーテル | 作用対象 (U1,S2→U1,S2) | 混合処方で水と油を乳化する例 | [ハイグリオールS-26の定義、乳化組成物1の処方・比較例](<https://patents.google.com/patent/JP4630496B2/ja>)（直接本文：ステアリル基とポリグリセリン・ポリオキシブチレン、配合した乳化組成物） | 範囲を限定 | 原料単独の効果を示すとはしない。 |
| ポリオキシプロピレン-2コカミド | 構造 (S1→S1) | ヤシ油脂肪酸のアミドとポリオキシプロピレン部分 | [PPG-2 COCAMIDE／Substance information](<https://cosmileeurope.eu/inci/detail/12907/ppg-2-cocamide/>)（既取得の本文：コカミドはヤシ油脂肪酸のアミドで、PPG誘導体） | 現行で支持 |  |
| ポリオキシプロピレン-2コカミド | 作用対象 (U1,S2→U1,S2) | 洗浄用途 | [SURFACTANT – CLEANSING](<https://cosmileeurope.eu/inci/detail/12907/ppg-2-cocamide/>)（既取得の本文：洗浄用途） | 範囲を限定 | 油汚れへの性能まで一般化しない。 |
| ポリオキシプロピレン-2コカミド | 作用対象 (U1,S2→U1,S2) | 製品の粘度を調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/12907/ppg-2-cocamide/>)（既取得の本文：製品の粘度を調整） | 現行で支持 |  |
| ポリオキシプロピレンメチルグルコシド | 構造 (S1→S1) | グルコース骨格のメチルグルコシドのPO誘導体 | [MGシリーズの構造図、品名MG-10P／20P、表示・外原規名称](<https://www.nof.co.jp/contents/cosmeticlounge/material/macbiobridemg.html>)（直接本文：メチルグルコシドとPO部分、10と20の付加規格） | 現行で支持 |  |
| ポリオキシプロピレンメチルグルコシド | 作用対象 (U1,S2→U1,S2) | PPG-10メチルグルコースで肌の保湿 | [PDF4頁 Glucam P-10 HUMECTANTS（PDF2頁のINCI対応）](<https://www.lubrizol.com/-/media/Lubrizol/Personal-Care/Documents/Literature/PC-0010-Methyl-Glucoside-Derivatives.pdf#page=4>)（直接本文：同一規格を肌へうるおいを与える用途に使うメーカー例） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリオキシプロピレンメチルグルコシド | 作用対象 (U1,S2→U1,S2) | 当該PPG-10規格の整肌 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/12852/ppg-10-methyl-glucose-ether/>)（既取得の本文：当該PPG-10規格の整肌） | 範囲を限定 | 見出しも同じ規格の例に限定。 |
| ポリオキシプロピレンメチルグルコシド | 規格 (S3→S3) | ポリオキシプロピレンの平均付加数が異なる規格 | [MGシリーズの構造図、品名MG-10P／20P、表示・外原規名称](<https://www.nof.co.jp/contents/cosmeticlounge/material/macbiobridemg.html>)（直接本文：メチルグルコシドとPO部分、10と20の付加規格） | 現行で支持 |  |
| ポリオキシプロピレンメチルグルコシド | 限定 (N1,N2→N1,N2) | 選択名称でまとめたものは同一の付加モル数・原料規格とは限らない | [原料名称・規格または製品表示](<https://www.nof.co.jp/contents/cosmeticlounge/material/macbiobridemg.html>)（既取得の本文：特定された付加規格の用例を示す。） | 記録上の注意 | 分類・画面表示の編集上の注記。異なる規格の用途を同一と扱わない。 |
| ポリクオタニウム-6 | 構造 (S1→S1) | 正の電荷を持つ合成高分子 | [CHEMISTRY：Definition and Structure、Physical Properties、Method of Manufacture](<https://www.cir-safety.org/sites/default/files/polyqu092021.pdf>)（既取得の本文：水溶性の合成DADMACホモポリマー、4級アンモニウムのプラス電荷） | 現行で支持 |  |
| ポリクオタニウム-6 | 性状 (S1→S1) | 水溶性 | [CHEMISTRY：Definition and Structure、Physical Properties、Method of Manufacture](<https://www.cir-safety.org/sites/default/files/polyqu092021.pdf>)（既取得の本文：水溶性の合成DADMACホモポリマー、4級アンモニウムのプラス電荷） | 現行で支持 |  |
| ポリクオタニウム-6 | 作用対象 (U1,S2→U1,S2) | 髪の帯電防止 | [INTRODUCTION／Cosmetic Use](<https://www.cir-safety.org/sites/default/files/polyqu092021.pdf>)（既取得の本文：化粧品の帯電防止剤・皮膜形成剤。毛髪用製剤での使用を報告） | 現行で支持 |  |
| ポリクオタニウム-6 | 用途 (U1,S2→U1,S2) | 髪の表面の皮膜形成 | [INTRODUCTION／Cosmetic Use](<https://www.cir-safety.org/sites/default/files/polyqu092021.pdf>)（既取得の本文：化粧品の帯電防止剤・皮膜形成剤。毛髪用製剤での使用を報告） | 範囲を限定 | 整髪目的は別の用途分類でもあるため、皮膜が必ずスタイルを保持するという因果説明はしない。 |
| ポリクオタニウム-7 | 構造 (S1→S1) | 正の電荷を持つ部位を含む高分子 | [Name / Description](<https://cosmileeurope.eu/inci/detail/12438/polyquaternium-7/>)（既取得の本文：アクリルアミドと塩化ジアリルジメチルアンモニウムの正電荷を持つ共重合体） | 現行で支持 |  |
| ポリクオタニウム-7 | 作用対象 (U1,S2→U1,S2) | 髪などに薄い膜を形成 | [FILM FORMING](<https://cosmileeurope.eu/inci/detail/12438/polyquaternium-7/>)（既取得の本文：髪などに薄い膜を形成） | 現行で支持 |  |
| ポリクオタニウム-7 | 作用対象 (U1,S2→U1,S2) | 髪の静電気を抑える | [ANTISTATIC](<https://cosmileeurope.eu/inci/detail/12438/polyquaternium-7/>)（既取得の本文：髪の静電気を抑える） | 範囲を限定 | 髪の広がりを抑える個別性能を用途一覧だけから断定しない。 |
| ポリクオタニウム-10 | 構造 (S1→S1) | セルロース骨格と正電荷 | [製品概要、INCI、Benefits／Applications](<https://www.dow.com/en-us/pdp.ucare-polymer-jr-400.084959z.html>)（直接本文：セルロース骨格、カチオン性、水溶性。髪をとかしやすくする毛髪製剤の原料例） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリクオタニウム-10 | 性状 (S1→S1) | 水溶性 | [製品概要、INCI、Benefits／Applications](<https://www.dow.com/en-us/pdp.ucare-polymer-jr-400.084959z.html>)（直接本文：セルロース骨格、カチオン性、水溶性。髪をとかしやすくする毛髪製剤の原料例） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリクオタニウム-10 | 作用対象 (U1,S2→U1,S2) | メーカー原料のヘアケア製品で指通り改善 | [製品概要、INCI、Benefits／Applications](<https://www.dow.com/en-us/pdp.ucare-polymer-jr-400.084959z.html>)（直接本文：セルロース骨格、カチオン性、水溶性。髪をとかしやすくする毛髪製剤の原料例） | 追加出典で支持 | ぬれた髪・乾いた髪それぞれの試験結果を引用ページが明示していないため、一般のとかしやすさに限定。 |
| ポリグリセリル-4ラウリルエーテル | 構造 (S1→S1) | グリセリン重合部分とラウリルアルコール由来部分 | [Substance information（polyglyceryl、lauryl、ether）](<https://cosmileeurope.eu/inci/detail/12219/polyglyceryl-4-lauryl-ether/>)（既取得の本文：重合グリセリンの部分、ラウリルアルコール由来部分のあるエーテル） | 範囲を限定 | 個別の水への溶解性を出典外で断定しない。 |
| ポリグリセリル-4ラウリルエーテル | 作用対象 (U1,S2→U1,S2) | 製品の油水乳化 | [SURFACTANT – EMULSIFYING](<https://cosmileeurope.eu/inci/detail/12219/polyglyceryl-4-lauryl-ether/>)（既取得の本文：製品の油水乳化） | 現行で支持 |  |
| ポリソルベート65 | 構造 (S1→S1) | ソルビトールやソルビタンなどを基にした脂肪酸とEOを含む混合物 | [DEFINITION／Structural formula](<https://www.fao.org/fileadmin/user_upload/jecfa_additives/docs/Monograph1/Additive-324.pdf#page=1>)（直接本文：ソルビトール・無水物、ステアリン酸、EOの混合原料組成（食品添加物規格）） | 追加出典で支持 | 食品規格の由来と化粧品用途を分離。 |
| ポリソルベート65 | 作用対象 (U1,S2→U1,S2) | 化粧品の油水乳化 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/12496/polysorbate-65/>)（既取得の本文：化粧品の油水乳化） | 現行で支持 |  |
| ポリビニルアルコール | 性状 (S1→S1) | 水に溶ける合成樹脂 | [特徴・製品ラインナップ（4%水溶液の粘度）・主な用途](<https://www.m-chemical.co.jp/products/departments/mcc/food/product/1205825_9356.html>)（直接本文：水溶性合成樹脂、化粧品原料の規格・水溶液の粘度差） | 現行で支持 |  |
| ポリビニルアルコール | 作用対象 (U1,S2→U1,S2) | パック等の乾燥に伴う皮膜形成 | [Cosmetics：Film forming／Viscosity modifying／Peel-off masks](<https://poval.kuraray.com/en/applications/cosmetics/>)（既取得の本文：パックの皮膜形成、製品の粘度調整、等級別の特徴） | 現行で支持 |  |
| ポリビニルアルコール | 用途 (U1,S2→U1,S2) | 製品の粘度調整 | [Cosmetics：Film forming／Viscosity modifying／Peel-off masks](<https://poval.kuraray.com/en/applications/cosmetics/>)（既取得の本文：パックの皮膜形成、製品の粘度調整、等級別の特徴） | 現行で支持 |  |
| ポリビニルアルコール | 規格 (N1→N1) | 水溶液の粘度が異なる規格 | [特徴・製品ラインナップ（4%水溶液の粘度）・主な用途](<https://www.m-chemical.co.jp/products/departments/mcc/food/product/1205825_9356.html>)（直接本文：水溶性合成樹脂、化粧品原料の規格・水溶液の粘度差） | 現行で支持 |  |
| ポリプロピレングリコール | 構造 (S1→S1) | プロピレングリコールに相当する繰り返し単位 | [Substance information／Background information on use](<https://cosmileeurope.eu/inci/detail/13125/ppg-7/>)（既取得の本文：PPGの繰り返し構造と系列内の粘度・溶解性の違い） | 現行で支持 |  |
| ポリプロピレングリコール | 作用対象 (U1,S2→U1,S2) | PPG-7の製品中の溶剤用途 | [SOLVENT](<https://cosmileeurope.eu/inci/detail/13125/ppg-7/>)（既取得の本文：PPG-7の製品中の溶剤用途） | 範囲を限定 | 見出しを確認した7規格に限定。 |
| ポリプロピレングリコール | 作用対象 (U1,S2→U1,S2) | PPG-7の整肌用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/13125/ppg-7/>)（既取得の本文：PPG-7の整肌用途） | 現行で支持 |  |
| ポリプロピレングリコール | 性状 (S3→S3) | 系列内で粘度・溶解性が異なる | [Substance information／Background information on use](<https://cosmileeurope.eu/inci/detail/13125/ppg-7/>)（既取得の本文：PPGの繰り返し構造と系列内の粘度・溶解性の違い） | 範囲を限定 | 鎖の長さだけが物性を決めるとは書かない。 |
| ポリメタクリル酸メチル | 構造 (S1→S1) | メタクリル酸メチルが繰り返し結合した高分子 | [Chemical Description：PMMAの定義](<https://www.cir-safety.org/sites/default/files/115_final_pmma.pdf#page=18>)（直接本文：メタクリル酸メチルの重合体、CAS 9011-14-7） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリメタクリル酸メチル | 作用対象 (U1,S2→U1,S2) | 塗った肌などの表面の皮膜形成 | [FILM FORMING](<https://cosmileeurope.eu/inci/detail/12336/polymethyl-methacrylate/>)（既取得の本文：塗った肌などの表面の皮膜形成） | 範囲を限定 | 仕上がりの向上を定義から外挿しない。 |
| ポリメタクリロイルオキシエチルホスホリルコリン液 | 構造 (S1→S1) | ホスホリルコリン基を持つ高分子を含む液 | [PDF9頁 リピジュアHMの構造式と成分名・特長](<https://www.nof.co.jp/files/product/catalog/sogo/20190501.pdf#page=9>)（既取得の本文：ホスホリルコリンの繰り返し単位を含む液状原料、保湿目的） | 現行で支持 |  |
| ポリメタクリロイルオキシエチルホスホリルコリン液 | 作用対象 (U1,S2→U1,S2) | 原料メーカーの同一ポリマーの肌の保湿用途 | [PDF9頁 リピジュアHMの構造式と成分名・特長](<https://www.nof.co.jp/files/product/catalog/sogo/20190501.pdf#page=9>)（既取得の本文：ホスホリルコリンの繰り返し単位を含む液状原料、保湿目的） | 現行で支持 |  |
| ポリメタクリロイルオキシエチルホスホリルコリン液 | 用途 (U1,S2→U1,S2) | 同じ表示の医薬部外品でその他の成分として配合された保湿例 | [商品概要の保湿成分、リピジュア注記、成分欄](<https://www.cbon.co.jp/net/g/gA0001958/>)（直接本文：同名は薬用美容液の保湿成分（その他の成分）） | 範囲を限定 | 医薬部外品の承認効能や有効成分とは分ける。 |
| ポリリシノレイン酸ポリグリセリル-6 | 構造 (S1→S1) | ポリリシノレイン酸とポリグリセリン-6のエステル | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=3822>)（直接本文：リシノレイン酸の重合体とポリグリセリン-6の複合エステル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ポリリシノレイン酸ポリグリセリル-6 | 由来 (S1→S1) | リシノレイン酸がヒマシ油を構成する脂肪酸の一つ | [Castor Oil／Definition](<https://doi.usp.org/USPNF/USPNF_M13790_04_01.html>)（直接本文：ヒマシ種子油にリシノレイン酸のトリグリセリドが含まれる） | 追加出典で支持 | この化粧品原料の製造に必ずヒマシ油を使うという意味ではない。 |
| ポリリシノレイン酸ポリグリセリル-6 | 作用対象 (U1,S2→U1,S2) | 製品の油水乳化 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/12272/polyglyceryl-6-polyricinoleate/>)（既取得の本文：製品の油水乳化） | 現行で支持 |  |
| マイクロクリスタリンワックス | 製法 (S1→S1) | 石油から精製する炭化水素系のワックス | [Microcrystalline Wax／Definition](<https://doi.usp.org/USPNF/USPNF_M88990_03_01.html>)（直接本文：石油の残留分を精製した飽和炭化水素の固体混合物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| マイクロクリスタリンワックス | 性状 (S1→S1) | 結晶が細かいワックス | [Introduction：macrocrystalline と microcrystalline の比較](<https://pmc.ncbi.nlm.nih.gov/articles/PMC10528079/>)（直接本文：マイクロクリスタリンの結晶は大結晶ワックスより小さい） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| マイクロクリスタリンワックス | 作用対象 (U1,S2→U1,S2) | 化粧品の粘度調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/22305/microcrystalline-wax/>)（既取得の本文：化粧品の粘度調整） | 現行で支持 |  |
| マイクロクリスタリンワックス | 作用対象 (U1,S2→U1,S2) | 化粧品の粉体をまとめる用途 | [BINDING](<https://cosmileeurope.eu/inci/detail/22305/microcrystalline-wax/>)（既取得の本文：化粧品の粉体をまとめる用途） | 現行で支持 |  |
| マルトデキストリン | 製法 (S1→S1) | 食品原料規格のデンプン部分加水分解 | [21 CFR 184.1444(a)](<https://www.govinfo.gov/content/pkg/CFR-2025-title21-vol3/xhtml/CFR-2025-title21-vol3-sec184-1444.html>)（直接本文：デンプンの部分加水分解とグルコース単位の糖の重合体） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| マルトデキストリン | 構造 (S1→S1) | グルコースの繰り返し単位を含む食品原料規格 | [21 CFR 184.1444(a)](<https://www.govinfo.gov/content/pkg/CFR-2025-title21-vol3/xhtml/CFR-2025-title21-vol3-sec184-1444.html>)（直接本文：デンプンの部分加水分解とグルコース単位の糖の重合体） | 追加出典で支持 | 食品の規格を化粧品の適用条件としない。 |
| マルトデキストリン | 作用対象 (U1,S2→U1,S2) | 化粧品の粉体結合 | [BINDING](<https://cosmileeurope.eu/inci/detail/8624/maltodextrin/>)（既取得の本文：化粧品の粉体結合） | 現行で支持 |  |
| マルトデキストリン | 作用対象 (U1,S2→U1,S2) | 化粧品中の液体を取り込む | [ABSORBENT](<https://cosmileeurope.eu/inci/detail/8624/maltodextrin/>)（既取得の本文：化粧品中の液体を取り込む） | 範囲を限定 | 吸収の作用対象は製品中の液体と明示し、肌の角層への浸透とは区別。 |
| マンゴスチン樹皮エキス | 部位 (S1→S1) | マンゴスチン樹皮の抽出原料 | [PDF：CP-S-ME成分（保湿成分）の内訳と同名エキス](<https://www.ipsa.co.jp/on/demandware.static/-/Sites-IPSA-Library/ja_JP/dwf1104c54/mig/release/pdf/20250528_2.pdf>)（既取得の本文：マンゴスチン樹皮エキスを含むメーカーの複合保湿成分） | 現行で支持 |  |
| マンゴスチン樹皮エキス | 限定 (S3→S2) | 使用部位は果皮や果肉ではなく樹皮 | [PDF：CP-S-ME成分（保湿成分）の内訳と同名エキス](<https://www.ipsa.co.jp/on/demandware.static/-/Sites-IPSA-Library/ja_JP/dwf1104c54/mig/release/pdf/20250528_2.pdf>)（既取得の本文：マンゴスチン樹皮エキスを含むメーカーの複合保湿成分） | 現行で支持 |  |
| マンゴスチン樹皮エキス | 作用対象 (U1,S2→U1,S3) | メーカーの複合保湿成分の構成原料の例 | [PDF：CP-S-ME成分（保湿成分）の内訳と同名エキス](<https://www.ipsa.co.jp/on/demandware.static/-/Sites-IPSA-Library/ja_JP/dwf1104c54/mig/release/pdf/20250528_2.pdf>)（既取得の本文：マンゴスチン樹皮エキスを含むメーカーの複合保湿成分） | 範囲を限定 | 複合原料全体の役割と同名エキス単独の効果を区別。 |
| マンニトール | 構造 (S1→S1) | マンニトールは糖アルコールの一種 | [Definition／Structure／ChEBI Ontology](<https://www.ebi.ac.uk/chebi/CHEBI:16899>)（直接本文：D-マンニトールはマンニトールのD型で、水酸基を持つヘキシトール） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| マンニトール | 作用対象 (U1,S2→U1,S2) | 製品そのものの保水 | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/8681/mannitol/>)（既取得の本文：製品そのものの保水） | 現行で支持 |  |
| マンニトール | 作用対象 (U1,S2→U1,S2) | 肌のうるおいを保つ用途 | [SKIN CONDITIONING - HUMECTANT](<https://cosmileeurope.eu/inci/detail/8681/mannitol/>)（既取得の本文：肌のうるおいを保つ用途） | 現行で支持 |  |
| マンニトール | 作用対象 (U1,S3→U1,S3) | 製品で粉をまとめやすくする | [BINDING](<https://cosmileeurope.eu/inci/detail/8681/mannitol/>)（既取得の本文：製品で粉をまとめやすくする） | 現行で支持 |  |
| ミシマサイコ根エキス | 分類 (S1→S1) | ミシマサイコはセリ科 | [植物名・科名・薬用部位](<https://www.pharm.kumamoto-u.ac.jp/yakusodb/detail/003433.php>)（直接本文：Bupleurum falcatum はセリ科、該当植物と根） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ミシマサイコ根エキス | 部位 (S1→S1) | 化粧品原料はミシマサイコの根を抽出 | [BUPLEURUM FALCATUM ROOT EXTRACT／used plant parts](<https://cosmileeurope.eu/inci/detail/1947/bupleurum-falcatum-root-extract/>)（既取得の本文：原料の抽出対象は根） | 現行で支持 |  |
| ミシマサイコ根エキス | 作用対象 (U1,S2→U1,S2) | 肌を整える用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/1947/bupleurum-falcatum-root-extract/>)（既取得の本文：肌を整える用途） | 現行で支持 |  |
| ミツイシコンブ/ワカメエキス | 分類 (S1→S1) | ミツイシコンブとワカメは褐藻 | [黄藻・コンブ目／ミツイシコンブとワカメの分類行](<https://www.kahaku.go.jp/research/database/seaweedworld/html/kaisou-list/konbu-list.html>)（直接本文：褐藻類のミツイシコンブとワカメ） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ミツイシコンブ/ワカメエキス | 由来 (S1→S1) | 二種の混合エキスとして収載 | [アルジェレックスの表示名称・INCI](<https://www.ichimaru.co.jp/cosmetics/75>)（既取得の本文：ミツイシコンブ／ワカメエキスを別の海藻エキスと含む原料） | 現行で支持 |  |
| ミツイシコンブ/ワカメエキス | 作用対象 (U1,S2→U1,S2) | 別の海藻エキスと組み合わせた複合原料の引き締め目的 | [PDF4頁 肌を引きしめる（脚注6）](<https://prtimes.jp/a/?c=52030&f=d52030-123-ade1652f8b9f1e83632e79b447133633.pdf&r=123#page=4>)（既取得の本文：複合原料アルゲコンプレックスの配合目的が引き締め。脚注で同名の混合エキスを含む） | 範囲を限定 | 複合原料としてのメーカーの配合例に限定し、単独効能と分ける。 |
| ミツイシコンブ/ワカメエキス | 限定 (→S3) | 混合エキス単独での作用とは区別する | [PDF4頁 肌を引きしめる（脚注6）](<https://prtimes.jp/a/?c=52030&f=d52030-123-ade1652f8b9f1e83632e79b447133633.pdf&r=123#page=4>)（既取得の本文：複合原料アルゲコンプレックスの配合目的が引き締め。脚注で同名の混合エキスを含む） | 記録上の注意 | 配合例から単独の機能まで判断しないための注意。 |
| ミリスチン酸イソセチル | 構造 (S1→S1) | ミリスチン酸とイソセチルアルコールのエステル | [表5 PDF47頁、対象となるミリスチン酸エステルの行](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf#page=47>)（既取得の本文：ミリスチン酸とイソセチルアルコールのエステル、skin cond. agent-oc.） | 追加出典で支持 | 詳細な分岐や均質性まで一般化せず、適合する表行に着地する。 |
| ミリスチン酸イソセチル | 作用対象 (U1,S2→U1,S2) | 肌の表面からの水分蒸発を抑える用途 | [表5 PDF47頁、対象となるミリスチン酸エステルの行](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf#page=47>)（既取得の本文：ミリスチン酸とイソセチルアルコールのエステル、skin cond. agent-oc.）／[Skin-Conditioning Agent - Occlusive／Comment](<https://webprod.hc-sc.gc.ca/nhpid-bdipsn/pfsReq?id=68&ind=5&method=slct>)（直接本文：皮膚の表面からの水分蒸発を抑える用途を定義） | 追加出典で支持 | 用途分類と機序の定義を別々に確認。研究で効果の程度を測定したとは書かない。 |
| ミリスチン酸オクチルドデシル | 構造 (S1→S1) | ミリスチン酸とオクチルドデカノールのエステル | [表5 PDF49頁、対象となるミリスチン酸エステルの行](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf#page=49>)（既取得の本文：ミリスチン酸とオクチルドデカノールのエステル、skin cond. agent-oc.） | 追加出典で支持 | 詳細な分岐や均質性まで一般化せず、適合する表行に着地する。 |
| ミリスチン酸オクチルドデシル | 作用対象 (U1,S2→U1,S2) | 肌の表面からの水分蒸発を抑える用途 | [表5 PDF49頁、対象となるミリスチン酸エステルの行](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf#page=49>)（既取得の本文：ミリスチン酸とオクチルドデカノールのエステル、skin cond. agent-oc.）／[Skin-Conditioning Agent - Occlusive／Comment](<https://webprod.hc-sc.gc.ca/nhpid-bdipsn/pfsReq?id=68&ind=5&method=slct>)（直接本文：皮膚の表面からの水分蒸発を抑える用途を定義） | 追加出典で支持 | 用途分類と機序の定義を別々に確認。研究で効果の程度を測定したとは書かない。 |
| ミリスチン酸ポリグリセリル-10 | 構造 (S1→S1) | ミリスチン酸を結びつけたポリグリセリン-10 | [表3 Polyglyceryl-10 Myristate の行](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf#page=36>)（既取得の本文：ミリスチン酸とポリグリセリン-10のエステル、乳化およびエモリエント） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ミリスチン酸ポリグリセリル-10 | 規格 (S1→S1) | 平均約10個のグリセリン単位 | [CHEMISTRY：Method of Manufacture／ポリグリセリンの表示](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：ポリグリセリン名の数字は平均重合度） | 現行で支持 |  |
| ミリスチン酸ポリグリセリル-10 | 作用対象 (U1,S2→U1,S2) | 製剤の油水乳化 | [表3 Polyglyceryl-10 Myristate の行](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf#page=36>)（既取得の本文：ミリスチン酸とポリグリセリン-10のエステル、乳化およびエモリエント） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ミリスチン酸ポリグリセリル-10 | 用途 (U1,S2→U1,S2) | 肌をなめらかに保つエモリエント用途 | [表3 Polyglyceryl-10 Myristate の行](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf#page=36>)（既取得の本文：ミリスチン酸とポリグリセリン-10のエステル、乳化およびエモリエント） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ミリスチン酸ミリスチル | 構造 (S1→S1) | ミリスチン酸とミリスチルアルコールのエステル | [表5 PDF49頁、対象となるミリスチン酸エステルの行](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf#page=49>)（既取得の本文：ミリスチン酸とミリスチルアルコールのエステル、skin cond. agent-oc.） | 追加出典で支持 | 詳細な分岐や均質性まで一般化せず、適合する表行に着地する。 |
| ミリスチン酸ミリスチル | 作用対象 (U1,S2→U1,S2) | 肌の表面からの水分蒸発を抑える用途 | [表5 PDF49頁、対象となるミリスチン酸エステルの行](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf#page=49>)（既取得の本文：ミリスチン酸とミリスチルアルコールのエステル、skin cond. agent-oc.）／[Skin-Conditioning Agent - Occlusive／Comment](<https://webprod.hc-sc.gc.ca/nhpid-bdipsn/pfsReq?id=68&ind=5&method=slct>)（直接本文：皮膚の表面からの水分蒸発を抑える用途を定義） | 追加出典で支持 | 用途分類と機序の定義を別々に確認。研究で効果の程度を測定したとは書かない。 |
| ミリストイルメチルタウリンナトリウム | 構造 (S1→S1) | ミリスチン酸とメチルタウリンに由来するアミドのナトリウム塩 | [表1 Sodium Methyl Myristoyl Taurate と Sodium Methyl Stearoyl Taurate の定義・構造](<https://www.cir-safety.org/sites/default/files/taurat122015FR.pdf#page=13>)（直接本文：脂肪酸アミドのナトリウム塩。ミリストイルとステアロイルの鎖長は異なる） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ミリストイルメチルタウリンナトリウム | 用途 (U1,S2→U1,S2) | メーカーの洗浄剤用途 | [NIKKOL MMT／INCI／特征・主要用途](<https://www.nikkol.cn/index.asp?categoryid=73&id=420&page=details>)（既取得の本文：同一原料例の洗浄と起泡の用途） | 範囲を限定 | 製品・特定汚れに対する性能を外挿しない。 |
| ミリストイルメチルタウリンナトリウム | 作用対象 (U1,S2→U1,S2) | 当該の洗浄料で起泡 | [NIKKOL MMT／INCI／特征・主要用途](<https://www.nikkol.cn/index.asp?categoryid=73&id=420&page=details>)（既取得の本文：同一原料例の洗浄と起泡の用途） | 現行で支持 |  |
| ミリストイルメチルタウリンナトリウム | 規格 (S3→S3) | ステアロイル型との脂肪酸鎖長の違い | [表1 Sodium Methyl Myristoyl Taurate と Sodium Methyl Stearoyl Taurate の定義・構造](<https://www.cir-safety.org/sites/default/files/taurat122015FR.pdf#page=13>)（直接本文：脂肪酸アミドのナトリウム塩。ミリストイルとステアロイルの鎖長は異なる） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 無水亜硫酸ナトリウム | 規格 (S1→S1) | 結晶水を含まないNa2SO3の化学形 | [Sodium Sulfite／Na2SO3・CAS 7757-83-7・Definition](<https://doi.usp.org/USPNF/USPNF_M443_05_01.html>)（直接本文：水和物でないNa2SO3の式・規格） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 無水亜硫酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 製品中の成分の酸化を抑える用途 | [ANTIOXIDANT](<https://cosmileeurope.eu/inci/detail/15126/sodium-sulfite/>)（既取得の本文：製品中の成分の酸化を抑える用途） | 範囲を限定 | 還元剤の一般機能と処方内酸化防止を一文で直接結び付けず、まず作用対象を製品中と明記。 |
| ムラサキ根エキス | 分類 (S1→S1) | ムラサキはムラサキ科 | [科名・学名・紫根を用いる説明](<https://www.pharm.kumamoto-u.ac.jp/yakusodb/detail/003436.php>)（直接本文：ムラサキ科、Lithospermum erythrorhizon、紫根） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ムラサキ根エキス | 部位 (S1→S1) | 化粧品用途原料の抽出部位はムラサキの根（紫根） | [科名・学名・紫根を用いる説明](<https://www.pharm.kumamoto-u.ac.jp/yakusodb/detail/003436.php>)（直接本文：ムラサキ科、Lithospermum erythrorhizon、紫根）／[LITHOSPERMUM ERYTHRORHIZON ROOT EXTRACT／Used plant parts](<https://cosmileeurope.eu/inci/detail/8378/lithospermum-erythrorhizon-root-extract/>)（既取得の本文：ムラサキの根を使う抽出物） | 現行で支持 |  |
| ムラサキ根エキス | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ整肌用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/8378/lithospermum-erythrorhizon-root-extract/>)（既取得の本文：肌をすこやかに保つ整肌用途） | 現行で支持 |  |
| メタリン酸ナトリウム | 構造 (S1→S1) | メタリン酸系のナトリウム塩 | [UNII 532IUT7IRV／Synonyms](<https://precision.fda.gov/uniisearch/srs/unii/532IUT7IRV>)（直接本文：メタリン酸のナトリウム塩、NaPO3の同義名） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| メタリン酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 製品中の金属イオンを捕まえ外観や安定性への影響を抑える | [CHELATING](<https://cosmileeurope.eu/inci/detail/14926/sodium-metaphosphate/>)（既取得の本文：製品中の金属イオンを捕まえ外観や安定性への影響を抑える） | 範囲を限定 | 見出しに製品中の金属イオンと作用対象を明記。 |
| メタリン酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 製剤のpHが変化しにくいようにする | [BUFFERING](<https://cosmileeurope.eu/inci/detail/14926/sodium-metaphosphate/>)（既取得の本文：製剤のpHが変化しにくいようにする） | 現行で支持 |  |
| メチオニン | 構造 (S1→S1) | 硫黄を含むアミノ酸で、L型はタンパク質を構成する | [Formula、Definition、ChEBI Ontology](<https://www.ebi.ac.uk/chebi/CHEBI:16643>)（直接本文：硫黄を含むL-メチオニン、タンパク質を構成するL型の分類） | 追加出典で支持 | DLをまとめた表示なのでタンパク質構成はL型に限定。 |
| メチオニン | 作用対象 (U1,S2→U1,S2) | 肌の整肌目的 | [HAIR CONDITIONING／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/8874/methionine/>)（直接本文：整肌と毛髪の指通りなどのコンディショニング） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| メチオニン | 用途 (U1,S2→U1,S2) | 毛髪をとかしやすくするコンディショニング用途 | [HAIR CONDITIONING／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/8874/methionine/>)（直接本文：整肌と毛髪の指通りなどのコンディショニング） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| メチオニン | 限定 (S2→S3) | 食品摂取の働きではなく化粧品での配合目的 | [HAIR CONDITIONING／SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/8874/methionine/>)（直接本文：整肌と毛髪の指通りなどのコンディショニング） | 記録上の注意 | 摂取の栄養効果をこの用途に含めない。 |
| メチオニン | 限定 (N1→N1) | DL型を同じ選択名にまとめる | [ChEBI Ontology／立体異性体](<https://www.ebi.ac.uk/chebi/CHEBI:16811>)（直接本文：DL型はD型とL型を含む別規格） | 記録上の注意 | 選択名の注記、化学的同一性を意味しない。 |
| メチオニン | 規格 (N2→N2) | DLとLとで立体異性体の組成は異なる | [Formula、Definition、ChEBI Ontology](<https://www.ebi.ac.uk/chebi/CHEBI:16643>)（直接本文：硫黄を含むL-メチオニン、タンパク質を構成するL型の分類）／[ChEBI Ontology／立体異性体](<https://www.ebi.ac.uk/chebi/CHEBI:16811>)（直接本文：DL型はD型とL型を含む別規格） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| メチコン | 構造 (S1→S1) | メチコンはシリコーン | [KF-99-P／Modified Silicone Fluid for Powder Treatment／INCI](<https://www.shinetsusilicone-global.com/guide/cosme/products/kf-99-p/>)（既取得の本文：メチコンのシリコーン油の規格、化粧品用粉体の疎水処理） | 現行で支持 |  |
| メチコン | 作用対象 (U1,S2→U1,S2) | 化粧品向け粉体の表面を覆い、水をはじきやすくする処理のメーカー例 | [KF-99-P／Modified Silicone Fluid for Powder Treatment／INCI](<https://www.shinetsusilicone-global.com/guide/cosme/products/kf-99-p/>)（既取得の本文：メチコンのシリコーン油の規格、化粧品用粉体の疎水処理） | 範囲を限定 | 肌をはっ水するという主張に変えない。 |
| メチル・トリフロロプロピルシクロポリシロキサン | 構造 (S1→S1) | 環状シリコーンでトリフルオロプロピル部分を持つ油性原料 | [実施例6 三層型メイクアップリムーバー、油性層の組成(1)](<https://patents.google.com/patent/JP2004059580A/ja>)（直接本文：同じ原料が油性層の例、環状フッ素含有シリコーンとして列挙） | 現行で支持 |  |
| メチル・トリフロロプロピルシクロポリシロキサン | 作用対象 (U1,S2→U1,S2) | 三層型メイク落としの油性部分への配合例 | [実施例6 三層型メイクアップリムーバー、油性層の組成(1)](<https://patents.google.com/patent/JP2004059580A/ja>)（直接本文：同じ原料が油性層の例、環状フッ素含有シリコーンとして列挙） | 範囲を限定 | 特許の処方例であることを見出しにも明示。 |
| メチルタウリンナトリウム | 構造 (S1→S1) | タウリンの窒素にメチル基が付いたスルホン酸のNa塩 | [化学物質の分子式・構造、体系名](<https://jglobal.jst.go.jp/detail?JGLOBAL_ID=200907030452181351>)（直接本文：ナトリウム2-(メチルアミノ)エタン-1-スルホナート） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| メチルタウリンナトリウム | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/14943/sodium-methyltaurate/>)（既取得の本文：肌をすこやかに保つ用途） | 現行で支持 |  |
| メチルタウリンナトリウム | 限定 (S2→) | 脂肪酸をつけた別系列を一律に洗浄成分とする説明 | なし | 削除 | メチルタウリン塩の用途は確認できるが、N-アシル系列すべての洗浄用途はこのカードの出典対象外。 |
| メチルトリメチコン | 構造 (S1→S1) | 枝分かれしたシリコーン油 | [TMF-1.5 Features and Advantages／INCI／Properties](<https://www.shinetsusilicone-global.com/products/personalcare/pdf/TMF/TMF-1.5.pdf>)（直接本文：枝分かれした低粘度の揮発性メチルトリメチコンとLight feel） | 現行で支持 |  |
| メチルトリメチコン | 性状 (S1→S1) | 低粘度・揮発性 | [TMF-1.5 Features and Advantages／INCI／Properties](<https://www.shinetsusilicone-global.com/products/personalcare/pdf/TMF/TMF-1.5.pdf>)（直接本文：枝分かれした低粘度の揮発性メチルトリメチコンとLight feel） | 現行で支持 |  |
| メチルトリメチコン | 作用対象 (U1,S2→U1,S2) | 塗布時の軽い感触を与える原料例 | [TMF-1.5 Features and Advantages／INCI／Properties](<https://www.shinetsusilicone-global.com/products/personalcare/pdf/TMF/TMF-1.5.pdf>)（直接本文：枝分かれした低粘度の揮発性メチルトリメチコンとLight feel） | 範囲を限定 | 見出しもメーカー資料で確認した用途例に限定。 |
| メチルトリメチコン | 用途 (U1,S2→U1,S2) | 皮膜形成原料を溶かす揮発性の基材例 | [KP-549 Component A／Component B／Solvents and Dispersing Media](<https://www.shinetsusilicone-global.com/guide/cosme/products/kp-549/>)（直接本文：皮膜形成原料の混合品でメチルトリメチコンは溶剤） | 範囲を限定 | 皮膜を作る作用は混合原料の他の成分であり、当該油そのものの機能ではない。 |
| メチルハイドロジェンポリシロキサン | 構造 (S1→S1) | シリコーン骨格のケイ素に水素が結合した種類 | [由来・定義と構造式](<https://kcia.or.kr/cid/search/ingd_view.php?no=4534>)（直接本文：メチル基の一部を水素が置き換え、ケイ素に水素が結合） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| メチルハイドロジェンポリシロキサン | 作用対象 (U1,S2→U1,S2) | 皮膚・毛髪などの表面に薄い膜を形成 | [FILM FORMING](<https://cosmileeurope.eu/inci/detail/6570/hydrogen-dimethicone/>)（既取得の本文：皮膚・毛髪などの表面に薄い膜を形成） | 範囲を限定 | 皮膜の作用対象を見出しにも明示。 |
| メチルフェニルポリシロキサン | 構造 (S1→S1) | メチル基とフェニル基を持つシリコーン油 | [Methylphenyl Silicones：概要、高屈折率の光沢、低粘度油の相溶性](<https://www.shinetsusilicone-global.com/guide/cosme/product/category/phenyl-silicone/>)（直接本文：メチルの一部をフェニルに置き換え、光沢付与。低粘度の規格は他のシリコーン油との相溶性） | 現行で支持 |  |
| メチルフェニルポリシロキサン | 作用対象 (U1,S2→U1,S2) | 化粧品につやを加えるメーカー原料例 | [Methylphenyl Silicones：概要、高屈折率の光沢、低粘度油の相溶性](<https://www.shinetsusilicone-global.com/guide/cosme/product/category/phenyl-silicone/>)（直接本文：メチルの一部をフェニルに置き換え、光沢付与。低粘度の規格は他のシリコーン油との相溶性） | 範囲を限定 | メーカーの用途例として見出しを限定。 |
| メチルフェニルポリシロキサン | 用途 (U1,S2→U1,S3) | 低粘度規格の他のシリコーン油との相溶性 | [Methylphenyl Silicones：概要、高屈折率の光沢、低粘度油の相溶性](<https://www.shinetsusilicone-global.com/guide/cosme/product/category/phenyl-silicone/>)（直接本文：メチルの一部をフェニルに置き換え、光沢付与。低粘度の規格は他のシリコーン油との相溶性） | 範囲を限定 | 異種の油一般の相溶性までは説明しない。 |
| メチルフェニルポリシロキサン | 規格 (S3→S3) | 同一系列内の粘度の異なる原料規格 | [メチルフェニルシリコーンオイルの規格表：粘度](<https://www.silicone.jp/catalog/pdf/pc_j.pdf>)（既取得の本文：同一系列に粘度が異なる規格例） | 現行で支持 |  |
| メトキシケイヒ酸エチルヘキシル | 構造 (S1→S1) | メトキシケイヒ酸のエステル | [Name / description、Background：soluble organic UV-B filter](<https://cosmileeurope.eu/inci/detail/5484/ethylhexyl-methoxycinnamate/>)（直接本文：4-メトキシケイヒ酸の2-エチルヘキシルエステル、UVB吸収） | 現行で支持 |  |
| メトキシケイヒ酸エチルヘキシル | 作用対象 (U1,S1,S2→U1,S1,S2) | UVBを吸収し日焼け止め等で肌に届くUVBを減らす用途 | [Name / description、Background：soluble organic UV-B filter](<https://cosmileeurope.eu/inci/detail/5484/ethylhexyl-methoxycinnamate/>)（直接本文：4-メトキシケイヒ酸の2-エチルヘキシルエステル、UVB吸収） | 現行で支持 |  |
| メマツヨイグサ種子エキス | 部位 (S1→S1) | メマツヨイグサの種子を用いる抽出成分 | [Used plant parts、Type of preparation](<https://cosmileeurope.eu/inci/detail/9673/oenothera-biennis-seed-extract/>)（既取得の本文：Oenothera biennis の種子の抽出物） | 現行で支持 |  |
| メマツヨイグサ種子エキス | 作用対象 (U1,S2→U1,S2) | 肌を整える用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/9673/oenothera-biennis-seed-extract/>)（既取得の本文：肌を整える用途） | 現行で支持 |  |
| メマツヨイグサ種子エキス | 規格 (S3→S3) | 同じ種子でも月見草油と抽出物では性質が異なる | [Used plant parts、Type of preparation](<https://cosmileeurope.eu/inci/detail/9673/oenothera-biennis-seed-extract/>)（既取得の本文：Oenothera biennis の種子の抽出物）／[Background information／Evening primrose oil obtained from seeds](<https://cosmileeurope.eu/inci/detail/9670/oenothera-biennis-oil/>)（直接本文：比較する原料は同種の種子油であり、種子抽出物と別） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| メリロートエキス | 分類 (S1→S1) | マメ科セイヨウエビラハギの例 | [科名・学名](<https://www.pharm.kumamoto-u.ac.jp/yakusodb/detail/004584.php>)（直接本文：マメ科のセイヨウエビラハギはMelilotus officinalis） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| メリロートエキス | 由来 (S1→S1) | セイヨウエビラハギの抽出物 | [英語名・由来および定義・配合目的](<https://kcia.or.kr/cid/search/ingd_view.php?no=2506>)（直接本文：同一学名の抽出物の着香、整肌） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| メリロートエキス | 作用対象 (U1,S2→U1,S2) | 化粧品の着香用途 | [FRAGRANCE](<https://cosmileeurope.eu/inci/detail/8779/melilotus-officinalis-extract/>)（既取得の本文：化粧品の着香用途） | 範囲を限定 | 出典の学名の例に限定。 |
| メリロートエキス | 用途 (U1,S2→U1,S2) | 同一学名の抽出物の一般的な整肌用途 | [英語名・由来および定義・配合目的](<https://kcia.or.kr/cid/search/ingd_view.php?no=2506>)（直接本文：同一学名の抽出物の着香、整肌） | 追加出典で支持 | 収れんという特定機能は同一規格ではなく一部の花抽出物・生薬資料にはあるが、この原料一般には外挿しない。 |
| メリロートエキス | 用途 (U1,S2→) | 同名の抽出物単独での収れん用途 | [医薬品の歴史的な薬草処方](<https://www.ema.europa.eu/en/documents/herbal-report/final-assessment-report-melilotus-officinalis-l-lam-herba_en.pdf#page=12>)（直接本文：生薬の収れんは記載されるが同一化粧品原料ではない） | 判断保留 | 一般の整肌は確認済み。化粧品で同じ規格の具体的な収れんは根拠確認不能で表示しない。 |
| モノパルミチン酸ソルビタン | 構造 (S1→S1) | ソルビタンを含むヘキシトール無水物とパルミチン酸のエステル | [PDF10頁 表1、Sorbitan Palmitate](<https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=10>)（直接本文：Sorbitan Palmitate はパルミチン酸とヘキシトール無水物のモノエステル、乳化剤） | 範囲を限定 | 化粧品原料を単一純物質とは断定せず規格の定義に整合。 |
| モノパルミチン酸ソルビタン | 規格 (S1→S2) | モノエステルを主とする形 | [PDF10頁 表1、Sorbitan Palmitate](<https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=10>)（直接本文：Sorbitan Palmitate はパルミチン酸とヘキシトール無水物のモノエステル、乳化剤） | 現行で支持 |  |
| モノパルミチン酸ソルビタン | 作用対象 (U1,S2→U1,S2) | 油と水を混ぜる製剤の乳化用途 | [PDF10頁 表1、Sorbitan Palmitate](<https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=10>)（直接本文：Sorbitan Palmitate はパルミチン酸とヘキシトール無水物のモノエステル、乳化剤） | 範囲を限定 | 各部分の実測の溶解性を断定せず確認された用途を述べる。 |
| モモ葉エキス | 部位 (S1→S1) | モモの葉を使う抽出物 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/13339/prunus-persica-leaf-extract/>)（既取得の本文：モモの葉を用いる溶媒抽出原料） | 現行で支持 |  |
| モモ葉エキス | 作用対象 (U1,S2→U1,S2) | 肌を整えるとともに肌をなめらかに保つ用途 | [SKIN CONDITIONING／SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/13339/prunus-persica-leaf-extract/>)（既取得の本文：肌を整えるとともに肌をなめらかに保つ用途） | 現行で支持 |  |
| モモ葉エキス | 作用対象 (U1,S2→U1,S3) | メーカーの処方例では肌の保湿成分 | [モモ葉エキス（保湿成分として）の注記と成分欄](<https://uruhimemomoko-jp.com/s1serum/>)（直接本文：メーカーが同名の配合目的を保湿と明示） | 追加出典で支持 | 製品例の保湿と整肌分類を分ける。 |
| モモ葉エキス | 限定 (S3→S4) | 果汁とは異なり葉を使う抽出物 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/13339/prunus-persica-leaf-extract/>)（既取得の本文：モモの葉を用いる溶媒抽出原料） | 現行で支持 |  |
| ヤシ脂肪酸アルギニン | 構造 (S1→S1) | ヤシ油脂肪酸のアルギニン系の成分 | [アミノソープAR-12 行：表示名称、用途](<https://www.ahs.ajinomoto.com/products/cosme/cosme_list.html>)（直接本文：ヤシ脂肪酸アルギニン／水酸化K／水の混合洗浄原料。洗顔等。） | 現行で支持 |  |
| ヤシ脂肪酸アルギニン | 作用対象 (U1,S2→U1,S2) | 同名を含むメーカーの混合洗浄原料を洗顔料やボディソープ等に使う用途 | [アミノソープAR-12 行：表示名称、用途](<https://www.ahs.ajinomoto.com/products/cosme/cosme_list.html>)（直接本文：ヤシ脂肪酸アルギニン／水酸化K／水の混合洗浄原料。洗顔等。） | 範囲を限定 | 混合原料の性能を構成成分単独と同じとしない。 |
| ヤシ脂肪酸スクロース | 構造 (S1→S1) | スクロースとヤシ油脂肪酸を結びつけた化粧品原料 | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=6758>)（直接本文：砂糖のスクロースとヤシ油脂肪酸のエステル混合物、主にモノエステル） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヤシ脂肪酸スクロース | 作用対象 (U1,S2→U1,S2) | 製品中の油水乳化 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/15671/sucrose-cocoate/>)（既取得の本文：製品中の油水乳化） | 現行で支持 |  |
| ヤシ脂肪酸スクロース | 作用対象 (U1,S2→U1,S2) | 整肌目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/15671/sucrose-cocoate/>)（既取得の本文：整肌目的） | 現行で支持 |  |
| ヤシ油アルキルグルコシド | 構造 (S1→S1) | ヤシ油脂肪族アルコールとグルコースが結合した界面活性剤 | [Name / description](<https://cosmileeurope.eu/inci/detail/3641/coco-glucoside/>)（既取得の本文：ヤシ油の脂肪族アルコールとグルコースの反応原料） | 現行で支持 |  |
| ヤシ油アルキルグルコシド | 作用対象 (U1,S2→U1,S2) | 化粧品での洗浄用途 | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/3641/coco-glucoside/>)（既取得の本文：化粧品での洗浄用途） | 現行で支持 |  |
| ヤシ油アルキルグルコシド | 作用対象 (U1,S2→U1,S2) | 洗浄料の起泡に用いる原料メーカーの例 | [INCI、Benefits good foam performance・Applications](<https://colonialchem.com/wp-content/uploads/SugaDet-CG-MB-TDS.pdf#page=1>)（直接本文：Coco-Glucoside のメーカー原料例で、洗浄料での泡立ち） | 追加出典で支持 | 起泡の出典を別にし、見出しでメーカー例に限定。 |
| ヤシ油脂肪酸N-メチルエタノールアミド | 構造 (S1→S1) | ヤシ油由来の脂肪酸とN-メチルエタノールアミンのアミド | [由来・定義、構造式、用途](<https://kcia.or.kr/cid/search/ingd_view.php?no=3029>)（直接本文：ヤシ油由来脂肪酸とN-メチルエタノールアミンに対応するアミド構造） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ヤシ油脂肪酸N-メチルエタノールアミド | 作用対象 (U1,S2→U1,S2) | 洗浄料の泡の補助 | [SURFACTANT - FOAM BOOSTING](<https://cosmileeurope.eu/inci/detail/3595/cocamide-methyl-mea/>)（既取得の本文：洗浄料の泡の補助） | 現行で支持 |  |
| ヤシ油脂肪酸N-メチルエタノールアミド | 作用対象 (U1,S2→U1,S2) | 製品のとろみを調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/3595/cocamide-methyl-mea/>)（既取得の本文：製品のとろみを調整） | 範囲を限定 | 化粧品用途を洗い流し製品だけに限定しない。 |
| ヤシ油脂肪酸ジエタノールアミド | 構造 (S1→S1) | ヤシ油脂肪酸とジエタノールアミンのアミド | [COCAMIDE DEA／Name/description](<https://cosmileeurope.eu/inci/detail/3592/cocamide-dea/>)（既取得の本文：ヤシ油脂肪酸のビス（ヒドロキシエチル）アミド） | 現行で支持 |  |
| ヤシ油脂肪酸ジエタノールアミド | 作用対象 (U1,S2→U1,S2) | 洗浄製品の泡立ちを助ける | [SURFACTANT - FOAM BOOSTING](<https://cosmileeurope.eu/inci/detail/3592/cocamide-dea/>)（既取得の本文：洗浄製品の泡立ちを助ける） | 現行で支持 |  |
| ヤシ油脂肪酸ジエタノールアミド | 作用対象 (U1,S2→U1,S2) | 製品の液にとろみをつける | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/3592/cocamide-dea/>)（既取得の本文：製品の液にとろみをつける） | 現行で支持 |  |
| ヤシ油脂肪酸ポリオキシエチレンソルビタン | 構造 (S1→S1) | ソルビタンにポリオキシエチレンとヤシ油脂肪酸を結び付けた系統 | [PEG-20 SORBITAN COCOATE／Substance information](<https://cosmileeurope.eu/inci/detail/10616/peg-20-sorbitan-cocoate/>)（直接本文：ポリオキシエチレン誘導体、ソルビタン、ヤシ油由来脂肪酸） | 現行で支持 |  |
| ヤシ油脂肪酸ポリオキシエチレンソルビタン | 作用対象 (U1,S2→U1,S2) | 当該PEG-20規格の乳化 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/10616/peg-20-sorbitan-cocoate/>)（既取得の本文：当該PEG-20規格の乳化） | 範囲を限定 | 用途見出しに特定規格の例を明記。 |
| ヤシ油脂肪酸ポリオキシエチレンソルビタン | 作用対象 (U1,S2→U1,S2) | 当該PEG-20規格の洗浄 | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/10616/peg-20-sorbitan-cocoate/>)（既取得の本文：当該PEG-20規格の洗浄） | 現行で支持 |  |
| ヤシ油脂肪酸ポリオキシエチレンソルビタン | 限定 (N1,N2→N1,N2) | 選択名称でまとめたものは同一の付加モル数・原料規格とは限らない | [原料名称・規格または製品表示](<https://cosmileeurope.eu/inci/detail/10616/peg-20-sorbitan-cocoate/>)（既取得の本文：特定された付加規格の用例を示す。） | 記録上の注意 | 分類・画面表示の編集上の注記。異なる規格の用途を同一と扱わない。 |
| ユズ果実エキス | 部位 (S1→S1) | 当該規格の抽出部位は果肉 | [CITRUS JUNOS FRUIT EXTRACT／Used plant parts](<https://cosmileeurope.eu/inci/detail/3478/citrus-junos-fruit-extract/>)（既取得の本文：果肉を使うユズ果実エキス） | 範囲を限定 | 果実全体ではなく出典の果肉と見出しにも示す。 |
| ユズ果実エキス | 作用対象 (U1,S2→U1,S2) | 果肉エキスの整肌目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/3478/citrus-junos-fruit-extract/>)（既取得の本文：果肉エキスの整肌目的） | 現行で支持 |  |
| ユズ果実エキス | 規格 (S2→S3) | 果肉の抽出物と果皮の精油とは別 | [CITRUS JUNOS FRUIT EXTRACT／Used plant parts](<https://cosmileeurope.eu/inci/detail/3478/citrus-junos-fruit-extract/>)（既取得の本文：果肉を使うユズ果実エキス）／[Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/3483/citrus-junos-peel-oil/>)（直接本文：比較する別の原料は果皮を用いる精油） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ユリエキス | 由来 (S1,S2→S1) | ユリの仲間であるマドンナリリーの抽出物 | [LILIUM CANDIDUM BULB EXTRACT／Madonna Lily／Used plant parts（球根）](<https://cosmileeurope.eu/inci/detail/8283/lilium-candidum-bulb-extract/>)（直接本文：マドンナリリーの球根抽出物の名称・部位） | 現行で支持 |  |
| ユリエキス | 部位 (S2,S3→S1) | 確認したのはマドンナリリーの球根 | [LILIUM CANDIDUM BULB EXTRACT／Madonna Lily／Used plant parts（球根）](<https://cosmileeurope.eu/inci/detail/8283/lilium-candidum-bulb-extract/>)（直接本文：マドンナリリーの球根抽出物の名称・部位） | 範囲を限定 | 単なる表示名から科、種、部位を一律に決めず原料例に限定。 |
| ユリエキス | 作用対象 (U1,S2→U1,S1) | 当該球根エキスの整肌用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/8283/lilium-candidum-bulb-extract/>)（既取得の本文：当該球根エキスの整肌用途） | 範囲を限定 | 見出しも同じ球根原料に範囲を限定。 |
| ヨーグルト液(牛乳) | 由来 (S1→S1) | 牛乳を乳酸菌発酵したホエイをもとにする原料例 | [ヨーグルト液とは・由来・全成分表示](<https://expur.com/products/4997640088320>)（直接本文：牛乳の乳酸菌発酵物のホエイから調製、ヨーグルト液（牛乳）の原料例） | 追加出典で支持 | 牛乳を根拠にすべての発酵・ろ過規格を同じとしない。 |
| ヨーグルト液(牛乳) | 用途 (U1,S2→U1,S2) | ヨーグルトろ過物で髪の手触りを整える用途 | [YOGURT FILTRATE／Name/description・HAIR CONDITIONING／SKIN PROTECTING](<https://cosmileeurope.eu/inci/detail/17029/yogurt-filtrate/>)（既取得の本文：ヨーグルトをろ過した原料の毛髪コンディショニングと皮膚保護用途） | 範囲を限定 | 見出しもろ過物の例に限定。 |
| ヨーグルト液(牛乳) | 作用対象 (U1,S2→U1,S2) | ヨーグルトろ過物の皮膚保護用途 | [YOGURT FILTRATE／Name/description・HAIR CONDITIONING／SKIN PROTECTING](<https://cosmileeurope.eu/inci/detail/17029/yogurt-filtrate/>)（既取得の本文：ヨーグルトをろ過した原料の毛髪コンディショニングと皮膚保護用途） | 現行で支持 |  |
| ライチー種子エキス | 部位 (S1→S1) | ライチーの種子から取り出す抽出物 | [ライチ種子エキスの概要・原材料](<https://oryza.co.jp/product/litchi-seed/>)（既取得の本文：ライチーの種子由来） | 現行で支持 |  |
| ライチー種子エキス | 作用対象 (U1,S2→U1,S2) | 複合保湿成分で肌のうるおいを保つ配合例 | [ライチー種子エキスの注記と複合保湿成分](<https://wave-b2b.com/product.php?id=239>)（直接本文：メーカーの配合例で組み合わせ原料に含まれる） | 現行で支持 |  |
| ライチー種子エキス | 限定 (S3→S3) | 種子を使うため果皮や果肉の抽出物とは別 | [ライチ種子エキスの概要・原材料](<https://oryza.co.jp/product/litchi-seed/>)（既取得の本文：ライチーの種子由来） | 現行で支持 |  |
| ラウラミドプロピルベタイン | 構造 (S1→S1) | ラウリン酸由来のラウラミドプロピル部分とベタイン部分 | [Definition、Structure、IUPAC Name](<https://www.ebi.ac.uk/chebi/CHEBI:63555>)（直接本文：ラウラミドプロピル基とベタインの構造） | 追加出典で支持 | 水への溶解性を構造名から推測しない。 |
| ラウラミドプロピルベタイン | 作用対象 (U1,S2→U1,S2) | 化粧品での洗浄用途 | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/8005/lauramidopropyl-betaine/>)（既取得の本文：化粧品での洗浄用途） | 範囲を限定 | 油汚れのすすぎ性能までは断定しない。 |
| ラウラミドプロピルベタイン | 作用対象 (U1,S2→U1,S2) | 洗浄品中の起泡補助 | [SURFACTANT - FOAM BOOSTING](<https://cosmileeurope.eu/inci/detail/8005/lauramidopropyl-betaine/>)（既取得の本文：洗浄品中の起泡補助） | 現行で支持 |  |
| ラウラミンオキシド | 構造 (S1→S1) | ラウリル基とアミンオキシド部分 | [Formula／Synonyms](<https://precision.fda.gov/uniisearch/srs/unii/4f6fc4mi8w>)（直接本文：N-オキシド構造とラウリル（ドデシル）基の同義名） | 追加出典で支持 | 測定も引用もない水・油への性質の形容をしない。 |
| ラウラミンオキシド | 作用対象 (U1,S2→U1,S2) | 化粧品での洗浄用途 | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/8012/lauramine-oxide/>)（既取得の本文：化粧品での洗浄用途） | 現行で支持 |  |
| ラウラミンオキシド | 作用対象 (U1,S2→U1,S2) | 泡立ちの調整 | [SURFACTANT - FOAM BOOSTING](<https://cosmileeurope.eu/inci/detail/8012/lauramine-oxide/>)（既取得の本文：泡立ちの調整） | 現行で支持 |  |
| ラウラミンオキシド | 作用対象 (S2→U1,S2) | 製品の粘度調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/8012/lauramine-oxide/>)（既取得の本文：製品の粘度調整） | 範囲を限定 | 特定の他の洗浄成分との併用が必須とはせず、見出しにも粘度調整を加える。 |
| ラウリルグリコール酢酸ナトリウム | 構造 (S1→S1) | ラウリル系エーテルカルボン酸塩の界面活性剤 | [ラウリルグリコール酢酸ナトリウム・ビューライトSHAAの記載と洗浄剤の処方](<https://patents.google.com/patent/JP2008231346A/ja>)（直接本文：対象の表示名と同じ市販品、洗浄処方への用途）／[ビューライトSHAAの分類・構造式・特長および用途](<https://solutions.sanyo-chemical.co.jp/products/beaulightshaa/>)（直接本文：ラウリルグリコールカルボン酸Naのエーテルカルボン酸塩構造と洗顔などの用途） | 現行で支持 |  |
| ラウリルグリコール酢酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 洗顔料やシャンプーでのメーカーの洗浄用途 | [ラウリルグリコール酢酸ナトリウム・ビューライトSHAAの記載と洗浄剤の処方](<https://patents.google.com/patent/JP2008231346A/ja>)（直接本文：対象の表示名と同じ市販品、洗浄処方への用途）／[ビューライトSHAAの分類・構造式・特長および用途](<https://solutions.sanyo-chemical.co.jp/products/beaulightshaa/>)（直接本文：ラウリルグリコールカルボン酸Naのエーテルカルボン酸塩構造と洗顔などの用途） | 範囲を限定 | メーカー規格に限定し、特定の皮脂除去性能を説明しない。 |
| ラウリルグルコースカルボン酸ナトリウム | 構造 (S1→S1) | ラウリルグルコシドを基にカルボン酸のNa塩を付けた界面活性剤 | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=1078>)（直接本文：ラウリルグルコシドのカルボキシメチルエーテルのNa塩） | 追加出典で支持 | 水相・油相への実測の性状まで一般化せず、Na塩とカルボン酸部分を明示。 |
| ラウリルグルコースカルボン酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 皮膚や毛髪の洗浄用途 | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/14902/sodium-lauryl-glucose-carboxylate/>)（既取得の本文：皮膚や毛髪の洗浄用途） | 範囲を限定 | 皮脂をどの程度落とすかまでは断定しない。 |
| ラウリルグルコシド | 構造 (S1→S1) | グルコースとラウリルアルコールを結びつけた成分 | [Name / description](<https://cosmileeurope.eu/inci/detail/8133/lauryl-glucoside/>)（既取得の本文：ラウリルアルコールとD-グルコースのエーテル） | 現行で支持 |  |
| ラウリルグルコシド | 作用対象 (U1,S2→U1,S2) | 皮膚や毛髪などの洗浄用途 | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/8133/lauryl-glucoside/>)（既取得の本文：皮膚や毛髪などの洗浄用途） | 範囲を限定 | 原料単独の油汚れへの性能を一般化しない。 |
| ラウリル硫酸ナトリウム | 構造 (S1→S1) | ラウリルアルコールの硫酸エステルのNa塩 | [Name / description、Background情報](<https://cosmileeurope.eu/inci/detail/14906/sodium-lauryl-sulfate/>)（既取得の本文：ラウリルアルコール硫酸エステルのNa塩） | 現行で支持 |  |
| ラウリル硫酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 洗浄料の皮膚・毛髪の洗浄用途 | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/14906/sodium-lauryl-sulfate/>)（既取得の本文：洗浄料の皮膚・毛髪の洗浄用途） | 現行で支持 |  |
| ラウリル硫酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 洗浄料での起泡用途 | [FOAMING](<https://cosmileeurope.eu/inci/detail/14906/sodium-lauryl-sulfate/>)（既取得の本文：洗浄料での起泡用途） | 現行で支持 |  |
| ラウリル硫酸ナトリウム | 規格 (S3→S3) | SLESはSLSと異なりEO単位を持つ | [Sodium Lauryl Sulfate versus Sodium Laureth Sulfate の製法比較](<https://www.products.pcc.eu/en/inci-names/sodium-lauryl-sulfate/>)（直接本文：SLESは硫酸化の前にEO付加、SLSは行わない） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ラウリン酸グリセリル | 構造 (S1→S1) | グリセリンとラウリン酸のモノエステル | [表2・PDF17頁 Glyceryl Laurate](<https://cir-safety.org/sites/default/files/glyest122015FAR.pdf#page=17>)（既取得の本文：グリセリンにラウリン酸が一つ付くもの。乳化剤、エモリエント） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ラウリン酸グリセリル | 構造 (S1→S1) | ラウリン酸の炭素数12 | [Definition・Formula](<https://www.ebi.ac.uk/chebi/CHEBI:30805>)（直接本文：ラウリン酸は炭素数12の脂肪酸） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ラウリン酸グリセリル | 作用対象 (U1,S2→U1,S2) | 化粧品の油水乳化 | [表2・PDF17頁 Glyceryl Laurate](<https://cir-safety.org/sites/default/files/glyest122015FAR.pdf#page=17>)（既取得の本文：グリセリンにラウリン酸が一つ付くもの。乳化剤、エモリエント） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ラウリン酸グリセリル | 用途 (U1,S2→U1,S2) | 肌をなめらかに整えるエモリエント用途 | [表2・PDF17頁 Glyceryl Laurate](<https://cir-safety.org/sites/default/files/glyest122015FAR.pdf#page=17>)（既取得の本文：グリセリンにラウリン酸が一つ付くもの。乳化剤、エモリエント） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ラウリン酸ソルビタン | 構造 (S1→S1) | ソルビタンにラウリン酸が結合したエステル | [表1 PDF10頁 Sorbitan Laurate](<https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=10>)（既取得の本文：ソルビタン等とラウリン酸のモノエステル、乳化剤） | 現行で支持 |  |
| ラウリン酸ソルビタン | 規格 (S1→S1) | パルミチン酸（16）よりラウリン酸（12）の炭素鎖が短い | [Definition・Formula](<https://www.ebi.ac.uk/chebi/CHEBI:30805>)（直接本文：ラウリン酸の炭素鎖は12個）／[Definition・Formula](<https://www.ebi.ac.uk/chebi/CHEBI:15756>)（直接本文：パルミチン酸の炭素鎖は16個） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ラウリン酸ソルビタン | 作用対象 (U1,S2→U1,S2) | 製品で油と水を細かく混ぜる乳化用途 | [表1 PDF10頁 Sorbitan Laurate](<https://cir-safety.org/sites/default/files/sorbes122014FAR.pdf#page=10>)（既取得の本文：ソルビタン等とラウリン酸のモノエステル、乳化剤） | 現行で支持 |  |
| ラウリン酸プロピレングリコール | 構造 (S1→S1) | ラウリン酸とプロピレングリコールからなるエステル | [表1・PDF11頁 Propylene Glycol Laurate](<https://www.cir-safety.org/sites/default/files/PGEste_122014_FR.pdf#page=11>)（既取得の本文：ラウリン酸のプロピレングリコールエステル、エモリエントと乳化） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ラウリン酸プロピレングリコール | 作用対象 (U1,S2→U1,S2) | 肌をやわらかくなめらかに保つ用途 | [表1・PDF11頁 Propylene Glycol Laurate](<https://www.cir-safety.org/sites/default/files/PGEste_122014_FR.pdf#page=11>)（既取得の本文：ラウリン酸のプロピレングリコールエステル、エモリエントと乳化） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ラウリン酸プロピレングリコール | 用途 (U1,S2→U1,S2) | 製品中の油と水の乳化用途 | [表1・PDF11頁 Propylene Glycol Laurate](<https://www.cir-safety.org/sites/default/files/PGEste_122014_FR.pdf#page=11>)（既取得の本文：ラウリン酸のプロピレングリコールエステル、エモリエントと乳化） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ラウリン酸ポリエチレングリコール-80ソルビタン | 構造 (S1→S1) | ソルビタン、ラウリン酸、ポリオキシエチレンを持つ成分 | [PEG-80 SORBITAN LAURATE／Name / description](<https://cosmileeurope.eu/inci/detail/11128/peg-80-sorbitan-laurate/>)（既取得の本文：ソルビタンのラウリン酸エステルに平均80のEO単位） | 範囲を限定 | 溶解性まで推定しない。 |
| ラウリン酸ポリエチレングリコール-80ソルビタン | 作用対象 (U1,S2→U1,S2) | 化粧品での洗浄用途 | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/11128/peg-80-sorbitan-laurate/>)（既取得の本文：化粧品での洗浄用途） | 範囲を限定 | すすぎ時の皮脂除去の程度や具体的な処方は断定しない。 |
| ラウリン酸ミリスチン酸ジエタノールアミド | 構造 (S1→S1) | ラウリン酸・ミリスチン酸のジエタノールアミドの混合物 | [表2・PDF20頁 Lauramide/Myristamide DEA の行](<https://cir-safety.org/sites/default/files/amides092011FAR.pdf#page=20>)（直接本文：二種の脂肪酸のジエタノールアミドの混合物、起泡補助・増粘） | 追加出典で支持 | 1分子に二種の脂肪酸が結びつくとの誤読を避ける。 |
| ラウリン酸ミリスチン酸ジエタノールアミド | 作用対象 (U1,S2→U1,S2) | 洗浄料で起泡を助ける | [SURFACTANT - FOAM BOOSTING](<https://cosmileeurope.eu/inci/detail/8001/lauramide-myristamide-dea/>)（既取得の本文：洗浄料で起泡を助ける） | 現行で支持 |  |
| ラウリン酸ミリスチン酸ジエタノールアミド | 作用対象 (U1,S2→U1,S2) | 製品のとろみの調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/8001/lauramide-myristamide-dea/>)（既取得の本文：製品のとろみの調整） | 現行で支持 |  |
| ラウレス硫酸ナトリウム | 構造 (S1→S1) | ラウリルアルコール由来部分、ポリオキシエチレン、硫酸基 | [Name / description および Background](<https://cosmileeurope.eu/inci/detail/14857/sodium-laureth-sulfate/>)（既取得の本文：アルキルエーテル硫酸塩でラウリルと硫酸基の間にEO部分） | 現行で支持 |  |
| ラウレス硫酸ナトリウム | 作用対象 (U1,S2→U1,S2) | シャンプーなどの洗浄料の起泡用途 | [FOAMING／Occurrence in cosmetics](<https://cosmileeurope.eu/inci/detail/14857/sodium-laureth-sulfate/>)（既取得の本文：シャンプーなどの洗浄料の起泡用途） | 現行で支持 |  |
| ラウレス硫酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 肌や髪を洗う用途 | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/14857/sodium-laureth-sulfate/>)（既取得の本文：肌や髪を洗う用途） | 範囲を限定 | 原料単独の具体的な皮脂除去性能は断定しない。 |
| ラウロイルグルタミン酸ジ(オクチルドデシル/フィトステリル/ベヘニル) | 構造 (S1→S1) | ラウロイルグルタミン酸と3種のアルコールのエステル混合物 | [Chemistry：Phytosteryl/Behenyl/Octyldodecyl Lauroyl Glutamate、Table 1](<https://www.cir-safety.org/sites/default/files/TR_PhytosterylGlutamates_122022.pdf#page=4>)（直接本文：ラウロイルグルタミン酸と3種類のアルコールのエステル混合物。各分子に3種が全部入るわけではない） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ラウロイルグルタミン酸ジ(オクチルドデシル/フィトステリル/ベヘニル) | 限定 (S2→S2) | 構成するエステル各分子に3種のアルコールすべてが付くわけではない | [Chemistry：Phytosteryl/Behenyl/Octyldodecyl Lauroyl Glutamate、Table 1](<https://www.cir-safety.org/sites/default/files/TR_PhytosterylGlutamates_122022.pdf#page=4>)（直接本文：ラウロイルグルタミン酸と3種類のアルコールのエステル混合物。各分子に3種が全部入るわけではない） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ラウロイルグルタミン酸ジ(オクチルドデシル/フィトステリル/ベヘニル) | 性状 (S3→S3) | ワックス状のメーカーの原料例 | [PDF1頁 ELDEW PS-304、PS-306 行：INCI・Appearance・別組成比の注記、Emollients](<https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf#page=1>)（直接本文：同じINCIに2つのワックス状の規格がありエモリエント原料、エステル組成比が異なる） | 現行で支持 |  |
| ラウロイルグルタミン酸ジ(オクチルドデシル/フィトステリル/ベヘニル) | 作用対象 (U1,S3→U1,S3) | 皮膚をなめらかに保つ用途のメーカー例 | [PDF1頁 ELDEW PS-304、PS-306 行：INCI・Appearance・別組成比の注記、Emollients](<https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf#page=1>)（直接本文：同じINCIに2つのワックス状の規格がありエモリエント原料、エステル組成比が異なる） | 範囲を限定 | 比較資料のAPS-307のリップ応用を同じ製品に外挿せず、表の特定行に限定。 |
| ラウロイルグルタミン酸ジ(オクチルドデシル/フィトステリル/ベヘニル) | 規格 (N1→N1) | 同じINCIのPS-304とPS-306のエステル組成比は異なる | [PDF1頁 ELDEW PS-304、PS-306 行：INCI・Appearance・別組成比の注記、Emollients](<https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf#page=1>)（直接本文：同じINCIに2つのワックス状の規格がありエモリエント原料、エステル組成比が異なる） | 現行で支持 |  |
| ラウロイルグルタミン酸ジ(オクチルドデシル/フィトステリル/ベヘニル) | 閲覧性 (U1→U1) | 同じPDFの2つのリンクを該当頁に統合 | [PDF1頁 ELDEW PS-304、PS-306 行：INCI・Appearance・別組成比の注記、Emollients](<https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf#page=1>)（直接本文：同じINCIに2つのワックス状の規格がありエモリエント原料、エステル組成比が異なる） | 記録上の注意 | 支持資料は削除せず表のあるPDF1頁へのリンクを残す。 |
| ラウロイルグルタミン酸ジ(コレステリル・オクチルドデシル) | 構造 (S1→S1) | ラウロイルグルタミン酸とコレステロール・オクチルドデカノールのエステル | [PDF12頁 CL-202 製品一覧・ジエステルの名称・INCIと性状](<https://pub-mediabox-storage.rxweb-prd.com/exhibitor/document/exh-99da9055-2472-422a-ae41-159c4e339d77/5304556f-8198-4116-8c1e-3a1feddf8769.pdf#page=12>)（既取得の本文：グルタミン酸のジエステルで、コレステロール、オクチルドデカノールが対応。同一原料は液状） | 現行で支持 |  |
| ラウロイルグルタミン酸ジ(コレステリル・オクチルドデシル) | 性状 (S2→S2) | 液状の原料例 | [PDF1頁 CL-202 行：Emollients、INCI、Appearance](<https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf#page=1>)（直接本文：同じINCIのメーカーの液状エモリエント原料） | 現行で支持 |  |
| ラウロイルグルタミン酸ジ(コレステリル・オクチルドデシル) | 作用対象 (U1,S2→U1,S2) | 肌に油分を補いなめらかに保つ用の液状原料例 | [PDF1頁 CL-202 行：Emollients、INCI、Appearance](<https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf#page=1>)（直接本文：同じINCIのメーカーの液状エモリエント原料） | 範囲を限定 | CL-202の確認。別成分APS-307の処方効果とは分ける。 |
| ラウロイルグルタミン酸ジ(コレステリル・オクチルドデシル) | 閲覧性 (U1→U1) | 同じ比較PDFを成分の表があるPDF1頁に統合 | [PDF1頁 CL-202 行：Emollients、INCI、Appearance](<https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf#page=1>)（直接本文：同じINCIのメーカーの液状エモリエント原料） | 記録上の注意 | 資料の該当箇所への導線のみ整理。 |
| ラウロイルグルタミン酸ジ(フィトステリル/オクチルドデシル) | 構造 (S1→S1) | ラウロイルグルタミン酸と植物ステロール・オクチルドデカノールの混合エステル | [Chemistry・表1 PDF9頁 Phytosteryl/Octyldodecyl Lauroyl Glutamate](<https://www.cir-safety.org/sites/default/files/TR_PhytosterylGlutamates_122022.pdf#page=9>)（既取得の本文：同一INCIの混合エステル、別のベヘニル含有系と区別） | 現行で支持 |  |
| ラウロイルグルタミン酸ジ(フィトステリル/オクチルドデシル) | 性状 (S2→S2) | 液状の原料規格例 | [PDF1頁 PS-203 行：INCI、Appearance、Emollients](<https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf#page=1>)（直接本文：同じINCIの液状エモリエント原料） | 現行で支持 |  |
| ラウロイルグルタミン酸ジ(フィトステリル/オクチルドデシル) | 作用対象 (U1,S2→U1,S2) | メーカー例で肌に油分を補って整える用途 | [PDF1頁 PS-203 行：INCI、Appearance、Emollients](<https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf#page=1>)（直接本文：同じINCIの液状エモリエント原料） | 範囲を限定 | 見出しもPS-203等の原料規格の例に限定。 |
| ラウロイルグルタミン酸ジ(フィトステリル/オクチルドデシル) | 規格 (N1→N1) | ベヘニルを含む別のINCIから区別 | [Chemistry・表1 PDF9頁 Phytosteryl/Octyldodecyl Lauroyl Glutamate](<https://www.cir-safety.org/sites/default/files/TR_PhytosterylGlutamates_122022.pdf#page=9>)（既取得の本文：同一INCIの混合エステル、別のベヘニル含有系と区別） | 現行で支持 |  |
| ラウロイルグルタミン酸ジ(フィトステリル/オクチルドデシル) | 閲覧性 (U1→U1) | 同じ比較PDFのリンクをPDF1頁に統合 | [PDF1頁 PS-203 行：INCI、Appearance、Emollients](<https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-ELDEW-APS-307-E-200729.pdf#page=1>)（直接本文：同じINCIの液状エモリエント原料） | 記録上の注意 | 同じ出典を二つのラベルで表示しない。 |
| ラウロイルグルタミン酸ジオクチルドデセス-2 | 構造 (S1→S1) | ラウロイルグルタミン酸とオクチルドデセス-2のエステル成分 | [AMITER LGOD-2(H) 組成・Dioctyldodeceth-2 Lauroyl Glutamate](<https://ahs-amisoft.jp/html/user_data/assets/pdf/others/inci/LGOD-2%28H%29_INCI_JP.pdf>)（直接本文：日本名称とINCIの同一性） | 範囲を限定 | 油に溶けるという具体的な性状を規格名から推測しない。 |
| ラウロイルグルタミン酸ジオクチルドデセス-2 | 作用対象 (U1,S2→U1,S2) | 当該メーカーのクリームの配合目的は溶剤・感触の安定 | [全成分と配合目的「溶剤」欄（全角－2）](<https://cores-ec.site/ceralabo/products/detail/1163>)（既取得の本文：クリームで水と油を混ぜ、テクスチャーを安定させる旨を説明） | 範囲を限定 | 一般用途や単独の乳化能と断定しない。 |
| ラウロイルリシン | 構造 (S1→S1) | ラウリン酸由来のラウロイル基が結合したリシン | [由来および定義・構造式](<https://kcia.or.kr/cid/search/ingd_view.php?no=5363>)（直接本文：リシンのラウロイル誘導体） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ラウロイルリシン | 作用対象 (U1,S2→U1,S2) | 肌を整える用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/8096/lauroyl-lysine/>)（既取得の本文：肌を整える用途） | 現行で支持 |  |
| ラウロイルリシン | 作用対象 (U1,S2→U1,S2) | 製品の粘度を調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/8096/lauroyl-lysine/>)（既取得の本文：製品の粘度を調整） | 現行で支持 |  |
| ラノリン | 由来 (S1→S1) | 羊毛に付く脂のような物質を精製した原料 | [通常のラノリン：説明と各規格](<https://www.yamakei.jp/product/lanolin/>)（既取得の本文：羊毛に付くウールグリースを精製した油性原料） | 現行で支持 |  |
| ラノリン | 性状 (S1,S2→S1,S2) | ワックス状で水を取り込む無水ラノリンの規格例 | [Lanolin, Anhydrous／Description](<https://doi.usp.org/USPFCC/FCC_F100401_03_01.html>)（直接本文：羊毛より抽出、半固形、水を分離せず取り込む無水規格） | 追加出典で支持 | 食品原料規格は性状の根拠であり化粧品用途は別。 |
| ラノリン | 作用対象 (U1,S2→U1,S2) | 化粧品で肌をなめらかに保つ用途 | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/7960/lanolin/>)（既取得の本文：化粧品で肌をなめらかに保つ用途） | 現行で支持 |  |
| ラノリンアルコール | 製法 (S1→S1) | 羊毛由来ラノリンから得るアルコール類の混合物 | [表1・PDF15頁 Lanolin Alcohol の行](<https://www.cir-safety.org/sites/default/files/FAR_Lanolin_092024.pdf#page=15>)（直接本文：ラノリンの加水分解で得られるアルコール類の混合物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ラノリンアルコール | 作用対象 (U1,S2→U1,S2) | 肌の感触をなめらかに整える用途 | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/7962/lanolin-alcohol/>)（既取得の本文：肌の感触をなめらかに整える用途） | 現行で支持 |  |
| ラノリンアルコール | 作用対象 (U1,S2→U1,S2) | 製品中の油水乳化用途 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/7962/lanolin-alcohol/>)（既取得の本文：製品中の油水乳化用途） | 現行で支持 |  |
| ラフィノース水和物 | 構造 (S1→S1) | ラフィノースは3つの単糖からなるオリゴ糖 | [医薬部外品原料規格 PDF3213頁 ラフィノース水和物の定義](<https://www.mhlw.go.jp/content/000839905.pdf#page=3213>)（既取得の本文：三糖ラフィノースの結晶水を含む化学形） | 現行で支持 |  |
| ラフィノース水和物 | 規格 (S2→S2) | 外原規のラフィノース水和物はラフィノースの水和形 | [医薬部外品原料規格 PDF3213頁 ラフィノース水和物の定義](<https://www.mhlw.go.jp/content/000839905.pdf#page=3213>)（既取得の本文：三糖ラフィノースの結晶水を含む化学形） | 範囲を限定 | 医薬部外品の原料規格であることを明示。 |
| ラフィノース水和物 | 作用対象 (U1,S3→U1,S3) | 化粧品でのラフィノースの整肌用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/13599/raffinose/>)（既取得の本文：化粧品でのラフィノースの整肌用途） | 範囲を限定 | 外原規の水和物の用途まで当該化粧品リストから外挿しない。 |
| ラベンダー花エキス | 部位 (S1→S1) | ラベンダーの花を用いる抽出物 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/8184/lavandula-angustifolia-flower-extract/>)（直接本文：ラベンダーの花の抽出物） | 現行で支持 |  |
| ラベンダー花エキス | 作用対象 (U1,S2→U1,S2) | 製品の着香用途 | [FRAGRANCE](<https://cosmileeurope.eu/inci/detail/8184/lavandula-angustifolia-flower-extract/>)（既取得の本文：製品の着香用途） | 現行で支持 |  |
| ラベンダー花エキス | 作用対象 (U1,S2→U1,S2) | 肌にさっぱりした感触を与える用途 | [REFRESHING](<https://cosmileeurope.eu/inci/detail/8184/lavandula-angustifolia-flower-extract/>)（既取得の本文：肌にさっぱりした感触を与える用途） | 範囲を限定 | 作用対象は肌の感触であり、製品の物性や冷却性能は断定しない。 |
| ラベンダー花エキス | 規格 (S2→S3) | 花の抽出物と精油は別規格 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/8184/lavandula-angustifolia-flower-extract/>)（直接本文：ラベンダーの花の抽出物）／[Type of preparation（essential oil）](<https://cosmileeurope.eu/inci/detail/8190/lavandula-angustifolia-oil/>)（既取得の本文：同じ種の花から得られる別原料の精油） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ラベンダー油 | 由来 (S1→S1) | ラベンダーから得る精油 | [Name of plant／Type of preparation](<https://cosmileeurope.eu/inci/detail/8190/lavandula-angustifolia-oil/>)（既取得の本文：Lavandula angustifolia の精油） | 現行で支持 |  |
| ラベンダー油 | 作用対象 (U1,S2→U1,S2) | 製品に香りをつける目的 | [FRAGRANCE](<https://cosmileeurope.eu/inci/detail/8190/lavandula-angustifolia-oil/>)（既取得の本文：製品に香りをつける目的） | 現行で支持 |  |
| ラベンダー油 | 規格 (S3→S3) | 同じラベンダー油でもロットで香気成分比に差がある | [3.3.1.1、表1・2：ラベンダー油の複数ロット分析](<https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2024.9017>)（直接本文：同じLavandula angustifolia のロット間でも香気の成分比が異なる） | 追加出典で支持 | 対象植物の組成分析のみを参照し、飼料としての作用・安全性は化粧品に外挿しない。 |
| リシノレイン酸セチル | 構造 (S1→S1) | リシノレイン酸とセチルアルコールのエステル | [表5・PDF44頁 Cetyl Ricinoleateの行](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf#page=44>)（既取得の本文：リシノレイン酸のセチルアルコールエステル、skin cond. agent-oc.） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| リシノレイン酸セチル | 構造 (S1→S1) | リシノレイン酸の水酸基 | [Definition／Structure](<https://www.ebi.ac.uk/chebi/CHEBI:28592>)（直接本文：リシノレイン酸は水酸基を持つ脂肪酸） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| リシノレイン酸セチル | 作用対象 (U1,S2→U1,S2) | 肌表面の水分蒸発を抑える配合用途 | [表5・PDF44頁 Cetyl Ricinoleateの行](<https://cir-safety.org/sites/default/files/alkyle032013rep.pdf#page=44>)（既取得の本文：リシノレイン酸のセチルアルコールエステル、skin cond. agent-oc.）／[Purpose Information：Skin-Conditioning Agent - Occlusive](<https://webprod.hc-sc.gc.ca/nhpid-bdipsn/pfsReq?id=68&ind=5&method=slct>)（直接本文：皮膚の表面の水分蒸発を抑える分類） | 追加出典で支持 | 定義上の配合目的を記載し、皮膜の厚みや抑制量は断定しない。 |
| 硫酸アルミニウムカリウム | 構造 (S1→S1) | アルミニウム・カリウムの硫酸塩 | [Potassium Alum 定義、dodecahydrate](<https://doi.usp.org/USPNF/USPNF_M1685_03_01.html>)（直接本文：硫酸アルミニウムカリウムの12水和物としてのカリミョウバン） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 硫酸アルミニウムカリウム | 規格 (S1→S2) | 例示したカリミョウバンは結晶水のある規格 | [Potassium Alum 定義、dodecahydrate](<https://doi.usp.org/USPNF/USPNF_M1685_03_01.html>)（直接本文：硫酸アルミニウムカリウムの12水和物としてのカリミョウバン） | 追加出典で支持 | 無水と水和の規格を同一視しない。 |
| 硫酸アルミニウムカリウム | 作用対象 (U1,S2→U1,S3) | 制汗用途 | [ANTIPERSPIRANT](<https://cosmileeurope.eu/inci/detail/12604/potassium-alum/>)（既取得の本文：肌からの発汗を減らす用途） | 現行で支持 |  |
| 硫酸アルミニウムカリウム | 用途 (U1,S2→U1,S3) | 肌を引き締める収れん用途 | [ADSTRINGENT](<https://cosmileeurope.eu/inci/detail/12604/potassium-alum/>)（既取得の本文：皮膚を引き締める用途） | 現行で支持 |  |
| 硫酸ナトリウム | 構造 (S1→S1) | 硫酸のナトリウム塩 | [Definition and Structure／Physical and Chemical Properties](<https://journals.sagepub.com/doi/full/10.1177/10915818211015921>)（直接本文：硫酸ナトリウムの化学形、無水・水和物の規格の例） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 硫酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 製品の粘度調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/15123/sodium-sulfate/>)（既取得の本文：製品の粘度調整） | 現行で支持 |  |
| 硫酸ナトリウム | 作用対象 (U1,S2→U1,S2) | 製品のかさを調整 | [BULKING](<https://cosmileeurope.eu/inci/detail/15123/sodium-sulfate/>)（既取得の本文：製品のかさを調整） | 範囲を限定 | かさ調整の用途を、粉末基剤への限定や増量の具体的な機構と同義にしない。 |
| 硫酸バリウム | 構造 (S1→S1) | 無機硫酸塩の結晶性粉体 | [Chemistry／Physical and Chemical Properties](<https://www.cir-safety.org/sites/default/files/barium062014final.pdf#page=2>)（直接本文：無機硫酸塩、結晶性で水に不溶） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 硫酸バリウム | 性状 (S1→S1) | 白色顔料として扱う | [Name / description、COLORANT](<https://cosmileeurope.eu/inci/detail/1465/barium-sulfate/>)（既取得の本文：硫酸バリウムは白色顔料CI 77120） | 現行で支持 |  |
| 硫酸バリウム | 性状 (S1,S3→S1,S3) | 水に溶けないため溶解型の着色料と異なる | [Chemistry／Physical and Chemical Properties](<https://www.cir-safety.org/sites/default/files/barium062014final.pdf#page=2>)（直接本文：無機硫酸塩、結晶性で水に不溶） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 硫酸バリウム | 作用対象 (U1,S2→U1,S2) | 顔料として製品の白さを出す | [Name / description、COLORANT](<https://cosmileeurope.eu/inci/detail/1465/barium-sulfate/>)（既取得の本文：硫酸バリウムは白色顔料CI 77120） | 現行で支持 |  |
| 硫酸バリウム | 作用対象 (U1,S2→U1,S2) | 化粧品の透明性を下げる | [OPACIFYING](<https://cosmileeurope.eu/inci/detail/1465/barium-sulfate/>)（既取得の本文：化粧品の透明性を下げる） | 現行で支持 |  |
| 硫酸マグネシウム | 構造 (S1→S1) | マグネシウムの硫酸塩 | [Name / description](<https://cosmileeurope.eu/inci/detail/8562/magnesium-sulfate/>)（既取得の本文：マグネシウムの硫酸塩） | 現行で支持 |  |
| 硫酸マグネシウム | 作用対象 (U1,S2→U1,S2) | 化粧品の粘度の調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/8562/magnesium-sulfate/>)（既取得の本文：化粧品の粘度の調整） | 現行で支持 |  |
| 硫酸マグネシウム | 作用対象 (U1,S2→U1,S2) | 化粧品のかさの調整 | [BULKING](<https://cosmileeurope.eu/inci/detail/8562/magnesium-sulfate/>)（既取得の本文：化粧品のかさの調整） | 範囲を限定 | 製品の基剤そのものや配合量の調整とみなさない。 |
| 硫酸亜鉛 | 構造 (S1→S1) | 亜鉛の硫酸塩 | [Name / description](<https://cosmileeurope.eu/inci/detail/17146/zinc-sulfate/>)（既取得の本文：硫酸の亜鉛塩） | 現行で支持 |  |
| 硫酸亜鉛 | 作用対象 (U1,S2→U1,S2) | 肌を引き締める収れん用途 | [ADSTRINGENT](<https://cosmileeurope.eu/inci/detail/17146/zinc-sulfate/>)（既取得の本文：肌を引き締める収れん用途） | 現行で支持 |  |
| 硫酸亜鉛 | 規格 (S3→S3) | UV防御に用いる酸化亜鉛とは異なる化学形 | [Name / description](<https://cosmileeurope.eu/inci/detail/17146/zinc-sulfate/>)（既取得の本文：硫酸の亜鉛塩）／[ZINC OXIDE／Name・UV FILTER・Background](<https://cosmileeurope.eu/inci/detail/17131/zinc-oxide/>)（直接本文：酸化亜鉛は硫酸亜鉛とは別で、UV防御剤に用いられる） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 硫酸銅 | 構造 (S1→S1) | 銅と硫酸の無機塩 | [Name / description](<https://cosmileeurope.eu/inci/detail/3802/copper-sulfate/>)（既取得の本文：硫酸銅(II)の無機塩） | 現行で支持 |  |
| 硫酸銅 | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに保つ用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/3802/copper-sulfate/>)（既取得の本文：肌をすこやかに保つ用途） | 現行で支持 |  |
| 硫酸銅 | 規格 (S3→S3) | 銅のついたペプチド系成分は別原料 | [COPPER TRIPEPTIDE-1、Substance information](<https://cosmileeurope.eu/inci/detail/3803/copper-tripeptide-1/>)（直接本文：銅のペプチド系の別成分） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| リンゴ果実培養細胞エキス | 部位 (S1→S1) | リンゴ果実由来の原料 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/8630/malus-domestica-fruit-cell-culture-extract/>)（既取得の本文：リンゴの果肉由来の細胞培養原料） | 現行で支持 |  |
| リンゴ果実培養細胞エキス | 製法 (S1→S1) | 細胞を培養して得る抽出物 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/8630/malus-domestica-fruit-cell-culture-extract/>)（既取得の本文：リンゴの果肉由来の細胞培養原料） | 現行で支持 |  |
| リンゴ果実培養細胞エキス | 作用対象 (U1,S2→U1,S2) | 肌を整える目的 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/8630/malus-domestica-fruit-cell-culture-extract/>)（既取得の本文：肌を整える目的） | 現行で支持 |  |
| リンゴ果実培養細胞エキス | 限定 (S2→S3) | 果汁そのものではなく細胞培養を経る原料 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/8630/malus-domestica-fruit-cell-culture-extract/>)（既取得の本文：リンゴの果肉由来の細胞培養原料） | 現行で支持 |  |
| リンゴ酸 | 構造 (S1→S1) | ヒドロキシコハク酸の別名を持つ有機酸 | [SDS 3 組成及び成分情報](<https://anzeninfo.mhlw.go.jp/anzen/gmsds/6915-15-7.html>)（既取得の本文：リンゴ酸の別名ヒドロキシこはく酸、ヒドロキシブタン二酸） | 現行で支持 |  |
| リンゴ酸 | 作用対象 (U1,S2→U1,S2) | 化粧品製剤のpH調整用途 | [BUFFERING](<https://cosmileeurope.eu/inci/detail/8603/malic-acid/>)（既取得の本文：化粧品製剤のpH調整用途） | 範囲を限定 | 皮膚への酸作用や安定性に一般化しない。 |
| リンゴ酸ジイソステアリル | 構造 (S1→S1) | リンゴ酸にアルコール2分子が結びつくジエステル | [CIR PDF9頁 表1 Diisostearyl Malate](<https://www.cir-safety.org/sites/default/files/Malate092012rep.pdf#page=9>)（既取得の本文：同じジエステルとエモリエント用途） | 現行で支持 |  |
| リンゴ酸ジイソステアリル | 構造 (S1→S1) | イソステアリルアルコール由来部分は分岐鎖 | [分岐したイソステアリルアルコールの説明・合成例2の液状油](<https://patents.google.com/patent/JP2019156726A/ja>)（直接本文：同じリンゴ酸ジエステルは枝分かれアルコール由来で、液状の油性成分） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| リンゴ酸ジイソステアリル | 性状 (S1→S2) | 液状油としての原料例 | [分岐したイソステアリルアルコールの説明・合成例2の液状油](<https://patents.google.com/patent/JP2019156726A/ja>)（直接本文：同じリンゴ酸ジエステルは枝分かれアルコール由来で、液状の油性成分） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| リンゴ酸ジイソステアリル | 作用対象 (U1,S2→U1,S2) | 肌をやわらかくなめらかに保つ油性成分 | [CIR PDF9頁 表1 Diisostearyl Malate](<https://www.cir-safety.org/sites/default/files/Malate092012rep.pdf#page=9>)（既取得の本文：同じジエステルとエモリエント用途） | 現行で支持 |  |
| ルイボスエキス | 由来 (S1→S1) | 同一学名のルイボスは南アフリカ原産 | [Native range、Distribution](<https://powo.science.kew.org/taxon/475647-1>)（直接本文：同じ Aspalathus linearis の原産域は南アフリカのケープ地方）／[Name of the plant／Type of preparation](<https://cosmileeurope.eu/inci/detail/1254/aspalathus-linearis-extract/>)（既取得の本文：Aspalathus linearis（ルイボス）の抽出物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ルイボスエキス | 製法 (S1→S1) | ルイボスから取り出す抽出物 | [Name of the plant／Type of preparation](<https://cosmileeurope.eu/inci/detail/1254/aspalathus-linearis-extract/>)（既取得の本文：Aspalathus linearis（ルイボス）の抽出物） | 現行で支持 |  |
| ルイボスエキス | 作用対象 (U1,S2→U1,S2) | 肌の状態を整える用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/1254/aspalathus-linearis-extract/>)（既取得の本文：肌の状態を整える用途） | 現行で支持 |  |
| レイシエキス | 分類 (S1→S1) | レイシと呼ばれるガノデルマ類はキノコ | [Reishi節の分類と呼称](<https://www.cancer.gov/about-cancer/treatment/cam/hp/mushrooms-pdq>)（直接本文：キノコのガノデルマ類の通称と同じ表示名の分類上の幅） | 追加出典で支持 | 通称の範囲と厳密な種の同一性を分ける。 |
| レイシエキス | 由来 (S1→S1) | 出典で指定されるキノコの抽出物 | [GANODERMA LUCIDUM EXTRACT／Type of preparation／SKIN PROTECTING](<https://cosmileeurope.eu/inci/detail/5772/ganoderma-lucidum-extract/>)（既取得の本文：出典がG. lucidumとするエキスの皮膚保護用途） | 現行で支持 |  |
| レイシエキス | 作用対象 (U1,S2→U1,S2) | 肌の保護用途は出典の菌種として収載された抽出原料に限定 | [GANODERMA LUCIDUM EXTRACT／Type of preparation／SKIN PROTECTING](<https://cosmileeurope.eu/inci/detail/5772/ganoderma-lucidum-extract/>)（既取得の本文：出典がG. lucidumとするエキスの皮膚保護用途） | 範囲を限定 | 通称から他の種の抽出物に用途を転用しない。 |
| レイシエキス | 限定 (S3→S3) | 化粧品の配合目的と食品の作用は別 | [GANODERMA LUCIDUM EXTRACT／Type of preparation／SKIN PROTECTING](<https://cosmileeurope.eu/inci/detail/5772/ganoderma-lucidum-extract/>)（既取得の本文：出典がG. lucidumとするエキスの皮膚保護用途） | 記録上の注意 | 経口効果を外用の主張に含めない。 |
| レシチン | 構造 (S1→S1) | レシチンはリン脂質を含む原料 | [3.1.1：由来別と精製工程別のリン脂質組成（表2）](<https://efsa.onlinelibrary.wiley.com/doi/full/10.2903/j.efsa.2017.4742>)（直接本文：リン脂質含有の混合物と、原料・脱油・加工別で組成が異なる例） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| レシチン | 性状 (S1→S1) | リン脂質に水と油になじむ部分がある | [Background information／lecithin／emulsifier explanation](<https://cosmileeurope.eu/inci/detail/8209/lecithin/>)（既取得の本文：両親媒性のリン脂質を含む原料で、油水界面に働く） | 現行で支持 |  |
| レシチン | 作用対象 (U1,S2→U1,S2) | 製品で油と水を混ぜる乳化 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/8209/lecithin/>)（既取得の本文：製品で油と水を混ぜる乳化） | 現行で支持 |  |
| レシチン | 作用対象 (U1,S2→U1,S2) | 肌をなめらかに保つ用途 | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/8209/lecithin/>)（既取得の本文：肌をなめらかに保つ用途） | 現行で支持 |  |
| レシチン | 規格 (S3→S3) | 原料と精製の違いによるリン脂質の組成差 | [3.1.1：由来別と精製工程別のリン脂質組成（表2）](<https://efsa.onlinelibrary.wiley.com/doi/full/10.2903/j.efsa.2017.4742>)（直接本文：リン脂質含有の混合物と、原料・脱油・加工別で組成が異なる例） | 追加出典で支持 | 食品規格の分析は組成差の例であり、化粧品効能の根拠にしない。 |
| レモングラス葉/茎エキス | 部位 (S1→S1) | 表示・供給例ではレモングラス類の葉・茎の抽出物 | [表示名称／製品特徴／INCI](<https://www.ichimaru.co.jp/dev/cosmetics/222>)（既取得の本文：レモングラス葉／茎の抽出物の表示例。ただしC. citratus と C. schoenanthus の学名が同じページ内で異なる） | 現行で支持 |  |
| レモングラス葉/茎エキス | 作用対象 (U1,S2→U1,S2) | メーカーの葉油と葉／茎エキスの組み合わせにおける肌の保湿用例 | [商品の特徴 注10と全成分欄](<https://www.seims.co.jp/shop/g/g4582692463272/>)（直接本文：葉油と葉／茎エキスを保湿成分とする同一メーカーの配合例、両方を別表示） | 範囲を限定 | 同じ注記に両者があり、単独用途として見出しを広げない。 |
| レモングラス葉/茎エキス | 規格 (S2→S3) | 葉／茎エキスと葉油は表示上別原料 | [表示名称／製品特徴／INCI](<https://www.ichimaru.co.jp/dev/cosmetics/222>)（既取得の本文：レモングラス葉／茎の抽出物の表示例。ただしC. citratus と C. schoenanthus の学名が同じページ内で異なる）／[商品の特徴 注10と全成分欄](<https://www.seims.co.jp/shop/g/g4582692463272/>)（直接本文：葉油と葉／茎エキスを保湿成分とする同一メーカーの配合例、両方を別表示） | 現行で支持 |  |
| レモングラス葉/茎エキス | 分類 (S1→) | 当該原料の種（C. citratus／C. schoenanthus） | [表示名称／製品特徴／INCI](<https://www.ichimaru.co.jp/dev/cosmetics/222>)（既取得の本文：レモングラス葉／茎の抽出物の表示例。ただしC. citratus と C. schoenanthus の学名が同じページ内で異なる） | 判断保留 | 同じ原料資料の製品説明とINCI欄で学名が異なる。ラベル上の部位は確かだが種を一意に断定しない。 |
| レンゲソウエキス | 分類 (S1→S1) | レンゲソウはマメ科 | [和名・学名・分類群・利用](<https://www.nies.go.jp/biodiversity/invasive/DB/detail/80930.html>)（直接本文：マメ科 Astragalus sinicus のレンゲソウ、蜜源植物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| レンゲソウエキス | 製法 (S1→S1) | レンゲソウの抽出物 | [Name of the plant／Type of preparation](<https://cosmileeurope.eu/inci/detail/1326/astragalus-sinicus-extract/>)（既取得の本文：同じレンゲソウの溶媒抽出物） | 現行で支持 |  |
| レンゲソウエキス | 作用対象 (U1,S2→U1,S2) | 肌を整える化粧品用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/1326/astragalus-sinicus-extract/>)（既取得の本文：肌を整える化粧品用途） | 現行で支持 |  |
| レンゲソウエキス | 規格 (S3→S3) | 植物の抽出物と花蜜を原料にした蜂蜜の違い | [和名・学名・分類群・利用](<https://www.nies.go.jp/biodiversity/invasive/DB/detail/80930.html>)（直接本文：マメ科 Astragalus sinicus のレンゲソウ、蜜源植物）／[Name of the plant／Type of preparation](<https://cosmileeurope.eu/inci/detail/1326/astragalus-sinicus-extract/>)（既取得の本文：同じレンゲソウの溶媒抽出物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ロイシン | 構造 (S1→S1) | 炭素鎖が枝分かれしたアミノ酸 | [構造式、IUPAC Name／Ontology](<https://www.ebi.ac.uk/chebi/CHEBI:15603>)（直接本文：L-ロイシンの分岐炭素鎖、アミノ酸） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ロイシン | 作用対象 (U1,S2→U1,S2) | 化粧品での整肌用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/8252/leucine/>)（既取得の本文：化粧品での整肌用途） | 現行で支持 |  |
| ロイシン | 作用対象 (U1,S2→U1,S2) | 髪の感触を整える外用用途 | [HAIR CONDITIONING](<https://cosmileeurope.eu/inci/detail/8252/leucine/>)（既取得の本文：髪の感触を整える外用用途） | 現行で支持 |  |
| ローズヒップ油 | 由来 (S1→S1) | ローズヒップに由来する植物油 | [医薬部外品原料規格 PDF3354頁 ローズヒップ油の定義](<https://www.mhlw.go.jp/content/000839905.pdf#page=3354>)（既取得の本文：カニナバラ・ロサルビギノサの種子を圧搾する脂肪油）／[Used plant parts／SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/28672/rosa-canina-seed-oil/>)（直接本文：カニナバラ種子使用、肌をなめらかに保つ化粧品用途）／[ROSA CANINA FRUIT OIL／Used plant parts: Fruit pulp](<https://cosmileeurope.eu/inci/detail/13789/rosa-canina-fruit-oil/>)（既取得の本文：別の化粧品原料にカニナバラ果肉の油） | 現行で支持 |  |
| ローズヒップ油 | 作用対象 (U1,S2→U1,S2) | カニナバラ種子油の肌を柔らかく保つ用途 | [Used plant parts／SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/28672/rosa-canina-seed-oil/>)（直接本文：カニナバラ種子使用、肌をなめらかに保つ化粧品用途） | 追加出典で支持 | 果肉油の用途分類を種子圧搾油に転用せず、種子油の出典を別に確認。 |
| ローズヒップ油 | 規格 (S3→S3) | 花の精油とは別 | [Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/13808/rosa-damascena-flower-oil/>)（直接本文：ダマスクバラの花を原料とする精油） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ローズヒップ油 | 部位 (N1→N1) | 医薬部外品規格はカニナバラなどの種子を圧搾 | [医薬部外品原料規格 PDF3354頁 ローズヒップ油の定義](<https://www.mhlw.go.jp/content/000839905.pdf#page=3354>)（既取得の本文：カニナバラ・ロサルビギノサの種子を圧搾する脂肪油） | 現行で支持 |  |
| ローズヒップ油 | 限定 (N2→N2) | 別の化粧品表示にはカニナバラ果肉の油もある | [ROSA CANINA FRUIT OIL／Used plant parts: Fruit pulp](<https://cosmileeurope.eu/inci/detail/13789/rosa-canina-fruit-oil/>)（既取得の本文：別の化粧品原料にカニナバラ果肉の油） | 範囲を限定 | カニナバラ果肉油と日本の種子規格のローズヒップ油を同一視しない。 |
| ローズ水 | 部位 (S1→S1) | バラの花の水性原料 | [Flowers／Steam distillate／FRAGRANCE](<https://cosmileeurope.eu/inci/detail/13810/rosa-damascena-flower-water/>)（既取得の本文：ダマスクバラの花を水蒸気蒸留した花水、着香用途） | 現行で支持 |  |
| ローズ水 | 製法 (S2→S2) | ダマスクバラの花の水蒸気蒸留による花水の例 | [Flowers／Steam distillate／FRAGRANCE](<https://cosmileeurope.eu/inci/detail/13810/rosa-damascena-flower-water/>)（既取得の本文：ダマスクバラの花を水蒸気蒸留した花水、着香用途） | 現行で支持 |  |
| ローズ水 | 作用対象 (U1,S2→U1,S2) | 化粧品に花水で香りを付ける用途 | [Flowers／Steam distillate／FRAGRANCE](<https://cosmileeurope.eu/inci/detail/13810/rosa-damascena-flower-water/>)（既取得の本文：ダマスクバラの花を水蒸気蒸留した花水、着香用途）／[ローズ化粧水の説明・ローズ水の注釈](<https://www.to-plan.co.jp/product/beauty/lotion.html>)（既取得の本文：化粧水の配合例、バラのほのかな香り） | 範囲を限定 | 見出しを花水の例に限定。製品の他の効果の宣伝は転載しない。 |
| ローズ水 | 規格 (S3→S3) | 花水とバラの精油の区別 | [Flowers／Steam distillate／FRAGRANCE](<https://cosmileeurope.eu/inci/detail/13810/rosa-damascena-flower-water/>)（既取得の本文：ダマスクバラの花を水蒸気蒸留した花水、着香用途）／[Flowers／Fat or essential oil](<https://cosmileeurope.eu/inci/detail/13808/rosa-damascena-flower-oil/>)（直接本文：花の精油として別に定義） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| ローマカミツレ花油 | 部位 (S1→S1) | ローマカミツレの花の精油 | [Name of the plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/1068/anthemis-nobilis-flower-oil/>)（既取得の本文：ローマンカモミールの花から得る油） | 現行で支持 |  |
| ローマカミツレ花油 | 作用対象 (U1,S2→U1,S2) | 製品の着香用途 | [FRAGRANCE](<https://cosmileeurope.eu/inci/detail/1068/anthemis-nobilis-flower-oil/>)（既取得の本文：製品の着香用途） | 現行で支持 |  |
| ローマカミツレ花油 | 作用対象 (U1,S2→U1,S2) | 肌を整える用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/1068/anthemis-nobilis-flower-oil/>)（既取得の本文：肌を整える用途） | 現行で支持 |  |
| ローマカミツレ花油 | 分類 (S3→S3) | ジャーマンカモミール油は別植物 | [Name of the plant／Used plant parts／Type of preparation](<https://cosmileeurope.eu/inci/detail/1068/anthemis-nobilis-flower-oil/>)（既取得の本文：ローマンカモミールの花から得る油）／[Name of the plant／Chamomilla Recutita Oil](<https://cosmileeurope.eu/inci/detail/3050/chamomilla-recutita-oil/>)（直接本文：ジャーマンカモミールは異なる植物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| (C9-12)アルカン | 構造 (S1→S1) | 炭素数9～12の飽和炭化水素の混合物 | [INCIと由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=17157>)（直接本文：9–12の炭素数のアルカンの混合物）／[Substance information](<https://cosmileeurope.eu/inci/detail/2333/c9-12-alkane/>)（既取得の本文：アルカンは飽和炭化水素） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| (C9-12)アルカン | 作用対象 (U1,S2→U1,S2) | 他の原料を溶かす製品内の溶剤用途 | [SOLVENT](<https://cosmileeurope.eu/inci/detail/2333/c9-12-alkane/>)（既取得の本文：他の原料を溶かす製品内の溶剤用途） | 現行で支持 |  |
| (C9-12)アルカン | 作用対象 (U1,S2→U1,S2) | 肌をやわらかく保つ用途 | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/2333/c9-12-alkane/>)（既取得の本文：肌をやわらかく保つ用途） | 範囲を限定 | 製品ののびの向上や特定原料の溶解性までは確認できないため断定しない。 |
| (C12-20)アルキルグルコシド | 構造 (S1→S1) | 炭素数12–20の脂肪族アルコールとグルコースを結合 | [表1 C12-20 Alkyl Glucoside 行](<https://www.cir-safety.org/sites/default/files/decylg122011FRx.pdf#page=13>)（直接本文：炭素数12–20のアルコールとグルコースの縮合で得る成分） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| (C12-20)アルキルグルコシド | 作用対象 (U1,S2→U1,S2) | 化粧品で水と油を乳化 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/2189/c12-20-alkyl-glucoside/>)（既取得の本文：化粧品で水と油を乳化） | 現行で支持 |  |
| (C12-20)アルキルグルコシド | 作用対象 (U1,S2→U1,S2) | 化粧品の洗浄用途 | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/2189/c12-20-alkyl-glucoside/>)（既取得の本文：化粧品の洗浄用途） | 現行で支持 |  |
| (C13,14)イソパラフィン | 構造 (S1→S1) | 炭素数13～14の枝分かれした飽和炭化水素の混合物 | [由来および定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=2522>)（直接本文：炭素数13～14の枝分かれしたアルカンの混合物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| (C13,14)イソパラフィン | 作用対象 (U1,S2→U1,S2) | 化粧品で他成分を溶かす用途 | [SOLVENT](<https://cosmileeurope.eu/inci/detail/2193/c13-14-isoparaffin/>)（既取得の本文：化粧品で他成分を溶かす用途） | 現行で支持 |  |
| (C13,14)イソパラフィン | 作用対象 (U1,S2→U1,S2) | 肌をやわらかく保つ用途 | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/2193/c13-14-isoparaffin/>)（既取得の本文：肌をやわらかく保つ用途） | 範囲を限定 | のびやどの油との相溶性かは原料名から外挿しない。 |
| (C14-22)アルコール | 構造 (S1→S1) | 炭素数14～22の脂肪族アルコール混合物 | [Substance information](<https://cosmileeurope.eu/inci/detail/2213/c14-22-alcohols/>)（直接本文：炭素数14～22の脂肪族アルコールの混合物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| (C14-22)アルコール | 作用対象 (U1,S2→U1,S2) | 他のアルキルグルコシドとの混合原料として水中油型乳化に用いる例 | [MONTANOV L 同一INCI組成／Sprayable O/W white emulsion](<https://www.seppic.com/sites/seppic/files/2017/07/20/form-eu06773c-orga-mineral-sun-spray-spf-vivo-10-broad-spectrum.pdf#page=1>)（直接本文：アルキルグルコシドとの混合原料を水中油型の処方に使用） | 追加出典で支持 | 混合原料全体の使用例であり、単独の乳化能や乳液等への適用範囲は断定しない。 |
| (C20-22)アルコール | 構造 (S1→S1) | 炭素数20～22の脂肪族アルコールの混合物 | [Substance information](<https://cosmileeurope.eu/inci/detail/2242/c20-22-alcohols/>)（直接本文：炭素数20～22の脂肪族アルコール混合物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| (C20-22)アルコール | 作用対象 (U1,S2→U1,S2) | アルキルリン酸と組み合わせた乳化原料の例 | [SENSANOV WR INCI組成とanionic emulsifier、処方表](<https://www.seppic.com/sites/seppic/files/2017/06/15/form-eu06952a-velvety-spray-for-men.pdf#page=1>)（直接本文：アルキルリン酸と当該アルコールの混合原料を乳化剤として使用） | 追加出典で支持 | 当該原料の単独効能と混合原料の用途を区別。 |
| (C20-40)パレス-10 | 構造 (S1→S1) | 炭素数20～40のアルコールのポリオキシエチレン誘導体 | [C20–40 Alketh-10の同義名と定義・構造式](<https://kcia.or.kr/cid/search/ingd_view.php?no=3503>)（直接本文：炭素数20～40のアルコールとポリオキシエチレン） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| (C20-40)パレス-10 | 作用対象 (U1,S2→U1,S2) | 製剤中の水と油の乳化 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/2258/c20-40-pareth-10/>)（既取得の本文：製剤中の水と油の乳化） | 現行で支持 |  |
| (C20-40)パレス-10 | 作用対象 (U1,S2→U1,S2) | 洗浄用途 | [SURFACTANT - CLEANSING](<https://cosmileeurope.eu/inci/detail/2258/c20-40-pareth-10/>)（既取得の本文：洗浄用途） | 範囲を限定 | すすぎ性能を性質として推定せず、洗浄の用途に限定。 |
| (アクリル酸/アクリル酸アルキル(C10-30))コポリマー | 構造 (S1→S1) | アクリル酸などとC10–30アルキルアクリレートの共重合体 | [成分(G) 水溶性増粘剤、定義、TR-1などの品名](<https://patents.google.com/patent/JP2016023150A/ja>)（直接本文：同名成分を水溶性増粘剤に例示。C10–30のアルキルアクリレートを含む架橋共重合体の原料例） | 範囲を限定 | 特許の複数のモノマー候補を踏まえ「アクリル酸など」に限定。 |
| (アクリル酸/アクリル酸アルキル(C10-30))コポリマー | 作用対象 (U1,S2→U1,S2) | 製品の水性部分への増粘の特許原料例 | [成分(G) 水溶性増粘剤、定義、TR-1などの品名](<https://patents.google.com/patent/JP2016023150A/ja>)（直接本文：同名成分を水溶性増粘剤に例示。C10–30のアルキルアクリレートを含む架橋共重合体の原料例） | 範囲を限定 | 同じ処方全体の安定性・のびの効果と原料単独の一般用途は分ける。 |
| (アクリル酸/アクリル酸アルキル(C10-30))コポリマー | 構造 (S3→S3) | 特許が例示するPemulenは架橋タイプ | [成分(G) 水溶性増粘剤、定義、TR-1などの品名](<https://patents.google.com/patent/JP2016023150A/ja>)（直接本文：同名成分を水溶性増粘剤に例示。C10–30のアルキルアクリレートを含む架橋共重合体の原料例）／[PDF3頁 Polymer structures：Pemulen](<https://www.lubrizol.com/-/media/Lubrizol/Health/Literature/Bulletin-01---Polymers-for-Pharmaceutical-Applications.pdf#page=3>)（直接本文：Pemulenのアクリル酸/C10–30アルキルアクリレート・架橋構造のメーカー一次資料） | 追加出典で支持 | 架橋か非架橋かを総称で断定しない。 |
| (アクリル酸/アクリル酸アルキル(C10-30))コポリマー | 規格 (S4→S4) | 表示だけでは個々の原料規格を決められない | [成分(G) 水溶性増粘剤、定義、TR-1などの品名](<https://patents.google.com/patent/JP2016023150A/ja>)（直接本文：同名成分を水溶性増粘剤に例示。C10–30のアルキルアクリレートを含む架橋共重合体の原料例）／[PDF3頁 Polymer structures：Pemulen](<https://www.lubrizol.com/-/media/Lubrizol/Health/Literature/Bulletin-01---Polymers-for-Pharmaceutical-Applications.pdf#page=3>)（直接本文：Pemulenのアクリル酸/C10–30アルキルアクリレート・架橋構造のメーカー一次資料） | 記録上の注意 | 参照した特許の例と原料メーカーの個別規格を区別し、名称統合には手を入れない。 |
| (エイコサン二酸/テトラデカン二酸)ポリグリセリル-10 | 構造 (S1→S1) | 長さの異なる二酸とポリグリセリン-10を結びつけた原料 | [PDF37頁 表3 同一Polyglyceryl-10 Eicosanedioate/Tetradecanedioate 行](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf#page=37>)（既取得の本文：二種の二酸混合物とポリグリセリン-10のエステル、occlusive とhair conditioning） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| (エイコサン二酸/テトラデカン二酸)ポリグリセリル-10 | 規格 (S1→S1) | 10はグリセリン平均重合度 | [CHEMISTRY／Method of manufacture](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf>)（既取得の本文：ポリグリセリン数の平均重合度の読み方） | 現行で支持 |  |
| (エイコサン二酸/テトラデカン二酸)ポリグリセリル-10 | 作用対象 (U1,S2→U1,S2) | 皮膚表面の水分蒸発を抑える用途 | [PDF37頁 表3 同一Polyglyceryl-10 Eicosanedioate/Tetradecanedioate 行](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf#page=37>)（既取得の本文：二種の二酸混合物とポリグリセリン-10のエステル、occlusive とhair conditioning）／[Skin-Conditioning Agent - Occlusive／Comment](<https://webprod.hc-sc.gc.ca/nhpid-bdipsn/pfsReq?id=68&ind=5&method=slct>)（直接本文：皮膚表面の水分蒸発を遅らせる用途の定義） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| (エイコサン二酸/テトラデカン二酸)ポリグリセリル-10 | 用途 (U1,S2→U1,S2) | 髪の感触を整える用途 | [PDF37頁 表3 同一Polyglyceryl-10 Eicosanedioate/Tetradecanedioate 行](<https://cir-safety.org/sites/default/files/PGlyFE092016FR.pdf#page=37>)（既取得の本文：二種の二酸混合物とポリグリセリン-10のエステル、occlusive とhair conditioning） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| (カプリル酸/カプリン酸)ヤシアルキル | 構造 (S1→S1) | ヤシ油由来アルコールとカプリル酸・カプリン酸のエステル混合物 | [表：Coco-caprylate/caprate の定義行](<https://journals.sagepub.com/doi/10.1177/1091581815594027>)（直接本文：ヤシ油脂肪族アルコールとカプリル酸・カプリン酸のエステル混合物） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| (カプリル酸/カプリン酸)ヤシアルキル | 作用対象 (U1,S2→U1,S2) | 肌を柔らかくなめらかに保つ用途 | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/3639/coco-caprylate-caprate/>)（既取得の本文：肌を柔らかくなめらかに保つ用途） | 現行で支持 |  |
| (ジメチルアクリルアミド/アクリロイルジメチルタウリンナトリウム)クロスポリマー | 構造 (S1→S1) | 二つの同名成分の架橋共重合体 | [タウレート系高分子系増粘剤の例とSU-GEL](<https://patents.google.com/patent/JP7076373B2/ja>)（直接本文：同一成分の二種の構成単位と架橋重合体を増粘剤として例示） | 現行で支持 |  |
| (ジメチルアクリルアミド/アクリロイルジメチルタウリンナトリウム)クロスポリマー | 作用対象 (U1,S2→U1,S2) | 特許で化粧品用の増粘剤として例示 | [タウレート系高分子系増粘剤の例とSU-GEL](<https://patents.google.com/patent/JP7076373B2/ja>)（直接本文：同一成分の二種の構成単位と架橋重合体を増粘剤として例示） | 範囲を限定 | のびの調整効果まで当該成分単独で断定しない。 |
| (ジメチルアクリルアミド/アクリロイルジメチルタウリンナトリウム)クロスポリマー | 規格 (N1→N1) | 別のアクリル酸Naを加えた架橋共重合体と区別 | [Table 1：Sodium Acrylate/Acryloyldimethyltaurate/Dimethylacrylamide Crosspolymer](<https://www.cir-safety.org/sites/default/files/ACTAPY042017FR.pdf#page=11>)（直接本文：別成分はアクリル酸ナトリウムも構成単位） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| (スチレン/ビニルピロリドン)コポリマー | 構造 (S1→S1) | スチレンとビニルピロリドンの共重合体 | [STYRENE/VP COPOLYMER／Substance information](<https://cosmileeurope.eu/inci/detail/15652/styrene-vp-copolymer/>)（既取得の本文：スチレンとビニルピロリドンに由来する共重合体の定義） | 現行で支持 |  |
| (スチレン/ビニルピロリドン)コポリマー | 作用対象 (U1,S2→U1,S2) | 塗布した表面の皮膜形成 | [FILM FORMING](<https://cosmileeurope.eu/inci/detail/15652/styrene-vp-copolymer/>)（既取得の本文：塗布した表面の皮膜形成） | 現行で支持 |  |
| (スチレン/ビニルピロリドン)コポリマー | 作用対象 (U1,S2→U1,S2) | 製品そのものの透明感を抑える | [OPACIFYING](<https://cosmileeurope.eu/inci/detail/15652/styrene-vp-copolymer/>)（既取得の本文：製品そのものの透明感を抑える） | 範囲を限定 | 白色になるとは限定せず、作用対象を明確にする。 |
| (スチレン/ビニルピロリドン)コポリマー | 規格 (N1→N1) | VPはビニルピロリドンを指す | [STYRENE/VP COPOLYMER／Substance information](<https://cosmileeurope.eu/inci/detail/15652/styrene-vp-copolymer/>)（既取得の本文：スチレンとビニルピロリドンに由来する共重合体の定義） | 現行で支持 |  |
| (スチレン/ビニルピロリドン)コポリマー | 限定 (N2→N2) | ビニルピロリドンのみのポリマーとは別 | [STYRENE/VP COPOLYMER／Substance information](<https://cosmileeurope.eu/inci/detail/15652/styrene-vp-copolymer/>)（既取得の本文：スチレンとビニルピロリドンに由来する共重合体の定義） | 記録上の注意 | 共重合とホモポリマーを区別するための説明。 |
| (チタン/酸化チタン)焼結物 | 製法 (S1→S1) | 医薬部外品の原料規格のチタン・酸化チタン焼結 | [外原規PDF1771頁の定義・性状](<https://www.pmda.go.jp/files/000240227.pdf#page=1771>)（既取得の本文：チタン末と酸化チタンの加熱焼結物、黒色粉体の外原規） | 範囲を限定 | 原料定義の適用範囲を外原規として明示。 |
| (チタン/酸化チタン)焼結物 | 性状 (S1→S1) | 黒色粉体の外原規 | [外原規PDF1771頁の定義・性状](<https://www.pmda.go.jp/files/000240227.pdf#page=1771>)（既取得の本文：チタン末と酸化チタンの加熱焼結物、黒色粉体の外原規） | 現行で支持 |  |
| (チタン/酸化チタン)焼結物 | 作用対象 (U1,S2→U1,S2) | 化粧品の黒色顔料としての処方資料の例 | [Component (A) Black titanium oxide：titanium/titanium oxide sintered product](<https://patents.google.com/patent/JP7365193B2/en>)（直接本文：口唇化粧料の黒色原料の例として、同じ焼結物を明示） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| (チタン/酸化チタン)焼結物 | 規格 (S3→S3) | 白色酸化チタンそのものではなく焼結物 | [外原規PDF1771頁の定義・性状](<https://www.pmda.go.jp/files/000240227.pdf#page=1771>)（既取得の本文：チタン末と酸化チタンの加熱焼結物、黒色粉体の外原規）／[Component (A) Black titanium oxide：titanium/titanium oxide sintered product](<https://patents.google.com/patent/JP7365193B2/en>)（直接本文：口唇化粧料の黒色原料の例として、同じ焼結物を明示） | 現行で支持 |  |
| (フッ化/水酸化/酸化)/(マグネシウム/K/ケイ素) | 構造 (S1→S1) | Mg・K・ケイ素のある合成雲母系粉体 | [化粧品表示名称、製品説明、一般的特性値、応用例](<https://www.cosfa.co.jp/business/cosmetics/products/sst6/>)（直接本文：合成フッ素4ケイ素雲母、Mg・K・ケイ素の表示、白色度高い規格、パウダーなどへの配合例） | 現行で支持 |  |
| (フッ化/水酸化/酸化)/(マグネシウム/K/ケイ素) | 作用対象 (U1,S2→U1,S2) | 高白色度のメーカー規格例をメイク用品の粉体基剤に使用 | [化粧品表示名称、製品説明、一般的特性値、応用例](<https://www.cosfa.co.jp/business/cosmetics/products/sst6/>)（直接本文：合成フッ素4ケイ素雲母、Mg・K・ケイ素の表示、白色度高い規格、パウダーなどへの配合例） | 範囲を限定 | 定量のなく仕上がりの改善を断定せず原料の色調例として説明。 |
| (ベヘン酸/エイコサン二酸)グリセリル | 構造 (S1→S1) | グリセリンとベヘン酸・エイコサン二酸に由来するエステルを含む原料 | [Proper Names、Chemical Substance](<https://webprod.hc-sc.gc.ca/nhpid-bdipsn/ingredReq?id=14322&wbdisable=true>)（直接本文：グリセリンとベヘン酸のエステル、エイコサン二酸のグリセリンエステルの登録例） | 追加出典で支持 | 一分子に両方が必ず結びつくとは断定しない。 |
| (ベヘン酸/エイコサン二酸)グリセリル | 作用対象 (U1,S2→U1,S2) | 肌に油分を補い柔らかく保つ用途 | [SKIN CONDITIONING - EMOLLIENT](<https://cosmileeurope.eu/inci/detail/5974/glyceryl-behenate-eicosadioate/>)（既取得の本文：肌に油分を補い柔らかく保つ用途） | 現行で支持 |  |
| (ベヘン酸/エイコサン二酸)グリセリル | 作用対象 (U1,S2→U1,S2) | 化粧品の油水乳化 | [SURFACTANT - EMULSIFYING](<https://cosmileeurope.eu/inci/detail/5974/glyceryl-behenate-eicosadioate/>)（既取得の本文：化粧品の油水乳化） | 現行で支持 |  |
| (マレイン酸/ビニルアルコール)コポリマーナトリウム | 構造 (S1→S1) | 無水マレイン酸とビニルアルコールに由来する高分子のNa塩 | [同一INCIと由来・定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=7363>)（直接本文：無水マレイン酸およびビニルアルコールの共重合体のNa塩） | 追加出典で支持 | 無水物とマレイン酸そのものの表現を区別。 |
| (マレイン酸/ビニルアルコール)コポリマーナトリウム | 作用対象 (U1,S2→U1,S2) | 塗った表面に薄い膜をつくる | [FILM FORMING](<https://cosmileeurope.eu/inci/detail/14915/sodium-ma-vinyl-alcohol-copolymer/>)（既取得の本文：塗った表面に薄い膜をつくる） | 現行で支持 |  |
| (マレイン酸/ビニルアルコール)コポリマーナトリウム | 作用対象 (U1,S2→U1,S2) | 粉状の化粧品をまとめる | [BINDING](<https://cosmileeurope.eu/inci/detail/14915/sodium-ma-vinyl-alcohol-copolymer/>)（既取得の本文：粉状の化粧品をまとめる） | 現行で支持 |  |
| (ラウリン酸/ミリスチン酸)トリエタノールアミン | 規格 (S1→S1) | 外原規ではラウリン酸とミリスチン酸のトリエタノールアミン塩を含む | [外原規PDF3118頁の定義](<https://www.pmda.go.jp/files/000240227.pdf#page=3118>)（既取得の本文：ラウリン酸とミリスチン酸のトリエタノールアミン塩の混合物） | 範囲を限定 | 外原規を化粧品表示の全部に適用しない。 |
| (ラウリン酸/ミリスチン酸)トリエタノールアミン | 作用対象 (U1,S2→U1,S2) | 二種の脂肪酸塩を同時配合する洗浄料の特許例 | [実施例：配合組成、二種のトリエタノールアミン塩を併用](<https://patents.google.com/patent/JP2963567B2/ja>)（直接本文：同じ構成の二種類のTEA脂肪酸塩を配合した洗浄料。原料規格の比率と同じではない） | 追加出典で支持 | 同一比率の原料として比較せず、二種の併用例として記載。 |
| (ラウリン酸/ミリスチン酸)トリエタノールアミン | 用途 (U1,S2→) | 外原規の混合物単独での起泡性能 | [外原規PDF3118頁の定義](<https://www.pmda.go.jp/files/000240227.pdf#page=3118>)（既取得の本文：ラウリン酸とミリスチン酸のトリエタノールアミン塩の混合物）／[実施例：配合組成、二種のトリエタノールアミン塩を併用](<https://patents.google.com/patent/JP2963567B2/ja>)（直接本文：同じ構成の二種類のTEA脂肪酸塩を配合した洗浄料。原料規格の比率と同じではない） | 判断保留 | 特許の処方には複数の洗浄成分があり、当該混合物単独の起泡といえない。洗浄処方例は掲載。 |
| (乳酸/グリコール酸)コポリマー | 構造 (S1→S1) | 乳酸とグリコール酸を重合した高分子 | [INCIと由来・定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=6900>)（直接本文：乳酸とグリコール酸の共重合体） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| (乳酸/グリコール酸)コポリマー | 作用対象 (U1,S2→U1,S2) | 化粧品の整肌用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/7750/lactic-acid-glycolic-acid-copolymer/>)（既取得の本文：化粧品の整肌用途） | 現行で支持 |  |
| (乳酸/グリコール酸)コポリマー | 規格 (S2→S2) | 高分子であり個別の酸そのままと異なる | [INCIと由来・定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=6900>)（直接本文：乳酸とグリコール酸の共重合体） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 1,2-ヘキサンジオール | 構造 (S1→S1) | 炭素6個・水酸基2個を持つ構造 | [Formula、構造図とInChI](<https://webbook.nist.gov/cgi/cbook.cgi?ID=C6920225>)（直接本文：6個の炭素に隣接する2個の水酸基） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 1,2-ヘキサンジオール | 作用対象 (U1,S2→U1,S2) | 製剤中で他の成分を溶かす用途 | [SOLVENT](<https://cosmileeurope.eu/inci/detail/5/1-2-hexanediol/>)（既取得の本文：製剤中で他の成分を溶かす用途） | 現行で支持 |  |
| 1,2-ヘキサンジオール | 作用対象 (U1,S2→U1,S2) | 肌をすこやかに整える | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/5/1-2-hexanediol/>)（既取得の本文：肌をすこやかに整える） | 現行で支持 |  |
| 亜硫酸水素ナトリウム | 構造 (S1→S1) | 亜硫酸水素のナトリウム塩 | [Identity／Synonyms: sodium hydrogen sulfite](<https://www.osha.gov/chemicaldata/614>)（直接本文：亜硫酸の一ナトリウム塩である亜硫酸水素塩） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 亜硫酸水素ナトリウム | 作用対象 (U1,S2→U1,S2) | 酸素に起因する製品中の成分変化を抑制 | [ANTIOXIDANT](<https://cosmileeurope.eu/inci/detail/14570/sodium-bisulfite/>)（既取得の本文：酸素に起因する製品中の成分変化を抑制） | 範囲を限定 | 製剤の酸化防止と個別の還元反応を分け、作用対象を製品中の成分に指定。 |
| 異性化糖 | 構造 (S1→S1) | 糖の異性化により得られる糖類の混合物 | [Name / description：Isomerised saccharides](<https://cosmileeurope.eu/inci/detail/13941/saccharide-isomerate/>)（既取得の本文：異性化した糖類） | 現行で支持 |  |
| 異性化糖 | 作用対象 (U1,S2→U1,S2) | 製品自体の保水 | [HUMECTANT](<https://cosmileeurope.eu/inci/detail/13941/saccharide-isomerate/>)（既取得の本文：製品自体の保水） | 現行で支持 |  |
| 異性化糖 | 作用対象 (U1,S3→U1,S3) | PENTAVITIN向けの肌の保湿の原料用途 | [PENTAVITIN／INCI Saccharide Isomerate／Skin hydration](<https://www.dsm-firmenich.com/en/businesses/perfumery-beauty/beauty-care/products/pentavitin.html>)（直接本文：同一INCIのメーカー原料の肌の保湿用途） | 範囲を限定 | 製品中の保水とは異なるメーカーの用例。 |
| 雲母チタン | 構造 (S1→S1) | 板状雲母の表面への二酸化チタン被覆 | [二酸化チタン被覆雲母／真珠光沢、光の散乱と干渉](<https://www.sccj-ifscc.com/library/glossary_detail/1197>)（既取得の本文：微細な板状の雲母に二酸化チタンを被覆、光沢と色調）／[冒頭の雲母チタン基材・被覆・干渉色](<https://www.jstage.jst.go.jp/article/sccj1979/21/3/21_3_238/_pdf#page=1>)（直接本文：薄片状雲母への二酸化チタン被覆、光反射による真珠光沢） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 雲母チタン | 作用対象 (U1,S2→U1,S2) | 光の反射・干渉による化粧品の真珠光沢と色調 | [二酸化チタン被覆雲母／真珠光沢、光の散乱と干渉](<https://www.sccj-ifscc.com/library/glossary_detail/1197>)（既取得の本文：微細な板状の雲母に二酸化チタンを被覆、光沢と色調）／[冒頭の雲母チタン基材・被覆・干渉色](<https://www.jstage.jst.go.jp/article/sccj1979/21/3/21_3_238/_pdf#page=1>)（直接本文：薄片状雲母への二酸化チタン被覆、光反射による真珠光沢） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 液化石油ガス | 構造 (S1→S1) | LPGは液化石油ガスの混合原料 | [General Description：LPGの混合組成・aerosol propellant](<https://cameochemicals.noaa.gov/chemical/987>)（直接本文：液化石油ガスは複数の炭化水素の混合物、噴射剤に利用） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 液化石油ガス | 作用対象 (U1,S1→U1,S1) | エアゾール容器で化粧品の内容物を押し出す用途 | [General Description：LPGの混合組成・aerosol propellant](<https://cameochemicals.noaa.gov/chemical/987>)（直接本文：液化石油ガスは複数の炭化水素の混合物、噴射剤に利用）／[PDF6頁 [0051] 一般的なエアゾール化粧品用噴射剤](<https://patentimages.storage.googleapis.com/e9/dd/54/0b8de2299ab620/EP4331685A1.pdf#page=6>)（既取得の本文：化粧品の噴射剤にLPGを例示） | 範囲を限定 | 製品を噴射する機能を見出しに示す。 |
| 液化石油ガス | 限定 (S2→S2) | この配合目的は肌の作用ではなく容器からの噴射 | [PDF6頁 [0051] 一般的なエアゾール化粧品用噴射剤](<https://patentimages.storage.googleapis.com/e9/dd/54/0b8de2299ab620/EP4331685A1.pdf#page=6>)（既取得の本文：化粧品の噴射剤にLPGを例示） | 記録上の注意 | 作用対象を区分する注記として維持。 |
| 架橋ポリスチレン | 構造 (S1→S1) | ポリスチレンを架橋構造にした高分子 | [1.2.14 ポリスチレン、架橋共重合体、化粧品用粒子の規格例](<https://www.mhlw.go.jp/content/11120000/001471340.pdf#page=32>)（直接本文：化粧品向けの架橋ポリスチレンの粒子形状と別規格） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 架橋ポリスチレン | 作用対象 (U1,S2→U1,S2) | 粒子状粉体としてファンデーションの特許比較処方で配合 | [比較例3、段落0029～0030のパウダーファンデーション例](<https://patents.google.com/patent/JP3587759B2/ja>)（直接本文：架橋ポリスチレン粒子を粉体状製品に使用した比較処方例） | 範囲を限定 | 比べられた別の多層粒子の機能を架橋ポリスチレンに移さない。 |
| 架橋型アルキルポリエーテル変性シリコーン | 構造 (S1→S1) | アルキル基とポリエーテルを含むシリコーン架橋原料 | [Polyether Modified Silicone Gels／Alkyl type／KSG-310](<https://www.shinetsusilicone-global.com/products/personalcare/products/silicone_gels.shtml>)（既取得の本文：化学構造にアルキル鎖を持つ架橋ポリエーテル変性シリコーン） | 範囲を限定 | 油・水への個別の溶解度を仮定しない。 |
| 架橋型アルキルポリエーテル変性シリコーン | 作用対象 (U1,S2→U1,S2) | メーカーの油と架橋成分の混合ゲルの油中水型乳化 | [INCI、Grade、油中水型乳化](<https://www.shinetsusilicone-global.com/guide/cosme/products/ksg-310/>)（直接本文：架橋型のアルキルポリエーテル変性シリコーンを油と組み合わせた乳化の例） | 追加出典で支持 | 架橋成分単独の乳化機能と混合ゲルの機能を区別する。 |
| 架橋型アルキルポリエーテル変性シリコーン | 用途 (U1,S2→U1,S2) | メーカーの混合ゲル系列における油相増粘 | [KSG SeriesのOil phase thickening、alkyl type](<https://www.shinetsusilicone-global.com/products/personalcare/products/silicone_gels.shtml>)（既取得の本文：ゲル化したメーカーの原料系列に油相増粘用途） | 範囲を限定 | 見出しにも混合物の規格例と明記。 |
| 架橋型シリコーン・網状型シリコーンブロック共重合体 | 構造 (S1→S1) | 網目状に架橋したシリコーン | [Vinyl Dimethicone/Methicone Silsesquioxane Crosspolymer：定義、VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/16873/vinyl-dimethicone-methicone-silsesquioxane-crosspolymer/>)（既取得の本文：同一INCIは架橋ポリマー、化粧品の粘度調整に用いる） | 現行で支持 |  |
| 架橋型シリコーン・網状型シリコーンブロック共重合体 | 作用対象 (U1,S2→U1,S2) | KSP-100の被覆球状粉体を製品の使用感・伸びに用いる例 | [Product Information INCI・Description・Molecular Model](<https://www.shinetsusilicone-global.com/guide/cosme/products/ksp-100/>)（直接本文：球状シリコーンゴムを樹脂で被覆した複合粉体、感触と伸び） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 架橋型シリコーン・網状型シリコーンブロック共重合体 | 用途 (U1,S3→U1,S3) | 実際に挙げたビニルジメチコン／メチコンシルセスキオキサンクロスポリマーの粘度調整 | [Vinyl Dimethicone/Methicone Silsesquioxane Crosspolymer：定義、VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/16873/vinyl-dimethicone-methicone-silsesquioxane-crosspolymer/>)（既取得の本文：同一INCIは架橋ポリマー、化粧品の粘度調整に用いる） | 範囲を限定 | 網状型全般の用途ではなく確認した粉体原料の範囲に限定。 |
| 架橋型ポリエーテル変性シリコーン混合物 | 構造 (S1→S1) | ポリエーテル部分を持つ架橋シリコーンを油に混ぜたゲル | [KSG-210 product info、Base oil／Cross-linked polymer table、W/Si／W/O](<https://www.shinetsusilicone-global.com/guide/cosme/products/ksg-210/>)（直接本文：架橋ポリエーテル変性シリコーンとジメチコン油のゲル。乳化用、系列の油と架橋成分の別規格） | 範囲を限定 | ポリエーテルの水への溶解性は断定しない。 |
| 架橋型ポリエーテル変性シリコーン混合物 | 作用対象 (U1,S2→U1,S2) | 混合原料でシリコーン油等の中に水を分散 | [KSG-210 product info、Base oil／Cross-linked polymer table、W/Si／W/O](<https://www.shinetsusilicone-global.com/guide/cosme/products/ksg-210/>)（直接本文：架橋ポリエーテル変性シリコーンとジメチコン油のゲル。乳化用、系列の油と架橋成分の別規格） | 範囲を限定 | 当該メーカー原料に確認できる油中水型乳化に限る。 |
| 架橋型ポリエーテル変性シリコーン混合物 | 規格 (S3→S3) | 混合油・架橋成分の違う規格の例 | [KSG-210 product info、Base oil／Cross-linked polymer table、W/Si／W/O](<https://www.shinetsusilicone-global.com/guide/cosme/products/ksg-210/>)（直接本文：架橋ポリエーテル変性シリコーンとジメチコン油のゲル。乳化用、系列の油と架橋成分の別規格） | 現行で支持 |  |
| 架橋型ポリエーテル変性シリコーン混合物 | 用途 (U1→) | 当該混合表示の油相の増粘 | [KSG-210 product info、Base oil／Cross-linked polymer table、W/Si／W/O](<https://www.shinetsusilicone-global.com/guide/cosme/products/ksg-210/>)（直接本文：架橋ポリエーテル変性シリコーンとジメチコン油のゲル。乳化用、系列の油と架橋成分の別規格） | 判断保留 | 同系列の別ゲルの増粘用途は確認できるが、このカードの一次資料は同一混合原料の乳化が中心。増粘は表示しない。 |
| 海塩 | 由来 (S1→S1) | 海水由来で主な結晶成分は塩化ナトリウム | [CXS 150-1985 PDF3頁 §2 Description](<https://www.fao.org/fao-who-codexalimentarius/sh-proxy/en/?lnk=1&url=https%3A%2F%2Fworkspace.fao.org%2Fsites%2Fcodex%2FStandards%2FCXS+150-1985%2FCXS_150e.pdf#page=3>)（直接本文：海由来の塩を含み、塩化ナトリウムを主成分とする結晶性原料） | 追加出典で支持 | 食品規格は組成のみ、化粧品用途は別資料。 |
| 海塩 | 作用対象 (U1,S2→U1,S2) | 粒状で肌表面をこする洗浄補助用途 | [Sea Salt／ABRASIVE](<https://cosmileeurope.eu/inci/detail/22800/sea-salt/>)（既取得の本文：表面を粒子などでこすり汚れを取り除く用途） | 現行で支持 |  |
| 海塩 | 作用対象 (U1,S3→U1,S3) | 肌を整える用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/22800/sea-salt/>)（既取得の本文：肌を整える用途） | 現行で支持 |  |
| 海塩 | 限定 (S4→S4) | 液に溶けた場合は粒によるスクラブ作用と異なる | [Sea Salt／ABRASIVE](<https://cosmileeurope.eu/inci/detail/22800/sea-salt/>)（既取得の本文：表面を粒子などでこすり汚れを取り除く用途） | 記録上の注意 | 粒子を用いる物理的用途と溶解した塩を区別。 |
| 海藻エキス(5) | 規格 (S1→S1) | 医薬部外品の添加物表示名の区分 | [添加物リストの「海藻エキス(5)」行と他番号の各行](<https://www.mhlw.go.jp/web/t_doc?dataId=00tc7231&dataType=1&pageNo=1>)（既取得の本文：医薬部外品に添加物として収載される独立した番号） | 範囲を限定 | リストに定義のない紅藻類一般へ広げない。 |
| 海藻エキス(5) | 由来 (S2→S2) | スサビノリ由来でポルフィランを含むメーカー例 | [IPF-100K 原材料・特徴・基本情報・保湿表示](<https://www.ichimaru.co.jp/cosmetics/266>)（既取得の本文：スサビノリ由来、ポルフィラン多糖を含む保湿向けの規格の一例） | 現行で支持 |  |
| 海藻エキス(5) | 作用対象 (U1,S2→U1,S2) | 保湿用途は当該メーカーの原料例 | [IPF-100K 原材料・特徴・基本情報・保湿表示](<https://www.ichimaru.co.jp/cosmetics/266>)（既取得の本文：スサビノリ由来、ポルフィラン多糖を含む保湿向けの規格の一例） | 範囲を限定 | 同規格名の全原料を一律にスサビノリとしない。 |
| 海藻エキス(5) | 限定 (S3→S3) | 他番号はリストで別行の規格 | [添加物リストの「海藻エキス(5)」行と他番号の各行](<https://www.mhlw.go.jp/web/t_doc?dataId=00tc7231&dataType=1&pageNo=1>)（既取得の本文：医薬部外品に添加物として収載される独立した番号） | 現行で支持 |  |
| 海藻エキス(5) | 限定 (N1→N1) | 番号の違う規格・海藻種の選択名を統合しない | [添加物リストの「海藻エキス(5)」行と他番号の各行](<https://www.mhlw.go.jp/web/t_doc?dataId=00tc7231&dataType=1&pageNo=1>)（既取得の本文：医薬部外品に添加物として収載される独立した番号） | 記録上の注意 | 画面表示の整理方針。 |
| 甘草フラボノイド | 由来 (S1→S1) | 甘草から抽出するフラボノイドを含む原料 | [ホワイト エマルジョン エッセンス／甘草由来保湿成分の説明と全成分](<https://www.acseine.co.jp/shop/g/g4900421003610/>)（直接本文：同じ表示の甘草フラボノイドを保湿成分として記載） | 現行で支持 |  |
| 甘草フラボノイド | 部位 (S1→S2) | 外原規の原料は甘草の根と根茎 | [医薬部外品原料規格 PDF1026頁 カンゾウフラボノイドの定義](<https://www.mhlw.go.jp/content/000839905.pdf#page=1026>)（既取得の本文：同属甘草の根・根茎を抽出した原料規格） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 甘草フラボノイド | 作用対象 (U1,S2→U1,S3) | メーカーの化粧品例に肌の保湿成分と記載 | [ホワイト エマルジョン エッセンス／甘草由来保湿成分の説明と全成分](<https://www.acseine.co.jp/shop/g/g4900421003610/>)（直接本文：同じ表示の甘草フラボノイドを保湿成分として記載） | 範囲を限定 | 規格例とメーカーの化粧品を同一抽出規格と断定しない。 |
| 甘草フラボノイド | 構造 (S3→S4) | 同じ由来でもグリチルリチン酸やその塩とは別 | [EMA PDF5頁 §1.1 Saponins・Flavonoids](<https://www.ema.europa.eu/en/documents/herbal-report/draft-assessment-report-glycyrrhiza-glabra-l-gycyrrhiza-inflata-bat-glycyrrhiza-uralensis-fisch-radix-revision-1_en.pdf#page=5>)（直接本文：フラボノイド系とトリテルペン配糖体のグリチルリチン酸は別群） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 吸着精製ラノリン | 由来 (S1→S1) | 羊毛から得るラノリン | [原料規格PDF250頁：定義・性状](<https://www.mhlw.go.jp/file/06-Seisakujouhou-11120000-Iyakushokuhinkyoku/300329yakutenki_1.pdf#page=250>)（既取得の本文：羊毛のラノリンから活性白土で不純物を吸着除去したワックス） | 現行で支持 |  |
| 吸着精製ラノリン | 製法 (S1→S1) | 外原規では活性白土を使った吸着精製 | [原料規格PDF250頁：定義・性状](<https://www.mhlw.go.jp/file/06-Seisakujouhou-11120000-Iyakushokuhinkyoku/300329yakutenki_1.pdf#page=250>)（既取得の本文：羊毛のラノリンから活性白土で不純物を吸着除去したワックス） | 範囲を限定 | 医薬部外品規格として範囲を限定。 |
| 吸着精製ラノリン | 性状 (S1→S1) | ワックス状（同規格では軟膏様） | [原料規格PDF250頁：定義・性状](<https://www.mhlw.go.jp/file/06-Seisakujouhou-11120000-Iyakushokuhinkyoku/300329yakutenki_1.pdf#page=250>)（既取得の本文：羊毛のラノリンから活性白土で不純物を吸着除去したワックス） | 現行で支持 |  |
| 吸着精製ラノリン | 作用対象 (U1,S2→U1,S2) | メーカー例ではクリーム・口紅の油性原料 | [吸着精製ラノリン ホワイトラノリンの規格と用途欄](<https://yamakei.b-smile.jp/item-detail/1634355>)（既取得の本文：同一メーカー規格の化粧品用途、クリームや口紅等） | 範囲を限定 | 油性原料の例であり、薬用の効能を転用しない。 |
| 桑黄抽出液 | 由来 (S1→S1) | 桑黄と呼ばれるキノコの抽出液の例 | [桑黄抽出液-P、Phellinus Linteus Extractの原料説明](<https://www.sansho-pharma.com/products/materialslist/pdf/sanshopharma_materialslist.pdf#page=55>)（直接本文：メーカーの対応するキノコ原料と抽出液名） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 桑黄抽出液 | 作用対象 (U1,S2→U1,S2) | メーカーの処方例で同じ表示の抽出液を他成分と一緒に保湿目的で使用 | [製品リニューアルの原料注3](<https://www.sansho-pharma.com/news/list/23>)（直接本文：桑黄抽出液を保湿成分として製品に採用、ほかの成分と配合） | 追加出典で支持 | 原料案内にある美肌評価の内容を整肌一般に転用せず、確認できた配合例の保湿に限定。 |
| 桑黄抽出液 | 限定 (S3→S3) | 食用・経口での用途と区別 | [製品リニューアルの原料注3](<https://www.sansho-pharma.com/news/list/23>)（直接本文：桑黄抽出液を保湿成分として製品に採用、ほかの成分と配合） | 記録上の注意 | 特定の生理作用や経口の効能は説明に含めない。 |
| 軽質イソパラフィン | 構造 (S1→S1) | 医薬部外品の原料規格ではイソパラフィンを主成分とする液状混合物 | [原料規格PDF1140頁：定義、性状](<https://www.pmda.go.jp/files/000240227.pdf#page=1140>)（既取得の本文：主にイソパラフィンの炭化水素の無色液状混合物） | 追加出典で支持 | 粘度やイソドデカン含有率をすべての同名原料で等しいとしない。 |
| 軽質イソパラフィン | 作用対象 (U1,S2→U1,S2) | メーカーの同系列のイソドデカンを含むシリコーンゲルの基剤例 | [KSG-42A Component A product info、Base Oil](<https://www.shinetsusilicone-global.com/guide/cosme/products/ksg-42a/>)（直接本文：イソドデカンを含む混合型シリコーンゲルの原料例） | 追加出典で支持 | イソドデカンの真の溶剤機能を当該混合表示すべてに転用しない。 |
| 軽質流動イソパラフィン | 規格 (S1→S1) | 外原規の側鎖を有する液状炭化水素の混合物 | [原料規格PDF1143頁：定義、性状](<https://www.pmda.go.jp/files/000240227.pdf#page=1143>)（既取得の本文：イソブテンとn-ブテンを共重合・水素添加した側鎖のある液状混合物） | 追加出典で支持 | 軽質イソパラフィンや他の炭化水素規格とは分ける。 |
| 軽質流動イソパラフィン | 作用対象 (U1,S2→U1,S2) | クレンジング処方における油性原料の例 | [クレンジング組成物：油剤の例、軽質流動イソパラフィン](<https://patents.google.com/patent/JP2008184413A/ja>)（直接本文：メイク落としで用いる液状炭化水素の油剤例） | 範囲を限定 | 一般的な溶媒性能と原料単独のクレンジング効果までは断定しない。 |
| 硬化油 | 製法 (S1→S1) | 油脂への水素添加、固まる性質を持つ水添規格例 | [Hydrogenated Vegetable Oil：Name、背景とエモリエント](<https://cosmileeurope.eu/inci/detail/6760/hydrogenated-vegetable-oil/>)（既取得の本文：植物油の水素添加で得る油性原料、エモリエント）／[SOFTISAN 154：Hydrogenated Palm Oil、Emollient、Solid Lipids](<https://www.ioioleo.de/en/personal-care/product/softisan-154/>)（既取得の本文：水添パーム油の固形脂質規格のエモリエント用途） | 現行で支持 |  |
| 硬化油 | 作用対象 (U1,S2→U1,S2) | 肌をやわらかく保つ水添パーム油の例 | [SOFTISAN 154：Hydrogenated Palm Oil、Emollient、Solid Lipids](<https://www.ioioleo.de/en/personal-care/product/softisan-154/>)（既取得の本文：水添パーム油の固形脂質規格のエモリエント用途） | 範囲を限定 | 硬化油の全規格に用途を外挿しない。 |
| 硬化油 | 規格 (S3→S3) | 由来や規格によって融点などが異なる | [製品の定義・融点の比較・PDF5頁の国内表示名](<https://tr.organic-materials.com/cms/wp-content/uploads/2020/09/1_TDSC_SOFTISAN_100_142_154_final%E5%92%8C%E6%96%87.pdf#page=5>)（既取得の本文：植物油を水添加工した各規格の融点が異なる） | 現行で支持 |  |
| 紅茶エキス | 製法 (S1→S1) | 酸化させた茶葉から作る紅茶の抽出物 | [Black tea、茶葉の処理と酸化](<https://lpi.oregonstate.edu/mic/food-beverages/tea>)（直接本文：茶葉を揉んで酸化を進め、紅茶を作る工程）／[紅茶エキス＆オーガニック保湿成分配合／アッサムティーエキス](<https://www.c-roland.co.jp/products/tea-beaute/>)（直接本文：保湿向け製品の一つに配合するアッサム紅茶由来の茶葉エキス） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 紅茶エキス | 作用対象 (U1,S2→U1,S2) | アッサム紅茶などの抽出物を配合する保湿向け製品例 | [紅茶エキス＆オーガニック保湿成分配合／アッサムティーエキス](<https://www.c-roland.co.jp/products/tea-beaute/>)（直接本文：保湿向け製品の一つに配合するアッサム紅茶由来の茶葉エキス）／[紅茶エキス（チャ葉エキス）とほかの植物エキスの組み合わせ](<https://www.2wayworld.jp/bibiday/teatime_hand/>)（直接本文：紅茶抽出物を保湿向けの製品の配合に使う例） | 追加出典で支持 | 抽出物単独が保湿剤と根拠なく断定せず、処方への配合例に限定する。 |
| 紅茶エキス | 規格 (S3→S3) | 紅茶由来の抽出物と紅茶の香りを付ける香料は別 | [紅茶エキス＆オーガニック保湿成分配合／アッサムティーエキス](<https://www.c-roland.co.jp/products/tea-beaute/>)（直接本文：保湿向け製品の一つに配合するアッサム紅茶由来の茶葉エキス） | 記録上の注意 | 製品の香りの記載を抽出物の配合目的と混同しない。 |
| 高融点パラフィン(2) | 規格 (S1→S1) | 医薬部外品規格における石油由来の高融点ワックス | [外原規PDF1228頁：高融点パラフィン(2) 定義・融点](<https://www.mhlw.go.jp/content/000839905.pdf#page=1228>)（既取得の本文：石油から得る炭化水素ワックス、高融点の別規格） | 範囲を限定 | 定義が適用される規格を明示。 |
| 高融点パラフィン(2) | 作用対象 (U1,S2→U1,S2) | 整髪料の油性部分に用いるワックスの処方例 | [成分(A)、整髪料の成分例：パラフィンSP-0165、高融点パラフィン(2)](<https://patents.google.com/patent/JP6793531B2/ja>)（直接本文：該当規格を乳化整髪料の炭化水素ワックスとして例示） | 範囲を限定 | 処方結果は複合処方であり、当該成分が単独で硬さを決めるとはしない。 |
| 高融点パラフィン(2) | 限定 (S3→S3) | 括弧付きの(2)は原料規格区分 | [外原規PDF1228頁：高融点パラフィン(2) 定義・融点](<https://www.mhlw.go.jp/content/000839905.pdf#page=1228>)（既取得の本文：石油から得る炭化水素ワックス、高融点の別規格） | 現行で支持 |  |
| 高融点マイクロクリスタリンワックス | 規格 (S1→S1) | 医薬部外品の原料規格での石油由来の白色固体・高融点の性質 | [外原規PDF1193頁 高融点マイクロクリスタリンワックス 定義・性状・融点](<https://www.pmda.go.jp/files/000240227.pdf#page=1193>)（既取得の本文：石油由来の炭化水素白色固体、高融点規格） | 範囲を限定 | 高融点と引火性などを混同せず、他規格の化粧品と区別する。 |
| 高融点マイクロクリスタリンワックス | 作用対象 (U1,S2→U1,S2) | 睫毛用化粧料の固体ワックスの処方例 | [睫毛用の化粧料、O/W型と高融点マイクロクリスタリンワックスの例](<https://patents.google.com/patent/JP2022110846A/ja>)（直接本文：同じ成分をマスカラ用ワックスとして例示） | 範囲を限定 | 当該ワックス単独のカール性能は断定しない。 |
| 合成ワックス | 構造 (S1→S1) | 炭化水素を主成分とする合成ワックスの例 | [Background information：synthetic wax is a purified solid paraffin、consistency enhancer](<https://cosmileeurope.eu/inci/detail/15771/synthetic-wax/>)（既取得の本文：合成ワックスには炭化水素の固体パラフィンの例、製剤の硬さを調整する用途） | 現行で支持 |  |
| 合成ワックス | 作用対象 (U1,S2→U1,S2) | 化粧品の硬さの調整の用途 | [Background information：synthetic wax is a purified solid paraffin、consistency enhancer](<https://cosmileeurope.eu/inci/detail/15771/synthetic-wax/>)（既取得の本文：合成ワックスには炭化水素の固体パラフィンの例、製剤の硬さを調整する用途） | 現行で支持 |  |
| 合成ワックス | 作用対象 (U1,S2→U1,S2) | 製品のとろみを調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/15771/synthetic-wax/>)（既取得の本文：製品のとろみを調整） | 現行で支持 |  |
| 合成ワックス | 作用対象 (U1,S2→U1,S2) | 粉体の結合 | [BINDING](<https://cosmileeurope.eu/inci/detail/15771/synthetic-wax/>)（既取得の本文：粉体の結合） | 現行で支持 |  |
| 合成ワックス | 規格 (S3→S3) | 融点範囲に違いがあり得る規格 | [INCI Synthetic Wax、Features、Melting Point](<https://www.micropowders.com/assets/pdfs/TDS/Micropoly%20204%20TDS.pdf>)（直接本文：同一INCIの合成ワックスに融点範囲と構造・粘度調整用途のある規格例） | 追加出典で支持 | 規格ごとの硬度試験まで確認したとは言わない。 |
| 合成金雲母 | 構造 (S1→S1) | 金雲母に似た構造の人工鉱物粉体 | [Definition and Structure／Cosmetic Use](<https://journals.sagepub.com/doi/10.1177/1091581815613513>)（直接本文：合成フッ素金雲母は雲母系鉱物を再現した粉体。かさと粘度調整） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 合成金雲母 | 作用対象 (U1,S2→U1,S2) | 製品のかさを調整 | [BULKING](<https://cosmileeurope.eu/inci/detail/15764/synthetic-fluorphlogopite/>)（既取得の本文：製品のかさを調整） | 現行で支持 |  |
| 合成金雲母 | 作用対象 (U1,S2→U1,S2) | 化粧品の粘度調整 | [VISCOSITY CONTROLLING](<https://cosmileeurope.eu/inci/detail/15764/synthetic-fluorphlogopite/>)（既取得の本文：化粧品の粘度調整） | 現行で支持 |  |
| 合成金雲母 | 限定 (S3→S3) | 顔料で表面を覆った複合粉体とは区別 | [Definition and Structure／Cosmetic Use](<https://journals.sagepub.com/doi/10.1177/1091581815613513>)（直接本文：合成フッ素金雲母は雲母系鉱物を再現した粉体。かさと粘度調整） | 記録上の注意 | 対象は基板材料としての合成金雲母、被覆された別の複合原料の用途は転用しない。 |
| 重質流動イソパラフィン | 規格 (S1→S1) | 外原規では枝分かれを持つ炭化水素の液状混合物 | [外原規PDF1506頁 定義、性状](<https://www.pmda.go.jp/files/000240227.pdf#page=1506>)（既取得の本文：イソブテン＋n-ブテンの共重合体を水素添加した側鎖炭化水素の液状混合物） | 範囲を限定 | 原料規格を区別し、個別の粘度・油性ゲル全体の性状は推定しない。 |
| 重質流動イソパラフィン | 作用対象 (U1,S2→U1,S2) | 口唇などに使う油性ゲルの油性基剤としての例 | [重質油剤の例の重質流動イソパラフィン、肌や唇を対象とする油性ゲル](<https://patents.google.com/patent/JP5855330B2/ja>)（直接本文：同じ表示を油性ゲルの重質油剤として例示） | 範囲を限定 | 特許の処方例を見出しに限定。 |
| 銅クロロフィリンナトリウム | 構造 (S1→S1) | クロロフィル由来、銅を含む形のナトリウム塩 | [21 CFR 73.125(a)(1) Identity](<https://www.govinfo.gov/content/pkg/CFR-2024-title21-vol1/xhtml/CFR-2024-title21-vol1-sec73-125.html>)（直接本文：クロロフィル由来で銅を置換したナトリウム塩。緑色系の色素） | 追加出典で支持 | 食品の条文は組成・色の根拠のみ、化粧品用途は実例を参照。 |
| 銅クロロフィリンナトリウム | 作用対象 (U1,S2→U1,S2) | 緑色系の着色に使う化粧品メーカー例 | [21 CFR 73.125(a)(1) Identity](<https://www.govinfo.gov/content/pkg/CFR-2024-title21-vol1/xhtml/CFR-2024-title21-vol1-sec73-125.html>)（直接本文：クロロフィル由来で銅を置換したナトリウム塩。緑色系の色素）／[銅クロロフィリンNaの配合目的欄](<https://www.chloro.co.jp/item/sp/detail.html?category=C010>)（直接本文：メーカーの化粧品例で着色剤として表示） | 追加出典で支持 | 旧CI 75810は混同のおそれがあるため照合を外し、番号ではなく同一表示名を根拠にした。 |
| 銅クロロフィリンナトリウム | 閲覧性 (U1→U1) | 旧CIの照合リンクを同一成分の用例で置換 | [銅クロロフィリンNaの配合目的欄](<https://www.chloro.co.jp/item/sp/detail.html?category=C010>)（直接本文：メーカーの化粧品例で着色剤として表示） | 記録上の注意 | CI 75810と食品規格のCI 75815は名称対応が異なり、同一と断定しない。 |
| 粘度調整剤 | 定義 (S1→S1) | 製品の流れやすさやとろみを変える原料の総称 | [増粘剤の定義と乳液・リキッドファンデーションの例](<https://www.sccj-ifscc.com/library/glossary_detail/967>)（既取得の本文：材料ではなく機能の区分。粘度や使用感を整え、分散状態を保つ例） | 現行で支持 |  |
| 粘度調整剤 | 作用対象 (U1,S2→U1,S2) | 製品の扱いやすい粘度や分離抑制に役立つ用途 | [増粘剤の定義と乳液・リキッドファンデーションの例](<https://www.sccj-ifscc.com/library/glossary_detail/967>)（既取得の本文：材料ではなく機能の区分。粘度や使用感を整え、分散状態を保つ例） | 範囲を限定 | 見出しに製剤の機能を明示。特定製品の安定性を必ず保証するわけではない。 |
| 粘度調整剤 | 限定 (S3→S3) | 機能名だけでは使われた成分は特定できない | [増粘剤の定義と乳液・リキッドファンデーションの例](<https://www.sccj-ifscc.com/library/glossary_detail/967>)（既取得の本文：材料ではなく機能の区分。粘度や使用感を整え、分散状態を保つ例） | 記録上の注意 | 機能の一般名と化学物質の同定を混同しない。 |
| 白金 | 構造 (S1→S1) | 白金はプラチナと呼ばれる金属元素 | [元素番号・記号・元素名](<https://periodic-table.rsc.org/element/78/platinum>)（直接本文：元素番号78の金属Pt（プラチナ）） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| 白金 | 作用対象 (U1,S2→U1,S2) | 化粧品での整肌用途 | [SKIN CONDITIONING](<https://cosmileeurope.eu/inci/detail/17262/platinum/>)（既取得の本文：化粧品での整肌用途） | 現行で支持 |  |
| 白金 | 限定 (S3→S3) | 表示名だけから粒径・分散形態は決められない | [元素番号・記号・元素名](<https://periodic-table.rsc.org/element/78/platinum>)（直接本文：元素番号78の金属Pt（プラチナ）） | 記録上の注意 | 個別の形態や有効性を元素名から外挿しない。 |
| 飽和脂肪酸グリセリル | 規格 (S1→S1) | 医薬部外品の原料規格における飽和脂肪酸のグリセリンエステル混合物 | [外原規 PDF2407頁 定義](<https://www.mhlw.go.jp/content/000839905.pdf#page=2407>)（既取得の本文：複数飽和脂肪酸のモノ・ジ・トリグリセリド混合物） | 範囲を限定 | 外原規の組成とメーカーの個別用途は別。 |
| 飽和脂肪酸グリセリル | 作用対象 (U1,S2→U1,S2) | メーカー原料例での肌のエモリエント | [SOFTISAN 100／Hydrogenated Coco-Glycerides／Function](<https://www.ioioleo.de/en/personal-care/product/softisan-100/>)（直接本文：エモリエントと増粘用途の原料例）／[PDF5頁 SOFTISAN 100・142の国内表示名とINCIの対照](<https://tr.organic-materials.com/cms/wp-content/uploads/2020/09/1_TDSC_SOFTISAN_100_142_154_final%E5%92%8C%E6%96%87.pdf#page=5>)（既取得の本文：水添ココグリセリルのメーカー規格例と国内医薬部外品表示との対応） | 範囲を限定 | 原料例に見出しをそろえる。 |
| 飽和脂肪酸グリセリル | 用途 (U1,S2→U1,S2) | メーカー原料例で化粧品の粘度を増す | [SOFTISAN 100／Hydrogenated Coco-Glycerides／Function](<https://www.ioioleo.de/en/personal-care/product/softisan-100/>)（直接本文：エモリエントと増粘用途の原料例）／[PDF5頁 SOFTISAN 100・142の国内表示名とINCIの対照](<https://tr.organic-materials.com/cms/wp-content/uploads/2020/09/1_TDSC_SOFTISAN_100_142_154_final%E5%92%8C%E6%96%87.pdf#page=5>)（既取得の本文：水添ココグリセリルのメーカー規格例と国内医薬部外品表示との対応） | 範囲を限定 | 増粘という資料から具体的に油相だけの作用と断定しない。 |
| 飽和脂肪酸グリセリル | 規格 (S3→S3) | 複数の脂肪酸とエステル形を含み、その構成は規格で異なる | [外原規 PDF2407頁 定義](<https://www.mhlw.go.jp/content/000839905.pdf#page=2407>)（既取得の本文：複数飽和脂肪酸のモノ・ジ・トリグリセリド混合物）／[PDF5頁 SOFTISAN 100・142の国内表示名とINCIの対照](<https://tr.organic-materials.com/cms/wp-content/uploads/2020/09/1_TDSC_SOFTISAN_100_142_154_final%E5%92%8C%E6%96%87.pdf#page=5>)（既取得の本文：水添ココグリセリルのメーカー規格例と国内医薬部外品表示との対応） | 現行で支持 |  |
| β-カロチン | 構造 (S1→S1) | ニンジンなどに見られる黄橙色系のカロテノイド | [β-carotene／Definition、Ontology](<https://www.ebi.ac.uk/chebi/CHEBI:17579>)（直接本文：植物に含まれる赤橙色のカロテノイド） | 追加出典で支持 | 当該主張の該当箇所を読者が追える個別の資料を追加。 |
| β-カロチン | 作用対象 (U1,S2→U1,S2) | 製品の色調を整える化粧品の着色用途 | [21 CFR 73.2095(b) Cosmetics](<https://www.govinfo.gov/content/pkg/CFR-2024-title21-vol1/xhtml/CFR-2024-title21-vol1-sec73-2095.html>)（直接本文：化粧品一般での着色用途） | 追加出典で支持 | 食品の栄養効果や国別の使用条件は本文に転用しない。 |

<!-- round04-claims-result-end -->
