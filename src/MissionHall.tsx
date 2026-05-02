import cocktails from './data/cocktails.json'

type Props = {
  onSelectMission: (cocktailId: string) => void
  onFinishMission: () => void
}

export default function MissionHall({ onSelectMission, onFinishMission }: Props) {
  return (
    <main className="min-h-screen bg-gray-900 px-4 py-12 font-mono text-white">
      <h1 className="mb-10 text-center text-5xl font-black text-white">任务大厅</h1>

      <section className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto p-4">
        {cocktails.map((cocktail) => (
          <button
            key={cocktail.id}
            type="button"
            onClick={() => onSelectMission(cocktail.id)}
            className="bg-gray-800 border-4 border-gray-500 p-6 flex flex-col items-center justify-center hover:bg-gray-700 cursor-pointer active:translate-y-1 shadow-[8px_8px_0_0_rgba(0,0,0,0.65)] min-h-40 text-white"
          >
            <span className="mb-4 text-4xl">🍸</span>
            <span className="text-xl font-black">{cocktail.nameZh}</span>
            <span className="mt-2 text-sm font-bold text-gray-300">{cocktail.nameEn}</span>
          </button>
        ))}
      </section>

      <button
        type="button"
        onClick={onFinishMission}
        className="mt-8 px-8 py-4 bg-purple-600 border-4 border-purple-800 text-white font-bold text-xl hover:bg-purple-500 active:translate-y-1 mx-auto block"
      >
        结束考核，生成特工档案
      </button>
    </main>
  )
}
