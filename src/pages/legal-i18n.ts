/**
 * Textos legales en castellano y catalán. Estructura estándar para una web informativa de un negocio en España
 * (LSSI-CE, RGPD/LOPDGDD). Los datos del titular vienen de src/config/legal.ts: aquí se escriben como
 * {name}, {taxId}, {address}, {registry}, {email}, {phone}.
 *
 * TODO: que la clienta (o su gestoría) revise los textos antes de publicar la web con su dominio.
 */
export type LegalDoc = "legal" | "privacy" | "cookies";
type Section = { h: string; p: string[] };
type Doc = { title: string; intro: string; sections: Section[] };

export const UPDATED_LABEL = { es: "Última actualización", ca: "Darrera actualització" };

export const PENDING = { es: "[pendiente]", ca: "[pendent]" };

export const LEGAL: Record<LegalDoc, Record<"es" | "ca", Doc>> = {
  legal: {
    es: {
      title: "Aviso legal",
      intro:
        "En cumplimiento de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), se informa de los datos del titular de esta web.",
      sections: [
        {
          h: "1. Titular",
          p: ["Titular: {name}", "NIF/CIF: {taxId}", "Domicilio: {address}", "Datos registrales: {registry}", "Email: {email} · Teléfono: {phone}"],
        },
        {
          h: "2. Objeto",
          p: [
            "Esta web informa sobre Ataraxia, centro de terapias alternativas en Sant Boi de Llobregat: terapias, retiros, talleres, horario y ubicación. No se venden productos ni servicios a través de esta web; las citas se piden por WhatsApp o por teléfono.",
          ],
        },
        {
          h: "3. Terapias de bienestar",
          p: [
            "Las terapias que se ofrecen son de bienestar y relajación. No son tratamientos sanitarios ni sustituyen el diagnóstico o el tratamiento de un profesional de la salud.",
          ],
        },
        {
          h: "4. Condiciones de uso",
          p: [
            "El acceso a la web es gratuito y supone aceptar este aviso legal. La persona usuaria se compromete a hacer un uso adecuado de los contenidos y a no emplearlos para actividades ilícitas.",
          ],
        },
        {
          h: "5. Propiedad intelectual",
          p: [
            "Los textos, fotografías, logotipos y diseño de esta web pertenecen a su titular o se usan con autorización. No se permite su reproducción, distribución o transformación sin permiso por escrito.",
          ],
        },
        {
          h: "6. Responsabilidad y enlaces",
          p: [
            "El titular procura que la información (precios, horarios, fechas de talleres) esté actualizada, pero puede cambiar sin previo aviso. La web enlaza a servicios de terceros (WhatsApp, Google Maps, Instagram, Facebook) cuyo contenido no controla.",
          ],
        },
        {
          h: "7. Legislación aplicable",
          p: [
            "Este aviso legal se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales que correspondan según la ley.",
          ],
        },
      ],
    },
    ca: {
      title: "Avís legal",
      intro:
        "En compliment de la Llei 34/2002, de serveis de la societat de la informació i de comerç electrònic (LSSI-CE), s'informa de les dades del titular d'aquest web.",
      sections: [
        {
          h: "1. Titular",
          p: ["Titular: {name}", "NIF/CIF: {taxId}", "Domicili: {address}", "Dades registrals: {registry}", "Correu: {email} · Telèfon: {phone}"],
        },
        {
          h: "2. Objecte",
          p: [
            "Aquest web informa sobre Ataraxia, centre de teràpies alternatives a Sant Boi de Llobregat: teràpies, recessos, tallers, horari i ubicació. No es venen productes ni serveis a través d'aquest web; les cites es demanen per WhatsApp o per telèfon.",
          ],
        },
        {
          h: "3. Teràpies de benestar",
          p: [
            "Les teràpies que s'ofereixen són de benestar i relaxació. No són tractaments sanitaris ni substitueixen el diagnòstic o el tractament d'un professional de la salut.",
          ],
        },
        {
          h: "4. Condicions d'ús",
          p: [
            "L'accés al web és gratuït i implica acceptar aquest avís legal. La persona usuària es compromet a fer un ús adequat dels continguts i a no utilitzar-los per a activitats il·lícites.",
          ],
        },
        {
          h: "5. Propietat intel·lectual",
          p: [
            "Els textos, fotografies, logotips i disseny d'aquest web pertanyen al seu titular o s'utilitzen amb autorització. No se'n permet la reproducció, distribució o transformació sense permís per escrit.",
          ],
        },
        {
          h: "6. Responsabilitat i enllaços",
          p: [
            "El titular procura que la informació (preus, horaris, dates de tallers) estigui actualitzada, però pot canviar sense avís previ. El web enllaça a serveis de tercers (WhatsApp, Google Maps, Instagram, Facebook) el contingut dels quals no controla.",
          ],
        },
        {
          h: "7. Legislació aplicable",
          p: [
            "Aquest avís legal es regeix per la legislació espanyola. Per a qualsevol controvèrsia, les parts se sotmeten als jutjats i tribunals que corresponguin segons la llei.",
          ],
        },
      ],
    },
  },
  privacy: {
    es: {
      title: "Política de privacidad",
      intro:
        "Esta política explica qué datos personales se tratan en esta web y con qué fin, de acuerdo con el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).",
      sections: [
        { h: "1. Responsable", p: ["{name} · NIF/CIF {taxId} · {address} · {email}"] },
        {
          h: "2. Qué datos tratamos",
          p: [
            "Esta web no tiene formularios ni pide datos personales. Solo tratamos los datos que nos facilites si nos escribes por WhatsApp, nos llamas o nos contactas por redes sociales (nombre, teléfono y el contenido de tu mensaje), por ejemplo para pedir cita o reservar plaza en un taller.",
            "No te pedimos datos de salud por esta vía. Si en una sesión nos cuentas algo sobre tu estado, lo usamos solo para adaptar la terapia y no lo cedemos a nadie.",
            "El proveedor de alojamiento de la web registra, por seguridad, datos técnicos de las visitas (como la dirección IP) durante un tiempo limitado.",
          ],
        },
        {
          h: "3. Finalidad y base legal",
          p: [
            "Usamos tus datos para responder a tus consultas y gestionar citas y reservas de talleres. La base legal es tu consentimiento al contactarnos y, en su caso, la gestión de la relación que nos pidas.",
          ],
        },
        {
          h: "4. Conservación",
          p: ["Conservamos los datos el tiempo necesario para atender tu solicitud y, después, durante los plazos que exija la ley."],
        },
        {
          h: "5. Destinatarios",
          p: [
            "No cedemos tus datos a terceros salvo obligación legal. Algunos proveedores tratan datos por cuenta nuestra (alojamiento web, WhatsApp). Si decides cargar el mapa, Google tratará datos según su propia política de privacidad.",
          ],
        },
        {
          h: "6. Tus derechos",
          p: [
            "Puedes pedir el acceso, la rectificación, la supresión, la oposición, la limitación del tratamiento y la portabilidad de tus datos escribiendo a {email} o al teléfono {phone}. Si crees que no hemos tratado bien tus datos, puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).",
          ],
        },
      ],
    },
    ca: {
      title: "Política de privacitat",
      intro:
        "Aquesta política explica quines dades personals es tracten en aquest web i amb quina finalitat, d'acord amb el Reglament (UE) 2016/679 (RGPD) i la Llei orgànica 3/2018 (LOPDGDD).",
      sections: [
        { h: "1. Responsable", p: ["{name} · NIF/CIF {taxId} · {address} · {email}"] },
        {
          h: "2. Quines dades tractem",
          p: [
            "Aquest web no té formularis ni demana dades personals. Només tractem les dades que ens facilitis si ens escrius per WhatsApp, ens truques o ens contactes per xarxes socials (nom, telèfon i el contingut del missatge), per exemple per demanar cita o reservar plaça en un taller.",
            "No et demanem dades de salut per aquesta via. Si en una sessió ens expliques alguna cosa sobre el teu estat, la fem servir només per adaptar la teràpia i no la cedim a ningú.",
            "El proveïdor d'allotjament del web registra, per seguretat, dades tècniques de les visites (com l'adreça IP) durant un temps limitat.",
          ],
        },
        {
          h: "3. Finalitat i base legal",
          p: [
            "Fem servir les teves dades per respondre les teves consultes i gestionar cites i reserves de tallers. La base legal és el teu consentiment en contactar-nos i, si escau, la gestió de la relació que ens demanis.",
          ],
        },
        {
          h: "4. Conservació",
          p: ["Conservem les dades el temps necessari per atendre la teva sol·licitud i, després, durant els terminis que exigeixi la llei."],
        },
        {
          h: "5. Destinataris",
          p: [
            "No cedim les teves dades a tercers llevat d'obligació legal. Alguns proveïdors tracten dades per compte nostre (allotjament web, WhatsApp). Si decideixes carregar el mapa, Google tractarà dades segons la seva pròpia política de privacitat.",
          ],
        },
        {
          h: "6. Els teus drets",
          p: [
            "Pots demanar l'accés, la rectificació, la supressió, l'oposició, la limitació del tractament i la portabilitat de les teves dades escrivint a {email} o al telèfon {phone}. Si creus que no hem tractat bé les teves dades, pots reclamar davant l'Agència Espanyola de Protecció de Dades (www.aepd.es).",
          ],
        },
      ],
    },
  },
  cookies: {
    es: {
      title: "Política de cookies",
      intro: "Aquí te explicamos qué cookies se usan en esta web.",
      sections: [
        {
          h: "1. Cookies de esta web",
          p: ["Esta web no instala cookies propias, ni de análisis ni de publicidad. Las fuentes y el logotipo se sirven desde nuestro propio alojamiento.",
            // TODO: quitar esta frase cuando todas las fotos sean propias (ver src/config/fotos.ts)
            "De momento, algunas fotografías se cargan desde el servicio de imágenes Unsplash (images.unsplash.com), que recibe la dirección IP de tu navegador para enviarlas."],
        },
        {
          h: "2. Cookies de terceros",
          p: [
            "El mapa de Google Maps no se carga hasta que pulsas «Ver mapa». Si lo haces, Google puede instalar sus propias cookies, según su política: policies.google.com/technologies/cookies.",
            "Los enlaces a WhatsApp, Instagram, Facebook o Google te llevan a webs externas con sus propias políticas.",
          ],
        },
        {
          h: "3. Cómo gestionarlas",
          p: ["Puedes ver y borrar las cookies desde la configuración de tu navegador (Chrome, Safari, Firefox o Edge)."],
        },
        {
          h: "4. Cambios",
          p: ["Si en el futuro añadimos herramientas que usen cookies, actualizaremos esta política y pediremos tu consentimiento antes de usarlas."],
        },
      ],
    },
    ca: {
      title: "Política de galetes",
      intro: "Aquí t'expliquem quines galetes (cookies) es fan servir en aquest web.",
      sections: [
        {
          h: "1. Galetes d'aquest web",
          p: ["Aquest web no instal·la galetes pròpies, ni d'anàlisi ni de publicitat. Les fonts i el logotip se serveixen des del nostre propi allotjament.",
            // TODO: treure aquesta frase quan totes les fotos siguin pròpies (vegeu src/config/fotos.ts)
            "De moment, algunes fotografies es carreguen des del servei d'imatges Unsplash (images.unsplash.com), que rep l'adreça IP del teu navegador per enviar-les."],
        },
        {
          h: "2. Galetes de tercers",
          p: [
            "El mapa de Google Maps no es carrega fins que prems «Veure el mapa». Si ho fas, Google pot instal·lar les seves pròpies galetes, segons la seva política: policies.google.com/technologies/cookies.",
            "Els enllaços a WhatsApp, Instagram, Facebook o Google et porten a webs externs amb les seves pròpies polítiques.",
          ],
        },
        {
          h: "3. Com gestionar-les",
          p: ["Pots veure i esborrar les galetes des de la configuració del teu navegador (Chrome, Safari, Firefox o Edge)."],
        },
        {
          h: "4. Canvis",
          p: ["Si en el futur afegim eines que facin servir galetes, actualitzarem aquesta política i et demanarem el consentiment abans de fer-les servir."],
        },
      ],
    },
  },
};
