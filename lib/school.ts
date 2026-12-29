export const school = {
  short: "St. Michael’s",
  name: "St. Michael the Archangel Nursery and Primary School",
  place: "Okpanam, Delta State, Nigeria",
  diocese: "Catholic Diocese of Issele-Uku",
  website: "https://stmichaelschoolsokpanam.com/",
  gallery: "https://stmichaelschoolsokpanam.com/gallery/",
  parishDirectory: "https://gcatholic.org/churches/africa/152112",
  officialPortal: "https://portal.stmichaelschoolsokpanam.com/signin/index",
  map: "https://www.google.com/maps/search/?api=1&query=St.+Michael+the+Archangel+Nursery+and+Primary+School+Okpanam+Delta+State",
  phones: [
    { label: "0808 469 2251", href: "tel:+2348084692251" },
    { label: "0803 389 6960", href: "tel:+2348033896960" },
  ],
} as const;

export const schoolPhotos = [
  { file: "school-building", title: "School building", alt: "The St. Michael’s school building and its covered walkways in Okpanam" },
  { file: "school-courtyard", title: "School courtyard", alt: "A view across the school courtyard toward the classroom block" },
  { file: "school-pupils-1", title: "Pupils indoors", alt: "St. Michael’s pupils gathered in a school hall" },
  { file: "school-pupils-2", title: "Pupils in the courtyard", alt: "Pupils standing in rows outdoors at St. Michael’s" },
  { file: "school-pupils-3", title: "School gathering", alt: "St. Michael’s pupils gathered in rows in front of a school building" },
  { file: "school-pupils-4", title: "Courtyard gathering", alt: "Pupils gathered in the courtyard between the school buildings" },
] as const;

export const programmes = [
  {
    id: "creche", name: "Crèche", theme: "sand", label: "Care & discovery",
    blurb: "Gentle, attentive care for infants and toddlers as they begin to explore the world around them.",
    detail: "A nurturing start for the youngest children, with room for safe exploration and early social interaction. Ask the school office about drop-off routines, settling in and how staff communicate with families during the day.",
    questions: ["Care routines and settling in", "Daily communication with families", "Items to bring"],
  },
  {
    id: "pre-nursery", name: "Pre-Nursery", theme: "sage", label: "Play & belonging",
    blurb: "A playful first step into school life, with stories, conversation and learning to share.",
    detail: "A bridge between early care and nursery learning. Play and social interaction help children become comfortable with school routines, express themselves and find their place in a group.",
    questions: ["Readiness for entry", "Play and classroom routines", "Transition into Nursery"],
  },
  {
    id: "nursery", name: "Nursery", theme: "rose", label: "Curiosity & confidence",
    blurb: "Guided discovery that builds early language, number sense and confidence.",
    detail: "Nursery builds the beginnings of literacy and numeracy through guided discovery. A visit is a chance to see how teachers encourage language, curiosity and confidence, and to ask how the move to Primary is supported.",
    questions: ["Early literacy and numeracy", "Classroom routines", "Progress and transition"],
  },
  {
    id: "primary", name: "Primary", theme: "blue", label: "Learning & character",
    blurb: "A solid academic foundation, with character and responsibility growing alongside it.",
    detail: "The school describes this stage as Grade School, with emphasis on academics, morals and character. Discuss class placement, the subjects offered at your child’s level and how the school shares progress with parents.",
    questions: ["Grade placement", "Subjects and assessment", "Parent communication"],
  },
] as const;

export const leadership = [
  ["Rev. Fr. Norbert Uchuno", "Parish Priest / Administrator"],
  ["Rev. Fr. Valentine Odum", "Assistant Parish Priest"],
  ["Patrick O. Okenyi", "Chairman"],
  ["Mrs. Uche Nwakago", "Secretary"],
  ["Miss Annabel Okocha", "Assistant Secretary"],
] as const;

export const members = [
  "Amb. Patrick O. Azubuogo", "Mrs. Charity Enebechukwu", "Madam Cecilia Ubogu",
  "Mrs. Ify Nwakuwa", "Mrs. Esse Anighoro", "Mrs. Catherine Asiagwu",
  "Mrs. Uche Edward", "Mrs. Betty Okocha",
] as const;
