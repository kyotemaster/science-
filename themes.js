// ChemMaster v3 - Theme & Domain Definitions
window.CHEM_DOMAINS = [
  {
    id: 'theory',
    name: '理論化学（知識・定性）',
    badge: '理論',
    color: '#38bdf8',
    themes: [
      { id: 't_crystal', name: '結晶格子・化学結合', desc: '単位格子・配位数・結合の強さ・結晶の性質' },
      { id: 't_state_colloid', name: '気体・溶液・コロイド', desc: '理想気体/実在気体・溶解度・コロイドの性質' },
      { id: 't_eq_rate', name: '反応速度・化学平衡', desc: '触媒の働き・ルシャトリエの原理・電離平衡' },
      { id: 't_acid_ox', name: '酸と塩基・酸化還元', desc: '強弱の分類・指示薬の変色・酸化剤と還元剤' },
      { id: 't_battery', name: '電池・電気分解', desc: 'ダニエル/鉛蓄/燃料電池・電気分解の極板変化' }
    ]
  },
  {
    id: 'inorganic',
    name: '無機化学',
    badge: '無機',
    color: '#34d399',
    themes: [
      { id: 'i_gas', name: '気体の製法・捕集・乾燥', desc: '発生反応・水上/上方/下方置換・乾燥剤の適否' },
      { id: 'i_industry', name: '工業的製法', desc: 'ハーバーボッシュ・オストワルト・接触法・ソルベー法等' },
      { id: 'i_nonmetal', name: '非金属元素', desc: '14〜17族・H・O・N・Sの単体と化合物の性質' },
      { id: 'i_typical_metal', name: '典型金属・両性元素', desc: '1族・2族・Al/Zn/Sn/Pb・炎色反応と炭酸塩' },
      { id: 'i_transition', name: '遷移元素・錯イオン', desc: 'Fe/Cu/Ag/Cr/Mnの酸化数・色・錯イオン形状' },
      { id: 'i_separation', name: '金属イオン系統分離', desc: '沈殿の色・溶解性・H2S/NH3/NaOHによる分離' }
    ]
  },
  {
    id: 'organic',
    name: '有機化学',
    badge: '有機',
    color: '#c084fc',
    themes: [
      { id: 'o_aliphatic', name: '脂肪族・官能基・油脂', desc: 'アルカン〜アルキン・酸化還元・ヨードホルム・銀鏡' },
      { id: 'o_aromatic', name: '芳香族化合物', desc: 'ベンゼン・フェノール・アニリン・カルボン酸・クメン法' },
      { id: 'o_separation', name: '芳香族の分液分離', desc: 'NaHCO3/NaOH/HClを用いたエーテル層・水層の分離' },
      { id: 'o_structure', name: '異性体・構造決定', desc: '不飽和度・立体異性体・官能基の条件反射' }
    ]
  },
  {
    id: 'polymer',
    name: '高分子化合物',
    badge: '高分子',
    color: '#fb923c',
    themes: [
      { id: 'p_sugar_amino', name: '糖類・アミノ酸・核酸', desc: '単糖/二糖/多糖・還元性・等電点・ペプチド結合' },
      { id: 'p_synthetic', name: '合成高分子・繊維・樹脂', desc: '付加/縮合重合・ナイロン/PET・熱硬化性樹脂・ゴム' }
    ]
  }
];

window.CHEM_LEVELS = {
  1: { label: 'Lv.1 基礎', desc: '教科書太字・共通テスト土台', color: '#34d399' },
  2: { label: 'Lv.2 標準', desc: '条件分岐・国公立/共通テスト応用', color: '#38bdf8' },
  3: { label: 'Lv.3 発展', desc: '難関二次・例外/反応根拠まで網羅', color: '#f472b6' }
};
