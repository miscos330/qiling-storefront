import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { ReleaseList } from "@/components/release-list";
import { releaseNotes, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "更新与公告",
  description: `${site.name} 的版本发布说明与重要公告。可按标签筛选。`,
};

export default function ChangelogPage() {
  return (
    <>
      <PageHero
        eyebrow="更新与公告"
        title="发布说明与公告"
        description="产品的每一次更新与重要公告都记录在此。可按标签筛选，重要公告置顶。"
      />

      <section className="py-section">
        <Container>
          <ReleaseList notes={releaseNotes} />
        </Container>
      </section>
    </>
  );
}
