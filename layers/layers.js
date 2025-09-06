var wms_layers = [];


        var lyr_MapabaseGoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Mapa base Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_MapabasePositronnolabels_1 = new ol.layer.Tile({
            'title': 'Mapa base Positron [no labels]',
            'opacity': 0.500000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png'
            })
        });
var format_ZonametropolitanadeGuadajalaraextendida5km_2 = new ol.format.GeoJSON();
var features_ZonametropolitanadeGuadajalaraextendida5km_2 = format_ZonametropolitanadeGuadajalaraextendida5km_2.readFeatures(json_ZonametropolitanadeGuadajalaraextendida5km_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonametropolitanadeGuadajalaraextendida5km_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonametropolitanadeGuadajalaraextendida5km_2.addFeatures(features_ZonametropolitanadeGuadajalaraextendida5km_2);
var lyr_ZonametropolitanadeGuadajalaraextendida5km_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonametropolitanadeGuadajalaraextendida5km_2, 
                style: style_ZonametropolitanadeGuadajalaraextendida5km_2,
                popuplayertitle: 'Zona metropolitana de Guadajalara extendida 5 km',
                interactive: true,
                title: '<img src="styles/legend/ZonametropolitanadeGuadajalaraextendida5km_2.png" /> Zona metropolitana de Guadajalara extendida 5 km'
            });
var format_DivisinmunicipaldeJalisco_3 = new ol.format.GeoJSON();
var features_DivisinmunicipaldeJalisco_3 = format_DivisinmunicipaldeJalisco_3.readFeatures(json_DivisinmunicipaldeJalisco_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DivisinmunicipaldeJalisco_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DivisinmunicipaldeJalisco_3.addFeatures(features_DivisinmunicipaldeJalisco_3);
var lyr_DivisinmunicipaldeJalisco_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DivisinmunicipaldeJalisco_3, 
                style: style_DivisinmunicipaldeJalisco_3,
                popuplayertitle: 'División municipal de Jalisco',
                interactive: true,
                title: '<img src="styles/legend/DivisinmunicipaldeJalisco_3.png" /> División municipal de Jalisco'
            });
var format_Zonametropolitanadeguadalajaraextendida5kmconmunicipiosdealrrededor_4 = new ol.format.GeoJSON();
var features_Zonametropolitanadeguadalajaraextendida5kmconmunicipiosdealrrededor_4 = format_Zonametropolitanadeguadalajaraextendida5kmconmunicipiosdealrrededor_4.readFeatures(json_Zonametropolitanadeguadalajaraextendida5kmconmunicipiosdealrrededor_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zonametropolitanadeguadalajaraextendida5kmconmunicipiosdealrrededor_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zonametropolitanadeguadalajaraextendida5kmconmunicipiosdealrrededor_4.addFeatures(features_Zonametropolitanadeguadalajaraextendida5kmconmunicipiosdealrrededor_4);
var lyr_Zonametropolitanadeguadalajaraextendida5kmconmunicipiosdealrrededor_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zonametropolitanadeguadalajaraextendida5kmconmunicipiosdealrrededor_4, 
                style: style_Zonametropolitanadeguadalajaraextendida5kmconmunicipiosdealrrededor_4,
                popuplayertitle: 'Zona metropolitana de guadalajara extendida 5 km con municipios de alrrededor',
                interactive: true,
                title: '<img src="styles/legend/Zonametropolitanadeguadalajaraextendida5kmconmunicipiosdealrrededor_4.png" /> Zona metropolitana de guadalajara extendida 5 km con municipios de alrrededor'
            });
var format_PresadeSantaLuciaextencin_5 = new ol.format.GeoJSON();
var features_PresadeSantaLuciaextencin_5 = format_PresadeSantaLuciaextencin_5.readFeatures(json_PresadeSantaLuciaextencin_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PresadeSantaLuciaextencin_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PresadeSantaLuciaextencin_5.addFeatures(features_PresadeSantaLuciaextencin_5);
var lyr_PresadeSantaLuciaextencin_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PresadeSantaLuciaextencin_5, 
                style: style_PresadeSantaLuciaextencin_5,
                popuplayertitle: 'Presa de Santa Lucia extención',
                interactive: true,
                title: '<img src="styles/legend/PresadeSantaLuciaextencin_5.png" /> Presa de Santa Lucia extención'
            });
