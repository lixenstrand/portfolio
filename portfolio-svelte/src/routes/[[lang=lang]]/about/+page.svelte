<script lang="ts">
	import { pathTo, texts } from '$lib/content';
	import PageMeta from '$lib/components/PageMeta.svelte';

	const t = $derived(texts());
</script>

<PageMeta title={t.about.title} description={t.about.description} type="profile" />

<section class="hero hero-about" aria-labelledby="om-rubrik">
	<hgroup>
		<p class="eyebrow">{t.nav.about}</p>
		<h1 id="om-rubrik">{t.about.hero.title}</h1>
	</hgroup>
	<figure class="hero-portrait">
		<img src="/images/IMG_0830_optimized.jpg"
			srcset="/images/IMG_0830-480.webp 480w, /images/IMG_0830-800.webp 800w, /images/IMG_0830.webp 1200w"
			sizes="(max-width: 820px) 38vw, 480px"
			alt={t.portraitAlt} width="1200" height="1200" fetchpriority="high">
	</figure>
	<div class="hero-copy">
		<p class="lede">{t.about.hero.lede}</p>
		<p class="next-role">{t.about.hero.role}</p>
		<div class="cta-group">
			<a href="#erfarenhet" class="cta-primary">
				{t.about.hero.experience}
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v19M4 13l8 8 8-8"/></svg>
			</a>
			<a href="{pathTo('home')}#projects" class="cta-secondary">{t.nav.projects}</a>
		</div>
	</div>
</section>

<div class="about">
	<section>
		<h2>{t.about.why.title}</h2>
		<div class="about-text">
			{#each t.about.why.text as p}<p>{p}</p>{/each}
			<a class="inline-link" href="{pathTo('home')}#affarssystemet">
				{t.seeErp} <span aria-hidden="true">→</span>
			</a>
		</div>
	</section>

	<section id="erfarenhet" aria-labelledby="vag-rubrik">
		<h2 id="vag-rubrik">{t.about.path.title}</h2>
		<div class="about-text">
			<p class="track-key"><span class="key-dev">{t.about.path.dev}</span><span class="key-sales">{t.about.path.sales}</span></p>
			<ol class="career">
				{#each t.about.path.career as role}
					<li class="role {role.track}">
						<p class="role-period">{role.period}</p>
						<div class="role-body">
							<h3>{role.org}</h3>
							{#each role.titles as title}<p class="role-title">{title}</p>{/each}
							{#if role.text}<p>{role.text}</p>{/if}
						</div>
					</li>
				{/each}
			</ol>
		</div>
	</section>

	<section>
		<h2>{t.about.skills.title}</h2>
		<div class="about-text">
			<dl class="skills">
				{#each t.about.skills.items as s}
					<div>
						<dt>{s.area}</dt>
						<dd>{s.items}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</section>

	<section>
		<h2>{t.about.spare.title}</h2>
		<div class="about-text">
			<p>{t.about.spare.text}</p>
		</div>
	</section>
</div>
