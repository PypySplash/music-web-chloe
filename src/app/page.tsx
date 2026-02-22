import Image from "next/image";

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">歡迎來到我的音樂教室</h1>
        <p className="text-xl text-gray-600">專業鋼琴、小提琴、大提琴教學</p>
      </section>

      <section className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-800">關於我</h2>
          <p className="text-gray-600 leading-relaxed">
            你好，我是[您的名字]。我有超過10年的音樂教學經驗，畢業於[您的學校]。
            我致力於培養學生對音樂的熱愛，並提供紮實的技巧訓練。
            無論你是初學者還是想要精進琴藝，我都歡迎你的加入。
          </p>
          <div className="space-y-2">
            <h3 className="font-semibold text-gray-800">經歷與背景：</h3>
            <ul className="list-disc list-inside text-gray-600">
              <li>某某音樂大學 鋼琴演奏碩士</li>
              <li>曾任某某樂團 首席大提琴手</li>
              <li>多次指導學生獲得國內外音樂比賽獎項</li>
            </ul>
          </div>
        </div>
        <div className="relative h-64 md:h-96 rounded-lg overflow-hidden shadow-lg bg-gray-200">
          {/* Replace with your photo */}
          <div className="absolute inset-0 flex items-center justify-center text-gray-500">
            [個人照片 placeholder]
          </div>
        </div>
      </section>

      <section className="bg-gray-50 p-8 rounded-lg shadow-sm">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">為什麼選擇我的課程？</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center space-y-2">
            <div className="text-4xl">🎵</div>
            <h3 className="font-semibold text-lg">客製化教學</h3>
            <p className="text-gray-600 text-sm">針對每位學生的程度與目標，量身打造專屬課程。</p>
          </div>
          <div className="text-center space-y-2">
            <div className="text-4xl">🏆</div>
            <h3 className="font-semibold text-lg">豐富演出經驗</h3>
            <p className="text-gray-600 text-sm">定期舉辦學生發表會，提供舞台展現學習成果。</p>
          </div>
          <div className="text-center space-y-2">
            <div className="text-4xl">❤️</div>
            <h3 className="font-semibold text-lg">耐心指導</h3>
            <p className="text-gray-600 text-sm">著重基礎訓練與音樂性培養，讓學習過程充滿樂趣。</p>
          </div>
        </div>
      </section>
    </div>
  );
}
