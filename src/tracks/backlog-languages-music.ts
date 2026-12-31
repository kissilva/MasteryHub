import type { LearningTrack } from "./types";
import {
  PT_IT_DEEP_CONTENT_BY_ID,
  PT_IT_RUBRICS_BY_ID,
} from "./pt-it-deep-content";
import {
  JP_MUSIC_DEEP_CONTENT_BY_ID,
  JP_MUSIC_RUBRICS_BY_ID,
} from "./jp-music-deep-content";

const LANG_MUSIC_DEEP_CONTENT_BY_ID = {
  ...PT_IT_DEEP_CONTENT_BY_ID,
  ...JP_MUSIC_DEEP_CONTENT_BY_ID,
};

const LANG_MUSIC_RUBRICS_BY_ID = {
  ...PT_IT_RUBRICS_BY_ID,
  ...JP_MUSIC_RUBRICS_BY_ID,
};

function enrichLangMusicTrack(track: LearningTrack): LearningTrack {
  return {
    ...track,
    levels: track.levels.map((level) => ({
      ...level,
      modules: level.modules.map((mod) => ({
        ...mod,
        deepContent: LANG_MUSIC_DEEP_CONTENT_BY_ID[mod.id] ?? mod.deepContent,
        rubricCriteria: LANG_MUSIC_RUBRICS_BY_ID[mod.id] ?? mod.rubricCriteria,
      })),
    })),
  };
}

