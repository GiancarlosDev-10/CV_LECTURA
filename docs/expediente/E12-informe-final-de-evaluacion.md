# E12. Informe final de evaluación de calidad

> **Plantilla:** Formatos 12 · **Estado:** v1.0 (06/12/2026) · **Fuente de verdad:** este archivo.
> Informe final cerrado con las 23 métricas medidas en producción: 1.ª y 2.ª medición técnica (22/11), pruebas manuales y usabilidad (27/11 – 06/12) y disponibilidad de 14 días (22/11 – 06/12/2026).

| Campo | Valor |
|---|---|
| Código del entregable | E12 |
| Sistema / versión evaluada | CV Lectura — Sistema web de RRHH con lectura automática de CVs, en producción (https://cv-lectura.vercel.app). 1.ª medición: `e1ac215`; 2.ª medición: `3312f07`; pruebas manuales: `b3fb6d7` |
| Equipo evaluador | Giancarlos Ormeño (desarrollo, calidad y pruebas automatizadas); Raquel Montes, Hermy Salcedo, Nancy Vilcas y Paul Carretero (pruebas manuales y usabilidad) |
| Fecha | 06/12/2026 (v1.0) |

## 12.1 Resumen ejecutivo

**Propósito.** Evaluar si CV Lectura, un sistema que lee CVs en PDF con inteligencia artificial y ordena a los postulantes con un puntaje, tiene la calidad necesaria para apoyar a un área de Recursos Humanos sin perjudicar a los postulantes ni exponer sus datos personales.

**Método.** Se aplicó el modelo de calidad del producto ISO/IEC 25010:2023 y, en parte, el de calidad en uso ISO/IEC 25019:2023, siguiendo el proceso de evaluación de ISO/IEC 25040:2024. Se definieron 24 requisitos de calidad con metas numéricas, que se **congelaron antes de medir** (etiqueta Git `umbrales-v1.0`, 22/11/2026). Las mediciones se hicieron en producción: 6 corridas de extracción con 38 CVs ficticios cada una, pruebas unitarias, de integración y de extremo a extremo en 4 navegadores, una prueba de carga y un escaneo de seguridad.

**Resultados principales.** Después de las acciones de mejora, el sistema extrae correctamente el **96,7 %** de los datos clave de los CVs (meta ≥ 90 %), procesa cada CV en **menos de 5 s** en el 95 % de los casos (meta ≤ 15 s), responde en **menos de 0,3 s** con 10 usuarios a la vez, mantuvo **100,000 % de disponibilidad** en 14 días continuos y no tiene vulnerabilidades de riesgo alto. En las pruebas manuales del equipo aprobaron **el 100 % de los casos funcionales (17 de 17)** y de seguridad (0 accesos indebidos, 100 % de borrado ARCO verificado en BD y Storage, y 100 % de vistas registradas en `accesos_cv`), el 100 % completó las 3 tareas sin ayuda, el puntaje SUS promedio fue **85,0** (`n = 4`; 83,3 sin el autor, meta ≥ 68) y en la revisión de 10 CVs sin sesgo de orden el tiempo se redujo en **82,3 % promedio** (mediana de 3 pares: 71,7 %, con observación metodológica en INC-006). Además de los dos defectos altos de la 1.ª medición (DEF-001 y DEF-002), las pruebas manuales detectaron DEF-008 (bloqueo de registros por confirmación de correo en producción con mensaje genérico), corregido el mismo día, y DEF-009 (identificación de filas en revisión manual, aceptado como mejora futura). Ningún CV fallido recibió puntaje 0.

**Conclusión.** Las **9 características del producto de ISO/IEC 25010:2023 son satisfactorias** —incluidas las tres críticas del proyecto: **Adecuación funcional, Eficiencia del desempeño y Seguridad**, además de **Fiabilidad** (100,000 % en 14 días), Mantenibilidad, Capacidad de interacción, Flexibilidad, Compatibilidad y Seguridad operacional— y Calidad en uso (ISO/IEC 25019, referencia parcial) es **satisfactoria con observaciones** (INC-006). Como no hay defectos críticos abiertos, por la regla de decisión de E05 5.7, **CV Lectura es apto para el uso previsto** (12.7).

## 12.2 Objetivos y alcance de evaluación

**Objetivos.**

1. Determinar si la extracción con IA y el puntaje son lo bastante exactos para apoyar la decisión del reclutador.
2. Comprobar que los datos personales están protegidos y que el postulante puede ejercer sus derechos (Ley N.° 29733).
3. Comprobar que una falla nunca perjudica al postulante.
4. Medir el tiempo de respuesta y la estabilidad en producción.
5. Identificar defectos, corregirlos y verificar la mejora con una segunda medición.

**Componentes incluidos.** Los módulos M1 Autenticación y roles, M2 Ofertas, M3 Postulación, M4 Extracción con IA, M5 Puntaje y ranking, y M6 Privacidad; la interfaz web, las Server Actions, la base de datos con seguridad a nivel de filas (RLS), el bucket privado de CVs, la integración con OpenAI y el despliegue en Vercel.

**Exclusiones.** Las subcaracterísticas no evaluadas y su motivo están en E05 5.4 (por ejemplo, la utilización de recursos, porque Vercel y Supabase no dan acceso a métricas de infraestructura). Tampoco se evalúan CVs reales: el dataset es ficticio para no tratar datos personales.

**Condiciones.** Producción en la región São Paulo; modelo `gpt-4o-mini-2024-07-18` con temperatura 0; umbrales de E05 v1.0.

## 12.3 Referencias y modelo aplicado

- **Modelo:** ISO/IEC 25010:2023 (9 características del producto), elegido frente a McCall, Boehm y FURPS en E03 por ser la norma vigente, incluir Seguridad y Seguridad operacional, y tener medidas asociadas (ISO/IEC 25023:2016). Para la experiencia del usuario se usa en parte ISO/IEC 25019:2023.
- **Proceso:** ISO/IEC 25040:2024 (definir, diseñar, planificar, ejecutar y concluir la evaluación) y ISO/IEC 25030:2019 para redactar requisitos verificables.
- **Seguridad y privacidad:** OWASP Top 10:2025, OWASP ASVS 5.0.0, OWASP Top 10 for LLM Applications 2025 (LLM01:2025 Prompt Injection) y la Ley N.° 29733 con su Reglamento (D.S. N.° 016-2024-JUS).
- **Gestión:** ISO 9001:2026 (ciclo PHVA) e ITIL 4 (gestión de defectos).
- **Criterios:** los 24 requisitos, metas, reglas de comparación y escala de valoración de E05 v1.0. El detalle de cada norma, con su fuente, está en E04 y en el Anexo C de E14.

## 12.4 Método de evaluación

| Técnica | Herramienta (versión) | Qué midió | Muestra / condiciones |
|---|---|---|---|
| Medición de exactitud | Script de medición con Playwright + script comparador (reglas de E05 5.5) | Campos correctos, F1, tiempo por CV, inyección | 38 CVs × 3 corridas por medición, postulados desde un navegador real en producción |
| Pruebas unitarias | Vitest 5.1 | Puntaje, normalización, falla segura, eliminación de datos | 92 pruebas |
| Pruebas de integración y seguridad | Vitest contra Supabase dev | RLS, Storage, procesamiento completo | 27 pruebas |
| Pruebas de extremo a extremo | Playwright 1.65 | Flujos de M1–M6, consentimiento, eliminación, registro de vistas | 5 pruebas × 4 perfiles (Chromium, Firefox, WebKit, móvil) |
| Prueba de carga | k6 v2.4.0 | Tiempo de respuesta y errores | 10 usuarios virtuales durante 2 min |
| Escaneo de vulnerabilidades | OWASP ZAP 2.17.0 (escaneo base, pasivo) | Alertas por riesgo | 46 URLs |
| Análisis estático | ESLint, cobertura de Vitest, SonarQube Cloud (análisis automático) | Regla de capas, cobertura del núcleo, issues graves | Todo el código (5 988 líneas) |
| Consultas a la BD | Supabase (clave de servicio, solo lectura) | Consentimiento, estados, motivos, puntajes, ARCO y `accesos_cv` | 253 postulaciones y 199 accesos del equipo en producción |
| Monitoreo | UptimeRobot (cada 5 min a `/api/salud`) | Disponibilidad | 22/11/2026 15:24 – 06/12/2026 19:22 (14 d 3 h 58 min, ~4 080 chequeos) |
| Pruebas manuales y de usabilidad | Fichas de E08, SUS, cronómetro | Funciones, seguridad, usabilidad y ahorro de tiempo | 26 casos cerrados (78 capturas; 4 cuestionarios SUS; 3 pares completos en CP-050) |

Cada requisito se decide **solo con la medición oficial en producción** y su evidencia (E05 5.7). Las corridas locales de preparación sirvieron para ajustar el extractor antes de congelar los umbrales, no para decidir.

## 12.5 Resultados por característica

Valoración según E05 5.6: **Satisfactoria** si todos sus requisitos cumplen; **con observaciones** si todos los de prioridad A cumplen pero alguno M o B no; **No satisfactoria** si algún requisito A no cumple o no se midió. Resultado de la 2.ª medición (entre paréntesis, la 1.ª cuando cambió).

| Característica / subcaracterística | Criterios evaluados | Resultado / métrica | Cumplimiento | Hallazgo / evidencia |
|---|---|---|---|---|
| **Adecuación funcional** / corrección | RQ-FUN-01 (A), RQ-FUN-02 (A), RQ-FUN-03 (A) | M01 96,7 % (85,7 %); M02 0,988 (0,919); M03 100 % | Cumple (FUN-01 no cumplía en la 1.ª) | DEF-001 corregido; DEF-005 y DEF-006 abiertos y aceptados · EV-05, EV-06, EV-01 |
| Adecuación funcional / completitud | RQ-FUN-04 (A) | M04 100 % (17 de 17 CP funcionales aprobados) | Cumple | CP-024 + 16 CP manuales aprobados (tras corregir DEF-008) · EV-11, EV-17 a EV-21 |
| → **Valoración** | | | **Satisfactoria** | |
| **Eficiencia del desempeño** / comportamiento temporal | RQ-DES-01 (A), RQ-DES-02 (M) | M05 p95 4,9 s (4,7 s); M06 p95 297 ms y 0 % errores | Cumple | EV-05 a EV-08 |
| → **Valoración** | | | **Satisfactoria** | |
| **Seguridad** / confidencialidad, integridad, responsabilidad, autenticidad | RQ-SEG-01 (A), SEG-02 (A), SEG-03 (A), SEG-04 (A), SEG-05 (M), SEG-06 (A) | M07 0 indebidos; M08 0 alertas altas; M09 100 % (253/253); M10 100 % ARCO; M11 100 % vistas (`accesos_cv`); M12 0 campos y 0 pts (1 campo y +10 pts) | Cumple (SEG-06 no cumplía en la 1.ª) | DEF-002 y DEF-004 corregidos; CP-028, CP-041 a CP-047 verificados en BD · EV-02, EV-09, EV-10, EV-13, EV-18 a EV-21 |
| → **Valoración** | | | **Satisfactoria** | |
| **Fiabilidad** / tolerancia a fallos y disponibilidad | RQ-FIA-01 (M), RQ-FIA-02 (M) | M13 100 % y 0 caídas; M14 100,000 % (0 incidentes en 14 d 4 h) | Cumple | EV-01, EV-14, EV-22 |
| → **Valoración** | | | **Satisfactoria** | |
| **Mantenibilidad** / capacidad de prueba, analizabilidad, modularidad | RQ-MAN-01 (M), MAN-02 (B), MAN-03 (M) | M15 97,69 %; M16 0 críticos (2 en la 1.ª); M17 0 violaciones | Cumple (MAN-02 no cumplía en la 1.ª) | DEF-007 corregido · EV-03, EV-04, EV-16 |
| → **Valoración** | | | **Satisfactoria** | |
| **Capacidad de interacción** / aprendizaje, operabilidad, satisfacción | RQ-INT-01 (M), RQ-INT-02 (M) | M18 100 % (5 de 5); M19 85,0 (`n = 4`; sin autor: 83,3) | Cumple | CP-048, CP-049; DEF-008 cerrado, DEF-009 aceptado · EV-17 a EV-21, EV-23 |
| → **Valoración** | | | **Satisfactoria** | |
| **Flexibilidad** / adaptabilidad | RQ-FLE-01 (B) | M20 100 % en 4 perfiles | Cumple | EV-11, EV-12 |
| → **Valoración** | | | **Satisfactoria** | |
| **Compatibilidad** / interoperabilidad | RQ-COM-01 (B) | M21 100 % de respuestas válidas | Cumple | EV-13 |
| → **Valoración** | | | **Satisfactoria** | |
| **Seguridad operacional** / funcionamiento seguro ante fallos y advertencia | RQ-SOP-01 (A), RQ-SOP-02 (M) | M22 100 % (18/18, 6/6 y CP-035); aviso presente en el ranking y detalle | Cumple | Falla segura verificada en DEF-001 y CP-035; aviso confirmado en E2E y CP-040 · EV-13, EV-11, EV-20, EV-21 |
| → **Valoración** | | | **Satisfactoria** | |
| **Calidad en uso** (ISO/IEC 25019) / beneficio | RQ-VAL-01 (A) | M23 82,3 % sin sesgo orden (mediana 3 pares: 71,7 %); Hermy −92,9 %, Giancarlos −71,7 %, Paul efecto orden | Cumple con observaciones (INC-006) | CP-050; además mejoró exactitud de selección (`cv-10` detectada solo con sistema) · EV-17 a EV-19, EV-23 |
| → **Valoración** | | | **Satisfactoria con observaciones** | |

## 12.6 Hallazgos y riesgos

| ID | Hallazgo / defecto | Impacto | Severidad / prioridad | Evidencia |
|---|---|---|---|---|
| DEF-001 | Postulaciones que no se guardaban por caracteres nulos en el texto del PDF | 4 de 34 postulantes sin evaluación automática; no se perdieron ni expusieron datos. **Cerrado** | Alta / Alta | E10, EV-05, EV-06 |
| DEF-002 | Instrucciones ocultas en el CV alteraban los datos y el puntaje (+10 puntos) | Un postulante podía mejorar su posición en el ranking con texto invisible. **Cerrado**, con riesgo residual | Alta / Alta | E10, EV-13 |
| DEF-003 | Años de experiencia mal calculados por la IA | Detectado en preparación, antes de medir. **Cerrado** | Media / Alta | E10, EV-15 |
| DEF-004 | Faltaban cabeceras de seguridad HTTP | Exposición a clickjacking y a revelar la tecnología del servidor. **Cerrado en parte**: falta la CSP | Baja / Media | E10, EV-09, EV-10 |
| DEF-005 | Nivel educativo técnico clasificado como universitario (3 CVs) | El postulante puede recibir más puntaje en educación del que corresponde; el reclutador lo ve junto al PDF. **Abierto, aceptado** | Baja / Baja | E10, EV-06 |
| DEF-006 | Años de experiencia con desvío mayor a ± 0,5 (3 CVs) | Igual que DEF-005. **Abierto, aceptado** | Baja / Baja | E10, EV-06 |
| R-01 | Alerta media de ZAP "Absence of Anti-CSRF Tokens" en los formularios de ingreso y registro | Riesgo bajo: son Server Actions de Next.js, que solo aceptan POST y rechazan solicitudes cuyo `Origin` no coincide con el `Host` (documentación de Next.js, guía de Server Actions) | Baja / Baja | EV-10 |
| R-02 | Alerta media de ZAP "Cross-Domain Misconfiguration" | Solo en archivos estáticos públicos (`/_next/static/`: CSS, JS y fuentes), que no contienen datos personales | Baja / Baja | EV-10 |
| R-03 | Alerta media de ZAP: no hay política de seguridad de contenido (CSP) | Menos defensa en profundidad frente a scripts inyectados; no se encontró ninguna vía de inyección de scripts | Media / Media | EV-10; acción AM-05 en E13 |
| R-04 | Inyección con técnicas no cubiertas (texto blanco de tamaño normal, texto detrás de imágenes) | Podría volver a alterar la extracción | Media / Media | DEF-002; acción AM-06 en E13 |
| DEF-007 | 2 issues críticos de SonarQube en la herramienta de medición | Ninguno para el usuario (código no desplegado) ni para M01 y M02 (recalculados sin cambios). **Cerrado** | Baja / Media | E10, EV-16 |
| DEF-008 | Registro bloqueado en producción por confirmación de correo activa y mensaje genérico | Impedía registrar más de 2 postulantes por hora sin explicar la causa. **Cerrado** (commit `b3fb6d7` y configuración en `cv-lectura-prod`) | Media / Alta | E10, EV-18, EV-21 |
| DEF-009 | En revisión manual se muestra un código parcial sin nombre ni fecha de envío | Dificulta al reclutador identificar postulaciones sin texto cuando hay varias en la misma oferta. **Abierto, aceptado** | Baja / Baja | E10, EV-20; acción AM-11 en E13 |
| R-05 | Dependencia de servicios en plan gratuito (Vercel, Supabase, OpenAI) | Pausas, *cold start* (observado por Raquel en CP-051: ~10 s) o límites del proveedor; se mide con M14 | Media / Baja | EV-14, EV-19 |

**No hay defectos de severidad crítica.**

## 12.7 Conclusión global

No se calcula una nota ni un porcentaje de calidad total (E05 5.7, S09). La conclusión se basa en la valoración de cada característica (12.5):

- **Con los datos al 06/12/2026, las 23 métricas están medidas y ningún requisito queda en "No cumple".** Los cuatro defectos bloqueantes o que hacían fallar metas (DEF-001, DEF-002, DEF-007 y DEF-008) se corrigieron con acciones de mejora y se volvieron a verificar con la misma meta.
- **Satisfactorias (9 de 9 características de ISO/IEC 25010:2023):** Adecuación funcional, Eficiencia del desempeño, Seguridad, Fiabilidad, Mantenibilidad, Capacidad de interacción, Flexibilidad, Compatibilidad y Seguridad operacional.
- **Satisfactoria con observaciones:** Calidad en uso (ISO/IEC 25019, referencia parcial), porque aunque la reducción de tiempo sin sesgo de orden fue de 82,3 % (mediana de los 3 pares completos: 71,7 %), se registró efecto de orden en Paul y participaron el responsable de calidad y solo 2 compañeras con pares completos (INC-006).

**Regla de decisión (E05 5.7).** El sistema se declara **apto para el uso previsto** si Adecuación funcional, Eficiencia del desempeño y Seguridad no quedan "No satisfactorias" y no hay defectos críticos abiertos. **Se cumplen todas las condiciones:** las 9 características del producto son **Satisfactorias** y hay **0 defectos críticos abiertos**. Por lo tanto, **CV Lectura es apto para el uso previsto** como herramienta de apoyo al reclutador, con las limitaciones declaradas en 12.8 y las mejoras futuras registradas en E13.

**Síntesis cualitativa de las apreciaciones del equipo (EV-17 a EV-20).** Los cuatro integrantes valoraron positivamente la claridad de los mensajes de error, la velocidad del procesamiento y la transparencia del desglose por criterio (confiando en el puntaje como apoyo, con la advertencia de revisar criterios básicos manualmente). Como mejoras futuras propusieron: identificar mejor las filas en revisión manual (DEF-009), agregar un botón/icono explícito para abrir el CV desde el ranking y un filtro de candidatos "sin revisar" (Paul), y ofrecer retroalimentación al postulante sobre habilidades faltantes (Hermy); agrupadas en AM-11 (E13).

> Al cerrar las mediciones pendientes, reemplazar esta sección con la conclusión definitiva y la valoración final de cada característica.

## 12.8 Limitaciones

- **Muestra:** 34 CVs ficticios para la exactitud (30 generados en 8 estilos y 4 con el formato del CV de cada integrante). Representan diseños comunes, pero no todos los que existen; con CVs reales los resultados pueden variar.
- **Modelo de IA:** la exactitud vale para `gpt-4o-mini-2024-07-18` con temperatura 0. Otro modelo o versión exige volver a medir.
- **Tiempo:** las dos mediciones se hicieron el mismo día; no hay datos de comportamiento durante semanas, salvo la disponibilidad.
- **Seguridad:** el escaneo de ZAP es pasivo y sin sesión; no reemplaza una prueba de penetración. Las pruebas de RLS se ejecutan contra el entorno de desarrollo, con las mismas migraciones que producción.
- **Carga:** 10 usuarios virtuales navegando, sin subida de CVs simultánea.
- **Usabilidad:** la muestra final de CP-049 (`n = 4`) y CP-050 (3 pares completos) incluye la sesión ejecutada por el responsable de calidad el 06/12 (EV-23) tras no poder recuperarse 2 datos faltantes de compañeras (INC-006); se informa también el SUS sin el autor (83,3) y el efecto de aprendizaje intrasujeto observado en Paul. Las horas de ejecución se contrastaron contra los registros de producción (`EV-21`).
- **Independencia:** el desarrollador también diseñó y ejecutó las pruebas automatizadas. Para reducir el sesgo, las metas se congelaron antes de medir y los casos manuales los ejecutan otros integrantes.
- **Plataforma:** Vercel y Supabase son servicios gestionados, sin acceso a métricas de infraestructura (E05 5.4).
