export type Project = {
	title: string;
	summary: string;
	details: string;
	image?: {
		src: string;
		alt: string;
	};
};

export const projects: readonly Project[] = [
	{
		title: "Proyecto Penicilina Banco Falabella Chile",
		summary:
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequa",
		details: "El rollback recupero el servicio en menos de 5 minutos",
		image: {
			src: "/projects/project1.jpg",
			alt: "Proyecto de prueba",
		},
	},
	{
		title: "Proyecto random",
		summary:
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequa",
		details: "El rollback recupero el servicio en menos de 5 minutos",
		image: {
			src: "/projects/project2.jpg",
			alt: "Projecto de prueba2",
		},
	},
	{
		title: "DevSecOps IMED",
		summary:
			"Rollback tras reinicios por falta de memoria en un servicio Go.",
		details: "El rollback recupero el servicio en menos de 5 minutos",
		image: {
			src: "/projects/project3.jpg",
			alt: "projecto de prueba3",
		},
	},
	{
		title: "Proyecto 4",
		summary:
			"Rollback tras reinicios por falta de memoria en un servicio Go.",
		details: "El rollback recupero el servicio en menos de 5 minutos",
		image: {
			src: "/projects/project4.jpg",
			alt: "projecto de prueba3",
		},
	},
];
