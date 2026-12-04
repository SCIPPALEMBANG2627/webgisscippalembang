var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_INTERVENSI_PT_1 = new ol.format.GeoJSON();
var features_INTERVENSI_PT_1 = format_INTERVENSI_PT_1.readFeatures(json_INTERVENSI_PT_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INTERVENSI_PT_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INTERVENSI_PT_1.addFeatures(features_INTERVENSI_PT_1);
var lyr_INTERVENSI_PT_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INTERVENSI_PT_1, 
                style: style_INTERVENSI_PT_1,
                popuplayertitle: 'INTERVENSI_PT',
                interactive: true,
    title: 'INTERVENSI_PT<br />\
    <img src="styles/legend/INTERVENSI_PT_1_0.png" /> Dermaga Nangyu<br />\
    <img src="styles/legend/INTERVENSI_PT_1_1.png" /> Dermaga Wisata<br />\
    <img src="styles/legend/INTERVENSI_PT_1_2.png" /> Energi Solar Bangunan Gedung<br />\
    <img src="styles/legend/INTERVENSI_PT_1_3.png" /> Mural Sejarah Sekanak<br />\
    <img src="styles/legend/INTERVENSI_PT_1_4.png" /> Normalisasi Anak Sungai<br />\
    <img src="styles/legend/INTERVENSI_PT_1_5.png" /> Normalisasi Sungai<br />\
    <img src="styles/legend/INTERVENSI_PT_1_6.png" /> Pembangunan IPAL<br />\
    <img src="styles/legend/INTERVENSI_PT_1_7.png" /> Pembangunan Pipa<br />\
    <img src="styles/legend/INTERVENSI_PT_1_8.png" /> Pembangunan Rumah Tapak Vertikal<br />\
    <img src="styles/legend/INTERVENSI_PT_1_9.png" /> Pembangunan Tangki Septik<br />\
    <img src="styles/legend/INTERVENSI_PT_1_10.png" /> Pembangunan TPS3R<br />\
    <img src="styles/legend/INTERVENSI_PT_1_11.png" /> Pembangunan Turap dan Jaan Inspeksi<br />\
    <img src="styles/legend/INTERVENSI_PT_1_12.png" /> Pembangunan Workshop dan Galeri Nipah<br />\
    <img src="styles/legend/INTERVENSI_PT_1_13.png" /> Pembersihan dan Pengangkutan Sampah Sungai<br />\
    <img src="styles/legend/INTERVENSI_PT_1_14.png" /> Penataan Ruang Terbuka Gedung Kesenian<br />\
    <img src="styles/legend/INTERVENSI_PT_1_15.png" /> Pengelolahan Sampah Terpadu<br />\
    <img src="styles/legend/INTERVENSI_PT_1_16.png" /> Penghijauan / Koridor Hijau Sempadan Sungai<br />\
    <img src="styles/legend/INTERVENSI_PT_1_17.png" /> Penghijauan/Koridor Hijau Jalan<br />\
    <img src="styles/legend/INTERVENSI_PT_1_18.png" /> Penghijauan/Koridor Hijau Sempadan Sungai<br />\
    <img src="styles/legend/INTERVENSI_PT_1_19.png" /> Pengolahan Sampah Terpadu<br />\
    <img src="styles/legend/INTERVENSI_PT_1_20.png" /> Perbaikan dan revitalisasi jaringan perpipaan air limbah <br />\
    <img src="styles/legend/INTERVENSI_PT_1_21.png" /> PJU Panel Surya<br />\
    <img src="styles/legend/INTERVENSI_PT_1_22.png" /> Promenade Musi<br />\
    <img src="styles/legend/INTERVENSI_PT_1_23.png" /> Revitalisasi Drainase Kawasan<br />\
    <img src="styles/legend/INTERVENSI_PT_1_24.png" /> Revitalisasi Kawasan Rumah Kapitan<br />\
    <img src="styles/legend/INTERVENSI_PT_1_25.png" /> Revitalisasi Parkir Kawasan Kapitan<br />\
    <img src="styles/legend/INTERVENSI_PT_1_26.png" /> Revitalisasi Pasar Sekanak<br />\
    <img src="styles/legend/INTERVENSI_PT_1_27.png" /> Revitalisasi Taman dan RTH<br />\
    <img src="styles/legend/INTERVENSI_PT_1_28.png" /> SPALDS<br />\
    <img src="styles/legend/INTERVENSI_PT_1_29.png" /> SPALDT<br />\
    <img src="styles/legend/INTERVENSI_PT_1_30.png" /> SPKLU<br />\
    <img src="styles/legend/INTERVENSI_PT_1_31.png" /> Trash Trap<br />\
    <img src="styles/legend/INTERVENSI_PT_1_32.png" /> <br />' });
var format_subproyek_1309_2 = new ol.format.GeoJSON();
var features_subproyek_1309_2 = format_subproyek_1309_2.readFeatures(json_subproyek_1309_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_subproyek_1309_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_subproyek_1309_2.addFeatures(features_subproyek_1309_2);
var lyr_subproyek_1309_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_subproyek_1309_2, 
                style: style_subproyek_1309_2,
                popuplayertitle: 'subproyek_1309',
                interactive: true,
    title: 'subproyek_1309<br />\
    <img src="styles/legend/subproyek_1309_2_0.png" /> KAWASAN HERITAGE KAMPUNG KAPITAN<br />\
    <img src="styles/legend/subproyek_1309_2_1.png" /> KAWASAN PRAJURIT NANGYU (RUMAH BABA BOENG TJIT DAN PENGERAJIN ANYAMAN)<br />\
    <img src="styles/legend/subproyek_1309_2_2.png" /> KAWASAN SUNGAI SEKANAK<br />\
    <img src="styles/legend/subproyek_1309_2_3.png" /> <br />' });

lyr_GoogleHybrid_0.setVisible(true);lyr_INTERVENSI_PT_1.setVisible(true);lyr_subproyek_1309_2.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_INTERVENSI_PT_1,lyr_subproyek_1309_2];
lyr_INTERVENSI_PT_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'ket_intervensi': 'ket_intervensi', 'TA_bidang': 'TA_bidang', 'ket_tmbhn': 'ket_tmbhn', 'komponen': 'komponen', 'kawasan': 'kawasan', 'subkom': 'subkom', });
lyr_subproyek_1309_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Name', 'Luas': 'Luas', 'luas_ha': 'luas_ha', 'Shape_Leng': 'Shape_Leng', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_INTERVENSI_PT_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'ket_intervensi': 'TextEdit', 'TA_bidang': 'TextEdit', 'ket_tmbhn': 'TextEdit', 'komponen': 'TextEdit', 'kawasan': 'TextEdit', 'subkom': 'TextEdit', });
lyr_subproyek_1309_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'Name': 'TextEdit', 'Luas': 'TextEdit', 'luas_ha': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_INTERVENSI_PT_1.set('fieldLabels', {'OBJECTID': 'no label', 'ket_intervensi': 'inline label - visible with data', 'TA_bidang': 'inline label - visible with data', 'ket_tmbhn': 'inline label - visible with data', 'komponen': 'no label', 'kawasan': 'inline label - visible with data', 'subkom': 'no label', });
lyr_subproyek_1309_2.set('fieldLabels', {'OBJECTID': 'no label', 'Name': 'inline label - visible with data', 'Luas': 'no label', 'luas_ha': 'inline label - visible with data', 'Shape_Leng': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_subproyek_1309_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});