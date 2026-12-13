<script lang="ts">
	import { page } from '$app/state';
	import { siteDescription, siteImage, siteName, siteUrl } from '../site';

	interface Props {
		/** Page name, shown as "WIT Coding Club - {title}". Leave out on the home page. */
		title?: string;
		/** One or two sentences for search results and link previews. */
		description?: string;
	}

	let { title, description = siteDescription }: Props = $props();

	const fullTitle = $derived(title ? `${siteName} - ${title}` : siteName);
	const url = $derived(`${siteUrl}${page.url.pathname}`);

	// Crawlers need an absolute URL. Use the serving origin, not siteUrl, so preview deploys link
	// to their own copy of the image.
	const image = $derived(`${page.url.origin}${siteImage.path}`);
	const card = siteImage.width > siteImage.height ? 'summary_large_image' : 'summary';
</script>

<!-- Title, description, Open Graph, and Twitter card tags. Use once on every page. -->
<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={siteName} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={image} />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content={String(siteImage.width)} />
	<meta property="og:image:height" content={String(siteImage.height)} />
	<meta property="og:image:alt" content={siteImage.alt} />

	<meta name="twitter:card" content={card} />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
	<meta name="twitter:image:alt" content={siteImage.alt} />
</svelte:head>
