// Unidades 1–12 · Aula de Joao · Español B1 (España)
// reading: párrafos · vocab: [es, pt] · quiz: [pregunta, opciones, índice correcto]
// phrases: [es, pt] · cloze: [frase con ___, respuesta, pista]
const MODULES = [
{
id:"m01", cat:"Comunicación", title:"Presentarse al nuevo equipo",
desc:"Cómo presentarte, explicar tu puesto y tus objetivos en tu primera reunión en Madrid.",
reading:[
"Joao acaba de empezar como Business Development Manager para Europa en Proteos Biotech, una empresa biotecnológica española que fabrica enzimas recombinantes. El lunes tiene su primera reunión con el equipo comercial en la oficina de Madrid. Habla bien español, pero quiere sonar natural y profesional.",
"Empieza así: «Buenos días a todos. Soy Joao, soy brasileño y llevo varios años viviendo en Madrid. Antes trabajé en Bayer y en Sol-Millennium, siempre en salud y productos de consumo». Con el verbo «llevar» explica cuánto tiempo hace algo, una estructura muy típica en España.",
"Después habla de su función: «Mi trabajo es abrir mercados nuevos en Europa, buscar distribuidores y crear alianzas estratégicas. Voy a centrarme primero en Italia, Portugal y Alemania». Usa «ir a + infinitivo» porque son planes concretos.",
"Para terminar, se pone a disposición del equipo: «Me encantaría conocer vuestra experiencia con los clientes. Si necesitáis algo, podéis escribirme cuando queráis». En España, en un equipo de trabajo es normal tutear y usar «vosotros» para hablar al grupo."
],
vocab:[["llevar (tiempo)","estar há (tempo)"],["abrir mercados","abrir mercados"],["distribuidor","distribuidor"],["alianza","parceria / aliança"],["centrarse en","focar em"],["ponerse a disposición","colocar-se à disposição"],["tutear","tratar por você (tu)"],["vosotros","vocês (Espanha)"]],
quiz:[
["¿Qué expresa Joao con «llevo varios años viviendo en Madrid»?",["Que va a vivir en Madrid","Cuánto tiempo hace que vive en Madrid","Que vivió en Madrid hace años","Que quiere mudarse"],1],
["¿En qué países se va a centrar primero?",["Francia, Reino Unido y Suiza","Italia, Portugal y Alemania","Brasil, México y Argentina","Solo en España"],1],
["¿Por qué usa «vosotros» en la reunión?",["Porque es muy formal","Porque en España se usa para hablar a un grupo de forma cercana","Porque es un error","Porque habla con clientes"],1],
["¿Qué fabrica Proteos Biotech según el texto?",["Jeringas","Enzimas recombinantes","Medicamentos genéricos","Ropa deportiva"],1],
["«Podéis escribirme cuando queráis» es…",["una orden","una invitación abierta a contactarlo","una queja","una despedida definitiva"],1]
],
dictation:"Mi trabajo es abrir mercados nuevos en Europa, buscar distribuidores y crear alianzas estratégicas.",
phrases:[["Llevo varios años viviendo en Madrid.","Moro em Madri há vários anos."],["Antes trabajé en el sector de salud.","Antes trabalhei no setor de saúde."],["Voy a centrarme en Italia y Portugal.","Vou focar na Itália e em Portugal."],["Si necesitáis algo, escribidme.","Se precisarem de algo, me escrevam."]],
cloze:[["___ tres años trabajando en Madrid.","Llevo","verbo «llevar»"],["Voy a ___ en el mercado italiano.","centrarme","focar-me"],["Me ___ conocer vuestra experiencia.","encantaría","condicional de «encantar»"],["Si ___ algo, podéis escribirme. (vosotros)","necesitáis","necesitar, vosotros"]]
},
{
id:"m02", cat:"Cultura", title:"Trabajar en una empresa española",
desc:"Horarios, comidas, puentes y el ritmo de trabajo en España.",
reading:[
"En su primera semana, Joao nota algunas diferencias con Brasil. La jornada suele empezar a las nueve, pero la comida es tarde: entre las dos y las tres. Muchas empresas tienen «jornada intensiva» en verano, es decir, se trabaja de ocho a tres y la tarde queda libre.",
"Su compañera Lucía le explica: «Aquí la comida de trabajo es importante. Muchas veces se cierra un acuerdo en la sobremesa, no en la sala de reuniones». La sobremesa es el tiempo que se queda en la mesa charlando después de comer.",
"También aprende la palabra «puente». Si un festivo cae en jueves, mucha gente se toma el viernes libre y «hace puente». Antes de planificar una reunión con clientes españoles, conviene mirar el calendario de festivos de cada comunidad autónoma.",
"Por último, Lucía le da un consejo: «En agosto media España está de vacaciones. Si quieres cerrar algo antes del verano, tienes que moverte en junio». Joao lo apunta en su agenda para planificar el año comercial."
],
vocab:[["jornada","jornada / expediente"],["jornada intensiva","horário corrido (de verão)"],["comida","almoço (Espanha)"],["sobremesa","conversa depois da refeição"],["festivo","feriado"],["hacer puente","emendar o feriado"],["apuntar","anotar"],["conviene","convém"]],
quiz:[
["En España, «la comida» normalmente es…",["el desayuno","el almuerzo del mediodía, hacia las dos o las tres","la cena","un café rápido"],1],
["¿Qué es la «jornada intensiva»?",["Trabajar hasta tarde","Un horario continuo, por ejemplo de ocho a tres, típico del verano","Trabajar los fines de semana","Una reunión larga"],1],
["«Hacer puente» significa…",["construir algo","tomarse un día libre entre un festivo y el fin de semana","viajar en tren","cerrar un acuerdo"],1],
["Según Lucía, ¿cuándo conviene cerrar acuerdos antes del verano?",["En agosto","En junio","En septiembre","En diciembre"],1],
["¿Qué es la sobremesa?",["El postre","El tiempo de charla en la mesa después de comer","Una mesa de reuniones","Un tipo de contrato"],1]
],
dictation:"Antes de planificar una reunión, conviene mirar el calendario de festivos de cada comunidad.",
phrases:[["¿Quedamos para comer el jueves?","Vamos marcar um almoço na quinta?"],["El viernes hago puente.","Na sexta vou emendar o feriado."],["En agosto la oficina está casi vacía.","Em agosto o escritório fica quase vazio."],["Lo apunto en la agenda.","Vou anotar na agenda."]],
cloze:[["El jueves es festivo y mucha gente hace ___.","puente","emendar o feriado"],["En verano tenemos jornada ___.","intensiva","horário corrido"],["Después de comer nos quedamos de ___.","sobremesa","conversa à mesa"],["___ mirar el calendario antes de proponer una fecha.","Conviene","convém"]]
},
{
id:"m03", cat:"Gramática", title:"Tú, usted y vosotros en España",
desc:"Cuándo tutear, cuándo usar «usted» y cómo hablar a un grupo con «vosotros».",
reading:[
"En Brasil, Joao usa «você» con casi todo el mundo. En España, el «tú» es todavía más común: se tutea a los compañeros, a muchos clientes y hasta a algunos directivos. El «usted» se reserva para personas mayores, situaciones muy formales o el primer contacto con alguien de alto nivel.",
"La gran novedad es «vosotros». Para hablar a un grupo de forma cercana, en España se dice «¿Qué opináis?», «¿Tenéis alguna duda?» o «Os envío el informe». En Latinoamérica se usaría «ustedes» en todos los casos.",
"Los imperativos con vosotros terminan en -d: «mirad», «escribid», «venid». Con pronombres, la -d desaparece: «sentaos», «preparaos». En el habla informal muchos españoles dicen «sentaros», pero en un correo es mejor la forma correcta.",
"Una regla práctica para Joao: si el cliente le escribe de «tú», él responde de «tú». Si duda, empieza con «usted» y espera a que la otra persona proponga el tuteo: «Puedes tutearme, por favor»."
],
vocab:[["tutear","tratar por tu"],["vosotros / os","vocês (Espanha)"],["opinar","opinar / achar"],["directivo","executivo / diretor"],["reservarse para","ser reservado para"],["dudar","ter dúvida / hesitar"],["habla","fala (oral)"],["proponer","propor"]],
quiz:[
["¿Cómo dices «Vocês têm alguma dúvida?» a tu equipo en España?",["¿Tienen ustedes alguna duda?","¿Tenéis alguna duda?","¿Tienes alguna duda?","¿Tenés alguna duda?"],1],
["¿Cuál es el imperativo de «escribir» con vosotros?",["escribís","escribid","escriban","escribe"],1],
["«Os envío el informe» significa…",["Te envío el informe a ti","Les envío el informe a ustedes (a vosotros)","Nos envían el informe","No envío el informe"],1],
["Si un cliente te escribe de «tú», ¿qué haces?",["Respondes de usted siempre","Respondes también de tú","No respondes","Usas vos"],1],
["¿Cuándo se usa «usted» en España?",["Con todos los compañeros","Con personas mayores o en situaciones muy formales","Solo con amigos","Nunca"],1]
],
dictation:"Si tenéis alguna duda sobre la propuesta, escribidme y lo vemos juntos.",
phrases:[["¿Qué opináis de la propuesta?","O que vocês acham da proposta?"],["Os envío el informe esta tarde.","Envio o relatório para vocês hoje à tarde."],["Puedes tutearme, por favor.","Pode me tratar por tu, por favor."],["Mirad la diapositiva tres.","Olhem o slide três."]],
cloze:[["¿Qué ___ vosotros? (opinar)","opináis","opinar, vosotros"],["___ envío el contrato mañana. (a vosotros)","Os","pronome de vosotros"],["Por favor, ___ el documento antes del lunes. (leer, vosotros)","leed","imperativo"],["Puedes ___, no hace falta el usted.","tutearme","tratar por tu"]]
},
{
id:"m04", cat:"Ventas", title:"Presentar la empresa en dos minutos",
desc:"El «elevator pitch»: quiénes somos, qué hacemos y por qué somos diferentes.",
reading:[
"En cualquier reunión, Joao necesita explicar rápidamente qué hace Proteos Biotech. Prepara un discurso corto: «Somos una biotecnológica española fundada en 2010. Investigamos, desarrollamos y fabricamos enzimas recombinantes para medicina estética, cosmética y uso biomédico».",
"Después añade el elemento diferencial: «Producimos en nuestros propios laboratorios, con procesos certificados y altos estándares de calidad. Además, tenemos presencia en más de cincuenta países». Un buen pitch combina datos concretos con beneficios para el cliente.",
"Joao sabe que al distribuidor no le interesa solo el producto, sino el negocio. Por eso termina hablando de él: «Buscamos socios que quieran crecer con nosotros en su mercado. Ofrecemos formación, apoyo de marketing y acompañamiento técnico».",
"Practica el discurso en voz alta varias veces y lo cronometra. Si dura más de dos minutos, quita detalles técnicos: esos los guardará para la segunda reunión, cuando el cliente ya muestre interés."
],
vocab:[["fundado en","fundado em"],["investigar","pesquisar"],["elemento diferencial","diferencial"],["socio","parceiro / sócio"],["crecer","crescer"],["apoyo","apoio"],["acompañamiento","acompanhamento"],["cronometrar","cronometrar"]],
quiz:[
["¿Cuál es el objetivo de un «elevator pitch»?",["Explicar todos los detalles técnicos","Presentar la empresa de forma breve y atractiva","Firmar un contrato","Negociar el precio"],1],
["Según el texto, ¿qué le interesa al distribuidor además del producto?",["El color del envase","El negocio y el crecimiento","El horario de la oficina","Las vacaciones"],1],
["¿Qué ofrece Proteos a sus socios en el pitch?",["Descuentos ilimitados","Formación, marketing y acompañamiento técnico","Exclusividad mundial","Oficinas gratis"],1],
["¿Qué hace Joao si el discurso dura demasiado?",["Habla más rápido","Quita detalles técnicos","Añade más datos","Lo lee en inglés"],1],
["¿Cómo se dice «pesquisar» en español?",["Pesquisar","Investigar","Buscar precios","Preguntar"],1]
],
dictation:"Buscamos socios que quieran crecer con nosotros en su mercado.",
phrases:[["Somos una biotecnológica española fundada en 2010.","Somos uma empresa de biotecnologia espanhola fundada em 2010."],["Lo que nos diferencia es…","O que nos diferencia é…"],["Tenemos presencia en más de cincuenta países.","Estamos presentes em mais de cinquenta países."],["Buscamos socios a largo plazo.","Buscamos parceiros de longo prazo."]],
cloze:[["Lo que nos ___ es la calidad de producción. (diferenciar)","diferencia","diferenciar"],["Buscamos socios que ___ crecer con nosotros. (querer)","quieran","subjuntivo"],["Ofrecemos formación y ___ de marketing.","apoyo","apoio"],["La empresa fue ___ en 2010.","fundada","participio"]]
},
{
id:"m05", cat:"Socios", title:"Buscar el distribuidor adecuado",
desc:"Criterios para evaluar un distribuidor en un país nuevo.",
reading:[
"Proteos quiere entrar en el mercado italiano y Joao tiene una lista de cinco posibles distribuidores. No todos son iguales: algunos venden a farmacias, otros a clínicas de medicina estética y otros a hospitales. Lo primero es entender a qué cliente final llegan.",
"Joao prepara una tabla con criterios: cobertura geográfica, cartera de productos, equipo comercial, relación con médicos y experiencia con productos regulados. También revisa si ya distribuyen marcas de la competencia, porque eso podría ser un conflicto de intereses.",
"En la primera videollamada hace preguntas abiertas: «¿Cuántos comerciales tenéis?», «¿Qué marcas representáis actualmente?», «¿Cómo trabajáis la formación de médicos?». Escucha más de lo que habla, porque quiere conocer bien al socio antes de presentar su oferta.",
"Al final, elige dos candidatos para una segunda reunión. A los otros les escribe un correo amable: «Por ahora vamos a seguir con otras opciones, pero nos encantaría mantener el contacto para el futuro». En los negocios, cerrar bien una puerta deja abierta otra."
],
vocab:[["cliente final","cliente final"],["cobertura","cobertura"],["cartera de productos","portfólio de produtos"],["comercial","vendedor / representante"],["competencia","concorrência"],["conflicto de intereses","conflito de interesses"],["candidato","candidato"],["mantener el contacto","manter contato"]],
quiz:[
["¿Qué es lo primero que quiere entender Joao de cada distribuidor?",["Su logotipo","A qué cliente final llegan","Cuánto cobran por la comida","Dónde están sus oficinas"],1],
["¿Por qué revisa si distribuyen marcas de la competencia?",["Para copiar sus precios","Porque podría haber un conflicto de intereses","Para invitarlas a una feria","Por curiosidad"],1],
["«Cartera de productos» en portugués es…",["carteira de dinheiro","portfólio de produtos","carta de produtos","pasta de documentos"],1],
["¿Qué tipo de preguntas hace en la primera videollamada?",["Cerradas, de sí o no","Abiertas","Sobre su vida personal","Ninguna"],1],
["¿Cómo trata a los distribuidores que no elige?",["No les responde","Les escribe un correo amable para mantener el contacto","Les critica","Les ofrece un descuento"],1]
],
dictation:"Escucha más de lo que habla, porque quiere conocer bien al socio antes de presentar su oferta.",
phrases:[["¿Qué marcas representáis actualmente?","Quais marcas vocês representam atualmente?"],["¿Cuántos comerciales tenéis en el equipo?","Quantos vendedores vocês têm na equipe?"],["¿A qué tipo de clientes llegáis?","Que tipo de cliente vocês atendem?"],["Nos encantaría mantener el contacto.","Gostaríamos muito de manter contato."]],
cloze:[["Revisamos su ___ de productos antes de la reunión.","cartera","portfólio"],["Distribuyen marcas de la ___, eso es un riesgo.","competencia","concorrência"],["¿Cuántos ___ tenéis en el norte de Italia?","comerciales","vendedores"],["Vamos a ___ con otras opciones por ahora.","seguir","continuar"]]
},
{
id:"m06", cat:"Comunicación", title:"El primer correo a un posible socio",
desc:"Escribir un correo de presentación claro, breve y con una petición concreta.",
reading:[
"Joao quiere contactar con una empresa portuguesa que distribuye productos de dermocosmética. No se conocen, así que el primer correo tiene que ser breve y generar interés. Lo escribe en español porque el director comercial trabaja con España desde hace años.",
"El asunto es directo: «Proteos Biotech – posible colaboración en Portugal». El saludo es cordial pero formal: «Estimado Sr. Ferreira:». En España, después del saludo de un correo formal se usan dos puntos, no coma.",
"En el cuerpo explica quién es, por qué le escribe a él y qué propone: «Le escribo porque su empresa tiene una red muy sólida en clínicas de medicina estética. Creemos que nuestras soluciones enzimáticas podrían complementar su cartera». Después hace una petición concreta: «¿Tendría quince minutos la próxima semana para una breve videollamada?».",
"Cierra con «Quedo a la espera de su respuesta. Un cordial saludo». Antes de enviarlo, Joao revisa la ortografía, quita las frases demasiado largas y comprueba que el adjunto (la presentación corporativa) está realmente adjunto."
],
vocab:[["asunto","assunto"],["estimado/a","prezado/a"],["red","rede"],["complementar","complementar"],["petición","pedido / solicitação"],["quedo a la espera","fico no aguardo"],["adjunto","anexo"],["comprobar","verificar"]],
quiz:[
["En un correo formal en España, después de «Estimado Sr. Ferreira» se escribe…",["coma","dos puntos","punto y coma","nada"],1],
["¿Qué debe tener el primer correo a alguien que no conoces?",["Mucha información técnica","Brevedad y una petición concreta","Un descuento","Fotos personales"],1],
["¿Qué pide Joao en el correo?",["Un contrato firmado","Quince minutos para una videollamada","El precio de la competencia","Una visita a su casa"],1],
["«Quedo a la espera de su respuesta» en portugués es…",["Fico esperando na fila","Fico no aguardo da sua resposta","Fico parado","Estou chateado"],1],
["¿Qué comprueba Joao antes de enviar?",["El tiempo que hace","Que el adjunto está realmente adjunto","El horario del tren","Su saldo"],1]
],
dictation:"Creemos que nuestras soluciones podrían complementar su cartera de productos.",
phrases:[["Le escribo porque…","Escrevo porque…"],["¿Tendría quince minutos la próxima semana?","Teria quinze minutos na próxima semana?"],["Le adjunto nuestra presentación corporativa.","Segue em anexo nossa apresentação institucional."],["Quedo a la espera de su respuesta. Un cordial saludo.","Fico no aguardo do seu retorno. Atenciosamente."]],
cloze:[["Le ___ nuestra presentación corporativa. (adjuntar)","adjunto","anexar"],["Quedo a la ___ de su respuesta.","espera","aguardo"],["¿___ quince minutos la próxima semana? (tener, usted, condicional)","Tendría","condicional"],["El ___ del correo debe ser claro y directo.","asunto","assunto"]]
},
{
id:"m07", cat:"Ventas", title:"La primera videollamada con un cliente",
desc:"Abrir, conducir y cerrar una reunión comercial con próximos pasos claros.",
reading:[
"El señor Ferreira acepta la videollamada. Joao se conecta dos minutos antes y abre con algo de conversación ligera: «¿Qué tal por Lisboa? Aquí en Madrid ya empieza a hacer frío». Después marca la estructura: «Si te parece, te cuento brevemente quiénes somos y luego me gustaría escuchar cómo trabajáis vosotros».",
"Durante la reunión, el cliente pregunta por los plazos de entrega y la documentación técnica. Joao no sabe uno de los datos y no inventa: «Buena pregunta. Lo confirmo con el equipo técnico y te lo envío mañana por correo». Reconocer lo que no se sabe genera más confianza que improvisar.",
"Cuando el cliente muestra interés, Joao pasa a los próximos pasos: «¿Qué te parece si os envío muestras y organizamos una presentación para tu equipo comercial?». Proponer una acción concreta evita que la reunión termine con un vago «ya hablaremos».",
"Al colgar, escribe enseguida un resumen: temas tratados, dudas pendientes y próximos pasos con fechas. Lo envía ese mismo día, porque en ventas la rapidez también es una forma de profesionalidad."
],
vocab:[["conectarse","conectar-se"],["si te parece","se você concordar"],["plazo de entrega","prazo de entrega"],["confirmar","confirmar"],["muestra","amostra"],["próximos pasos","próximos passos"],["colgar","desligar (telefone)"],["pendiente","pendente"]],
quiz:[
["¿Qué hace Joao cuando no sabe un dato?",["Inventa una respuesta","Dice que lo confirma y lo envía al día siguiente","Cambia de tema","Termina la reunión"],1],
["«Colgar» en una llamada significa…",["poner un cuadro","terminar la llamada","llamar de nuevo","esperar"],1],
["¿Por qué propone una acción concreta al final?",["Para alargar la reunión","Para evitar un vago «ya hablaremos»","Para vender más caro","Porque es obligatorio"],1],
["¿Cuándo envía el resumen?",["La semana siguiente","Ese mismo día","Nunca","Un mes después"],1],
["«Si te parece, te cuento…» sirve para…",["dar una orden","proponer la estructura de la reunión de forma amable","despedirse","quejarse"],1]
],
dictation:"Lo confirmo con el equipo técnico y te lo envío mañana por correo.",
phrases:[["Si te parece, empezamos por una breve presentación.","Se estiver bem para você, começamos com uma breve apresentação."],["Buena pregunta, lo confirmo y te digo.","Boa pergunta, vou confirmar e te aviso."],["¿Qué te parece si os envío muestras?","Que tal se eu enviar amostras para vocês?"],["Te mando un resumen con los próximos pasos.","Te mando um resumo com os próximos passos."]],
cloze:[["Lo ___ con el equipo técnico y te digo algo. (confirmar)","confirmo","confirmar"],["¿Qué te ___ si organizamos una presentación?","parece","parecer"],["Os envío ___ del producto la semana que viene.","muestras","amostras"],["Después de ___, escribió el resumen.","colgar","desligar"]]
},
{
id:"m08", cat:"Ferias", title:"Preparar una feria internacional",
desc:"Objetivos, agenda de citas y logística antes de un congreso del sector.",
reading:[
"En enero Proteos tiene estand en un congreso internacional de medicina estética en París. Para Joao es la oportunidad de ver en tres días a distribuidores de toda Europa. Pero una feria sin preparación es solo un viaje caro.",
"Un mes antes, define objetivos medibles: cerrar veinte citas, conseguir dos distribuidores nuevos en fase avanzada y reforzar la relación con los socios actuales. Escribe a cada contacto: «Vamos a estar en el estand B-14. ¿Te viene bien vernos el jueves a las once?».",
"Con el equipo de marketing revisa el material: catálogos, tarjetas de visita, muestras, la presentación en la tableta y un formulario para registrar a cada visitante. También organiza los turnos para que siempre haya dos personas en el estand.",
"La logística no es menos importante: reserva el hotel con tiempo, confirma el envío del material y comprueba que todos tienen la acreditación. «Más vale prevenir que curar», le dice Lucía, cuando ve su lista de tareas."
],
vocab:[["estand","estande"],["congreso","congresso"],["cita","reunião marcada / compromisso"],["medible","mensurável"],["¿Te viene bien…?","Fica bom para você…?"],["tarjeta de visita","cartão de visita"],["turno","turno / escala"],["acreditación","credenciamento"]],
quiz:[
["¿Qué significa «¿Te viene bien el jueves?»",["¿Vienes el jueves?","¿El jueves es un buen día para ti?","¿Te gusta el jueves?","¿Vas bien el jueves?"],1],
["¿Cuál de estos es un objetivo medible?",["Conocer gente","Cerrar veinte citas","Pasarlo bien","Ver la ciudad"],1],
["¿Para qué sirven los turnos?",["Para descansar todo el día","Para que siempre haya dos personas en el estand","Para comer juntos","Para viajar"],1],
["«Más vale prevenir que curar» quiere decir…",["Es mejor prepararse antes que solucionar problemas después","Hay que ir al médico","No hay que viajar","La salud es lo primero"],0],
["En España, «cita» en un contexto de trabajo es…",["una frase famosa","una reunión acordada con alguien","una cena romántica","un documento"],1]
],
dictation:"Vamos a estar en el estand catorce. ¿Te viene bien vernos el jueves a las once?",
phrases:[["¿Te viene bien vernos el jueves a las once?","Fica bom para você nos encontrarmos na quinta às onze?"],["Estaremos en el estand B-14.","Estaremos no estande B-14."],["Te reservo media hora en la agenda.","Reservo meia hora na agenda para você."],["Más vale prevenir que curar.","Melhor prevenir do que remediar."]],
cloze:[["¿Te ___ bien el jueves por la mañana?","viene","vir"],["Llevo cien ___ de visita a la feria.","tarjetas","cartões"],["Hay que recoger la ___ en la entrada.","acreditación","credenciamento"],["Organizamos ___ para atender el estand.","turnos","escala"]]
},
{
id:"m09", cat:"Ferias", title:"En el estand: conversar con visitantes",
desc:"Abrir conversación, cualificar al visitante y conseguir el contacto.",
reading:[
"Primer día de feria. Una visitante se detiene a mirar los productos. Joao no pregunta «¿Puedo ayudarle?», porque la respuesta suele ser «solo estoy mirando». Prefiere una pregunta abierta: «Hola, ¿de dónde nos visitas?» o «¿Trabajas en clínica o en distribución?».",
"En pocos minutos intenta cualificar al visitante: ¿es médico, distribuidor, estudiante o competencia? ¿De qué país viene? ¿Qué necesita? Así decide si dedica diez minutos a una demostración o si le da un catálogo y sigue con la siguiente persona.",
"La visitante es una distribuidora de Grecia, un mercado donde Proteos todavía no tiene socio. Joao muestra interés: «Qué interesante. Justo estamos buscando partner allí. ¿Tienes un momento para sentarnos?». Toma notas en el formulario mientras habla.",
"Antes de despedirse, intercambian tarjetas y acuerdan un siguiente paso: «Te escribo la semana que viene con la información y buscamos una fecha para una llamada». Por la noche, en el hotel, Joao pasa todos los contactos al CRM. Si espera a volver a Madrid, olvidará detalles importantes."
],
vocab:[["detenerse","parar"],["cualificar","qualificar"],["dedicar","dedicar"],["demostración","demonstração"],["justo","justamente / bem agora"],["intercambiar","trocar"],["despedirse","despedir-se"],["acordar","combinar / acordar"]],
quiz:[
["¿Por qué Joao no pregunta «¿Puedo ayudarle?»?",["Porque es de mala educación","Porque la respuesta suele ser «solo estoy mirando»","Porque no habla español","Porque no tiene tiempo"],1],
["¿Qué significa «cualificar» a un visitante?",["Darle una nota","Saber quién es y qué necesita para decidir cuánto tiempo dedicarle","Hacerle un examen","Pedirle el pasaporte"],1],
["¿De dónde es la distribuidora?",["De Italia","De Grecia","De Portugal","De Francia"],1],
["«Acordar» en este texto significa…",["despertar","llegar a un acuerdo, combinar","recordar","olvidar"],1],
["¿Por qué pasa los contactos al CRM por la noche?",["Porque no tiene sueño","Para no olvidar detalles importantes","Porque se lo pide el hotel","Para salir antes"],1]
],
dictation:"Te escribo la semana que viene con la información y buscamos una fecha para una llamada.",
phrases:[["Hola, ¿de dónde nos visitas?","Olá, de onde você está vindo?"],["¿Trabajas en clínica o en distribución?","Você trabalha em clínica ou em distribuição?"],["¿Tienes un momento para sentarnos?","Tem um minuto para sentarmos?"],["Te escribo la semana que viene.","Te escrevo na semana que vem."]],
cloze:[["___ estamos buscando socio en Grecia.","Justo","justamente"],["Antes de ___, intercambiaron tarjetas.","despedirse","despedir-se"],["Hemos ___ hablar la semana que viene. (acordar)","acordado","combinado"],["Una visitante se ___ a mirar los productos. (detenerse)","detiene","parar"]]
},
{
id:"m10", cat:"Negociación", title:"Negociar las condiciones con un distribuidor",
desc:"Precio, volumen mínimo, exclusividad y forma de pago.",
reading:[
"El distribuidor italiano quiere firmar, pero pide tres cosas: un precio más bajo, exclusividad para todo el país y pago a noventa días. Joao sabe que no puede aceptar todo, pero tampoco quiere romper la negociación.",
"Primero pregunta antes de responder: «Entiendo. ¿Qué volumen calculáis para el primer año?». Con esa información puede proponer un intercambio: «Si os comprometéis a un volumen mínimo de compra, podemos estudiar la exclusividad». En una negociación, cada concesión debe tener algo a cambio.",
"Sobre el precio, Joao no baja la tarifa, pero ofrece otra cosa: «En lugar de bajar el precio, podríamos incluir formación gratuita para vuestros comerciales y material de marketing». Así protege el margen y aporta valor.",
"Para el pago, propone un punto intermedio: sesenta días para los primeros pedidos y noventa cuando haya un historial. Al final, resume lo acordado: «Entonces, quedamos así: exclusividad con volumen mínimo, formación incluida y pago a sesenta días al principio. Os mando la propuesta por escrito»."
],
vocab:[["exclusividad","exclusividade"],["pago a 90 días","pagamento em 90 dias"],["comprometerse","comprometer-se"],["volumen mínimo","volume mínimo"],["concesión","concessão"],["a cambio","em troca"],["margen","margem"],["punto intermedio","meio-termo"]],
quiz:[
["¿Qué pide el distribuidor italiano?",["Más comerciales","Precio más bajo, exclusividad y pago a noventa días","Un viaje a Madrid","Cambiar de producto"],1],
["¿Qué pide Joao a cambio de estudiar la exclusividad?",["Un volumen mínimo de compra","Un pago por adelantado del 100%","Una cena","Nada"],0],
["En lugar de bajar el precio, ¿qué ofrece?",["Más plazo de entrega","Formación gratuita y material de marketing","Productos gratis para siempre","Un descuento secreto"],1],
["«Punto intermedio» en portugués es…",["ponto final","meio-termo","ponto de encontro","meio-dia"],1],
["¿Para qué resume Joao lo acordado al final?",["Para alargar la reunión","Para confirmar que ambos entienden lo mismo","Para cambiar todo","Por costumbre"],1]
],
dictation:"Si os comprometéis a un volumen mínimo de compra, podemos estudiar la exclusividad.",
phrases:[["Entiendo. ¿Qué volumen calculáis para el primer año?","Entendo. Que volume vocês estimam para o primeiro ano?"],["Si os comprometéis a…, podemos…","Se vocês se comprometerem a…, podemos…"],["En lugar de bajar el precio, podríamos…","Em vez de baixar o preço, poderíamos…"],["Entonces, quedamos así.","Então, fica combinado assim."]],
cloze:[["Si os ___ a un volumen mínimo, estudiamos la exclusividad. (comprometerse)","comprometéis","comprometer-se, vosotros"],["Cada concesión debe tener algo a ___.","cambio","em troca"],["Proponemos un punto ___: sesenta días.","intermedio","meio-termo"],["Bajar el precio reduce nuestro ___.","margen","margem"]]
},
{
id:"m11", cat:"Gramática", title:"Condicional y subjuntivo para negociar",
desc:"Pedir, proponer y poner condiciones con cortesía.",
reading:[
"En una negociación, el tono es tan importante como el contenido. El condicional suaviza las peticiones: «¿Podríais enviarnos el plan de marketing?» suena mejor que «Enviadnos el plan». También sirve para proponer sin presionar: «Sería interesante empezar con un pedido piloto».",
"Para expresar deseos o pedir algo a otra persona, se usa el subjuntivo después de «querer que», «pedir que» o «es importante que»: «Queremos que el distribuidor tenga stock suficiente», «Es importante que la formación empiece antes del lanzamiento».",
"Las condiciones reales usan «si + presente»: «Si firmáis este mes, os incluimos la formación». Las hipotéticas, «si + imperfecto de subjuntivo» y condicional: «Si tuviéramos más volumen, podríamos mejorar el precio». Esta segunda frase es muy útil para decir «no» sin decir «no».",
"Joao practica con frases de su día a día: «Me gustaría que revisáramos el contrato juntos», «Preferiríamos que el pago fuera a sesenta días», «En cuanto tengamos la respuesta, os avisamos». Poco a poco, estas estructuras le salen de forma natural."
],
vocab:[["suavizar","suavizar"],["pedido piloto","pedido piloto"],["lanzamiento","lançamento"],["hipotético","hipotético"],["preferir","preferir"],["en cuanto","assim que"],["avisar","avisar"],["salir (natural)","sair (natural)"]],
quiz:[
["¿Cuál es la forma más cortés?",["Enviadnos el plan","¿Podríais enviarnos el plan?","Mandad el plan ya","Tenéis que enviar el plan"],1],
["Completa: «Queremos que el distribuidor ___ stock suficiente».",["tiene","tenga","tendrá","tener"],1],
["«Si tuviéramos más volumen, podríamos mejorar el precio» expresa…",["una condición real","una condición hipotética","una orden","una pregunta"],1],
["«En cuanto tengamos la respuesta» en portugués es…",["Quanto à resposta","Assim que tivermos a resposta","Enquanto temos a resposta","Quando teremos a resposta"],1],
["Completa: «Si firmáis este mes, os ___ la formación».",["incluiríamos","incluimos","incluyamos","incluyéramos"],1]
],
dictation:"Si tuviéramos más volumen, podríamos mejorar el precio.",
phrases:[["¿Podríais enviarnos el plan de marketing?","Vocês poderiam nos enviar o plano de marketing?"],["Sería interesante empezar con un pedido piloto.","Seria interessante começar com um pedido piloto."],["Preferiríamos que el pago fuera a sesenta días.","Preferiríamos que o pagamento fosse em sessenta dias."],["En cuanto tengamos la respuesta, os avisamos.","Assim que tivermos a resposta, avisamos vocês."]],
cloze:[["Es importante que la formación ___ antes del lanzamiento. (empezar)","empiece","subjuntivo"],["Si ___ más volumen, podríamos mejorar el precio. (tener, nosotros)","tuviéramos","imperfecto de subjuntivo"],["En cuanto ___ la respuesta, os avisamos. (tener, nosotros)","tengamos","subjuntivo"],["¿___ enviarnos el contrato hoy? (poder, vosotros)","Podríais","condicional"]]
},
{
id:"m12", cat:"Gramática", title:"Falsos amigos en el mundo de los negocios",
desc:"Palabras parecidas al portugués que significan otra cosa en español.",
reading:[
"En una reunión, Joao dice: «Este producto es muy exquisito». Sus compañeros sonríen: en español «exquisito» significa delicioso o muy refinado, no «raro». Lo correcto era «muy raro» o «muy extraño». Los falsos amigos son trampas frecuentes para los brasileños.",
"Otro clásico: en portugués «pegar» es coger o tomar, pero en español «pegar» es golpear o adherir algo. En España se dice «coger el tren», «coger el teléfono». Y si alguien dice que está «embarazada», no está avergonzada: va a tener un bebé.",
"En los negocios hay más: «escritorio» en España es el mueble, no la oficina; «propina» es la gorjeta, no un soborno; «contestar» es responder, no cuestionar; y «firma» puede ser la empresa o la assinatura. «Oficina» es el lugar de trabajo.",
"Joao decide hacer una lista personal de falsos amigos y repasarla antes de reuniones importantes. También pide a Lucía que le corrija cuando se equivoque: «Prefiero que me lo digas, así lo aprendo antes»."
],
vocab:[["exquisito","delicioso / requintado"],["raro / extraño","esquisito / estranho"],["coger","pegar / tomar"],["embarazada","grávida"],["avergonzado","envergonhado"],["oficina","escritório"],["escritorio","escrivaninha / mesa"],["contestar","responder"]],
quiz:[
["¿Cómo se dice «Este produto é esquisito» en español?",["Este producto es exquisito","Este producto es raro","Este producto es embarazoso","Este producto es pegajoso"],1],
["En España, «coger el tren» significa…",["golpear el tren","tomar el tren","perder el tren","vender el tren"],1],
["«Estoy embarazada» significa…",["Estou envergonhada","Estou grávida","Estou atrasada","Estou cansada"],1],
["¿Dónde trabaja Joao?",["En un escritorio","En una oficina","En una escritura","En un despacho de pan"],1],
["«Contestar un correo» es…",["cuestionarlo","responderlo","borrarlo","reenviarlo"],1]
],
dictation:"Prefiero que me lo digas, así lo aprendo antes.",
phrases:[["Mañana cojo el AVE a Barcelona.","Amanhã pego o trem-bala para Barcelona."],["Estoy en la oficina hasta las seis.","Estou no escritório até as seis."],["Me dio mucha vergüenza.","Fiquei muito envergonhado."],["Te contesto el correo esta tarde.","Respondo seu e-mail hoje à tarde."]],
cloze:[["Mañana ___ el tren de las ocho. (pegar)","cojo","coger"],["Estoy en la ___ hasta las seis. (escritório)","oficina","escritório"],["Me sentí muy ___ en la presentación. (envergonhado)","avergonzado","envergonhado"],["Te ___ el correo hoy. (responder)","contesto","contestar"]]
}
];
