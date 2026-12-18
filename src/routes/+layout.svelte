<script>
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import Navbar from '#lib/components/Navbar.svelte';
	import Footer from '#lib/components/Footer.svelte';
	let { children } = $props();
</script>

<header class="site-header">
<div class="shell">
  <Navbar />
</div>
</header>

<style>
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--background, #11131d);
  border-bottom: 1px solid var(--line, #41485c);
}


</style>

{@render children()}

<Footer />
