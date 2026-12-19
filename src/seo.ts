export interface RouteSeoData {
  path: string;
  title: string;
  description: string;
  robots: string;
  canonical: string;
  ogType?: 'website' | 'article';
  statusCode: number;
  jsonLd: Record<string, unknown>;
}

const SITE_URL = 'https://tecnica7ldz.edu.ar';
const SCHOOL_NAME = 'E.E.S.T. N°7 "Manuel Sadosky"';
const FULL_SCHOOL_NAME = 'Escuela de Educación Secundaria Técnica N°7 "Manuel Sadosky"';
const OG_IMAGE = `${SITE_URL}/og-cover.jpg`;

const SCHOOL_ENTITY = {
  '@type': ['HighSchool', 'EducationalOrganization'],
  '@id': `${SITE_URL}/#school`,
  name: FULL_SCHOOL_NAME,
  alternateName: [
    'E.E.S.T. N°7 Manuel Sadosky',
    'Técnica 7 de Banfield',
    'Técnica 7 Lomas de Zamora',
  ],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  image: OG_IMAGE,
  description:
    'Escuela secundaria técnica pública y gratuita de la Provincia de Buenos Aires ubicada en Banfield. Ofrece Ciclo Básico Técnico y Ciclo Superior con títulos oficiales en Programación y Multimedios.',
  foundingDate: '1911',
  email: ['tecnica7lomasdezamora@abc.gob.ar', 'eet7lz@yahoo.com.ar'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Manuel Acevedo 1864',
    addressLocality: 'Banfield',
    addressRegion: 'Provincia de Buenos Aires',
    postalCode: 'B1828',
    addressCountry: 'AR',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '07:30',
      closes: '18:00',
    },
  ],
  sameAs: [
    'https://www.instagram.com/tecnica7ldz/',
    'https://www.facebook.com/tecnica7.banfield.3',
    'https://www.youtube.com/@Tecnica7Banfield',
  ],
};

function buildBreadcrumb(items: Array<{ name: string; path: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function normalizePathname(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0] || '/';
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1);
  }
  return clean;
}

const PRIVATE_PREFIXES = ['/admin', '/campus', '/dashboard', '/sistema-de-gestion'];
const PRIVATE_EXACT = new Set(['/login', '/sistema-gestion', '/campus-virtual']);

