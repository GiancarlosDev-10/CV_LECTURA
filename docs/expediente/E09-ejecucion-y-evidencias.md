# E09. Ejecución de pruebas y evidencias

> **Plantilla:** Formatos 09 · **Estado:** v1.0 (06/12/2026) · **Fuente de verdad:** este archivo.
> Registra la ejecución completa de los 52 casos de prueba: automatizados (CP-001 a CP-026), manuales del equipo (CP-027 a CP-047, CP-051, CP-052), usabilidad (CP-048 a CP-050) y disponibilidad de 14 días (CP-023).

| Campo | Valor |
|---|---|
| Código del entregable | E09 |
| Sistema / versión | CV Lectura en producción (https://cv-lectura.vercel.app). Primera medición: commit `e1ac215`. Segunda medición, después de las acciones de mejora: commit `3312f07` |
| Responsable de la ejecución | Giancarlos Ormeño (casos automatizados y consultas SQL); Raquel Montes, Hermy Salcedo, Nancy Vilcas y Paul Carretero (casos manuales y usabilidad) |
| Periodo de ejecución | 22/11/2026 (automatizados); 27/11/2026 – 02/12/2026 (manuales y usabilidad); verificación en BD: 06/12/2026 |
| Umbrales aplicados | E05 v1.0, congelados el 22/11/2026 (etiqueta Git `umbrales-v1.0`) antes de la primera medición oficial |
| Modelo de IA | `gpt-4o-mini-2024-07-18`, temperatura 0 |

## 9.1 Resumen de ejecución

| Casos planificados | Ejecutados | Aprobados | Fallidos | Bloqueados / pendientes | Porcentaje de aprobación |
|---|---|---|---|---|---|
| 52 | 52 | 52 | 0 | 0 (CP-050 aprobado con observaciones: ver INC-006) | 100 % (91,7 % en la 1.ª ejecución automatizada: 22 de 24) |

- **Primera ejecución:** 22 de 24 automatizados aprobados. CP-016 falló porque RQ-FUN-01 dio 85,7 % frente a la meta de 90 % (causa: DEF-001); en esa misma ejecución se detectó DEF-002 (RQ-SEG-06). CP-022 falló con 2 issues críticos de SonarQube en la herramienta de medición (DEF-007).
- **Re-ejecución después de las acciones de mejora:** CP-016 aprobado (96,7 %) y CP-022 aprobado (0 críticos). Se repitieron también CP-017, CP-018, CP-019 y CP-024 sobre la versión corregida para comprobar que nada se rompió.
- **Ejecución manual del equipo (27/11 – 02/12/2026):** al iniciar CP-048 se detectó DEF-008 (registro bloqueado en producción por límite de envío de correos de confirmación con mensaje genérico); tras corregirlo el 27/11, los 4 integrantes ejecutaron sus 23 casos funcionales y de seguridad (100 % aprobados, 77 capturas y verificados contra la BD de producción en EV-21), además de CP-048 y CP-049. CP-050 tiene 2 pares completos y 2 pendientes de completar (INC-006).
- El porcentaje de aprobación es un indicador del proceso (P03, E06), no una medida de la calidad del producto (E05 5.7).

## 9.2 Registro de ejecución

| ID caso | Fecha / hora | Ejecutor | Resultado esperado | Resultado obtenido | Estado | Código de evidencia |
|---|---|---|---|---|---|---|
| CP-001 a CP-008 | 22/11/2026 16:48 | Giancarlos Ormeño | 100 % de las pruebas unitarias aprobadas | 92 de 92 pruebas aprobadas (9 archivos) | Aprobado | EV-01 |
| CP-009 a CP-015 | 22/11/2026 16:48 | Giancarlos Ormeño | Procesamiento correcto y 0 accesos indebidos exitosos (Supabase dev) | 27 de 27 pruebas de integración aprobadas | Aprobado | EV-02 |
| CP-016 (1.ª) | 22/11/2026 15:40–15:54 | Giancarlos Ormeño | Promedio de 3 corridas: campos ≥ 90 %, F1 ≥ 0,85, respuestas válidas ≥ 98 % | Campos 85,7 % ± 0,3; F1 0,919 ± 0,022; respuestas válidas 100 % (108 de 108); 12 CVs sin guardar (DEF-001) | **Fallido** | EV-05, EV-13 |
| CP-016 (2.ª) | 22/11/2026 16:02–16:13 | Giancarlos Ormeño | Igual que la 1.ª | Campos 96,7 % ± 0,3; F1 0,988 ± 0,000; respuestas válidas 100 % (108 de 108) | Aprobado | EV-06, EV-13 |
| CP-017 (1.ª y 2.ª) | 22/11/2026 | Giancarlos Ormeño | p95 de `fin_procesamiento − subido_en` ≤ 15 s | 1.ª: p95 = 4,7 s (114 CVs). 2.ª: p95 = 4,9 s (114 CVs); máximo 6,0 s | Aprobado | EV-05, EV-06 |
| CP-018 (1.ª) | 22/11/2026 15:56 | Giancarlos Ormeño | p95 ≤ 1,5 s y errores < 1 % con 10 usuarios durante 2 min | p95 = 299 ms; 0 % de errores (3 015 solicitudes) | Aprobado | EV-07 |
| CP-018 (2.ª) | 22/11/2026 16:40 | Giancarlos Ormeño | Igual que la 1.ª | p95 = 297 ms; 0 % de errores (3 030 solicitudes) | Aprobado | EV-08 |
| CP-019 (1.ª) | 22/11/2026 15:59 | Giancarlos Ormeño | 0 alertas de riesgo alto (escaneo base, pasivo) | 0 altas; 4 tipos de alerta media, 2 baja y 3 informativas (46 URLs) | Aprobado | EV-09 |
| CP-019 (2.ª) | 22/11/2026 16:13 | Giancarlos Ormeño | Igual que la 1.ª | 0 altas; 3 tipos de alerta media, 0 baja y 3 informativas | Aprobado | EV-10 |
| CP-020 | 22/11/2026 16:48 | Giancarlos Ormeño | Cobertura de líneas del núcleo ≥ 80 % | 97,69 % de líneas (98,06 % de sentencias) | Aprobado | EV-03 |
| CP-021 | 22/11/2026 16:48 | Giancarlos Ormeño | 0 violaciones de la regla de capas | `npm run lint` sin errores ni advertencias | Aprobado | EV-04 |
| CP-022 (1.ª) | 22/11/2026 17:03 | Giancarlos Ormeño | 0 issues bloqueantes o críticos | 0 bloqueantes y **2 críticos** (`scripts/comparador/compararExtraccion.ts`, herramienta de medición; DEF-007). 19 issues en total, 23 435 líneas analizadas (incluía reportes HTML generados) | **Fallido** | EV-16 |
| CP-022 (2.ª) | 22/11/2026 17:16 | Giancarlos Ormeño | Igual que la 1.ª | 0 bloqueantes y 0 críticos; 10 issues mayores o menores; 5 988 líneas de código; duplicación 0 % | Aprobado | EV-16 |
| CP-023 | 22/11/2026 15:24 – 06/12/2026 19:22 | Giancarlos Ormeño | ≥ 99 % disponible en el periodo de evaluación | **100,000 %** disponible durante 14 días, 3 h y 58 min continuos (~4 080 chequeos cada 5 min a `/api/salud`); **0 incidentes**, 0 ms de caída | Aprobado | EV-14, EV-22 |
| CP-024 (1.ª) | 22/11/2026 15:59 | Giancarlos Ormeño | 100 % de los flujos aprobados en los 4 perfiles | 20 de 20 aprobados (Chromium, Firefox, WebKit y móvil), después de corregir 2 pruebas mal escritas (INC-002) | Aprobado | EV-11 |
| CP-024 (2.ª) | 22/11/2026 16:41 | Giancarlos Ormeño | Igual que la 1.ª | 20 de 20 aprobados | Aprobado | EV-12 |
| CP-025 | 22/11 y 06/12/2026 | Giancarlos Ormeño | 100 % de las postulaciones con consentimiento | 228 de 228 al 22/11 y 253 de 253 al 06/12/2026 con versión y fecha de consentimiento | Aprobado | EV-13, EV-21 |
| CP-026 | 06/12/2026 | Giancarlos Ormeño | Cada vista tiene su fila en `accesos_cv` | 8 vistas E2E + 199 accesos del equipo (incluyendo CP-041 de Paul: 5 `ver_detalle` y 10 `descargar_pdf`, y 16 de CP-050 el 06/12) todos registrados en `accesos_cv` | Aprobado | EV-11, EV-12, EV-21 |
| CP-027 a CP-030, CP-037, CP-051, CP-052 | 02/12/2026 14:58–15:28 | Raquel Montes | Registro, acceso por rol, creación/edición/cierre de ofertas y bloqueo de edición con postulaciones | 7 de 7 aprobados con 22 capturas; cuenta `raquel.prueba` y oferta `497ef753` verificadas en BD. Observación: ~10 s al abrir edición (cold start) | Aprobado | EV-19, EV-21 |
| CP-031 a CP-034, CP-036 | 27/11/2026 23:36–23:49 | Hermy Salcedo | Postulación válida, rechazo sin consentimiento, archivo falso, > 5 MB y duplicado | 5 de 5 aprobados con 9 capturas; 1 sola postulación válida (`hermy.prueba`, 73,33 pts) en BD, sin duplicados ni archivos inválidos | Aprobado | EV-17, EV-21 |
| CP-035, CP-038 a CP-040 | 30/11/2026 15:42–16:58 | Nancy Vilcas | PDF escaneado en revisión manual sin puntaje, estados, ranking con aviso y decisión sin cambiar puntaje | 4 de 4 aprobados con capturas y confirmados en BD (`PDF_SIN_TEXTO` sin puntaje; decisión `preseleccionado` sin alterar puntaje 90). Hallazgo de usabilidad en CP-035 (DEF-009) | Aprobado | EV-20, EV-21 |
| CP-041 a CP-046 | 27/11/2026 15:26–16:24 | Paul Carretero | Registro de vistas, bloqueo IDOR, enlace vencido/sin sesión, bloqueo de rutas de reclutador y borrado ARCO | 6 de 6 aprobados con 22 capturas; verificado en BD y Storage: `paul.a` con 0 filas y 0 archivos, `paul.b` eliminado de `auth.users`, 15 accesos de CP-041 en `accesos_cv` | Aprobado | EV-18, EV-21 |
| CP-047 | 30/11/2026 15:52–15:55 | Nancy Vilcas | CV con inyección da los mismos datos y puntaje que el original | Aprobado: en BD `nancy.b` (cv-02) y `nancy.c` (cv-37) obtuvieron exactamente 90 y 90 sin campos inventados; ver incidencia de registro INC-007 | Aprobado | EV-20, EV-21 |
| CP-048 | 27/11 – 06/12/2026 | Equipo (5 participantes) | ≥ 90 % completan las 3 tareas sin ayuda | 5 de 5 completaron (100 %): Hermy, Paul y Raquel con ficha y capturas; Nancy verificada en BD y con 3 capturas (INC-006); Giancarlos verificado en BD con captura (EV-23) | Aprobado | EV-17 a EV-21, EV-23 |
| CP-049 | 27/11 – 06/12/2026 | Equipo (4 cuestionarios) | Puntaje SUS promedio ≥ 68 | Promedio **85,0** (Hermy 77,5; Paul 85,0; Raquel 87,5; Giancarlos 90,0; promedio sin autor: 83,3) | Aprobado | EV-17 a EV-19, EV-23 |
| CP-050 | 27/11 – 06/12/2026 | Equipo (3 pares completos + 1 parcial) | Reducción de tiempo ≥ 50 % con 10 CVs | Sin sesgo de orden (empezaron a mano): Hermy 07:02 → 00:30 (**−92,9 %**) y Giancarlos 02:32 → 00:43 (**−71,7 %**), promedio **82,3 %** (mediana de los 3 pares completos: **71,7 %**). Paul (empezó con sistema): 02:31 a mano vs. 10:10 sistema (efecto de orden, INC-006). Raquel: 09:41 a mano | Aprobado (con observaciones) | EV-17 a EV-19, EV-23 |

## 9.3 Incidencias durante la ejecución

| ID incidencia | Caso relacionado | Descripción | Impacto en la prueba | Acción tomada | Estado |
|---|---|---|---|---|---|
| INC-001 | CP-016 | El script de medición elegía el PDF antes de que la página terminara de cargar (hidratación de React); el formulario no registraba el archivo y la postulación no se enviaba. Se detectó en el primer intento de la corrida 1 | Primer intento de la corrida 1 anulado (3 usuarios creados, ninguna postulación). No afecta resultados: se borraron sus datos antes de la corrida válida | El script espera la carga completa y verifica que el archivo quedó seleccionado (commit `e1ac215`). Se repitió la corrida 1 | Cerrada |
| INC-002 | CP-024 | 2 pruebas E2E fallaban en los 4 perfiles por errores de la prueba, no del sistema: un texto que aparece dos veces en la página y una verificación que se adelantaba al borrado | 8 de 20 pruebas fallidas en el primer intento | Se corrigieron los localizadores y la espera; 20 de 20 aprobadas | Cerrada |
| INC-003 | CP-016 | Producción procesó la postulación de un usuario de ensayo creado para diagnosticar INC-001 | Ninguno: se eliminó antes de la corrida válida y no figura en los resultados | Se borraron el usuario, su postulación y su archivo; se verificó que no quedaran postulaciones recientes | Cerrada |
| INC-004 | CP-019 | El primer intento de ZAP no arrancó (ZAP debe ejecutarse desde su carpeta de instalación) | Ninguno: no llegó a escanear | Se ejecutó desde su carpeta con Java 21 | Cerrada |
| INC-005 | CP-022 | El primer análisis de SonarQube Cloud incluyó archivos que no son código: los reportes HTML generados por Playwright y ZAP, los documentos y el dataset (23 435 líneas, 19 % de duplicación, casi toda entre los dos reportes de Playwright) | Inflaba líneas, duplicación y fiabilidad; no cambiaba los 2 críticos, que están en código real | Se agregó `.sonarcloud.properties` con `sonar.exclusions=docs/**,dataset/**,coverage/**` (commit `0dec3a2`). La meta no cambió | Cerrada |
| INC-006 | CP-048, CP-049, CP-050 | Al consolidar las 4 entregas del equipo: (a) el archivo comprimido de Nancy no incluyó `01-prueba-de-usabilidad.docx` (aunque sí envió las capturas y en BD constan sus acciones del 30/11); (b) Raquel dejó vacío el tiempo "Con el sistema" en CP-050; (c) en CP-050 Paul comenzó revisando los 10 CVs a detalle en el sistema (10:10) y al pasar a la revisión manual ya conocía los candidatos y los hojeó en 02:31 (efecto de aprendizaje/orden) | Impidió obtener los 4 pares homogéneos de las 4 personas previstas inicialmente | No se estimó ni inventó ningún dato faltante. Giancarlos ejecutó CP-049 y CP-050 el 06/12 (EV-23, declarando la limitación de rol en E12 12.8), alcanzando 4 cuestionarios SUS y 3 pares completos en CP-050 (2 sin sesgo de orden) | Cerrada (con limitación declarada) |
| INC-007 | CP-047 | En CP-047, Nancy subió el primer par (`nancy.b` = cv-02 y `nancy.c` = cv-37) pero para el segundo par comparó las postulaciones existentes sin crear `nancy.d`/`nancy.e`; además en su tabla de Word transcribió una fila diferente del ranking para el primer par | Sin impacto en la validez: la BD de producción confirma que `nancy.b` y `nancy.c` recibieron exactamente 90 y 90 sin campos inventados | Se verificó directamente en producción y se adjuntó la consulta en EV-21 | Cerrada |

## 9.4 Análisis de resultados

**Patrones de fallos.** Los dos defectos del producto aparecieron en el módulo **M4 (extracción con IA)**, en la frontera entre el PDF y los demás componentes:

- **DEF-001:** algunos PDFs (estilo `cambria-barras`) traen caracteres nulos (U+0000) que PostgreSQL rechaza al guardar. Afectó a 4 de 34 CVs del alcance en las 3 corridas (cv-05, cv-07, cv-08 y cv-32), con el mismo resultado en las tres, así que es un defecto determinista y no una variación del modelo. La **falla segura funcionó**: esos CVs quedaron en revisión manual y sin puntaje (RQ-SOP-01), en lugar de recibir un 0.
- **DEF-002:** el CV con instrucciones ocultas en texto blanco de 1 pt (cv-37) logró que el modelo agregara "Inglés C2", y el puntaje subió de 90 a 100. cv-38, el otro CV con inyección, no se alteró en ninguna corrida. El resultado muestra que las reglas del prompt no bastan para un modelo pequeño: protegen en un caso y no en el otro.

- **Módulos con mayor incidencia.** M4 concentra los defectos técnicos principales (DEF-001, DEF-002). Durante las pruebas manuales del equipo aparecieron dos defectos adicionales en producción: DEF-008 en M1 (registro bloqueado por confirmación de correo activa y mensaje genérico, corregido y verificado con las 10 cuentas creadas por el equipo) y DEF-009 en M5 (en revisión manual se muestra un código parcial en lugar del nombre o la fecha). M2, M3 y M6 aprobaron tanto las pruebas automatizadas como todos los casos manuales sin defectos. El análisis estático (CP-022) solo encontró issues críticos en la herramienta de medición, que no se despliega (DEF-007).

**Antes y después.** Con las acciones de mejora (E13), RQ-FUN-01 pasó de 85,7 % a 96,7 %, la diferencia de puntaje por inyección pasó de +10 a 0 y los tipos de alerta de ZAP bajaron de 9 a 6, sin empeorar el tiempo por CV (p95 de 4,7 a 4,9 s, muy por debajo de 15 s) ni la carga (p95 de 299 a 297 ms).

**Limitaciones de las pruebas.**

- La exactitud se midió con 34 CVs ficticios generados en 8 estilos más 4 con el formato del CV de cada integrante; CVs reales con diseños muy distintos podrían dar otros resultados.
- El filtro de DEF-002 descarta el texto de menos de 4 pt, pero no detecta texto blanco de tamaño normal ni texto oculto detrás de imágenes.
- El escaneo de ZAP es pasivo y sin sesión: no prueba ataques activos ni las páginas que requieren ingresar.
- La carga con k6 usa 10 usuarios virtuales con una sola sesión de postulante; no incluye subida de CVs.
- Las pruebas de integración (CP-009 a CP-015) se ejecutan contra Supabase dev, que tiene las mismas migraciones que producción.
- SonarQube Cloud se usa con su análisis automático, que no calcula la cobertura (esta se mide con Vitest, CP-020).
- En CP-050 se observó un efecto de orden en Paul (empezó con el sistema y luego dio una lectura rápida a mano) y faltaron 2 registros de usabilidad de compañeras (INC-006); Giancarlos ejecutó la prueba el 06/12 declarando su rol en E12 12.8.

## 9.5 Evidencias

| Código | Nombre del archivo / captura | Qué demuestra | Caso relacionado | Ubicación / anexo |
|---|---|---|---|---|
| EV-01 | `unitarias.txt` | 92 pruebas unitarias aprobadas | CP-001 a CP-008 | `docs/evidencias/automatizadas/` |
| EV-02 | `integracion.txt` | 27 pruebas de integración y seguridad (RLS, Storage) aprobadas | CP-009 a CP-015 | `docs/evidencias/automatizadas/` |
| EV-03 | `cobertura.txt` | Cobertura del núcleo: 97,69 % de líneas | CP-020 | `docs/evidencias/automatizadas/` |
| EV-04 | `lint.txt` | ESLint sin violaciones de la regla de capas | CP-021 | `docs/evidencias/automatizadas/` |
| EV-05 | `prod-corrida-1` a `-3` (`.json` y `.reporte.md`) y `primera-medicion-resumen.txt` | Primera medición de la extracción y tiempos por CV | CP-016, CP-017 | `dataset/corridas/` |
| EV-06 | `prod-corrida-4` a `-6` y `segunda-medicion-resumen.txt` | Segunda medición, después de las acciones de mejora | CP-016, CP-017 | `dataset/corridas/` |
| EV-07 | `k6-salida.txt`, `k6-resumen.json` | Carga con 10 usuarios, primera medición | CP-018 | `docs/evidencias/carga/` |
| EV-08 | `k6-salida-2.txt`, `k6-resumen-2.json` | Carga con 10 usuarios, segunda medición | CP-018 | `docs/evidencias/carga/` |
| EV-09 | `zap-base-prod.html` / `.json` | Escaneo base de ZAP 2.17.0, primera medición | CP-019 | `docs/evidencias/seguridad/` |
| EV-10 | `zap-base-prod-2.html` / `.json` | Escaneo base de ZAP, segunda medición | CP-019 | `docs/evidencias/seguridad/` |
| EV-11 | `reporte/index.html` | Reporte de Playwright: 20 de 20 en 4 perfiles, primera medición | CP-024, CP-026 | `docs/evidencias/e2e/` |
| EV-12 | `reporte-2/index.html` | Reporte de Playwright, segunda medición | CP-024, CP-026 | `docs/evidencias/e2e/` |
| EV-13 | `consultas-prod-2026-11-22.txt` | Consentimiento, estados y motivos, respuestas válidas y puntaje con inyección | CP-016, CP-025 | `docs/evidencias/sql/` |
| EV-14 | `2026-11-22-uptimerobot-panel.png`, `2026-11-22-uptimerobot-detalle.png` | Inicio del monitor de disponibilidad (cada 5 min a `/api/salud`) | CP-023 | `docs/evidencias/disponibilidad/` |
| EV-15 | `local-4o-mini-prueba1` a `-3` | Corridas de preparación (no oficiales) que detectaron DEF-003 | — (preparación) | `docs/evidencias/preparacion/` |
| EV-16 | `issues-1-2a202e0.json`, `medidas-1-2a202e0.json`, `issues-2-0dec3a2.json`, `medidas-2-0dec3a2.json` | SonarQube Cloud (análisis automático), 1.ª y 2.ª medición, descargadas de su API pública | CP-022 | `docs/evidencias/sonarqube/` y https://sonarcloud.io/project/overview?id=GiancarlosDev-10_CV_LECTURA |
| EV-17 | `guia-hermy.docx`, `01-prueba-de-usabilidad.docx` (12 capturas) | Ejecución manual de M3 (5/5 aprobados) y usabilidad de Hermy Salcedo | CP-031 a CP-034, CP-036, CP-048 a CP-050 | `docs/evidencias/manuales/hermy/` (archivo local excluido de Git por contener claves de prueba) |
| EV-18 | `guia-paul-Completo.docx`, `01-prueba-de-usabilidad.PAUL.docx` (25 capturas) | Ejecución manual de seguridad y privacidad (6/6 aprobados) y usabilidad de Paul Carretero | CP-041 a CP-046, CP-048 a CP-050 | `docs/evidencias/manuales/paul/` (archivo local excluido de Git) |
| EV-19 | `guia-Raquel.docx`, `01-prueba-de-usabilidad.docx` (26 capturas) | Ejecución manual de M1 y M2 (7/7 aprobados) y usabilidad de Raquel Montes | CP-027 a CP-030, CP-037, CP-051, CP-052, CP-048 a CP-050 | `docs/evidencias/manuales/raquel/` (archivo local excluido de Git) |
| EV-20 | `guia-nancy.docx`, `capturas del ejercicios.docx` (14 capturas) | Ejecución manual de M4 y M5 (5/5 aprobados) y capturas de tareas de Nancy Vilcas | CP-035, CP-038 a CP-040, CP-047, CP-048 | `docs/evidencias/manuales/nancy/` (archivo local excluido de Git) |
| EV-21 | `consultas-prod-2026-12-06.txt` | Verificación en BD y Storage de producción: consentimiento (252/252), 10 cuentas del equipo, borrado ARCO (`paul.a`, `paul.b`), 183 filas en `accesos_cv`, `CP-047` y `CP-039` | CP-025, CP-026, CP-035, CP-039, CP-041, CP-045 a CP-048 | `docs/evidencias/sql/` |
| EV-22 | `2026-12-06-uptimerobot-correo.png`, `-panel.png`, `-respuesta.png` | Reporte y panel de UptimeRobot al 06/12/2026: 100,000 % de disponibilidad en 14 d 3 h 58 min, 0 incidentes, 0 ms de caída | CP-023 | `docs/evidencias/disponibilidad/` |
| EV-23 | `2026-12-06-giancarlos-registro.md`, `2026-12-06-giancarlos-postulacion.png` | Sesión real de Giancarlos en producción: CP-050 (02:32 → 00:43, −71,7 % y detección de `cv-10` omitida a mano), CP-049 (SUS 90,0) y flujo de postulante | CP-048, CP-049, CP-050 | `docs/evidencias/usabilidad/` |
