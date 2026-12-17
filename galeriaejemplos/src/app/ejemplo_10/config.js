export async function getConfig() {

    return {
        mapOptions: {
            controls: ['panzoom'],
            zoom: 6,
            maxZoom: 20,
            minZoom: 4,
            center: [-467062.8225, 4683459.6216]
        },
        customJSafter: `
setTimeout(() => {
    IDEE.dialog.info('Mensaje informativo'); // color azul
}, 1000);

setTimeout(() => {
    IDEE.dialog.error('Mensaje de error'); // color rojo
}, 2000);

setTimeout(() => {
    IDEE.dialog.success('Mensaje de éxito'); // color verde
}, 3000);
`
    }
} 