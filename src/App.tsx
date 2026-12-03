
/* =================================
   EXCEL QUEST - Fantasy RPG Design
================================= */

/* ===== 基本設定 ===== */

* {
  box-sizing: border-box;
}

:root {
  --bg: #0d1728;
  --panel: #17243a;
  --card: #22344c;
  --card-hover: #2c4561;
  --gold: #f3c969;
  --gold-dark: #c99b3c;
  --text: #f4f0e6;
  --subtext: #b8c5d4;
  --border: #526782;
}

body {
  margin: 0;
  min-width: 320px;
  background:
    radial-gradient(ellipse at top, #1d3049 0%, #0d1728 65%);
  color: var(--text);
  font-family:
    "Yu Gothic",
    "Meiryo",
    sans-serif;
  line-height: 1.7;
}

button,
input {
  font: inherit;
}

button {
  -webkit-tap-highlight-color: transparent;
}

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* ===== ヘッダー ===== */

.header {
  min-height: 76px;
  padding: 12px 6%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  background: rgba(13, 23, 40, 0.95);
  border-bottom: 1px solid rgba(243, 201, 105, 0.35);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
}

.logo {
  color: var(--gold);
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 1px;
  white-space: nowrap;
}

.header nav {
  display: flex;
  align-items: center;
  gap: 28px;
}

.header nav a {
  color: var(--subtext);
  text-decoration: none;
  font-size: 14px;
  transition: 0.2s;
}

.header nav a:hover {
  color: var(--gold);
}

.level {
  padding: 7px 16px;
  color: var(--gold);
  background: #26374e;
  border: 1px solid var(--gold-dark);
  border-radius: 30px;
  font-size: 14px;
  font-weight: bold;
  white-space: nowrap;
}

/* ===== メインエリア ===== */

main {
  width: 100%;
  flex: 1;
  padding: 35px 16px 60px;
}

/* ===== ホーム画面 ===== */

.hero {
  width: min(1000px, 94%);
  margin: 35px auto 30px;
  padding: 75px 25px;
  text-align: center;
  background:
    linear-gradient(
      135deg,
      rgba(38, 60, 80, 0.96),
      rgba(19, 34, 54, 0.98)
    );
  border: 1px solid rgba(243, 201, 105, 0.5);
  border-radius: 20px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
}

.subtitle {
  color: var(--gold);
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 4px;
}

.hero h1 {
  margin: 22px 0;
  color: #ffe5a0;
  font-size: clamp(26px, 4vw, 42px);
  line-height: 1.5;
}

.description {
  margin: 15px auto 30px;
  color: var(--subtext);
  font-size: 15px;
}

/* ===== ステータス ===== */

.status {
  width: min(900px, 94%);
  margin: 30px auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.status > div {
  padding: 24px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.2);
}

.status span {
  color: var(--subtext);
  font-size: 13px;
}

.status strong {
  color: var(--gold);
  font-size: 23px;
}

/* ===== 共通パネル ===== */

.game-panel {
  width: min(760px, 94%);
  margin: 20px auto;
  padding: 35px;
  background: rgba(23, 36, 58, 0.97);
  border: 1px solid var(--border);
  border-radius: 16px;
  color: var(--text);
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.3);
}

.game-panel h1 {
  margin: 12px 0 20px;
  color: var(--gold);
  font-size: 30px;
  line-height: 1.5;
}

.game-panel > p {
  line-height: 1.8;
}

.section-label {
  color: var(--gold);
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 2px;
}

/* ===== エリア選択 ===== */

