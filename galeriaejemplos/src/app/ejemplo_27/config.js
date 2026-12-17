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
            zoom: 5,
            maxZoom: 19,
            minZoom: 0,
            center: ol.proj.fromLonLat([-8, 36]),
        },
        layers: [
            { layer: LAYERS.capaMVT_CCAA(), style: STYLES.estilo_CCAA },
            { layer: LAYERS.capaMVT_Municipios(), style: STYLES.estilo_Municipios },

        ],
        plugins: [PLUGINS.Layerswitcher()],

    };
}