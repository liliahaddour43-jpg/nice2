var wms_layers = [];


        var lyr_OpenTopoMap_0 = new ol.layer.Tile({
            'title': 'OpenTopoMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">Kartendaten: © OpenStreetMap-Mitwirkende, SRTM | Kartendarstellung: © OpenTopoMap (CC-BY-SA)</a>',
                url: 'https://a.tile.opentopomap.org/{z}/{x}/{y}.png'
            })
        });
var format_Centrodes5mincarr_1 = new ol.format.GeoJSON();
var features_Centrodes5mincarr_1 = format_Centrodes5mincarr_1.readFeatures(json_Centrodes5mincarr_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Centrodes5mincarr_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Centrodes5mincarr_1.addFeatures(features_Centrodes5mincarr_1);
var lyr_Centrodes5mincarr_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Centrodes5mincarr_1, 
                style: style_Centrodes5mincarr_1,
                popuplayertitle: 'Centroïdes 5min carr',
                interactive: false,
                title: '<img src="styles/legend/Centrodes5mincarr_1.png" /> Centroïdes 5min carr'
            });

        var lyr_OpenStreetMap_2 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_ContourIRIS_3 = new ol.format.GeoJSON();
var features_ContourIRIS_3 = format_ContourIRIS_3.readFeatures(json_ContourIRIS_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ContourIRIS_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ContourIRIS_3.addFeatures(features_ContourIRIS_3);
var lyr_ContourIRIS_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ContourIRIS_3, 
                style: style_ContourIRIS_3,
                popuplayertitle: 'Contour-IRIS',
                interactive: true,
                title: '<img src="styles/legend/ContourIRIS_3.png" /> Contour-IRIS'
            });
var format_Isochrones15minespacevert_4 = new ol.format.GeoJSON();
var features_Isochrones15minespacevert_4 = format_Isochrones15minespacevert_4.readFeatures(json_Isochrones15minespacevert_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Isochrones15minespacevert_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Isochrones15minespacevert_4.addFeatures(features_Isochrones15minespacevert_4);
var lyr_Isochrones15minespacevert_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Isochrones15minespacevert_4, 
                style: style_Isochrones15minespacevert_4,
                popuplayertitle: 'Isochrones-15min-espace-vert',
                interactive: true,
                title: '<img src="styles/legend/Isochrones15minespacevert_4.png" /> Isochrones-15min-espace-vert'
            });
var format_Isochrones10minespacevert_5 = new ol.format.GeoJSON();
var features_Isochrones10minespacevert_5 = format_Isochrones10minespacevert_5.readFeatures(json_Isochrones10minespacevert_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Isochrones10minespacevert_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Isochrones10minespacevert_5.addFeatures(features_Isochrones10minespacevert_5);
var lyr_Isochrones10minespacevert_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Isochrones10minespacevert_5, 
                style: style_Isochrones10minespacevert_5,
                popuplayertitle: 'Isochrones-10min-espace-vert',
                interactive: true,
                title: '<img src="styles/legend/Isochrones10minespacevert_5.png" /> Isochrones-10min-espace-vert'
            });
var format_Isochrones5minespacevert_6 = new ol.format.GeoJSON();
var features_Isochrones5minespacevert_6 = format_Isochrones5minespacevert_6.readFeatures(json_Isochrones5minespacevert_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Isochrones5minespacevert_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Isochrones5minespacevert_6.addFeatures(features_Isochrones5minespacevert_6);
var lyr_Isochrones5minespacevert_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Isochrones5minespacevert_6, 
                style: style_Isochrones5minespacevert_6,
                popuplayertitle: 'Isochrones-5min-espace-vert',
                interactive: true,
                title: '<img src="styles/legend/Isochrones5minespacevert_6.png" /> Isochrones-5min-espace-vert'
            });
var format_LesespacesvertsParcetJardin_7 = new ol.format.GeoJSON();
var features_LesespacesvertsParcetJardin_7 = format_LesespacesvertsParcetJardin_7.readFeatures(json_LesespacesvertsParcetJardin_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LesespacesvertsParcetJardin_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LesespacesvertsParcetJardin_7.addFeatures(features_LesespacesvertsParcetJardin_7);
var lyr_LesespacesvertsParcetJardin_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LesespacesvertsParcetJardin_7, 
                style: style_LesespacesvertsParcetJardin_7,
                popuplayertitle: 'Les espaces verts -Parc et Jardin',
                interactive: true,
                title: '<img src="styles/legend/LesespacesvertsParcetJardin_7.png" /> Les espaces verts -Parc et Jardin'
            });

