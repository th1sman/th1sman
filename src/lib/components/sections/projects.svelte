<script lang="ts">
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import { projects } from '#lib/content/portfolio';
	import { revealOnScroll } from '#lib/actions/revealOnScroll';
</script>

<section id="projects" class="section" use:revealOnScroll>
	<h2 id="titulo-proyectos">Proyectos seleccionados</h2>

	<div class="projects">
		{#each projects as project (project.title)}
		<ProjectCard {project} />	
		{/each}		
	</div>
</section>


<style>
 .projects {
  display: grid;
  grid-template-columns: minmax(0, 2fr);
  align-items: start;
  gap: clamp(1.5rem, 4vw, 3rem);
}

@media (min-width: 52rem) {
  .projects {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .project-item:nth-child(2n) {
    margin-block-start: clamp(2rem, 6vw, 5rem);
  }
}

 </style>