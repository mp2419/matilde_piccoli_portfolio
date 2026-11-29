/*
  Edit this file to update the portfolio grid and all project subpages.

  thumb = lighter image/video preview for visual_portfolio.html grid.
          You can later replace it with assets/thumbs/name.webp for speed.
  src   = full quality image/video used on the project page.
  gallery = optional extra images/videos shown under the main project image.
  carousel = optional separate set of images for the moving top strip.
  includeThumbnailInHero / includeThumbnailInGallery = include the main image
          (src, or thumb if src is absent) in each view. By default it appears
          in both; projects with a separate carousel default to neither.
  displayMode = "gallery-and-hero" (default), "hero-only", or "animation-only".
          Animation-only shows the looping src below the description.
*/
const PROJECTS = [
  {
    id: "lithium-metamorphosis",
    title: "Lithium Metamorphosis",
    date: "Ongoing investigation",
    type: "Data storytelling / animation",
    category: ["data", "animation"],
    collaboration: "Elena Gazzarrini",
    mediaType: "image",
    thumb: "assets/portfolio/lithium-metamorphosis.webp",
    src: "assets/portfolio/lithium-metamorphosis.webp",
    alt: "Illustrated elements on a dark background from Lithium Metamorphosis",
    short: "Ongoing investigation",
    description: "An ongoing investigation tracing lithium's transformations through the journey of a smartphone battery. The proposed interactive documentary uses the material's perspective to connect its changing forms with the people and places it encounters, through animation, testimony and data visualisation. In collaboration with Elena Gazzarrini. The project link is not available yet.",
    projectLink: "",
    gallery: [
      { mediaType: "image", src: "assets/portfolio/lithium-metamorphosis-production.webp", alt: "Lithium production and compounds data visualisation" }
    ]
  },
  {
    id: "passion-festival-grenoble",
    title: "Passion Festival",
    date: "2024",
    type: "Illustration / visual identity",
    category: "illustration",
    collaboration: "Musée de Grenoble, UGA",
    mediaType: "image",
    thumb: "assets/img/MuseeGrenoble_insta1080x1350.png",
    src: "assets/img/MuseeGrenoble_insta1080x1350.png",
    alt: "Passion Festival Grenoble illustration",
    short: "Collab: Musée de Grenoble, UGA",
    description: "Illustration and visual communication for a night of performing arts in collaboration between Musée de Grenoble and Université Grenoble Alpes in Grenoble, France.",
    gallery: [
      { mediaType: "image", src: "assets/portfolio/musee-grenoble-festival.webp", alt: "Musée de Grenoble festival artwork and flyer" },
      { mediaType: "image", src: "assets/portfolio/musee-grenoble-process.webp", alt: "Musée de Grenoble posters, signage and pin formats" }
    ]
  },
  {
    id: "a-seeds-memory",
    title: "A Seed's Memory",
    date: "",
    type: "Animation / visual storytelling",
    category: "animation",
    collaboration: "Sementi Indipendenti",
    mediaType: "image",
    thumb: "assets/img/seeds_frame.jpg",
    src: "assets/img/seeds_frame.jpg",
    alt: "A Seed's Memory",
    short: "Collab: Sementi Indipendenti",
    description: "Memento – A Seed's Memory is a looped animation made from nearly 600 hand-painted frames in acrylic, oil pastel and pen.",
    poem: "For our forefathers, seeds were life’s currency and a dowry of survival\nA knowledge of care and cycles passed down by laborious hands\nselecting, conserving, digging\nThe memory of a seed intertwining the routes of our nomadic behaviours\nThrough our choices, creating new varieties of life\n\nBut then, we sat down, and our hands grew stiffer\nThe ancestral inheritance was erased in a few Earth’s revolutions\nBy the promise of centralisation, productivity, convenience\nDiversity was light-heartedly destroyed with a few pliers\n\nSo many seeds are needed just for one of us to live,\nYet so few of us are still in charge of the knowledge\nOf how to preserve their historical memory, and preserve ourselves\n\nBy forgetting our value in this cycle, we grew blind to the potential\nWe wander in search of a role beyond that of sterile consumers\nBut we look for a solution in the here and now\n\nA seed is not a product but inherently an idea, a process\nEnclosing all the empowerment that comes from a dynamic identity\nA memento of what we are, bearers and spreaders of life beyond ourselves\n\nYet, in our veins, too, there is an inheritance that cannot be lost\nOur arms already know the choreography of selection and creation,\nA knowledge rooted in us, just like the seeds in the soil\n\nWe don't need to endure overwhelming times,\nIn our hands is contained so much hope for the future,\nA dormant yet quivering instinct to regenerate,\nToday’s seeds as tomorrow’s raft, our hands the oars\n\nThe Millet, the Cauliflower, the Corn\nEach seed a hidden gem of potential, a den of resistance\nThe possibility to rejoin the truthfully creative path of evolution\nIs on the tips of our fingers, indifferent to our individual identity,\nAsking nothing in return but to be planted",
    carousel: [
      { mediaType: "image", src: "assets/portfolio/seed-memory-01.jpg", alt: "A Seed's Memory image 1" },
      { mediaType: "image", src: "assets/portfolio/seed-memory-02.jpg", alt: "A Seed's Memory image 2" },
      { mediaType: "image", src: "assets/portfolio/seed-memory-03.jpg", alt: "A Seed's Memory image 3" },
      { mediaType: "image", src: "assets/portfolio/seed-memory-04.jpg", alt: "A Seed's Memory image 4" },
      { mediaType: "image", src: "assets/portfolio/seed-memory-05.jpg", alt: "A Seed's Memory image 5" },
      { mediaType: "image", src: "assets/portfolio/seed-memory-06.jpg", alt: "A Seed's Memory image 6" },
      { mediaType: "image", src: "assets/portfolio/seed-memory-07.jpg", alt: "A Seed's Memory image 7" },
      { mediaType: "image", src: "assets/portfolio/seed-memory-08.jpg", alt: "A Seed's Memory image 8" },
      { mediaType: "image", src: "assets/portfolio/seed-memory-09.jpg", alt: "A Seed's Memory image 9" },
      { mediaType: "image", src: "assets/portfolio/seed-memory-10.jpg", alt: "A Seed's Memory image 10" },
      { mediaType: "image", src: "assets/portfolio/seed-memory-11.jpg", alt: "A Seed's Memory image 11" },
      { mediaType: "image", src: "assets/portfolio/seed-memory-12.jpg", alt: "A Seed's Memory image 12" },
      { mediaType: "image", src: "assets/portfolio/seed-memory-13.jpg", alt: "A Seed's Memory image 13" },
      { mediaType: "image", src: "assets/portfolio/seed-memory-14.jpg", alt: "A Seed's Memory image 14" }
    ],
    gallery: [
      { mediaType: "video", src: "assets/portfolio/a-seeds-memory.mov", poster: "assets/portfolio/seed-memory-01.jpg", controls: true, alt: "Memento – A Seed's Memory animation" }
    ]
  },
  {
    id: "digital-rights",
    title: "Personal Data",
    date: "2025–ongoing",
    type: "Illustration / visual communication",
    category: "data",
    collaboration: "Personal Data.io",
    mediaType: "image",
    thumb: "assets/img/WhatAreYourDigitalRights.png",
    src: "assets/img/WhatAreYourDigitalRights.png",
    alt: "Digital rights illustration for Personal Data.io",
    short: "Ongoing collaboration with Personal Data.io",
    description: "Ongoing collaboration with the NGO Personal Data.io since 2025, creating illustrations and writing content about digital rights and artificial intelligence.",
    details: [
      { title: "Digital Dream Festival", text: "Illustration and graphics for a poster series supporting Personal Data.io's digital rights awareness campaign. Geneva, Switzerland, 2025." },
      { title: "Personal Data.io web pages", text: "Illustration and content writing for pages about artificial intelligence and the surveillance economy. Lausanne, Switzerland, 2026." }
    ],
    projectLink: "https://personaldata.io/economie-de-la-donnee/",
    gallery: [
      { mediaType: "image", src: "assets/portfolio/digital-dream-festival.webp", alt: "Digital Dream Festival poster series for Personal Data.io" },
      { mediaType: "image", src: "assets/portfolio/personal-data-web-illustrations.webp", alt: "Illustrations proposed for Personal Data.io web pages" },
      { mediaType: "image", src: "assets/portfolio/personal-data-web-proposals.webp", alt: "Personal Data.io page proposals and mock-ups" }
    ]
  },
  // {
  //   id: "story-of-everyday-object",
  //   title: "Story of A Everyday Object",
  //   date: "In progress",
  //   type: "Animation",
  //   category: "animation",
  //   collaboration: "In Progress",
  //   mediaType: "video",
  //   thumb: "assets/vid/Coltan_v1 2.mp4",
  //   src: "assets/vid/Coltan_v1 2.mp4",
  //   alt: "Story of A Everyday Object",
  //   short: "In Progress",
  //   description: "Animation Study",
  //   gallery: []
  // },
  // {
  //   id: "utopia-teatro-maurensig",
  //   title: "Utopia",
  //   date: "2024",
  //   type: "Illustration",
  //   category: "illustration",
  //   collaboration: "Teatro Maurensig",
  //   mediaType: "image",
  //   thumb: "assets/img/Utopia 2.png",
  //   src: "assets/img/Utopia 2.png",
  //   alt: "Utopia editorial illustration",
  //   short: "Collab: Teatro Maurensig",
  //   description: "Placeholder description. Add context, commission details, technique, final format and any process images.",
  //   gallery: []
  // },
  {
    id: "theatre-posters",
    title: "Theatre Posters",
    date: "2026 · Unpublished",
    type: "Illustration",
    category: "illustration",
    collaboration: "Not specified",
    mediaType: "image",
    thumb: "assets/portfolio/macbeth-thumbnail.webp",
    src: "assets/portfolio/macbeth-thumbnail.webp",
    alt: "Macbeth theatre poster illustration",
    short: "Macbeth · Don Giovanni · Medea",
    description: "Illustrations and poster proposals for theatre and opera pieces.",
    // details: [
    //   { title: "Macbeth", text: "Illustration for Shakespeare's Macbeth, with sketches, colour study, final drawing and suggested graphics. Ink, watercolour, pencils and oil pastels. 2026, unpublished." },
    //   { title: "Don Giovanni", text: "Illustration for Mozart's opera Don Giovanni, with colour studies and suggested graphics. Ink, watercolour, pencils and oil pastels. 2026, unpublished." },
    //   { title: "Medea", text: "Illustration for Euripides' Medea, with initial proposals and colour studies. Ink, watercolour, pencils and oil pastels. 2026, unpublished." }
    // ],
    gallery: [
      { mediaType: "image", src: "assets/portfolio/macbeth-illustration.webp", alt: "Macbeth illustration" },
      { mediaType: "image", src: "assets/portfolio/macbeth-process.webp", alt: "Macbeth sketches, colour study and graphics" },
      { mediaType: "image", src: "assets/portfolio/don-giovanni.webp", alt: "Don Giovanni illustration and colour studies" },
      { mediaType: "image", src: "assets/portfolio/medea.webp", alt: "Medea illustration and proposals" }
    ]
  },

  {
    id: "passion-festival-dauphinois",
    title: "Passion Festival",
    date: "2024",
    type: "Illustration / visual identity",
    category: "illustration",
    collaboration: "Musée Dauphinois, UGA",
    mediaType: "image",
    thumb: "assets/img/bird.png",
    src: "assets/img/bird.png",
    alt: "Passion Festival bird illustration",
    short: "Collab: Musée Dauphinois, UGA",
    description: "Graphics and illustration for a short film event at Musée Dauphinois, Grenoble, France. Materials: pencil, marker and acrylic pens, with digital editing.",
    gallery: [
      { mediaType: "image", src: "assets/portfolio/musee-dauphinois-festival.webp", alt: "Musée Dauphinois festival work in the posters portfolio" },
      { mediaType: "image", src: "assets/portfolio/musee-dauphinois-process.webp", alt: "Musée Dauphinois poster, display and original drawing" }
    ]
  },
  {
    id: "ceasefire",
    title: "Ceasefire",
    date: "",
    type: "Animation / GIF",
    category: "animation",
    collaboration: "",
    mediaType: "image",
    displayMode: "animation-only",
    thumb: "assets/vid/ceasefire.gif",
    src: "assets/vid/ceasefire.gif",
    alt: "Ceasefire GIF",
    short: "",
    description: "Animation for a campaign on the ceasefire in Gaza, 2024. Hand-drawn with coloured pens.",
    gallery: []
  },
  {
    id: "al-camposanto",
    title: "Al camposanto",
    date: "2025 · Unpublished",
    type: "Illustration",
    category: "illustration",
    collaboration: "Not specified",
    mediaType: "image",
    thumb: "assets/portfolio/al-camposanto-thumbnail-2026.webp",
    src: "assets/img/caposella_all_page_007.jpg (merged).png",
    includeThumbnailInHero: false,
    includeThumbnailInGallery: false,
    alt: "Al camposanto illustration",
    short: "",
    description: "An illustrated song based on Vinicio Capossela's ‘Marcia al camposanto’, on the theme of a funeral in rural Italy. Made with Indian ink and coloured pencils.",
    gallery: [
      { mediaType: "image", src: "assets/portfolio/al-camposanto-illustration.webp", alt: "Al camposanto illustrated song" },
      { mediaType: "image", src: "assets/portfolio/al-camposanto-sketches.webp", alt: "Al camposanto character and foreground sketches" },
      { mediaType: "image", src: "assets/portfolio/al-camposanto-colour-studies.webp", alt: "Al camposanto continuous illustration and colour studies" }
    ]
  },
  {
    id: "no-es-sequilla",
    title: "No Es Sequilla",
    date: "",
    type: "Animation",
    category: "animation",
    collaboration: "",
    mediaType: "video",
    displayMode: "animation-only",
    thumb: "assets/vid/Palta.mp4",
    src: "assets/vid/Palta.mp4",
    alt: "No Es Sequilla animation",
    short: "",
    description: "Animation for a campaign on water shortages caused by avocado farming in rural Chile, 2024. Digitally hand-drawn.",
    gallery: []
  },

  {
    id: "nocciolo",
    title: "Nocciolo",
    date: "",
    type: "Animation / GIF",
    category: "animation",
    collaboration: "",
    mediaType: "image",
    displayMode: "animation-only",
    thumb: "assets/vid/Apple.gif",
    src: "assets/vid/Apple.gif",
    alt: "Nocciolo GIF",
    short: "",
    description: "Digital animation study.",
    gallery: []
  },
  // {
  //   id: "utopia-bon",
  //   title: "Utopia",
  //   date: "2025 · Unpublished",
  //   type: "Illustration",
  //   category: "illustration",
  //   collaboration: "Teatro Maurensig",
  //   mediaType: "image",
  //   thumb: "assets/img/Bon26_LD 1.png",
  //   src: "assets/img/Bon26_LD 1.png",
  //   alt: "Utopia illustration variant",
  //   short: "Collab: Teatro Maurensig",
  //   description: "Illustration and graphical proposal for Utopia, a children's theatrical and music season in Italy.",
  //   gallery: [
  //     { mediaType: "image", src: "assets/portfolio/utopia-poster.webp", alt: "Utopia poster, sketches and variations" }
  //   ]
  // },

  // {
  //   id: "when-night-comes",
  //   title: "When Night Comes",
  //   date: "",
  //   type: "Illustration",
  //   category: "illustration",
  //   collaboration: "",
  //   mediaType: "image",
  //   thumb: "assets/img/WhenNightComes1.png",
  //   src: "assets/img/WhenNightComes1.png",
  //   alt: "When Night Comes illustration",
  //   short: "",
  //   description: "Placeholder description. Add project context, medium and final use.",
  //   gallery: []
  // },
  {
    id: "id-my-hips-the-key",
    title: "Id: my Hips & the Key",
    date: "",
    type: "Illustration",
    category: "illustration",
    collaboration: "",
    mediaType: "image",
    thumb: "assets/img/id_myhips_thekey.jpeg",
    src: "assets/img/id_myhips_thekey.jpeg",
    alt: "Id: my Hips & the Key",
    short: "",
    description: "These works explore the tension between technological hyper-rationalism, and raw impulses. In developing these studies, I found myself returning to surrealist landscapes without shadows from childhood memories. Much like psichoanalysis, art served as a bridge to our raw self, helping reconnect with forgotten emotions, and dichotomies, and move beyond. Thought artistic practice, revisiting such inner landscapes has often helped me process the tensions. And within this reflection, a visual vocabulary started to form to translate experience into a relationship between hieroglyphs. \n \n First, the hipbone as the visceral core of the human experience, an anchor for instinct and subconscious movement. They represent a space in-between where raw emotions are contained, waiting to be freed. In tension with this, the tool, a digital copper “key” to reproduce the human psyche under a lens of purpose-driven hyper-rationalism. As a third pole, the “cone” (or pyramid), the spirituality and rituals to make sense of the unknown through transcendental meanings and myths, purposeful yet incoherent. \n Medium: Acrylic paint, indian ink, oil pastels, and copper on canvas.    ",
    gallery: [
      { mediaType: "image", src: "assets/img/id/Matilde_Piccoli_IdmyHipsandthekey1_2023_mixed_30x25cm.webp", alt: "Id: my Hips & the Key work 1" },
      { mediaType: "image", src: "assets/img/id/Matilde_Piccoli_IdmyHipsandthekey2_2023_mixed_30x25cm.webp", alt: "Id: my Hips & the Key work 2" },
      { mediaType: "image", src: "assets/img/id/Matilde_Piccoli_IdmyHipsandthekey3_2023_mixed_30x25cm.webp", alt: "Id: my Hips & the Key work 3" },
      { mediaType: "image", src: "assets/img/id/Matilde_Piccoli_IdmyHipsandthekey4_2023_mixed_30x25cm.webp", alt: "Id: my Hips & the Key work 4" },
      { mediaType: "image", src: "assets/img/id/Matilde_Piccoli_IdmyHipsandthekey5_2023_mixed_30x25cm.webp", alt: "Id: my Hips & the Key work 5" },
      { mediaType: "image", src: "assets/img/id/Matilde_Piccoli_IdmyHipsandthekey6_2023_mixed_30x25cm.webp", alt: "Id: my Hips & the Key work 6" },
      { mediaType: "image", src: "assets/img/id/symbols_vol1_03.webp", alt: "Id: my Hips & the Key symbol 3" },
      { mediaType: "image", src: "assets/img/id/symbols_vol1_08.webp", alt: "Id: my Hips & the Key symbol 8" },
      { mediaType: "image", src: "assets/img/id/symbols_vol1_09.webp", alt: "Id: my Hips & the Key symbol 9" },
      { mediaType: "image", src: "assets/img/id/symbols_vol1_11.webp", alt: "Id: my Hips & the Key symbol 11" },
      { mediaType: "image", src: "assets/img/id/symbols_vol1_12.webp", alt: "Id: my Hips & the Key symbol 12" }
    ]
  },
  {
    id: "corazones",
    title: "Corazones",
    date: "",
    type: "Illustration",
    category: "illustration",
    collaboration: "",
    mediaType: "image",
    thumb: "assets/portfolio/corazones-01.webp",
    src: "assets/portfolio/corazones-01.webp",
    alt: "Corazones illustration",
    short: "",
    description: "Illustration series of heart geographies, drawn whilst travelling across countries and people. \n Prints available.\n\nSet 1: coloured pencils, linoprint.\nSet 2: graphite sketch, printed and painted with acrylic and oil pastels.",
    gallery: [
      { mediaType: "image", src: "assets/portfolio/corazones-linocor-03.webp", alt: "LinoCor print 3" },{ mediaType: "image", src: "assets/portfolio/corazones-02.webp", alt: "Second Corazones heart illustration" },{ mediaType: "image", src: "assets/portfolio/corazones-a6-01.webp", alt: "Corazones A6 image 1" },
      { mediaType: "image", src: "assets/portfolio/corazones-08.webp", alt: "Corazones illustration 8" }, { mediaType: "image", src: "assets/portfolio/corazones-a6-02.webp", alt: "Corazones A6 image 2" },
      { mediaType: "image", src: "assets/portfolio/corazones-09.webp", alt: "Corazones illustration 9" },{ mediaType: "image", src: "assets/portfolio/corazones-a6-03.webp", alt: "Corazones A6 image 3" },
      { mediaType: "image", src: "assets/portfolio/corazones-10.webp", alt: "Corazones illustration 10" },      { mediaType: "image", src: "assets/portfolio/corazones-a6-04.webp", alt: "Corazones A6 image 4" },
      { mediaType: "image", src: "assets/portfolio/corazones-11.webp", alt: "Corazones illustration 11" },{ mediaType: "image", src: "assets/portfolio/corazones-a6-05.webp", alt: "Corazones A6 image 5" },
      { mediaType: "image", src: "assets/portfolio/corazones-12.webp", alt: "Corazones illustration 12" },{ mediaType: "image", src: "assets/portfolio/corazones-a6-06.webp", alt: "Corazones A6 image 6" },
      { mediaType: "image", src: "assets/portfolio/corazones-13.webp", alt: "Corazones illustration 13" },{ mediaType: "image", src: "assets/portfolio/corazones-a6-07.webp", alt: "Corazones A6 image 7" },
      { mediaType: "image", src: "assets/portfolio/corazones-14.webp", alt: "Corazones illustration 14" },{ mediaType: "image", src: "assets/portfolio/corazones-a6-08.webp", alt: "Corazones A6 image 8" },
      { mediaType: "image", src: "assets/portfolio/corazones-15.webp", alt: "Corazones illustration 15" },{ mediaType: "image", src: "assets/portfolio/corazones-a6-09.webp", alt: "Corazones A6 image 9" },
      { mediaType: "image", src: "assets/portfolio/corazones-16.webp", alt: "Corazones illustration 16" },
      { mediaType: "image", src: "assets/portfolio/corazones-a6-10.webp", alt: "Corazones A6 image 10" },
      { mediaType: "image", src: "assets/portfolio/corazones-linocor-04.webp", alt: "LinoCor print 4" },
      { mediaType: "image", src: "assets/portfolio/corazones-a3-01.webp", alt: "Corazones A6 image 10" },
      { mediaType: "image", src: "assets/portfolio/corazones-05.webp", alt: "LinoCor print 4" }
    ]
  },
  {
    id: "mujeres-rocas",
    title: "Mujeres Roca",
    date: "",
    type: "Audiovisual / real-time drawing",
    category: "performance",
    collaboration: "Alicia Lázaro",
    mediaType: "image",
    thumb: "assets/portfolio/mujeres-roca-thumbnail.webp",
    src: "assets/portfolio/mujeres-roca-thumbnail.webp",
    alt: "A hand drawing the Atacama landscape for Mujeres Roca",
    short: "Real-time drawing · La Wayaka Current",
    description: "Live drawing in audiovisual piece in collaboraiton with singer and composer Alicia Lázaro, made during the La Wayaka Current Desert 23º residency in Chile's Atacama Desert. To create this piece, Alicia took the landscape as an instrument, recording different types of rocks, sand and wind, and using them as the main material for the composition. These field recordings, together with the voice, processed and transformed, create a suggestive, magical soundtrack to Matilde’s real-time drawing. \n  \n Mujeres Roca (Women Rock) brings to life the hidden voices and the ancestral memory of the landscape with a troubled history. When we hold a stone in our hands we hold millions of years of this history. The landscape is alive, the desert speaks, and it awakes in the shape of women; the silent witnesses.",
    poem:"Noche que susurra, cuerpos de la sal. \n Sueño de la arena, ríos sin el mar.\n Cantan las ausencias, hilan el telar. \n Llevan la memoria bajo el caminar.\n \n Whispering night, bodies of salt. \n Sand's dreaming rivers without the sea.\n They sing the absences, they weave the loom. \n They carry the memory right under her walk. ",
    carousel: [      { mediaType: "image", src: "assets/portfolio/mujerroca_1.webp", alt: "Mujeres Roca image 1" },
    { mediaType: "image", src: "assets/portfolio/mujerroca_2.webp", alt: "Mujeres Roca image 2" },
    { mediaType: "image", src: "assets/portfolio/mujerroca_3.webp", alt: "Mujeres Roca image 3" },
    { mediaType: "image", src: "assets/portfolio/mujerroca_4.webp", alt: "Mujeres Roca image 4" },
    { mediaType: "image", src: "assets/portfolio/mujerroca_5.webp", alt: "Mujeres Roca image 5" },
    { mediaType: "image", src: "assets/portfolio/mujerroca_7.webp", alt: "Mujeres Roca image 7" },
    { mediaType: "image", src: "assets/portfolio/mujerroca_8.webp", alt: "Mujeres Roca image 8" },
    { mediaType: "image", src: "assets/portfolio/mujerroca_11.webp", alt: "Mujeres Roca image 11" },
    { mediaType: "image", src: "assets/portfolio/mujerroca_12.webp", alt: "Mujeres Roca image 12" },
    { mediaType: "image", src: "assets/portfolio/mujerroca_9.webp", alt: "Mujeres Roca image 9" },
    { mediaType: "image", src: "assets/portfolio/mujerroca_13.webp", alt: "Mujeres Roca image 13" },
    { mediaType: "image", src: "assets/portfolio/mujerroca_14.webp", alt: "Mujeres Roca image 14" },
    { mediaType: "image", src: "assets/portfolio/mujerroca_15.webp", alt: "Mujeres Roca image 15" },
    { mediaType: "image", src: "assets/portfolio/mujerroca_16.webp", alt: "Mujeres Roca image 16" },
    { mediaType: "image", src: "assets/portfolio/mujerroca_17.webp", alt: "Mujeres Roca image 17" },
    { mediaType: "image", src: "assets/portfolio/mujerroca_18.webp", alt: "Mujeres Roca image 18" }],
    gallery: [
      { mediaType: "youtube", src: "https://www.youtube-nocookie.com/embed/f98At2CctvM", alt: "Mujeres Roca film" },

    ]
  },
  {
    id: "small-details",
    title: "Small Details",
    date: "2024",
    type: "Illustration",
    category: "illustration",
    collaboration: "Small Details Records",
    mediaType: "image",
    thumb: "assets/img/sd3.png",
    src: "assets/img/sd3.png",
    alt: "Small Details illustration",
    short: "Podcast cover illustrations",
    description: "Cover illustrations for music podcast episodes by Small Details Collective in Bologna, Italy.",
    gallery: [
      { mediaType: "image", src: "assets/portfolio/small-details-podcast.webp", alt: "Small Details podcast cover illustrations" }
    ]
  },
  {
    id: "childrens-book-illustrations",
    title: "Children's Book Illustrations",
    date: "2026 · Unpublished",
    type: "Children's book illustration",
    category: "illustration",
    collaboration: "Not specified",
    mediaType: "image",
    thumb: "assets/img/jane.png",
    src: "assets/img/jane.png",
    alt: "Jane and Tarzan illustration",
    short: "Alice in Wonderland · Jane & Tarzan",
    description: "Children's book illustration projects, 2026. Indian ink, watercolour, coloured pencils and digital editing.",
    gallery: [
      { mediaType: "image", src: "assets/portfolio/alice-illustrations.webp", alt: "Alice in Wonderland final illustrations" },
      { mediaType: "image", src: "assets/portfolio/alice-sketches.webp", alt: "Alice in Wonderland style proposal and sketches" },
      { mediaType: "image", src: "assets/portfolio/jane-tarzan-illustration.webp", alt: "Jane and Tarzan illustration" },
      { mediaType: "image", src: "assets/portfolio/jane-tarzan-storyboard.webp", alt: "Jane and Tarzan storyboard" },
      { mediaType: "image", src: "assets/portfolio/jane-tarzan-characters.webp", alt: "Jane and Tarzan character designs" }
    ]
  },
  {
    id: "childrens-book-digital",
    title: "Children's Book - Digital",
    date: "2026 · Unpublished",
    type: "Children's book illustration",
    category: "illustration",
    collaboration: "Not specified",
    mediaType: "image",
    thumb: "assets/portfolio/childrens-digital-thumbnail.webp",
    src: "assets/portfolio/childrens-digital-thumbnail.webp",
    alt: "Mary Poppins illustration",
    short: "Mary Poppins · Pinocchio",
    description: "Digital illustration studies for children's book projects.",
    details: [
      { title: "Mary Poppins", text: "Illustrations for a children's book based on Mary Poppins by Pamela Lyndon Travers. 2026, unpublished." },
      { title: "Pinocchio", text: "Illustrations for a children's book based on Pinocchio by Carlo Collodi. 2026, unpublished." }
    ],
    gallery: [
      { mediaType: "image", src: "assets/portfolio/mary-poppins-illustrations.webp", alt: "Mary Poppins illustrations" },
      { mediaType: "image", src: "assets/portfolio/mary-poppins-more.webp", alt: "More Mary Poppins illustrations" },
      { mediaType: "image", src: "assets/portfolio/pinocchio-illustrations.webp", alt: "Pinocchio illustrations" }
    ]
  },

  {
    id: "carniarmonie-music-festival",
    title: "Carniarmonie Music Festival",
    date: "2024",
    type: "Illustration / poster",
    category: "illustration",
    collaboration: "Carniarmonie Music Festival",
    mediaType: "image",
    thumb: "assets/portfolio/carniarmonie-psd-thumbnail.webp",
    src: "assets/portfolio/carniarmonie-thumbnail.webp",
    includeThumbnailInHero: false,
    includeThumbnailInGallery: false,
    alt: "Lower half of the selected Carniarmonie poster proposal",
    short: "Concert season · Udine, Italy",
    description: "Illustration for a classical music concert season in rural churches in the mountains of north-eastern Italy. Udine, Italy, 2024.",
    gallery: [
      { mediaType: "image", src: "assets/portfolio/carniarmonie-final.webp", alt: "Carniarmonie final illustration and printed format" },
      { mediaType: "image", src: "assets/portfolio/carniarmonie-proposals.webp", alt: "Three initial Carniarmonie poster proposals" },
    ]
  },
  {
    id: "digital-nomad-life",
    title: "Digital Illustrations",
    date: "2025 · Unpublished",
    type: "illustration",
    category: "illustration",
    collaboration: "Not specified",
    mediaType: "image",
    thumb: "assets/portfolio/article-illustration-thumbnail-2026.webp",
    src: "assets/portfolio/article-illustration-thumbnail-2026.webp",
    alt: "Editorial illustration about digital nomad life",
    short: "Other Digital Illustrations",
    description: "Selection of digital illustrations for various articles and posters.",
    gallery: [
      { mediaType: "image", src: "assets/portfolio/digital-nomad-article.webp", alt: "Digital nomad life illustration, proposals and editorial mock-up" },
      { mediaType: "image", src: "assets/portfolio/utopia-poster.webp", alt: "Utopia poster, sketches and variations" }
    ]
  },
  {
    id: "christmas-cards",
    title: "Christmas Cards",
    date: "2024–2025",
    type: "Postcards / illustration",
    category: "illustration",
    collaboration: "Not specified",
    mediaType: "image",
    thumb: "assets/portfolio/christmas-cards-thumbnail-2026.webp",
    src: "assets/portfolio/christmas-cards-thumbnail.png",
    alt: "Illustrated Christmas card",
    short: "Postcards and winter wishes",
    description: "Christmas and winter postcards for Christmas markets. Grenoble, France.",
    gallery: [
      { mediaType: "image", src: "assets/portfolio/christmas-card-2025.webp", alt: "2025 Christmas postcard and original drawing" },
      { mediaType: "image", src: "assets/portfolio/christmas-cards-2024.webp", alt: "2024 Christmas market postcards" },
      { mediaType: "image", src: "assets/portfolio/christmas-cards-2024-more.webp", alt: "More 2024 Christmas cards" },
      { mediaType: "image", src: "assets/portfolio/winter-card-2024.webp", alt: "2024 winter card and stickers" }
    ]
  },
  {
    id: "menu-illustration",
    title: "Menu Illustration",
    date: "2024",
    type: "Illustration",
    category: "illustration",
    collaboration: "Private thematic events",
    mediaType: "image",
    thumb: "assets/portfolio/menu-illustration-02.webp",
    src: "assets/portfolio/menu-illustration-02.webp",
    alt: "Illustrated diner for a private event menu",
    short: "Menus for private thematic events",
    description: "Menu graphics and illustrations commissioned for private thematic events in 2024 and 2026.",
    gallery: [
      { mediaType: "image", src: "assets/portfolio/menu-illustration-01.webp", alt: "Illustrated menu with colourful lettering" },
      { mediaType: "image", src: "assets/portfolio/menu-illustration-03.webp", alt: "Thanksgiving dinner menu illustration" },
      { mediaType: "image", src: "assets/portfolio/menu-illustration-04.webp", alt: "Illustrated Thanksgiving dinner spread" },
      { mediaType: "image", src: "assets/portfolio/menu-fritz-page-1.webp", alt: "Menu 1, page one" },
      { mediaType: "image", src: "assets/portfolio/menu-fritz-page-2.webp", alt: "Menu 1, page two" }
    ]
  },  
  {
    id: "global-consumocracy",
    title: "Global Consumocracy",
    date: "2024 · Unpublished",
    type: "Illustration",
    category: "illustration",
    collaboration: "Not specified",
    mediaType: "image",
    thumb: "assets/img/GlobalCons3.jpg",
    src: "assets/img/GlobalCons3.jpg",
    alt: "Global Consumocracy",
    short: "",
    description: "Illustration for an article on the power of consumer choice.",
    gallery: [
      { mediaType: "image", src: "assets/portfolio/global-consumocracy-article.webp", alt: "Global Consumocracy article illustration and related studies" }
    ]
  },
  {
    id: "privacy-landscape",
    title: "Privacy Landscape",
    date: "Not specified",
    type: "Data storytelling",
    category: "data",
    collaboration: "Not specified",
    mediaType: "red-placeholder",
    short: "Details coming soon",
    description: "Project information has not been provided yet.",
    gallery: []
  },
  {
    id: "what-is-decentralised-ai",
    title: "What Is Decentralised AI",
    date: "Not specified",
    type: "Data storytelling",
    category: "data",
    collaboration: "Not specified",
    mediaType: "red-placeholder",
    short: "Details coming soon",
    description: "Project information has not been provided yet.",
    gallery: []
  },
  {
    id: "nvm-landscape",
    title: "NVM Landscape",
    date: "Not specified",
    type: "Data storytelling",
    thumb: "assets/img/wafer_texture.png",
    src: "assets/img/wafer_texture.png",
    category: "data",
    collaboration: "Not specified",
    mediaType: "red-placeholder",
    short: "Details coming soon",
    description: "Project information has not been provided yet.",
    gallery: []
  }
  // {
  //   id: "little-data-story",
  //   title: "Little Data Story",
  //   date: "Not specified",
  //   type: "Data storytelling",
  //   category: "data",
  //   collaboration: "Not specified",
  //   mediaType: "red-placeholder",
  //   short: "Details coming soon",
  //   description: "Project information has not been provided yet.",
  //   gallery: []
  // }

];
