# 成分解説の処置管理台帳

第5回独立監査の50成分。作業開始基点 `4c50069fd64aee68a1c733b2b476c21fd9786bc1`。[独立監査報告書](https://chatgpt.com/library?file_id=libfile_e50b1d424c6c8191837bc0acb64d6d28&account_id=personal) ／ [大根の調査・是正記録](dot-ingredient-description-audit.md)。

この台帳の検証はWorkによる是正後の自己検証。最終確認コミットは検証した辞書・生成HTMLを含む版を指す。5件単位で保存する。処置完了後に同種の疑義が出た場合は番号・根拠を「再確認候補」に記録してから個別に扱う。

処置完了 20 ／ 判断保留 0 ／ 未処置 30。

| 台帳番号 | 成分名 | 第5回独立監査 | 是正内容 | 根拠・照合箇所 | 是正後の検証 | 処置状態 | 最終確認コミット |
|---:|---|---|---|---|---|---|---|
| 166 | ゲンチアナエキス | 問題なし | 無修正 | COSMILEの根抽出物の機能欄は整肌。JCIA 32頁776行は同種の根及び根茎。見出しの限定と国内規格の注記が両立する。 [COSMILE Europe：GENTIANA LUTEA ROOT EXTRACT](<https://cosmileeurope.eu/inci/detail/5824/gentiana-lutea-root-extract/>) ／ [日本化粧品工業会：医薬部外品表示名「ゲンチアナエキス」（PDF 32ページ、No.776）](<https://www.jcia.org/user/common/download/business/ingredients/drugexplain/qdlnl.pdf#page=32>) | Work自己検証：第5回の監査版と展開後辞書・カード全文一致。生成HTMLの見出し・本文・注記・リンク一致。 | 処置完了 | `e54ff0d55cf9673b192decafa4b10ebad215a709` |
| 167 | ゲンノショウコエキス | 問題なし | 無修正 | COSMILEの花・葉・茎の抽出物の機能欄に整肌、KewのAccepted name欄に同一学名とGeraniaceae。科名にも根拠が付いた。 [COSMILE Europe：GERANIUM THUNBERGII FLOWER LEAF STEM EXTRACT](<https://cosmileeurope.eu/inci/detail/5841/geranium-thunbergii-flower-leaf-stem-extract/>) ／ [Kew：ゲンノショウコの植物名と科](<https://mpns.science.kew.org/mpns-portal/plantDetail?dbs=wcsCmp&plantId=2824168>) | Work自己検証：第5回の監査版と展開後辞書・カード全文一致。生成HTMLの見出し・本文・注記・リンク一致。 | 処置完了 | `e54ff0d55cf9673b192decafa4b10ebad215a709` |
| 168 | 酵母培養上澄液 | 問題なし | 無修正 | JCIA 33頁812行で上澄みのろ過、コーセーの保湿成分欄と注記で商品内呼称を確認。保留解除はこの配合例について妥当。 [日本化粧品工業会：医薬部外品原料の定義（PDF 33ページ、連番812・520410）](<https://www.jcia.org/user/common/download/business/ingredients/qdlnl.pdf#page=33>) ／ [コーセー：薬用乳液の保湿成分欄と「発酵ヒアルロン酸」の成分注記](<https://maison.kose.co.jp/site/onebykose/g/gMUUF/>) | Work自己検証：第5回の監査版と展開後辞書・カード全文一致。生成HTMLの見出し・本文・注記・リンク一致。 | 処置完了 | `e54ff0d55cf9673b192decafa4b10ebad215a709` |
| 169 | 香料 | 軽微 | 是正 | 本文には用途と原料の種類、注記には一括表示の意味を各1回残した。 [COSMILE Europe：香料の用途](<https://cosmileeurope.eu/inci/substancegroup/18/perfume-fragrances/>) ／ [米国FDA：原料臭を目立ちにくくする香料の使い方](<https://www.fda.gov/cosmetics/cosmetic-ingredients/fragrances-cosmetics>) ／ [厚生労働省：化粧品の「香料」の一括表示](<https://www.mhlw.go.jp/web/t_doc?dataId=00ta7768&dataType=1&pageNo=1>) | Work自己検証：修正後の主張・出典を照合。生成HTMLの見出し・本文・注記・リンク一致。 | 処置完了 | `e54ff0d55cf9673b192decafa4b10ebad215a709` |
| 171 | コカミドプロピルベタイン | 軽微 | 是正 | Stepanの原料資料は別経路に索引あり。直接取得時のアクセス障害と区別し、三洋化成のレボン HC-30W欄（同一INCI、ヤシ油由来、併用で増粘）に差し替えた。洗浄・起泡はCOSMILEと照合。 [COSMILE Europe：COCAMIDOPROPYL BETAINE](<https://cosmileeurope.eu/inci/detail/3599/cocamidopropyl-betaine/>) ／ [三洋化成：レボン HC-30Wの表示名称・由来・増粘用途](<https://solutions.sanyo-chemical.co.jp/products/Cosmetic_Ingredients/>) | Work自己検証：修正後の主張・出典を照合。生成HTMLの見出し・本文・注記・リンク一致。 | 処置完了 | `e54ff0d55cf9673b192decafa4b10ebad215a709` |
| 172 | ココイルアラニンナトリウム | 問題なし | 無修正 | 味の素ACS-12の原料名・起泡性能とCOSMILEの洗浄機能を分けて照合。ナトリウム塩の説明を保ち、泡立ちを原料例に限定。 [味の素：AMILITE ACS-12 技術資料](<https://ajiaminoscience.eu/personalcare/wp-content/uploads/2021/04/Ajinomoto-Brochure-AMILITE-ACS-12-E-200729.pdf>) ／ [COSMILE Europe：ココイルアラニンナトリウムの成分情報](<https://cosmileeurope.eu/inci/detail/14706/sodium-cocoyl-alaninate/>) | Work自己検証：第5回の監査版と展開後辞書・カード全文一致。生成HTMLの見出し・本文・注記・リンク一致。 | 処置完了 | `d2a14d2e36e369df3bd08dd92725bccb4a5f1eac` |
| 173 | ココイルアルギニンエチルPCA | 問題なし | 無修正 | アクセーヌのCAEの配合目的、コープの同一表示名の定義（ヤシ油脂肪酸との縮合、エチルエステル、PCA塩）に対応。 [アクセーヌ：ココイルアルギニンエチルPCAの配合目的](<https://www.acseine.co.jp/shop/pages/counseling_ingredient_detail_702.aspx>) ／ [コープ化粧品：エチルエステルのピロリドンカルボン酸塩の構造](<https://www.co-op.ne.jp/cosmetics/element/detail.html?CD=7240201>) | Work自己検証：第5回の監査版と展開後辞書・カード全文一致。生成HTMLの見出し・本文・注記・リンク一致。 | 処置完了 | `d2a14d2e36e369df3bd08dd92725bccb4a5f1eac` |
| 174 | ココイルイセチオン酸ナトリウム | 問題なし | 無修正 | CIR表2・PDF10頁のSodium Cocoyl Isethionate行はイセチオン酸とヤシ油脂肪酸のエステルのNa塩で洗浄用途。COSMILEにも洗浄と記載。 [COSMILE Europe：SODIUM COCOYL ISETHIONATE](<https://cosmileeurope.eu/inci/detail/14723/sodium-cocoyl-isethionate/>) ／ [CIR：同一のココイルイセチオン酸ナトリウムの構造・洗浄用途（表2、PDF10ページ）](<https://www.cir-safety.org/sites/default/files/iseth092013final.pdf#page=10>) | Work自己検証：第5回の監査版と展開後辞書・カード全文一致。生成HTMLの見出し・本文・注記・リンク一致。 | 処置完了 | `d2a14d2e36e369df3bd08dd92725bccb4a5f1eac` |
| 175 | コハク酸ジエチルヘキシル | 問題なし | 無修正 | CIRのジカルボン酸エステルの定義、Crodamol OSUのINCI、COSMILEの同一エステルのEmollientとSolventが対応。酸とアルコールを逆にしていない。 [CIR：ジカルボン酸とそのエステルの定義・配合目的](<https://journals.sagepub.com/doi/full/10.1177/1091581812447203>) ／ [Croda：コハク酸ジエチルヘキシルの用途](<https://www.crodabeauty.com/en-gb/products/product/2505-crodamol_1_osu>) ／ [COSMILE Europe：コハク酸ジエチルヘキシルの溶剤用途](<https://cosmileeurope.eu/inci/detail/4425/diethylhexyl-succinate/>) | Work自己検証：第5回の監査版と展開後辞書・カード全文一致。生成HTMLの見出し・本文・注記・リンク一致。 | 処置完了 | `d2a14d2e36e369df3bd08dd92725bccb4a5f1eac` |
| 176 | コハク酸ジエトキシエチル | 問題なし | 無修正 | PMDAの同名規格、青木油脂PDF9頁（冊子13–14頁）中央のKDEE行を画像で確認。構造式と液体表示が一致し、COSMILEで溶剤用途を確認。 [PMDA：コハク酸ジエトキシエチルの構造](<https://www.pmda.go.jp/files/000240227.pdf#page=1199>) ／ [青木油脂工業：エステル油剤一覧](<https://blaunon.co.jp/wp/wp-content/uploads/2024/12/a5138ea1f63ad3c6861e7718bfa106b2.pdf#page=9>) ／ [COSMILE Europe：同一成分の溶剤用途](<https://cosmileeurope.eu/inci/detail/4382/diethoxyethyl-succinate/>) | Work自己検証：第5回の監査版と展開後辞書・カード全文一致。生成HTMLの見出し・本文・注記・リンク一致。 | 処置完了 | `d2a14d2e36e369df3bd08dd92725bccb4a5f1eac` |
| 178 | コメデンプン | 軽微 | 是正 | 吸収対象を製品中に細かく分散した物質と明記。粉体の結合、かさ、粘度の4用途を維持した。 [COSMILE Europe：ORYZA SATIVA STARCH](<https://cosmileeurope.eu/inci/detail/9979/oryza-sativa-starch/>) | Work自己検証：修正後の主張・出典を照合。生成HTMLの見出し・本文・注記・リンク一致。 | 処置完了 | `249e9da86178d36e5a1205ed86db343047d7d9e3` |
| 179 | コメヌカエキス | 問題なし | 無修正 | COSMILE Bran Extractの整肌、農水省の精米・米ぬか利用の説明、ボーソーのロウ製品欄に対応。「搾った」と製法を限定せず、油・ロウとの区別は保持。 [COSMILE Europe：ORYZA SATIVA BRAN EXTRACT](<https://cosmileeurope.eu/inci/detail/9955/oryza-sativa-bran-extract/>) ／ [農林水産省：米ぬかが出る工程とこめ油の原料](<https://www.maff.go.jp/j/syouan/keikaku/soukatu/okome_summary/04/functio_nality_07.html>) ／ [ボーソー油脂：別原料のコメヌカロウ](<https://www.boso.co.jp/products/list/items.html?pdid1=59>) | Work自己検証：第5回の監査版と展開後辞書・カード全文一致。生成HTMLの見出し・本文・注記・リンク一致。 | 処置完了 | `249e9da86178d36e5a1205ed86db343047d7d9e3` |
| 180 | コメヌカロウ | 問題なし | 無修正 | FCCの公開Description冒頭で硬くわずかに結晶性の物質と確認。COSMILEのワックスとエキスの別項、ボーソーのロウと築野の油の各原料説明は区別を支持。 [COSMILE Europe：ORYZA SATIVA BRAN WAX](<https://cosmileeurope.eu/inci/detail/22413/oryza-sativa-bran-wax/>) ／ [ボーソー油脂：コメヌカロウの由来と製法の例](<https://www.boso.co.jp/products/list/items.html?pdid1=59>) ／ [米国薬局方（FCC）：コメヌカロウの固形の性状](<https://doi.usp.org/USPFCC/FCC_F101073_03_01.html>) ／ [COSMILE Europe：別原料のコメヌカエキス](<https://cosmileeurope.eu/inci/detail/9955/oryza-sativa-bran-extract/>) ／ [築野食品工業：別原料のコメヌカ油の定義](<https://www.tsuno.co.jp/products/fine-chemical/fine-chemicals/rice-bran-oil-biz/>) | Work自己検証：第5回の監査版と展開後辞書・カード全文一致。生成HTMLの見出し・本文・注記・リンク一致。 | 処置完了 | `249e9da86178d36e5a1205ed86db343047d7d9e3` |
| 181 | コンフリーカルス培養エキス | 軽微 | 是正 | 培養した細胞と葉・根の直接抽出の違いを復元。肌の感触は混合原料の例という限定を保持した。 [エイチ・ホルスタイン：フィトセルテック シンフィツム](<https://www.holstein.co.jp/products/cosmetics/phytocelltec-symphytum/>) ／ [Mibelle Biochemistry：コンフリーカルスの培養と、エキスを含む原料の全組成](<https://mibellebiochemistry.com/phytocelltectm-symphytum>) | Work自己検証：修正後の主張・出典を照合。生成HTMLの見出し・本文・注記・リンク一致。 | 処置完了 | `249e9da86178d36e5a1205ed86db343047d7d9e3` |
| 182 | サイコエキスBS | 軽微 | 是正 | 見出しで保湿を成分の組み合わせに限定。資生堂の注1、BSの成分表示と再照合した。 [資生堂：サイコエキスとグリセリンの保湿配合例（注1）・成分欄のBS表示](<https://www.shiseido.co.jp/dprogram/product/lotion_emulsion/vitalizing_clear_lotion/>) | Work自己検証：修正後の主張・出典を照合。生成HTMLの見出し・本文・注記・リンク一致。 | 処置完了 | `249e9da86178d36e5a1205ed86db343047d7d9e3` |
| 183 | 酢酸ビニル・ビニルピロリドン共重合体 | 問題なし | 無修正 | COSMILEのBinding・Film Forming・Hair Fixingは粉体の結合、皮膜形成、整髪に対応。BASF Luviskol VA資料の共重合体の構成・整髪原料としての使用例とも整合。 [COSMILE Europe：VP VA COPOLYMER](<https://cosmileeurope.eu/inci/detail/16954/vp-va-copolymer/>) ／ [BASF：VP/VAコポリマーの構造と整髪用途（PDF1ページ）](<https://promo.basf.com/campaign/Projetos/CaringForYou/Documentos/Geral/Luviskol%C2%AE%20VA%2064%20Powder.pdf#page=1>) | Work自己検証：第5回の監査版と展開後辞書・カード全文一致。生成HTMLの見出し・本文・注記・リンク一致。 | 処置完了 | `e5cf18886f85516779dd87af48025998344ba96e` |
| 184 | サクラ葉エキス | 軽微 | 是正 | 見出しで保湿を組み合わせに限定。資生堂の4成分の例と、ソメイヨシノの葉を使う原料例を区別した。 [資生堂：サクラ葉エキスを含む保湿成分の配合例](<https://www.shiseido.co.jp/sw/onlinestore/campaign/haku/all/20261201/>) ／ [一丸ファルコス：サクラエキス B（ソメイヨシノ葉の抽出物）](<https://www.ichimaru.co.jp/dev/cosmetics/248>) | Work自己検証：修正後の主張・出典を照合。生成HTMLの見出し・本文・注記・リンク一致。 | 処置完了 | `e5cf18886f85516779dd87af48025998344ba96e` |
| 187 | サッカロミセス培養溶解質液 | 問題なし | 無修正 | COSMILEのLysate Filtrateの整肌と、KCIA 5006・5004の英名及び定義を比較。培養物を溶解してろ過する成分と発酵ろ液を区別し、菌体のみという旧説明を広げた。 [COSMILE Europe：SACCHAROMYCES FERMENT LYSATE FILTRATE](<https://cosmileeurope.eu/inci/detail/13946/saccharomyces-ferment-lysate-filtrate/>) ／ [大韓化粧品協会：酵母の発酵溶解ろ過液の定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=5006>) ／ [大韓化粧品協会：別の酵母発酵ろ過液の定義](<https://kcia.or.kr/cid/search/ingd_view.php?no=5004>) | Work自己検証：第5回の監査版と展開後辞書・カード全文一致。生成HTMLの見出し・本文・注記・リンク一致。 | 処置完了 | `e5cf18886f85516779dd87af48025998344ba96e` |
| 188 | サトウカエデエキス | 問題なし | 無修正 | COSMILEのAcer saccharumの整肌とUSDA Sugar Mapleの樹液・シロップ利用の箇所を照合。食用の樹液加工品を化粧品原料と同一視していない。 [COSMILE Europe：ACER SACCHARUM EXTRACT](<https://cosmileeurope.eu/inci/detail/194/acer-saccharum-extract/>) ／ [米国農務省：サトウカエデの樹液とメープルシロップ](<https://research.fs.usda.gov/silvics/sugar-maple>) | Work自己検証：第5回の監査版と展開後辞書・カード全文一致。生成HTMLの見出し・本文・注記・リンク一致。 | 処置完了 | `e5cf18886f85516779dd87af48025998344ba96e` |
| 189 | サトウキビエキス | 問題なし | 無修正 | COSMILEは当該抽出物にMoisturisingとSkin Conditioningを記載。USDAの糖の用語解説でサトウキビ由来の精製糖と区別できる。肌側の保湿との説明は妥当。 [COSMILE Europe：SACCHARUM OFFICINARUM EXTRACT](<https://cosmileeurope.eu/inci/detail/14058/saccharum-officinarum-extract/>) ／ [米国農務省：サトウキビ等を原料にした砂糖と精製糖の定義](<https://dts.fsa.usda.gov/programs-and-services/economic-and-policy-analysis/dairy-and-sweeteners-analysis/sugar-glossary/index>) | Work自己検証：第5回の監査版と展開後辞書・カード全文一致。生成HTMLの見出し・本文・注記・リンク一致。 | 処置完了 | `e5cf18886f85516779dd87af48025998344ba96e` |
| 190 | サボンソウエキス | 軽微 | — | — | — | 未処置 | — |
| 191 | サリチル酸亜鉛 | 軽微 | — | — | — | 未処置 | — |
| 192 | 酸化クロム | 問題なし | — | — | — | 未処置 | — |
| 193 | 酸化スズ | 軽微 | — | — | — | 未処置 | — |
| 194 | 酸化鉄 | 問題なし | — | — | — | 未処置 | — |
| 195 | 酸化マグネシウム | 軽微 | — | — | — | 未処置 | — |
| 196 | サンシュユ果実エキス | 問題なし | — | — | — | 未処置 | — |
| 197 | サンショウエキス | 問題なし | — | — | — | 未処置 | — |
| 198 | ジ(カプリル酸/カプリン酸)プロパンジオール | 軽微 | — | — | — | 未処置 | — |
| 199 | ジ(カプリル酸/カプリン酸)プロピレングリコール | 問題なし | — | — | — | 未処置 | — |
| 201 | ジイソステアリン酸グリセリル | 軽微 | — | — | — | 未処置 | — |
| 202 | ジイソステアリン酸ポリエチレングリコール | 問題なし | — | — | — | 未処置 | — |
| 203 | ジイソステアリン酸ポリグリセリル | 問題なし | — | — | — | 未処置 | — |
| 204 | ジエチルアミノヒドロキシベンゾイル安息香酸ヘキシル | 問題なし | — | — | — | 未処置 | — |
| 205 | ジェランガム | 問題なし | — | — | — | 未処置 | — |
| 206 | ジオレイン酸ポリグリセリル-10 | 問題なし | — | — | — | 未処置 | — |
| 207 | ジオレス-8リン酸ナトリウム | 問題なし | — | — | — | 未処置 | — |
| 208 | ジカプリリルエーテル | 軽微 | — | — | — | 未処置 | — |
| 209 | ジカプリン酸ネオペンチルグリコール | 問題なし | — | — | — | 未処置 | — |
| 210 | ジカプリン酸プロピレングリコール | 問題なし | — | — | — | 未処置 | — |
| 211 | ジカプリン酸ポリグリセリル-6 | 問題なし | — | — | — | 未処置 | — |
| 212 | シクロデキストリン | 軽微 | — | — | — | 未処置 | — |
| 213 | シクロヘキサンジカルボン酸ビスエトキシジグリコール | 軽微 | — | — | — | 未処置 | — |
| 214 | シクロメチコン | 軽微 | — | — | — | 未処置 | — |
| 215 | シスツスモンスペリエンシス花/葉/茎エキス | 問題なし | — | — | — | 未処置 | — |
| 216 | ジステアリルジモニウムクロリド | 軽微 | — | — | — | 未処置 | — |
| 217 | ジステアリン酸アルミニウム | 問題なし | — | — | — | 未処置 | — |
| 218 | ジステアリン酸ソルビタン | 問題なし | — | — | — | 未処置 | — |
| 219 | ジステアリン酸ポリエチレングリコール | 軽微 | — | — | — | 未処置 | — |
| 220 | ジステアルジモニウムヘクトライト | 問題なし | — | — | — | 未処置 | — |

## 再確認候補

登録なし。
