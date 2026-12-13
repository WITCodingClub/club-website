<!-- Contact page -->

<script lang="ts">

	/* Import the shared Section component used to structure the page content */
	import { Meta, Section } from '$lib';
    import { socialLinks } from '$lib/site';

</script>


<Meta
	title="Contact"
	description="Reach the WIT Coding Club on Discord, CampusGroups, GitHub, and Instagram."
/>


<!-- HTML -->
<Section>
	<div class='grid'>
		{#each socialLinks as social}
			<a class='contactOption' href={social.href} target="_blank" rel="me noopener noreferrer" aria-label={social.label}>
				<img src={social.icon} alt={social.label + ' logo'}>
				<div>
					<p class='coHead'>{social.label}</p>
					<p class='coBody'>{social.description}</p>
				</div>
			</a>
		{/each}
		
	</div>
</Section>


<!-- Page-specific CSS -->
<style>

	.grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
	}

	.contactOption {
		height: 120px;
		border-bottom: 4px black solid;
		margin: 20px;
		opacity: .5;

		display: flex;
		flex-direction: row;
		gap: 20px;

		font-size: 20px;

		transition: .1s ease;
	}

	.contactOption img {
		width: 80px;
		height: auto;
		align-self: flex-start;
	}

	.contactOption .coHead {
		font-weight: bold;
		transform: translateY(-6px);
	}

	.contactOption .coBody {
		opacity: 0;
		transform: translateX(10px);
		transition: .3s ease;
	}

	.contactOption:hover {
		opacity: 1;
	}

	.contactOption:hover .coBody {
		opacity: 1;
		transform: translateX(0px);
	}

	@media (max-width: 768px) {
		
		.grid {
			grid-template-columns: repeat(1, 1fr);
		}

		.contactOption {
			opacity: .75;
		}

		.contactOption .coBody {
			opacity: 1;
			transform: translateX(0px);
		}

	}
	
</style>