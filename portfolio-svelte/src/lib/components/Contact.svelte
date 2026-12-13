<script lang="ts">
	import { texts } from '$lib/content';

	const t = $derived(texts());
	const email = 'mlixenstrand@gmail.com';
</script>

<section id="kontakt" class="contact" aria-labelledby="kontakt-rubrik" tabindex="-1">
	<h2 id="kontakt-rubrik" class="eyebrow">{t.contact.title}</h2>
	<div class="contact-body">
		<!-- Keep the email text separate from the space before the arrow when Cloudflare restores it. -->
		<a class="contact-email" href="mailto:{email}">
			<span>{email}</span>
			<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20 20 4 M4 4h16v16"/></svg>
		</a>
		<ul class="contact-links">
			<li><a href="https://www.linkedin.com/in/magnus-lixenstrand/" target="_blank" rel="noopener noreferrer" aria-label={t.contact.linkedinLabel}>LinkedIn</a></li>
			<li><a href={t.cv.href} target="_blank" rel="noopener noreferrer" aria-label={t.cv.linkLabel}>{t.cv.link}</a></li>
			<li><a href={t.cvOther.href} target="_blank" rel="noopener noreferrer" aria-label={t.cvOther.label} lang={t.cvOther.lang}>{t.cvOther.link}</a></li>
		</ul>
	</div>
</section>
