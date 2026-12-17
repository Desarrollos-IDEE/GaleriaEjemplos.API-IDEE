import { IGNLayers } from '@/utils/layers';
import { mapPlugins } from '@/utils/plugins';
import { styles } from '@/utils/styles';

export async function getConfig() {
    const LAYERS = await IGNLayers();
    const PLUGINS = await mapPlugins();
    const STYLES = await styles();

    return {
        mapOptions: {
            controls: ['panzoom', 'scale*true', 'scaleline', 'rotate', 'location', 'backgroundlayers'],
            zoom: 10,
            maxZoom: 20,
            minZoom: 2,
            center: [-271901.3,5230296.8],
        },
        plugins: [PLUGINS.Layerswitcher()],
        layers: [
            { layer: LAYERS.capaMVT_BTN(), style: STYLES.estilo_rios },
            { layer: LAYERS.capaMVT_sendero_gr(), style: STYLES.estilo_gr },
        ]
    };
}