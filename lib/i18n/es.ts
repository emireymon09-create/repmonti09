import type { Dictionary } from './en'

/**
 * Español (rioplatense, con voseo: es el de la casa). Tipado contra las
 * claves de en.ts — una clave que falte o sobre acá es un error de tipos.
 * Vocabulario el del resto del proyecto: toma, biberón, lactancia, pañal,
 * sueño, extracción, crecimiento, turno.
 */
export const es: Dictionary = {
  // ------------------------------------------------------------ shared
  'common.loading': 'Cargando…',
  'common.save': 'Guardar',
  'common.saving': 'Guardando…',
  'common.cancel': 'Cancelar',
  'common.edit': 'Editar',
  'common.delete': 'Borrar',
  'common.saved': 'Guardado',
  'common.deleted': 'Borrado',
  'common.notes': 'Notas',
  'common.notesOptional': 'Notas (opcional)',
  'common.timeItHappened': 'Hora en que pasó',
  'common.notSyncedYet': 'Todavía sin sincronizar',
  'common.queued': 'Guardado en este dispositivo — se sincroniza cuando vuelva la conexión',
  'common.couldNotSave': 'No se pudo guardar — {error}',
  'common.couldNotDelete': 'No se pudo borrar — {error}',
  'common.couldNotSync': 'No se pudo sincronizar — {error}',
  'common.offlineNotStored': 'Sin conexión, y este dispositivo no pudo guardarlo',
  'common.started': 'Empezó',
  'common.ended': 'Terminó',

  'unit.oz': 'oz',
  'unit.ml': 'ml',

  'side.left': 'izquierdo',
  'side.right': 'derecho',
  'side.both': 'ambos',
  'sideButton.left': 'Izquierdo',
  'sideButton.right': 'Derecho',
  'sideButton.both': 'Ambos',
  'diaper.wet': 'mojado',
  'diaper.dirty': 'sucio',
  'diaper.both': 'mojado y sucio',
  'diaperButton.wet': 'Mojado',
  'diaperButton.dirty': 'Sucio',
  'diaperButton.both': 'Ambos',
  'feedingType.bottle': 'biberón',
  'feedingType.solid': 'sólido',
  'feedingType.nursing': 'pecho',
  'feedingButton.bottle': 'Biberón',
  'feedingButton.solid': 'Sólido',
  'feedingButton.nursing': 'Pecho',
  'apptType.checkup': 'Control',
  'apptType.vaccine': 'Vacuna',
  'apptType.sick_visit': 'Consulta por enfermedad',
  'apptType.other': 'Otro',

  // ------------------------------------------------------------ time (lib/format.ts)
  'time.never': 'nunca',
  'time.justNow': 'recién',
  'time.minsAgo': 'hace {m} min',
  'time.hoursMinsAgo': 'hace {h} h {m} min',
  'time.hoursAgo': 'hace {h} h',
  'duration.underMinute': 'menos de un minuto',
  'duration.mins': '{m} min',
  'duration.hoursMins': '{h} h {m} min',
  'duration.hours': '{h} h',
  'due.now': 'toca ahora',
  'due.in': 'en {span}',
  'due.overdue': '{span} de atraso',
  'span.hoursMins': '{h} h {m} min',
  'span.mins': '{m} min',
  'age.days': { one: '{count} día', other: '{count} días' },
  'age.weeks': { one: '{count} semana', other: '{count} semanas' },
  'age.months': { one: '{count} mes', other: '{count} meses' },
  'growth.errNumbers': 'El peso y la talla tienen que ser números.',
  'growth.errEmpty': 'Ingresá un peso, una talla o los dos.',

  // ------------------------------------------------------------ activity feed (lib/db.ts)
  'activity.notSynced': 'sin sincronizar',
  'activity.bottle': 'Biberón',
  'activity.solids': 'Sólidos',
  'activity.nursingFeed': 'Pecho (anotado como toma)',
  'activity.nursed': 'Tomó pecho · {side}',
  'activity.sideDetail.left': 'Lado izquierdo',
  'activity.sideDetail.right': 'Lado derecho',
  'activity.diaperDetail.wet': 'Mojado',
  'activity.diaperDetail.dirty': 'Sucio',
  'activity.diaperDetail.both': 'Mojado y sucio',
  'activity.diaper': 'Pañal · {type}',
  'activity.woke': 'Se despertó',
  'activity.wokeDetected': 'Se despertó (detectado)',
  'activity.inProgress': 'en curso',
  'activity.nursingNow': 'Lactancia · {side}',
  'activity.asleep': 'Dormida',
  'activity.asleepDetected': 'Dormida (detectada)',
  'activity.pumped': 'Extracción · {side}',
  'activity.pumpSide.left': 'Lado izquierdo',
  'activity.pumpSide.right': 'Lado derecho',
  'activity.pumpSide.both': 'Los dos lados',

  // ------------------------------------------------------------ nav + settings
  'nav.today': 'Hoy',
  'nav.milk': 'Leche',
  // "Crecimiento" no entra en la barra inferior de 320px; el título de la
  // página sí lo dice completo.
  'nav.growth': 'Medidas',
  'nav.doctor': 'Médico',
  'nav.history': 'Historial',
  'nav.settings': 'Ajustes',
  // La barra inferior del teléfono son dos ítems: Hoy y este. Adentro están
  // todas las demás pantallas y los ajustes: es un menú, no un engranaje.
  'nav.menu': 'Menú',
  'nav.feeding': 'Comida',
  'nav.diapers': 'Pañales',
  'nav.sleep': 'Sueño',
  // "Estadísticas" no entra en la barra inferior; el título de la página sí lo
  // dice completo. Mismo criterio que "Medidas" por "Crecimiento".
  'nav.statistics': 'Datos',
  'menu.versionHistory': 'Versión {version} — historial de versiones',
  'menu.theme': 'Tema',
  'theme.light': 'Claro',
  'theme.dark': 'Oscuro',
  'theme.system': 'Sistema',
  'menu.language': 'Idioma',
  'language.system': 'Sistema',
  'language.en': 'English',
  'language.es': 'Español',
  'menu.signOut': 'Cerrar sesión',
  'menu.nursingAlerts': 'Avisos de lactancia',
  'settings.title': 'Ajustes',
  'settings.account': 'Cuenta',
  'settings.signOutNote': 'Cierra la sesión en este dispositivo y apaga sus avisos de lactancia.',
  'settings.signOutOffline':
    'Cierra la sesión en este dispositivo. Sin conexión, los avisos siguen prendidos hasta que vuelva.',
  'alerts.off': 'Apagados',
  'alerts.on': 'Prendidos',
  'alerts.about': 'Avisa en este dispositivo cuando una toma pasa los {minutes} min.',
  'alerts.turningOn': 'Prendiendo los avisos…',
  'alerts.turningOff': 'Apagando los avisos…',
  'alerts.unsupported':
    'Este navegador no puede recibir notificaciones, así que acá no se pueden prender los avisos.',
  'alerts.install':
    'En iPhone y iPad los avisos necesitan la app instalada: Compartir → Agregar a inicio, y abrí Amelia desde ahí.',
  'alerts.denied':
    'Las notificaciones de Amelia están bloqueadas en este navegador. Permitilas en la configuración del sitio y prendé los avisos.',
  'alerts.notGranted': 'No se permitieron las notificaciones, así que los avisos siguen apagados.',
  'alerts.noWorker':
    'La app todavía no está lista para avisos en este dispositivo. Recargá y probá de nuevo.',
  'alerts.couldNotTurnOn': 'No se pudieron prender los avisos — {error}',
  'alerts.couldNotTurnOff': 'No se pudieron apagar los avisos — {error}',
  'alerts.couldNotUpdate': 'No se pudieron pasar los avisos a este idioma — {error}',
  'alerts.unavailable':
    'Los avisos todavía no están configurados en este servidor, así que no se pueden prender.',
  'alerts.unknown':
    'No se pudo confirmar con el servidor si los avisos están prendidos en este dispositivo. Tocá Prendidos para reintentar, o Apagados para apagarlos acá.',
  'alerts.couldNotCheck': 'No se pudieron revisar los avisos — {error}',
  'push.nursingLong.title': 'Toma de {minutes} min',
  'push.nursingLong.body':
    '{name} · lado {side} · empezó hace {minutes} min. Si ya terminó, parala en Hoy.',

  // ------------------------------------------------------------ sync bar
  'sync.offline': 'Sin conexión. Lo que registres queda guardado en este dispositivo.',
  'sync.syncing': {
    one: 'Sincronizando {count} registro…',
    other: 'Sincronizando {count} registros…',
  },
  'sync.toSync': {
    one: 'Falta sincronizar {count} registro.',
    other: 'Faltan sincronizar {count} registros.',
  },
  'sync.offlinePending': {
    one: 'Sin conexión · {count} registro guardado en este dispositivo, todavía sin sincronizar.',
    other:
      'Sin conexión · {count} registros guardados en este dispositivo, todavía sin sincronizar.',
  },
  'sync.showingSaved':
    'Sin conexión: mostrando lo que vio este dispositivo la última vez que tuvo conexión ({when}).',
  'sync.discard': 'Descartar este registro',
  'sync.rejected': 'Se frenó en: {what}, guardado en este dispositivo {when}.',
  'sync.discardConfirm':
    '¿Descartar “{what}”? El servidor lo rechazó y nunca llegó, así que se pierde para siempre.',
  'sync.discardConfirmEdits': {
    one: '¿Descartar “{what}” y el cambio que le hiciste después? El servidor lo rechazó y nunca llegó, así que se pierden para siempre.',
    other:
      '¿Descartar “{what}” y los {count} cambios que le hiciste después? El servidor lo rechazó y nunca llegó, así que se pierden para siempre.',
  },
  'sync.what.insert': '{thing} (alta)',
  'sync.what.update': '{thing} (edición)',
  'sync.what.delete': '{thing} (borrado)',
  'sync.discardConfirmDelete':
    '¿Descartar “{what}”? El servidor lo rechazó, así que el registro no se borra y vuelve a aparecer.',
  'sync.thing.feedings': 'Toma',
  'sync.thing.diaper_changes': 'Pañal',
  'sync.thing.nursing_sessions': 'Lactancia',
  'sync.thing.sleep_sessions': 'Sueño',
  'sync.thing.pumping_sessions': 'Extracción',
  'sync.thing.growth_measurements': 'Medida',
  'sync.thing.doctor_appointments': 'Turno',
  'sync.thing.babies': 'Perfil del bebé',
  'sync.thing.other': 'Registro',
  'sync.thing.milk_discards': 'Leche desechada',
  'sync.nothingSaved':
    'Sin conexión: todavía no hay datos guardados en este dispositivo. Van a aparecer cuando vuelva la conexión.',

  // ------------------------------------------------------------ no baby
  'noBaby.lead': 'Todavía no hay un perfil de bebé para tu cuenta.',
  'noBaby.note1':
    'Agregá una fila en Supabase (Table Editor > babies). Antes, tu usuario tiene que estar en',
  'noBaby.note2': 'con el mismo',
  'noBaby.note3': '; si no, la política de RLS te la oculta.',

  // ------------------------------------------------------------ login
  'login.email': 'Correo electrónico',
  'login.password': 'Contraseña',
  'login.signingIn': 'Entrando…',
  'login.signIn': 'Entrar',
  'login.createAccount': 'Crear cuenta',
  'login.toSignUp': '¿No tenés cuenta? Creá una',
  'login.toSignIn': '¿Ya tenés cuenta? Entrá',
  'login.invalidCredentials': 'El correo o la contraseña no son correctos.',

  // ------------------------------------------------------------ dashboard
  'dash.couldNotLoad': 'No se pudo cargar el día — {error}',
  'dash.couldNotSaveLabel': 'No se pudo guardar ({label}) — {error}',
  'dash.loggedLabel': 'Registrado: {label}{when}',
  'dash.queuedLabel': 'Guardado en este dispositivo: {label}{when} — se sincroniza después',
  'dash.forTime': ' a las {time}',
  'dash.label.bottle': 'biberón',
  'dash.label.nursingLeft': 'pecho izquierdo',
  'dash.label.nursingRight': 'pecho derecho',
  'dash.label.nursingEnd': 'fin de la toma de pecho',
  'dash.label.diaper': 'pañal ({type})',
  'dash.label.sleepStart': 'se durmió',
  'dash.label.sleepEnd': 'se despertó',
  'dash.birthWeightNote': 'Peso al nacer',
  'dash.expecting': 'Esperando a {name}',
  'dash.notBornYet': 'Todavía no nació',
  'dash.notBornNote':
    'Los registros, el reloj de tomas, el crecimiento: todo se activa en cuanto guardes su fecha de nacimiento acá abajo. No se pierde nada; simplemente empieza a contar desde ahí.',
  'dash.birthDate': 'Fecha de nacimiento',
  'dash.lbOptional': 'lb (opcional)',
  'dash.inOptional': 'in (opcional)',
  'dash.birthWeightLb': 'Peso al nacer, libras',
  'dash.birthWeightOz': 'Peso al nacer, onzas',
  'dash.birthHeightIn': 'Talla al nacer, pulgadas',
  'dash.shesHere': '¡Ya nació! 🎉',
  'dash.sideActive': 'Lado {side}',
  'dash.stopNursing': 'Terminar la toma',
  'dash.startOn': 'La próxima, empezá por el {side}',
  'dash.nextFeeding': 'Próxima toma {time} · {due}',
  'dash.bottle': 'Biberón',
  'dash.detected': 'Detectado',
  'dash.asleep': 'Dormida',
  'dash.shesAwake': 'Se despertó',
  'dash.noSleep': 'Todavía no hay sueño registrado',
  'dash.nextNap': 'Próxima siesta ~{time} · {due}',
  'dash.startSleep': 'Se durmió',

  'dash.noFeedings': 'Todavía no hay tomas',
  'dash.noDiapers': 'Todavía no hay pañales',
  'dash.empty': 'Acá arranca el registro',
  'dash.emptyHint':
    'Tocá un botón de arriba: la primera toma, el primer pañal o el primer sueño aparecen en estas tarjetas y los totales empiezan a llenarse.',
  'dash.detailsFor': '{section}: totales y registro',
  'dash.label.sleep': 'sueño',
  'legend.breast': 'pecho ({side})',
  'amountUnit.label': 'Unidad de esta cantidad',
  'offset.hint': '¿Empezó antes de que tocaras el botón? Restale esos minutos.',
  'offset.minutes': 'min',
  'offset.apply': 'Correr el inicio',
  'offset.ariaNursing': 'Minutos para correr el inicio de la toma hacia atrás',
  'offset.ariaSleep': 'Minutos para correr el inicio del sueño hacia atrás',
  'offset.moved': 'Inicio corrido {minutes} min hacia atrás',
  'offset.notNumber': 'Los minutos tienen que ser un número.',
  'offset.notPositive': 'Poné cuántos minutos antes empezó: más de cero.',
  'offset.tooLong': 'Eso es más de {max} minutos de una. Corregí el inicio desde el registro.',
  'offset.tooFarBack':
    'Eso dejaría el inicio hace más de {hours} horas. Corregilo desde el registro.',
  'offset.alreadyEnded':
    'Esa sesión ya terminó en otro lado. Corregí su inicio desde el registro de la sección.',
  'offset.gone': 'Esa sesión ya no está. Recargá la página para ver qué pasó con ella.',

  // ------------------------------------------------------------ secciones (/feeding, /diapers, /sleep)
  'section.feeding': 'Comida',
  'section.diaper': 'Pañal',
  'section.sleep': 'Dormir',
  'category.couldNotLoad': 'No se pudo cargar esta página — {error}',
  'category.removeConfirm':
    '¿Borrar este registro? Deja de contar en los totales; no cambia nada más.',
  'category.entries': 'Todos los registros',
  'kpi.last24h': 'Últimas 24 horas',
  'kpi.feedings': 'Tomas',
  'kpi.breast': 'Pecho',
  'kpi.bottleVolume': 'Total en biberón',
  'kpi.breastTime': 'Tiempo al pecho',
  'kpi.diapers': 'Pañales',
  'kpi.slept': 'Tiempo dormida',
  'kpi.naps': 'Siestas',
  'kpi.includesPending': 'Estos totales incluyen registros que todavía no se sincronizaron.',
  'past.title': 'Registrar uno pasado',
  'past.save': 'Registrar',
  'past.needTime': 'Elegí la hora en que pasó.',
  'past.inFuture': 'Esa hora todavía no llegó.',
  'past.endBeforeStart': 'El fin tiene que ser después del inicio.',
  'past.finished': 'Ya terminó',
  'past.stillGoing': 'Sigue en curso',
  'past.stillGoingHint': 'Queda en curso desde la hora que elijas. Paralo desde Hoy.',
  'past.alreadyNursing': 'Ya hay una lactancia en curso. Primero parala desde Hoy.',
  'past.alreadySleeping': 'Ya hay un sueño en curso. Primero paralo desde Hoy.',

  // ------------------------------------------------------------ milk
  'milk.title': 'Leche',
  'milk.couldNotLoad': 'No se pudieron cargar las sesiones — {error}',
  'milk.amountNotNumber': 'La cantidad tiene que ser un número.',
  'milk.amountTooSmall':
    'Es demasiado poco para guardarlo en un biberón. Dejalo vacío si no salió leche.',
  'milk.logged': 'Sesión registrada',
  'milk.removeConfirm': '¿Borrar esta sesión? Su leche también sale de lo que hay.',
  'milk.removeConfirmLegacy':
    '¿Borrar esta sesión? Se registró antes de que la leche se guardara por extracción, así que lo que hay no cambia.',
  'milk.removeConfirmNoMilk':
    '¿Borrar esta sesión? No tiene cantidad, así que lo que hay no cambia.',
  'milk.logTitle': 'Registrar una extracción',
  'milk.when': 'Cuándo (si no la cambiás, ahora)',
  'milk.logSession': 'Registrar sesión',
  'milk.inStash': 'Lo que hay',
  'milk.empty': 'Todavía no hay sesiones registradas.',
  'milk.noAmount': 'Sin cantidad',
  'milk.editInHistory': 'Corregí o borrá una extracción en el Historial',
  'milk.sessions': 'Extracciones',
  'milk.live.title': 'Extraer ahora',
  'milk.live.start': 'Empezar',
  'milk.live.running': 'Desde las {time}',
  'milk.live.finish': 'Terminar y registrar',
  'milk.live.cancel': 'Descartar cronómetro',
  'milk.live.cancelConfirm': '¿Parar el cronómetro sin registrar nada?',
  'milk.live.hint':
    'El cronómetro sigue corriendo en este dispositivo aunque recargues. El otro teléfono no lo ve.',
  'milk.sidesHint': 'Cada pecho por separado. Si un lado no dio nada, dejalo vacío.',
  'milk.left': 'Izquierdo, {unit}',
  'milk.right': 'Derecho, {unit}',
  'milk.sidesLine': 'Izquierdo {left} · Derecho {right}',
  'milk.stashNote': 'Solo leche materna, de extracciones que todavía se pueden usar.',
  'milk.stashPending': 'Incluye registros que todavía no se sincronizaron.',
  'milk.noContainers': 'Todavía no hay leche guardada.',
  'milk.containerLine': '{label} · quedan {amount}',
  'milk.expires': 'Usar antes del {when}',
  'milk.rulesHint': 'Cuánto dura la leche se cambia en Ajustes → Conservación de la leche.',
  'milk.nothingSaved': 'Sin conexión, y todavía no hay nada guardado en este dispositivo.',
  'milk.servedNote': 'Ya se sirvieron {amount} de acá',
  'milk.legacyHint':
    'Registrada antes de que izquierdo y derecho fueran por separado: su total de {amount} queda como está, salvo que escribas los lados.',
  'milk.deletedPending': 'Borrada en este dispositivo — sin sincronizar todavía.',
  'milk.bottleNeeded': 'Elegí en qué biberón quedó.',
  'milk.discardedLine': 'Leche desechada · {label} · {amount}',
  'milk.startedDiscardedLine': 'Biberón empezado desechado · {amount}',
  'milk.leftUnit': 'Unidad del izquierdo',
  'milk.rightUnit': 'Unidad del derecho',
  'milk.bottle': 'Biberón',
  'milk.bottlePick': '¿En qué biberón quedó? Los que tienen leche no se pueden elegir.',
  'milk.slotFree': 'Libre',
  'milk.slotTaken': 'Tiene {amount} · {when}',
  'milk.slotJustTaken': 'Recién ocupado desde otro teléfono',
  'milk.outOfRange': 'fuera de M1–M{n}',
  'milk.bottlesUnknown':
    'Sin conexión: no se sabe qué biberones están ocupados. Si elegís uno ocupado, te va a avisar al sincronizar.',
  'milk.bottlesFromSaved':
    'Sin conexión: los biberones como los vio este teléfono {when}. El otro teléfono puede haber usado alguno desde entonces.',
  'milk.loggedIn': 'Sesión registrada en {label}.',
  'milk.queuedIn': 'Guardada en este dispositivo en {label} — sin sincronizar todavía.',
  'milk.storedAt': 'En el refri desde {when}',
  'milk.expiredShort': 'Caducada',
  'milk.discard': 'Desechar',
  'milk.discardAria': 'Desechar {label}',
  'milk.discardConfirm':
    '¿Desechar {label} ({amount})? Se anota como leche tirada y el biberón queda libre.',
  'milk.discardedOk': '{label} desechada — el biberón quedó libre.',
  'milk.discardedTotal': 'Leche desechada',
  'milk.discardedNote': 'Leche caducada que se tiró con “Desechar”, toda hasta hoy.',
  'milk.notReturned':
    '{amount} no volvió a {label}: ese biberón se desechó o ya tiene otra extracción.',
  'milk.notReturnedReused': '{amount} no vuelve a {label}: ese biberón ya tiene otra extracción.',
  'milk.notReturnedDiscarded': '{amount} no vuelve a {label}: se desechó.',
  'milk.notReturnedGone': '{amount} no vuelve a {label}: esa extracción ya no existe.',
  'milk.notReturnedCombined':
    '{amount} no vuelve a {label}: se pasó a otro biberón, así que está vacío.',
  'milk.byThisPhone': 'Según lo que sabe este teléfono: {text}',

  // ------------------------------------------------------------ bottle (0014)
  'bottle.formulaPart': 'fórmula {amount}',
  'bottle.leftoverPart': 'sobró {amount}',
  'bottle.panelTitle': 'Biberón',
  'bottle.planFormula': '{amount} de fórmula',
  'bottle.stashLeft': 'Leche materna que queda: {amount}',
  'bottle.logAsIs': 'Registrar tal cual',
  'bottle.changeHint':
    'O cambialo — cualquier extracción, cualquier cantidad — y registrá los cambios:',
  'bottle.logChanges': 'Registrar con cambios',
  'bottle.close': 'Cerrar',
  'bottle.pickContainer': 'Elegí una extracción para cada fila de leche, o quitá la fila.',
  'bottle.sameTwice': '{label} está en dos filas. Dejala en una sola.',
  'bottle.amountFor': '¿Cuánto de {label}?',
  'bottle.notEnough': 'A {label} le quedan solo {amount}.',
  'bottle.formulaNotNumber': 'La fórmula tiene que ser un número.',
  'bottle.empty': 'Este biberón todavía no tiene nada.',
  'bottle.noMilk': 'No hay leche materna que se pueda usar ahora — va todo de fórmula.',
  'bottle.containerAria': 'Fila de leche {n}: extracción',
  'bottle.chooseContainer': 'Extracción…',
  'bottle.containerOption': '{label} · quedan {amount}',
  'bottle.amountAria': 'Fila de leche {n}: cantidad, {unit}',
  'bottle.planChanged': 'La sugerencia cambió mientras editabas.',
  'bottle.startOver': 'Empezar de nuevo desde ahí',
  'bottle.removeConfirm':
    '¿Borrar esta toma? La leche que salió vuelve a cada extracción; la fórmula simplemente deja de contar.',
  'bottle.removeRow': 'Quitar',
  'bottle.addRow': '+ Agregar fila',
  'bottle.formula': 'Fórmula',
  'bottle.total': 'En total: {amount}',
  'bottle.leftover': 'Sobró (opcional)',
  'bottle.leftoverHint':
    'Lo que no tomó. Es solo para las estadísticas: no vuelve a ningún biberón.',
  'bottle.leftoverAria': 'Sobró, {unit}',
  'bottle.leftoverUnit': 'Unidad de lo que sobró',
  'bottle.leftoverTooMuch': 'Sobró más de lo que se sirvió.',
  'bottle.leftoverNotNumber': 'Lo que sobró tiene que ser un número.',
  'bottle.editTitle': 'Corregir esta toma',
  'bottle.editMilk': 'Leche materna, {unit}',
  'bottle.editFormula': 'Fórmula, {unit}',
  'bottle.milkNotNumber': 'La leche materna tiene que ser un número.',
  'bottle.editPlan': 'Al guardar:',
  'bottle.editReturns': 'Vuelve {amount} a {label}',
  'bottle.editTakes': 'Sale {amount} de {label}',
  'bottle.editNoMilkChange': 'La leche materna no cambia.',
  'bottle.estimated': '≈ {milk} de leche + {formula} de fórmula (estimado)',
  'bottle.estimatedHint':
    'Estimado con las extracciones anotadas en ese momento: esta toma es de antes de que la leche se contara por biberón. No se edita y no cambia lo que hay.',

  // ------------------------------------------------------------ milk storage (0014)
  'milkRules.title': 'Conservación de la leche',
  'milkRules.note':
    'Las reglas del pediatra, para toda la familia. Cada extracción nueva toma de acá su fecha límite al guardarse.',
  'milkRules.room': 'A temperatura ambiente',
  'milkRules.fridge': 'En el refrigerador',
  'milkRules.freezer': 'En el congelador',
  'milkRules.hours': 'horas',
  'milkRules.days': 'días',
  'milkRules.months': 'meses',
  'milkRules.problem.empty': '“{field}” no puede quedar vacío.',
  'milkRules.problem.number': '“{field}” tiene que ser un número.',
  'milkRules.problem.whole': '“{field}” tiene que ser una cantidad entera de meses.',
  'milkRules.problem.range': '“{field}” tiene que ser más de 0 y como mucho {max}.',
  'milkRules.offline': 'Estás sin conexión. No se guardó nada — probá de nuevo cuando vuelva.',
  'milkRules.saved': 'Guardado para toda la familia.',
  'milkRules.couldNotSave': 'No se pudo guardar — {error}',
  'milkRules.couldNotLoad': 'No se pudieron cargar las reglas de conservación — {error}',
  'milkRules.bottles': 'Biberones de leche',
  'milkRules.bottlesUnit': 'biberones',
  'milkRules.bottlesHint': 'Cuántos biberones reusables hay. Leche ofrece de M1 hasta este número.',
  'milkRules.problem.bottles': '“{field}” tiene que ser un número entero de {min} a {max}.',
  'milkRules.bottlesAbove':
    '{labels} todavía tienen leche: se siguen viendo hasta que se usen o se desechen.',

  // ------------------------------------------------------------ milk errors (0014)
  'milkError.overdraw':
    'A {label} no le queda tanta leche — puede que alguien acabe de servir de ahí. Elegí de nuevo.',
  'milkError.containerUnusable':
    '{label} no se puede usar para este biberón: se borró, se terminó o ya había caducado a esa hora. Elegí otra.',
  'milkError.containerUnknown':
    'Una de las extracciones de este biberón ya no existe o no es de este bebé. Elegí de nuevo.',
  'milkError.alreadyServed':
    'De {label} ya se sirvió leche. Primero borrá esas tomas; después se puede cambiar esta sesión.',
  'milkError.servedExceedsAmount':
    'De {label} ya se sirvió más que eso. La cantidad no puede quedar por debajo de lo servido.',
  'milkError.idempotencyConflict':
    'Esto ya se guardó con otros datos. Borralo y registralo de nuevo.',
  'milkError.rpcOnly':
    'Este cambio se hace desde la versión nueva de la app. Recargá y probá de nuevo.',
  'milkError.badInput':
    'Algo de este registro no es válido. Revisá las cantidades y probá de nuevo.',
  'milkError.babyNotFound': 'Este bebé no figura en tu familia en el servidor.',
  'milkError.notSignedIn': 'Se cerró tu sesión. Volvé a entrar y probá de nuevo.',
  'milkError.sessionGone':
    'Esa sesión ya no existe; puede que se haya borrado desde otro teléfono.',
  'milkError.bottleTaken':
    'El biberón {label} ya tiene leche de otra extracción — puede que otro teléfono lo acabe de usar. No se guardó nada: elegí otro biberón.',
  'milkError.bottleTakenQueued':
    'El biberón {label} ya tiene leche de otra extracción — lo usó otro teléfono, o este lo eligió sin conexión. Esta sesión nunca llegó al servidor: tocá “Descartar este registro” y registrala de nuevo en otro biberón.',

  // ------------------------------------------------------------ milk errors (0015)
  'milkError.notExpired':
    'Según el servidor, la leche de {label} todavía no venció. No se desechó nada.',
  'milkError.notExpiredUnknown':
    'Según el servidor, esta leche todavía no venció. No se desechó nada.',
  'milkError.notEnough':
    'A esa hora no había tanta leche materna que se pudiera usar — solo {amount}. No se cambió nada.',
  'milkError.notEnoughUnknown':
    'A esa hora no había tanta leche materna que se pudiera usar. No se cambió nada.',
  'milkError.editConflict':
    'Esta toma se cambió desde otro teléfono mientras la editabas. No se guardó nada: abrila de nuevo para ver cómo quedó.',
  'milkError.futureTime': 'Esa hora todavía no llegó. Revisá la hora y probá de nuevo.',
  'milkError.feedingGone': 'Esa toma ya no existe; puede que se haya borrado desde otro teléfono.',
  'milkError.notInventory':
    'Esta toma es de antes de que la leche se contara por biberón: acá no se puede cambiar su leche ni su fórmula. Sí la hora, el total y la nota.',
  'milkError.invariantBroken':
    'Las cuentas de la leche no cierran en el servidor. No se cambió nada: avisale a quien se ocupa de la app.',

  // ------------------------------------------------------------ errores de leche (0016)
  'milkError.notCold':
    '{label} todavía se está enfriando. Solo se combina leche fría: esperá, o marcala como fría si ya la revisaste.',
  'milkError.notColdUnknown':
    'Uno de estos biberones todavía se está enfriando. Solo se combina leche fría. No se combinó nada.',
  'milkError.combineConflict':
    'Estos biberones cambiaron desde otro teléfono mientras los combinabas. No se combinó nada: miralos de nuevo.',
  'milkError.combineUnusable':
    '{label} ya no se puede combinar: se usó, se combinó o se borró, quizás desde otro teléfono, o venció. No se combinó nada: mirá los biberones de nuevo.',
  'milkError.combineUsed':
    'Ya se usó leche de {label} después de combinar, así que la combinación no se puede deshacer.',
  'milkError.combined':
    '{label} está combinado con otro biberón. Deshacé la combinación primero; después se puede cambiar o borrar esta extracción.',
  'milkError.startedNotExpired':
    'Según el servidor, el biberón empezado todavía sirve: no pasaron {minutes} min. No se desechó nada.',
  'milkError.formulaNotExpired':
    'Según el servidor, esta Similac todavía no cumplió {hours} h abierta. No se desechó nada.',

  // ------------------------------------------------------------ operaciones de leche en cola (0016)
  'sync.op.milk_combine': 'Combinar biberones',
  'sync.op.milk_uncombine': 'Deshacer combinación',
  'sync.op.milk_mark_cold': 'Leche marcada como fría',
  'sync.op.discard_started_bottle': 'Biberón empezado desechado',
  'sync.op.formula_add': 'Compra de fórmula',
  'sync.op.formula_open': 'Similac abierta',
  'sync.op.formula_finish': 'Similac terminada',
  'sync.op.formula_void': 'Similac borrada',

  // ------------------------------------------------------------ receta (0016)
  'recipe.milkPart': '{amount} de leche',
  'recipe.formulaPart': '{amount} de Similac',
  'recipe.next': 'Próximo biberón: {text}',
  'recipe.cryTopUp': 'Para completar: pasaron menos de 2 h desde la última toma.',
  'recipe.cry': 'Si llora',
  'recipe.cryHint': 'Poco después de una toma propone solo {amount} más.',
  'recipe.fixedFormula': 'Fórmula fija (opcional)',
  'recipe.fixedFormulaAria': 'Fórmula fija, {unit}',
  'recipe.fixedFormulaUnit': 'Unidad de la fórmula fija',
  'recipe.fixedFormulaBad': 'La fórmula fija tiene que ser un número. No se tiene en cuenta.',
  'recipe.feedsCovered': {
    one: 'La leche fría alcanza para {count} toma así.',
    other: 'La leche fría alcanza para {count} tomas así.',
  },
  'recipe.cooling': '{amount} enfriando, lista ~{time}',
  'recipe.formulaNoneOpen': 'No hay ninguna Similac abierta.',
  'recipe.openOne': 'Abrí una Similac',
  'recipe.formulaExpired': 'La Similac abierta está vencida.',
  'recipe.formulaExpiring': 'La Similac abierta vence pronto ({time}).',
  'recipe.formulaLow': 'Queda poca Similac: {amount}.',
  'recipe.coolingTag': 'Enfriando',
  'started.line': 'Sobró {amount} · sirve hasta {time}',
  'started.expired': 'Sobró {amount} · ya no sirve',
  'started.discard': 'Desechar',
  'started.discardAria': 'Desechar los {amount} que sobraron del biberón empezado',
  'started.discardConfirm':
    '¿Tirar lo que sobró del biberón empezado ({amount})? Ya pasó más de una hora.',
  'started.discarded': 'desecho del biberón empezado',
  'cooling.line': 'Enfriando · lista ~{time}',
  'cooling.markCold': 'Ya está fría',
  'cooling.markColdAria': '{label} ya está fría',
  'cooling.markedCold': '{label} marcada como fría.',
  'combine.title': 'Combinar biberones',
  'combine.hint':
    'Juntá biberones fríos y sin vencer en uno. Queda con la caducidad más temprana; los otros quedan libres.',
  'combine.needTwo': 'Para combinar hacen falta al menos dos biberones fríos y sin vencer.',
  'combine.pick': 'Biberones a combinar',
  'combine.target': 'Pasar todo a',
  'combine.option': '{label} · {amount} · vence {when}',
  'combine.submit': 'Combinar',
  'combine.pickMore': 'Elegí al menos dos biberones.',
  'combine.pickTarget': 'Elegí a qué biberón pasar todo.',
  'combine.confirm': {
    one: '¿Pasar {sources} a {target}? {target} queda con {amount} y vence {when}; {sources} queda libre.',
    other:
      '¿Pasar {sources} a {target}? {target} queda con {amount} y vence {when}; {sources} quedan libres.',
  },
  'combine.done': 'Listo: {sources} → {target}.',
  'combine.undo': 'Deshacer',
  'combine.undoAria': 'Deshacer la combinación en {label}',
  'combine.undone': 'Combinación deshecha.',
  'combine.undoConfirm': '¿Deshacer esta combinación? Cada biberón recupera su leche.',
  'combine.rowNote': 'Combinado con {sources}',
  'combine.activity': 'Combinado {sources} → {target} · {amount}',
  'formula.title': 'Similac',
  'formula.none': 'Todavía no hay Similac anotada.',
  'formula.closed': { one: '{count} cerrada', other: '{count} cerradas' },
  'formula.openWith': '1 abierta con {amount}',
  'formula.total': 'En total: {amount}',
  'formula.perDay': 'Unos {amount} por día (últimos 3 días).',
  'formula.daysLeft': {
    one: 'Alcanza para {count} día más o menos.',
    other: 'Alcanza para unos {count} días.',
  },
  'formula.openSince': 'Abierta {when} · usar hasta {until}',
  'formula.expiring': 'Vence pronto: {until}.',
  'formula.expired': 'Caducada',
  'formula.expiredNote': 'Lleva más de {hours} h abierta: hay que tirarla.',
  'formula.low': 'Queda poca: {amount} o menos. Hay que comprar.',
  'formula.overdrawn': 'De la abierta se dio más fórmula de la que tenía.',
  'formula.unassigned': '{amount} se dieron sin ninguna Similac abierta (no se descuentan).',
  'formula.open': 'Abrí una Similac',
  'formula.openReplaceConfirm': '¿Abrir otra Similac? La que está abierta queda como terminada.',
  'formula.opened': 'Similac abierta.',
  'formula.buy': 'Anotar compra',
  'formula.buyCount': 'Botellas de {size}',
  'formula.buyBad': 'Las botellas tienen que ser un número entero de {min} a {max}.',
  'formula.bought': { one: '{count} Similac anotada.', other: '{count} Similac anotadas.' },
  'formula.empty': 'Se terminó',
  'formula.emptyConfirm': '¿Marcar la Similac abierta como terminada?',
  'formula.finished': 'Similac terminada.',
  'formula.discard': 'Desechar',
  'formula.discardConfirm': '¿Tirar la Similac vencida?',
  'formula.discarded': 'Similac vencida desechada.',
  'history.kind.started_discard': 'Biberón empezado desechado',
  'history.kind.combine': 'Combinado',
  'milkRules.unusedTitle': 'Todavía no se usan',
  'milkRules.unusedNote':
    'Hoy toda la leche se cuenta en el refri. Estos dos valores quedan guardados para más adelante y se pueden editar igual.',

  // ------------------------------------------------------------ growth
  'growth.title': 'Crecimiento',
  'growth.couldNotLoad': 'No se pudieron cargar las medidas — {error}',
  'growth.saved': 'Medida guardada',
  'growth.couldNotSaveChange': 'No se pudo guardar el cambio — {error}',
  'growth.updated': 'Medida actualizada',
  'growth.removeConfirm':
    '¿Borrar la medida del {date}? Deja de contar para la curva de crecimiento.',
  'growth.couldNotRemove': 'No se pudo borrar — {error}',
  'growth.removed': 'Medida borrada',
  'growth.new': 'Nueva medida',
  'growth.dateMeasured': 'Fecha de la medición',
  'growth.saveMeasurement': 'Guardar medida',
  'growth.empty': 'Todavía no hay medidas',
  'growth.emptyHint':
    'Guardá la primera acá arriba —peso y talla— y cada visita que venga después se va a ir apilando acá, con cuánto creció en el medio.',
  'growth.editing': 'Editando · {date}',
  'growth.saveChanges': 'Guardar cambios',
  'growth.sinceLast': '{change} desde la última visita',
  'growth.weightLb': 'Peso, libras',
  'growth.weightOz': 'Peso, onzas',
  'growth.heightIn': 'Talla, pulgadas',
  'growth.weightKg': 'Peso, kilos',
  'growth.heightCm': 'Talla, centímetros',

  // ------------------------------------------------------------ doctor
  'doctor.title': 'Médico',
  'doctor.couldNotLoad': 'No se pudieron cargar los turnos — {error}',
  'doctor.needTitle': 'Ponele un título al turno.',
  'doctor.needWhen': 'Elegí una fecha y una hora.',
  'doctor.saved': 'Turno guardado',
  'doctor.couldNotUpdate': 'No se pudo actualizar — {error}',
  'doctor.add': '+ Agregar',
  'doctor.new': 'Nuevo turno',
  'doctor.titlePlaceholder': 'p. ej. control de los 2 meses',
  'doctor.titleLabel': 'Título',
  'doctor.type': 'Tipo de turno',
  'doctor.dateTime': 'Fecha y hora',
  'doctor.doctorOptional': 'Médico (opcional)',
  'doctor.doctor': 'Médico',
  'doctor.saveAppointment': 'Guardar turno',
  'doctor.storedHere':
    'Se guarda solo acá. Pasarlo al calendario compartido va a ser tarea del Hub más adelante.',
  'doctor.upcoming': 'Próximos',
  'doctor.nothingScheduled': 'Nada agendado.',
  'doctor.empty': 'Todavía no hay turnos',
  'doctor.emptyHint': 'Agendá el próximo control y te espera acá, con los anteriores abajo.',
  'doctor.past': 'Pasados',
  'doctor.markNotDone': 'Marcar como pendiente',
  'doctor.markDone': 'Marcar como hecho',

  // ------------------------------------------------------------ estadísticas (/statistics)
  'stats.title': 'Estadísticas',

  // ------------------------------------------------------------ history
  'history.title': 'Historial',
  'history.couldNotLoad': 'No se pudo cargar el historial — {error}',
  'history.amountNotNumber': 'La cantidad tiene que ser un número en {unit}.',
  'history.removeConfirm': '¿Borrar este registro del Historial? No cambia nada más.',
  'history.empty': 'Todavía no hay nada registrado.',
  'history.amountIn': 'Cantidad en {unit}',
  'history.kind.feeding': 'Toma',
  'history.kind.nursing': 'Lactancia',
  'history.kind.diaper': 'Pañal',
  'history.kind.sleep': 'Sueño',
  'history.kind.pumping': 'Extracción',
  'history.rowOptions': 'Opciones: {kind}, {time}',
  'history.kind.growth': 'Crecimiento',
  'history.kind.discard': 'Leche desechada',

  // ------------------------------------------------------------ version
  'version.title': 'Historial de versiones',
  'version.current': 'Versión actual',
  'version.notesLanguage': 'Las notas de cada versión están en inglés.',

  // ------------------------------------------------------------ tarjeta de próximo turno (/dashboard)
  'appt.next': 'Próximo turno',
  'appt.with': 'con {doctor}',
  'appt.open': 'Abrir Médico',
  'appt.inHours': { one: 'en {count} hora', other: 'en {count} horas' },
  'appt.inMinutes': { one: 'en {count} minuto', other: 'en {count} minutos' },

  // ------------------------------------------------------------ umbrales (/settings)
  'settings.schedule': 'Avisos de comida y siesta',
  'settings.scheduleNote':
    'Es de toda la familia, no de este dispositivo. La cuenta regresiva de Hoy usa estos valores, y sale un aviso cuando alguno se pasa.',
  'settings.feedEvery': 'Comer cada',
  'settings.napAfter': 'Siesta después de estar despierta',
  'settings.minutes': 'min',
  'settings.thresholdRange': 'Entre {min} y {max} minutos.',
  'settings.thresholdNotNumber': 'Tiene que ser un número entero de minutos.',
  'settings.thresholdOutOfRange': 'Tiene que estar entre {min} y {max} minutos.',
  'settings.thresholdSaved': 'Guardado para toda la familia.',
  'settings.thresholdCouldNotSave': 'No se pudo guardar — {error}',
  'settings.thresholdCouldNotLoad': 'No se pudieron cargar los avisos — {error}',
  'settings.thresholdOffline':
    'Sin conexión: como los comparte el otro padre, solo se pueden cambiar con conexión.',

  // ------------------------------------------------------------ feed de calendario (/settings)
  'calendar.feedName': 'Amelia — turnos',
  'calendar.title': 'Calendario sincronizado',
  'calendar.note':
    'Suscribí el calendario del teléfono o de la compu a los turnos médicos. El link es lo único que lo protege, así que tratalo como una contraseña: quien lo tenga ve los turnos (y nada más).',
  'calendar.none': 'Todavía no hay link.',
  'calendar.create': 'Crear el link',
  'calendar.rotate': 'Reemplazar el link',
  'calendar.rotateConfirm':
    '¿Reemplazar el link del calendario? El anterior deja de funcionar en el acto, y hay que apuntar al nuevo cada calendario que esté suscrito.',
  'calendar.showOnce':
    'Copialo ahora: se muestra una sola vez. Si lo perdés, reemplazalo por uno nuevo.',
  'calendar.copy': 'Copiar',
  'calendar.copied': 'Copiado',
  'calendar.createdOn': 'Link creado {when}.',
  'calendar.lastRead': 'Un calendario lo leyó {when}.',
  'calendar.neverRead': 'Todavía no lo leyó ningún calendario.',
  'calendar.couldNotCreate': 'No se pudo crear el link — {error}',
  'calendar.couldNotLoad': 'No se pudo consultar el link del calendario — {error}',
  'calendar.offline': 'Sin conexión: el link del calendario necesita conexión.',
  'calendar.howTo': 'En la app de calendario, agregá un calendario suscrito y pegá esta dirección.',

  // ------------------------------------------------------------ semana de vida
  'week.label': 'Semana de vida',
  'week.number': 'Semana {week}',
  'week.thisWeek': 'Semana {week} · esta',
  'week.range': '{start} – {end}',
  'week.previous': 'Semana anterior',
  'week.next': 'Semana siguiente',
  'week.noBirthDate': 'Todavía no está guardada su fecha de nacimiento',
  'week.noBirthDateHint':
    'Las semanas de vida se cuentan desde que nació, así que hace falta cargarla. Se carga en Hoy y esto se completa solo.',

  // ------------------------------------------------------------ estadísticas (/statistics)
  'stats.feeding': 'Comida',
  'stats.diapers': 'Pañales',
  'stats.sleep': 'Sueño',
  'stats.growth': 'Crecimiento',
  'stats.chartFeedings': 'Tomas por día, esta semana',
  'stats.chartDiapers': 'Pañales por día, esta semana',
  'stats.chartSleep': 'Horas de sueño por día, esta semana',
  'stats.chartWeight': 'Peso, todas las mediciones',
  'stats.noRows': 'Esta semana no se registró nada',
  'stats.noGrowth': 'Todavía no hay mediciones',
  'stats.dailyAverage': 'Promedio por día',
  'stats.latestWeight': 'Último peso',
  'stats.latestHeight': 'Última talla',
  'stats.since': 'Desde la anterior',
  'stats.couldNotLoad': 'No se pudieron cargar las estadísticas — {error}',
  'stats.chartSummary': '{title}. {values}',
  'stats.chartDayValue': '{day}: {value}',

  // ------------------------------------------------------------ los tres avisos programados
  'push.feedingOverdue.title': 'Hora de comer',
  'push.feedingOverdue.body':
    'Hace {minutes} min que {name} no come — se pasó de lo que configuraste. Registralo en Hoy cuando coma.',
  'push.napOverdue.title': 'Hora de la siesta',
  'push.napOverdue.body':
    '{name} lleva {minutes} min despierta — se pasó de lo que configuraste. Empezá la siesta desde Hoy.',
  'push.appointment.title': 'Turno mañana',
  'push.appointment.body': '{title} · en unas {hours} horas.',
}
