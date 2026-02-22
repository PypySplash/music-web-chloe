export default function Gallery() {
  const photos = [
    { id: 1, title: '教學照片 1' },
    { id: 2, title: '教學照片 2' },
    { id: 3, title: '個人演出 1' },
    { id: 4, title: '個人演出 2' },
    { id: 5, title: '比賽照片' },
    { id: 6, title: '生活照' },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-900 border-b pb-4">相簿</h1>
      <p className="text-gray-600">這裡收集了一些教學與演出的精彩瞬間。</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {photos.map((photo) => (
          <div key={photo.id} className="relative aspect-square bg-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="absolute inset-0 flex items-center justify-center text-gray-500">
              [照片 placeholder]
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white p-2 text-sm text-center">
              {photo.title}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
