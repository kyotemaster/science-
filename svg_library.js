// ChemMaster v3 - Shared High-Precision SVG Library (Clean Top-Down / 2-Column Tree Layouts)
window.SVG_LIBRARY = (function () {
  const DEFS = `
    <defs>
      <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7"/>
      </marker>
      <marker id="arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
      </marker>
      <marker id="arr-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
      </marker>
      <marker id="arr-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48"/>
      </marker>
      <marker id="arr-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
  `;

  function nodeBox(x, y, w, h, title, sub, state, colorSwatch) {
    let fill = '#f8fafc', stroke = '#64748b', titleColor = '#0f172a', subColor = '#475569', strokeW = '2';
    let displayTitle = title, displaySub = sub;
    if (state === 'active') {
      fill = '#dbeafe'; stroke = '#0284c7'; strokeW = '3';
      displayTitle = '？'; displaySub = 'ここを選択'; titleColor = '#0369a1'; subColor = '#0284c7';
    } else if (state === 'masked') {
      fill = '#f1f5f9'; stroke = '#cbd5e1';
      displayTitle = '？'; displaySub = ''; titleColor = '#94a3b8';
    } else if (state === 'done') {
      fill = '#d1fae5'; stroke = '#059669'; strokeW = '2.4';
      titleColor = '#064e3b'; subColor = '#047857';
    }
    const swatch = (colorSwatch && state !== 'active' && state !== 'masked')
      ? `<circle cx="${x + 15}" cy="${y + h / 2}" r="7" fill="${colorSwatch}" stroke="#334155" stroke-width="1.3"/>`
      : '';
    const tx = swatch ? x + w / 2 + 7 : x + w / 2;
    const ty = displaySub ? y + h / 2 - 5 : y + h / 2 + 5;
    return `
      <g>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}"/>
        ${swatch}
        <text x="${tx}" y="${ty}" text-anchor="middle" fill="${titleColor}" font-size="15" font-weight="800" font-family="system-ui, sans-serif">${displayTitle}</text>
        ${displaySub ? `<text x="${tx}" y="${y + h / 2 + 16}" text-anchor="middle" fill="${subColor}" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">${displaySub}</text>` : ''}
      </g>
    `;
  }

  function edgeLabel(x, y, text, activeOrMasked) {
    let txt = text, bg = '#ffffff', stroke = '#64748b', fg = '#0f172a';
    if (activeOrMasked === 'active') {
      txt = '？'; bg = '#dbeafe'; stroke = '#0284c7'; fg = '#0369a1';
    } else if (activeOrMasked === 'masked') {
      txt = '？'; bg = '#f1f5f9'; stroke = '#cbd5e1'; fg = '#94a3b8';
    }
    const w = Math.max(64, txt.length * 11 + 18);
    return `
      <g>
        <rect x="${x - w / 2}" y="${y - 13}" width="${w}" height="26" rx="6" fill="${bg}" stroke="${stroke}" stroke-width="1.5"/>
        <text x="${x}" y="${y + 4.5}" text-anchor="middle" fill="${fg}" font-size="12" font-weight="800" font-family="system-ui, sans-serif">${txt}</text>
      </g>
    `;
  }

  function benzene(cx, cy, r, strokeColor) {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const ang = (Math.PI / 180) * (60 * i - 90);
      pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`);
    }
    return `
      <polygon points="${pts.join(' ')}" fill="#ffffff" stroke="${strokeColor || '#7c3aed'}" stroke-width="2.4"/>
      <circle cx="${cx}" cy="${cy}" r="${(r * 0.54).toFixed(1)}" fill="none" stroke="${strokeColor || '#7c3aed'}" stroke-width="1.6" stroke-dasharray="3.5,2.5"/>
    `;
  }

  function stepState(slotIdx, currentStep, revealed, completed) {
    if (revealed) return 'done';
    if (completed && completed.includes(slotIdx)) return 'done';
    if (slotIdx === currentStep) return 'active';
    if (slotIdx > currentStep) return 'masked';
    return 'done';
  }

  const FLOW_RENDERERS = {
    // Clean Top-Down Flow: Haber-Bosch
    flow_haber(step, revealed, completed) {
      const s0 = stepState(0, step, revealed, completed);
      const s1 = stepState(1, step, revealed, completed);
      const s2 = stepState(2, step, revealed, completed);
      const s3 = stepState(3, step, revealed, completed);
      return `
        <svg viewBox="0 0 420 390" class="w-full h-auto" role="img" aria-label="ハーバー・ボッシュ法のフロー図">
          ${DEFS}
          <text x="12" y="24" fill="#0369a1" font-size="15.5" font-weight="800">ハーバー・ボッシュ法（N₂ + 3H₂ ⇄ 2NH₃）</text>
          ${nodeBox(35, 42, 230, 52, '原料：N₂ + 3H₂', '混合ガス', 'normal')}
          <line x1="150" y1="94" x2="150" y2="122" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          ${nodeBox(35, 126, 230, 52, '高圧圧縮機', '200〜300気圧に加圧', s0)}
          <line x1="150" y1="178" x2="150" y2="206" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          ${nodeBox(35, 210, 230, 54, '反応塔：Fe₃O₄ 主体触媒', '400〜500℃で合成', s1)}
          <line x1="150" y1="264" x2="150" y2="292" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          ${nodeBox(35, 296, 230, 54, '冷却器で NH₃ 液化分離', '製品：液体 NH₃ を回収', s2, '#38bdf8')}
          <!-- Clean Right-side Recycle Loop -->
          <path d="M 265 323 L 340 323 L 340 152 L 270 152" fill="none" stroke="#6366f1" stroke-width="2.4" stroke-dasharray="5,4" marker-end="url(#arr-blue)"/>
          ${edgeLabel(340, 238, s3 === 'done' ? '未反応N₂・H₂循環' : '循環回収', s3)}
          <text x="12" y="376" fill="#334155" font-size="12" font-weight="700">● 発熱＆分子数減(4→2)→高圧有利。速度確保のため400〜500℃。</text>
        </svg>
      `;
    },

    // Clean Top-Down Flow: Ostwald
    flow_ostwald(step, revealed, completed) {
      const s0 = stepState(0, step, revealed, completed);
      const s1 = stepState(1, step, revealed, completed);
      const s2 = stepState(2, step, revealed, completed);
      const s3 = stepState(3, step, revealed, completed);
      return `
        <svg viewBox="0 0 420 405" class="w-full h-auto" role="img" aria-label="オストワルト法のフロー図">
          ${DEFS}
          <text x="12" y="24" fill="#047857" font-size="15.5" font-weight="800">オストワルト法（NH₃ → HNO₃ 合成）</text>
          ${nodeBox(30, 42, 225, 50, '原料：NH₃ + O₂', 'アンモニアの酸化', 'normal')}
          <line x1="142" y1="92" x2="142" y2="132" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          ${edgeLabel(220, 112, s0 === 'done' ? 'Pt-Rh触媒 / 800℃' : '触媒・温度', s0)}
          ${nodeBox(30, 136, 225, 50, 'NO（無色・水に難溶）', '一酸化窒素', s1, '#e2e8f0')}
          <line x1="142" y1="186" x2="142" y2="226" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          ${edgeLabel(215, 206, '+ O₂（常温酸化）', 'normal')}
          ${nodeBox(30, 230, 225, 50, 'NO₂（赤褐色）', '二酸化窒素', s2, '#b45309')}
          <line x1="142" y1="280" x2="142" y2="320" stroke="#059669" stroke-width="2.4" marker-end="url(#arr-emerald)"/>
          ${edgeLabel(215, 300, '+ 温水（H₂O）', 'normal')}
          ${nodeBox(30, 324, 225, 52, 'HNO₃（硝酸）', '3NO₂+H₂O→2HNO₃+NO', 'done')}
          <!-- Clean Right-side NO Recycle Loop -->
          <path d="M 255 350 L 352 350 L 352 255 L 260 255" fill="none" stroke="#d97706" stroke-width="2.4" stroke-dasharray="5,4" marker-end="url(#arr-amber)"/>
          ${edgeLabel(342, 302, s3 === 'done' ? '副生NO循環' : '副生循環', s3)}
          <text x="12" y="396" fill="#334155" font-size="12" font-weight="700">● 総括式：NH₃ + 2O₂ → HNO₃ + H₂O（副生NOを酸化へ戻す）</text>
        </svg>
      `;
    },

    // Clean Top-Down Flow: Contact Process
    flow_contact(step, revealed, completed) {
      const s0 = stepState(0, step, revealed, completed);
      const s1 = stepState(1, step, revealed, completed);
      const s2 = stepState(2, step, revealed, completed);
      const s3 = stepState(3, step, revealed, completed);
      return `
        <svg viewBox="0 0 420 405" class="w-full h-auto" role="img" aria-label="接触法のフロー図">
          ${DEFS}
          <text x="12" y="24" fill="#b45309" font-size="15.5" font-weight="800">接触法（濃硫酸 H₂SO₄ の製法）</text>
          ${nodeBox(30, 42, 230, 50, 'S または FeS₂', '空気中で燃焼 (+O₂)', 'normal', '#fde047')}
          <line x1="145" y1="92" x2="145" y2="124" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          ${nodeBox(30, 128, 230, 50, 'SO₂（刺激臭）', '二酸化硫黄', s0)}
          <line x1="145" y1="178" x2="145" y2="218" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          ${edgeLabel(228, 198, s1 === 'done' ? 'V₂O₅触媒 / 450℃' : '触媒・温度', s1)}
          ${nodeBox(30, 222, 230, 48, 'SO₃（三酸化硫黄）', '酸化完了', 'normal')}
          <line x1="145" y1="270" x2="145" y2="310" stroke="#d97706" stroke-width="2.4" marker-end="url(#arr-amber)"/>
          ${edgeLabel(228, 290, s2 === 'done' ? '濃H₂SO₄に吸収' : '何に吸収？', s2)}
          ${nodeBox(30, 314, 175, 52, '発煙硫酸', 'H₂SO₄・nSO₃', s3)}
          <line x1="205" y1="340" x2="258" y2="340" stroke="#059669" stroke-width="2.4" marker-end="url(#arr-emerald)"/>
          ${nodeBox(262, 314, 145, 52, '濃硫酸 (98%)', '希硫酸で希釈', 'done')}
          <text x="12" y="390" fill="#334155" font-size="12" font-weight="700">● SO₃を水へ直接溶かすと発熱で霧(ミスト)化→濃硫酸に吸収</text>
        </svg>
      `;
    },

    // Clean 2-Column Flow: Solvay Process
    flow_solvay(step, revealed, completed) {
      const s0 = stepState(0, step, revealed, completed);
      const s1 = stepState(1, step, revealed, completed);
      const s2 = stepState(2, step, revealed, completed);
      const s3 = stepState(3, step, revealed, completed);
      return `
        <svg viewBox="0 0 420 390" class="w-full h-auto" role="img" aria-label="アンモニアソーダ法（ソルベー法）のフロー図">
          ${DEFS}
          <text x="12" y="24" fill="#6d28d9" font-size="15.5" font-weight="800">アンモニアソーダ法（ソルベー法）</text>
          ${nodeBox(12, 46, 125, 54, '飽和 NaCl(aq)', '食塩水', 'normal')}
          <line x1="137" y1="73" x2="225" y2="73" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          ${edgeLabel(181, 48, s0 === 'done' ? '①NH₃→②CO₂' : '吹込み順', s0)}
          ${nodeBox(230, 46, 165, 54, 'NaHCO₃ ↓ (白)', '溶解度小で沈殿', s1, '#ffffff')}

          <!-- Right column: Precipitate -> Product -->
          <line x1="312" y1="100" x2="312" y2="146" stroke="#059669" stroke-width="2.4" marker-end="url(#arr-emerald)"/>
          ${edgeLabel(356, 123, '加熱分解', 'normal')}
          ${nodeBox(230, 150, 165, 54, 'Na₂CO₃（製品）', '+ H₂O + CO₂↑', 'done')}

          <!-- Left column: Filtrate NH4Cl + Ca(OH)2 -> CaCl2 + NH3 -->
          <line x1="230" y1="86" x2="140" y2="152" stroke="#475569" stroke-width="2" marker-end="url(#arr-slate)"/>
          ${nodeBox(12, 150, 145, 54, 'ろ液：NH₄Cl', 'NH₃回収対象', 'normal')}
          <line x1="84" y1="204" x2="84" y2="246" stroke="#d97706" stroke-width="2.4" marker-end="url(#arr-amber)"/>
          ${nodeBox(12, 250, 165, 56, 'CaCO₃ → Ca(OH)₂', '石灰石を熱分解+水', s2)}
          <line x1="177" y1="278" x2="225" y2="278" stroke="#d97706" stroke-width="2.4" marker-end="url(#arr-amber)"/>
          ${nodeBox(230, 250, 165, 56, 'CaCl₂（副産物）', '+ 2NH₃↑ 回収', s3)}

          <path d="M 395 278 L 410 278 L 410 34 L 181 34" fill="none" stroke="#6366f1" stroke-width="2.2" stroke-dasharray="5,4" marker-end="url(#arr-blue)"/>
          <text x="12" y="340" fill="#334155" font-size="12" font-weight="700">● NH₃・CO₂は循環再利用（総括：2NaCl+CaCO₃→Na₂CO₃+CaCl₂）</text>
          <text x="12" y="362" fill="#334155" font-size="12" font-weight="700">● 先にNH₃で塩基性にしてからCO₂を溶かすのが鉄則</text>
        </svg>
      `;
    },

    flow_ion_exchange(step, revealed, completed) {
      const s0 = stepState(0, step, revealed, completed);
      const s1 = stepState(1, step, revealed, completed);
      const s2 = stepState(2, step, revealed, completed);
      return `
        <svg viewBox="0 0 420 330" class="w-full h-auto" role="img" aria-label="イオン交換膜法の電解槽図">
          ${DEFS}
          <text x="10" y="22" fill="#0369a1" font-size="15.5" font-weight="800">イオン交換膜法（電解槽模式図）</text>
          <line x1="85" y1="62" x2="85" y2="40" stroke="#475569" stroke-width="2.4"/>
          <line x1="335" y1="62" x2="335" y2="40" stroke="#475569" stroke-width="2.4"/>
          <line x1="85" y1="40" x2="180" y2="40" stroke="#475569" stroke-width="2.4"/>
          <line x1="240" y1="40" x2="335" y2="40" stroke="#475569" stroke-width="2.4"/>
          <rect x="180" y="27" width="60" height="26" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="210" y="45" text-anchor="middle" fill="#92400e" font-size="12.5" font-weight="800">直流電源</text>
          <text x="150" y="34" fill="#e11d48" font-size="13.5" font-weight="800">＋</text>
          <text x="262" y="34" fill="#0284c7" font-size="13.5" font-weight="800">－</text>

          <rect x="14" y="64" width="392" height="192" rx="10" fill="#ffffff" stroke="#475569" stroke-width="2.2"/>
          <rect x="16" y="102" width="178" height="152" fill="#dbeafe" opacity="0.55"/>
          <rect x="226" y="102" width="178" height="152" fill="#d1fae5" opacity="0.55"/>

          <rect x="194" y="64" width="32" height="192" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2.2" stroke-dasharray="5,3"/>
          <text x="210" y="135" text-anchor="middle" fill="#312e81" font-size="12" font-weight="800">${s1 === 'done' ? '陽ｲｵﾝ' : '？'}</text>
          <text x="210" y="152" text-anchor="middle" fill="#312e81" font-size="12" font-weight="800">${s1 === 'done' ? '交換膜' : '膜'}</text>
          <line x1="166" y1="180" x2="254" y2="180" stroke="#d97706" stroke-width="3" marker-end="url(#arr-amber)"/>
          <text x="210" y="200" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">Na⁺ →</text>

          <rect x="72" y="62" width="26" height="114" rx="4" fill="#334155" stroke="#0f172a"/>
          <text x="85" y="90" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">C</text>
          <circle cx="58" cy="115" r="4.5" fill="#84cc16"/><circle cx="62" cy="96" r="5.5" fill="#84cc16"/>
          <text x="38" y="96" fill="#4d7c0f" font-size="13" font-weight="800">${s0 === 'done' ? 'Cl₂↑' : '？↑'}</text>
          <text x="104" y="218" text-anchor="middle" fill="#be123c" font-size="12" font-weight="800">${s0 === 'done' ? '2Cl⁻→Cl₂+2e⁻' : '陽極反応：？'}</text>
          <text x="104" y="238" text-anchor="middle" fill="#334155" font-size="11.5" font-weight="700">入口:飽和NaCl</text>

          <rect x="322" y="62" width="26" height="114" rx="4" fill="#64748b" stroke="#0f172a"/>
          <text x="335" y="90" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">Fe</text>
          <circle cx="360" cy="115" r="4.5" fill="#94a3b8"/><circle cx="356" cy="96" r="5.5" fill="#94a3b8"/>
          <text x="378" y="96" fill="#0f172a" font-size="13" font-weight="800">${s2 === 'done' ? 'H₂↑' : '？↑'}</text>
          <text x="315" y="218" text-anchor="middle" fill="#065f46" font-size="11.5" font-weight="800">${s2 === 'done' ? '2H₂O+2e⁻→H₂+2OH⁻' : '陰極反応：？'}</text>
          <text x="315" y="238" text-anchor="middle" fill="#047857" font-size="12" font-weight="800">${s2 === 'done' ? '高純度 NaOH(aq)' : '生成物：？'}</text>

          <text x="12" y="284" fill="#334155" font-size="12" font-weight="700">● Na⁺のみ通し OH⁻ の逆流(ClO⁻生成)を防止</text>
          <text x="12" y="305" fill="#334155" font-size="12" font-weight="700">● 陽極＝炭素(C)、陰極＝安価な鉄(Fe)</text>
        </svg>
      `;
    },

    flow_blast_furnace(step, revealed, completed) {
      const s0 = stepState(0, step, revealed, completed);
      const s1 = stepState(1, step, revealed, completed);
      const s2 = stepState(2, step, revealed, completed);
      return `
        <svg viewBox="0 0 420 350" class="w-full h-auto" role="img" aria-label="溶鉱炉（鉄の製錬）のフロー図">
          ${DEFS}
          <text x="12" y="24" fill="#c2410c" font-size="15.5" font-weight="800">溶鉱炉による鉄の製錬（段階還元）</text>
          ${nodeBox(15, 44, 185, 52, 'Fe₂O₃・C・CaCO₃', '上部から原料投入', 'normal')}
          <line x1="200" y1="70" x2="235" y2="70" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          ${nodeBox(240, 44, 165, 52, 'Fe₃O₄ (約400℃)', 'COで第1還元', s0)}
          <line x1="322" y1="96" x2="322" y2="132" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          ${nodeBox(240, 136, 165, 54, 'FeO (約700℃)', '1000℃以上で銑鉄Fe', s1)}
          ${nodeBox(15, 136, 195, 54, '還元剤 CO の生成', 'C+O₂→CO₂ / CO₂+C→2CO', 'normal')}
          <line x1="322" y1="190" x2="322" y2="230" stroke="#059669" stroke-width="2.4" marker-end="url(#arr-emerald)"/>
          ${nodeBox(240, 234, 165, 54, '転炉 (O₂吹込み)', 'Cを減らし「鋼」へ', 'done')}
          ${nodeBox(15, 234, 205, 54, 'スラグ除去 (CaSiO₃)', 'CaO + SiO₂ → CaSiO₃', s2)}
          <text x="12" y="322" fill="#334155" font-size="12" font-weight="700">● 実際の還元主役は固体Cではなく気体のCO</text>
        </svg>
      `;
    },

    // Clean Vertical Top-to-Bottom Cascade: Cumene Process (with Benzene Rings!)
    flow_cumene(step, revealed, completed) {
      const s0 = stepState(0, step, revealed, completed);
      const s1 = stepState(1, step, revealed, completed);
      const s2 = stepState(2, step, revealed, completed);
      return `
        <svg viewBox="0 0 420 430" class="w-full h-auto" role="img" aria-label="クメン法の構造式フロー図">
          ${DEFS}
          <text x="12" y="24" fill="#6d28d9" font-size="15.5" font-weight="800">クメン法（ベンゼン環構造式フロー）</text>

          <!-- Step 0: Benzene + Propene -->
          <rect x="20" y="38" width="380" height="70" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>
          ${benzene(66, 73, 24, '#7c3aed')}
          <text x="115" y="77" fill="#0f172a" font-size="14" font-weight="800">ベンゼン ＋ CH₃-CH=CH₂ (プロペン)</text>

          <line x1="210" y1="108" x2="210" y2="146" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          ${edgeLabel(292, 127, 'H⁺（酸触媒）', 'normal')}

          <!-- Step 1: Cumene -->
          ${s0 === 'done' ? `
            <rect x="20" y="150" width="380" height="72" rx="10" fill="#d1fae5" stroke="#059669" stroke-width="2.2"/>
            ${benzene(66, 188, 22, '#059669')}
            <line x1="66" y1="166" x2="66" y2="155" stroke="#0f172a" stroke-width="2"/>
            <text x="108" y="176" fill="#047857" font-size="13" font-weight="800">-CH(CH₃)₂</text>
            <text x="235" y="192" fill="#064e3b" font-size="15" font-weight="800">クメン (イソプロピルベンゼン)</text>
          ` : nodeBox(20, 150, 380, 68, '生成物①', '', s0)}

          <line x1="210" y1="222" x2="210" y2="260" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          ${edgeLabel(292, 241, '+ O₂（空気酸化）', 'normal')}

          <!-- Step 2: Cumene Hydroperoxide -->
          ${s1 === 'done' ? `
            <rect x="20" y="264" width="380" height="72" rx="10" fill="#d1fae5" stroke="#059669" stroke-width="2.2"/>
            ${benzene(66, 302, 22, '#059669')}
            <line x1="66" y1="280" x2="66" y2="269" stroke="#0f172a" stroke-width="2"/>
            <text x="108" y="290" fill="#b45309" font-size="12.5" font-weight="800">-C(CH₃)₂-O-O-H</text>
            <text x="255" y="306" fill="#064e3b" font-size="14.5" font-weight="800">クメンヒドロペルオキシド</text>
          ` : nodeBox(20, 264, 380, 68, '中間体②（過酸化物）', '', s1)}

          <line x1="210" y1="336" x2="210" y2="374" stroke="#059669" stroke-width="2.4" marker-end="url(#arr-emerald)"/>
          ${edgeLabel(292, 355, '希H₂SO₄（酸分解）', 'normal')}

          <!-- Step 3: Phenol + Acetone -->
          ${s2 === 'done' ? `
            <rect x="20" y="378" width="205" height="46" rx="9" fill="#d1fae5" stroke="#059669" stroke-width="2.2"/>
            ${benzene(48, 401, 16, '#059669')}
            <text x="135" y="406" text-anchor="middle" fill="#064e3b" font-size="13.5" font-weight="800">-OH（フェノール）</text>
            <rect x="235" y="378" width="165" height="46" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="317" y="406" text-anchor="middle" fill="#92400e" font-size="13.5" font-weight="800">＋ アセトン</text>
          ` : nodeBox(20, 378, 380, 46, '最終生成物 2種', '', s2)}
        </svg>
      `;
    },

    // Clean 2-Column Tree: Left = Precipitate (↓), Right = Filtrate continuing down
    flow_metal_sep(step, revealed, completed) {
      const s0 = stepState(0, step, revealed, completed);
      const s1 = stepState(1, step, revealed, completed);
      const s2 = stepState(2, step, revealed, completed);
      const s3 = stepState(3, step, revealed, completed);
      return `
        <svg viewBox="0 0 420 420" class="w-full h-auto" role="img" aria-label="金属イオン系統分離フロー図">
          ${DEFS}
          <text x="12" y="22" fill="#047857" font-size="15.5" font-weight="800">金属イオンの系統分離（左＝沈殿 / 右＝ろ液）</text>

          ${nodeBox(190, 38, 215, 48, '混合水溶液', 'Ag⁺, Cu²⁺, Fe³⁺, Al³⁺, Zn²⁺', 'normal')}
          <!-- Step 1: +HCl -->
          <line x1="297" y1="86" x2="297" y2="128" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          <line x1="297" y1="106" x2="180" y2="106" stroke="#475569" stroke-width="2" marker-end="url(#arr-slate)"/>
          ${edgeLabel(297, 106, '① + HCl(aq)', 'normal')}
          ${nodeBox(12, 82, 162, 48, 'AgCl ↓ (白)', '過剰NH₃水に溶解', s0, '#ffffff')}

          <!-- Step 2: 酸性+H2S -->
          ${nodeBox(190, 132, 215, 46, 'ろ液①', 'Cu²⁺, Fe³⁺, Al³⁺, Zn²⁺', 'normal')}
          <line x1="297" y1="178" x2="297" y2="220" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          <line x1="297" y1="198" x2="180" y2="198" stroke="#475569" stroke-width="2" marker-end="url(#arr-slate)"/>
          ${edgeLabel(297, 198, '② 酸性 + H₂S', 'normal')}
          ${nodeBox(12, 174, 162, 48, 'CuS ↓ (黒)', '酸に不溶', s1, '#1e293b')}

          <!-- Step 3: 煮沸+HNO3+過剰NH3 -->
          ${nodeBox(190, 224, 215, 46, 'ろ液②', 'Fe³⁺, Al³⁺, Zn²⁺', 'normal')}
          <line x1="297" y1="270" x2="297" y2="314" stroke="#059669" stroke-width="2.4" marker-end="url(#arr-emerald)"/>
          <line x1="297" y1="292" x2="180" y2="292" stroke="#475569" stroke-width="2" marker-end="url(#arr-slate)"/>
          ${edgeLabel(297, 292, '③ 煮沸+HNO₃+過剰NH₃', 'normal')}
          ${nodeBox(12, 266, 162, 52, 'Fe(OH)₃↓ / Al(OH)₃↓', '赤褐↓ / 白↓(過剰NaOH可溶)', s2, '#9a3412')}

          ${nodeBox(190, 318, 215, 52, '[Zn(NH₃)₄]²⁺ (ろ液③)', '+H₂S → ZnS↓(白)', s3, '#ffffff')}
          <text x="12" y="398" fill="#334155" font-size="12" font-weight="700">● 煮沸(H₂S追出)＋HNO₃(Fe²⁺→Fe³⁺酸化)の後に過剰NH₃水</text>
        </svg>
      `;
    },

    // Clean 2-Column Tree: Left = Ether Layer (↓), Right = Extracted Aqueous Layer (→)
    flow_aromatic_sep(step, revealed, completed) {
      const s0 = stepState(0, step, revealed, completed);
      const s1 = stepState(1, step, revealed, completed);
      const s2 = stepState(2, step, revealed, completed);
      return `
        <svg viewBox="0 0 420 420" class="w-full h-auto" role="img" aria-label="芳香族の分液分離フロー図">
          ${DEFS}
          <text x="12" y="22" fill="#6d28d9" font-size="15.5" font-weight="800">芳香族4種の分液分離（左＝エーテル層 / 右＝水層）</text>

          ${nodeBox(12, 38, 175, 48, '4種混合エーテル層', 'アニリン/安息香酸/ﾌｪﾉｰﾙ/ﾆﾄﾛ', 'normal')}
          <!-- Step 1: +HCl -->
          <line x1="100" y1="86" x2="100" y2="128" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          <line x1="100" y1="106" x2="215" y2="106" stroke="#059669" stroke-width="2.2" marker-end="url(#arr-emerald)"/>
          ${edgeLabel(100, 106, '① + HCl(aq)', 'normal')}
          ${s0 === 'done' ? `
            <rect x="220" y="80" width="188" height="54" rx="9" fill="#d1fae5" stroke="#059669" stroke-width="2.2"/>
            ${benzene(246, 107, 16, '#059669')}
            <text x="334" y="102" text-anchor="middle" fill="#064e3b" font-size="12.5" font-weight="800">-NH₃⁺Cl⁻ (水層①)</text>
            <text x="334" y="122" text-anchor="middle" fill="#047857" font-size="11.5" font-weight="700">アニリン塩酸塩</text>
          ` : nodeBox(220, 80, 188, 52, '水層①', '', s0)}

          <!-- Step 2: +NaHCO3 -->
          ${nodeBox(12, 132, 175, 46, 'エーテル層①', '安息香酸・ﾌｪﾉｰﾙ・ﾆﾄﾛ', 'normal')}
          <line x1="100" y1="178" x2="100" y2="220" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          <line x1="100" y1="198" x2="215" y2="198" stroke="#059669" stroke-width="2.2" marker-end="url(#arr-emerald)"/>
          ${edgeLabel(100, 198, '② + NaHCO₃(aq)', 'normal')}
          ${s1 === 'done' ? `
            <rect x="220" y="172" width="188" height="54" rx="9" fill="#d1fae5" stroke="#059669" stroke-width="2.2"/>
            ${benzene(246, 199, 16, '#059669')}
            <text x="334" y="194" text-anchor="middle" fill="#064e3b" font-size="12.5" font-weight="800">-COO⁻Na⁺ (水層②)</text>
            <text x="334" y="214" text-anchor="middle" fill="#047857" font-size="11.5" font-weight="700">安息香酸Na</text>
          ` : nodeBox(220, 172, 188, 52, '水層②', '', s1)}

          <!-- Step 3: +NaOH -->
          ${nodeBox(12, 224, 175, 46, 'エーテル層②', 'フェノール・ニトロベンゼン', 'normal')}
          <line x1="100" y1="270" x2="100" y2="314" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          <line x1="100" y1="292" x2="215" y2="292" stroke="#059669" stroke-width="2.2" marker-end="url(#arr-emerald)"/>
          ${edgeLabel(100, 292, '③ + NaOH(aq)', 'normal')}
          ${s2 === 'done' ? `
            <rect x="220" y="266" width="188" height="54" rx="9" fill="#d1fae5" stroke="#059669" stroke-width="2.2"/>
            ${benzene(246, 293, 16, '#059669')}
            <text x="334" y="288" text-anchor="middle" fill="#064e3b" font-size="12.5" font-weight="800">-O⁻Na⁺ (水層③)</text>
            <text x="334" y="308" text-anchor="middle" fill="#047857" font-size="11.5" font-weight="700">フェノキシド</text>
          ` : nodeBox(220, 266, 188, 52, '水層③', '', s2)}

          <rect x="12" y="318" width="175" height="52" rx="9" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
          ${benzene(38, 344, 15, '#475569')}
          <text x="116" y="339" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">-NO₂ (残エーテル)</text>
          <text x="116" y="358" text-anchor="middle" fill="#475569" font-size="11" font-weight="700">ニトロベンゼン(中性)</text>

          <text x="12" y="396" fill="#334155" font-size="12" font-weight="700">● 酸の強さ：HCl ＞ カルボン酸 ＞ 炭酸 ＞ フェノール</text>
        </svg>
      `;
    }
  };

  const CONCEPT_RENDERERS = {
    diag_periodic_trends(masked) {
      return `
        <svg viewBox="0 0 420 275" class="w-full h-auto" role="img" aria-label="周期表と周期的性質のまとめ図">
          ${DEFS}
          <text x="10" y="22" fill="#0369a1" font-size="15.5" font-weight="800">周期表と周期的性質のトレンド</text>
          <rect x="16" y="42" width="44" height="32" rx="4" fill="#dbeafe" stroke="#0284c7" stroke-width="1.5"/>
          <text x="38" y="63" text-anchor="middle" fill="#0f172a" font-size="12.5" font-weight="800">H</text>
          <rect x="356" y="42" width="44" height="32" rx="4" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
          <text x="378" y="63" text-anchor="middle" fill="#5b21b6" font-size="12.5" font-weight="800">He</text>

          <rect x="16" y="78" width="44" height="32" rx="4" fill="#fee2e2" stroke="#e11d48" stroke-width="1.5"/>
          <text x="38" y="99" text-anchor="middle" fill="#9f1239" font-size="12" font-weight="800">Li</text>
          <rect x="64" y="78" width="44" height="32" rx="4" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
          <text x="86" y="99" text-anchor="middle" fill="#9a3412" font-size="12" font-weight="800">Be</text>
          <rect x="160" y="78" width="44" height="32" rx="4" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.5"/>
          <text x="182" y="99" text-anchor="middle" fill="#713f12" font-size="12" font-weight="800">C</text>
          <rect x="208" y="78" width="44" height="32" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
          <text x="230" y="99" text-anchor="middle" fill="#14532d" font-size="12" font-weight="800">N</text>
          <rect x="256" y="78" width="44" height="32" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
          <text x="278" y="99" text-anchor="middle" fill="#14532d" font-size="12" font-weight="800">O</text>
          <rect x="304" y="78" width="48" height="32" rx="4" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
          <text x="328" y="99" text-anchor="middle" fill="#713f12" font-size="12.5" font-weight="800">F</text>
          <rect x="356" y="78" width="44" height="32" rx="4" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
          <text x="378" y="99" text-anchor="middle" fill="#5b21b6" font-size="12" font-weight="800">Ne</text>

          <rect x="16" y="114" width="44" height="32" rx="4" fill="#fee2e2" stroke="#e11d48" stroke-width="1.5"/>
          <text x="38" y="135" text-anchor="middle" fill="#9f1239" font-size="12" font-weight="800">Na</text>
          <rect x="64" y="114" width="44" height="32" rx="4" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
          <text x="86" y="135" text-anchor="middle" fill="#9a3412" font-size="12" font-weight="800">Mg</text>
          <rect x="112" y="114" width="44" height="32" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
          <text x="134" y="135" text-anchor="middle" fill="#0369a1" font-size="12" font-weight="800">Al</text>
          <rect x="160" y="114" width="44" height="32" rx="4" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.5"/>
          <text x="182" y="135" text-anchor="middle" fill="#713f12" font-size="12" font-weight="800">Si</text>
          <rect x="208" y="114" width="44" height="32" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
          <text x="230" y="135" text-anchor="middle" fill="#14532d" font-size="12" font-weight="800">P</text>
          <rect x="256" y="114" width="44" height="32" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
          <text x="278" y="135" text-anchor="middle" fill="#14532d" font-size="12" font-weight="800">S</text>
          <rect x="304" y="114" width="48" height="32" rx="4" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
          <text x="328" y="135" text-anchor="middle" fill="#713f12" font-size="12" font-weight="800">Cl</text>
          <rect x="356" y="114" width="44" height="32" rx="4" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
          <text x="378" y="135" text-anchor="middle" fill="#5b21b6" font-size="12" font-weight="800">Ar</text>

          <line x1="70" y1="168" x2="345" y2="168" stroke="#e11d48" stroke-width="2.6" marker-end="url(#arr-rose)"/>
          <text x="208" y="186" text-anchor="middle" fill="#be123c" font-size="12.5" font-weight="800">
            ${masked ? '？(右へ行くほど増大する量)' : '電気陰性度(F最大)・第1イオン化エネルギー(18族最大) 増大 →'}
          </text>

          <line x1="345" y1="205" x2="70" y2="205" stroke="#0284c7" stroke-width="2.6" marker-end="url(#arr-blue)"/>
          <text x="208" y="224" text-anchor="middle" fill="#0369a1" font-size="12.5" font-weight="800">
            ${masked ? '？(左下へ行くほど増大する量)' : '← 原子半径・金属性・陽イオンへのなりやすさ 増大 (左下大)'}
          </text>

          <text x="14" y="254" fill="#334155" font-size="12" font-weight="700">● 18族(貴ガス)は電子親和力・電気陰性度を考えないのが基本</text>
        </svg>
      `;
    },

    diag_flame_colors(masked) {
      const items = [
        { sym: 'Li', color: '#ef4444', label: '赤色', text: '#991b1b' },
        { sym: 'Na', color: '#facc15', label: '黄色', text: '#854d0e' },
        { sym: 'K', color: '#a855f7', label: '赤紫色', text: '#6b21a8' },
        { sym: 'Cu', color: '#10b981', label: '青緑色', text: '#065f46' },
        { sym: 'Ca', color: '#f97316', label: '橙赤色', text: '#9a3412' },
        { sym: 'Sr', color: '#dc2626', label: '紅色', text: '#7f1d1d' },
        { sym: 'Ba', color: '#84cc16', label: '黄緑色', text: '#3f6212' }
      ];
      const cards = items.map((it, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const x = 12 + col * 100;
        const y = 40 + row * 94;
        return `
          <rect x="${x}" y="${y}" width="92" height="82" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
          <path d="M ${x + 46} ${y + 12} C ${x + 58} ${y + 26}, ${x + 56} ${y + 42}, ${x + 46} ${y + 44} C ${x + 36} ${y + 42}, ${x + 34} ${y + 26}, ${x + 46} ${y + 12} Z" fill="${masked ? '#cbd5e1' : it.color}" stroke="#334155" stroke-width="1.2"/>
          <text x="${x + 46}" y="${y + 60}" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800">${it.sym}</text>
          <text x="${x + 46}" y="${y + 75}" text-anchor="middle" fill="${masked ? '#64748b' : it.text}" font-size="12" font-weight="800">${masked ? '？色' : it.label}</text>
        `;
      }).join('');
      return `
        <svg viewBox="0 0 420 265" class="w-full h-auto" role="img" aria-label="炎色反応の色見本">
          <text x="10" y="24" fill="#c2410c" font-size="15.5" font-weight="800">炎色反応 7元素の色見本</text>
          ${cards}
          <text x="14" y="246" fill="#334155" font-size="12" font-weight="700">● ゴロ：リアカー(Li赤)なき(Na黄)K(紫)村、動力(Cu緑)借りる(Ca橙)と…</text>
        </svg>
      `;
    },

    diag_lead_battery(masked) {
      return `
        <svg viewBox="0 0 420 285" class="w-full h-auto" role="img" aria-label="鉛蓄電池の模式図">
          ${DEFS}
          <text x="10" y="22" fill="#b45309" font-size="15.5" font-weight="800">鉛蓄電池（放電時の電極とイオン）</text>
          <line x1="100" y1="78" x2="100" y2="48" stroke="#475569" stroke-width="2.4"/>
          <line x1="320" y1="78" x2="320" y2="48" stroke="#475569" stroke-width="2.4"/>
          <line x1="100" y1="48" x2="182" y2="48" stroke="#475569" stroke-width="2.4"/>
          <line x1="238" y1="48" x2="320" y2="48" stroke="#475569" stroke-width="2.4"/>
          <circle cx="210" cy="48" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="210" y="53" text-anchor="middle" fill="#92400e" font-size="12.5" font-weight="800">電球</text>
          <path d="M 122 38 L 166 38" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          <text x="144" y="31" text-anchor="middle" fill="#0369a1" font-size="12.5" font-weight="800">${masked ? 'e⁻？' : 'e⁻ →'}</text>

          <rect x="20" y="85" width="380" height="145" rx="10" fill="#ffffff" stroke="#475569" stroke-width="2.2"/>
          <rect x="22" y="115" width="376" height="113" fill="#dbeafe" opacity="0.55"/>
          <text x="210" y="136" text-anchor="middle" fill="#0369a1" font-size="13" font-weight="800">電解液：希硫酸 H₂SO₄(aq)</text>

          <rect x="82" y="75" width="36" height="125" rx="4" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
          <text x="100" y="102" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">Pb</text>
          <text x="100" y="218" text-anchor="middle" fill="#0369a1" font-size="12.5" font-weight="800">負極(－)</text>

          <rect x="302" y="75" width="36" height="125" rx="4" fill="#78350f" stroke="#451a03" stroke-width="2"/>
          <text x="320" y="102" text-anchor="middle" fill="#fef3c7" font-size="12.5" font-weight="800">PbO₂</text>
          <text x="320" y="218" text-anchor="middle" fill="#be123c" font-size="12.5" font-weight="800">正極(＋)</text>

          <line x1="186" y1="168" x2="128" y2="168" stroke="#e11d48" stroke-width="2.2" marker-end="url(#arr-rose)"/>
          <line x1="234" y1="168" x2="292" y2="168" stroke="#e11d48" stroke-width="2.2" marker-end="url(#arr-rose)"/>
          <text x="210" y="172" text-anchor="middle" fill="#be123c" font-size="12.5" font-weight="800">SO₄²⁻</text>

          <text x="210" y="254" text-anchor="middle" fill="#064e3b" font-size="12.5" font-weight="800">
            ${masked ? '？(放電時の両極の生成物と質量変化)' : '両極とも PbSO₄(白色) で覆われ、両極とも質量増加！'}
          </text>
          <text x="210" y="274" text-anchor="middle" fill="#334155" font-size="12" font-weight="700">
            ${masked ? '' : 'H₂SO₄が消費され H₂O が生じるため、希硫酸の濃度は減少'}
          </text>
        </svg>
      `;
    },

    diag_daniell(masked) {
      return `
        <svg viewBox="0 0 420 275" class="w-full h-auto" role="img" aria-label="ダニエル電池の模式図">
          ${DEFS}
          <text x="10" y="22" fill="#0369a1" font-size="15.5" font-weight="800">ダニエル電池（(-)Zn|ZnSO₄||CuSO₄|Cu(+)）</text>
          <line x1="88" y1="75" x2="88" y2="48" stroke="#475569" stroke-width="2.2"/>
          <line x1="332" y1="75" x2="332" y2="48" stroke="#475569" stroke-width="2.2"/>
          <line x1="88" y1="48" x2="332" y2="48" stroke="#475569" stroke-width="2.2"/>
          <path d="M 145 38 L 275 38" stroke="#0284c7" stroke-width="2.6" marker-end="url(#arr-blue)"/>
          <text x="210" y="31" text-anchor="middle" fill="#0369a1" font-size="12.5" font-weight="800">${masked ? '？(電子の向き)' : 'e⁻ (電子) の流れ：Zn → Cu'}</text>

          <rect x="16" y="82" width="388" height="142" rx="10" fill="#ffffff" stroke="#475569" stroke-width="2.2"/>
          <rect x="18" y="110" width="190" height="112" fill="#f1f5f9" opacity="0.8"/>
          <rect x="212" y="110" width="190" height="112" fill="#dbeafe" opacity="0.7"/>
          <line x1="210" y1="82" x2="210" y2="224" stroke="#d97706" stroke-width="3.5" stroke-dasharray="6,4"/>
          <text x="210" y="216" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">素焼き板</text>

          <rect x="72" y="72" width="32" height="115" rx="4" fill="#94a3b8" stroke="#0f172a"/>
          <text x="88" y="100" text-anchor="middle" fill="#0f172a" font-size="12.5" font-weight="800">Zn</text>
          <text x="112" y="145" fill="#0f172a" font-size="12" font-weight="800">${masked ? '？' : 'Zn→Zn²⁺+2e⁻'}</text>
          <text x="88" y="206" text-anchor="middle" fill="#334155" font-size="12" font-weight="700">ZnSO₄(aq)</text>

          <rect x="316" y="72" width="32" height="115" rx="4" fill="#d97706" stroke="#78350f"/>
          <text x="332" y="100" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="800">Cu</text>
          <text x="262" y="145" fill="#0369a1" font-size="12" font-weight="800">${masked ? '？' : 'Cu²⁺+2e⁻→Cu'}</text>
          <text x="332" y="206" text-anchor="middle" fill="#0369a1" font-size="12" font-weight="700">CuSO₄(aq)</text>

          <line x1="265" y1="178" x2="155" y2="178" stroke="#e11d48" stroke-width="2.4" marker-end="url(#arr-rose)"/>
          <text x="210" y="170" text-anchor="middle" fill="#be123c" font-size="12" font-weight="800">${masked ? '？(陰イオン移動)' : 'SO₄²⁻ は負極側へ'}</text>
          <text x="210" y="254" text-anchor="middle" fill="#334155" font-size="12.5" font-weight="700">${masked ? '' : '負極Znは質量減、正極Cuは質量増'}</text>
        </svg>
      `;
    },

    diag_liebig(masked) {
      return `
        <svg viewBox="0 0 420 245" class="w-full h-auto" role="img" aria-label="蒸留装置とリービッヒ冷却器">
          ${DEFS}
          <text x="10" y="22" fill="#0369a1" font-size="15.5" font-weight="800">蒸留装置・リービッヒ冷却器</text>
          <circle cx="80" cy="155" r="36" fill="#f8fafc" stroke="#475569" stroke-width="2.2"/>
          <rect x="67" y="75" width="26" height="48" fill="#f8fafc" stroke="#475569" stroke-width="2.2"/>
          <line x1="80" y1="42" x2="80" y2="115" stroke="#e11d48" stroke-width="3"/>
          <circle cx="80" cy="95" r="5.5" fill="#e11d48"/>
          <text x="10" y="66" fill="#be123c" font-size="12" font-weight="800">${masked ? '？(位置)' : '球部は枝口高さ'}</text>
          <path d="M 93 95 L 175 120" stroke="#475569" stroke-width="6" fill="none"/>
          <rect x="175" y="106" width="155" height="38" rx="6" transform="rotate(14 175 106)" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
          <line x1="170" y1="120" x2="340" y2="165" stroke="#475569" stroke-width="3"/>
          <line x1="305" y1="205" x2="305" y2="168" stroke="#0284c7" stroke-width="2.6" marker-end="url(#arr-blue)"/>
          <text x="315" y="205" fill="#0369a1" font-size="12.5" font-weight="800">${masked ? '？(入口)' : '冷却水 IN(下)'}</text>
          <line x1="200" y1="102" x2="200" y2="62" stroke="#0284c7" stroke-width="2.6" marker-end="url(#arr-blue)"/>
          <text x="208" y="74" fill="#0369a1" font-size="12.5" font-weight="800">${masked ? '？(出口)' : '冷却水 OUT(上)'}</text>
          <circle cx="80" cy="176" r="4.5" fill="#d97706"/>
          <text x="120" y="182" fill="#92400e" font-size="12" font-weight="800">${masked ? '？' : '沸騰石(突沸防止)'}</text>
        </svg>
      `;
    },

    diag_gas_collect(masked) {
      return `
        <svg viewBox="0 0 420 220" class="w-full h-auto" role="img" aria-label="気体の捕集法3種">
          <text x="10" y="22" fill="#047857" font-size="15.5" font-weight="800">気体の3つの捕集法</text>
          <rect x="10" y="38" width="128" height="165" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.8"/>
          <text x="74" y="60" text-anchor="middle" fill="#0369a1" font-size="13.5" font-weight="800">水上置換</text>
          <rect x="22" y="115" width="104" height="45" fill="#bfdbfe"/>
          <rect x="54" y="74" width="40" height="58" fill="#ffffff" stroke="#475569" stroke-width="1.8"/>
          <text x="74" y="178" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">${masked ? '？' : '水に難溶'}</text>
          <text x="74" y="194" text-anchor="middle" fill="#475569" font-size="11">${masked ? '' : 'H₂,O₂,N₂,CO,NO'}</text>

          <rect x="146" y="38" width="128" height="165" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.8"/>
          <text x="210" y="60" text-anchor="middle" fill="#6d28d9" font-size="13.5" font-weight="800">上方置換</text>
          <rect x="190" y="74" width="40" height="58" fill="#ffffff" stroke="#475569" stroke-width="1.8"/>
          <text x="210" y="178" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">${masked ? '？' : '空気より軽(M<29)'}</text>
          <text x="210" y="194" text-anchor="middle" fill="#475569" font-size="11">${masked ? '' : 'NH₃ (M=17)'}</text>

          <rect x="282" y="38" width="128" height="165" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.8"/>
          <text x="346" y="60" text-anchor="middle" fill="#b45309" font-size="13.5" font-weight="800">下方置換</text>
          <rect x="326" y="74" width="40" height="58" fill="#ffffff" stroke="#475569" stroke-width="1.8"/>
          <text x="346" y="178" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">${masked ? '？' : '空気より重(M>29)'}</text>
          <text x="346" y="194" text-anchor="middle" fill="#475569" font-size="11">${masked ? '' : 'Cl₂,HCl,SO₂,NO₂'}</text>
        </svg>
      `;
    },

    diag_separatory(masked) {
      return `
        <svg viewBox="0 0 420 225" class="w-full h-auto" role="img" aria-label="分液漏斗の二層分離">
          <text x="10" y="22" fill="#6d28d9" font-size="15.5" font-weight="800">分液漏斗による抽出（二層分離）</text>
          <path d="M 55 45 L 135 45 L 115 145 L 95 185 L 75 145 Z" fill="#ffffff" stroke="#475569" stroke-width="2.2"/>
          <rect x="65" y="62" width="60" height="36" fill="#e9d5ff"/>
          <rect x="72" y="98" width="46" height="44" fill="#bae6fd"/>
          <line x1="145" y1="80" x2="180" y2="80" stroke="#7c3aed" stroke-width="2"/>
          <text x="186" y="84" fill="#5b21b6" font-size="12.5" font-weight="800">${masked ? '？(上層)' : '上層：エーテル層 (d≈0.71)'}</text>
          <line x1="145" y1="120" x2="180" y2="120" stroke="#0284c7" stroke-width="2"/>
          <text x="186" y="124" fill="#0369a1" font-size="12.5" font-weight="800">${masked ? '？(下層)' : '下層：水層 (d≈1.0)'}</text>
          <text x="186" y="158" fill="#334155" font-size="12" font-weight="700">● 下層は下のコックから抜く</text>
          <text x="186" y="178" fill="#334155" font-size="12" font-weight="700">● 上層は上の口から注ぎ出す</text>
        </svg>
      `;
    },

    diag_benzene_o_m_p(masked) {
      return `
        <svg viewBox="0 0 420 220" class="w-full h-auto" role="img" aria-label="ベンゼン環の配向性">
          <text x="10" y="22" fill="#6d28d9" font-size="15.5" font-weight="800">ベンゼン環の置換反応（配向性）</text>
          ${benzene(100, 115, 34, '#7c3aed')}
          <line x1="100" y1="81" x2="100" y2="58" stroke="#0f172a" stroke-width="2.2"/>
          <text x="100" y="52" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="800">-OH / -NH₂ / -CH₃</text>
          <text x="145" y="100" fill="#047857" font-size="12.5" font-weight="800">o-</text>
          <text x="100" y="168" text-anchor="middle" fill="#047857" font-size="12.5" font-weight="800">p-</text>
          <text x="100" y="195" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="800">${masked ? '？' : 'オルト・パラ配向性'}</text>

          ${benzene(315, 115, 34, '#0284c7')}
          <line x1="315" y1="81" x2="315" y2="58" stroke="#0f172a" stroke-width="2.2"/>
          <text x="315" y="52" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="800">-NO₂ / -COOH</text>
          <text x="360" y="138" fill="#b45309" font-size="12.5" font-weight="800">m-</text>
          <text x="315" y="195" text-anchor="middle" fill="#92400e" font-size="12.5" font-weight="800">${masked ? '？' : 'メタ配向性'}</text>
        </svg>
      `;
    },

    diag_salicylic(masked) {
      return `
        <svg viewBox="0 0 420 265" class="w-full h-auto" role="img" aria-label="サリチル酸誘導体の構造式">
          ${DEFS}
          <text x="10" y="22" fill="#6d28d9" font-size="15.5" font-weight="800">サリチル酸誘導体の構造式</text>
          ${benzene(60, 138, 28, '#475569')}
          <line x1="60" y1="110" x2="60" y2="90" stroke="#0f172a" stroke-width="2.2"/>
          <text x="60" y="84" text-anchor="middle" fill="#0f172a" font-size="12.5" font-weight="800">-COOH</text>
          <line x1="84" y1="124" x2="104" y2="114" stroke="#0f172a" stroke-width="2.2"/>
          <text x="116" y="116" fill="#be123c" font-size="12.5" font-weight="800">-OH</text>
          <text x="60" y="188" text-anchor="middle" fill="#334155" font-size="12.5" font-weight="800">サリチル酸</text>

          <line x1="145" y1="110" x2="205" y2="82" stroke="#0284c7" stroke-width="2.2" marker-end="url(#arr-blue)"/>
          <text x="168" y="76" text-anchor="middle" fill="#0369a1" font-size="11.5" font-weight="800">+無水酢酸</text>
          <rect x="210" y="42" width="200" height="92" rx="9" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
          ${benzene(242, 95, 20, '#0284c7')}
          <text x="334" y="68" text-anchor="middle" fill="#0369a1" font-size="12.5" font-weight="800">${masked ? '？' : 'アセチルサリチル酸'}</text>
          <text x="334" y="90" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">${masked ? '' : '-COOH残 (NaHCO₃○)'}</text>
          <text x="334" y="112" text-anchor="middle" fill="#475569" font-size="11.5">${masked ? '' : '-OCOCH₃ (FeCl₃×)'}</text>

          <line x1="145" y1="158" x2="205" y2="188" stroke="#059669" stroke-width="2.2" marker-end="url(#arr-emerald)"/>
          <text x="168" y="196" text-anchor="middle" fill="#047857" font-size="11.5" font-weight="800">+CH₃OH</text>
          <rect x="210" y="152" width="200" height="92" rx="9" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
          ${benzene(242, 205, 20, '#059669')}
          <text x="334" y="178" text-anchor="middle" fill="#047857" font-size="12.5" font-weight="800">${masked ? '？' : 'サリチル酸メチル'}</text>
          <text x="334" y="200" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">${masked ? '' : '-OH残 (FeCl₃ 呈色○)'}</text>
          <text x="334" y="222" text-anchor="middle" fill="#475569" font-size="11.5">${masked ? '' : '-COOCH₃ (NaHCO₃×)'}</text>
        </svg>
      `;
    }
  };

  return {
    renderFlowSVG(flowId, stepIdx, revealed, completed) {
      const fn = FLOW_RENDERERS[flowId];
      return fn ? fn(stepIdx, !!revealed, completed || []) : '';
    },
    renderConceptSVG(diagramId, masked) {
      const fn = CONCEPT_RENDERERS[diagramId];
      return fn ? fn(!!masked) : '';
    },
    hasFlow(flowId) { return !!FLOW_RENDERERS[flowId]; },
    hasConcept(diagramId) { return !!CONCEPT_RENDERERS[diagramId]; }
  };
})();
