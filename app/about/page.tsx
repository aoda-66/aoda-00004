import { Metadata } from "next";
import Image from "next/image";
import { Heart, Shield, Clock, Camera, Users, Award, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "关于我们 - 星愿宠物善终",
  description: "了解星愿宠物善终的故事和专业团队",
};

const teamMembers = [
  {
    name: "张医生",
    role: "创始人/首席兽医",
    avatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Professional%20female%20veterinarian%20portrait%2C%20warm%20smile%2C%20white%20coat%2C%20friendly&image_size=square",
    description: "15年宠物医疗经验，致力于为宠物提供最温暖的告别",
  },
  {
    name: "李经理",
    role: "运营总监",
    avatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Professional%20male%20business%20manager%20portrait%2C%20confident%20smile%2C%20business%20attire&image_size=square",
    description: "8年宠物行业经验，专注于提升服务品质",
  },
  {
    name: "王小姐",
    role: "客服主管",
    avatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Professional%20female%20customer%20service%20portrait%2C%20warm%20and%20friendly%2C%20office%20setting&image_size=square",
    description: "5年客户服务经验，用心倾听每一位主人的心声",
  },
];

const stats = [
  { icon: <Users className="w-8 h-8" />, value: "10000+", label: "服务家庭" },
  { icon: <Heart className="w-8 h-8" />, value: "98%", label: "好评率" },
  { icon: <Clock className="w-8 h-8" />, value: "24h", label: "全天候服务" },
  { icon: <Award className="w-8 h-8" />, value: "5年", label: "专业经验" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-hero pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-primary-500 font-medium mb-4">关于我们</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            用心守护每一段缘分
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            我们深知每一段缘分的珍贵，用专业和爱心守护每一次告别
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div>
              <Image
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Pet%20memorial%20service%20team%20working%2C%20professional%20and%20caring%2C%20warm%20atmosphere%2C%20modern%20facility&image_size=landscape_16_9"
                alt="团队工作"
                className="w-full h-64 lg:h-full object-cover"
                width={600}
                height={400}
              />
            </div>
            <div className="p-8 lg:p-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">我们的故事</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                星愿宠物善终成立于2019年，由一群热爱动物的专业人士共同创立。我们深知失去爱宠的痛苦，因此致力于为每一位毛孩子提供最温暖、最有尊严的告别。
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                五年来，我们已经服务了超过10000个家庭，见证了无数感人的故事。每一次告别都是一次心灵的洗礼，我们用专业和爱心，帮助每一位主人度过最艰难的时刻。
              </p>
              <p className="text-gray-600 leading-relaxed">
                我们相信，每一只宠物都是上帝派来的天使，他们用短暂的生命教会我们什么是爱与忠诚。当他们离去时，我们应该给予他们最温柔的送别。
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 text-center"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-primary-500">{stat.icon}</div>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12 mb-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">核心团队</h2>
            <p className="text-gray-600">专业的团队，用心的服务</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-24 h-24 bg-primary-100 rounded-full overflow-hidden mx-auto mb-4">
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover"
                    width={96}
                    height={96}
                  />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-1">{member.name}</h3>
                <p className="text-primary-500 text-sm mb-2">{member.role}</p>
                <p className="text-gray-500 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl p-8 lg:p-12 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">联系我们</h2>
              <p className="text-white/80 mb-6">
                如果您需要帮助或有任何疑问，请随时联系我们。我们24小时在线，为您提供最贴心的服务。
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-medium">400-888-6666</div>
                    <div className="text-white/60 text-sm">24小时服务热线</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium">service@xingyuan.com</div>
                    <div className="text-white/60 text-sm">邮箱咨询</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium">上海市浦东新区张江高科技园区</div>
                    <div className="text-white/60 text-sm">服务中心地址</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white/10 rounded-2xl p-6">
              <h3 className="font-bold mb-4">快速留言</h3>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="您的姓名"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl placeholder-white/60 text-white focus:outline-none focus:border-white/40"
                />
                <input
                  type="tel"
                  placeholder="联系电话"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl placeholder-white/60 text-white focus:outline-none focus:border-white/40"
                />
                <textarea
                  placeholder="您的留言"
                  rows={3}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl placeholder-white/60 text-white focus:outline-none focus:border-white/40 resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-3 bg-white text-primary-500 rounded-xl font-semibold hover:bg-white/90 transition-colors"
                >
                  提交留言
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
