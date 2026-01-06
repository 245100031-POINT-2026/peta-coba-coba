var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_DesaIndonesia_1 = new ol.format.GeoJSON();
var features_DesaIndonesia_1 = format_DesaIndonesia_1.readFeatures(json_DesaIndonesia_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_1.addFeatures(features_DesaIndonesia_1);
var lyr_DesaIndonesia_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_1, 
                style: style_DesaIndonesia_1,
                popuplayertitle: 'Desa Indonesia',
                interactive: true,
                title: '<img src="styles/legend/DesaIndonesia_1.png" /> Desa Indonesia'
            });
var format_TIMPOINT_2 = new ol.format.GeoJSON();
var features_TIMPOINT_2 = format_TIMPOINT_2.readFeatures(json_TIMPOINT_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TIMPOINT_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TIMPOINT_2.addFeatures(features_TIMPOINT_2);
var lyr_TIMPOINT_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TIMPOINT_2, 
                style: style_TIMPOINT_2,
                popuplayertitle: 'TIM POINT',
                interactive: true,
                title: '<img src="styles/legend/TIMPOINT_2.png" /> TIM POINT'
            });
var format_foto_3 = new ol.format.GeoJSON();
var features_foto_3 = format_foto_3.readFeatures(json_foto_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_foto_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_foto_3.addFeatures(features_foto_3);
var lyr_foto_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_foto_3, 
                style: style_foto_3,
                popuplayertitle: 'foto',
                interactive: true,
                title: '<img src="styles/legend/foto_3.png" /> foto'
            });
var format_jlan_4 = new ol.format.GeoJSON();
var features_jlan_4 = format_jlan_4.readFeatures(json_jlan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jlan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jlan_4.addFeatures(features_jlan_4);
var lyr_jlan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jlan_4, 
                style: style_jlan_4,
                popuplayertitle: 'jlan',
                interactive: true,
                title: '<img src="styles/legend/jlan_4.png" /> jlan'
            });

lyr_GoogleMaps_0.setVisible(true);lyr_DesaIndonesia_1.setVisible(true);lyr_TIMPOINT_2.setVisible(true);lyr_foto_3.setVisible(true);lyr_jlan_4.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_DesaIndonesia_1,lyr_TIMPOINT_2,lyr_foto_3,lyr_jlan_4];
lyr_DesaIndonesia_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_TIMPOINT_2.set('fieldAliases', {'NO': 'NO', 'EAST (E)': 'EAST (E)', 'SOUTH (S)': 'SOUTH (S)', 'NAMA TEMPAT': 'NAMA TEMPAT', 'KET': 'KET', });
lyr_foto_3.set('fieldAliases', {'NO': 'NO', 'EAST (E)': 'EAST (E)', 'SOUTH (S)': 'SOUTH (S)', 'NAMA TEMPA': 'NAMA TEMPA', 'KET': 'KET', 'foto': 'foto', });
lyr_jlan_4.set('fieldAliases', {'id': 'id', 'jln': 'jln', 'keterangan': 'keterangan', });
lyr_DesaIndonesia_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_TIMPOINT_2.set('fieldImages', {'NO': 'Range', 'EAST (E)': 'TextEdit', 'SOUTH (S)': 'TextEdit', 'NAMA TEMPAT': 'TextEdit', 'KET': 'TextEdit', });
lyr_foto_3.set('fieldImages', {'NO': 'TextEdit', 'EAST (E)': 'TextEdit', 'SOUTH (S)': 'TextEdit', 'NAMA TEMPA': 'TextEdit', 'KET': 'TextEdit', 'foto': 'ExternalResource', });
lyr_jlan_4.set('fieldImages', {'id': 'TextEdit', 'jln': 'TextEdit', 'keterangan': 'TextEdit', });
lyr_DesaIndonesia_1.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_TIMPOINT_2.set('fieldLabels', {'NO': 'no label', 'EAST (E)': 'no label', 'SOUTH (S)': 'no label', 'NAMA TEMPAT': 'no label', 'KET': 'no label', });
lyr_foto_3.set('fieldLabels', {'NO': 'no label', 'EAST (E)': 'no label', 'SOUTH (S)': 'no label', 'NAMA TEMPA': 'no label', 'KET': 'no label', 'foto': 'no label', });
lyr_jlan_4.set('fieldLabels', {'id': 'no label', 'jln': 'no label', 'keterangan': 'no label', });
lyr_jlan_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});