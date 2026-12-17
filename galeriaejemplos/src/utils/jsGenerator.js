import { pluginClassNames } from "./constants";

function getLayerParameters(layer) {
    const params = layer?.constructorParameters;

    if (!params) return {};

    if (params.parameters) return params.parameters;
    if (params.userParameters) return params.userParameters;
    if (params.userParams) return params.userParams;
    if (params.userParametersVar) return params.userParametersVar;
    if (params.options) return params.options;

    return {};
}

function generateGenericRasterCode(layer, variableName) {
    const olLayer = layer?.impl_?.olLayer;
    const source = olLayer?.getSource();

    if (!source?.getUrl || !source?.getParams) {
        console.warn(`No se puede reconstruir la capa ${variableName}`);
        return '';
    }

    const layerOptions = getOpenLayersLayerOptions(layer, olLayer);

    const sourceOptions = {
        url: source.getUrl(),
        params: source.getParams()
    };

    const sourceProperties = Object.entries(sourceOptions)
        .map(([key, value]) => `${key}: ${objectToCode(value)}`)
        .join(',\n            ');

    const layerProperties = Object.entries(layerOptions)
        .map(([key, value]) => `${key}: ${objectToCode(value)}`)
        .join(',\n        ');

    return `
const ${variableName} = new IDEE.layer.GenericRaster(
    {},
    {},
    new ol.layer.Image({
        source: new ol.source.ImageWMS({
            ${sourceProperties}
        }),
        ${layerProperties}
    })
);
`;
}

function generateGenericVectorCode(layer, variableName) {
    const olLayer = layer?.impl_?.olLayer;
    const source = olLayer?.getSource();

    if (!source?.getUrl || !source?.getFormat) {
        console.warn(`No se puede reconstruir la capa ${variableName}`);
        return '';
    }

    const format = source.getFormat();

    let formatCode;

    if (format instanceof ol.format.GeoJSON) {
        formatCode = 'new ol.format.GeoJSON()';
    } else {
        console.warn(`Formato no compatible en ${variableName}`);
        return '';
    }

    let strategyCode;

    if (source.strategy_ === ol.loadingstrategy.bbox) {
        strategyCode = 'ol.loadingstrategy.bbox';
    } else if (source.strategy_ === ol.loadingstrategy.all) {
        strategyCode = 'ol.loadingstrategy.all';
    } else {
        console.warn(`Estrategia no compatible en ${variableName}`);
        return '';
    }

    const layerOptions = getOpenLayersLayerOptions(layer, olLayer);

    return `
const ${variableName} = new IDEE.layer.GenericVector({}, {}, new ol.layer.Vector({
    source: new ol.source.Vector({
        url: ${objectToCode(source.getUrl())},
        format: ${formatCode},
        strategy: ${strategyCode}
    }),
    ${Object.entries(layerOptions)
            .map(([key, value]) => `${key}: ${objectToCode(value)}`)
            .join(',\n    ')}
}));
`;
}

function getOpenLayersLayerOptions(layer, olLayer) {
    const properties = olLayer.getProperties?.() || {};
    const implOptions = layer.impl_?.options || {};

    const options = {
        name: layer.name ?? implOptions.name,
        legend: layer.legend ?? properties.legend ?? implOptions.legend,
        opacity: olLayer.getOpacity?.(),
        visible: olLayer.getVisible?.(),
        zIndex: olLayer.getZIndex?.(),
        minResolution: olLayer.getMinResolution?.(),
        maxResolution: olLayer.getMaxResolution?.(),
        extent: olLayer.getExtent?.()
    };

    Object.keys(options).forEach(key => {
        if (options[key] === undefined || options[key] === null) {
            delete options[key];
        }
    });

    return options;
}

