/**
 * Site-wide links and settings used by the shared Nav, Footer and Meta.
 * Change these values here, not in the components.
 */

export interface NavLink {
	label: string;
	href: string;
}

export interface SocialLink {
	/** Visible name, for example "Instagram". Also used as the icon's accessible label. */
	label: string;
	href: string;
	/** Icon key. Footer.svelte has the matching SVG. */
	icon: 'instagram';
}

export const navLinks: NavLink[] = [
	{ label: 'Home', href: '/' },
	{ label: 'Projects', href: '/projects' },
	{ label: 'Events', href: '/events' },
	{ label: 'Contact', href: '/contact' }
];

export const siteName = 'WIT Coding Club';

/** Production origin, used for absolute URLs in meta tags. No trailing slash. */
export const siteUrl = 'https://witcc.dev';

/** Default meta description, used by the home page and any page without its own. */
export const siteDescription =
	'Our purpose is to bring together a community of students who are interested and motivated in practicing their programming abilities. We\'re open to all students across the COF.';

/**
 * Link preview image, served from static/. Keep width and height in step with the file.
 * A wide image (1200 x 630) gets the large Twitter card; a square one gets the small card.
 */
export const siteImage = {
	path: '/assets/og-image.png',
	width: 500,
	height: 500,
	alt: 'WIT Coding Club logo'
};

export const contactEmail = 'rso_witcc@wit.edu';

export const socialLinks: SocialLink[] = [
	{ label: 'Instagram', href: 'https://instagram.com/wit_coding_club', icon: 'instagram' }
];

/** True when `pathname` is `href` or a child route of `href`. */
export function isActivePath(pathname: string, href: string): boolean {
	if (href === '/') return pathname === '/';
	return pathname === href || pathname.startsWith(`${href}/`);
}
