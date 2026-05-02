type Props = {
  countdown: number | null
  onConfirm: () => void
  onBackToHome: () => void
}

export default function Briefing({ countdown, onConfirm, onBackToHome }: Props) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-900 px-4 font-mono text-yellow-100">
      <section className="text-center">
        <div className="w-72 h-72 bg-yellow-600 border-4 border-yellow-800 shadow-[8px_8px_0_0_rgba(0,0,0,0.7)] flex flex-col items-center justify-center">
          <span className="mb-6 text-6xl">📁</span>
          <h1 className="text-3xl font-black text-yellow-950">绝密简报</h1>
          <p className="mt-4 text-lg font-bold text-yellow-900">
            {countdown === null ? '等待确认' : `倒计时 ${countdown}`}
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={onBackToHome}
            className="border-4 border-gray-600 bg-gray-800 p-4 font-bold text-white shadow-[6px_6px_0_0_rgba(0,0,0,0.7)] hover:bg-gray-700 active:translate-y-1"
          >
            返回登录
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="bg-red-600 border-4 border-red-800 text-white p-4 font-bold shadow-[6px_6px_0_0_rgba(0,0,0,0.7)] hover:bg-red-500 active:translate-y-1"
          >
            确认接收
          </button>
        </div>
      </section>
    </main>
  )
}
