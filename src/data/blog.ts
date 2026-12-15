import type { SiteLanguage } from "@/src/lib/site-language";
import type { BlogId } from "./blog-slugs";

/* Notas del blog: preguntas reales de dueños de micro, pequeñas y medianas empresas de Uruguay.
   Plan y reglas en docs/BLOG_PLAN.md. Ningún dato inventado: las cifras salen de los casos publicados. */

export type BlogSection = { title: string; paragraphs: string[]; list?: string[] };

export type BlogCopy = {
  /** La pregunta, como H1. */
  title: string;
  /** Título para Google (sin " | Enzo Thome"). */
  seoTitle: string;
  description: string;
  /** Respuesta corta, debajo del título. */
  summary: string;
  category: string;
  coverAlt: string;
  sections: BlogSection[];
  /** Título del bloque del caso, propio de cada nota. */
  caseTitle: string;
  caseText: string;
  caseLink: string;
  serviceLink: string;
  steps: string[];
};

export type BlogPost = {
  id: BlogId;
  published: string;
  updated: string;
  /** Captura nítida, mostrada en su proporción real; `crop` solo para capturas de página entera muy altas. */
  cover: { src: string; width: number; height: number; crop?: boolean };
  caseSlug: string;
  service: string;
} & Record<SiteLanguage, BlogCopy>;

