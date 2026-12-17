export async function getConfig() {

    return {
        includeJS: false,
        includeCSS: false,
        customHTML: `
        <h1 style="text-align: center;">Lorem Ipsum</h1>
    <!-- Uso de iFrame  -->
    <iframe id="CapaRaster" title="CapaRaster" width="800" height="550"  style="margin: 0 auto;display: block;"
        src="https://componentes.idee.es/api-idee/?center=-1264453.9015709583,4323899.840546544&zoom=3&layers=WMTS*https://www.ign.es/wmts/mapa-raster?*MTN*GoogleMapsCompatible*imagen*true*image/jpeg*true*true*true">
    </iframe>

    <p style="text-align: center;margin: 20px">Lorem Ipsum es simplemente el texto de relleno de las imprentas y archivos de texto. Lorem Ipsum ha sido el texto de relleno estándar 
      de las industrias desde el año 1500, cuando un impresor (N. del T. persona que se dedica a la imprenta) desconocido usó una galería de textos y 
      los mezcló de tal manera que logró hacer un libro de textos especimen. No sólo sobrevivió 500 años, sino que tambien ingresó como texto de relleno 
      en documentos electrónicos, quedando esencialmente igual al original. Fue popularizado en los 60s con la creación de las hojas "Letraset", 
      las cuales contenian pasajes de Lorem Ipsum, y más recientemente con software de autoedición, como por ejemplo Aldus PageMaker, el cual incluye versiones 
      de Lorem Ipsum.</p>
        `
      }
} 