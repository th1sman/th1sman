export type Project = {
	title: string;
	summary: string;
	details: string;
}

export const projects: readonly Project[] = [
	{
		title: 'Recuperación de un servicio de kubernetes',
		summary: 'Rollback tras reinicios por falta de memoria en un servicio Go.',
		details: 'El rollback recupero el servicio en menos de 5 minutos'
	}

]