function objectToCode(value, indent = 0, ancestors = new WeakSet()) {
    const spaces = ' '.repeat(indent);

    if (value === null) { return 'null'; }
    if (value === undefined) { return 'undefined'; }

    if (typeof value === 'string') return JSON.stringify(value);
    if (typeof value === 'number' || typeof value === 'boolean') return String(value);
    if (Array.isArray(value)) {
        if (ancestors.has(value)) return 'undefined';

        ancestors.add(value);
        const result = `[${value.map(item => objectToCode(item, indent, ancestors)).join(', ')}]`;
        ancestors.delete(value);
        return result;
    }

    if (typeof value === 'object') {
        if (value?._type && value?.constructorParameters) {
            const parameters = getLayerParameters(value);
            return `new IDEE.layer.${value._type}(${objectToCode(parameters, indent, ancestors)})`;
        }

        if (ancestors.has(value)) return 'undefined';

        ancestors.add(value);
        const entries = Object.entries(value);

        const result = `{
${entries
                .filter(([, val]) => val !== undefined)
                .map(([key, val]) => {
                    return `${' '.repeat(indent + 4)}${key}: ${objectToCode(val, indent + 4, ancestors)}`;
                })
                .join(',\n')}
${spaces}}`;
        ancestors.delete(value);
        return result;
    }

    return String(value);
}

function generateMapCode(mapOptions) {
    const options = {
        container: 'map',
        ...mapOptions
    }
    return `const mapjs = IDEE.map(${objectToCode(options, 0)});`;
}

function generateLayerCode(layer, variableName) {
    const olLayer = layer?.impl_?.olLayer;

    if (olLayer instanceof ol.layer.Image) {
        return generateGenericRasterCode(layer, variableName);
    }

    if (olLayer instanceof ol.layer.Vector) {
        return generateGenericVectorCode(layer, variableName);
    }

    if (!layer?._type) {
        console.warn('Tipo de capa no identificado:', layer);
        return '';
    }

    const type = layer._type;
    const parameters = getLayerParameters(layer);

    return `const ${variableName} = new IDEE.layer.${type}(${objectToCode(parameters, 0)});`;
}


function generateStyleCode(style, variableName) {

    const generatorInfo = style?.__generatorInfo;

    // Estilos con parámetros de constructor registrados
    if (generatorInfo) {
        const parameters = generatorInfo.parameterCode.join(', ');

        return `const ${variableName} = new IDEE.style.${generatorInfo.type}(${parameters});`;
    }

    // Estilos Generic
    const options = style?.options_ || {};

    return `const ${variableName} = new IDEE.style.Generic(${objectToCode(options, 0)});`;
}


function generatePluginCode(plugin, variableName) {
    const internalName = plugin?.name;
    const className = pluginClassNames[internalName];

    const options = plugin?.options || {};
    if (Object.keys(options).length === 0) return `const ${variableName} = new IDEE.plugin.${className}();`;

    return `const ${variableName} = new IDEE.plugin.${className}(${objectToCode(options, 0)});`;
}


export function generateJS(mapOptions, layers, plugins, customJSbefore, customJSafter) {

    const lines = [];
    const generatedStyles = new Map();

    // Personalización visualizador antes de la inicialización del mapa
    if (customJSbefore) {
        lines.push(
            customJSbefore,
            ''
        );
    }

    // Crear mapa
    lines.push(
        generateMapCode(mapOptions),
        ''
    );

    // Añadir capas
    if (layers) {

        layers.forEach((item, index) => {
            const layerName = `capa${index + 1}`;

            lines.push(
                generateLayerCode(item.layer, layerName),
                `mapjs.addLayers(${layerName});`,
                ''
            );

            if (item.style) {

                // Comprobar si el estilo ya se ha generado
                let styleName = generatedStyles.get(item.style);

                // Si no existe, generarlo una sola vez
                if (!styleName) {
                    styleName = `estilo${generatedStyles.size + 1}`;
                    generatedStyles.set(item.style, styleName);

                    lines.push(
                        generateStyleCode(item.style, styleName),
                        ''
                    );
                }

                // Asignar el estilo a la capa correspondiente
                lines.push(
                    `${layerName}.setStyle(${styleName});`,
                    ''
                );
            }
        });
    }

    // Añadir plugins
    if (plugins) {

        plugins.forEach((plugin, index) => {
            const pluginName = `plugin${index + 1}`;
            const internalName = plugin?.name;
            const className = pluginClassNames[internalName];

            if (className) {
                lines.push(
                    generatePluginCode(plugin, pluginName),
                    `mapjs.addPlugin(${pluginName});`,
                    ''
                );
            } else {
                lines.push(
                    `// ¡Atención! plugin no soportado: ${internalName}`,
                    ''
                );
            }
        });
    }

    // Personalización visualizador después de la inicialización del mapa
    if (customJSafter) {
        lines.push(
            customJSafter,
            ''
        );
    }

    return lines.join('\n');
}


