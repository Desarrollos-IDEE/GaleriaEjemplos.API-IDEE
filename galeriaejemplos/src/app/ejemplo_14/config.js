import { IGNLayers } from '@/utils/layers';
import { mapPlugins } from '@/utils/plugins';

export async function getConfig() {
    const PLUGINS = await mapPlugins();
    const LAYERS = await IGNLayers();

    return {
        mapOptions: {
            zoom: 7.5,
            maxZoom: 20,
            minZoom: 2,
            center: [-543959, 4502085],
        },
        plugins: [PLUGINS.Layerswitcher()],
        layers: [
            { layer: LAYERS.GenericRaster() },
        ]
    };
}