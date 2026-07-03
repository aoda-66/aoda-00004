"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, Calendar, PawPrint, Search, Plus, Edit2, Trash2, ChevronRight } from "lucide-react";

interface PetMemory {
  id: number;
  name: string;
  type: string;
  age: string;
  avatar: string;
  passedAway: string;
  memories: MemoryItem[];
}

interface MemoryItem {
  id: number;
  type: "photo" | "video" | "text";
  content: string;
  date: string;
  caption?: string;
}

const mockMemories: PetMemory[] = [
  {
    id: 1,
    name: "球球",
    type: "金毛寻回犬",
    age: "3岁",
    avatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Golden%20retriever%20dog%20portrait%2C%20happy%20and%20friendly%2C%20warm%20lighting%2C%20professional%20photography&image_size=square",
    passedAway: "2024年3月15日",
    memories: [
      {
        id: 1,
        type: "photo",
        content: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Golden%20retriever%20playing%20in%20park%2C%20running%20happily%2C%20sunny%20day%2C%20green%20grass&image_size=square",
        date: "2024年1月",
        caption: "球球在公园里奔跑",
      },
      {
        id: 2,
        type: "text",
        content: "今天是球球的生日，我们给他买了一个大大的蛋糕，他开心得不得了！",
        date: "2023年12月",
        caption: "生日庆祝",
      },
      {
        id: 3,
        type: "photo",
        content: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Golden%20retriever%20sleeping%20on%20couch%2C%20cute%20and%20peaceful%2C%20cozy%20home%20setting&image_size=square",
        date: "2023年11月",
        caption: "睡梦中的球球",
      },
      {
        id: 4,
        type: "text",
        content: "球球学会了握手！训练了一周终于成功了，他真的很聪明。",
        date: "2023年10月",
        caption: "学会握手",
      },
    ],
  },
  {
    id: 2,
    name: "咪咪",
    type: "英短猫咪",
    age: "5岁",
    avatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=British%20shorthair%20cat%20portrait%2C%20cute%20face%2C%20blue%20gray%20fur%2C%20professional%20photography&image_size=square",
    passedAway: "2024年2月20日",
    memories: [
      {
        id: 1,
        type: "photo",
        content: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=British%20shorthair%20cat%20sitting%20on%20windowsill%2C%20looking%20outside%2C%20sunny%20day%2C%20cozy&image_size=square",
        date: "2024年1月",
        caption: "咪咪在窗边晒太阳",
      },
      {
        id: 2,
        type: "text",
        content: "咪咪今天抓了一只老鼠，骄傲地放在门口给我们看，真是个小猎手！",
        date: "2023年12月",
        caption: "抓到老鼠啦",
      },
    ],
  },
];

