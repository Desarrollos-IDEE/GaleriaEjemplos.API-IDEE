import { IGNLayers } from '@/utils/layers';

export async function getConfig() {
  const LAYERS = await IGNLayers();

  return {
    mapOptions: {
      controls: ['scale*true'],
      zoom: 5,
      maxZoom: 20,
      minZoom: 4,
      center: [-467062.8225, 4683459.6216]
    },
    customCSS: `
        .m-popup {
    position: relative;
    background: #ffffff;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI",
                 Roboto, Helvetica, Arial, sans-serif;

    overflow: hidden;
}

.m-header {
    height: 0;
}

.m-title {
    display: none;
}

.m-popup-closer {
    position: absolute;
    top: 5px;
    right: 7px;
    z-index: 10;
    color: #888;
    font-size: 18px;
    text-decoration: none;
    line-height: 1;
    font-weight: bold;
}

.m-popup-closer:hover {
    color: #000;
}

.m-body {
    
    margin: 15px 0 0 0;
    max-height: 400px;
    overflow-y: auto;
    overflow-x: hidden;
    box-sizing: border-box;
}

.m-geojson-content .result {
    margin-bottom: 12px;
    padding-bottom: 8px;
    background-color: #e4e4e4;
}

.m-geojson-content .result:last-child {
    margin-bottom: 0;
    padding-bottom: 0;
    border-bottom: none;
}

 
              `,
    layers: [
      { layer: LAYERS.geodesia() },
    ],
  }
} 