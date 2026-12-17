export function backgroundLayers() {
    return {
        tms_relieve: (customOpts = {}) => new IDEE.layer.TMS({
            url: 'https://tms-relieve.idee.es/1.0.0/relieve/{z}/{x}/{-y}.jpeg',
            name: 'TMS geofísica',
            projection: 'EPSG:3857',
            minZoom: 1,
            maxZoom: 15,
            tileGridMaxZoom: 14,
            displayInLayerSwitcher: false,
            visibility: true,
            isBase: true,
            ...customOpts
        }),

        tms_ignbaseSimplificado: (customOpts = {}) => new IDEE.layer.TMS({
            url: 'https://tms-ign-base.idee.es/1.0.0/IGNBaseSimplificado/{z}/{x}/{-y}.png',
            name: 'Información adicional',
            projection: 'EPSG:3857',
            minZoom: 1,
            maxZoom: 15,
            displayInLayerSwitcher: false,
            visibility: true,
            isBase: true,
            ...customOpts
        }),

        tms_global: (customOpts = {}) => new IDEE.layer.TMS({
            url: 'https://tms-global.ign.es/1.0.0/global/{z}/{x}/{-y}.png',
            name: 'global',
            projection: 'EPSG:3857',
            minZoom: 1,
            maxZoom: 15,
            displayInLayerSwitcher: false,
            visibility: true,
            isBase: true,
            ...customOpts
        }),

        tms_callejero_gris: (customOpts = {}) => new IDEE.layer.TMS({
            url: 'https://tms-ign-base.idee.es/1.0.0/IGNBaseGris/{z}/{x}/{-y}.jpeg',
            name: 'tms_callejero_gris',
            projection: 'EPSG:3857',
            minZoom: 1,
            maxZoom: 15,
            displayInLayerSwitcher: false,
            visibility: true,
            isBase: true,
            ...customOpts
        }),


        WMTS_callejero: (customOpts = {}) => new IDEE.layer.WMTS({
            url: "https://www.ign.es/wmts/ign-base",
            name: "IGNBaseTodo",
            matrixSet: "GoogleMapsCompatible",
            legend: "IGNBase_Todo",
            isBase: true,
            ...customOpts
        }, { displayInLayerSwitcher: false }),

        WMTS_IGNBaseOrto: (customOpts = {}) => new IDEE.layer.WMTS({
            url: 'https://www.ign.es/wmts/ign-base?',
            name: 'IGNBaseOrto',
            matrixSet: 'GoogleMapsCompatible',
            legend: 'Mapa IGN',
            isBase: false,
            displayInLayerSwitcher: false,
            queryable: false,
            visible: true,
            format: 'image/png',
            ...customOpts
        }, { displayInLayerSwitcher: false }),

        WMTS_PNOA: (customOpts = {}) => new IDEE.layer.WMTS({
            url: 'https://www.ign.es/wmts/pnoa-ma?',
            name: 'OI.OrthoimageCoverage',
            legend: 'Imagen (PNOA)',
            matrixSet: 'GoogleMapsCompatible',
            isBase: true,
            displayInLayerSwitcher: false,
            queryable: false,
            visible: true,
            format: 'image/png',
            ...customOpts
        }, { displayInLayerSwitcher: false }),
    }

}


