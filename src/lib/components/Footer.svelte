<script lang="ts">
  import { smoothScroll } from '#lib/actions/smoothScroll';    
</script>

<footer class="site-footer">
  <div class="shell footer-inner">
    <p id="#inicio">Jaime Quilodrán <span>· DevSecOps</span></p>

    <a href="#inicio" use:smoothScroll={{ duration: 1100 }}>
      Volver arriba <span aria-hidden="true">↑</span>
    </a>
  </div>
</footer>

<style>
  .site-footer {
    border-top: 1px solid var(--line);
  }

  .footer-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.75rem 1.5rem;
    padding-block: 1.5rem;
  }

  p span {
    color: var(--muted);
  }

  a {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 2.75rem;
    color: var(--accent);
  }
</style>