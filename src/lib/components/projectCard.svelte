<script lang="ts">
	import type { Project } from '#lib/content/portfolio';
  import { revealOnScroll } from '#lib/actions/revealOnScroll';

  let { project, reverse = false } : { 
    project: Project,
    reverse?: boolean; 
  } = $props();

</script>

<article class="project-card" class:reverse={reverse} use:revealOnScroll>
  {#if project.image}
    <div class="project-media">
      <img
        class="project-image"
        src={project.image.src}
        alt={project.image.alt}
        loading="lazy"
      />
    </div>
  {/if}

  <div class="project-body">
    <h3>{project.title}</h3>
    <p>{project.summary}</p>
    <!-- Aquí va también «Ver decisiones». -->
  </div>
</article>

<style>
	article {
  border-bottom: 1px solid var(--line);
  padding-block-end: 1.25rem;
}

.project-card {
 display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
  padding-block-end: 1.5rem;
  border-bottom: 1px solid var(--line);
}

.project-card[data-reveal-pending] {
  opacity: 0;
  transform: translateY(24px);
  transition: none;
}

@media (min-width: 48rem) {
  .project-card:has(> .project-media) {
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    grid-template-areas: "foto texto";
  }

  .project-card.reverse:has(> .project-media) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
    grid-template-areas: "texto foto";
  }

  .project-media {
    grid-area: foto;
  }

  .project-card:has(> .project-media) > .project-body {
    grid-area: texto;
  }
}

.project-card {
  display: grid;
  gap: 1.25rem;
}

.project-body {
  align-self: start;
  padding-block-start: 0;
  min-width: 0;
}

.project-media {
  aspect-ratio: 3 / 5;
  overflow: hidden;
  border-radius: 0.5rem;
  background: var(--surface);
}

.project-body h3 {
  margin: 0 0 1rem;
  max-width: none;
  font-size: clamp(2rem, 4vw, 4rem);
  line-height: 1.05;
  text-wrap: balance;
}

.project-body p {
   margin: 0;
  max-width: 42ch;
  font-size: clamp(1rem, 1.4vw, 1.25rem);
  line-height: 1.55;
}

.project-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}


</style>