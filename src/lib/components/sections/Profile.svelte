<script lang="ts">
  import { revealOnScroll } from '#lib/actions/revealOnScroll';
</script>


<section id="perfil" class="section profile" aria-labelledby="perfil-titulo">
  <div class="profile-copy">
    <h2 id="perfil-titulo">Cómo trabajo</h2>

    <p class="muted">
      Analizo hallazgos de vulnerabilidades con Tenable One y los priorizo según la severidad, la exposición y la criticidad de los activos afectados. Con ese contexto, coordino la remediación con los equipos responsables, doy seguimiento a las acciones acordadas y reviso la evidencia técnica para validar el cierre.
    </p>

    <p class="muted">
      He trabajado en entornos AWS, Azure, OCI y on-premise. En OCI, evalúo la postura de seguridad cloud e investigo configuraciones de riesgo, como permisos excesivos en Kubernetes, para entender su alcance y orientar las correcciones.
    </p>
  </div>

  <div class="profile-portrait" use:revealOnScroll>
    <img src="/projects/jaime.webp" alt="Retrato de Jaime Quilodrán" loading="lazy" />
  </div>
</section>

<style>
  .profile {
    display: grid;
    gap: clamp(1.5rem, 5vw, 4rem);
    align-items: stretch;
  }

  .profile-copy h2 {
    margin: 0 0 1.25rem;
    font-size: clamp(2.5rem, 5vw, 4.5rem);
    line-height: 1;
    letter-spacing: -0.045em;
  }

  .profile-copy p {
    max-width: 52ch;
    margin: 0;
    font-size: clamp(1.05rem, 1.6vw, 1.35rem);
    line-height: 1.6;
  }

  .profile-copy p + p {
    margin-block-start: 1rem;
  }

  .profile-portrait {
    position: relative;
    border-radius: 0.35rem;
    aspect-ratio: 4 / 5;
    overflow: hidden;
    border-radius: 1rem;
    background: var(--surface);
  }

  .profile-portrait img {
  position: absolute;
  inset: 0;
  margin: auto;
  display: block;
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 100%;
  border-radius: 0.35rem;
}

  @media (min-width: 48rem) {
    .profile {
      grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
    }

    .profile-portrait {
      aspect-ratio: auto;
    }
  }

  @media (prefers-reduced-motion: no-preference) {
  .profile-portrait {
    opacity: 1;
    transition: opacity 700ms ease-out;
  }

  .profile-portrait[data-reveal-pending] {
    opacity: 0;
    transition: none;
  }
}
</style>