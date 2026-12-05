export type Section = {
	href: '/start' | '/treatise' | '/dex' | '/edge' | '/models' | '/about';
	label: string;
	blurb: string;
};

export const sections: Section[] = [
	{ href: '/start', label: 'Start here', blurb: 'A short walkthrough of Conciliatorics.' },
	{ href: '/treatise', label: 'Treatise', blurb: 'The full text, with explainer panels.' },
	{ href: '/dex', label: 'CIC-Dex', blurb: 'Trace CIC through the equation graph.' },
	{ href: '/edge', label: 'Edges', blurb: 'Extensions beyond the chapters, one leaf at a time.' },
	{ href: '/models', label: 'Models', blurb: 'Agent-based models of Conciliatorics operators.' },
	{ href: '/about', label: 'About', blurb: 'The main project, and how to reach me.' }
];

export function sectionIsActive(pathname: string, href: Section['href']): boolean {
	if (href === '/treatise') {
		return pathname === '/treatise' || /^\/\d/.test(pathname);
	}
	if (href === '/dex') {
		return pathname === '/dex' || pathname.startsWith('/dex/');
	}
	if (href === '/edge') {
		return pathname === '/edge' || pathname.startsWith('/edge/');
	}
	if (href === '/models') {
		return pathname === '/models' || pathname.startsWith('/models/');
	}
	return pathname === href;
}