.area-button {
  width: 100%;
  margin-top: 25px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: linear-gradient(135deg, #304964, #20334b);
  border: 1px solid var(--gold-dark);
  border-radius: 12px;
  color: #ffe5a0;
  font-size: 21px;
  font-weight: bold;
  text-align: left;
  cursor: pointer;
  transition: 0.2s;
}

.area-button:hover {
  background: linear-gradient(135deg, #3c5b78, #2b425e);
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
}

.area-button span {
  color: var(--subtext);
  font-size: 13px;
  font-weight: normal;
}

/* ===== クエストカード ===== */

.quest-card {
  margin: 22px 0;
  padding: 24px;
  background: linear-gradient(135deg, #263b55, #1e3048);
  border: 1px solid #526782;
  border-radius: 12px;
  transition: 0.2s;
}

.quest-card:hover {
  border-color: var(--gold-dark);
  transform: translateY(-2px);
}

.quest-card > p:first-child {
  color: var(--gold);
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 2px;
}

.quest-card h2 {
  margin: 12px 0;
  color: #f4d58b;
  font-size: 21px;
}

.quest-card p {
  color: var(--subtext);
  font-size: 14px;
}

.quest-card strong {
  display: block;
  margin: 18px 0;
  color: var(--gold);
}

/* ===== ゴールドボタン ===== */

.start-button {
  display: inline-block;
  margin: 12px 0;
  padding: 13px 28px;
  background: linear-gradient(135deg, #f3d17e, #d9a83f);
  border: 1px solid #f8df9c;
  border-radius: 8px;
  color: #17243a;
  font-size: 15px;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 4px 0 #98702a;
  transition: all 0.2s ease;
}

.start-button:hover {
  background: linear-gradient(135deg, #ffe5a0, #edbd54);
  transform: translateY(-2px);
  box-shadow: 0 6px 0 #98702a;
}

.start-button:active {
  transform: translateY(2px);
  box-shadow: 0 2px 0 #98702a;
}

.start-button:focus-visible,
.back-button:focus-visible,
.area-button:focus-visible {
  outline: 3px solid #fff0bd;
  outline-offset: 4px;
}

/* ===== 戻るボタン ===== */

.back-button {
  display: block;
  margin-top: 25px;
  padding: 12px 20px;
  background: transparent;
  border: 1px solid #c4a45e;
  border-radius: 8px;
  color: var(--gold);
  font-size: 14px;
  cursor: pointer;
  transition: 0.2s;
}

.back-button:hover {
  background: #263c50;
  border-color: var(--gold);
}

/* ===== Excel風の表 ===== */

.excel-table {
  width: 100%;
  margin: 25px 0;
  border-collapse: collapse;
  background: #ffffff;
  color: #263447;
  text-align: center;
  border-radius: 8px;
  overflow: hidden;
}

.excel-table th {
  background: #dce6e2;
  font-weight: bold;
}

.excel-table th,
.excel-table td {
  padding: 13px;
  border: 1px solid #aebbb5;
}

.excel-table td {
  cursor: cell;
  transition: background 0.15s;
}

.excel-table td:hover {
  background: #e8f0fe;
}

.selected-cell {
  outline: 2px solid #d99d16;
  outline-offset: -2px;
  background-color: #fef3c7 !important;
  color: #1f2937;
}

/* ===== 数式バー・セル番地 ===== */

.cell-address {
  display: inline-block;
  min-width: 65px;
  margin-bottom: 8px;
  padding: 6px 12px;
  background: #ffffff;
  color: #1f2937;
  border: 1px solid #9ca3af;
  border-radius: 4px;
  font-size: 14px;
  font-weight: bold;
  text-align: center;
}

/* ===== 入力欄 ===== */

.answer-input {
  display: block;
  width: 100%;
  margin: 15px 0;
  padding: 14px;
  background: #f8fafc;
  border: 2px solid #b8c5d0;
  border-radius: 8px;
  color: #17243a;
  font-size: 16px;
  transition: 0.2s;
}

.answer-input:focus {
  outline: none;
  border-color: var(--gold-dark);
  box-shadow: 0 0 0 3px rgba(243, 201, 105, 0.2);
}

.answer-input::placeholder {
  color: #8995a3;
}

/* ===== 回答結果 ===== */

.feedback {
  margin: 18px 0;
  padding: 14px;
  background: #30445a;
  border-left: 4px solid var(--gold);
  border-radius: 5px;
  color: #ffe5a0;
}

/* ===== 報酬・クリア画面 ===== */

.reward {
  margin: 30px auto;
  padding: 28px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  background: linear-gradient(135deg, #30445a, #26374e);
  border: 1px solid var(--gold-dark);
  border-radius: 14px;
  text-align: center;
}

.reward span {
  color: var(--subtext);
}

.reward strong {
  color: var(--gold);
  font-size: 36px;
}

.result-panel {
  text-align: center;
}

.result-panel h1 {
  color: #ffe5a0;
}

/* ===== フッター ===== */

footer {
  padding: 22px;
  background: rgba(13, 23, 40, 0.9);
  border-top: 1px solid rgba(243, 201, 105, 0.2);
  color: #8291a5;
  font-size: 12px;
  text-align: center;
  letter-spacing: 1px;
}

/* ===== スマートフォン対応 ===== */

@media (max-width: 600px) {
  .header {
    padding: 12px 4%;
    gap: 10px;
    flex-wrap: wrap;
  }

  .logo {
    font-size: 17px;
  }

  .header nav {
    gap: 12px;
  }

  .header nav a {
    font-size: 12px;
  }

  .level {
    padding: 5px 10px;
    font-size: 12px;
  }

  main {
    padding: 20px 8px 40px;
  }

  .hero {
    width: 96%;
    margin: 15px auto 20px;
    padding: 45px 18px;
  }

  .hero h1 {
    font-size: 25px;
  }

  .description {
    font-size: 13px;
  }

  .status {
    width: 96%;
    gap: 8px;
  }

  .status > div {
    padding: 16px 5px;
  }

  .status span {
    font-size: 11px;
  }

  .status strong {
    font-size: 16px;
  }

  .game-panel {
    width: 96%;
    padding: 20px;
  }

  .game-panel h1 {
    font-size: 24px;
  }

  .quest-card {
    padding: 18px;
  }

  .quest-card h2 {
    font-size: 19px;
  }

  .excel-table th,
  .excel-table td {
    padding: 10px 5px;
    font-size: 13px;
  }

  .start-button {
    padding: 12px 20px;
  }
}

@media (max-width: 380px) {
  .header nav {
    gap: 8px;
  }

  .logo {
    font-size: 15px;
  }

  .status strong {
    font-size: 14px;
  }
}
