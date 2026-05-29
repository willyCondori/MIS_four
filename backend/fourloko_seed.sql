-- ============================================================
--  PHUSION PROJECTS / FOUR LOKO  –  BASE DE DATOS SIMULADA
--  Periodo de ventas: 2021-2025  |  +40 paises destino
-- ============================================================

-- ============================================================
-- 1. PAISES DESTINO (43 paises)
-- ============================================================
INSERT INTO paises_destino (codigo_iso2, codigo_iso3, nombre, nombre_en, region, moneda_codigo, moneda_nombre, idioma_oficial, zona_horaria, acuerdo_comercial, activo) VALUES
('US','USA','Estados Unidos','United States','America del Norte','USD','Dolar estadounidense','Ingles','America/New_York','USMCA',TRUE),
('MX','MEX','Mexico','Mexico','America del Norte','MXN','Peso mexicano','Espanol','America/Mexico_City','USMCA',TRUE),
('CA','CAN','Canada','Canada','America del Norte','CAD','Dolar canadiense','Ingles/Frances','America/Toronto','USMCA',TRUE),
('GT','GTM','Guatemala','Guatemala','America Central','GTQ','Quetzal guatemalteco','Espanol','America/Guatemala','CAFTA-DR',TRUE),
('SV','SLV','El Salvador','El Salvador','America Central','USD','Dolar estadounidense','Espanol','America/El_Salvador','CAFTA-DR',TRUE),
('HN','HND','Honduras','Honduras','America Central','HNL','Lempira hondureno','Espanol','America/Tegucigalpa','CAFTA-DR',TRUE),
('NI','NIC','Nicaragua','Nicaragua','America Central','NIO','Cordoba nicaragüense','Espanol','America/Managua','CAFTA-DR',TRUE),
('CR','CRI','Costa Rica','Costa Rica','America Central','CRC','Colon costarricense','Espanol','America/Costa_Rica','CAFTA-DR',TRUE),
('PA','PAN','Panama','Panama','America Central','PAB','Balboa panameno','Espanol','America/Panama','TLC-EEUU',TRUE),
('CO','COL','Colombia','Colombia','America del Sur','COP','Peso colombiano','Espanol','America/Bogota','TLC-EEUU',TRUE),
('VE','VEN','Venezuela','Venezuela','America del Sur','VES','Bolivar soberano','Espanol','America/Caracas',NULL,TRUE),
('EC','ECU','Ecuador','Ecuador','America del Sur','USD','Dolar estadounidense','Espanol','America/Guayaquil',NULL,TRUE),
('PE','PER','Peru','Peru','America del Sur','PEN','Sol peruano','Espanol','America/Lima','TLC-EEUU',TRUE),
('BO','BOL','Bolivia','Bolivia','America del Sur','BOB','Boliviano','Espanol','America/La_Paz',NULL,TRUE),
('CL','CHL','Chile','Chile','America del Sur','CLP','Peso chileno','Espanol','America/Santiago','TLC-EEUU',TRUE),
('AR','ARG','Argentina','Argentina','America del Sur','ARS','Peso argentino','Espanol','America/Argentina/Buenos_Aires','MERCOSUR',TRUE),
('UY','URY','Uruguay','Uruguay','America del Sur','UYU','Peso uruguayo','Espanol','America/Montevideo','MERCOSUR',TRUE),
('PY','PRY','Paraguay','Paraguay','America del Sur','PYG','Guarani paraguayo','Espanol','America/Asuncion','MERCOSUR',TRUE),
('BR','BRA','Brasil','Brazil','America del Sur','BRL','Real brasileno','Portugues','America/Sao_Paulo','MERCOSUR',TRUE),
('DO','DOM','Republica Dominicana','Dominican Republic','Caribe','DOP','Peso dominicano','Espanol','America/Santo_Domingo','CAFTA-DR',TRUE),
('PR','PRI','Puerto Rico','Puerto Rico','Caribe','USD','Dolar estadounidense','Espanol/Ingles','America/Puerto_Rico',NULL,TRUE),
('CU','CUB','Cuba','Cuba','Caribe','CUP','Peso cubano','Espanol','America/Havana',NULL,FALSE),
('JM','JAM','Jamaica','Jamaica','Caribe','JMD','Dolar jamaicano','Ingles','America/Jamaica',NULL,TRUE),
('TT','TTO','Trinidad y Tobago','Trinidad and Tobago','Caribe','TTD','Dolar de Trinidad','Ingles','America/Port_of_Spain',NULL,TRUE),
('GB','GBR','Reino Unido','United Kingdom','Europa','GBP','Libra esterlina','Ingles','Europe/London',NULL,TRUE),
('DE','DEU','Alemania','Germany','Europa','EUR','Euro','Aleman','Europe/Berlin','UE',TRUE),
('FR','FRA','Francia','France','Europa','EUR','Euro','Frances','Europe/Paris','UE',TRUE),
('ES','ESP','Espana','Spain','Europa','EUR','Euro','Espanol','Europe/Madrid','UE',TRUE),
('IT','ITA','Italia','Italy','Europa','EUR','Euro','Italiano','Europe/Rome','UE',TRUE),
('NL','NLD','Paises Bajos','Netherlands','Europa','EUR','Euro','Neerlandes','Europe/Amsterdam','UE',TRUE),
('AU','AUS','Australia','Australia','Oceania','AUD','Dolar australiano','Ingles','Australia/Sydney',NULL,TRUE),
('NZ','NZL','Nueva Zelanda','New Zealand','Oceania','NZD','Dolar neozelandes','Ingles','Pacific/Auckland',NULL,TRUE),
('JP','JPN','Japon','Japan','Asia','JPY','Yen japones','Japones','Asia/Tokyo',NULL,TRUE),
('KR','KOR','Corea del Sur','South Korea','Asia','KRW','Won surcoreano','Coreano','Asia/Seoul',NULL,TRUE),
('CN','CHN','China','China','Asia','CNY','Yuan chino','Chino mandarin','Asia/Shanghai',NULL,TRUE),
('SG','SGP','Singapur','Singapore','Asia','SGD','Dolar de Singapur','Ingles/Malayo','Asia/Singapore',NULL,TRUE),
('AE','ARE','Emiratos Arabes Unidos','United Arab Emirates','Medio Oriente','AED','Dirham emirati','Arabe','Asia/Dubai',NULL,TRUE),
('ZA','ZAF','Sudafrica','South Africa','Africa','ZAR','Rand sudafricano','Ingles/Zulu','Africa/Johannesburg',NULL,TRUE),
('NG','NGA','Nigeria','Nigeria','Africa','NGN','Naira nigeriana','Ingles','Africa/Lagos',NULL,TRUE),
('KE','KEN','Kenia','Kenya','Africa','KES','Chelin keniano','Ingles/Swahili','Africa/Nairobi',NULL,TRUE),
('PH','PHL','Filipinas','Philippines','Asia','PHP','Peso filipino','Filipino/Ingles','Asia/Manila',NULL,TRUE),
('TH','THA','Tailandia','Thailand','Asia','THB','Baht tailandes','Tailandes','Asia/Bangkok',NULL,TRUE),
('IL','ISR','Israel','Israel','Medio Oriente','ILS','Sequel israeli','Hebreo','Asia/Jerusalem',NULL,TRUE);

-- ============================================================
-- 2. EMPRESAS EXPORTADORAS (las entidades productoras de Four Loko)
-- ============================================================
INSERT INTO empresas_exportadoras (uuid, razon_social, ruc_nit, pais_origen, direccion, telefono, email, representante, cert_iso9001, cert_bpm, cert_haccp, cert_otros, activo, fecha_creacion, fecha_actualizacion) VALUES
('A1B2C3D4E5F6A1B2C3D4E5F6A1B2C3D4','Phusion Projects LLC','36-4815920','US','875 N Michigan Ave, Suite 3100, Chicago, IL 60611','+1-312-664-1234','exports@phusionprojects.com','Jaisen Freeman',TRUE,TRUE,TRUE,'TTB Approved, FDA Registered',TRUE,'2010-01-15 08:00:00','2024-06-01 10:00:00'),
('B2C3D4E5F6A1B2C3D4E5F6A1B2C3D4E5','Four Loko Brewing Co. LLC','82-1234567','US','2800 Paysphere Circle, Chicago, IL 60674','+1-312-555-0101','brewing@fourloko.com','Jeff Wright',TRUE,TRUE,TRUE,'TTB Approved, USDA Certified',TRUE,'2012-03-20 09:00:00','2024-06-01 10:00:00'),
('C3D4E5F6A1B2C3D4E5F6A1B2C3D4E5F6','Phusion Spirits LLC','47-9876543','US','1200 W 35th St, Chicago, IL 60609','+1-312-555-0202','spirits@phusionprojects.com','Morgan Chase',TRUE,TRUE,FALSE,'TTB Approved',TRUE,'2015-07-01 09:00:00','2024-06-01 10:00:00'),
('D4E5F6A1B2C3D4E5F6A1B2C3D4E5F6A1','Colt 45 Distribution LLC','59-3214567','US','5000 S Wabash Ave, Chicago, IL 60615','+1-312-555-0303','colt45@phusionprojects.com','Alex Rivera',FALSE,TRUE,TRUE,'TTB Approved',TRUE,'2018-02-10 09:00:00','2024-06-01 10:00:00');

