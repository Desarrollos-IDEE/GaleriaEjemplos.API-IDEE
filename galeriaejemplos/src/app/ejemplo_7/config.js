export async function getConfig() {

    return {
        mapOptions: {
            controls: ['scale*true'],
            zoom: 5,
            maxZoom: 20,
            minZoom: 4,
            center: [-467062.8225, 4683459.6216]
        },
        customHTML: `
<!-- Diccionarios adicionales -->
<script src="static/diccIdiomas/catalan.json.js"></script>
<script src="static/diccIdiomas/gallego.json.js"></script>
<script src="static/diccIdiomas/euskera.json.js"></script>
        `,
        customCSS: `
#idioma {
    position: absolute;
    z-index: 9;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    background-color: #71a7d3;
    color: #fff;
    border-radius: 20px;
    margin-top: 10px;
    border: 2px solid #fff !important;
}

#idioma>p {
    margin: 6px;
}

.divTitulo {
    padding: 1px 10px;
}

.m-areas>div.m-area>div.m-panel.opened{
    background-color: #71a7d3 !important;
}

.ol-control.ol-control-tool {
   margin: 0px 20px 10px 20px;
}

.m-panel-btn.g-cartografia-flecha-izquierda {
    height: stretch !important;
}

.m-areas>div.m-area>div.m-panel, div.m-panel>button{
box-shadow: none !important;
}

.m-areas>div.m-area>div.m-panel{
    border-radius: 20px !important;   
    border: 2px solid #fff !important;
}

.m-panel-btn.icon-target::before {
  content: "";
  display: block;
  width: 100%;
  height: 100%;
  background: #fff;
  -webkit-mask: url("https://componentes.idee.es/estaticos/Simbologia/svg/icons_cota/icn_attention.svg") no-repeat center/contain;
  mask: url("https://componentes.idee.es/estaticos/Simbologia/svg/icons_cota/icn_attention.svg") no-repeat center/contain;
}

.m-areas>div.m-area>div.m-panel.collapsed>button.m-panel-btn {
    border: 0px solid #fff;
}

.ol-control{
position: relative !important;
}

#titleInfo {
    color: #fff;
    font-family: Muli, sans-serif !important;
    font-weight: 700;
}

.ol-control button {
    display: table-row;
    width: fit-content;
}
        `,
        customJSbefore: `
        
// Añade las traducciones propias del visualizador
const addCustomTranslations = () => {

    const es = IDEE.language.getTranslation('es');

    es.cambioIdioma = {
        esp: 'Español',
        ing: 'Inglés',
        cat: 'Catalán',
        gal: 'Gallego',
        eus: 'Euskera',
        contenedor: 'Cambio de idioma',
        divIdioma: 'Idioma del visualizador'
    };

    IDEE.language.addTranslation('es', es);


    const en = IDEE.language.getTranslation('en');

    en.cambioIdioma = {
        esp: 'Spanish',
        ing: 'English',
        cat: 'Catalan',
        gal: 'Galician',
        eus: 'Basque',
        contenedor: 'Change of language',
        divIdioma: 'Language of visualizer'
    };

    IDEE.language.addTranslation('en', en);


    // Diccionarios adicionales
    IDEE.language.addTranslation('ca', diccCatalan);
    IDEE.language.addTranslation('ga', diccGallego);
    IDEE.language.addTranslation('eu', diccEuskera);
};

addCustomTranslations();

// Establecer idioma activo antes de crear controles
IDEE.language.setLang(localStorage.getItem('language') || 'es');
`,
        customJSafter: `
// Idiomas disponibles
const LANGUAGES = [
    { code: 'es', label: 'ESP', key: 'esp' },
    { code: 'en', label: 'ENG', key: 'ing' },
    { code: 'ca', label: 'CAT', key: 'cat' },
    { code: 'ga', label: 'GAL', key: 'gal' },
    { code: 'eu', label: 'EUS', key: 'eus' }
];

// Cambia el idioma y recarga el visualizador
const changeLanguage = (language) => {
    localStorage.setItem('language', language);
    top.location.reload();
};


// Crea el contenido del panel de idiomas
const createLanguageControl = () => {

    const container = document.createElement('div');
    container.className = 'm-control m-container';


    // Título
    const titleContainer = document.createElement('div');
    titleContainer.className = 'divTitulo';

    const title = document.createElement('p');
    title.id = 'titleInfo';

    titleContainer.appendChild(title);


    // Botones
    const buttonsContainer = document.createElement('div');
    buttonsContainer.className = 'ol-control ol-control-tool';

    const buttons = {};

    LANGUAGES.forEach(({ code, label, key }) => {

        const button = document.createElement('button');

        button.innerHTML = label;

        button.addEventListener('click', () => {
            changeLanguage(code);
        });

        buttonsContainer.appendChild(button);

        buttons[code] = {
            element: button,
            translationKey: key
        };
    });


    // Estructura
    const parentContainer = document.createElement('div');
    parentContainer.className = 'controlPadre';

    parentContainer.appendChild(titleContainer);
    parentContainer.appendChild(buttonsContainer);

    container.appendChild(parentContainer);


    return {
        container,
        title,
        buttons
    };
};


// Actualiza los textos según el idioma actual
const updateLanguageControl = (control) => {

    const translation = IDEE.language.getValue('cambioIdioma');
    const currentLanguage = IDEE.language.getLang();


    // Texto superior
    document.getElementById('p_idioma').textContent = translation.divIdioma + ' : ' + currentLanguage;

    // Título
    control.title.textContent = translation.contenedor;


    // Botones
    Object.values(control.buttons).forEach(
        ({ element, translationKey }) => {

            element.title = translation[translationKey];
        }
    );
};


// Crea el panel API-IDEe
const createLanguagePanel = () => {

    return new IDEE.ui.Panel('idiomas', {
        collapsible: true,
        collapsedButtonClass: 'icon-target',
        position: IDEE.ui.position.TL
    });
};

// Añadir traducciones personalizadas
addCustomTranslations();

// Crear control y panel
const languageControl = createLanguageControl();
const languagePanel = createLanguagePanel();


// Añadir panel cuando el mapa esté cargado
mapjs.on(IDEE.evt.COMPLETED, () => {

   languagePanel.on(IDEE.evt.ADDED_TO_MAP, () => {

    languagePanel.getControlsContainer().append(languageControl.container);

    if (!document.getElementById('idioma')) {
        const idiomaDiv = document.createElement('div');
        idiomaDiv.id = 'idioma';
        const pIdioma = document.createElement('p');
        pIdioma.id = 'p_idioma';
        idiomaDiv.appendChild(pIdioma);
        document.body.appendChild(idiomaDiv); 
    }

    updateLanguageControl(languageControl);

    languagePanel.getTemplatePanel().title =
        IDEE.language.getValue('cambioIdioma').contenedor;
    });


    mapjs.addPanels(languagePanel);
});
        `
    }
} 