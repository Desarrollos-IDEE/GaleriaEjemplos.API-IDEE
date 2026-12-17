export async function getConfig() {
    return {
        mapOptions: {
            controls: ['scale*true', 'scaleline', 'rotate', 'location', 'backgroundlayers'],
            zoom: 5,
            maxZoom: 20,
            minZoom: 4,
            center: [-467062.8225, 4983459.6216],
        },
        customJSafter: ` // Otras formas de añadir controles
 //mapjs.addControls(['scale', 'location', 'backgroundlayers']);
 //mapjs.addControls([
 //new IDEE.control.Rotate(),
 //new IDEE.control.Panzoombar()]);
    
 // Obtener array de controles del mapa
 const controles = mapjs.getControls();
    
 // Acceso y activación de un control por código:
 const ctrlLocation = mapjs.getControls({ name: 'location' })[0];
 ctrlLocation.activate(); //para activarlo
 ctrlLocation.deactivate(); //para desactivarlo`
    }
} 