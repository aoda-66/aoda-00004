import { Metadata } from "next";

export const metadata: Metadata = {
  title: "隐私政策 - 星愿宠物善终",
  description: "星愿宠物善终的隐私政策，保护您的个人信息安全",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">隐私政策</h1>
          <p className="text-gray-600 mb-6">
            星愿宠物善终（以下简称&quot;我们&quot;）非常重视您的隐私和个人信息保护。本隐私政策旨在说明我们如何收集、使用、存储和保护您的个人信息。
          </p>

          <h2 className="text-xl font-bold text-gray-800 mb-4">1. 信息收集</h2>
          <p className="text-gray-600 mb-4">
            我们仅在您主动提供或使用我们服务时收集必要的个人信息，包括但不限于：
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
            <li>您的姓名、联系方式（电话、邮箱）</li>
            <li>您的地址信息（用于上门服务）</li>
            <li>爱宠信息（姓名、类型、年龄、体重等）</li>
            <li>您上传的照片或视频（用于纪念档案）</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-800 mb-4">2. 信息使用</h2>
          <p className="text-gray-600 mb-4">
            我们收集的信息仅用于以下目的：
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
            <li>提供和改进我们的服务</li>
            <li>处理您的预约请求</li>
            <li>与您沟通服务详情</li>
            <li>创建和维护纪念档案</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-800 mb-4">3. 信息保护</h2>
          <p className="text-gray-600 mb-6">
            我们采取严格的安全措施保护您的个人信息，包括：
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
            <li>数据加密存储</li>
            <li>访问权限控制</li>
            <li>定期安全审计</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-800 mb-4">4. 信息共享</h2>
          <p className="text-gray-600 mb-6">
            我们不会向第三方出售、出租或分享您的个人信息，除非：
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
            <li>获得您的明确同意</li>
            <li>遵守法律法规要求</li>
            <li>保护我们的合法权益</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-800 mb-4">5. 您的权利</h2>
          <p className="text-gray-600 mb-6">
            您有权：
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
            <li>访问和更正您的个人信息</li>
            <li>删除您的个人信息（在符合法律要求的情况下）</li>
            <li>撤回您的同意（在符合法律要求的情况下）</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-800 mb-4">6. 政策变更</h2>
          <p className="text-gray-600 mb-6">
            我们可能会不定期更新本隐私政策。更新后，我们会在网站上发布新的隐私政策，并通过适当的方式通知您。
          </p>

          <h2 className="text-xl font-bold text-gray-800 mb-4">7. 联系我们</h2>
          <p className="text-gray-600">
            如果您对本隐私政策有任何疑问或建议，请联系我们：
          </p>
          <p className="text-gray-600 mt-2">服务热线：400-888-6666</p>
          <p className="text-gray-600">邮箱：service@xingyuan.com</p>

          <p className="text-gray-500 text-sm mt-8">
            本隐私政策自发布之日起生效。
          </p>
        </div>
      </div>
    </div>
  );
}
