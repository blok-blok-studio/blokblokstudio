import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { localizedProjects } from '@/data/i18n';
import { V2ProjectsContent } from '@/components/v2/V2ProjectsContent';
import { BreadcrumbSchema, WorkCollectionSchema } from '@/app/structured-data';
import { pageMeta } from '@/lib/page-meta';
import { PROJECT_IMAGES } from '@/data/project-cards';

/**
 * /projects is the "Work" page in the navigation: every public case study.
 * Title, description and keywords come from the projects.meta_* messages.
 */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('projects');
  return pageMeta({
    title: t('meta_title'),
    description: t('meta_description'),
    path: '/projects',
    keywords: t('meta_keywords').split(',').map((k) => k.trim()).filter(Boolean),
  });
}

export default async function ProjectsPage() {
  const nav = await getTranslations('nav');
  const t = await getTranslations('projects');
  const projects = localizedProjects(await getLocale());
  return (
    <div className="page-transition">
      <BreadcrumbSchema items={[
        { name: nav('home'), url: '/' },
        { name: nav('v2_work'), url: '/projects' },
      ]} />
      <WorkCollectionSchema
        name={t('meta_title')}
        description={t('meta_description')}
        items={projects.map((p) => ({ name: p.title, url: `/projects/${p.slug}`, description: p.desc, image: PROJECT_IMAGES[p.slug] ?? p.heroImage }))}
      />
      <V2ProjectsContent projects={projects} />
    </div>
  );
}
