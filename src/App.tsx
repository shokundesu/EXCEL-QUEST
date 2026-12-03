
import { useState, useEffect } from 'react'
import './App.css'

type Screen = 'home' | 'map' | 'quests' | 'quiz' | 'result'

type Quest = {
  id: number
  title: string
  functionName: string
  description: string
  question: string
  difficulty: string
  answer: string
  firstClearXp: number
  repeatClearXp: number
}


const quests: Quest[] = [
  {
    id: 1,
    title: '合計を求めよ！',
    functionName: 'SUM',
    description: 'SUM関数を使って数値の合計を計算しよう。',
    question: '売上の合計を求めてください。',
    difficulty: '初級',
    answer: '=SUM(B2:B4)',
    firstClearXp: 100,
    repeatClearXp: 30,
  },
  {
    id: 2,
    title: '平均を求めよ！',
    functionName: 'AVERAGE',
    description: 'AVERAGE関数で平均を計算しよう。',
    question: '売上の平均を求めてください。',
    difficulty: '初級',
    answer: '=AVERAGE(B2:B4)',
    firstClearXp: 100,
    repeatClearXp: 30,
  },
  {
    id: 3,
    title: '最大値を探せ！',
    functionName: 'MAX',
    description: 'MAX関数で最大値を見つけよう。',
    question: '売上の最大値を求めてください。',
    difficulty: '初級',
    answer: '=MAX(B2:B4)',
    firstClearXp: 100,
    repeatClearXp: 30,
  },
  {
    id: 4,
    title: '最小値を探せ！',
    functionName: 'MIN',
    description: 'MIN関数で最小値を見つけよう。',
    question: '売上の最小値を求めてください。',
    difficulty: '初級',
    answer: '=MIN(B2:B4)',
    firstClearXp: 100,
    repeatClearXp: 30,
  },
  {
    id: 5,
    title: '数値を数えよ！',
    functionName: 'COUNT',
    description: 'COUNT関数で数値の個数を数えよう。',
    question: '売上が入力されたセルの個数を求めてください。',
    difficulty: '初級',
    answer: '=COUNT(B2:B4)',
    firstClearXp: 100,
    repeatClearXp: 30,
  },
  {
    id: 6,
    title: '条件で判断せよ！',
    functionName: 'IF',
    description: 'IF関数で条件に応じた結果を表示しよう。',
    question: 'B2が100以上なら達成と表示してください。',
    difficulty: '初級',
    answer: '=IF(B2>=100,"達成","未達成")',
    firstClearXp: 100,
    repeatClearXp: 30,
  },
  {
    id: 7,
    title: '条件に合う数を数えよ！',
    functionName: 'COUNTIF',
    description: 'COUNTIF関数で条件に合う個数を数えよう。',
    question: '150より大きい売上の個数を求めてください。',
    difficulty: '初級',
    answer: '=COUNTIF(B2:B4,">150")',
    firstClearXp: 100,
    repeatClearXp: 30,
  },
]


function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [answer, setAnswer] = useState('')
const [selectedCell, setSelectedCell] = useState('A1')
const [cellValues, setCellValues] = useState<Record<string, string>>({})
const [, setResultCell] = useState('B5')
const [cellFormulas, setCellFormulas] = useState<Record<string, string>>({})
const [, setIsCorrect] = useState(false)
  const [xp, setXp] = useState(() => {
  const savedXp = localStorage.getItem('excel-quest-xp')
  return savedXp ? Number(savedXp) : 0
})
const [startTime, setStartTime] = useState<number | null>(null)
const [elapsedSeconds, setElapsedSeconds] = useState(0)
const [earnedXp, setEarnedXp] = useState(0)

const [currentQuestId, setCurrentQuestId] = useState<number | null>(null)

const [clearedQuests, setClearedQuests] = useState<number[]>(() => {
  const saved = localStorage.getItem('excel-quest-cleared')

  if (!saved) return []

  // 以前のバージョンの保存データに対応
  if (saved === 'true') return [1]

  try {
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed)
      ? parsed.filter((id: unknown) => typeof id === 'number')
      : []
  } catch {
    return []
  }
})
  const [message, setMessage] = useState('')


useEffect(() => {
  localStorage.setItem(
    'excel-quest-cleared',
    JSON.stringify(clearedQuests)
  )
}, [clearedQuests])

