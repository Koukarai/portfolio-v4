import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Work from "@/components/Work";
import { projects } from "@/data/content";
import { paginate } from "@/lib/paginate";

export const metadata: Metadata = {
  title: "Work | Terrence",
  description:
    "Projects I've built, including Box 55, AZAP, Seven Lugard, The Iron League and JO Properties. Product design, frontend, and the systems underneath.",
};

const PER_PAGE = 8;

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const raw = (await searchParams).page;
  const result = paginate(projects, Array.isArray(raw) ? raw[0] : raw, PER_PAGE);
  if (!result) notFound();

  return (
    <Work
      projects={result.items}
      page={result.page}
      pageCount={result.pageCount}
    />
  );
}