var format_PresadeSantaLucia_6 = new ol.format.GeoJSON();
var features_PresadeSantaLucia_6 = format_PresadeSantaLucia_6.readFeatures(json_PresadeSantaLucia_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PresadeSantaLucia_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PresadeSantaLucia_6.addFeatures(features_PresadeSantaLucia_6);
cluster_PresadeSantaLucia_6 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_PresadeSantaLucia_6
});
var lyr_PresadeSantaLucia_6 = new ol.layer.Vector({
                declutter: false,
                source:cluster_PresadeSantaLucia_6,
maxResolution:28004.466152261964,
 
                style: style_PresadeSantaLucia_6,
                popuplayertitle: 'Presa de Santa Lucia',
                interactive: true,
                title: '<img src="styles/legend/PresadeSantaLucia_6.png" /> Presa de Santa Lucia'
            });
var format_Colomos_shp_7 = new ol.format.GeoJSON();
var features_Colomos_shp_7 = format_Colomos_shp_7.readFeatures(json_Colomos_shp_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Colomos_shp_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Colomos_shp_7.addFeatures(features_Colomos_shp_7);
var lyr_Colomos_shp_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Colomos_shp_7, 
                style: style_Colomos_shp_7,
                popuplayertitle: 'Colomos_shp',
                interactive: false,
                title: '<img src="styles/legend/Colomos_shp_7.png" /> Colomos_shp'
            });
var group_Colomos = new ol.layer.Group({
                                layers: [lyr_Colomos_shp_7,],
                                fold: 'open',
                                title: 'Colomos'});
var group_PresadeSantaLucia = new ol.layer.Group({
                                layers: [lyr_PresadeSantaLuciaextencin_5,lyr_PresadeSantaLucia_6,],
                                fold: 'open',
                                title: 'Presa de Santa Lucia'});

