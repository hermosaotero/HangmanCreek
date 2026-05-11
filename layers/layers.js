var wms_layers = [];


        var lyr_GoogleTerrain_0 = new ol.layer.Tile({
            'title': 'Google Terrain',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });
var format_CoeurdAleneReservation_1 = new ol.format.GeoJSON();
var features_CoeurdAleneReservation_1 = format_CoeurdAleneReservation_1.readFeatures(json_CoeurdAleneReservation_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CoeurdAleneReservation_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CoeurdAleneReservation_1.addFeatures(features_CoeurdAleneReservation_1);
var lyr_CoeurdAleneReservation_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CoeurdAleneReservation_1, 
                style: style_CoeurdAleneReservation_1,
                popuplayertitle: 'Coeur d\'Alene Reservation',
                interactive: true,
                title: '<img src="styles/legend/CoeurdAleneReservation_1.png" /> Coeur d\'Alene Reservation'
            });
var format_UpperHangmanCreekSubbasin_2 = new ol.format.GeoJSON();
var features_UpperHangmanCreekSubbasin_2 = format_UpperHangmanCreekSubbasin_2.readFeatures(json_UpperHangmanCreekSubbasin_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UpperHangmanCreekSubbasin_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UpperHangmanCreekSubbasin_2.addFeatures(features_UpperHangmanCreekSubbasin_2);
var lyr_UpperHangmanCreekSubbasin_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UpperHangmanCreekSubbasin_2, 
                style: style_UpperHangmanCreekSubbasin_2,
                popuplayertitle: 'Upper Hangman Creek Subbasin',
                interactive: true,
                title: '<img src="styles/legend/UpperHangmanCreekSubbasin_2.png" /> Upper Hangman Creek Subbasin'
            });
var format_HangmanCreekTotal_3 = new ol.format.GeoJSON();
var features_HangmanCreekTotal_3 = format_HangmanCreekTotal_3.readFeatures(json_HangmanCreekTotal_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HangmanCreekTotal_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HangmanCreekTotal_3.addFeatures(features_HangmanCreekTotal_3);
var lyr_HangmanCreekTotal_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HangmanCreekTotal_3, 
                style: style_HangmanCreekTotal_3,
                popuplayertitle: 'Hangman Creek Total',
                interactive: true,
                title: '<img src="styles/legend/HangmanCreekTotal_3.png" /> Hangman Creek Total'
            });
var format_WellnearHangmanCreekinSubbasin_4 = new ol.format.GeoJSON();
var features_WellnearHangmanCreekinSubbasin_4 = format_WellnearHangmanCreekinSubbasin_4.readFeatures(json_WellnearHangmanCreekinSubbasin_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WellnearHangmanCreekinSubbasin_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WellnearHangmanCreekinSubbasin_4.addFeatures(features_WellnearHangmanCreekinSubbasin_4);
var lyr_WellnearHangmanCreekinSubbasin_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WellnearHangmanCreekinSubbasin_4, 
                style: style_WellnearHangmanCreekinSubbasin_4,
                popuplayertitle: 'Well near Hangman Creek in Subbasin',
                interactive: true,
                title: '<img src="styles/legend/WellnearHangmanCreekinSubbasin_4.png" /> Well near Hangman Creek in Subbasin'
            });

