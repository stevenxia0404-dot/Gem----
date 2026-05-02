type Props = {
  onLogin: () => void
}

export default function Home({ onLogin }: Props) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 to-green-900 px-4">
      <section className="w-full max-w-md bg-black border-4 border-green-500 p-8 shadow-[8px_8px_0_0_rgba(0,255,0,0.3)]">
        <h1 className="mb-8 text-center font-mono text-2xl font-bold text-green-400">
          云端特勤局学院 - 身份验证
        </h1>

        <div className="space-y-5 font-mono">
          <label className="block text-green-400">
            <span className="mb-2 block text-sm">姓名</span>
            <input
              type="text"
              className="w-full border-2 border-green-500 bg-black px-4 py-3 text-green-400 outline-none placeholder:text-green-800 focus:border-green-300"
              placeholder="请输入姓名"
            />
          </label>

          <label className="block text-green-400">
            <span className="mb-2 block text-sm">工号</span>
            <input
              type="text"
              className="w-full border-2 border-green-500 bg-black px-4 py-3 text-green-400 outline-none placeholder:text-green-800 focus:border-green-300"
              placeholder="请输入工号"
            />
          </label>
        </div>

        <button
          type="button"
          onClick={onLogin}
          className="mt-8 w-full border-2 border-green-500 bg-green-500 px-6 py-3 font-mono font-bold text-black shadow-[4px_4px_0_0_rgba(0,255,0,0.25)] transition-transform hover:bg-green-400 active:translate-y-1"
        >
          登录
        </button>
      </section>
    </main>
  )
}
