import { useEffect, useRef, useState } from 'react';
import type { LngLatLike } from 'mapbox-gl';
import { CONTACT } from '@/shared/lib/config/contact';

// Royal Motor Yacht Club Broken Bay, Newport
const COORDS: LngLatLike = [151.30263577837897, -33.650944980122986];
const MAP_STYLE = 'mapbox://styles/andy-cbx/cmx1ezksx00mr01rh6k6f1e65';
const ACCESS_TOKEN = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN as
	| string
	| undefined;

const FILL_PARENT: React.CSSProperties = {
	position: 'absolute',
	inset: 0,
};

export function MapView() {
	const mapContainer = useRef<HTMLDivElement>(null);
	const [failed, setFailed] = useState(!ACCESS_TOKEN);

	useEffect(() => {
		const container = mapContainer.current;
		if (!container || !ACCESS_TOKEN) return;

		let map: import('mapbox-gl').Map | undefined;
		let cancelled = false;

		// mapbox-gl is large and browser-only, so load it only when the map
		// is about to scroll into view.
		const observer = new IntersectionObserver(
			async (entries) => {
				if (!entries.some((entry) => entry.isIntersecting)) return;
				observer.disconnect();
				try {
					const [{ Map, Marker }] = await Promise.all([
						import('mapbox-gl'),
						import('mapbox-gl/dist/mapbox-gl.css'),
					]);
					if (cancelled) return;
					map = new Map({
						container,
						style: MAP_STYLE,
						center: COORDS,
						pitchWithRotate: false,
						zoom: 12,
						maxZoom: 16,
						cooperativeGestures: true,
						accessToken: ACCESS_TOKEN,
					});
					// Fall back only if the map never loads (bad token, style
					// unavailable); later tile errors are left to Mapbox.
					let loaded = false;
					map.once('load', () => {
						loaded = true;
					});
					map.on('error', () => {
						if (!loaded) setFailed(true);
					});
					new Marker({ color: '#80c4cf', scale: 1 })
						.setLngLat(COORDS)
						.addTo(map);
				} catch {
					if (!cancelled) setFailed(true);
				}
			},
			{ rootMargin: '400px' },
		);
		observer.observe(container);

		return () => {
			cancelled = true;
			observer.disconnect();
			map?.remove();
		};
	}, []);

	if (failed) {
		return (
			<a
				href={CONTACT.address.href}
				target="_blank"
				rel="noopener noreferrer"
				style={FILL_PARENT}
				className={
					'flex items-center justify-center bg-white/20 p-8 text-center text-white underline'
				}
			>
				View {CONTACT.address.display} on Google Maps
			</a>
		);
	}

	return <div ref={mapContainer} style={FILL_PARENT} />;
}
