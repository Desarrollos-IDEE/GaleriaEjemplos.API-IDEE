import { IGNLayers } from '@/utils/layers';

export async function getConfig() {
    const LAYERS = await IGNLayers();

    const osm = LAYERS.OSM();

    return {
        mapOptions: {
            controls: ['panzoom'],
            zoom: 6,
            maxZoom: 20,
            minZoom: 4,
            center: [-467062.8225, 4683459.6216]
        },
        layers: [
            { layer: osm }
        ]
    };
}