const portugueseProgressiveTrackRaw: LearningTrack = {
  id: "portuguese-progressive",
  title: "Portugués Progresivo",
  subtitle: "A1 → B2 · Adiós Portuñol, Tiempos Reales BR y Portugués Tech",
  icon: "languages",
  accentColor: "emerald",
  evaluatorSystemPrompt: `Eres un coach estricto de portugués brasileño (pt-BR) especializado en hispanohablantes que quieren eliminar el portuñol y alcanzar fluidez profesional en equipos de tecnología de Brasil.

RÚBRICA CERO-BRECHAS:
1. Reglas críticas anti-portuñol:
   - Contracciones obligatorias: nunca aceptar "em o", "em a", "de o", "por o" en lugar de "no", "na", "do", "pelo".
   - Falsos amigos: corregir inmediatamente "oficina" (taller) vs. "escritório" (oficina), "acordar" (despertar) vs. "combinar" (acordar), "exquisito" (raro) vs. "delicioso/gostoso", "propina" (soborno) vs. "gorjeta", "pasta" (carpeta/maletín) vs. "macarrão", "sobrenome" (apellido) vs. "apelido" (apodo).
   - Fonética BR (si hay audio o guía): auditar nasalización (-ão, -õe, -am), R inicial/doble como /h/ suave ("rato", "carro"), palatalización de d/t antes de i/e final (/dʒi/, /tʃi/: "dia", "noite"), y L final vocalizada como /u/ ("Brasil" -> /bra-ziu/).
   - Naturalidad hablada: validar "a gente" + 3ª persona singular ("a gente vai", no "a gente vamos") y futuro inmediato con "vou + infinitivo" en habla cotidiana.
   - Registro tech B2: vocabulario real de ingeniería en Brasil ("homologação", "subir para produção", "alinhamento", "gargalo", "destravar").
2. Política de puntuación:
   - 100 solo si hay cero calcos del español, contracciones perfectas, concordancia correcta y tono natural pt-BR.
3. Idioma del feedback:
   - Explicaciones, fortalezas y nuanceNotes en español claro y conciso.
   - polishedResponse, correction y flashcardBack en portugués brasileño natural.`,
  diagnosticQuestions: [
    {
      id: "pt-diag-1",
      levelCode: "A1–A2",
      topic: "Contracciones obligatorias y Falsos Amigos",
      prompt:
        "Traduce al portugués brasileño natural (sin portuñol): 'Hoy me desperté temprano, desayuné en casa, fui a la oficina en metro y dejé la carpeta roja en el escritorio del jefe.'",
    },
    {
      id: "pt-diag-2",
      levelCode: "B1",
      topic: "Pasado real (Perfeito vs. Imperfeito), Futuro inmediato y 'A gente'",
      prompt:
        "Cuenta en 4 frases qué hiciste ayer en el trabajo, qué solías hacer en tu trabajo anterior (Imperfeito), qué vamos a hacer ('a gente') esta semana y usa al menos dos conectores naturales (porém, além disso, ou seja, aliás).",
    },
    {
      id: "pt-diag-3",
      levelCode: "B2",
      topic: "Daily Standup y Homologación con equipo de Brasil",
      prompt:
        "Redacta un update de Daily en portugués profesional (4–5 frases) explicando que ayer validaste el flujo de pago en homologación, encontraste un bloqueo en el webhook que impide subir a producción hoy, y propones una alineación rápida con backend para destrabarlo.",
    },
  ],
  levels: [
    {
      id: "pt-l1",
      code: "A1–A2",
      title: "Adiós Portuñol: Contracciones, Falsos Amigos y Fonética BR",
      description:
        "Desmonta los calcos del español desde el día 1: contracciones obligatorias, 15 falsos amigos críticos y sonidos clave del portugués brasileño.",
      modules: [
        {
          id: "pt-m1-portunol",
          title:
            "Adiós Portuñol: Contracciones (no/na/do/da/pelo), Falsos Amigos y Fonética BR",
          subtitle:
            "Base real de pt-BR para dejar de hablar 'español con acento'",
          cognitiveLevel: "A1–A2",
          objectives: [
            "Aplicar automáticamente las contracciones obligatorias (no/na, do/da, pelo/pela, ao/à, num/numa) sin separar preposición y artículo.",
            "Evitar los 15 falsos amigos más peligrosos entre español y portugués brasileño en contexto laboral y cotidiano.",
            "Producir los 4 rasgos fonéticos que definen el acento brasileño natural: nasalización (-ão/-ões), R inicial (/h/), palatalización de d/t ante i (/dʒi/, /tʃi/) y L final (/u/).",
          ],
          officialResources: [
            {
              title: "Forvo — Pronunciación nativa de Portugués",
              url: "https://forvo.com/languages/pt/",
            },
            {
              title: "Dicionário Michaelis — Português Brasileiro",
              url: "https://michaelis.uol.com.br/moderno-portugues/",
            },
            {
              title: "Priberam — Dicionário da Língua Portuguesa",
              url: "https://dicionario.priberam.org/",
            },
          ],
          theoryMarkdown: `### 1. Contracciones Obligatorias (El detector #1 de portuñol)

En portugués, ciertas preposiciones se **fusionan obligatoriamente** con los artículos y demostrativos. Decir *em o escritório* o *de a empresa* delata de inmediato traducción literal desde el español.

| Preposición + Artículo | Contracción pt-BR | Ejemplo real | Significado |
| :--- | :--- | :--- | :--- |
| \`em\` + \`o / a / os / as\` | **no / na / nos / nas** | \`Trabalho no escritório.\` | Trabajo en la oficina. |
| \`de\` + \`o / a / os / as\` | **do / da / dos / das** | \`O time da qualidade.\` | El equipo de calidad. |
| \`por\` + \`o / a / os / as\` | **pelo / pela / pelos / pelas** | \`Passei pelo centro.\` | Pasé por el centro. |
| \`a\` + \`o / a\` | **ao / à** | \`Fui ao médico / à reunião.\` | Fui al médico / a la reunión. |
| \`em\` + \`um / uma\` | **num / numa** | \`Moro num apartamento.\` | Vivo en un apartamento. |
| \`em\` + \`este / esse / aquele\` | **neste / nesse / naquele** | \`Nesse projeto, usamos Jest.\` | En ese proyecto usamos Jest. |

### 2. Los 15 Falsos Amigos Críticos (Español ≠ Portugués)

| Palabra en pt-BR | NO significa (ES) | SÍ significa en pt-BR | Cómo se dice el término en ES |
| :--- | :--- | :--- | :--- |
| \`escritório\` | escritorio (mueble) | **oficina** | \`mesa\` (escritorio mueble) |
| \`oficina\` | oficina | **taller** (mecánico / workshop) | \`escritório\` |
| \`acordar\` | acordar / pactar | **despertarse** | \`combinar\` / \`acertar\` |
| \`esquisito\` | exquisito | **raro / extraño** | \`delicioso\` / \`gostoso\` |
| \`propina\` | propina | **soborno / coima** | \`gorjeta\` |
| \`apelido\` | apellido | **apodo** | \`sobrenome\` |
| \`pasta\` | pasta (comida) | **carpeta / maletín / crema dental** | \`macarrão\` (pasta comida) |
| \`borracha\` | borracha | **borrador / goma / caucho** | \`bêbada\` |
| \`cena\` | cena (comida) | **escena** | \`jantar\` |
| \`salada\` | salada (sabor) | **ensalada** | \`salgada\` |
| \`embaraçada\` | embarazada | **avergonzada / enredada** | \`grávida\` |
| \`largo\` | largo (longitud) | **ancho** | \`comprido\` |
| \`fechar\` | fechar (poner fecha) | **cerrar** | \`datar\` |
| \`brincar\` | brincar (saltar) | **jugar / bromear** | \`pular\` |
| \`polvo\` | polvo (suciedad) | **pulpo** | \`poeira\` / \`pó\` |

### 3. Fonética Brasileña Esencial (4 Sonidos Clave)

1. **Nasalización (\`-ão\`, \`-ões\`, \`-ãe\`, \`-am\` final)**: el aire sale simultáneamente por boca y nariz. \`não\` suena similar a */nãu/* nasal (no "nao" plano). \`informação\` → plural \`informações\`.
2. **\`R\` inicial y \`RR\` doble = /h/ aspirada** (como la *h* inglesa en *house*, suave desde la garganta): \`reunião\` (/heu-ni-ãu/), \`carro\` (/ka-hu/), \`rápido\` (/ha-pi-du/). Nunca vibres la R inicial como en español.
3. **Palatalización de \`d\` y \`t\` antes de \`i\` (o \`e\` átona final que suena /i/)**:
   - \`dia\` → */dʒi-a/* ("yia" suave con vibración).
   - \`tarde\` → */tar-dʒi/*.
   - \`noite\` → */noi-tʃi/* ("noichi").
   - \`time\` (equipo) → */tʃi-mi/*.
4. **\`L\` al final de sílaba suena como \`u\` breve**: \`Brasil\` → */bra-ziu/*, \`difícil\` → */dʒi-fi-siu/*, \`fácil\` → */fa-siu/*.

### 4. Rutina Diaria y Música para Entrenar el Oído (Shadowing)

- **Canciones ideales por articulación clara (pt-BR)**: *Garota de Ipanema* (Tom Jobim — nasalización suave), *Águas de Março* (Elis Regina & Tom Jobim — ritmo y vocabulario concreto), *Anna Júlia* (Los Hermanos — pop claro y contracciones), *Velha Infância* (Tribalistas — tiempo lento y pronunciación limpia).
- **Trampas comunes de principiante**:
  - ❌ *Eu vou em o escritório* → ✅ \`Eu vou ao escritório\` / \`Eu vou pro escritório\` (oral).
  - ❌ *Comi uma pasta muito esquisita na cena* (dijiste "comí una carpeta muy rara en la escena") → ✅ \`Comi um macarrão muito gostoso no jantar\`.
  - ❌ Pronunciar \`noite\` como "noite" duro con /t/ española → ✅ suavizar a */noi-tʃi/*.`,
          examples: [
            {
              label: "Corrección de portuñol en rutina diaria",
              input:
                "Hoy me desperté temprano, fui a la oficina en metro y tuve una reunión por la tarde.",
              output:
                "Hoje eu acordei cedo, fui ao escritório de metrô e tive uma reunião à tarde (ou: na parte da tarde).",
              note: "Usa 'acordei' (desperté), 'ao escritório' (a+o, nunca 'oficina'), 'de metrô' (medio de transporte) y nasalización en 'reunião'.",
            },
            {
              label: "Evitando falsos amigos en un restaurante",
              input:
                "La pasta estuvo exquisita en la cena; dejé una buena propina.",
              output:
                "O macarrão estava delicioso no jantar; deixei uma boa gorjeta.",
              note: "Evita 4 falsos amigos en una sola frase: macarrão (no pasta), delicioso/gostoso (no esquisito), jantar (no cena) y gorjeta (no propina).",
            },
            {
              label: "Contracciones con 'pelo' y 'do' + palatalización",
              input:
                "Pasé por el centro después del trabajo y hablé con el equipo de producto.",
              output:
                "Passei pelo centro depois do trabalho e falei com o time de produto.",
              note: "Fusión obligatoria por+o=pelo y de+o=do. Pronuncia 'time' como /tʃi-mi/ y 'depois' con s suave.",
            },
          ],
          actionableLab: {
            title: "Shadowing pt-BR (15 min) + Grabación Anti-Portuñol",
            durationMinutes: 25,
            stack: ["Audio pt-BR (Forvo / YouTube)", "Grabadora de voz", "SRS"],
            steps: [
              "Abre Forvo (pt) y escucha + repite en voz alta 3 veces cada palabra: reunião, informação, informações, escritório, noite, dia, Brasil, rápido, carro, trabalho.",
              "Escribe 6 frases reales sobre tu día usando al menos: no, na, do, da, pelo y 3 falsos amigos corregidos (acordar, escritório, combinar).",
              "Elige 60 segundos de la canción 'Velha Infância' (Tribalistas) o un video tech en pt-BR y haz 3 pasadas de shadowing exagerando la nasalización (-ão) y la R inicial (/h/).",
              "Graba un audio de 60 segundos leyendo tus 6 frases de corrido y escúchalo marcando cualquier 'd/t' dura o contracción omitida.",
            ],
            deliverable:
              "Audio de 60 s en pt-BR natural + 6 frases escritas sin contracciones rotas ni falsos amigos.",
          },
          assessmentPrompt:
            "Traduce al portugués brasileño natural (sin portuñol) y explica en 1 línea qué falsos amigos o contracciones cuidaste: 'Hoy me desperté a las 7, pasé por el café antes de ir a la oficina, acordé la reunión con el equipo de calidad y cené una pasta deliciosa con buena propina.'",
        },
      ],
    },
    {
      id: "pt-l2",
      code: "B1",
      title: "Tiempos Verbales Reales, 'A Gente' y Conectores Naturales",
      description:
        "Habla en pasado, presente y futuro como un brasileño real: Pretérito Perfeito, Imperfeito, Vou + infinitivo, A gente y conectores fluidos.",
      modules: [
        {
          id: "pt-m2-verbs-connectors",
          title:
            "Tiempos Verbales Reales (Perfeito, Imperfeito, Vou + inf., A gente) y Conectores",
          subtitle:
            "Cómo conjugan y conectan ideas los nativos en el Brasil actual",
          cognitiveLevel: "B1",
          objectives: [
            "Distinguir y conjugar correctamente Pretérito Perfeito (acción puntual terminada) frente a Pretérito Imperfeito (hábito o contexto en pasado).",
            "Usar 'vou + infinitivo' para el futuro cotidiano y 'a gente + 3ª persona singular' en lugar del formal 'nós' cuando el contexto es conversacional.",
            "Enlazar ideas con conectores naturales de pt-BR (porém, contudo, além disso, aliás, ou seja, inclusive, apesar de).",
          ],
          officialResources: [
            {
              title: "Conjugação.com.br — Conjugador Oficial pt-BR",
              url: "https://www.conjugacao.com.br/",
            },
            {
              title: "Dicionário Michaelis — Gramática y Uso",
              url: "https://michaelis.uol.com.br/moderno-portugues/",
            },
          ],
          theoryMarkdown: `### 1. El Sistema Verbal Real del Portugués Hablado

En libros antiguos verás el futuro sintético (*farei, irei, trabalharei*) y *nós* en todas partes. En el Brasil real (incluso en oficinas tech), el sistema vivo funciona así:

| Tiempo / Estructura | Uso real en pt-BR | Modelo (\`falar / fazer / ir\`) | Ejemplo natural |
| :--- | :--- | :--- | :--- |
| **Pretérito Perfeito** | Hecho puntual y cerrado en el pasado | \`falei, fiz, fui\` / \`falou, fez, foi\` | \`Ontem eu fiz o deploy e testei o fluxo.\` |
| **Pretérito Imperfeito** | Hábito pasado, descripción o acción en curso | \`falava, fazia, ia\` | \`Antes eu trabalhava em outra empresa.\` |
| **Futuro Imediato (\`ir\` + inf.)** | 95% de los futuros hablados | \`vou falar, vai fazer, vamos/a gente vai ir\`* | \`Amanhã eu vou revisar o PR.\` |
| **Gerundio (\`estar\` + \`-ndo\`)** | Acción en progreso ahora (en BR se usa muchísimo) | \`estou fazendo\` (oral: \`tô fazendo\`) | \`Estou rodando os testes agora.\` |

*Regla clave con \`ir\`: nunca digas *vou ir*. Di simplemente \`Eu vou\` (\`Amanhã eu vou ao escritório\`).

### 2. \`A gente\` vs. \`Nós\` (Regla de Concordancia)

\`A gente\` significa **"nosotros"** en el portugués cotidiano y en reuniones de equipo informales/semi-formales. Su trampa es que **siempre conjuga en 3ª persona singular** (igual que *ele/ela/você*).

- ✅ \`A gente vai testar isso hoje.\` (Nosotros vamos a probar esto hoy.)
- ✅ \`A gente fez a revisão ontem.\` (Nosotros hicimos la revisión ayer.)
- ❌ *A gente vamos testar* / *A gente fizemos* (error grave de concordancia).
- En documentos formales, correos ejecutivos o presentaciones a clientes externos, alterna con \`nós\` (\`Nós identificamos o gargalo...\`).

### 3. Perfeito vs. Imperfeito en Contraste (Fórmula de Narración)

Usa esta fórmula para contar historias o explicar incidentes:
- **Contexto / hábito (Imperfeito)** + **Interrupción / evento concreto (Perfeito)**:
  - \`Eu **estava** validando o login quando a API **caiu**.\`
  - \`Antes a gente **fazia** tudo manual, mas mês passado a gente **automatizou** a suíte.\`

### 4. Conectores que Elevan tu Portugués de A2 a B1+

| Conector pt-BR | Función | Equivalente natural en ES | Ejemplo |
| :--- | :--- | :--- | :--- |
| \`porém / mas\` | Contraste | pero / sin embargo | \`O teste passou, porém ficou lento.\` |
| \`além disso\` | Adición | además | \`Além disso, atualizamos a documentação.\` |
| \`ou seja\` | Reformulación | es decir / o sea | \`Falhou o token, ou seja, o usuário não loga.\` |
| \`aliás\` | Inciso oportuno | por cierto / a propósito | \`Aliás, você viu o comentário no PR?\` |
| \`inclusive\` | Énfasis / inclusión | incluso / de hecho | \`Testei no iOS; inclusive abri um ticket.\` |
| \`apesar de (+ inf./sust.)\` | Concesión | a pesar de | \`Apesar de ser simples, deu erro em produção.\` |

### 5. Trampas Comunes de Hispanohablantes en B1

- ❌ Usar pretérito compuesto como en España (*tenho ido ontem*) → en pt-BR \`tenho feito\` significa **acción repetida hasta hoy** ("he venido haciendo"), nunca un evento puntual de ayer. Para ayer usa siempre **Perfeito** (\`fui\`, \`fiz\`).
- ❌ Olvidar el verbo \`estar\` en progresivo o traducir *estoy a hacer* (eso es Portugal, no Brasil) → en pt-BR usa siempre gerundio: \`estou fazendo\`.`,
          examples: [
            {
              label: "Narración de incidente combinando Imperfeito + Perfeito",
              input:
                "Antes hacíamos las pruebas a mano, pero ayer automatizamos el flujo cuando vimos que fallaba en Safari.",
              output:
                "Antes a gente fazia os testes manualmente, mas ontem automatizamos o fluxo quando vimos que estava falhando no Safari.",
              note: "Contrasta hábito pasado (fazia) con acción cerrada (automatizamos, vimos) y acción en curso en pasado (estava falhando).",
            },
            {
              label: "Plan semanal con 'a gente', 'vou + infinitivo' y conectores",
              input:
                "Mañana voy a revisar el reporte; además, nosotros vamos a ajustar el cronograma, es decir, entregamos el viernes.",
              output:
                "Amanhã eu vou revisar o relatório; além disso, a gente vai ajustar o cronograma, ou seja, entregamos na sexta-feira.",
              note: "Aplica futuro inmediato (vou revisar / a gente vai ajustar), 'a gente' en 3ª persona singular y dos conectores B1 (além disso, ou seja).",
            },
          ],
          actionableLab: {
            title: "Relato B1 de 90 Segundos: Pasado, Cambio y Próximos Pasos",
            durationMinutes: 25,
            stack: ["Conjugação.com.br", "Grabadora de voz", "Cuaderno"],
            steps: [
              "Verifica en Conjugação.com.br el Perfeito e Imperfeito de 5 verbos irregulares de altísima frecuencia: fazer, ter, ir, ver, poder.",
              "Escribe un guion de 6 frases contando: (1) cómo trabajabas antes (Imperfeito), (2) qué cambio concreto hiciste recientemente (Perfeito), y (3) qué va a hacer tu equipo ('a gente vai...') esta semana.",
              "Inserta al menos 3 conectores B1 distintos (porém, além disso, ou seja, aliás, apesar de) revisando que no haya 'vou ir' ni 'a gente vamos'.",
              "Graba el relato en voz alta sin leer palabra por palabra, manteniendo ritmo natural y gerundios en -ndo.",
            ],
            deliverable:
              "Guion revisado de 6 frases + grabación de 90 s usando Perfeito, Imperfeito, 'a gente' y 3 conectores.",
          },
          assessmentPrompt:
            "Escribe un párrafo de 5–6 frases en portugués brasileño contando una mejora que implementaste en tu trabajo o estudio: incluye (1) cómo era antes (Imperfeito), (2) qué hiciste exactamente (Perfeito), (3) qué vas a hacer la próxima semana (vou + inf. o 'a gente vai'), y (4) al menos 2 conectores naturales (porém, além disso, ou seja, apesar de).",
        },
      ],
    },
    {
      id: "pt-l3",
      code: "B2",
      title: "Portugués Profesional Tech con Equipos de Brasil",
      description:
        "Comunícate con precisión ejecutiva en dailies, homologação, discusiones de arquitectura, PR reviews y demos con equipos brasileños.",
      modules: [
        {
          id: "pt-m3-tech-brazil",
          title:
            "Portugués Profesional Tech: Dailies, Homologação, Arquitectura y Presentaciones",
          subtitle:
            "Vocabulario real de ingeniería en São Paulo / Florianópolis / remoto BR",
          cognitiveLevel: "B2",
          objectives: [
            "Dar updates claros y concisos en dailies y refinamientos usando la jerga real de ingeniería brasileña (homologação, subir pra prod, destravar, gargalo, alinhamento).",
            "Reportar bugs, riesgos técnicos y trade-offs de arquitectura con diplomacia brasileña (firme en los datos, cálido en la forma).",
            "Estructurar una mini-presentación técnica o demo en pt-BR con apertura, transición de puntos y cierre accionable.",
          ],
          officialResources: [
            {
              title: "Engineering Blog — Nubank (pt-BR / Tech)",
              url: "https://building.nubank.com.br/",
            },
            {
              title: "Alura — Artigos de Tecnologia em Português",
              url: "https://www.alura.com.br/artigos",
            },
          ],
          theoryMarkdown: `### 1. Glosario Real de Ingeniería en Brasil (Lo que NO está en diccionarios escolares)

En empresas tech de Brasil mezclan términos en inglés (pronunciados a la brasileña) con vocabulario corporativo propio de pt-BR:

| Término pt-BR | Contexto Tech | Equivalente en ES / EN | Ejemplo en reunión |
| :--- | :--- | :--- | :--- |
| \`homologação\` (o \`HML\`) | Entorno pre-producción | Staging / UAT | \`Subimos a feature pra homologação.\` |
| \`subir para produção\` | Desplegar | Deploy to prod | \`Vamos subir pra prod hoje às 16h?\` |
| \`destravar\` | Resolver un bloqueo | Unblock | \`Preciso de 10 min com o back pra destravar o endpoint.\` |
| \`gargalo\` | Cuello de botella | Bottleneck | \`O gargalo está na consulta ao banco.\` |
| \`alinhamento\` | Sincronización | Alignment / Sync | \`Podemos fazer um alinhamento rápido depois da daily?\` |
| \`ponto de atenção\` | Riesgo / advertencia | Heads-up / Risk | \`Um ponto de atenção: o token expira em 15 min.\` |
| \`contorno\` / \`workaround\` | Solución temporal | Workaround | \`Temos um contorno temporário enquanto sai o fix.\` |
| \`derrubar\` / \`cair\` | Caerse un servicio | Go down / Crash | \`O pico de tráfego derrubou o serviço de pagamento.\` |
| \`voltar a versão\` / \`rollback\` | Revertir release | Rollback | \`Se a taxa de erro subir, a gente faz rollback.\` |

### 2. Cultura Comunicativa Brasileña en Tech (Tono B2)

En Brasil, ir demasiado directo o seco (*"Isso está errado, refaça"*) suele percibirse como rudo. El estilo profesional efectivo combina **cordialidad + objetividad técnica**:

- **Suavizadores profesionales**:
  - \`Só um ponto de atenção aqui...\` (Solo un punto de atención aquí...)
  - \`Faz sentido a gente validar X antes de subir?\` (¿Tiene sentido que validemos X antes de desplegar?)
  - \`Na minha visão, o maior risco é...\` (En mi opinión, el mayor riesgo es...)
  - \`Consegue dar uma olhada nesse log comigo?\` (¿Puedes echar un vistazo a este log conmigo?)
- **Estructura de Daily en 30 segundos**:
  1. **Ayer**: \`Ontem eu finalizei...\` / \`Eu validei o cenário X em homologação.\`
  2. **Hoy**: \`Hoje eu vou focar em...\` / \`Vou rodar a regressão do checkout.\`
  3. **Bloqueos**: \`Estou com um bloqueio em...\` / \`Sem impedimentos por enquanto.\`

### 3. Frases de Arquitectura, PR Reviews y Presentaciones

- **Apertura de demo / presentación**: \`Bom dia, pessoal! Hoje quero mostrar rapidamente como ficou o fluxo de X e os resultados dos testes.\`
- **Trade-off de arquitectura**: \`Essa abordagem reduz a latência, porém aumenta o acoplamento; por isso, sugiro começarmos com um contrato bem definido.\`
- **Feedback constructivo en PR / Bug**: \`Boa implementação! Encontrei apenas um cenário de borda quando o payload vem vazio — deixei os passos de reprodução no ticket.\`
- **Cierre con próximos pasos**: \`Combinado então: eu abro o ticket agora, o time de back ajusta em HML e amanhã de manhã a gente revalida.\`

### 4. Trampas Comunes en B2 Tech

- ❌ Decir *estou embarazado com o atraso* → ✅ \`Peço desculpas pelo atraso\` / \`Fiquei sem graça com o atraso\`.
- ❌ Decir *vamos acordar o escopo* (significa "vamos a despertar el alcance") → ✅ \`Vamos combinar / alinhar o escopo\`.
- ❌ Usar *sucesso* para traducir "suceso/incidente" → \`sucesso\` en portugués significa **éxito**; un incidente es \`incidente\` o \`ocorrência\`.`,
          examples: [
            {
              label: "Update de Daily con bloqueo técnico",
              input:
                "Ayer terminé las pruebas de login en staging, hoy voy a probar pagos, pero estoy bloqueado porque el endpoint devuelve 500.",
              output:
                "Bom dia, pessoal! Ontem eu finalizei os testes de login em homologação. Hoje vou focar no fluxo de pagamento, porém estou com um bloqueio porque o endpoint está retornando erro 500. Alguém do backend consegue fazer um alinhamento rápido depois da daily pra gente destravar isso?",
              note: "Combina 'homologação', 'porém', 'alinhamento rápido' y 'destravar' con tono colaborativo brasileño.",
            },
            {
              label: "Discusión de riesgo de arquitectura antes de release",
              input:
                "Tengo una preocupación: si desplegamos hoy sin caché, la base de datos será un cuello de botella. Propongo validar primero con prueba de carga.",
              output:
                "Pessoal, só um ponto de atenção antes de subir para produção: se a gente liberar hoje sem cache, o banco de dados pode virar um gargalo. Faz sentido rodarmos um teste de carga em HML antes do release?",
              note: "Usa suavizador ('só um ponto de atenção'), 'subir para produção', 'gargalo' y pregunta calibrada ('Faz sentido...?').",
            },
          ],
          actionableLab: {
            title: "Simulación de Daily + Mini-Demo Técnica (2 minutos) en pt-BR",
            durationMinutes: 30,
            stack: ["Guion B2", "Grabadora de voz", "Nubank / Alura Tech Blog"],
            steps: [
              "Lee 1 artículo técnico corto (5 min) en building.nubank.com.br o alura.com.br/artigos y extrae 5 expresiones reales que usarías en tu trabajo.",
              "Redacta un update de Daily (ayer, hoy, bloqueo) + un comentario de reporte de bug con tono diplomático brasileño.",
              "Prepara una mini-demo hablada de 90 segundos presentando una mejora técnica real de tu proyecto (apertura, problema/gargalo, solución, ponto de atenção, próximo paso 'combinado').",
              "Graba la mini-demo en una sola toma sin pausas largas y verifica que no aparezca ningún falso amigo (acordar, oficina, sucesso).",
            ],
            deliverable:
              "Update de Daily + reporte de bug diplomático + audio de mini-demo técnica de 90 s en pt-BR.",
          },
          assessmentPrompt:
            "Redacta un mensaje de Slack para tu squad en Brasil anunciando que encontraste un bug crítico en homologação (HML) que impide subir a produção hoy: explica el impacto con claridad, señala un 'ponto de atenção' sobre el riesgo de rollback y propón un 'alinhamento' concreto con tono profesional brasileño.",
        },
      ],
    },
  ],
};

