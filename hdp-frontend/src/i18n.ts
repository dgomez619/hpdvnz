import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
// import { pl } from 'date-fns/locale';

i18n
    .use(LanguageDetector) // Automatically detects user language
    .use(initReactI18next)
    .init({
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false, // React already escapes for us
        },
        resources: {
            // English
            en: {
                translation: {
                    nav: {
                        home: "Home",
                        about: "About Us",
                        properties: "The Collection",
                        services: "Additional Services",
                        book_now: "Reserve Now",
                    },
                    hero: {
                        title: "Comfort you can trust",
                        subtitle: "Easy check-in. Secure homes. Right where you need to be."
                    },
                    search: {
                        location: "Where",
                        placeholder_location: "Select City",
                        dates: "When",
                        check_in: "Check-in",
                        check_out: "Check-out",
                        guests: "Guests",
                        guest: "Guest",
                        guests_plural: "Guests",
                        how_many: "How many?",
                        button: "Search",
                        done: "Apply",
                        complete_fields: "Select a city and both dates.",
                        invalid_date_range: "Check-out must be after check-in.",
                        placeholder_all_locations: "All Locations"
                    },
                    whatsapp: {
                        open: "Chat on WhatsApp",
                        close: "Close",
                        title: "Chat with us on WhatsApp",
                        subtitle: "Tell us where and when you want to stay.",
                        send: "Send via WhatsApp",
                        message_intro: "Hello! I'd like to check availability for a stay.",
                        message_label: "Message (optional)",
                        message_placeholder: "Anything else we should know?",
                        message_property: "Property I'm viewing"
                    },
                    properties: {
                        title: "The Collection",
                        subtitle: "Fully equipped accommodation for a pleasant and safe stay.",
                        view_all: "Explore the Collection",
                        load_more: "Load More",
                        beds: "bd",
                        baths: "ba",
                        night: "night",
                        night_plural: "nights",
                        managed: "Managed by Lumina",
                        price_on_request: "Price on request"
                    },
                    guarantee: {
                        title: "The Hospedaje por Dias Standard",
                        description: "Unlike massive platforms, we personally manage every property in our collection. We guarantee professional cleaning, 24/7 concierge support, and the highest standards of comfort for every guest.",
                        tagline: "Authentic Hospitality"
                    },
                    detail: {
                        about_space: "About this space",
                        reserve_button: "Check Availability",
                        available_dates: "Select dates",
                        no_charge_yet: "You won't be charged yet",
                        amenities: "What this place offers",
                        show_all_photos: "Show all photos",
                        share: "Share",
                        share_success: "Link copied",
                        share_error: "Unable to share right now",
                        save: "Save",
                        back_to_previous: "Previous Page"
                    },
                    booking: {
                        check_in: "Check-in",
                        check_out: "Check-out",
                        guests: "Guests",
                        guest: "Guest",
                        guests_plural: "Guests",
                        max_guests_hint: "Max {{count}} guest",
                        max_guests_hint_plural: "Max {{count}} guests",
                        night: "night",
                        nights_plural: "nights",
                        total: "Total",
                        reserve: "Check Availability",
                        no_charge: "You won't be charged yet",
                        cleaning_fee: "Cleaning fee",
                        service_fee: "Service fee",
                        taxes: "Taxes",
                        request_title: "Booking Request",
                        request_sent: "Request sent!",
                        redirect_whatsapp: "We are redirecting you to WhatsApp to finalize details...",
                        summary_title: "Booking summary",
                        summary_check_in: "Check-in",
                        summary_check_out: "Check-out",
                        summary_guests: "Guests",
                        full_name: "Full name",
                        full_name_placeholder: "Ex: Dan Smith",
                        email_label: "Email address",
                        email_placeholder: "email@example.com",
                        whatsapp_label: "WhatsApp number (optional)",
                        whatsapp_placeholder: "+1 555 123 4567",
                        processing: "Processing...",
                        appears_available: "These dates appear available. Submit an inquiry to receive confirmation.",
                        may_be_unavailable: "These dates may be unavailable based on the current calendar. You can still submit an inquiry.",
                        availability_error: "We could not check the calendar. You can still submit an inquiry.",
                        guests_exceed_capacity: "This property allows a maximum of {{count}} guests",
                        send_inquiry: "Send inquiry",
                        confirm_and_contact: "Confirm and contact",
                        whatsapp_intro: "Hello! I'm interested in booking {{title}}.",
                        whatsapp_details: "Details:",
                        summary_price_per_night: "Price per night",
                        price_on_request_title: "Price on request",
                        price_on_request_hint: "Choose your dates and contact us. We'll confirm the current rate for your stay.",
                        price_to_confirm: "To be confirmed",
                        ask_price_whatsapp: "Ask price on WhatsApp",
                        request_quote: "Request a quote",
                        whatsapp_price_message: "Hello! I'd like to know the price of {{title}}.",
                        whatsapp_price_message_dates: "Hello! I'd like to know the price of {{title}} from {{start}} to {{end}} for {{guests}} guest(s).",
                        summary_fees: "Cleaning & service fees",
                        summary_nights: "Nights",
                        summary_total: "Total",
                        verification_required: "Please complete the verification challenge before submitting.",
                        submit_error: "We couldn't process your request. Please try again."
                    },
                    amenities: {
                        title: "What this place offers",
                        wifi: "High-speed Wi-Fi",
                        ac: "Air conditioning",
                        kitchen: "Fully equipped kitchen",
                        parking: "Free parking on premises",
                        pool: "Private pool",
                        tv: "Smart TV",
                        workspace: "Dedicated workspace"
                    },
                    catalog: {
                        title: "Current Availability",
                        subtitle: "Find properties available today.",
                        filter_location: "Filter by Location",
                        filter_type: "Filter by Type",
                        all_types: "All types",
                        results_found: "Properties found",
                        no_results: "No properties found"
                    },
                    services: {
                        page_title: "Your comfort, tailored.",
                        page_subtitle: "From transfers to local experiences: we're here to help you enjoy Venezuela to the fullest, with a personal and approachable touch.",
                        cat_logistics: "Logistics",
                        cat_experience: "Exploration",
                        cat_leisure: "Leisure",
                        transport_title: "Airport Transfers",
                        transport_desc: "Private, secure, and professional pick-ups and drop-offs in premium vehicles.",
                        tours_title: "City Gastronomy & Culture",
                        tours_desc: "Bespoke tours of the city's hidden gems, fine dining, and historical attractions.",
                        beaches_title: "Coastal Escapes",
                        beaches_desc: "Private day trips to Venezuela's most pristine beaches and crystal-clear keys.",
                        inquire_now: "Inquire for Details",
                        currently_unavailable: "Currently unavailable",
                    },
                    about: {
                        subtitle: "Our Philosophy",
                        title_main: "Redefining the art of",
                        title_italic: "Venezuelan hospitality.",
                        vision_title: "Who We Are",
                        vision_title2: "Our Journey",
                        vision_quote: "Hospedaje por Dias was born from a real need: to respond to the growing flow of travelers entering and leaving Venezuela. Whether for vacations, medical treatment, work, or family visits, we have seen how traveling to our country requires more than just a simple room.",
                        vision_quote2: "We have worked in this sector since before the rise of major digital platforms. While we are grateful today for the opportunity to expand our services through them and the connections they provide, our operation has always remained independent and solid.",
                        vision_desc: "What began as a family initiative has evolved through partnerships with other entrepreneurs in the sector. Today, we have established strategic relationships that allow us to expand our lodging portfolio while always preserving our family essence.",
                        vision_desc2: "We understand the unique circumstances that arise day by day in the region. That is why our goal is not only to offer a place to sleep, but to provide a warm and human experience. We want you to navigate your journey with safety and peace of mind, knowing we are attentive to every detail so your stay is comfortable and pleasant.",
                        value_1_title: "Exclusivity",
                        value_1_desc: "We only manage a limited collection of properties to ensure each receives our full attention.",
                        
                        value_2_title: "Trust",
                        value_2_desc: "Verified properties, professional cleaning, and 24/7 support for every single guest.",
                        value_3_title: "Local Heritage",
                        value_3_desc: "Deeply rooted in Venezuela, we showcase the best of our culture through sophisticated living.",
                        footer_text: "Welcome to your home away from home."
                    },
                    welcome: {
                        eyebrow: "Hospedaje por Dias",
                        title: "Welcome to our collection",
                        description: "Explore our personally managed property catalog with no account creation or payment required.",
                        service_message: "We handle every listing directly to provide attentive service and a stay you can trust.",
                        reassurance: "Browse freely and contact us directly from any property.",
                        action: "Explore properties",
                        close: "Close welcome message"
                    },
                    common: {
                        loading_collection: "Loading collection..."
                    }
            }},
            es: {
                // Spanish
                translation: {
                    nav: {
                        home: "Inicio",
                        about: "Sobre Nosotros",
                        properties: "La Colección",
                        services: "Servicios Adicionales",
                        book_now: "Reservar Ahora",
                    },
                    hero: {
                        title: "Comodidad en la que puedes confiar",
                        subtitle: "Check-in fácil. Casas seguras. En el lugar ideal."
                    },
                    search: {
                        location: "Dónde",
                        placeholder_location: "Elegir Ciudad",
                        dates: "Cuándo",
                        check_in: "Llegada",
                        check_out: "Salida",
                        guests: "Huéspedes",
                        guest: "Huésped",
                        guests_plural: "Huéspedes",
                        how_many: "¿Cuántos?",
                        button: "Buscar",
                        done: "Aplicar",
                        complete_fields: "Selecciona una ciudad y ambas fechas.",
                        invalid_date_range: "La salida debe ser posterior a la llegada.",
                        placeholder_all_locations: "Todas las Ubicaciones"
                    },
                    whatsapp: {
                        open: "Chatear por WhatsApp",
                        close: "Cerrar",
                        title: "Escríbenos por WhatsApp",
                        subtitle: "Cuéntanos dónde y cuándo quieres hospedarte.",
                        send: "Enviar por WhatsApp",
                        message_intro: "¡Hola! Me gustaría consultar disponibilidad para una estadía.",
                        message_label: "Mensaje (opcional)",
                        message_placeholder: "¿Algo más que debamos saber?",
                        message_property: "Propiedad que estoy viendo"
                    },
                    properties: {
                        title: "La Colección",
                        subtitle: "Alojamiento totalmente equipado para una estancia agradable y segura.",
                        view_all: "Explorar la Colección",
                        load_more: "Ver Más",
                        beds: "hab",
                        baths: "baños",
                        night: "noche",
                        night_plural: "noches",
                        managed: "Gestionado por Lumina",
                        price_on_request: "Consultar precio"
                    },
                    guarantee: {
                        title: "El Estándar de Hospedaje por Dias",
                        description: "A diferencia de las grandes plataformas, gestionamos personalmente cada propiedad de nuestra colección. Garantizamos limpieza profesional, soporte de conserjería 24/7 y los más altos estándares de confort para cada huésped.",
                        tagline: "Hospitalidad Auténtica"
                    },
                    detail: {
                        about_space: "Sobre este espacio",
                        reserve_button: "Consultar Disponibilidad",
                        available_dates: "Seleccionar fechas",
                        no_charge_yet: "No se te cobrará nada aún",
                        amenities: "Lo que ofrece este lugar",
                        show_all_photos: "Mostrar todas las fotos",
                        share: "Compartir",
                        share_success: "Enlace copiado",
                        share_error: "No se pudo compartir en este momento",
                        save: "Guardar",
                        back_to_previous: "Volver"
                    },
                    booking: {
                        check_in: "Llegada",
                        check_out: "Salida",
                        guests: "Huéspedes",
                        guest: "Huésped",
                        guests_plural: "Huéspedes",
                        max_guests_hint: "Máx. {{count}} huésped",
                        max_guests_hint_plural: "Máx. {{count}} huéspedes",
                        night: "noche",
                        nights_plural: "noches",
                        total: "Total",
                        reserve: "Consultar disponibilidad",
                        no_charge: "No se te cobrará nada aún",
                        cleaning_fee: "Gastos de limpieza",
                        service_fee: "Comisión por servicio",
                        taxes: "Impuestos",
                        request_title: "Solicitud de reserva",
                        request_sent: "¡Solicitud enviada!",
                        redirect_whatsapp: "Te estamos redirigiendo a WhatsApp para finalizar los detalles...",
                        summary_title: "Resumen de reserva",
                        summary_check_in: "Llegada",
                        summary_check_out: "Salida",
                        summary_guests: "Huéspedes",
                        full_name: "Nombre completo",
                        full_name_placeholder: "Ej: Dan Smith",
                        email_label: "Correo electrónico",
                        email_placeholder: "email@ejemplo.com",
                        whatsapp_label: "Número de WhatsApp (opcional)",
                        whatsapp_placeholder: "+58 412 123 4567",
                        processing: "Procesando...",
                        appears_available: "Estas fechas parecen estar disponibles. Envía una solicitud para recibir confirmación.",
                        may_be_unavailable: "Estas fechas podrían no estar disponibles según el calendario actual. Aún puedes enviar una solicitud.",
                        availability_error: "No pudimos consultar el calendario. Aún puedes enviar una solicitud.",
                        guests_exceed_capacity: "Esta propiedad permite un máximo de {{count}} huéspedes",
                        send_inquiry: "Enviar solicitud",
                        confirm_and_contact: "Confirmar y contactar",
                        whatsapp_intro: "¡Hola! Me interesa reservar {{title}}.",
                        whatsapp_details: "Detalles:",
                        summary_price_per_night: "Precio por noche",
                        price_on_request_title: "Precio bajo consulta",
                        price_on_request_hint: "Elige tus fechas y contáctanos. Te confirmaremos la tarifa actual para tu estadía.",
                        price_to_confirm: "Por confirmar",
                        ask_price_whatsapp: "Consultar precio por WhatsApp",
                        request_quote: "Solicitar cotización",
                        whatsapp_price_message: "¡Hola! Quisiera conocer el precio de {{title}}.",
                        whatsapp_price_message_dates: "¡Hola! Quisiera conocer el precio de {{title}} del {{start}} al {{end}} para {{guests}} huésped(es).",
                        summary_fees: "Gastos de limpieza y servicio",
                        summary_nights: "Noches",
                        summary_total: "Total",
                        verification_required: "Completa la verificación antes de enviar la solicitud.",
                        submit_error: "No pudimos procesar tu solicitud. Inténtalo de nuevo."
                    },
                    amenities: {
                        title: "Lo que este lugar ofrece",
                        wifi: "Wi-Fi de alta velocidad",
                        ac: "Aire acondicionado",
                        kitchen: "Cocina totalmente equipada",
                        parking: "Estacionamiento gratuito",
                        pool: "Piscina privada",
                        tv: "Smart TV",
                        workspace: "Zona de trabajo dedicada"
                    },
                    catalog: {
                        title: "Disponibilidad actual",
                        subtitle: "Encuentra las propiedades disponibles hoy.",
                        filter_location: "Filtrar por Ubicación",
                        filter_type: "Filtrar por Tipo",
                        all_types: "Todos los tipos",
                        results_found: "Propiedades encontradas",
                        no_results: "No se encontraron propiedades"
                    },
                    services: {
                        page_title: "Tu comodidad, a la medida.",
                        page_subtitle: "Desde traslados hasta experiencias locales: estamos disponibles para ayudarles a disfrutar Venezuela al máximo, con un trato cercano y accesible.",
                        cat_logistics: "Logística",
                        cat_experience: "Exploración",
                        cat_leisure: "Ocio",
                        transport_title: "Traslados al Aeropuerto",
                        transport_desc: "Recogidas y traslados privados, seguros y profesionales en vehículos de alta gama.",
                        tours_title: "Cultura y Gastronomía",
                        tours_desc: "Recorridos personalizados por las joyas ocultas de la ciudad, alta cocina y atracciones históricas.",
                        beaches_title: "Escapadas Costeras",
                        beaches_desc: "Excursiones de un día a las playas más prístinas y cayos de aguas cristalinas de Venezuela.",
                        inquire_now: "Solicitar Información",
                        currently_unavailable: "Actualmente no disponible"
                    },
                    about: {
                        subtitle: "Nuestra Filosofía",
                        title_main: "Redefiniendo el arte de la",
                        title_italic: "hospitalidad venezolana.",
                        vision_title: "Quines somos",
                        vision_title2: "Nuestra Trayectoria",
                        vision_quote: "Hospedaje por Dias nació de una necesidad real: responder al creciente movimiento de viajeros que entran y salen de Venezuela. Ya sea por vacaciones, tratamientos médicos, trabajo o visitas familiares, hemos visto cómo la dinámica de los viajes a nuestro país requiere algo más que una simple habitación.",
                         vision_quote2: " Llevamos trabajando en este sector antes de la llegada de las grandes plataformas digitales. Aunque hoy agradecemos poder expandir nuestros servicios a través de ellas y las conexiones que ofrecen, nuestra operación siempre ha sido independiente y sólida.",
                        vision_desc: "Lo que comenzó como una iniciativa familiar ha evolucionado gracias a la asociación con otros emprendedores del sector. Hoy, hemos establecido relaciones estratégicas que nos permiten ampliar nuestro catálogo de hospedajes, manteniendo siempre intacta nuestra esencia familiar.",
                        vision_desc2: "Entendemos las circunstancias únicas que se presentan día a día en la región. Por eso, nuestro objetivo no es solo ofrecer un lugar donde dormir, sino brindar una experiencia cercana y humana. Queremos que navegues tu viaje con seguridad y tranquilidad, sabiendo que estamos atentos a cada detalle para que tu estadía sea cómoda y confortable",
                        value_1_title: "Exclusividad",
                        value_1_desc: "Solo gestionamos una colección limitada de propiedades para asegurar nuestra total atención.",
                        value_2_title: "Confianza",
                        value_2_desc: "Propiedades verificadas, limpieza profesional y soporte 24/7 para cada huésped.",
                        value_3_title: "Herencia Local",
                        value_3_desc: "Profundamente arraigados en Venezuela, mostramos lo mejor de nuestra cultura.",
                        footer_text: "Bienvenidos a su hogar lejos de casa."
                    },
                    welcome: {
                        eyebrow: "Hospedaje por Dias",
                        title: "Bienvenido a nuestra colección",
                        description: "Explora nuestro catálogo de propiedades gestionado personalmente, sin necesidad de crear una cuenta ni realizar pagos.",
                        service_message: "Administramos cada propiedad directamente para brindarte una atención cercana y una estancia en la que puedes confiar.",
                        reassurance: "Explora con libertad y contáctanos directamente desde cualquier propiedad.",
                        action: "Explorar propiedades",
                        close: "Cerrar mensaje de bienvenida"
                    },
                    common: {
                        loading_collection: "Cargando colección..." 
                    }
                 
            }
        }
    }});

export default i18n;