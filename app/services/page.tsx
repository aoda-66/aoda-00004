import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Heart, Shield, Clock, Camera } from "lucide-react";

export const metadata: Metadata = {
  title: "服务项目 - 星愿宠物善终",
  description: "专业的宠物善后服务：火化、骨灰寄存、骨灰钻石、纪念相册等",
};

const services = [
  {
    id: 1,
    title: "标准火化",
    subtitle: "让爱宠安详离去",
    description: "我们采用专业的宠物火化设备，确保每一位毛孩子都能在温暖、庄严的氛围中安详离去。全程透明可追溯，让您放心托付。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Professional%20pet%20cremation%20facility%20with%20warm%20lighting%2C%20peaceful%20atmosphere%2C%20modern%20equipment&image_size=square",
    price: "¥1,280",
    features: [
      "专业火化炉，温度可达800°C",
      "全程监控录像，透明可追溯",
      "骨灰完整归还，无混灰风险",
      "提供火化证明和骨灰盒",
      "工作人员全程陪同",
    ],
  },
  {
    id: 2,
    title: "骨灰寄存",
    subtitle: "温馨的安息之所",
    description: "我们提供恒温恒湿的寄存环境，让爱宠有一个安静、温馨的安息之所。随时可以前来祭拜，表达思念之情。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Pet%20ashes%20columbarium%20with%20warm%20lighting%2C%20peaceful%20garden%20setting%2C%20memorial%20plaques&image_size=square",
    price: "¥380/年",
    features: [
      "恒温恒湿环境，保护骨灰",
      "专人管理，定期维护",
      "24小时安保监控",
      "随时可前来祭拜",
      "年度祭拜仪式",
    ],
  },
  {
    id: 3,
    title: "骨灰钻石",
    subtitle: "永恒珍藏这份爱",
    description: "将爱宠的骨灰制成钻石，让这份爱永远陪伴在您身边。每一颗钻石都经过专业认证，是独一无二的珍贵纪念。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Cremation%20diamond%20jewelry%2C%20sparkling%20gemstone%2C%20emotional%20memorial%2C%20elegant%20display&image_size=square",
    price: "¥6,880",
    features: [
      "专业实验室认证",
      "多种切割形状可选",
      "1克拉以上高品质",
      "精美珠宝镶嵌",
      "终身保养服务",
    ],
  },
  {
    id: 4,
    title: "纪念相册",
    subtitle: "记录美好时光",
    description: "我们的专业设计师将为您精心制作纪念相册，记录与爱宠在一起的每一个珍贵瞬间，让美好永远留存。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Pet%20memorial%20photo%20album%2C%20beautifully%20designed%2C%20emotional%20memories%2C%20warm%20colors&image_size=square",
    price: "¥580",
    features: [
      "专业设计师定制",
      "高清照片扫描修复",
      "精美文字配文",
      "高端装帧工艺",
      "赠送电子版",
    ],
  },
  {
    id: 5,
    title: "告别仪式",
    subtitle: "庄重而温馨的告别",
    description: "我们为您提供庄重而温馨的告别仪式场地，让您和家人有机会与爱宠做最后的道别，表达心中的不舍与爱意。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Pet%20farewell%20ceremony%20room%2C%20elegant%20and%20peaceful%2C%20flowers%20and%20candles%2C%20memorial%20setting&image_size=square",
    price: "¥880",
    features: [
      "独立告别厅",
      "专业司仪主持",
      "鲜花布置",
      "音乐播放",
      "全程录像留念",
    ],
  },
  {
    id: 6,
    title: "上门接送",
    subtitle: "贴心服务到家",
    description: "我们提供24小时上门接送服务，专业团队将安全、温柔地接走爱宠，让您无需奔波，安心送别。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Pet%20transport%20vehicle%2C%20clean%20and%20comfortable%2C%20professional%20service%2C%20respectful%20handling&image_size=square",
    price: "¥200",
    features: [
      "24小时服务",
      "专业运输车辆",
      "温柔安全的搬运",
      "全程保温",
      "实时位置追踪",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gradient-hero pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-primary-500 font-medium mb-4">服务项目</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            专业、温馨的宠物善后服务
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            我们提供全方位的宠物善后服务，让每一位毛孩子都能在爱的包围中平静离去，留下珍贵的回忆。
          </p>
        </div>

        <div className="space-y-12">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`bg-white rounded-3xl shadow-xl overflow-hidden ${
                index % 2 === 0 ? "flex flex-col" : "flex flex-col-reverse"
              } md:flex-row`}
            >
              <div className="md:w-1/2">
                <Image
                  src={service.image}
                  alt={service.title}
                  className="w-full h-64 md:h-full object-cover"
                  width={600}
                  height={400}
                />
              </div>
              <div className="md:w-1/2 p-8">
                <span className="text-primary-500 font-medium">{service.subtitle}</span>
                <h2 className="text-2xl font-bold text-gray-800 mt-2 mb-4">
                  {service.title}
                </h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold text-primary-500">
                    {service.price}
                  </div>
                  <Link
                    href="/booking"
                    className="inline-flex items-center gap-2 bg-primary-500 text-white px-6 py-3 rounded-full font-medium hover:bg-primary-600 transition-colors"
                  >
                    立即预约
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-3xl shadow-xl p-8 md:p-12">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">为什么选择我们</h2>
            <p className="text-gray-600">我们深知每一段缘分的珍贵，用专业和爱心守护每一次告别</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-4">
                <Heart className="w-8 h-8 text-primary-500" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">用心服务</h3>
              <p className="text-gray-600 text-sm">每一位工作人员都经过专业培训，用心对待每一只毛孩子</p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-primary-500" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">隐私保护</h3>
              <p className="text-gray-600 text-sm">全程私密服务，尊重每一位主人和宠物的隐私</p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-4">
                <Clock className="w-8 h-8 text-primary-500" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">全天候服务</h3>
              <p className="text-gray-600 text-sm">24小时在线响应，随时为您提供帮助</p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-4">
                <Camera className="w-8 h-8 text-primary-500" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">全程透明</h3>
              <p className="text-gray-600 text-sm">提供全程录像，让您放心托付</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
