export default function Result() {
  return (
    <main className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-center p-8 font-mono text-white">
      <section className="flex flex-1 flex-col items-center justify-center">
        <div className="text-9xl text-yellow-500 drop-shadow-[0_0_20px_rgba(234,179,8,0.8)] font-bold">
          A
        </div>
        <p className="mt-10 text-xl font-bold text-green-400">
          考核结束。特工，To be continued...
        </p>
      </section>

      <div className="flex w-full max-w-xl gap-4">
        <button
          type="button"
          className="flex-1 border-4 border-red-800 bg-red-600 p-4 font-bold text-white shadow-[6px_6px_0_0_rgba(0,0,0,0.7)] hover:bg-red-500 active:translate-y-1"
        >
          重新报到
        </button>
        <button
          type="button"
          className="flex-1 border-4 border-blue-800 bg-blue-600 p-4 font-bold text-white shadow-[6px_6px_0_0_rgba(0,0,0,0.7)] hover:bg-blue-500 active:translate-y-1"
        >
          点赞 👍
        </button>
      </div>
    </main>
  )
}
