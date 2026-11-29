export interface Element {
	name: string;
	description: string;
	images: string[];
	seenIn: string[]; // project slugs
}

export const elements: Element[] = [
	{
		name: 'joinery',
		description:
			'Cabinetry, panelling and built-in furniture, drawn by our designers and made by our own joiners. Joinery is where design meets daily use, so we treat every hinge, reveal and drawer runner as part of the design.',
		images: ['1600585152220-90363fe7e115', '1600488999585-e4364713b90a', '1616046229478-9901c5536a45'],
		seenIn: ['linden-residence', 'noir-penthouse', 'oak-and-stone-house']
	},
	{
		name: 'stone',
		description:
			'Travertine, limestone and marble used in generous slabs for floors, counters and baths. We select each block at the yard and set out the cuts so that the veining runs on unbroken from one surface to the next.',
		images: ['1620626011761-996317b8d101', '1507089947368-19c1da9775ae', '1600566752355-35792bedcfea'],
		seenIn: ['casa-alba', 'noir-penthouse', 'meridian-hotel-suites']
	},
	{
		name: 'light',
		description:
			'Daylight first, then layers of artificial light: concealed coves, low pendants and precise accents. We design the lighting at the same time as the architecture, so the fittings disappear and only the light is seen.',
		images: ['1618221195710-dd6b41faaea6', '1555396273-367ea4eb4db5', '1564078516393-cf04bd966897'],
		seenIn: ['ember-dining-room', 'noir-penthouse', 'thread-boutique']
	},
	{
		name: 'textile',
		description:
			'Wool, linen and bouclé add softness, absorb sound and make a room comfortable to sit in. We specify textiles for how they feel and how they wear, not just for how they photograph.',
		images: ['1600607687644-c7171b42498f', '1615874959474-d609969a20ed', '1615529182904-14819c35db37'],
		seenIn: ['linden-residence', 'meridian-hotel-suites', 'oak-and-stone-house']
	},
	{
		name: 'metal',
		description:
			'Bronze, blackened steel and aged brass for handles, frames, rails and display systems. Metal finishes carry the hand of the maker and age well over time.',
		images: ['1618219908412-a29a1bb7b86e', '1441986300917-64674bd600d8', '1497366216548-37526070297c'],
		seenIn: ['thread-boutique', 'halden-offices', 'ember-dining-room']
	}
];
