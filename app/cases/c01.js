/* Cold Files, case 01 "The Basement Floor". Training case: short, one chapter. All people and places are fictional. */
window.CASES = window.CASES || [];
window.CASES.push({
  id: "c01", order: 1, media: "media/c01/", easy: true, chapters: 1,
  length: { en: "10 min", es: "10 min" },
  title: { en: "The Basement Floor", es: "El Piso del Sótano" },
  tagline: {
    en: "A singer has not been seen for three weeks. Her husband says she went abroad.",
    es: "Una cantante no aparece hace tres semanas. Su esposo dice que se fue al extranjero."
  },
  cover: "cover.jpg",
  intro: "opening.mp4",
  advisory: { en: ["Violence", "Human remains (described, not shown)"], es: ["Violencia", "Restos humanos (descritos, no mostrados)"] },
  disclaimer: {
    en: "Inspired by real events. Names, places, dates and details have been changed. Everyone shown is fictional. Images, video and voices are AI generated.",
    es: "Inspirado en hechos reales. Se cambiaron nombres, lugares, fechas y detalles. Todas las personas son ficticias. Imágenes, video y voces generados por IA."
  },
  briefing: {
    en: "Morning, detective. Easy one to start you off. Cora Vance, singer at the Velvet Room, nobody has seen her in three weeks. Her husband Henry says she flew to her sister in Argentina. Her friends do not believe a word of it. Neither do I. Check the house, check the records, and ask the husband why.",
    es: "Buenos días, detective. Uno sencillo para empezar. Cora Vance, cantante del Velvet Room, nadie la ha visto en tres semanas. Su esposo Henry dice que voló donde su hermana en Argentina. Sus amigas no le creen. Yo tampoco. Revise la casa, revise los registros y pregúntele al esposo por qué."
  },
  goodLine: { en: "Henry Vance charged. Case closed.", es: "Henry Vance acusado. Caso cerrado." },

  evidence: {
    ev_report: { ch: 1, start: true, kind: "doc", level: 0,
      name: { en: "Missing person report", es: "Denuncia de desaparición" },
      text: { en: "Filed by: Lillian Marsh, friend.\nMissing: Cora Vance, 41, singer.\nLast seen: three weeks ago, after a dinner at home with her husband.\n\nNote: \"Henry says she left for Argentina. Cora hated flying and never mentioned a sister there.\"", es: "Presentada por: Lillian Marsh, amiga.\nDesaparecida: Cora Vance, 41, cantante.\nVista por última vez: hace tres semanas, tras una cena en casa con su esposo.\n\nNota: \"Henry dice que se fue a Argentina. Cora odiaba volar y nunca mencionó una hermana allá.\"" } },
    ev_henry_msg: { ch: 1, start: true, kind: "doc", level: 0,
      name: { en: "Henry's message to the club", es: "Mensaje de Henry al club" },
      text: { en: "From Henry Vance to the Velvet Room, last Friday:\n\n\"Terrible news. Cora fell ill while visiting family in Buenos Aires and passed away. She will be buried there. Please cancel her bookings. I am too upset to take calls.\"", es: "De Henry Vance al Velvet Room, el viernes pasado:\n\n\"Terribles noticias. Cora enfermó visitando a la familia en Buenos Aires y falleció. La enterrarán allá. Por favor cancelen sus presentaciones. Estoy demasiado afectado para atender llamadas.\"" } },
    ev_passport: { ch: 1, kind: "image", media: "passport.jpg", level: 0,
      name: { en: "Cora's passport", es: "Pasaporte de Cora" },
      text: { en: "Found in her dresser drawer, under her scarves. Valid. No exit stamps this year.", es: "Hallado en el cajón de su cómoda, bajo sus bufandas. Vigente. Sin sellos de salida este año." } },
    ev_clothes: { ch: 1, kind: "image", media: "wardrobe.jpg", level: 0,
      name: { en: "Cora's wardrobe", es: "Armario de Cora" },
      text: { en: "Every dress, both coats and her stage shoes are still here. Her suitcase is on top of the wardrobe, empty.", es: "Todos sus vestidos, los dos abrigos y sus zapatos de escena siguen aquí. Su maleta está encima del armario, vacía." } },
    ev_travel: { ch: 1, kind: "doc", level: 0,
      name: { en: "Airline and border records", es: "Registros de aerolíneas y fronteras" },
      text: { en: "Search: Cora Vance, last 60 days.\n\nFlight bookings: none.\nBorder crossings: none.\nCard payments abroad: none.\n\nLast card use: grocery store in Millbrook, the afternoon before she vanished.", es: "Búsqueda: Cora Vance, últimos 60 días.\n\nReservas de vuelo: ninguna.\nCruces de frontera: ninguno.\nPagos en el extranjero: ninguno.\n\nÚltimo uso de tarjeta: supermercado de Millbrook, la tarde antes de desaparecer." } },
    ev_brooch: { ch: 1, kind: "image", media: "brooch.jpg", level: 0,
      name: { en: "Charity dinner photo", es: "Foto de la cena benéfica" },
      text: { en: "Taken two weeks ago. Henry's assistant, Ethel Lane, is wearing a diamond sunburst brooch. Lillian swears it is Cora's: \"She never took it off.\"", es: "Tomada hace dos semanas. La asistente de Henry, Ethel Lane, lleva un broche de diamantes en forma de sol. Lillian jura que es de Cora: \"Nunca se lo quitaba.\"" } },
    ev_basement: { ch: 1, kind: "image", media: "basement.jpg", level: 1,
      name: { en: "Basement floor", es: "Piso del sótano" },
      text: { en: "In one corner the bricks are loose and the mortar is new. Under them, in a bed of lime, officers find human remains wrapped in a pyjama top. Hair curlers and a scrap of a woman's nightdress are with them.", es: "En una esquina los ladrillos están sueltos y la mezcla es nueva. Debajo, en una capa de cal, los agentes hallan restos humanos envueltos en una camisa de pijama. Junto a ellos hay rulos y un trozo de camisón de mujer." },
      lab: { secs: 20, result: { en: "LAB: the remains contain a large dose of hyoscine, a strong sedative. Dental records match Cora Vance.", es: "LAB: los restos contienen una gran dosis de hioscina, un sedante fuerte. Los registros dentales coinciden con Cora Vance." } } },
    ev_poison_order: { ch: 1, kind: "doc", level: 0,
      name: { en: "Pharmacy order log", es: "Registro de pedidos de la farmacia" },
      text: { en: "VANCE PHARMACY, supplier orders\n\nOrdered by: H. Vance\nItem: hyoscine hydrobromide, 5 grains\nDate: two days before Cora was last seen\n\nPharmacist's note: \"Unusual quantity. Not for any current prescription.\"", es: "FARMACIA VANCE, pedidos a proveedores\n\nPedido por: H. Vance\nProducto: bromhidrato de hioscina, 5 granos\nFecha: dos días antes de que vieran a Cora por última vez\n\nNota del farmacéutico: \"Cantidad inusual. No corresponde a ninguna receta actual.\"" } }
  },

  locations: [
    { id: "house", ch: 1, img: "cover.jpg", name: { en: "The Vance house", es: "La casa Vance" },
      actions: [
        { label: { en: "Search Cora's dresser", es: "Revisar la cómoda de Cora" }, gives: ["ev_passport"] },
        { label: { en: "Open her wardrobe", es: "Abrir su armario" }, gives: ["ev_clothes"] },
        { label: { en: "Check the basement floor", es: "Revisar el piso del sótano" }, gives: ["ev_basement"], needs: ["ev_passport"] } ] },
    { id: "club", ch: 1, img: "club.jpg", name: { en: "The Velvet Room", es: "El Velvet Room" },
      actions: [ { label: { en: "Ask Cora's friends about Henry", es: "Preguntar a las amigas de Cora por Henry" }, gives: ["ev_brooch"] } ] },
    { id: "records", ch: 1, name: { en: "Airline and border records", es: "Registros de aerolíneas y fronteras" },
      actions: [ { label: { en: "Search for Cora's trip", es: "Buscar el viaje de Cora" }, gives: ["ev_travel"] } ] },
    { id: "pharmacy", ch: 1, name: { en: "Vance Pharmacy", es: "Farmacia Vance" },
      actions: [ { label: { en: "Ask for Henry's recent orders", es: "Pedir los pedidos recientes de Henry" }, gives: ["ev_poison_order"] } ] }
  ],

  people: {
    henry: { ch: 1, img: "henry.jpg", loops: { calm: "henry_calm.mp4", nervous: "henry_nervous.mp4" }, voice: "rounded", name: "Henry Vance", age: 48,
      role: { en: "Cora's husband, pharmacist", es: "Esposo de Cora, farmacéutico" },
      persona: "Henry Vance, 48, owner of a small pharmacy. Mild, polite, soft spoken, with thick glasses and a habit of polishing them. You are guilty: you poisoned your wife Cora with a sedative and buried her under the basement floor so you could be with your young assistant Ethel. You will never volunteer that.",
      story: "Cora flew to visit her sister in Buenos Aires three weeks ago. She fell ill there and died suddenly. She was buried there. You have no papers yet because the family is handling everything.",
      deny: "Deny or deflect: any trouble in the marriage, any relationship with Ethel, buying any sedative, going into the basement recently.",
      composure: 80,
      secrets: [
        { id: "s_henry_lie", on: ["ev_passport", "ev_travel"],
          brief: "You admit Cora never went to Argentina. You now claim she ran off with another man and you invented her death to avoid the shame.",
          line: { en: "All right. She did not go to Argentina. She left me, for another man. I made up the rest because I could not face people. That is not a crime, detective.", es: "Está bien. No se fue a Argentina. Me dejó, por otro hombre. Inventé lo demás porque no podía enfrentar a la gente. Eso no es un delito, detective." } },
        { id: "s_henry_end", needs: ["s_henry_lie"], on: ["ev_basement", "ev_poison_order"],
          brief: "You stop pretending she is alive. You claim it was an accident: she took too much of a sleeping draught, you panicked and hid her because no one would believe a pharmacist.",
          line: { en: "It was an accident. She could not sleep, I gave her something, too much. I panicked. Who would ever believe a pharmacist?", es: "Fue un accidente. No podía dormir, le di algo, demasiado. Entré en pánico. ¿Quién le iba a creer a un farmacéutico?" } }
      ],
      quick: [
        { q: { en: "Where is your wife?", es: "¿Dónde está su esposa?" }, a: { en: "She flew to her sister in Buenos Aires. She fell ill there. She is gone, detective. I am still taking it in.", es: "Voló donde su hermana en Buenos Aires. Allá enfermó. Ya no está, detective. Todavía no lo asimilo." } },
        { q: { en: "Why is her passport still in the house?", es: "¿Por qué su pasaporte sigue en la casa?" }, a: { en: "She must have had another one. Or used her ID card. I do not know how these things work.", es: "Debió tener otro. O usó su cédula. No sé cómo funcionan esas cosas." } },
        { q: { en: "Tell me about Ethel Lane.", es: "Hábleme de Ethel Lane." }, a: { en: "My assistant. Very capable. I do not see why she matters.", es: "Mi asistente. Muy capaz. No veo por qué importa." } }
      ] },
    ethel: { ch: 1, img: "ethel.jpg", loops: { calm: "ethel_calm.mp4", nervous: "ethel_nervous.mp4" }, voice: "airy", name: "Ethel Lane", age: 27,
      role: { en: "Henry's assistant", es: "Asistente de Henry" },
      persona: "Ethel Lane, 27, pharmacy assistant. Shy, anxious, eager to please. You are in love with Henry. You did not kill anyone and you do not know what happened to Cora; Henry told you she left him.",
      story: "You work at Henry's pharmacy. You and Henry have grown close since Cora left. He told you she went away and was not coming back.",
      deny: "At first deny that you and Henry are more than colleagues. You do not know anything about the basement.",
      composure: 60,
      secrets: [
        { id: "s_ethel_brooch", on: ["ev_brooch"],
          brief: "You admit Henry gave you the brooch, saying Cora had left it behind when she walked out on him. You are frightened and start to realise something is wrong.",
          line: { en: "Henry gave it to me. He said she left it behind when she walked out on him. She would never leave that brooch, would she?", es: "Me lo dio Henry. Dijo que ella lo dejó cuando lo abandonó. Ella nunca dejaría ese broche, ¿verdad?" } }
      ],
      quick: [
        { q: { en: "How long have you known Henry?", es: "¿Hace cuánto conoce a Henry?" }, a: { en: "Two years. I work at the counter. He is a kind man.", es: "Dos años. Trabajo en el mostrador. Es un hombre amable." } },
        { q: { en: "When did you last see Cora?", es: "¿Cuándo vio a Cora por última vez?" }, a: { en: "A month ago, at the shop. She did not like me much.", es: "Hace un mes, en la tienda. No le caía muy bien." } }
      ] },
    lillian: { ch: 1, img: "lillian.jpg", loops: { calm: "lillian_calm.mp4", nervous: "lillian_nervous.mp4" }, voice: "glassy", name: "Lillian Marsh", age: 46,
      role: { en: "Cora's friend, singer", es: "Amiga de Cora, cantante" },
      persona: "Lillian Marsh, 46, jazz singer and Cora's best friend. Warm, blunt, worried sick. You filed the missing person report.",
      story: "Cora was your closest friend for fifteen years. She hated flying and has no sister in Argentina. Three weeks ago she missed rehearsal for the first time ever. At a charity dinner two weeks ago you saw Henry's assistant Ethel wearing Cora's diamond sunburst brooch.",
      deny: "You have nothing to hide.",
      composure: 100, secrets: [],
      quick: [
        { q: { en: "Why don't you believe Henry?", es: "¿Por qué no le cree a Henry?" }, a: { en: "Cora was terrified of planes. And she has one sister, in Ohio. Argentina? Please.", es: "Cora le tenía terror a los aviones. Y tiene una sola hermana, en Ohio. ¿Argentina? Por favor." } },
        { q: { en: "What made you call the police?", es: "¿Qué la hizo llamar a la policía?" }, a: { en: "That girl from his shop, wearing Cora's brooch at a charity dinner. Cora never took that brooch off.", es: "Esa chica de la farmacia, con el broche de Cora en una cena benéfica. Cora nunca se quitaba ese broche." } }
      ] }
  },

  dispatch: [
    { id: "d_tip", when: { started: true }, delay: 40, from: "Sgt. Okafor",
      text: { en: "Start with what a woman takes when she leaves for good. Passport, clothes, suitcase. Then see if any of it is missing.", es: "Empiece por lo que una mujer se lleva cuando se va para siempre. Pasaporte, ropa, maleta. Luego vea si falta algo." } },
    { id: "d_flee", when: { found: "ev_basement" }, delay: 25, from: { en: "Coast Guard", es: "Guardacostas" },
      text: { en: "Henry Vance and Ethel Lane boarded a ferry this morning under false names, her dressed as a boy, travelling as father and son. The captain recognised them from your bulletin and radioed us. They will be held when they dock.", es: "Henry Vance y Ethel Lane abordaron un ferri esta mañana con nombres falsos, ella vestida de muchacho, viajando como padre e hijo. El capitán los reconoció por su boletín y nos avisó por radio. Los retendrán al atracar." } }
  ],

  deductions: [
    { id: 1, ch: 1, q: { en: "Did Cora really leave the country?", es: "¿Cora de verdad salió del país?" },
      concl: { en: "No. Her passport is at home and there is no record of any trip. Henry's story is a lie.", es: "No. Su pasaporte está en casa y no hay registro de ningún viaje. La historia de Henry es mentira." },
      needs: ["ev_passport", "ev_travel"],
      hints: [
        { en: "What would she need to fly to Argentina?", es: "¿Qué necesitaría para volar a Argentina?" },
        { en: "Search her dresser, then check the airline and border records.", es: "Revise su cómoda y luego los registros de aerolíneas y fronteras." },
        { en: "Attach Cora's passport and the airline and border records.", es: "Adjunte el pasaporte de Cora y los registros de aerolíneas y fronteras." } ] },
    { id: 2, ch: 1, q: { en: "What happened to Cora?", es: "¿Qué le pasó a Cora?" },
      concl: { en: "She was sedated and buried under her own basement floor. Henry ordered the sedative two days before.", es: "La sedaron y la enterraron bajo el piso de su propio sótano. Henry pidió el sedante dos días antes." },
      needs: ["ev_basement", "ev_poison_order"],
      hints: [
        { en: "If she never left, she is still close by.", es: "Si nunca se fue, sigue cerca." },
        { en: "Check the basement, then ask the pharmacy what Henry ordered.", es: "Revise el sótano y luego pregunte en la farmacia qué pidió Henry." },
        { en: "Attach the basement floor and the pharmacy order log.", es: "Adjunte el piso del sótano y el registro de pedidos de la farmacia." } ] }
  ],

  accuse: {
    labels: {
      weapon: { en: "How she died", es: "Cómo murió" },
      entry: { en: "Where she was hidden", es: "Dónde la escondieron" } },
    suspects: [ { id: "henry", name: "Henry Vance" }, { id: "ethel", name: "Ethel Lane" }, { id: "lillian", name: "Lillian Marsh" },
      { id: "none", name: { en: "Nobody. She is in Argentina", es: "Nadie. Está en Argentina" } } ],
    guilty: ["henry"],
    motives: [
      { id: "free", ok: true, label: { en: "To be free to start a new life with Ethel", es: "Para quedar libre y empezar una vida con Ethel" } },
      { id: "money", label: { en: "A large insurance payout", es: "Un gran pago de seguro" } },
      { id: "fight", label: { en: "A fight that got out of hand", es: "Una pelea que se salió de control" } } ],
    weapon: "ev_poison_order",
    entry: ["ev_basement"]
  },

  debrief: {
    happened: { en: "Henry Vance wanted a new life with his assistant Ethel. He ordered a strong sedative at his own pharmacy, gave Cora a fatal dose after dinner, and buried her in lime under the basement floor. Then he told everyone she had gone to Argentina and died there. Cora's friends did not believe him, and the brooch on Ethel's dress gave him away. When the police came back, he ran.", es: "Henry Vance quería una vida nueva con su asistente Ethel. Pidió un sedante fuerte en su propia farmacia, le dio a Cora una dosis mortal después de cenar y la enterró en cal bajo el piso del sótano. Luego dijo a todos que se había ido a Argentina y que murió allá. Las amigas de Cora no le creyeron, y el broche en el vestido de Ethel lo delató. Cuando la policía volvió, huyó." },
    real: { en: "Inspired by a 1910 case in London. A doctor told friends his wife, a music hall singer, had gone to America and died there. Her friends grew suspicious when his young typist wore her jewellery. Remains were found under the cellar floor, with traces of the sedative hyoscine. He fled across the Atlantic with his typist disguised as a boy; the ship's captain recognised them and sent a wireless message, one of the first times radio helped catch a suspect. He was convicted; she was acquitted.", es: "Inspirado en un caso de 1910 en Londres. Un médico dijo a sus amigos que su esposa, cantante de music hall, se había ido a Estados Unidos y había muerto allá. Sus amigas sospecharon cuando su joven mecanógrafa usó sus joyas. Hallaron restos bajo el piso del sótano, con rastros del sedante hioscina. Huyó cruzando el Atlántico con la mecanógrafa disfrazada de muchacho; el capitán del barco los reconoció y envió un mensaje por radio, una de las primeras veces que la radio ayudó a atrapar a un sospechoso. Él fue condenado; ella, absuelta." },
    fact: { en: "From the real case: the story of a trip abroad and a death there, the friends' suspicion over the jewellery, the remains under the cellar floor, the sedative, the escape with the girlfriend dressed as a boy, and the captain who recognised them.\n\nInvented for the game: every name, the town, the pharmacy records, the ferry, and the modern travel checks.", es: "Del caso real: la historia del viaje al extranjero y la muerte allá, la sospecha de las amigas por las joyas, los restos bajo el piso del sótano, el sedante, la huida con la novia disfrazada de muchacho y el capitán que los reconoció.\n\nInventado para el juego: todos los nombres, el pueblo, los registros de la farmacia, el ferri y los controles de viaje modernos." }
  }
});