lyr_GoogleTerrain_0.setVisible(true);lyr_CoeurdAleneReservation_1.setVisible(true);lyr_UpperHangmanCreekSubbasin_2.setVisible(true);lyr_HangmanCreekTotal_3.setVisible(true);lyr_WellnearHangmanCreekinSubbasin_4.setVisible(true);
var layersList = [lyr_GoogleTerrain_0,lyr_CoeurdAleneReservation_1,lyr_UpperHangmanCreekSubbasin_2,lyr_HangmanCreekTotal_3,lyr_WellnearHangmanCreekinSubbasin_4];
lyr_CoeurdAleneReservation_1.set('fieldAliases', {'fid': 'fid', 'OBJECTID_1': 'OBJECTID_1', 'BIA_RES_ID': 'BIA_RES_ID', 'DATSRC': 'DATSRC', 'LAND': 'LAND', 'NAME': 'NAME', 'FLAG': 'FLAG', 'LABEL': 'LABEL', 'STATE': 'STATE', 'RuleID': 'RuleID', 'SHAPE_STAr': 'SHAPE_STAr', 'SHAPE_STLe': 'SHAPE_STLe', 'Shape__Are': 'Shape__Are', 'Shape__Len': 'Shape__Len', });
lyr_UpperHangmanCreekSubbasin_2.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'tnmid': 'tnmid', 'metasourceid': 'metasourceid', 'sourcedatadesc': 'sourcedatadesc', 'sourceoriginator': 'sourceoriginator', 'sourcefeatureid': 'sourcefeatureid', 'loaddate': 'loaddate', 'referencegnis_ids': 'referencegnis_ids', 'areaacres': 'areaacres', 'areasqkm': 'areasqkm', 'states': 'states', 'huc10': 'huc10', 'name': 'name', 'hutype': 'hutype', 'humod': 'humod', 'shape_Length': 'shape_Length', 'shape_Area': 'shape_Area', 'hutype_description': 'hutype_description', });
lyr_HangmanCreekTotal_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'permanent_identifier': 'permanent_identifier', 'fdate': 'fdate', 'resolution': 'resolution', 'gnis_id': 'gnis_id', 'gnis_name': 'gnis_name', 'lengthkm': 'lengthkm', 'reachcode': 'reachcode', 'flowdir': 'flowdir', 'wbarea_permanent_identifier': 'wbarea_permanent_identifier', 'ftype': 'ftype', 'fcode': 'fcode', 'mainpath': 'mainpath', 'innetwork': 'innetwork', 'visibilityfilter': 'visibilityfilter', 'SHAPE_Length': 'SHAPE_Length', 'Enabled': 'Enabled', 'resolution_description': 'resolution_description', 'flowdir_description': 'flowdir_description', 'mainpath_description': 'mainpath_description', 'innetwork_description': 'innetwork_description', 'visibilityfilter_description': 'visibilityfilter_description', 'fcode_description': 'fcode_description', });
lyr_WellnearHangmanCreekinSubbasin_4.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'AppType': 'AppType', 'BasinNumber': 'BasinNumber', 'Block': 'Block', 'CasingDepth': 'CasingDepth', 'CasingDiameter': 'CasingDiameter', 'ConstructionDate': 'ConstructionDate', 'CountyName': 'CountyName', 'DataSource': 'DataSource', 'DiversionName': 'DiversionName', 'GovLotNum': 'GovLotNum', 'Lot': 'Lot', 'MetalTagNumber': 'MetalTagNumber', 'Owner': 'Owner', 'PermitID': 'PermitID', 'ProductionRate': 'ProductionRate', 'QQ': 'QQ', 'QQQ': 'QQQ', 'Quarter': 'Quarter', 'Range': 'Range', 'Section': 'Section', 'StaticWaterLevel': 'StaticWaterLevel', 'subdivision': 'subdivision', 'TotalDepth': 'TotalDepth', 'Township': 'Township', 'WellAddress': 'WellAddress', 'WellDocs': 'WellDocs', 'WellID': 'WellID', 'WellUse': 'WellUse', 'x': 'x', 'y': 'y', });
lyr_CoeurdAleneReservation_1.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID_1': 'Range', 'BIA_RES_ID': 'Range', 'DATSRC': 'Range', 'LAND': 'TextEdit', 'NAME': 'TextEdit', 'FLAG': 'TextEdit', 'LABEL': 'TextEdit', 'STATE': 'TextEdit', 'RuleID': 'Range', 'SHAPE_STAr': 'TextEdit', 'SHAPE_STLe': 'TextEdit', 'Shape__Are': 'TextEdit', 'Shape__Len': 'TextEdit', });
lyr_UpperHangmanCreekSubbasin_2.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'tnmid': 'TextEdit', 'metasourceid': 'TextEdit', 'sourcedatadesc': 'TextEdit', 'sourceoriginator': 'TextEdit', 'sourcefeatureid': 'TextEdit', 'loaddate': 'DateTime', 'referencegnis_ids': 'TextEdit', 'areaacres': 'TextEdit', 'areasqkm': 'TextEdit', 'states': 'TextEdit', 'huc10': 'TextEdit', 'name': 'TextEdit', 'hutype': 'TextEdit', 'humod': 'TextEdit', 'shape_Length': 'TextEdit', 'shape_Area': 'TextEdit', 'hutype_description': 'TextEdit', });
lyr_HangmanCreekTotal_3.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'permanent_identifier': 'TextEdit', 'fdate': 'DateTime', 'resolution': 'Range', 'gnis_id': 'TextEdit', 'gnis_name': 'TextEdit', 'lengthkm': 'TextEdit', 'reachcode': 'TextEdit', 'flowdir': 'Range', 'wbarea_permanent_identifier': 'TextEdit', 'ftype': 'Range', 'fcode': 'Range', 'mainpath': 'Range', 'innetwork': 'Range', 'visibilityfilter': 'Range', 'SHAPE_Length': 'TextEdit', 'Enabled': 'Range', 'resolution_description': 'TextEdit', 'flowdir_description': 'TextEdit', 'mainpath_description': 'TextEdit', 'innetwork_description': 'TextEdit', 'visibilityfilter_description': 'TextEdit', 'fcode_description': 'TextEdit', });
lyr_WellnearHangmanCreekinSubbasin_4.set('fieldImages', {'fid': '', 'OBJECTID': '', 'AppType': '', 'BasinNumber': '', 'Block': '', 'CasingDepth': '', 'CasingDiameter': '', 'ConstructionDate': '', 'CountyName': '', 'DataSource': '', 'DiversionName': '', 'GovLotNum': '', 'Lot': '', 'MetalTagNumber': '', 'Owner': '', 'PermitID': '', 'ProductionRate': '', 'QQ': '', 'QQQ': '', 'Quarter': '', 'Range': '', 'Section': '', 'StaticWaterLevel': '', 'subdivision': '', 'TotalDepth': '', 'Township': '', 'WellAddress': '', 'WellDocs': '', 'WellID': '', 'WellUse': '', 'x': '', 'y': '', });
lyr_CoeurdAleneReservation_1.set('fieldLabels', {'fid': 'no label', 'OBJECTID_1': 'no label', 'BIA_RES_ID': 'no label', 'DATSRC': 'no label', 'LAND': 'no label', 'NAME': 'no label', 'FLAG': 'no label', 'LABEL': 'no label', 'STATE': 'no label', 'RuleID': 'no label', 'SHAPE_STAr': 'no label', 'SHAPE_STLe': 'no label', 'Shape__Are': 'no label', 'Shape__Len': 'no label', });
lyr_UpperHangmanCreekSubbasin_2.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'tnmid': 'no label', 'metasourceid': 'no label', 'sourcedatadesc': 'no label', 'sourceoriginator': 'no label', 'sourcefeatureid': 'no label', 'loaddate': 'no label', 'referencegnis_ids': 'no label', 'areaacres': 'no label', 'areasqkm': 'no label', 'states': 'no label', 'huc10': 'no label', 'name': 'no label', 'hutype': 'no label', 'humod': 'no label', 'shape_Length': 'no label', 'shape_Area': 'no label', 'hutype_description': 'no label', });
lyr_HangmanCreekTotal_3.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'permanent_identifier': 'no label', 'fdate': 'no label', 'resolution': 'no label', 'gnis_id': 'no label', 'gnis_name': 'no label', 'lengthkm': 'no label', 'reachcode': 'no label', 'flowdir': 'no label', 'wbarea_permanent_identifier': 'no label', 'ftype': 'no label', 'fcode': 'no label', 'mainpath': 'no label', 'innetwork': 'no label', 'visibilityfilter': 'no label', 'SHAPE_Length': 'no label', 'Enabled': 'no label', 'resolution_description': 'no label', 'flowdir_description': 'no label', 'mainpath_description': 'no label', 'innetwork_description': 'no label', 'visibilityfilter_description': 'no label', 'fcode_description': 'no label', });
lyr_WellnearHangmanCreekinSubbasin_4.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'AppType': 'no label', 'BasinNumber': 'no label', 'Block': 'no label', 'CasingDepth': 'no label', 'CasingDiameter': 'no label', 'ConstructionDate': 'no label', 'CountyName': 'no label', 'DataSource': 'no label', 'DiversionName': 'no label', 'GovLotNum': 'no label', 'Lot': 'no label', 'MetalTagNumber': 'no label', 'Owner': 'no label', 'PermitID': 'no label', 'ProductionRate': 'no label', 'QQ': 'no label', 'QQQ': 'no label', 'Quarter': 'no label', 'Range': 'no label', 'Section': 'no label', 'StaticWaterLevel': 'no label', 'subdivision': 'no label', 'TotalDepth': 'no label', 'Township': 'no label', 'WellAddress': 'no label', 'WellDocs': 'no label', 'WellID': 'no label', 'WellUse': 'no label', 'x': 'no label', 'y': 'no label', });
lyr_WellnearHangmanCreekinSubbasin_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});