const API = '/GaleriaEjemplos_API-IDEE/static/svg/API_IDEE_blue.svg';

export const description = [
    {
        title1: {
            es: "Galería de ejemplos",
            en: "Gallery of examples"
        },
    }, {
        title2: {
            es: "visualizadores cartográficos",
            en: "cartographic viewers"
        },
    }, {
        subtitle: {
            es: `<img src=${API} height="150px"/>`,
            en: `<img src=${API} height="150px"/>`
        },
    }, {
        description: {
            es: "Accede a múltiples ejemplos de visualizadores cartográficos que hacen uso de la <span style=\"color: #feb610; font-weight: 600;\">API-IDEE</span>.",
            en: "Access multiple examples of map viewers that use the <span style=\"color: #feb610; font-weight: 600;\">API-IDEE</span>."
        }
    }

]

export const metadatos = [
    {
        id: "ejemplo_1",
        title: "Visualizador Base",
        description: "Ejemplo de un visualizador simple.",
        tags: ["visualizador", "mapa", "API-IDEE"],
        category: 'otros',
        subcategory: 'Otros visualizadores'
    },
    {
        id: "ejemplo_2",
        title: "Controles básicos y Opciones",
        description: "Añadir y activar controles y opciones de visualización.",
        category: 'controlesopciones',
        subcategory: 'controlesbasicos'
    },
    {
        id: "ejemplo_3",
        title: "Visualizador de ejemplo",
        description: "Ejemplo de un visualizador estándar",
        category: 'otros',
        subcategory: 'Otros visualizadores'
    },
    {
        id: "ejemplo_4",
        title: "Etiqueta en mapa (label)",
        description: "Popup, con el texto indicado, en unas coordenadas concretas o, en su defecto, en el centro establecido del mapa.",
        category: 'controlesopciones',
        subcategory: 'opciones'
    },
    {
        id: "ejemplo_5",
        title: "Capas base (backgroundlayers)",
        description: "Selector de capas base básico personalizado.",
        category: 'controlesopciones',
        subcategory: 'controlesbasicos'
    },
    {
        id: "ejemplo_6",
        title: "Capas base (BackImgLayer)",
        description: "Permite la selección de diferentes capas de fondo mediante previsualización de miniaturas.",
        category: 'plugins',
        subcategory: 'plugins'
    },
    {
        id: "ejemplo_7",
        title: "Plugin personalizado - Cambio de idioma del Visualizador",
        description: "Permite el cambio de idioma en el visualizador mediante un plugin personalizado.",
        category: 'plugins',
        subcategory: 'plugins'
    },
    {
        id: "ejemplo_8",
        title: "API-REST - Iframe",
        description: "Permite insertar un visualizador API-REST en una página web mediante un iframe.",
        category: 'otros',
        subcategory: 'Otros visualizadores'
    },
    {
        id: "ejemplo_9",
        title: "Personalización popup - Estilos CSS",
        description: "Ejemplo de personalización del estilo del popup mediante CSS.",
        category: 'otros',
        subcategory: 'Otros visualizadores'
    },
    {
        id: "ejemplo_10",
        title: "Diálogos",
        description: "Añade una ventana modal al visualizador para interactuar con el usuario.",
        category: 'utilidades',
        subcategory: 'utilidades'
    },
    {
        id: "ejemplo_11",
        title: "Popups",
        description: "Añade bocadillos, asociados a unas coordenadas, que ofrecen información al usuario.",
        category: 'utilidades',
        subcategory: 'utilidades'
    },
    {
        id: "ejemplo_12",
        title: "Servicio Web Teselas ráster (XYZ)",
        description: "Proporciona mapas en forma de teselas organizadas en una cuadrícula y distribuidas mediante coordenadas X, Y y niveles de zoom, permitiendo visualizar mapas de forma rápida y eficiente.",
        category: 'capas',
        subcategory: 'raster'
    },
    {
        id: "ejemplo_13",
        title: "Web Map Service (WMS)",
        description: "Estándar OGC que permite solicitar y visualizar mapas georreferenciados como imágenes generadas dinámicamente por un servidor a partir de datos geográficos.",
        category: 'capas',
        subcategory: 'raster'
    },
    {
        id: "ejemplo_14",
        title: "Capa ráster genérica (GenericRaster)",
        description: "Permite añadir cualquier tipo de capa ráster pasando el objeto capa de la librería base como tercer parámetro.",
        category: 'capas',
        subcategory: 'raster'
    },
    {
        id: "ejemplo_15",
        title: "Web Map Tile Service (WMTS)",
        description: "Estándar OGC que permite visualizar mapas mediante teselas previamente generadas y almacenadas en el servidor, organizadas por niveles de zoom, filas y columnas.",
        category: 'capas',
        subcategory: 'raster'
    },
    {
        id: "ejemplo_16",
        title: "Tile Map Service (TMS)",
        description: "Protocolo de distribución de mapas mediante teselas organizadas en niveles de zoom, filas y columnas.",
        category: 'capas',
        subcategory: 'raster'
    },
    {
        id: "ejemplo_17",
        title: "Open Street Map (OSM)",
        description: "Proyecto colaborativo de cartografía libre que permite consultar, crear y utilizar datos geográficos de todo el mundo.",
        category: 'capas',
        subcategory: 'raster'
    },
    {
        id: "ejemplo_18",
        title: "Mapbox Vector Tiles (MVT)",
        description: "Formato binario eficiente para dividir, comprimir y transmitir datos geográficos vectoriales en teselas según el nivel de zoom, diseñado para renderizar mapas interactivos de alto rendimiento.",
        category: 'capas',
        subcategory: 'vectoriales'
    },
    {
        id: "ejemplo_19",
        title: "Web Feature Service (WFS)",
        description: "Estándar OGC (y norma ISO 19142) que define una interfaz web para consultar, descargar y, si está habilitado, editar datos geográficos vectoriales con su geometría y atributos.",
        category: 'capas',
        subcategory: 'vectoriales'
    },
    {
        id: "ejemplo_20",
        title: "GeoJSON",
        description: "Formato abierto basado en JSON para representar datos geográficos vectoriales simples (puntos, líneas y polígonos) junto con sus atributos no espaciales.",
        category: 'capas',
        subcategory: 'vectoriales'
    },
    {
        id: "ejemplo_21",
        title: "Keyhole Markup Language (KML)",
        description: "Formato abierto basado en XML para almacenar y visualizar datos geográficos en mapas 2D y globos 3D.",
        category: 'capas',
        subcategory: 'vectoriales'
    },
    {
        id: "ejemplo_22",
        title: "Vector",
        description: "Las capas de tipo Vector son la base de todas las fuentes de datos vectoriales, de esta capa heredan todas las capas vectoriales de la API-IDEE.",
        category: 'capas',
        subcategory: 'vectoriales'
    },
    {
        id: "ejemplo_23",
        title: "OGC-API Features (OGCAPIFeatures)",
        description: "Estándar moderno OGC (y norma ISO 19168-1) que define APIs web RESTful y OpenAPI para consultar, descubrir y gestionar datos geoespaciales vectoriales mediante URLs y formatos web estándar como GeoJSON.",
        category: 'capas',
        subcategory: 'vectoriales'
    },
    // {
    //     id: "ejemplo_24",
    //     title: "MbTilesVector",
    //     description: "Formato contenedor basado en una única base de datos SQLite que empaqueta teselas vectoriales organizadas por nivel de zoom y coordenadas junto con sus metadatos.",
    //     category: 'capas',
    //     subcategory: 'vectoriales'
    // },
    {
        id: "ejemplo_25",
        title: "Capa vector genérica (GenericVector)",
        description: "Permite añadir cualquier tipo de capa vectorial pasando el objeto capa de la librería base como tercer parámetro.",
        category: 'capas',
        subcategory: 'vectoriales'
    },
    {
        id: "ejemplo_26",
        title: "Puntos (point) - Estilo aleatorio",
        description: "Estilo aleatorio para elementos puntuales (capa WFS).",
        category: 'simbolizacion',
        subcategory: 'generica'
    },
    {
        id: "ejemplo_27",
        title: "Polígonos (polygon) - Estilo mediante función",
        description: "Aplicación de un estilo mediante una función para elementos poligonales (capa MVT).",
        category: 'simbolizacion',
        subcategory: 'generica'
    },
    {
        id: "ejemplo_28",
        title: "Puntos (point), líneas (line) y polígonos (polygon)",
        description: "Estilo genérico para elementos vectoriales (puntos, líneas y polígonos).",
        category: 'simbolizacion',
        subcategory: 'generica'
    },
    {
        id: "ejemplo_29",
        title: "Coropletas (Choropleth)",
        description: "Estilo de coropletas para elementos poligonales (capa WFS).",
        category: 'simbolizacion',
        subcategory: 'avanzada'
    },
    {
        id: "ejemplo_30",
        title: "Coropletas (Choropleth) - función",
        description: "Estilo de coropletas mediante función para elementos poligonales (capa WFS).",
        category: 'simbolizacion',
        subcategory: 'avanzada'
    },
    {
        id: "ejemplo_31",
        title: "Categorías (Category)",
        description: "Estilo de categorías para elementos poligonales (capa WFS).",
        category: 'simbolizacion',
        subcategory: 'avanzada'
    },
    {
        id: "ejemplo_32",
        title: "Proporcional (Proportional)",
        description: "Aplicación de un estilo proporcional (capa GeoJSON)",
        category: 'simbolizacion',
        subcategory: 'avanzada'
    },
];