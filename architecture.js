"use strict";

const ARCH_NODES = {
  crit_ext5: {
    badge: "P0 最高優先・真瓶頸",
    badgeClass: "badge-crit",
    title: "1. 持續發聲練習的「延伸五母音」歌唱樣本缺口（Ih / Let / Cat / Foot / Uh）",
    desc: "五大基礎母音單音已達 85–86%（手機實錄 15/15），但公開歌唱訓練庫僅有 5 類核心母音、0 筆持續長音延伸母音。Studies 88–93 窮盡等向壓縮、TD-PSOLA 0.60s 延音、串流鼻流音語料、SO(4) 正交 Procrustes 旋轉與貝氏預測邊際似然 Voronoi 後，從自由度定理嚴格證明：外圍 5 錨點僅張成 4-D 超平面，零樣本口語遷移雖已將歌唱延伸母音送入 Top-2（53.3%–86.7%，Row280 升 +12.15pp 至 31.8%），但無法唯一決定內側鬆緊 Top-1 邊界；而一旦有真唱樣本（VocalSet Row 93.9%、Vocadito Ext-5 59.3%、/solo 跨日 87.8%）即可瞬間拉開。",
    usage: "進 8829 的 /solo（個人研究）完成 3 題同日試錄 ＋ 2 個自然日各 18 題（每天約 6 分鐘），同時解鎖線性 WCCN 與共軛去偏 Voronoi 的跨日留出對照；多人商用擴充須透過簽署商用授權書的英語歌手自錄（實查公開多語歌唱庫普遍限非商用）。",
    metric: "手機延伸 Top-1：現役探針 0/15、去偏 Voronoi 零樣本 3/15（Top-2 6/15）；VocalSet Row 有真唱樣本後 20 歌手留一達 263/280 (93.93%)。",
    ip: "✅ 100% 商用安全：防死記共軛 Voronoi 在 n=3 小樣本自動收縮權重至 beta=0.071–0.137，絕不死記 3 顆音。",
    path: "vowel-lab/focused_solo_study.py · analysis/focused_solo_engine.py · analysis/conjugate_voronoi_10v.py",
  },
  crit_consonant: {
    badge: "P1 子音防線（77A+78 已上線）",
    badgeClass: "badge-ok",
    title: "2. 帶子音（M- / M…m 等）與純母音的無損二階保護",
    desc: "有聲鼻音 /m, n/ 帶有基頻與 <400 Hz 閉唇鼻腔共鳴，若不先在時域剝離，Wav2Vec2 前 6 層全域自注意力會將鼻音滲透進母音（MUM 假 OO 4/9、Sung_NasalCoda 僅 43.5%）；但無條件套用舊 FFT 又會誤殺閉口低 F1 的 Moo（90%→65%）。分頁 5 與 /solo 現已全面統一上線「二階對比門控 ＋ 低誤報 L6+L24 子音救援」，單音分頁 1–3 保持不動。",
    usage: "分頁 1–3 純單音保持 DetectorV3 零更動（Blind95 81/95）；分頁 5 沙盒與 /solo 同步採用二階 N01 保護，沙盒以「盲測聲學診斷（不硬改計分）」顯示頭尾子音，純歌唱假陽性已由 14.0% 壓至 3.4%。",
    metric: "Moo 65.0%→87.5% (+22.5pp)、純歌唱假陽性 14.0%→3.4% (-75.7%)、/solo Meem 55.26%→76.32% (+21.06pp)、Coda200 78.5%（假 OO 61%→10.1%）、MUM 尾鼻音 9/9 且假 OO 0/9；誠實缺口：Mee 77.5%（強拉高頻前強調會因古典歌手共振峰傷 Moo -7.5pp，故不採用）。",
    ip: "✅ 100% CC BY 4.0（ipa_manner_5_v1_ccby4.json）＋ Apache-2.0；完全目標盲測、不讀子音題目。",
    path: "analysis/consonant_landmark_detector.py · analysis/conjugate_voronoi_10v.py · analysis/focused_solo_engine.py",
  },
  crit_high_singer: {
    badge: "P2 物理上限與跨人泛化",
    badgeClass: "badge-warn",
    title: "3. ≥C5 高音諧波物理極限與陌生歌手個體差異",
    desc: "當唱到 C5 (523 Hz) 以上時，基頻諧波間距超越一般母音第一共振峰 F1（Joliveau et al., Nature 2004），單靠孤立音在物理上會收斂；VocalSet 19 人留一中，最差歌手僅 67.3%–69.8%（中位 ~86%）。換非線性 RBF 核在 C5 以上僅淨增 10/1,639 音，未標記 5 音個人正規化 100/100 次全退，Study 94 零校準純淨 18-D 跨歌手 NAP 亦僅 +0.16pp 且使最差三歌手退 -0.48pp（再次證實歌手五母音偏移方向並不平行），同時獨立驗證現役 M1 配對頭在外部 29 人 Vocadito Core-5 大升 +4.08pp（69.4%→73.5%）。",
    usage: "正確解方不是對高音或特定歌手寫例外規則，而是已實作的「整句多音軌跡聚合（Drills 29 達 96.55%）＋ 高音信心不足時自動降兩半音再確認（最多 3 輪）＋ 未來補做 3–5 位陌生歌手跨日實機盲測」。",
    metric: "VocalSet <G4 ~90%、G4–C5 ~72%、≥C5 ~54%–57%；AnnClean10 最差歌手 female8 為 67.32%（整體 85.99%）。",
    ip: "✅ 零歌手／音高例外硬編碼；所有高音邊界與三輪門檻皆來自訓練折統計與版本化設定。",
    path: "reports/vowel-reset-audit/high-pitch-acoustics-01/README.md · reports/vowel-reset-audit/speaker-normalization-01/README.md",
  },
  crit_cleanroom: {
    badge: "P3 商用清淨底線",
    badgeClass: "badge-ok",
    title: "4. 100% CC BY 4.0 商用無瑕產權與防死記紀律",
    desc: "未來對外收費發行必須確保每一份模型權重、教材文字與程式碼均無授權爭議。現役 6 份權重包（5 母音主幹、M1 邊界配對頭、10 母音歌唱探針、5 類子音頭、共軛 Voronoi 探針 ＋ Study 91 雙池化串流口說十母音 v2）已全面採用 100% CC BY 4.0 與 Apache-2.0，完全拔除 Hillenbrand 1995、非商用 CC BY-NC 資料與所有商業教學品牌商標。",
    usage: "每次改動前後強制執行 quick_audit_verify.zsh，檢查 115 份不可變 SHA-256 封存、8 座 SQLite 唯讀完整性、0 品牌與私人網址洩漏，以及未授權之朋友雙軌錄音維持鎖定。",
    metric: "115/115 不可變研究封存 0 失敗 · 8/8 SQLite 完整 · 0% Hillenbrand 1995 · 0% CC BY-NC · 0 商標或私網洩漏。",
    ip: "✅ Clean-Room 商用合規就緒；朋友雙軌錄音待取得簽署授權書與零串音過濾後方可解鎖。",
    path: ".agents/skills/vowel-research-audit/scripts/quick_audit_verify.zsh · docs/commercial-ip-cleanroom-plan.md",
  },
  acc_core5_vs: {
    badge: "VocalSet 16,128 音 LOSO",
    badgeClass: "badge-ok",
    title: "五大基礎母音逐音實測準確率（VocalSet 全唱法 20 歌手留一）",
    desc: "在 20 位陌生歌手、涵蓋古典直音／顫音、現代 Belt／Breathy 與強弱快慢音階共 16,128 顆人工切點單音上，現役凍結主幹（trunk_v3_3_ccby4）之等權留一歌手準確率。EE (87.29%)、AY (87.29%)、OO (84.57%)、Ah (81.27%) 均在 81–87%，但 Oh 明顯偏低（62.26%），主因為圓唇度稍收即滑向 OO、稍鬆即開成 Ah。",
    usage: "作為五大基礎母音的跨唱法與跨音高公開基準；與乾淨單音 AnnClean (85.87%)、長音 LongTones (88.72%)、真人盲聽 Blind95 (85.26%) 與整段音階 Drills 29 (96.55%) 並列檢視。",
    metric: "全體 12,984/16,128 (80.51%)｜EE 87.29% · AY 87.29% · OO 84.57% · Ah 81.27% · Oh 62.26%｜音高：<C4 87.94% · C4–G4 81.78% · G4–C5 74.46% · ≥C5 56.68%。",
    ip: "✅ 100% CC BY 4.0（VocalSet 1.0 + Annotated-VocalSet），每音等權一票。",
    path: "reports/vowel-reset-audit/core-five-wccn-f0-01/scores.json · cleanroom-2a-regression-01/",
  },
  acc_ext5_compare: {
    badge: "Studies 88–95 口說 v2 上線＋歌唱自由度收斂",
    badgeClass: "badge-info",
    title: "五個延伸母音實測：口說串流 v2（塞擦 81.5% / 鼻流 77.3% / 整句 94.0%）→ 歌唱零樣本 Top-2 (53–87%) → /solo (87.8%)",
    desc: "Studies 88–95 完成口語→歌唱全鏈路實證：(1) Study 91 將「🔬 母音鑑定器」升級為雙層級 L6-Manner × L24-CTC 池化＋含鼻流音多條件 WCCN（v2），在真實 1.35s 滾動緩衝使塞擦詞升至 81.49% (+25.88pp)、鼻流詞升至 77.32% (+33.29pp，延伸 +39.48pp)、短音 83.73%、離線整句 94.01%、外部 VocalSet 口說 61.50% (+15.00pp)、ECE=1.02%；Study 92 攔截 45 組高維局部共變異之跨麥克風過擬合（外部 -0.5~-1.0pp），Study 95 量化全音域 [72, 1150 Hz] 週期性閘門（高音量敲擊 150→0、外部口說升至 66.0%，但對 0.96% 短嘎裂塞擦詞有 -0.35pp 取捨故維持無損前端）；(2) Study 93 實測 SO(4) 錨點旋轉與貝氏預測邊際 Voronoi，證實零樣本口語遷移已將延伸母音送入 Top-2（53.3%–86.7%），最後 Top-1 鬆緊邊界唯有 /solo 持續歌唱實錄可解。",
    usage: "口說十母音已於「🔬 母音鑑定器」(/appraiser) 正式上線 v2 並附一鍵錄製取樣、破音診斷與 12 鍵標記；歌唱持續長音延伸母音維持公版底盤，待你方便時以 /solo 兩日各 6 分鐘解鎖。",
    metric: "口說串流 v2：塞擦 81.49% · 鼻流 77.32% · 短音 83.73% · 整句 94.01% · 外部口說 61.50% (Top-2 84.5%) · ECE 1.02%｜歌唱零樣本 Top-2 53–87%｜/solo 跨場次 87.76% (MUM 25/25)。",
    ip: "✅ 100% CC BY 4.0（LibriSpeech + VocalSet + Vocadito）+ BSD-2-Clause（CMUdict）；OOF 溫度校準 T*=1.141。",
    path: "reports/vowel-reset-audit/streaming-appraiser-sonorant-2x2-01/README.md · anisotropic-procrustes-voronoi-01/README.md",
  },
  focus_singstyle: {
    badge: "Study 84 外部 CC BY 4.0 稽核",
    badgeClass: "badge-info",
    title: "① 外部 Vocadito 29 人消費級麥克風跨庫稽核（並排除非商用 SingStyle111）",
    desc: "排除限研究用途之 CMU SingStyle111 與各 CC BY-NC 歌唱庫後，Study 84 正式下載並 MD5 驗證唯一外部 100% CC BY 4.0 獨唱庫 Vocadito（Zenodo 5578807，40 軌 29 位陌生歌手以手機／筆電實錄）：(1) 抗 4×F0 基頻追蹤達 97.58%（±50c）；(2) 純音諧波守衛真人誤報 0.000%（0/1,449）；(3) Track 17 la-la-la 二階 N01 較未裁切大升 +14.81pp（50.0%→64.8%），英語核心五母音零樣本達 72.11%；(4) 首度完成含 Cat /æ/ (29) 與 Foot /ʊ/ (2) 之全 10 母音真唱 15 歌手留一（47.2%→61.4%，延伸五音 24.4%→59.3%，Cat 24.1%→55.2%）。",
    usage: "同時以第二座獨立語料確認 0.12–0.22s 短促歌詞仍無法遷移至 0.8s 持續長音（Phone 30 0/15），故現役權重保持純淨不動；短期以 /solo 兩日收錄驗證持續延伸五母音，未來商用多歌手擴充採簽署商用授權書之英語歌手持續長音自錄。",
    metric: "Vocadito 外部實測：F0 ±50c 97.58% · 諧波誤報 0.000% · PCA 特異度 97.10% · la-la-la 50.0%→64.81% (+14.81pp) · 英語 10V LOSO 47.21%→61.37%（Ext-5 24.42%→59.30%）。",
    ip: "✅ Vocadito (CC BY 4.0) + CMUdict (BSD-2-Clause)；已攔截並排除非商用 SingStyle111 / GTSinger / OpenSinger。",
    path: "reports/vowel-reset-audit/vocadito-external-ccby4-benchmark-01/README.md · docs/commercial-ip-cleanroom-plan.md",
  },
  focus_oh_weakness: {
    badge: "Study 77B 實證（守門保護原權重）",
    badgeClass: "badge-warn",
    title: "② 公開語料 Oh (62.3%) 雙側擠壓實證：無污染 Voronoi +5.04pp 與單音取捨",
    desc: "Study 77B 證實單音 Oh 在 16,128 音受 OO（Oh→OO 616）與 Ah（Oh→Ah 549）雙側角落擠壓。改用「100% 純淨中心 ＋ 有界收縮雜訊共變異 ＋ 5×5 去偏經驗貝氏 Voronoi（V4）」後：16,128 音 Oh 大漲 +5.04 pp（62.29%→67.33%）、AnnClean 升至 86.90%（Oh +2.85 pp）、全音域含 ≥C5 (+2.08 pp) 與最差三歌手 (+1.89 pp) 全面上升、iPhone 守住 15/15、Drills 達 29/29 (100%)、Batch 02 盲聽升至 48/50！",
    usage: "為何仍誠實保留現役 V3.3 不覆寫？因擴大 Oh 晶胞（77B）與兩階段局部共變異配對專家（Study 82 M2：16k +1.19pp / +193 音、AnnClean 86.56%、LongTones +1.00pp，但 Blind95 79/95；M1 過 5/6 守門僅 Oh +0.06pp）皆證實單音邊界存在取捨，剩餘混淆應交由已達 28–29/29 的整段多音聚合與三輪互動吸收。",
    metric: "77B V4：16k 80.53%→81.55% (Oh +5.04pp)、Drills 29/29、B95 79/95｜82 M2 兩階段：16k 79.40%→80.59% (+1.19pp)、LT +1.00pp、B95 79/95（M1 B95 81/95、LT +1.51pp）。",
    ip: "✅ 100% 基於 CC BY 4.0 VocalSet ＋ LS40-Clean，嚴格遵守未過全守門不改主幹。",
    path: "reports/vowel-reset-audit/oh-voronoi-lowfp-01/README.md · scores.json",
  },
  focus_cons_fp: {
    badge: "Study 77A+78 已正式上線 ✅",
    badgeClass: "badge-ok",
    title: "③ 純歌唱子音假陽性壓至 3.4% ＋ /solo 二階鼻音救援（Meem +21.06pp）",
    desc: "Study 77A 將旁路子音診斷去 <pad> 尾端雜訊與 Tier-2 裁切門檻 (0.35) 拆層驗證，砍掉 75.7% 純歌唱假陽性（14.0%→3.4%，9/9 守門全過）。Study 78 進一步發現舊版 /solo 僅跑第一階 FFT，將 /solo 統一接上二階 N01 引擎後，排程題 Meem（EE+m）由 55.26% 躍升至 76.32%（+21.06 pp），尾鼻音假 OO 由 26 降至 16！",
    usage: "兩項皆已上線至 8829 分頁 5 與 /solo，未動任何歷史鎖定檔案；同時淘汰 +6dB/oct 1.7–3.6kHz 第二通道（N10/N11），因古典歌手共振峰（2.5–3.2kHz）會誤觸 Moo 使其掉至 80.0%。",
    metric: "Pure500 FP 14.0%→3.4%、/solo Meem 55.26%→76.32% (+21.06pp)、Moo 87.50%、Coda200 78.50%、Drills 28/29、iPhone 15/15、MUM 假 OO 0/9。",
    ip: "✅ 100% CC BY 4.0 ＋ Apache-2.0，零母音硬編碼。",
    path: "reports/vowel-reset-audit/oh-voronoi-lowfp-01/ · preemph-diffuse-nucleus-01/ · analysis/focused_solo_engine.py",
  },
  focus_unseen_singers: {
    badge: "非個人錄音優先 ④",
    badgeClass: "badge-warn",
    title: "④ 3–5 位陌生志願歌手跨日手機盲測 ＋ 條件式授權解鎖",
    desc: "無論你的個人 `/solo` 或公開 VocalSet 分數多高，單一使用者校準都不足以證明對全新付費使用者有效。產品上線前必須由 3–5 位未參與開發的陌生男女歌手在真實手機環境跑跨兩日盲測（先封存預測、再盲聽揭曉）。",
    usage: "已備妥 8829 Tab 2–3（收音封存＋匿名盲聽）與一頁式書面授權範本；若未來取得朋友簽署之書面授權書，亦可用 skype_zero_bleed_filter.py 抽取零串音純練習段補強跨歌手驗證。",
    metric: "目前真實手機盲測僅涵蓋少數內部樣本；目標建立 ≥3–5 位全新陌生歌手跨日等權盲測報告。",
    ip: "✅ 搭配書面授權同意書，100% 商用隱私合規。",
    path: "docs/friend-voice-release-template.md · analysis/skype_zero_bleed_filter.py",
  },
  vocalset: {
    badge: "CC BY 4.0 · 歌唱主庫",
    badgeClass: "badge-ok",
    title: "VocalSet 1.0 全系列專業歌唱語料 ＋ 平行英語 Row 曲目",
    desc: "美國西北大學 20 位專業男女歌手（女高／女低／男高／男中）無伴奏歌唱錄音。包含核心五母音直音／顫音、399 檔持續長音（含漸強漸弱 messa）、405 檔 Belt/Breathy、1,566 檔快慢強弱音階，以及 Study 73 新解鎖的 60 檔平行英語 Row（spoken/straight/vibrato）。",
    usage: "用於訓練與 20 歌手留一（LOSO）驗證五母音主幹、十母音探針歌唱錨點、B1 切音器與 L6 發音方式頭；Row 60 檔用於驗證真唱英語延伸母音與詞尾鼻音（未混入現役長音權重）。",
    metric: "16,492 顆乾淨五母音歌唱訓練音 ＋ 600 顆 Row 英語對齊目標音（全數通過 CRC32 與 SHA-256 核對）。",
    ip: "✅ CC BY 4.0 開放授權：100% 允許商業使用與模型訓練（附作者歸屬即可）。",
    path: "data/vowelnet-v3-research/ (external research storage)",
  },
  annotated_vs: {
    badge: "CC BY 4.0 · 人工音界",
    badgeClass: "badge-ok",
    title: "Annotated-VocalSet 人工逐音切點與 F0 基頻標記",
    desc: "針對 VocalSet 音階與琶音由人工標記每顆音核起訖秒數（Type == 'Sound'）與平均 F0。採通用 WAV 標頭物理時長檢查自動排除極少數重取樣錯位檔（零歌手名單特例）。",
    usage: "提供純母音核訓練切點、B1 切音器 IoU 評測、跨音高被動開口斜率（F0-Openness Slope）以及純音諧波守衛的真人分位數底線。",
    metric: "核心 3,504 音（AnnClean）＋ 現代 3,928 音 ＋ 強弱音階 8,297 音＝15,729 顆人工對齊音。",
    ip: "✅ CC BY 4.0 開放授權，100% 可商用。",
    path: "reports/vowel-reset-audit/annotated-vocalset-paired-01/ · reports/vowel-reset-audit/ccby4-cleanroom-switch-01/",
  },
  ls40_clean: {
    badge: "CC BY 4.0 · 口語十母音 v2 已上線",
    badgeClass: "badge-ok",
    title: "LibriSpeech CC BY 4.0 十母音口語錨點（Study 91 串流對齊＋鼻流音全語境 v2）",
    desc: "由 OpenSLR-12（CC BY 4.0）40 位男女英語母語者抽出之乾淨十母音口語庫：LS40-Clean（799 音）擔任歌唱底盤先驗；Study 91 針對真實 1.35 秒無文字稿串流緩衝區，結合零額外推論「雙層級 L6-Manner × L24-CTC 池化」並納入 1,658 顆鼻音／流音夾擊詞（如 let, may, mother, man, room），匯出上線 ipa_spoken_10_v2_ccby4.json。",
    usage: "同時服務歌唱十母音探針的幾何底盤（LS40-Clean），以及「🔬 母音鑑定器」的即時／單筆錄製口說十母音百分比評估。",
    metric: "真實 1.35s 串流 40 人留人：塞擦詞 55.6%→81.49% (+25.9pp) · 鼻流詞 44.0%→77.32% (+33.3pp, 延伸 +39.5pp) · 短音 83.73% · 拉長 72.47% · 離線整句 94.01% · 外部 20 人 VocalSet 串流 46.5%→61.50% (+15.0pp, Top-2 84.5%) · 校準誤差 ECE 1.02%。",
    ip: "✅ CC BY 4.0 + BSD-2-Clause；保留 v1 封存不動，現役權重 0% H95。",
    path: "reports/vowel-reset-audit/streaming-appraiser-sonorant-2x2-01/README.md · .handoff/core-five-03/ipa_spoken_10_v2_ccby4.json",
  },
  wav2vec2_ipa: {
    badge: "Apache-2.0 · 凍結骨幹",
    badgeClass: "badge-ok",
    title: "Wav2Vec2-IPA 單一凍結語音編碼骨幹（L6 ＋ L24 旁路）",
    desc: "facebook/wav2vec2-lv-60-espeak-cv-ft（5.3 萬小時多語語音 ＋ IPA 音素微調）。全程凍結神經網路參數（防止小樣本死記歌手音色）：第 6 層（L6, 1024 維）保留聲道共振做主母音辨識；第 24 層原生 211-IPA CTC 輸出頭僅作分頁 5 旁路鼻音與子音邊界定位。",
    usage: "所有五母音、十母音與子音診斷皆共用這同一顆模型；純母音未裁切時單次前向同時拿到 L6 母音特徵與 L24 子音診斷，0 額外推論開銷。",
    metric: "L6 推論約 10.4 ms/音；單獨使用即勝過雙骨幹融合 IPA+HuBERT (-0.08 pp) 與 ContentVec (-32.85 pp)。",
    ip: "✅ Apache-2.0 開放授權，100% 允許商業部署。",
    path: "analysis/core_five_v3.py · analysis/consonant_landmark_detector.py",
  },
  private_eval: {
    badge: "隔離驗收・0% 入訓",
    badgeClass: "badge-warn",
    title: "本機盲聽、自有 iPhone 實錄、沙盒與朋友課堂雙軌音檔",
    desc: "包含已完成封存的 Blind95（VocalSet 兩批 100 題）、30 段完整練習 Drills 29、自有手機實錄（15 核心＋15 延伸＋20 子音起音＋沙盒實唱）與 405 檔朋友 Skype 雙軌課堂錄音。",
    usage: "嚴格採「先封存模型預測 SHA-256、再唯讀核對聽感」的不退步守門機制；從未混入任何現役或公開模型權重。",
    metric: "Blind95 81/95、Drills 29 28/29、iPhone 核心 15/15；朋友課堂 405 檔維持鎖定狀態。",
    ip: "⚠️ 商用隔離：朋友課堂檔受 skype_zero_bleed_filter.py 強制鎖定（commercial_training_export_unlocked=false），未取得書面授權與去歌詞零串音驗證前嚴禁入商用權重。",
    path: "analysis/skype_zero_bleed_filter.py · docs/friend-voice-release-template.md",
  },
  excluded_nc: {
    badge: "永久禁用 NC",
    badgeClass: "badge-ban",
    title: "永久封鎖之非商用（CC BY-NC）與商業教學品牌資源",
    desc: "包含禁止商用授權的 CVT、GTSinger、CSD、OpenSinger、SOFA 預訓練權重、僅限研究的 NUS-48E / NHSS、授權不明的 Hillenbrand 1995，以及特定商業歌唱教學品牌商標、作者與練習編號。",
    usage: "完全不下載、不引用、不出現在任何現役程式碼、UI 或權重中；教學提示一律改用公共領域聲學語音學與 IPA 國際音標。",
    metric: "quick_audit_verify.zsh 掃描結果：0 個禁止商標字樣、0% 非商用訓練資料。",
    ip: "🚫 永久封鎖，確保專案具備完整商業發行資格。",
    path: "docs/commercial-ip-cleanroom-plan.md",
  },
  trim_f0: {
    badge: "共用前端 Signal",
    badgeClass: "badge-core",
    title: "trim_active 無標籤去靜音 ＋ pitch_f0 抗四倍泛音基頻追蹤",
    desc: "trim_active 以短時能量自動切除前後空白避免稀釋特徵；pitch_f0.py 使用 YIN 0.10 門檻搭配 2×/3×/4× 整數倍真週期驗證，徹底修復男中低音唱 /ʌ/ (138 Hz) 時 F1 (~555 Hz ≈ 4×F0) 誤觸 C#5 假高音警告的聲學陷阱。",
    usage: "在所有單音辨識、多音切分、沙盒分析與 /solo 校準中自動執行，無需人工輸入性別或音域。",
    metric: "外部 Vocadito 29 人 1,739 音 F0 ±50c 達 97.58%（±100c 98.10%、八度誤差僅 1.21%）；10/10 前後補空白預測不變；Drills 29 達 28/29。",
    ip: "✅ 100% 自研純 NumPy 訊號演算法，零硬編碼音高例外。",
    path: "analysis/core_five_v3.py · analysis/pitch_f0.py",
  },
  harmonic_guard: {
    badge: "非人聲雙重守衛",
    badgeClass: "badge-core",
    title: "正交 16-D PCA 非人聲異常偵測 ＋ 純音諧波比守衛",
    desc: "封閉式分類頭會把正弦波或敲擊雜音強迫歸類成某個母音。本模組結合 16 維 PCA 殘差與 Titze 1994 基頻主瓣外高次諧波能量比（門檻由 Annotated-VocalSet 3,427 顆真人音 Q0.0005×0.25 自動標定），攔截非人聲與純正弦波。",
    usage: "於單音辨識、沙盒每顆音與 /solo 收音自動執行；凡觸發警告之音段，在沙盒與校準中一律 0 投票、0 筆入訓，且不從分母剔除以免虛增分數。",
    metric: "外部 Vocadito 29 人 1,449 音諧波守衛誤報 0.000%（PCA 特異度 97.10%）；純正弦波 6/6 攔截；非人聲 244/250 (97.6%) 檢出。",
    ip: "✅ 100% 自研 ＋ CC BY 4.0 分位數自動標定，零手調門檻。",
    path: "analysis/vocal_harmonic_guard.py · analysis/core_five_v3.py",
  },
  seg_b1_a1: {
    badge: "多音切分與漂移",
    badgeClass: "badge-core",
    title: "B1 抗大顫音／漸強漸弱多音切音器 ＋ A1 旁路音內漂移偵測",
    desc: "B1 結合 15ms YIN 音高、165ms 顫音週期趨勢線與動態底噪遮罩，連音音階不黏連、大顫音與漸強長音不被切碎。A1 對 ≥1.0s 持續長音另跑 0.50s 滑動窗比對首尾母音切換，且絕不更動主幹特徵向量。",
    usage: "在分頁 5 AI 老師沙盒將整段音階／琶音自動切成逐顆可點聽的音符膠囊 ▶ #1..#N，並在單一長音練習抓出首尾漂移（如 Ah→OO）。",
    metric: "Ann260 切音 F1 86.35%（黏連 1.01%）；LongTones 399 達 88.72%。分頁 5 現已新增「同音高五連音重咬字（same_pitch_5）」並專屬綁定 drill_segmenter_v2.py：同音高連音 M-5 音切音 F1 升至 91.61% (+20.07pp)、第 1 輪過關率升 +18.95pp，且對音階／長音題型 0.00pp 影響。",
    ip: "✅ 100% 自研純 NumPy 演算法；按題型幾何條件啟用，100% 盲測母音與子音。",
    path: "analysis/drill_segmenter.py · analysis/drill_segmenter_v2.py · analysis/interactive_coach_v1.py",
  },
  trunk_v33: {
    badge: "分流 A+B · M1 兩階段已上線",
    badgeClass: "badge-ok",
    title: "五母音凍結主幹（trunk_v3_3）＋ 兩階段邊界配對邏輯頭（M1）",
    desc: "保留 SHA-256 凍結主幹 trunk_v3_3_ccby4.json 完全不動，並外掛 100% CC BY 4.0 之 10 組二元配對邏輯專家（ipa_pairwise_5_m1_v1_ccby4.json，Hastie & Tibshirani 1998）：僅當第一階段前兩名差距 < gamma (0.80) 時啟動平手仲裁，83.5% 高信心單音維持位元級恆等。",
    usage: "服務 8829 分頁 1–3 單音辨識、分頁 5 沙盒 Layer-1 與 /solo 基準對照；啟動時強制核對兩份權重包 SHA-256 指紋。",
    metric: "16,128 音淨多對 +80 音 (79.89%)、LongTones 399 +1.51pp (86.47%)、Blind95 81/95、iPhone 15/15、Drills 28/29、最差三歌手 0 退步、沙盒 4 組對話 100% 一致。",
    ip: "✅ 100% CC BY 4.0 + Apache-2.0（0% H95、0% 個人錄音、AST 驗證 0 母音常數）。",
    path: "analysis/core_five_v3.py · analysis/two_stage_pairwise_5v.py · .handoff/core-five-03/ipa_pairwise_5_m1_v1_ccby4.json",
  },
  two_tier_cons: {
    badge: "分流 B · Option 1",
    badgeClass: "badge-info",
    title: "二階對比門控母音核保護 ＋ 旁路雙層級 L6+L24 子音偵測",
    desc: "第一階（對比門控 FFT）檢查口腔開度對比 r_peak ≥ 0.35 才裁切閉塞，保護低 F1 的 Moo 同時切掉 MUM 尾鼻音；第二階用單次 Wav2Vec2-IPA 跑出 L6 構音機率 ＋ L24 去空白 CTC 鼻音機率，輸出頭尾子音診斷並在原廠鼻音尖峰 ≥ 0.35 時救援裁切閉口鼻音。",
    usage: "已接入 8829 分頁 5 三輪沙盒（每輪與單音檢視器顯示中立診斷條）與 /solo 兩日校準（對比門控去尾核）；嚴格目標盲測、絕不硬改母音分數。",
    metric: "Moo 65.0%→87.5%、Onset200 76.5%、Coda200 78.5%（尾鼻召回 89.0%）、純歌唱子音假陽性已由 14.0% 壓至 3.4%（Study 77A C10 上線）、MUM 尾鼻音 9/9 且假 OO 0/9；誠實限制：Mee 77.5%、細分類構音 46.8%。",
    ip: "✅ 100% CC BY 4.0（ipa_manner_5_v1_ccby4.json）＋ 零硬編碼設定檔控制。",
    path: "analysis/conjugate_voronoi_10v.py · analysis/consonant_landmark_detector.py",
  },
  probes_10v: {
    badge: "分流 B · 雙探針",
    badgeClass: "badge-info",
    title: "現役 WCCN 十母音軸（ipa_probe_10）＋ 精確度加權共軛去偏 Voronoi",
    desc: "現役 ipa_probe_10 提供開口度／前後度連續座標與 F0 校正漂移；共軛經驗貝氏去偏 Voronoi（Study 71/74/79）消除 1024 維有限樣本偏差與 n=3 死記。Study 79 實證單一溫度縮放（multiplier=0.3013）可使手機 Turn-2 過關升至 18/30 並減 27% 錯題誤過關，但因跨唱法 Dyn10/Mod10 廣度仍以現役 CE 探針較高（+0.9~+1.5pp），維持雙探針分工。",
    usage: "沙盒中現役探針維持主軌跡計分，共軛 Voronoi 作旁路參考；/solo 跨日校準將兩者並排以相同 108 音位分母公平競技。",
    metric: "AnnClean10：共軛 Voronoi 85.99% vs 現役 CE 85.70%（等權線性 83.93%）；部分補樣下 LS40 Cat+Foot 由 0.61% 恢復至 93.25%；n=3 時自動收縮 beta=0.07–0.14。",
    ip: "✅ 100% CC BY 4.0（kebw_voronoi_10_v1_ccby4.json）；AST 驗證 0 母音字串常數。",
    path: "analysis/conjugate_voronoi_10v.py · analysis/hyperspherical_prototype.py",
  },
  layer3_coach: {
    badge: "Layer 3 · 三輪互動",
    badgeClass: "badge-core",
    title: "受控練習 AI 老師三輪狀態機 ＋ 待人工審核佇列",
    desc: "唯有在 Layer 1–2 盲聽完畢後，Layer 3 才將逐音軌跡對照指定目標（5 核心＋5 延伸）。延伸母音由 2-D IPA 座標自動推導相鄰雙基礎錨點，搭配 1-D OOF 開口度防止純端點冒充；若單輪模糊則動態追問（降高音、長音定錨或再唱），滿 3 輪未決自動轉交真人教練佇列。",
    usage: "驅動 8829 分頁 5；每次互動完整保留三輪音檔、逐音切點、顯式單音標記（explicit-notes-v1，未點擊音維持未標 0 入訓）與一鍵「略過廢輪」。",
    metric: "沙盒 4 組實唱（含 Ah 與 MUM/純 Uh）正常收斂；8/9 警告音與 440Hz 純弦波 100% 攔截不放行。",
    ip: "✅ 全面去品牌化，全採公共 IPA 聲學提示與版本化 OOF 統計門檻。",
    path: "analysis/interactive_coach_v1.py · vowel-lab/v3_portal_store.py",
  },
  focused_solo: {
    badge: "核心校準 · 防死記",
    badgeClass: "badge-crit",
    title: "輕量兩日延伸母音＋M 子音跨日雙折校準引擎（/solo）",
    desc: "同日 3 題試錄 ＋ 2 個自然日各 18 題（36 題 108 音位，每天約 6 分鐘），涵蓋 5 個延伸母音純音與 10 母音 M-/M…m。Study 78+81 實證將 /solo 升級二階去鼻音核推論（T01）在 19 位未見歌手 570 顆模擬音上使五母音升 +11.05pp（81.4%）、共軛 Voronoi 升 +25.44pp（80.9%，M_cvc 假 OO 減 87.7%）；且在真實手機跨場次延伸音上共軛 Voronoi 明顯優於被大量公版核心音稀釋的等權線性頭。",
    usage: "同時比較「等權線性 WCCN」與「精確度加權共軛去偏 Voronoi」，強制核對 LS40-Clean 5 折、Annotated-VocalSet 19 人留一與四大五母音公開語料不退步；預設 deployment=false 僅產出中立報告。",
    metric: "Study 87 實測（已並排接入 /solo）：真實手機延伸五母音 36.73%→87.76% (+51.03pp, 43/49)、MUM 10/25→25/25 (100%, 假 OO=0)、n=3 最大 beta=0.1628 (≤0.25 防死記)、公版多使用者退步 0.000pp；誠實對照：合成 M_cvc+Row Panel A 為 79.07% vs T01 80.26%（兩者並排保留）。",
    ip: "✅ 嚴格自然日隔離、音檔/特徵跨日查重、個人空間隔離、0 未標或警告音入訓。",
    path: "analysis/focused_solo_engine.py · analysis/personal_isolated_voronoi.py · reports/vowel-reset-audit/anchor-locked-dof-voronoi-02/",
  },
  audit_skill: {
    badge: "八維度自動稽核",
    badgeClass: "badge-ok",
    title: "vowel-research-audit 八維度中立稽核技能與封存腳本",
    desc: "將本專案歷輪血淚教訓固化為標準稽核流程：涵蓋每音等權完整分母、按人按日隔離、事前鎖定 plan.sha256、1+1<2 因子配對、零硬編碼與防死記、聲學陷阱檢查、商用清淨 IP 及線上靜態快取驗證。",
    usage: "每次研究或功能實作後自動執行 quick_audit_verify.zsh 與自動化測試套件，並在報告中主動先寫退步、最差歌手、未達子目標與物理上限。",
    metric: "目前累計通過 110/110 份不可變 SHA-256 封存、8/8 座 SQLite 唯讀檢查、0 品牌與私網洩漏；每日練唱前端 95/95 測試通過。",
    ip: "✅ 專案最高品質防護網，防止任何 Agent 過度樂觀或偷渡硬編碼。",
    path: ".agents/skills/vowel-research-audit/SKILL.md · scripts/quick_audit_verify.zsh",
  },
  tab_appraiser: {
    badge: "8829 /appraiser · v2 已上線",
    badgeClass: "badge-ok",
    title: "🔬 母音鑑定器 v2：即時聽音 ＋ 一鍵錄停取樣、收音診斷、全母音標記與備註",
    desc: "支援兩種收音方式：(1)「🎙 隨時聽音」連續即時顯示最接近母音與全母音百分比；(2)「⏺ 開始錄製取樣 → 再按一次停止」（電腦亦支援空白鍵快捷錄停），自動鎖定分析、顯示可拖曳波形回放、破音／音量過小收音品質診斷膠囊、10 母音快速口說練習帶、全部 12 組母音點選、Comment 備註欄與一鍵重錄覆蓋／刪除廢檔。口說模式已正式升級 Study 91 A11（雙層級 L6-Manner × L24-CTC 池化 ＋ 串流鼻流音全語境 WCCN v2）。",
    usage: "電腦瀏覽器開 8829 /appraiser 與 iPhone TestFlight App 第二分頁共用同一套介面；封存機器預測與你的母音標記／備註分開保存於 appraiser_captures 資料表。",
    metric: "真實 1.35s 串流口說：塞擦詞 81.49% (+25.9pp)、鼻流詞 77.32% (+33.3pp)、短音 83.73%、外部 20 人 VocalSet 串流 61.50% (+15.0pp, Top-2 84.5%)、校準誤差 ECE 1.02% (T*=1.141)。",
    ip: "✅ 100% CC BY 4.0（ipa_spoken_10_v2_ccby4.json）＋ Apache-2.0；防螢幕休眠保護已啟用。",
    path: "analysis/live_vowel_appraiser.py · analysis/spoken_stream_pooling.py · vowel-lab/v3_portal.js",
  },
  tab1: {
    badge: "8829 Tab 1",
    badgeClass: "badge-ok",
    title: "分頁 1：即時單音五母音辨識（分流 A）",
    desc: "手機與電腦瀏覽器直接收 16-bit PCM WAV（關閉回音消除與自動增益）或上傳 WAV，即時回傳 Wav2Vec2-IPA-L6、HuBERT-L6、MFCC 三組預測、可拖曳亮綠有效段波形與非人聲／純音警示。",
    usage: "用於快速驗證麥克風收音與標準五大基礎母音（Ah, EE, AY, Oh, OO）的即時準確率。",
    metric: "對應純單音凍結主幹，iPhone 15/15、Blind95 81/95；不寫入任何訓練庫。",
    ip: "✅ 100% 離線私人 HTTPS 推論，音檔不離開本機。",
    path: "vowel-lab/v3_portal.html · vowel-lab/v3_portal.js",
  },
  tab23: {
    badge: "8829 Tab 2–3",
    badgeClass: "badge-ok",
    title: "分頁 2–3：陌生歌手雙日收音與匿名盲聽揭曉",
    desc: "標準化跨歌手泛化驗證工具：受測者在兩個不同自然日各錄一組隨機題序單音，封存前隱藏機器預測；之後在分頁 3 匿名打亂盲聽（含選填偏寬／標準／偏窄與備註），全數封存後自動揭曉完整分母三方對照表。",
    usage: "待延伸母音個人驗證穩定後，用於邀請 3–5 位全新陌生歌手建立跨歌手跨日實機泛化證據。",
    metric: "完整保留缺錄、收音錯誤與未定項目於分母中。",
    ip: "✅ 100% 自研流程，支援一頁式錄音同意流程。",
    path: "vowel-lab/v3_portal_store.py · vowel-lab/v3_portal.js",
  },
  tab4: {
    badge: "8829 Tab 4",
    badgeClass: "badge-ok",
    title: "分頁 4：統一語料與整段練習盲聽庫",
    desc: "資料驅動托管所有已封存盲聽批次（原 8827 Batch 02、Batch 01、30 段 Drill Trajectory 與本機音階包），共用可拖曳波形、連聽／近三音／單音／全段模式與備註欄。",
    usage: "未來新增任何盲聽資料包只需在 v3_portal_config.json 註冊清單，無須另開網頁或連接埠。",
    metric: "已唯讀歸檔 Batch 01/02（100 題）與 Drill 30 題，資料庫雜湊零更動。",
    ip: "✅ 私人課堂資料包嚴格僅供本機研發驗證，不外流。",
    path: "vowel-lab/v3_portal_corpus.py · vowel-lab/v3_portal_config.json",
  },
  tab5: {
    badge: "8829 Tab 5",
    badgeClass: "badge-info",
    title: "分頁 5：AI 老師三輪互動沙盒 ＋ 原地單點十母音標記（分流 B）",
    desc: "支援 10 個目標母音 × 獨立子音選單（預設無子音，含 M-/M…m 等 13 種脈絡）× 4 種練習音型（新增「同音高五連音重咬字 1-1-1-1-1」專屬綁定 V2 重咬字切音器）。每輪自動切出音符膠囊 ▶ #N，點擊即可原地重聽並單點標記十母音鏈、顯示頭尾子音與共軛 Voronoi 盲測診斷條、支援一鍵略過廢輪。",
    usage: "日常實驗互動教學對話、測試帶子音抗干擾表現與記錄細緻聽感回饋（沙盒紀錄不會自動入訓）。",
    metric: "Option 1 上線後，MUM 尾鼻音 9/9 檢出且假 OO 0/9；所有儲存具即時綠底時間戳回饋。",
    ip: "✅ 全面去品牌化介面與響應式手機防超框排版。",
    path: "vowel-lab/v3_portal.js · vowel-lab/v3_portal.css · analysis/interactive_coach_v1.py",
  },
  ui_solo: {
    badge: "8829 /solo · 下一步",
    badgeClass: "badge-crit",
    title: "個人研究（/solo）：兩日延伸母音 ＋ M 子音輕量雙折校準入口（已接妥 Voronoi 驗收門檻）",
    desc: "直接對應 P0 最高優先瓶頸的專屬研究頁面：先做 3 題同日試錄確認三音節切音，通過後當天立刻開錄第 1 天 18 題（約 6 分鐘），隔日錄完第 2 天 18 題並打散盲聽＋4 題重聽，系統自動產出完整分母雙模型對照報告，並已平行納入錨點鎖定去尾核 Voronoi 驗收門檻與完整 5 權重版本指紋。",
    usage: "目前本機資料庫尚未開錄（0 筆），等你方便用麥克風時可直接由此開始第一輪跨日實證。",
    metric: "固定 108 音位分母；報告並排呈現線性 WCCN 與共軛去偏 Voronoi 之跨日改對／改錯數與公開守門結果。",
    ip: "✅ 嚴格封存、跨日隔離、deployment=false 不自動覆寫線上權重。",
    path: "vowel-lab/solo.js · vowel-lab/solo-report.js · vowel-lab/focused_solo_study.py",
  },
  dead_backbones: {
    badge: "已實證淘汰",
    badgeClass: "badge-ban",
    title: "淘汰：Wav2Vec2 中深層 (L8–L24)、ContentVec 與 IPA+HuBERT 融合",
    desc: "Study 62、68、73、75 嚴格留一歌手配對實測：(1) Study 75 完整掃描 Wav2Vec2-IPA L6–L18，雖然 L8 在純口語 LS40 升至 81.48%，但在歌唱上 L8–L18 全數未過守門（0/6）——Blind95 掉 1–5 題、LongTones 下滑、Ann10 Voronoi 遞減、語音→歌唱偏移比由 1.65 惡化至 2.34、手機零樣本延伸音 Top-2 由 6/15 歸零；(2) ContentVec 去說話者把共振峰抹掉（-12.5 ~ -32.9 pp）；(3) IPA+HuBERT 融合退 -0.08 pp。",
    usage: "正式定案單一凍結 Wav2Vec2-IPA-L6（9.3 ms/音）為最佳歌唱編碼層，L24 僅作旁路子音邊界偵測，不再追逐更深層或多骨幹。",
    metric: "Study 75：L6 (85.45% / B95 81/95 / LT 90.48% / Ann10V 86.07%) 全面勝 L8–L18；ContentVec L12: 50.83%；24L CTC: 72.77%。",
    ip: "✅ 完整封存於 Studies 62 / 68 / 73 / 75 報告，防止未來重複試錯。",
    path: "reports/vowel-reset-audit/ipa-midlayer-sweep-01/README.md · partial-label-10vowel-breakthrough-01/",
  },
  dead_norm: {
    badge: "已實證淘汰",
    badgeClass: "badge-ban",
    title: "淘汰：小樣本未標記跨歌手特徵正規化（Speaker Normalization）",
    desc: "Study 50/51（19 位歌手 15,729 音）證實每位歌手的五個母音並不會朝同一方向偏移（用其餘四母音平移反而讓分數平方距離增加 +2.44%）；只給 5 個隨機音做平移，100 次實驗全數退步，平均少答對 679 音。",
    usage: "明確放棄「上線前先唱 5 音自動校準個人音色」的想法，改以有真人明確標記的跨日低自由度／共軛貝氏校準驗證。",
    metric: "5 音未標記平移 100/100 退步；即使給 185–901 音，最差歌手仍由 584 跌至 574/853，≥C5 無改善。",
    ip: "✅ 封存於 speaker-normalization-01。",
    path: "reports/vowel-reset-audit/speaker-normalization-01/README.md",
  },
  dead_belt_nap: {
    badge: "已實證淘汰",
    badgeClass: "badge-ban",
    title: "淘汰：五母音混訓 Belt 與口語投影（NAP/Transport）憑空造歌唱延伸音",
    desc: "Study 65 證實 VocalSet 極端 Belt 唱法檔名常與實唱不符，混訓雖抬高檔名 Oh 但令真人盲聽 Blind95 從 81/95 暴跌至 71/95、iPhone 從 15/15 跌至 11/15。Study 67 證實抹除歌唱－口語錨點差會一併抹掉鬆緊母音高度差，令口語延伸 5 音崩跌至 39.1%–44.6%。",
    usage: "守門員全數攔截不覆寫權重；確立「歌唱延伸母音無法靠口語線性投影憑空變出來，必須靠真實持續歌唱樣本」。",
    metric: "Belt 混訓 Blind95 -10 題、iPhone -4 題；Transport+NAP 口語延伸 71.24% → 39.05%。",
    ip: "✅ 封存於 core-five-wccn-f0-01 與 domain-deconfounded-coach-01。",
    path: "reports/vowel-reset-audit/core-five-wccn-f0-01/ · domain-deconfounded-coach-01/",
  },
  dead_cuts_rbf: {
    badge: "已實證淘汰",
    badgeClass: "badge-ban",
    title: "淘汰：≥C5 RBF 核、60ms 短切、高頻前強調裁切與非均勻幀池化",
    desc: "(1) 高音換高斯核嶺在 ≥C5 僅淨多 10/1,639 音；(2) 切音放寬到 60ms 反增 2,182 雜片；(3) 0.50s 短窗截斷波形令 LongTones 退 -6.26pp；(4) Study 78 +6dB/oct 1.7–3.6kHz 前強調通道雖救 Mee (+7.5pp)，卻因古典歌手共振峰（2.5–3.2kHz）誤傷 Moo (87.5%→80.0%)；(5) Study 80 邊緣漸弱／RMS／餘弦池化皆未勝均勻平均 H_L6.mean(axis=0)。",
    usage: "維持 140ms 切音門檻、二階 N01 對比門控與完整語境均勻幀平均，拒絕無實益的演算法堆疊。",
    metric: "RBF ≥C5 +10/1,639；高頻前強調 Moo -7.5pp；非均勻池化 0/3 組達 +0.50pp 門檻（P3 iPhone 14/15）。",
    ip: "✅ 封存於 high-pitch-acoustics-01、preemph-diffuse-nucleus-01 與 full-context-frame-pooling-01。",
    path: "reports/vowel-reset-audit/preemph-diffuse-nucleus-01/ · full-context-frame-pooling-01/",
  },
};

