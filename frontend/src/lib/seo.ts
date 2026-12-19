export interface ClientRouteSeo {
  title: string;
  description: string;
  robots: string;
  canonical: string;
}

const SITE_URL = 'https://tecnica7ldz.edu.ar';
const SCHOOL_NAME = 'E.E.S.T. N°7 "Manuel Sadosky"';

const PRIVATE_PREFIXES = ['/admin', '/campus', '/dashboard', '/sistema-de-gestion'];
const PRIVATE_EXACT = new Set(['/login', '/sistema-gestion', '/campus-virtual']);

export function getClientRouteSeo(rawPathname: string): ClientRouteSeo {
  const pathname =
    rawPathname.length > 1 && rawPathname.endsWith('/') ? rawPathname.slice(0, -1) : rawPathname || '/';
  const currentYear = new Date().getFullYear();
  const nextYear = currentYear + 1;
  const canonical = pathname === '/' ? `${SITE_URL}/` : `${SITE_URL}${pathname}`;

  const map: Record<string, { title: string; description: string }> = {
    '/': {
      title: `${SCHOOL_NAME} — Escuela Técnica en Banfield | Programación y Multimedios`,
      description:
        'Escuela de Educación Secundaria Técnica N°7 "Manuel Sadosky" de Banfield, Lomas de Zamora. Secundaria técnica pública con tecnicaturas oficiales en Programación y Multimedios, ciclo básico, radio escolar e inscripciones.',
    },
    '/inscripcion': {
      title: `Inscripciones ${nextYear} | ${SCHOOL_NAME} — Banfield`,
      description: `Requisitos, documentación obligatoria y planilla oficial de la DGCyE para inscribirse al Ciclo Lectivo ${nextYear} en la Técnica N°7 de Banfield (Lomas de Zamora).`,
    },
    '/ciclo-basico': {
      title: `Ciclo Básico Técnico (1° a 3° Año) | ${SCHOOL_NAME}`,
      description:
        'Conocé los 3 años del Ciclo Básico Técnico común de la E.E.S.T. N°7 de Banfield: metodología de taller, horarios descargables y articulación hacia Programación y Multimedios.',
    },
    '/programacion': {
      title: `Técnico en Programación (4° a 7° Año) | ${SCHOOL_NAME}`,
      description:
        'Tecnicatura oficial en Programación en Banfield: desarrollo de software, web, bases de datos SQL, React, Python, C#, Arduino, metodología de consultora y prácticas profesionalizantes.',
    },
    '/multimedios': {
      title: `Técnico en Multimedios (4° a 7° Año) | ${SCHOOL_NAME}`,
      description:
        'Tecnicatura oficial en Multimedios en Banfield: realización audiovisual, diseño gráfico, fotografía, sonido, animación, radio escolar y producción para medios digitales.',
    },
    '/historia': {
      title: `Historia Institucional desde 1911 | ${SCHOOL_NAME}`,
      description:
        'Más de un siglo formando técnicos en Banfield y Lomas de Zamora. Conocé la historia de la Técnica N°7 y el legado del científico argentino Dr. Manuel Sadosky.',
    },
    '/radio': {
      title: `Radio Escolar de Multimedios | ${SCHOOL_NAME}`,
      description:
        'Proyecto de Radio Escolar producido por estudiantes de Multimedios de la Técnica N°7 de Banfield. Canal oficial de YouTube y archivo de radios históricas de 7° año.',
    },
    '/centro-estudiantes': {
      title: `Centro de Estudiantes | ${SCHOOL_NAME}`,
      description:
        'Participación estudiantil, gestiones históricas y convocatoria 2026-2027 del Centro de Estudiantes de la E.E.S.T. N°7 "Manuel Sadosky" de Banfield.',
    },
    '/noticias': {
      title: `Noticias y Novedades | ${SCHOOL_NAME}`,
      description:
        'Actualidad escolar, muestras técnicas, actos, proyectos de taller y publicaciones oficiales de @tecnica7ldz en Banfield.',
    },
    '/calendario-academico': {
      title: `Calendario Escolar ${currentYear} (Portal ABC) | ${SCHOOL_NAME}`,
      description: `Calendario escolar ${currentYear} de la Provincia de Buenos Aires: anexos oficiales del Portal ABC (DGCyE), feriados nacionales, receso invernal y etapas del ciclo lectivo.`,
    },
    '/tour-virtual': {
      title: `Tour Virtual por las Instalaciones | ${SCHOOL_NAME}`,
      description:
        'Recorrido fotográfico por la sede de la Técnica N°7 en Manuel Acevedo 1864, Banfield: frente, patio escolar, Teatro Malvinas, biblioteca, secretaría y espacios educativos.',
    },
    '/biblioteca-digital': {
      title: `Biblioteca Digital y Recursos de Estudio | ${SCHOOL_NAME}`,
      description:
        'Catálogo de bibliografía, guías de taller y material educativo para Ciclo Básico, Programación y Multimedios de la Técnica N°7.',
    },
    '/bolsa-trabajo': {
      title: `Bolsa de Trabajo y Prácticas Profesionalizantes | ${SCHOOL_NAME}`,
      description:
        'Pasantías educativas de 7° año en empresas y organismos de Lomas de Zamora y vinculación laboral para estudiantes y egresados de la Técnica N°7.',
    },
    '/reglamento-interno': {
      title: `Reglamento Interno y Acuerdo de Convivencia (AIC) | ${SCHOOL_NAME}`,
      description:
        'Normas de seguridad e higiene, Acuerdo Institucional de Convivencia (AIC), Consejo Institucional (CIC) y Régimen Académico Res. 1650/24.',
    },
    '/contacto': {
      title: `Contacto, Ubicación y Secretaría | ${SCHOOL_NAME} — Banfield`,
      description:
        'Contactá a la Técnica N°7 de Banfield (Manuel Acevedo 1864, a 4 cuadras de la estación). Correos oficiales, horarios de secretaría, mapa y preguntas frecuentes.',
    },
    '/politica-de-privacidad': {
      title: `Política de Privacidad | ${SCHOOL_NAME}`,
      description:
        'Política de privacidad y tratamiento de datos del sitio web oficial de la Escuela de Educación Secundaria Técnica N°7 "Manuel Sadosky".',
    },
    '/terminos-de-uso': {
      title: `Términos de Uso | ${SCHOOL_NAME}`,
      description:
        'Condiciones generales de uso del portal web institucional de la E.E.S.T. N°7 "Manuel Sadosky" de Banfield.',
    },
  };

  const match = map[pathname];
  if (match) {
    return {
      title: match.title,
      description: match.description,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1',
      canonical,
    };
  }

  const isPrivate =
    PRIVATE_EXACT.has(pathname) ||
    PRIVATE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));

  if (isPrivate) {
    return {
      title: `Acceso Institucional | ${SCHOOL_NAME}`,
      description: 'Acceso al Campus Virtual y Sistema de Gestión Escolar de la E.E.S.T. N°7 "Manuel Sadosky".',
      robots: 'noindex, nofollow',
      canonical,
    };
  }

  return {
    title: `Página no encontrada (404) | ${SCHOOL_NAME}`,
    description: 'La página solicitada no existe en el sitio oficial de la E.E.S.T. N°7 "Manuel Sadosky".',
    robots: 'noindex, nofollow',
    canonical: `${SITE_URL}/`,
  };
}
