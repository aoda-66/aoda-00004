import { Metadata } from "next";

export const metadata: Metadata = {
  title: "服务条款 - 星愿宠物善终",
  description: "星愿宠物善终的服务条款，规定我们与用户之间的权利和义务",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">服务条款</h1>
          <p className="text-gray-600 mb-6">
            欢迎使用星愿宠物善终（以下简称&quot;我们&quot;）提供的服务。请仔细阅读本服务条款，您的使用行为将被视为同意本条款的约束。
          </p>

          <h2 className="text-xl font-bold text-gray-800 mb-4">1. 服务内容</h2>
          <p className="text-gray-600 mb-6">
            我们提供以下宠物善后服务：
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
            <li>宠物火化服务</li>
            <li>骨灰寄存服务</li>
            <li>骨灰钻石制作</li>
            <li>纪念相册制作</li>
            <li>告别仪式策划</li>
            <li>上门接送服务</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-800 mb-4">2. 预约流程</h2>
          <p className="text-gray-600 mb-4">
            您可以通过以下方式预约我们的服务：
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
            <li>在我们的网站上填写在线预约表单</li>
            <li>拨打服务热线：400-888-6666</li>
            <li>发送邮件至：service@xingyuan.com</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-800 mb-4">3. 费用与支付</h2>
          <p className="text-gray-600 mb-4">
            服务费用以网站公布的价格为准。我们接受以下支付方式：
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
            <li>在线支付（微信支付、支付宝）</li>
            <li>银行转账</li>
            <li>现场支付</li>
          </ul>
          <p className="text-gray-600 mb-6">
            预约成功后，我们会在30分钟内与您联系确认费用详情。
          </p>

          <h2 className="text-xl font-bold text-gray-800 mb-4">4. 取消与变更</h2>
          <p className="text-gray-600 mb-6">
            如果您需要取消或变更预约，请提前24小时通知我们。未提前通知导致服务无法按时提供的，我们保留收取相应费用的权利。
          </p>

          <h2 className="text-xl font-bold text-gray-800 mb-4">5. 服务保障</h2>
          <p className="text-gray-600 mb-6">
            我们承诺：
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
            <li>提供专业、温馨的服务</li>
            <li>保护您和爱宠的隐私</li>
            <li>全程透明可追溯</li>
            <li>提供相关证明文件</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-800 mb-4">6. 用户责任</h2>
          <p className="text-gray-600 mb-6">
            您有责任：
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
            <li>提供真实、准确的信息</li>
            <li>遵守预约时间</li>
            <li>妥善保管骨灰等纪念物品</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-800 mb-4">7. 免责声明</h2>
          <p className="text-gray-600 mb-6">
            在以下情况下，我们不承担责任：
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
            <li>因不可抗力导致服务无法提供</li>
            <li>因用户提供虚假信息导致服务出错</li>
            <li>用户自行保管期间物品丢失或损坏</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-800 mb-4">8. 条款变更</h2>
          <p className="text-gray-600 mb-6">
            我们可能会不定期更新本服务条款。更新后，我们会在网站上发布新的条款，并通过适当的方式通知您。
          </p>

          <h2 className="text-xl font-bold text-gray-800 mb-4">9. 争议解决</h2>
          <p className="text-gray-600">
            如发生争议，双方应友好协商解决。协商不成的，可向我们所在地的人民法院提起诉讼。
          </p>

          <p className="text-gray-500 text-sm mt-8">
            本服务条款自发布之日起生效。
          </p>
        </div>
      </div>
    </div>
  );
}
