export async function getConfig() {

    return {
        mapOptions: {
            controls: ['panzoom', 'scale*true', 'scaleline', 'rotate', 'location', 'backgroundlayers'],
            zoom: 5,
            maxZoom: 20,
            minZoom: 4,
            center: [-467062.8225, 4683459.6216],
        },
        customJSbefore: 
        `IDEE.config("backgroundlayers",
            [
                {
                    "id": "1erMTN",
                    "title": "1erMTN",
                    "layers": [
                        "WMTS*https://www.ign.es/wmts/primera-edicion-mtn?*catastrones*GoogleMapsCompatible*imagen*false*image/jpeg*false*false*true"
                    ]
                },
                {
                    "id": "imagen",
                    "title": "Imagen",
                    "layers": [
                        "WMTS*https://www.ign.es/wmts/pnoa-ma?*OI.OrthoimageCoverage*GoogleMapsCompatible*imagen*false*image/jpeg*false*false*true"
                    ]
                },
                {
                    "id": "hibrido",
                    "title": "Híbrido",
                    "layers": [
                        "WMTS*https://www.ign.es/wmts/pnoa-ma?*OI.OrthoimageCoverage*GoogleMapsCompatible*imagen*true*image/jpeg*false*false*true",
                        "WMTS*https://www.ign.es/wmts/ign-base?*IGNBaseOrto*GoogleMapsCompatible*Callejero*true*image/png*false*false*true"
                    ]
                }
            ]
            );`,
        customJSafter: null,
    }
} 