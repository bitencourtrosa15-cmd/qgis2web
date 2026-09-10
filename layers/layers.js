var wms_layers = [];


        var lyr_pnvkarte_0 = new ol.layer.Tile({
            'title': 'Öpnvkarte',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.xn--pnvkarte-m4a.de/">© Öpnvkarte, CC-BY-SA</a>',
                url: 'https://tileserver.memomaps.de/tilegen/{z}/{x}/{y}.png'
            })
        });
var format_MunicipiosMG_1 = new ol.format.GeoJSON();
var features_MunicipiosMG_1 = format_MunicipiosMG_1.readFeatures(json_MunicipiosMG_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MunicipiosMG_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MunicipiosMG_1.addFeatures(features_MunicipiosMG_1);
var lyr_MunicipiosMG_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MunicipiosMG_1, 
                style: style_MunicipiosMG_1,
                popuplayertitle: 'Municipios MG',
                interactive: false,
                title: '<img src="styles/legend/MunicipiosMG_1.png" /> Municipios MG'
            });
var format_Araponga_2 = new ol.format.GeoJSON();
var features_Araponga_2 = format_Araponga_2.readFeatures(json_Araponga_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Araponga_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Araponga_2.addFeatures(features_Araponga_2);
var lyr_Araponga_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Araponga_2, 
                style: style_Araponga_2,
                popuplayertitle: 'Araponga',
                interactive: false,
                title: '<img src="styles/legend/Araponga_2.png" /> Araponga'
            });
var format_EscolasArapongaMG_3 = new ol.format.GeoJSON();
var features_EscolasArapongaMG_3 = format_EscolasArapongaMG_3.readFeatures(json_EscolasArapongaMG_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EscolasArapongaMG_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EscolasArapongaMG_3.addFeatures(features_EscolasArapongaMG_3);
var lyr_EscolasArapongaMG_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EscolasArapongaMG_3, 
                style: style_EscolasArapongaMG_3,
                popuplayertitle: 'Escolas Araponga MG',
                interactive: true,
    title: 'Escolas Araponga MG<br />\
    <img src="styles/legend/EscolasArapongaMG_3_0.png" /> Educação Infantil<br />\
    <img src="styles/legend/EscolasArapongaMG_3_1.png" /> Educação Infantil, Fundamental <br />\
    <img src="styles/legend/EscolasArapongaMG_3_2.png" /> Ensino Médio <br />\
    <img src="styles/legend/EscolasArapongaMG_3_3.png" /> Fundamental, Ensino Médio<br />' });

lyr_pnvkarte_0.setVisible(true);lyr_MunicipiosMG_1.setVisible(true);lyr_Araponga_2.setVisible(true);lyr_EscolasArapongaMG_3.setVisible(true);
var layersList = [lyr_pnvkarte_0,lyr_MunicipiosMG_1,lyr_Araponga_2,lyr_EscolasArapongaMG_3];
lyr_MunicipiosMG_1.set('fieldAliases', {'nome': 'nome', 'geocodigo': 'geocodigo', 'anoderefer': 'anoderefer', 'leicriacao': 'leicriacao', 'area': 'area', 'munorgc1': 'munorgc1', 'munorig1': 'munorig1', 'munorgc2': 'munorgc2', 'munorig2': 'munorig2', 'adpatrio': 'adpatrio', 'denomant': 'denomant', 'legend': 'legend', });
lyr_Araponga_2.set('fieldAliases', {'nome': 'nome', 'geocodigo': 'geocodigo', 'anoderefer': 'anoderefer', 'leicriacao': 'leicriacao', 'area': 'area', 'munorgc1': 'munorgc1', 'munorig1': 'munorig1', 'munorgc2': 'munorgc2', 'munorig2': 'munorig2', 'adpatrio': 'adpatrio', 'denomant': 'denomant', 'legend': 'legend', });
lyr_EscolasArapongaMG_3.set('fieldAliases', {'MUNICIPIO': 'MUNICIPIO', 'Nivel': 'Nivel', 'NOME': 'NOME', 'MATRÍCULAS ED. BÁSICA': 'MATRÍCULAS ED. BÁSICA', 'MATRÍCULAS ED. INFANTIL': 'MATRÍCULAS ED. INFANTIL', 'MATRÍCULAS ED. FUNDAMENTAL': 'MATRÍCULAS ED. FUNDAMENTAL', 'MATRÍCULAS ENSINO MÉDIO': 'MATRÍCULAS ENSINO MÉDIO', 'lat': 'lat', 'long': 'long', });
lyr_MunicipiosMG_1.set('fieldImages', {'nome': 'TextEdit', 'geocodigo': 'TextEdit', 'anoderefer': 'TextEdit', 'leicriacao': 'TextEdit', 'area': 'TextEdit', 'munorgc1': 'TextEdit', 'munorig1': 'TextEdit', 'munorgc2': 'TextEdit', 'munorig2': 'TextEdit', 'adpatrio': 'TextEdit', 'denomant': 'TextEdit', 'legend': 'TextEdit', });
lyr_Araponga_2.set('fieldImages', {'nome': 'TextEdit', 'geocodigo': 'TextEdit', 'anoderefer': 'TextEdit', 'leicriacao': 'TextEdit', 'area': 'TextEdit', 'munorgc1': 'TextEdit', 'munorig1': 'TextEdit', 'munorgc2': 'TextEdit', 'munorig2': 'TextEdit', 'adpatrio': 'TextEdit', 'denomant': 'TextEdit', 'legend': 'TextEdit', });
lyr_EscolasArapongaMG_3.set('fieldImages', {'MUNICIPIO': 'TextEdit', 'Nivel': 'TextEdit', 'NOME': 'TextEdit', 'MATRÍCULAS ED. BÁSICA': 'TextEdit', 'MATRÍCULAS ED. INFANTIL': 'TextEdit', 'MATRÍCULAS ED. FUNDAMENTAL': 'TextEdit', 'MATRÍCULAS ENSINO MÉDIO': 'TextEdit', 'lat': 'TextEdit', 'long': 'TextEdit', });
lyr_MunicipiosMG_1.set('fieldLabels', {'nome': 'no label', 'geocodigo': 'no label', 'anoderefer': 'no label', 'leicriacao': 'no label', 'area': 'no label', 'munorgc1': 'no label', 'munorig1': 'no label', 'munorgc2': 'no label', 'munorig2': 'no label', 'adpatrio': 'no label', 'denomant': 'no label', 'legend': 'no label', });
lyr_Araponga_2.set('fieldLabels', {'nome': 'no label', 'geocodigo': 'no label', 'anoderefer': 'no label', 'leicriacao': 'no label', 'area': 'no label', 'munorgc1': 'no label', 'munorig1': 'no label', 'munorgc2': 'no label', 'munorig2': 'no label', 'adpatrio': 'no label', 'denomant': 'no label', 'legend': 'no label', });
lyr_EscolasArapongaMG_3.set('fieldLabels', {'MUNICIPIO': 'hidden field', 'Nivel': 'inline label - always visible', 'NOME': 'inline label - always visible', 'MATRÍCULAS ED. BÁSICA': 'inline label - always visible', 'MATRÍCULAS ED. INFANTIL': 'inline label - always visible', 'MATRÍCULAS ED. FUNDAMENTAL': 'inline label - always visible', 'MATRÍCULAS ENSINO MÉDIO': 'inline label - always visible', 'lat': 'hidden field', 'long': 'hidden field', });
lyr_EscolasArapongaMG_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});