const allButtons = Array.from(document.querySelectorAll(".node-btn"));
const drawer = document.getElementById("detailDrawer");
const backdrop = document.getElementById("sheetBackdrop");
const filterCountEl = document.getElementById("filterCount");
let currentFilter = "all";
let currentKey = "crit_ext5";

function isMobileViewport() {
  return window.innerWidth < 980;
}

function getVisibleButtons() {
  return allButtons.filter(b => !b.classList.contains("dimmed"));
}

function openDrawerMobile() {
  if (!isMobileViewport()) return;
  drawer.classList.add("open");
  drawer.setAttribute("aria-modal", "true");
  backdrop.hidden = false;
  document.body.classList.add("drawer-open-mobile");
}

function closeDrawerMobile() {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-modal", "false");
  backdrop.hidden = true;
  document.body.classList.remove("drawer-open-mobile");
}

function selectArchNode(key, { openSheet = false } = {}) {
  const info = ARCH_NODES[key];
  if (!info) return;
  currentKey = key;

  allButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.node === key);
  });

  const visible = getVisibleButtons();
  const idx = visible.findIndex(b => b.dataset.node === key);
  const posText = idx >= 0 ? `${idx + 1} / ${visible.length}` : `${allButtons.findIndex(b => b.dataset.node === key) + 1} / ${allButtons.length}`;

  const badgeEl = document.getElementById("insp-badge");
  badgeEl.textContent = info.badge;
  badgeEl.className = "badge " + info.badgeClass;
  document.getElementById("insp-pos").textContent = posText;
  document.getElementById("insp-title").textContent = info.title;
  document.getElementById("insp-desc").textContent = info.desc;
  document.getElementById("insp-usage").textContent = info.usage;
  document.getElementById("insp-metric").textContent = info.metric;
  document.getElementById("insp-ip").textContent = info.ip;
  document.getElementById("insp-path").textContent = info.path;

  const bodyEl = drawer.querySelector(".drawer-body");
  if (bodyEl) bodyEl.scrollTop = 0;

  if (openSheet) openDrawerMobile();
}

