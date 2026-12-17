import { IGNLayers } from '@/utils/layers';
import { styles } from '@/utils/styles';

export async function getConfig() {

    const LAYERS = await IGNLayers();
    const STYLES = await styles();

    return {
        mapOptions: {
            zoom: 7,
            center: [-413228.4623444635, 4919525.828830231]
        },
        layers: [
            { layer: LAYERS.estaciones(), style: STYLES.proportionalStyle },
        ]
    };
}