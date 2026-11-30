import type { BlogArticle } from "../blog-types";

export const blog = {
  title: "Cuaderno",
  description: "Lecturas y notas del Instituto de Filosofía Alemana.",
  empty: "Los primeros artículos del Cuaderno están en preparación.",
  back: "Volver al Cuaderno",
};

export const articles: BlogArticle[] = [
  {
    slug: "autonomia-libertad-ley-christoph-menke",
    status: "published",
    title: "La exigencia de la autonomía: pensar conjuntamente la libertad y la ley",
    seoTitle: "Autonomía, libertad y ley en Christoph Menke",
    description: "¿Cómo pensar conjuntamente la libertad y la ley? Christoph Menke examina la paradoja de la autonomía y la participación social a partir de Hegel.",
    eyebrow: "CUADERNO / FILOSOFÍA ALEMANA",
    lead: [
      "¿Cómo pensar conjuntamente la libertad y la ley si entendemos por libertad hacer lo que queremos y por ley aquello que nos restringe? La pregunta plantea la dificultad que Christoph Menke examina al comienzo de ",
      {
        emphasis: "Autonomía y liberación"
      },
      "."
    ],
    date: "2026-11-30",
    author: "Michael F.E. Eraso Horn",
    authorRole: "Director de traducción de Negative Dialektik",
    image: {
      src: "/images/books/autonomia-y-liberacion.jpeg",
      alt: "Portada de Autonomía y liberación, de Christoph Menke"
    },
    sections: [
      {
        heading: "La paradoja de la autolegislación",
        paragraphs: [
          "La exigencia moderna de la autonomía consiste, según Menke, en pensar la libertad y la obligatoriedad de la ley de tal modo que se determinen recíprocamente. Esto requiere revisar la oposición inicial: la libertad no puede reducirse a la ausencia de ley, ni la ley a una imposición exterior. Menke emplea aquí el término ley en un sentido amplio, que comprende también normas, reglas, ideales y valores capaces de fundamentar juicios normativos (pp. 29–30, en particular p. 29, nota 1).",
          "En la fórmula de Rousseau que Menke examina, la obediencia a la ley que el sujeto se ha dado a sí mismo debe permitir conciliar la libertad y la obligación. Pero ¿cómo se instituye esa ley? Si el sujeto lo hace obedeciendo una ley anterior que no se ha dado a sí mismo, el acto está determinado desde fuera. Si lo hace sin seguir ninguna ley, su decisión es meramente arbitraria. Menke distingue así dos formas de heteronomía: la externa, propia de la ley impuesta, y la interna, propia de la decisión arbitraria (pp. 30–31).",
          "La paradoja de la autonomía afecta a la interpretación literal de la autolegislación: el acto que debía fundamentar la autonomía no sería él mismo autónomo. ¿Podría evitarse el dilema mediante una autolegislación racional?"
        ]
      },
      {
        heading: "De la legislación propia a la participación social",
        paragraphs: [
          "En el itinerario de Menke, Kant constituye un paso necesario. Al inicio de la sección dedicada a él, Menke señala que Kant retoma casi literalmente la fórmula de Rousseau y presenta al sujeto como sometido a su propia legislación (p. 34).",
          [
            "Con la teoría de la eticidad de Hegel, Menke presenta un intento por resolver esta paradoja desde otro punto de partida: el sujeto como participante ",
            {
              emphasis: "en"
            },
            " prácticas sociales. La libertad del sujeto y las leyes de la práctica se comprenden como momentos de una misma relación. Sujeto y práctica se determinan recíprocamente en el conjunto vivo que Hegel denomina »espíritu« (pp. 31–32)."
          ]
        ]
      },
      {
        heading: "La historicidad de la autonomía",
        paragraphs: [
          "Menke reconstruye una interpretación contemporánea de Hegel, cuya síntesis toma principalmente de Robert Pippin. Según el hegelianismo de izquierda, entender la autonomía como forma de participación social exige comprender esa participación como un proceso histórico. La historicidad sería, para esta corriente, la solución a la paradoja de la autonomía (pp. 32–33).",
          "Menke considera convincente la determinación social de la autonomía, pero cuestiona que esa interpretación comprenda suficientemente su devenir. La participación social es, en sus palabras, »el medio y lo otro de la autonomía« (p. 34). En consecuencia, la mera pertenencia a una práctica social no garantiza la autonomía del sujeto. Este paso más allá del hegelianismo de izquierda puede entenderse también como un retorno a Hegel: su teoría de la »finitud del espíritu« como »segunda naturaleza« contiene una indicación decisiva de ese límite (p. 34). ¿En qué sentido es libre el sujeto que se ha formado en esas mismas prácticas? Para responder a esta pregunta, Menke desarrolla, a partir de la teoría de la eticidad de Hegel, un concepto crítico de segunda naturaleza y un concepto alternativo de historia. Por esta vía, su lectura de la autonomía lo lleva más allá del propio Hegel."
        ]
      }
    ],
    reference: {
      heading: "Referencia",
      text: [
        "Christoph Menke, ",
        {
          emphasis: "Autonomía y liberación. Estudios sobre Hegel"
        },
        ", traducción e introducción de Josef Hackspacher, Tunja: Negative Dialektik 2026, cap. 1, pp. 29–34; pasajes complementarios: pp. 53–55, 65 y 68–70. ISBN 978-628-97478-0-5."
      ]
    },
    bookCta: {
      slug: "autonomia-y-liberacion",
      label: [
        "Consulta la edición en español de ",
        {
          emphasis: "Autonomía y liberación"
        },
        "."
      ]
    }
  }
];
