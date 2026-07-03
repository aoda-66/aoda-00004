"use client";

import { useState, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, RotateCcw, Maximize2, ChevronLeft, ChevronRight, Heart } from "lucide-react";

const scenes = [
  {
    id: 1,
    name: "星空花园",
    description: "在璀璨的星空下，爱宠将拥有一个永远宁静的花园",
    background: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Beautiful%20night%20sky%20with%20stars%20and%20moon%2C%20peaceful%20garden%20with%20flowers%2C%20ethereal%20atmosphere%2C%20soft%20blue%20and%20purple%20tones&image_size=landscape_16_9",
  },
  {
    id: 2,
    name: "云端天堂",
    description: "白云朵朵，天使相伴，爱宠将在云端自由奔跑",
    background: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Heavenly%20clouds%20with%20golden%20light%2C%20peaceful%20sky%2C%20angels%20and%20soft%20rays%2C%20ethereal%20and%20serene&image_size=landscape_16_9",
  },
  {
    id: 3,
    name: "樱花大道",
    description: "粉色的樱花飘落，爱宠将漫步在浪漫的花海中",
    background: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Beautiful%20cherry%20blossom%20avenue%2C%20pink%20flowers%20falling%2C%20romantic%20atmosphere%2C%20soft%20sunlight%2C%20peaceful&image_size=landscape_16_9",
  },
  {
    id: 4,
    name: "森林秘境",
    description: "翠绿的森林，清澈的小溪，爱宠将在大自然中安息",
    background: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Enchanted%20forest%20with%20sunlight%20through%20trees%2C%20crystal%20clear%20stream%2C%20peaceful%20nature%2C%20green%20and%20golden%20tones&image_size=landscape_16_9",
  },
];

const demoPet = {
  name: "球球",
  type: "金毛寻回犬",
  age: "3岁",
  passedAway: "2024年3月15日",
  message: "谢谢你陪伴我的每一天，我永远爱你",
};

export default function FarewellPage() {
  const [currentScene, setCurrentScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showControls, setShowControls] = useState(true);
  const [petInfo, setPetInfo] = useState(demoPet);
  const [showPetInfo, setShowPetInfo] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowControls(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, [showControls]);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentScene((prev) => (prev + 1) % scenes.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleMouseMove = () => {
    setShowControls(true);
  };

  const nextScene = () => {
    setCurrentScene((prev) => (prev + 1) % scenes.length);
  };

  const prevScene = () => {
    setCurrentScene((prev) => (prev - 1 + scenes.length) % scenes.length);
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 transition-all duration-1000 ease-in-out"
          style={{
            backgroundImage: `url(${scenes[currentScene].background})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.8,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
      </div>

      <div
        className="absolute inset-0 flex items-center justify-center"
        onMouseMove={handleMouseMove}
      >
        <div className="text-center text-white z-10 animate-fadeIn">
          <div className="mb-8">
            <Heart className="w-16 h-16 text-primary-400 mx-auto animate-pulseSlow" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-shadow-md">
            {petInfo.name}
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-2">
            {petInfo.type} · {petInfo.age}
          </p>
          <p className="text-white/60 mb-8">
            {petInfo.passedAway}
          </p>
          <div className="max-w-md mx-auto">
            <p className="text-lg text-white/90 italic leading-relaxed">
              &quot;{petInfo.message}&quot;
            </p>
          </div>
        </div>
      </div>

      {showControls && (
        <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
          <div className="max-w-4xl mx-auto">
            <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button
                    onClick={prevScene}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6 text-white" />
                  </button>
                  <div className="flex items-center gap-2">
                    {scenes.map((scene, index) => (
                      <button
                        key={scene.id}
                        onClick={() => setCurrentScene(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentScene
                            ? "bg-white w-6"
                            : "bg-white/30 hover:bg-white/50"
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={nextScene}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-6 h-6 text-white" />
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  >
                    {isMuted ? (
                      <VolumeX className="w-5 h-5 text-white" />
                    ) : (
                      <Volume2 className="w-5 h-5 text-white" />
                    )}
                  </button>
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-12 h-12 rounded-full bg-primary-500 hover:bg-primary-600 flex items-center justify-center transition-colors"
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6 text-white" />
                    ) : (
                      <Play className="w-6 h-6 text-white" />
                    )}
                  </button>
                  <button
                    onClick={() => setShowPetInfo(!showPetInfo)}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  >
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => {
                      const elem = document.documentElement;
                      if (elem.requestFullscreen) {
                        elem.requestFullscreen();
                      }
                    }}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  >
                    <Maximize2 className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>

              <div className="mt-4 text-center text-white/60 text-sm">
                当前场景：{scenes[currentScene].name} · {scenes[currentScene].description}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="absolute top-24 right-6 z-20">
        <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 text-white text-sm">
          <p className="text-white/60 mb-2">场景切换</p>
          {scenes.map((scene, index) => (
            <button
              key={scene.id}
              onClick={() => setCurrentScene(index)}
              className={`block w-full text-left px-3 py-2 rounded-lg mb-1 transition-colors ${
                index === currentScene
                  ? "bg-primary-500 text-white"
                  : "hover:bg-white/10 text-white/80"
              }`}
            >
              {scene.name}
            </button>
          ))}
        </div>
      </div>

      <div className="absolute top-24 left-6 z-20">
        <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 text-white">
          <h3 className="font-semibold mb-3">纪念信息</h3>
          <div className="space-y-2 text-sm">
            <div>
              <span className="text-white/60">爱宠名字：</span>
              <span>{petInfo.name}</span>
            </div>
            <div>
              <span className="text-white/60">宠物类型：</span>
              <span>{petInfo.type}</span>
            </div>
            <div>
              <span className="text-white/60">年龄：</span>
              <span>{petInfo.age}</span>
            </div>
            <div>
              <span className="text-white/60">离去日期：</span>
              <span>{petInfo.passedAway}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-6 z-20">
        <button
          onClick={() => {
            setPetInfo(demoPet);
            setCurrentScene(0);
            setIsPlaying(true);
          }}
          className="flex items-center gap-2 bg-black/30 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm hover:bg-black/50 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          重新开始
        </button>
      </div>
    </div>
  );
}
