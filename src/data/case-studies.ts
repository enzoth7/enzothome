import type { SiteLanguage } from "@/src/lib/site-language";
import { caseReviews } from "./case-reviews";

type Bilingual = Record<SiteLanguage, string>;
const both = (es: string, en: string): Bilingual => ({ es, en });

type CaseImage = { src: string; width: number; height: number; alt: Bilingual };
const photo = (name: string, width: number, height: number, es: string, en: string): CaseImage => ({
  src: `/projects/casos/${name}.webp`, width, height, alt: both(es, en),
});

export type CaseStudy = {
  slug: string;
  client: string;
  banner: Bilingual;
  title: Bilingual;
  searchTitle: Bilingual;
  description: Bilingual;
  intro: Bilingual;
  chapter: Bilingual;
  story: Bilingual;
  cover?: CaseImage;
  supporting?: CaseImage;
  /** Captura de la charla dentro del CRM, a la derecha del capítulo (con `supporting` a la izquierda). */
  teamChat?: { image: CaseImage; note: Bilingual };
  question?: Bilingual;
  answer?: Bilingual;
  /** Cómo vende el asistente: texto a la izquierda y una charla de ejemplo a la derecha. */
  voice?: {
    title: Bilingual;
    text: Bilingual;
    points: Bilingual[];
    contact: string;
    status: Bilingual;
    chat: { from: "client" | "assistant"; text: Bilingual; time: string }[];
  };
  stripsTitle?: Bilingual;
  /** Captura del tablero de lógica (FigJam) que abre la sección de las tiras. */
  logic?: { image: CaseImage; text: Bilingual; label: Bilingual; source: Bilingual; note: Bilingual };
  strips?: { image: CaseImage; note: Bilingual }[];
  review?: { author: string; quote: string; language: SiteLanguage };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "matearte", client: "MateArte", banner: both("Gestión de pedidos y tienda online", "Order management and online shop"),
    title: both("Pedidos, producción y clientes en un solo tablero", "Orders, production and customers on one dashboard"),
    searchTitle: both("Sistema de pedidos y tienda online para MateArte", "Workshop management and online shop for MateArte"),
    description: both("Cómo MateArte pasó del talonario a un sistema de pedidos y producción, sumó una tienda online y conectó sus datos a ChatGPT o Claude.", "How MateArte moved from handwritten orders to workshop management, added an online shop and connected its records to ChatGPT or Claude."),
    intro: both("En el taller de MateArte, un pedido puede tener un grabado, una seña y una fecha de entrega. Reunimos esos detalles en un tablero que acompaña al mate hasta que llega a manos del cliente.", "A MateArte order can have custom engraving, a deposit and a delivery date. We brought those details together so the workshop can follow each mate all the way to its customer."),
    chapter: both("Qué falta para entregar este pedido", "What still needs to happen before delivery?"),
    story: both("Antes, había que volver a los apuntes para reconstruir qué había encargado cada persona. Ahora el taller abre el pedido, ve el diseño elegido y sigue su avance por producción. Después conectamos la tienda para que el cliente pudiera explorar el catálogo y elegir su personalización.", "The team used to go back through written notes to piece together each order. Now they open it, see the chosen design and follow it through production. We then added a storefront where customers can browse the catalog and choose a custom design."),
    cover: photo("matearte-taller", 1360, 670, "Resumen de ventas y actividad del taller de MateArte", "Sales and workshop activity in MateArte’s dashboard"),
    supporting: photo("matearte-talonario", 620, 630, "El talonario donde el taller anotaba los pedidos a mano", "The order pad the workshop used to record orders by hand"),
    question: both("¿Qué pedidos están listos para entregar?", "Which orders are ready to deliver?"),
    answer: both("Conectamos el sistema a ChatGPT o Claude mediante MCP. El taller puede preguntar por los pedidos listos y los que siguen en producción, directamente en la conversación.", "We connected the system to ChatGPT or Claude using MCP. The workshop can ask which orders are ready and which are still in production directly in the conversation."),
    strips: [
      { image: photo("matearte-tienda-inicio", 1440, 6941, "Portada de la tienda con los más vendidos y el personalizador de mates", "Shop homepage with best sellers and the mate customiser"), note: both("Desde la portada, los más vendidos van directo al carrito y cada cliente puede diseñar su mate.", "From the homepage, best sellers go straight to the cart and every customer can design their own mate.") },
      { image: photo("matearte-tienda-catalogo", 1440, 5269, "Catálogo de productos con filtros junto a la grilla", "Product catalog with filters next to the grid"), note: both("En el catálogo, los filtros acortan la búsqueda por categoría, color y precio.", "Catalog filters narrow the selection by category, color and price.") },
    ],
    review: caseReviews.matearte,
  },
  {
    slug: "pearl-connexions", client: "Pearl Connexions", banner: both("Tablero de calidad y sitio web", "Quality dashboard and website"),
    title: both("Un tablero para seguir cada auditoría", "One dashboard to follow every audit"),
    searchTitle: both("Tablero de auditorías para Pearl Connexions", "Quality audit dashboard for Pearl Connexions"),
    description: both("De una planilla por revisión a un tablero de calidad. Pearl Connexions reúne auditorías, sigue las acciones pendientes y consulta sus datos con IA.", "Pearl Connexions moved from individual spreadsheets to a quality dashboard that brings audits, outstanding actions and AI-assisted enquiries together."),
    intro: both("En Pearl Connexions, cada revisión quedaba en una planilla distinta. Hoy el equipo abre el tablero de calidad y ve qué pasó, quién lo sigue y qué queda por resolver.", "At Pearl Connexions, each review lived in a separate spreadsheet. Today the quality team can see what happened, who owns the follow-up and what still needs attention."),
    chapter: both("El trabajo empieza después de la revisión", "The work that follows a review"),
    story: both("Una auditoría puede terminar con varias acciones pendientes. Reunimos las revisiones y sus incidencias en una vista compartida, para que el equipo pueda volver a cada hallazgo y darle seguimiento. En paralelo, hicimos una web donde las familias y los profesionales pueden conocer las casas.", "An audit can leave several actions outstanding. We brought reviews and findings into a shared view where the team can follow each one. We also built a website where families and professionals can explore the homes."),
    cover: photo("pearl-tablero-calidad", 1568, 773, "Tablero de calidad de Pearl Connexions con indicadores y revisiones", "Pearl Connexions quality dashboard showing indicators and reviews"),
    supporting: photo("pearl-planilla-auditoria", 1924, 1137, "La planilla de revisión mensual antes del tablero compartido", "The monthly review spreadsheet used before the shared dashboard"),
    question: both("¿Qué acciones de auditoría vencen primero?", "Which audit actions are due first?"),
    answer: both("Instalamos un conector MCP para consultar el tablero desde ChatGPT o Claude. La IA lee las acciones abiertas y sus vencimientos, así el equipo sabe por dónde empezar.", "We installed an MCP connector so the team can ask ChatGPT or Claude about the dashboard. The assistant reads open actions and due dates to help the team decide where to start."),
    strips: [
      { image: photo("pearl-web-portada", 1280, 5849, "Portada de Pearl Connexions con los tipos de apoyo, las consultas y sus casas", "Pearl Connexions homepage with the types of support, enquiries and homes"), note: both("Desde la portada, una familia puede empezar por el tipo de apoyo que necesita o por el motivo de su consulta.", "From the homepage, families can start with the support they need or with the reason they are getting in touch.") },
      { image: photo("pearl-web-sapphire", 1280, 4026, "Ficha de Sapphire House con galería, servicios, guía de la casa, mapa y otras casas", "Sapphire House page with gallery, services, home handbook, map and other homes"), note: both("La ficha de Sapphire House reúne las fotos, la ubicación y la forma de consultar por esa casa.", "The Sapphire House page brings its photos, location and enquiry details together.") },
    ],
    review: caseReviews.pearl,
  },
  {
    slug: "taxi-control", client: "Taxi Control", banner: both("Control de turnos y recaudación", "Shift and revenue tracking"),
    title: both("Un tablero para ver cuánto recauda cada taxi", "A dashboard to track revenue for each taxi"),
    searchTitle: both("Control de turnos y recaudación para una flota de taxis", "Shift and revenue tracking for a taxi fleet"),
    description: both("En Taxi Control, los cierres de turno alimentan un tablero de la flota. El equipo consulta la recaudación por período, los viajes y los kilómetros.", "Taxi Control brings shift records into one fleet dashboard for comparing revenue by period, checking trips and following distance travelled."),
    intro: both("En Taxi Control, cada cierre de turno alimenta una misma vista. Así se pueden comparar viajes, kilómetros e ingresos de los taxis sin reunir las planillas a mano.", "At Taxi Control each shift feeds a single view. The team can compare trips, distance and takings without gathering spreadsheets by hand."),
    chapter: both("Del cierre de turno a la recaudación del mes", "From the end of a shift to monthly takings"),
    story: both("Un cierre cuenta qué pasó con un taxi ese día. Al reunir los cierres, el responsable de la flota puede elegir un período, ver cómo cambió la recaudación y volver al turno que necesita revisar.", "Each shift record tells the story of one car on one day. Putting those records together lets the fleet manager pick a period, see how takings changed and return to the shift that needs a closer look."),
    cover: photo("taxi-turnos", 1360, 588, "Centro de operaciones con recaudación diaria, kilómetros y actividad por taxi", "Operations dashboard with daily takings, distance and activity per taxi"),
    supporting: photo("taxi-planilla", 960, 546, "Los cierres de turno anotados en una planilla de cálculo", "Shift figures recorded in a spreadsheet"),
  },
  {
    slug: "aserradero", client: "Aserradero", banner: both("Gestión de producción del aserradero", "Sawmill production management"),
    title: both("Un sistema para seguir la madera del pedido a la entrega", "A system to track lumber from order to delivery"),
    searchTitle: both("Sistema de producción y entregas para un aserradero", "Production and delivery system for a sawmill"),
    description: both("Cómo un aserradero conecta pedidos, producción y entregas para saber qué falta cortar, qué se puede cargar y qué consultar desde su IA.", "See how a sawmill connects lumber orders, production and deliveries so the team can tell what to cut, what to load and what to ask its AI assistant."),
    intro: both("En el aserradero, producción y logística trabajan sobre el mismo pedido. El equipo sabe qué falta cortar y qué está listo para cargar.", "At the sawmill, production and logistics work from the same order. The team can see what still needs cutting and what is ready to load."),
    chapter: both("La entrega empieza con el primer corte", "Delivery starts with the first cut"),
    story: both("Al recibir un pedido se registran el producto y la cantidad. Producción actualiza el avance y logística consulta qué está listo para salir. Así, quien coordina el camión puede decidir qué cargar con la misma información que usa el aserradero.", "The product and quantity are recorded when an order arrives. Production updates progress and logistics checks what is ready. The person arranging the truck can plan each load using the same records as the mill."),
    cover: photo("aserradero/inicio", 2880, 1800, "Resumen operativo del aserradero con pedidos, producción y entregas de la semana", "Sawmill operations overview with this week’s orders, production and deliveries"),
    supporting: photo("aserradero/logistica", 2280, 1340, "Salidas de la semana con fecha, producto, cantidad y estado de cada carga", "This week’s dispatches with date, product, quantity and status for each load"),
    question: both("¿Qué pedidos salen esta semana y cuánto falta producir para cada uno?", "Which orders go out this week, and how much is still to be produced for each one?"),
    answer: both("El conector MCP permite preguntarle a ChatGPT o Claude por los pedidos y su avance. La respuesta sale de los registros del aserradero, sin abrir el tablero para revisar pedido por pedido.", "The MCP connector lets the team ask ChatGPT or Claude about orders and progress. The answer comes from the mill’s records without opening each order in the dashboard."),
  },
  {
    slug: "ancap", client: "ANCAP", banner: both("Gestión de contratos y accesos", "Contract and access management"),
    title: both("Una aplicación para controlar los accesos", "One application to manage contractor access"),
    searchTitle: both("Aplicación de contratos y accesos para ANCAP", "Contract and access management app for ANCAP"),
    description: both("Una aplicación de control de acceso para ANCAP que reúne empresas contratistas, contratos, personas y vehículos y permite consultar sus vínculos.", "An access management app for ANCAP that connects contractors, contracts, people and vehicles so the team can look up their relationships."),
    intro: both("En ANCAP, el equipo busca una contratista y abre su ficha para consultar los contratos, las personas y los vehículos vinculados.", "At ANCAP, the team can look up a contractor and open a record that brings together the related contracts, people and vehicles."),
    chapter: both("Empezar por la empresa", "Start with the contractor"),
    story: both("Cuando hay que consultar quién está vinculado a una contratista, el punto de partida es su nombre. Construimos una aplicación que enlaza la ficha de empresa con sus registros de acceso y permite recorrerlos desde una misma pantalla.", "When someone needs to check who is linked to a contractor, they can start with the company name. We built an application that connects its profile to the relevant access records in a single view."),
    cover: photo("ancap-empresas", 2545, 1109, "Gestión de contratos con la búsqueda de empresas contratistas, su RUT y su habilitación", "Contract management with the contractor search, each company’s tax ID and its access permit"),
  },
  {
    slug: "crm-agentes-leads", client: "MateArte", banner: both("Asistente de WhatsApp y CRM", "WhatsApp assistant and CRM"),
    title: both("Un asistente que responde y vende por WhatsApp", "An assistant that answers and sells on WhatsApp"),
    searchTitle: both("Asistente de ventas por WhatsApp y CRM para MateArte", "WhatsApp sales assistant and CRM for MateArte"),
    description: both("El asistente de WhatsApp de MateArte contesta consultas, calcula precios y pasa al equipo lo que necesita una persona. El CRM muestra de qué anuncio viene cada cliente y quién vendió.", "MateArte’s WhatsApp assistant answers enquiries, works out prices and hands the team anything that needs a person. The CRM shows which ad each customer came from and who made the sale."),
    intro: both("Cuando alguien escribe a MateArte por WhatsApp, el asistente le contesta, le muestra modelos, calcula el precio y anota todo en la ficha del cliente. Si la consulta necesita a una persona, se la pasa al equipo.", "When someone messages MateArte on WhatsApp, the assistant replies, shows them models, works out the price and records everything on the customer’s file. If the enquiry needs a person, it passes it to the team."),
    chapter: both("De qué anuncio viene cada venta", "Which ad each sale comes from"),
    story: both("Cada charla queda registrada con su origen: un anuncio de Facebook o de Instagram, o un mensaje directo. Así el taller sabe cuánto le cuesta cada cliente, UYU 18,65 en promedio, y qué ventas cerró el asistente y cuáles el equipo. En lo que va de diciembre, el asistente vendió UYU 29.428 y el equipo UYU 47.816.", "Every conversation is recorded with its source: a Facebook or Instagram ad, or a direct message. The workshop knows what each customer costs, UYU 18.65 on average, and which sales the assistant closed and which the team did. So far in December, the assistant has sold UYU 29,428 and the team UYU 47,816."),
    cover: photo("crm-inicio", 1920, 1013, "Inicio del CRM con los leads del mes, las ventas del asistente y del equipo, y los clientes con más interés", "CRM home with this month’s leads, sales by the assistant and the team, and the most interested customers"),
    supporting: photo("crm-origen", 1440, 900, "Clientes por anuncio, inversión en pauta y costo por cliente", "Customers by ad, ad spend and cost per customer"),
    teamChat: {
      image: photo("crm-chat", 2240, 2000, "Charla de WhatsApp abierta en el CRM: los mensajes del asistente, la respuesta del equipo y la ficha del cliente", "A WhatsApp conversation open in the CRM: the assistant’s messages, the team’s reply and the customer record"),
      note: both("Cuando el asistente le pasa la charla, el equipo la sigue y contesta desde el CRM.", "When the assistant hands over a conversation, the team picks it up and replies from the CRM."),
    },
    question: both("¿Y si el asistente se equivoca con un precio?", "What if the assistant gets a price wrong?"),
    answer: both("El precio no lo inventa la IA: el total lo calcula el código con los precios publicados en la web, y el CRM revisa cada respuesta antes de enviarla. Los descuentos, los mayoristas y los reclamos pasan directo al equipo.", "The AI doesn’t make up prices: the code works out the total from the prices published on the website, and the CRM checks every reply before it goes out. Discounts, wholesale buyers and complaints go straight to the team."),
    voice: {
      title: both("Vende como vos", "It sells the way you do"),
      text: both("Al asistente se le enseña cómo vende el taller: cómo saluda, que trata de usted, cuándo da el precio y cuándo pregunta por el envío. Del otro lado, el cliente siente que le contesta el dueño.", "The assistant learns how the workshop sells: how it greets people, the polite tone, when to give the price and when to ask about delivery. On the other side, customers feel they are talking to the owner."),
      points: [
        both("Saluda según la hora y trata de usted, como en el mostrador.", "Greets by time of day and keeps the polite tone used at the counter."),
        both("Contesta solo lo que le preguntan, sin apurar la venta.", "Answers only what it was asked, without rushing the sale."),
        both("Habla con las palabras del taller: «Impecable», «a las órdenes».", "Uses the workshop’s own phrases, word for word."),
      ],
      contact: "MateArte",
      status: both("en línea", "online"),
      chat: [
        { from: "client", time: "19:41", text: both("Hola! Cuánto sale el torpedo de la foto?", "Hi! How much is the torpedo in the photo?") },
        { from: "assistant", time: "19:42", text: both("Hola Martín! Buenas tardes, cómo está? Este modelo Torpedo le queda en 2.950 pesos. Le gusta?", "Hi Martín! Good afternoon, how are you? This Torpedo comes to 2,950 pesos. Do you like it?") },
        { from: "client", time: "19:44", text: both("Hacen envíos a Salto?", "Do you ship to Salto?") },
        { from: "assistant", time: "19:44", text: both("Sí, a todo Uruguay.", "Yes, anywhere in Uruguay.") },
        { from: "client", time: "19:46", text: both("Buenísimo, me lo llevo. Es para Salto", "Great, I’ll take it. It’s going to Salto") },
        { from: "assistant", time: "19:46", text: both("Impecable, el envío lo hacemos por DAC. Cómo le queda más cómodo pagar? Puede ser por transferencia o depósito, o por Mercado Pago.", "Perfect, we’ll ship it with DAC. How would you prefer to pay? Bank transfer, deposit or Mercado Pago.") },
      ],
    },
    stripsTitle: both("Antes de cada respuesta", "Before every reply"),
    logic: {
      image: photo("crm-logica", 1420, 940, "Tablero de FigJam con los controles que el código hace antes de que conteste la IA: si pide no recibir más mensajes, si quiere hablar con una persona, si vino de un anuncio sin datos", "FigJam board with the checks the code runs before the AI replies: opting out, asking for a person, arriving from an ad with no product"),
      text: both("Cada mensaje pasa por la lógica del negocio antes de llegar a la IA. Si es un reclamo, un pedido de descuento o algo que no entiende, el asistente no inventa: se lo pasa al equipo sin que el cliente lo note.", "Every message goes through the business logic before it reaches the AI. If it’s a complaint, a discount request or something it doesn’t understand, the assistant doesn’t guess: it hands it to the team without the customer noticing."),
      label: both("Antes de que conteste el asistente", "Before the assistant replies"),
      source: both("Tablero de FigJam", "FigJam board"),
      note: both("Son 14 controles en este orden. Si ninguno corta la charla, recién ahí escribe la IA.", "There are 14 checks, in this order. Only if none of them stops the conversation does the AI write a reply."),
    },
    strips: [
      { image: photo("crm-pruebas", 1136, 1459, "Resultados de las pruebas del asistente con charlas reales", "Assistant test results using real conversations"), note: both("Cada cambio se prueba con charlas reales antes de salir: hoy acierta 59 de 62 casos.", "Every change is tested on real conversations before it goes live: today it gets 59 of 62 cases right.") },
      { image: photo("crm-agente", 1136, 1199, "Instrucciones del asistente, herramientas y controles del CRM", "Assistant instructions, tools and CRM controls"), note: both("Las instrucciones del asistente se leen y se editan por partes, sin tocar código.", "The assistant’s instructions can be read and edited section by section, without touching code.") },
    ],
  },
];
