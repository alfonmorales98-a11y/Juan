
let chosenHintKind = null; // Tipo de pista global para cada partida


const characters = [
  // EJEMPLOS: reemplaza/añade todos los personajes hasta Nefer
  { id:"amber", name:"Amber", nation:"Mondstadt", element:"Pyro", weapon:"Arco", weeklyBoss:"Stormterror", talentBooks:"Libertad", ascensionMaterial:"Semilla de Fuego Eterno", version:1.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/amber/image.png?strip=all&quality=100", statOnAscension:"Ataque Porcentual" },
  { id:"kaeya", name:"Kaeya", nation:"Mondstadt", element:"Cryo", weapon:"Espada Ligera", weeklyBoss:"Boreas", talentBooks:"Poesia", ascensionMaterial:"Nucleo de Escarcha", version:1.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/kaeya/image.png?strip=all&quality=100", statOnAscension:"Recarga de Energia" },
  { id:"lisa", name:"Lisa", nation:"Mondstadt", element:"Electro", weapon:"Catalizador", weeklyBoss:"Stormterror", talentBooks:"Poesia", ascensionMaterial:"Prisma del Relampago", version:1.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/lisa/image.png?strip=all&quality=100", statOnAscension:"Maestria Elemental" },
  { id:"barbara", name:"Barbara", nation:"Mondstadt", element:"Hydro", weapon:"Catalizador", weeklyBoss:"Boreas", talentBooks:"Libertad", ascensionMaterial:"Corazon Purificador", version:1.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/barbara/image.png?strip=all&quality=100", statOnAscension:"Vida Porcentual" },
  { id:"noelle", name:"Noelle", nation:"Mondstadt", element:"Geo", weapon:"Mandoble", weeklyBoss:"Stormterror", talentBooks:"Resistencia", ascensionMaterial:"Pilar de Basalto", version:1.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/noelle/image.png?strip=all&quality=100", statOnAscension:"Defensa Porcentual" },
  { id:"bennett", name:"Bennett", nation:"Mondstadt", element:"Pyro", weapon:"Espada Ligera", weeklyBoss:"Stormterror", talentBooks:"Resistencia", ascensionMaterial:"Semilla de Fuego Eterno", version:1.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/bennett/image.png?strip=all&quality=100", statOnAscension:"Recarga de Energia" },
  { id:"razor", name:"Razor", nation:"Mondstadt", element:"Electro", weapon:"Mandoble", weeklyBoss:"Stormterror", talentBooks:"Resistencia", ascensionMaterial:"Prisma del Relampago", version:1.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/razor/image.png?strip=all&quality=100", statOnAscension:"Bono de Daño Fisico" },
  { id:"beidou", name:"Beidou", nation:"Liyue", element:"Electro", weapon:"Mandoble", weeklyBoss:"Stormterror", talentBooks:"Oro", ascensionMaterial:"Prisma del Relampago", version:1.0, img:"https://static.wikia.nocookie.net/gen-impact/images/f/f6/Personaje_Beidou.png/revision/latest?cb=20210330173757&path-prefix=es", statOnAscension:"Bono de Daño Electro" },
  { id:"fischl", name:"Fischl", nation:"Mondstadt", element:"Electro", weapon:"Arco", weeklyBoss:"Boreas", talentBooks:"Poesia", ascensionMaterial:"Prisma del Relampago", version:1.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/fischl/image.png?strip=all&quality=100", statOnAscension:"Ataque Porcentual" },
  { id:"xiangling", name:"Xiangling", nation:"Liyue", element:"Pyro", weapon:"Lanza", weeklyBoss:"Stormterror", talentBooks:"Esfuerzo", ascensionMaterial:"Semilla de Fuego Eterno", version:1.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/xiangling/image.png?strip=all&quality=100", statOnAscension:"Maestria Elemental" },
  { id:"xingqiu", name:"Xingqiu", nation:"Liyue", element:"Hydro", weapon:"Espada Ligera", weeklyBoss:"Boreas", talentBooks:"Oro", ascensionMaterial:"Corazon Purificador", version:1.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/xingqiu/image.png?strip=all&quality=100", statOnAscension:"Ataque Porcentual" },
  { id:"chongyun", name:"Chongyun", nation:"Liyue", element:"Cryo", weapon:"Mandoble", weeklyBoss:"Stormterror", talentBooks:"Esfuerzo", ascensionMaterial:"Nucleo de Escarcha", version:1.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/chongyun/image.png?strip=all&quality=100", statOnAscension:"Ataque Porcentual" },
  { id:"ningguang", name:"Ningguang", nation:"Liyue", element:"Geo", weapon:"Catalizador", weeklyBoss:"Boreas", talentBooks:"Prosperidad", ascensionMaterial:"Pilar de Basalto", version:1.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/ningguang/image.png?strip=all&quality=100", statOnAscension:"Bono de Daño Geo" },
  { id:"sucrose", name:"Sucrose", nation:"Mondstadt", element:"Anemo", weapon:"Catalizador", weeklyBoss:"Boreas", talentBooks:"Libertad", ascensionMaterial:"Semilla de Huracan", version:1.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/sucrose/image.png?strip=all&quality=100", statOnAscension:"Bono de Daño Anemo" },
  { id:"venti", name:"Venti", nation:"Mondstadt", element:"Anemo", weapon:"Arco", weeklyBoss:"Boreas", talentBooks:"Poesia", ascensionMaterial:"Semilla de Huracan", version:1.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/venti/image.png?strip=all&quality=100", statOnAscension:"Recarga de Energia" },
  { id:"klee", name:"Klee", nation:"Mondstadt", element:"Pyro", weapon:"Catalizador", weeklyBoss:"Boreas", talentBooks:"Libertad", ascensionMaterial:"Semilla de Fuego Eterno", version:1.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/klee/image.png?strip=all&quality=100", statOnAscension:"Bono de Daño Pyro" },
  { id:"jean", name:"Jean", nation:"Mondstadt", element:"Anemo", weapon:"Espada Ligera", weeklyBoss:"Stormterror", talentBooks:"Resistencia", ascensionMaterial:"Semilla de Huracan", version:1.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/jean/image.png?strip=all&quality=100", statOnAscension:"Bono de Curacion" },
  { id:"diluc", name:"Diluc", nation:"Mondstadt", element:"Pyro", weapon:"Mandoble", weeklyBoss:"Stormterror", talentBooks:"Resistencia", ascensionMaterial:"Semilla de Fuego Eterno", version:1.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/diluc/image.png?strip=all&quality=100", statOnAscension:"Probabilidad Critca" },
  { id:"keqing", name:"Keqing", nation:"Liyue", element:"Electro", weapon:"Espada Ligera", weeklyBoss:"Boreas", talentBooks:"Prosperidad", ascensionMaterial:"Prisma del Relampago", version:1.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/keqing/image.png?strip=all&quality=100", statOnAscension:"Daño Critico" },
  { id:"mona", name:"Mona", nation:"Mondstadt", element:"Hydro", weapon:"Catalizador", weeklyBoss:"Boreas", talentBooks:"Resistencia", ascensionMaterial:"Corazon Purificador", version:1.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/mona/image.png?strip=all&quality=100", statOnAscension:"Recarga de Energia" },
  { id:"qiqi", name:"Qiqi", nation:"Liyue", element:"Cryo", weapon:"Espada Ligera", weeklyBoss:"Boreas", talentBooks:"Prosperidad", ascensionMaterial:"Nucleo de Escarcha", version:1.0, img:"https://cdn-icons-png.freepik.com/256/6191/6191267.png?semt=ais_white_label", statOnAscension:"Bono de Curacion" },
  { id:"tartaglia", name:"Tartaglia (Childe)", nation:"Snezhnaya", element:"Hydro", weapon:"Arco", weeklyBoss:"Nobile", talentBooks:"Libertad", ascensionMaterial:"Corazon Purificador", version:1.1, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/tartaglia/image.png?strip=all&quality=100", statOnAscension:"Bono de Daño Hydro" },
  { id:"diona", name:"Diona", nation:"Mondstadt", element:"Cryo", weapon:"Arco", weeklyBoss:"Nobile", talentBooks:"Libertad", ascensionMaterial:"Nucleo de Escarcha", version:1.1, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/diona/image.png?strip=all&quality=100", statOnAscension:"Bono de Daño Cryo" },
  { id:"zhongli", name:"Zhongli", nation:"Liyue", element:"Geo", weapon:"Lanza", weeklyBoss:"Nobile", talentBooks:"Oro", ascensionMaterial:"Pilar de Basalto", version:1.1, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/zhongli/image.png?strip=all&quality=100", statOnAscension:"Bono de Daño Geo" },
  { id:"xinyan", name:"Xinyan", nation:"Liyue", element:"Pyro", weapon:"Mandoble", weeklyBoss:"Nobile", talentBooks:"Oro", ascensionMaterial:"Semilla de Fuego Eterno", version:1.1, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/xinyan/image.png?strip=all&quality=100&w=512", statOnAscension:"Ataque Porcentual" },
  { id:"albedo", name:"Albedo", nation:"Mondstadt", element:"Geo", weapon:"Espada Ligera", weeklyBoss:"Nobile", talentBooks:"Poesia", ascensionMaterial:"Pilar de Basalto", version:1.2, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/albedo/image.png?strip=all&quality=100&w=512", statOnAscension:"Bono de Daño Geo" },
  { id:"ganyu", name:"Ganyu", nation:"Liyue", element:"Cryo", weapon:"Arco", weeklyBoss:"Nobile", talentBooks:"Esfuerzo", ascensionMaterial:"Nucleo de Escarcha", version:1.2, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/ganyu/image.png?strip=all&quality=100", statOnAscension:"Daño Critico" },
  { id:"xiao", name:"Xiao", nation:"Liyue", element:"Anemo", weapon:"Lanza", weeklyBoss:"Nobile", talentBooks:"Prosperidad", ascensionMaterial:"Jade Inmaduro", version:1.3, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/xiao/image.png?strip=all&quality=100", statOnAscension:"Probabilidad Critica" },
  { id:"hu_tao", name:"Hu Tao", nation:"Liyue", element:"Pyro", weapon:"Lanza", weeklyBoss:"Nobile", talentBooks:"Esfuerzo", ascensionMaterial:"Jade Inmaduro", version:1.3, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/hu_tao/image.png?strip=all&quality=100&w=512", statOnAscension:"Daño Critico" },
  { id:"rosaria", name:"Rosaria", nation:"Mondstadt", element:"Cryo", weapon:"Lanza", weeklyBoss:"Nobile", talentBooks:"Poesia", ascensionMaterial:"Nucleo de Escarcha", version:1.4, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/rosaria/image.png?strip=all&quality=100", statOnAscension:"Ataque Porcentual" },
  { id:"eula", name:"Eula", nation:"Mondstadt", element:"Cryo", weapon:"Mandoble", weeklyBoss:"Azhdaha", talentBooks:"Resistencia", ascensionMaterial:"Flor Cristalina", version:1.5, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/eula/image.png?strip=all&quality=100", statOnAscension:"Daño Critico" },
  { id:"yanfei", name:"Yanfei", nation:"Liyue", element:"Pyro", weapon:"Catalizador", weeklyBoss:"Azhdaha", talentBooks:"Oro", ascensionMaterial:"Jade Inmaduro", version:1.5, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/yanfei/image.png?strip=all&quality=100", statOnAscension:"Bono de Daño Pyro" },
  { id:"kazuha", name:"Kaedehara Kazuha", nation:"Inazuma", element:"Anemo", weapon:"Espada Ligera", weeklyBoss:"Azhdaha", talentBooks:"Esfuerzo", ascensionMaterial:"Engranaje Oni", version:1.6, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/kaedehara_kazuha/image.png?strip=all&quality=100", statOnAscension:"Maestria Elemental" },
  { id:"ayaka", name:"Kamisato Ayaka", nation:"Inazuma", element:"Cryo", weapon:"Espada Ligera", weeklyBoss:"Azhdaha", talentBooks:"Elegancia", ascensionMaterial:"Corazon de la Eternidad", version:2.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/kamisato_ayaka/image.png?strip=all&quality=100", statOnAscension:"Daño Critico" },
  { id:"yoimiya", name:"Yoimiya", nation:"Inazuma", element:"Pyro", weapon:"Arco", weeklyBoss:"Azhdaha", talentBooks:"Transitoriedad", ascensionMaterial:"Perla Abrasante", version:2.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/yoimiya/image.png?strip=all&quality=100", statOnAscension:"Probabilidad Critica" },
  { id:"sayu", name:"Sayu", nation:"Inazuma", element:"Anemo", weapon:"Mandoble", weeklyBoss:"Azhdaha", talentBooks:"Luz", ascensionMaterial:"Engranaje Oni", version:2.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/sayu/image.png?strip=all&quality=100", statOnAscension:"Maestria Elemental" },
  { id:"raiden_shogun", name:"Raiden Shogun", nation:"Inazuma", element:"Electro", weapon:"Lanza", weeklyBoss:"Signora", talentBooks:"Luz", ascensionMaterial:"Abalorio de la Tempestad", version:2.1, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/raiden_shogun/image.png?strip=all&quality=100", statOnAscension:"Recarga de Energia" },
  { id:"sangonomiya_kokomi", name:"Sangonomiya Kokomi", nation:"Inazuma", element:"Hydro", weapon:"Catalizador", weeklyBoss:"Signora", talentBooks:"Transitoriedad", ascensionMaterial:"Rocio del Rechazo", version:2.1, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/sangonomiya_kokomi/image.png?strip=all&quality=100", statOnAscension:"Bono de Daño Hydro" },
  { id:"kujou_sara", name:"Kujou Sara", nation:"Inazuma", element:"Electro", weapon:"Arco", weeklyBoss:"Signora", talentBooks:"Elegancia", ascensionMaterial:"Abalorio de la Tempestad", version:2.1, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/kujou_sara/image.png?strip=all&quality=100", statOnAscension:"Ataque Porcentual" },
  { id:"thoma", name:"Thoma", nation:"Inazuma", element:"Pyro", weapon:"Lanza", weeklyBoss:"Signora", talentBooks:"Transitoriedad", ascensionMaterial:"Perla Abrasante", version:2.2, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/thoma/image.png?strip=all&quality=100", statOnAscension:"Ataque Porcentual" },
  { id:"arataki_itto", name:"Arataki Itto", nation:"Inazuma", element:"Geo", weapon:"Mandoble", weeklyBoss:"Signora", talentBooks:"Elegancia", ascensionMaterial:"Cuerno del Rey Acechador", version:2.3, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/arataki_itto/image.png?strip=all&quality=100", statOnAscension:"Probabilidad Critica" },
  { id:"gorou", name:"Gorou", nation:"Inazuma", element:"Geo", weapon:"Arco", weeklyBoss:"Signora", talentBooks:"Luz", ascensionMaterial:"Corazon de la Eternidad", version:2.3, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/gorou/image.png?strip=all&quality=100", statOnAscension:"Bono de Daño Geo" },
  { id:"shenhe", name:"Shenhe", nation:"Liyue", element:"Cryo", weapon:"Lanza", weeklyBoss:"Signora", talentBooks:"Prosperidad", ascensionMaterial:"Pseudoaleta de Dragon de las Profundidades", version:2.4, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/shenhe/image.png?strip=all&quality=100", statOnAscension:"Ataque Porcentual" },
  { id:"yun_jin", name:"Yun Jin", nation:"Liyue", element:"Geo", weapon:"Lanza", weeklyBoss:"Signora", talentBooks:"Esfuerzo", ascensionMaterial:"Cuerno del Rey Acechador", version:2.4, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/yun_jin/image.png?strip=all&quality=100", statOnAscension:"Recarga de Energia" },
  { id:"yae_miko", name:"Yae Miko", nation:"Inazuma", element:"Electro", weapon:"Catalizador", weeklyBoss:"Raiden Ei", talentBooks:"Luz", ascensionMaterial:"Pseudoaleta de Dragon de las Profundidades", version:2.5, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/yae_miko/image.png?strip=all&quality=100", statOnAscension:"Probabilidad Critica" },
  { id:"kamisato_ayato", name:"Kamisato Ayato", nation:"Inazuma", element:"Hydro", weapon:"Espada Ligera", weeklyBoss:"Raiden Ei", talentBooks:"Elegancia", ascensionMaterial:"Rocio del Rechazo", version:2.6, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/kamisato_ayato/image.png?strip=all&quality=100", statOnAscension:"Daño Critico" },
  { id:"yelan", name:"Yelan", nation:"Liyue", element:"Hydro", weapon:"Arco", weeklyBoss:"Azhdaha", talentBooks:"Prosperidad", ascensionMaterial:"Colmillo Runico", version:2.7, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/yelan/image.png?strip=all&quality=100", statOnAscension:"Probabilidad Critica" },
  { id:"kuki_shinobu", name:"Kuki Shinobu", nation:"Inazuma", element:"Electro", weapon:"Espada Ligera", weeklyBoss:"Raiden Ei", talentBooks:"Elegancia", ascensionMaterial:"Colmillo Runico", version:2.7, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/kuki_shinobu/image.png?strip=all&quality=100&w=512", statOnAscension:"Vida Porcentual" },
  { id:"shikanoin_heizou", name:"Shikanoin Heizou", nation:"Inazuma", element:"Anemo", weapon:"Catalizador", weeklyBoss:"Raiden Ei", talentBooks:"Transitoriedad", ascensionMaterial:"Colmillo Runico", version:2.8, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/shikanoin_heizou/image.png?strip=all&quality=100", statOnAscension:"" },
  { id:"collei", name:"Collei", nation:"Sumeru", element:"Dendro", weapon:"Arco", weeklyBoss:"Raiden Ei", talentBooks:"Praxis", ascensionMaterial:"Picogancho Fungico", version:3.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/collei/image.png?strip=all&quality=100", statOnAscension:"Ataque Porcentual" },
  { id:"tighnari", name:"Tighnari", nation:"Sumeru", element:"Dendro", weapon:"Arco", weeklyBoss:"Raiden Ei", talentBooks:"Exhortacion", ascensionMaterial:"Picogancho Fungico", version:3.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/tighnari/image.png?strip=all&quality=100", statOnAscension:"Bono de Daño Dendro" },
  { id:"dori", name:"Dori", nation:"Sumeru", element:"Electro", weapon:"Mandoble", weeklyBoss:"Azhdaha", talentBooks:"Ingenio", ascensionMaterial:"Fruto Atronador", version:3.0, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/dori/image.png?strip=all&quality=100", statOnAscension:"Vida Porcentual" },
  { id:"cyno", name:"Cyno", nation:"Sumeru", element:"Electro", weapon:"Lanza", weeklyBoss:"Raiden Ei", talentBooks:"Exhortacion", ascensionMaterial:"Fruto Atronador", version:3.1, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/cyno/image.png?strip=all&quality=100", statOnAscension:"Daño Critico" },
  { id:"nilou", name:"Nilou", nation:"Sumeru", element:"Hydro", weapon:"Espada Ligera", weeklyBoss:"Raiden Ei", talentBooks:"Praxis", ascensionMaterial:"Resorte Perpetuo", version:3.1, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/nilou/image.png?strip=all&quality=100", statOnAscension:"Vida Porcentual" },
  { id:"candace", name:"Candace", nation:"Sumeru", element:"Hydro", weapon:"Lanza", weeklyBoss:"Raiden Ei", talentBooks:"Exhortacion", ascensionMaterial:"Tetraedro Guialuz", version:3.1, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/candace/image.png?strip=all&quality=100", statOnAscension:"Vida Porcentual" },
  { id:"nahida", name:"Nahida", nation:"Sumeru", element:"Dendro", weapon:"Catalizador", weeklyBoss:"Scaramuccie", talentBooks:"Ingenio", ascensionMaterial:"Trepadora Supresora", version:3.2, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/nahida/image.png?strip=all&quality=100", statOnAscension:"Maestria Elemental" },
  { id:"laila", name:"Laila", nation:"Sumeru", element:"Cryo", weapon:"Espada Ligera", weeklyBoss:"Scaramuccie", talentBooks:"Ingenio", ascensionMaterial:"Resorte Perpetuo", version:3.2, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/layla/image.png?strip=all&quality=100", statOnAscension:"Vida Porcentual" },
  { id:"trotamundos", name:"Trotamundos", nation:"Sumeru", element:"Anemo", weapon:"Catalizador", weeklyBoss:"Scaramuccie", talentBooks:"Praxis", ascensionMaterial:"Resorte Perpetuo", version:3.3, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/wanderer/image.png?strip=all&quality=100", statOnAscension:"Probabilidad Critica" },
  { id:"faruzan", name:"Faruzan", nation:"Sumeru", element:"Anemo", weapon:"Arco", weeklyBoss:"Scaramuccie", talentBooks:"Exhortacion", ascensionMaterial:"Tetraedro Guialuz", version:3.3, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/layla/image.png?strip=all&quality=100", statOnAscension:"Ataque Porcentual" },
  { id:"alhaitham", name:"Alhaitham", nation:"Sumeru", element:"Dendro", weapon:"Espada Ligera", weeklyBoss:"Scaramuccie", talentBooks:"Ingenio", ascensionMaterial:"Pseudoestambre", version:3.4, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/alhaitham/image.png?strip=all&quality=100", statOnAscension:"Bono de Daño Dendro" },
  { id:"yaoyao", name:"Yaoyao", nation:"Liyue", element:"Dendro", weapon:"Lanza", weeklyBoss:"Scaramuccie", talentBooks:"Esfuerzo", ascensionMaterial:"Trepadora Supresora", version:3.4, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/yaoyao/image.png?strip=all&quality=100", statOnAscension:"Vida Porcentual" },
  { id:"dehya", name:"Dehya", nation:"Sumeru", element:"Pyro", weapon:"Mandoble", weeklyBoss:"Scaramuccie", talentBooks:"Praxis", ascensionMaterial:"Tetraedro Guialuz", version:3.5, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/dehya/image.png?strip=all&quality=100", statOnAscension:"Vida Porcentual" },
  { id:"mika", name:"Mika", nation:"Mondstadt", element:"Cryo", weapon:"Lanza", weeklyBoss:"Scaramuccie", talentBooks:"Poesia", ascensionMaterial:"Pseudoestambre", version:3.5, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/mika/image.png?strip=all&quality=100", statOnAscension:"Vida Porcentual" },
  { id:"baizhu", name:"Baizhu", nation:"Liyue", element:"Dendro", weapon:"Catalizador", weeklyBoss:"Guardian del Oasis de Apep", talentBooks:"Oro", ascensionMaterial:"Aro Sombrioeterno", version:3.6, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/baizhu/image.png?strip=all&quality=100", statOnAscension:"Vida Porcentual" },
  { id:"kaveh", name:"Kaveh", nation:"Sumeru", element:"Dendro", weapon:"Mandoble", weeklyBoss:"Guardian del Oasis de Apep", talentBooks:"Ingenio", ascensionMaterial:"Trepadora Supresora", version:3.6, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/kaveh/image.png?strip=all&quality=100", statOnAscension:"Maestria Elemental" },
  { id:"kirara", name:"Kirara", nation:"Inazuma", element:"Dendro", weapon:"Espada Ligera", weeklyBoss:"Guardian del Oasis de Apep", talentBooks:"Transitoriedad", ascensionMaterial:"Aro Sombrioeterno", version:3.7, img:"https://i2.wp.com/images.genshin-builds.com/genshin/characters/kirara/image.png?strip=all&quality=100", statOnAscension:"Vida Porcentual" },
  


];

const MAX_ATTEMPTS = 5;
let target = null;
let attemptIndex = 0;

// populate datalist and select
const datalist = document.getElementById('charactersDatalist');
const pickerSelect = document.getElementById('pickerSelect');
characters.forEach(ch => {
  const opt = document.createElement('option');
  opt.value = ch.name;
  datalist.appendChild(opt);

  const opt2 = document.createElement('option');
  opt2.value = ch.id;
  opt2.textContent = ch.name;
  pickerSelect.appendChild(opt2);
});



// helpers
function pickRandom() {
  return characters[Math.floor(Math.random()*characters.length)];
}
function findByNameOrId(val) {
  if(!val) return null;
  val = val.trim().toLowerCase();
  return characters.find(c => c.name.toLowerCase() === val || c.id.toLowerCase() === val) || null;
}
function clearBoard() {
  const b = document.getElementById('board');
  b.innerHTML = '';
}
function createRow(sampleCharacter=null, index=0) {
  const row = document.createElement('div');
  row.className = 'row';
  row.dataset.index = index;

  const left = document.createElement('div');
  left.className = 'left-img';
  const img = document.createElement('img');
  img.alt = sampleCharacter ? sampleCharacter.name : 'placeholder';
  img.src = sampleCharacter ? sampleCharacter.img : 'https://images.vexels.com/media/users/3/131854/isolated/lists/d939c27b70134fa62d08031cca214c29-signo-de-preguntas.png';
  left.appendChild(img);

  const nameDiv = document.createElement('div');
  nameDiv.className = 'left-name';
  nameDiv.textContent = sampleCharacter ? sampleCharacter.name : '---';

  const hints = document.createElement('div');
  hints.className = 'hints';

  // 5 hint boxes
  for(let i=0;i<5;i++){
    const h = document.createElement('div');
    h.className = 'hint';
    h.innerHTML = `<div class="title">—</div><div class="value">—</div>`;
    hints.appendChild(h);
  }

  row.appendChild(left);
  row.appendChild(nameDiv);
  row.appendChild(hints);
  return row;
}

function renderEmptyBoard() {
  clearBoard();
  const board = document.getElementById('board');
  for(let i=0;i<MAX_ATTEMPTS;i++){
    board.appendChild(createRow(null, i));
  }
  updateAttempts();
}

function updateAttempts(){
  document.getElementById('attempts').textContent = `Intentos: ${attemptIndex} / ${MAX_ATTEMPTS}`;
}

function startNewGame() {
  target = pickRandom();
  attemptIndex = 0;
  renderEmptyBoard();
  hideModal();
  const hintKinds = ["statOnAscension", "weeklyBoss", "talentBooks", "ascensionMaterial"];
  chosenHintKind = hintKinds[Math.floor(Math.random() * hintKinds.length)];

  // console.log('target', target);
}

function applyHintToRow(rowEl, guessChar, idx) {
  // primera pista (index 0): aleatoria entre varios tipos
  const chosenKind = chosenHintKind;

  // cajas de pista
  const boxes = rowEl.querySelectorAll('.hint');

  // box 0: pista principal (aleatoria)
  const box0 = boxes[0];
  box0.querySelector('.title').textContent = ({
    statOnAscension: "Stat al ascender",
    weeklyBoss: "Jefe semanal",
    talentBooks: "Libros de talento",
    ascensionMaterial: "Material de ascensión",
    ascensionMaterialLocal: "Material local"
  })[chosenKind] || "Detalle";

  const val0 = guessChar[chosenKind] || "—";
  box0.querySelector('.value').textContent = val0;
  if (sharedValue(chosenKind, guessChar)) box0.classList.add("good");
  else box0.classList.add("bad");

  // box 1: nación
  const box1 = boxes[1];
  box1.querySelector(".title").textContent = "Nación";
  box1.querySelector(".value").textContent = guessChar.nation || "—";
  if (guessChar.nation === target.nation) box1.classList.add("good");
  else box1.classList.add("bad");

  // box 2: elemento
  const box2 = boxes[2];
  box2.querySelector(".title").textContent = "Elemento";
  box2.querySelector(".value").textContent = guessChar.element || "—";
  if (guessChar.element === target.element) box2.classList.add("good");
  else box2.classList.add("bad");

  // box 3: arma
  const box3 = boxes[3];
  box3.querySelector(".title").textContent = "Arma";
  box3.querySelector(".value").textContent = guessChar.weapon || "—";
  if (guessChar.weapon === target.weapon) box3.classList.add("good");
  else box3.classList.add("bad");

  // box 4: versión
  const box4 = boxes[4];
  box4.querySelector(".title").textContent = "Versión";
  const gV = parseFloat(guessChar.version || 0);
  const tV = parseFloat(target.version || 0);
  let diff = Math.floor(tV) - Math.floor(gV);
  let arrows = "";
  if (diff > 0) arrows = " " + "↑".repeat(diff);
  else if (diff < 0) arrows = " " + "↓".repeat(Math.abs(diff));
  box4.querySelector(".value").textContent = (guessChar.version || "—") + arrows;
  if (Math.abs(gV - tV) < 0.001) box4.classList.add("good");
  else box4.classList.add("bad");

  // imagen e información izquierda
  const img = rowEl.querySelector(".left-img img");
  if (img) img.src = guessChar.img || "";
  const nameEl = rowEl.querySelector(".left-name");
  if (nameEl) nameEl.textContent = guessChar.name || "—";
}


function sharedValue(kind, guessChar) {
  // check whether value of kind in guessChar matches target's same kind (or shares element/weapon)
  if(!kind) return false;
  const g = (guessChar[kind] || '').toString().toLowerCase();
  const t = (target[kind] || '').toString().toLowerCase();
  // For talentBooks/ascensionMaterial we accept partial matches if any token matches
  if(kind === 'talentBooks' || kind === 'ascensionMaterial' || kind === 'weeklyBoss' || kind === 'statOnAscension'){
    if(!g || !t) return false;
    return g && t && (g === t || g.includes(t) || t.includes(g) || g.split(/,|\/|·/).some(part=> t.includes(part.trim())));
  }
  return g === t;
}

// event handlers
document.getElementById('guessBtn').addEventListener('click', makeGuess);
document.getElementById('newBtn').addEventListener('click', startNewGame);
document.getElementById('modalNew').addEventListener('click', ()=>{ startNewGame(); });
document.getElementById('revealBtn').addEventListener('click', ()=>{ revealAnswer(); });

function revealAnswer(){
  // fill next row with target displayed (as if guessed)
  if(attemptIndex >= MAX_ATTEMPTS) return;
  const rowEl = document.querySelector(`.row[data-index='${attemptIndex}']`);
  applyHintToRow(rowEl, target, attemptIndex);
  // mark all hint boxes green in reveal
  rowEl.querySelectorAll('.hint').forEach(h=>{ h.classList.remove('bad'); h.classList.add('good'); });
  attemptIndex++;
  updateAttempts();
  showModal(false, target);
}

function makeGuess(){
  if(attemptIndex >= MAX_ATTEMPTS) return;

  const text = document.getElementById('pickerText').value.trim();
  const sel  = pickerSelect.value;

  let guess = null;
  if(sel) guess = characters.find(c => c.id === sel);
  if(!guess && text) guess = findByNameOrId(text);

  // ❌ Se eliminó el alert de personaje no encontrado
  if(!guess) return; // Si no encuentra, simplemente lo ignora en silencio

  // render into row attemptIndex
  const rowEl = document.querySelector(`.row[data-index='${attemptIndex}']`);
  applyHintToRow(rowEl, guess, attemptIndex);

  attemptIndex++;
  updateAttempts();

  // check win
  if(guess.id === target.id){
    rowEl.querySelectorAll('.hint').forEach(h => { 
      h.classList.remove('bad'); 
      h.classList.add('good'); 
    });
    showModal(true, target);
    return;
  }

  // derrota si se acabaron los intentos
  if(attemptIndex >= MAX_ATTEMPTS){
    showModal(false, target, true);
  }
}



// --- FIX definitivo para evitar listeners duplicados y limpiar input y select correctamente ---

// 1) referencias canónicas (ids que ya usás en tu HTML)
let inputField = document.getElementById("pickerText");
let guessButton = document.getElementById("guessBtn");

// seguridad para debug
if (!inputField) console.error("No se encuentra #pickerText en el DOM");
if (!guessButton) console.error("No se encuentra #guessBtn en el DOM");

// 2) reemplazar por clones para eliminar listeners previos (si había duplicados)
function replaceWithCleanClone(node) {
  if (!node || !node.parentNode) return node;
  const clone = node.cloneNode(true);
  node.parentNode.replaceChild(clone, node);
  return clone;
}
guessButton = replaceWithCleanClone(guessButton);
inputField  = replaceWithCleanClone(inputField);

// 3) handler único y centralizado
function handleGuessTrigger() {
  try {
    makeGuess();
  } catch (err) {
    console.error("Error en makeGuess():", err);
  }
}

// 4) attach ÚNICO para click + reset del select después de adivinar
guessButton.addEventListener("click", (e) => {
  e.preventDefault();
  handleGuessTrigger();
  if (inputField) inputField.value = ""; 

  // ✅ RESET del <select id="pickerSelect"> a la primera opción
  let pickerSelect = document.getElementById("pickerSelect");
  if (pickerSelect) pickerSelect.selectedIndex = 0;
});

// 5) attach único para Enter (keydown) — leer antes, limpiar después
inputField.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();

    const written = inputField.value.trim();
    if (!written) {
      alert("Escribí un nombre antes de dar Enter");
      return;
    }

    // vaciar select alterno si lo tenías para que no priorice
    let otherSelect = document.getElementById("guessSelect");
    if (otherSelect) otherSelect.value = "";

    handleGuessTrigger();

    if (inputField) inputField.value = "";

    // ✅ RESET SELECT luego de Enter también
    let pickerSelect = document.getElementById("pickerSelect");
    if (pickerSelect) pickerSelect.selectedIndex = 0;
  }
});

// 6) debug
console.log("Listeners únicos conectados correctamente (click + Enter).");

// iniciar juego si corresponde
startNewGame();




// modal
function showModal(won, character, lost=false){
  const modal = document.getElementById('modal');
  const title = document.getElementById('modalTitle');
  const img = document.getElementById('modalImg');
  const name = document.getElementById('modalName');
  const txt = document.getElementById('modalText');

  if(won){
    title.textContent = '¡GANASTE!';
    txt.textContent = `Has adivinado a ${character.name}.`;
  } else {
    title.textContent = lost ? 'PERDISTE' : 'Resultado';
    txt.textContent = lost ? `El personaje era ${character.name}.` : `El personaje era ${character.name}.`;
  }
  img.src = character.img || '';
  name.textContent = character.name;
  modal.classList.add('show');
}

function hideModal(){
  document.getElementById('modal').classList.remove('show');
}

// init
startNewGame();

// allow enter key in text
document.getElementById('pickerText').addEventListener('keydown', (e)=>{
  if(e.key === 'Enter') makeGuess();
});

// populate select names with ids for selecting programmatically
// already done on load, but ensure values are consistent
