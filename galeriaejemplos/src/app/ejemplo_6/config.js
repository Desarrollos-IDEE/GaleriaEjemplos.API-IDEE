export async function getConfig() {

    const mp = new IDEE.plugin.BackImgLayer({
        position: 'TR',
        collapsible: true,
        collapsed: true,
        layerId: 0,
        columnsNumber: 1,
        layerVisibility: true,
        layerOpts: [{
            id: 'mapjs',
            preview: 'https://componentes.idee.es/api-idee/plugins/backimglayer/images/svqmapa.png', // ruta relativa, edite por la deseada
            title: 'Mapa',
            layers: [new IDEE.layer.WMTS({
                url: 'https://www.ign.es/wmts/ign-base?',
                name: 'IGNBaseTodo',
                legend: 'Mapa IGN',
                matrixSet: 'GoogleMapsCompatible',
                isBase: true,
                displayInLayerSwitcher: false,
                queryable: false,
                visible: true,
                format: 'image/jpeg',
            })],
        },
        {
            id: 'imagen',
            title: 'Imagen',
            preview: 'https://componentes.idee.es/api-idee/plugins/backimglayer/images/svqimagen.png', // ruta relativa, edite por la deseada
            layers: [new IDEE.layer.WMTS({
                url: 'https://www.ign.es/wmts/pnoa-ma?',
                name: 'OI.OrthoimageCoverage',
                legend: 'Imagen (PNOA)',
                matrixSet: 'GoogleMapsCompatible',
                isBase: true,
                displayInLayerSwitcher: false,
                queryable: false,
                visible: true,
                format: 'image/jpeg',
            })],
        },
        {
            id: 'hibrido',
            title: 'Híbrido',
            preview: 'https://componentes.idee.es/api-idee/plugins/backimglayer/images/svqhibrid.png', // ruta relativa, edite por la deseada
            layers: [new IDEE.layer.WMTS({
                url: 'https://www.ign.es/wmts/pnoa-ma?',
                name: 'OI.OrthoimageCoverage',
                legend: 'Imagen (PNOA)',
                matrixSet: 'GoogleMapsCompatible',
                isBase: true,
                displayInLayerSwitcher: false,
                queryable: false,
                visible: true,
                format: 'image/png',
            }),
            new IDEE.layer.WMTS({
                url: 'https://www.ign.es/wmts/ign-base?',
                name: 'IGNBaseOrto',
                matrixSet: 'GoogleMapsCompatible',
                legend: 'Mapa IGN',
                isBase: false,
                displayInLayerSwitcher: false,
                queryable: false,
                visible: true,
                format: 'image/png',
            })
            ],
        },
        ],
    });
    return {
        mapOptions: {
            center: [-467062.8225, 4683459.6216],
            zoom: 6,

        },
        plugins: [mp],
    }
} 