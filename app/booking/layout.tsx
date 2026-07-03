import { Metadata } from "next";

export const metadata: Metadata = {
  title: "在线预约 - 星愿宠物善终",
  description: "为您的爱宠预约专业的善后服务",
};

export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
