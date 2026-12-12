// ChemMaster v3 - 理論化学（知識・定性のみ / 計算問題ゼロ）
window.CHEM_QUESTIONS = window.CHEM_QUESTIONS || [];
window.CHEM_QUESTIONS.push(
  // ===== t_crystal =====
  {
    id: 'th_crys_1', domain: 'theory', theme: 't_crystal', level: 1, type: 'flashcard',
    prompt: '面心立方格子の配位数（1つの原子に接する最近接原子数）は12である。',
    oxAnswer: true,
    flipFront: '面心立方格子の配位数と代表金属',
    flipBack: '配位数：12（代表：Cu, Ag, Au, Al）',
    core: '○：面心立方格子と六方最密構造は配位数12（最密充填）、体心立方格子は配位数8。',
    detail: '体心立方格子(Na, K, Feなど)は配位数8・充填率68%。面心立方格子と六方最密構造(Mg, Zn)は配位数12・充填率74%で等しい。'
  },
  {
    id: 'th_crys_2', domain: 'theory', theme: 't_crystal', level: 2, type: 'choice4',
    prompt: '塩化ナトリウム(NaCl)型結晶において、1つのNa⁺のすぐ周りに接しているCl⁻の数（配位数）と、同種イオン間の特徴の組合せとして正しいものはどれか。',
    choices: [
      { text: '配位数 6 ／ 同じ面内でCl⁻同士は互いに接していない', ok: true, why: '○：NaCl型は上下・左右・前後の6配位。陽イオンと陰イオンが接し、同種イオン同士は離れているのが安定。' },
      { text: '配位数 8 ／ 同じ面内でCl⁻同士が接している', ok: false, why: '×：配位数8は塩化セシウム(CsCl)型結晶の特徴。' },
      { text: '配位数 4 ／ 共有結合性で方向性がある', ok: false, why: '×：配位数4は閃亜鉛鉱(ZnS)型やダイヤモンド型の特徴。' },
      { text: '配位数 12 ／ 最密充填構造をとる', ok: false, why: '×：配位数12は金属結晶の面心立方格子・六方最密構造。' }
    ],
    core: 'NaCl型は配位数6（上下左右前後）。CsCl型は配位数8、ZnS型は配位数4。'
  },
  {
    id: 'th_crys_3', domain: 'theory', theme: 't_crystal', level: 2, type: 'flashcard',
    prompt: '氷が水よりも密度が小さい（水に浮く）のは、水素結合により正四面体構造の隙間が多い結晶をつくるためである。',
    oxAnswer: true,
    flipFront: '氷の密度が液体の水より小さい理由',
    flipBack: '1つの水分子が4つの水素結合を作り、隙間の多い正四面体構造をとるため。',
    core: '○：水分子は最大4本の水素結合でスカスカの立体構造をとるため、融解して水素結合が一部切れると隙間が埋まり密度が増す（4℃で最大）。',
    detail: '分子結晶の多くは固体の方が液体より密度が大きいが、水は水素結合の方向性ゆえに例外となる。'
  },
  {
    id: 'th_crys_4', domain: 'theory', theme: 't_crystal', level: 3, type: 'multi',
    prompt: '結晶の種類と性質の組合せとして正しいものをすべて選べ。',
    choices: [
      { text: '共有結合結晶（SiO₂, SiC）は融点が非常に高く、電気をほとんど通さない', ok: true, why: '○：すべての原子が共有結合で網目状に結びつくため高融点（黒鉛のみ例外で電気伝導性あり）。' },
      { text: 'イオン結晶は硬いが、外力を加えると同種イオンが反発してへき開しやすい', ok: true, why: '○：1層ずれると＋同士・－同士が向かい合い反発して割れる（もろい）。' },
      { text: '分子結晶（I₂, ナフタレン）は分子間力で結合しており、昇華性をもつものが多い', ok: true, why: '○：弱い分子間力（ファンデルワールス力）なので低融点で昇華しやすい。' },
      { text: '金属結晶は展性・延性をもち、温度が上がるほど電気伝導性が高くなる', ok: false, why: '×：金属は温度が上がると陽イオンの熱振動が激しくなり自由電子の移動が妨げられ、電気伝導性は低下する。' },
      { text: '黒鉛は共有結合結晶であるため、どの方向にも電気を通さない', ok: false, why: '×：黒鉛は層内の余った価電子が移動できるため、層に平行な方向には電気をよく通す。' }
    ],
    core: '金属の温度上昇＝電気伝導性「低下」、黒鉛＝共有結合結晶だが層方向に電気伝導性「あり」が頻出ひっかけ。'
  },

  // ===== t_state_colloid =====
  {
    id: 'th_col_1', domain: 'theory', theme: 't_state_colloid', level: 1, type: 'choice4',
    prompt: '水酸化鉄(III) Fe(OH)₃ コロイド（正に帯電した疎水コロイド）を最も効果的に沈殿（凝析）させる電解質はどれか。',
    choices: [
      { text: 'Na₃PO₄（リン酸ナトリウム）', ok: true, why: '○：正コロイドの凝析には「価数の大きい陰イオン」ほど有効。PO₄³⁻(3価)が最も少ない量で凝析させる。' },
      { text: 'AlCl₃（塩化アルミニウム）', ok: false, why: '×：Al³⁺は3価の陽イオンだが、Fe(OH)₃は正コロイドなので凝析を支配するのは陰イオン(Cl⁻は1価)。' },
      { text: 'Na₂SO₄（硫酸ナトリウム）', ok: false, why: '×：SO₄²⁻は2価の陰イオンであり、3価のPO₄³⁻より多くの物質量が必要になる。' },
      { text: 'NaCl（塩化ナトリウム）', ok: false, why: '×：Cl⁻は1価の陰イオンなので凝析力が最も弱い。' }
    ],
    core: '疎水コロイドの凝析＝「反対符号のイオンの価数が大きいほど」少量で済む（シュルツ・ハーディーの法則）。',
    swatch: { color: '#9a3412', label: 'Fe(OH)₃ 赤褐色コロイド' }
  },
  {
    id: 'th_col_2', domain: 'theory', theme: 't_state_colloid', level: 2, type: 'flashcard',
    prompt: '親水コロイドに多量の電解質を加えて沈殿させる現象を「凝析」という。',
    oxAnswer: false,
    flipFront: '「凝析」と「塩析」の違い',
    flipBack: '凝析＝疎水コロイド＋少量の電解質 ／ 塩析＝親水コロイド＋多量の電解質',
    core: '✕：正しくは「塩析」。親水コロイドは水和水を奪うため多量の電解質が必要。',
    detail: '豆腐のにがり(MgCl₂)による凝固や、セッケン水にNaClを加えて析出させる操作が塩析の代表例。'
  },
  {
    id: 'th_col_3', domain: 'theory', theme: 't_state_colloid', level: 2, type: 'choice4',
    prompt: '実在気体が理想気体から最もずれにくい（理想気体に近い振る舞いをする）条件の組合せはどれか。',
    choices: [
      { text: '高温・低圧、かつ分子量が小さく極性のない気体（He, H₂など）', ok: true, why: '○：分子間力の影響を小さくするには高温・無極性、分子自身の体積を無視するには低圧が有利。' },
      { text: '低温・高圧、かつ分子間力の大きい気体（NH₃, CO₂など）', ok: false, why: '×：低温・高圧・極性分子は分子間力と分子体積の影響が最大になり、理想気体から大きくずれる。' },
      { text: '高温・高圧、かつ分子量の大きい気体', ok: false, why: '×：高圧では分子自身の体積が無視できなくなり、Z > 1 へずれやすい。' },
      { text: '低温・低圧、かつ水素結合をもつ気体', ok: false, why: '×：低温で分子の熱運動が弱まると分子間力の影響が強く現れる。' }
    ],
    core: '実在気体が理想気体に近づく条件は「高温・低圧」＋「無極性・小分子量（He, H₂）」。'
  },

  // ===== t_eq_rate =====
  {
    id: 'th_eq_1', domain: 'theory', theme: 't_eq_rate', level: 1, type: 'flashcard',
    prompt: '化学平衡に達している反応に正触媒を加えると、正反応の速度定数のみが大きくなり、平衡は右へ移動する。',
    oxAnswer: false,
    flipFront: '触媒が正反応・逆反応の速度と平衡に与える影響',
    flipBack: '正・逆両方の活性化エネルギーを同じだけ下げ、平衡状態（収率）は変えずに到達時間を早める。',
    core: '✕：触媒は正反応・逆反応の速度を「同じ割合」で大きくするため、平衡は移動しない。',
    detail: 'ハーバー・ボッシュ法でも、Fe₃O₄触媒はNH₃の「平衡収率」を増やすのではなく、「平衡に達するまでの時間」を短縮する役割。'
  },
  {
    id: 'th_eq_2', domain: 'theory', theme: 't_eq_rate', level: 2, type: 'choice4',
    prompt: 'N₂(気) + 3H₂(気) ⇄ 2NH₃(気)（発熱反応）の平衡状態において、体積一定の容器にアルゴン(Ar)を加えると平衡はどうなるか。',
    choices: [
      { text: '移動しない（各気体の分圧が変わらないため）', ok: true, why: '○：体積一定ではN₂, H₂, NH₃の分圧・モル濃度が変化しないため平衡は動かない。' },
      { text: '右（NH₃生成側）へ移動する（全圧が上がるため）', ok: false, why: '×：全圧が上がっても関与する気体の分圧が変わらなければ移動しない。' },
      { text: '左（逆反応側）へ移動する（希釈されるため）', ok: false, why: '×：左へ移動するのは「全圧一定のまま」Arを加えて体積が膨張した時。' },
      { text: '反応速度が0になり平衡が停止する', ok: false, why: '×：不活性気体は反応速度式や平衡定数に影響しない。' }
    ],
    core: '不活性気体(Ar等)添加：「体積一定」なら平衡移動なし、「全圧一定」なら体積増で分圧減＝分子数が増える側へ移動。'
  },

  // ===== t_acid_ox =====
  {
    id: 'th_ox_1', domain: 'theory', theme: 't_acid_ox', level: 1, type: 'choice4',
    prompt: '二酸化硫黄(SO₂)と硫化水素(H₂S)を混合したときに起こる反応と、それぞれの働きの組合せとして正しいものはどれか。',
    choices: [
      { text: 'SO₂が酸化剤、H₂Sが還元剤として働き、黄色の単体硫黄(S)が析出する', ok: true, why: '○：SO₂(+4)が0へ還元され、H₂S(-2)が0へ酸化される（SO₂ + 2H₂S → 3S↓ + 2H₂O）。' },
      { text: 'SO₂が還元剤、H₂Sが酸化剤として働き、硫酸(H₂SO₄)が生じる', ok: false, why: '×：H₂S(-2)は最低酸化数のため還元剤にしかなれない。' },
      { text: '中和反応のみが起こり、硫化水素ナトリウムが生じる', ok: false, why: '×：どちらも酸性物質であり中和ではなく酸化還元反応が起きる。' },
      { text: '反応はまったく起こらない', ok: false, why: '×：常温でも湿った状態では速やかに反応してS(黄)が析出する。' }
    ],
    core: 'SO₂は通常還元剤だが、より強い還元剤H₂Sに対しては酸化剤として働き、単体S（黄色）が析出する。',
    swatch: { color: '#fde047', label: 'S 黄色単体析出' }
  },
  {
    id: 'th_ox_2', domain: 'theory', theme: 't_acid_ox', level: 2, type: 'flashcard',
    prompt: '硫酸酸性の過マンガン酸カリウム(KMnO₄)水溶液の反応では、赤紫色が無色（淡桃色）に変化する。',
    oxAnswer: true,
    flipFront: '酸性KMnO₄(aq)の酸化還元での色変化と半反応',
    flipBack: 'MnO₄⁻（赤紫色, +7）→ Mn²⁺（ほぼ無色, +2）',
    core: '○：強酸性のときMnO₄⁻(+7)はMn²⁺(+2)まで還元され、赤紫色が消える（自己指示薬になる）。',
    detail: '中性・塩基性条件では黒褐色沈殿 MnO₂(+4) で止まるため、滴定では必ず希硫酸酸性にする。塩酸はCl⁻が酸化されるため不可。',
    swatch: { color: '#a855f7', label: 'MnO₄⁻ 赤紫 → 無色' }
  },

  // ===== t_battery =====
  {
    id: 'th_bat_1', domain: 'theory', theme: 't_battery', level: 1, type: 'choice4',
    prompt: '鉛蓄電池の放電時における正極・負極の質量変化と電解液の濃度の変化として正しいものはどれか。',
    choices: [
      { text: '正極・負極ともに質量が増加し、希硫酸の濃度は減少する', ok: true, why: '○：負極Pb→PbSO₄、正極PbO₂→PbSO₄となり両極ともSO₄²⁻を取り込んで質量増。H₂SO₄は消費され水が生じるため濃度減。' },
      { text: '負極は質量が減少し、正極は質量が増加する', ok: false, why: '×：これはダニエル電池の特徴。鉛蓄電池は両極とも不溶性のPbSO₄に覆われる。' },
      { text: '正極・負極ともに質量が減少し、希硫酸の濃度は増加する', ok: false, why: '×：逆。充電時には両極のPbSO₄が元に戻るため質量が減少する。' },
      { text: '負極は質量が増加し、正極は質量が減少する', ok: false, why: '×：PbO₂(M=239)→PbSO₄(M=303)なので正極もSO₂分(+64)だけ質量が増加する。' }
    ],
    core: '鉛蓄電池（放電）：負極Pb(+32g/mol増)も正極PbO₂(+64g/mol増)も「両方重くなる」＋電解液は薄まる。',
    diagramId: 'diag_lead_battery',
    refTab: 'battery'
  },
  {
    id: 'th_bat_2', domain: 'theory', theme: 't_battery', level: 2, type: 'flashcard',
    prompt: 'ダニエル電池の放電中、素焼き板（または塩橋）を通して硫酸イオン(SO₄²⁻)は正極側から負極側へ移動する。',
    oxAnswer: true,
    flipFront: 'ダニエル電池の素焼き板を通るイオンの移動方向',
    flipBack: 'SO₄²⁻(陰イオン) → 負極側へ ／ Zn²⁺(陽イオン) → 正極側へ',
    core: '○：負極でZn²⁺が増えて正電荷過剰になるのを打ち消すため、陰イオン(SO₄²⁻)は負極側へ移動する。',
    detail: '「陰イオンは負極(陽極ではない)へ移動」と覚えるのではなく、電気的中性を保つ向きで判断すると絶対に間違えない。',
    diagramId: 'diag_daniell',
    refTab: 'battery'
  }

  ,{
    id: 'th_per_1', domain: 'theory', theme: 't_crystal', level: 1, type: 'choice4',
    prompt: '周期表における周期的性質（同周期・同族での傾向）として正しいものはどれか。',
    choices: [
      { text: '同周期では右へ行くほど原子半径は小さくなり、電気陰性度は大きくなる（18族除く）', ok: true, why: '○：原子番号が増えると核電荷が大きくなり電子殻が引き締められるため原子半径は小さく、電気陰性度は大きくなる。' },
      { text: '同周期では右へ行くほど原子半径が大きくなり、第1イオン化エネルギーは小さくなる', ok: false, why: '×：逆。同周期で右へ行くほど原子半径は小さく、第1イオン化エネルギーは大きくなる傾向がある。' },
      { text: '電気陰性度が最大の元素はヘリウム(He)である', ok: false, why: '×：18族は共有電子対を引き寄せる力がほぼなく定義しない。電気陰性度最大はフッ素(F)。' },
      { text: '同族では下へ行くほど第1イオン化エネルギーが大きくなる', ok: false, why: '×：下へ行くほど電子殻が増えて最外殻電子が核から離れるため、イオン化エネルギーは小さくなる。' }
    ],
    core: '周期表の鉄則：電気陰性度最大＝F、第1イオン化エネルギー最大＝He(18族)、原子半径最大＝左下(アルカリ金属)。',
    diagramId: 'diag_periodic_trends',
    refTab: 'periodic'
  },
  {
    id: 'th_per_2', domain: 'theory', theme: 't_crystal', level: 2, type: 'flashcard',
    prompt: '同じ電子配置をもつイオン（例：O²⁻, F⁻, Na⁺, Mg²⁺）では、原子番号が大きいほどイオン半径が小さくなる。',
    oxAnswer: true,
    flipFront: '等電子配置イオン（O²⁻, F⁻, Na⁺, Mg²⁺）のイオン半径の大小',
    flipBack: 'O²⁻ ＞ F⁻ ＞ Na⁺ ＞ Mg²⁺（核の正電荷が大きいほど外側の電子を強く引きつけるため）',
    core: '○：電子数が同じ(10個)なら、陽子数(原子番号)が多いほど電子雲を強く引き寄せるため半径が小さくなる。',
    detail: '同元素で比べるときは「陰イオン ＞ 中性原子 ＞ 陽イオン」の順（電子増で反発増、電子減で殻減少）。',
    diagramId: 'diag_periodic_trends',
    refTab: 'periodic'
  },
  {
    id: 'th_per_3', domain: 'theory', theme: 't_crystal', level: 3, type: 'choice4',
    prompt: '第2周期の元素（Li〜Ne）において、第1イオン化エネルギーの大小関係で「隣り合う元素同士で逆転が起こるペア」の組合せはどれか。',
    choices: [
      { text: 'Be ＞ B および N ＞ O', ok: true, why: '○：Be(2s²閉殻)＞B(2p¹)、N(2p³半閉殻)＞O(2p⁴で電子対反発)のため、右隣よりわずかに大きくなる。' },
      { text: 'Li ＞ Be および C ＞ N', ok: false, why: '×：これらは通常の右上がり傾向通り Be ＞ Li、N ＞ C となる。' },
      { text: 'B ＞ C および F ＞ Ne', ok: false, why: '×：C ＞ B、Ne ＞ F であり逆転は起きない。' },
      { text: 'O ＞ F および C ＞ N', ok: false, why: '×：F ＞ O、N ＞ C であり逆転は起きない。' }
    ],
    core: '第2周期イオン化エネルギーの例外逆転：「Be ＞ B」と「N ＞ O」（2族＞13族、15族＞16族）。'
  }
);
