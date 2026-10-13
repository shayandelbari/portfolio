export interface Experience {
	company: string;
	positions: Record<string, string>;
	start: string;
	end?: string;
	descriptions: Record<string, string>;
}

const descriptionFiles = import.meta.glob('/src/lib/content/*/experience/*.html', {
	query: '?raw',
	import: 'default',
	eager: true
});

const descriptionsByKey: Record<string, Record<string, string>> = {};

Object.entries(descriptionFiles).forEach(([path, content]) => {
	const parts = path.split('/');
	const contentIndex = parts.indexOf('content');
	const locale = parts[contentIndex + 1];
	const filename = parts[parts.length - 1].replace('.html', '');

	if (!descriptionsByKey[filename]) descriptionsByKey[filename] = {};
	descriptionsByKey[filename][locale] = String(content);
});

const positionsByKey: Record<string, Record<string, string>> = {
	'aryanDukeDescriptionWeb': {
		en: 'Website Administrator and IT Specialist',
		fr: 'Administrateur de site web et Spécialiste IT'
	},
	'aryanDukeDescriptionGraphic': {
		en: 'Graphic Designer',
		fr: 'Designer graphique'
	},
	'aryanDukeDescription3D': {
		en: '3D Artist',
		fr: 'Artiste 3D'
	}
};

const experience: Experience[] = [
	{
		company: 'Aryan Duke Parsi',
		positions: positionsByKey['aryanDukeDescriptionWeb'],
		descriptions: descriptionsByKey['aryanDukeDescriptionWeb'] || { en: '' },
		start: 'October 2022',
		end: 'November 2023'
	},
	{
		company: 'Aryan Duke Parsi',
		positions: positionsByKey['aryanDukeDescriptionGraphic'],
		descriptions: descriptionsByKey['aryanDukeDescriptionGraphic'] || { en: '' },
		start: 'November 2021',
		end: 'October 2022'
	},
	{
		company: 'Aryan Duke Parsi',
		positions: positionsByKey['aryanDukeDescription3D'],
		descriptions: descriptionsByKey['aryanDukeDescription3D'] || { en: '' },
		start: 'June 2021',
		end: 'November 2021'
	}
];

export default experience;
