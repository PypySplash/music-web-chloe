export default function StudentShowcase() {
  const concerts = [
    { id: 1, title: '2025年夏季音樂會', date: '2025-07-15', description: '學生們展現一年來的學習成果。' },
    { id: 2, title: '2024年聖誕演奏會', date: '2024-12-20', description: '充滿溫馨氣氛的節日音樂會。' },
  ];

  const classHighlights = [
    { id: 1, name: '小明 - 鋼琴初學', description: '專注練習指法' },
    { id: 2, name: '小美 - 小提琴', description: '拉奏巴哈小步舞曲' },
  ];

  return (
    <div className="space-y-12">
      <section className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900 border-b pb-4">學生風采</h1>
        <p className="text-gray-600">這是我的學生們努力練習與演出的成果展示。</p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">歷年音樂會</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {concerts.map((concert) => (
            <div key={concert.id} className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100">
              <div className="bg-gray-200 aspect-video flex items-center justify-center text-gray-500">
                [音樂會影片/照片 placeholder]
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800">{concert.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{concert.date}</p>
                <p className="text-gray-600 mt-4">{concert.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">上課剪影</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {classHighlights.map((item) => (
            <div key={item.id} className="group relative aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all">
              <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                [照片 placeholder]
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="font-semibold">{item.name}</p>
                <p className="text-xs">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
