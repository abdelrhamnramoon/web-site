/* كل المحتوى هنا. استبدل "[اكتب هنا]" بالمحتوى الحقيقي. */
window.SITE = {
  name: "Programming Project",
  tagline: "منصة أكاديمية تعرض أبحاث خمسة طلاب بأسلوب واضح ومنظم",
  intro:
    "خمسة أبحاث، خمسة طلاب، مشروع واحد. تصفّح كل بحث وتعرّف على سؤاله ومنهجيته ونتائجه ومراجعه.",
  students: [
    { id: "adam", name: "Adam Mohamed" },
    { id: "mohamed", name: "Mohamed Abdelsabour" },
    { id: "youssef", name: "Youssef Mohamed" },
    { id: "abdelrahman", name: "Abdelrahman Ramoon" },
    { id: "yahya", name: "Yahya Nader" },
  ].map((s) =>
    Object.assign(s, {
      title: "[اكتب هنا عنوان البحث]",
      question: "[اكتب هنا]",
      abstract: "[اكتب هنا]",
      methodology: "[اكتب هنا]",
      findings: "[اكتب هنا]",
      keywords: ["[كلمة مفتاحية 1]", "[كلمة مفتاحية 2]", "[كلمة مفتاحية 3]"],
      references: ["[اكتب هنا المرجع الأول]", "[اكتب هنا المرجع الثاني]"],
    }),
  ),
};
