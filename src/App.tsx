function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8 bg-orange-50 px-4">
      <h1 className="text-3xl font-bold text-gray-800">今日のごはん何にする？</h1>
      <div className="flex flex-col gap-4 w-full max-w-xs">
        <button
          type="button"
          className="w-full rounded-lg bg-orange-500 py-3 text-white font-semibold shadow hover:bg-orange-600 transition"
        >
          ルームを作る
        </button>
        <button
          type="button"
          className="w-full rounded-lg bg-white py-3 text-orange-500 font-semibold border border-orange-500 shadow hover:bg-orange-50 transition"
        >
          ルームに参加する
        </button>
      </div>
    </div>
  )
}

export default App
