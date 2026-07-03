import { Metadata } from "next";

export const metadata: Metadata = {
  title: "纪念档案 - 星愿宠物善终",
  description: "珍藏与爱宠的美好回忆，创建专属纪念档案",
};

export default function MemorialLayout({ children }: { children: React.ReactNode }) {
  return children;
}
