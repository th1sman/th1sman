export type Project = {
	title: string;
	summary: string;
	details: string;
	image?: {
		src: string;
		alt: string;
	}
}

export const projects: readonly Project[] = [
	{
		title: 'Recuperación de un servicio de kubernetes',
		summary: 'Rollback tras reinicios por falta de memoria en un servicio Go.',
		details: 'El rollback recupero el servicio en menos de 5 minutos'
	},
	{
		title: 'Proyecto random',
		summary: 'Rollback tras reinicios por falta de memoria en un servicio Go.',
		details: 'El rollback recupero el servicio en menos de 5 minutos'
	},
	{
		title: 'Proyecto omegarandom',
		summary: 'Rollback tras reinicios por falta de memoria en un servicio Go.',
		details: 'El rollback recupero el servicio en menos de 5 minutos'
	}
]