useEffect(() => {
  localStorage.setItem('excel-quest-xp', String(xp))
}, [xp])

  const level = Math.floor(xp / 100) + 1
  const currentQuest = quests.find(
  (quest) => quest.id === currentQuestId
)

  
const startQuest = (questId: number) => {
  setCurrentQuestId(questId)
  setAnswer('')
  setMessage('')
  setIsCorrect(false)
  setElapsedSeconds(0)
  setStartTime(Date.now())
  setCellValues({})
  setCellFormulas({})
  setScreen('quiz')
}

 
  
const checkAnswer = () => {
  const normalized = answer.replace(/\s/g, '').toUpperCase()

  const currentQuest = quests.find(
    (quest) => quest.id === currentQuestId
  )

  if (!currentQuest) {
    setMessage('クエスト情報が見つかりません。')
    return
  }

  if (normalized === currentQuest.answer) {
    setIsCorrect(true)
    setMessage('正解！よくできました！')

    const endTime = Date.now()
    const seconds = Math.floor(
      (endTime - (startTime ?? endTime)) / 1000
    )
    setElapsedSeconds(seconds)

    const alreadyCleared = clearedQuests.includes(currentQuest.id)

    const reward = alreadyCleared
      ? currentQuest.repeatClearXp
      : currentQuest.firstClearXp

    setEarnedXp(reward)
    setXp((current) => current + reward)

    if (!alreadyCleared) {
      setClearedQuests((current) => [
        ...current,
        currentQuest.id,
      ])
    }

    setScreen('result')
  } else {
    setMessage('残念！もう一度考えてみよう。')
  }
}



  const goHome = () => {
    setScreen('home')
  }

  return (
    <div className="app">
      <header className="header">
        <div className="logo">⚔️ EXCEL QUEST</div>

        <nav>
          <a href="#home" onClick={(e) => { e.preventDefault(); goHome() }}>ホーム</a>
          <a href="#map" onClick={(e) => { e.preventDefault(); setScreen('map') }}>冒険マップ</a>
        </nav>

        <div className="level">LV.{level}</div>
      </header>

      <main>
        {screen === 'home' && (
          <>
            <section className="hero">
              <p className="subtitle">YOUR EXCEL ADVENTURE BEGINS</p>
              <h1>Excelの世界を、冒険しよう。</h1>
              <p className="description">
                クエストに挑戦しながら、実践的なExcelスキルを身につけよう。
              </p>
              <button className="start-button" onClick={() => setScreen('map')}>
                冒険をはじめる →
              </button>
            </section>

            <section className="status">
              <div>
                <span>現在のレベル</span>
                <strong>レベル {level}</strong>
              </div>
              <div>
                <span>獲得経験値</span>
                <strong>{xp} XP</strong>
              </div>
              <div>
                <span>クリアしたクエスト</span>
               <strong>{clearedQuests.length} QUEST</strong>
              </div>
            </section>
          </>
        )}

        {screen === 'map' && (
          <section className="game-panel">
            <p className="section-label">ADVENTURE MAP</p>
            <h1>冒険の世界</h1>
            <p>挑戦するエリアを選択してください。</p>

            <button className="area-button" onClick={() => setScreen('quests')}>
              🌲 計算の森
              <span>クエストに挑戦する →</span>
            </button>

            <button className="back-button" onClick={goHome}>
              ← ホームに戻る
            </button>
          </section>
        )}

 
{screen === 'quests' && (
  <section className="game-panel">
    <p className="section-label">AREA 01</p>
    <h1>🌲 計算の森</h1>
    <p>Excelの基本的な計算関数を習得しよう。</p>

    {quests.map((quest) => (
      <div className="quest-card" key={quest.id}>
        <p>QUEST {String(quest.id).padStart(2, '0')}</p>
        <h2>{quest.title}</h2>
        <p>{quest.description}</p>
        <p>使用関数：{quest.functionName}</p>
        <p>難易度：{quest.difficulty}</p>

        <strong>
          報酬：{
            clearedQuests.includes(quest.id)
              ? quest.repeatClearXp
              : quest.firstClearXp
          } XP
        </strong>

        <button
          className="start-button"
          onClick={() => startQuest(quest.id)}
        >
          挑戦する →
        </button>

        {clearedQuests.includes(quest.id) && (
          <p>✓ クリア済み</p>
        )}
      </div>
    ))}

    <button className="back-button" onClick={() => setScreen('map')}>
      ← 冒険マップに戻る
    </button>
  </section>
)}


                {screen === 'quiz' && (
          <section className="game-panel">
            <p className="section-label">
              QUEST {String(currentQuest?.id ?? 0).padStart(2, '0')} / {currentQuest?.functionName} FUNCTION
            </p>

<h1>{currentQuest?.title}</h1>
<p>{currentQuest?.question}</p>

<div className="cell-address">
  {selectedCell}
</div>

<input
  className="answer-input"
  type="text"
  value={cellFormulas[selectedCell] ?? ''}
  readOnly
  placeholder="数式バー"
 />

<table className="excel-table">
  <thead>
    <tr>
      <th></th>
      <th>A</th>
      <th>B</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th>1</th>
      <td onClick={() => setSelectedCell('A1')} className={selectedCell === 'A1' ? 'selected-cell' : ''}>商品</td>
      <td onClick={() => setSelectedCell('B1')} className={selectedCell === 'B1' ? 'selected-cell' : ''}>売上</td>
    </tr>
    <tr>
      <th>2</th>
      <td onClick={() => setSelectedCell('A2')} className={selectedCell === 'A2' ? 'selected-cell' : ''}>商品A</td>
      <td onClick={() => setSelectedCell('B2')} className={selectedCell === 'B2' ? 'selected-cell' : ''}>120</td>
    </tr>
    <tr>
      <th>3</th>
      <td onClick={() => setSelectedCell('A3')} className={selectedCell === 'A3' ? 'selected-cell' : ''}>商品B</td>
      <td onClick={() => setSelectedCell('B3')} className={selectedCell === 'B3' ? 'selected-cell' : ''}>180</td>
    </tr>
    <tr>
      <th>4</th>
      <td onClick={() => setSelectedCell('A4')} className={selectedCell === 'A4' ? 'selected-cell' : ''}>商品C</td>
      <td onClick={() => setSelectedCell('B4')} className={selectedCell === 'B4' ? 'selected-cell' : ''}>200</td>
    </tr>
    <tr>
      <th>5</th>
      <td
  onClick={() => setSelectedCell('A5')}
  className={selectedCell === 'A5' ? 'selected-cell' : ''}
>
  {cellValues['A5'] ?? ''}
</td>
          <td
       onClick={() => setSelectedCell('B5')}
       className={selectedCell === 'B5' ? 'selected-cell' : ''}
     >
       {cellValues['B5'] ?? ''}
     </td>
    </tr>
  </tbody>
</table>

            <p>売上の合計を求めるExcelの数式を入力してください。</p>

            <input
  className="answer-input"
  type="text"
  value={answer}
  onChange={(e) => setAnswer(e.target.value)}
  
onKeyDown={(e) => {
  if (e.key === 'Enter') {
    const formula = answer.trim().toUpperCase()
    let result = ''

    if (formula === '=SUM(B2:B4)') {
      result = '500'
    } else if (formula === '=AVERAGE(B2:B4)') {
      result = '166.67'
    } else if (formula === '=MAX(B2:B4)') {
      result = '200'
    } else if (formula === '=MIN(B2:B4)') {
      result = '120'
      } else if (formula === '=COUNT(B2:B4)') {
  result = '3'
  } else if (formula === '=IF(B2>=100,"達成","未達成")') {
  result = '達成'
  } else if (formula === '=COUNTIF(B2:B4,">150")') {
  result = '2'
    } else {
      result = '数式を確認してね'
    }

    if (result !== '数式を確認してね') {
      setCellFormulas((current) => ({
        ...current,
        [selectedCell]: answer.trim(),
      }))
    }

    setCellValues((current) => ({
      ...current,
      [selectedCell]: result,
    }))

    setResultCell(selectedCell)
  }
}}

  placeholder="例：=SUM(B2:B4)"
/>

            <button className="start-button" onClick={checkAnswer}>
              回答する
            </button>

            {message && <p className="feedback">{message}</p>}

            <button className="back-button" onClick={() => setScreen('quests')}>
              ← クエスト一覧に戻る
            </button>
          </section>
        )}

        {screen === 'result' && (
          <section className="game-panel result-panel">
            <p className="section-label">QUEST CLEAR</p>
            <h1>🎉 クエストクリア！</h1>
            <p>SUM関数の問題に正解しました！</p>
            <p>クリアタイム：{elapsedSeconds}秒</p>

            <div className="reward">
              <span>獲得経験値</span>
              <strong>{earnedXp} XP</strong>
            </div>

            <p>現在のレベル：LV.{level}</p>
            <p>合計経験値：{xp} XP</p>

            <button className="start-button" onClick={() => setScreen('quests')}>
              クエスト一覧へ →
            </button>

            <button className="back-button" onClick={goHome}>
              ホームに戻る
            </button>
          </section>
        )}
      </main>

      <footer>
        EXCEL QUEST © 2026
      </footer>
    </div>
  )
}

export default App
