import { IGNLayers } from '@/utils/layers';
import { mapPlugins } from '@/utils/plugins';

export async function getConfig() {
    const PLUGINS = await mapPlugins();
    const LAYERS = await IGNLayers();

    return {
        mapOptions: {
            controls: ['panzoom', 'scale*true', 'scaleline', 'location', 'backgroundlayers'],
            zoom: 5,
            maxZoom: 20,
            minZoom: 4,
            center: [-467062.8225, 4683459.6216]
        },
        layers: [
            { layer: LAYERS.ogc_api_features()},
        ],
        plugins: [PLUGINS.Layerswitcher()],
    }
} 