export function getRouteSeo(rawPath: string): RouteSeoData {
  const pathname = normalizePathname(rawPath);
  const currentYear = new Date().getFullYear();
  const nextYear = currentYear + 1;
  const canonical = pathname === '/' ? `${SITE_URL}/` : `${SITE_URL}${pathname}`;

  const publicRoutes: Record<
    string,
    {
      title: string;
      description: string;
      breadcrumbName?: string;
      extraGraph?: Record<string, unknown>[];
    }
  > = {
    '/': {
      title: `${SCHOOL_NAME} — Escuela Técnica en Banfield | Programación y Multimedios`,
      description:
        'Escuela de Educación Secundaria Técnica N°7 "Manuel Sadosky" de Banfield, Lomas de Zamora. Secundaria técnica pública con tecnicaturas oficiales en Programación y Multimedios, ciclo básico, radio escolar e inscripciones.',
      extraGraph: [
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          url: `${SITE_URL}/`,
          name: SCHOOL_NAME,
          inLanguage: 'es-AR',
          publisher: { '@id': `${SITE_URL}/#school` },
        },
      ],
    },
    '/inscripcion': {
      title: `Inscripciones ${nextYear} | ${SCHOOL_NAME} — Banfield`,
      description: `Requisitos, documentación obligatoria y planilla oficial de la DGCyE para inscribirse al Ciclo Lectivo ${nextYear} en la Técnica N°7 de Banfield (Lomas de Zamora).`,
      breadcrumbName: `Inscripciones ${nextYear}`,
    },
    '/ciclo-basico': {
      title: `Ciclo Básico Técnico (1° a 3° Año) | ${SCHOOL_NAME}`,
      description:
        'Conocé los 3 años del Ciclo Básico Técnico común de la E.E.S.T. N°7 de Banfield: metodología de taller, horarios descargables y articulación hacia Programación y Multimedios.',
      breadcrumbName: 'Ciclo Básico',
    },
    '/programacion': {
      title: `Técnico en Programación (4° a 7° Año) | ${SCHOOL_NAME}`,
      description:
        'Tecnicatura oficial en Programación en Banfield: desarrollo de software, web, bases de datos SQL, React, Python, C#, Arduino, metodología de consultora y prácticas profesionalizantes.',
      breadcrumbName: 'Programación',
      extraGraph: [
        {
          '@type': 'Course',
          name: 'Tecnicatura en Programación',
          description:
            'Formación secundaria técnica de Ciclo Superior (4° a 7° año) orientada al desarrollo de software, sistemas web, bases de datos, hardware y redes.',
          provider: { '@id': `${SITE_URL}/#school` },
          educationalCredentialAwarded: 'Técnico en Programación (Título Oficial DGCyE PBA)',
          inLanguage: 'es-AR',
        },
      ],
    },
    '/multimedios': {
      title: `Técnico en Multimedios (4° a 7° Año) | ${SCHOOL_NAME}`,
      description:
        'Tecnicatura oficial en Multimedios en Banfield: realización audiovisual, diseño gráfico, fotografía, sonido, animación, radio escolar y producción para medios digitales.',
      breadcrumbName: 'Multimedios',
      extraGraph: [
        {
          '@type': 'Course',
          name: 'Tecnicatura en Multimedios',
          description:
            'Formación secundaria técnica de Ciclo Superior (4° a 7° año) orientada a la producción audiovisual, diseño gráfico, sonido, radio escolar y medios digitales.',
          provider: { '@id': `${SITE_URL}/#school` },
          educationalCredentialAwarded: 'Técnico en Multimedios (Título Oficial DGCyE PBA)',
          inLanguage: 'es-AR',
        },
      ],
    },
    '/historia': {
      title: `Historia Institucional desde 1911 | ${SCHOOL_NAME}`,
      description:
        'Más de un siglo formando técnicos en Banfield y Lomas de Zamora. Conocé la historia de la Técnica N°7 y el legado del científico argentino Dr. Manuel Sadosky.',
      breadcrumbName: 'Historia',
    },
    '/radio': {
      title: `Radio Escolar de Multimedios | ${SCHOOL_NAME}`,
      description:
        'Proyecto de Radio Escolar producido por estudiantes de Multimedios de la Técnica N°7 de Banfield. Canal oficial de YouTube y archivo de radios históricas de 7° año.',
      breadcrumbName: 'Radio Escolar',
    },
    '/centro-estudiantes': {
      title: `Centro de Estudiantes | ${SCHOOL_NAME}`,
      description:
        'Participación estudiantil, gestiones históricas y convocatoria 2026-2027 del Centro de Estudiantes de la E.E.S.T. N°7 "Manuel Sadosky" de Banfield.',
      breadcrumbName: 'Centro de Estudiantes',
    },
    '/noticias': {
      title: `Noticias y Novedades | ${SCHOOL_NAME}`,
      description:
        'Actualidad escolar, muestras técnicas, actos, proyectos de taller y publicaciones oficiales de @tecnica7ldz en Banfield.',
      breadcrumbName: 'Noticias',
    },
    '/calendario-academico': {
      title: `Calendario Escolar ${currentYear} (Portal ABC) | ${SCHOOL_NAME}`,
      description: `Calendario escolar ${currentYear} de la Provincia de Buenos Aires: anexos oficiales del Portal ABC (DGCyE), feriados nacionales, receso invernal y etapas del ciclo lectivo.`,
      breadcrumbName: 'Calendario Escolar',
    },
    '/tour-virtual': {
      title: `Tour Virtual por las Instalaciones | ${SCHOOL_NAME}`,
      description:
        'Recorrido fotográfico por la sede de la Técnica N°7 en Manuel Acevedo 1864, Banfield: frente, patio escolar, Teatro Malvinas, biblioteca, secretaría y espacios educativos.',
      breadcrumbName: 'Tour Virtual',
    },
    '/biblioteca-digital': {
      title: `Biblioteca Digital y Recursos de Estudio | ${SCHOOL_NAME}`,
      description:
        'Catálogo de bibliografía, guías de taller y material educativo para Ciclo Básico, Programación y Multimedios de la Técnica N°7.',
      breadcrumbName: 'Biblioteca Digital',
    },
    '/bolsa-trabajo': {
      title: `Bolsa de Trabajo y Prácticas Profesionalizantes | ${SCHOOL_NAME}`,
      description:
        'Pasantías educativas de 7° año en empresas y organismos de Lomas de Zamora y vinculación laboral para estudiantes y egresados de la Técnica N°7.',
      breadcrumbName: 'Bolsa de Trabajo',
    },
    '/reglamento-interno': {
      title: `Reglamento Interno y Acuerdo de Convivencia (AIC) | ${SCHOOL_NAME}`,
      description:
        'Normas de seguridad e higiene, Acuerdo Institucional de Convivencia (AIC), Consejo Institucional (CIC) y Régimen Académico Res. 1650/24.',
      breadcrumbName: 'Reglamento Interno',
    },
    '/contacto': {
      title: `Contacto, Ubicación y Secretaría | ${SCHOOL_NAME} — Banfield`,
      description:
        'Contactá a la Técnica N°7 de Banfield (Manuel Acevedo 1864, a 4 cuadras de la estación). Correos oficiales, horarios de secretaría, mapa y preguntas frecuentes.',
      breadcrumbName: 'Contacto',
      extraGraph: [
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: '¿Cuáles son los requisitos de inscripción?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Necesitás descargar la planilla oficial de la DGCyE disponible en la sección Inscripciones y presentarla en Secretaría junto a DNI, CUIL, partida de nacimiento, certificado de vacunas y constancia de estudios.',
              },
            },
            {
              '@type': 'Question',
              name: '¿La escuela tiene algún costo?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No. Somos una escuela secundaria técnica pública y gratuita de la Provincia de Buenos Aires. Solo existe una colaboración voluntaria a la cooperadora escolar para insumos de taller.',
              },
            },
            {
              '@type': 'Question',
              name: '¿Qué título obtengo al egresar?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Al completar los 7 años obtenés el título oficial con validez nacional de Técnico en Programación o Técnico en Multimedios, según la orientación elegida.',
              },
            },
            {
              '@type': 'Question',
              name: '¿Hay pasantías o prácticas profesionalizantes?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Sí. En 7° año los estudiantes realizan prácticas profesionalizantes en empresas y organismos locales aplicando los conocimientos adquiridos en la tecnicatura.',
              },
            },
          ],
        },
      ],
    },
    '/politica-de-privacidad': {
      title: `Política de Privacidad | ${SCHOOL_NAME}`,
      description:
        'Política de privacidad y tratamiento de datos del sitio web oficial de la Escuela de Educación Secundaria Técnica N°7 "Manuel Sadosky".',
      breadcrumbName: 'Política de Privacidad',
    },
    '/terminos-de-uso': {
      title: `Términos de Uso | ${SCHOOL_NAME}`,
      description:
        'Condiciones generales de uso del portal web institucional de la E.E.S.T. N°7 "Manuel Sadosky" de Banfield.',
      breadcrumbName: 'Términos de Uso',
    },
  };

  const match = publicRoutes[pathname];
  if (match) {
    const graph: Record<string, unknown>[] = [SCHOOL_ENTITY];
    if (match.breadcrumbName) {
      graph.push(
        buildBreadcrumb([
          { name: 'Inicio', path: '/' },
          { name: match.breadcrumbName, path: pathname },
        ])
      );
    }
    if (match.extraGraph) {
      graph.push(...match.extraGraph);
    }
    return {
      path: pathname,
      title: match.title,
      description: match.description,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1',
      canonical,
      ogType: 'website',
      statusCode: 200,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': graph,
      },
    };
  }

  const isPrivate =
    PRIVATE_EXACT.has(pathname) ||
    PRIVATE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));

  if (isPrivate) {
    return {
      path: pathname,
      title: `Acceso Institucional | ${SCHOOL_NAME}`,
      description: 'Acceso al Campus Virtual y Sistema de Gestión Escolar de la E.E.S.T. N°7 "Manuel Sadosky".',
      robots: 'noindex, nofollow',
      canonical,
      ogType: 'website',
      statusCode: 200,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [SCHOOL_ENTITY],
      },
    };
  }

  // Real HTTP 404 for unknown routes (prevents Soft 404 in Google Search Console)
  return {
    path: pathname,
    title: `Página no encontrada (404) | ${SCHOOL_NAME}`,
    description: 'La página solicitada no existe en el sitio oficial de la E.E.S.T. N°7 "Manuel Sadosky".',
    robots: 'noindex, nofollow',
    canonical: `${SITE_URL}/`,
    ogType: 'website',
    statusCode: 404,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [SCHOOL_ENTITY],
    },
  };
}

