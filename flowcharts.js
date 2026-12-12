// ChemMaster v3 - Interactive 2D SVG Flowchart Questions
window.CHEM_FLOWCHARTS = [
  {
    id: 'fc_haber',
    flowId: 'flow_haber',
    domain: 'inorganic',
    theme: 'i_industry',
    level: 1,
    title: 'ハーバー・ボッシュ法（アンモニア工業合成）',
    refTab: 'industry',
    steps: [
      {
        prompt: 'Step 1：N₂ + 3H₂ → 2NH₃ は分子数が減る（4→2）ため、圧縮機でどのような条件にするか？',
        choices: [
          { text: '高圧（200〜300気圧）にする', ok: true, why: '○：圧力を上げると分子数が減少する右（NH₃生成側）へ平衡が移動し、収率が上がる。' },
          { text: '減圧（0.1気圧程度）にする', ok: false, why: '×：減圧すると分子数が増える左へ平衡が戻ってしまう。' },
          { text: '常圧（1気圧）のまま冷却だけする', ok: false, why: '×：常圧では平衡が左に偏りすぎ、工業的な収率が得られない。' }
        ]
      },
      {
        prompt: 'Step 2：反応塔で用いる触媒と温度条件の組合せはどれか？',
        choices: [
          { text: 'Fe₃O₄ 主体触媒 ／ 400〜500℃', ok: true, why: '○：低温ほど平衡は有利だが反応速度が遅すぎるため、Fe₃O₄触媒で400〜500℃に保つ。' },
          { text: 'V₂O₅ 触媒 ／ 450℃', ok: false, why: '×：V₂O₅は接触法（硫酸製造）の触媒。' },
          { text: 'Pt-Rh 触媒 ／ 800℃', ok: false, why: '×：Pt-Rhはオストワルト法（硝酸製造）の触媒。' }
        ]
      },
      {
        prompt: 'Step 3：生成した混合ガス（N₂, H₂, NH₃）から NH₃ だけを取り出す方法は？',
        choices: [
          { text: '冷却器で冷やし、沸点の高い NH₃ だけを液化して分離する', ok: true, why: '○：NH₃は水素結合により沸点(-33.3℃)が高く、N₂・H₂より先に液体になる。' },
          { text: '希硫酸に通して塩として沈殿させる', ok: false, why: '×：硫酸アンモニウムになってしまい、純粋な液体NH₃として回収できない。' },
          { text: 'ソーダ石灰に吸着させて分離する', ok: false, why: '×：ソーダ石灰はNH₃を吸着しない乾燥剤。' }
        ]
      },
      {
        prompt: 'Step 4：液化せずに残った未反応の N₂ と H₂ はどう処理されるか？',
        choices: [
          { text: '圧縮機へ戻して循環再利用する', ok: true, why: '○：1回の通過での反応率は約15〜30%程度のため、未反応ガスをループ循環させるのが工業的ポイント。' },
          { text: 'そのまま大気中へ放出する', ok: false, why: '×：水素製造コストが高く経済的に成り立たない。' },
          { text: '燃焼させて水と窒素酸化物にする', ok: false, why: '×：原料ロスになるだけで無意味。' }
        ]
      }
    ],
    summary: 'ハーバー・ボッシュ法は「Fe₃O₄触媒・400〜500℃・200〜300気圧」「冷却でNH₃のみ液化」「未反応N₂・H₂の循環ループ」の3点が核です。'
  },
  {
    id: 'fc_ostwald',
    flowId: 'flow_ostwald',
    domain: 'inorganic',
    theme: 'i_industry',
    level: 2,
    title: 'オストワルト法（硝酸工業合成）',
    refTab: 'industry',
    steps: [
      {
        prompt: 'Step 1：NH₃ を空気(O₂)で酸化する最初の反応で使う触媒と温度は？',
        choices: [
          { text: 'Pt（白金-ロジウム）触媒 ／ 約800℃', ok: true, why: '○：4NH₃ + 5O₂ → 4NO + 6H₂O。極めて高温（約800℃）でPt触媒を通過させる。' },
          { text: 'Fe₃O₄ 触媒 ／ 約450℃', ok: false, why: '×：これはハーバー・ボッシュ法の条件。' },
          { text: 'V₂O₅ 触媒 ／ 約450℃', ok: false, why: '×：これは接触法の条件。' }
        ]
      },
      {
        prompt: 'Step 2：第1段階で生じる窒素酸化物の色と化学式は？',
        choices: [
          { text: 'NO（無色・水に難溶）', ok: true, why: '○：まず無色のNOが生じ、冷却後に空気中のO₂と自然に反応して赤褐色のNO₂になる。' },
          { text: 'NO₂（赤褐色・水に易溶）', ok: false, why: '×：NO₂は第2段階でNOが酸化されて生じる気体。' },
          { text: 'N₂O（無色・笑気ガス）', ok: false, why: '×：N₂Oは硝酸アンモニウムの熱分解などで生じる。' }
        ]
      },
      {
        prompt: 'Step 3：空気中のO₂で自然酸化されて生じる気体と色は？',
        choices: [
          { text: 'NO₂（赤褐色）', ok: true, why: '○：2NO + O₂ → 2NO₂（常温で速やかに酸化され赤褐色になる）。' },
          { text: 'N₂O₃（青色）', ok: false, why: '×：低温でのみ安定な酸化物でオストワルト法の主経路ではない。' },
          { text: 'N₂（無色）', ok: false, why: '×：O₂による酸化で還元体であるN₂になることはない。' }
        ]
      },
      {
        prompt: 'Step 4：NO₂ を温水に吸収させると HNO₃ とともに生じる副生ガスと、その扱いは？',
        choices: [
          { text: 'NO が副生し、酸化工程へ循環させて再利用する', ok: true, why: '○：3NO₂ + H₂O → 2HNO₃ + NO↑。副生NOをループで戻すため無駄なくHNO₃になる。' },
          { text: 'N₂ が副生し、ハーバー・ボッシュ法へ送る', ok: false, why: '×：N₂は生じない。' },
          { text: 'NH₃ が再生し、最初へ戻す', ok: false, why: '×：酸化数+4のNO₂から-3のNH₃は生じない。' }
        ]
      }
    ],
    summary: 'オストワルト法：総括式は NH₃ + 2O₂ → HNO₃ + H₂O。3NO₂ + H₂O → 2HNO₃ + NO で生じる NO を循環再利用するのが最重要ポイントです。'
  },
  {
    id: 'fc_contact',
    flowId: 'flow_contact',
    domain: 'inorganic',
    theme: 'i_industry',
    level: 2,
    title: '接触法（濃硫酸工業合成）',
    refTab: 'industry',
    steps: [
      {
        prompt: 'Step 1：硫黄(S)や黄鉄鉱(FeS₂)を燃焼させて最初に得られる気体は？',
        choices: [
          { text: 'SO₂（二酸化硫黄・刺激臭）', ok: true, why: '○：S + O₂ → SO₂ または 4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂。' },
          { text: 'SO₃（三酸化硫黄）', ok: false, why: '×：単純な燃焼ではSO₂までしか酸化されず、SO₃にするには触媒が必要。' },
          { text: 'H₂S（硫化水素・腐卵臭）', ok: false, why: '×：酸素中で燃焼するため酸化されてSO₂になる。' }
        ]
      },
      {
        prompt: 'Step 2：SO₂ を SO₃ へ酸化する際の触媒と温度は？',
        choices: [
          { text: 'V₂O₅（酸化バナジウム(V)）／ 約450℃', ok: true, why: '○：2SO₂ + O₂ ⇄ 2SO₃ は発熱反応のため、V₂O₅触媒を用いて450℃程度で行う。' },
          { text: 'Fe₃O₄ ／ 約450℃', ok: false, why: '×：Fe₃O₄はハーバー・ボッシュ法の触媒。' },
          { text: 'MnO₂ ／ 常温', ok: false, why: '×：MnO₂はH₂O₂分解やKClO₃分解の触媒。' }
        ]
      },
      {
        prompt: 'Step 3：生成した SO₃ は何に吸収させるか？',
        choices: [
          { text: '濃硫酸（H₂SO₄）に吸収させる', ok: true, why: '○：水に直接溶かすと発熱が大きく硫酸の霧(ミスト)となり吸収効率が悪いため、濃硫酸に吸収させる。' },
          { text: '純水に直接吹き込んで吸収させる', ok: false, why: '×：激しい発熱とミスト発生で吸収が止まるため工業的に不可。' },
          { text: '希塩酸に吸収させる', ok: false, why: '×：塩酸が混入して純粋な硫酸が得られない。' }
        ]
      },
      {
        prompt: 'Step 4：SO₃ を濃硫酸に吸収させてできた中間体は何と呼ばれるか？',
        choices: [
          { text: '発煙硫酸（H₂SO₄・nSO₃ / 二硫酸 H₂S₂O₇）', ok: true, why: '○：発煙硫酸をさらに希硫酸で薄めることで98%濃硫酸を安全に製造する。' },
          { text: '亜硫酸（H₂SO₃）', ok: false, why: '×：亜硫酸はSO₂を水に溶かした弱酸。' },
          { text: 'チオ硫酸（H₂S₂O₃）', ok: false, why: '×：酸化数の異なる別の硫黄のオキソ酸。' }
        ]
      }
    ],
    summary: '接触法の最大のひっかけは「SO₃を水ではなく濃硫酸に吸収させて発煙硫酸にする」工程と、触媒 V₂O₅ です。'
  },
  {
    id: 'fc_solvay',
    flowId: 'flow_solvay',
    domain: 'inorganic',
    theme: 'i_industry',
    level: 2,
    title: 'アンモニアソーダ法（ソルベー法）',
    refTab: 'industry',
    steps: [
      {
        prompt: 'Step 1：飽和食塩水(NaCl aq)に気体を吹き込む正しい順番は？',
        choices: [
          { text: '① NH₃を先に吹き込み、② 次に CO₂を吹き込む', ok: true, why: '○：CO₂は水に溶けにくいため、先にNH₃を溶かして塩基性にし、CO₂を大量に反応させてHCO₃⁻を増やす。' },
          { text: '① CO₂を先に吹き込み、② 次に NH₃を吹き込む', ok: false, why: '×：酸性・中性ではCO₂の溶解量が少なくNaHCO₃が十分に沈殿しない。' },
          { text: 'NH₃のみでよく、CO₂は後から固体CaCO₃で補う', ok: false, why: '×：炭酸イオン源として気体CO₂の吹き込みが必須。' }
        ]
      },
      {
        prompt: 'Step 2：この反応で溶解度が小さいため白色沈殿として析出する物質は？',
        choices: [
          { text: 'NaHCO₃（炭酸水素ナトリウム）', ok: true, why: '○：NaCl + NH₃ + CO₂ + H₂O → NaHCO₃↓ + NH₄Cl。これを加熱分解してNa₂CO₃を得る。' },
          { text: 'Na₂CO₃（炭酸ナトリウム）', ok: false, why: '×：Na₂CO₃は溶解度が大きいため水溶液からは沈殿しない。' },
          { text: 'NH₄Cl（塩化アンモニウム）', ok: false, why: '×：NH₄Clは溶解度が大きく、ろ液側に溶けて残る。' }
        ]
      },
      {
        prompt: 'Step 3：NH₄Cl から NH₃ を回収するために反応させる物質（石灰石 CaCO₃ 由来）は？',
        choices: [
          { text: 'Ca(OH)₂（水酸化カルシウム：CaCO₃加熱→CaO + H₂O で調製）', ok: true, why: '○：2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2NH₃↑ + 2H₂O。弱塩基の塩＋強塩基でNH₃を追い出し最初へ戻す。' },
          { text: 'CaCO₃ をそのまま冷却して加える', ok: false, why: '×：CaCO₃は不溶で弱塩基性もなくNH₄ClからNH₃を遊離できない。' },
          { text: '濃H₂SO₄ を加える', ok: false, why: '×：強酸を加えてもNH₃は遊離しない（むしろ中和固定される）。' }
        ]
      },
      {
        prompt: 'Step 4：NH₃とCO₂を完全循環させたとき、最終的に外部へ残る唯一の副産物は？',
        choices: [
          { text: 'CaCl₂（塩化カルシウム）', ok: true, why: '○：総括式 2NaCl + CaCO₃ → Na₂CO₃ + CaCl₂。よって副産物はCaCl₂のみ。' },
          { text: 'NH₄Cl（塩化アンモニウム）', ok: false, why: '×：NH₃回収に使われるため系外に廃棄されない。' },
          { text: 'NaOH（水酸化ナトリウム）', ok: false, why: '×：ソルベー法ではNaOHは生成しない。' }
        ]
      }
    ],
    summary: 'ソルベー法：「①NH₃ → ②CO₂」「NaHCO₃↓」「CaCO₃→CaO→Ca(OH)₂でNH₃回収」「総括式 2NaCl + CaCO₃ → Na₂CO₃ + CaCl₂」をセットで定着させましょう。'
  },
  {
    id: 'fc_ion_exchange',
    flowId: 'flow_ion_exchange',
    domain: 'inorganic',
    theme: 'i_industry',
    level: 2,
    title: 'イオン交換膜法（NaOH・Cl₂・H₂製造）',
    refTab: 'industry',
    steps: [
      {
        prompt: 'Step 1：陽極室（炭素電極）で起こる電極反応はどれか？',
        choices: [
          { text: '2Cl⁻ → Cl₂↑ + 2e⁻', ok: true, why: '○：飽和NaCl水溶液の電気分解では、陽極でCl⁻が酸化されて黄緑色のCl₂が発生する。' },
          { text: '2H₂O → O₂↑ + 4H⁺ + 4e⁻', ok: false, why: '×：高濃度のCl⁻が存在するため、水の酸化ではなくCl⁻の酸化が優先される。' },
          { text: 'Na⁺ + e⁻ → Na', ok: false, why: '×：陽極では酸化反応が起こり、そもそもNa⁺は水中で還元されない。' }
        ]
      },
      {
        prompt: 'Step 2：陽極室と陰極室を仕切る膜の種類と通過するイオンは？',
        choices: [
          { text: '陽イオン交換膜（Na⁺のみを陰極室へ通す）', ok: true, why: '○：陽イオン(Na⁺)のみを通し、陰極室で生じたOH⁻が陽極室へ逆流してCl₂と反応(NaClO生成)するのを防ぐ。' },
          { text: '陰イオン交換膜（Cl⁻とOH⁻を通す）', ok: false, why: '×：OH⁻が陽極室へ移るとCl₂と反応して次亜塩素酸塩ができ、高純度NaOHが得られない。' },
          { text: '半透膜（水分子だけを通す）', ok: false, why: '×：イオンが移動できないと電気回路が成立せず電気分解が進まない。' }
        ]
      },
      {
        prompt: 'Step 3：陰極室（鉄電極）で起こる反応と生成物は？',
        choices: [
          { text: '2H₂O + 2e⁻ → H₂↑ + 2OH⁻（結果として高純度 NaOH(aq) を得る）', ok: true, why: '○：Na⁺よりもH₂Oの方が還元されやすいためH₂が発生し、残ったOH⁻と移動してきたNa⁺でNaOH(aq)になる。' },
          { text: 'Na⁺ + e⁻ → Na（金属ナトリウムが析出）', ok: false, why: '×：水溶液中ではNa⁺は析出しない（溶融塩電解のときのみ）。' },
          { text: 'Cl₂ + 2e⁻ → 2Cl⁻', ok: false, why: '×：陽イオン交換膜によりCl₂は陰極室へ来ない。' }
        ]
      }
    ],
    summary: 'イオン交換膜法：陽極＝Cl₂、陰極＝H₂とOH⁻、膜＝「陽イオン交換膜（Na⁺のみ通過、OH⁻の逆流防止）」が要です。'
  },
  {
    id: 'fc_blast_furnace',
    flowId: 'flow_blast_furnace',
    domain: 'inorganic',
    theme: 'i_industry',
    level: 2,
    title: '溶鉱炉による鉄の製錬',
    refTab: 'industry',
    steps: [
      {
        prompt: 'Step 1：炉上部（約400℃）で鉄鉱石 Fe₂O₃ が CO により最初に還元されて生じる酸化物は？',
        choices: [
          { text: 'Fe₃O₄（四酸化三鉄）', ok: true, why: '○：Fe₂O₃(酸化数+3) → Fe₃O₄(+8/3) → FeO(+2) → Fe(0) と段階的に還元される。' },
          { text: 'FeO（酸化鉄(II)）', ok: false, why: '×：FeOになるのは次の段階（約700℃）。' },
          { text: 'Fe(OH)₃', ok: false, why: '×：高温の乾式炉内に水酸化物は存在しない。' }
        ]
      },
      {
        prompt: 'Step 2：約700℃でさらに還元されて生じる酸化物と、1000℃以上で得られる鉄の名称は？',
        choices: [
          { text: 'FeO を経て、炭素を約4%含む「銑鉄」が得られる', ok: true, why: '○：溶鉱炉から出る鉄はCを多く含み硬くもろい「銑鉄」。これを転炉でO₂吹込みし「鋼」にする。' },
          { text: 'FeO を経て、純度99.99%の「電解鉄」が得られる', ok: false, why: '×：コークス(C)が溶け込むため純鉄にはならない。' },
          { text: 'FeS を経て「鋼」が得られる', ok: false, why: '×：Sは含まれない。' }
        ]
      },
      {
        prompt: 'Step 3：原料に石灰石(CaCO₃)を混ぜる目的は何か？',
        choices: [
          { text: '熱分解した CaO が鉱石中の酸性酸化物 SiO₂ と反応し、スラグ(CaSiO₃)として分離除去するため', ok: true, why: '○：CaO + SiO₂ → CaSiO₃。密度が鉄より小さいため溶融鉄の上に浮かび、簡単に分離できる。' },
          { text: 'Fe₂O₃ を直接酸化するため', ok: false, why: '×：目的は「還元」であり酸化ではない。' },
          { text: '炉内の温度を下げる冷却剤として入れる', ok: false, why: '×：温度は1000℃以上に保つ必要がある。' }
        ]
      }
    ],
    summary: '溶鉱炉は「Fe₂O₃ → Fe₃O₄ → FeO → Fe(銑鉄)」の段階還元と、石灰石(CaO)によるSiO₂のスラグ(CaSiO₃)除去が頻出です。'
  },
  {
    id: 'fc_cumene',
    flowId: 'flow_cumene',
    domain: 'organic',
    theme: 'o_aromatic',
    level: 2,
    title: 'クメン法（フェノール・アセトン同時合成）',
    refTab: 'organic',
    steps: [
      {
        prompt: 'Step 1：ベンゼンにプロペン(CH₃-CH=CH₂)を酸触媒で付加させて得られる化合物は？',
        choices: [
          { text: 'クメン（イソプロピルベンゼン）', ok: true, why: '○：ベンゼン環にイソプロピル基(-CH(CH₃)₂)が結合したクメンが生成する。' },
          { text: 'トルエン（メチルベンゼン）', ok: false, why: '×：トルエンは炭素1個のメチル基。プロペンはC3。' },
          { text: 'スチレン（ビニルベンゼン）', ok: false, why: '×：スチレンはエチレン付加後の脱水素で得る。' }
        ]
      },
      {
        prompt: 'Step 2：クメンを空気酸化(O₂)して得られる、-O-O- 結合をもつ中間体は？',
        choices: [
          { text: 'クメンヒドロペルオキシド', ok: true, why: '○：イソプロピル基のC-H結合にO₂が挿入され、過酸化物(-O-O-H)になる。' },
          { text: '安息香酸', ok: false, why: '×：側鎖が完全酸化されるのはKMnO₄等を用いた場合。' },
          { text: 'ベンゼンスルホン酸', ok: false, why: '×：スルホン化は濃硫酸を用いる反応。' }
        ]
      },
      {
        prompt: 'Step 3：中間体を希硫酸で酸分解すると、フェノールと同時に生成する副産物は？',
        choices: [
          { text: 'アセトン (CH₃COCH₃)', ok: true, why: '○：フェノール(C₆H₅OH)とアセトン(CH₃COCH₃)が1:1のモル比で同時に得られる。' },
          { text: 'メタノール (CH₃OH)', ok: false, why: '×：3炭素のイソプロピル基由来なのでアセトン(C3)が生じる。' },
          { text: '二酸化炭素 (CO₂)', ok: false, why: '×：炭素鎖は切れずアセトンとして回収される。' }
        ]
      }
    ],
    summary: 'クメン法：原料は「ベンゼン＋プロペン」。中間体「クメンヒドロペルオキシド」を希硫酸で分解し、「フェノール＋アセトン」を同時生成します。'
  },
  {
    id: 'fc_metal_sep',
    flowId: 'flow_metal_sep',
    domain: 'inorganic',
    theme: 'i_separation',
    level: 2,
    title: '金属イオンの系統分離',
    refTab: 'separation',
    steps: [
      {
        prompt: 'Step 1：混合溶液に希塩酸(HCl)を加えると生じる白色沈殿は？',
        choices: [
          { text: 'AgCl（白色沈殿）※Pb²⁺があればPbCl₂も沈殿', ok: true, why: '○：第1属（Ag⁺, Pb²⁺, Hg₂²⁺）が塩化物として沈殿。AgClは過剰NH₃水に溶解、PbCl₂は熱水に溶解。' },
          { text: 'CuCl₂（青色沈殿）', ok: false, why: '×：CuCl₂は水に可溶（青緑〜青色溶液）。' },
          { text: 'FeCl₃（赤褐色沈殿）', ok: false, why: '×：FeCl₃は水に可溶（黄褐色溶液）。' }
        ]
      },
      {
        prompt: 'Step 2：ろ液①（酸性のまま）に H₂S を通じて生じる黒色沈殿は？',
        choices: [
          { text: 'CuS（黒色沈殿）', ok: true, why: '○：酸性下ではS²⁻濃度が低いため、溶解度積が極めて小さいCuSのみが沈殿（ZnSやFeSは沈殿しない）。' },
          { text: 'ZnS（白色沈殿）', ok: false, why: '×：ZnSは酸性下では沈殿せず、塩基性(Step 4)で沈殿する。' },
          { text: 'FeS（黒色沈殿）', ok: false, why: '×：FeSも酸性下では沈殿しない。' }
        ]
      },
      {
        prompt: 'Step 3：煮沸・HNO₃酸化後に過剰の NH₃水を加えたとき、沈殿する組合せは？',
        choices: [
          { text: 'Fe(OH)₃（赤褐色）と Al(OH)₃（白色）', ok: true, why: '○：Fe³⁺とAl³⁺は過剰NH₃水でも錯イオンを作らず沈殿。一方Zn²⁺は[Zn(NH₃)₄]²⁺となってろ液へ残る。' },
          { text: 'Zn(OH)₂（白色）と Fe(OH)₃（赤褐色）', ok: false, why: '×：Zn²⁺は過剰NH₃水で錯イオンを作って溶ける。' },
          { text: 'Al(OH)₃（白色）のみ', ok: false, why: '×：Fe³⁺も水酸化物として沈殿する。' }
        ]
      },
      {
        prompt: 'Step 4：ろ液③（[Zn(NH₃)₄]²⁺ + Ca²⁺）から Zn²⁺ だけを白色沈殿として分離する試薬は？',
        choices: [
          { text: 'H₂S を通じる → ZnS↓（白色）', ok: true, why: '○：塩基性なのでS²⁻濃度が高く、ZnS(白)が沈殿する。残るCa²⁺はNa₂CO₃(または(NH₄)₂CO₃)でCaCO₃(白)として検出。' },
          { text: 'HCl を加える → ZnCl₂↓（白色）', ok: false, why: '×：ZnCl₂は水に非常に溶けやすい。' },
          { text: 'NaOH を加える → Zn(OH)₂↓（白色）', ok: false, why: '×：過剰NaOHでは両性水酸化物のZn(OH)₂は溶けてしまう。' }
        ]
      }
    ],
    summary: '金属系統分離の核心：「酸性＋H₂S＝CuSのみ」「塩基性＋過剰NH₃＝Znは溶けFe・Alは沈殿」「Fe(OH)₃とAl(OH)₃は過剰NaOHでAlだけ溶かす」。'
  },
  {
    id: 'fc_aromatic_sep',
    flowId: 'flow_aromatic_sep',
    domain: 'organic',
    theme: 'o_separation',
    level: 2,
    title: '芳香族4種の分液分離',
    refTab: 'organic',
    steps: [
      {
        prompt: 'Step 1：4種混合エーテル溶液に最初に HCl(aq) を加えて振り混ぜると、水層に移る成分は？',
        choices: [
          { text: 'アニリン（アニリン塩酸塩 C₆H₅NH₃⁺Cl⁻ として抽出）', ok: true, why: '○：4種の中で唯一の塩基であるため、HClと中和してイオン性の塩になり水層へ移る。' },
          { text: '安息香酸（安息香酸ナトリウムとして抽出）', ok: false, why: '×：安息香酸は酸なので塩酸とは反応しない。' },
          { text: 'ニトロベンゼン（中性塩として抽出）', ok: false, why: '×：ニトロベンゼンは中性で酸とも塩基とも反応せず最後までエーテル層に残る。' }
        ]
      },
      {
        prompt: 'Step 2：残ったエーテル層に NaHCO₃(aq) を加えると、水層に移る成分は？',
        choices: [
          { text: '安息香酸（C₆H₅COONa として抽出）', ok: true, why: '○：酸の強さは「カルボン酸 ＞ 炭酸 ＞ フェノール」。よって炭酸水素ナトリウムと反応するのは安息香酸のみ。' },
          { text: 'フェノール（ナトリウムフェノキシドとして抽出）', ok: false, why: '×：フェノールは炭酸より弱酸なのでNaHCO₃では抽出できない。' },
          { text: 'ニトロベンゼン', ok: false, why: '×：中性なので水層へ移らない。' }
        ]
      },
      {
        prompt: 'Step 3：さらに残ったエーテル層に NaOH(aq) を加えると、水層に移る成分は？',
        choices: [
          { text: 'フェノール（C₆H₅ONa として抽出、エーテル層にはニトロベンゼンが残る）', ok: true, why: '○：フェノールは強塩基NaOHとは中和して塩になり水層へ移る。水層にCO₂を通じるとフェノールが遊離する。' },
          { text: 'ニトロベンゼン（水層へ移る）', ok: false, why: '×：ニトロベンゼンは中性なので最後までエーテル層に残る。' },
          { text: 'アニリン（水層へ移る）', ok: false, why: '×：アニリンはStep 1で分離済み。' }
        ]
      }
    ],
    summary: '芳香族の分液分離は「HCl(塩基) → NaHCO₃(強めの酸＝カルボン酸) → NaOH(弱酸＝フェノール) → 残り(中性)」の順番が絶対です。'
  }
];
