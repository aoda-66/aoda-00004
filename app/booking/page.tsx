"use client";

import { useState } from "react";
import { Calendar, Clock, User, Phone, Mail, PawPrint, Heart, CheckCircle } from "lucide-react";

const services = [
  { id: "cremation", name: "标准火化", price: "¥1,280起", description: "专业火化设备，全程透明可追溯" },
  { id: "storage", name: "骨灰寄存", price: "¥380/年", description: "温馨寄存环境，随时祭拜" },
  { id: "diamond", name: "骨灰钻石", price: "¥6,880起", description: "将爱宠骨灰制成钻石，永恒珍藏" },
  { id: "album", name: "纪念相册", price: "¥580起", description: "精心制作，记录美好时光" },
];

const petTypes = ["狗狗", "猫咪", "兔子", "仓鼠", "鸟类", "其他"];

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    petName: "",
    petType: "",
    petAge: "",
    petWeight: "",
    petBreed: "",
    services: [] as string[],
    bookingDate: "",
    bookingTime: "",
    pickupAddress: "",
    ownerName: "",
    ownerPhone: "",
    ownerEmail: "",
    notes: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleServiceToggle = (serviceId: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(serviceId)
        ? prev.services.filter((id) => id !== serviceId)
        : [...prev.services, serviceId],
    }));
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const validateStep = () => {
    const newErrors: Record<string, string> = {};
    if (step === 1) {
      if (!formData.petName.trim()) newErrors.petName = "请输入爱宠名字";
      if (!formData.petType) newErrors.petType = "请选择宠物类型";
    } else if (step === 2) {
      if (formData.services.length === 0) newErrors.services = "请至少选择一项服务";
    } else if (step === 3) {
      if (!formData.bookingDate) newErrors.bookingDate = "请选择预约日期";
      if (!formData.bookingTime) newErrors.bookingTime = "请选择预约时间";
    } else if (step === 4) {
      if (!formData.ownerName.trim()) newErrors.ownerName = "请输入联系人姓名";
      if (!formData.ownerPhone.trim()) newErrors.ownerPhone = "请输入联系电话";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep() && step < 4) {
      setStep(step + 1);
      setErrors({});
    }
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-hero pt-24 pb-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 text-center animate-fadeIn">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">预约成功</h2>
            <p className="text-gray-600 mb-8">
              感谢您的信任，我们已收到您的预约信息。<br />
              工作人员将在30分钟内与您联系确认详情。
            </p>
            <div className="bg-gray-50 rounded-xl p-6 text-left mb-8">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">爱宠名字：</span>
                  <span className="font-medium text-gray-800">{formData.petName}</span>
                </div>
                <div>
                  <span className="text-gray-500">预约日期：</span>
                  <span className="font-medium text-gray-800">{formData.bookingDate}</span>
                </div>
                <div>
                  <span className="text-gray-500">服务项目：</span>
                  <span className="font-medium text-gray-800">
                    {formData.services.map((id) => services.find((s) => s.id === id)?.name).join("、")}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">联系人：</span>
                  <span className="font-medium text-gray-800">{formData.ownerName}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <Heart className="w-4 h-4 text-primary-500" />
              <span>我们将用心守护您与爱宠的每一段回忆</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-hero pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-primary-500 font-medium mb-4">在线预约</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            为您的爱宠预约善后服务
          </h1>
          <p className="text-gray-600 max-w-xl mx-auto">
            请填写以下信息，我们将为您安排专业的服务
          </p>
        </div>

        <div className="flex justify-center mb-10">
          <div className="flex items-center gap-4">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                    step >= s
                      ? "bg-primary-500 text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {s}
                </div>
                {s < 4 && (
                  <div
                    className={`w-16 md:w-24 h-1 mx-2 rounded-full ${
                      step > s ? "bg-primary-500" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl p-6 md:p-10">
          {step === 1 && (
            <div className="animate-fadeIn">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <PawPrint className="w-6 h-6 text-primary-500" />
                爱宠信息
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    爱宠名字 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.petName}
                    onChange={(e) => handleInputChange("petName", e.target.value)}
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
                      errors.petName ? "border-red-500" : "border-gray-200"
                    }`}
                    placeholder="请输入爱宠的名字"
                  />
                  {errors.petName && (
                    <p className="text-red-500 text-sm mt-1">{errors.petName}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    宠物类型 <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={formData.petType}
                    onChange={(e) => handleInputChange("petType", e.target.value)}
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all bg-white ${
                      errors.petType ? "border-red-500" : "border-gray-200"
                    }`}
                  >
                    <option value="">请选择宠物类型</option>
                    {petTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.petType && (
                    <p className="text-red-500 text-sm mt-1">{errors.petType}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    年龄
                  </label>
                  <input
                    type="text"
                    value={formData.petAge}
                    onChange={(e) => handleInputChange("petAge", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    placeholder="例如：3岁"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    体重
                  </label>
                  <input
                    type="text"
                    value={formData.petWeight}
                    onChange={(e) => handleInputChange("petWeight", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    placeholder="例如：10kg"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    品种
                  </label>
                  <input
                    type="text"
                    value={formData.petBreed}
                    onChange={(e) => handleInputChange("petBreed", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    placeholder="例如：金毛寻回犬"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-fadeIn">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <Heart className="w-6 h-6 text-primary-500" />
                选择服务
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((service) => (
                  <div
                    key={service.id}
                    onClick={() => handleServiceToggle(service.id)}
                    className={`p-5 rounded-xl border-2 cursor-pointer transition-all ${
                      formData.services.includes(service.id)
                        ? "border-primary-500 bg-primary-50"
                        : "border-gray-200 hover:border-primary-300"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-1">{service.name}</h3>
                        <p className="text-sm text-gray-500">{service.description}</p>
                      </div>
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                          formData.services.includes(service.id)
                            ? "border-primary-500 bg-primary-500"
                            : "border-gray-300"
                        }`}
                      >
                        {formData.services.includes(service.id) && (
                          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </div>
                    <div className="mt-3 text-primary-500 font-semibold">{service.price}</div>
                  </div>
                ))}
              </div>
              {formData.services.length === 0 && (
                <p className="text-red-500 text-sm mt-4">请至少选择一项服务</p>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="animate-fadeIn">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-primary-500" />
                预约时间
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    预约日期 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.bookingDate}
                    onChange={(e) => handleInputChange("bookingDate", e.target.value)}
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
                      errors.bookingDate ? "border-red-500" : "border-gray-200"
                    }`}
                  />
                  {errors.bookingDate && (
                    <p className="text-red-500 text-sm mt-1">{errors.bookingDate}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    预约时间 <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={formData.bookingTime}
                    onChange={(e) => handleInputChange("bookingTime", e.target.value)}
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all bg-white ${
                      errors.bookingTime ? "border-red-500" : "border-gray-200"
                    }`}
                  >
                    <option value="">请选择时间</option>
                    <option value="09:00">09:00</option>
                    <option value="10:00">10:00</option>
                    <option value="11:00">11:00</option>
                    <option value="14:00">14:00</option>
                    <option value="15:00">15:00</option>
                    <option value="16:00">16:00</option>
                    <option value="17:00">17:00</option>
                    <option value="18:00">18:00</option>
                  </select>
                  {errors.bookingTime && (
                    <p className="text-red-500 text-sm mt-1">{errors.bookingTime}</p>
                  )}
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    接送地址
                  </label>
                  <textarea
                    value={formData.pickupAddress}
                    onChange={(e) => handleInputChange("pickupAddress", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                    rows={3}
                    placeholder="请输入详细地址，我们将安排上门接送"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="animate-fadeIn">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <User className="w-6 h-6 text-primary-500" />
                联系人信息
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    联系人姓名 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.ownerName}
                    onChange={(e) => handleInputChange("ownerName", e.target.value)}
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
                      errors.ownerName ? "border-red-500" : "border-gray-200"
                    }`}
                    placeholder="请输入您的姓名"
                  />
                  {errors.ownerName && (
                    <p className="text-red-500 text-sm mt-1">{errors.ownerName}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    联系电话 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.ownerPhone}
                    onChange={(e) => handleInputChange("ownerPhone", e.target.value)}
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
                      errors.ownerPhone ? "border-red-500" : "border-gray-200"
                    }`}
                    placeholder="请输入您的手机号"
                  />
                  {errors.ownerPhone && (
                    <p className="text-red-500 text-sm mt-1">{errors.ownerPhone}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    电子邮箱
                  </label>
                  <input
                    type="email"
                    value={formData.ownerEmail}
                    onChange={(e) => handleInputChange("ownerEmail", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    placeholder="请输入您的邮箱"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    备注信息
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => handleInputChange("notes", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                    rows={3}
                    placeholder="如有特殊需求或想对爱宠说的话，请在此填写"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between mt-10 pt-6 border-t border-gray-100">
            {step > 1 && (
              <button
                type="button"
                onClick={prevStep}
                className="px-6 py-3 text-gray-600 font-medium hover:text-gray-800 transition-colors flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                上一步
              </button>
            )}
            {step < 4 ? (
              <button
                type="button"
                onClick={nextStep}
                disabled={step === 2 && formData.services.length === 0}
                className="px-8 py-3 bg-primary-500 text-white rounded-full font-medium hover:bg-primary-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
              >
                下一步
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ) : (
              <button
                type="submit"
                className="px-8 py-3 bg-primary-500 text-white rounded-full font-medium hover:bg-primary-600 transition-colors flex items-center gap-2"
              >
                提交预约
                <CheckCircle className="w-5 h-5" />
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
