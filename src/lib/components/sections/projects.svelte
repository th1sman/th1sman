<script lang="ts">
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import { projects } from '#lib/content/portfolio';
</script>

<section id="proyectos" class="section work" aria-labelledby="titulo-proyectos">
  <header class="work-header">
    <h2 id="titulo-proyectos">Experiencia profesional</h2>
  </header>

  <div class="projects">
    {#each projects as project, index (project.title)}
      <div class="project-item">
        <ProjectCard {project} reverse={index % 2} />
      </div>
    {/each}
  </div>
</section>

<style>

  .work {
     width: min(92rem, calc(100% - 2rem));
  margin-inline: auto;
  }


  .work-header {
  display: grid;
  gap: 5rem 2rem;
  margin-block-end: clamp(2rem, 5vw, 4rem);
}

.work-header h2 {
  max-width: 13ch;
  margin: 0;
  font-size: clamp(2.5rem, 6vw, 5rem);
  line-height: 0.98;
  letter-spacing: -0.055em;
}

.work-header p {
  max-width: 32ch;
}

.projects {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: clamp(2.5rem, 6vw, 5rem) clamp(1.5rem, 3vw, 3rem);
}

@media (min-width: 52rem) {
  .projects {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .projects > :nth-child(even) {
    margin-block-start: clamp(2.5rem, 6vw, 6rem);
  }
} 

 </style>