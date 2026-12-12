// ChemMaster v3 - 有機化学（脂肪族・芳香族・分液分離・構造決定）
window.CHEM_QUESTIONS = window.CHEM_QUESTIONS || [];
window.CHEM_QUESTIONS.push(
  // ===== o_aliphatic =====
  {
    id: 'or_ali_1', domain: 'organic', theme: 'o_aliphatic', level: 1, type: 'choice4',
    prompt: 'ヨードホルム反応（I₂ + NaOH(aq)を加えて温めると黄色沈殿CHI₃が生じる）を示す構造の組合せはどれか。',
    choices: [
      { text: 'CH₃-CO-R または CH₃-CH(OH)-R（アセチル基・メチル基隣接2級アルコール型）', ok: true, why: '○：R=Hも可。CH₃CHO、エタノール、アセトン、2-プロパノールなどが陽性。' },
      { text: 'H-CO-R または R-CHO（アルデヒド基をもつすべての化合物）', ok: false, why: '×：これは銀鏡反応・フェーリング反応の条件。ホルムアルデヒド(HCHO)はヨードホルム反応陰性。' },
      { text: 'CH₃-COO-R（酢酸エステル全般）', ok: false, why: '×：酢酸エステル自体は陰性（ただし酢酸エチル等は加水分解でエタノールを生じ陽性になる場合があるが、基本構造条件はCH₃-CO-R/CH₃-CH(OH)-R）。' },
      { text: '-COOH をもつカルボン酸全般', ok: false, why: '×：酢酸(CH₃COOH)などカルボン酸はヨードホルム反応を示さない。' }
    ],
    core: 'ヨードホルム反応：CH₃-CO-R と CH₃-CH(OH)-R（エタノール・アセトアルデヒド・アセトン・2-プロパノール等）で黄色沈殿 CHI₃。',
    swatch: { color: '#fde047', label: 'CHI₃ 黄色沈殿(特異臭)' }
  },
  {
    id: 'or_ali_2', domain: 'organic', theme: 'o_aliphatic', level: 2, type: 'flashcard',
    prompt: 'エタノールに濃硫酸を加えて約160〜170℃で加熱すると、分子間脱水が起こってジエチルエーテルが生じる。',
    oxAnswer: false,
    flipFront: 'エタノール＋濃硫酸の反応温度による生成物の違い',
    flipBack: '130〜140℃：分子間脱水 → ジエチルエーテル ／ 160〜170℃：分子内脱水 → エチレン',
    core: '✕：160〜170℃は「分子内脱水（エチレン生成）」。ジエチルエーテルは130〜140℃の低温側で生じる。',
    detail: '高温ほどエントロピー増大（分子数が増える脱水＝エチレン生成）が有利になるため、高温＝分子内脱水と覚える。'
  },
  {
    id: 'or_ali_3', domain: 'organic', theme: 'o_aliphatic', level: 2, type: 'multi',
    prompt: '銀鏡反応（アンモニア性硝酸銀水溶液で銀が析出）に対して陽性を示す物質をすべて選べ。',
    choices: [
      { text: 'アセトアルデヒド (CH₃CHO)', ok: true, why: '○：アルデヒド基(-CHO)をもつため還元性を示し陽性。' },
      { text: 'ギ酸 (HCOOH)', ok: true, why: '○：カルボン酸だが構造中にアルデヒド基(-CHO)を含むため陽性（酢酸は陰性）。' },
      { text: 'ギ酸メチル (HCOOCH₃)', ok: true, why: '○：ギ酸エステルも同様に -CHO 部分構造をもつため還元性を示し陽性。' },
      { text: 'アセトン (CH₃COCH₃)', ok: false, why: '×：ケトンは酸化されにくいため銀鏡反応・フェーリング反応ともに陰性。' },
      { text: '酢酸 (CH₃COOH)', ok: false, why: '×：-CHO をもたず還元性がないため陰性。' }
    ],
    core: '銀鏡反応の隠れ陽性：「ギ酸(HCOOH)」と「ギ酸エステル(HCOOR)」は-CHOを持つため陽性！'
  },

  // ===== o_aromatic =====
  {
    id: 'or_aro_1', domain: 'organic', theme: 'o_aromatic', level: 1, type: 'choice4',
    prompt: 'フェノール(C₆H₅OH)の検出および反応として正しいものはどれか。',
    choices: [
      { text: '塩化鉄(III)水溶液を加えると青紫色〜赤紫色に呈色し、臭素水を加えると白色沈殿を生じる', ok: true, why: '○：FeCl₃呈色と2,4,6-トリブロモフェノール(白色沈殿)はフェノール類の定番検出。' },
      { text: '炭酸水素ナトリウム(NaHCO₃)水溶液と反応して二酸化炭素(CO₂)を発生する', ok: false, why: '×：フェノールは炭酸(H₂CO₃)より弱い酸なので、NaHCO₃とは反応しない。' },
      { text: 'アンモニア性硝酸銀水溶液を加えると銀鏡反応を示す', ok: false, why: '×：フェノールに還元性(-CHO)はなく銀鏡反応は陰性。' },
      { text: 'さらし粉水溶液を加えると赤紫色に呈色する', ok: false, why: '×：さらし粉で赤紫色に呈色するのは「アニリン(C₆H₅NH₂)」の検出反応。' }
    ],
    core: 'フェノール：FeCl₃で呈色・Br₂水で2,4,6-トリブロモフェノール(白↓)。NaHCO₃には溶けない！',
    diagramId: 'diag_benzene_o_m_p',
    swatch: { color: '#7e22ce', label: 'FeCl₃ 青紫〜赤紫色' }
  },
  {
    id: 'or_aro_2', domain: 'organic', theme: 'o_aromatic', level: 2, type: 'choice4',
    prompt: 'サリチル酸に「無水酢酸」を反応させたときの生成物と、サリチル酸に「メタノール（濃硫酸触媒）」を反応させたときの生成物の組合せはどれか。',
    choices: [
      { text: '無水酢酸 → アセチルサリチル酸（解熱鎮痛剤） ／ メタノール → サリチル酸メチル（消炎鎮痛剤）', ok: true, why: '○：無水酢酸とはフェノール性-OHが反応してアセチルサリチル酸、メタノールとは-COOHが反応してサリチル酸メチルになる。' },
      { text: '無水酢酸 → サリチル酸メチル ／ メタノール → アセチルサリチル酸', ok: false, why: '×：生成物が逆。' },
      { text: 'どちらもフェノール性-OHが残るため、両生成物ともFeCl₃で呈色する', ok: false, why: '×：アセチルサリチル酸は-OHがエステル化されるためFeCl₃で呈色しない（サリチル酸メチルは-OHが残るため呈色する）。' },
      { text: 'どちらもNaHCO₃と反応してCO₂を発生する', ok: false, why: '×：サリチル酸メチルは-COOHがエステル化されて消えるためNaHCO₃とは反応しない。' }
    ],
    core: 'サリチル酸誘導体：アセチルサリチル酸(-COOH残る→NaHCO₃○, FeCl₃×) ／ サリチル酸メチル(-OH残る→NaHCO₃×, FeCl₃○)。',
    diagramId: 'diag_salicylic',
    refTab: 'organic'
  },

  // ===== o_separation =====
  {
    id: 'or_sep_1', domain: 'organic', theme: 'o_separation', level: 2, type: 'choice4',
    prompt: 'アニリン・フェノール・安息香酸・ニトロベンゼンが溶けたジエチルエーテル溶液に、最初に加えるべき試薬と水層に移る成分の組合せはどれか。',
    choices: [
      { text: '塩酸(HCl)を加える → 水層にアニリン塩酸塩(C₆H₅NH₃⁺Cl⁻)が移る', ok: true, why: '○：4成分で唯一の塩基であるアニリンを塩酸で塩にして水層へ抽出する（なお、NaHCO₃やNaOHの順に抜く方法もあるがHClが最定番）。' },
      { text: 'NaOH(aq)を加える → 水層にフェノールとアニリンの両方が移る', ok: false, why: '×：NaOHでは安息香酸とフェノールの両方が同時に水層へ移って分離できず、アニリンは塩基なので反応しない。' },
      { text: 'NaHCO₃(aq)を加える → 水層にフェノールが移る', ok: false, why: '×：NaHCO₃で水層に移るのは安息香酸（カルボン酸）。フェノールは炭酸より弱酸なのでエーテル層に残る。' },
      { text: '水だけを加える → 上層に水層、下層にエーテル層が分かれる', ok: false, why: '×：ジエチルエーテルの密度は約0.71 g/cm³で水より軽いため、エーテル層が「上層」、水層が「下層」になる。' }
    ],
    core: '分液分離：上層＝エーテル(d≈0.71)、下層＝水(d≈1.0)。酸抽出順は必ず「NaHCO₃(安息香酸) → NaOH(フェノール)」！',
    diagramId: 'diag_separatory',
    refTab: 'organic'
  },

  // ===== o_structure =====
  {
    id: 'or_str_1', domain: 'organic', theme: 'o_structure', level: 2, type: 'flashcard',
    prompt: '分子式 C₄H₈O₂ で表されるエステルのうち、加水分解して得られるカルボン酸が「銀鏡反応を示す」構造は2種類存在する。',
    oxAnswer: true,
    flipFront: 'C₄H₈O₂ のエステルのうち加水分解後のカルボン酸が銀鏡反応を示す構造',
    flipBack: 'ギ酸プロピル(HCOOCH₂CH₂CH₃) と ギ酸イソプロピル(HCOOCH(CH₃)₂) の2種',
    core: '○：銀鏡反応を示すカルボン酸＝ギ酸(HCOOH)。残りのC₃H₇基にはn-プロピルとイソプロピルの2異性体がある。',
    detail: 'C₄H₈O₂ のエステル自体は全部で4種（ギ酸エステル2種＋酢酸エチル＋プロピオン酸メチル）。'
  },
  {
    id: 'or_str_2', domain: 'organic', theme: 'o_structure', level: 3, type: 'choice4',
    prompt: 'エステル A を濃NaOH水溶液と加熱（けん化）したところ、水に溶けやすい塩と気体（または蒸留で得られる揮発性成分）のみが得られ、その塩を酸性にしてもカルボン酸は析出しなかったが、アルコールBを酸化すると銀鏡反応陽性・ヨードホルム反応陽性の物質Cが生じた。Bとして正しいものはどれか。',
    choices: [
      { text: 'エタノール (CH₃CH₂OH)', ok: true, why: '○：酸化して銀鏡反応（アルデヒド）かつヨードホルム反応（CH₃-CO-）を示すCは「アセトアルデヒド(CH₃CHO)」のみ！よってBはエタノール。' },
      { text: 'メタノール (CH₃OH)', ok: false, why: '×：酸化して生じるホルムアルデヒド(HCHO)は銀鏡反応陽性だが、ヨードホルム反応は陰性。' },
      { text: '2-プロパノール (CH₃CH(OH)CH₃)', ok: false, why: '×：酸化して生じるアセトンはヨードホルム反応陽性だが、銀鏡反応は陰性。' },
      { text: '1-プロパノール (CH₃CH₂CH₂OH)', ok: false, why: '×：酸化して生じるプロパナールは銀鏡反応陽性だが、CH₃-CO-を持たないためヨードホルム反応陰性。' }
    ],
    core: '構造決定の最強条件反射：「銀鏡反応 ○ かつ ヨードホルム反応 ○」のアルデヒド/ケトンは「アセトアルデヒド(CH₃CHO)」ただ1つ！'
  }
);
