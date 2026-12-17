export async function getConfig() {

    return {
        mapOptions: {
            controls: ['scale*true'],
            zoom: 5,
            maxZoom: 20,
            minZoom: 4,
            center: [-467062.8225, 4683459.6216]
        },
        customJSafter: `
const featureTabOpts = {
    'icon': 'g-cartografia-pin',
    'title': 'Título de la pestaña',
    'content': 'Código html que se quiere mostrar en la pestaña'
};

// Se crea el Popup y se le añade la pestaña
popup = new IDEE.Popup();
popup.addTab(featureTabOpts);

// Se añade al mapa, especificando las Coordenadas
mapjs.addPopup(popup, [-467062.8225, 4683459.6216]);
`
    }
} 