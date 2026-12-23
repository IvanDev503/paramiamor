export type LetterTheme = 'anniversary' | 'christmas' | 'birthday';

export interface DecemberLetter {
  id: LetterTheme;
  day: number;
  monthLabel: string;
  fullDate: string;
  occasion: string;
  envelopeTitle: string;
  envelopeSubtitle: string;
  sealLabel: string;
  salutation: string;
  epigraph: string;
  paragraphs: string[];
  closing: string;
  signature: string;
  keepsakeActionLabel: string;
  keepsakeRevealedTitle: string;
  keepsakeRevealedText: string;
  keepsakeFootnote: string;
}

export const DECEMBER_LETTERS: DecemberLetter[] = [
  {
    id: 'anniversary',
    day: 22,
    monthLabel: 'DIC',
    fullDate: '22 de Diciembre',
    occasion: 'Nuestro Aniversario',
    envelopeTitle: 'Para el alma de mis días',
    envelopeSubtitle: 'Lo que a veces no me atrevo a escribir en papel, pero llevo guardado en el corazón.',
    sealLabel: '22 · XII',
    salutation: 'Mi amor,',
    epigraph: '«Sobre todo, vístanse de amor, que es el vínculo perfecto.» — Colosenses 3:14',
    paragraphs: [
      'Sabes que no soy mucho de escribir cartas en papel. Siempre he desconfiado de mi ortografía y he tenido miedo de cometer algún error que le quite el romanticismo a lo que quiero decirte. Pero hoy no quería que ese miedo me impidiera abrirte mi corazón, así que elegí este rincón para que cada palabra llegara a ti tan cuidada como el cariño que te tengo.',
      'En este aniversario quiero que sepas algo sencillo, pero inmenso: te amo cada día más. Valoro profundamente la mujer que eres, tu corazón, tu manera de mirar la vida y la paz con la que me haces sentir amado. Contigo entendí lo que significa cuidar a alguien de verdad.',
      'A tu lado también he descubierto dos miedos que antes no conocía: el miedo a perderte y el miedo a ser demasiado imperfecto para alguien tan valiosa como tú. Sin embargo, lejos de detenerme, ese miedo me impulsa cada mañana a esforzarme por ser el hombre que mereces, a mejorar por ti y por nosotros, para que tú sigas siendo mi alma y mi lugar seguro.',
      'Mi mayor deseo para este nuevo capítulo es darle siempre a Dios el lugar que merece en el centro de nuestras vidas. Que sea Él quien nos conceda siempre su favor, quien nos mantenga unidos en los días claros y en los nublados, y quien nos ayude a crecer juntos en sus frutos.'
    ],
    closing: 'Feliz aniversario, mi vida. Gracias por caminar conmigo.',
    signature: 'Siempre tuyo',
    keepsakeActionLabel: 'Sellar nuestra promesa de aniversario',
    keepsakeRevealedTitle: 'P.D. — Mi promesa para nosotros',
    keepsakeRevealedText:
      'Aunque no sea perfecto, prometo elegirte con paciencia, cuidarte con hechos y poner siempre nuestra historia en las manos de Dios.',
    keepsakeFootnote: '22 de Diciembre · Un año más eligiéndote'
  },
  {
    id: 'christmas',
    day: 24,
    monthLabel: 'DIC',
    fullDate: '24 de Diciembre',
    occasion: 'Nuestra Navidad',
    envelopeTitle: 'Una Navidad más a tu lado',
    envelopeSubtitle: 'De muchas que aún nos faltan por celebrar, agradecer y soñar juntos.',
    sealLabel: '24 · XII',
    salutation: 'Mi amor hermoso,',
    epigraph: '«El Señor te bendiga y te guarde; el Señor haga resplandecer su rostro sobre ti.» — Números 6:24-25',
    paragraphs: [
      'Llegó Nochebuena, y al mirar alrededor solo puedo agradecerle a Dios por el regalo más grande de este año: poder celebrar una Navidad más a tu lado, de las muchísimas que sé que todavía vamos a vivir juntos.',
      'Quiero ser completamente honesto contigo en esta noche especial. Este año tuve demasiadas situaciones que me llevaron al límite, momentos en los que me tocó romperme y reconstruirme en silencio. Hubo días pesados en los que seguir de pie no fue fácil.',
      'Pero en medio de todo eso, saber que confías en mí —y sentir que Dios y tú me sostienen— ha sido mi verdadero salvavidas. Cuando el ruido de afuera era demasiado, tu fe en mí y tu presencia me devolvieron el aliento y el rumbo.',
      'Esta Navidad no pido grandes cosas; solo pido que nunca nos falte la gracia de Dios en nuestro camino, que sigamos siendo refugio el uno para el otro y que cada diciembre que venga nos encuentre más unidos, más fuertes y más agradecidos.'
    ],
    closing: 'Feliz Navidad, amor de mi vida. Donde está Dios y estás tú, ahí es mi hogar.',
    signature: 'Con todo mi amor',
    keepsakeActionLabel: 'Encender nuestra luz de Navidad',
    keepsakeRevealedTitle: 'Nuestra bendición de Nochebuena',
    keepsakeRevealedText:
      'Gracias por haber sido calma en mis tormentas silenciosas. Que la luz de esta noche ilumine cada Navidad que nos espera juntos.',
    keepsakeFootnote: '24 de Diciembre · Nochebuena contigo'
  },
  {
    id: 'birthday',
    day: 27,
    monthLabel: 'DIC',
    fullDate: '27 de Diciembre',
    occasion: 'Tu Cumpleaños',
    envelopeTitle: 'Celebrando tu vida',
    envelopeSubtitle: 'Por la mujer admirable en la que te conviertes y la plenitud que construimos juntos.',
    sealLabel: '27 · XII',
    salutation: 'Feliz cumpleaños, mi amor,',
    epigraph: '«Engañosa es la gracia y pasajera la hermosura; la mujer que teme al Señor es digna de alabanza.» — Proverbios 31:30',
    paragraphs: [
      'Hoy celebramos el día en que llegaste al mundo, y no quiero que pase un solo minuto sin recordarte lo orgulloso que estoy de ti. Amo verte crecer. Amo ser testigo de la madurez que has adquirido, de la sabiduría que transmites en cada consejo y de la calma firme que irradias.',
      'No te imaginas la confianza y la paz que me da saber que estás a mi lado. Tu forma de acompañarme, de creer en lo que somos y de mantenerte firme me da una seguridad que valoro más de lo que las palabras alcanzan a explicar.',
      'En este nuevo año de tu vida, mi anhelo más sincero es poder corresponderte a la misma altura: llegar a transmitirte siempre esa misma seguridad que tú me transmites a mí, para que juntos alcancemos la plenitud que tanto buscamos y merecemos.',
      'Hoy y siempre espero honrar tu vida y demostrarte con hechos cuánto valoro cada una de las cosas que representas para mí. Que Dios multiplique tus alegrías, guarde tus pasos y cumpla los anhelos más bonitos de tu corazón.'
    ],
    closing: 'Que este nuevo año sea el más pleno y bendecido de tu vida. Te amo hoy y siempre.',
    signature: 'Tuyo hoy y siempre',
    keepsakeActionLabel: 'Pedir un deseo por tu nuevo año',
    keepsakeRevealedTitle: 'Brindis por ti',
    keepsakeRevealedText:
      'Por tu sonrisa, tu sabiduría, tus sueños y cada paso que daremos de la mano. Honrarte y cuidarte será siempre mi mayor privilegio.',
    keepsakeFootnote: '27 de Diciembre · Celebrando tu existencia'
  }
];
