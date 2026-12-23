/**
 * ============================================================================
 * /projects/[slug] — Individual Project Case Study Page
 * ============================================================================
 *
 * PURPOSE:
 *   Dynamic route that renders a full case study page for each project.
 *   The slug parameter is matched against the projectsData object in
 *   projects.ts.
 *
 * STATIC GENERATION:
 *   generateStaticParams() pre-renders all known project slugs at build time.
 *   This means every project page is statically generated for fast loading.
 *
 * TO ADD A NEW PROJECT PAGE:
 *   Add a new entry to the `projectsData` object in src/data/projects.ts.
 *   The slug (key) will automatically become a new route.
 *
 * ============================================================================
 */

import type { Metadata } from 'next';
import { pageMeta } from '@/lib/page-meta';
import { notFound } from 'next/navigation';
import { V2ProjectDetail } from '@/components/v2/V2ProjectDetail';
import { projectsData, getAllProjectSlugs } from '@/data/projects';
import { localizeProject, localizeVideo } from '@/data/i18n';
import { getLocale, getTranslations } from 'next-intl/server';
import { VideoSchema, BreadcrumbSchema, CaseStudySchema } from '@/app/structured-data';
import { videoForProject, type SiteVideoKey } from '@/data/videos';

/**
 * Generate static paths for all projects at build time.
 * Each slug in projectsData becomes a pre-rendered page.
 */
export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

// The project list is fully known at build time — any other slug is a
// hard 404 at the router level (streaming would otherwise mask notFound()
// behind a 200 shell).
export const dynamicParams = false;

/**
 * Generate metadata (title + description) for each project page.
 * Uses the project's title and description from projectsData.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = localizeProject(slug, await getLocale()) ?? projectsData[slug];

  // Thrown here (before the streamed body starts) so the response is a
  // real HTTP 404, not a streamed 200 shell.
  if (!project) notFound();

  const t = await getTranslations('projects');
  const category = project.category;
  return pageMeta({
    title: t('case_study_title', { title: project.title }),
    description: project.desc,
    path: `/projects/${slug}`,
    image: project.heroImage ?? undefined,
    keywords: [project.title, t('case_study_title', { title: project.title }), `${project.title} website`, `${category.toLowerCase()} case study`, t('meta_title'), 'Blok Blok Studio'],
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // Real 404 for unknown slugs instead of a soft-404 page
  if (!projectsData[slug]) notFound();

  // Two of the case studies carry a client testimonial video. This page is
  // that video's canonical home, so the VideoObject markup lives here rather
  // than on the homepage grid that also plays it.
  const video = videoForProject(slug);
  const locale = await getLocale();
  const nav = await getTranslations('nav');
  const p = localizeProject(slug, locale) ?? projectsData[slug];

  return (
    <div className="page-transition">
      <BreadcrumbSchema items={[
        { name: nav('home'), url: '/' },
        { name: nav('v2_work'), url: '/projects' },
        { name: p.title, url: `/projects/${slug}` },
      ]} />
      <CaseStudySchema name={p.title} description={p.desc} slug={slug} image={p.heroImage} year={p.year} category={p.category} clientUrl={p.url} results={p.results} />
      {video && <VideoSchema videos={[localizeVideo(video.id as SiteVideoKey, locale)]} />}
      <V2ProjectDetail slug={slug} />
    </div>
  );
}
