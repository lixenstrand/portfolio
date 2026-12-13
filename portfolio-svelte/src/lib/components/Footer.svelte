<script lang="ts">
	import { texts } from '$lib/content';
	import Contact from './Contact.svelte';

	const t = $derived(texts());
	const currentYear = new Date().getFullYear();
</script>

<footer class="site-footer">
	<Contact />
	<div class="credits">
		<p>© {currentYear} Magnus Lixenstrand · Jönköping</p>
		<p>{t.footer.truck} <a href="https://sketchfab.com/3d-models/scania-truck-59889032d0ad457c81d7e058c79eedf8">PAndras</a>, {t.footer.edited} · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p>
	</div>
</footer>
