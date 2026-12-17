import { IGNLayers } from '@/utils/layers';
import { mapPlugins } from '@/utils/plugins';

export async function getConfig() {
    const PLUGINS = await mapPlugins();
    const LAYERS = await IGNLayers();

    return {
        mapOptions: {
            controls: ['panzoom', 'scale*true', 'scaleline', 'rotate', 'location'],
            zoom: 5,
            maxZoom: 20,
            minZoom: 2,
            center: [-467062.8225, 4683459.6216]
        },
        plugins: [PLUGINS.Layerswitcher()],
        layers: [
            { layer: LAYERS.xyz() },
        ]
    }
} 