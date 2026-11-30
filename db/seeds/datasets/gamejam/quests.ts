import type { NewQuest } from "../../../schema";

export const gamejamQuests = [
  {
    title: "QUEST 1",
    description: "Dostavi fotografiju svog tima sa mentorom.",
    category: null,
    googleFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSd7p6fVRtrC1avnDEt1rOzyFBIt1FagCRjfddT2YDEbYZ8qiA/viewform?usp=publish-editor",
  },
  {
    title: "QUEST 2",
    description:
      "Pronađi drugi tim, saznaj nešto o njihovoj igri i napravite zajedničku fotografiju.",
    category: null,
    googleFormUrl: "https://forms.gle/PbKfoe5ntqotyHZG8",
  },
  {
    title: "QUEST 3",
    description:
      "Odigraj iks-oks sa jednim od učesnika , a da nije iz tvog tima i fotografiši ko je pobedio.",
    category: null,
    googleFormUrl: "https://forms.gle/Jyz72YHKZiwkuGbj7",
  },
  {
    title: "QUEST 4",
    description: "Pronađi osobu iz CORE tima GDGoC i napravite selfi.",
    category: null,
    googleFormUrl: "https://forms.gle/c9XExcpPZ3fK3J8T8",
  },
  {
    title: "QUEST 5",
    description:
      "Pronađi osobu iz organizacionog tima (volonter/član) GDGoC-ija i napravite selfi.",
    category: null,
    googleFormUrl: "https://forms.gle/fYCJ6XZvKY6joEUP9",
  },
  {
    title: "QUEST 6",
    description:
      "Pronađi nešto što bi u igri predstavljalo rare item i dostavi nam fotografiju.",
    category: null,
    googleFormUrl: "https://forms.gle/AFEf4jGXDTswF89W6",
  },
  {
    title: "QUEST 7",
    description: "Prisustvuju na obe HR radionice i dostavi nam dokaz",
    category: null,
    googleFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSc7GXLURbs224HOvxzw-plgTpZDl1Aft-QGu1D0L89kVyQtnA/viewform?usp=publish-editor",
  },
  {
    title: "QUEST 8",
    description:
      "Sakupi 5 autograma od takmičara koji nisu u tvom timu i dostavi dokaz",
    category: null,
    googleFormUrl: "https://forms.gle/AZNSSGZEyj3x1DiG7",
  },
  {
    title: "QUEST 9",
    description:
      "Dostavi nam sliku timova u najkasnije doba noći uz pozitivnu energiju.",
    category: null,
    googleFormUrl: "https://forms.gle/1csjtV9swPRtphEF6",
  },
] satisfies Omit<NewQuest, "id" | "hackathonId">[];
