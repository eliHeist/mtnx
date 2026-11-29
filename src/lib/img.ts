// Unsplash CDN helper. Photos are served by images.unsplash.com under the Unsplash License.
export function img(id: string, w = 1600, h?: number, q = 80): string {
	const size = h ? `&w=${w}&h=${h}&fit=crop` : `&w=${w}`;
	return `https://images.unsplash.com/photo-${id}?auto=format&q=${q}${size}`;
}

export function srcset(id: string, widths = [640, 1024, 1600, 2400]): string {
	return widths.map((w) => `${img(id, w)} ${w}w`).join(', ');
}
