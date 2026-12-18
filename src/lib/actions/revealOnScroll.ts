export function revealOnScroll(node: HTMLElement) {
	const reducedMotion = window.matchMedia('prefers-reduced-motion: reduce');

	if(!('intersectionObserver' in window) || reducedMotion.matches) return;

	let animation: Animation | undefined;

	const observer = new IntersectionObserver (
		([entry]) => {
			if (!entry?.isIntersecting) return;

			observer.unobserve(node);

			if(reducedMotion.matches || node.matches(':focus-within')) return;

			animation = node.animate (
				[
					{ opacity: 0.65, transform: 'translateY(20px)'},
					{ opacity: 1, transform: 'translateY(0)'}
				 ],
				 {
					duration: 550,
					easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
 				 } 
 				)
			},
			{ threshold: 0.12 }
		)
	observer.observe(node)

	return {
		destroy() {
			observer.disconnect()
			animation?.cancel()
		}
	}
}