import { useState } from 'react'
import cocktails from './data/cocktails.json'

type Props = {
  cocktailId: string
  onBack: () => void
}

type Stamp = 'PASS' | 'FAIL' | null

const materialEmojiMap: Record<string, string> = {
  冰块: '🧊',
  金酒: '🍾',
  汤力水: '🥤',
  柠檬片: '🍋',
  搅拌棒: '🥢',
  伏特加: '🍶',
  樱桃: '🍒',
  干姜水: '🫚',
  调酒壶: '🫖',
  柠檬汁: '🧃',
  砂糖: '🧂',
  摇匀动作: '🔄',
  滤冰器: '🧊',
  苏打水: '🥤',
  长饮杯: '🥛',
  可乐: '🥤',
  朗姆酒: '🥃',
  橙汁: '🍊',
  咖啡酒: '☕',
  柠檬角: '🍋',
  牛奶: '🥛',
  香槟: '🍾',
}

export default function Workspace({ cocktailId, onBack }: Props) {
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [stamp, setStamp] = useState<Stamp>(null)
  const [attemptCount, setAttemptCount] = useState(0)

  const currentCocktail = cocktails.find((cocktail) => cocktail.id === cocktailId) ?? cocktails[0]
  const isFinalReview = stamp === 'PASS' || (stamp === 'FAIL' && attemptCount >= 1)
  const canRetry = stamp === 'FAIL' && attemptCount === 0

  const handleSelectMaterial = (material: string) => {
    if (isFinalReview) return
    setSelectedItems((currentItems) => [...currentItems, material])
    setStamp(null)
  }

  const handleClear = () => {
    if (isFinalReview) return
    setSelectedItems([])
    setStamp(null)
  }

  const handleRetry = () => {
    setSelectedItems([])
    setStamp(null)
    setAttemptCount((currentCount) => currentCount + 1)
  }

  const handleMix = () => {
    const isCorrect =
      selectedItems.length === currentCocktail.correctSequence.length &&
      selectedItems.every((item, index) => item === currentCocktail.correctSequence[index])

    setStamp(isCorrect ? currentCocktail.feedback.success : currentCocktail.feedback.fail)
  }

  return (
    <main className="relative min-h-screen bg-gray-900 flex flex-col pb-24 font-mono text-white overflow-hidden">
      <style>
        {`
          @keyframes stamp-smash {
            0% { transform: translate(-50%, -50%) scale(3) rotate(-12deg); opacity: 0; }
            55% { transform: translate(-50%, -50%) scale(0.82) rotate(-12deg); opacity: 1; }
            72% { transform: translate(-50%, -50%) scale(1.08) rotate(-12deg); opacity: 1; }
            100% { transform: translate(-50%, -50%) scale(1) rotate(-12deg); opacity: 1; }
          }

          .stamp-smash {
            animation: stamp-smash 360ms cubic-bezier(0.16, 1, 0.3, 1);
          }
        `}
      </style>

      {stamp && (
        <div
          key={`${stamp}-${selectedItems.join('-')}`}
          className={`stamp-smash fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 border-8 px-8 py-6 text-6xl font-bold -rotate-12 bg-black/80 ${
            stamp === 'PASS' ? 'text-green-500 border-green-500' : 'text-red-500 border-red-500'
          }`}
        >
          {stamp}
        </div>
      )}

      <section className="min-h-[40vh] border-4 border-dashed border-yellow-600 bg-black m-4 p-4 flex flex-wrap gap-2 content-start">
        {selectedItems.length === 0 ? (
          <div className="flex min-h-[26vh] w-full items-center justify-center text-gray-500">
            等待放入物料...
          </div>
        ) : (
          selectedItems.map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="h-20 w-20 border-4 border-yellow-600 bg-gray-800 flex flex-col items-center justify-center shadow-[4px_4px_0_0_rgba(202,138,4,0.35)]"
            >
              <span className="text-2xl">{materialEmojiMap[item] ?? '📦'}</span>
              <span className="mt-1 text-xs text-yellow-100">{item}</span>
            </div>
          ))
        )}

        {isFinalReview && (
          <div className="mt-4 w-full border-4 border-yellow-600 bg-yellow-950 p-4 text-yellow-300 shadow-[6px_6px_0_0_rgba(202,138,4,0.35)]">
            <p className="mb-3 text-lg font-black">教学复盘：正确配方顺序</p>
            <p className="text-xl font-black leading-relaxed">
              {currentCocktail.correctSequence.join(' → ')}
            </p>
          </div>
        )}
      </section>

      <section className="flex-1 bg-gray-800 border-t-4 border-gray-600 p-4 overflow-y-auto">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-white">{currentCocktail.nameZh}</h1>
            <p className="mt-1 text-sm text-gray-400">{currentCocktail.nameEn}</p>
          </div>
          <button
            type="button"
            onClick={onBack}
            className="border-4 border-gray-500 bg-gray-700 px-4 py-2 text-sm font-bold text-white hover:bg-gray-600 active:translate-y-1"
          >
            返回
          </button>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {currentCocktail.materials.map((material) => (
            <button
              key={material}
              type="button"
              onClick={() => handleSelectMaterial(material)}
              disabled={isFinalReview}
              className="aspect-square border-4 border-gray-500 bg-gray-700 p-2 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-600 active:translate-y-1 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-gray-700"
            >
              <span className="text-3xl">{materialEmojiMap[material] ?? '📦'}</span>
              <span className="mt-2 text-xs font-bold text-white">{material}</span>
            </button>
          ))}
        </div>
      </section>

      {canRetry && (
        <button
          type="button"
          onClick={handleRetry}
          className="fixed bottom-28 right-4 z-40 border-4 border-gray-500 bg-gray-700 p-4 font-bold text-white shadow-[6px_6px_0_0_rgba(0,0,0,0.7)] hover:bg-gray-600 active:translate-y-1"
        >
          重来一次
        </button>
      )}

      {!isFinalReview && (
        <footer className="fixed bottom-0 left-0 right-0 z-10 flex gap-4 border-t-4 border-gray-600 bg-black p-4">
          <button
            type="button"
            onClick={handleClear}
            className="flex-1 border-4 border-gray-500 bg-gray-700 p-4 font-bold text-white hover:bg-gray-600 active:translate-y-1"
          >
            清理吧台
          </button>
          {!canRetry && (
            <button
              type="button"
              onClick={handleMix}
              className="flex-1 border-4 border-green-700 bg-green-500 p-4 font-bold text-black shadow-[4px_4px_0_0_rgba(34,197,94,0.35)] hover:bg-green-400 active:translate-y-1"
            >
              开始调制
            </button>
          )}
        </footer>
      )}
    </main>
  )
}