export async function IGNLayers() {
    return {
        direcciones: (customOpts = {}) => new IDEE.layer.WFS({
            url: "https://www.cartociudad.es/wfs-inspire/direcciones?",
            name: "ad:Address",
            name: "direcciones",
            legend: "Direcciones cartociudad",
            ...customOpts
        }),

        ngbe: (customOpts = {}) => new IDEE.layer.WFS({
            url: "https://www.ign.es/wfs-inspire/ngbe?",
            name: "gn:NamedPlace",
            legend: "Nomenclator Geográfico Básico de España",
            ...customOpts
        }),

        rednap: (customOpts = {}) => new IDEE.layer.WFS({
            url: "https://www.ign.es/wfs/redes-geodesicas?",
            name: "RED_NAP",
            legend: "Red de Nivelación de Alta Precisión (REDNAP)",
            ...customOpts
        }),

        regente: (customOpts = {}) => new IDEE.layer.WFS({
            url: "https://www.ign.es/wfs/redes-geodesicas?",
            name: "RED_REGENTE",
            legend: "Red REGENTE",
            ...customOpts
        }),

        roi: (customOpts = {}) => new IDEE.layer.WFS({
            url: "https://www.ign.es/wfs/redes-geodesicas?",
            name: "RED_ROI",
            legend: "Red de Orden Inferior (ROI)",
            ...customOpts
        }),

        mareografos: (customOpts = {}) => new IDEE.layer.WFS({
            url: "https://www.ign.es/wfs/redes-geodesicas?",
            name: "RED_MAREOGRAFOS",
            legend: "Red de Mareógrafos",
            ...customOpts
        }),

        provincias: (customOpts = {}) => new IDEE.layer.WMS({
            url: 'https://www.ign.es/wms-inspire/unidades-administrativas?',
            name: 'AU.AdministrativeBoundary',
            legend: 'Limite administrativo',
            tiled: false,
            ...customOpts
        }),

        ua: (customOpts = {}) => new IDEE.layer.WMS({
            url: 'https://www.ign.es/wms-inspire/unidades-administrativas?',
            name: 'AU.AdministrativeUnit',
            legend: 'Unidad administrativa',
            tiled: false,
            ...customOpts
        }),

        landuse: (customOpts = {}) => new IDEE.layer.WMTS({
            url: 'https://wmts-mapa-lidar.idee.es/lidar',
            name: 'EL.GridCoverageDSM',
            legend: 'Modelo Digital de Superficies LiDAR',
            matrixSet: 'GoogleMapsCompatible',
            visibility: true,
            ...customOpts
        }),

        delegaciones: (customOpts = {}) => new IDEE.layer.KML({
            url: 'static/datos/ejemplo_kml_delegaciones.kml',
            name: 'delegacionesIGN',
            extract: false,
            legend: 'Delegaciones IGN',
            isBase: false,
            ...customOpts
        }),

        geodesia: (customOpts = {}) => new IDEE.layer.GeoJSON({
            name: "vértices",
            url: "https://www.ign.es/wfs/redes-geodesicas?service=WFS&version=1.0.0&request=GetFeature&typename=RED_REGENTE&outputFormat=application%2Fjson&srsname=EPSG%3A3857&",
            extract: true,
            ...customOpts
        }),

        xyz: (customOpts = {}) => new IDEE.layer.XYZ({
            url: 'https://rts.larioja.org/mapa-base/rioja/{z}/{x}/{y}.png',
            name: 'XYZLaRioja',
            projection: 'EPSG:3857',
            visible: false,
            ...customOpts
        }, {
            displayInLayerSwitcher: true
        }),

        OSM: (customOpts = {}) => new IDEE.layer.OSM({
            name: 'OSM',
            legend: 'OSM',
            isBase: false,
            tiled: true,
            url: 'https://a.tile.openstreetmap.org/{z}/{x}/{y}.png',
            matrixSet: 'EPSG:3857',
            displayInLayerSwitcher: true,
            visible: true,
            ...customOpts
        }),

        GenericRaster: (customOpts = {}) => new IDEE.layer.GenericRaster({}, {}, new ol.layer.Image({
            source: new ol.source.ImageWMS({
                url: 'https://www.ideandalucia.es:443/services/CDAV_01_limites_administrativos/ows?',
                params: { 'LAYERS': 'cav_01_g13_01_TerminoMunicipal' },
            }),
            legend: 'Capa WMS',
            ...customOpts
        })),

        capaMVT_BTN: (customOpts = {}) => new IDEE.layer.MVT({
            url: "https://vt-btn.idee.es/1.0.0/btn/tile/{z}/{y}/{x}.pbf",
            name: 'BTN',
            visibility: true,
            extract: true,
            layers: "btn0302l_rio",
            ...customOpts
        }),

        capaMVT_sendero_gr: (customOpts = {}) => new IDEE.layer.MVT({
            url: "https://vt-fedme.idee.es/vt.senderogr/{z}/{x}/{y}.pbf",
            name: 'sendero_gr',
            visibility: true,
            extract: true,
            ...customOpts
        }),

        ogc_api_features: (customOpts = {}) => new IDEE.layer.OGCAPIFeatures({
            url: 'https://api-features.idee.es/collections/',
            name: 'falls',
            legend: 'Capa OGCAPIFeatures',
            limit: 20
        }, {
            style: new IDEE.style.Generic({
                point: {
                    fill: {
                        color: 'blue',
                    }
                }
            }),
            predefinedStyles: [
                new IDEE.style.Generic({
                    point: {
                        fill: {
                            color: 'red',
                        }
                    }
                }),
                new IDEE.style.Cluster(),
                new IDEE.style.Heatmap(),
                new IDEE.style.Category("hydroid_localid"),
            ]
        }, {
            opacity: 0.5,
            ...customOpts
        }),
        mbtiles: (customOpts = {}) => new IDEE.layer.MBTilesVector({
            name: 'mbtilesvector',
            legend: 'Capa',
            url: 'static/datos/OUTPUT.mbtiles',
            ...customOpts
        }),
        GenericVector: (customOpts = {}) => new IDEE.layer.GenericVector({}, {},
            new ol.layer.Vector({
                source: new ol.source.Vector({
                    format: new ol.format.GeoJSON(),
                    url: 'https://www.ideandalucia.es/services/CDAV_01_limites_administrativos/wfs?service=WFS&version=1.0.0&request=GetFeature&typeName=CDAV_01_limites_administrativos:cav_01_g13_01_Provincia&maxFeatures=50&outputFormat=application%2Fjson',
                    strategy: ol.loadingstrategy.bbox,
                }),
                ...customOpts
            })),

        capaMVT_CCAA: (customOpts = {}) => new IDEE.layer.MVT({
            url: "https://vt-unidades-administrativas.ign.es/1.0.0/uadministrativa/{z}/{x}/{y}.pbf",
            layers: 'comunidadautonoma',
            name: 'CCAA',
            visibility: true,
            extract: true,
            ...customOpts
        }),

        capaMVT_Municipios: (customOpts = {}) => new IDEE.layer.MVT({
            url: "https://vt-unidades-administrativas.ign.es/1.0.0/uadministrativa/{z}/{x}/{y}.pbf",
            name: 'Municipios',
            layers: 'municipio',
            visibility: false,
            extract: true,
            ...customOpts
        }),
        
        lyProv : (customOpts = {}) => new IDEE.layer.WFS({
            name: "CDAV_01_limites_administrativos:cav_01_g13_01_Provincia",
            url: "https://www.ideandalucia.es/services/CDAV_01_limites_administrativos/wfs?",
            legend: "Provincias - COROPLETAS",
            geometry: 'MPOLYGON',
            extract: true,
            ...customOpts
        }),

        estaciones: (customOpts = {}) => new IDEE.layer.GeoJSON({
            name: "estaciones",
            url: "static/datos/estaciones.geojson",
            extract: true,
            ...customOpts
        }),

    }
}