lyr_OpenTopoMap_0.setVisible(false);lyr_Centrodes5mincarr_1.setVisible(true);lyr_OpenStreetMap_2.setVisible(true);lyr_ContourIRIS_3.setVisible(true);lyr_Isochrones15minespacevert_4.setVisible(true);lyr_Isochrones10minespacevert_5.setVisible(true);lyr_Isochrones5minespacevert_6.setVisible(true);lyr_LesespacesvertsParcetJardin_7.setVisible(true);
var layersList = [lyr_OpenTopoMap_0,lyr_Centrodes5mincarr_1,lyr_OpenStreetMap_2,lyr_ContourIRIS_3,lyr_Isochrones15minespacevert_4,lyr_Isochrones10minespacevert_5,lyr_Isochrones5minespacevert_6,lyr_LesespacesvertsParcetJardin_7];
lyr_Centrodes5mincarr_1.set('fieldAliases', {'fid': 'fid', 'Idcar_200m': 'Idcar_200m', 'I_est_200': 'I_est_200', 'Idcar_1km': 'Idcar_1km', 'I_est_1km': 'I_est_1km', 'Idcar_nat': 'Idcar_nat', 'Groupe': 'Groupe', 'Ind': 'Ind', 'Men_1ind': 'Men_1ind', 'Men_5ind': 'Men_5ind', 'Men_prop': 'Men_prop', 'Men_fmp': 'Men_fmp', 'Ind_snv': 'Ind_snv', 'Men_surf': 'Men_surf', 'Men_coll': 'Men_coll', 'Men_mais': 'Men_mais', 'Log_av45': 'Log_av45', 'Log_45_70': 'Log_45_70', 'Log_70_90': 'Log_70_90', 'Log_ap90': 'Log_ap90', 'Log_inc': 'Log_inc', 'Log_soc': 'Log_soc', 'Ind_0_3': 'Ind_0_3', 'Ind_4_5': 'Ind_4_5', 'Ind_6_10': 'Ind_6_10', 'Ind_11_17': 'Ind_11_17', 'Ind_18_24': 'Ind_18_24', 'Ind_25_39': 'Ind_25_39', 'Ind_40_54': 'Ind_40_54', 'Ind_55_64': 'Ind_55_64', 'Ind_65_79': 'Ind_65_79', 'Ind_80p': 'Ind_80p', 'Ind_inc': 'Ind_inc', 'Men_pauv': 'Men_pauv', 'Men': 'Men', 'lcog_geo': 'lcog_geo', });
lyr_ContourIRIS_3.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'code_insee': 'code_insee', 'nom_commune': 'nom_commune', 'iris': 'iris', 'code_iris': 'code_iris', 'nom_iris': 'nom_iris', 'type_iris': 'type_iris', 'CODE_TXT': 'CODE_TXT', 'surf_tot': 'surf_tot', 'pop nice — Feuil2_Population en 2021 (princ)': 'pop nice — Feuil2_Population en 2021 (princ)', 'surf_km2': 'surf_km2', 'densité': 'densité', });
lyr_Isochrones15minespacevert_4.set('fieldAliases', {'fid': 'fid', 'NOM': 'NOM', 'NOM_ANCIEN': 'NOM_ANCIEN', 'TYPE': 'TYPE', 'SOUS_TYPE': 'SOUS_TYPE', 'IDENT': 'IDENT', 'NOM_CARTO': 'NOM_CARTO', 'surface_m2': 'surface_m2', 'CostValue': 'CostValue', 'X': 'X', 'Y': 'Y', });
lyr_Isochrones10minespacevert_5.set('fieldAliases', {'fid': 'fid', 'NOM': 'NOM', 'NOM_ANCIEN': 'NOM_ANCIEN', 'TYPE': 'TYPE', 'SOUS_TYPE': 'SOUS_TYPE', 'IDENT': 'IDENT', 'NOM_CARTO': 'NOM_CARTO', 'surface_m2': 'surface_m2', 'CostValue': 'CostValue', 'X': 'X', 'Y': 'Y', });
lyr_Isochrones5minespacevert_6.set('fieldAliases', {'fid': 'fid', 'NOM': 'NOM', 'NOM_ANCIEN': 'NOM_ANCIEN', 'TYPE': 'TYPE', 'SOUS_TYPE': 'SOUS_TYPE', 'IDENT': 'IDENT', 'NOM_CARTO': 'NOM_CARTO', 'surface_m2': 'surface_m2', 'CostValue': 'CostValue', 'X': 'X', 'Y': 'Y', });
lyr_LesespacesvertsParcetJardin_7.set('fieldAliases', {'NOM': 'NOM', 'NOM_ANCIEN': 'NOM_ANCIEN', 'TYPE': 'TYPE', 'SOUS_TYPE': 'SOUS_TYPE', 'IDENT': 'IDENT', 'NOM_CARTO': 'NOM_CARTO', 'surface_m2': 'surface_m2', });
lyr_Centrodes5mincarr_1.set('fieldImages', {'fid': 'TextEdit', 'Idcar_200m': 'TextEdit', 'I_est_200': 'Range', 'Idcar_1km': 'TextEdit', 'I_est_1km': 'Range', 'Idcar_nat': 'TextEdit', 'Groupe': 'Range', 'Ind': 'TextEdit', 'Men_1ind': 'TextEdit', 'Men_5ind': 'TextEdit', 'Men_prop': 'TextEdit', 'Men_fmp': 'TextEdit', 'Ind_snv': 'TextEdit', 'Men_surf': 'TextEdit', 'Men_coll': 'TextEdit', 'Men_mais': 'TextEdit', 'Log_av45': 'TextEdit', 'Log_45_70': 'TextEdit', 'Log_70_90': 'TextEdit', 'Log_ap90': 'TextEdit', 'Log_inc': 'TextEdit', 'Log_soc': 'TextEdit', 'Ind_0_3': 'TextEdit', 'Ind_4_5': 'TextEdit', 'Ind_6_10': 'TextEdit', 'Ind_11_17': 'TextEdit', 'Ind_18_24': 'TextEdit', 'Ind_25_39': 'TextEdit', 'Ind_40_54': 'TextEdit', 'Ind_55_64': 'TextEdit', 'Ind_65_79': 'TextEdit', 'Ind_80p': 'TextEdit', 'Ind_inc': 'TextEdit', 'Men_pauv': 'TextEdit', 'Men': 'TextEdit', 'lcog_geo': 'TextEdit', });
lyr_ContourIRIS_3.set('fieldImages', {'fid': 'TextEdit', 'cleabs': 'TextEdit', 'code_insee': 'TextEdit', 'nom_commune': 'TextEdit', 'iris': 'TextEdit', 'code_iris': 'TextEdit', 'nom_iris': 'TextEdit', 'type_iris': 'TextEdit', 'CODE_TXT': 'TextEdit', 'surf_tot': 'TextEdit', 'pop nice — Feuil2_Population en 2021 (princ)': 'TextEdit', 'surf_km2': 'TextEdit', 'densité': 'TextEdit', });
lyr_Isochrones15minespacevert_4.set('fieldImages', {'fid': 'TextEdit', 'NOM': 'TextEdit', 'NOM_ANCIEN': 'TextEdit', 'TYPE': 'TextEdit', 'SOUS_TYPE': 'TextEdit', 'IDENT': 'TextEdit', 'NOM_CARTO': 'TextEdit', 'surface_m2': 'TextEdit', 'CostValue': 'Range', 'X': 'TextEdit', 'Y': 'TextEdit', });
lyr_Isochrones10minespacevert_5.set('fieldImages', {'fid': 'TextEdit', 'NOM': 'TextEdit', 'NOM_ANCIEN': 'TextEdit', 'TYPE': 'TextEdit', 'SOUS_TYPE': 'TextEdit', 'IDENT': 'TextEdit', 'NOM_CARTO': 'TextEdit', 'surface_m2': 'TextEdit', 'CostValue': 'Range', 'X': 'TextEdit', 'Y': 'TextEdit', });
lyr_Isochrones5minespacevert_6.set('fieldImages', {'fid': 'TextEdit', 'NOM': 'TextEdit', 'NOM_ANCIEN': 'TextEdit', 'TYPE': 'TextEdit', 'SOUS_TYPE': 'TextEdit', 'IDENT': 'TextEdit', 'NOM_CARTO': 'TextEdit', 'surface_m2': 'TextEdit', 'CostValue': 'Range', 'X': 'TextEdit', 'Y': 'TextEdit', });
lyr_LesespacesvertsParcetJardin_7.set('fieldImages', {'NOM': 'TextEdit', 'NOM_ANCIEN': 'TextEdit', 'TYPE': 'TextEdit', 'SOUS_TYPE': 'TextEdit', 'IDENT': 'TextEdit', 'NOM_CARTO': 'TextEdit', 'surface_m2': 'TextEdit', });
lyr_Centrodes5mincarr_1.set('fieldLabels', {'fid': 'no label', 'Idcar_200m': 'no label', 'I_est_200': 'no label', 'Idcar_1km': 'no label', 'I_est_1km': 'no label', 'Idcar_nat': 'no label', 'Groupe': 'no label', 'Ind': 'no label', 'Men_1ind': 'no label', 'Men_5ind': 'no label', 'Men_prop': 'no label', 'Men_fmp': 'no label', 'Ind_snv': 'no label', 'Men_surf': 'no label', 'Men_coll': 'no label', 'Men_mais': 'no label', 'Log_av45': 'no label', 'Log_45_70': 'no label', 'Log_70_90': 'no label', 'Log_ap90': 'no label', 'Log_inc': 'no label', 'Log_soc': 'no label', 'Ind_0_3': 'no label', 'Ind_4_5': 'no label', 'Ind_6_10': 'no label', 'Ind_11_17': 'no label', 'Ind_18_24': 'no label', 'Ind_25_39': 'no label', 'Ind_40_54': 'no label', 'Ind_55_64': 'no label', 'Ind_65_79': 'no label', 'Ind_80p': 'no label', 'Ind_inc': 'no label', 'Men_pauv': 'no label', 'Men': 'no label', 'lcog_geo': 'no label', });
lyr_ContourIRIS_3.set('fieldLabels', {'fid': 'hidden field', 'cleabs': 'hidden field', 'code_insee': 'hidden field', 'nom_commune': 'hidden field', 'iris': 'header label - always visible', 'code_iris': 'hidden field', 'nom_iris': 'inline label - visible with data', 'type_iris': 'hidden field', 'CODE_TXT': 'hidden field', 'surf_tot': 'hidden field', 'pop nice — Feuil2_Population en 2021 (princ)': 'inline label - visible with data', 'surf_km2': 'hidden field', 'densité': 'hidden field', });
lyr_Isochrones15minespacevert_4.set('fieldLabels', {'fid': 'hidden field', 'NOM': 'inline label - visible with data', 'NOM_ANCIEN': 'hidden field', 'TYPE': 'inline label - visible with data', 'SOUS_TYPE': 'hidden field', 'IDENT': 'hidden field', 'NOM_CARTO': 'hidden field', 'surface_m2': 'inline label - always visible', 'CostValue': 'hidden field', 'X': 'hidden field', 'Y': 'hidden field', });
lyr_Isochrones10minespacevert_5.set('fieldLabels', {'fid': 'hidden field', 'NOM': 'inline label - visible with data', 'NOM_ANCIEN': 'hidden field', 'TYPE': 'inline label - visible with data', 'SOUS_TYPE': 'hidden field', 'IDENT': 'hidden field', 'NOM_CARTO': 'hidden field', 'surface_m2': 'header label - always visible', 'CostValue': 'hidden field', 'X': 'hidden field', 'Y': 'hidden field', });
lyr_Isochrones5minespacevert_6.set('fieldLabels', {'fid': 'hidden field', 'NOM': 'inline label - visible with data', 'NOM_ANCIEN': 'hidden field', 'TYPE': 'inline label - visible with data', 'SOUS_TYPE': 'hidden field', 'IDENT': 'hidden field', 'NOM_CARTO': 'hidden field', 'surface_m2': 'inline label - always visible', 'CostValue': 'hidden field', 'X': 'hidden field', 'Y': 'hidden field', });
lyr_LesespacesvertsParcetJardin_7.set('fieldLabels', {'NOM': 'inline label - visible with data', 'NOM_ANCIEN': 'hidden field', 'TYPE': 'inline label - visible with data', 'SOUS_TYPE': 'hidden field', 'IDENT': 'hidden field', 'NOM_CARTO': 'hidden field', 'surface_m2': 'inline label - always visible', });
lyr_LesespacesvertsParcetJardin_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});