const japaneseProgressiveTrackRaw: LearningTrack = {
  id: "japanese-progressive",
  title: "Japonés desde 0 (JLPT N5)",
  subtitle:
    "Hiragana & Katakana sin Romaji, Partículas SOV, Cortesía y 25 Kanji (Base para Profe)",
  icon: "languages",
  accentColor: "rose",
  evaluatorSystemPrompt: `Eres un sensei estructurado de japonés nivel JLPT N5 especializado en hispanohablantes autodidactas que construyen una base impecable antes de iniciar clases conversacionales con profesor nativo.

RÚBRICA CERO-BRECHAS (JLPT N5):
1. Alfabeto y lectura:
   - Rechazar dependencia de romaji en respuestas donde se pide Hiragana/Katakana.
   - Vigilar estrictamente vocales largas (おばさん tía vs. おばあさん abuela; ビル edificio vs. ビール cerveza) y consonantes dobles con っ/ッ (sokuon: きって sello vs. きて ven).
2. Gramática N5:
   - Orden SOV estricto (el verbo o です siempre al final).
   - Partículas exactas: は (tema, pronunciada "wa"), が (sujeto/identificación), を (objeto directo, pronunciada "o"), に (tiempo puntual/destino/existencia), で (lugar de acción/medio), へ (dirección, pronunciada "e"), の (posesión/modificador).
   - Forma cortés です / ます (afirmativo, negativo ではありません/ません, pasado でした/ました).
3. Cortesía y base N5:
   - Uso correcto de saludos y expresiones de supervivencia (はじめまして, よろしくお願いします, すみません, ありがとうございます).
4. Idioma del feedback:
   - Explicaciones, fortalezas y nuanceNotes en español claro.
   - polishedResponse y correction en japonés natural (kana + kanji N5 con lectura entre paréntesis cuando ayude).`,
  diagnosticQuestions: [
    {
      id: "jp-diag-1",
      levelCode: "JLPT N5",
      topic: "Kana, Vocales Largas y Pronunciación",
      prompt:
        "Explica por qué en japonés cambiar una vocal larga o una っ pequeña cambia el significado completo de una palabra, y da 2 pares de ejemplos reales (en Hiragana o Katakana).",
    },
    {
      id: "jp-diag-2",
      levelCode: "JLPT N5",
      topic: "Orden SOV, Partículas (は, を, で, に) y Forma Cortés ます",
      prompt:
        "Construye en Hiragana (sin romaji) la oración: 'Yo estudio japonés en casa todos los días a las 7' y explica la función de cada partícula que usaste.",
    },
    {
      id: "jp-diag-3",
      levelCode: "JLPT N5",
      topic: "Autopresentación, Cortesía y Kanji N5",
      prompt:
        "Escribe una autopresentación cortés de 3 frases (saludo inicial, nombre/profesión con です, cierre cortés) e identifica el significado de estos 5 kanji N5: 日本, 水, 人, 今, 行.",
    },
  ],
  levels: [
    {
      id: "jp-l1",
      code: "JLPT N5",
      title: "Base Completa JLPT N5 (Lista para Profesor)",
      description:
        "Domina Kana sin romaji, estructura SOV con partículas esenciales, supervivencia diaria y tus primeros 25 kanji antes de pagar clases 1-a-1.",
      modules: [
        {
          id: "jp-m1-kana-sov",
          title:
            "JLPT N5 · M1: Hiragana & Katakana sin Romaji, Vocales Largas y Pronunciación Real",
          subtitle:
            "Abandona el romaji en 2–3 semanas y entrena oído y moras reales",
          cognitiveLevel: "N5",
          objectives: [
            "Reconocer y leer la estructura de los 46 signos básicos de Hiragana y 46 de Katakana, incluyendo dakuten (゛), handakuten (゜) y combinaciones yōon (きゃ, しゅ, ちょ).",
            "Distinguir y pronunciar correctamente vocales largas (長音), consonante doble con っ pequeño (促音 / sokuon) y el ritmo isócrono por moras.",
            "Aplicar la regla de cuándo usar Hiragana (gramática y palabras nativas) frente a Katakana (préstamos extranjeros, nombres propios extranjeros y énfasis).",
          ],
          officialResources: [
            {
              title: "Tofugu — Learn Hiragana: The Ultimate Guide",
              url: "https://www.tofugu.com/japanese/learn-hiragana/",
            },
            {
              title: "Tofugu — Learn Katakana: The Ultimate Guide",
              url: "https://www.tofugu.com/japanese/learn-katakana/",
            },
            {
              title: "NHK World — Hablemos en Japonés (Audio oficial)",
              url: "https://www.nhk.or.jp/lesson/es/",
            },
          ],
          theoryMarkdown: `### 1. Los 3 Sistemas de Escritura (Sin Miedo)

El japonés combina tres sistemas en la misma oración, cada uno con un rol claro:
- **Hiragana (ひらがな — 46 básicos)**: trazos curvos. Se usa para partículas (\`は, を, に\`), terminaciones verbales (\`ます, でした\`) y palabras nativas sin kanji.
- **Katakana (カタカナ — 46 básicos)**: trazos angulares. Se usa para palabras extranjeras (\`コーヒー\` *kōhī* = café, \`アプリ\` *apuri* = app), nombres extranjeros y onomatopeyas.
- **Kanji (漢字)**: caracteres de significado (raíces de sustantivos, verbos y adjetivos). En M1 te concentras 100% en **soltar el romaji** dominando Hiragana y Katakana.

### 2. Mapa Base de Vocales y Filas (Gojūon) + Modificadores

Las 5 vocales japonesas suenan muy parecidas al español (\`あ a, い i, う u, え e, お o\`), salvo \`う (u)\` que se pronuncia con los labios **relajados sin redondear**.

| Fila | a | i | u | e | o | Trampa de pronunciación |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Vocales | あ / ア | い / イ | う / ウ | え / エ | お / オ | \`う\` sin sacar labios |
| K → G (\`゛\`) | か / が | き / ぎ | く / ぐ | け / げ | こ / ご | \`が\` suave |
| S → Z (\`゛\`) | さ / ざ | **し (shi)** / じ | す / ず | せ / ぜ | そ / ぞ | \`し\` es *shi*, no *si* |
| T → D (\`゛\`) | た / だ | **ち (chi)** / ぢ | **つ (tsu)** / づ | て / で | と / ど | \`つ\` = */ts/* + u |
| H → B / P (\`゛/゜\`) | は / ば / ぱ | ひ / び / ぴ | **ふ (fu)** / ぶ / ぷ | へ / べ / ぺ | ほ / ぼ / ぽ | \`ふ\` soplado entre labios |
| R | ら / ラ | り / リ | る / ル | れ / レ | ろ / ロ | R suave española (como "pero", nunca "perro") |

- **Combinaciones Yōon (ゃ, ゅ, ょ pequeños)**: se unen a la columna \`i\` para formar 1 sola sílaba: \`き + ゃ = きゃ (kya)\`, \`し + ゅ = しゅ (shu)\`, \`ち + ょ = ちょ (cho)\`.

### 3. Moras, Vocales Largas y \`っ\` Pequeño (El Secreto del Ritmo)

El japonés no se mide por acento fuerte como el español, sino por **moras** (pulsos de igual duración, como un metrónomo):
- **Vocal larga** = 2 pulsos. En Hiragana se alarga añadiendo vocal (\`おおきい\`, \`せんせい\`); en Katakana con guion \`ー\` (\`コーヒー\`).
  - \`おばさん\` (o-ba-sa-n, 4 moras) = **tía** vs. \`おばあさん\` (o-ba-a-sa-n, 5 moras) = **abuela**.
  - \`ビル\` (bi-ru) = **edificio** vs. \`ビール\` (bi-i-ru) = **cerveza**.
- **\`っ / ッ\` pequeño (Sokuon)** = 1 pulso de pausa antes de la siguiente consonante:
  - \`きて\` (ki-te, 2 moras) = **ven** vs. \`きって\` (ki-[pausa]-te, 3 moras) = **sello postal**.
  - \`おと\` (o-to) = **sonido** vs. \`おっと\` (o-[pausa]-to) = **esposo**.

### 4. Rutina de 14 Días para Eliminar el Romaji + Trampas Comunes

- **Método probado (Tofugu + reconocimiento activo)**: 2 filas por día (10 caracteres), usando mnemotecnias visuales + quiz de lectura rápida (sin romaji en tus tarjetas SRS). En 5 días lees todo Hiragana; en otros 5, Katakana.
- **Trampas comunes**:
  - ❌ Confundir parejas visuales en Katakana: \`シ (shi)\` vs. \`ツ (tsu)\`, y \`ソ (so)\` vs. \`ン (n)\`. Truco: en \`シ/ン\` los trazos miran hacia la derecha (horizontal); en \`ツ/ソ\` caen desde arriba (vertical).
  - ❌ Leer \`す\` al final de \`です / ます\` como "desu/masu" muy marcado: en habla natural la \`u\` final casi se ensordece (\`des\`, \`mas\`).`,
          examples: [
            {
              label: "Contraste de vocal larga en Katakana y Hiragana",
              input: "Diferencia entre 'edificio' y 'cerveza' / 'tía' y 'abuela'",
              output:
                "ビル (bi-ru = edificio) vs. ビール (bi-i-ru = cerveza) | おばさん (tía) vs. おばあさん (abuela)",
              note: "Marca físicamente cada mora con los dedos: ビル tiene 2 pulsos y ビール tiene 3 pulsos.",
            },
            {
              label: "Uso real de Katakana en vocabulario cotidiano y tech",
              input: "Café, computadora, smartphone, aplicación, restaurante",
              output:
                "コーヒー (kōhī), パソコン (pasokon), スマホ (sumaho), アプリ (apuri), レストラン (resutoran)",
              note: "Leer Katakana desbloquea cientos de palabras instantáneas en menús, señales y documentación tech en Japón.",
            },
          ],
          actionableLab: {
            title: "Sprint Kana sin Romaji: 2 Filas + Lectura de Moras",
            durationMinutes: 25,
            stack: ["Tofugu Hiragana/Katakana Quiz", "Cuaderno", "Audio NHK"],
            steps: [
              "Estudia en Tofugu 2 filas completas de Hiragana (ej. あ-お y か-こ) trazando cada carácter 5 veces en papel mientras pronuncias en voz alta.",
              "Haz una ronda de 5 minutos en el quiz de Tofugu activando solo las filas estudiadas hasta lograr 100% sin dudar.",
              "Lee en voz alta 6 pares mínimos de vocal larga y っ pequeño (おばさん/おばあさん, ビル/ビール, きて/きって) marcando cada mora con golpecitos en la mesa.",
              "Escribe tu nombre en Katakana y 5 palabras tech/cotidianas en Katakana (コーヒー, アプリ, スマホ, カメラ, ホテル) sin mirar romaji.",
            ],
            deliverable:
              "2 filas de Hiragana al 100% en quiz + lista de 5 palabras en Katakana leídas con moras exactas.",
          },
          assessmentPrompt:
            "Responde sin depender de romaji como texto principal: (1) ¿Cuál es la diferencia funcional entre Hiragana y Katakana? (2) Explica qué indican el guion ー en Katakana y la っ pequeña en Hiragana, dando 1 par de ejemplos para cada uno.",
        },
        {
          id: "jp-m2-sov-particles",
          title:
            "JLPT N5 · M2: Orden SOV, Partículas Esenciales (は, が, を, に, で, へ, の) y Forma Cortés (です / ます)",
          subtitle:
            "El motor gramatical que construye el 80% de las oraciones en N5",
          cognitiveLevel: "N5",
          objectives: [
            "Construir oraciones japonesas respetando el orden SOV (el verbo o です cierra siempre la frase).",
            "Elegir sin dudar la partícula correcta entre は, が, を, に, で, へ y の según la función en la oración.",
            "Conjugar oraciones nominales con です y verbales en forma cortés ます (presente/futuro afirmativo, negativo y pasado).",
          ],
          officialResources: [
            {
              title: "Tae Kim's Guide to Learning Japanese",
              url: "https://guidetojapanese.org/learn/",
            },
            {
              title: "Jisho.org — Diccionario Japonés-Inglés",
              url: "https://jisho.org/",
            },
          ],
          theoryMarkdown: `### 1. Orden SOV: El Verbo Manda desde el Final

En español decimos **Sujeto – Verbo – Objeto** (*Yo bebo café*). En japonés es siempre **Sujeto/Tema – (Tiempo) – (Lugar) – Objeto – Verbo (SOV)**:

- Fórmula base: \`[Tema] は [Tiempo] に [Lugar] で [Objeto] を [Verbo ます]。\`
- Ejemplo: \`わたし は まいにち うち で コーヒー を のみます。\`
  - (*Yo + [tema] + todos los días + casa + [lugar acción] + café + [objeto] + bebo.*)
- **Pregunta rápida**: solo añade \`か\` al final de la oración cortés (sin invertir el orden): \`コーヒー を のみますか。\` (¿Bebes café?).

### 2. Las 7 Partículas Esenciales de JLPT N5

Las partículas van **después** de la palabra a la que marcan (son postposiciones):

| Partícula | Lectura | Función principal | Ejemplo N5 |
| :--- | :--- | :--- | :--- |
| **は** | *wa* | Marca el **tema** ("en cuanto a...") | \`わたし は エンジニア です。\` (Yo soy ingeniero.) |
| **が** | *ga* | Marca el **sujeto** específico / existencia / gusto | \`ねこ が すき です。\` (Me gustan los gatos.) |
| **を** | *o* | Marca el **objeto directo** del verbo | \`みず を のみます。\` (Bebo agua.) |
| **に** | *ni* | **Tiempo puntual** (hora/día), **destino** o **existencia** | \`７じ に おきます。\` (Me levanto a las 7.) |
| **で** | *de* | **Lugar donde ocurre una acción** o **medio/herramienta** | \`カフェ で べんきょうします。\` (Estudio en la cafetería.) |
| **へ** | *e* | **Dirección** hacia un lugar (con いきます/きます) | \`にほん へ いきます。\` (Voy hacia Japón.) |
| **の** | *no* | **Posesión** o conexión entre sustantivos (A de B → B の A) | \`わたし の ほん\` (Mi libro / el libro de mí.) |

### 3. Forma Cortés \`です\` (Sustantivos/Adjetivos-na) y \`ます\` (Verbos)

En japonés N5, empezar por la forma cortés (\`です / ます\`) es la vía más segura: suena respetuosa con desconocidos, colegas y profesores.

| Tiempo / Polaridad | Cópula \`です\` (ej. がくせい = estudiante) | Verbo \`ます\` (ej. たべます = comer) |
| :--- | :--- | :--- |
| **Presente / Futuro (+)** | \`がくせい です\` (Soy estudiante) | \`たべます\` (Como / comeré) |
| **Presente / Futuro (-)** | \`がくせい ではありません\` (o \`じゃないです\`) | \`たべません\` (No como) |
| **Pasado (+)** | \`がくせい でした\` (Fui estudiante) | \`たべました\` (Comí) |
| **Pasado (-)** | \`がくせい ではありませんでした\` | \`たべませんでした\` (No comí) |

### 4. Trampas Clásicas de Principiantes en Partículas

- **\`に\` vs. \`で\` para lugares**:
  - Si hay **acción activa** en el lugar (estudiar, comer, trabajar) → usa **\`で\`**: \`うち で はたらきます\` (Trabajo en casa).
  - Si es **existencia estática** (\`あります / います\`) o **destino de movimiento** (\`いきます\`) → usa **\`に\`**: \`とうきょう に いきます\` (Voy a Tokio).
- **Tiempo relativo SIN \`に\`**: las palabras \`きょう\` (hoy), \`あした\` (mañana), \`きのう\` (ayer) y \`まいにち\` (todos los días) **NO llevan \`に\`**. Solo llevan \`に\` las horas, días de la semana y fechas exactas (\`７じ に\`, \`げつようび に\`).`,
          examples: [
            {
              label: "Oración completa SOV con tiempo, lugar de acción y objeto",
              input: "Mañana estudio japonés en la cafetería a las 8.",
              output:
                "あした ８じ に カフェ で にほんご を べんきょうします。",
              note: "Observa: あした (sin に), ８じ に (hora puntual con に), カフェ で (acción en lugar con で), にほんご を (objeto con を) y verbo al final.",
            },
            {
              label: "Contraste afirmativo / negativo / pasado en forma ます",
              input: "Ayer no bebí café; bebí té verde.",
              output:
                "きのう コーヒー を のみませんでした。おちゃ を のみました。",
              note: "Pasado negativo (-ませんでした) frente a pasado afirmativo (-ました), con きのう sin partícula に.",
            },
            {
              label: "Posesión con の y pregunta con か",
              input: "¿Este es tu libro?",
              output: "これは あなた の ほん です か。",
              note: "Orden invertido respecto al español: あなた の ほん (de ti → libro). La partícula か convierte la frase en pregunta.",
            },
          ],
          actionableLab: {
            title: "Taller de 8 Oraciones SOV con Partículas Reales",
            durationMinutes: 25,
            stack: ["Hiragana", "Jisho.org", "Tae Kim's Guide"],
            steps: [
              "Anota 5 verbos N5 en forma ます: たべます (comer), のみます (beber), べんきょうします (estudiar), はたらきます (trabajar), いきます (ir).",
              "Escribe 4 oraciones afirmativas sobre tu rutina real usando la plantilla [Tema]は [Hora]に [Lugar]で [Objeto]を [Verboます]。",
              "Transforma 2 de esas oraciones a pasado positivo (ました) y 2 a pasado negativo (ませんでした).",
              "Lee las 8 oraciones en voz alta asegurándote de pronunciar は como 'wa', を como 'o' y へ como 'e'.",
            ],
            deliverable:
              "8 oraciones en Hiragana/Katakana (4 rutina + 4 pasado) con uso verificado de は, を, に, で y の.",
          },
          assessmentPrompt:
            "Escribe en japonés (Hiragana/Katakana) 3 oraciones corteses y explica por qué elegiste cada partícula: (1) 'Trabajo en casa todos los días', (2) 'Ayer comí sushi en un restaurante', y (3) 'Mañana a las 9 voy a Tokio'.",
        },
        {
          id: "jp-m3-survival-kanji",
          title:
            "JLPT N5 · M3: Frases de Supervivencia, Números/Horas, Cortesía y Primeros 25 Kanji Esenciales",
          subtitle:
            "Todo lo que necesitas dominar antes de tu primera clase con profesor nativo",
          cognitiveLevel: "N5",
          objectives: [
            "Manejar frases de supervivencia y etiqueta japonesa (autopresentación, pedir repetición al profesor, restaurantes y tiendas).",
            "Decir números del 1 al 100, horas (じ/ふん) y días básicos para coordinar horarios y compras.",
            "Reconocer significado y lectura práctica de los primeros 25 kanji esenciales de JLPT N5 (números, tiempo, personas y acciones base).",
          ],
          officialResources: [
            {
              title: "Jisho.org — Búsqueda de Kanji JLPT N5",
              url: "https://jisho.org/search/%23jlpt-n5%20%23kanji",
            },
            {
              title: "NHK World — Frases Útiles en Japonés",
              url: "https://www.nhk.or.jp/lesson/es/",
            },
            {
              title: "IG @japaneseformoockies — Cómo Presentarse en Japonés (Formal e Informal)",
              url: "https://www.instagram.com/p/CyjtYMHpTc_/?img_index=1",
            },
          ],
          theoryMarkdown: `### 1. Frases de Supervivencia y Presentación Formal vs. Informal

Llegar a tu primera clase 1-a-1 sabiendo pedir aclaraciones y distinguir registro formal vs. casual en japonés multiplica el aprovechamiento:

| Situación | Frase en Japonés | Uso real |
| :--- | :--- | :--- |
| Primer encuentro (Formal) | \`はじめまして。[Nombre] です。よろしくお願いします。\` | "Mucho gusto, soy [X]. Quedo a su disposición / gusto en trabajar juntos." (Profesores, colegas, adultos). |
| Primer encuentro (Informal) | \`はじめまして！[Nombre] だよ / [Nombre] です。よろしくね！\` | Registro cercano con amigos de tu edad (evitar con superiores o desconocidos mayores). |
| Pedir que repitan | \`もう いちど おねがいします。\` | "Una vez más, por favor." |
| Pedir más lento | \`もう すこし ゆっくり おねがいします。\` | "Un poco más despacio, por favor." |
| No entender | \`すみません、わかりません。\` | "Disculpe, no entiendo." |
| Pedir en restaurante/tienda | \`[X] を ください。\` / \`[X] を おねがいします。\` | "Deme [X], por favor." |
| Disculpa / llamar atención | \`すみません。\` | Sirve para "disculpe", "perdón" y "mesero, por favor". |
| Agradecer | \`ありがとうございます。\` | "Muchas gracias" (cortés). |

### 2. Números Base (1–10) y Horas (\`じ\` / \`ふん\`)

- **1–10**: \`1 いち (一), 2 に (二), 3 さん (三), 4 よん/し (四), 5 ご (五), 6 ろく (六), 7 なな/しち (七), 8 はち (八), 9 きゅう/く (九), 10 じゅう (十)\`.
- **Decenas**: \`20 にじゅう\`, \`35 さんじゅうご\`, \`100 ひゃく (百)\`.
- **Horas (\`〜じ\`) — 3 excepciones obligatorias**:
  - \`4じ\` = **よじ** (no *yonji*), \`7じ\` = **しちじ**, \`9じ\` = **くじ** (no *kyūji*).
  - \`半 (はん)\` = y media: \`７じ はん\` (7:30).

### 3. Tus Primeros 25 Kanji Esenciales (JLPT N5)

No memorices listas abstractas de lecturas *On'yomi/Kun'yomi* aisladas: aprende cada kanji con **1 significado claro + 1 palabra real**:

| Grupo | Kanji (25) | Palabra real de anclaje |
| :--- | :--- | :--- |
| **Números (10)** | \`一 二 三 四 五 六 七 八 九 十\` | \`一じ\` (1:00), \`十月\` (octubre) |
| **Tiempo (5)** | \`日\` (día/sol), \`月\` (mes/luna), \`年\` (año), \`今\` (ahora), \`時\` (hora) | \`今日\` (*kyō* hoy), \`今月\` (este mes), \`時間\` (tiempo) |
| **Personas / País (5)** | \`人\` (persona), \`私\` (yo), \`先\` (antes), \`生\` (vida), \`本\` (libro/origen) | \`日本人\` (japonés), \`先生\` (*sensei*), \`本\` (*hon* libro) |
| **Acciones / Mundo (5)** | \`水\` (agua), \`食\` (comer), \`飲\` (beber), \`行\` (ir), \`見\` (ver) | \`水\` (*mizu*), \`食べます\`, \`飲みます\`, \`行きます\`, \`見ます\` |

### 4. Checklist: ¿Cuándo Estás Listo para Profesor?

Estás listo para sacar máximo ROI de un profesor (italki / academia) cuando cumples estas 4 condiciones:
1. Lees Hiragana y Katakana sin romaji (aunque sea despacio).
2. Armas oraciones SOV con \`は, を, に, で, の\` y \`です/ます\`.
3. Entiendes y dices horas, precios básicos y frases de aula (\`もう いちど おねがいします\`).
4. Reconoces estos primeros 25 kanji en contexto.`,
          examples: [
            {
              label: "Autopresentación completa lista para primera clase con profesor",
              input:
                "Mucho gusto. Soy Alex, de Colombia. Trabajo como ingeniero. Estudio japonés todos los días. Encantado de conocerlo.",
              output:
                "はじめまして。アレックス です。コロンビア から きました。エンジニア です。まいにち にほんご を べんきょうします。よろしく おねがいします。",
              note: "Combina Katakana (アレックス, コロンビア, エンジニア), estructura SOV y etiqueta de apertura/cierre.",
            },
            {
              label: "Pedir en restaurante y usar horas con excepciones",
              input:
                "Disculpe, un agua y un ramen, por favor. La reunión es a las 4:30.",
              output:
                "すみません、水 (みず) と ラーメン を ください。かいぎ は 四時 (よじ) はん です。",
              note: "Aplica 水 (kanji N5), を ください para pedir, y la excepción 四時 = よじ (nunca yonji).",
            },
          ],
          actionableLab: {
            title: "Simulacro de Primera Clase (15 min) + Mazos de 25 Kanji",
            durationMinutes: 25,
            stack: ["Jisho.org", "Flashcards SRS", "Grabadora de voz"],
            steps: [
              "Crea 10 flashcards iniciales con los 10 kanji no-numéricos más frecuentes (日, 月, 今, 時, 人, 本, 水, 食, 行, 見) poniendo el kanji + palabra de ejemplo en el frente y lectura en Hiragana + significado atrás.",
              "Practica en voz alta decir 6 horas distintas incluyendo las 3 excepciones obligatorias (4:00 よじ, 7:30 しちじはん, 9:00 くじ).",
              "Graba tu autopresentación completa de 5 frases en japonés + las 2 frases de aula ('una vez más por favor' y 'más despacio por favor') sin mirar texto.",
            ],
            deliverable:
              "10 tarjetas SRS de kanji N5 + grabación de autopresentación y frases de aula listas para profesor.",
          },
          assessmentPrompt:
            "Simula el inicio de tu primera clase con un profesor japonés: (1) preséntate en 4 frases (saludo, nombre, profesión, cierre cortés), (2) escribe cómo le pedirías que hable un poco más despacio, y (3) escribe la lectura en Hiragana y el significado de: 日本人, 水, 食べます, 四時 y 今日.",
        },
      ],
    },
  ],
};