lyr_MapabaseGoogleSatellite_0.setVisible(true);lyr_MapabasePositronnolabels_1.setVisible(true);lyr_ZonametropolitanadeGuadajalaraextendida5km_2.setVisible(true);lyr_DivisinmunicipaldeJalisco_3.setVisible(true);lyr_Zonametropolitanadeguadalajaraextendida5kmconmunicipiosdealrrededor_4.setVisible(true);lyr_PresadeSantaLuciaextencin_5.setVisible(true);lyr_PresadeSantaLucia_6.setVisible(true);lyr_Colomos_shp_7.setVisible(true);
var layersList = [lyr_MapabaseGoogleSatellite_0,lyr_MapabasePositronnolabels_1,lyr_ZonametropolitanadeGuadajalaraextendida5km_2,lyr_DivisinmunicipaldeJalisco_3,lyr_Zonametropolitanadeguadalajaraextendida5kmconmunicipiosdealrrededor_4,group_PresadeSantaLucia,group_Colomos];
lyr_ZonametropolitanadeGuadajalaraextendida5km_2.set('fieldAliases', {'CVEGEO': 'CVEGEO', 'CVE_ENT': 'CVE_ENT', 'CVE_MUN': 'CVE_MUN', 'NOM_ENT': 'NOM_ENT', 'NOM_MUN': 'NOM_MUN', 'Area': 'Area', 'PERIMETER': 'PERIMETER', 'COV_': 'COV_', 'COV_ID': 'COV_ID', });
lyr_DivisinmunicipaldeJalisco_3.set('fieldAliases', {'CVEGEO': 'CVEGEO', 'CVE_ENT': 'CVE_ENT', 'CVE_MUN': 'CVE_MUN', 'NOM_ENT': 'NOM_ENT', 'NOM_MUN': 'NOM_MUN', 'Area': 'Area', 'PERIMETER': 'PERIMETER', 'COV_': 'COV_', 'COV_ID': 'COV_ID', });
lyr_Zonametropolitanadeguadalajaraextendida5kmconmunicipiosdealrrededor_4.set('fieldAliases', {'CVEGEO': 'CVEGEO', 'CVE_ENT': 'CVE_ENT', 'CVE_MUN': 'CVE_MUN', 'NOM_ENT': 'NOM_ENT', 'NOM_MUN': 'NOM_MUN', 'Area': 'Area', 'PERIMETER': 'PERIMETER', 'COV_': 'COV_', 'COV_ID': 'COV_ID', });
lyr_PresadeSantaLuciaextencin_5.set('fieldAliases', {'id': 'id', 'Extencion': 'Extencion', 'Perimetro': 'Perimetro', 'Altura': 'Altura', 'Area Ha': 'Area Ha', });
lyr_PresadeSantaLucia_6.set('fieldAliases', {'Extencion': 'Extencion', 'Perimetro': 'Perimetro', 'Altura': 'Altura', 'Nombre': 'Nombre', 'Postal 1': 'Postal 1', 'Postal 2': 'Postal 2', });
lyr_Colomos_shp_7.set('fieldAliases', {'id': 'id', 'Nombre': 'Nombre', 'Peri': 'Peri', 'Area': 'Area', });
lyr_ZonametropolitanadeGuadajalaraextendida5km_2.set('fieldImages', {'CVEGEO': 'TextEdit', 'CVE_ENT': 'TextEdit', 'CVE_MUN': 'TextEdit', 'NOM_ENT': 'TextEdit', 'NOM_MUN': 'TextEdit', 'Area': 'TextEdit', 'PERIMETER': 'TextEdit', 'COV_': 'TextEdit', 'COV_ID': 'TextEdit', });
lyr_DivisinmunicipaldeJalisco_3.set('fieldImages', {'CVEGEO': 'TextEdit', 'CVE_ENT': 'TextEdit', 'CVE_MUN': 'TextEdit', 'NOM_ENT': 'TextEdit', 'NOM_MUN': 'TextEdit', 'Area': 'TextEdit', 'PERIMETER': 'TextEdit', 'COV_': 'TextEdit', 'COV_ID': 'TextEdit', });
lyr_Zonametropolitanadeguadalajaraextendida5kmconmunicipiosdealrrededor_4.set('fieldImages', {'CVEGEO': 'TextEdit', 'CVE_ENT': 'TextEdit', 'CVE_MUN': 'TextEdit', 'NOM_ENT': 'TextEdit', 'NOM_MUN': 'TextEdit', 'Area': 'TextEdit', 'PERIMETER': 'TextEdit', 'COV_': 'TextEdit', 'COV_ID': 'TextEdit', });
lyr_PresadeSantaLuciaextencin_5.set('fieldImages', {'id': 'TextEdit', 'Extencion': 'TextEdit', 'Perimetro': 'TextEdit', 'Altura': 'TextEdit', 'Area Ha': 'TextEdit', });
lyr_PresadeSantaLucia_6.set('fieldImages', {'Extencion': 'TextEdit', 'Perimetro': 'TextEdit', 'Altura': 'TextEdit', 'Nombre': 'TextEdit', 'Postal 1': 'ExternalResource', 'Postal 2': 'ExternalResource', });
lyr_Colomos_shp_7.set('fieldImages', {'id': '', 'Nombre': '', 'Peri': '', 'Area': '', });
lyr_ZonametropolitanadeGuadajalaraextendida5km_2.set('fieldLabels', {'CVEGEO': 'hidden field', 'CVE_ENT': 'hidden field', 'CVE_MUN': 'hidden field', 'NOM_ENT': 'hidden field', 'NOM_MUN': 'hidden field', 'Area': 'hidden field', 'PERIMETER': 'hidden field', 'COV_': 'hidden field', 'COV_ID': 'hidden field', });
lyr_DivisinmunicipaldeJalisco_3.set('fieldLabels', {'CVEGEO': 'hidden field', 'CVE_ENT': 'hidden field', 'CVE_MUN': 'hidden field', 'NOM_ENT': 'hidden field', 'NOM_MUN': 'hidden field', 'Area': 'hidden field', 'PERIMETER': 'hidden field', 'COV_': 'hidden field', 'COV_ID': 'hidden field', });
lyr_Zonametropolitanadeguadalajaraextendida5kmconmunicipiosdealrrededor_4.set('fieldLabels', {'CVEGEO': 'hidden field', 'CVE_ENT': 'hidden field', 'CVE_MUN': 'hidden field', 'NOM_ENT': 'hidden field', 'NOM_MUN': 'hidden field', 'Area': 'hidden field', 'PERIMETER': 'hidden field', 'COV_': 'hidden field', 'COV_ID': 'hidden field', });
lyr_PresadeSantaLuciaextencin_5.set('fieldLabels', {'id': 'hidden field', 'Extencion': 'hidden field', 'Perimetro': 'hidden field', 'Altura': 'hidden field', 'Area Ha': 'hidden field', });
lyr_PresadeSantaLucia_6.set('fieldLabels', {'Extencion': 'inline label - visible with data', 'Perimetro': 'inline label - visible with data', 'Altura': 'inline label - visible with data', 'Nombre': 'inline label - visible with data', 'Postal 1': 'inline label - visible with data', 'Postal 2': 'inline label - visible with data', });
lyr_Colomos_shp_7.set('fieldLabels', {'id': 'no label', 'Nombre': 'no label', 'Peri': 'no label', 'Area': 'no label', });
lyr_Colomos_shp_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});