export const blogPosts: BlogPost[] = [
  {
    id: "donde-usar-ia-en-mi-negocio",
    published: "2026-12-14", updated: "2026-12-14",
    cover: { src: "/projects/casos/crm-inicio.webp", width: 1920, height: 1013 },
    caseSlug: "crm-agentes-leads", service: "/services/sistemas-internos",
    es: {
      title: "Sé que tengo que usar IA, pero no sé dónde meterla",
      seoTitle: "Dónde usar IA en tu negocio: por dónde empezar sin perder tiempo ni plata",
      description: "Por dónde empezar con la inteligencia artificial en una pyme de Uruguay: qué tareas puede hacer hoy, cómo saber si vale la pena y qué no dejarle a la IA.",
      summary: "Empezá por lo que se repite: las consultas que contestás todos los días, los pedidos que copiás a mano, los números que armás a fin de mes. Ahí la IA ahorra horas desde la primera semana. Lo que necesita tu criterio, dejalo para después.",
      category: "Inteligencia artificial",
      coverAlt: "Inicio del CRM de MateArte con los clientes del mes y las ventas del asistente y del equipo",
      sections: [
        {
          title: "¿Qué tareas de tu negocio puede hacer la IA hoy?",
          paragraphs: [
            "En un negocio chico o mediano, la IA hace bien tres cosas: contestar consultas que se repiten, ordenar información que llega desordenada (mensajes, fotos, planillas) y responder preguntas sobre tus propios datos, como qué pedidos salen esta semana.",
            "Lo que todavía no conviene es dejarla decidir sola sobre precios especiales, reclamos o cualquier cosa donde un error te cuesta un cliente.",
          ],
        },
        {
          title: "¿Por qué empezar por lo que se repite y no por lo más difícil?",
          paragraphs: [
            "Porque lo que se repite ya sabés cómo se hace. Tenés las respuestas, los precios y las excepciones en la cabeza. Pasarle eso a un asistente es ordenar algo que ya existe, no inventar un proceso nuevo.",
            "Además se mide fácil: cuántas consultas entraban, cuántas contestó el asistente y cuántas terminaron en una venta.",
          ],
        },
        {
          title: "¿Cómo saber si vale la pena antes de pagar?",
          paragraphs: [
            "Hacé una cuenta simple: cuántas veces por semana pasa esa tarea, cuántos minutos lleva y quién la hace. Si pasa pocas veces, no vale la pena automatizarla. Si te come horas todas las semanas, o hace que contestes tarde y pierdas ventas, ahí sí.",
            "Y antes de largarlo, probalo con charlas reales. En MateArte, cada cambio del asistente se prueba con conversaciones de clientes de verdad antes de salir.",
          ],
        },
        {
          title: "¿Qué no conviene dejarle a la IA?",
          paragraphs: [
            "Los precios no los inventa la IA. En el asistente de MateArte, el total lo calcula el código con los precios publicados en la web, y los descuentos, los mayoristas y los reclamos pasan directo a una persona.",
            "La IA conversa; las reglas las pone el negocio.",
          ],
        },
      ],
      caseTitle: "Así vende MateArte por WhatsApp",
      caseText: "En MateArte, cuando alguien escribe por WhatsApp, el asistente contesta, muestra modelos, calcula el precio y anota todo en la ficha del cliente. Si la consulta necesita a una persona, se la pasa al equipo. En lo que va de diciembre, el asistente vendió UYU 29.428 y el equipo UYU 47.816.",
      caseLink: "Ver el caso del asistente de WhatsApp",
      serviceLink: "Cómo trabajo los sistemas internos",
      steps: [
        "Anotá durante una semana cada pregunta que te hacen por WhatsApp o Instagram.",
        "Marcá las que contestás siempre igual.",
        "Escribí la respuesta que das hoy, con tus palabras, tus precios y tus excepciones.",
        "Decidí qué casos tienen que pasar sí o sí por vos.",
      ],
    },
    en: {
      title: "I know I should use AI, but I don’t know where to start",
      seoTitle: "Where to use AI in your business: how to start without wasting time or money",
      description: "Where a small business should start with artificial intelligence: what it can do today, how to tell if it’s worth it and what not to leave to AI.",
      summary: "Start with what repeats: the questions you answer every day, the orders you copy by hand, the numbers you put together at the end of the month. That’s where AI saves hours from the first week. Leave anything that needs your judgement for later.",
      category: "Artificial intelligence",
      coverAlt: "MateArte’s CRM home with this month’s customers and sales by the assistant and the team",
      sections: [
        {
          title: "What can AI do in your business today?",
          paragraphs: [
            "In a small or medium business, AI does three things well: answering questions that come up again and again, organising information that arrives in a mess (messages, photos, spreadsheets) and answering questions about your own data, such as which orders go out this week.",
            "What it shouldn’t do yet is decide on its own about special prices, complaints or anything where a mistake costs you a customer.",
          ],
        },
        {
          title: "Why start with what repeats instead of the hardest problem?",
          paragraphs: [
            "Because you already know how to do what repeats. The answers, prices and exceptions are in your head. Handing that to an assistant means organising something that already exists, not inventing a new process.",
            "It’s also easy to measure: how many enquiries came in, how many the assistant answered and how many became a sale.",
          ],
        },
        {
          title: "How do you know it’s worth it before you pay?",
          paragraphs: [
            "Do a simple sum: how many times a week the task happens, how many minutes it takes and who does it. If it rarely happens, it isn’t worth automating. If it eats hours every week, or makes you reply late and lose sales, it is.",
            "And test it on real conversations before it goes live. At MateArte, every change to the assistant is tested on real customer conversations first.",
          ],
        },
        {
          title: "What shouldn’t you leave to AI?",
          paragraphs: [
            "AI doesn’t make up prices. In MateArte’s assistant, the code works out the total from the prices published on the website, and discounts, wholesale buyers and complaints go straight to a person.",
            "AI holds the conversation; the business sets the rules.",
          ],
        },
      ],
      caseTitle: "How MateArte sells on WhatsApp",
      caseText: "When someone messages MateArte on WhatsApp, the assistant replies, shows models, works out the price and records everything on the customer’s file. If the enquiry needs a person, it hands it to the team. So far in December, the assistant has sold UYU 29,428 and the team UYU 47,816.",
      caseLink: "See the WhatsApp assistant case",
      serviceLink: "How I build internal systems",
      steps: [
        "For one week, write down every question you get on WhatsApp or Instagram.",
        "Mark the ones you always answer the same way.",
        "Write the answer you give today, with your words, prices and exceptions.",
        "Decide which cases must always come to you.",
      ],
    },
  },
  {
    id: "que-el-negocio-no-dependa-de-mi",
    published: "2026-12-14", updated: "2026-12-14",
    cover: { src: "/projects/casos/matearte-pedidos.webp", width: 1700, height: 1039 },
    caseSlug: "matearte", service: "/services/sistemas-internos",
    es: {
      title: "¿Cómo hago para tener más tiempo y que no todo el negocio dependa de mí?",
      seoTitle: "Cómo lograr que tu negocio no dependa de vos (y dejar de repetir lo mismo)",
      description: "Por qué todo termina pasando por el dueño y cómo sacar lo que sabés de tu cabeza a un sistema que el equipo use, para dejar de contestar siempre las mismas preguntas.",
      summary: "El negocio depende de vos porque lo que sabés está en tu cabeza y no en un lugar donde el equipo pueda mirar. El primer paso es sacar de ahí las preguntas que te hacen todos los días: los pedidos, su estado y las respuestas de siempre.",
      category: "Organización",
      coverAlt: "Lista de pedidos de MateArte con cliente, productos, pago, producción y envío",
      sections: [
        {
          title: "¿Por qué todo termina pasando por vos?",
          paragraphs: [
            "Porque sos el único que tiene el dato completo. Sabés qué encargó cada cliente, cuánto dejó de seña, qué falta y para cuándo es. Si ese dato está en un talonario, en un chat o en tu memoria, cada vez que alguien lo necesita te tiene que preguntar a vos.",
            "No es que el equipo no sirva. Es que no tiene dónde mirar.",
          ],
        },
        {
          title: "¿Qué preguntas contestás todos los días que podrían contestarse solas?",
          paragraphs: [
            "Casi siempre son las mismas. Si la respuesta está escrita en un lugar y al día, la pregunta deja de llegarte.",
          ],
          list: ["¿Esto está pago?", "¿Para cuándo es?", "¿Qué falta para entregarlo?", "¿Cuánto le cobramos?", "¿Ya salió?"],
        },
        {
          title: "¿Cómo pasar lo que sabés a un sistema que el equipo use?",
          paragraphs: [
            "Empezá por el pedido, que es lo que más se pregunta. Cada pedido con su cliente, lo que encargó, la seña, la fecha y en qué etapa está. Que cada persona lo actualice cuando termina su parte.",
            "El sistema tiene que ser más fácil que preguntarte. Si para encontrar un dato hay que abrir cinco pantallas, el equipo te va a seguir mandando un mensaje.",
          ],
        },
        {
          title: "¿Qué cambia cuando el equipo deja de preguntarte?",
          paragraphs: [
            "En el aserradero, producción y logística trabajan sobre el mismo pedido: quien coordina el camión ve qué está listo para cargar sin llamar a nadie. En MateArte, el taller abre el pedido y ve el diseño elegido, en vez de volver a los apuntes.",
            "El tiempo que dejás de usar en contestar es el que te queda para pensar en el negocio.",
          ],
        },
      ],
      caseTitle: "Así lo resolvió MateArte",
      caseText: "En el taller de MateArte, un pedido puede tener un grabado, una seña y una fecha de entrega. Antes había que volver al talonario para reconstruir qué había encargado cada persona. Ahora el taller abre el pedido, ve el diseño elegido y sigue su avance por producción.",
      caseLink: "Ver el caso de MateArte",
      serviceLink: "Cómo trabajo los sistemas internos",
      steps: [
        "Anotá cada pregunta que te hace el equipo durante una semana.",
        "Agrupalas por tema: pedidos, pagos, entregas, precios.",
        "Elegí el tema que más se repite y definí dónde va a estar escrita esa respuesta.",
        "Pedile al equipo que primero mire ahí y después te pregunte.",
      ],
    },
    en: {
      title: "How do I get more time and stop everything depending on me?",
      seoTitle: "How to make your business run without you (and stop repeating yourself)",
      description: "Why everything ends up going through the owner, and how to move what you know into a system your team uses so you stop answering the same questions.",
      summary: "Your business depends on you because what you know lives in your head, not somewhere the team can look. The first step is to take out the questions you get every day: orders, their status and the usual answers.",
      category: "Organisation",
      coverAlt: "MateArte’s order list with customer, products, payment, production and shipping",
      sections: [
        {
          title: "Why does everything end up going through you?",
          paragraphs: [
            "Because you’re the only one with the full picture. You know what each customer ordered, how much they paid up front, what’s missing and when it’s due. If that lives in an order pad, a chat or your memory, anyone who needs it has to ask you.",
            "It’s not that your team isn’t capable. They just have nowhere to look.",
          ],
        },
        {
          title: "Which questions do you answer every day that could answer themselves?",
          paragraphs: [
            "They’re almost always the same ones. If the answer is written down in one place and kept up to date, the question stops reaching you.",
          ],
          list: ["Has this been paid?", "When is it due?", "What’s left before delivery?", "How much do we charge?", "Has it gone out yet?"],
        },
        {
          title: "How do you move what you know into a system your team uses?",
          paragraphs: [
            "Start with orders, because that’s what people ask about most. Each order with its customer, what they ordered, the deposit, the date and the stage it’s at. Each person updates it when they finish their part.",
            "The system has to be easier than asking you. If finding something takes five screens, your team will keep messaging you.",
          ],
        },
        {
          title: "What changes when your team stops asking you?",
          paragraphs: [
            "At the sawmill, production and logistics work from the same order: whoever arranges the truck can see what’s ready to load without calling anyone. At MateArte, the workshop opens the order and sees the chosen design instead of going back to written notes.",
            "The time you stop spending on answers is the time you get back to think about the business.",
          ],
        },
      ],
      caseTitle: "How MateArte solved it",
      caseText: "A MateArte order can have custom engraving, a deposit and a delivery date. The team used to go back through the order pad to piece together what each person had ordered. Now they open the order, see the chosen design and follow it through production.",
      caseLink: "See the MateArte case",
      serviceLink: "How I build internal systems",
      steps: [
        "For one week, write down every question your team asks you.",
        "Group them by topic: orders, payments, deliveries, prices.",
        "Pick the topic that comes up most and decide where that answer will be written down.",
        "Ask your team to look there first and ask you second.",
      ],
    },
  },
  {
    id: "de-planillas-a-un-sistema",
    published: "2026-12-14", updated: "2026-12-14",
    cover: { src: "/projects/casos/aserradero/inicio.webp", width: 2880, height: 1800 },
    caseSlug: "aserradero", service: "/services/sistemas-internos",
    es: {
      title: "Tengo todo en planillas de Excel y ya no doy abasto",
      seoTitle: "Tengo todo en planillas: cuándo le conviene a tu negocio pasar a un sistema",
      description: "Cómo darte cuenta de que la planilla de Excel ya le queda chica a tu negocio, si conviene un programa hecho o uno a medida y cómo pasarte sin frenar el trabajo.",
      summary: "Una planilla alcanza mientras la usa una sola persona y los datos son pocos. Cuando varias personas tocan la misma información, cuando copiás datos de una planilla a otra o cuando nadie sabe cuál es la versión buena, es momento de pasar a un sistema.",
      category: "Sistemas",
      coverAlt: "Resumen del aserradero con los pedidos, la producción y las entregas de la semana",
      sections: [
        {
          title: "¿Cómo darte cuenta de que la planilla ya te queda chica?",
          paragraphs: [
            "Si te pasan dos o más de estas cosas, la planilla ya no te está ahorrando trabajo: te lo está dando.",
          ],
          list: [
            "Hay varias versiones del mismo archivo y nadie sabe cuál es la buena.",
            "Copiás datos de una planilla a otra todas las semanas.",
            "Para saber cómo viene el mes tenés que juntar varias hojas a mano.",
            "Se rompió una fórmula y nadie se dio cuenta hasta fin de mes.",
            "Solo una persona entiende cómo funciona.",
          ],
        },
        {
          title: "¿Qué se pierde cuando cada uno tiene su propia planilla?",
          paragraphs: [
            "Se pierde la foto completa. Producción tiene la suya, ventas la suya y logística la suya. Cada una está bien por separado, pero para contestar algo simple, como qué sale esta semana, hay que cruzarlas a mano.",
            "En Taxi Control, los cierres de turno se anotaban en una planilla. Para comparar cuánto recaudaba cada taxi había que juntar esos datos uno por uno.",
          ],
        },
        {
          title: "¿Conviene un programa hecho o uno a medida?",
          paragraphs: [
            "Si tu negocio trabaja como la mayoría de su rubro, un programa hecho puede servirte y sale más barato. Si tenés una forma propia de trabajar, como un pedido que pasa por varias etapas o entregas que se coordinan con producción, un programa hecho te obliga a adaptarte a él.",
            "Un sistema a medida se hace al revés: se arma alrededor de cómo ya trabaja tu equipo.",
          ],
        },
        {
          title: "¿Cómo se pasa de la planilla al sistema sin frenar el trabajo?",
          paragraphs: [
            "No hace falta tirar todo de un día para el otro. Se importa lo que ya está en las planillas, se usan las dos cosas en paralelo unas semanas y se deja la planilla cuando el equipo confía en el sistema.",
            "Lo primero que se pasa es lo que más duele. En el aserradero fueron los pedidos, porque de ahí salen la producción y las entregas.",
          ],
        },
      ],
      caseTitle: "Así lo resolvió el aserradero",
      caseText: "En el aserradero, producción y logística trabajan sobre el mismo pedido. Al recibirlo se registran el producto y la cantidad, producción actualiza el avance y logística consulta qué está listo para salir. Quien coordina el camión decide qué cargar con la misma información que usa el aserradero.",
      caseLink: "Ver el caso del aserradero",
      serviceLink: "Cómo trabajo los sistemas internos",
      steps: [
        "Hacé una lista de las planillas que usa tu negocio y quién toca cada una.",
        "Marcá los datos que se copian de una a otra.",
        "Elegí el proceso donde más se pierde tiempo o se cometen más errores.",
        "Empezá por ahí.",
      ],
    },
    en: {
      title: "I run everything on spreadsheets and I can’t keep up",
      seoTitle: "Running everything on spreadsheets: when your business should move to a system",
      description: "How to tell your business has outgrown its spreadsheets, whether to buy software or build your own, and how to switch without stopping work.",
      summary: "A spreadsheet works while one person uses it and there isn’t much data. When several people edit the same information, when you copy data from one sheet to another or nobody knows which version is right, it’s time to move to a system.",
      category: "Systems",
      coverAlt: "Sawmill overview with this week’s orders, production and deliveries",
      sections: [
        {
          title: "How can you tell you’ve outgrown the spreadsheet?",
          paragraphs: [
            "If two or more of these sound familiar, the spreadsheet is no longer saving you work. It’s creating it.",
          ],
          list: [
            "There are several versions of the same file and nobody knows which one is right.",
            "You copy data from one sheet to another every week.",
            "To see how the month is going you have to combine several sheets by hand.",
            "A formula broke and nobody noticed until the end of the month.",
            "Only one person understands how it works.",
          ],
        },
        {
          title: "What do you lose when everyone has their own spreadsheet?",
          paragraphs: [
            "You lose the full picture. Production has its sheet, sales has another and logistics another. Each works on its own, but answering something simple, such as what goes out this week, means cross-checking them by hand.",
            "At Taxi Control, shift records were kept in a spreadsheet. Comparing what each taxi took meant gathering those figures one by one.",
          ],
        },
        {
          title: "Should you buy software or have a system built?",
          paragraphs: [
            "If your business works like most in its field, off-the-shelf software may do the job and costs less. If you have your own way of working, such as orders that go through several stages or deliveries tied to production, off-the-shelf software makes you adapt to it.",
            "A custom system works the other way round: it’s built around how your team already works.",
          ],
        },
        {
          title: "How do you move from spreadsheets to a system without stopping work?",
          paragraphs: [
            "You don’t have to throw everything out overnight. You import what’s already in the spreadsheets, run both side by side for a few weeks and drop the spreadsheet once the team trusts the system.",
            "Start with what hurts most. At the sawmill it was orders, because production and deliveries both start there.",
          ],
        },
      ],
      caseTitle: "How the sawmill solved it",
      caseText: "At the sawmill, production and logistics work from the same order. When it arrives, the product and quantity are recorded, production updates progress and logistics checks what’s ready to go. The person arranging the truck plans each load with the same records the mill uses.",
      caseLink: "See the sawmill case",
      serviceLink: "How I build internal systems",
      steps: [
        "List every spreadsheet your business uses and who edits each one.",
        "Mark the data that gets copied from one to another.",
        "Pick the process where most time is lost or most mistakes happen.",
        "Start there.",
      ],
    },
  },
  {
    id: "necesito-pagina-web",
    published: "2026-12-14", updated: "2026-12-14",
    cover: { src: "/projects/casos/matearte-tienda-inicio.webp", width: 1440, height: 6941, crop: true },
    caseSlug: "matearte", service: "/services/sitios-web-para-empresas",
    es: {
      title: "¿Necesito una página web si ya vendo por Instagram y WhatsApp?",
      seoTitle: "¿Necesita tu negocio una página web si ya vendés por Instagram y WhatsApp?",
      description: "Qué te da una página web que Instagram no te da, cuándo alcanza con las redes y qué tiene que tener la web de un negocio en Uruguay para traer consultas.",
      summary: "Si vendés bien por Instagram y WhatsApp, la web no los reemplaza: los completa. Te sirve para que te encuentren en Google quienes todavía no te siguen, para mostrar todo tu catálogo con precios y para que el cliente compre o consulte sin esperar a que le contestes.",
      category: "Web",
      coverAlt: "Portada de la tienda online de MateArte con los más vendidos y el personalizador de mates",
      sections: [
        {
          title: "¿Qué te da una web que Instagram no te da?",
          paragraphs: [
            "Instagram le muestra tu negocio a quien ya te sigue o a quien le llega un anuncio pago. Una web aparece cuando alguien busca en Google lo que vendés, aunque nunca haya oído hablar de vos.",
            "Además es tuya. Si Instagram cambia cómo muestra las publicaciones o tenés un problema con la cuenta, la web sigue ahí. Y ordena lo que en las redes se pierde: el catálogo completo, los precios, los envíos y las preguntas de siempre.",
          ],
        },
        {
          title: "¿Cuándo alcanza con Instagram y WhatsApp?",
          paragraphs: [
            "Si tenés pocos productos, tus clientes llegan por recomendación y podés contestar cada mensaje a tiempo, probablemente todavía no la necesitás.",
            "Empieza a hacer falta cuando contestás las mismas preguntas de precio y envío todo el día, cuando el catálogo no entra en un carrusel o cuando querés llegar a gente de otros departamentos.",
          ],
        },
        {
          title: "¿Qué tiene que tener la web para que te traiga consultas y no sea un folleto?",
          paragraphs: [
            "Una web que solo dice quién sos no vende. Tiene que contestar lo que el cliente pregunta antes de comprar:",
          ],
          list: [
            "Precios, o por lo menos desde cuánto.",
            "Un botón de WhatsApp a la vista en cada página.",
            "Cómo se envía, a qué lugares y cuánto demora.",
            "Fotos reales de tus productos o de tu trabajo.",
            "Que se vea bien y cargue rápido en el celular.",
          ],
        },
        {
          title: "¿Cómo hacer que te encuentren en Google cuando buscan lo que vendés en tu zona?",
          paragraphs: [
            "Cada producto o servicio con su propia página y con el nombre con el que lo busca la gente. Tu ciudad y las zonas a las que llegás, escritas en la web. Y un perfil de Google Business con la misma dirección y el mismo teléfono que la web.",
          ],
        },
      ],
      caseTitle: "Así vende la tienda de MateArte",
      caseText: "La tienda de MateArte muestra los más vendidos en la portada, que van directo al carrito, y deja que cada cliente diseñe su mate. Los filtros del catálogo acortan la búsqueda por categoría, color y precio. Las consultas que igual llegan por WhatsApp las contesta el asistente.",
      caseLink: "Ver el caso de MateArte",
      serviceLink: "Cómo trabajo las webs para empresas",
      steps: [
        "Buscá en Google lo que vendés con el nombre de tu ciudad y fijate quién aparece.",
        "Anotá las tres preguntas que más te hacen antes de comprar.",
        "Juntá fotos reales de tus productos o de tu trabajo.",
        "Definí qué querés que haga quien entra: comprar, escribirte por WhatsApp o pedir un presupuesto.",
      ],
    },
    en: {
      title: "Do I need a website if I already sell on Instagram and WhatsApp?",
      seoTitle: "Does your business need a website if you already sell on Instagram and WhatsApp?",
      description: "What a website gives you that Instagram doesn’t, when social media is enough and what a small business website needs to bring in enquiries.",
      summary: "If you sell well on Instagram and WhatsApp, a website doesn’t replace them: it completes them. It lets people who don’t follow you yet find you on Google, shows your whole catalogue with prices and lets customers buy or ask without waiting for your reply.",
      category: "Web",
      coverAlt: "MateArte’s online shop homepage with best sellers and the mate customiser",
      sections: [
        {
          title: "What does a website give you that Instagram doesn’t?",
          paragraphs: [
            "Instagram shows your business to people who already follow you or who see a paid ad. A website shows up when someone searches Google for what you sell, even if they’ve never heard of you.",
            "It’s also yours. If Instagram changes how posts are shown or your account has a problem, the website is still there. And it organises what gets lost on social media: the full catalogue, prices, shipping and the usual questions.",
          ],
        },
        {
          title: "When are Instagram and WhatsApp enough?",
          paragraphs: [
            "If you have few products, customers come by word of mouth and you can answer every message in time, you probably don’t need one yet.",
            "You start needing one when you answer the same price and shipping questions all day, when your catalogue doesn’t fit in a carousel or when you want to reach people outside your area.",
          ],
        },
        {
          title: "What does a website need to bring in enquiries instead of being a brochure?",
          paragraphs: [
            "A website that only says who you are doesn’t sell. It has to answer what customers ask before they buy:",
          ],
          list: [
            "Prices, or at least a starting price.",
            "A visible WhatsApp button on every page.",
            "How you ship, where to and how long it takes.",
            "Real photos of your products or your work.",
            "It looks good and loads fast on a phone.",
          ],
        },
        {
          title: "How do people find you on Google when they search for what you sell nearby?",
          paragraphs: [
            "Give each product or service its own page, named the way people search for it. Write your city and the areas you serve on the website. And set up a Google Business profile with the same address and phone number as the website.",
          ],
        },
      ],
      caseTitle: "How MateArte’s shop sells",
      caseText: "MateArte’s shop shows best sellers on the homepage, which go straight to the cart, and lets every customer design their own mate. Catalogue filters narrow the search by category, colour and price. Enquiries that still arrive on WhatsApp are answered by the assistant.",
      caseLink: "See the MateArte case",
      serviceLink: "How I build business websites",
      steps: [
        "Search Google for what you sell plus your city and see who shows up.",
        "Write down the three questions you get most before people buy.",
        "Gather real photos of your products or your work.",
        "Decide what you want visitors to do: buy, message you on WhatsApp or ask for a quote.",
      ],
    },
  },
  {
    id: "dejar-de-apagar-incendios",
    published: "2026-12-14", updated: "2026-12-14",
    cover: { src: "/home/panel-taxi-poster.webp", width: 1440, height: 760 },
    caseSlug: "taxi-control", service: "/services/datos-y-tableros-de-gestion",
    es: {
      title: "Siento que lo único que hago es apagar incendios y nunca tengo tiempo para mejorar",
      seoTitle: "Cómo dejar de apagar incendios en tu negocio y tener tiempo para mejorarlo",
      description: "Por qué los mismos problemas vuelven todas las semanas, cómo enterarte antes de que algo se rompa y para qué le sirve un tablero de gestión al dueño de una pyme.",
      summary: "Los incendios se repiten porque te enterás de los problemas cuando ya explotaron. Para salir de ahí necesitás ver antes lo que se está por romper: qué pedido viene atrasado, qué tarea quedó sin hacer, qué número se movió. Un tablero con esos datos te da tiempo para actuar.",
      category: "Datos",
      coverAlt: "Centro de operaciones de Taxi Control con las entradas, las jornadas, los kilómetros y la recaudación diaria",
      sections: [
        {
          title: "¿Por qué los mismos problemas vuelven todas las semanas?",
          paragraphs: [
            "Porque se arregla el síntoma y no la causa. Se atrasó una entrega, la sacás como sea, y la semana siguiente se atrasa otra por el mismo motivo. Sin un registro de qué pasó, cada problema parece nuevo.",
          ],
        },
        {
          title: "¿Cómo enterarte antes de que algo se rompa?",
          paragraphs: [
            "Mirando todos los días unos pocos datos que avisan: los pedidos que vencen esta semana, las tareas sin responsable, los ingresos que bajaron respecto a la semana anterior.",
            "Si esos datos están en un solo lugar, los revisás en dos minutos, en vez de enterarte por un cliente enojado.",
          ],
        },
        {
          title: "¿Qué es un tablero de gestión y para qué le sirve a un dueño?",
          paragraphs: [
            "Es una pantalla que junta los números importantes del negocio y se actualiza sola. No hace falta armarlo a fin de mes ni esperar al contador.",
            "En Pearl Connexions, el tablero de calidad muestra qué acciones de cada auditoría siguen abiertas y quién las sigue. Así el equipo sabe por dónde empezar.",
          ],
        },
        {
          title: "¿Cómo usar el tiempo que liberás?",
          paragraphs: [
            "Usalo en lo que el tablero te muestra que se repite. Si siempre se atrasan los mismos pedidos o siempre quedan abiertas las mismas tareas, ahí está la mejora que vale la pena.",
            "Primero dejás de correr. Después arreglás la causa.",
          ],
        },
      ],
      caseTitle: "Así lo resolvió Taxi Control",
      caseText: "En Taxi Control, cada cierre de turno alimenta el mismo tablero de la flota. El responsable elige un período, ve cómo cambió la recaudación y vuelve al turno que necesita revisar, sin juntar planillas a mano.",
      caseLink: "Ver el caso de Taxi Control",
      serviceLink: "Cómo trabajo los datos y tableros de gestión",
      steps: [
        "Anotá los incendios de las últimas dos semanas y qué los causó.",
        "Para cada uno, escribí qué dato te hubiera avisado antes.",
        "Elegí tres o cuatro de esos datos y fijate dónde están hoy.",
        "Juntalos en un solo lugar y miralos todos los días a la misma hora.",
      ],
    },
    en: {
      title: "All I do is put out fires and I never have time to improve anything",
      seoTitle: "How to stop putting out fires in your business and find time to improve it",
      description: "Why the same problems come back every week, how to find out before something breaks and what a management dashboard does for a small business owner.",
      summary: "Fires keep coming back because you find out about problems once they’ve already blown up. To get out of that loop you need to see what’s about to break: which order is running late, which task was left undone, which number moved. A dashboard with that data gives you time to act.",
      category: "Data",
      coverAlt: "Taxi Control operations centre with takings, shifts, distance and daily revenue",
      sections: [
        {
          title: "Why do the same problems come back every week?",
          paragraphs: [
            "Because you fix the symptom, not the cause. A delivery runs late, you get it out somehow, and the next week another one is late for the same reason. Without a record of what happened, every problem looks new.",
          ],
        },
        {
          title: "How do you find out before something breaks?",
          paragraphs: [
            "By checking a few warning signs every day: orders due this week, tasks with nobody assigned, income that dropped compared with last week.",
            "If that data lives in one place, you can check it in two minutes instead of hearing about it from an angry customer.",
          ],
        },
        {
          title: "What is a management dashboard and what does it do for an owner?",
          paragraphs: [
            "It’s a screen that brings your business’s key numbers together and updates itself. You don’t have to build it at the end of the month or wait for your accountant.",
            "At Pearl Connexions, the quality dashboard shows which actions from each audit are still open and who’s following them up, so the team knows where to start.",
          ],
        },
        {
          title: "How should you use the time you get back?",
          paragraphs: [
            "Spend it on whatever the dashboard shows keeps repeating. If the same orders are always late or the same tasks are always left open, that’s the improvement worth making.",
            "First you stop running. Then you fix the cause.",
          ],
        },
      ],
      caseTitle: "How Taxi Control solved it",
      caseText: "At Taxi Control, every end-of-shift record feeds the same fleet dashboard. The manager picks a period, sees how takings changed and goes back to the shift that needs a closer look, without gathering spreadsheets by hand.",
      caseLink: "See the Taxi Control case",
      serviceLink: "How I build data and management dashboards",
      steps: [
        "Write down the fires of the last two weeks and what caused them.",
        "For each one, note which piece of data would have warned you earlier.",
        "Pick three or four of those and check where they live today.",
        "Bring them into one place and look at them every day at the same time.",
      ],
    },
  },
];

export const blogPost = (id: string) => blogPosts.find(post => post.id === id);

/** Ancla de un subtítulo: "¿Qué tareas…?" → "que-tareas…". */
export function anchor(title: string) {
  return title.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60).replace(/-$/, "");
}
