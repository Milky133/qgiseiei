var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_cafe_1 = new ol.format.GeoJSON();
var features_cafe_1 = format_cafe_1.readFeatures(json_cafe_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_cafe_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_cafe_1.addFeatures(features_cafe_1);
var lyr_cafe_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_cafe_1, 
                style: style_cafe_1,
                popuplayertitle: 'cafe',
                interactive: true,
                title: '<img src="styles/legend/cafe_1.png" /> cafe'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_cafe_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_cafe_1];
lyr_cafe_1.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_cafe_1.set('fieldImages', {'fid': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', });
lyr_cafe_1.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_cafe_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});