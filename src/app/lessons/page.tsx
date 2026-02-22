export default function Lessons() {
  const courses = [
    {
      id: "piano",
      title: "鋼琴教學 (Piano)",
      description: "從基礎指法、讀譜，到進階曲目詮釋。適合各個年齡層的學生。",
      fees: [
        { level: "初級", price: "$1,500 / 50分鐘" },
        { level: "中級", price: "$1,800 / 50分鐘" },
        { level: "高級", price: "$2,200 / 50分鐘" },
      ],
    },
    {
      id: "violin",
      title: "小提琴教學 (Violin)",
      description: "強調正確姿勢與音準訓練，培養優美的音色與音樂感。",
      fees: [
        { level: "初級", price: "$1,600 / 50分鐘" },
        { level: "中級", price: "$1,900 / 50分鐘" },
        { level: "高級", price: "$2,300 / 50分鐘" },
      ],
    },
    {
      id: "cello",
      title: "大提琴教學 (Cello)",
      description: "低調優雅的大提琴，適合喜歡溫暖音色的你。針對基礎音準與運弓技巧。",
      fees: [
        { level: "初級", price: "$1,600 / 50分鐘" },
        { level: "中級", price: "$1,900 / 50分鐘" },
        { level: "高級", price: "$2,300 / 50分鐘" },
      ],
    },
  ];

  return (
    <div className="space-y-12">
      <section className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">課程與費用</h1>
        <p className="text-xl text-gray-600">透明的收費標準，高品質的教學內容。</p>
      </section>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course) => (
          <div key={course.id} className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100 flex flex-col">
            <div className="bg-blue-50 p-6 flex-grow">
              <h2 className="text-2xl font-bold text-blue-800 mb-2">{course.title}</h2>
              <p className="text-gray-700 leading-relaxed">{course.description}</p>
            </div>
            <div className="p-6 bg-gray-50 border-t border-gray-200">
              <h3 className="font-semibold text-gray-800 mb-4 border-b pb-2">收費標準</h3>
              <ul className="space-y-3">
                {course.fees.map((fee, idx) => (
                  <li key={idx} className="flex justify-between items-center text-sm">
                    <span className="font-medium text-gray-600 bg-gray-200 px-2 py-1 rounded">{fee.level}</span>
                    <span className="font-bold text-gray-800">{fee.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <section className="mt-12 bg-blue-50 p-8 rounded-lg text-center">
        <h2 className="text-2xl font-bold text-blue-900 mb-4">想要開始學習嗎？</h2>
        <p className="text-blue-800 mb-6">歡迎預約試上課程，讓我們一起討論適合您的學習計畫。</p>
        <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-md">
          立即預約
        </button>
      </section>
    </div>
  );
}