export function injectRouteSeoHtml(templateHtml: string, seo: RouteSeoData): string {
  const safeTitle = escapeHtmlText(seo.title);
  const safeTitleAttr = escapeHtmlAttr(seo.title);
  const safeDescAttr = escapeHtmlAttr(seo.description);
  const safeCanonical = escapeHtmlAttr(seo.canonical);
  const safeRobots = escapeHtmlAttr(seo.robots);

  const metaBlock = [
    '<!-- SEO_META_START -->',
    `    <title>${safeTitle}</title>`,
    `    <meta name="description" content="${safeDescAttr}" />`,
    `    <meta name="robots" content="${safeRobots}" />`,
    `    <link rel="canonical" href="${safeCanonical}" />`,
    `    <meta property="og:title" content="${safeTitleAttr}" />`,
    `    <meta property="og:description" content="${safeDescAttr}" />`,
    `    <meta property="og:type" content="${seo.ogType ?? 'website'}" />`,
    `    <meta property="og:url" content="${safeCanonical}" />`,
    `    <meta property="og:locale" content="es_AR" />`,
    `    <meta property="og:site_name" content="${escapeHtmlAttr(SCHOOL_NAME)}" />`,
    `    <meta property="og:image" content="${OG_IMAGE}" />`,
    `    <meta property="og:image:width" content="1200" />`,
    `    <meta property="og:image:height" content="630" />`,
    `    <meta property="og:image:alt" content="Edificio de la E.E.S.T. N°7 Manuel Sadosky en Banfield, Lomas de Zamora" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${safeTitleAttr}" />`,
    `    <meta name="twitter:description" content="${safeDescAttr}" />`,
    `    <meta name="twitter:image" content="${OG_IMAGE}" />`,
    '    <!-- SEO_META_END -->',
  ].join('\n');

  const jsonLdString = JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c');
  const jsonLdBlock = [
    '<!-- SEO_JSONLD_START -->',
    `    <script type="application/ld+json" id="seo-jsonld">${jsonLdString}</script>`,
    '    <!-- SEO_JSONLD_END -->',
  ].join('\n');

  return templateHtml
    .replace(/<!-- SEO_META_START -->[\s\S]*?<!-- SEO_META_END -->/, metaBlock)
    .replace(/<!-- SEO_JSONLD_START -->[\s\S]*?<!-- SEO_JSONLD_END -->/, jsonLdBlock);
}
