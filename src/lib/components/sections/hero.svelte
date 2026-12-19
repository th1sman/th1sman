<script lang="ts">
    import { onMount } from 'svelte';

    let video: HTMLVideoElement;
    let playing =  $state(false);


    onMount(() => {
        if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
            void video.play().catch(() => {});
        }
    });

    function toogleVideo() {
        if (video.paused) {
            void video.play().catch(() => {});
        } else {
            video.pause();
        }
    }
</script>

<section id="inicio" class="hero" aria-labelledby="titulo">
    <video
        bind:this={video}
        class="hero-video"
        src="/videos/hero.mp4"
        muted
        loop
        playsinline
        aria-hidden="true"
        onplay={() => (playing = true)}
        onpause={() => (playing = false)}>
    </video>
    <div class="hero-content">
        <p class="eyebrow">Jaime Quilodrán - Consultor DevSecOps Senior</p> 

<h1 id="titulo">
    Despliegues seguros, servicios que se recuperan
</h1>
<p class="intro muted">
    Automatizo controles de seguridad en CI/CD y ayudo a operar plataformas
    cloud que los equipos puedan desplegar, monitorear y recuperar
</p>
<a href="#proyectos" class="cta">Ver proyectos <span aria-hidden="true">↓</span></a>
</div>

</section>
<style>
	.hero {
		position: relative;
        isolation: isolate;
        display: grid;
        align-items: center;
        min-height: 82svh;
        padding: clamp(1.25rem, 5vw, 5rem);
        padding-block-end: max(5rem, 8svh);
        overflow: hidden;
        background: var(--background, #11131d);
	}

    .hero-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
 }

 .hero::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to top, var(--background, #11131d), transparent 45%),
    linear-gradient(90deg, rgb(0 0 0 / 75%), rgb(0 0 0 / 15%));
  pointer-events: none;
}

.hero::after {
  content: '';
  background: linear-gradient(90deg, rgb(0 0 0 / 78%), rgb(0 0 0 / 35%));
  pointer-events: none;
}

.hero-content,
.video-control {
  z-index: 1;
}

.hero-content {
  color: white;
}

	h1 {
	max-width: 18ch;
    margin: 0.35em 0;
    font-size: clamp(2.25rem, 6vw, 5.75rem);
    line-height: 1.02;
    letter-spacing: -0.055em;
	}

.intro {
    max-width: 52ch;
  }

  .cta {
    display: inline-flex;
    gap: 0.75rem;
    margin-top: 1.5rem;
    padding: 0.75rem 1rem;
    border-radius: 0.4rem;
    background: var(--accent);
    color: var(--background);
    font-weight: 700;
  }

</style>