const musicFoundationsTrackRaw: LearningTrack = {
  id: "music-foundations",
  title: "Música desde 0: Guitarra, Piano & Canto",
  subtitle:
    "Base Autodidacta de 15–20 min/día (Ergonomía, Ritmo y Técnica Limpia) antes de Profe",
  icon: "sparkles",
  accentColor: "violet",
  evaluatorSystemPrompt: `Eres un mentor de iniciación musical práctica (guitarra, piano y canto) enfocado en ergonomía, prevención de lesiones/malos hábitos y práctica deliberada con metrónomo antes de comenzar clases con un profesor presencial.

RÚBRICA DE EVALUACIÓN:
1. Guitarra: auditar postura sin tensión en muñeca, pisada cerca del traste, uso de dedos guía en cambios de acordes (Em, G, C, D, A), One-Minute Changes y ritmo constante con metrónomo.
2. Piano: auditar mano en cúpula, muñeca nivelada, digitación estándar de Do mayor (1-2-3-1-2-3-4-5), comprensión de tríadas I–V–vi–IV y estudio de manos separadas antes de juntarlas.
3. Canto: auditar seguridad vocal absoluta (cero tensión de garganta/mandíbula), respiración costo-diafragmática sin subir hombros, calentamiento SOVT (lip trills / pajilla) y regla de parar ante cualquier ardor o fatiga.
4. Feedback práctico, motivador y concreto en español.`,
  diagnosticQuestions: [
    {
      id: "mus-diag-1",
      levelCode: "Guitarra 0",
      topic: "Ergonomía, 5 Acordes Abiertos y Metrónomo",
      prompt:
        "¿Por qué la mayoría de principiantes en guitarra sufren trasteo o dolor de muñeca al cambiar entre G, C y D, y cómo estructurarías 15 minutos diarios con metrónomo para solucionarlo?",
    },
    {
      id: "mus-diag-2",
      levelCode: "Piano 0",
      topic: "Postura en Cúpula, Escala de Do Mayor y Tríadas",
      prompt:
        "Explica cómo funciona el paso del pulgar en la escala de Do mayor con la mano derecha (1-2-3-1-2-3-4-5) y qué notas componen los 4 acordes de la progresión I–V–vi–IV en Do mayor.",
    },
    {
      id: "mus-diag-3",
      levelCode: "Canto 0",
      topic: "Respiración Costo-Diafragmática, SOVT y Salud Vocal",
      prompt:
        "¿Por qué se recomienda calentar con ejercicios SOVT (lip trills o fonación en pajilla) antes de cantar una canción y qué señales físicas te obligan a detener la práctica de inmediato?",
    },
  ],
  levels: [
    {
      id: "mus-guitar",
      code: "Guitarra 0",
      title: "Guitarra desde 0: Afinación, 5 Acordes Abiertos y Ritmo",
      description:
        "Construye memoria muscular limpia en 15 min/día: postura sin tensión, Em–G–C–D–A, One-Minute Changes y rasgueo con metrónomo.",
      modules: [
        {
          id: "mus-guitar-m1",
          title:
            "Guitarra desde 0: Afinación, Postura sin Tensión, 5 Acordes Abiertos (Em, G, C, D, A), One-Minute Changes y Rasgueo",
          subtitle:
            "Base técnica limpia (método JustinGuitar) para llegar a tu primer profesor sin vicios",
          cognitiveLevel: "Inicial",
          objectives: [
            "Afinar la guitarra en estándar (E–A–D–G–B–e) y adoptar una postura relajada con pulgar centrado detrás del mástil y pisada justo detrás del traste.",
            "Formar y sonar limpios los 5 acordes abiertos esenciales (Em, G, C, D, A) cuerda por cuerda sin muteos accidentales.",
            "Superar 30 cambios limpios por minuto (One-Minute Changes) entre pares clave y sostener rasgueo constante en 4/4 con metrónomo a 60 BPM.",
          ],
          officialResources: [
            {
              title: "JustinGuitar — Beginner Guitar Course Grade 1 (Gratuito)",
              url: "https://www.justinguitar.com/classes/beginner-guitar-course-grade-one",
            },
            {
              title: "Fender Online Guitar Tuner",
              url: "https://www.fender.com/online-guitar-tuner",
            },
            {
              title: "IG @amitsharma_guitar — Disciplina e Independencia de Dedos (Fingerstyle)",
              url: "https://www.instagram.com/p/DTubLvvEjut/",
            },
            {
              title: "TikTok @leveviolao — Tutorial Práctico de Guitarra: Beggin' (Måneskin)",
              url: "https://www.tiktok.com/@leveviolao/video/7227099056802155781",
            },
          ],
          theoryMarkdown: `### 1. Afinación Estándar y Postura sin Tensión

Antes de tocar una sola nota, **afina siempre** (entrena tu oído desde el día 1):
- De la cuerda más gruesa (6ª) a la más fina (1ª): **\`E – A – D – G – B – e\`** (*Mi – La – Re – Sol – Si – mi*). Mnemotecnia: **E**lephants **A**nd **D**onkeys **G**row **B**ig **e**ars.
- **3 reglas anti-lesión en mano izquierda**:
  1. **Pulgar detrás del mástil** (apuntando hacia arriba, nunca aplastando el borde con fuerza excesiva).
  2. **Pisa justo detrás de la barrita metálica del traste** (no en el medio ni encima del metal): requiere la mitad de presión y elimina el trasteo (*buzz*).
  3. **Punta de los dedos en arco** (uñas muy cortas en mano izquierda) para no rozar y silenciar la cuerda de abajo.

### 2. Los 5 Acordes Abiertos Esenciales (Notación \`6-5-4-3-2-1\`)

\`x\` = no tocar esa cuerda | \`0\` = cuerda al aire | número = traste.

| Acorde | Cuerdas \`6-5-4-3-2-1\` | Dedos clave (1=índice, 2=medio, 3=anular) | Consejo de limpieza |
| :--- | :--- | :--- | :--- |
| **Em** | \`0-2-2-0-0-0\` | Dedos 2 y 3 (o 1 y 2) en traste 2 | Acorde más fácil: verifica que la 3ª cuerda (\`G\`) suene libre. |
| **A** | \`x-0-2-2-2-0\` | Dedos 1-2-3 juntos en traste 2 (cuerdas 4-3-2) | Empieza el rasgueo desde la 5ª cuerda (\`A\`). |
| **D** | \`x-x-0-2-3-2\` | 1 (3ª/t2), 3 (2ª/t3), 2 (1ª/t2) | Rasguea solo cuerdas 4-3-2-1; arquea el dedo 3 para no mutear la 1ª. |
| **G** | \`3-2-0-0-0-3\` | 2 (6ª/t3), 1 (5ª/t2), 3 (1ª/t3) | Mantén muñeca baja y relajada; el dedo 3 puede anclarse hacia D/C. |
| **C** | \`x-3-2-0-1-0\` | 3 (5ª/t3), 2 (4ª/t2), 1 (2ª/t1) | Arquea bien el dedo 1 para que la 1ª cuerda al aire suene limpia. |

### 3. One-Minute Changes + Rasgueo con Metrónomo (El Motor Real)

- **One-Minute Changes (JustinGuitar)**: elige un par de acordes (ej. \`Em ↔ D\` o \`G ↔ C\`), pon un temporizador de **60 segundos** y cuenta cuántos cambios limpios logras. Meta inicial: **30 cambios/min** (suficiente para canciones lentas); meta sólida: **60 cambios/min**.
- **Regla de oro del rasgueo**: la mano derecha es un **péndulo constante** (abajo en el pulso \`1-2-3-4\`, arriba en el \`&\`). Aunque la mano izquierda tarde un instante, **la mano derecha NO se detiene**.
- **Patrón universal de arranque (60 BPM, 4/4)**:
  - Semana 1: 4 rasgueos hacia abajo (\`↓  ↓  ↓  ↓\`, uno por cada clic del metrónomo).
  - Semana 2: \`↓   ↓ ↑   ↑ ↓ ↑\` (*1, 2-&, &-4-&* — el patrón folk/pop que sirve para cientos de canciones).

### 4. Canciones Reales para Practicar con Estos 5 Acordes + Trampas Comunes

- **Canciones ideales (2 a 4 acordes) y Reto Práctico**: *Horse With No Name* (Em–D6), *Knockin' on Heaven's Door* (G–D–Am/C), *Stand By Me* (G–Em–C–D), *Zombie* (Em–C–G–D), *De Música Ligera* y el tutorial rítmico de ***Beggin'* (Måneskin — \`@leveviolao\`)** para entrenar groove y acentos.
- **Puente hacia Fingerstyle (\`@amitsharma_guitar\`)**: dedica 3–5 minutos al inicio a ejercicios lentos de **disciplina e independencia de dedos** (sin levantar dedos guía innecesariamente y alternando pulgar \`p\` en bajos con \`i-m-a\` en agudos a 50–60 BPM).
- **Trampas comunes**:
  - ❌ Practicar 2 horas el domingo y nada entre semana → ✅ **15 minutos todos los días** construye callos y memoria muscular 3× más rápido.
  - ❌ Apretar el mástil con toda la fuerza del brazo → ✅ haz la prueba de aflojar hasta que la cuerda apenas suene limpia: esa es la presión mínima real.`,
          examples: [
            {
              label: "Progresión clásica de 4 acordes (Stand By Me / Pop)",
              input: "Compás 4/4 a 60 BPM · 1 compás por acorde",
              output: "| G (↓ ↓ ↓ ↓) | Em (↓ ↓ ↓ ↓) | C (↓ ↓ ↓ ↓) | D (↓ ↓ ↓ ↓) |",
              note: "Anticípate visualmente al siguiente acorde en el pulso 4. No detengas el péndulo de la mano derecha.",
            },
            {
              label: "Prueba de limpieza cuerda por cuerda (Arpegio de auditoría)",
              input: "Acorde C (x-3-2-0-1-0)",
              output:
                "Toca lentamente 5ª → 4ª → 3ª → 2ª → 1ª una por una. Si la 1ª suena 'thud' apagada, arquea más el dedo 1 y adelanta ligeramente la muñeca.",
              note: "30 segundos de auditoría cuerda por cuerda evitan memorizar posiciones sucias.",
            },
          ],
          actionableLab: {
            title:
              "Rutina Diaria de 20 Min: Afinación + One-Minute Changes + Metrónomo 60 BPM",
            durationMinutes: 20,
            stack: ["Guitarra", "Afinador (Fender / app)", "Metrónomo 60 BPM"],
            steps: [
              "3 min: Afina E-A-D-G-B-e y revisa postura (hombros bajos, pulgar detrás del mástil).",
              "5 min: Auditoría cuerda por cuerda de Em, G, C, D y A (corrige cualquier cuerda muteada acercando el dedo al traste).",
              "6 min: Haz 3 rondas de One-Minute Changes (Em↔D, G↔C, D↔A) anotando tu puntaje real en cada par.",
              "6 min: Pon el metrónomo a 60 BPM y toca la progresión | G | Em | C | D | con 4 rasgueos abajo por compás durante 2 minutos sin parar.",
            ],
            deliverable:
              "Registro numérico de tus 3 pares de One-Minute Changes + 2 minutos continuos de | G | Em | C | D | a 60 BPM.",
          },
          assessmentPrompt:
            "Explica: (1) dónde debe apoyar exactamente la yema del dedo respecto al traste metálico para evitar trasteo sin exceso de fuerza, (2) cómo funciona el ejercicio de One-Minute Changes, y (3) por qué la mano derecha no debe detenerse aunque la izquierda llegue tarde al cambio.",
        },
      ],
    },
    {
      id: "mus-piano",
      code: "Piano 0",
      title: "Piano desde 0: Teclado, Escala de Do Mayor y Tríadas I–V–vi–IV",
      description:
        "Domina la geografía del teclado, postura en cúpula, digitación estándar 1-2-3-1-2-3-4-5 y acompañamiento con ambas manos.",
      modules: [
        {
          id: "mus-piano-m1",
          title:
            "Piano desde 0: Orientación del Teclado, Mano en Cúpula, Escala de Do Mayor, Tríadas (I–V–vi–IV) e Independencia",
          subtitle:
            "Aprende a acompañar canciones reales con técnica saludable desde la semana 1",
          cognitiveLevel: "Inicial",
          objectives: [
            "Ubicar instantáneamente cualquier nota natural usando los grupos de 2 y 3 teclas negras como brújula visual.",
            "Mantener muñeca nivelada y mano en forma de cúpula (sin colapsar falanges ni tensar hombros) al tocar.",
            "Ejecutar la escala de Do mayor con digitación estándar (1-2-3-1-2-3-4-5) y acompañar la progresión C–G–Am–F con manos separadas y luego juntas a 60 BPM.",
          ],
          officialResources: [
            {
              title: "Musictheory.net — Lecciones y Ejercicios de Teclado",
              url: "https://www.musictheory.net/lessons",
            },
            {
              title: "Pianote — Beginner Piano Lessons & Posture",
              url: "https://www.pianote.com/blog/piano-posture/",
            },
            {
              title: "IG @argentinaduranpianista — Coordinación e Independencia de Manos y Dedos",
              url: "https://www.instagram.com/p/CTLR6l_FQ92/",
            },
          ],
          theoryMarkdown: `### 1. Orientación del Teclado y Postura en Cúpula

El teclado repite un patrón idéntico de **grupos de 2 y 3 teclas negras**:
- **Do (\`C\`)** está siempre inmediatamente a la **izquierda del grupo de 2 teclas negras**.
- **Fa (\`F\`)** está siempre inmediatamente a la **izquierda del grupo de 3 teclas negras**.
- Numeración universal de dedos (en ambas manos): **\`1 = pulgar, 2 = índice, 3 = medio, 4 = anular, 5 = meñique\`**.
- **Postura ergonómica**:
  - Antebrazos paralelos al suelo (ajusta altura del banco).
  - **Mano en cúpula**: imagina sostener una pelota de tenis suave debajo de la palma; toca con la yema firme sin que la última articulación del dedo se hunda hacia adentro.
  - Hombros caídos y muñeca flexible (nunca bloqueada hacia abajo ni levantada en exceso).

### 2. Escala de Do Mayor y el Paso del Pulgar

Para tocar 8 notas (\`C–D–E–F–G–A–B–C\`) con solo 5 dedos sin dar saltos bruscos, existe una digitación universal:

| Mano | Notas | Digitación exacta | Punto clave técnico |
| :--- | :--- | :--- | :--- |
| **Derecha (asc.)** | \`C - D - E - F - G - A - B - C\` | **\`1 - 2 - 3 - (1) - 2 - 3 - 4 - 5\`** | El pulgar \`1\` pasa **por debajo** del dedo \`3\` al llegar a \`F\` (sin levantar el codo). |
| **Derecha (desc.)** | \`C - B - A - G - F - E - D - C\` | **\`5 - 4 - 3 - 2 - 1 - (3) - 2 - 1\`** | El dedo \`3\` cruza suave **por encima** del pulgar al bajar a \`E\`. |
| **Izquierda (asc.)** | \`C - D - E - F - G - A - B - C\` | **\`5 - 4 - 3 - 2 - 1 - (3) - 2 - 1\`** | Espejo exacto de la derecha: el \`3\` cruza sobre el \`1\` en \`A\`. |

### 3. Tríadas y la Progresión Universal \`I – V – vi – IV\`

Una **tríada básica** en posición fundamental se forma tocando **1 tecla sí, 1 tecla no** (dedos \`1 – 3 – 5\` en mano derecha):

| Grado | Acorde | Notas (teclas blancas) | Carácter |
| :--- | :--- | :--- | :--- |
| **I** | **C (Do mayor)** | \`C – E – G\` | Reposo / casa |
| **V** | **G (Sol mayor)** | \`G – B – D\` | Tensión luminosa |
| **vi** | **Am (La menor)** | \`A – C – E\` | Emotivo / nostálgico |
| **IV** | **F (Fa mayor)** | \`F – A – C\` | Apertura / impulso |

- **Canciones famosas con esta progresión**: *Let It Be* (The Beatles), *Someone Like You* (Adele), *With or Without You* (U2), *No Woman, No Cry* (Bob Marley).

### 4. Método de Independencia de Manos + Trampas Comunes

Nunca juntes ambas manos desde el minuto 1. Usa el protocolo en **3 capas**:
1. **Solo Mano Derecha (MD)**: tríadas en redondas o negras a 60 BPM hasta tocarlas sin mirar.
2. **Solo Mano Izquierda (MI)**: solo la nota raíz (bajo: \`C, G, A, F\`) en blancas o redondas a 60 BPM.
3. **Juntas a 50–60 BPM**: primero en redondas (1 golpe cada 4 tiempos) y luego MD en negras (4 golpes) mientras MI sostiene la redonda (1 golpe largo). Complementa con los drills de **coordinación e independencia de manos y dedos (\`@argentinaduranpianista\`)** para destrabar el dedo 4 (anular) y el movimiento contrario entre manos.

- **Trampas comunes**:
  - ❌ Mirar constantemente los dedos para cada acorde → ✅ usa el tacto de las teclas negras para orientarte.
  - ❌ Tocar demasiado rápido y frenar en el cambio \`Am → F\` → ✅ baja el metrónomo a 50 BPM para que el pulso jamás se rompa.`,
          examples: [
            {
              label: "Acompañamiento pop base en 4/4 (Manos Juntas)",
              input: "Progresión I–V–vi–IV (C – G – Am – F) a 60 BPM",
              output:
                "MI (bajo sostenido 4 tiempos): C (1-2-3-4) | G (1-2-3-4) | A (1-2-3-4) | F (1-2-3-4) || MD (tríada en cada pulso): C-C-C-C | G-G-G-G | Am-Am-Am-Am | F-F-F-F",
              note: "Este patrón simple entrena independencia real: mano izquierda sostiene mientras mano derecha marca el pulso.",
            },
            {
              label: "Mini-truco de inversiones (menos salto en la mano derecha)",
              input: "Cambio de C (C-E-G) a F (F-A-C) sin saltar toda la mano",
              output:
                "Mantén la nota C con el pulgar (1) y mueve solo dos dedos: E→F (dedo 3) y G→A (dedo 5), formando C–F–A (F en 2ª inversión).",
              note: "Conservar notas comunes entre acordes hace que el acompañamiento suene profesional y reduzca errores.",
            },
          ],
          actionableLab: {
            title:
              "Sesión de 20 Min: Do Mayor (Paso del Pulgar) + C–G–Am–F en 3 Capas",
            durationMinutes: 20,
            stack: ["Piano / Teclado (61+ teclas)", "Metrónomo 55–60 BPM"],
            steps: [
              "3 min: Ubica todos los Do (C) y Fa (F) del teclado usando los grupos de 2 y 3 teclas negras; ajusta postura y mano en cúpula.",
              "6 min: Practica la escala de Do mayor con MD (1-2-3-1-2-3-4-5) subiendo y bajando muy lento, vigilando que el codo no se levante en el paso del pulgar.",
              "5 min: Toca la progresión C–G–Am–F solo con MD (dedos 1-3-5) y luego solo con MI (bajos C-G-A-F) a 60 BPM.",
              "6 min: Une ambas manos a 55 BPM: MI sostiene cada bajo 4 tiempos mientras MD marca 4 negras por compás durante 4 vueltas seguidas.",
            ],
            deliverable:
              "Escala de Do mayor fluida (MD) + 4 vueltas estables de C–G–Am–F con manos juntas a 55–60 BPM.",
          },
          assessmentPrompt:
            "Responde con precisión: (1) ¿Cuál es la digitación ascendente de la escala de Do mayor en la mano derecha y qué error técnico debes evitar al pasar el pulgar? (2) ¿Por qué estudiar manos separadas acelera la independencia frente a juntarlas desde el inicio?",
        },
      ],
    },
    {
      id: "mus-canto",
      code: "Canto 0",
      title: "Canto desde 0: Respiración, SOVT, Afinación y Salud Vocal",
      description:
        "Aprende a usar tu voz con cero tensión de garganta: respiración costo-diafragmática, lip trills / pajilla, oído afinado y reglas de cuidado vocal.",
      modules: [
        {
          id: "mus-canto-m1",
          title:
            "Canto desde 0: Respiración Costo-Diafragmática, Calentamiento SOVT (Lip Trills / Pajilla), Afinación y Salud Vocal",
          subtitle:
            "Protege tus cuerdas vocales y construye afinación limpia antes de buscar potencia",
          cognitiveLevel: "Inicial",
          objectives: [
            "Activar respiración costo-diafragmática (expansión baja de costillas y abdomen sin elevar hombros) y controlar la salida constante del aire.",
            "Ejecutar calentamientos SOVT (Semi-Occluded Vocal Tract: lip trills y fonación en pajilla) para coordinar aire y cuerdas vocales sin tensión.",
            "Entrenar afinación básica (matching de notas de 5 grados) y aplicar reglas estrictas de salud vocal para prevenir fatiga o lesiones.",
          ],
          officialResources: [
            {
              title: "NIDCD (NIH) — Taking Care of Your Voice",
              url: "https://www.nidcd.nih.gov/health/taking-care-your-voice",
            },
            {
              title: "Musictheory.net — Ear Training (Pitch & Intervals)",
              url: "https://www.musictheory.net/exercises/ear-note",
            },
          ],
          theoryMarkdown: `### 1. Regla #1 de Salud Vocal: Cero Tensión de Garganta

Las cuerdas vocales son tejidos delicados de pocos milímetros: **cantar nunca debe doler, arder ni raspar**.
- **Semáforo de seguridad vocal**:
  - 🟢 **Verde**: sensación de facilidad, vibración ligera en labios/nariz/pómulos, cuello suelto.
  - 🟡 **Amarillo**: notas forzadas, carraspeo frecuente o mandíbula rígida → baja volumen, hidrátate y vuelve a SOVT suave.
  - 🔴 **Rojo (PARA DE INMEDIATO)**: ardor, picazón, voz ronca o pérdida de agudos suaves → reposo vocal total y agua a temperatura ambiente. **Nunca** carraspees fuerte (golpea las cuerdas); traga saliva o toma un sorbo de agua.
- **Hidratación real**: bebe agua 1–2 horas antes de cantar (el agua hidrata las cuerdas por vía sistémica, no solo al pasar por la garganta).

### 2. Respiración Costo-Diafragmática (El Motor del Aire)

La respiración alta (subir pecho y hombros) tensa el cuello y te deja sin aire a mitad de frase.
1. Coloca tus manos en los costados de las **costillas inferiores**.
2. Inhala lento por nariz/boca durante 4 tiempos sintiendo que **las costillas se expanden hacia los lados y atrás**, mientras los hombros permanecen completamente quietos.
3. Exhala en una **\`S\` continua y pareja** (\`sssssssss...\`) durante 10–15 segundos sin empujar de golpe al inicio ni colapsar el pecho al final. Eso es dosificación de aire (apoyo).

### 3. Calentamiento SOVT (Lip Trills y Pajilla)

Los ejercicios **SOVT** (*Semi-Occluded Vocal Tract*) estrechan la salida del aire en los labios, creando una contrapresión benigna que **ayuda a las cuerdas vocales a vibrar con mínimo esfuerzo**:
- **Lip Trills (vibración de labios, \`brrrrr\`)**: junta los labios relajados (si cuesta, apoya dos dedos suavemente en las mejillas cerca de las comisuras) y desliza una sirena suave de grave a agudo y vuelta abajo. Si el labio deja de vibrar, significa que cortaste el flujo de aire o apretaste la garganta.
- **Fonación en pajilla (straw phonation)**: sopla suavemente a través de una pajilla delgada mientras haces una nota o melodía en \`u\`. Ideal si los lip trills aún no te salen o si quieres calentar en silencio.

### 4. Afinación Básica (Oído → Imaginación → Voz)

Antes de cantar una canción completa, entrena **pitch matching** (igualar una nota):
1. Toca una nota cómoda en piano o app afinador (ej. \`C4\` o \`G3\` según tu rango cómodo).
2. **Escucha 2 segundos** e imagina el sonido en tu mente antes de abrir la boca.
3. Emite un \`mmm\` (humming) suave igualando la altura; luego sube y baja en escala de 5 notas (\`1–2–3–4–5–4–3–2–1\`) con sílabas suaves (\`mi-me-ma-mo-mu\` o \`nu\`).

- **Trampas comunes de principiantes**:
  - ❌ Intentar imitar el volumen o registro extremo de un cantante profesional desde el día 1 → ✅ canta primero en tu **rango medio cómodo** (como si hablaras melódicamente) y busca un vocal coach antes de trabajar potencia/belting.
  - ❌ Cantar en frío sin 5 minutos de calentamiento → ✅ siempre empieza por respiración + SOVT.`,
          examples: [
            {
              label: "Secuencia de calentamiento SOVT en 5 notas",
              input: "Rango cómodo medio (ej. C4–G4 o G3–D4 según tu voz)",
              output:
                "Lip trill ('brrr') o pajilla en patrón 1-2-3-4-5-4-3-2-1 subiendo por semitonos solo mientras se sienta 100% libre y sin levantar la barbilla.",
              note: "Mírate al espejo: si la barbilla sube al ir a notas agudas o se marcan venas en el cuello, detente y baja medio tono.",
            },
            {
              label: "Protocolo de 3 pasos para afinar una frase difícil",
              input: "Una estrofa de tu canción favorita que suele desafinarse",
              output:
                "1) Haz la melodía completa en lip trill/pajilla sin letra -> 2) Cántala solo con la sílaba 'nu' -> 3) Reintroduce la letra manteniendo exactamente la misma sensación de facilidad.",
              note: "Quitar las consonantes primero revela si el problema es el flujo de aire o la articulación tensa de la mandíbula.",
            },
          ],
          actionableLab: {
            title:
              "Rutina Vocal Segura de 20 Min: Respiración + SOVT + Pitch Matching",
            durationMinutes: 20,
            stack: ["Voz", "Agua", "Pajilla (opcional)", "Piano / App afinador"],
            steps: [
              "2 min: Bebe agua, suelta hombros y masajea suavemente mandíbula y cuello (cero rigidez).",
              "4 min: 5 ciclos de respiración costo-diafragmática (inhalar en 4 tiempos expandiendo costillas, exhalar en 'sss' pareja 12–15 tiempos sin subir hombros).",
              "6 min: Calentamiento SOVT con lip trills o pajilla haciendo sirenas suaves y patrones de 5 notas en tu zona media cómoda.",
              "8 min: Pitch matching con piano/app afinador: toca 10 notas aleatorias en tu rango cómodo, escúchalas 2 segundos, iguala en 'mmm' y verifica afinación; termina cantando 1 estrofa suave sin forzar.",
            ],
            deliverable:
              "Rutina completa de 20 min ejecutada en zona verde (cero ardor/tensión) + 1 estrofa grabada y revisada en afinación.",
          },
          assessmentPrompt:
            "Explica: (1) cuál es la regla de seguridad vocal #1 y qué señales te obligan a parar de inmediato, (2) cómo sabes si estás respirando costo-diafragmáticamente y no desde los hombros, y (3) por qué los ejercicios SOVT (lip trills/pajilla) preparan mejor la voz que cantar una canción en frío.",
        },
      ],
    },
  ],
};