function stepNode(delta) {
  const visible = getVisibleButtons();
  const list = visible.length ? visible : allButtons;
  const curIdx = list.findIndex(b => b.dataset.node === currentKey);
  const nextIdx = curIdx < 0 ? 0 : (curIdx + delta + list.length) % list.length;
  const targetBtn = list[nextIdx];
  selectArchNode(targetBtn.dataset.node, { openSheet: isMobileViewport() && drawer.classList.contains("open") });
  if (!isMobileViewport()) {
    targetBtn.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function applyFilter(tag) {
  currentFilter = tag;
  document.querySelectorAll(".filter-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.filter === tag);
  });
  let shown = 0;
  allButtons.forEach(btn => {
    const tags = (btn.dataset.tags || "").split(/\s+/).filter(Boolean);
    const keep = tag === "all" || tags.includes(tag);
    btn.classList.toggle("dimmed", !keep);
    if (keep) shown += 1;
  });
  if (filterCountEl) {
    filterCountEl.textContent = `${shown} / ${allButtons.length}`;
  }
  const visible = getVisibleButtons();
  if (visible.length && !visible.some(b => b.dataset.node === currentKey)) {
    selectArchNode(visible[0].dataset.node, { openSheet: false });
  } else {
    selectArchNode(currentKey, { openSheet: false });
  }
}

allButtons.forEach(btn => {
  btn.addEventListener("click", () => selectArchNode(btn.dataset.node, { openSheet: true }));
});

document.querySelectorAll(".acc-row[data-node]").forEach(row => {
  row.addEventListener("click", () => selectArchNode(row.dataset.node, { openSheet: true }));
});

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
});

