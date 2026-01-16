import Map from '@arcgis/core/Map.js';
import MapView from '@arcgis/core/views/MapView.js';
import Graphic from '@arcgis/core/Graphic.js';
import GraphicsLayer from '@arcgis/core/layers/GraphicsLayer.js';
import FeatureLayer from '@arcgis/core/layers/FeatureLayer.js';
import Sketch from '@arcgis/core/widgets/Sketch.js';
import Search from '@arcgis/core/widgets/Search.js';
import * as projection from '@arcgis/core/geometry/projection.js';
import SpatialReference from '@arcgis/core/geometry/SpatialReference.js';
import { getNearestRoad } from '../api.js';

export function initMap(container) {
    const map = new Map({ basemap: 'hybrid' });
    const view = new MapView({ container, map, center: [-74.14543987512559, 40.37543935802882], zoom: 19 });
    const selectionGraphics = new GraphicsLayer({ id: 'selectionGraphics' });
    const manualLayer = new GraphicsLayer({ id: 'manualLayer' });
    const atrLayer = new GraphicsLayer({ id: 'atrLayer' });
    const search = new Search({ view });
    const sketch = new Sketch({
        view,
        layer: selectionGraphics,
        creationMode: 'update',
        visibleElements: {
            createTools: { polygon: false, rectangle: false, circle: false, polyline: false, point: true },
            selectionTools: { 'lasso-selection': false, 'rectangle-selection': false },
            settingsMenu: false,
            selectionCountLabel: false,
            deleteButton: false,
            duplicateButton: false,
            undoRedoMenu: false,
        },
    });
    const lineRenderer = {
        type: 'simple', // SimpleRenderer
        symbol: {
            type: 'simple-line', // Line symbol
            color: '#366dc7',
            width: '2px', // Default width
        },
        visualVariables: [
            {
                type: 'size',
                valueExpression: '$view.scale',
                stops: [
                    {
                        size: 2,
                        value: 72223.819286,
                    },
                    {
                        size: 1,
                        value: 108335.728929,
                    },

                    {
                        size: 0.5,
                        value: 144447.638572,
                    },
                    {
                        size: 0.125,
                        value: 1580608.1166626432,
                    },
                ],
            },
        ],
    };
    const rnfLayer = new FeatureLayer({
        url: 'https://services.arcgis.com/HggmsDF7UJsNN1FK/arcgis/rest/services/New_Jersey_DOT_Roadway_Network/FeatureServer/0',
        hasM: true,
        returnM: true,
        renderer: lineRenderer,
    });

    map.addMany([selectionGraphics, manualLayer, atrLayer, rnfLayer]);
    view.ui.add(search, 'top-right');
    view.ui.add(sketch, 'top-right');

    sketch.on('create', (event) => {
        console.log(view.scale);
        if (event.state === 'start') {
            selectionGraphics.removeAll();
            selectedRoadways.removeAll();
            lastSelection = [];
            if (selectionCallback) selectionCallback(lastSelection);
        }
    });

    sketch.on('update', async (event) => {
        let lastSelection = [];

        if (event.state === 'complete') {
            if (selectionCallback) selectionCallback(lastSelection);
        } else {
            lastSelection = await getSRIMPSelection(event.graphics);

            if (selectionCallback) selectionCallback(lastSelection);
        }
    });

    return { view, manualLayer, atrLayer };
}

export async function addPointToLayer(view, layer, kind, onResolved) {
    const handler = view.on('click', async (evt) => {
        handler.remove();
        const { mapPoint } = evt;
        const g = new Graphic({ geometry: mapPoint, symbol: pointSymbol(kind) });
        layer.add(g);

        // Enrich with route info from backend
        const { x, y, spatialReference } = mapPoint;
        const meta = await getNearestRoad(x, y);

        onResolved({
            id: crypto.randomUUID(),
            geometry: { x, y, spatialReference },
            mainRoute: meta.mainRoute,
            crossRoute: meta.crossRoute,
            milepost: meta.milepost,
        });
    });
}

function pointSymbol(kind) {
    const color = kind === 'manual' ? [0, 122, 255, 0.9] : [0, 170, 0, 0.9];
    return { type: 'simple-marker', color, size: 10, outline: { color: [255, 255, 255], width: 1 } };
}
