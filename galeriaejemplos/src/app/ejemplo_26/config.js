import { IGNLayers } from '@/utils/layers';
import { mapPlugins } from '@/utils/plugins';
import { styles } from '@/utils/styles';

export async function getConfig() {

    const PLUGINS = await mapPlugins();
    const LAYERS = await IGNLayers();
    const STYLES = await styles();

    return {
        mapOptions: {
            controls: ['panzoom', 'scale*true', 'scaleline', 'rotate', 'location', 'backgroundlayers'],
            zoom: 5,
            maxZoom: 20,
            minZoom: 4,
            center: [-467062.8225, 4683459.6216]
        },
        customJSafter:
 `function rndInt0_255() { return (Math.floor(Math.random() * 255) + 1).toString(); };
function rndInt0_10() { return ((Math.floor(Math.random() * 10) + 1)) };
setInterval(function () {capa1.setStyle(estilo1, true); }, 500);`,
        layers: [
            { layer: LAYERS.regente(), style: STYLES.randomPointStyle },
        ],
        plugins: [PLUGINS.Layerswitcher()],
        
    };
}