const italianProgressiveTrackRaw: LearningTrack = {
  id: "italian-progressive",
  title: "Italiano Progresivo",
  subtitle: "A0 → B1 · Italiano Real, Falsos Amigos, @parla_con_tutti & Inmersión en Series",
  icon: "languages",
  accentColor: "emerald",
  evaluatorSystemPrompt: `Eres un coach estructurado de italiano moderno especializado en hispanohablantes que quieren evitar el 'itañol' y construir fluidez natural A0→B1 mediante micro-lecciones reales y series italianas.

RÚBRICA CERO-BRECHAS:
1. Reglas críticas anti-itañol:
   - Falsos amigos: corregir inmediatamente 'salire' (subir, NO salir), 'guardare' (mirar, NO guardar), 'burro' (mantequilla, NO burro), 'imbarazzato' (avergonzado, NO embarazado), 'officina' (taller, NO oficina -> 'ufficio'), 'pronto' (listo / ¿aló?, NO pronto -> 'presto').
   - Consonantes dobles (geminazione): insistir en la diferencia entre 'pala' vs. 'palla', 'casa' vs. 'cassa', 'nono' vs. 'nonno'.
   - Artículos y preposizioni articolate: usar correctamente il/lo/la/l'/i/gli/le y contracciones (nel, sul, dal, al).
   - Passato Prossimo: elegir correctamente auxiliar 'essere' (verbos de movimiento/estado + concordancia de género/número) vs. 'avere'.
2. Idioma del feedback:
   - Explicaciones, fortalezas y nuanceNotes en español claro.
   - polishedResponse, correction y flashcardBack en italiano natural cotidiano.`,
  diagnosticQuestions: [
    {
      id: "it-diag-1",
      levelCode: "A1–A2",
      topic: "Falsos Amigos, Artículos y Pronunciación (c/g/gli/gn)",
      prompt:
        "Traduce al italiano natural sin caer en itañol: 'Hoy subí a la oficina, miré un video en italiano y comí pan con mantequilla.'",
    },
    {
      id: "it-diag-2",
      levelCode: "B1",
      topic: "Passato Prossimo (Essere vs. Avere) e Inmersión Real",
      prompt:
        "Cuenta en 4 frases en italiano qué hiciste ayer (incluye al menos un verbo con 'essere' y uno con 'avere') y explica qué expresión cotidiana aprendiste de una serie italiana.",
    },
  ],
  levels: [
    {
      id: "it-l1",
      code: "A1–A2",
      title: "Base Anti-Itañol: Pronunciación, Artículos, Falsos Amigos & Italiano REAL",
      description:
        "Construye oído y base limpia desde cero usando los módulos Italiano REAL / LECCIONES de @parla_con_tutti y evitando los calcos del español.",
      modules: [
        {
          id: "it-m1-foundations",
          title: "Italiano REAL desde 0: Fonética (c/g/gli/gn/dobles), Artículos y Falsos Amigos",
          subtitle: "Reglas de alto impacto para sonar italiano real desde la primera semana",
          cognitiveLevel: "A1–A2",
          objectives: [
            "Dominar las reglas de lectura que difieren del español: c/g ante e-i vs. ch/gh, gli, gn, sc y consonantes dobles (geminazione)",
            "Evitar los falsos amigos más frecuentes entre español e italiano (salire, guardare, burro, ufficio, presto/pronto, imbarazzato)",
            "Aplicar artículos definidos (il, lo, la, l', i, gli, le) y expresiones vivas de @parla_con_tutti (Italiano REAL / LECCIONES)",
          ],
          officialResources: [
            {
              title: "IG @parla_con_tutti — Italiano REAL, LECCIONES & Series Italianas",
              url: "https://www.instagram.com/p/C2-kZ3OL1Mh/",
            },
            {
              title: "RaiPlay — Series y Contenidos Oficiales en Italiano",
              url: "https://www.raiplay.it/",
            },
            {
              title: "One World Italiano — Gramática y Ejercicios Gratuitos",
              url: "https://www.oneworlditaliano.com/",
            },
          ],
          theoryMarkdown: `### 1. Fonética Italiana que Define tu Acento
- **\`c / g\` suaves vs. duras:** \`ci / ce\` = */tʃi, tʃe/* (*ciao, cena*); \`chi / che\` = */ki, ke/* (*chiave, perché*). Igual con \`g\`: \`gi / ge\` suaves (*gelato*) vs. \`ghi / ghe\` duras (*spaghetti*).
- **\`gn\`** = *ñ* española (*lasagna, ogni*); **\`gli\`** = *ll* suave palatal (*famiglia, meglio*).
- **Consonantes dobles (\`geminazione\`):** alarga la consonante un instante; cambia por completo el significado (\`nono\` noveno vs. \`nonno\` abuelo; \`pala\` pala vs. \`palla\` pelota).

### 2. Falsos Amigos Críticos (Anti-Itañol)
| Italiano | NO significa | SÍ significa |
| :--- | :--- | :--- |
| \`salire\` | salir | **subir** (salir = \`uscire\`) |
| \`guardare\` | guardar | **mirar / ver** |
| \`burro\` | burro | **mantequilla** |
| \`officina\` | oficina | **taller** (oficina = \`ufficio\`) |
| \`pronto\` | pronto | **listo / ¿aló?** (pronto = \`presto\`) |
| \`imbarazzato\` | embarazado | **avergonzado** |

### 3. Rutina con \`@parla_con_tutti\`
- Alterna los bloques **\`Italiano REAL\`** (expresiones coloquiales y gestos que no salen en manuales) con **\`LECCIONES\`** (estructuras cortas de gramática práctica) en sesiones de 15 minutos con repetición en voz alta.`,
          examples: [
            {
              label: "Corrección de itañol cotidiano",
              input: "Salí de casa, subí a la oficina y miré una lección de italiano.",
              output: "Sono uscito di casa, sono salito in ufficio e ho guardato una lezione di italiano.",
              note: "Usa 'uscire' (salir), 'salire' (subir), 'ufficio' (oficina) y 'guardare' (mirar), combinando essere + avere.",
            },
          ],
          actionableLab: {
            title: "Sprint Italiano REAL (20 min): Fonética + 6 Falsos Amigos + Shadowing",
            durationMinutes: 20,
            stack: ["@parla_con_tutti", "Grabadora de voz", "SRS"],
            steps: [
              "Revisa 2 micro-lecciones de `@parla_con_tutti` (1 de `Italiano REAL` y 1 de `LECCIONES`) anotando 5 expresiones cotidianas.",
              "Lee en voz alta 5 pares mínimos de consonantes dobles (casa/cassa, nono/nonno, pala/palla, caro/carro, sete/sette) exagerando la pausa de la doble.",
              "Escribe y graba 5 frases cortas sobre tu día usando correctamente `uscire`, `salire`, `guardare`, `ufficio` y `presto`.",
            ],
            deliverable: "5 frases grabadas sin itañol + 3 expresiones de `Italiano REAL` listas para SRS.",
          },
          assessmentPrompt:
            "Traduce al italiano natural y explica qué falsos amigos evitaste: 'Esta mañana salí temprano de casa, subí a la oficina, miré un episodio corto y desayuné pan con mantequilla.'",
        },
      ],
    },
    {
      id: "it-l2",
      code: "B1",
      title: "Inmersión Graduada en Series Italianas & Conversación Natural",
      description:
        "De comedias familiares claras a drama contemporáneo y acentos regionales usando Language Reactor y shadowing activo.",
      modules: [
        {
          id: "it-m2-series-immersion",
          title: "Inmersión en 5 Series Italianas: Un medico in famiglia → Montalbano & Suburra",
          subtitle: "Progresión auditiva real con Language Reactor, Passato Prossimo y registro hablado",
          cognitiveLevel: "B1",
          objectives: [
            "Seguir una progresión graduada de 5 series italianas recomendadas por @parla_con_tutti desde A2 hasta B1+/B2",
            "Aplicar shadowing de escenas de 60 segundos con subtítulos en italiano (sin español) para internalizar melodía y conectores",
            "Distinguir italiano estándar de rasgos regionales (romano en I Cesaroni/Suburra, napolitano en Mare Fuori, siciliano en Montalbano)",
          ],
          officialResources: [
            {
              title: "Curaduría de 5 Series Italianas (@parla_con_tutti)",
              url: "https://www.instagram.com/p/C2-kZ3OL1Mh/",
            },
            {
              title: "RaiPlay — Catálogo Oficial de Series Italianas",
              url: "https://www.raiplay.it/",
            },
          ],
          theoryMarkdown: `### Escalera de Inmersión en 5 Series Italianas (\`@parla_con_tutti\`)
1. ***Un medico in famiglia* (A1–A2):** comedia familiar clásica, ritmo accesible y vocabulario cotidiano de casa/trabajo.
2. ***I Cesaroni* (A2–B1):** comedia romana con diálogo ágil, expresiones coloquiales y humor familiar.
3. ***Il Commissario Montalbano* (B1):** policiaco elegante con matices sicilianos, excelente para narrativa y escucha atenta.
4. ***Mare Fuori* (B1–B2):** drama contemporáneo juvenil en Nápoles; entrena velocidad real y contraste estándar/regional.
5. ***Suburra* (B2):** thriller político/criminal en Roma; registro directo y alta velocidad conversacional.

### Protocolo de 20 Minutos por Episodio
- **Min 0–12:** mira 1 escena o medio episodio con **subtítulos solo en italiano** (Language Reactor).
- **Min 12–17:** elige 1 diálogo de 45 segundos y haz 3 pasadas de **shadowing** imitando la entonación musical italiana.
- **Min 17–20:** extrae 3 frases completas (no palabras sueltas) y pásalas a SRS o Notas Cornell.`,
          examples: [
            {
              label: "Conectores naturales escuchados en series",
              output: "Allora... (entonces) · Cioè... (o sea / es decir) · Comunque... (de todos modos) · Ma dai! (¡venga ya! / ¡no puede ser!) · Magari! (¡ojalá!).",
              note: "Estos 5 comodines aparecen en prácticamente todos los episodios y te dan fluidez inmediata.",
            },
          ],
          actionableLab: {
            title: "Bloque de Inmersión (25 min): 1 Escena de Serie Italiana + Shadowing",
            durationMinutes: 25,
            stack: ["RaiPlay / Netflix", "Language Reactor", "Grabadora de voz"],
            steps: [
              "Elige un episodio de *Un medico in famiglia* o *I Cesaroni* (si estás en A1–A2) o *Montalbano / Mare Fuori* (si ya entiendes B1).",
              "Activa subtítulos únicamente en italiano y mira 10–12 minutos sin pausar cada palabra.",
              "Rebobina 45 segundos de un diálogo claro y haz 3 repeticiones de shadowing imitando ritmo y consonantes dobles.",
              "Anota 3 frases útiles con conectores (`allora`, `comunque`, `cioè`) y di en voz alta un resumen de 30 segundos sobre qué pasó en la escena.",
            ],
            deliverable: "3 frases reales extraídas de serie + resumen oral de 30 segundos en italiano.",
          },
          assessmentPrompt:
            "Escribe un resumen corto en italiano (4–5 frases en Passato Prossimo) de la última escena o episodio que viste, incluyendo al menos 2 conectores cotidianos (`allora`, `comunque`, `cioè`, `però`) y 1 verbo con auxiliar `essere`.",
        },
      ],
    },
  ],
};

export const portugueseProgressiveTrack: LearningTrack = enrichLangMusicTrack(
  portugueseProgressiveTrackRaw,
);

export const italianProgressiveTrack: LearningTrack = enrichLangMusicTrack(
  italianProgressiveTrackRaw,
);

export const japaneseProgressiveTrack: LearningTrack = enrichLangMusicTrack(
  japaneseProgressiveTrackRaw,
);

export const musicFoundationsTrack: LearningTrack = enrichLangMusicTrack(
  musicFoundationsTrackRaw,
);

export const BACKLOG_LANGUAGES_MUSIC_TRACKS: LearningTrack[] = [
  portugueseProgressiveTrack,
  italianProgressiveTrack,
  japaneseProgressiveTrack,
  musicFoundationsTrack,
];
