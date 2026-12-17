// Mall Plaza Sur - Promociones Navidad, archivo 17-12-2026.
// 494 SKU con precio confirmado. 32 SKU pendientes no se publican para evitar precios incorrectos.
const productos = [
  {
    "sku": "AFECH03GBCA27",
    "nombre": "Alfombra EC tarell FringesGris 67*120 A27",
    "precioBase": 29990,
    "descuento": 35.0,
    "precioFinal": 19494,
    "categoria": "DECO HOGAR",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "AFECH03GPEA27",
    "nombre": "Alfombra EC tarell FringesGris 133*190 A27",
    "precioBase": 79990,
    "descuento": 30.0,
    "precioFinal": 55993,
    "categoria": "DECO HOGAR",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "AFECH06EMEA27",
    "nombre": "Alfombra EC Siena Natural 160*230 A27",
    "precioBase": 99990,
    "descuento": 30.0,
    "precioFinal": 69993,
    "categoria": "DECO HOGAR",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "AFECH07EBCA27",
    "nombre": "Alfombra EC Sense Beige 67*120 A27",
    "precioBase": 19990,
    "descuento": 30.0,
    "precioFinal": 13993,
    "categoria": "DECO HOGAR",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "AFECH07EMEA27",
    "nombre": "Alfombra EC Sense Beige 160*235 A27",
    "precioBase": 99990,
    "descuento": 30.0,
    "precioFinal": 69993,
    "categoria": "DECO HOGAR",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "AFECL04EBCA27",
    "nombre": "Alfombra EC Frame Fringes Beige 67*120 A27",
    "precioBase": 29990,
    "descuento": 35.0,
    "precioFinal": 19494,
    "categoria": "DECO HOGAR",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "AFECL04EPEA27",
    "nombre": "Alfombra EC Frame Fringes Beige 133*190 A27",
    "precioBase": 79990,
    "descuento": 30.0,
    "precioFinal": 55993,
    "categoria": "DECO HOGAR",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "ALCNBJA01A59Z",
    "nombre": "Alm Goose Down CN 15% 50*90",
    "precioBase": 49990,
    "descuento": 30.0,
    "precioFinal": 34993,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "ALCNBLA01A57Z",
    "nombre": "Alm CN Down Alternative MF 50*70 A15",
    "precioBase": 19990,
    "descuento": 30.0,
    "precioFinal": 13993,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "ALCNBLA01A59Z",
    "nombre": "Alm CN Down Alternative MF 50*90 A17",
    "precioBase": 24990,
    "descuento": 30.0,
    "precioFinal": 17493,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "ALCNBM002A57A",
    "nombre": "Alm CN 50%Pluma 50%Fibra FBlend 50*70 A25",
    "precioBase": 19990,
    "descuento": 40.0,
    "precioFinal": 11994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "ALCNBM002A59A",
    "nombre": "Alm CN 50%Pluma 50%Fibra FBlend 50*90 A25",
    "precioBase": 24990,
    "descuento": 40.0,
    "precioFinal": 14994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "ALCNBXA01A57Z",
    "nombre": "Alm CN 200H 100%Alg Fiber Balls 50*70 A00",
    "precioBase": 14990,
    "descuento": 40.0,
    "precioFinal": 8994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "ALCNBXA01A59Z",
    "nombre": "Alm CN 200H 100%Alg Fiber Balls 50*90 A00",
    "precioBase": 18990,
    "descuento": 40.0,
    "precioFinal": 11394,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "ALCNCBFIRA57X",
    "nombre": "Alm Fibra CN 144H WW Firm Support 50x70 Comp A00",
    "precioBase": 8990,
    "descuento": 15.0,
    "precioFinal": 7642,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "ALCNGDA01A57Z",
    "nombre": "Alm Fiber CN Premium Dobby 300H 100%Alg 50*70",
    "precioBase": 24990,
    "descuento": 30.0,
    "precioFinal": 17493,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "ALCNGDA01A59Z",
    "nombre": "Alm Fiber CN Premium Dobby 300H 100%Alg 50*90",
    "precioBase": 29990,
    "descuento": 30.0,
    "precioFinal": 20993,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "ALCNHD004A47A",
    "nombre": "Alm Viscoelastica CN Zen 40*70 A26",
    "precioBase": 57990,
    "descuento": 30.0,
    "precioFinal": 40593,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "ALCNHD005A47A",
    "nombre": "Alm Viscoelastica CN Green 40*70 A26",
    "precioBase": 59990,
    "descuento": 40.0,
    "precioFinal": 35994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "ALCNHD006A47A",
    "nombre": "Alm Viscoelastica CN Crystal 40*70 A26",
    "precioBase": 62990,
    "descuento": 30.0,
    "precioFinal": 44093,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "ALCNIKA01B53Z",
    "nombre": "Alm CN Gel Fresh Memory Foam 40X60 A24",
    "precioBase": 49990,
    "descuento": 45.0,
    "precioFinal": 27495,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "ALCNL01B57A26",
    "nombre": "Alm Goose Down CN 50% 50*70",
    "precioBase": 89990,
    "descuento": 30.0,
    "precioFinal": 62993,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "ALCNL01B59A26",
    "nombre": "Alm Goose Down CN 50% 50*90",
    "precioBase": 119990,
    "descuento": 30.0,
    "precioFinal": 83993,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "ALCNL02B57A27",
    "nombre": "Alm CN Pluma Ganso 70% 50*70 A27",
    "precioBase": 129990,
    "descuento": 25.0,
    "precioFinal": 97492,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "ALCNL02B59A27",
    "nombre": "Alm CN Pluma Ganso 70% 50*90 A27",
    "precioBase": 169990,
    "descuento": 25.0,
    "precioFinal": 127492,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "ALRSIKA01B66Z",
    "nombre": "Alm RS Techno Memory Foam Gel 66x43 A00",
    "precioBase": 79990,
    "descuento": 45.0,
    "precioFinal": 43994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "AREC006X20A26",
    "nombre": "Difusor EC 180ml Night Orchid A26",
    "precioBase": 18990,
    "descuento": 20.0,
    "precioFinal": 15192,
    "categoria": "AROMATIZADORES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "AREC007X20A26",
    "nombre": "Difusor EC 180ml Deep Fig A26",
    "precioBase": 18990,
    "descuento": 20.0,
    "precioFinal": 15192,
    "categoria": "AROMATIZADORES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "AREC008X20A26",
    "nombre": "Difusor EC 180ml Pure Verbena A26",
    "precioBase": 18990,
    "descuento": 20.0,
    "precioFinal": 15192,
    "categoria": "AROMATIZADORES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "AREC009X20A26",
    "nombre": "Difusor EC 180ml Herbal Citrus A26",
    "precioBase": 18990,
    "descuento": 20.0,
    "precioFinal": 15192,
    "categoria": "AROMATIZADORES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "AREC010X45A26",
    "nombre": "Room Spray EC 450ml Night Orchid A26",
    "precioBase": 16990,
    "descuento": 20.0,
    "precioFinal": 13592,
    "categoria": "AROMATIZADORES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "AREC011X45A26",
    "nombre": "Room Spray EC 450ml Deep Fig A26",
    "precioBase": 16990,
    "descuento": 20.0,
    "precioFinal": 13592,
    "categoria": "AROMATIZADORES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "AREC012X45A26",
    "nombre": "Room Spray EC 450ml Pure Verbena A26",
    "precioBase": 16990,
    "descuento": 20.0,
    "precioFinal": 13592,
    "categoria": "AROMATIZADORES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "AREC013X45A26",
    "nombre": "Room Spray EC 450ml Herbal Citrus A26",
    "precioBase": 16990,
    "descuento": 20.0,
    "precioFinal": 13592,
    "categoria": "AROMATIZADORES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "AREC014X45A26",
    "nombre": "Room Spray EC 450ml Paradise Marigold A26",
    "precioBase": 16990,
    "descuento": 20.0,
    "precioFinal": 13592,
    "categoria": "AROMATIZADORES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "ARECDF009008A",
    "nombre": "Aromatizador EC 150ML Difusor Santal Breeze A26",
    "precioBase": 22990,
    "descuento": 20.0,
    "precioFinal": 18392,
    "categoria": "AROMATIZADORES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "ARECDF011010A",
    "nombre": "Aromatizador EC 150ML Difusor French Tree A26",
    "precioBase": 22990,
    "descuento": 20.0,
    "precioFinal": 18392,
    "categoria": "AROMATIZADORES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "ARECSP008001A",
    "nombre": "Room Spray EC 500ML  Limón Verbena A25",
    "precioBase": 19990,
    "descuento": 20.0,
    "precioFinal": 15992,
    "categoria": "AROMATIZADORES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "ARECSP008003A",
    "nombre": "Room Spray EC 500ML  French Tree A25",
    "precioBase": 19990,
    "descuento": 20.0,
    "precioFinal": 15992,
    "categoria": "AROMATIZADORES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "ARECSP008004A",
    "nombre": "Room Spray EC 500ML  Santal Breeze A25",
    "precioBase": 19990,
    "descuento": 20.0,
    "precioFinal": 15992,
    "categoria": "AROMATIZADORES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "ARECSP008007A",
    "nombre": "Room Spray EC 500ML Frutal Velvet Peony A26",
    "precioBase": 19990,
    "descuento": 20.0,
    "precioFinal": 15992,
    "categoria": "AROMATIZADORES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "ATCNN07B49A26",
    "nombre": "Alm CN By Gomarco Nucol Soft 40*75 A26",
    "precioBase": 129990,
    "descuento": 25.0,
    "precioFinal": 97492,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "BPCNE02WPES27",
    "nombre": "Playa Bolso Inf CN Velour Estamp Flash 70*140 S27",
    "precioBase": 12990,
    "descuento": 50.0,
    "precioFinal": 6495,
    "categoria": "TOALLAS PLAYA VELOUR",
    "marca": "CANNON"
  },
  {
    "sku": "BPCNL01S0MS27",
    "nombre": "Playa Bolso CN 380g MF Fluor Coral 80*160 S27",
    "precioBase": 16990,
    "descuento": 50.0,
    "precioFinal": 8495,
    "categoria": "TOALLAS PLAYA MICROFIBRA",
    "marca": "CANNON"
  },
  {
    "sku": "CACNBG002020X",
    "nombre": "Cama CN Hybrid Wool 2.0 (200cm) A23",
    "precioBase": 999990,
    "descuento": 35.0,
    "precioFinal": 649994,
    "categoria": "CAMAS Y COLCHONES",
    "marca": "CANNON"
  },
  {
    "sku": "CACNBG009P20X",
    "nombre": "Cama CN Calm 2.0 (200cm) A22",
    "precioBase": 579990,
    "descuento": 40.0,
    "precioFinal": 347994,
    "categoria": "CAMAS Y COLCHONES",
    "marca": "CANNON"
  },
  {
    "sku": "CACNBG010P20X",
    "nombre": "Cama CN Silence 2.0 (200cm) A22",
    "precioBase": 709990,
    "descuento": 35.0,
    "precioFinal": 461494,
    "categoria": "CAMAS Y COLCHONES",
    "marca": "CANNON"
  },
  {
    "sku": "CACNBG044P20X",
    "nombre": "Cama CN Atelier 2.0 (200cm) A24",
    "precioBase": 1999990,
    "descuento": 15.0,
    "precioFinal": 1699992,
    "categoria": "CAMAS Y COLCHONES",
    "marca": "CANNON"
  },
  {
    "sku": "CACNL02G20A27",
    "nombre": "Cama CN Hybrid Cotton 2.0 (200cm) A27",
    "precioBase": 799990,
    "descuento": 40.0,
    "precioFinal": 479994,
    "categoria": "CAMAS Y COLCHONES",
    "marca": "CANNON"
  },
  {
    "sku": "CACNL02Z25A26",
    "nombre": "Cama CN Nucol Adapt Sac 2.5 A26",
    "precioBase": 2999990,
    "descuento": 30.0,
    "precioFinal": 2099993,
    "categoria": "CAMAS Y COLCHONES",
    "marca": "CANNON"
  },
  {
    "sku": "CACNL03Z25A26",
    "nombre": "Cama CN Nucol Premium Soft 2.5 A26",
    "precioBase": 3999990,
    "descuento": 30.0,
    "precioFinal": 2799993,
    "categoria": "CAMAS Y COLCHONES",
    "marca": "CANNON"
  },
  {
    "sku": "CACNL04G20A27",
    "nombre": "Cama CN Hybrid Wool 2.0 (200cm) A27",
    "precioBase": 999990,
    "descuento": 35.0,
    "precioFinal": 649994,
    "categoria": "CAMAS Y COLCHONES",
    "marca": "CANNON"
  },
  {
    "sku": "CACNL05G20A27",
    "nombre": "Cama CN Silence 2.0 (200cm) A27",
    "precioBase": 709990,
    "descuento": 35.0,
    "precioFinal": 461494,
    "categoria": "CAMAS Y COLCHONES",
    "marca": "CANNON"
  },
  {
    "sku": "CACNL06G20A27",
    "nombre": "Cama CN Calm 2.0 (200cm) A27",
    "precioBase": 579990,
    "descuento": 40.0,
    "precioFinal": 347994,
    "categoria": "CAMAS Y COLCHONES",
    "marca": "CANNON"
  },
  {
    "sku": "CACNL11G20A26",
    "nombre": "Cama CN Hybrid Cotton 2.0 (200cm) A26",
    "precioBase": 799990,
    "descuento": 40.0,
    "precioFinal": 479994,
    "categoria": "CAMAS Y COLCHONES",
    "marca": "CANNON"
  },
  {
    "sku": "CACNL45G20A26",
    "nombre": "Cama CN Euro Calm Dual 2.0 (200cm) A26",
    "precioBase": 659990,
    "descuento": 40.0,
    "precioFinal": 395994,
    "categoria": "CAMAS Y COLCHONES",
    "marca": "CANNON"
  },
  {
    "sku": "CCCNBNA01P25Z",
    "nombre": "Cubrecolchon Pluma CN Gdown 70% Topper 2.5",
    "precioBase": 249990,
    "descuento": 30.0,
    "precioFinal": 174993,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "CCCNBOA01P10Z",
    "nombre": "Cubrecolchon CN Down Alter 100%C Topper 1.0",
    "precioBase": 79990,
    "descuento": 40.0,
    "precioFinal": 47994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "CCCNBOA01P15Z",
    "nombre": "Cubrecolchon CN Down Alter 100%C Topper 1.5",
    "precioBase": 89990,
    "descuento": 35.0,
    "precioFinal": 58494,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "CCCNBOA01P25Z",
    "nombre": "Cubrecolchon CN Down Alter 100%C Topper 2.5",
    "precioBase": 119990,
    "descuento": 35.0,
    "precioFinal": 77994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "CCCNBOA01P30Z",
    "nombre": "Cubrecolchon CN Down Alter 100%C Topper 3.0",
    "precioBase": 129990,
    "descuento": 30.0,
    "precioFinal": 90993,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "CCCNBWA01P10Z",
    "nombre": "Prot Colchon CN 40%Tencel Waterproof 1.0 A19",
    "precioBase": 34990,
    "descuento": 30.0,
    "precioFinal": 24493,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "CCCNBWA01P15Z",
    "nombre": "Prot Colchon CN 40%Tencel Waterproof 1.5 A19",
    "precioBase": 44990,
    "descuento": 30.0,
    "precioFinal": 31493,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "CCCNBWA01P20Z",
    "nombre": "Prot Colchon CN 40%Tencel Waterproof 2.0 A19",
    "precioBase": 54990,
    "descuento": 35.0,
    "precioFinal": 35744,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "CCCNBWA01P25Z",
    "nombre": "Prot Colchon CN 40%Tencel Waterproof 2.5 A19",
    "precioBase": 64990,
    "descuento": 30.0,
    "precioFinal": 45493,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "CCCNBWA01P30Z",
    "nombre": "Prot Colchon CN 40%Tencel Waterproof 3.0 A22",
    "precioBase": 74990,
    "descuento": 40.0,
    "precioFinal": 44994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "CCECBAA01P10F",
    "nombre": "Cubrecolchon EC 50%Alg c/vivo 1.0 A22",
    "precioBase": 19990,
    "descuento": 40.0,
    "precioFinal": 11994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "CCECBAA01P15F",
    "nombre": "Cubrecolchon EC 50%Alg c/vivo 1.5 A22",
    "precioBase": 22990,
    "descuento": 40.0,
    "precioFinal": 13794,
    "categoria": "TEXTIL TECNICOS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "CCECBAA01P20F",
    "nombre": "Cubrecolchon EC 50%Alg c/vivo 2.0 A22",
    "precioBase": 26990,
    "descuento": 35.0,
    "precioFinal": 17544,
    "categoria": "TEXTIL TECNICOS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "CCECBAA01P25F",
    "nombre": "Cubrecolchon EC 50%Alg c/vivo 2.5 A22",
    "precioBase": 32990,
    "descuento": 35.0,
    "precioFinal": 21444,
    "categoria": "TEXTIL TECNICOS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "CCECBAA01P30F",
    "nombre": "Cubrecolchon EC 50%Alg c/vivo 3.0 A22",
    "precioBase": 34990,
    "descuento": 35.0,
    "precioFinal": 22744,
    "categoria": "TEXTIL TECNICOS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "CJCNE02WGRA27",
    "nombre": "Cojin CN 100%Lino Estamp Bali 50*50 A27",
    "precioBase": 38990,
    "descuento": 40.0,
    "precioFinal": 23394,
    "categoria": "COJINES",
    "marca": "CANNON"
  },
  {
    "sku": "CJCNE05VGRA27",
    "nombre": "Cojin CN 100%Lino Sage 60*60 A27",
    "precioBase": 38990,
    "descuento": 40.0,
    "precioFinal": 23394,
    "categoria": "COJINES",
    "marca": "CANNON"
  },
  {
    "sku": "CJCNL01EGRA27",
    "nombre": "Cojin CN 100%Alg Liso Laos Beige 50*50 A27",
    "precioBase": 19990,
    "descuento": 40.0,
    "precioFinal": 11994,
    "categoria": "COJINES",
    "marca": "CANNON"
  },
  {
    "sku": "CJCNL01EMEA27",
    "nombre": "Cojin CN 100%Lino Crudo 40*80 A27",
    "precioBase": 38990,
    "descuento": 40.0,
    "precioFinal": 23394,
    "categoria": "COJINES",
    "marca": "CANNON"
  },
  {
    "sku": "CJCNL01VGRA27",
    "nombre": "Cojin CN 100%Alg Liso Laos Slate 50*50 A27",
    "precioBase": 19990,
    "descuento": 40.0,
    "precioFinal": 11994,
    "categoria": "COJINES",
    "marca": "CANNON"
  },
  {
    "sku": "CJCNL01ZGRA27",
    "nombre": "Cojin CN 100%Alg Liso Laos Denim 50*50 A27",
    "precioBase": 19990,
    "descuento": 40.0,
    "precioFinal": 11994,
    "categoria": "COJINES",
    "marca": "CANNON"
  },
  {
    "sku": "CJCNL03GMEA27",
    "nombre": "Cojin CN 100%Lino Iron 40*80 A27",
    "precioBase": 38990,
    "descuento": 40.0,
    "precioFinal": 23394,
    "categoria": "COJINES",
    "marca": "CANNON"
  },
  {
    "sku": "CJCNL03SGRA27",
    "nombre": "Cojin CN 100%Lino Rose 60*60 A27",
    "precioBase": 38990,
    "descuento": 40.0,
    "precioFinal": 23394,
    "categoria": "COJINES",
    "marca": "CANNON"
  },
  {
    "sku": "CJECE01WPEA27",
    "nombre": "Cojin EC 100%Alg Estamp Aurelia 40*60 A27",
    "precioBase": 18990,
    "descuento": 30.0,
    "precioFinal": 13293,
    "categoria": "COJINES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "CJECE02WPEA27",
    "nombre": "Cojin EC 100%Alg Estamp Cordelia 40*60 A27",
    "precioBase": 18990,
    "descuento": 30.0,
    "precioFinal": 13293,
    "categoria": "COJINES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "CTCNE01W89A27",
    "nombre": "Cortina Baño CN 100%Alg Estamp Hanoi 180*190 A27",
    "precioBase": 26990,
    "descuento": 30.0,
    "precioFinal": 18893,
    "categoria": "CORTINAS BAÑO",
    "marca": "CANNON"
  },
  {
    "sku": "CTCNE02W89A27",
    "nombre": "Cortina Baño CN 100%Alg Estamp Kuala 180*190 A27",
    "precioBase": 26990,
    "descuento": 30.0,
    "precioFinal": 18893,
    "categoria": "CORTINAS BAÑO",
    "marca": "CANNON"
  },
  {
    "sku": "CTCNE04W89A27",
    "nombre": "Cortina Baño CN 100%Alg Estamp Manila 180*190 A27",
    "precioBase": 26990,
    "descuento": 30.0,
    "precioFinal": 18893,
    "categoria": "CORTINAS BAÑO",
    "marca": "CANNON"
  },
  {
    "sku": "CURSL03F20A27",
    "nombre": "Cubrecama RS 100%Alg Matelasse Maria Taupe 2.0 A27",
    "precioBase": 92990,
    "descuento": 30.0,
    "precioFinal": 65093,
    "categoria": "CUBRECAMA",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "CURSL03F25A27",
    "nombre": "Cubrecama RS 100%Alg Matelasse Maria Taupe 2.5 A27",
    "precioBase": 102990,
    "descuento": 30.0,
    "precioFinal": 72093,
    "categoria": "CUBRECAMA",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "CURSL03G20A27",
    "nombre": "Cubrecama RS 100%Alg Matelasse Maria Gray 2.0 A27",
    "precioBase": 92990,
    "descuento": 30.0,
    "precioFinal": 65093,
    "categoria": "CUBRECAMA",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "CURSL03G25A27",
    "nombre": "Cubrecama RS 100%Alg Matelasse Maria Gray 2.5 A27",
    "precioBase": 102990,
    "descuento": 30.0,
    "precioFinal": 72093,
    "categoria": "CUBRECAMA",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "DUCNL04B15A26",
    "nombre": "Plumon Tecnico MFI CN Down Alternative 1.5 A26",
    "precioBase": 89990,
    "descuento": 40.0,
    "precioFinal": 53994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "DUCNL04B25A26",
    "nombre": "Plumon Tecnico MFI CN Down Alternative 2.5 A26",
    "precioBase": 119990,
    "descuento": 30.0,
    "precioFinal": 83993,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "FARSBH002A59Z",
    "nombre": "Fda Alm RS 300H 100%Alg Liso Sand 52*91 A24",
    "precioBase": 12990,
    "descuento": 40.0,
    "precioFinal": 7794,
    "categoria": "FUNDA DE ALMOHADAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "FARSBH003A59Z",
    "nombre": "Fda Alm RS 300H 100%Alg Liso Fog 52*91 A24",
    "precioBase": 12990,
    "descuento": 40.0,
    "precioFinal": 7794,
    "categoria": "FUNDA DE ALMOHADAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "FARSBHA01A59Z",
    "nombre": "Fda Alm RS 300H 100%Alg Liso White 52*91 A00",
    "precioBase": 12990,
    "descuento": 40.0,
    "precioFinal": 7794,
    "categoria": "FUNDA DE ALMOHADAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "FDCNE01E20A27",
    "nombre": "Fda Duvet CN Linen Cotton Yarn Dyed Lineas 2.0 A27",
    "precioBase": 99990,
    "descuento": 40.0,
    "precioFinal": 59994,
    "categoria": "FUNDA DUVET",
    "marca": "CANNON"
  },
  {
    "sku": "FDCNE08E15A26",
    "nombre": "Fda Duvet CN Oxford Solid- Stripe Beige 1.5 A26",
    "precioBase": 69990,
    "descuento": 40.0,
    "precioFinal": 41994,
    "categoria": "FUNDA DUVET",
    "marca": "CANNON"
  },
  {
    "sku": "FDCNE08E20A26",
    "nombre": "Fda Duvet CN Oxford Solid- Stripe Beige 2.0 A26",
    "precioBase": 79990,
    "descuento": 40.0,
    "precioFinal": 47994,
    "categoria": "FUNDA DUVET",
    "marca": "CANNON"
  },
  {
    "sku": "FDCNE08E25A26",
    "nombre": "Fda Duvet CN Oxford Solid- Stripe Beige 2.5 A26",
    "precioBase": 89990,
    "descuento": 40.0,
    "precioFinal": 53994,
    "categoria": "FUNDA DUVET",
    "marca": "CANNON"
  },
  {
    "sku": "FDCNE09Z15A26",
    "nombre": "Fda Duvet CN Oxford Solid- Stripe Blue 1.5 A26",
    "precioBase": 69990,
    "descuento": 40.0,
    "precioFinal": 41994,
    "categoria": "FUNDA DUVET",
    "marca": "CANNON"
  },
  {
    "sku": "FDCNE09Z20A26",
    "nombre": "Fda Duvet CN Oxford Solid- Stripe Blue 2.0 A26",
    "precioBase": 79990,
    "descuento": 40.0,
    "precioFinal": 47994,
    "categoria": "FUNDA DUVET",
    "marca": "CANNON"
  },
  {
    "sku": "FDCNE10G15A26",
    "nombre": "Fda Duvet CN Oxford Solid- Stripe Gray 1.5 A26",
    "precioBase": 69990,
    "descuento": 40.0,
    "precioFinal": 41994,
    "categoria": "FUNDA DUVET",
    "marca": "CANNON"
  },
  {
    "sku": "FDCNE10G20A26",
    "nombre": "Fda Duvet CN Oxford Solid- Stripe Gray 2.0 A26",
    "precioBase": 79990,
    "descuento": 40.0,
    "precioFinal": 47994,
    "categoria": "FUNDA DUVET",
    "marca": "CANNON"
  },
  {
    "sku": "FDCNE11V20A26",
    "nombre": "Fda Duvet CN Oxford Solid- Stripe Green 2.0 A26",
    "precioBase": 79990,
    "descuento": 50.0,
    "precioFinal": 39995,
    "categoria": "FUNDA DUVET",
    "marca": "CANNON"
  },
  {
    "sku": "FDCNE11V25A26",
    "nombre": "Fda Duvet CN Oxford Solid- Stripe Green 2.5 A26",
    "precioBase": 89990,
    "descuento": 50.0,
    "precioFinal": 44995,
    "categoria": "FUNDA DUVET",
    "marca": "CANNON"
  },
  {
    "sku": "FDCNE13F15A26",
    "nombre": "Fda Duvet CN Oxford Solid- Stripe Tabac 1.5 A26",
    "precioBase": 69990,
    "descuento": 40.0,
    "precioFinal": 41994,
    "categoria": "FUNDA DUVET",
    "marca": "CANNON"
  },
  {
    "sku": "FDCNE13F20A26",
    "nombre": "Fda Duvet CN Oxford Solid- Stripe Tabac 2.0 A26",
    "precioBase": 79990,
    "descuento": 40.0,
    "precioFinal": 47994,
    "categoria": "FUNDA DUVET",
    "marca": "CANNON"
  },
  {
    "sku": "FDCNE13F25A26",
    "nombre": "Fda Duvet CN Oxford Solid- Stripe Tabac 2.5 A26",
    "precioBase": 89990,
    "descuento": 40.0,
    "precioFinal": 53994,
    "categoria": "FUNDA DUVET",
    "marca": "CANNON"
  },
  {
    "sku": "FDCNL11V20A26",
    "nombre": "Fda Duvet CN Linen Cotton Liso Aqua 2.0 A26",
    "precioBase": 124990,
    "descuento": 40.0,
    "precioFinal": 74994,
    "categoria": "FUNDA DUVET",
    "marca": "CANNON"
  },
  {
    "sku": "FDCNL12G20A26",
    "nombre": "Fda Duvet CN Linen Cotton Liso Gray 2.0 A26",
    "precioBase": 124990,
    "descuento": 40.0,
    "precioFinal": 74994,
    "categoria": "FUNDA DUVET",
    "marca": "CANNON"
  },
  {
    "sku": "FDCNL14B20A26",
    "nombre": "Fda Duvet CN Linen Cotton Liso White 2.0 A26",
    "precioBase": 124990,
    "descuento": 40.0,
    "precioFinal": 74994,
    "categoria": "FUNDA DUVET",
    "marca": "CANNON"
  },
  {
    "sku": "FDCNL14B25A26",
    "nombre": "Fda Duvet CN Linen Cotton Liso White 2.5 A26",
    "precioBase": 134990,
    "descuento": 40.0,
    "precioFinal": 80994,
    "categoria": "FUNDA DUVET",
    "marca": "CANNON"
  },
  {
    "sku": "FDRSB05G20A26",
    "nombre": "Fda Duvet RS 200H 100%Alg Bord Ppg Pearl 2.0 A26",
    "precioBase": 89990,
    "descuento": 50.0,
    "precioFinal": 44995,
    "categoria": "FUNDA DUVET",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "FDRSB05G30A26",
    "nombre": "Fda Duvet RS 200H 100%Alg Bord Ppg Pearl 3.0 A26",
    "precioBase": 109990,
    "descuento": 50.0,
    "precioFinal": 54995,
    "categoria": "FUNDA DUVET",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "FDRSB06B15A26",
    "nombre": "Fda Duvet RS 200H 100%Alg Gardenia 1.5 A26",
    "precioBase": 69990,
    "descuento": 50.0,
    "precioFinal": 34995,
    "categoria": "FUNDA DUVET",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "FDRSB06B20A26",
    "nombre": "Fda Duvet RS 200H 100%Alg Gardenia 2.0 A26",
    "precioBase": 89990,
    "descuento": 50.0,
    "precioFinal": 44995,
    "categoria": "FUNDA DUVET",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "FDRSB07B20A26",
    "nombre": "Fda Duvet RS 200H 100%Alg Dhalia 2.0 A26",
    "precioBase": 89990,
    "descuento": 50.0,
    "precioFinal": 44995,
    "categoria": "FUNDA DUVET",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "FDRSB07B30A26",
    "nombre": "Fda Duvet RS 200H 100%Alg Dhalia 3.0 A26",
    "precioBase": 109990,
    "descuento": 50.0,
    "precioFinal": 54995,
    "categoria": "FUNDA DUVET",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "FDRSE01W20A27",
    "nombre": "Fda Duvet RS 100%Alg Gauze Estamp Lily 2.0 A27",
    "precioBase": 69990,
    "descuento": 40.0,
    "precioFinal": 41994,
    "categoria": "FUNDA DUVET",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSCNAE167P20W",
    "nombre": "Jgo Sabanas CN 200H 60%Alg Estamp Yarn 2.0 W25",
    "precioBase": 56990,
    "descuento": 50.0,
    "precioFinal": 28495,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNBH001P20A",
    "nombre": "Jgo Sabanas CN 300H 100%Alg Liso White 2.0 A25",
    "precioBase": 86990,
    "descuento": 40.0,
    "precioFinal": 52194,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNBH001P25A",
    "nombre": "Jgo Sabanas CN 300H 100%Alg Liso White 2.5 A25",
    "precioBase": 96990,
    "descuento": 40.0,
    "precioFinal": 58194,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNBIA01P20Z",
    "nombre": "Jgo Sab CN 500H 100%Alg Liso Pipping White 2.0 A26",
    "precioBase": 129990,
    "descuento": 20.0,
    "precioFinal": 103992,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNBIA01P25Z",
    "nombre": "Jgo Sab CN 500H 100%Alg Liso Pipping White 2.5 A26",
    "precioBase": 149990,
    "descuento": 20.0,
    "precioFinal": 119992,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNBIA01P30Z",
    "nombre": "Jgo Sab CN 500H 100%Alg Liso Pipping White 3.0 A26",
    "precioBase": 169990,
    "descuento": 20.0,
    "precioFinal": 135992,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNBO001P20A",
    "nombre": "Jgo Sabanas CN 600H 100%Alg Liso White 2.0 A25",
    "precioBase": 149990,
    "descuento": 30.0,
    "precioFinal": 104993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNBO001P25A",
    "nombre": "Jgo Sabanas CN 600H 100%Alg Liso White 2.5 A25",
    "precioBase": 159990,
    "descuento": 30.0,
    "precioFinal": 111993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNBO001P30A",
    "nombre": "Jgo Sabanas CN 600H 100%Alg Liso White 3.0 A25",
    "precioBase": 179990,
    "descuento": 30.0,
    "precioFinal": 125993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNJIA01P20E",
    "nombre": "Jgo Sab CN 500H 100%Alg Dobby Thin White 2.0 A26",
    "precioBase": 129990,
    "descuento": 20.0,
    "precioFinal": 103992,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNJIA01P25E",
    "nombre": "Jgo Sab CN 500H 100%Alg Dobby Thin White 2.5 26 A26",
    "precioBase": 149990,
    "descuento": 20.0,
    "precioFinal": 119992,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNJIA02P20E",
    "nombre": "Jgo Sab CN 500H 100%Alg Dobby Thin Beige 2.0 A26",
    "precioBase": 129990,
    "descuento": 20.0,
    "precioFinal": 103992,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNJIA02P25E",
    "nombre": "Jgo Sab CN 500H 100%Alg Dobby Thin Beige 2.5 A26",
    "precioBase": 149990,
    "descuento": 20.0,
    "precioFinal": 119992,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNJIA05P25E",
    "nombre": "Jgo Sab CN 500H 100%Alg Dobby Thin Fog 2.5 A26",
    "precioBase": 149990,
    "descuento": 20.0,
    "precioFinal": 119992,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNJIA05P30E",
    "nombre": "Jgo Sab CN 500H 100%Alg Dobby Thin Fog 3.0 A26",
    "precioBase": 169990,
    "descuento": 20.0,
    "precioFinal": 135992,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNL10E15A26",
    "nombre": "Jgo Sabanas CN 300H 100%Alg Liso Crudo 1.5 A26",
    "precioBase": 74990,
    "descuento": 30.0,
    "precioFinal": 52493,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNL10E20A26",
    "nombre": "Jgo Sabanas CN 300H 100%Alg Liso Crudo 2.0 A26",
    "precioBase": 86990,
    "descuento": 30.0,
    "precioFinal": 60893,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNL10E25A26",
    "nombre": "Jgo Sabanas CN 300H 100%Alg Liso Crudo 2.5 A26",
    "precioBase": 96990,
    "descuento": 30.0,
    "precioFinal": 67893,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNL11G15A26",
    "nombre": "Jgo Sabanas CN 300H 100%Alg Liso Gris 1.5 A26",
    "precioBase": 74990,
    "descuento": 30.0,
    "precioFinal": 52493,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNL11G20A26",
    "nombre": "Jgo Sabanas CN 300H 100%Alg Liso Gris 2.0 A26",
    "precioBase": 86990,
    "descuento": 30.0,
    "precioFinal": 60893,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNL11G25A26",
    "nombre": "Jgo Sabanas CN 300H 100%Alg Liso Gris 2.5 A26",
    "precioBase": 96990,
    "descuento": 30.0,
    "precioFinal": 67893,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNL11G30A26",
    "nombre": "Jgo Sabanas CN 300H 100%Alg Liso Gris 3.0 A26",
    "precioBase": 106990,
    "descuento": 30.0,
    "precioFinal": 74893,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNL12B15A26",
    "nombre": "Jgo Sabanas CN 300H 100%Alg Liso Blanco 1.5 A26",
    "precioBase": 74990,
    "descuento": 30.0,
    "precioFinal": 52493,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNL12B20A26",
    "nombre": "Jgo Sabanas CN 300H 100%Alg Liso Blanco 2.0 A26",
    "precioBase": 86990,
    "descuento": 30.0,
    "precioFinal": 60893,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNL12B25A26",
    "nombre": "Jgo Sabanas CN 300H 100%Alg Liso Blanco 2.5 A26",
    "precioBase": 96990,
    "descuento": 30.0,
    "precioFinal": 67893,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSCNL12B30A26",
    "nombre": "Jgo Sabanas CN 300H 100%Alg Liso Blanco 3.0 A26",
    "precioBase": 106990,
    "descuento": 30.0,
    "precioFinal": 74893,
    "categoria": "JUEGO DE SABANAS",
    "marca": "CANNON"
  },
  {
    "sku": "JSECBQ001P10Z",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Blanco 1.0 A24",
    "precioBase": 44990,
    "descuento": 30.0,
    "precioFinal": 31493,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ001P15Z",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Blanco 1.5 A24",
    "precioBase": 46990,
    "descuento": 30.0,
    "precioFinal": 32893,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ001P20Z",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Blanco 2.0 A24",
    "precioBase": 59990,
    "descuento": 30.0,
    "precioFinal": 41993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ001P25Z",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Blanco 2.5 A24",
    "precioBase": 69990,
    "descuento": 30.0,
    "precioFinal": 48993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ001P30Z",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Blanco 3.0 A24",
    "precioBase": 74990,
    "descuento": 30.0,
    "precioFinal": 52493,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ003P10Z",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Negro 1.0 A24",
    "precioBase": 44990,
    "descuento": 50.0,
    "precioFinal": 22495,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ003P15Z",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Negro 1.5 A24",
    "precioBase": 46990,
    "descuento": 50.0,
    "precioFinal": 23495,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ003P20Z",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Negro 2.0 A24",
    "precioBase": 59990,
    "descuento": 50.0,
    "precioFinal": 29995,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ003P25Z",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Negro 2.5 A24",
    "precioBase": 69990,
    "descuento": 50.0,
    "precioFinal": 34995,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ003P30Z",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Negro 3.0 A24",
    "precioBase": 74990,
    "descuento": 50.0,
    "precioFinal": 37495,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ006P10A",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Arena 1.0 A25",
    "precioBase": 44990,
    "descuento": 30.0,
    "precioFinal": 31493,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ006P15A",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Arena 1.5 A25",
    "precioBase": 46990,
    "descuento": 30.0,
    "precioFinal": 32893,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ006P20A",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Arena 2.0 A25",
    "precioBase": 59990,
    "descuento": 30.0,
    "precioFinal": 41993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ006P25A",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Arena 2.5 A25",
    "precioBase": 69990,
    "descuento": 30.0,
    "precioFinal": 48993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ006P30A",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Arena 3.0 A25",
    "precioBase": 74990,
    "descuento": 30.0,
    "precioFinal": 52493,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ007P10A",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Menta 1.0 A25",
    "precioBase": 44990,
    "descuento": 30.0,
    "precioFinal": 31493,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ007P15A",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Menta 1.5 A25",
    "precioBase": 46990,
    "descuento": 30.0,
    "precioFinal": 32893,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ007P20A",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Menta 2.0 A25",
    "precioBase": 59990,
    "descuento": 30.0,
    "precioFinal": 41993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ007P25A",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Menta 2.5 A25",
    "precioBase": 69990,
    "descuento": 30.0,
    "precioFinal": 48993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ007P30A",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Menta 3.0 A25",
    "precioBase": 74990,
    "descuento": 30.0,
    "precioFinal": 52493,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ008P10A",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Lila 1.0 A25",
    "precioBase": 44990,
    "descuento": 30.0,
    "precioFinal": 31493,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ008P15A",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Lila 1.5 A25",
    "precioBase": 46990,
    "descuento": 30.0,
    "precioFinal": 32893,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ008P20A",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Lila 2.0 A25",
    "precioBase": 59990,
    "descuento": 30.0,
    "precioFinal": 41993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ008P25A",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Lila 2.5 A25",
    "precioBase": 69990,
    "descuento": 30.0,
    "precioFinal": 48993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECBQ008P30A",
    "nombre": "Jgo Sabanas EC 200H 100%Alg Liso Lila 3.0 A25",
    "precioBase": 74990,
    "descuento": 30.0,
    "precioFinal": 52493,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE01G15S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Haze 1.5 S27",
    "precioBase": 44990,
    "descuento": 40.0,
    "precioFinal": 26994,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE01G20S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Haze 2.0 S27",
    "precioBase": 56990,
    "descuento": 40.0,
    "precioFinal": 34194,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE01G25S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Haze 2.5 S27",
    "precioBase": 64990,
    "descuento": 40.0,
    "precioFinal": 38994,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE01G30S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Haze 3.0 S27",
    "precioBase": 69990,
    "descuento": 40.0,
    "precioFinal": 41994,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE02V15S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Leafy 1.5 S27",
    "precioBase": 44990,
    "descuento": 40.0,
    "precioFinal": 26994,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE02V20S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Leafy 2.0 S27",
    "precioBase": 56990,
    "descuento": 40.0,
    "precioFinal": 34194,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE02V25S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Leafy 2.5 S27",
    "precioBase": 64990,
    "descuento": 40.0,
    "precioFinal": 38994,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE02V30S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Leafy 3.0 S27",
    "precioBase": 69990,
    "descuento": 40.0,
    "precioFinal": 41994,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE03Z15S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Nimbo 1.5 S27",
    "precioBase": 44990,
    "descuento": 40.0,
    "precioFinal": 26994,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE03Z20S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Nimbo 2.0 S27",
    "precioBase": 56990,
    "descuento": 40.0,
    "precioFinal": 34194,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE03Z25S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Nimbo 2.5 S27",
    "precioBase": 64990,
    "descuento": 40.0,
    "precioFinal": 38994,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE03Z30S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Nimbo 3.0 S27",
    "precioBase": 69990,
    "descuento": 40.0,
    "precioFinal": 41994,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE04G15S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Noah 1.5 S27",
    "precioBase": 44990,
    "descuento": 40.0,
    "precioFinal": 26994,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE04G20S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Noah 2.0 S27",
    "precioBase": 56990,
    "descuento": 40.0,
    "precioFinal": 34194,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE04G25S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Noah 2.5 S27",
    "precioBase": 64990,
    "descuento": 40.0,
    "precioFinal": 38994,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE04G30S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Noah 3.0 S27",
    "precioBase": 69990,
    "descuento": 40.0,
    "precioFinal": 41994,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE05G15S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Palmia 1.5 S27",
    "precioBase": 44990,
    "descuento": 40.0,
    "precioFinal": 26994,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE05G20S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Palmia 2.0 S27",
    "precioBase": 56990,
    "descuento": 40.0,
    "precioFinal": 34194,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE05G25S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Palmia 2.5 S27",
    "precioBase": 64990,
    "descuento": 40.0,
    "precioFinal": 38994,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE05G30S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Palmia 3.0 S27",
    "precioBase": 69990,
    "descuento": 40.0,
    "precioFinal": 41994,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE06E15S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Vireo 1.5 S27",
    "precioBase": 44990,
    "descuento": 40.0,
    "precioFinal": 26994,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE06E20S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Vireo 2.0 S27",
    "precioBase": 56990,
    "descuento": 40.0,
    "precioFinal": 34194,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE06E25S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Vireo 2.5 S27",
    "precioBase": 64990,
    "descuento": 40.0,
    "precioFinal": 38994,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSECE06E30S27",
    "nombre": "Jgo Sabanas EC 200H 60%Alg Estamp Vireo 3.0 S27",
    "precioBase": 69990,
    "descuento": 40.0,
    "precioFinal": 41994,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "JSRSB03B20A26",
    "nombre": "Jgo Sabanas RS 200H 100%Alg Bord Gardenia 2.0 A26",
    "precioBase": 72990,
    "descuento": 40.0,
    "precioFinal": 43794,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSB03B25A26",
    "nombre": "Jgo Sabanas RS 200H 100%Alg Bord Gardenia 2.5 A26",
    "precioBase": 82990,
    "descuento": 40.0,
    "precioFinal": 49794,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSB03B30A26",
    "nombre": "Jgo Sabanas RS 200H 100%Alg Bord Gardenia 3.0 A26",
    "precioBase": 86990,
    "descuento": 40.0,
    "precioFinal": 52194,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSB04G20A26",
    "nombre": "Jgo Sabanas RS 200H 100%Alg Bord Ppg Pearl 2.0 A26",
    "precioBase": 72990,
    "descuento": 40.0,
    "precioFinal": 43794,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSB04G25A26",
    "nombre": "Jgo Sabanas RS 200H 100%Alg Bord Ppg Pearl 2.5 A26",
    "precioBase": 82990,
    "descuento": 40.0,
    "precioFinal": 49794,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSB04G30A26",
    "nombre": "Jgo Sabanas RS 200H 100%Alg Bord Ppg Pearl 3.0 A26",
    "precioBase": 86990,
    "descuento": 40.0,
    "precioFinal": 52194,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSB05B20A26",
    "nombre": "Jgo Sabanas RS 200H 100%Alg Bord Dhalia 2.0 A26",
    "precioBase": 72990,
    "descuento": 40.0,
    "precioFinal": 43794,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSB05B25A26",
    "nombre": "Jgo Sabanas RS 200H 100%Alg Bord Dhalia 2.5 A26",
    "precioBase": 82990,
    "descuento": 40.0,
    "precioFinal": 49794,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSB05B30A26",
    "nombre": "Jgo Sabanas RS 200H 100%Alg Bord Dhalia 3.0 A26",
    "precioBase": 86990,
    "descuento": 40.0,
    "precioFinal": 52194,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSB06B20A26",
    "nombre": "Jgo Sabanas RS 200H 100%Alg Bord Protea 2.0 A26",
    "precioBase": 72990,
    "descuento": 40.0,
    "precioFinal": 43794,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSB06B25A26",
    "nombre": "Jgo Sabanas RS 200H 100%Alg Bord Protea 2.5 A26",
    "precioBase": 82990,
    "descuento": 40.0,
    "precioFinal": 49794,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSB06B30A26",
    "nombre": "Jgo Sabanas RS 200H 100%Alg Bord Protea 3.0 A26",
    "precioBase": 86990,
    "descuento": 40.0,
    "precioFinal": 52194,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSBH002P15Z",
    "nombre": "Jgo Sabana RS 300H 100%Alg Liso Sand 1.5 A24",
    "precioBase": 69990,
    "descuento": 30.0,
    "precioFinal": 48993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSBH002P20Z",
    "nombre": "Jgo Sabana RS 300H 100%Alg Liso Sand 2.0 A24",
    "precioBase": 79990,
    "descuento": 30.0,
    "precioFinal": 55993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSBH002P25Z",
    "nombre": "Jgo Sabana RS 300H 100%Alg Liso Sand 2.5 A24",
    "precioBase": 89990,
    "descuento": 30.0,
    "precioFinal": 62993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSBH002P30Z",
    "nombre": "Jgo Sabana RS 300H 100%Alg Liso Sand 3.0 A24",
    "precioBase": 99990,
    "descuento": 30.0,
    "precioFinal": 69993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSBH003P15Z",
    "nombre": "Jgo Sabana RS 300H 100%Alg Liso Fog 1.5 A24",
    "precioBase": 69990,
    "descuento": 30.0,
    "precioFinal": 48993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSBH003P20Z",
    "nombre": "Jgo Sabanas RS 300H 100%Alg Liso Fog 2.0 A24",
    "precioBase": 79990,
    "descuento": 30.0,
    "precioFinal": 55993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSBH003P25Z",
    "nombre": "Jgo Sabana RS 300H 100%Alg Liso Fog 2.5 A24",
    "precioBase": 89990,
    "descuento": 30.0,
    "precioFinal": 62993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSBH003P30Z",
    "nombre": "Jgo Sabana RS 300H 100%Alg Liso Fog 3.0 A24",
    "precioBase": 99990,
    "descuento": 30.0,
    "precioFinal": 69993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSBHA01P15Z",
    "nombre": "Jgo Sabana RS 300H 100%Alg Liso White 1.5 A00",
    "precioBase": 69990,
    "descuento": 30.0,
    "precioFinal": 48993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSBHA01P20Z",
    "nombre": "Jgo Sabana RS 300H 100%Alg Liso White 2.0 A00",
    "precioBase": 79990,
    "descuento": 30.0,
    "precioFinal": 55993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSBHA01P25Z",
    "nombre": "Jgo Sabana RS 300H 100%Alg Liso White 2.5 A00",
    "precioBase": 89990,
    "descuento": 30.0,
    "precioFinal": 62993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSBHA01P30Z",
    "nombre": "Jgo Sabana RS 300H 100%Alg Liso White 3.0 A00",
    "precioBase": 99990,
    "descuento": 30.0,
    "precioFinal": 69993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSL01G20A27",
    "nombre": "Jgo Sabana RS 300H 100%Alg Liso Gray 2.0 A27",
    "precioBase": 79990,
    "descuento": 30.0,
    "precioFinal": 55993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSL01G30A27",
    "nombre": "Jgo Sabana RS 300H 100%Alg Liso Gray 3.0 A27",
    "precioBase": 99990,
    "descuento": 30.0,
    "precioFinal": 69993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSL01S15A27",
    "nombre": "Jgo Sabana RS 300H 100%Alg Liso Mauve 1.5 A27",
    "precioBase": 69990,
    "descuento": 30.0,
    "precioFinal": 48993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSL01S20A27",
    "nombre": "Jgo Sabana RS 300H 100%Alg Liso Mauve 2.0 A27",
    "precioBase": 79990,
    "descuento": 30.0,
    "precioFinal": 55993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JSRSL01S30A27",
    "nombre": "Jgo Sabana RS 300H 100%Alg Liso Mauve 3.0 A27",
    "precioBase": 99990,
    "descuento": 30.0,
    "precioFinal": 69993,
    "categoria": "JUEGO DE SABANAS",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "JTCNB01B2PA27",
    "nombre": "Set 2 Toallas CN Brod Merida Blanco Mano+Visita A27",
    "precioBase": 8990,
    "descuento": 20.0,
    "precioFinal": 7192,
    "categoria": "SET TOALLAS PROMO",
    "marca": "CANNON"
  },
  {
    "sku": "JTCNL01G6ZA27",
    "nombre": "Set 6 Toallas CN Plana Grafito Mano Baño Visita A27",
    "precioBase": 28990,
    "descuento": 30.0,
    "precioFinal": 20293,
    "categoria": "SET TOALLAS",
    "marca": "CANNON"
  },
  {
    "sku": "MTCNL05EMEA27",
    "nombre": "Manta CN Rubix Taupe 130*170 A27",
    "precioBase": 19990,
    "descuento": 40.0,
    "precioFinal": 11994,
    "categoria": "MANTAS",
    "marca": "CANNON"
  },
  {
    "sku": "MTCNL05SMEA27",
    "nombre": "Manta CN Rubix Rose 130*170 A27",
    "precioBase": 19990,
    "descuento": 40.0,
    "precioFinal": 11994,
    "categoria": "MANTAS",
    "marca": "CANNON"
  },
  {
    "sku": "MTCNL05ZMEA27",
    "nombre": "Manta CN Rubix Denim 130*170 A27",
    "precioBase": 19990,
    "descuento": 40.0,
    "precioFinal": 11994,
    "categoria": "MANTAS",
    "marca": "CANNON"
  },
  {
    "sku": "MTECL03GMEA27",
    "nombre": "Manta EC 100%Alg Muselin Gris 130*150 A27",
    "precioBase": 18990,
    "descuento": 30.0,
    "precioFinal": 13293,
    "categoria": "MANTAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "MTECL03SMEA27",
    "nombre": "Manta EC 100%Alg Muselin Rosa 130*150 A27",
    "precioBase": 18990,
    "descuento": 30.0,
    "precioFinal": 13293,
    "categoria": "MANTAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PBRSBZ006A58A",
    "nombre": "Piso Baño RS 100%Alg Lines Beige 50*80 A25",
    "precioBase": 14990,
    "descuento": 50.0,
    "precioFinal": 7495,
    "categoria": "PISOS DE BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "PBRSBZ007A58A",
    "nombre": "Piso Baño RS 100%Alg Lines Sand 50*80 A25",
    "precioBase": 14990,
    "descuento": 50.0,
    "precioFinal": 7495,
    "categoria": "PISOS DE BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "PBRSBZ008A58A",
    "nombre": "Piso Baño RS 100%Alg Lines Gray 50*80 A25",
    "precioBase": 14990,
    "descuento": 50.0,
    "precioFinal": 7495,
    "categoria": "PISOS DE BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "PBRSBZ009A61A",
    "nombre": "Piso Baño RS 100%Alg Lines Beige 60*100 A25",
    "precioBase": 19990,
    "descuento": 50.0,
    "precioFinal": 9995,
    "categoria": "PISOS DE BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "PBRSBZ010A61A",
    "nombre": "Piso Baño RS 100%Alg Lines Sand 60*100 A25",
    "precioBase": 19990,
    "descuento": 50.0,
    "precioFinal": 9995,
    "categoria": "PISOS DE BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "PBRSBZ011A61A",
    "nombre": "Piso Baño RS 100%Alg Lines Gray 60*100 A25",
    "precioBase": 19990,
    "descuento": 50.0,
    "precioFinal": 9995,
    "categoria": "PISOS DE BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "PBRSBZ012A58A",
    "nombre": "Piso Baño RS 100%Alg Lines White 50X80 A26",
    "precioBase": 14990,
    "descuento": 50.0,
    "precioFinal": 7495,
    "categoria": "PISOS DE BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "PBRSBZ013A61A",
    "nombre": "Piso Baño RS 100%Alg Lines White 60*100 A25",
    "precioBase": 19990,
    "descuento": 50.0,
    "precioFinal": 9995,
    "categoria": "PISOS DE BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "PICNE04WPEA27",
    "nombre": "Piecera CN 100%Lino Estamp Bali 100*230 A27",
    "precioBase": 56990,
    "descuento": 15.0,
    "precioFinal": 48442,
    "categoria": "PIECERAS",
    "marca": "CANNON"
  },
  {
    "sku": "PICNL01EGRA27",
    "nombre": "Piecera CN 100%Alg Liso Laos Beige 100*230 A27",
    "precioBase": 48990,
    "descuento": 40.0,
    "precioFinal": 29394,
    "categoria": "PIECERAS",
    "marca": "CANNON"
  },
  {
    "sku": "PICNL01VGRA27",
    "nombre": "Piecera CN 100%Alg Liso Laos Slate 100*230 A27",
    "precioBase": 48990,
    "descuento": 40.0,
    "precioFinal": 29394,
    "categoria": "PIECERAS",
    "marca": "CANNON"
  },
  {
    "sku": "PICNL01ZMEA27",
    "nombre": "Piecera CN 100%Alg Liso Laos Denim 100*230 A27",
    "precioBase": 48990,
    "descuento": 40.0,
    "precioFinal": 29394,
    "categoria": "PIECERAS",
    "marca": "CANNON"
  },
  {
    "sku": "PLCNCF002P25A",
    "nombre": "Duvet CN MF 300g SoftFiber 2.5 A26",
    "precioBase": 59990,
    "descuento": 50.0,
    "precioFinal": 29995,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "PLCNCFA01P10Z",
    "nombre": "Duvet CN MF 180g+100g All Season 1.0 A00",
    "precioBase": 69990,
    "descuento": 40.0,
    "precioFinal": 41994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "PLCNCFA01P15Z",
    "nombre": "Duvet CN MF 180g+100g All Season 1.5 A00",
    "precioBase": 89990,
    "descuento": 45.0,
    "precioFinal": 49495,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "PLCNCFA01P20Z",
    "nombre": "Duvet CN MF 180g+100g All Season 2.0 A00",
    "precioBase": 99990,
    "descuento": 45.0,
    "precioFinal": 54995,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "PLCNCFA01P25Z",
    "nombre": "Duvet CN MF 180g+100g All Season 2.5 A00",
    "precioBase": 119990,
    "descuento": 50.0,
    "precioFinal": 59995,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "PLCNCFA01P30Z",
    "nombre": "Duvet CN MF 180g+100g All Season 3.0 A00",
    "precioBase": 139990,
    "descuento": 50.0,
    "precioFinal": 69995,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "PLCNL01G15A27",
    "nombre": "Plumon CN MFI Liso Softwash Iron 1.5 A27",
    "precioBase": 42990,
    "descuento": 30.0,
    "precioFinal": 30093,
    "categoria": "PLUMONES",
    "marca": "CANNON"
  },
  {
    "sku": "PLCNL01G20A27",
    "nombre": "Plumon CN MFI Liso Softwash Iron 2.0 A27",
    "precioBase": 52990,
    "descuento": 30.0,
    "precioFinal": 37093,
    "categoria": "PLUMONES",
    "marca": "CANNON"
  },
  {
    "sku": "PLCNL01G25A27",
    "nombre": "Plumon CN MFI Liso Softwash Iron 2.5 A27",
    "precioBase": 56990,
    "descuento": 30.0,
    "precioFinal": 39893,
    "categoria": "PLUMONES",
    "marca": "CANNON"
  },
  {
    "sku": "PLCNL02E20A27",
    "nombre": "Plumon CN MFI Liso Softwash Sand 2.0 A27",
    "precioBase": 52990,
    "descuento": 30.0,
    "precioFinal": 37093,
    "categoria": "PLUMONES",
    "marca": "CANNON"
  },
  {
    "sku": "PLCNL02E25A27",
    "nombre": "Plumon CN MFI Liso Softwash Sand 2.5 A27",
    "precioBase": 56990,
    "descuento": 30.0,
    "precioFinal": 39893,
    "categoria": "PLUMONES",
    "marca": "CANNON"
  },
  {
    "sku": "PLCNL03G20A27",
    "nombre": "Plumon CN MFI Liso Softwash Stone 2.0 A27",
    "precioBase": 52990,
    "descuento": 30.0,
    "precioFinal": 37093,
    "categoria": "PLUMONES",
    "marca": "CANNON"
  },
  {
    "sku": "PLCNL03G25A27",
    "nombre": "Plumon CN MFI Liso Softwash Stone 2.5 A27",
    "precioBase": 56990,
    "descuento": 30.0,
    "precioFinal": 39893,
    "categoria": "PLUMONES",
    "marca": "CANNON"
  },
  {
    "sku": "PLECE01N15S27",
    "nombre": "Plumon EC MFI Estamp Haze 1.5 S27",
    "precioBase": 59990,
    "descuento": 50.0,
    "precioFinal": 29995,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE01N20S27",
    "nombre": "Plumon EC MFI Estamp Haze 2.0 S27",
    "precioBase": 69990,
    "descuento": 50.0,
    "precioFinal": 34995,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE01N25S27",
    "nombre": "Plumon EC MFI Estamp Haze 2.5 S27",
    "precioBase": 79990,
    "descuento": 50.0,
    "precioFinal": 39995,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE01N30S27",
    "nombre": "Plumon EC MFI Estamp Haze 3.0 S27",
    "precioBase": 84990,
    "descuento": 50.0,
    "precioFinal": 42495,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE02V15S27",
    "nombre": "Plumon EC MFI Estamp Leafy 1.5 S27",
    "precioBase": 59990,
    "descuento": 50.0,
    "precioFinal": 29995,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE02V20S27",
    "nombre": "Plumon EC MFI Estamp Leafy 2.0 S27",
    "precioBase": 69990,
    "descuento": 50.0,
    "precioFinal": 34995,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE02V25S27",
    "nombre": "Plumon EC MFI Estamp Leafy 2.5 S27",
    "precioBase": 79990,
    "descuento": 50.0,
    "precioFinal": 39995,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE02V30S27",
    "nombre": "Plumon EC MFI Estamp Leafy 3.0 S27",
    "precioBase": 84990,
    "descuento": 50.0,
    "precioFinal": 42495,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE03Z15S27",
    "nombre": "Plumon EC MFI Estamp Nimbo 1.5 S27",
    "precioBase": 59990,
    "descuento": 50.0,
    "precioFinal": 29995,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE03Z20S27",
    "nombre": "Plumon EC MFI Estamp Nimbo 2.0 S27",
    "precioBase": 69990,
    "descuento": 50.0,
    "precioFinal": 34995,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE03Z25S27",
    "nombre": "Plumon EC MFI Estamp Nimbo 2.5 S27",
    "precioBase": 79990,
    "descuento": 50.0,
    "precioFinal": 39995,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE03Z30S27",
    "nombre": "Plumon EC MFI Estamp Nimbo 3.0 S27",
    "precioBase": 84990,
    "descuento": 50.0,
    "precioFinal": 42495,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE04G15S27",
    "nombre": "Plumon EC MFI Estamp Noah 1.5 S27",
    "precioBase": 59990,
    "descuento": 50.0,
    "precioFinal": 29995,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE04G20S27",
    "nombre": "Plumon EC MFI Estamp Noah 2.0 S27",
    "precioBase": 69990,
    "descuento": 50.0,
    "precioFinal": 34995,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE04G25S27",
    "nombre": "Plumon EC MFI Estamp Noah 2.5 S27",
    "precioBase": 79990,
    "descuento": 50.0,
    "precioFinal": 39995,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE04G30S27",
    "nombre": "Plumon EC MFI Estamp Noah 3.0 S27",
    "precioBase": 84990,
    "descuento": 50.0,
    "precioFinal": 42495,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE05Z15S27",
    "nombre": "Plumon EC MFI Estamp Palmia 1.5 S27",
    "precioBase": 59990,
    "descuento": 50.0,
    "precioFinal": 29995,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE05Z20S27",
    "nombre": "Plumon EC MFI Estamp Palmia 2.0 S27",
    "precioBase": 69990,
    "descuento": 50.0,
    "precioFinal": 34995,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE05Z25S27",
    "nombre": "Plumon EC MFI Estamp Palmia 2.5 S27",
    "precioBase": 79990,
    "descuento": 50.0,
    "precioFinal": 39995,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE05Z30S27",
    "nombre": "Plumon EC MFI Estamp Palmia 3.0 S27",
    "precioBase": 84990,
    "descuento": 50.0,
    "precioFinal": 42495,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE06E15S27",
    "nombre": "Plumon EC MFI Estamp Vireo 1.5 S27",
    "precioBase": 59990,
    "descuento": 50.0,
    "precioFinal": 29995,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE06E20S27",
    "nombre": "Plumon EC MFI Estamp Vireo 2.0 S27",
    "precioBase": 69990,
    "descuento": 50.0,
    "precioFinal": 34995,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE06E25S27",
    "nombre": "Plumon EC MFI Estamp Vireo 2.5 S27",
    "precioBase": 79990,
    "descuento": 50.0,
    "precioFinal": 39995,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PLECE06E30S27",
    "nombre": "Plumon EC MFI Estamp Vireo 3.0 S27",
    "precioBase": 84990,
    "descuento": 50.0,
    "precioFinal": 42495,
    "categoria": "PLUMONES",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PPCNBJA01P10Z",
    "nombre": "Duvet Goose Down CN 15% 1.0",
    "precioBase": 99990,
    "descuento": 30.0,
    "precioFinal": 69993,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "PPCNBJA01P15Z",
    "nombre": "Duvet Goose Down CN 15% 1.5",
    "precioBase": 109990,
    "descuento": 40.0,
    "precioFinal": 65994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "PPCNBJA01P20Z",
    "nombre": "Duvet Goose Down CN 15% 2.0",
    "precioBase": 139990,
    "descuento": 40.0,
    "precioFinal": 83994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "PPCNBJA01P25Z",
    "nombre": "Duvet Goose Down CN 15% 2.5",
    "precioBase": 169990,
    "descuento": 40.0,
    "precioFinal": 101994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "PPCNBJA01P30Z",
    "nombre": "Duvet Goose Down CN 15% 3.0",
    "precioBase": 199990,
    "descuento": 40.0,
    "precioFinal": 119994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "PPCNBKA01P15Z",
    "nombre": "Duvet Goose Down CN 50% 1.5",
    "precioBase": 229990,
    "descuento": 40.0,
    "precioFinal": 137994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "PPCNBKA01P20Z",
    "nombre": "Duvet Goose Down CN 50% 2.0",
    "precioBase": 269990,
    "descuento": 40.0,
    "precioFinal": 161994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "PPCNBKA01P25Z",
    "nombre": "Duvet Goose Down CN 50% 2.5",
    "precioBase": 299990,
    "descuento": 40.0,
    "precioFinal": 179994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "PPCNBKA01P30Z",
    "nombre": "Duvet Goose Down CN 50% 3.0",
    "precioBase": 329990,
    "descuento": 40.0,
    "precioFinal": 197994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "PPCNBLA01P15Z",
    "nombre": "Duvet Goose Down CN 80% 1.5",
    "precioBase": 279990,
    "descuento": 40.0,
    "precioFinal": 167994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "PPCNBLA01P20Z",
    "nombre": "Duvet Goose Down CN 80% 2.0",
    "precioBase": 329990,
    "descuento": 40.0,
    "precioFinal": 197994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "PPCNBLA01P25Z",
    "nombre": "Duvet Goose Down CN 80% 2.5",
    "precioBase": 369990,
    "descuento": 40.0,
    "precioFinal": 221994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "PPCNBLA01P30Z",
    "nombre": "Duvet Goose Down CN 80% 3.0",
    "precioBase": 399990,
    "descuento": 30.0,
    "precioFinal": 279993,
    "categoria": "TEXTIL TECNICOS",
    "marca": "CANNON"
  },
  {
    "sku": "PPNIBKA01P15Z",
    "nombre": "Duvet Goose Down NI 50% 1.5",
    "precioBase": 239990,
    "descuento": 35.0,
    "precioFinal": 155994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "NIMBUS"
  },
  {
    "sku": "PPNIBKA01P20Z",
    "nombre": "Duvet Goose Down NI 50% 2.0",
    "precioBase": 279990,
    "descuento": 25.0,
    "precioFinal": 209992,
    "categoria": "TEXTIL TECNICOS",
    "marca": "NIMBUS"
  },
  {
    "sku": "PPNIBKA01P25Z",
    "nombre": "Duvet Goose Down NI 50% 2.5",
    "precioBase": 319990,
    "descuento": 20.0,
    "precioFinal": 255992,
    "categoria": "TEXTIL TECNICOS",
    "marca": "NIMBUS"
  },
  {
    "sku": "PPNIBKA01P30Z",
    "nombre": "Duvet Goose Down NI 50% 3.0",
    "precioBase": 339990,
    "descuento": 20.0,
    "precioFinal": 271992,
    "categoria": "TEXTIL TECNICOS",
    "marca": "NIMBUS"
  },
  {
    "sku": "PPNIBMA01P15Z",
    "nombre": "Duvet Goose Down NI 90% 1.5",
    "precioBase": 299990,
    "descuento": 35.0,
    "precioFinal": 194994,
    "categoria": "TEXTIL TECNICOS",
    "marca": "NIMBUS"
  },
  {
    "sku": "PPNIBMA01P20Z",
    "nombre": "Duvet Goose Down NI 90% 2.0",
    "precioBase": 399990,
    "descuento": 30.0,
    "precioFinal": 279993,
    "categoria": "TEXTIL TECNICOS",
    "marca": "NIMBUS"
  },
  {
    "sku": "PPNIBMA01P30Z",
    "nombre": "Duvet Goose Down NI 90% 3.0",
    "precioBase": 469990,
    "descuento": 25.0,
    "precioFinal": 352492,
    "categoria": "TEXTIL TECNICOS",
    "marca": "NIMBUS"
  },
  {
    "sku": "PRAFN01V65A27",
    "nombre": "Botella Termica CN Acero Verde 650ml A27",
    "precioBase": 16990,
    "descuento": 40.0,
    "precioFinal": 10194,
    "categoria": "BOTELLAS",
    "marca": "CANNON"
  },
  {
    "sku": "PRAFN02G65A27",
    "nombre": "Botella Termica CN Acero Marengo 650ml A27",
    "precioBase": 16990,
    "descuento": 40.0,
    "precioFinal": 10194,
    "categoria": "BOTELLAS",
    "marca": "CANNON"
  },
  {
    "sku": "PRAFN03W65A27",
    "nombre": "Botella Termica CN Acero Estamp Cordelia 650ml A27",
    "precioBase": 16990,
    "descuento": 40.0,
    "precioFinal": 10194,
    "categoria": "BOTELLAS",
    "marca": "CANNON"
  },
  {
    "sku": "PRAFN04W65A27",
    "nombre": "Botella Termica CN Acero Estamp Amelia 650ml A27",
    "precioBase": 16990,
    "descuento": 40.0,
    "precioFinal": 10194,
    "categoria": "BOTELLAS",
    "marca": "CANNON"
  },
  {
    "sku": "PRCNBL006001A",
    "nombre": "Set 2 Toallas CN 500g Visita Nav Botas 30*50 S26",
    "precioBase": 9990,
    "descuento": 20.0,
    "precioFinal": 7992,
    "categoria": "SET TOALLAS PROMO",
    "marca": "CANNON"
  },
  {
    "sku": "PRCNBL006002A",
    "nombre": "Set 2 Toallas CN 500g Visita Nav Arbol 30*50 S26",
    "precioBase": 9990,
    "descuento": 20.0,
    "precioFinal": 7992,
    "categoria": "SET TOALLAS PROMO",
    "marca": "CANNON"
  },
  {
    "sku": "PRCNBL006003A",
    "nombre": "Set 2 Toallas CN 500g Visita Nav Pinos Plata 30*50 S26",
    "precioBase": 9990,
    "descuento": 20.0,
    "precioFinal": 7992,
    "categoria": "SET TOALLAS PROMO",
    "marca": "CANNON"
  },
  {
    "sku": "PRCNBL006004A",
    "nombre": "Set 2 Toallas CN 500g Visita Nav Copos Plata 30*50 S26",
    "precioBase": 9990,
    "descuento": 20.0,
    "precioFinal": 7992,
    "categoria": "SET TOALLAS PROMO",
    "marca": "CANNON"
  },
  {
    "sku": "PRECBR011001A",
    "nombre": "Camino Mesa EC 100%Alg Provenza 160*50 A26",
    "precioBase": 14990,
    "descuento": 60.0,
    "precioFinal": 5996,
    "categoria": "CAMINO DE MESA",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PRECBR011002A",
    "nombre": "Camino Mesa EC 100%Alg Bugs 160*50 A26",
    "precioBase": 14990,
    "descuento": 60.0,
    "precioFinal": 5996,
    "categoria": "CAMINO DE MESA",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PRECE03WMEA27",
    "nombre": "Neceser EC Estamp Cotton Canvas Cordelia A27",
    "precioBase": 14990,
    "descuento": 40.0,
    "precioFinal": 8994,
    "categoria": "NECESER",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PRECE03WPEA27",
    "nombre": "Neceser EC Estamp Cotton Canvas Amelia A27",
    "precioBase": 14990,
    "descuento": 40.0,
    "precioFinal": 8994,
    "categoria": "NECESER",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PRECL01FPEA27",
    "nombre": "Bolso EC Canvas Paradisus Beach 40*60 A27",
    "precioBase": 28990,
    "descuento": 20.0,
    "precioFinal": 23192,
    "categoria": "BOLSOS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PRECL01VPEA27",
    "nombre": "Bolso EC Canvas Paradisus Moss 40*60 A27",
    "precioBase": 28990,
    "descuento": 20.0,
    "precioFinal": 23192,
    "categoria": "BOLSOS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PTECL01F84W26",
    "nombre": "Pantufla EC Faux Leather Brown 38/40 W26",
    "precioBase": 16990,
    "descuento": 40.0,
    "precioFinal": 10194,
    "categoria": "PANTUFLAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PTECL02N84W26",
    "nombre": "Pantufla EC Faux Leather Black 38/40 W26",
    "precioBase": 16990,
    "descuento": 40.0,
    "precioFinal": 10194,
    "categoria": "PANTUFLAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PTECZZ005N40S",
    "nombre": "Pantufla EC Block Mauve 38/40 S26",
    "precioBase": 12990,
    "descuento": 60.0,
    "precioFinal": 5196,
    "categoria": "PANTUFLAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PTECZZ006N37S",
    "nombre": "Pantufla EC Block Gris 35/37 S26",
    "precioBase": 12990,
    "descuento": 60.0,
    "precioFinal": 5196,
    "categoria": "PANTUFLAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PTECZZ006N40S",
    "nombre": "Pantufla EC Block Gris 38/40 S26",
    "precioBase": 12990,
    "descuento": 60.0,
    "precioFinal": 5196,
    "categoria": "PANTUFLAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "PVCNZZ002STMZ",
    "nombre": "Bolsa Vacuum Storage CN 90*120 A17",
    "precioBase": 3990,
    "descuento": 30.0,
    "precioFinal": 2793,
    "categoria": "BOLSOS",
    "marca": "CANNON"
  },
  {
    "sku": "QUCNL01E20A27",
    "nombre": "Quilt CN 100%Alg Liso Aura Sand 2.0 A27",
    "precioBase": 99990,
    "descuento": 30.0,
    "precioFinal": 69993,
    "categoria": "QUILT",
    "marca": "CANNON"
  },
  {
    "sku": "QUCNL01E25A27",
    "nombre": "Quilt CN 100%Alg Liso Aura Sand 2.5 A27",
    "precioBase": 109990,
    "descuento": 30.0,
    "precioFinal": 76993,
    "categoria": "QUILT",
    "marca": "CANNON"
  },
  {
    "sku": "QUCNL04Z20A27",
    "nombre": "Quilt CN 100%Alg Liso Stonew Rufus Denim 2.0 A27",
    "precioBase": 88990,
    "descuento": 30.0,
    "precioFinal": 62293,
    "categoria": "QUILT",
    "marca": "CANNON"
  },
  {
    "sku": "QUCNL04Z25A27",
    "nombre": "Quilt CN 100%Alg Liso Stonew Rufus Denim 2.5 A27",
    "precioBase": 98990,
    "descuento": 30.0,
    "precioFinal": 69293,
    "categoria": "QUILT",
    "marca": "CANNON"
  },
  {
    "sku": "QUCNL05G20A27",
    "nombre": "Quilt CN 100%Alg Liso Stonew Rufus Gray 2.0 A27",
    "precioBase": 88990,
    "descuento": 30.0,
    "precioFinal": 62293,
    "categoria": "QUILT",
    "marca": "CANNON"
  },
  {
    "sku": "QUCNL05G25A27",
    "nombre": "Quilt CN 100%Alg Liso Stonew Rufus Gray 2.5 A27",
    "precioBase": 98990,
    "descuento": 30.0,
    "precioFinal": 69293,
    "categoria": "QUILT",
    "marca": "CANNON"
  },
  {
    "sku": "QUCNL06E25A27",
    "nombre": "Quilt CN Prewash Matelado Beige 2.5 A27",
    "precioBase": 59990,
    "descuento": 30.0,
    "precioFinal": 41993,
    "categoria": "QUILT",
    "marca": "CANNON"
  },
  {
    "sku": "QUCNL07G25A27",
    "nombre": "Quilt CN Prewash Matelado Marengo 2.5 A27 V",
    "precioBase": 59990,
    "descuento": 30.0,
    "precioFinal": 41993,
    "categoria": "QUILT",
    "marca": "CANNON"
  },
  {
    "sku": "QUCNL08S20A27",
    "nombre": "Quilt CN Prewash Matelado Rosa 2.0 A27",
    "precioBase": 49990,
    "descuento": 30.0,
    "precioFinal": 34993,
    "categoria": "QUILT",
    "marca": "CANNON"
  },
  {
    "sku": "QUCNL08S25A27",
    "nombre": "Quilt CN Prewash Matelado Rosa 2.5 A27",
    "precioBase": 59990,
    "descuento": 30.0,
    "precioFinal": 41993,
    "categoria": "QUILT",
    "marca": "CANNON"
  },
  {
    "sku": "QUCNL09B20A26",
    "nombre": "Quilt CN 100%Alg Liso Stonew Bricks White 2.0 A26",
    "precioBase": 88990,
    "descuento": 50.0,
    "precioFinal": 44495,
    "categoria": "QUILT",
    "marca": "CANNON"
  },
  {
    "sku": "QUCNL09V20A27",
    "nombre": "Quilt CN Prewash Matelado Verde 2.0 A27",
    "precioBase": 49990,
    "descuento": 30.0,
    "precioFinal": 34993,
    "categoria": "QUILT",
    "marca": "CANNON"
  },
  {
    "sku": "QUCNL09V25A27",
    "nombre": "Quilt CN Prewash Matelado Verde 2.5 A27",
    "precioBase": 59990,
    "descuento": 30.0,
    "precioFinal": 41993,
    "categoria": "QUILT",
    "marca": "CANNON"
  },
  {
    "sku": "QUECE01W25S27",
    "nombre": "Quilt EC Estamp Amelia 2.5 S27",
    "precioBase": 59990,
    "descuento": 30.0,
    "precioFinal": 41993,
    "categoria": "QUILT",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "QUECE01W30S27",
    "nombre": "Quilt EC Estamp Amelia 3.0 S27",
    "precioBase": 69990,
    "descuento": 30.0,
    "precioFinal": 48993,
    "categoria": "QUILT",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "QUECE02W25S27",
    "nombre": "Quilt EC Estamp Aurelia 2.5 S27",
    "precioBase": 59990,
    "descuento": 30.0,
    "precioFinal": 41993,
    "categoria": "QUILT",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "QUECE02W30S27",
    "nombre": "Quilt EC Estamp Aurelia 3.0 S27",
    "precioBase": 69990,
    "descuento": 30.0,
    "precioFinal": 48993,
    "categoria": "QUILT",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "QUECE04W25S27",
    "nombre": "Quilt EC Estamp Celia 2.5 S27",
    "precioBase": 59990,
    "descuento": 30.0,
    "precioFinal": 41993,
    "categoria": "QUILT",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "QUECE04W30S27",
    "nombre": "Quilt EC Estamp Celia 3.0 S27",
    "precioBase": 69990,
    "descuento": 30.0,
    "precioFinal": 48993,
    "categoria": "QUILT",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "QUECL05C20S27",
    "nombre": "Quilt EC Liso Stonewash Chini Cloud 2.0 S27",
    "precioBase": 68990,
    "descuento": 40.0,
    "precioFinal": 41394,
    "categoria": "QUILT",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "QUECL05C25S27",
    "nombre": "Quilt EC Liso Stonewash Chini Cloud 2.5 S27",
    "precioBase": 78990,
    "descuento": 40.0,
    "precioFinal": 47394,
    "categoria": "QUILT",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "QUECL05C30S27",
    "nombre": "Quilt EC Liso Stonewash Chini Cloud 3.0 S27",
    "precioBase": 88990,
    "descuento": 40.0,
    "precioFinal": 53394,
    "categoria": "QUILT",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "QUECL06V20S27",
    "nombre": "Quilt EC Liso Stonewash Chini Moss 2.0 S27",
    "precioBase": 68990,
    "descuento": 40.0,
    "precioFinal": 41394,
    "categoria": "QUILT",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "QURSJ01G20A27",
    "nombre": "Quilt RS Jacq Polycotton Aitana Gray 2.0 A27",
    "precioBase": 99990,
    "descuento": 30.0,
    "precioFinal": 69993,
    "categoria": "QUILT",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "QURSJ01G25A27",
    "nombre": "Quilt RS Jacq Polycotton Aitana Gray 2.5 A27",
    "precioBase": 109990,
    "descuento": 30.0,
    "precioFinal": 76993,
    "categoria": "QUILT",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "QURSJ01G30A27",
    "nombre": "Quilt RS Jacq Polycotton Aitana Gray 3.0 A27",
    "precioBase": 119990,
    "descuento": 30.0,
    "precioFinal": 83993,
    "categoria": "QUILT",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "QURSJ02B20A27",
    "nombre": "Quilt RS Jacq Polycotton Aitana Ivory 2.0 A27",
    "precioBase": 99990,
    "descuento": 30.0,
    "precioFinal": 69993,
    "categoria": "QUILT",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "QURSJ03S20A27",
    "nombre": "Quilt RS Jacq Polycotton Aitana Blush 2.0 A27",
    "precioBase": 99990,
    "descuento": 30.0,
    "precioFinal": 69993,
    "categoria": "QUILT",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "QURSJ03S25A27",
    "nombre": "Quilt RS Jacq Polycotton Aitana Blush 2.5 A27",
    "precioBase": 109990,
    "descuento": 30.0,
    "precioFinal": 76993,
    "categoria": "QUILT",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "QURSJ03S30A27",
    "nombre": "Quilt RS Jacq Polycotton Aitana Blush 3.0 A27",
    "precioBase": 119990,
    "descuento": 30.0,
    "precioFinal": 83993,
    "categoria": "QUILT",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "QURSL04V20A27",
    "nombre": "Quilt RS 100%Alg Liso Botanic Sage 2.0 A27",
    "precioBase": 68990,
    "descuento": 30.0,
    "precioFinal": 48293,
    "categoria": "QUILT",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "QURSL04V25A27",
    "nombre": "Quilt RS 100%Alg Liso Botanic Sage 2.5 A27",
    "precioBase": 78990,
    "descuento": 30.0,
    "precioFinal": 55293,
    "categoria": "QUILT",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "QURSL05B20A26",
    "nombre": "Quilt RS Cotton Stonewash Nuit White 2.0 A26",
    "precioBase": 69990,
    "descuento": 40.0,
    "precioFinal": 41994,
    "categoria": "QUILT",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "QURSL05B25A26",
    "nombre": "Quilt RS Cotton Stonewash Nuit White 2.5 A26",
    "precioBase": 79990,
    "descuento": 40.0,
    "precioFinal": 47994,
    "categoria": "QUILT",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "QURSL05G25A26",
    "nombre": "Quilt RS Cotton Stonewash Nuit Gray 2.5 A26",
    "precioBase": 79990,
    "descuento": 40.0,
    "precioFinal": 47994,
    "categoria": "QUILT",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "SFECBQ001A57Z",
    "nombre": "Set Fda Alm EC 200H 100%Alg Liso Blanco 52*76 A24",
    "precioBase": 12990,
    "descuento": 40.0,
    "precioFinal": 7794,
    "categoria": "FUNDA DE ALMOHADAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "SFECBQ001A59Z",
    "nombre": "Set Fda Alm EC 200H 100%Alg Liso Blanco 52*91 A24",
    "precioBase": 14990,
    "descuento": 40.0,
    "precioFinal": 8994,
    "categoria": "FUNDA DE ALMOHADAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "SFECBQ003A57Z",
    "nombre": "Set Fda Alm EC 200H 100%Alg Liso Negro 52*76 A24",
    "precioBase": 12990,
    "descuento": 50.0,
    "precioFinal": 6495,
    "categoria": "FUNDA DE ALMOHADAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "SFECBQ003A59Z",
    "nombre": "Set Fda Alm EC 200H 100%Alg Liso Negro 52*91 A24",
    "precioBase": 14990,
    "descuento": 50.0,
    "precioFinal": 7495,
    "categoria": "FUNDA DE ALMOHADAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "SFECBQ006A57A",
    "nombre": "Set Fda Alm EC 200H 100%Alg Liso Arena 51*76 A25",
    "precioBase": 12990,
    "descuento": 50.0,
    "precioFinal": 6495,
    "categoria": "FUNDA DE ALMOHADAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "SFECBQ006A59A",
    "nombre": "Set Fda Alm EC 200H 100%Alg Liso Arena 51*91 A25",
    "precioBase": 14990,
    "descuento": 50.0,
    "precioFinal": 7495,
    "categoria": "FUNDA DE ALMOHADAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "SFECBQ007A59A",
    "nombre": "Set Fda Alm EC 200H 100%Alg Liso Menta 51*91 A25",
    "precioBase": 14990,
    "descuento": 60.0,
    "precioFinal": 5996,
    "categoria": "FUNDA DE ALMOHADAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "SFECBQ008A59A",
    "nombre": "Set Fda Alm EC 200H 100%Alg Liso Lila 51*91 A25",
    "precioBase": 14990,
    "descuento": 60.0,
    "precioFinal": 5996,
    "categoria": "FUNDA DE ALMOHADAS",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "SICNBIA01P15Z",
    "nombre": "Sabana Inf CN 500H 100%Alg Liso White 1.5 A26",
    "precioBase": 59990,
    "descuento": 30.0,
    "precioFinal": 41993,
    "categoria": "SABANA INFERIOR",
    "marca": "CANNON"
  },
  {
    "sku": "SICNBIA01P30Z",
    "nombre": "Sabana Inf CN 500H 100%Alg Liso White 3.0 A26",
    "precioBase": 89990,
    "descuento": 30.0,
    "precioFinal": 62993,
    "categoria": "SABANA INFERIOR",
    "marca": "CANNON"
  },
  {
    "sku": "SIECBQ001P15Z",
    "nombre": "Sabana Inf EC 200H 100%Alg Liso Blanco 1.5 A24",
    "precioBase": 24990,
    "descuento": 50.0,
    "precioFinal": 12495,
    "categoria": "SABANA INFERIOR",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "SIECBQ001P20Z",
    "nombre": "Sabana Inf EC 200H 100%Alg Liso Blanco 2.0 A24",
    "precioBase": 29990,
    "descuento": 50.0,
    "precioFinal": 14995,
    "categoria": "SABANA INFERIOR",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "SIECBQ001P25Z",
    "nombre": "Sabana Inf EC 200H 100%Alg Liso Blanco 2.5 A24",
    "precioBase": 34990,
    "descuento": 50.0,
    "precioFinal": 17495,
    "categoria": "SABANA INFERIOR",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "SIECBQ003P15Z",
    "nombre": "Sabana Inf EC 200H 100%Alg Liso Negro 1.5 A24",
    "precioBase": 24990,
    "descuento": 60.0,
    "precioFinal": 9996,
    "categoria": "SABANA INFERIOR",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "SIECBQ006P15A",
    "nombre": "Sabana Inf EC 200H 100%Alg Liso Arena 1.5 A25",
    "precioBase": 24990,
    "descuento": 40.0,
    "precioFinal": 14994,
    "categoria": "SABANA INFERIOR",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "SIECBQ006P20A",
    "nombre": "Sabana Inf EC 200H 100%Alg Liso Arena 2.0 A25",
    "precioBase": 29990,
    "descuento": 40.0,
    "precioFinal": 17994,
    "categoria": "SABANA INFERIOR",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "SIECBQ006P25A",
    "nombre": "Sabana Inf EC 200H 100%Alg Liso Arena 2.5 A25",
    "precioBase": 34990,
    "descuento": 40.0,
    "precioFinal": 20994,
    "categoria": "SABANA INFERIOR",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "SIECBQ006P30A",
    "nombre": "Sabana Inf EC 200H 100%Alg Liso Arena 3.0 A25",
    "precioBase": 36990,
    "descuento": 40.0,
    "precioFinal": 22194,
    "categoria": "SABANA INFERIOR",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "SIECBQ007P20A",
    "nombre": "Sabana Inf EC 200H 100%Alg Liso Menta 2.0 A25",
    "precioBase": 29990,
    "descuento": 50.0,
    "precioFinal": 14995,
    "categoria": "SABANA INFERIOR",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "SIECBQ007P25A",
    "nombre": "Sabana Inf EC 200H 100%Alg Liso Menta 2.5 A25",
    "precioBase": 34990,
    "descuento": 50.0,
    "precioFinal": 17495,
    "categoria": "SABANA INFERIOR",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "SIECBQ007P30A",
    "nombre": "Sabana Inf EC 200H 100%Alg Liso Menta 3.0 A25",
    "precioBase": 36990,
    "descuento": 50.0,
    "precioFinal": 18495,
    "categoria": "SABANA INFERIOR",
    "marca": "ELEMENTS & CO"
  },
  {
    "sku": "SIRSBH002P15Z",
    "nombre": "Sabana Inf RS 300H 100%Alg Liso Sand 1.5 A25",
    "precioBase": 36990,
    "descuento": 30.0,
    "precioFinal": 25893,
    "categoria": "SABANA INFERIOR",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "SIRSBH002P20Z",
    "nombre": "Sabana Inf RS 300H 100%Alg Liso Sand 2.0 A25",
    "precioBase": 44990,
    "descuento": 30.0,
    "precioFinal": 31493,
    "categoria": "SABANA INFERIOR",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "SIRSBH002P25Z",
    "nombre": "Sabana Inf RS 300H 100%Alg Liso Sand 2.5 A25",
    "precioBase": 49990,
    "descuento": 30.0,
    "precioFinal": 34993,
    "categoria": "SABANA INFERIOR",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "SIRSBH003P20Z",
    "nombre": "Sabana Inf RS 300H 100%Alg Liso Fog 2.0 A25",
    "precioBase": 44990,
    "descuento": 30.0,
    "precioFinal": 31493,
    "categoria": "SABANA INFERIOR",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "SIRSBH003P25Z",
    "nombre": "Sabana Inf RS 300H 100%Alg Liso Fog 2.5 A25",
    "precioBase": 49990,
    "descuento": 30.0,
    "precioFinal": 34993,
    "categoria": "SABANA INFERIOR",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "SIRSBH003P30Z",
    "nombre": "Sabana Inf RS 300H 100%Alg Liso Fog 3.0 A25",
    "precioBase": 54990,
    "descuento": 30.0,
    "precioFinal": 38493,
    "categoria": "SABANA INFERIOR",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "SIRSBH005P15A",
    "nombre": "Sabana Inf RS 300H 100%Alg Liso Ice 1.5 A25",
    "precioBase": 36990,
    "descuento": 60.0,
    "precioFinal": 14796,
    "categoria": "SABANA INFERIOR",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "SIRSBH005P20A",
    "nombre": "Sabana Inf RS 300H 100%Alg Liso Ice 2.0 A25",
    "precioBase": 44990,
    "descuento": 60.0,
    "precioFinal": 17996,
    "categoria": "SABANA INFERIOR",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "SIRSBH005P25A",
    "nombre": "Sabana Inf RS 300H 100%Alg Liso Ice 2.5 A25",
    "precioBase": 49990,
    "descuento": 60.0,
    "precioFinal": 19996,
    "categoria": "SABANA INFERIOR",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "SIRSBH007P15A",
    "nombre": "Sabana Inf RS 300H 100%Alg Liso Rose 1.5 A25",
    "precioBase": 36990,
    "descuento": 60.0,
    "precioFinal": 14796,
    "categoria": "SABANA INFERIOR",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "SIRSBH007P20A",
    "nombre": "Sabana Inf RS 300H 100%Alg Liso Rose 2.0 A25",
    "precioBase": 44990,
    "descuento": 60.0,
    "precioFinal": 17996,
    "categoria": "SABANA INFERIOR",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "SIRSBH007P25A",
    "nombre": "Sabana Inf RS 300H 100%Alg Liso Rose 2.5 A25",
    "precioBase": 49990,
    "descuento": 60.0,
    "precioFinal": 19996,
    "categoria": "SABANA INFERIOR",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "SIRSBHA01P15Z",
    "nombre": "Sabana Inf RS 300H 100%Alg Liso White 1.5 A17",
    "precioBase": 36990,
    "descuento": 40.0,
    "precioFinal": 22194,
    "categoria": "SABANA INFERIOR",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "SIRSBHA01P20Z",
    "nombre": "Sabana Inf RS 300H 100%Alg Liso White 2.0 A17",
    "precioBase": 44990,
    "descuento": 40.0,
    "precioFinal": 26994,
    "categoria": "SABANA INFERIOR",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "SIRSBHA01P25Z",
    "nombre": "Sabana Inf RS 300H 100%Alg Liso White 2.5 A17",
    "precioBase": 49990,
    "descuento": 40.0,
    "precioFinal": 29994,
    "categoria": "SABANA INFERIOR",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "SIRSBHA01P30Z",
    "nombre": "Sabana Inf RS 300H 100%Alg Liso White 3.0 A17",
    "precioBase": 54990,
    "descuento": 40.0,
    "precioFinal": 32994,
    "categoria": "SABANA INFERIOR",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TOCNL004WBANA",
    "nombre": "Toalla CN LowTwist 100%Alg White Baño 70X140 A26",
    "precioBase": 18990,
    "descuento": 40.0,
    "precioFinal": 11394,
    "categoria": "TOALLAS BAÑO",
    "marca": "CANNON"
  },
  {
    "sku": "TOCNL004WMANA",
    "nombre": "Toalla CN LowTwist 100%Alg White Mano 50X80 A26",
    "precioBase": 8990,
    "descuento": 40.0,
    "precioFinal": 5394,
    "categoria": "TOALLAS BAÑO",
    "marca": "CANNON"
  },
  {
    "sku": "TOCNL004WSBAA",
    "nombre": "Toalla CN LowTwist 100%Alg White S/Baño 90X170 A26",
    "precioBase": 28990,
    "descuento": 40.0,
    "precioFinal": 17394,
    "categoria": "TOALLAS BAÑO",
    "marca": "CANNON"
  },
  {
    "sku": "TOCNL005KBANA",
    "nombre": "Toalla CN LowTwist 100%Alg Smoke Baño 70X140 A26",
    "precioBase": 18990,
    "descuento": 40.0,
    "precioFinal": 11394,
    "categoria": "TOALLAS BAÑO",
    "marca": "CANNON"
  },
  {
    "sku": "TOCNL005KMANA",
    "nombre": "Toalla CN LowTwist 100%Alg Smoke Mano 50X80 A26",
    "precioBase": 8990,
    "descuento": 40.0,
    "precioFinal": 5394,
    "categoria": "TOALLAS BAÑO",
    "marca": "CANNON"
  },
  {
    "sku": "TOCNL005SKBAA",
    "nombre": "Toalla CN LowTwist 100%Alg Smoke S/Baño 90X170 A26",
    "precioBase": 28990,
    "descuento": 40.0,
    "precioFinal": 17394,
    "categoria": "TOALLAS BAÑO",
    "marca": "CANNON"
  },
  {
    "sku": "TOCNL006SBANA",
    "nombre": "Toalla CN LowTwist 100%Alg Sage Baño 70X140 A26",
    "precioBase": 18990,
    "descuento": 40.0,
    "precioFinal": 11394,
    "categoria": "TOALLAS BAÑO",
    "marca": "CANNON"
  },
  {
    "sku": "TOCNL006SMANA",
    "nombre": "Toalla CN LowTwist 100%Alg Sage Mano 50X80 A26",
    "precioBase": 8990,
    "descuento": 40.0,
    "precioFinal": 5394,
    "categoria": "TOALLAS BAÑO",
    "marca": "CANNON"
  },
  {
    "sku": "TOCNL006SSBAA",
    "nombre": "Toalla CN LowTwist 100%Alg Sage S/Baño 90X170 A26",
    "precioBase": 28990,
    "descuento": 40.0,
    "precioFinal": 17394,
    "categoria": "TOALLAS BAÑO",
    "marca": "CANNON"
  },
  {
    "sku": "TOCNL007TBANA",
    "nombre": "Toalla CN LowTwist 100%Alg Taupe Baño 70X140 A26",
    "precioBase": 18990,
    "descuento": 40.0,
    "precioFinal": 11394,
    "categoria": "TOALLAS BAÑO",
    "marca": "CANNON"
  },
  {
    "sku": "TOCNL007TMANA",
    "nombre": "Toalla CN LowTwist 100%Alg Taupe Mano 50X80 A26",
    "precioBase": 8990,
    "descuento": 40.0,
    "precioFinal": 5394,
    "categoria": "TOALLAS BAÑO",
    "marca": "CANNON"
  },
  {
    "sku": "TOCNL007TSBAA",
    "nombre": "Toalla CN LowTwist 100%Alg Taupe S/Baño 90X170 A26",
    "precioBase": 28990,
    "descuento": 40.0,
    "precioFinal": 17394,
    "categoria": "TOALLAS BAÑO",
    "marca": "CANNON"
  },
  {
    "sku": "TOCNL09EBAA27",
    "nombre": "Toalla CN LowTwist 100%Alg Nude Mano 50*80 A27",
    "precioBase": 8990,
    "descuento": 40.0,
    "precioFinal": 5394,
    "categoria": "TOALLAS BAÑO",
    "marca": "CANNON"
  },
  {
    "sku": "TOCNL09EMAA27",
    "nombre": "Toalla CN LowTwist 100%Alg Nude Baño 70*140 A27",
    "precioBase": 18990,
    "descuento": 40.0,
    "precioFinal": 11394,
    "categoria": "TOALLAS BAÑO",
    "marca": "CANNON"
  },
  {
    "sku": "TOCNL09ESBA27",
    "nombre": "Toalla CN LowTwist 100%Alg Nude S/Baño 90*170 A27",
    "precioBase": 28990,
    "descuento": 40.0,
    "precioFinal": 17394,
    "categoria": "TOALLAS BAÑO",
    "marca": "CANNON"
  },
  {
    "sku": "TORSBE002BANA",
    "nombre": "Toalla RS 700gr 100%Alg Charcoal Baño 70*140 A25",
    "precioBase": 19990,
    "descuento": 40.0,
    "precioFinal": 11994,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE002MANA",
    "nombre": "Toalla RS 700gr 100%Alg Charcoal Mano 50*90 A25",
    "precioBase": 9990,
    "descuento": 40.0,
    "precioFinal": 5994,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE002PISA",
    "nombre": "Toalla RS 800gr 100%Alg Charcoal Piso 50*80 A25",
    "precioBase": 9990,
    "descuento": 50.0,
    "precioFinal": 4995,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE002SBAA",
    "nombre": "Toalla RS 700gr 100%Alg Charcoal S/Baño 90*170 A25",
    "precioBase": 29990,
    "descuento": 40.0,
    "precioFinal": 17994,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE002VISA",
    "nombre": "Toalla RS 700gr 100%Alg Charcoal Visita 30*50 A25",
    "precioBase": 3990,
    "descuento": 40.0,
    "precioFinal": 2394,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE003BANA",
    "nombre": "Toalla RS 700gr 100%Alg Aqua Baño 70*140 A25",
    "precioBase": 19990,
    "descuento": 40.0,
    "precioFinal": 11994,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE003MANA",
    "nombre": "Toalla RS 700gr 100%Alg Aqua Mano 50*90 A25",
    "precioBase": 9990,
    "descuento": 40.0,
    "precioFinal": 5994,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE003PISA",
    "nombre": "Toalla RS 800gr 100%Alg Aqua Piso 50*80 A25",
    "precioBase": 9990,
    "descuento": 50.0,
    "precioFinal": 4995,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE003SBAA",
    "nombre": "Toalla RS 700gr 100%Alg Aqua S/Baño 90*170 A25",
    "precioBase": 29990,
    "descuento": 40.0,
    "precioFinal": 17994,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE003VISA",
    "nombre": "Toalla RS 700gr 100%Alg Aqua Visita 30*50 A25",
    "precioBase": 3990,
    "descuento": 40.0,
    "precioFinal": 2394,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE004BANA",
    "nombre": "Toalla RS 700gr 100%Alg Lavander Baño 70*140 A25",
    "precioBase": 19990,
    "descuento": 40.0,
    "precioFinal": 11994,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE004MANA",
    "nombre": "Toalla RS 700gr 100%Alg Lavander Mano 50*90 A25",
    "precioBase": 9990,
    "descuento": 40.0,
    "precioFinal": 5994,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE004PISA",
    "nombre": "Toalla RS 800gr 100%Alg Lavander Piso 50*80 A25",
    "precioBase": 9990,
    "descuento": 50.0,
    "precioFinal": 4995,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE004SBAA",
    "nombre": "Toalla RS 700gr 100%Alg Lavander S/Baño 90*170 A25",
    "precioBase": 29990,
    "descuento": 40.0,
    "precioFinal": 17994,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE004VISA",
    "nombre": "Toalla RS 700gr 100%Alg Lavander Visita 30*50 A25",
    "precioBase": 3990,
    "descuento": 40.0,
    "precioFinal": 2394,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE005BANA",
    "nombre": "Toalla RS 700gr 100%Alg Pearl Baño 70*140 A25",
    "precioBase": 19990,
    "descuento": 40.0,
    "precioFinal": 11994,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE005MANA",
    "nombre": "Toalla RS 700gr 100%Alg Pearl Mano 50*90 A25",
    "precioBase": 9990,
    "descuento": 40.0,
    "precioFinal": 5994,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE005PISA",
    "nombre": "Toalla RS 800gr 100%Alg Pearl Piso 50*80 A25",
    "precioBase": 9990,
    "descuento": 50.0,
    "precioFinal": 4995,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE005SBAA",
    "nombre": "Toalla RS 700gr 100%Alg Pearl S/Baño 90*170 A25",
    "precioBase": 29990,
    "descuento": 40.0,
    "precioFinal": 17994,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE005VISA",
    "nombre": "Toalla RS 700gr 100%Alg Pearl Visita 30*50 A25",
    "precioBase": 3990,
    "descuento": 40.0,
    "precioFinal": 2394,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE006BANA",
    "nombre": "Toalla RS 700gr 100%Alg Oat Baño 70*140 A25",
    "precioBase": 19990,
    "descuento": 40.0,
    "precioFinal": 11994,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE006MANA",
    "nombre": "Toalla RS 700gr 100%Alg Oat Mano 50*90 A25",
    "precioBase": 9990,
    "descuento": 40.0,
    "precioFinal": 5994,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE006PISA",
    "nombre": "Toalla RS 800gr 100%Alg Oat Piso 50*80 A25",
    "precioBase": 9990,
    "descuento": 50.0,
    "precioFinal": 4995,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE006SBAA",
    "nombre": "Toalla RS 700gr 100%Alg Oat S/Baño 90*170 A25",
    "precioBase": 29990,
    "descuento": 40.0,
    "precioFinal": 17994,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBE006VISA",
    "nombre": "Toalla RS 700gr 100%Alg Oat Visita 30*50 A25",
    "precioBase": 3990,
    "descuento": 40.0,
    "precioFinal": 2394,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBEA01BANF",
    "nombre": "Toalla RS 700gr 100%Alg White Baño 70*140 A22",
    "precioBase": 19990,
    "descuento": 40.0,
    "precioFinal": 11994,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBEA01MANF",
    "nombre": "Toalla RS 700gr 100%Alg White Mano 50*90 A22",
    "precioBase": 9990,
    "descuento": 40.0,
    "precioFinal": 5994,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBEA01SBAF",
    "nombre": "Toalla RS 700gr 100%Alg White S/Baño 90*170 A22",
    "precioBase": 29990,
    "descuento": 40.0,
    "precioFinal": 17994,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TORSBEA01VISF",
    "nombre": "Toalla RS 700gr 100%Alg White Visita 30*50 A22",
    "precioBase": 3990,
    "descuento": 40.0,
    "precioFinal": 2394,
    "categoria": "TOALLAS BAÑO",
    "marca": "ROYAL SUPREME"
  },
  {
    "sku": "TPCNBS00300FS",
    "nombre": "Toalla Outdoor CN 200g MF Fucsia 80*160 A26",
    "precioBase": 9990,
    "descuento": 30.0,
    "precioFinal": 6993,
    "categoria": "TOALLAS PLAYA OUTDOOR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNBS00400FS",
    "nombre": "Toalla Outdoor CN 200g MF Gris 80*160 A26",
    "precioBase": 9990,
    "descuento": 30.0,
    "precioFinal": 6993,
    "categoria": "TOALLAS PLAYA OUTDOOR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNBS00600FS",
    "nombre": "Toalla Outdoor CN 200g MF Turquesa 80*160 A26",
    "precioBase": 9990,
    "descuento": 30.0,
    "precioFinal": 6993,
    "categoria": "TOALLAS PLAYA OUTDOOR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNBS00800FS",
    "nombre": "Playa Bolso CN 380g MF Fluor Turquesa 80*160 S26",
    "precioBase": 16990,
    "descuento": 50.0,
    "precioFinal": 8495,
    "categoria": "TOALLAS PLAYA MICROFIBRA",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNBS00900FS",
    "nombre": "Playa Bolso CN 380g MF Fluor Fucsia 80*160 S26",
    "precioBase": 16990,
    "descuento": 50.0,
    "precioFinal": 8495,
    "categoria": "TOALLAS PLAYA MICROFIBRA",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNBS01100FS",
    "nombre": "Playa Bolso CN 380g MF Fluor Azulino 80*160 S26",
    "precioBase": 16990,
    "descuento": 50.0,
    "precioFinal": 8495,
    "categoria": "TOALLAS PLAYA MICROFIBRA",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE01WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Peras 80*160 S27",
    "precioBase": 19990,
    "descuento": 50.0,
    "precioFinal": 9995,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE02WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Nectar 80*160 S27",
    "precioBase": 19990,
    "descuento": 50.0,
    "precioFinal": 9995,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE03WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Loros 80*160 S27",
    "precioBase": 19990,
    "descuento": 50.0,
    "precioFinal": 9995,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE04WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Calathea 80*160 S27",
    "precioBase": 19990,
    "descuento": 50.0,
    "precioFinal": 9995,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE05WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Liana 80*160 S27",
    "precioBase": 19990,
    "descuento": 50.0,
    "precioFinal": 9995,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE06WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Buganvilia 80*160 S27",
    "precioBase": 19990,
    "descuento": 50.0,
    "precioFinal": 9995,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE07WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Sophie 80*160 S27",
    "precioBase": 19990,
    "descuento": 50.0,
    "precioFinal": 9995,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE08WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Brote 80*160 S27",
    "precioBase": 19990,
    "descuento": 50.0,
    "precioFinal": 9995,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE10WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Trigono 80*160 S27",
    "precioBase": 19990,
    "descuento": 50.0,
    "precioFinal": 9995,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE11WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Ninja 80*160 S27",
    "precioBase": 19990,
    "descuento": 50.0,
    "precioFinal": 9995,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE12WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Olas 80*160 S27",
    "precioBase": 19990,
    "descuento": 50.0,
    "precioFinal": 9995,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE14WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Gecko 80*160 S27",
    "precioBase": 19990,
    "descuento": 50.0,
    "precioFinal": 9995,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE19WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Palma 100*180 S27",
    "precioBase": 28990,
    "descuento": 50.0,
    "precioFinal": 14495,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE20WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Julia 100*180 S27",
    "precioBase": 28990,
    "descuento": 50.0,
    "precioFinal": 14495,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE21WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Guayaba 100*180 S27",
    "precioBase": 28990,
    "descuento": 50.0,
    "precioFinal": 14495,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE22WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Jaguar 100*180 S27",
    "precioBase": 28990,
    "descuento": 50.0,
    "precioFinal": 14495,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE23WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Pinzas 100*180 S27",
    "precioBase": 28990,
    "descuento": 50.0,
    "precioFinal": 14495,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE24WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Francis 100*180 S27",
    "precioBase": 28990,
    "descuento": 50.0,
    "precioFinal": 14495,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE25WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Espora 100*180 S27",
    "precioBase": 28990,
    "descuento": 50.0,
    "precioFinal": 14495,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE26WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Nacar 100*180 S27",
    "precioBase": 28990,
    "descuento": 50.0,
    "precioFinal": 14495,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE27WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Lava 100*180 S27",
    "precioBase": 28990,
    "descuento": 50.0,
    "precioFinal": 14495,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE28WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Coralino 100*180 S27",
    "precioBase": 28990,
    "descuento": 50.0,
    "precioFinal": 14495,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE29WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Atlantis 100*180 S27",
    "precioBase": 28990,
    "descuento": 50.0,
    "precioFinal": 14495,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE30WMES27",
    "nombre": "Playa CN 420g 100%Alg Jacq Trice 100*180 S27",
    "precioBase": 28990,
    "descuento": 50.0,
    "precioFinal": 14495,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE41W0SS27",
    "nombre": "Playa CN 320g 100%Alg Velour Piña 75*150 S27",
    "precioBase": 12990,
    "descuento": 50.0,
    "precioFinal": 6495,
    "categoria": "TOALLAS PLAYA VELOUR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE42W0SS27",
    "nombre": "Playa CN 320g 100%Alg Velour Naranja 75*150 S27",
    "precioBase": 12990,
    "descuento": 50.0,
    "precioFinal": 6495,
    "categoria": "TOALLAS PLAYA VELOUR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE43W0SS27",
    "nombre": "Playa CN 320g 100%Alg Velour Tropical 75*150 S27",
    "precioBase": 12990,
    "descuento": 50.0,
    "precioFinal": 6495,
    "categoria": "TOALLAS PLAYA VELOUR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE44W0SS27",
    "nombre": "Playa CN 320g 100%Alg Velour Palma 75*150 S27",
    "precioBase": 12990,
    "descuento": 50.0,
    "precioFinal": 6495,
    "categoria": "TOALLAS PLAYA VELOUR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE45W0SS27",
    "nombre": "Playa CN 320g 100%Alg Velour Vuelo 75*150 S27",
    "precioBase": 12990,
    "descuento": 50.0,
    "precioFinal": 6495,
    "categoria": "TOALLAS PLAYA VELOUR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE46W0SS27",
    "nombre": "Playa CN 320g 100%Alg Velour Monstera 75*150 S27",
    "precioBase": 12990,
    "descuento": 50.0,
    "precioFinal": 6495,
    "categoria": "TOALLAS PLAYA VELOUR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE47W0SS27",
    "nombre": "Playa CN 320g 100%Alg Velour Banano 75*150 S27",
    "precioBase": 12990,
    "descuento": 50.0,
    "precioFinal": 6495,
    "categoria": "TOALLAS PLAYA VELOUR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE48W0SS27",
    "nombre": "Playa CN 320g 100%Alg Velour California 75*150 S27",
    "precioBase": 12990,
    "descuento": 50.0,
    "precioFinal": 6495,
    "categoria": "TOALLAS PLAYA VELOUR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE49W0SS27",
    "nombre": "Playa CN 320g 100%Alg Velour Surf 75*150 S27",
    "precioBase": 12990,
    "descuento": 50.0,
    "precioFinal": 6495,
    "categoria": "TOALLAS PLAYA VELOUR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE50W0SS27",
    "nombre": "Playa CN 320g 100%Alg Velour Oleada 75*150 S27",
    "precioBase": 12990,
    "descuento": 50.0,
    "precioFinal": 6495,
    "categoria": "TOALLAS PLAYA VELOUR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE51WPES27",
    "nombre": "Playa CN 360g 100%Alg Velour Pipa 100*180 S27",
    "precioBase": 26990,
    "descuento": 50.0,
    "precioFinal": 13495,
    "categoria": "TOALLAS PLAYA VELOUR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE52WPES27",
    "nombre": "Playa CN 360g 100%Alg Velour Rio 100*180 S27",
    "precioBase": 26990,
    "descuento": 50.0,
    "precioFinal": 13495,
    "categoria": "TOALLAS PLAYA VELOUR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE53WPES27",
    "nombre": "Playa CN 360g 100%Alg Velour Janeiro 100*180 S27",
    "precioBase": 26990,
    "descuento": 50.0,
    "precioFinal": 13495,
    "categoria": "TOALLAS PLAYA VELOUR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE54WPES27",
    "nombre": "Playa CN 360g 100%Alg Velour Ipanema 100*180 S27",
    "precioBase": 26990,
    "descuento": 50.0,
    "precioFinal": 13495,
    "categoria": "TOALLAS PLAYA VELOUR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE55W0SS27",
    "nombre": "Capucha Inf CN Velour Estamp Coco 60*120 S27",
    "precioBase": 12990,
    "descuento": 50.0,
    "precioFinal": 6495,
    "categoria": "PONCHOS Y CAPUCHAS PLAYA",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE56W0SS27",
    "nombre": "Capucha Inf CN Velour Estamp Gazelle 60*120 S27",
    "precioBase": 12990,
    "descuento": 50.0,
    "precioFinal": 6495,
    "categoria": "PONCHOS Y CAPUCHAS PLAYA",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE57W0MS27",
    "nombre": "Toalla Outdoor CN 200g Estamp Vernaza 90*180 S27",
    "precioBase": 18990,
    "descuento": 50.0,
    "precioFinal": 9495,
    "categoria": "TOALLAS PLAYA OUTDOOR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE58W0MS27",
    "nombre": "Toalla Outdoor CN 200g Estamp Manarola 90*180 S27",
    "precioBase": 18990,
    "descuento": 50.0,
    "precioFinal": 9495,
    "categoria": "TOALLAS PLAYA OUTDOOR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE60WXLS27",
    "nombre": "Toalla Outdoor CN 200g Estamp Guvano 180*180 S27",
    "precioBase": 32990,
    "descuento": 50.0,
    "precioFinal": 16495,
    "categoria": "TOALLAS PLAYA OUTDOOR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNE61WXLS27",
    "nombre": "Toalla Outdoor CN 200g Estamp Fosola 180*180 S27",
    "precioBase": 32990,
    "descuento": 50.0,
    "precioFinal": 16495,
    "categoria": "TOALLAS PLAYA OUTDOOR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNL01Z0MA27",
    "nombre": "Toalla Outdoor CN 200g MF Azul 80*160 A27",
    "precioBase": 9990,
    "descuento": 30.0,
    "precioFinal": 6993,
    "categoria": "TOALLAS PLAYA OUTDOOR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNL02M0MA27",
    "nombre": "Toalla Outdoor CN 200g MF Violeta 80*160 A27",
    "precioBase": 9990,
    "descuento": 30.0,
    "precioFinal": 6993,
    "categoria": "TOALLAS PLAYA OUTDOOR",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNL31ZMES27",
    "nombre": "Playa CN 380g 100%Alg Jacq Emb Lisa Azul 100*180 S27",
    "precioBase": 24990,
    "descuento": 50.0,
    "precioFinal": 12495,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNL32GMES27",
    "nombre": "Playa CN 380g 100%Alg Jacq Emb Lisa Marengo 100*180 S27",
    "precioBase": 24990,
    "descuento": 50.0,
    "precioFinal": 12495,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNL33SMES27",
    "nombre": "Playa CN 380g 100%Alg Jacq Emb Lisa Fucsia 100*180 S27",
    "precioBase": 24990,
    "descuento": 50.0,
    "precioFinal": 12495,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNL34ZMES27",
    "nombre": "Playa CN 380g 100%Alg Jacq Emb Lisa Turq 100*180 S27",
    "precioBase": 24990,
    "descuento": 50.0,
    "precioFinal": 12495,
    "categoria": "TOALLAS PLAYA JACQUARD",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNL39SMES27",
    "nombre": "Poncho Teen CN 360g 100%Alg Terry Rosa TU S27",
    "precioBase": 29990,
    "descuento": 50.0,
    "precioFinal": 14995,
    "categoria": "PONCHOS Y CAPUCHAS PLAYA",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNL39VMES27",
    "nombre": "Poncho Teen CN 360g 100%Alg Terry Aqua TU S27",
    "precioBase": 29990,
    "descuento": 50.0,
    "precioFinal": 14995,
    "categoria": "PONCHOS Y CAPUCHAS PLAYA",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNL39ZMES27",
    "nombre": "Poncho Teen CN 360g 100%Alg Terry Navy TU S27",
    "precioBase": 29990,
    "descuento": 50.0,
    "precioFinal": 14995,
    "categoria": "PONCHOS Y CAPUCHAS PLAYA",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNL40GMES27",
    "nombre": "Poncho CN Adulto Surfer Marengo TU S27",
    "precioBase": 39990,
    "descuento": 50.0,
    "precioFinal": 19995,
    "categoria": "PONCHOS Y CAPUCHAS PLAYA",
    "marca": "CANNON"
  },
  {
    "sku": "TPCNL40SMES27",
    "nombre": "Poncho CN Adulto Surfer Coral TU S27",
    "precioBase": 39990,
    "descuento": 50.0,
    "precioFinal": 19995,
    "categoria": "PONCHOS Y CAPUCHAS PLAYA",
    "marca": "CANNON"
  }
];
