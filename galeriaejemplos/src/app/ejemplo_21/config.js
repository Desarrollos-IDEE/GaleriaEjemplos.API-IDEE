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
            zoom: 5,
            maxZoom: 20,
            minZoom: 4,
            center: [-467062.8225, 4683459.6216],
        },
        plugins: [PLUGINS.Layerswitcher()],
        layers: [
            { layer: LAYERS.delegaciones(), style: STYLES.estilo_regente},
           
        ]
    };
}