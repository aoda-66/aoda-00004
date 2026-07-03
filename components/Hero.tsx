import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-hero overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full blur-3xl opacity-40 animate-pulseSlow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-300 rounded-full blur-3xl opacity-30 animate-pulseSlow" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-warm-200 rounded-full blur-3xl opacity-20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 md:pt-32 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-primary-600 mb-6 shadow-sm">
              <Sparkles className="w-4 h-4" />
              <span>用心守护，温柔告别</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight mb-6">
              让爱宠的{" "}
              <span className="text-primary-500 relative">
                告别
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary-200" viewBox="0 0 200 12" fill="currentColor">
                  <path d="M2 8C50 2 150 2 198 8" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round"/>
                </svg>
              </span>{" "}
              <br />
              充满尊严与温暖
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
              我们提供专业、温馨、私密的宠物善后服务，让每一位毛孩子都能在爱的包围中平静离去，留下珍贵的回忆。
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center gap-2 bg-primary-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary-600 transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                在线预约
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 bg-white text-gray-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-50 transition-all shadow-md hover:shadow-lg"
              >
                了解服务
              </Link>
            </div>

            <div className="flex items-center gap-8 mt-10 justify-center lg:justify-start">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-500">10000+</div>
                <div className="text-sm text-gray-500">服务家庭</div>
              </div>
              <div className="w-px h-12 bg-gray-300" />
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-500">98%</div>
                <div className="text-sm text-gray-500">好评率</div>
              </div>
              <div className="w-px h-12 bg-gray-300" />
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-500">24h</div>
                <div className="text-sm text-gray-500">全天候服务</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-200 to-primary-300 rounded-full scale-90 animate-float" />
              <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full scale-80 animate-float" style={{ animationDelay: "0.5s" }} />
              <div className="absolute inset-4 bg-white rounded-full shadow-2xl overflow-hidden">
                <Image
                  src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=A%20peaceful%20scene%20of%20a%20pet%20angel%20with%20wings%20surrounded%20by%20soft%20light%20and%20flowers%2C%20warm%20and%20gentle%20atmosphere%2C%20pastel%20colors%2C%20digital%20art&image_size=square"
                  alt="宠物天使"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-xl animate-slideUp">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-gray-800">专业认证</div>
                  <div className="text-sm text-gray-500">正规资质，放心托付</div>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 bg-white rounded-xl p-4 shadow-xl animate-slideUp" style={{ animationDelay: "0.2s" }}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.879 6.176A3 3 0 1112.015 11L11 14H9c0 .768.293 1.536.879 2.176l3.121-3.121a3 3 0 010-4.242z" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-gray-800">隐私保护</div>
                  <div className="text-sm text-gray-500">全程私密，尊重告别</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-gray-400 rounded-full" />
        </div>
      </div>
    </section>
  );
}
