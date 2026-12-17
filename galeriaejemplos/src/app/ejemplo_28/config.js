import { IGNLayers } from '@/utils/layers';
import { mapPlugins } from '@/utils/plugins';
import { styles } from '@/utils/styles';

export async function getConfig() {

    const PLUGINS = await mapPlugins();
    const LAYERS = await IGNLayers();
    const STYLES = await styles();

    return {
        mapOptions: {
            controls: ['scale*true', 'scaleline', 'rotate', 'location', 'backgroundlayers'],
            zoom: 7,
            center: ol.proj.fromLonLat([-3.8, 40]),
        },
        layers: [
            { layer: LAYERS.capaMVT_BTN(), style: STYLES.estilo1 },
            { layer: LAYERS.regente(), style: STYLES.estilo1 },
            { layer: LAYERS.GenericVector(), style: STYLES.estilo1 },

        ],
        plugins: [PLUGINS.Layerswitcher()],

    };
}