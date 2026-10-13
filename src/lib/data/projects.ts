import _projectsData from './projects.json';

export interface ProjectJson {
	name: string;
	shortDescription: string;
	shortDescriptionFr?: string;
	slug: string;
	thumbnail?: { src: string; alt: string };
	firstPage: boolean;
	url: string;
	website?: string;
	language: string;
	skills: string[];
	commitSha: string;
}

const projectsData = _projectsData as ProjectJson[];

export interface Project {
	name: string;
	slug: string;
	shortDescriptions: Record<string, string>;
	descriptions: Record<string, string>;
	thumbnail?: {
		src: string;
		alt: string;
	};
	firstPage: boolean;
	url: string;
	website?: string;
	language: string;
	skills: string[];
	commitSha: string;
}

const descriptionFiles = import.meta.glob('/src/lib/content/*/projects/*.html', {
	query: '?raw',
	import: 'default',
	eager: true
});

const descriptionsBySlug: Record<string, Record<string, string>> = {};

Object.entries(descriptionFiles).forEach(([path, content]) => {
	const parts = path.split('/');
	const contentIndex = parts.indexOf('content');
	const locale = parts[contentIndex + 1];
	const slug = parts[parts.length - 1].replace('.html', '');

	if (!descriptionsBySlug[slug]) descriptionsBySlug[slug] = {};
	descriptionsBySlug[slug][locale] = String(content);
});

const projects: Project[] = projectsData.map((project) => {
	const descs = descriptionsBySlug[project.slug] || {};
	return {
		name: project.name,
		slug: project.slug,
		thumbnail: project.thumbnail,
		firstPage: project.firstPage,
		url: project.url,
		website: project.website,
		language: project.language,
		skills: project.skills,
		commitSha: project.commitSha,
		shortDescriptions: {
			en: project.shortDescription,
			...(project.shortDescriptionFr ? { fr: project.shortDescriptionFr } : {})
		},
		descriptions: {
			en: descs['en'] || '',
			...(descs['fr'] ? { fr: descs['fr'] } : {})
		}
	};
});

export default projects;
