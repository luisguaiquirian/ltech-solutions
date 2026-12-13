// Enlaces a las paginas estaticas del sitio, por idioma.
export const SERVICE_LINKS = {
  pt: {
    reparacao: '/reparacao-computadores-porto/',
    formatacao: '/reparacao-computadores-porto/',
    limpeza: '/reparacao-computadores-porto/',
    redes: '/wifi-mesh-porto/',
    web: '/websites-porto/',
    automatizacao: '/automacoes-n8n/',
    empresas: '#precos',
  },
  en: {
    reparacao: '/en/computer-repair-porto/',
    formatacao: '/en/computer-repair-porto/',
    limpeza: '/en/computer-repair-porto/',
    redes: '/en/wifi-mesh-porto/',
    web: '/en/website-design-porto/',
    automatizacao: '/en/n8n-automations/',
    empresas: '#precos',
  },
  es: {
    reparacao: '/es/reparacion-computadores-oporto/',
    formatacao: '/es/reparacion-computadores-oporto/',
    limpeza: '/es/reparacion-computadores-oporto/',
    redes: '/es/wifi-mesh-oporto/',
    web: '/es/diseno-web-oporto/',
    automatizacao: '/es/automatizaciones-n8n/',
    empresas: '#precos',
  },
}

// Servicios nuevos (pendientes de aprobacion final de precios por Luis).
export const NEW_SERVICE_LINKS = {
  pt: [
    { name: "Upgrade SSD e RAM", href: "/upgrade-ssd-ram-porto/" },
    { name: "Remoção de vírus e malware", href: "/remocao-virus-malware-porto/" },
    { name: "Recuperação de dados", href: "/recuperacao-dados-porto/" },
    { name: "Migração para PC novo", href: "/migracao-pc-novo-porto/" },
    { name: "Email, backups e nuvem", href: "/email-backups-nuvem-porto/" },
    { name: "Impressoras e scanners", href: "/impressoras-scanners-porto/" },
    { name: "Suporte remoto", href: "/suporte-remoto-porto/" },
    { name: "Câmaras Wi-Fi para casa", href: "/cameras-wifi-casa-porto/" },
    { name: "Ponto de venda POS/TPV", href: "/ponto-venda-pos-porto/" },
    { name: "Google Workspace / Microsoft 365", href: "/google-workspace-microsoft-365-porto/" },
    { name: "Presença local para negócios", href: "/presenca-local-negocios-porto/" },
    { name: "Automações para negócios", href: "/automacoes-negocios-porto/" },
  ],
  en: [
    { name: "SSD & RAM upgrade", href: "/en/ssd-ram-upgrade-porto/" },
    { name: "Virus & malware removal", href: "/en/virus-malware-removal-porto/" },
    { name: "Data recovery", href: "/en/data-recovery-porto/" },
    { name: "New PC migration", href: "/en/new-pc-migration-porto/" },
    { name: "Email, backup & cloud", href: "/en/email-backup-cloud-porto/" },
    { name: "Printers & scanners", href: "/en/printer-scanner-support-porto/" },
    { name: "Remote support", href: "/en/remote-support-porto/" },
    { name: "Home Wi-Fi cameras", href: "/en/home-wifi-cameras-porto/" },
    { name: "POS system setup", href: "/en/pos-system-setup-porto/" },
    { name: "Google Workspace / Microsoft 365", href: "/en/google-workspace-microsoft-365-porto/" },
    { name: "Local business presence", href: "/en/local-business-presence-porto/" },
    { name: "Business automations", href: "/en/business-automations-porto/" },
  ],
  es: [
    { name: "Actualización SSD y RAM", href: "/es/actualizacion-ssd-ram-oporto/" },
    { name: "Eliminación de virus y malware", href: "/es/eliminacion-virus-malware-oporto/" },
    { name: "Recuperación de datos", href: "/es/recuperacion-datos-oporto/" },
    { name: "Migración a PC nuevo", href: "/es/migracion-pc-nuevo-oporto/" },
    { name: "Correo, copias y nube", href: "/es/correo-copias-seguridad-nube-oporto/" },
    { name: "Impresoras y escáneres", href: "/es/impresoras-escaneres-oporto/" },
    { name: "Soporte remoto", href: "/es/soporte-remoto-oporto/" },
    { name: "Cámaras Wi-Fi para casa", href: "/es/camaras-wifi-casa-oporto/" },
    { name: "Punto de venta / TPV", href: "/es/punto-venta-tpv-oporto/" },
    { name: "Google Workspace / Microsoft 365", href: "/es/google-workspace-microsoft-365-oporto/" },
    { name: "Presencia local para negocios", href: "/es/presencia-local-negocios-oporto/" },
    { name: "Automatizaciones para negocios", href: "/es/automatizaciones-negocios-oporto/" },
  ],
}

