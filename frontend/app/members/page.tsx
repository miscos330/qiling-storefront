import type { Metadata } from "next";
import { MemberCenter } from "@/components/member-center";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "成员中心",
  description: `登录 ${site.name} 成员中心，管理授权、设备与偏好设置。`,
};

export default function MembersPage() {
  return <MemberCenter />;
}
