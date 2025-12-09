
import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { TemplateSelector } from './components/TemplateSelector';
import { Button } from './components/Button';
import { ThemeType, AspectRatio, GeneratedImage, GenerationConfig } from './types';
import { ASPECT_RATIOS, ART_STYLES } from './constants';
import { generateFestiveImage } from './services/geminiService';

const Couplet = ({ text, side }: { text: string, side: 'left' | 'right' }) => (
  <div className={`hidden xl:flex fixed top-48 ${side === 'left' ? 'left-1' : 'right-1'} z-20 flex-col items-center gap-1 hover:scale-105 transition-transform duration-300`}>
    <div className="w-2 h-16 bg-gradient-to-b from-yellow-600 to-yellow-400"></div>
    <div className="bg-red-800 border-2 border-yellow-400 rounded-lg shadow-2xl flex flex-col items-center py-6 px-3 space-y-4">
      <div className="text-2xl text-yellow-500">⚜️</div>
      {text.split(' ').map((word, i) => (
         <div key={i} className="w-12 h-12 rounded-full bg-red-700 border border-yellow-500/30 flex items-center justify-center shadow-inner">
           <span className="text-yellow-300 font-serif font-bold text-2xl drop-shadow-sm">{word}</span>
         </div>
      ))}
      <div className="text-2xl text-yellow-500 transform rotate-180">⚜️</div>
    </div>
    <div className="flex flex-col items-center -mt-2">
       {/* Tassel */}
       <div className="w-8 h-8 rounded-full bg-red-700 border border-yellow-400 flex items-center justify-center relative z-10">
         <span className="text-xs text-yellow-200">福</span>
       </div>
       <div className="w-14 h-24 bg-red-600/80 rounded-b-xl clip-tassel mt-[-10px]"></div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeType>('tet');
  const [prompt, setPrompt] = useState<string>('');
  // Set default Aspect Ratio to 3:4 (Portrait)
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('3:4');
  // Set default Style to realistic
  const [selectedStyle, setSelectedStyle] = useState<string>('realistic');
  const [isHighQuality, setIsHighQuality] = useState<boolean>(false);
  const [numberOfImages, setNumberOfImages] = useState<number>(2);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  
  // State for API Keys
  const [hasSystemKey, setHasSystemKey] = useState<boolean>(false);
  
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  // Stores all history
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  // Stores the specific images from the latest generation for the main view
  const [latestBatch, setLatestBatch] = useState<GeneratedImage[]>([]);
  
  // For Modal View
  const [viewingImage, setViewingImage] = useState<GeneratedImage | null>(null);

  // Check for system/environment key (Dev environment specific)
  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio) {
        try {
          const hasKey = await window.aistudio.hasSelectedApiKey();
          setHasSystemKey(hasKey);
        } catch (e) {
          console.error("Error checking API key:", e);
        }
      }
    };
    checkKey();
  }, []);

  const handleApiKeySetup = async () => {
    if (window.aistudio) {
      try {
        await window.aistudio.openSelectKey();
        // Assuming success as per guidelines to avoid race condition
        setHasSystemKey(true);
        if (error && error.includes('API Key')) {
          setError(null);
        }
        
        // Double check just in case, but don't block
        window.aistudio.hasSelectedApiKey().then(hasKey => {
             if (!hasKey) {
                 // If specifically returned false, maybe user cancelled, but we already assumed true.
                 // We can silently update.
                 setHasSystemKey(false);
             }
        });

      } catch (e) {
        console.error("Error selecting API key:", e);
        setHasSystemKey(false);
      }
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (e.g., max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError("Kích thước ảnh quá lớn (Max 5MB)");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearUploadedImage = () => {
    setUploadedImage(null);
  };

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) {
      setError("Vui lòng nhập mô tả hoặc chọn mẫu!");
      return;
    }

    setLoading(true);
    setError(null);
    setLatestBatch([]); 

    try {
      const config: GenerationConfig = {
        prompt,
        aspectRatio,
        isHighQuality,
        referenceImage: uploadedImage || undefined,
        numberOfImages,
        style: selectedStyle
      };

      const imageUrls = await generateFestiveImage(config);
      
      const timestamp = Date.now();
      const newImages: GeneratedImage[] = imageUrls.map((url, index) => ({
        id: `${timestamp}-${index}`,
        url: url,
        prompt: prompt,
        theme: theme,
        timestamp: timestamp
      }));

      if (newImages.length > 0) {
        setLatestBatch(newImages);
        setGeneratedImages(prev => [...newImages, ...prev]);
      }

    } catch (err: any) {
      console.error(err);
      let errorMessage = "Đã xảy ra lỗi khi tạo ảnh. Vui lòng thử lại.";
      
      if (err.message) {
         if (err.message.includes('API key') || err.message.includes('403') || err.message.includes('401')) {
           errorMessage = "API Key không hợp lệ hoặc đã hết hạn.";
           if (window.aistudio) {
               setHasSystemKey(false);
           }
         } else if (err.message.includes('Requested entity was not found')) {
           errorMessage = "Lỗi kết nối API. Vui lòng kiểm tra lại Key.";
           setHasSystemKey(false); 
         } else {
           errorMessage = err.message;
         }
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [prompt, aspectRatio, isHighQuality, theme, uploadedImage, hasSystemKey, numberOfImages, selectedStyle]);

  const downloadImage = (url: string, id: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `mima-festive-gen-${id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Determine key status for UI
  const isKeyActive = hasSystemKey || !!process.env.API_KEY;

  return (
    <div className={`min-h-screen relative transition-colors duration-1000 ${
      theme === 'noel' 
        ? 'bg-gradient-to-br from-blue-900 via-blue-800 to-slate-200' 
        : 'bg-gradient-to-br from-orange-100 via-red-50 to-yellow-100'
    }`}>
      
      {/* Couplets for Tet Theme */}
      {theme === 'tet' && (
        <>
          <Couplet text="CUNG CHÚC TÂN XUÂN" side="left" />
          <Couplet text="VẠN SỰ NHƯ Ý" side="right" />
        </>
      )}

      <div className="relative z-10">
        <Header currentTheme={theme} onToggleTheme={setTheme} />

        <main className="w-full mx-auto p-4 md:p-8 xl:px-36 transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Panel: Controls */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Template Selector */}
              <TemplateSelector 
                theme={theme} 
                onSelect={(tpl) => setPrompt(tpl.prompt)} 
              />

              {/* Manual Controls */}
              <div className="bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/50 space-y-6">
                
                {/* API Key Management */}
                <div className={`rounded-xl p-4 border transition-colors ${
                  isKeyActive 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-white border-gray-200'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                        isKeyActive ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'
                      }`}>
                        {isKeyActive ? '🔑' : '🔒'}
                      </div>
                      <h4 className="font-bold text-gray-800 text-sm">Cài đặt API Key</h4>
                    </div>
                    
                    {/* Only show system connect button if in AI Studio environment */}
                    {window.aistudio && (
                       <button
                        onClick={handleApiKeySetup}
                        className="text-xs text-blue-600 hover:underline"
                       >
                         {hasSystemKey ? 'Đổi Key' : 'Kết nối Auto'}
                       </button>
                    )}
                  </div>

                  {isKeyActive && (
                    <p className="text-xs text-green-600 mt-1 pl-10">
                      ✅ Đã sẵn sàng tạo ảnh
                    </p>
                  )}
                  {!isKeyActive && window.aistudio && (
                     <div className="pl-10">
                         {/* Removed warning message as requested */}
                     </div>
                  )}
                  {!isKeyActive && !window.aistudio && (
                      <p className="text-xs text-gray-500 mt-1 pl-10">
                         Không tìm thấy API Key trong môi trường.
                      </p>
                  )}
                </div>

                {/* Image Upload Area */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Ảnh tham khảo (Tùy chọn)
                  </label>
                  
                  {!uploadedImage ? (
                    <div 
                      className={`relative border-2 border-dashed rounded-xl p-4 transition-colors text-center cursor-pointer group hover:bg-white ${theme === 'noel' ? 'border-blue-300 hover:border-blue-500 bg-blue-50/50' : 'border-red-300 hover:border-red-500 bg-red-50/50'}`}
                    >
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleImageUpload}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <div className="flex flex-col items-center justify-center text-gray-500 group-hover:text-gray-700">
                        <span className="text-3xl mb-2">📤</span>
                        <span className="text-sm font-medium">Tải ảnh nhân vật/bối cảnh lên</span>
                      </div>
                    </div>
                  ) : (
                    <div className="relative rounded-xl overflow-hidden border border-gray-200 group h-40 bg-gray-100 flex items-center justify-center">
                      <img src={uploadedImage} alt="Uploaded" className="h-full w-full object-cover opacity-90" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button 
                          onClick={clearUploadedImage}
                          className="bg-white text-red-600 px-4 py-2 rounded-full font-medium hover:bg-red-50 transition-colors shadow-lg flex items-center gap-2"
                        >
                           <span>🗑️</span> Xóa ảnh
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Mô tả ý tưởng của bạn
                  </label>
                  <textarea
                    className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-opacity-50 focus:border-transparent outline-none transition-all resize-none h-32 text-gray-700 bg-white"
                    placeholder={uploadedImage ? "Ví dụ: Biến nhân vật trong ảnh thành ông già Noel..." : "Ví dụ: Một chú mèo con đội mũ len đỏ ngồi bên lò sưởi..."}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    style={theme === 'noel' ? { '--tw-ring-color': '#3b82f6' } as any : { '--tw-ring-color': '#dc2626' } as any}
                  />
                </div>
                
                {/* NEW: Style Selector */}
                <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phong cách nghệ thuật
                  </label>
                  <select
                      value={selectedStyle}
                      onChange={(e) => setSelectedStyle(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-opacity-50"
                      style={theme === 'noel' ? { '--tw-ring-color': '#3b82f6' } as any : { '--tw-ring-color': '#dc2626' } as any}
                    >
                      {ART_STYLES.map(style => (
                        <option key={style.value} value={style.value}>{style.label}</option>
                      ))}
                    </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Tỉ lệ khung hình
                    </label>
                    <select
                      value={aspectRatio}
                      onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
                      className="w-full p-2.5 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-opacity-50"
                      style={theme === 'noel' ? { '--tw-ring-color': '#3b82f6' } as any : { '--tw-ring-color': '#dc2626' } as any}
                    >
                      {ASPECT_RATIOS.map(ratio => (
                        <option key={ratio.value} value={ratio.value}>{ratio.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Số lượng ảnh
                    </label>
                    <select
                      value={numberOfImages}
                      onChange={(e) => setNumberOfImages(Number(e.target.value))}
                      className="w-full p-2.5 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-opacity-50"
                      style={theme === 'noel' ? { '--tw-ring-color': '#3b82f6' } as any : { '--tw-ring-color': '#dc2626' } as any}
                    >
                      <option value={1}>1 Ảnh</option>
                      <option value={2}>2 Ảnh (Mặc định)</option>
                      <option value={3}>3 Ảnh</option>
                      <option value={4}>4 Ảnh</option>
                    </select>
                  </div>
                </div>

                <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tùy chọn nâng cao
                  </label>
                  <div className="flex items-center space-x-2 mt-2">
                    <input 
                      type="checkbox" 
                      id="hq-mode"
                      checked={isHighQuality}
                      onChange={(e) => {
                        setIsHighQuality(e.target.checked);
                      }}
                      className={`w-5 h-5 rounded border-gray-300 focus:ring-2 flex-shrink-0 ${theme === 'noel' ? 'text-blue-600 focus:ring-blue-500' : 'text-red-600 focus:ring-red-500'}`}
                    />
                    <label htmlFor="hq-mode" className="text-sm text-gray-600 select-none cursor-pointer leading-tight">
                      Chất Lượng Cao (Dùng mẫu Pro)
                    </label>
                  </div>
                </div>

                {error && (
                  <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 flex items-center">
                    <span className="mr-2">⚠️</span>
                    {error}
                  </div>
                )}

                <Button 
                  onClick={handleGenerate} 
                  isLoading={loading} 
                  theme={theme}
                  className={`w-full py-3 text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 ${theme === 'noel' ? 'bg-blue-600 hover:bg-blue-700' : ''}`}
                >
                  {loading ? `Đang vẽ (Tạo ${numberOfImages} ảnh)...` : 'Tạo Ảnh Ngay ✨'}
                </Button>
              </div>
            </div>

            {/* Right Panel: Display & Gallery */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              
              {/* Main Image Display Area */}
              <div className={`relative w-full min-h-[500px] rounded-2xl p-4 transition-all duration-300 ${latestBatch.length === 0 ? 'bg-white/50 border-4 border-dashed border-white/60 flex items-center justify-center backdrop-blur-sm' : ''}`}>
                
                {/* Empty State */}
                {!loading && latestBatch.length === 0 && (
                  <div className="text-center text-gray-500">
                    <span className="text-8xl mb-4 block drop-shadow-md">
                      {theme === 'noel' ? '⛄' : '🎐'}
                    </span>
                    <p className="text-2xl font-bold font-serif mb-2 text-gray-700">Tác phẩm của bạn sẽ hiện ở đây</p>
                    <p className="text-sm">Chọn mẫu "Đường Hoa Xuân" hoặc "Đi Chùa" và tải ảnh lên để thử ngay!</p>
                  </div>
                )}

                {/* Loading State */}
                {loading && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm z-20 rounded-2xl">
                     <div className={`w-16 h-16 border-4 border-t-transparent rounded-full animate-spin mb-4 ${theme === 'noel' ? 'border-blue-600' : 'border-red-600'}`}></div>
                     <p className="text-gray-700 font-bold text-lg">AI đang vẽ {numberOfImages} tác phẩm cho bạn...</p>
                     <p className="text-sm text-gray-500 mt-2">Đang xử lý ảnh tải lên và ghép cảnh {theme === 'noel' ? 'tuyết trắng' : 'hoa xuân'}...</p>
                  </div>
                )}

                {/* Result Grid */}
                {latestBatch.length > 0 && !loading && (
                  <div className={`grid gap-4 h-full ${
                    latestBatch.length === 1 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
                  }`}>
                    {latestBatch.map((img) => (
                      <div key={img.id} className="relative group bg-white rounded-xl overflow-hidden shadow-2xl hover:scale-[1.02] transition-all duration-300 border-2 border-white">
                        <img 
                          src={img.url} 
                          alt={img.prompt} 
                          className="w-full h-full object-contain bg-gray-50"
                        />
                        
                        {/* Overlay Actions */}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center gap-3 backdrop-blur-[2px]">
                           <Button 
                             theme={theme}
                             className={`min-w-[120px] ${theme === 'noel' ? 'bg-blue-600 hover:bg-blue-700' : ''}`}
                             onClick={() => setViewingImage(img)}
                           >
                              🔍 Xem to
                           </Button>
                           <Button 
                             variant="secondary" 
                             theme={theme}
                             className="min-w-[120px]"
                             onClick={() => downloadImage(img.url, img.id)}
                           >
                              ⬇️ Tải xuống
                           </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* History Gallery */}
              {generatedImages.length > 0 && (
                <div className="space-y-3 mt-4 bg-white/60 p-4 rounded-xl backdrop-blur-sm">
                  <h3 className="text-lg font-semibold text-gray-800">Lịch sử tạo ảnh ({generatedImages.length})</h3>
                  <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide px-1">
                    {generatedImages.map((img) => (
                      <button 
                        key={img.id}
                        onClick={() => setViewingImage(img)}
                        className="flex-shrink-0 relative w-24 h-24 rounded-lg overflow-hidden border-2 border-white shadow-md hover:scale-110 transition-transform"
                      >
                        <img src={img.url} alt="thumbnail" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* Lightbox / Modal for viewing full image */}
        {viewingImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-300">
             <button 
               onClick={() => setViewingImage(null)}
               className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-all transform hover:rotate-90"
             >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
               </svg>
             </button>

             <div className="max-w-5xl max-h-[90vh] flex flex-col items-center">
                <img 
                  src={viewingImage.url} 
                  alt="Full View" 
                  className="max-w-full max-h-[80vh] rounded-lg shadow-2xl border-4 border-white"
                />
                <div className="mt-8 flex gap-4">
                   <Button 
                     theme={viewingImage.theme}
                     onClick={() => downloadImage(viewingImage.url, viewingImage.id)}
                     className={`px-8 py-3 text-lg font-bold shadow-xl ${viewingImage.theme === 'noel' ? 'bg-blue-600 hover:bg-blue-700' : ''}`}
                   >
                      ⬇️ Tải xuống ảnh gốc
                   </Button>
                </div>
             </div>
          </div>
        )}

         <footer className="w-full py-8 text-center text-gray-600 text-sm mt-8 border-t border-gray-200/50 bg-white/40 backdrop-blur-sm">
          <p className="font-medium">© 2025 TẠO ẢNH TẾT 2026 CÙNG MIMA. Powered by Google Gemini AI.</p>
          <p className="text-blue-600 font-bold mt-1">Made by Tran Nhiệm</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
