import { mapPlugins } from '@/utils/plugins';

export async function getConfig() {
    const PLUGINS = await mapPlugins();

    return {
        mapOptions: {
            controls: ['panzoom', 'scale*true', 'scaleline', 'rotate', 'location', 'backgroundlayers'],
            zoom: 5,
            maxZoom: 20,
            minZoom: 4,
            center: [-467062.8225, 4683459.6216],
        },
        plugins: [PLUGINS.Layerswitcher()],
        customJSafter: `
const capaVectorial = new IDEE.layer.Vector({
    name: 'capaVectorial',
    legend: 'Capa Vector',
    extract: true,
});
// Creamos feature
const feature = new IDEE.Feature("featurePrueba002", {
    "type": "Feature",
    "id": "prueba_pol_wfst.1985",
    "geometry": {
    "type": "Polygon",
    "coordinates": [
        [
        [-437700.72265536943, 5085361.4590256726],
        [-409100.00600234355, 5031901.3328427672],
        [-482930.77947248437, 5017678.0840030923],
        [-437700.72265536943, 5085361.4590256726]
        ]
    ]
    },
    "geometry_name": "geometry",
    "properties": {
    "cod_ine_municipio": "41091",
    "cod_ine_provincia": "-",
    "area": 1234,
    "perimetro": 345,
    "cod_ine_comunidad": "-",
    "nombre": "feature2",
    "nom_provincia": "Cádiz",
    "alias": "f2",
    "nom_ccaa": "Andalucía"
    }
});
// lo añadimos a la capa
capaVectorial.addFeatures([feature])
mapjs.addLayers(capaVectorial)
`
    };
}