export type Category = 'Residential' | 'Commercial';

export interface Project {
	slug: string;
	title: string;
	subtitle: string;
	category: Category;
	year: number;
	location: string;
	area: string;
	status: 'Completed' | 'In progress';
	timeline: string;
	scope: string;
	hero: string;
	images: string[];
	portraits: string[];
	overview: string[];
}

export const projects: Project[] = [
	{
		slug: 'linden-residence',
		title: 'Linden Residence',
		subtitle: 'A family home tuned to the light',
		category: 'Residential',
		year: 2025,
		location: 'Hillside Quarter',
		area: '420 m²',
		status: 'Completed',
		timeline: '2023 to 2025',
		scope: 'Full interior design, build and furnishing',
		hero: '1600210492486-724fe5c67fb0',
		images: [
			'1600210491892-03d54c0aaf87',
			'1600566753086-00f18fb6b3ea',
			'1600585152220-90363fe7e115'
		],
		portraits: [
			'1600607687644-c7171b42498f',
			'1600488999585-e4364713b90a',
			'1600121848594-d8644e57abab',
			'1618221195710-dd6b41faaea6'
		],
		overview: [
			'Linden Residence began as a dark, divided house that a young family had outgrown. We opened the ground floor into one generous room. Light now crosses it from morning to late afternoon, and soft partitions of oak and linen keep the separate spaces of family life.',
			'The palette is deliberately quiet: limewashed walls, honed limestone, white oak and brushed bronze. Every surface was chosen to warm with age and wear, so the house becomes more itself the longer it is lived in.',
			'Our own joiners built the kitchen, the library wall and the bedroom wardrobes in our workshop, then installed them with millimetre tolerances against the new plaster. Because design and build came from one team, nothing was value-engineered away between drawing and site.',
			'The family moved in fourteen months after our first conversation, into a home that was finished down to the linen in the drawers.'
		]
	},
	{
		slug: 'halden-offices',
		title: 'Halden Offices',
		subtitle: 'A workplace that feels like a studio',
		category: 'Commercial',
		year: 2024,
		location: 'Central Business District',
		area: '1,850 m²',
		status: 'Completed',
		timeline: '2023 to 2024',
		scope: 'Workplace strategy, interior design and fit-out',
		hero: '1497366811353-6870744d04b2',
		images: [
			'1497366216548-37526070297c',
			'1517502884422-41eaead166d4',
			'1524758631624-e2822e304c36'
		],
		portraits: [
			'1604328698692-f76ea9498e76',
			'1497215842964-222b430dc094',
			'1600494603989-9650cf6ddd3d'
		],
		overview: [
			'Halden, an investment firm, asked for an office its people would choose to come to. We spent the first month observing how the teams actually worked, then planned the floor around three settings: focus, gather and host.',
			'The raw concrete shell was kept and softened rather than hidden. Acoustic timber ceilings, wool rugs and planted thresholds bring the noise down. Full-height glazing keeps the long city views open to everyone, not only the corner offices.',
			'We fitted out the space in eleven weeks while the client stayed in their previous office. Our site team ran the trades, the custom furniture came from our workshop, and the keys were handed over on a Friday so that teams could start on Monday.'
		]
	},
	{
		slug: 'noir-penthouse',
		title: 'Noir Penthouse',
		subtitle: 'Evening rooms above the city',
		category: 'Residential',
		year: 2025,
		location: 'Waterfront Tower',
		area: '310 m²',
		status: 'Completed',
		timeline: '2024 to 2025',
		scope: 'Interior design, custom joinery and styling',
		hero: '1564078516393-cf04bd966897',
		images: [
			'1616594039964-ae9021a400a0',
			'1600566752355-35792bedcfea',
			'1600573472550-8090b5e0745e'
		],
		portraits: [
			'1631049307264-da0ec9d70304',
			'1620626011761-996317b8d101',
			'1618219908412-a29a1bb7b86e'
		],
		overview: [
			'The owner of this penthouse comes home after dark, so we designed it for the evening. The rooms are deep and quiet, wrapped in smoked oak, charcoal plaster and bronze, and the city lights do the rest.',
			'Lighting was designed at the same time as the architecture. Concealed coves, low pools of light and dimmable scenes let the apartment move from a bright morning kitchen to a dim and intimate lounge.',
			'All of the joinery was built in our workshop, from the fluted bedhead to the bar cabinet. A 3D survey of the apartment let us fabricate it off-site while the building works continued.'
		]
	},
	{
		slug: 'ember-dining-room',
		title: 'Ember Dining Room',
		subtitle: 'Warmth, iron and open fire',
		category: 'Commercial',
		year: 2025,
		location: 'Old Market District',
		area: '640 m²',
		status: 'Completed',
		timeline: '2024 to 2025',
		scope: 'Restaurant interior, lighting and turnkey build',
		hero: '1555396273-367ea4eb4db5',
		images: ['1414235077428-338989a2e8c0', '1554118811-1e0d58224f24', '1501339847302-ac426a4a7cbb'],
		portraits: ['1517502884422-41eaead166d4', '1586023492125-27b2c045efd7'],
		overview: [
			'Ember occupies a former ironworks. We kept the steel trusses, the brick and the mezzanine, and built a restaurant that feels as if it has always been there.',
			'An open fire kitchen anchors the room, with banquettes, communal tables and a long bar arranged around it, so every seat has a view of the cooking. Pendant lights hang low over each table to keep the room intimate when it is full.',
			'The work was delivered turnkey: design, permits, mechanical coordination, joinery and the final styling. The restaurant opened on the date announced to the public.'
		]
	},
	{
		slug: 'casa-alba',
		title: 'Casa Alba',
		subtitle: 'Pale stone and open water',
		category: 'Residential',
		year: 2024,
		location: 'Lakeshore',
		area: '560 m²',
		status: 'Completed',
		timeline: '2022 to 2024',
		scope: 'Renovation, interior architecture and build',
		hero: '1600607687939-ce8a6c25118c',
		images: ['1604014237800-1c9102c219da', '1507089947368-19c1da9775ae', '1600573472550-8090b5e0745e'],
		portraits: ['1620626011761-996317b8d101', '1600566752355-35792bedcfea', '1616137466211-f939a420be84'],
		overview: [
			'Casa Alba is a lakeside house that had been renovated many times and never resolved. We removed the additions and brought the house back to a clear plan of three volumes around a central stair.',
			'Pale travertine runs from the entrance hall out to the terrace, joining the inside to the water. The kitchen is a single block of stone and oak, and it works as the place where the household gathers.',
			'We ran the build as one contract, with a single site lead and a weekly walkthrough with the owners. The house was completed within two percent of the agreed budget.'
		]
	},
	{
		slug: 'meridian-hotel-suites',
		title: 'Meridian Suites',
		subtitle: 'Thirty-two rooms, one quiet signature',
		category: 'Commercial',
		year: 2026,
		location: 'Harbour Road',
		area: '2,900 m²',
		status: 'In progress',
		timeline: '2025 to 2026',
		scope: 'Hospitality interiors, FF&E and phased fit-out',
		hero: '1590490360182-c33d57733427',
		images: ['1631049307264-da0ec9d70304', '1582719478250-c89cae4dc85b', '1566073771259-6a8506099945'],
		portraits: ['1505693416388-ac5ce068fe85', '1571508601891-ca5e7a713859', '1620626011761-996317b8d101'],
		overview: [
			'Meridian is a boutique hotel being refurbished floor by floor while it stays open. Each of the thirty-two suites shares one material language of walnut, wool and aged brass, and each is planned around its own view of the harbour.',
			'We built a full-scale prototype suite in our workshop first. The owners slept in it, housekeeping tested it, and the final details were set before a single room was opened up.',
			'The fit-out runs in quiet phases of four rooms at a time, with prefabricated joinery and bathrooms that arrive ready to install. Guests can stay in the hotel throughout the work.'
		]
	},
	{
		slug: 'oak-and-stone-house',
		title: 'Oak & Stone House',
		subtitle: 'Natural materials, slow living',
		category: 'Residential',
		year: 2023,
		location: 'Garden Estate',
		area: '380 m²',
		status: 'Completed',
		timeline: '2022 to 2023',
		scope: 'Interior design, furniture and build',
		hero: '1616486338812-3dadae4b4ace',
		images: ['1583847268964-b28dc8f51f92', '1615529182904-14819c35db37', '1556912173-3bb406ef7e77'],
		portraits: ['1615874959474-d609969a20ed', '1618220179428-22790b461013', '1631679706909-1844bbd07221'],
		overview: [
			'The owners asked for a home that would feel calm on a Sunday afternoon, all week. We answered with a small set of honest materials: solid oak, tumbled stone, wool, rattan and linen.',
			'Furniture was designed together with the rooms. Low sofas, a long oak dining table and woven pendants keep everyone at the same easy height, and the plants were planned as carefully as the lighting.',
			'Our team built and installed everything, from the stone hearth to the bedroom panelling, in a seven-month programme.'
		]
	},
	{
		slug: 'thread-boutique',
		title: 'Thread Boutique',
		subtitle: 'A flagship that sells by restraint',
		category: 'Commercial',
		year: 2024,
		location: 'Gallery Row',
		area: '220 m²',
		status: 'Completed',
		timeline: '2024',
		scope: 'Retail concept, display systems and fit-out',
		hero: '1441986300917-64674bd600d8',
		images: ['1567401893414-76b7b1e5a7a5', '1586023492125-27b2c045efd7', '1604328698692-f76ea9498e76'],
		portraits: ['1567016432779-094069958ea5', '1618219908412-a29a1bb7b86e'],
		overview: [
			'For Thread’s first flagship store we designed a calm, gallery-like backdrop that lets the garments do the talking. Modular steel and oak display systems can be reconfigured in an hour for each new collection.',
			'Lighting was tuned for fabric. High colour rendering, soft wall-washing and precise accent beams show the true colour and texture of every piece.',
			'The shop was built in nine weeks, mostly overnight, so the neighbouring tenants were never disturbed. Its display systems are now being rolled out to two further stores.'
		]
	}
];

export function getProject(slug: string) {
	return projects.find((p) => p.slug === slug);
}

export function nextProject(slug: string) {
	const i = projects.findIndex((p) => p.slug === slug);
	return projects[(i + 1) % projects.length];
}
