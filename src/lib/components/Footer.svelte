<script lang="ts">
	import logo from '$lib/assets/witcc_logo.png';
	import { contactEmail, socialLinks, type SocialLink } from '$lib/site';

	interface Props {
		email?: string;
		socials?: SocialLink[];
	}

	let { email = contactEmail, socials = socialLinks }: Props = $props();
</script>

<footer class="footer label-bar">
	<!-- Phones: one row (email left, icons right). The logo and labels show from md up. -->
	<div class="flex w-full items-center justify-between gap-4 px-gutter py-3 md:gap-6 md:py-8">
		<div class="flex items-center gap-9">
			<!-- <img src={logo} alt="" width="64" height="64" class="hidden size-[var(--logo-size)] md:block" /> -->
			<div>
				<!-- Deprecated email link -->

				<!-- <p class="m-0 hidden md:block">Contact</p>
				<a class="footer__link inline-flex items-center gap-2" href="mailto:{email}">
					<svg
						viewBox="0 0 24 24"
						width="20"
						height="20"
						aria-hidden="true"
						class="shrink-0 md:hidden"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linejoin="round"
					>
						<rect x="3" y="5" width="18" height="14" rx="2" />
						<path d="M3 7l9 6 9-6" />
					</svg>
					{email}
				</a> -->

			</div>
		</div>

		<!-- Social links (only the first one is used rn) -->
		{#if socials.length > 0}
			<div class="flex items-center md:flex-col md:gap-2">
				<!-- <p class="m-0 hidden md:block">Follow us</p> -->
				<ul class="flex gap-2">
					{#each [socials[0]] as social (social.href)}
						<li>
							<a
								class="footer__icon"
								href={social.href}
								target="_blank"
								rel="me noopener noreferrer"
								aria-label={social.label}
							>
								<img src={'src\\lib\\assets\\' + social.icon + '.png'} alt={social.label + ' logo'} width='28px' height='28px'>

							</a>
						</li>
					{/each}
				</ul>
			</div>
		{/if}

	</div>
</footer>

<style>
	.footer {
		background: var(--bg-bar);
		color: var(--text-ink);
	}

	/* Deprecated selectors for email */
	/*
	.footer__link {
		color: inherit;
		text-decoration: none;
		text-underline-offset: 0.3em;
		overflow-wrap: anywhere;
	}

	.footer__link:hover {
		text-decoration: underline;
	}
	*/

	.footer__icon {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border-radius: var(--radius-button);
		color: inherit;
		transition: background-color 0.15s;
	}

	.footer__icon:hover {
		background: var(--accent-hover);
	}
</style>