export const ZONES = {
  pt: [
    { name: 'Porto', href: '/reparacao-computadores-porto/' },
    { name: 'Vila Nova de Gaia', href: '/reparacao-computadores-gaia/' },
    { name: 'Matosinhos', href: '/reparacao-computadores-matosinhos/' },
    { name: 'Maia', href: '/reparacao-computadores-maia/' },
    { name: 'Gondomar', href: '/reparacao-computadores-gondomar/' },
  ],
  en: [
    { name: 'Porto', href: '/en/computer-repair-porto/' },
    { name: 'Vila Nova de Gaia', href: '/en/computer-repair-gaia/' },
    { name: 'Matosinhos', href: '/en/computer-repair-matosinhos/' },
    { name: 'Maia', href: '/en/computer-repair-maia/' },
    { name: 'Gondomar', href: '/en/computer-repair-gondomar/' },
  ],
  es: [
    { name: 'Oporto', href: '/es/reparacion-computadores-oporto/' },
    { name: 'Vila Nova de Gaia', href: '/es/reparacion-computadores-gaia/' },
    { name: 'Matosinhos', href: '/es/reparacion-computadores-matosinhos/' },
    { name: 'Maia', href: '/es/reparacion-computadores-maia/' },
    { name: 'Gondomar', href: '/es/reparacion-computadores-gondomar/' },
  ],
}

export const ARTICLES = {
  pt: [
    { title: 'O PC não liga? Faz isto antes de entrar em pânico', href: '/recursos/pc-nao-liga-o-que-fazer/' },
    { title: 'Portátil faz barulho de avião? Causas e solução', href: '/recursos/portatil-barulho-aviao/' },
    { title: 'Wi-Fi não chega ao quarto? Mesh ou repetidor?', href: '/recursos/wifi-nao-chega-mesh-ou-repetidor/' },
    { title: 'Quanto custa arranjar um PC no Porto? Preços claros', href: '/recursos/quanto-custa-arranjar-pc-porto/' },
  ],
  en: [
    { title: "Computer Won't Turn On? Do This Before You Panic", href: '/en/resources/computer-wont-turn-on/' },
    { title: 'Laptop Sounds Like a Jet Engine? Causes and Fixes', href: '/en/resources/laptop-fan-noise/' },
    { title: 'Wi-Fi Not Reaching the Bedroom? Mesh or Repeater?', href: '/en/resources/wifi-not-reaching-room-mesh-vs-repeater/' },
    { title: 'How Much Does Computer Repair Cost in Porto? Clear Prices', href: '/en/resources/computer-repair-cost-porto/' },
  ],
  es: [
    { title: '¿El computador no enciende? Haz esto antes de entrar en pánico', href: '/es/recursos/computador-no-enciende/' },
    { title: '¿Tu portátil hace ruido de avión? Causas y solución', href: '/es/recursos/portatil-hace-ruido/' },
    { title: '¿El Wi-Fi no llega a la habitación? ¿Mesh o repetidor?', href: '/es/recursos/wifi-no-llega-mesh-o-repetidor/' },
    { title: '¿Cuánto cuesta reparar un computador en Oporto? Precios claros', href: '/es/recursos/cuanto-cuesta-reparar-computador-oporto/' },
  ],
}

// Etiquetas de conexion que no existian en la home actual.
export const EXTRA = {
  pt: {
    zonas: 'ZONAS',
    zonasTitle: 'Zonas de atendimento',
    seePage: 'Ver página do serviço',
    diagnosis: 'Diagnóstico gratuito ao avançar com a reparação (15 € se não avançar)',
    lojas: 'Lojas online desde 600 €',
    articlesTitle: 'Artigos úteis',
    horario: 'Seg–Sex 9h–19h',
    pagamento: 'Pagamento: MB WAY e dinheiro',
    footerServices: 'Serviços',
    footerZones: 'Zonas',
    footerResources: 'Recursos',
    footerContact: 'Contacto',
  },
  en: {
    zonas: 'AREAS',
    zonasTitle: 'Service areas',
    seePage: 'View service page',
    diagnosis: 'Free diagnosis when you go ahead with the repair (€15 if you don’t)',
    lojas: 'Online stores from €600',
    articlesTitle: 'Useful articles',
    horario: 'Mon–Fri 9am–7pm',
    pagamento: 'Payment: MB WAY and cash',
    footerServices: 'Services',
    footerZones: 'Areas',
    footerResources: 'Resources',
    footerContact: 'Contact',
  },
  es: {
    zonas: 'ZONAS',
    zonasTitle: 'Zonas de atención',
    seePage: 'Ver página del servicio',
    diagnosis: 'Diagnóstico gratuito al avanzar con la reparación (15 € si no avanzas)',
    lojas: 'Tiendas online desde 600 €',
    articlesTitle: 'Artículos útiles',
    horario: 'Lun–Vie 9h–19h',
    pagamento: 'Pago: MB WAY y efectivo',
    footerServices: 'Servicios',
    footerZones: 'Zonas',
    footerResources: 'Recursos',
    footerContact: 'Contacto',
  },
}

export const WHATSAPP = 'https://wa.me/351936177018'
export const EMAIL = 'contacto@ltech-solutions.pt'
export const MANUAL_PDF = '/docs/LTech_Solutions_Libro_Reparacion_Mantenimiento_PCs.pdf'
export const MANUAL_COVER = '/img/recursos_manual_cover.webp'
export const FORMSPREE = 'https://formspree.io/f/xoeaagar'
export const RECAPTCHA_KEY = '6LdQpXstAAAAAOaFXL3OIY1VLG2k8tkvpUyQkq8C'
