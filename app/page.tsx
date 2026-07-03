import { Metadata } from "next";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import Feature from "@/components/Feature";
import Testimonial from "@/components/Testimonial";
import Link from "next/link";
import { Heart, Shield, Clock, Camera, PawPrint, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "首页 - 星愿宠物善终",
  description: "专业的宠物善后服务平台，让爱宠的告别充满尊严与温暖",
};

const services = [
  {
    id: 1,
    title: "标准火化",
    description: "专业火化设备，全程透明可追溯，让爱宠安详离去",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Pet%20cremation%20service%20with%20professional%20equipment%2C%20warm%20and%20respectful%20atmosphere%2C%20soft%20lighting&image_size=square",
    price: "¥1,280起",
    features: ["专业火化炉", "全程监控", "骨灰完整归还", "火化证明"],
  },
  {
    id: 2,
    title: "骨灰寄存",
    description: "温馨的寄存环境，让爱宠有一个安静的安息之所",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Pet%20ashes%20storage%20room%20with%20warm%20lighting%2C%20peaceful%20atmosphere%2C%20flowers%20and%20memorial%20items&image_size=square",
    price: "¥380/年",
    features: ["恒温恒湿", "专人管理", "随时祭拜", "年度维护"],
  },
  {
    id: 3,
    title: "骨灰钻石",
    description: "将爱宠骨灰制成钻石，永恒珍藏这份爱",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Cremation%20diamond%20made%20from%20pet%20ashes%2C%20sparkling%20and%20beautiful%2C%20emotional%20memorial%20jewelry&image_size=square",
    price: "¥6,880起",
    features: ["专业认证", "多种切割", "精美镶嵌", "永久保存"],
  },
  {
    id: 4,
    title: "纪念相册",
    description: "精心制作纪念相册，记录与爱宠的美好时光",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Pet%20memorial%20photo%20album%2C%20beautifully%20designed%2C%20emotional%20memories%2C%20warm%20colors&image_size=square",
    price: "¥580起",
    features: ["专业设计", "高清印刷", "精美装帧", "配文撰写"],
  },
];

const features = [
  {
    icon: <Heart className="w-8 h-8" />,
    title: "用心服务",
    description: "每一位工作人员都经过专业培训，用心对待每一只毛孩子",
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "隐私保护",
    description: "全程私密服务，尊重每一位主人和宠物的隐私",
  },
  {
    icon: <Clock className="w-8 h-8" />,
    title: "全天候服务",
    description: "24小时在线响应，随时为您提供帮助",
  },
  {
    icon: <Camera className="w-8 h-8" />,
    title: "全程透明",
    description: "提供全程录像，让您放心托付",
  },
];

const testimonials = [
  {
    id: 1,
    name: "张女士",
    petName: "球球",
    content: "感谢星愿团队的专业服务，让球球走得很安详。整个过程都很透明，工作人员也非常贴心，让我感受到了真正的尊重。",
    rating: 5,
  },
  {
    id: 2,
    name: "李先生",
    petName: "旺财",
    content: "选择星愿是我做过最正确的决定。从咨询到告别，每一步都很专业，让我们全家都能安心地送别旺财。",
    rating: 5,
  },
  {
    id: 3,
    name: "王女士",
    petName: "咪咪",
    content: "工作人员非常耐心，帮我们制作了精美的纪念相册。每次翻看，都感觉咪咪还在身边。感谢你们！",
    rating: 5,
  },
];

export default function Home() {
  return (
    <main>
      <Hero />

      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-primary-500 font-medium mb-4">
              服务项目
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              为您的爱宠提供最贴心的善后服务
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              我们提供多种专业服务，让每一位毛孩子都能在爱的包围中平静离去，留下珍贵的回忆。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-primary-500 font-medium hover:text-primary-600 transition-colors"
            >
              查看更多服务
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-primary-600 font-medium mb-4">
              为什么选择我们
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              专业、温馨、有尊严
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              我们深知每一段缘分的珍贵，用专业和爱心守护每一次告别
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Feature key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-primary-500 font-medium mb-4">
              用户评价
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              来自家长们的真实反馈
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              每一份信任都是我们前进的动力
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <Testimonial key={testimonial.id} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-primary-500/20 px-4 py-2 rounded-full text-primary-400 text-sm font-medium mb-6">
            <PawPrint className="w-4 h-4" />
            <span>用心守护每一段缘分</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            让爱宠的告别充满温暖与尊严
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            如果您需要帮助，请随时联系我们。我们24小时在线，为您和您的爱宠提供最贴心的服务。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center gap-2 bg-primary-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary-600 transition-colors"
            >
              <Sparkles className="w-5 h-5" />
              在线预约
            </Link>
            <Link
              href="tel:400-888-6666"
              className="inline-flex items-center justify-center gap-2 bg-white/10 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/20 transition-colors border border-white/20"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              电话咨询
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