export default function MemorialPage() {
  const [memories, setMemories] = useState(mockMemories);
  const [selectedPet, setSelectedPet] = useState<PetMemory | null>(mockMemories[0]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newMemory, setNewMemory] = useState({
    type: "photo" as "photo" | "video" | "text",
    content: "",
    caption: "",
  });

  const filteredMemories = memories.filter(
    (pet) =>
      pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pet.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addMemory = () => {
    if (!selectedPet || !newMemory.content) return;
    const updatedMemories = memories.map((pet) => {
      if (pet.id === selectedPet.id) {
        return {
          ...pet,
          memories: [
            {
              id: Date.now(),
              type: newMemory.type,
              content: newMemory.content,
              date: new Date().toLocaleDateString("zh-CN"),
              caption: newMemory.caption || undefined,
            },
            ...pet.memories,
          ],
        };
      }
      return pet;
    });
    setMemories(updatedMemories);
    setSelectedPet(updatedMemories.find((p) => p.id === selectedPet.id) || null);
    setShowModal(false);
    setNewMemory({ type: "photo", content: "", caption: "" });
  };

  const deleteMemory = (memoryId: number) => {
    if (!selectedPet) return;
    const updatedMemories = memories.map((pet) => {
      if (pet.id === selectedPet.id) {
        return {
          ...pet,
          memories: pet.memories.filter((m) => m.id !== memoryId),
        };
      }
      return pet;
    });
    setMemories(updatedMemories);
    setSelectedPet(updatedMemories.find((p) => p.id === selectedPet.id) || null);
  };

  return (
    <div className="min-h-screen bg-gradient-hero pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-primary-500 font-medium mb-4">纪念档案</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            珍藏与爱宠的美好回忆
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            创建专属的纪念档案，记录与爱宠在一起的每一个珍贵瞬间
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="relative mb-6">
                <div className="w-full h-32 bg-gradient-to-br from-primary-200 to-primary-300 rounded-xl overflow-hidden">
                  <Image
                    src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Pet%20memorial%20garden%20with%20flowers%20and%20butterflies%2C%20peaceful%20and%20beautiful%2C%20soft%20colors&image_size=square"
                    alt="纪念背景"
                    className="w-full h-full object-cover"
                    width={200}
                    height={100}
                  />
                </div>
                <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
                  <div className="w-20 h-20 bg-white rounded-full border-4 border-white shadow-lg overflow-hidden">
                    <Image
                      src={selectedPet?.avatar || ""}
                      alt={selectedPet?.name || ""}
                      className="w-full h-full object-cover"
                      width={80}
                      height={80}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-12 text-center">
                <h2 className="text-xl font-bold text-gray-800">{selectedPet?.name}</h2>
                <p className="text-gray-500">{selectedPet?.type} · {selectedPet?.age}</p>
                <div className="flex items-center justify-center gap-2 mt-2 text-primary-500 text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{selectedPet?.passedAway}</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="搜索爱宠名字..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  />
                </div>

                <div className="mt-4 space-y-2">
                  <p className="text-sm text-gray-500 font-medium">我的爱宠</p>
                  {filteredMemories.map((pet) => (
                    <button
                      key={pet.id}
                      onClick={() => setSelectedPet(pet)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors ${
                        selectedPet?.id === pet.id
                          ? "bg-primary-50 border-2 border-primary-200"
                          : "hover:bg-gray-50 border-2 border-transparent"
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full overflow-hidden">
                        <Image
                          src={pet.avatar}
                          alt={pet.name}
                          className="w-full h-full object-cover"
                          width={40}
                          height={40}
                        />
                      </div>
                      <div className="text-left flex-1">
                        <div className="font-medium text-gray-800">{pet.name}</div>
                        <div className="text-xs text-gray-500">{pet.type}</div>
                      </div>
                      <ChevronRight className={`w-5 h-5 transition-colors ${
                        selectedPet?.id === pet.id ? "text-primary-500" : "text-gray-300"
                      }`} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-800">美好回忆</h3>
                <button
                  onClick={() => setShowModal(true)}
                  className="flex items-center gap-2 bg-primary-500 text-white px-4 py-2 rounded-full font-medium hover:bg-primary-600 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  添加回忆
                </button>
              </div>

              {selectedPet && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {selectedPet.memories.map((memory) => (
                    <div
                      key={memory.id}
                      className="relative bg-gray-50 rounded-xl overflow-hidden group"
                    >
                      {memory.type === "photo" && (
                        <div className="relative h-48">
                          <Image
                            src={memory.content}
                            alt={memory.caption || ""}
                            className="w-full h-full object-cover"
                            width={200}
                            height={150}
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
                          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                            <button className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white">
                              <Edit2 className="w-4 h-4 text-gray-600" />
                            </button>
                            <button
                              onClick={() => deleteMemory(memory.id)}
                              className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </button>
                          </div>
                          <div className="absolute bottom-2 left-2 right-2">
                            <p className="text-white font-medium text-sm">{memory.caption}</p>
                            <p className="text-white/60 text-xs">{memory.date}</p>
                          </div>
                        </div>
                      )}

                      {memory.type === "text" && (
                        <div className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-primary-500 text-sm font-medium">
                              <Heart className="w-4 h-4 inline mr-1" />
                              {memory.caption}
                            </span>
                            <span className="text-gray-400 text-xs">{memory.date}</span>
                          </div>
                          <p className="text-gray-600 text-sm leading-relaxed">
                            {memory.content}
                          </p>
                          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                            <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-50">
                              <Edit2 className="w-4 h-4 text-gray-600" />
                            </button>
                            <button
                              onClick={() => deleteMemory(memory.id)}
                              className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </button>
                          </div>
                        </div>
                      )}

                      {memory.type === "video" && (
                        <div className="relative h-48 bg-gray-200">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-white/80 rounded-full flex items-center justify-center">
                              <svg className="w-8 h-8 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </div>
                          </div>
                          <div className="absolute bottom-2 left-2 right-2">
                            <p className="text-white font-medium text-sm">{memory.caption}</p>
                            <p className="text-white/60 text-xs">{memory.date}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {selectedPet && selectedPet.memories.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <PawPrint className="w-10 h-10 text-gray-400" />
                  </div>
                  <p className="text-gray-500">还没有添加回忆</p>
                  <p className="text-gray-400 text-sm">点击上方按钮添加与爱宠的美好瞬间</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 animate-fadeIn">
            <h3 className="text-xl font-bold text-gray-800 mb-4">添加回忆</h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">回忆类型</label>
              <div className="flex gap-2">
                {(["photo", "video", "text"] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setNewMemory((prev) => ({ ...prev, type }))}
                    className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                      newMemory.type === type
                        ? "bg-primary-500 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {type === "photo" && "照片"}
                    {type === "video" && "视频"}
                    {type === "text" && "文字"}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {newMemory.type === "text" ? "回忆内容" : "URL地址"}
              </label>
              {newMemory.type === "text" ? (
                <textarea
                  value={newMemory.content}
                  onChange={(e) => setNewMemory((prev) => ({ ...prev, content: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                  rows={4}
                  placeholder="写下与爱宠的美好回忆..."
                />
              ) : (
                <input
                  type="text"
                  value={newMemory.content}
                  onChange={(e) => setNewMemory((prev) => ({ ...prev, content: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="输入照片或视频的URL地址"
                />
              )}
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">标题</label>
              <input
                type="text"
                value={newMemory.caption}
                onChange={(e) => setNewMemory((prev) => ({ ...prev, caption: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                placeholder="给这个回忆起个名字..."
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-3 border border-gray-200 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={addMemory}
                disabled={!newMemory.content}
                className="flex-1 py-3 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                添加
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
