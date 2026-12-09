export const fiqhSeries = {
  id: "4",
  title: "شرح الفقه الميسر",
  instructor: "د. عزيز بن فرحان العنزي",
  description: "شرح الفقه الميسر",
  sections: [
    {
      title: "شرح الفقه الميسر",
      lessons: [
        "5d4C353kiy0", "dIfNV-jY0Yc", "yqSbPTAH870",
        "10qzCN_yQhM", "UvhfFXVA7dQ", "kKyAkwonIHU",
        "IUGEtukLVrs", "Kk1PEgCUf40", "u1gkfCYwMt4",
        "OQTMLe20k98", "p51zClBRYhg", "6rBl7gdFkiU",
        "cQ7bkp57VeE", "vSWFnW3ilzo", "gSrqtHAeC4A",
        "jbA7fd5A76A", "4s71kXZkRxo", "CObd6u2xU-o",
        "Hi7-bPjhoBs", "CXrKA7XpTtY", "BijIu2bUQxM",
        "Q0JBxenm4EQ",
      ].map((videoId, index) => ({
        title: `الدرس (${index + 1})`,
        videoId,
      })),
    },
    {
      title: "كتاب الجنائز",
      lessons: ["ChLIDumlDQE", "0_pj2xNbTWA", "CMqcsSqZsfQ", "b2MAqdvl8ow", "Ry5JA7eud-o", "Uwdpa8GN7fg", "x3bGqXdKQGQ"]
        .map((videoId, index) => ({
          title: `الدرس (${[1, 2, 4, 5, 6, 7, 8][index]})`,
          videoId,
        })),
    },
    {
      title: "كتاب الصيام",
      lessons: ["Z_Rn2O40nb4", "G8C2iWwCMs8"].map((videoId, index) => ({
        title: `الدرس (${index + 1})`,
        videoId,
      })),
    },
    {
      title: "كتاب الزكاة",
      lessons: ["pfcQIPf1iW0", "UoTo0C31Ftw"].map((videoId, index) => ({
        title: `الدرس (${index + 1})`,
        videoId,
      })),
    },
    {
      title: "كتاب الحج",
      lessons: ["G_puX3Ndo20", "y0X-x7-U52s", "9aZuj27TfZk"].map((videoId, index) => ({
        title: `الدرس (${index + 1})`,
        videoId,
      })),
    },
    {
      title: "كتاب النكاح",
      lessons: ["dsY1-vbVq10", "1WZieBP0jbk", "iv3GxngcoeU", "LBj2gx5oNgw"].map((videoId, index) => ({
        title: `الدرس (${index + 1})`,
        videoId,
      })),
    },
    {
      title: "كتاب الطلاق",
      lessons: ["ikLR7uepYY8", "N3tr646lazM", "gQHXySB3nFs"].map((videoId, index) => ({
        title: `الدرس (${index + 1})`,
        videoId,
      })),
    },
  ],
};