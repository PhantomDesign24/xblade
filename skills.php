<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>스킬 이펙트 컬렉션</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      min-height: 100vh;
      background: radial-gradient(ellipse at center, #0f0f1a 0%, #000 100%);
      padding: 30px 20px;
      font-family: 'Segoe UI', sans-serif;
      overflow-x: hidden;
    }
    h1 { 
      text-align: center; 
      color: #fff; 
      margin-bottom: 8px; 
      font-size: 2.5em; 
      text-shadow: 0 0 30px rgba(255,255,255,0.5);
      letter-spacing: 3px;
    }
    .subtitle { text-align: center; color: #64748b; margin-bottom: 35px; font-size: 14px; }
    
    .skills-container {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
      gap: 25px;
      max-width: 1700px;
      margin: 0 auto;
    }
    
    .skill-card {
      background: linear-gradient(180deg, rgba(15,15,30,0.95) 0%, rgba(5,5,15,0.98) 100%);
      border-radius: 20px;
      padding: 25px;
      text-align: center;
      border: 2px solid rgba(255,255,255,0.1);
      min-height: 420px;
      display: flex;
      flex-direction: column;
      align-items: center;
      cursor: pointer;
      transition: all 0.3s;
      position: relative;
      overflow: hidden;
    }
    .skill-card:hover {
      transform: translateY(-5px);
      border-color: var(--skill-color);
      box-shadow: 0 0 40px var(--skill-color-dim);
    }
    .skill-card:active {
      transform: scale(0.98);
    }
    
    .skill-stage {
      width: 320px;
      height: 300px;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 15px;
      background: radial-gradient(circle at 50% 80%, rgba(0,0,0,0.5) 0%, transparent 70%);
    }
    
    .effects-layer {
      position: absolute;
      top: 0; left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      overflow: hidden;
      border-radius: 15px;
    }
    
    /* 타겟 원 */
    .target-circle {
      position: absolute;
      bottom: 40px;
      left: 50%;
      transform: translateX(-50%);
      width: 120px;
      height: 40px;
      border: 2px solid rgba(255,255,255,0.2);
      border-radius: 50%;
      background: radial-gradient(ellipse, rgba(255,255,255,0.05) 0%, transparent 70%);
    }
    
    .skill-name {
      color: #fff;
      font-size: 22px;
      margin-top: auto;
      font-weight: 700;
      text-shadow: 0 0 20px var(--skill-color);
      letter-spacing: 1px;
    }
    .skill-desc {
      color: #64748b;
      font-size: 12px;
      margin-top: 8px;
    }
    .click-hint {
      color: rgba(255,255,255,0.3);
      font-size: 11px;
      margin-top: 10px;
      padding: 6px 14px;
      background: rgba(255,255,255,0.05);
      border-radius: 15px;
    }
    
    /* ========== 공통 애니메이션 ========== */
    @keyframes shake {
      0%, 100% { transform: translate(0, 0); }
      10% { transform: translate(-8px, -5px); }
      20% { transform: translate(8px, 5px); }
      30% { transform: translate(-6px, 4px); }
      40% { transform: translate(6px, -4px); }
      50% { transform: translate(-4px, 2px); }
      60% { transform: translate(4px, -2px); }
      70% { transform: translate(-2px, 1px); }
      80% { transform: translate(2px, -1px); }
    }
    .screen-shake { animation: shake 0.5s ease-out; }
    
    /* ========== 메테오 스트라이크 ========== */
    .meteor {
      position: absolute;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 30%, #fef3c7, #f97316, #dc2626, #7f1d1d);
      box-shadow: 0 0 30px #f97316, 0 0 60px #dc2626, 0 0 100px #7f1d1d;
      filter: blur(1px);
    }
    .meteor::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 200px;
      height: 30px;
      background: linear-gradient(90deg, rgba(251,191,36,0.8), rgba(249,115,22,0.5), transparent);
      transform: rotate(-45deg) translateX(30px);
      filter: blur(3px);
    }
    @keyframes meteorFall {
      0% { top: -80px; right: -80px; opacity: 1; transform: scale(0.5); }
      70% { opacity: 1; transform: scale(1); }
      100% { top: 200px; right: 200px; opacity: 0; transform: scale(1.2); }
    }
    .meteor { animation: meteorFall 0.6s ease-in forwards; }
    
    .meteor-impact {
      position: absolute;
      bottom: 30px;
      left: 50%;
      transform: translateX(-50%);
      width: 200px;
      height: 200px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255,200,100,1) 0%, rgba(249,115,22,0.8) 20%, rgba(220,38,38,0.5) 40%, transparent 70%);
      opacity: 0;
    }
    @keyframes meteorImpact {
      0% { transform: translateX(-50%) scale(0.1); opacity: 1; }
      50% { transform: translateX(-50%) scale(1.5); opacity: 0.8; }
      100% { transform: translateX(-50%) scale(2); opacity: 0; }
    }
    .meteor-impact.active { animation: meteorImpact 0.5s ease-out forwards; }
    
    .meteor-debris {
      position: absolute;
      width: 8px;
      height: 8px;
      background: linear-gradient(135deg, #fbbf24, #f97316);
      border-radius: 2px;
      box-shadow: 0 0 10px #f97316;
    }
    @keyframes debrisFly {
      0% { transform: translate(0,0) rotate(0deg); opacity: 1; }
      100% { transform: translate(var(--dx), var(--dy)) rotate(720deg); opacity: 0; }
    }
    .meteor-debris { animation: debrisFly 0.8s ease-out forwards; }
    
    .meteor-crack {
      position: absolute;
      bottom: 45px;
      left: 50%;
      transform: translateX(-50%);
      width: 150px;
      height: 60px;
      opacity: 0;
    }
    @keyframes crackAppear {
      0% { opacity: 0; transform: translateX(-50%) scale(0.5); }
      30% { opacity: 1; transform: translateX(-50%) scale(1); }
      100% { opacity: 0; transform: translateX(-50%) scale(1.1); }
    }
    .meteor-crack.active { animation: crackAppear 1s ease-out forwards; }
    
    /* ========== 버서커의 광기 ========== */
    .berserk-aura {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 150px;
      height: 150px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(220,38,38,0.3) 0%, rgba(127,29,29,0.1) 50%, transparent 70%);
      opacity: 0;
    }
    @keyframes berserkPulse {
      0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0; }
      30% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
      60% { transform: translate(-50%, -50%) scale(1.5); opacity: 0.7; }
      100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
    }
    .berserk-aura.active { animation: berserkPulse 0.8s ease-out forwards; }
    
    .berserk-slash {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 200px;
      height: 200px;
      transform: translate(-50%, -50%);
      opacity: 0;
    }
    @keyframes slashAppear {
      0% { opacity: 0; transform: translate(-50%, -50%) scale(0.3) rotate(-30deg); }
      30% { opacity: 1; transform: translate(-50%, -50%) scale(1) rotate(0deg); }
      100% { opacity: 0; transform: translate(-50%, -50%) scale(1.3) rotate(10deg); }
    }
    .berserk-slash.active { animation: slashAppear 0.3s ease-out forwards; }
    
    .rage-particle {
      position: absolute;
      width: 4px;
      height: 20px;
      background: linear-gradient(to top, transparent, #ef4444, #fbbf24);
      border-radius: 2px;
    }
    @keyframes rageRise {
      0% { transform: translateY(0) scaleY(0.5); opacity: 1; }
      100% { transform: translateY(-100px) scaleY(1.5); opacity: 0; }
    }
    .rage-particle { animation: rageRise 0.6s ease-out forwards; }
    
    /* ========== 썬더 볼트 ========== */
    .thunder-bolt {
      position: absolute;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 100px;
      height: 100%;
      opacity: 0;
    }
    @keyframes thunderStrike {
      0% { opacity: 0; }
      10% { opacity: 1; }
      20% { opacity: 0.3; }
      30% { opacity: 1; }
      50% { opacity: 0.5; }
      70% { opacity: 1; }
      100% { opacity: 0; }
    }
    .thunder-bolt.active { animation: thunderStrike 0.4s ease-out forwards; }
    
    .thunder-flash {
      position: absolute;
      top: 0; left: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle at 50% 50%, rgba(147,197,253,0.9) 0%, rgba(59,130,246,0.5) 30%, transparent 60%);
      opacity: 0;
    }
    @keyframes thunderFlash {
      0% { opacity: 0; }
      20% { opacity: 1; }
      40% { opacity: 0.3; }
      60% { opacity: 0.8; }
      100% { opacity: 0; }
    }
    .thunder-flash.active { animation: thunderFlash 0.3s ease-out forwards; }
    
    .electric-spark {
      position: absolute;
      width: 6px;
      height: 6px;
      background: #fff;
      border-radius: 50%;
      box-shadow: 0 0 10px #60a5fa, 0 0 20px #3b82f6;
    }
    @keyframes sparkJump {
      0% { transform: translate(0, 0) scale(1); opacity: 1; }
      50% { transform: translate(var(--sx), var(--sy)) scale(1.5); opacity: 1; }
      100% { transform: translate(var(--ex), var(--ey)) scale(0); opacity: 0; }
    }
    .electric-spark { animation: sparkJump 0.3s ease-out forwards; }
    
    .ground-electric {
      position: absolute;
      bottom: 30px;
      left: 50%;
      transform: translateX(-50%);
      width: 180px;
      height: 80px;
      opacity: 0;
    }
    @keyframes groundElectric {
      0% { opacity: 0; transform: translateX(-50%) scaleX(0.3); }
      30% { opacity: 1; transform: translateX(-50%) scaleX(1); }
      100% { opacity: 0; transform: translateX(-50%) scaleX(1.2); }
    }
    .ground-electric.active { animation: groundElectric 0.5s ease-out forwards; }
    
    /* ========== 빙결 폭풍 ========== */
    .ice-storm-bg {
      position: absolute;
      top: 0; left: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle at 50% 50%, rgba(147,197,253,0.2) 0%, rgba(30,64,175,0.1) 50%, transparent 70%);
      opacity: 0;
    }
    @keyframes iceStormBg {
      0% { opacity: 0; transform: scale(0.5); }
      30% { opacity: 1; transform: scale(1); }
      100% { opacity: 0; transform: scale(1.2); }
    }
    .ice-storm-bg.active { animation: iceStormBg 1s ease-out forwards; }
    
    .ice-shard {
      position: absolute;
      background: linear-gradient(135deg, #e0f2fe, #bfdbfe, #60a5fa);
      clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
      box-shadow: 0 0 15px rgba(96,165,250,0.8);
    }
    @keyframes iceShardSpin {
      0% { transform: translate(var(--startX), var(--startY)) rotate(0deg) scale(0); opacity: 0; }
      20% { opacity: 1; transform: translate(var(--startX), var(--startY)) rotate(90deg) scale(1); }
      100% { transform: translate(var(--endX), var(--endY)) rotate(720deg) scale(0.5); opacity: 0; }
    }
    .ice-shard { animation: iceShardSpin 0.8s ease-out forwards; }
    
    .freeze-ring {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 50px;
      height: 50px;
      border: 3px solid #93c5fd;
      border-radius: 50%;
      box-shadow: 0 0 20px #60a5fa, inset 0 0 20px rgba(96,165,250,0.3);
      opacity: 0;
    }
    @keyframes freezeExpand {
      0% { transform: translate(-50%, -50%) scale(0.3); opacity: 1; }
      100% { transform: translate(-50%, -50%) scale(4); opacity: 0; }
    }
    .freeze-ring { animation: freezeExpand 0.6s ease-out forwards; }
    
    .snowflake {
      position: absolute;
      color: #e0f2fe;
      font-size: 20px;
      text-shadow: 0 0 10px #60a5fa;
    }
    @keyframes snowfallSpin {
      0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
      100% { transform: translateY(280px) rotate(360deg); opacity: 0; }
    }
    .snowflake { animation: snowfallSpin 1.2s ease-in forwards; }
    
    /* ========== 화염 파동 ========== */
    .flame-wave {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: radial-gradient(circle, #fef3c7 0%, #fbbf24 20%, #f97316 40%, #dc2626 60%, transparent 70%);
      box-shadow: 0 0 30px #f97316, 0 0 60px #dc2626;
      opacity: 0;
    }
    @keyframes flameWaveExpand {
      0% { transform: translate(-50%, -50%) scale(0.2); opacity: 1; }
      50% { transform: translate(-50%, -50%) scale(2); opacity: 0.8; }
      100% { transform: translate(-50%, -50%) scale(4); opacity: 0; }
    }
    .flame-wave { animation: flameWaveExpand 0.6s ease-out forwards; }
    
    .flame-ring {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 60px;
      height: 60px;
      border: 4px solid #f97316;
      border-radius: 50%;
      box-shadow: 0 0 20px #f97316, 0 0 40px #dc2626;
      opacity: 0;
    }
    @keyframes flameRingExpand {
      0% { transform: translate(-50%, -50%) scale(0.3); opacity: 1; border-width: 8px; }
      100% { transform: translate(-50%, -50%) scale(3.5); opacity: 0; border-width: 1px; }
    }
    .flame-ring { animation: flameRingExpand 0.5s ease-out forwards; }
    
    .fire-particle {
      position: absolute;
      width: 12px;
      height: 12px;
      background: radial-gradient(circle, #fef3c7, #fbbf24, #f97316);
      border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
      box-shadow: 0 0 10px #f97316;
    }
    @keyframes fireParticleFly {
      0% { transform: translate(0, 0) scale(1) rotate(0deg); opacity: 1; }
      100% { transform: translate(var(--fx), var(--fy)) scale(0) rotate(180deg); opacity: 0; }
    }
    .fire-particle { animation: fireParticleFly 0.7s ease-out forwards; }
    
    /* ========== 맹독 구름 ========== */
    .poison-cloud {
      position: absolute;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(74,222,128,0.6) 0%, rgba(34,197,94,0.3) 40%, transparent 70%);
      filter: blur(8px);
      opacity: 0;
    }
    @keyframes poisonExpand {
      0% { transform: translate(-50%, -50%) scale(0.2); opacity: 0; }
      30% { opacity: 0.8; }
      100% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
    }
    .poison-cloud { animation: poisonExpand 1.2s ease-out forwards; }
    
    .poison-bubble {
      position: absolute;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 30%, rgba(134,239,172,0.9), rgba(74,222,128,0.6), rgba(22,163,74,0.4));
      border: 1px solid rgba(74,222,128,0.5);
    }
    @keyframes bubbleRise {
      0% { transform: translateY(0) scale(1); opacity: 0.8; }
      50% { transform: translateY(var(--by)) scale(1.2); opacity: 0.6; }
      100% { transform: translateY(calc(var(--by) * 2)) scale(0.5); opacity: 0; }
    }
    .poison-bubble { animation: bubbleRise 1s ease-out forwards; }
    
    .toxic-drip {
      position: absolute;
      width: 6px;
      height: 15px;
      background: linear-gradient(to bottom, #4ade80, #22c55e, #16a34a);
      border-radius: 50% 50% 50% 50% / 30% 30% 70% 70%;
      box-shadow: 0 0 8px #22c55e;
    }
    @keyframes dripFall {
      0% { transform: translateY(0) scaleY(1); opacity: 1; }
      80% { transform: translateY(100px) scaleY(1.5); opacity: 0.8; }
      100% { transform: translateY(120px) scaleY(0.5); opacity: 0; }
    }
    .toxic-drip { animation: dripFall 0.8s ease-in forwards; }
    
    .skull-icon {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 50px;
      opacity: 0;
      filter: drop-shadow(0 0 15px #22c55e);
    }
    @keyframes skullAppear {
      0% { transform: translate(-50%, -50%) scale(0.3) rotate(-20deg); opacity: 0; }
      30% { transform: translate(-50%, -50%) scale(1.2) rotate(10deg); opacity: 1; }
      60% { transform: translate(-50%, -50%) scale(1) rotate(0deg); opacity: 1; }
      100% { transform: translate(-50%, -50%) scale(1.1) rotate(0deg); opacity: 0; }
    }
    .skull-icon.active { animation: skullAppear 0.8s ease-out forwards; }
    
    /* ========== 대지 분쇄 ========== */
    .earth-crack {
      position: absolute;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      width: 250px;
      height: 100px;
      opacity: 0;
    }
    @keyframes earthCrackAppear {
      0% { opacity: 0; transform: translateX(-50%) scaleX(0.1); }
      30% { opacity: 1; transform: translateX(-50%) scaleX(1); }
      100% { opacity: 0.5; transform: translateX(-50%) scaleX(1.1); }
    }
    .earth-crack.active { animation: earthCrackAppear 0.8s ease-out forwards; }
    
    .rock-debris {
      position: absolute;
      background: linear-gradient(135deg, #a8a29e, #78716c, #57534e);
      border-radius: 3px;
      box-shadow: 2px 2px 5px rgba(0,0,0,0.5);
    }
    @keyframes rockFly {
      0% { transform: translate(0, 0) rotate(0deg); opacity: 1; }
      60% { opacity: 1; }
      100% { transform: translate(var(--rx), var(--ry)) rotate(var(--rr)); opacity: 0; }
    }
    .rock-debris { animation: rockFly 0.7s ease-out forwards; }
    
    .dust-cloud {
      position: absolute;
      bottom: 30px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(168,162,158,0.7) 0%, rgba(120,113,108,0.4) 40%, transparent 70%);
      filter: blur(5px);
      opacity: 0;
    }
    @keyframes dustExpand {
      0% { transform: translateX(-50%) scale(0.3); opacity: 0; }
      30% { opacity: 0.8; }
      100% { transform: translateX(-50%) scale(1.5); opacity: 0; }
    }
    .dust-cloud { animation: dustExpand 0.8s ease-out forwards; }
    
    .earth-spike {
      position: absolute;
      bottom: 40px;
      background: linear-gradient(to top, #78716c, #a8a29e, #d6d3d1);
      clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
      box-shadow: 0 0 10px rgba(0,0,0,0.5);
      transform-origin: bottom center;
      opacity: 0;
    }
    @keyframes spikeRise {
      0% { transform: scaleY(0); opacity: 0; }
      40% { transform: scaleY(1.2); opacity: 1; }
      60% { transform: scaleY(0.9); opacity: 1; }
      80% { transform: scaleY(1); opacity: 1; }
      100% { transform: scaleY(0.8); opacity: 0; }
    }
    .earth-spike { animation: spikeRise 0.6s ease-out forwards; }
    
    /* ========== 공허 베기 ========== */
    .void-slash {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 250px;
      height: 250px;
      opacity: 0;
    }
    @keyframes voidSlashAppear {
      0% { opacity: 0; transform: translate(-50%, -50%) scale(0.2) rotate(-60deg); }
      30% { opacity: 1; transform: translate(-50%, -50%) scale(1) rotate(0deg); }
      100% { opacity: 0; transform: translate(-50%, -50%) scale(1.3) rotate(20deg); }
    }
    .void-slash.active { animation: voidSlashAppear 0.35s ease-out forwards; }
    
    .void-particle {
      position: absolute;
      width: 10px;
      height: 10px;
      background: radial-gradient(circle, #a855f7, #7c3aed, #5b21b6);
      border-radius: 50%;
      box-shadow: 0 0 15px #a855f7, 0 0 30px #7c3aed;
    }
    @keyframes voidAbsorb {
      0% { transform: translate(var(--vx), var(--vy)) scale(1); opacity: 1; }
      100% { transform: translate(0, 0) scale(0); opacity: 0; }
    }
    .void-particle { animation: voidAbsorb 0.4s ease-in forwards; }
    
    .void-ring {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 30px;
      height: 30px;
      border: 3px solid #a855f7;
      border-radius: 50%;
      box-shadow: 0 0 20px #a855f7, inset 0 0 20px rgba(168,85,247,0.5);
      opacity: 0;
    }
    @keyframes voidRingPulse {
      0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0; border-width: 10px; }
      50% { opacity: 1; }
      100% { transform: translate(-50%, -50%) scale(3); opacity: 0; border-width: 1px; }
    }
    .void-ring { animation: voidRingPulse 0.5s ease-out forwards; }
    
    .void-trail {
      position: absolute;
      height: 4px;
      background: linear-gradient(90deg, transparent, #c084fc, #a855f7, transparent);
      border-radius: 2px;
      opacity: 0;
      transform-origin: left center;
    }
    @keyframes trailExtend {
      0% { width: 0; opacity: 1; }
      50% { width: var(--tw); opacity: 1; }
      100% { width: var(--tw); opacity: 0; }
    }
    .void-trail { animation: trailExtend 0.3s ease-out forwards; }
    
    /* ========== 데미지 숫자 ========== */
    .damage-text {
      position: absolute;
      font-size: 36px;
      font-weight: 900;
      font-style: italic;
      color: #fff;
      text-shadow: 
        0 0 10px var(--dmg-glow),
        0 0 20px var(--dmg-glow),
        3px 3px 0 #000;
      white-space: nowrap;
    }
    @keyframes damageFloat {
      0% { transform: translate(-50%, 0) scale(0.5); opacity: 0; }
      20% { transform: translate(-50%, -20px) scale(1.2); opacity: 1; }
      100% { transform: translate(-50%, -80px) scale(0.8); opacity: 0; }
    }
    .damage-text { animation: damageFloat 0.8s ease-out forwards; }
  </style>
</head>
<body>
  <h1>⚔️ SKILL EFFECTS</h1>
  <p class="subtitle">클릭하여 스킬 발동!</p>
  
  <div class="skills-container">
    
    <!-- 1. 메테오 스트라이크 -->
    <div class="skill-card" style="--skill-color: #f97316; --skill-color-dim: rgba(249,115,22,0.3);" onclick="castMeteor(this)">
      <div class="skill-stage">
        <div class="target-circle"></div>
        <div class="effects-layer"></div>
      </div>
      <div class="skill-name">☄️ 메테오 스트라이크</div>
      <div class="skill-desc">하늘에서 거대한 운석이 떨어진다</div>
      <div class="click-hint">클릭하여 시전</div>
    </div>
    
    <!-- 2. 버서커의 광기 -->
    <div class="skill-card" style="--skill-color: #ef4444; --skill-color-dim: rgba(239,68,68,0.3);" onclick="castBerserk(this)">
      <div class="skill-stage">
        <div class="target-circle"></div>
        <div class="effects-layer"></div>
      </div>
      <div class="skill-name">😈 버서커의 광기</div>
      <div class="skill-desc">광폭화하여 연속으로 베어버린다</div>
      <div class="click-hint">클릭하여 시전</div>
    </div>
    
    <!-- 3. 썬더 볼트 -->
    <div class="skill-card" style="--skill-color: #3b82f6; --skill-color-dim: rgba(59,130,246,0.3);" onclick="castThunder(this)">
      <div class="skill-stage">
        <div class="target-circle"></div>
        <div class="effects-layer"></div>
      </div>
      <div class="skill-name">⚡ 썬더 볼트</div>
      <div class="skill-desc">하늘에서 번개가 내리친다</div>
      <div class="click-hint">클릭하여 시전</div>
    </div>
    
    <!-- 4. 빙결 폭풍 -->
    <div class="skill-card" style="--skill-color: #60a5fa; --skill-color-dim: rgba(96,165,250,0.3);" onclick="castIceStorm(this)">
      <div class="skill-stage">
        <div class="target-circle"></div>
        <div class="effects-layer"></div>
      </div>
      <div class="skill-name">❄️ 빙결 폭풍</div>
      <div class="skill-desc">얼음 조각들이 휘몰아친다</div>
      <div class="click-hint">클릭하여 시전</div>
    </div>
    
    <!-- 5. 화염 파동 -->
    <div class="skill-card" style="--skill-color: #f97316; --skill-color-dim: rgba(249,115,22,0.3);" onclick="castFlameWave(this)">
      <div class="skill-stage">
        <div class="target-circle"></div>
        <div class="effects-layer"></div>
      </div>
      <div class="skill-name">🔥 화염 파동</div>
      <div class="skill-desc">불꽃이 원형으로 폭발한다</div>
      <div class="click-hint">클릭하여 시전</div>
    </div>
    
    <!-- 6. 맹독 구름 -->
    <div class="skill-card" style="--skill-color: #22c55e; --skill-color-dim: rgba(34,197,94,0.3);" onclick="castPoison(this)">
      <div class="skill-stage">
        <div class="target-circle"></div>
        <div class="effects-layer"></div>
      </div>
      <div class="skill-name">☠️ 맹독 구름</div>
      <div class="skill-desc">치명적인 독 안개가 퍼진다</div>
      <div class="click-hint">클릭하여 시전</div>
    </div>
    
    <!-- 7. 대지 분쇄 -->
    <div class="skill-card" style="--skill-color: #a8a29e; --skill-color-dim: rgba(168,162,158,0.3);" onclick="castEarthShatter(this)">
      <div class="skill-stage">
        <div class="target-circle"></div>
        <div class="effects-layer"></div>
      </div>
      <div class="skill-name">🌋 대지 분쇄</div>
      <div class="skill-desc">땅이 갈라지며 바위가 솟아오른다</div>
      <div class="click-hint">클릭하여 시전</div>
    </div>
    
    <!-- 8. 공허 베기 -->
    <div class="skill-card" style="--skill-color: #a855f7; --skill-color-dim: rgba(168,85,247,0.3);" onclick="castVoidSlash(this)">
      <div class="skill-stage">
        <div class="target-circle"></div>
        <div class="effects-layer"></div>
      </div>
      <div class="skill-name">🌀 공허 베기</div>
      <div class="skill-desc">공간을 가르는 암흑의 일격</div>
      <div class="click-hint">클릭하여 시전</div>
    </div>
    
  </div>
  
  <script>
    // 1. 메테오 스트라이크
    function castMeteor(card) {
      const layer = card.querySelector('.effects-layer');
      layer.innerHTML = '';
      
      // 메테오
      const meteor = document.createElement('div');
      meteor.className = 'meteor';
      layer.appendChild(meteor);
      
      // 충돌 이펙트
      setTimeout(() => {
        card.classList.add('screen-shake');
        
        // 임팩트
        const impact = document.createElement('div');
        impact.className = 'meteor-impact active';
        layer.appendChild(impact);
        
        // 균열
        const crack = document.createElement('div');
        crack.className = 'meteor-crack active';
        crack.innerHTML = `<svg viewBox="0 0 150 60" width="100%" height="100%">
          <path d="M75,5 L80,20 L95,15 L90,30 L110,25 L100,40 L130,35 L115,50 L145,55" stroke="#f97316" stroke-width="3" fill="none"/>
          <path d="M75,5 L70,20 L55,15 L60,30 L40,25 L50,40 L20,35 L35,50 L5,55" stroke="#f97316" stroke-width="3" fill="none"/>
          <path d="M75,5 L75,55" stroke="#fbbf24" stroke-width="2" fill="none"/>
        </svg>`;
        layer.appendChild(crack);
        
        // 파편
        for (let i = 0; i < 20; i++) {
          const debris = document.createElement('div');
          debris.className = 'meteor-debris';
          const angle = Math.random() * Math.PI * 2;
          const dist = Math.random() * 120 + 40;
          debris.style.cssText = `
            left: calc(50% - 4px);
            bottom: 60px;
            --dx: ${Math.cos(angle) * dist}px;
            --dy: ${-Math.abs(Math.sin(angle) * dist) - 20}px;
            animation-delay: ${Math.random() * 0.1}s;
          `;
          layer.appendChild(debris);
        }
        
        // 데미지
        showDamage(layer, 2500, '#f97316');
        
        setTimeout(() => card.classList.remove('screen-shake'), 500);
      }, 500);
      
      setTimeout(() => meteor.remove(), 700);
    }
    
    // 2. 버서커의 광기
    function castBerserk(card) {
      const layer = card.querySelector('.effects-layer');
      layer.innerHTML = '';
      
      // 다중 슬래시
      const slashCount = 5;
      for (let i = 0; i < slashCount; i++) {
        setTimeout(() => {
          // 오라
          const aura = document.createElement('div');
          aura.className = 'berserk-aura active';
          layer.appendChild(aura);
          
          // 슬래시
          const slash = document.createElement('div');
          slash.className = 'berserk-slash active';
          const angle = (i % 2 === 0) ? -30 + i * 10 : 30 - i * 10;
          slash.innerHTML = `<svg viewBox="0 0 200 200" width="100%" height="100%">
            <defs>
              <linearGradient id="slashGrad${i}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:#fef3c7"/>
                <stop offset="50%" style="stop-color:#ef4444"/>
                <stop offset="100%" style="stop-color:#7f1d1d;stop-opacity:0"/>
              </linearGradient>
            </defs>
            <path d="M30,170 Q100,100 170,30 Q140,50 100,100 Q60,150 30,170" fill="url(#slashGrad${i})" transform="rotate(${angle}, 100, 100)"/>
            <path d="M40,160 Q100,100 160,40" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" transform="rotate(${angle}, 100, 100)"/>
          </svg>`;
          layer.appendChild(slash);
          
          // 분노 파티클
          for (let j = 0; j < 8; j++) {
            const rage = document.createElement('div');
            rage.className = 'rage-particle';
            rage.style.cssText = `
              left: ${40 + Math.random() * 40}%;
              bottom: ${20 + Math.random() * 30}%;
              animation-delay: ${Math.random() * 0.2}s;
            `;
            layer.appendChild(rage);
          }
          
          // 미니 데미지
          setTimeout(() => showDamage(layer, 300 + i * 100, '#ef4444'), 50);
          
          card.classList.add('screen-shake');
          setTimeout(() => {
            card.classList.remove('screen-shake');
            aura.remove();
            slash.remove();
          }, 300);
        }, i * 120);
      }
    }
    
    // 3. 썬더 볼트
    function castThunder(card) {
      const layer = card.querySelector('.effects-layer');
      layer.innerHTML = '';
      
      // 플래시
      const flash = document.createElement('div');
      flash.className = 'thunder-flash active';
      layer.appendChild(flash);
      
      // 번개
      const bolt = document.createElement('div');
      bolt.className = 'thunder-bolt active';
      bolt.innerHTML = `<svg viewBox="0 0 100 300" width="100%" height="100%">
        <defs>
          <filter id="thunderGlow">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <path d="M50,0 L55,40 L70,45 L45,100 L65,105 L40,160 L60,165 L35,220 L55,225 L50,300" 
              stroke="#fff" stroke-width="8" fill="none" filter="url(#thunderGlow)"/>
        <path d="M50,0 L55,40 L70,45 L45,100 L65,105 L40,160 L60,165 L35,220 L55,225 L50,300" 
              stroke="#60a5fa" stroke-width="4" fill="none"/>
      </svg>`;
      layer.appendChild(bolt);
      
      // 지면 전기
      setTimeout(() => {
        const groundE = document.createElement('div');
        groundE.className = 'ground-electric active';
        groundE.innerHTML = `<svg viewBox="0 0 180 80" width="100%" height="100%">
          <path d="M0,40 Q30,20 60,40 Q90,60 120,40 Q150,20 180,40" stroke="#60a5fa" stroke-width="3" fill="none"/>
          <path d="M20,50 Q50,30 80,50 Q110,70 140,50 Q160,35 180,50" stroke="#93c5fd" stroke-width="2" fill="none"/>
        </svg>`;
        layer.appendChild(groundE);
        
        // 스파크
        for (let i = 0; i < 15; i++) {
          const spark = document.createElement('div');
          spark.className = 'electric-spark';
          const sx = (Math.random() - 0.5) * 60;
          const sy = (Math.random() - 0.5) * 60;
          spark.style.cssText = `
            left: calc(50% + ${sx}px);
            bottom: ${40 + Math.random() * 30}px;
            --sx: ${(Math.random() - 0.5) * 40}px;
            --sy: ${(Math.random() - 0.5) * 40}px;
            --ex: ${(Math.random() - 0.5) * 80}px;
            --ey: ${(Math.random() - 0.5) * 80}px;
            animation-delay: ${Math.random() * 0.15}s;
          `;
          layer.appendChild(spark);
        }
        
        card.classList.add('screen-shake');
        showDamage(layer, 1800, '#60a5fa');
        setTimeout(() => card.classList.remove('screen-shake'), 300);
      }, 150);
    }
    
    // 4. 빙결 폭풍
    function castIceStorm(card) {
      const layer = card.querySelector('.effects-layer');
      layer.innerHTML = '';
      
      // 배경
      const bg = document.createElement('div');
      bg.className = 'ice-storm-bg active';
      layer.appendChild(bg);
      
      // 빙결 링
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          const ring = document.createElement('div');
          ring.className = 'freeze-ring';
          ring.style.animationDelay = '0s';
          layer.appendChild(ring);
          setTimeout(() => ring.remove(), 600);
        }, i * 150);
      }
      
      // 얼음 조각
      for (let i = 0; i < 25; i++) {
        setTimeout(() => {
          const shard = document.createElement('div');
          shard.className = 'ice-shard';
          const size = Math.random() * 20 + 10;
          const angle = Math.random() * Math.PI * 2;
          const startDist = Math.random() * 30;
          const endDist = Math.random() * 100 + 80;
          shard.style.cssText = `
            width: ${size}px;
            height: ${size * 1.5}px;
            left: 50%;
            top: 50%;
            --startX: ${Math.cos(angle) * startDist}px;
            --startY: ${Math.sin(angle) * startDist}px;
            --endX: ${Math.cos(angle) * endDist}px;
            --endY: ${Math.sin(angle) * endDist}px;
          `;
          layer.appendChild(shard);
          setTimeout(() => shard.remove(), 800);
        }, Math.random() * 400);
      }
      
      // 눈송이
      for (let i = 0; i < 15; i++) {
        const snow = document.createElement('div');
        snow.className = 'snowflake';
        snow.textContent = '❄';
        snow.style.cssText = `
          left: ${10 + Math.random() * 80}%;
          top: -20px;
          animation-delay: ${Math.random() * 0.5}s;
          font-size: ${15 + Math.random() * 15}px;
        `;
        layer.appendChild(snow);
      }
      
      setTimeout(() => {
        showDamage(layer, 1600, '#60a5fa');
        card.classList.add('screen-shake');
        setTimeout(() => card.classList.remove('screen-shake'), 300);
      }, 300);
    }
    
    // 5. 화염 파동
    function castFlameWave(card) {
      const layer = card.querySelector('.effects-layer');
      layer.innerHTML = '';
      
      // 파동
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          const wave = document.createElement('div');
          wave.className = 'flame-wave';
          layer.appendChild(wave);
          
          const ring = document.createElement('div');
          ring.className = 'flame-ring';
          layer.appendChild(ring);
          
          setTimeout(() => { wave.remove(); ring.remove(); }, 600);
        }, i * 100);
      }
      
      // 불꽃 파티클
      setTimeout(() => {
        for (let i = 0; i < 30; i++) {
          const fire = document.createElement('div');
          fire.className = 'fire-particle';
          const angle = Math.random() * Math.PI * 2;
          const dist = Math.random() * 120 + 60;
          fire.style.cssText = `
            left: calc(50% - 6px);
            top: calc(50% - 6px);
            --fx: ${Math.cos(angle) * dist}px;
            --fy: ${Math.sin(angle) * dist}px;
            animation-delay: ${Math.random() * 0.2}s;
          `;
          layer.appendChild(fire);
        }
        
        showDamage(layer, 2000, '#f97316');
        card.classList.add('screen-shake');
        setTimeout(() => card.classList.remove('screen-shake'), 300);
      }, 100);
    }
    
    // 6. 맹독 구름
    function castPoison(card) {
      const layer = card.querySelector('.effects-layer');
      layer.innerHTML = '';
      
      // 독 구름들
      const cloudPositions = [
        { x: 50, y: 50, size: 180, delay: 0 },
        { x: 30, y: 60, size: 120, delay: 0.1 },
        { x: 70, y: 55, size: 140, delay: 0.15 },
        { x: 45, y: 40, size: 100, delay: 0.2 },
        { x: 60, y: 65, size: 130, delay: 0.25 },
      ];
      
      cloudPositions.forEach(pos => {
        const cloud = document.createElement('div');
        cloud.className = 'poison-cloud';
        cloud.style.cssText = `
          left: ${pos.x}%;
          top: ${pos.y}%;
          width: ${pos.size}px;
          height: ${pos.size}px;
          animation-delay: ${pos.delay}s;
        `;
        layer.appendChild(cloud);
      });
      
      // 버블
      for (let i = 0; i < 20; i++) {
        setTimeout(() => {
          const bubble = document.createElement('div');
          bubble.className = 'poison-bubble';
          const size = Math.random() * 15 + 8;
          bubble.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${20 + Math.random() * 60}%;
            bottom: ${30 + Math.random() * 40}%;
            --by: ${-30 - Math.random() * 40}px;
          `;
          layer.appendChild(bubble);
        }, Math.random() * 500);
      }
      
      // 독 방울
      for (let i = 0; i < 10; i++) {
        const drip = document.createElement('div');
        drip.className = 'toxic-drip';
        drip.style.cssText = `
          left: ${25 + Math.random() * 50}%;
          top: ${20 + Math.random() * 30}%;
          animation-delay: ${Math.random() * 0.3}s;
        `;
        layer.appendChild(drip);
      }
      
      // 해골 아이콘
      setTimeout(() => {
        const skull = document.createElement('div');
        skull.className = 'skull-icon active';
        skull.textContent = '☠️';
        layer.appendChild(skull);
      }, 200);
      
      // 도트 데미지
      for (let i = 0; i < 4; i++) {
        setTimeout(() => {
          showDamage(layer, 400, '#22c55e');
        }, 200 + i * 250);
      }
    }
    
    // 7. 대지 분쇄
    function castEarthShatter(card) {
      const layer = card.querySelector('.effects-layer');
      layer.innerHTML = '';
      
      // 균열
      const crack = document.createElement('div');
      crack.className = 'earth-crack active';
      crack.innerHTML = `<svg viewBox="0 0 250 100" width="100%" height="100%">
        <path d="M125,10 L130,30 L145,25 L140,45 L160,40 L150,60 L175,55 L160,75 L190,70 L170,90 L220,85" 
              stroke="#78716c" stroke-width="4" fill="none"/>
        <path d="M125,10 L120,30 L105,25 L110,45 L90,40 L100,60 L75,55 L90,75 L60,70 L80,90 L30,85" 
              stroke="#78716c" stroke-width="4" fill="none"/>
        <path d="M125,10 L125,95" stroke="#a8a29e" stroke-width="3" fill="none"/>
      </svg>`;
      layer.appendChild(crack);
      
      // 먼지 구름
      setTimeout(() => {
        for (let i = 0; i < 5; i++) {
          const dust = document.createElement('div');
          dust.className = 'dust-cloud';
          const size = 80 + Math.random() * 60;
          dust.style.cssText = `
            left: ${30 + Math.random() * 40}%;
            width: ${size}px;
            height: ${size * 0.6}px;
            animation-delay: ${i * 0.05}s;
          `;
          layer.appendChild(dust);
        }
        
        card.classList.add('screen-shake');
        setTimeout(() => card.classList.remove('screen-shake'), 500);
      }, 100);
      
      // 바위 파편
      setTimeout(() => {
        for (let i = 0; i < 20; i++) {
          const rock = document.createElement('div');
          rock.className = 'rock-debris';
          const size = Math.random() * 15 + 8;
          rock.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: calc(50% - ${size/2}px);
            bottom: 50px;
            --rx: ${(Math.random() - 0.5) * 200}px;
            --ry: ${-Math.random() * 150 - 50}px;
            --rr: ${Math.random() * 720}deg;
            animation-delay: ${Math.random() * 0.1}s;
          `;
          layer.appendChild(rock);
        }
      }, 150);
      
      // 돌기둥
      setTimeout(() => {
        const spikePositions = [-60, -30, 0, 30, 60];
        spikePositions.forEach((pos, i) => {
          const spike = document.createElement('div');
          spike.className = 'earth-spike';
          const height = 60 + Math.random() * 40;
          const width = 20 + Math.random() * 15;
          spike.style.cssText = `
            left: calc(50% + ${pos}px - ${width/2}px);
            width: ${width}px;
            height: ${height}px;
            animation-delay: ${i * 0.05}s;
          `;
          layer.appendChild(spike);
        });
        
        showDamage(layer, 2200, '#a8a29e');
      }, 200);
    }
    
    // 8. 공허 베기
    function castVoidSlash(card) {
      const layer = card.querySelector('.effects-layer');
      layer.innerHTML = '';
      
      // 흡수 파티클
      for (let i = 0; i < 20; i++) {
        const vp = document.createElement('div');
        vp.className = 'void-particle';
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * 100 + 80;
        vp.style.cssText = `
          left: calc(50% - 5px);
          top: calc(50% - 5px);
          --vx: ${Math.cos(angle) * dist}px;
          --vy: ${Math.sin(angle) * dist}px;
          animation-delay: ${Math.random() * 0.1}s;
        `;
        layer.appendChild(vp);
      }
      
      // 공허 링
      setTimeout(() => {
        for (let i = 0; i < 3; i++) {
          const ring = document.createElement('div');
          ring.className = 'void-ring';
          ring.style.animationDelay = `${i * 0.1}s`;
          layer.appendChild(ring);
        }
      }, 100);
      
      // 베기 궤적
      setTimeout(() => {
        const slash = document.createElement('div');
        slash.className = 'void-slash active';
        slash.innerHTML = `<svg viewBox="0 0 250 250" width="100%" height="100%">
          <defs>
            <linearGradient id="voidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#e9d5ff"/>
              <stop offset="30%" style="stop-color:#a855f7"/>
              <stop offset="70%" style="stop-color:#7c3aed"/>
              <stop offset="100%" style="stop-color:#5b21b6;stop-opacity:0"/>
            </linearGradient>
            <filter id="voidGlow">
              <feGaussianBlur stdDeviation="5" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <path d="M30,220 Q125,125 220,30 Q180,70 125,125 Q70,180 30,220" fill="url(#voidGrad)" filter="url(#voidGlow)"/>
          <path d="M40,210 Q125,125 210,40" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" filter="url(#voidGlow)"/>
          <path d="M50,200 Q125,125 200,50" stroke="#e9d5ff" stroke-width="4" fill="none" stroke-linecap="round"/>
        </svg>`;
        layer.appendChild(slash);
        
        // 트레일
        for (let i = 0; i < 8; i++) {
          const trail = document.createElement('div');
          trail.className = 'void-trail';
          const angle = -45 + (Math.random() - 0.5) * 30;
          trail.style.cssText = `
            left: ${30 + Math.random() * 40}%;
            top: ${30 + Math.random() * 40}%;
            transform: rotate(${angle}deg);
            --tw: ${60 + Math.random() * 40}px;
            animation-delay: ${Math.random() * 0.1}s;
          `;
          layer.appendChild(trail);
        }
        
        card.classList.add('screen-shake');
        showDamage(layer, 2800, '#a855f7');
        setTimeout(() => card.classList.remove('screen-shake'), 300);
      }, 200);
    }
    
    // 데미지 표시
    function showDamage(layer, damage, color) {
      const dmg = document.createElement('div');
      dmg.className = 'damage-text';
      dmg.textContent = damage;
      dmg.style.cssText = `
        left: calc(50% + ${(Math.random() - 0.5) * 60}px);
        top: ${35 + Math.random() * 20}%;
        --dmg-glow: ${color};
      `;
      layer.appendChild(dmg);
      setTimeout(() => dmg.remove(), 800);
    }
  </script>
</body>
</html>