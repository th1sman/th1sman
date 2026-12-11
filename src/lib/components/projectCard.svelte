<script lang="ts">
	import type { Project } from '#lib/content/portfolio';

	let { project }: { project: Project } = $props();
</script>


<article>
	<h3>{project.title}</h3>
	<p>{project.summary}</p>

	<details>
		<summary>Ver decisiones</summary>
		<p>{project.details}</p>
	</details>

</article>	