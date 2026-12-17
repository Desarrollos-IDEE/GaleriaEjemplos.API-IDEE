import { IGNLayers } from '@/utils/layers';
import { styles } from '@/utils/styles';

export async function getConfig() {

    const LAYERS = await IGNLayers();
    const STYLES = await styles();

    return {
        mapOptions: {
            zoom: 6,
            center: [-413228.4623444635, 4919525.828830231]
        },
        layers: [
            { layer: LAYERS.lyProv(), style: STYLES.choropleth2 },
        ],
        customJSbefore:
            `var rangos_usuario = [10, 20, 30, 40, 50];`,
    };
}