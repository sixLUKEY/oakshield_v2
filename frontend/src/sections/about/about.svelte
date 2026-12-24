<script lang="ts">
	import { site } from '$lib/content';
	import { gatehousePicture } from '$lib/images/services';
</script>

<section class="section about-section" id="about" aria-labelledby="about-heading">
	<div class="container about-grid">
		<div class="about-copy">
			<span class="eyebrow">{site.about.eyebrow}</span>
			<h2 id="about-heading">{site.about.title}</h2>
			<p>{site.about.description}</p>
			<div id="values" class="values">
				<h3>Our vision</h3>
				<p>{site.values.vision}</p>
				<h3>Our values</h3>
				<p>{site.values.names.join(', ')}.</p>
			</div>
		</div>
		<img
			{...gatehousePicture}
			sizes="(max-width: 800px) 100vw, 45vw"
			width="607"
			height="336"
			loading="lazy"
			alt="Security officer at a site entrance with a boom gate"
		/>
		<h3 class="steps-title">{site.about.stepsTitle}</h3>
		<ol>
			{#each site.about.steps as step, index}
				<li>
					<span class="step-number">0{index + 1}</span>
					<div>
						<h4>{step.title}</h4>
						<p>{step.description}</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	.about-section {
		background: var(--paper-deep);
	}
	.about-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		align-items: center;
		column-gap: 8%;
		row-gap: 52px;
	}

	img {
		width: 100%;
		border-radius: 6px;
	}

	ol {
		grid-column: 1/-1;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 36px;
		list-style: none;
		padding: 0;
		margin: 0;
	}
	h2 {
		margin-top: 22px;
	}
	.about-copy > p {
		margin: 24px 0;
		color: var(--muted);
		font-size: 1rem;
	}

	li {
		display: flex;
		align-items: start;
		gap: 20px;
		padding-top: 24px;
		border-top: 1px solid var(--line);
	}
	.step-number {
		font-size: 1.12rem;
		font-weight: 700;
		color: var(--gold-ink);
	}
	h3,
	h4 {
		font-size: 1rem;
		font-weight: 700;
	}
	.values h3 {
		margin-top: 16px;
	}
	.values p {
		color: var(--muted);
	}
	.steps-title {
		grid-column: 1/-1;
		font-size: 1.5rem;
		letter-spacing: -0.03em;
		margin-bottom: -24px;
	}
	li p {
		font-size: 1rem;
		color: var(--muted);
		margin-top: 8px;
	}
	@media (max-width: 1000px) {
		.about-grid {
			gap: 40px;
		}
	}
	@media (max-width: 800px) {
		.about-grid {
			grid-template-columns: 1fr;
		}
		ol {
			grid-template-columns: 1fr;
			gap: 24px;
		}
	}
</style>
