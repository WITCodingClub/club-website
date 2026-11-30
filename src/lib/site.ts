/**
 * Site-wide links and settings used by the shared Nav and Footer.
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
	icon: string; // Name of image in src/lib/assets to use as icon. For example, this value may be 'discord' to refrence src\lib\assets\{discord}.png
	description: string; // Short one-sentence summary of what the social is for. See examples in socialLinks below.
}


// List of Navlinks for website
export const navLinks: NavLink[] = [
	{ label: 'Home', href: '/' },
	//{ label: 'Projects', href: '/projects' }, // Uncomment when pages are developed
	//{ label: 'Events', href: '/events' },
	{ label: 'Contact', href: '/contact' }
];


export const contactEmail = 'rso_witcc@wit.edu';


// List of available SocialLinks for website
export const socialLinks: SocialLink[] = [
	{ label: 'Discord', href: 'https://discord.gg/fkeM94snmy', icon: 'discord', description: 'Communicate with us'},
	{ label: 'CampusGroups', href: 'https://wit.campusgroups.com/feeds?type=club&type_id=35538', icon: 'campusGroups', description: 'View & register for upcoming events' },
	{ label: 'GitHub', href: 'https://github.com/WITCodingClub/', icon: 'github', description: 'See our projects' },
	{ label: 'Instagram', href: 'https://instagram.com/wit_coding_club', icon: 'insta', description: 'See upcoming events' },
];

/** True when `pathname` is `href` or a child route of `href`. */
export function isActivePath(pathname: string, href: string): boolean {
	if (href === '/') return pathname === '/';
	return pathname === href || pathname.startsWith(`${href}/`);
}