document.getElementById("prevNodeBtn").addEventListener("click", () => stepNode(-1));
document.getElementById("nextNodeBtn").addEventListener("click", () => stepNode(1));
document.getElementById("closeDrawerBtn").addEventListener("click", closeDrawerMobile);
backdrop.addEventListener("click", closeDrawerMobile);

document.addEventListener("keydown", ev => {
  if (ev.key === "Escape") closeDrawerMobile();
  if (ev.key === "ArrowRight") stepNode(1);
  if (ev.key === "ArrowLeft") stepNode(-1);
});

window.addEventListener("resize", () => {
  if (!isMobileViewport()) closeDrawerMobile();
});

// Swipe-down gesture on mobile drawer header to dismiss smoothly
let touchStartY = null;
const drawerHead = drawer.querySelector(".drawer-head");
if (drawerHead) {
  drawerHead.addEventListener("touchstart", ev => {
    if (ev.touches && ev.touches.length === 1) touchStartY = ev.touches[0].clientY;
  }, { passive: true });
  drawerHead.addEventListener("touchend", ev => {
    if (touchStartY !== null && ev.changedTouches && ev.changedTouches.length === 1) {
      if (ev.changedTouches[0].clientY - touchStartY > 55) closeDrawerMobile();
    }
    touchStartY = null;
  }, { passive: true });
}

applyFilter("all");
selectArchNode("crit_ext5", { openSheet: false });
