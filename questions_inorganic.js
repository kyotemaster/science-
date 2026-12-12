// ChemMaster v3 - 無機化学（工業製法・気体・元素・系統分離）
window.CHEM_QUESTIONS = window.CHEM_QUESTIONS || [];
window.CHEM_QUESTIONS.push(
  // ===== i_gas =====
  {
    id: 'in_gas_1', domain: 'inorganic', theme: 'i_gas', level: 1, type: 'choice4',
    prompt: 'アンモニア(NH₃)を実験室で発生させる方法と、その乾燥剤・捕集法の組合せとして正しいものはどれか。',
    choices: [
      { text: 'NH₄Cl + Ca(OH)₂を加熱 ／ ソーダ石灰で乾燥 ／ 上方置換', ok: true, why: '○：弱塩基の塩＋強塩基の加熱。塩基性気体なので塩基性乾燥剤(CaO/ソーダ石灰)、空気より軽く(M=17)水に易溶なので上方置換。' },
      { text: 'NH₄Cl + Ca(OH)₂を加熱 ／ 濃硫酸で乾燥 ／ 上方置換', ok: false, why: '×：濃硫酸は酸なので塩基性のNH₃と反応して(NH₄)₂SO₄になり乾燥できない。' },
      { text: 'NH₄Cl + Ca(OH)₂を加熱 ／ 塩化カルシウムで乾燥 ／ 上方置換', ok: false, why: '×：CaCl₂はNH₃と錯体(CaCl₂・8NH₃)を作るため、NH₃の乾燥には使えない。' },
      { text: 'Cu + 希HNO₃ ／ ソーダ石灰で乾燥 ／ 水上置換', ok: false, why: '×：Cu + 希HNO₃で発生するのは一酸化窒素(NO)。' }
    ],
    core: 'NH₃の乾燥は「ソーダ石灰(またはCaO)」。濃硫酸(酸)・P₄O₁₀(酸性酸化物)・CaCl₂(付加化合物形成)はすべて不可。',
    diagramId: 'diag_gas_collect',
    refTab: 'gas'
  },
  {
    id: 'in_gas_2', domain: 'inorganic', theme: 'i_gas', level: 2, type: 'flashcard',
    prompt: '試験管内でNH₄ClとCa(OH)₂の固体を加熱してアンモニアを発生させるとき、試験管の口は少し上向きにして加熱する。',
    oxAnswer: false,
    flipFront: '固体加熱で気体を発生させる際の試験管の傾きと理由',
    flipBack: '口を少し下向きにする（生成した水が加熱部に逆流して試験管が割れるのを防ぐため）。',
    core: '✕：口は「少し下向き」にする。発生する水蒸気が管口付近で冷えて水滴となり、熱い底へ逆流して割れるのを防ぐ。',
    detail: '2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2NH₃↑ + 2H₂O のように水が生成するため必須の操作。'
  },
  {
    id: 'in_gas_3', domain: 'inorganic', theme: 'i_gas', level: 2, type: 'choice4',
    prompt: '塩素(Cl₂)を実験室で発生させる際、発生した気体を「水」と「濃硫酸」の順に洗気びんに通す理由として正しいものはどれか。',
    choices: [
      { text: '水に混入した塩化水素(HCl)を吸収させ、次に濃硫酸で水蒸気を除くため', ok: true, why: '○：加熱した濃塩酸から揮発したHClは水に極めて溶けやすく、Cl₂は溶けにくい。その後、水蒸気を濃硫酸で乾燥する。' },
      { text: '水で水蒸気を除き、濃硫酸で塩化水素(HCl)を吸収させるため', ok: false, why: '×：役割と順番が逆。水に通した後に濃硫酸を通さないと湿ったままになる。' },
      { text: '水で未反応のMnO₂を除き、濃硫酸で酸素(O₂)を除くため', ok: false, why: '×：MnO₂は不揮発性の固体であり気体に混入しない。' },
      { text: '濃硫酸に先を通すとCl₂が分解して爆発するため', ok: false, why: '×：先が濃硫酸だと、後で水を通した時に結局Cl₂が湿ってしまう。' }
    ],
    core: 'Cl₂の精製順：「① 水（HCl除去） → ② 濃硫酸（乾燥）」。順番を逆にしてはならない。',
    swatch: { color: '#bef264', label: 'Cl₂ 黄緑色・刺激臭' }
  },

  // ===== i_industry =====
  {
    id: 'in_ind_1', domain: 'inorganic', theme: 'i_industry', level: 1, type: 'choice4',
    prompt: 'ハーバー・ボッシュ法によるアンモニア合成で用いられる触媒はどれか。',
    choices: [
      { text: '四酸化三鉄(Fe₃O₄)を主体とした触媒', ok: true, why: '○：ハーバー・ボッシュ法はFe₃O₄(還元してFeにする)が触媒。約400〜500℃・200〜300気圧。' },
      { text: '酸化バナジウム(V) (V₂O₅)', ok: false, why: '×：V₂O₅は「接触法（硫酸製造）」でSO₂→SO₃の酸化に用いる触媒。' },
      { text: '白金-ロジウム合金 (Pt-Rh)', ok: false, why: '×：Pt-Rhは「オストワルト法（硝酸製造）」でNH₃→NOの酸化に用いる触媒。' },
      { text: 'ニッケル (Ni)', ok: false, why: '×：Niは主にアルケンや油脂への水素付加（硬化油製造）などに用いる触媒。' }
    ],
    core: '工業触媒の3定番：ハーバー(Fe₃O₄) ／ オストワルト(Pt) ／ 接触法(V₂O₅)。',
    diagramId: 'flow_haber',
    refTab: 'industry'
  },
  {
    id: 'in_ind_2', domain: 'inorganic', theme: 'i_industry', level: 2, type: 'choice4',
    prompt: 'ハーバー・ボッシュ法は発熱反応であるため低温ほど平衡上有利だが、実際には400〜500℃の比較的高温で行う。その理由として最も適切なものはどれか。',
    choices: [
      { text: '低温にすると反応速度が小さくなりすぎ、触媒も十分に働かないため', ok: true, why: '○：平衡収率（熱力学）と反応速度（速度論）のトレードオフを、触媒＋中温(400〜500℃)＋高圧で両立している。' },
      { text: '高温にするほど平衡がNH₃生成側へ移動するため', ok: false, why: '×：発熱反応なので高温ほど平衡は逆(N₂+3H₂側)へ移動し、平衡収率自体は下がる。' },
      { text: '400℃以下では生成したNH₃が固体化して配管が詰まるため', ok: false, why: '×：NH₃の融点は-77.7℃であり固体化しない。' },
      { text: '高温の方が鉄触媒が酸素と反応しにくくなるため', ok: false, why: '×：反応系に酸素は含まれない（O₂は触媒毒になるため除去される）。' }
    ],
    core: 'ハーバー法が400〜500℃の理由：「低温では反応速度が遅すぎるから（平衡と速度の妥協点）」。',
    diagramId: 'flow_haber',
    refTab: 'industry'
  },
  {
    id: 'in_ind_3', domain: 'inorganic', theme: 'i_industry', level: 2, type: 'choice4',
    prompt: '接触法において、生成した三酸化硫黄(SO₃)を直接水ではなく「濃硫酸」に吸収させる理由として正しいものはどれか。',
    choices: [
      { text: '水に直接吸収させると発熱が大きく硫酸の霧(ミスト)となり吸収効率が落ちるため', ok: true, why: '○：濃硫酸に吸収させて発煙硫酸(H₂S₂O₇)にしたあと、希硫酸で薄めることで安全・効率的に濃硫酸を得る。' },
      { text: 'SO₃は水と反応せず、濃硫酸としか反応しないため', ok: false, why: '×：SO₃は水と激しく反応する（むしろ反応熱が激しすぎるのが問題）。' },
      { text: '水に溶かすと有毒な硫化水素(H₂S)が発生するため', ok: false, why: '×：酸化数+6のSO₃が水と反応しても還元されてH₂Sになることはない。' },
      { text: '濃硫酸中のV₂O₅触媒を回収するため', ok: false, why: '×：V₂O₅は転化器内の固体触媒であり吸収塔には入らない。' }
    ],
    core: '接触法：SO₃は「濃硫酸」に吸収→「発煙硫酸」→希硫酸で希釈。水直接は発熱・ミスト化で不可。',
    diagramId: 'flow_contact',
    refTab: 'industry'
  },
  {
    id: 'in_ind_4', domain: 'inorganic', theme: 'i_industry', level: 2, type: 'flashcard',
    prompt: 'アンモニアソーダ法（ソルベー法）では、飽和食塩水にまずCO₂を吹き込んでから、次にNH₃を吹き込む。',
    oxAnswer: false,
    flipFront: 'ソルベー法で飽和NaCl水に気体を吹き込む順番とその理由',
    flipBack: '① NH₃を先に溶かして塩基性にする → ② CO₂を大量に吸収させてHCO₃⁻を増やす。',
    core: '✕：順番は「① NH₃ → ② CO₂」。中性・酸性の水にはCO₂が少ししか溶けないため、先にNH₃で塩基性にする。',
    detail: 'NH₃とCO₂は回収して循環再利用するため、全体反応 2NaCl + CaCO₃ → Na₂CO₃ + CaCl₂ で消費されない。',
    diagramId: 'flow_solvay',
    refTab: 'industry'
  },
  {
    id: 'in_ind_5', domain: 'inorganic', theme: 'i_industry', level: 3, type: 'multi',
    prompt: '主要な工業的製法に関する記述として正しいものをすべて選べ。',
    choices: [
      { text: 'オストワルト法では、NO₂を温水に吸収させる際に副生するNOを酸化工程へ循環させる', ok: true, why: '○：3NO₂ + H₂O → 2HNO₃ + NO↑ で生じたNOを空気酸化に戻し、無駄なく硝酸にする。' },
      { text: 'イオン交換膜法では、陰極室から陽極室へOH⁻が移動するのを防ぐため陽イオン交換膜を用いる', ok: true, why: '○：Na⁺のみを通しOH⁻を遮断することで、陽極のCl₂と反応してNaClOになるのを防ぎ、高純度NaOHを得る。' },
      { text: '溶鉱炉（鉄の製錬）では、鉄鉱石(Fe₂O₃)はCOによってFe₃O₄→FeO→Feへと段階的に還元される', ok: true, why: '○：約400℃でFe₃O₄、約700℃でFeO、1000℃以上でFeへ還元される。' },
      { text: 'アンモニアソーダ法で最終的に外部へ廃棄または副産物として残るのはNH₄Clである', ok: false, why: '×：NH₄ClはCa(OH)₂と反応させてNH₃を回収するため、唯一の副産物はCaCl₂。' },
      { text: 'ホール・エルー法では、Al₂O₃の融点を上げるために氷晶石(Na₃AlF₆)を加える', ok: false, why: '×：Al₂O₃の融点(約2050℃)を「下げる」(約1000℃にする)ために氷晶石を加える。' }
    ],
    core: '工業製法の要：オストワルト(NO循環)・イオン交換膜(Na⁺のみ通過)・ソルベー(副産物CaCl₂)・ホールエルー(氷晶石で融点降下)。'
  },

  // ===== i_nonmetal =====
  {
    id: 'in_non_1', domain: 'inorganic', theme: 'i_nonmetal', level: 1, type: 'choice4',
    prompt: 'ハロゲン単体のうち、常温・常圧で「液体」であるものはどれか。',
    choices: [
      { text: '臭素 (Br₂)：赤褐色の液体', ok: true, why: '○：F₂(淡黄・気)、Cl₂(黄緑・気)、Br₂(赤褐・液)、I₂(黒紫・固)。常温で液体の非金属単体はBr₂のみ。' },
      { text: '塩素 (Cl₂)：黄緑色の液体', ok: false, why: '×：Cl₂は常温・常圧で黄緑色の気体。' },
      { text: 'ヨウ素 (I₂)：黒紫色の液体', ok: false, why: '×：I₂は常温で黒紫色の固体（昇華性あり）。' },
      { text: 'フッ素 (F₂)：淡黄色の液体', ok: false, why: '×：F₂は常温で淡黄色の気体。' }
    ],
    core: 'ハロゲンの状態と色：F₂(淡黄・気) → Cl₂(黄緑・気) → Br₂(赤褐・液) → I₂(黒紫・固)。',
    swatch: { color: '#991b1b', label: 'Br₂ 赤褐色の液体' }
  },
  {
    id: 'in_non_2', domain: 'inorganic', theme: 'i_nonmetal', level: 2, type: 'flashcard',
    prompt: 'ハロゲン化水素(HF, HCl, HBr, HI)のうち、水溶液が弱酸を示すのはHF（フッ化水素酸）のみであり、ガラスを溶かす性質がある。',
    oxAnswer: true,
    flipFront: 'HFだけが弱酸である理由と特有の反応',
    flipBack: 'H-F結合が強く電離しにくい(分子間水素結合も影響)。SiO₂と反応しH₂SiF₆を生じてガラスを溶かす。',
    core: '○：HCl, HBr, HIは強酸だが、HFのみ弱酸。さらにSiO₂を溶かすためポリエチレン容器に保存する。',
    detail: '反応式：SiO₂ + 6HF → H₂SiF₆ + 2H₂O（または SiO₂ + 4HF → SiF₄↑ + 2H₂O）。'
  },

  // ===== i_typical_metal =====
  {
    id: 'in_typ_1', domain: 'inorganic', theme: 'i_typical_metal', level: 1, type: 'choice4',
    prompt: '両性元素（単体も酸化物も水酸化物も、酸にも強塩基にも溶けて水素や塩を生じる元素）の組合せはどれか。',
    choices: [
      { text: 'Al, Zn, Sn, Pb', ok: true, why: '○：「あ(Al)あ(Zn)す(Sn)ん(Pb)なり」で覚える4元素。単体はH₂を出して溶け、酸化物・水酸化物も酸・強塩基に溶ける。' },
      { text: 'Fe, Cu, Ag, Au', ok: false, why: '×：Fe・Cu・Ag・Auはいずれも強塩基(NaOH)水溶液には溶けない。' },
      { text: 'Na, K, Ca, Ba', ok: false, why: '×：アルカリ金属・アルカリ土類金属は強塩基ではなく水や酸と反応する。' },
      { text: 'Mg, Ca, Al, Fe', ok: false, why: '×：MgやFeは強塩基水溶液には溶けない（Alのみ両性）。' }
    ],
    core: '両性元素は「Al, Zn, Sn, Pb」の4つ。うちZnは過剰のNH₃水にも錯イオン[Zn(NH₃)₄]²⁺を作って溶ける。'
  },
  {
    id: 'in_typ_2', domain: 'inorganic', theme: 'i_typical_metal', level: 2, type: 'flashcard',
    prompt: '炭酸水素ナトリウム(NaHCO₃)の水溶液は中性を示し、炭酸ナトリウム(Na₂CO₃)は強塩基性を示す。',
    oxAnswer: false,
    flipFront: 'NaHCO₃とNa₂CO₃の水溶液の液性',
    flipBack: 'どちらも塩基性（ただしNa₂CO₃の方が強い塩基性：フェノールフタレインで赤、NaHCO₃は薄い赤）。',
    core: '✕：NaHCO₃も加水分解(HCO₃⁻ + H₂O ⇄ H₂CO₃ + OH⁻)により「弱塩基性」を示す。',
    detail: 'NaHCO₃を加熱すると 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂↑ と分解するが、Na₂CO₃は加熱しても分解しない。'
  },

  // ===== i_transition =====
  {
    id: 'in_trn_1', domain: 'inorganic', theme: 'i_transition', level: 1, type: 'choice4',
    prompt: 'Fe³⁺を含む水溶液にチオシアン酸カリウム(KSCN)水溶液を加えたときの変化はどれか。',
    choices: [
      { text: '血赤色の溶液になる', ok: true, why: '○：[Fe(SCN)]²⁺などの錯イオンにより血赤色溶液になる（沈殿ではない）。Fe³⁺の鋭敏な検出反応。' },
      { text: '濃青色（ターンブル青/ベルリン青）の沈殿が生じる', ok: false, why: '×：濃青色沈殿はFe³⁺にヘキサシアノ鉄(II)酸カリウム K₄[Fe(CN)₆] を加えた時。' },
      { text: '赤褐色の沈殿が生じる', ok: false, why: '×：赤褐色沈殿 Fe(OH)₃↓ はNaOHやNH₃水を加えた時。' },
      { text: '暗緑色の沈殿が生じる', ok: false, why: '×：暗緑色（青白色〜緑白色）沈殿 Fe(OH)₂↓ はFe²⁺に塩基を加えた時。' }
    ],
    core: 'Fe³⁺ + KSCN → 血赤色「溶液」（沈殿ではない！）。K₄[Fe(CN)₆]なら濃青色「沈殿」。',
    swatch: { color: '#b91c1c', label: '血赤色溶液' }
  },
  {
    id: 'in_trn_2', domain: 'inorganic', theme: 'i_transition', level: 2, type: 'flashcard',
    prompt: 'クロム酸イオン(CrO₄²⁻, 黄色)を含む水溶液に酸を加えると、二クロム酸イオン(Cr₂O₇²⁻, 赤橙色)に変化する。',
    oxAnswer: true,
    flipFront: 'CrO₄²⁻とCr₂O₇²⁻の平衡移動（pH変化）',
    flipBack: '2CrO₄²⁻(黄) + 2H⁺ ⇄ Cr₂O₇²⁻(赤橙) + H₂O（酸性でCr₂O₇²⁻、塩基性でCrO₄²⁻）',
    core: '○：酸化還元ではなく酸・塩基の平衡（Crの酸化数はどちらも+6）。酸で赤橙(Cr₂O₇²⁻)、塩基で黄(CrO₄²⁻)。',
    detail: 'Pb²⁺やBa²⁺を加えると、難溶性のクロム酸塩（PbCrO₄黄、BaCrO₄黄）の沈殿が生じる。',
    swatch: { color: '#ea580c', label: 'Cr₂O₇²⁻ 赤橙色' }
  },

  // ===== i_separation =====
  {
    id: 'in_sep_1', domain: 'inorganic', theme: 'i_separation', level: 2, type: 'choice4',
    prompt: '金属イオンの系統分離で、H₂SでCuSを沈殿させた後のろ液に過剰のNH₃水を加える前に「煮沸」と「濃HNO₃添加」を行う理由の組合せはどれか。',
    choices: [
      { text: '煮沸で溶存H₂Sを追い出し、HNO₃でFe²⁺をFe³⁺に酸化して確実にFe(OH)₃として沈殿させるため', ok: true, why: '○：H₂Sが残ると塩基性でZnS等が沈殿してしまい、Fe²⁺のままだとH₂Sで還元されたFeがFe(OH)₃になりきらないため。' },
      { text: '煮沸でAl³⁺を沈殿させ、HNO₃でCu²⁺を溶解させるため', ok: false, why: '×：Al³⁺は煮沸では沈殿しない。Cu²⁺はすでにCuSとして分離済み。' },
      { text: '煮沸でHNO₃を分解し、NH₃水を中和させるため', ok: false, why: '×：順番も目的も逆。煮沸はH₂S除去、HNO₃はFe²⁺の酸化が目的。' },
      { text: '煮沸でZn²⁺を酸化し、HNO₃でCa²⁺を錯イオンにするため', ok: false, why: '×：Zn²⁺は+2で安定、Ca²⁺はNH₃と錯イオンを作らない。' }
    ],
    core: '系統分離の第3段階の鉄則：「煮沸（H₂S追い出し）」＋「HNO₃（Fe²⁺→Fe³⁺酸化）」の後に過剰NH₃水。',
    diagramId: 'flow_metal_sep',
    refTab: 'separation'
  },
  {
    id: 'in_sep_2', domain: 'inorganic', theme: 'i_separation', level: 3, type: 'flashcard',
    prompt: '塩化銀(AgCl)の白色沈殿は、過剰のアンモニア水だけでなくチオ硫酸ナトリウム(Na₂S₂O₃)水溶液にも錯イオンを作って溶ける。',
    oxAnswer: true,
    flipFront: 'Ag⁺が作る代表的な錯イオン2つ（NH₃・S₂O₃²⁻）',
    flipBack: '[Ag(NH₃)₂]⁺（ジアンミン銀(I)イオン）と [Ag(S₂O₃)₂]³⁻（ビス(チオスルファト)銀(I)酸イオン）',
    core: '○：AgClはNH₃水にもNa₂S₂O₃にも溶ける。一方、AgIはNH₃水に不溶だがNa₂S₂O₃には溶ける。',
    detail: '写真の定着液にNa₂S₂O₃が使われるのは、未反応のハロゲン化銀(AgBr等)を錯イオンとして溶かし去るため。'
  }

  ,{
    id: 'in_flm_1', domain: 'inorganic', theme: 'i_typical_metal', level: 1, type: 'choice4',
    prompt: '炎色反応において、カリウム(K)・銅(Cu)・カルシウム(Ca)・バリウム(Ba)が示す炎の色の組合せとして正しいものはどれか。',
    choices: [
      { text: 'K：赤紫 ／ Cu：青緑 ／ Ca：橙赤 ／ Ba：黄緑', ok: true, why: '○：リアカー(Li赤)なき(Na黄)K(赤紫)村、動力(Cu青緑)借りる(Ca橙赤)とうする(Sr紅)もくれない馬力(Ba黄緑)。' },
      { text: 'K：黄 ／ Cu：黄緑 ／ Ca：赤 ／ Ba：青緑', ok: false, why: '×：黄はNa、赤はLi、CuとBaの緑系が逆になっている。' },
      { text: 'K：赤紫 ／ Cu：黄緑 ／ Ca：紅 ／ Ba：青緑', ok: false, why: '×：紅はSr、CuとBaの色が逆。' },
      { text: 'K：橙赤 ／ Cu：青緑 ／ Ca：黄 ／ Ba：赤紫', ok: false, why: '×：K・Ca・Baの色が入れ替わっている。' }
    ],
    core: '炎色反応：Li(赤)・Na(黄)・K(赤紫)・Cu(青緑)・Ca(橙赤)・Sr(紅)・Ba(黄緑)。',
    diagramId: 'diag_flame_colors',
    refTab: 'periodic'
  },
  {
    id: 'in_flm_2', domain: 'inorganic', theme: 'i_typical_metal', level: 1, type: 'flashcard',
    prompt: 'マグネシウム(Mg)やアルミニウム(Al)は炎色反応で特有の鮮やかな色を示す。',
    oxAnswer: false,
    flipFront: '代表的な典型金属のうち炎色反応を示さない主な元素',
    flipBack: 'Mg, Al, Zn, Fe, Ag などは炎色反応（可視光の特徴的な発光）を示さない。',
    core: '✕：Mg・Alなどは炎色反応を示さない（Mgは高温燃焼で強い白色光を出すが炎色反応ではない）。',
    detail: '炎色反応は主に1族(Li, Na, K)、2族(Ca, Sr, Ba)、およびCuで観察される。',
    diagramId: 'diag_flame_colors',
    refTab: 'periodic'
  },
  {
    id: 'in_all_1', domain: 'inorganic', theme: 'i_nonmetal', level: 1, type: 'multi',
    prompt: '同素体をもつ代表的な非金属元素（SCOP）と、その同素体の特徴として正しいものをすべて選べ。',
    choices: [
      { text: '硫黄(S)：斜方硫黄・単斜硫黄・ゴム状硫黄（常温で最も安定なのは斜方硫黄）', ok: true, why: '○：斜方硫黄(S₈環状)と単斜硫黄(S₈)はCS₂に溶け、ゴム状硫黄(鎖状)は溶けない。' },
      { text: '炭素(C)：ダイヤモンド・黒鉛・フラーレン（黒鉛のみ電気伝導性あり）', ok: true, why: '○：ダイヤモンドは正四面体(sp³)で絶縁体、黒鉛は層状で自由電子に似た電子をもち電気を通す。' },
      { text: '酸素(O)：酸素(O₂)とオゾン(O₃)（オゾンは淡青色・特異臭で強い酸化力をもつ）', ok: true, why: '○：オゾンは湿ったヨウ化カリウムデンプン紙を青変させるほど強い酸化力がある。' },
      { text: 'リン(P)：黄リン(P₄・自然発火するため水中保存)と赤リン(安定・マッチの側薬)', ok: true, why: '○：黄リンは猛毒で空気中で自然発火するため水中保存、赤リンは毒性が低く安定。' },
      { text: '窒素(N)：常温で2種類の安定な同素体(N₂とN₄)が存在する', ok: false, why: '×：同素体をもつ代表は「S, C, O, P（スコップ）」。窒素はN₂のみで通常の同素体はない。' }
    ],
    core: '同素体の4元素＝「S・C・O・P（スコップ）」。黄リンは自然発火するため水中保存！',
    refTab: 'periodic'
  }
);