-- ============================================================
-- 3. PRODUCTOS (Four Loko lineas + presentaciones 355ml y 695ml)
-- ============================================================
INSERT INTO productos (codigo_interno, nombre, descripcion, categoria, subcategoria, unidad_medida, peso_unitario_kg, volumen_unitario_m3, requiere_cert_origen, requiere_cert_sanitario, es_producto_controlado, temperatura_conservacion, vida_util_dias, activo, fecha_creacion, empresa_id, codigo_hs, precio) VALUES
-- Four Loko Original 355ml
('FL-ORG-355','Four Loko Original 355ml','Bebida alcoholica energizada sabor original, 12% ABV, lata 355ml','Bebidas Alcoholicas','Bebidas Energizadas con Alcohol','LATA',0.380,0.000410,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2010-06-01 00:00:00',1,'2202.10.00',2.50),
-- Four Loko Original 695ml
('FL-ORG-695','Four Loko Original 695ml','Bebida alcoholica energizada sabor original, 12% ABV, lata 695ml','Bebidas Alcoholicas','Bebidas Energizadas con Alcohol','LATA',0.720,0.000780,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2010-06-01 00:00:00',1,'2202.10.00',3.80),
-- Four Loko Watermelon
('FL-WAT-355','Four Loko Watermelon 355ml','Bebida alcoholica sabor sandia, 12% ABV, lata 355ml','Bebidas Alcoholicas','Bebidas Saborizadas con Alcohol','LATA',0.380,0.000410,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2013-03-15 00:00:00',1,'2202.10.00',2.50),
('FL-WAT-695','Four Loko Watermelon 695ml','Bebida alcoholica sabor sandia, 12% ABV, lata 695ml','Bebidas Alcoholicas','Bebidas Saborizadas con Alcohol','LATA',0.720,0.000780,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2013-03-15 00:00:00',1,'2202.10.00',3.80),
-- Four Loko Fruit Punch
('FL-FPU-355','Four Loko Fruit Punch 355ml','Bebida alcoholica sabor ponche de frutas, 12% ABV, 355ml','Bebidas Alcoholicas','Bebidas Saborizadas con Alcohol','LATA',0.380,0.000410,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2013-05-01 00:00:00',1,'2202.10.00',2.50),
('FL-FPU-695','Four Loko Fruit Punch 695ml','Bebida alcoholica sabor ponche de frutas, 12% ABV, 695ml','Bebidas Alcoholicas','Bebidas Saborizadas con Alcohol','LATA',0.720,0.000780,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2013-05-01 00:00:00',1,'2202.10.00',3.80),
-- Four Loko Blue Razz
('FL-BLU-355','Four Loko Blue Razz 355ml','Bebida alcoholica sabor frambuesa azul, 12% ABV, 355ml','Bebidas Alcoholicas','Bebidas Saborizadas con Alcohol','LATA',0.380,0.000410,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2014-01-10 00:00:00',2,'2202.10.00',2.50),
('FL-BLU-695','Four Loko Blue Razz 695ml','Bebida alcoholica sabor frambuesa azul, 12% ABV, 695ml','Bebidas Alcoholicas','Bebidas Saborizadas con Alcohol','LATA',0.720,0.000780,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2014-01-10 00:00:00',2,'2202.10.00',3.80),
-- Four Loko Peach
('FL-PCH-355','Four Loko Peach 355ml','Bebida alcoholica sabor melocoton, 12% ABV, 355ml','Bebidas Alcoholicas','Bebidas Saborizadas con Alcohol','LATA',0.380,0.000410,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2014-06-01 00:00:00',2,'2202.10.00',2.50),
('FL-PCH-695','Four Loko Peach 695ml','Bebida alcoholica sabor melocoton, 12% ABV, 695ml','Bebidas Alcoholicas','Bebidas Saborizadas con Alcohol','LATA',0.720,0.000780,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2014-06-01 00:00:00',2,'2202.10.00',3.80),
-- Four Loko Mango
('FL-MNG-355','Four Loko Mango 355ml','Bebida alcoholica sabor mango, 12% ABV, 355ml','Bebidas Alcoholicas','Bebidas Saborizadas con Alcohol','LATA',0.380,0.000410,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2015-02-01 00:00:00',2,'2202.10.00',2.50),
('FL-MNG-695','Four Loko Mango 695ml','Bebida alcoholica sabor mango, 12% ABV, 695ml','Bebidas Alcoholicas','Bebidas Saborizadas con Alcohol','LATA',0.720,0.000780,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2015-02-01 00:00:00',2,'2202.10.00',3.80),
-- Four Loko Gold (alta graduacion)
('FL-GLD-355','Four Loko Gold 355ml','Bebida alcoholica premium alta graduacion, 14% ABV, 355ml','Bebidas Alcoholicas','Bebidas Premix Alta Graduacion','LATA',0.380,0.000410,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2016-08-01 00:00:00',1,'2206.00.00',3.00),
('FL-GLD-695','Four Loko Gold 695ml','Bebida alcoholica premium alta graduacion, 14% ABV, 695ml','Bebidas Alcoholicas','Bebidas Premix Alta Graduacion','LATA',0.720,0.000780,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2016-08-01 00:00:00',1,'2206.00.00',4.50),
-- Four Loko Sour Apple
('FL-SAP-355','Four Loko Sour Apple 355ml','Bebida alcoholica sabor manzana acida, 12% ABV, 355ml','Bebidas Alcoholicas','Bebidas Saborizadas con Alcohol','LATA',0.380,0.000410,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2017-04-01 00:00:00',3,'2202.10.00',2.50),
('FL-SAP-695','Four Loko Sour Apple 695ml','Bebida alcoholica sabor manzana acida, 12% ABV, 695ml','Bebidas Alcoholicas','Bebidas Saborizadas con Alcohol','LATA',0.720,0.000780,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2017-04-01 00:00:00',3,'2202.10.00',3.80),
-- Four Loko Strawberry Lemonade
('FL-STL-355','Four Loko Strawberry Lemonade 355ml','Bebida alcoholica sabor limonada de fresa, 12% ABV, 355ml','Bebidas Alcoholicas','Bebidas Saborizadas con Alcohol','LATA',0.380,0.000410,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2018-03-01 00:00:00',3,'2202.10.00',2.50),
('FL-STL-695','Four Loko Strawberry Lemonade 695ml','Bebida alcoholica sabor limonada de fresa, 12% ABV, 695ml','Bebidas Alcoholicas','Bebidas Saborizadas con Alcohol','LATA',0.720,0.000780,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2018-03-01 00:00:00',3,'2202.10.00',3.80),
-- Four Loko Pineapple
('FL-PIN-355','Four Loko Pineapple 355ml','Bebida alcoholica sabor pina, 12% ABV, 355ml','Bebidas Alcoholicas','Bebidas Saborizadas con Alcohol','LATA',0.380,0.000410,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2019-01-15 00:00:00',4,'2202.10.00',2.50),
('FL-PIN-695','Four Loko Pineapple 695ml','Bebida alcoholica sabor pina, 12% ABV, 695ml','Bebidas Alcoholicas','Bebidas Saborizadas con Alcohol','LATA',0.720,0.000780,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2019-01-15 00:00:00',4,'2202.10.00',3.80),
-- Four Loko Hard Seltzer
('FL-HSL-355','Four Loko Hard Seltzer Lime 355ml','Bebida alcoholica hard seltzer sabor lima, 5% ABV, 355ml','Bebidas Alcoholicas','Hard Seltzer','LATA',0.375,0.000400,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2020-06-01 00:00:00',4,'2202.91.00',2.20),
('FL-HSL-695','Four Loko Hard Seltzer Lime 695ml','Bebida alcoholica hard seltzer sabor lima, 5% ABV, 695ml','Bebidas Alcoholicas','Hard Seltzer','LATA',0.710,0.000760,TRUE,TRUE,TRUE,'Ambiente 5-25°C',365,TRUE,'2020-06-01 00:00:00',4,'2202.91.00',3.50);

-- ============================================================
-- 4. DISTRIBUIDORES (un distribuidor clave por pais/region)
-- ============================================================
INSERT INTO distribuidores (uuid, razon_social, nombre_comercial, ciudad, direccion, contacto_nombre, contacto_email, contacto_telefono, canal, capacidad_almacenamiento_m3, api_usuario, api_hash_pwd, activo, fecha_registro, ultima_sincronizacion, pais_id) VALUES
-- USA
('D001000000000000000000000000000001','National Beverage Distributors Inc.','NBD USA','Chicago','1500 W Lake Shore Dr, Chicago IL 60610','Tom Henderson','tom.henderson@nbd-usa.com','+1-312-555-1001','Mayorista',5000.00,'nbd_usa_api','$2b$12$hash001',TRUE,'2015-01-10 08:00:00','2025-04-30 06:00:00',1),
-- Mexico
('D002000000000000000000000000000002','Distribuidora Bebidas del Norte SA de CV','BebNorte MX','Monterrey','Av. Constitucion 4500, Col. Centro, Monterrey NL','Carlos Mendez','c.mendez@bebnorte.com.mx','+52-81-8000-2001','Mayorista',2000.00,'bebnorte_mx','$2b$12$hash002',TRUE,'2016-03-15 09:00:00','2025-04-30 06:00:00',2),
-- Canada
('D003000000000000000000000000000003','Great Lakes Imports Ltd.','GLI Canada','Toronto','200 Bay St, Suite 900, Toronto ON M5J 2J2','Sarah Collins','s.collins@gl-imports.ca','+1-416-555-3003','Mayorista',1800.00,'gli_canada','$2b$12$hash003',TRUE,'2016-06-01 09:00:00','2025-04-30 06:00:00',3),
-- Guatemala
('D004000000000000000000000000000004','Distribuidora Centroamerica Express SA','CentroEx GT','Ciudad de Guatemala','6a Avenida 12-42 Zona 9, Guatemala City','Jose Ramirez','j.ramirez@centroex.com.gt','+502-2333-4004','Mayorista',600.00,'centroex_gt','$2b$12$hash004',TRUE,'2017-02-20 09:00:00','2025-04-30 06:00:00',4),
-- El Salvador
('D005000000000000000000000000000005','Importaciones El Salvador SRL','ImpSalva','San Salvador','Blvd. del Hipodromo 601, Col. San Benito, San Salvador','Maria Lopez','m.lopez@impsalva.com.sv','+503-2260-5005','Mayorista',400.00,'impsalva_sv','$2b$12$hash005',TRUE,'2017-04-10 09:00:00','2025-04-30 06:00:00',5),
-- Honduras
('D006000000000000000000000000000006','Bebidas y Licores Honduras SA','BevHon','Tegucigalpa','Col. Palmira, Blvd. Juan Pablo II, Tegucigalpa','Andres Cruz','a.cruz@bevhon.hn','+504-2235-6006','Mayorista',450.00,'bevhon_hn','$2b$12$hash006',TRUE,'2017-05-01 09:00:00','2025-04-30 06:00:00',6),
-- Costa Rica
('D007000000000000000000000000000007','Importadora Pacifico CR SA','PacificoImport CR','San Jose','Paseo Colon 8848, San Jose','Lucia Vargas','l.vargas@pacificoimport.cr','+506-2290-7007','Mayorista',500.00,'pacificoimport_cr','$2b$12$hash007',TRUE,'2017-07-15 09:00:00','2025-04-30 06:00:00',8),
-- Panama
('D008000000000000000000000000000008','Licores y Bebidas Panama SA','LicBev Panama','Ciudad de Panama','Calle 50 y Aquilino de La Guardia, Marbella, Panama','Roberto Fong','r.fong@licbevpanama.com','+507-300-8008','Mayorista',550.00,'licbev_pa','$2b$12$hash008',TRUE,'2017-09-01 09:00:00','2025-04-30 06:00:00',9),
-- Colombia
('D009000000000000000000000000000009','Bebidas Premium Colombia SAS','BevPrem CO','Bogota','Carrera 7 No. 71-21, Torre B Piso 12, Bogota','Valentina Torres','v.torres@bevpremco.com.co','+57-1-7500-9009','Mayorista',900.00,'bevprem_co','$2b$12$hash009',TRUE,'2017-11-10 09:00:00','2025-04-30 06:00:00',10),
-- Ecuador
('D010000000000000000000000000000010','Distribuidora Ecuador Drinks CIA Ltda','EcuaDrinks','Guayaquil','Av. Francisco de Orellana 234, Guayaquil','Patricio Munoz','p.munoz@ecuadrinks.ec','+593-4-260-1010','Mayorista',500.00,'ecuadrinks_ec','$2b$12$hash010',TRUE,'2018-01-15 09:00:00','2025-04-30 06:00:00',12),
-- Peru
('D011000000000000000000000000000011','Importadora Andina Peru SAC','AndInaPE','Lima','Av. Javier Prado Este 3300, San Borja, Lima','Carla Rios','c.rios@andinabebs.com.pe','+51-1-610-1111','Mayorista',700.00,'andina_pe','$2b$12$hash011',TRUE,'2018-02-01 09:00:00','2025-04-30 06:00:00',13),
-- Bolivia
('D012000000000000000000000000000012','Distribuidora Altiplano SRL','AltiplanoBev','Santa Cruz de la Sierra','Av. Banzer KM 8, Parque Industrial, Santa Cruz','Diego Flores','d.flores@altiplano.bo','+591-3-355-1212','Mayorista',400.00,'altiplano_bo','$2b$12$hash012',TRUE,'2018-04-10 09:00:00','2025-04-30 06:00:00',14),
-- Chile
('D013000000000000000000000000000013','Importadora Sur Bebidas Ltda','SurBev Chile','Santiago','Av. Providencia 1760, Piso 8, Santiago','Fernanda Castillo','f.castillo@surbebs.cl','+56-2-2400-1313','Mayorista',800.00,'surbev_cl','$2b$12$hash013',TRUE,'2018-05-15 09:00:00','2025-04-30 06:00:00',15),
-- Argentina
('D014000000000000000000000000000014','Bebidas del Rio de la Plata SA','RioPlataBebs AR','Buenos Aires','Av. del Libertador 6250, Buenos Aires','Santiago Romero','s.romero@rioplatarbebs.com.ar','+54-11-5800-1414','Mayorista',1000.00,'rioplatarbebs_ar','$2b$12$hash014',TRUE,'2018-07-01 09:00:00','2025-04-30 06:00:00',16),
-- Brasil
('D015000000000000000000000000000015','Four Drinks Importadora Ltda','4Drinks BR','São Paulo','Av. Paulista 1374, Cj. 910, São Paulo SP','Andre Silva','a.silva@4drinks.com.br','+55-11-3800-1515','Mayorista',1200.00,'fourdrinks_br','$2b$12$hash015',TRUE,'2018-08-01 09:00:00','2025-04-30 06:00:00',19),
-- Republica Dominicana
('D016000000000000000000000000000016','Caribbean Spirits Import SRL','CaribbImport DO','Santo Domingo','Av. Winston Churchill 1099, Santo Domingo','Rafael Sanchez','r.sanchez@caribbimport.com.do','+1-809-555-1616','Mayorista',350.00,'caribbimport_do','$2b$12$hash016',TRUE,'2018-10-01 09:00:00','2025-04-30 06:00:00',20),
-- Puerto Rico
('D017000000000000000000000000000017','Island Beverage Group LLC','IslandBev PR','San Juan','400 Calle de la Fortaleza, Old San Juan, PR 00901','Isabella Ortiz','i.ortiz@islandbev.pr','+1-787-555-1717','Mayorista',300.00,'islandbev_pr','$2b$12$hash017',TRUE,'2019-01-10 09:00:00','2025-04-30 06:00:00',21),
-- Reino Unido
('D018000000000000000000000000000018','UK Alcopop Imports Ltd','UKAlcoPop','London','25 Old Broad Street, London EC2N 1HQ','James Walker','j.walker@ukalcoimports.co.uk','+44-20-7000-1818','Mayorista',800.00,'ukalco_gb','$2b$12$hash018',TRUE,'2019-03-15 09:00:00','2025-04-30 06:00:00',25),
-- Alemania
('D019000000000000000000000000000019','Euro Beverages GmbH','EuroBev DE','Berlin','Kurfürstendamm 194, 10707 Berlin','Klaus Müller','k.muller@eurobev.de','+49-30-5000-1919','Mayorista',900.00,'eurobev_de','$2b$12$hash019',TRUE,'2019-05-01 09:00:00','2025-04-30 06:00:00',26),
-- Espana
('D020000000000000000000000000000020','Bebidas Innovacion SL','BevInnov ES','Madrid','Calle Goya 29, 5ª planta, 28001 Madrid','Alejandro Garcia','a.garcia@bevinnov.es','+34-91-700-2020','Mayorista',750.00,'bevinnov_es','$2b$12$hash020',TRUE,'2019-06-15 09:00:00','2025-04-30 06:00:00',28),
-- Australia
('D021000000000000000000000000000021','Pacific Rim Beverages Pty Ltd','PacRimBev AU','Sydney','Level 15, 1 Market St, Sydney NSW 2000','Emma Johnson','e.johnson@pacrimbebs.com.au','+61-2-9000-2121','Mayorista',700.00,'pacrimbebs_au','$2b$12$hash021',TRUE,'2019-08-01 09:00:00','2025-04-30 06:00:00',31),
-- Japon
('D022000000000000000000000000000022','Tokyo International Drinks KK','TokDrinks JP','Tokio','1-9-1 Uchisaiwaicho, Chiyoda, Tokyo 100-8118','Hiroshi Yamamoto','h.yamamoto@tokdrinks.co.jp','+81-3-6800-2222','Mayorista',600.00,'tokdrinks_jp','$2b$12$hash022',TRUE,'2019-10-01 09:00:00','2025-04-30 06:00:00',33),
-- Sudafrica
('D023000000000000000000000000000023','Africa Premium Spirits (Pty) Ltd','AfricaPremBev','Johannesburg','5 Sturdee Ave, Rosebank, Johannesburg, 2196','Thabo Nkosi','t.nkosi@africaprembev.co.za','+27-11-500-2323','Mayorista',500.00,'africaprembev_za','$2b$12$hash023',TRUE,'2020-01-15 09:00:00','2025-04-30 06:00:00',38),
-- Filipinas
('D024000000000000000000000000000024','Manila Spirits Import Corp.','ManilaSpirits PH','Manila','31st St & 3rd Ave, Bonifacio Global City, Manila','Eduardo Reyes','e.reyes@manilaspirits.com.ph','+63-2-8800-2424','Mayorista',450.00,'manilaspirits_ph','$2b$12$hash024',TRUE,'2020-03-01 09:00:00','2025-04-30 06:00:00',41),
-- EAU
('D025000000000000000000000000000025','Gulf Beverage Trading LLC','GulfBev UAE','Dubai','Office 3401, Jumeirah Lakes Towers, Dubai','Ahmed Al Rashid','a.rashid@gulfbev.ae','+971-4-500-2525','Mayorista',400.00,'gulfbev_ae','$2b$12$hash025',TRUE,'2020-05-01 09:00:00','2025-04-30 06:00:00',37);

-- ============================================================
-- 5. ARANCELES (paises principales)
-- ============================================================
INSERT INTO aranceles (codigo_hs, descripcion_partida, arancel_ad_valorem, arancel_especifico, unidad_arancel_esp, iva_importacion, otros_impuestos, descripcion_otros, tiene_preferencia, acuerdo_preferencia, arancel_preferencial, fecha_vigencia_desde, fecha_vigencia_hasta, activo, fuente, fecha_actualizacion, pais_destino_id) VALUES
('2202.10.00','Bebidas alcoholicas energizadas/saborizadas',0.00000,0.00000,NULL,0.00000,0.00000,NULL,FALSE,NULL,NULL,'2020-01-01',NULL,TRUE,'TTB USA',CURRENT_TIMESTAMP,1),
('2202.10.00','Bebidas alcoholicas energizadas/saborizadas',20.00000,0.53000,'USD/litro',16.00000,8.00000,'IEPS bebidas alcoholicas',TRUE,'USMCA',0.00000,'2020-07-01',NULL,TRUE,'SAT Mexico',CURRENT_TIMESTAMP,2),
('2202.10.00','Bebidas alcoholicas energizadas/saborizadas',0.00000,0.00000,NULL,0.00000,5.00000,'Excise Duty CA',TRUE,'USMCA',0.00000,'2020-07-01',NULL,TRUE,'CBSA Canada',CURRENT_TIMESTAMP,3),
('2202.10.00','Bebidas alcoholicas energizadas/saborizadas',15.00000,0.00000,NULL,12.00000,0.00000,NULL,TRUE,'CAFTA-DR',5.00000,'2018-01-01',NULL,TRUE,'SAT Guatemala',CURRENT_TIMESTAMP,4),
('2202.10.00','Bebidas alcoholicas energizadas/saborizadas',20.00000,0.00000,NULL,13.00000,0.00000,NULL,FALSE,NULL,NULL,'2019-01-01',NULL,TRUE,'DIAN Colombia',CURRENT_TIMESTAMP,10),
('2202.10.00','Bebidas alcoholicas energizadas/saborizadas',25.00000,0.00000,NULL,18.00000,0.00000,NULL,FALSE,NULL,NULL,'2019-01-01',NULL,TRUE,'SUNAT Peru',CURRENT_TIMESTAMP,13),
('2202.10.00','Bebidas alcoholicas energizadas/saborizadas',10.00000,0.00000,NULL,19.00000,0.00000,NULL,FALSE,NULL,NULL,'2019-01-01',NULL,TRUE,'SII Chile',CURRENT_TIMESTAMP,15),
('2202.10.00','Bebidas alcoholicas energizadas/saborizadas',27.00000,0.00000,NULL,21.00000,0.00000,NULL,FALSE,NULL,NULL,'2019-01-01',NULL,TRUE,'AFIP Argentina',CURRENT_TIMESTAMP,16),
('2202.10.00','Bebidas alcoholicas energizadas/saborizadas',20.00000,0.00000,NULL,12.00000,0.00000,NULL,FALSE,NULL,NULL,'2019-01-01',NULL,TRUE,'Receita Federal BR',CURRENT_TIMESTAMP,19),
('2202.10.00','Bebidas alcoholicas energizadas/saborizadas',14.00000,0.00000,NULL,20.00000,0.00000,NULL,FALSE,NULL,NULL,'2020-01-01',NULL,TRUE,'HMRC UK',CURRENT_TIMESTAMP,25),
('2202.10.00','Bebidas alcoholicas energizadas/saborizadas',25.00000,0.00000,NULL,19.00000,0.00000,NULL,FALSE,NULL,NULL,'2020-01-01',NULL,TRUE,'Zoll Alemania',CURRENT_TIMESTAMP,26),
('2202.10.00','Bebidas alcoholicas energizadas/saborizadas',25.00000,0.00000,NULL,21.00000,0.00000,NULL,FALSE,NULL,NULL,'2020-01-01',NULL,TRUE,'AEAT Espana',CURRENT_TIMESTAMP,28),
('2202.10.00','Bebidas alcoholicas energizadas/saborizadas',5.00000,0.00000,NULL,10.00000,0.00000,NULL,FALSE,NULL,NULL,'2020-01-01',NULL,TRUE,'ABF Australia',CURRENT_TIMESTAMP,31),
('2202.10.00','Bebidas alcoholicas energizadas/saborizadas',15.00000,0.00000,NULL,10.00000,0.00000,NULL,FALSE,NULL,NULL,'2020-01-01',NULL,TRUE,'NTA Japon',CURRENT_TIMESTAMP,33),
('2202.10.00','Bebidas alcoholicas energizadas/saborizadas',0.00000,0.00000,NULL,5.00000,50.00000,'Impuesto consumo selectivo EAU',FALSE,NULL,NULL,'2020-01-01',NULL,TRUE,'FTA UAE',CURRENT_TIMESTAMP,37);

-- ============================================================
-- 6. REGULACIONES FITOSANITARIAS
-- ============================================================
INSERT INTO regulaciones_fitosanitarias (codigo_hs, descripcion_producto, tipo_regulacion, descripcion, organismo_emisor, organismo_receptor, documentos_requeridos, plazo_tramite_dias, costo_estimado_usd, vigencia_dias, fecha_vigencia_desde, fecha_vigencia_hasta, activo, notas, fecha_actualizacion, pais_destino_id) VALUES
('2202.10.00','Bebidas alcoholicas energizadas','Sanitaria','Registro sanitario obligatorio para bebidas alcoholicas premix','FDA - Food & Drug Administration','FDA USA','["COA","Label","Spec Sheet","Formula"]',30,500.00,365,'2020-01-01',NULL,TRUE,'Requiere label conforme a CFR 21',CURRENT_TIMESTAMP,1),
('2202.10.00','Bebidas alcoholicas energizadas','Sanitaria','Registro ante COFEPRIS para bebidas alcoholicas importadas','COFEPRIS','COFEPRIS Mexico','["Registro Sanitario","COA","Etiqueta","NOM-199"]',90,1200.00,730,'2020-01-01',NULL,TRUE,'Norma NOM-199-SCFI-2017 aplicable',CURRENT_TIMESTAMP,2),
('2202.10.00','Bebidas alcoholicas energizadas','Sanitaria','Registro INVIMA para importacion bebidas alcoholicas','INVIMA','INVIMA Colombia','["Registro INVIMA","COA","Etiqueta","Composicion"]',60,800.00,730,'2020-01-01',NULL,TRUE,NULL,CURRENT_TIMESTAMP,10),
('2202.10.00','Bebidas alcoholicas energizadas','Sanitaria','Registro DIGESA para bebidas alcoholicas','DIGESA','DIGESA Peru','["Registro DIGESA","COA","Etiqueta","Composicion"]',45,600.00,730,'2020-01-01',NULL,TRUE,NULL,CURRENT_TIMESTAMP,13),
('2202.10.00','Bebidas alcoholicas energizadas','Sanitaria','Autorizacion ANMAT para bebidas alcoholicas importadas','ANMAT','ANMAT Argentina','["Certificado origen","COA","Etiqueta","NMR"]',120,1500.00,730,'2020-01-01',NULL,TRUE,'Proceso largo; requiere representante local',CURRENT_TIMESTAMP,16),
('2202.10.00','Bebidas alcoholicas energizadas','Sanitaria','Registro ANVISA para importacion','ANVISA','ANVISA Brasil','["Registro ANVISA","COA","Etiqueta PT","Formula"]',180,2000.00,1095,'2020-01-01',NULL,TRUE,'Proceso mas largo de la region',CURRENT_TIMESTAMP,19),
('2202.10.00','Bebidas alcoholicas energizadas','Sanitaria','Conformidad Food Standards Australia New Zealand (FSANZ)','FSANZ','ABF Australia','["CoA","Product Info","Label"]',14,200.00,365,'2020-01-01',NULL,TRUE,NULL,CURRENT_TIMESTAMP,31),
('2202.10.00','Bebidas alcoholicas energizadas','Sanitaria','Registro ante National Tax Agency y Ministry of Health','NTA','NTA Japon','["Import Declaration","CoA","Label JP"]',30,400.00,365,'2020-01-01',NULL,TRUE,'Requiere traduccion japonesa de etiqueta',CURRENT_TIMESTAMP,33);

-- ============================================================
-- 7. RESTRICCIONES DE IMPORTACION
-- ============================================================
INSERT INTO restricciones_importacion (codigo_hs, producto_descripcion, tipo_restriccion, descripcion_restriccion, cantidad_cuota, unidad_cuota, autoridad_competente, base_legal, fecha_vigencia_desde, fecha_vigencia_hasta, activo, fecha_actualizacion, pais_destino_id) VALUES
('2202.10.00','Bebidas alcoholicas energizadas','Licencia','Licencia de importacion de alcohol requerida por TTB','NULL',NULL,'TTB - Alcohol and Tobacco Tax and Trade Bureau','IRC Section 5001',  '2010-01-01',NULL,TRUE,CURRENT_TIMESTAMP,1),
('2202.10.00','Bebidas alcoholicas energizadas','Prohibicion parcial','Restriccion de comercializacion en algunos estados; verificar regulacion estatal','NULL',NULL,'Estado individual USA','State Alcohol Beverage Control Laws','2010-01-01',NULL,TRUE,CURRENT_TIMESTAMP,1),
('2202.10.00','Bebidas alcoholicas energizadas','Licencia','Permiso COFEPRIS de importacion anual','NULL',NULL,'COFEPRIS','Ley General de Salud Mexico','2015-01-01',NULL,TRUE,CURRENT_TIMESTAMP,2),
('2202.10.00','Bebidas alcoholicas energizadas','Cuota arancelaria','Cuota de importacion bebidas alcoholicas energizadas','5000.00','litros/ano','MINISTERIO COMERCIO COLOMBIA','Dec. 2153/1992','2019-01-01',NULL,TRUE,CURRENT_TIMESTAMP,10),
('2202.10.00','Bebidas alcoholicas energizadas','Licencia','Licencia de importacion SENASAG Bolivia','NULL',NULL,'SENASAG Bolivia','Ley 1334','2018-01-01',NULL,TRUE,CURRENT_TIMESTAMP,14),
('2202.10.00','Bebidas alcoholicas energizadas','Regulacion etiquetado','Etiqueta en idioma aleman obligatoria','NULL',NULL,'Bundesministerium für Ernährung','Lebensmittelkennzeichnungs-VO','2020-01-01',NULL,TRUE,CURRENT_TIMESTAMP,26),
('2202.10.00','Bebidas alcoholicas energizadas','Regulacion etiquetado','Etiqueta en japones obligatoria; restriccion cafeina','NULL',NULL,'Ministry of Health Japan','Food Sanitation Act','2019-01-01',NULL,TRUE,CURRENT_TIMESTAMP,33),
('2202.10.00','Bebidas alcoholicas energizadas','Restriccion contenido','Limite maximo cafeina 150mg/L para bebidas energizadas','150.00','mg/L','ANMAT Argentina','Codigo Alimentario Argentino Art. 982','2018-01-01',NULL,TRUE,CURRENT_TIMESTAMP,16);

-- ============================================================
-- 8. REQUISITOS DE ETIQUETADO
-- ============================================================
INSERT INTO requisitos_etiquetado (categoria_producto, codigo_hs_prefijo, idiomas_requeridos, campos_obligatorios, requiere_tabla_nutricional, sistema_nutricional, requiere_codigo_barras, estandar_codigo_barras, requiere_registro_sanitario, organismo_registro, requiere_fecha_vencimiento, formato_fecha_vencimiento, instrucciones_conservacion, advertencias_especiales, norma_vigente, fecha_vigencia_desde, fecha_vigencia_hasta, activo, notas, fecha_actualizacion, pais_destino_id) VALUES
('Bebidas Alcoholicas','2202','["en"]','["brand","ABV","volume","importer","country_of_origin"]',TRUE,'FDA Nutrition Facts',TRUE,'UPC-A/EAN-13',TRUE,'TTB','TRUE','MM/YYYY',FALSE,'Government Warning: alcohol','CFR 27 Part 7','2020-01-01',NULL,TRUE,'Advertencia embarazo obligatoria',CURRENT_TIMESTAMP,1),
('Bebidas Alcoholicas','2202','["es"]','["marca","contenido_alcohol","volumen","importador","pais_origen","registro_cofepris"]',TRUE,'NOM-086',TRUE,'EAN-13',TRUE,'COFEPRIS','TRUE','MES/ANO',TRUE,'Leyenda NOM-028','NOM-142-SSA1/SCFI-2014','2018-01-01',NULL,TRUE,'Requiere NOM-199 para bebidas',CURRENT_TIMESTAMP,2),
('Bebidas Alcoholicas','2202','["es"]','["marca","grado_alcohol","volumen","importador","INVIMA"]',TRUE,'Tabla Nutricional Colombiana',TRUE,'EAN-13',TRUE,'INVIMA','TRUE','MM/AAAA',TRUE,'Resolucion 1506 advertencias','Resolucion MINSALUD 5109/2005','2020-01-01',NULL,TRUE,NULL,CURRENT_TIMESTAMP,10),
('Bebidas Alcoholicas','2202','["pt"]','["marca","teor_alcoolico","volume","importador","registro_anvisa"]',TRUE,'Tabela Nutricional ANVISA',TRUE,'EAN-13',TRUE,'ANVISA','TRUE','MM/AAAA',TRUE,'Advertência: proibido menores 18','RDC 27/2010 ANVISA','2020-01-01',NULL,TRUE,NULL,CURRENT_TIMESTAMP,19),
('Bebidas Alcoholicas','2202','["en"]','["brand","ABV","volume","importer","Australian_std_drinks"]',TRUE,'Australian Nutritional Panel',TRUE,'EAN-13',FALSE,NULL,'TRUE','MM/YYYY',FALSE,'Low risk advice','FSANZ Standard 2.7.1','2020-01-01',NULL,TRUE,'Requiere numero de standard drinks AU',CURRENT_TIMESTAMP,31),
('Bebidas Alcoholicas','2202','["de"]','["Marke","Alkoholgehalt","Volumen","Importeur"]',TRUE,'EU Nutrition Label',TRUE,'EAN-13',FALSE,NULL,'TRUE','MM.JJJJ',FALSE,'Alkohol schadet Ihrer Gesundheit','EU 1169/2011 + LMKV',  '2021-01-01',NULL,TRUE,NULL,CURRENT_TIMESTAMP,26),
('Bebidas Alcoholicas','2202','["ja"]','["ブランド","アルコール度数","容量","輸入者","製造国"]',TRUE,'Japanese Nutritional Panel',TRUE,'JAN-13',TRUE,'国税庁','TRUE','YYYY年MM月',FALSE,'未成年者の飲酒は禁じられています','酒税法 / 食品表示法','2020-01-01',NULL,TRUE,'Traduccion japonesa completa requerida',CURRENT_TIMESTAMP,33),
('Bebidas Alcoholicas','2202','["es"]','["marca","grado_alcoholico","volumen","importador","fecha_vencimiento"]',TRUE,'Tabla Nutricional SENASAG',TRUE,'EAN-13',TRUE,'SENASAG','TRUE','MM/AAAA',TRUE,'Advertencia consumo responsable','NB 32001 Bolivia','2019-01-01',NULL,TRUE,NULL,CURRENT_TIMESTAMP,14);

-- ============================================================
-- 9. TIPOS DE CAMBIO (muestra representativa 2021-2025)
-- ============================================================
INSERT INTO tipos_cambio (moneda_origen, moneda_destino, fecha, tasa, fuente) VALUES
('USD','MXN','2021-01-01',19.93000,'Banco de Mexico'),
('USD','MXN','2022-01-01',20.48000,'Banco de Mexico'),
('USD','MXN','2023-01-01',19.10000,'Banco de Mexico'),
('USD','MXN','2024-01-01',17.20000,'Banco de Mexico'),
('USD','MXN','2025-01-01',20.15000,'Banco de Mexico'),
('USD','COP','2021-01-01',3700.00000,'Banco de la Republica'),
('USD','COP','2022-01-01',3980.00000,'Banco de la Republica'),
('USD','COP','2023-01-01',4700.00000,'Banco de la Republica'),
('USD','COP','2024-01-01',3900.00000,'Banco de la Republica'),
('USD','COP','2025-01-01',4100.00000,'Banco de la Republica'),
('USD','PEN','2021-01-01',3.62000,'BCRP'),
('USD','PEN','2022-01-01',3.98000,'BCRP'),
('USD','PEN','2023-01-01',3.70000,'BCRP'),
('USD','PEN','2024-01-01',3.78000,'BCRP'),
('USD','PEN','2025-01-01',3.80000,'BCRP'),
('USD','BOB','2021-01-01',6.91000,'Banco Central Bolivia'),
('USD','BOB','2022-01-01',6.91000,'Banco Central Bolivia'),
('USD','BOB','2023-01-01',6.91000,'Banco Central Bolivia'),
('USD','BOB','2024-01-01',6.91000,'Banco Central Bolivia'),
('USD','BOB','2025-01-01',6.91000,'Banco Central Bolivia'),
('USD','CLP','2021-01-01',711.00000,'Banco Central Chile'),
('USD','CLP','2022-01-01',800.00000,'Banco Central Chile'),
('USD','CLP','2023-01-01',840.00000,'Banco Central Chile'),
('USD','CLP','2024-01-01',970.00000,'Banco Central Chile'),
('USD','CLP','2025-01-01',920.00000,'Banco Central Chile'),
('USD','ARS','2021-01-01',84.00000,'BCRA'),
('USD','ARS','2022-01-01',102.00000,'BCRA'),
('USD','ARS','2023-01-01',177.00000,'BCRA'),
('USD','ARS','2024-01-01',800.00000,'BCRA'),
('USD','ARS','2025-01-01',1050.00000,'BCRA'),
('USD','BRL','2021-01-01',5.40000,'BCB'),
('USD','BRL','2022-01-01',5.57000,'BCB'),
('USD','BRL','2023-01-01',5.08000,'BCB'),
('USD','BRL','2024-01-01',4.97000,'BCB'),
('USD','BRL','2025-01-01',5.70000,'BCB'),
('USD','EUR','2021-01-01',0.82000,'ECB'),
('USD','EUR','2022-01-01',0.88000,'ECB'),
('USD','EUR','2023-01-01',0.92000,'ECB'),
('USD','EUR','2024-01-01',0.91000,'ECB'),
('USD','EUR','2025-01-01',0.93000,'ECB'),
('USD','GBP','2021-01-01',0.73000,'Bank of England'),
('USD','GBP','2022-01-01',0.74000,'Bank of England'),
('USD','GBP','2023-01-01',0.79000,'Bank of England'),
('USD','GBP','2024-01-01',0.78000,'Bank of England'),
('USD','GBP','2025-01-01',0.80000,'Bank of England'),
('USD','JPY','2021-01-01',103.00000,'Bank of Japan'),
('USD','JPY','2022-01-01',115.00000,'Bank of Japan'),
('USD','JPY','2023-01-01',130.00000,'Bank of Japan'),
('USD','JPY','2024-01-01',143.00000,'Bank of Japan'),
('USD','JPY','2025-01-01',150.00000,'Bank of Japan'),
('USD','AUD','2021-01-01',1.29000,'RBA'),
('USD','AUD','2022-01-01',1.37000,'RBA'),
('USD','AUD','2023-01-01',1.51000,'RBA'),
('USD','AUD','2024-01-01',1.52000,'RBA'),
('USD','AUD','2025-01-01',1.55000,'RBA');

-- ============================================================
-- 10. EXPORTACIONES (embarques 2021-2025)
-- ============================================================
INSERT INTO exportaciones (numero_exportacion, fecha_embarque, fecha_llegada_estimada, fecha_llegada_real, incoterm, via_transporte, empresa_naviera, numero_contenedor, numero_bl, puerto_embarque, puerto_destino, valor_fob_usd, flete_usd, seguro_usd, valor_cif_usd, estado, observaciones, usuario_creacion, fecha_creacion, fecha_actualizacion, distribuidor_id, empresa_id, pais_destino_id) VALUES
-- 2021
('EXP-2021-0001','2021-01-15','2021-02-10','2021-02-08','FOB','Maritimo','Maersk Line','MSKU1234567','MAEUSCHI210115','Puerto de Chicago','Puerto de Manzanillo',48500.00,3200.00,485.00,52185.00,'Entregado',NULL,'admin','2021-01-10 08:00:00','2021-02-10 10:00:00',2,1,2),
('EXP-2021-0002','2021-02-01','2021-03-05','2021-03-04','FOB','Maritimo','MSC','MSCU2345678','MSCUSCHI210201','Puerto de Chicago','Puerto de Callao',35000.00,4100.00,350.00,39450.00,'Entregado',NULL,'admin','2021-01-28 08:00:00','2021-03-05 10:00:00',11,1,13),
('EXP-2021-0003','2021-02-15','2021-03-20','2021-03-22','FOB','Maritimo','Evergreen','EITU3456789','EVGUSCHI210215','Puerto de Chicago','Puerto de Santos',62000.00,5200.00,620.00,67820.00,'Entregado',NULL,'admin','2021-02-10 08:00:00','2021-03-25 10:00:00',15,2,19),
('EXP-2021-0004','2021-03-01','2021-04-15','2021-04-14','CIF','Maritimo','Hapag-Lloyd','HLXU4567890','HAPUSCHI210301','Puerto de Chicago','Puerto de Valparaiso',41000.00,3800.00,410.00,45210.00,'Entregado',NULL,'admin','2021-02-25 08:00:00','2021-04-16 10:00:00',13,1,15),
('EXP-2021-0005','2021-03-20','2021-04-25','2021-04-26','FOB','Maritimo','ONE','ONEU5678901','ONEUSCHI210320','Puerto de Long Beach','Puerto de Buenos Aires',55000.00,4500.00,550.00,60050.00,'Entregado',NULL,'admin','2021-03-15 08:00:00','2021-04-28 10:00:00',14,1,16),
('EXP-2021-0006','2021-04-05','2021-05-01','2021-05-03','FOB','Aereo','American Airlines Cargo',NULL,'AACUSCHI210405','O''Hare International','Aeropuerto El Dorado BOG',18000.00,2800.00,180.00,20980.00,'Entregado','Urgencia por campana Q2',  'admin','2021-04-02 08:00:00','2021-05-05 10:00:00',9,2,10),
('EXP-2021-0007','2021-05-10','2021-06-20','2021-06-18','FOB','Maritimo','CMA CGM','CMAU6789012','CMAUSCHI210510','Puerto de Houston','Puerto de Felixstowe UK',72000.00,5800.00,720.00,78520.00,'Entregado',NULL,'admin','2021-05-05 08:00:00','2021-06-20 10:00:00',18,2,25),
('EXP-2021-0008','2021-06-01','2021-07-30','2021-07-28','CIF','Maritimo','Maersk Line','MSKU7890123','MAEUSCHI210601','Puerto de New York','Puerto de Hamburgo',88000.00,6200.00,880.00,95080.00,'Entregado',NULL,'admin','2021-05-28 08:00:00','2021-07-30 10:00:00',19,1,26),
('EXP-2021-0009','2021-07-15','2021-09-20','2021-09-22','FOB','Maritimo','MSC','MSCU8901234','MSCUSCHI210715','Puerto de Los Angeles','Puerto de Yokohama',65000.00,7200.00,650.00,72850.00,'Entregado',NULL,'admin','2021-07-10 08:00:00','2021-09-25 10:00:00',22,3,33),
('EXP-2021-0010','2021-08-01','2021-09-15','2021-09-14','FOB','Maritimo','Evergreen','EITU9012345','EVGUSCHI210801','Puerto de Houston','Puerto de Sydney',58000.00,8100.00,580.00,66680.00,'Entregado',NULL,'admin','2021-07-28 08:00:00','2021-09-16 10:00:00',21,2,31),
('EXP-2021-0011','2021-09-10','2021-10-05','2021-10-06','FOB','Maritimo','Hapag-Lloyd','HLXU0123456','HAPUSCHI210910','Puerto de Miami','Puerto de Santo Domingo',22000.00,2100.00,220.00,24320.00,'Entregado',NULL,'admin','2021-09-05 08:00:00','2021-10-08 10:00:00',16,1,20),
('EXP-2021-0012','2021-10-15','2021-12-01','2021-12-03','CIF','Maritimo','Maersk Line','MSKU1234568','MAEUSCHI211015','Puerto de New York','Puerto de El Pireo',79000.00,6800.00,790.00,86590.00,'Entregado',NULL,'admin','2021-10-10 08:00:00','2021-12-05 10:00:00',20,1,28),
-- 2022
('EXP-2022-0001','2022-01-20','2022-02-15','2022-02-16','FOB','Maritimo','CMA CGM','CMAU1234569','CMAUSCHI220120','Puerto de Chicago','Puerto de Manzanillo',52000.00,3500.00,520.00,56020.00,'Entregado',NULL,'admin','2022-01-15 08:00:00','2022-02-18 10:00:00',2,1,2),
('EXP-2022-0002','2022-02-10','2022-03-20','2022-03-19','FOB','Maritimo','MSC','MSCU2345679','MSCUSCHI220210','Puerto de Chicago','Puerto de Callao',38000.00,4300.00,380.00,42680.00,'Entregado',NULL,'admin','2022-02-05 08:00:00','2022-03-21 10:00:00',11,2,13),
('EXP-2022-0003','2022-03-05','2022-04-20','2022-04-22','FOB','Maritimo','Evergreen','EITU3456780','EVGUSCHI220305','Puerto de Houston','Puerto de Santos',68000.00,5500.00,680.00,74180.00,'Entregado',NULL,'admin','2022-03-01 08:00:00','2022-04-25 10:00:00',15,2,19),
('EXP-2022-0004','2022-04-01','2022-05-15','2022-05-16','CIF','Maritimo','ONE','ONEU4567891','ONEUSCHI220401','Puerto de Long Beach','Puerto de Buenos Aires',61000.00,4800.00,610.00,66410.00,'Entregado',NULL,'admin','2022-03-28 08:00:00','2022-05-18 10:00:00',14,1,16),
('EXP-2022-0005','2022-05-20','2022-07-10','2022-07-09','FOB','Maritimo','Maersk Line','MSKU5678902','MAEUSCHI220520','Puerto de New York','Puerto de Hamburgo',95000.00,6500.00,950.00,102450.00,'Entregado',NULL,'admin','2022-05-15 08:00:00','2022-07-11 10:00:00',19,1,26),
('EXP-2022-0006','2022-06-10','2022-08-15','2022-08-14','FOB','Maritimo','MSC','MSCU6789013','MSCUSCHI220610','Puerto de Los Angeles','Puerto de Yokohama',71000.00,7400.00,710.00,79110.00,'Entregado',NULL,'admin','2022-06-05 08:00:00','2022-08-16 10:00:00',22,3,33),
('EXP-2022-0007','2022-07-01','2022-08-20','2022-08-21','FOB','Maritimo','Hapag-Lloyd','HLXU7890124','HAPUSCHI220701','Puerto de Houston','Puerto de Sydney',63000.00,8300.00,630.00,71930.00,'Entregado',NULL,'admin','2022-06-28 08:00:00','2022-08-23 10:00:00',21,2,31),
('EXP-2022-0008','2022-08-15','2022-09-10','2022-09-11','FOB','Maritimo','CMA CGM','CMAU8901235','CMAUSCHI220815','Puerto de Chicago','Puerto de Valparaiso',46000.00,4100.00,460.00,50560.00,'Entregado',NULL,'admin','2022-08-10 08:00:00','2022-09-13 10:00:00',13,1,15),
('EXP-2022-0009','2022-09-20','2022-11-01','2022-11-03','CIF','Maritimo','Maersk Line','MSKU9012346','MAEUSCHI220920','Puerto de New York','Puerto de El Pireo',85000.00,7000.00,850.00,92850.00,'Entregado',NULL,'admin','2022-09-15 08:00:00','2022-11-05 10:00:00',20,1,28),
('EXP-2022-0010','2022-10-05','2022-11-20','2022-11-22','FOB','Maritimo','Evergreen','EITU0123457','EVGUSCHI221005','Puerto de Miami','Puerto de Durban ZA',42000.00,9200.00,420.00,51620.00,'Entregado',NULL,'admin','2022-10-01 08:00:00','2022-11-25 10:00:00',23,3,38),
('EXP-2022-0011','2022-11-15','2022-12-30','2022-12-28','FOB','Aereo','United Airlines Cargo',NULL,'UACUSCHI221115','O''Hare International','Aeropuerto Ninoy Aquino MNL',19500.00,3100.00,195.00,22795.00,'Entregado',NULL,'admin','2022-11-12 08:00:00','2022-12-30 10:00:00',24,4,41),
-- 2023
('EXP-2023-0001','2023-01-10','2023-02-05','2023-02-07','FOB','Maritimo','Maersk Line','MSKU1234570','MAEUSCHI230110','Puerto de Chicago','Puerto de Manzanillo',58000.00,3800.00,580.00,62380.00,'Entregado',NULL,'admin','2023-01-05 08:00:00','2023-02-09 10:00:00',2,1,2),
('EXP-2023-0002','2023-02-20','2023-04-01','2023-04-02','FOB','Maritimo','MSC','MSCU2345680','MSCUSCHI230220','Puerto de Chicago','Puerto de Santos',75000.00,5800.00,750.00,81550.00,'Entregado',NULL,'admin','2023-02-15 08:00:00','2023-04-04 10:00:00',15,2,19),
('EXP-2023-0003','2023-03-15','2023-04-30','2023-04-29','FOB','Maritimo','ONE','ONEU3456791','ONEUSCHI230315','Puerto de Long Beach','Puerto de Buenos Aires',68000.00,5100.00,680.00,73780.00,'Entregado',NULL,'admin','2023-03-10 08:00:00','2023-05-01 10:00:00',14,1,16),
('EXP-2023-0004','2023-04-10','2023-06-01','2023-06-03','CIF','Maritimo','CMA CGM','CMAU4567892','CMAUSCHI230410','Puerto de New York','Puerto de Hamburgo',102000.00,7100.00,1020.00,110120.00,'Entregado',NULL,'admin','2023-04-05 08:00:00','2023-06-05 10:00:00',19,1,26),
('EXP-2023-0005','2023-05-01','2023-06-25','2023-06-24','FOB','Maritimo','Hapag-Lloyd','HLXU5678903','HAPUSCHI230501','Puerto de Los Angeles','Puerto de Yokohama',78000.00,7800.00,780.00,86580.00,'Entregado',NULL,'admin','2023-04-28 08:00:00','2023-06-26 10:00:00',22,3,33),
('EXP-2023-0006','2023-06-20','2023-08-10','2023-08-12','FOB','Maritimo','Maersk Line','MSKU6789014','MAEUSCHI230620','Puerto de Houston','Puerto de Sydney',70000.00,8600.00,700.00,79300.00,'Entregado',NULL,'admin','2023-06-15 08:00:00','2023-08-14 10:00:00',21,2,31),
('EXP-2023-0007','2023-07-15','2023-09-01','2023-09-03','FOB','Maritimo','Evergreen','EITU7890125','EVGUSCHI230715','Puerto de New York','Puerto de El Pireo',91000.00,7500.00,910.00,99410.00,'Entregado',NULL,'admin','2023-07-10 08:00:00','2023-09-05 10:00:00',20,1,28),
('EXP-2023-0008','2023-08-20','2023-10-10','2023-10-11','FOB','Maritimo','MSC','MSCU8901236','MSCUSCHI230820','Puerto de Miami','Puerto de Durban ZA',49000.00,9800.00,490.00,59290.00,'Entregado',NULL,'admin','2023-08-15 08:00:00','2023-10-13 10:00:00',23,3,38),
('EXP-2023-0009','2023-09-05','2023-10-05','2023-10-06','FOB','Maritimo','ONE','ONEU9012347','ONEUSCHI230905','Puerto de Houston','Puerto de Felixstowe UK',80000.00,6100.00,800.00,86900.00,'Entregado',NULL,'admin','2023-09-01 08:00:00','2023-10-08 10:00:00',18,2,25),
('EXP-2023-0010','2023-10-15','2023-11-30','2023-11-28','FOB','Maritimo','CMA CGM','CMAU0123458','CMAUSCHI231015','Puerto de Chicago','Puerto de Callao',42000.00,4600.00,420.00,47020.00,'Entregado',NULL,'admin','2023-10-10 08:00:00','2023-11-30 10:00:00',11,2,13),
('EXP-2023-0011','2023-11-20','2024-01-10','2024-01-09','FOB','Maritimo','Hapag-Lloyd','HLXU1234571','HAPUSCHI231120','Puerto de Long Beach','Puerto de Valparaiso',53000.00,4400.00,530.00,57930.00,'Entregado',NULL,'admin','2023-11-15 08:00:00','2024-01-11 10:00:00',13,1,15),
-- 2024
('EXP-2024-0001','2024-01-15','2024-02-10','2024-02-12','FOB','Maritimo','Maersk Line','MSKU2345672','MAEUSCHI240115','Puerto de Chicago','Puerto de Manzanillo',62000.00,4000.00,620.00,66620.00,'Entregado',NULL,'admin','2024-01-10 08:00:00','2024-02-14 10:00:00',2,1,2),
('EXP-2024-0002','2024-02-20','2024-04-05','2024-04-06','FOB','Maritimo','MSC','MSCU3456781','MSCUSCHI240220','Puerto de Chicago','Puerto de Santos',82000.00,6200.00,820.00,89020.00,'Entregado',NULL,'admin','2024-02-15 08:00:00','2024-04-08 10:00:00',15,2,19),
('EXP-2024-0003','2024-03-10','2024-04-25','2024-04-26','CIF','Maritimo','Evergreen','EITU4567892','EVGUSCHI240310','Puerto de New York','Puerto de Hamburgo',115000.00,7500.00,1150.00,123650.00,'Entregado',NULL,'admin','2024-03-05 08:00:00','2024-04-28 10:00:00',19,1,26),
('EXP-2024-0004','2024-04-05','2024-05-20','2024-05-21','FOB','Maritimo','ONE','ONEU5678902','ONEUSCHI240405','Puerto de Long Beach','Puerto de Buenos Aires',74000.00,5500.00,740.00,80240.00,'Entregado',NULL,'admin','2024-04-01 08:00:00','2024-05-23 10:00:00',14,1,16),
('EXP-2024-0005','2024-05-15','2024-07-05','2024-07-04','FOB','Maritimo','CMA CGM','CMAU6789014','CMAUSCHI240515','Puerto de Los Angeles','Puerto de Yokohama',85000.00,8200.00,850.00,94050.00,'Entregado',NULL,'admin','2024-05-10 08:00:00','2024-07-06 10:00:00',22,3,33),
('EXP-2024-0006','2024-06-20','2024-08-15','2024-08-14','FOB','Maritimo','Maersk Line','MSKU7890125','MAEUSCHI240620','Puerto de Houston','Puerto de Sydney',77000.00,9000.00,770.00,86770.00,'Entregado',NULL,'admin','2024-06-15 08:00:00','2024-08-16 10:00:00',21,2,31),
('EXP-2024-0007','2024-07-10','2024-08-25','2024-08-26','FOB','Maritimo','Hapag-Lloyd','HLXU8901236','HAPUSCHI240710','Puerto de New York','Puerto de El Pireo',98000.00,7800.00,980.00,106780.00,'Entregado',NULL,'admin','2024-07-05 08:00:00','2024-08-28 10:00:00',20,1,28),
('EXP-2024-0008','2024-08-15','2024-10-05','2024-10-06','FOB','Maritimo','MSC','MSCU9012347','MSCUSCHI240815','Puerto de Miami','Puerto de Durban ZA',55000.00,10500.00,550.00,66050.00,'Entregado',NULL,'admin','2024-08-10 08:00:00','2024-10-08 10:00:00',23,3,38),
('EXP-2024-0009','2024-09-20','2024-10-20','2024-10-21','FOB','Maritimo','Evergreen','EITU0123459','EVGUSCHI240920','Puerto de Houston','Puerto de Felixstowe UK',88000.00,6400.00,880.00,95280.00,'Entregado',NULL,'admin','2024-09-15 08:00:00','2024-10-23 10:00:00',18,2,25),
('EXP-2024-0010','2024-10-05','2024-11-20','2024-11-21','FOB','Maritimo','ONE','ONEU0123458','ONEUSCHI241005','Puerto de Chicago','Puerto de Callao',48000.00,5000.00,480.00,53480.00,'Entregado',NULL,'admin','2024-10-01 08:00:00','2024-11-23 10:00:00',11,2,13),
('EXP-2024-0011','2024-11-15','2025-01-05',NULL,'FOB','Maritimo','CMA CGM','CMAU1234571','CMAUSCHI241115','Puerto de Chicago','Puerto de Manzanillo',66000.00,4200.00,660.00,70860.00,'En transito',NULL,'admin','2024-11-10 08:00:00','2024-11-15 10:00:00',2,1,2),
('EXP-2024-0012','2024-12-01','2025-01-20',NULL,'CIF','Maritimo','Maersk Line','MSKU2345673','MAEUSCHI241201','Puerto de New York','Puerto de Hamburgo',120000.00,7800.00,1200.00,129000.00,'En transito',NULL,'admin','2024-11-28 08:00:00','2024-12-01 10:00:00',19,1,26),
-- 2025
('EXP-2025-0001','2025-01-10','2025-02-05',NULL,'FOB','Maritimo','MSC','MSCU3456782','MSCUSCHI250110','Puerto de Chicago','Puerto de Santos',88000.00,6500.00,880.00,95380.00,'En transito',NULL,'admin','2025-01-05 08:00:00','2025-01-10 10:00:00',15,2,19),
('EXP-2025-0002','2025-02-01','2025-03-20',NULL,'FOB','Maritimo','Evergreen','EITU4567893','EVGUSCHI250201','Puerto de Long Beach','Puerto de Buenos Aires',79000.00,5700.00,790.00,85490.00,'En transito',NULL,'admin','2025-01-28 08:00:00','2025-02-01 10:00:00',14,1,16),
('EXP-2025-0003','2025-03-05','2025-04-20','2025-04-21','FOB','Maritimo','ONE','ONEU5678903','ONEUSCHI250305','Puerto de Los Angeles','Puerto de Yokohama',90000.00,8500.00,900.00,99400.00,'Entregado',NULL,'admin','2025-03-01 08:00:00','2025-04-23 10:00:00',22,3,33),
('EXP-2025-0004','2025-04-01','2025-05-20','2025-05-19','CIF','Maritimo','Hapag-Lloyd','HLXU6789014','HAPUSCHI250401','Puerto de New York','Puerto de El Pireo',105000.00,8100.00,1050.00,114150.00,'Entregado',NULL,'admin','2025-03-28 08:00:00','2025-05-21 10:00:00',20,1,28);

-- ============================================================
-- 11. ITEMS DE EXPORTACION
-- ============================================================
INSERT INTO items_exportacion (numero_linea, cantidad, unidad_medida, precio_unitario_usd, descuento_pct, subtotal_usd, peso_total_kg, lote, fecha_vencimiento, exportacion_id, producto_id) VALUES
-- EXP-2021-0001 -> Mexico
(1,10000.00,'LATA',2.50,0.00,25000.00,3800.00,'LOT-210101','2022-01-31',1,3),
(2,5000.00,'LATA',3.80,0.00,19000.00,3600.00,'LOT-210102','2022-01-31',1,4),
(3,1800.00,'LATA',2.50,5.00,4275.00,684.00,'LOT-210103','2022-01-31',1,1),
-- EXP-2021-0002 -> Peru
(1,8000.00,'LATA',2.50,0.00,20000.00,3040.00,'LOT-210201','2022-02-28',2,9),
(2,4000.00,'LATA',3.80,0.00,15200.00,2880.00,'LOT-210202','2022-02-28',2,10),
-- EXP-2021-0003 -> Brasil
(1,12000.00,'LATA',2.50,5.00,28500.00,4560.00,'LOT-210301','2022-03-31',3,11),
(2,6000.00,'LATA',3.80,5.00,21660.00,4320.00,'LOT-210302','2022-03-31',3,12),
(3,2000.00,'LATA',3.00,0.00,6000.00,760.00,'LOT-210303','2022-03-31',3,13),
(4,1500.00,'LATA',4.50,0.00,6750.00,1080.00,'LOT-210304','2022-03-31',3,14),
-- EXP-2021-0004 -> Chile
(1,7500.00,'LATA',2.50,0.00,18750.00,2850.00,'LOT-210401','2022-04-30',4,5),
(2,4000.00,'LATA',3.80,0.00,15200.00,2880.00,'LOT-210402','2022-04-30',4,6),
(3,2000.00,'LATA',3.00,5.00,5700.00,760.00,'LOT-210403','2022-04-30',4,13),
-- EXP-2021-0005 -> Argentina
(1,9000.00,'LATA',2.50,0.00,22500.00,3420.00,'LOT-210501','2022-05-31',5,7),
(2,5000.00,'LATA',3.80,0.00,19000.00,3600.00,'LOT-210502','2022-05-31',5,8),
(3,3500.00,'LATA',3.00,5.00,9975.00,1330.00,'LOT-210503','2022-05-31',5,13),
-- EXP-2021-0006 -> Colombia (aereo)
(1,4000.00,'LATA',2.50,0.00,10000.00,1520.00,'LOT-210601','2022-04-30',6,1),
(2,2000.00,'LATA',3.80,0.00,7600.00,1440.00,'LOT-210602','2022-04-30',6,2),
-- EXP-2021-0007 -> UK
(1,12000.00,'LATA',2.50,3.00,29100.00,4560.00,'LOT-210701','2022-05-31',7,15),
(2,6000.00,'LATA',3.80,3.00,22116.00,4320.00,'LOT-210702','2022-05-31',7,16),
(3,4000.00,'LATA',3.00,0.00,12000.00,1520.00,'LOT-210703','2022-05-31',7,13),
-- EXP-2021-0008 -> Alemania
(1,15000.00,'LATA',2.50,5.00,35625.00,5700.00,'LOT-210801','2022-06-30',8,17),
(2,8000.00,'LATA',3.80,5.00,28880.00,5760.00,'LOT-210802','2022-06-30',8,18),
(3,4000.00,'LATA',3.00,0.00,12000.00,1520.00,'LOT-210803','2022-06-30',8,13),
(4,2000.00,'LATA',4.50,0.00,9000.00,1440.00,'LOT-210804','2022-06-30',8,14),
-- EXP-2021-0009 -> Japon
(1,10000.00,'LATA',3.00,5.00,28500.00,3800.00,'LOT-210901','2022-07-31',9,13),
(2,5000.00,'LATA',4.50,5.00,21375.00,3600.00,'LOT-210902','2022-07-31',9,14),
-- EXP-2021-0010 -> Australia
(1,9000.00,'LATA',2.50,3.00,21825.00,3420.00,'LOT-211001','2022-08-31',10,19),
(2,5000.00,'LATA',3.80,3.00,18430.00,3600.00,'LOT-211002','2022-08-31',10,20),
-- Exportaciones 2022 (seleccion items clave)
(1,11000.00,'LATA',2.50,0.00,27500.00,4180.00,'LOT-220101','2023-01-31',13,3),
(2,6000.00,'LATA',3.80,0.00,22800.00,4320.00,'LOT-220102','2023-01-31',13,4),
(3,2500.00,'LATA',3.00,0.00,7500.00,950.00,'LOT-220103','2023-01-31',13,13),
(1,9000.00,'LATA',2.50,3.00,21825.00,3420.00,'LOT-220201','2023-02-28',14,11),
(2,5000.00,'LATA',3.80,3.00,18430.00,3600.00,'LOT-220202','2023-02-28',14,12),
(1,14000.00,'LATA',2.50,5.00,33250.00,5320.00,'LOT-220301','2023-03-31',15,15),
(2,7000.00,'LATA',3.80,5.00,25270.00,5040.00,'LOT-220302','2023-03-31',15,16),
(3,3000.00,'LATA',4.50,0.00,13500.00,2160.00,'LOT-220303','2023-03-31',15,14),
-- Exportaciones 2023-2025 (resumen items)
(1,13000.00,'LATA',2.50,3.00,31525.00,4940.00,'LOT-230101','2024-01-31',22,3),
(2,7000.00,'LATA',3.80,3.00,25774.00,5040.00,'LOT-230102','2024-01-31',22,4),
(3,3000.00,'LATA',3.00,0.00,9000.00,1140.00,'LOT-230103','2024-01-31',22,13),
(1,16000.00,'LATA',2.50,5.00,38000.00,6080.00,'LOT-230201','2024-02-28',23,15),
(2,9000.00,'LATA',3.80,5.00,32490.00,6480.00,'LOT-230202','2024-02-28',23,16),
(3,4000.00,'LATA',2.20,0.00,8800.00,1500.00,'LOT-230203','2024-02-28',23,21),
(1,12000.00,'LATA',2.50,0.00,30000.00,4560.00,'LOT-240101','2025-01-31',32,3),
(2,7000.00,'LATA',3.80,0.00,26600.00,5040.00,'LOT-240102','2025-01-31',32,4),
(3,3000.00,'LATA',3.00,0.00,9000.00,1140.00,'LOT-240103','2025-01-31',32,13),
(1,18000.00,'LATA',2.50,5.00,42750.00,6840.00,'LOT-240201','2025-02-28',33,15),
(2,10000.00,'LATA',3.80,5.00,36100.00,7200.00,'LOT-240202','2025-02-28',33,16),
(3,5000.00,'LATA',2.20,0.00,11000.00,1875.00,'LOT-240203','2025-02-28',33,21);

-- ============================================================
-- 12. DOCUMENTOS ADUANEROS
-- ============================================================
INSERT INTO documentos_aduaneros (tipo_documento, numero_documento, entidad_emisora, fecha_emision, fecha_vencimiento, archivo_url, estado, observaciones, fecha_registro, exportacion_id) VALUES
('Factura Comercial','INV-2021-0001','Phusion Projects LLC','2021-01-14',NULL,'https://docs.phusion.com/inv2021001.pdf','Vigente',NULL,CURRENT_TIMESTAMP,1),
('Certificado de Origen','CO-2021-0001','U.S. Chamber of Commerce','2021-01-14','2022-01-14','https://docs.phusion.com/co2021001.pdf','Vigente',NULL,CURRENT_TIMESTAMP,1),
('Packing List','PL-2021-0001','Phusion Projects LLC','2021-01-14',NULL,'https://docs.phusion.com/pl2021001.pdf','Vigente',NULL,CURRENT_TIMESTAMP,1),
('Bill of Lading','BL-MAEUSC210115','Maersk Line','2021-01-15',NULL,'https://docs.phusion.com/bl2021001.pdf','Vigente',NULL,CURRENT_TIMESTAMP,1),
('Certificado Sanitario','CS-2021-0001','FDA USA','2021-01-10','2022-01-10','https://docs.phusion.com/cs2021001.pdf','Vigente',NULL,CURRENT_TIMESTAMP,1),
('Factura Comercial','INV-2021-0002','Phusion Projects LLC','2021-01-30',NULL,'https://docs.phusion.com/inv2021002.pdf','Vigente',NULL,CURRENT_TIMESTAMP,2),
('Bill of Lading','BL-MSCUSC210201','MSC','2021-02-01',NULL,'https://docs.phusion.com/bl2021002.pdf','Vigente',NULL,CURRENT_TIMESTAMP,2),
('Certificado de Origen','CO-2021-0002','U.S. Chamber of Commerce','2021-01-30','2022-01-30','https://docs.phusion.com/co2021002.pdf','Vigente',NULL,CURRENT_TIMESTAMP,2),
('Factura Comercial','INV-2021-0003','Phusion Projects LLC','2021-02-14',NULL,'https://docs.phusion.com/inv2021003.pdf','Vigente',NULL,CURRENT_TIMESTAMP,3),
('Bill of Lading','BL-EVGUSC210215','Evergreen','2021-02-15',NULL,'https://docs.phusion.com/bl2021003.pdf','Vigente',NULL,CURRENT_TIMESTAMP,3),
('Factura Comercial','INV-2022-0001','Phusion Projects LLC','2022-01-19',NULL,'https://docs.phusion.com/inv2022001.pdf','Vigente',NULL,CURRENT_TIMESTAMP,13),
('Bill of Lading','BL-CMAUSC220120','CMA CGM','2022-01-20',NULL,'https://docs.phusion.com/bl2022001.pdf','Vigente',NULL,CURRENT_TIMESTAMP,13),
('Certificado de Origen','CO-2022-0001','U.S. Chamber of Commerce','2022-01-19','2023-01-19','https://docs.phusion.com/co2022001.pdf','Vigente',NULL,CURRENT_TIMESTAMP,13),
('Factura Comercial','INV-2023-0001','Phusion Projects LLC','2023-01-09',NULL,'https://docs.phusion.com/inv2023001.pdf','Vigente',NULL,CURRENT_TIMESTAMP,22),
('Bill of Lading','BL-MAEUSC230110','Maersk Line','2023-01-10',NULL,'https://docs.phusion.com/bl2023001.pdf','Vigente',NULL,CURRENT_TIMESTAMP,22),
('Factura Comercial','INV-2024-0001','Phusion Projects LLC','2024-01-14',NULL,'https://docs.phusion.com/inv2024001.pdf','Vigente',NULL,CURRENT_TIMESTAMP,32),
('Bill of Lading','BL-MAEUSC240115','Maersk Line','2024-01-15',NULL,'https://docs.phusion.com/bl2024001.pdf','Vigente',NULL,CURRENT_TIMESTAMP,32),
('Factura Comercial','INV-2025-0001','Phusion Projects LLC','2025-01-09',NULL,'https://docs.phusion.com/inv2025001.pdf','En proceso',NULL,CURRENT_TIMESTAMP,36);

-- ============================================================
-- 13. VENTAS HISTORICAS COMERCIALES 2021-2025
-- ============================================================
INSERT INTO comercial_venta_historica (id, fecha_venta, cantidad_unidades, precio_unitario_usd, total_venta_usd, canal_venta, creado_en, distribuidor_id, producto_id) VALUES
-- 2021 Q1
('VH2021Q1MX01','2021-01-31',15000,2.50,37500.00,'Mayorista',CURRENT_TIMESTAMP,2,3),
('VH2021Q1MX02','2021-01-31',8000,3.80,30400.00,'Mayorista',CURRENT_TIMESTAMP,2,4),
('VH2021Q1PE01','2021-02-28',10000,2.50,25000.00,'Mayorista',CURRENT_TIMESTAMP,11,9),
('VH2021Q1PE02','2021-02-28',5000,3.80,19000.00,'Mayorista',CURRENT_TIMESTAMP,11,10),
('VH2021Q1BR01','2021-03-31',18000,2.50,45000.00,'Mayorista',CURRENT_TIMESTAMP,15,11),
('VH2021Q1BR02','2021-03-31',9000,3.80,34200.00,'Mayorista',CURRENT_TIMESTAMP,15,12),
-- 2021 Q2
('VH2021Q2CL01','2021-04-30',9000,2.50,22500.00,'Mayorista',CURRENT_TIMESTAMP,13,5),
('VH2021Q2CL02','2021-04-30',4500,3.80,17100.00,'Mayorista',CURRENT_TIMESTAMP,13,6),
('VH2021Q2AR01','2021-05-31',11000,2.50,27500.00,'Mayorista',CURRENT_TIMESTAMP,14,7),
('VH2021Q2AR02','2021-05-31',6000,3.80,22800.00,'Mayorista',CURRENT_TIMESTAMP,14,8),
('VH2021Q2CO01','2021-06-30',5000,2.50,12500.00,'Mayorista',CURRENT_TIMESTAMP,9,1),
('VH2021Q2CO02','2021-06-30',2500,3.80,9500.00,'Mayorista',CURRENT_TIMESTAMP,9,2),
-- 2021 Q3
('VH2021Q3GB01','2021-07-31',14000,2.50,35000.00,'Mayorista',CURRENT_TIMESTAMP,18,15),
('VH2021Q3GB02','2021-07-31',7000,3.80,26600.00,'Mayorista',CURRENT_TIMESTAMP,18,16),
('VH2021Q3DE01','2021-08-31',18000,2.50,45000.00,'Mayorista',CURRENT_TIMESTAMP,19,17),
('VH2021Q3DE02','2021-08-31',9000,3.80,34200.00,'Mayorista',CURRENT_TIMESTAMP,19,18),
('VH2021Q3JP01','2021-09-30',12000,3.00,36000.00,'Mayorista',CURRENT_TIMESTAMP,22,13),
-- 2021 Q4
('VH2021Q4AU01','2021-10-31',10000,2.50,25000.00,'Mayorista',CURRENT_TIMESTAMP,21,19),
('VH2021Q4AU02','2021-10-31',5000,3.80,19000.00,'Mayorista',CURRENT_TIMESTAMP,21,20),
('VH2021Q4ES01','2021-11-30',8000,2.50,20000.00,'Mayorista',CURRENT_TIMESTAMP,20,15),
('VH2021Q4DO01','2021-12-31',4500,2.50,11250.00,'Mayorista',CURRENT_TIMESTAMP,16,1),
('VH2021Q4ZA01','2021-12-31',6000,2.50,15000.00,'Mayorista',CURRENT_TIMESTAMP,23,7),
-- 2022 Q1
('VH2022Q1MX01','2022-01-31',16000,2.50,40000.00,'Mayorista',CURRENT_TIMESTAMP,2,3),
('VH2022Q1MX02','2022-01-31',9000,3.80,34200.00,'Mayorista',CURRENT_TIMESTAMP,2,4),
('VH2022Q1BR01','2022-02-28',20000,2.50,50000.00,'Mayorista',CURRENT_TIMESTAMP,15,15),
('VH2022Q1BR02','2022-02-28',10000,3.80,38000.00,'Mayorista',CURRENT_TIMESTAMP,15,16),
('VH2022Q1AR01','2022-03-31',13000,2.50,32500.00,'Mayorista',CURRENT_TIMESTAMP,14,7),
-- 2022 Q2
('VH2022Q2DE01','2022-04-30',22000,2.50,55000.00,'Mayorista',CURRENT_TIMESTAMP,19,17),
('VH2022Q2DE02','2022-04-30',11000,3.80,41800.00,'Mayorista',CURRENT_TIMESTAMP,19,18),
('VH2022Q2AU01','2022-05-31',12000,2.50,30000.00,'Mayorista',CURRENT_TIMESTAMP,21,19),
('VH2022Q2GB01','2022-06-30',15000,2.50,37500.00,'Mayorista',CURRENT_TIMESTAMP,18,15),
-- 2022 Q3
('VH2022Q3JP01','2022-07-31',14000,3.00,42000.00,'Mayorista',CURRENT_TIMESTAMP,22,13),
('VH2022Q3JP02','2022-07-31',7000,4.50,31500.00,'Mayorista',CURRENT_TIMESTAMP,22,14),
('VH2022Q3CL01','2022-08-31',10000,2.50,25000.00,'Mayorista',CURRENT_TIMESTAMP,13,5),
('VH2022Q3ZA01','2022-09-30',8000,2.50,20000.00,'Mayorista',CURRENT_TIMESTAMP,23,7),
-- 2022 Q4
('VH2022Q4MX01','2022-10-31',18000,2.50,45000.00,'Mayorista',CURRENT_TIMESTAMP,2,3),
('VH2022Q4PE01','2022-11-30',12000,2.50,30000.00,'Mayorista',CURRENT_TIMESTAMP,11,9),
('VH2022Q4BR01','2022-12-31',24000,2.50,60000.00,'Mayorista',CURRENT_TIMESTAMP,15,11),
('VH2022Q4ES01','2022-12-31',10000,2.50,25000.00,'Mayorista',CURRENT_TIMESTAMP,20,15),
-- 2023 Q1
('VH2023Q1MX01','2023-01-31',19000,2.50,47500.00,'Mayorista',CURRENT_TIMESTAMP,2,3),
('VH2023Q1MX02','2023-01-31',10000,3.80,38000.00,'Mayorista',CURRENT_TIMESTAMP,2,4),
('VH2023Q1BR01','2023-02-28',25000,2.50,62500.00,'Mayorista',CURRENT_TIMESTAMP,15,15),
('VH2023Q1BR02','2023-02-28',13000,3.80,49400.00,'Mayorista',CURRENT_TIMESTAMP,15,16),
('VH2023Q1AR01','2023-03-31',16000,2.50,40000.00,'Mayorista',CURRENT_TIMESTAMP,14,7),
-- 2023 Q2
('VH2023Q2DE01','2023-04-30',26000,2.50,65000.00,'Mayorista',CURRENT_TIMESTAMP,19,17),
('VH2023Q2GB01','2023-05-31',18000,2.50,45000.00,'Mayorista',CURRENT_TIMESTAMP,18,15),
('VH2023Q2AU01','2023-06-30',14000,2.50,35000.00,'Mayorista',CURRENT_TIMESTAMP,21,19),
('VH2023Q2GLD01','2023-06-30',9000,3.00,27000.00,'Mayorista',CURRENT_TIMESTAMP,19,13),
-- 2023 Q3
('VH2023Q3JP01','2023-07-31',16000,3.00,48000.00,'Mayorista',CURRENT_TIMESTAMP,22,13),
('VH2023Q3CL01','2023-08-31',12000,2.50,30000.00,'Mayorista',CURRENT_TIMESTAMP,13,5),
('VH2023Q3CO01','2023-09-30',7000,2.50,17500.00,'Mayorista',CURRENT_TIMESTAMP,9,1),
-- 2023 Q4
('VH2023Q4MX01','2023-10-31',21000,2.50,52500.00,'Mayorista',CURRENT_TIMESTAMP,2,3),
('VH2023Q4BR01','2023-11-30',28000,2.50,70000.00,'Mayorista',CURRENT_TIMESTAMP,15,11),
('VH2023Q4ZA01','2023-12-31',10000,2.50,25000.00,'Mayorista',CURRENT_TIMESTAMP,23,7),
('VH2023Q4PH01','2023-12-31',6000,2.50,15000.00,'Mayorista',CURRENT_TIMESTAMP,24,1),
-- 2024 Q1
('VH2024Q1MX01','2024-01-31',22000,2.50,55000.00,'Mayorista',CURRENT_TIMESTAMP,2,3),
('VH2024Q1MX02','2024-01-31',12000,3.80,45600.00,'Mayorista',CURRENT_TIMESTAMP,2,4),
('VH2024Q1BR01','2024-02-29',30000,2.50,75000.00,'Mayorista',CURRENT_TIMESTAMP,15,15),
('VH2024Q1AR01','2024-03-31',18000,2.50,45000.00,'Mayorista',CURRENT_TIMESTAMP,14,7),
-- 2024 Q2
('VH2024Q2DE01','2024-04-30',29000,2.50,72500.00,'Mayorista',CURRENT_TIMESTAMP,19,17),
('VH2024Q2GB01','2024-05-31',20000,2.50,50000.00,'Mayorista',CURRENT_TIMESTAMP,18,15),
('VH2024Q2HSL01','2024-06-30',12000,2.20,26400.00,'Mayorista',CURRENT_TIMESTAMP,2,21),
('VH2024Q2HSL02','2024-06-30',8000,3.50,28000.00,'Mayorista',CURRENT_TIMESTAMP,19,22),
-- 2024 Q3
('VH2024Q3JP01','2024-07-31',18000,3.00,54000.00,'Mayorista',CURRENT_TIMESTAMP,22,13),
('VH2024Q3AU01','2024-08-31',17000,2.50,42500.00,'Mayorista',CURRENT_TIMESTAMP,21,19),
('VH2024Q3MX01','2024-09-30',25000,2.50,62500.00,'Mayorista',CURRENT_TIMESTAMP,2,3),
-- 2024 Q4
('VH2024Q4BR01','2024-10-31',35000,2.50,87500.00,'Mayorista',CURRENT_TIMESTAMP,15,11),
('VH2024Q4DE01','2024-11-30',32000,2.50,80000.00,'Mayorista',CURRENT_TIMESTAMP,19,17),
('VH2024Q4ES01','2024-12-31',15000,2.50,37500.00,'Mayorista',CURRENT_TIMESTAMP,20,15),
('VH2024Q4ZA01','2024-12-31',12000,2.50,30000.00,'Mayorista',CURRENT_TIMESTAMP,23,7),
-- 2025 Q1
('VH2025Q1MX01','2025-01-31',24000,2.50,60000.00,'Mayorista',CURRENT_TIMESTAMP,2,3),
('VH2025Q1BR01','2025-02-28',33000,2.50,82500.00,'Mayorista',CURRENT_TIMESTAMP,15,11),
('VH2025Q1JP01','2025-03-31',19000,3.00,57000.00,'Mayorista',CURRENT_TIMESTAMP,22,13),
('VH2025Q1AR01','2025-03-31',20000,2.50,50000.00,'Mayorista',CURRENT_TIMESTAMP,14,7);

-- ============================================================
-- 14. SELL-OUT (ventas al consumidor final, reportadas por distribuidores)
-- ============================================================
INSERT INTO sell_out (fecha, semana_iso, mes, anio, cantidad_vendida, unidad_medida, precio_venta_local, moneda_local, precio_venta_usd, stock_cierre, canal_venta, fuente_dato, fecha_registro, distribuidor_id, producto_id) VALUES
-- Mexico 2021
('2021-01-31',4,1,2021,12000.00,'LATA',49.00,'MXN',2.46,3500.00,'Retail/Off-trade','EDI',CURRENT_TIMESTAMP,2,3),
('2021-04-30',17,4,2021,14000.00,'LATA',49.00,'MXN',2.46,4200.00,'Retail/Off-trade','EDI',CURRENT_TIMESTAMP,2,3),
('2021-07-31',30,7,2021,16000.00,'LATA',49.00,'MXN',2.46,3800.00,'Retail/Off-trade','EDI',CURRENT_TIMESTAMP,2,3),
('2021-10-31',44,10,2021,17000.00,'LATA',49.00,'MXN',2.46,5000.00,'Retail/Off-trade','EDI',CURRENT_TIMESTAMP,2,3),
-- Mexico 2022
('2022-01-31',4,1,2022,15000.00,'LATA',52.00,'MXN',2.54,4000.00,'Retail/Off-trade','EDI',CURRENT_TIMESTAMP,2,3),
('2022-07-31',30,7,2022,18000.00,'LATA',52.00,'MXN',2.54,5500.00,'Retail/Off-trade','EDI',CURRENT_TIMESTAMP,2,3),
('2022-10-31',44,10,2022,20000.00,'LATA',52.00,'MXN',2.54,6000.00,'Retail/Off-trade','EDI',CURRENT_TIMESTAMP,2,3),
-- Mexico 2023
('2023-01-31',4,1,2023,18000.00,'LATA',55.00,'MXN',2.88,5000.00,'Retail/Off-trade','EDI',CURRENT_TIMESTAMP,2,3),
('2023-07-31',30,7,2023,22000.00,'LATA',55.00,'MXN',2.88,6500.00,'Retail/Off-trade','EDI',CURRENT_TIMESTAMP,2,3),
('2023-12-31',52,12,2023,25000.00,'LATA',55.00,'MXN',2.88,7000.00,'Retail/Off-trade','EDI',CURRENT_TIMESTAMP,2,3),
-- Mexico 2024
('2024-01-31',4,1,2024,20000.00,'LATA',59.00,'MXN',3.43,5500.00,'Retail/Off-trade','EDI',CURRENT_TIMESTAMP,2,3),
('2024-06-30',26,6,2024,24000.00,'LATA',59.00,'MXN',3.43,7000.00,'Retail/Off-trade','EDI',CURRENT_TIMESTAMP,2,3),
('2024-12-31',52,12,2024,28000.00,'LATA',59.00,'MXN',3.43,8000.00,'Retail/Off-trade','EDI',CURRENT_TIMESTAMP,2,3),
-- Brasil 2021
('2021-03-31',13,3,2021,15000.00,'LATA',13.50,'BRL',2.50,4500.00,'Retail/Off-trade','Portal',CURRENT_TIMESTAMP,15,11),
('2021-09-30',39,9,2021,18000.00,'LATA',13.50,'BRL',2.50,5000.00,'Retail/Off-trade','Portal',CURRENT_TIMESTAMP,15,11),
('2021-12-31',52,12,2021,22000.00,'LATA',13.50,'BRL',2.50,6000.00,'Retail/Off-trade','Portal',CURRENT_TIMESTAMP,15,11),
-- Brasil 2022
('2022-03-31',13,3,2022,20000.00,'LATA',14.00,'BRL',2.51,6000.00,'Retail/Off-trade','Portal',CURRENT_TIMESTAMP,15,11),
('2022-09-30',39,9,2022,24000.00,'LATA',14.00,'BRL',2.51,7000.00,'Retail/Off-trade','Portal',CURRENT_TIMESTAMP,15,11),
-- Brasil 2023
('2023-03-31',13,3,2023,26000.00,'LATA',15.00,'BRL',2.95,7500.00,'Retail/Off-trade','Portal',CURRENT_TIMESTAMP,15,11),
('2023-09-30',39,9,2023,30000.00,'LATA',15.00,'BRL',2.95,8500.00,'Retail/Off-trade','Portal',CURRENT_TIMESTAMP,15,11),
-- Brasil 2024
('2024-03-31',13,3,2024,32000.00,'LATA',16.00,'BRL',3.22,9000.00,'Retail/Off-trade','Portal',CURRENT_TIMESTAMP,15,11),
('2024-09-30',39,9,2024,38000.00,'LATA',16.00,'BRL',3.22,10000.00,'Retail/Off-trade','Portal',CURRENT_TIMESTAMP,15,11),
-- Alemania 2021
('2021-06-30',26,6,2021,16000.00,'LATA',3.20,'EUR',3.90,5000.00,'Retail/On-trade','Reporte Mensual',CURRENT_TIMESTAMP,19,17),
('2021-12-31',52,12,2021,20000.00,'LATA',3.20,'EUR',3.90,6000.00,'Retail/On-trade','Reporte Mensual',CURRENT_TIMESTAMP,19,17),
-- Alemania 2022
('2022-06-30',26,6,2022,22000.00,'LATA',3.50,'EUR',3.98,6500.00,'Retail/On-trade','Reporte Mensual',CURRENT_TIMESTAMP,19,17),
('2022-12-31',52,12,2022,26000.00,'LATA',3.50,'EUR',3.98,7500.00,'Retail/On-trade','Reporte Mensual',CURRENT_TIMESTAMP,19,17),
-- Alemania 2023
('2023-06-30',26,6,2023,28000.00,'LATA',3.80,'EUR',4.13,8000.00,'Retail/On-trade','Reporte Mensual',CURRENT_TIMESTAMP,19,17),
('2023-12-31',52,12,2023,32000.00,'LATA',3.80,'EUR',4.13,9000.00,'Retail/On-trade','Reporte Mensual',CURRENT_TIMESTAMP,19,17),
-- Japon 2022-2024
('2022-06-30',26,6,2022,12000.00,'LATA',450.00,'JPY',3.91,3800.00,'Retail/On-trade','Reporte Trimestral',CURRENT_TIMESTAMP,22,13),
('2023-06-30',26,6,2023,15000.00,'LATA',500.00,'JPY',3.85,4500.00,'Retail/On-trade','Reporte Trimestral',CURRENT_TIMESTAMP,22,13),
('2024-06-30',26,6,2024,18000.00,'LATA',550.00,'JPY',3.85,5500.00,'Retail/On-trade','Reporte Trimestral',CURRENT_TIMESTAMP,22,13),
-- Chile 2021-2024
('2021-06-30',26,6,2021,8000.00,'LATA',2100.00,'CLP',2.95,2500.00,'Retail/Off-trade','EDI',CURRENT_TIMESTAMP,13,5),
('2022-06-30',26,6,2022,9500.00,'LATA',2200.00,'CLP',2.75,3000.00,'Retail/Off-trade','EDI',CURRENT_TIMESTAMP,13,5),
('2023-06-30',26,6,2023,11000.00,'LATA',2400.00,'CLP',2.86,3500.00,'Retail/Off-trade','EDI',CURRENT_TIMESTAMP,13,5),
('2024-06-30',26,6,2024,13000.00,'LATA',2600.00,'CLP',2.68,4000.00,'Retail/Off-trade','EDI',CURRENT_TIMESTAMP,13,5),
-- Australia 2022-2024
('2022-09-30',39,9,2022,10000.00,'LATA',4.50,'AUD',3.28,3200.00,'Retail/Off-trade','Reporte',CURRENT_TIMESTAMP,21,19),
('2023-09-30',39,9,2023,13000.00,'LATA',4.80,'AUD',3.18,4000.00,'Retail/Off-trade','Reporte',CURRENT_TIMESTAMP,21,19),
('2024-09-30',39,9,2024,16000.00,'LATA',5.10,'AUD',3.35,5000.00,'Retail/Off-trade','Reporte',CURRENT_TIMESTAMP,21,19);

-- ============================================================
-- 15. CAMPANAS COMERCIALES
-- ============================================================
INSERT INTO comercial_campania (nombre, objetivo_ventas, presupuesto, fecha_inicio, fecha_fin, descripcion, canal, estado, ventas_generadas, conversion_rate, creado_en) VALUES
('Spring Break 2021 LATAM',500000.00,80000.00,'2021-02-15','2021-04-15','Campana de verano dirigida a universitarios latinoamericanos. Activaciones en playas de Mexico, Colombia y Brasil. Sampling y BTL.','Digital/BTL','Finalizada',548000.00,0.18,CURRENT_TIMESTAMP),
('Summer Slam USA 2021',1200000.00,200000.00,'2021-05-01','2021-08-31','Campana intensiva en mercado estadounidense. Social media (Instagram, TikTok), influencers, patrocinio festivales de musica.','Digital/Eventos','Finalizada',1380000.00,0.22,CURRENT_TIMESTAMP),
('Lanzamiento Four Loko Hard Seltzer LATAM 2021',300000.00,60000.00,'2021-06-01','2021-09-30','Lanzamiento oficial de linea Hard Seltzer en Mexico, Chile y Colombia. Degustaciones en puntos de venta y campana digital.','Digital/PDV','Finalizada',285000.00,0.14,CURRENT_TIMESTAMP),
('Back to School Promo LATAM Q3 2021',200000.00,35000.00,'2021-08-01','2021-09-30','Promocion de regreso a clases con packs 4x355ml a precio especial. Mercados: Mexico, Colombia, Peru.','Trade/Retail','Finalizada',225000.00,0.20,CURRENT_TIMESTAMP),
('Black Friday & Navidad Europa 2021',450000.00,75000.00,'2021-11-01','2021-12-31','Campana navidena en Alemania, Espana y UK. Packs regalo Gold + Watermelon, publicidad OOH y digital.','Digital/OOH','Finalizada',510000.00,0.19,CURRENT_TIMESTAMP),
('Carnaval Brasil 2022',400000.00,70000.00,'2022-01-15','2022-03-05','Patrocinio blocos de Carnaval en Rio y Salvador. Sampling masivo, activaciones BTL, influencers locales.','Eventos/BTL','Finalizada',468000.00,0.21,CURRENT_TIMESTAMP),
('Spring Fiesta Mexico 2022',600000.00,100000.00,'2022-03-01','2022-05-31','Campana Semana Santa y Mayo en Mexico. Activaciones en Cancun, Los Cabos, Puerto Vallarta. DOOH + digital.','Digital/OOH','Finalizada',682000.00,0.23,CURRENT_TIMESTAMP),
('Four Loko Gold Launch APAC 2022',350000.00,85000.00,'2022-04-01','2022-07-31','Lanzamiento Four Loko Gold en Japon y Australia. Trade shows, digital marketing, acuerdos con cadenas retail.','Digital/Trade','Finalizada',310000.00,0.15,CURRENT_TIMESTAMP),
('Festival Season Europe Summer 2022',550000.00,110000.00,'2022-06-01','2022-08-31','Patrocinio festivales de musica en Alemania, UK y Espana (Rock am Ring, Glastonbury, Mad Cool). Stands + sampling.','Eventos','Finalizada',630000.00,0.25,CURRENT_TIMESTAMP),
('Fin de Ano LATAM Sur 2022',480000.00,80000.00,'2022-11-01','2022-12-31','Campana navidena Argentina, Brasil, Chile. Packs holiday edition, DOOH y digital, descuentos trade.','Digital/Trade','Finalizada',545000.00,0.20,CURRENT_TIMESTAMP),
('Mardi Gras & Spring USA 2023',900000.00,150000.00,'2023-01-20','2023-04-30','Campana de temporada en USA. Patrocinio Mardi Gras New Orleans, activaciones en universidades Florida/Texas.','Eventos/Digital','Finalizada',1050000.00,0.26,CURRENT_TIMESTAMP),
('Carnaval Brasil 2023',450000.00,80000.00,'2023-01-20','2023-02-25','Segunda edicion Carnaval Brasil. Expansion a São Paulo, Recife y Florianopolis. Live streaming patrocinado.','Eventos/Digital','Finalizada',530000.00,0.24,CURRENT_TIMESTAMP),
('Copa America Launch LATAM 2023',700000.00,120000.00,'2023-06-01','2023-07-31','Campana durante Copa America. Activaciones en bares y estadios, digital con hashtag #TomaloConFourLoko.','Deportes/Digital','Finalizada',780000.00,0.22,CURRENT_TIMESTAMP),
('Four Loko Sour Apple & Strawberry Lemonade LATAM 2023',250000.00,50000.00,'2023-04-01','2023-06-30','Lanzamiento sabores Sour Apple y Strawberry Lemonade en Colombia, Peru y Bolivia.','Digital/PDV','Finalizada',195000.00,0.13,CURRENT_TIMESTAMP),
('Oktoberfest Promotion Germany 2023',500000.00,90000.00,'2023-09-01','2023-10-15','Patrocinio carpas en Oktoberfest Munich y festivales cerveceros en toda Alemania. Edicion especial etiqueta.','Eventos','Finalizada',580000.00,0.24,CURRENT_TIMESTAMP),
('Holiday Season Global 2023',800000.00,140000.00,'2023-11-01','2023-12-31','Campana navidena global simultanea: LATAM, Europa, APAC. Packs holiday Gold + Pineapple.','Digital/Trade','Finalizada',870000.00,0.21,CURRENT_TIMESTAMP),
('Super Bowl Weekend USA 2024',1500000.00,280000.00,'2024-01-15','2024-02-15','Campana Super Bowl LVIII. Digital + OOH en Las Vegas, NYC, Chicago. Colaboracion influencers deportivos.','Digital/OOH','Finalizada',1720000.00,0.27,CURRENT_TIMESTAMP),
('Carnival & Summer LATAM 2024',650000.00,115000.00,'2024-01-20','2024-03-31','Carnaval Brasil + verano LATAM. Expansion Uruguay y Paraguay. Live activations + TikTok challenges.','Eventos/Digital','Finalizada',740000.00,0.23,CURRENT_TIMESTAMP),
('Formula 1 Partnership LATAM 2024',600000.00,180000.00,'2024-04-01','2024-11-30','Patrocinio F1 GP Mexico, GP Brasil, GP Las Vegas. Hospitality, digital, activaciones circuito.','Deportes/Eventos','Finalizada',720000.00,0.25,CURRENT_TIMESTAMP),
('Hard Seltzer Push Europe 2024',400000.00,85000.00,'2024-05-01','2024-08-31','Campana Four Loko Hard Seltzer en mercados europeos (Alemania, Espana, UK). Posicionamiento healthy-ish.','Digital','Finalizada',380000.00,0.16,CURRENT_TIMESTAMP),
('Back to Uni Global 2024',450000.00,80000.00,'2024-08-01','2024-10-31','Campana universitaria global. Sampling en campus, redes sociales, promociones pack duo.','Digital/Campus','Finalizada',510000.00,0.22,CURRENT_TIMESTAMP),
('Holiday Season Global 2024',1000000.00,175000.00,'2024-11-01','2024-12-31','Campana navidena 2024. Edicion limitada Holiday Pack, colaboracion con artistas locales por mercado.','Digital/Trade','Finalizada',1150000.00,0.23,CURRENT_TIMESTAMP),
('Spring Break USA & LATAM 2025',800000.00,140000.00,'2025-01-20','2025-04-15','Campana Spring Break 2025. Activaciones Florida, Cancun, Cartagena. TikTok-first strategy.','Digital/Eventos','Activa',620000.00,0.19,CURRENT_TIMESTAMP),
('Copa America 2025 LATAM',700000.00,130000.00,'2025-03-01','2025-07-31','Patrocinio Copa America USA 2025. Digital, bares, estadios en mercados LATAM y USA.','Deportes/Digital','Activa',180000.00,0.08,CURRENT_TIMESTAMP);