/**
 * Site-wide links and settings used by the shared Nav, Footer and Meta.
 * Change these values here, not in the components.
 */


// Link to a page on the Navbar
export interface NavLink {
	label: string;
	href: string;
}

// Link to a contact or social media
export interface SocialLink {
	label: string; // Visible name, for example "Instagram".
	href: string; // Link to social
	icon: string; // Image URL to use as icon
	description: string; // Short one-sentence summary of what the social is for. See examples in socialLinks below.
}


// List of Navlinks for website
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

// Icon image imports
import discordIcon from '$lib/assets/discord.png';
import campusGroupsIcon from '$lib/assets/campusGroups.png';
import githubIcon from '$lib/assets/github.png';
import instaIcon from '$lib/assets/insta.png';


// List of available SocialLinks for website
export const socialLinks: SocialLink[] = [
	{ label: 'Discord', href: 'https://discord.gg/fkeM94snmy', icon: discordIcon, description: 'Communicate with us'},
	{ label: 'CampusGroups', href: 'https://wit.campusgroups.com/feeds?type=club&type_id=35538', icon: campusGroupsIcon, description: 'View & register for upcoming events' },
	{ label: 'GitHub', href: 'https://github.com/WITCodingClub/', icon: githubIcon, description: 'See our projects' },
	{ label: 'Instagram', href: 'https://instagram.com/wit_coding_club', icon: instaIcon, description: 'See upcoming events' },
];

/** True when `pathname` is `href` or a child route of `href`. */
export function isActivePath(pathname: string, href: string): boolean {
	if (href === '/') return pathname === '/';
	return pathname === href || pathname.startsWith(`${href}/`);
}
