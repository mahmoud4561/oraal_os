window.OS_CHAPTERS = [
  {
    id: 1,
    code: "CH.01",
    titleEn: "Computer System Overview",
    titleAr: "نظرة عامة على نظام الحاسب",
    questionCount: 3
  },
  {
    id: 2,
    code: "CH.02",
    titleEn: "Operating System Interfaces & Structures",
    titleAr: "واجهات وهياكل نظام التشغيل",
    questionCount: 4
  },
  {
    id: 3,
    code: "CH.03",
    titleEn: "Processes & IPC",
    titleAr: "العمليات والتواصل بينها",
    questionCount: 3
  },
  {
    id: 4,
    code: "CH.04",
    titleEn: "Threads & Multithreading",
    titleAr: "الخيوط وتعدد الخيوط",
    questionCount: 4
  },
  {
    id: 5,
    code: "CH.05",
    titleEn: "Synchronization & Deadlocks",
    titleAr: "التزامن والاختناق (Deadlocks)",
    questionCount: 3
  },
  {
    id: 6,
    code: "CH.06",
    titleEn: "CPU Scheduling",
    titleAr: "جدولة المعالج",
    questionCount: 4
  }
];

window.OS_QUESTIONS = [
  {
    id: 1,
    code: "Q01",
    chapterId: 1,
    question: "What are the main components of a computer system?",
    questionAr: "ما هي المكونات الرئيسية لنظام الحاسب؟",
    answerType: "numbered",
    officialPoints: [
      "Hardware.",
      "Operating System.",
      "Application Programs.",
      "Users."
    ],
    theme: {
      accent: "#2563EB",
      accentStrong: "#1D4ED8",
      secondary: "#0EA5E9",
      tintLight: "#EEF5FF",
      tintDark: "#0D1829",
      pattern: "layers",
      badgeAr: "هرم النظام (4 طبقات)",
      schematicTitle: "4-Layer Computer Stack"
    },
    arabicSummary: "تخيل أي جهاز كمبيوتر كعمارة من 4 أدوار فوق بعض: تحت خالص العتاد المادي (Hardware)، فوقه نظام التشغيل (OS) اللي بيديره، فوقه البرامج والتطبيقات (Application Programs)، وفوق خالص المستخدمين (Users).",
    mnemonic: {
      code: "H · O · A · U",
      tip: "احفظها من تحت لفوق بالترتيب المنطقي: حديد (Hardware) ← نظام (OS) ← برامج (Application Programs) ← مستخدمين (Users)."
    },
    gradingPoints: [
      {
        official: "Hardware.",
        mustHave: [["hardware"]],
        hint: "الطبقة المادية الأساسية (CPU, Memory, I/O)"
      },
      {
        official: "Operating System.",
        mustHave: [["operating", "system"], ["os"]],
        preferExact: ["operating", "system"],
        hint: "النظام الوسيط الذي يدير العتاد (Operating System)"
      },
      {
        official: "Application Programs.",
        mustHave: [["application"]],
        preferExact: ["application", "programs"],
        hint: "البرامج التطبيقية مثل المتصفح والمترجمات (Application Programs)"
      },
      {
        official: "Users.",
        mustHave: [["user"], ["users"]],
        hint: "الأشخاص أو الأنظمة المستفيدة (Users)"
      }
    ],
    cloze: {
      template: ["1. [0].", "2. [1].", "3. [2].", "4. [3]."],
      answers: ["Hardware", "Operating System", "Application Programs", "Users"],
      distractors: ["Microkernel", "Semaphores", "Registers"]
    },
    mcqs: [
      {
        prompt: "What are the four main components of a computer system?",
        options: [
          "Hardware, Operating System, Application Programs, and Users",
          "CPU, RAM, Hard Disk, and Motherboard",
          "Kernel, Shell, System Calls, and Processes",
          "Hardware, Firmware, Threads, and Compilers"
        ],
        correct: 0,
        explanationAr: "المكونات الأربعة الرسمية في المرجع هي: Hardware, Operating System, Application Programs, Users."
      },
      {
        prompt: "Which of the following is NOT listed as one of the four main components of a computer system?",
        options: [
          "Hardware",
          "Application Programs",
          "Process Control Block (PCB)",
          "Users"
        ],
        correct: 2,
        explanationAr: "الـ PCB هو هيكل بيانات خاص بالعمليات (Q10)، وليس أحد المكونات الأربعة العامة لنظام الحاسب."
      }
    ]
  },
  {
    id: 2,
    code: "Q02",
    chapterId: 1,
    question: "What are the main types of multiprocessing?",
    questionAr: "ما هي الأنواع الرئيسية لتعدد المعالجات (Multiprocessing)؟",
    answerType: "numbered",
    officialPoints: [
      "Asymmetric Multiprocessing (AMP).",
      "Symmetric Multiprocessing (SMP)."
    ],
    theme: {
      accent: "#0284C7",
      accentStrong: "#0369A1",
      secondary: "#38BDF8",
      tintLight: "#ECFEFF",
      tintDark: "#0A1B26",
      pattern: "cores",
      badgeAr: "توزيع المعالجات (AMP / SMP)",
      schematicTitle: "Master-Worker vs Peer Cores"
    },
    arabicSummary: "لما يكون عندنا أكتر من معالج (CPU): إما معالج واحد يكون Boss يوزع الشغل على الباقي وده غير متماثل (Asymmetric - AMP)، أو كل المعالجات متساوية وبتشارك في إدارة النظام وده متماثل (Symmetric - SMP).",
    mnemonic: {
      code: "AMP  vs  SMP",
      tip: "فرق حرف واحد فقط في البداية: Asymmetric (غير متماثل: قائد وتابع) و Symmetric (متماثل: الكل سواسية)."
    },
    gradingPoints: [
      {
        official: "Asymmetric Multiprocessing (AMP).",
        mustHave: [["asymmetric"]],
        preferExact: ["asymmetric", "multiprocessing"],
        hint: "النوع غير المتماثل (Asymmetric Multiprocessing - AMP)"
      },
      {
        official: "Symmetric Multiprocessing (SMP).",
        mustHave: [["symmetric"], ["smp"]],
        mustNotHave: ["asymmetric", "amp"],
        preferExact: ["symmetric", "multiprocessing"],
        hint: "النوع المتماثل (Symmetric Multiprocessing - SMP)"
      }
    ],
    cloze: {
      template: ["1. [0] Multiprocessing ([1]).", "2. [2] Multiprocessing ([3])."],
      answers: ["Asymmetric", "AMP", "Symmetric", "SMP"],
      distractors: ["Asynchronous", "Parallel", "GUI"]
    },
    mcqs: [
      {
        prompt: "What are the two main types of multiprocessing?",
        options: [
          "Preemptive and Nonpreemptive Multiprocessing",
          "Asymmetric Multiprocessing (AMP) and Symmetric Multiprocessing (SMP)",
          "User Multiprocessing and Kernel Multiprocessing",
          "Shared Multiprocessing and Message Multiprocessing"
        ],
        correct: 1,
        explanationAr: "نوعا تعدد المعالجات هما Asymmetric Multiprocessing (AMP) و Symmetric Multiprocessing (SMP)."
      },
      {
        prompt: "What does the abbreviation SMP stand for in computer systems?",
        options: [
          "Simple Memory Processing",
          "Shared Multithreading Protocol",
          "Symmetric Multiprocessing",
          "System Management Process"
        ],
        correct: 2,
        explanationAr: "SMP اختصار لـ Symmetric Multiprocessing بينما AMP اختصار لـ Asymmetric Multiprocessing."
      }
    ]
  },
  {
    id: 3,
    code: "Q03",
    chapterId: 1,
    question: "What is the difference between RAM and ROM?",
    questionAr: "ما الفرق بين ذاكرة RAM وذاكرة ROM؟",
    answerType: "bullets",
    officialPoints: [
      "RAM is volatile memory.",
      "ROM is non-volatile memory."
    ],
    theme: {
      accent: "#4F46E5",
      accentStrong: "#4338CA",
      secondary: "#818CF8",
      tintLight: "#EEF2FF",
      tintDark: "#12132B",
      pattern: "memory",
      badgeAr: "الذاكرة المتطايرة والثابتة",
      schematicTitle: "Power-Off Volatility Switch"
    },
    arabicSummary: "إجابة الشفوي هنا مختصرة ومباشرة جداً: الـ RAM ذاكرة متطايرة (volatile) بتفقد بياناتها أول ما الكهرباء تفصل، بينما الـ ROM ذاكرة غير متطايرة (non-volatile) بتحتفظ ببياناتها حتى بدون كهرباء.",
    mnemonic: {
      code: "RAM = Volatile | ROM = Non-volatile",
      tip: "اربط حرف A في R(A)M بكلمة Air (بتطير مع قطع الكهرباء = volatile)، و ROM ثابتة تضيف لها فقط بادئة non-."
    },
    gradingPoints: [
      {
        official: "RAM is volatile memory.",
        mustHave: [["ram", "volatile"]],
        mustNotHave: ["non-volatile", "nonvolatile", "non volatile"],
        hint: "وضح حالة RAM: هي ذاكرة متطايرة (RAM is volatile memory)"
      },
      {
        official: "ROM is non-volatile memory.",
        mustHave: [["rom", "non-volatile"], ["rom", "nonvolatile"], ["rom", "non", "volatile"]],
        hint: "وضح حالة ROM: هي ذاكرة غير متطايرة (ROM is non-volatile memory)"
      }
    ],
    cloze: {
      template: ["• [0] is [1] memory.", "• [2] is [3] memory."],
      answers: ["RAM", "volatile", "ROM", "non-volatile"],
      distractors: ["virtual", "shared", "preemptive"]
    },
    mcqs: [
      {
        prompt: "Which statement correctly states the difference between RAM and ROM?",
        options: [
          "RAM is non-volatile memory, while ROM is volatile memory.",
          "RAM is volatile memory, while ROM is non-volatile memory.",
          "Both RAM and ROM are volatile memories.",
          "RAM stores permanent firmware, while ROM stores temporary processes."
        ],
        correct: 1,
        explanationAr: "الـ RAM متطايرة (volatile memory) تفقد محتواها بانقطاع الطاقة، والـ ROM غير متطايرة (non-volatile memory)."
      },
      {
        prompt: "In operating systems terminology, describing RAM as 'volatile memory' means:",
        options: [
          "It retains its data permanently without power",
          "It is the correct classification contrasted with ROM being non-volatile memory",
          "It can only be accessed by kernel threads",
          "It is slower than secondary storage"
        ],
        correct: 1,
        explanationAr: "الإجابة النموذجية الدقيقة في الامتحان: RAM is volatile memory و ROM is non-volatile memory."
      }
    ]
  },
  {
    id: 4,
    code: "Q04",
    chapterId: 2,
    question: "What are the types of user interfaces?",
    questionAr: "ما هي أنواع واجهات المستخدم (User Interfaces)؟",
    answerType: "numbered",
    officialPoints: [
      "Command-Line Interface (CLI).",
      "Graphical User Interface (GUI)."
    ],
    theme: {
      accent: "#0D9488",
      accentStrong: "#0F766E",
      secondary: "#2DD4BF",
      tintLight: "#F0FDFA",
      tintDark: "#0A1F1E",
      pattern: "terminal",
      badgeAr: "واجهات التعامل (CLI / GUI)",
      schematicTitle: "Prompt vs Windowed Interface"
    },
    arabicSummary: "المستخدم بيتعامل مع نظام التشغيل بطريقتين أساسيتين: إما يكتب أوامر نصية في الـ Terminal ودي اسمها Command-Line Interface (CLI)، أو يتعامل بالنوافذ والأيقونات والماوس ودي Graphical User Interface (GUI).",
    mnemonic: {
      code: "CLI  &  GUI",
      tip: "C = Command-Line (سطر الأوامر) | G = Graphical User (رسومية). الاتنين بينتهوا بـ Interface!"
    },
    gradingPoints: [
      {
        official: "Command-Line Interface (CLI).",
        mustHave: [["command", "interface"], ["command-line"], ["cli"]],
        preferExact: ["command", "line", "interface"],
        hint: "واجهة سطر الأوامر: Command-Line Interface (CLI)"
      },
      {
        official: "Graphical User Interface (GUI).",
        mustHave: [["graphical", "interface"], ["gui"]],
        preferExact: ["graphical", "user", "interface"],
        hint: "واجهة المستخدم الرسومية: Graphical User Interface (GUI)"
      }
    ],
    cloze: {
      template: ["1. [0] Interface ([1]).", "2. [2] Interface ([3])."],
      answers: ["Command-Line", "CLI", "Graphical User", "GUI"],
      distractors: ["System-Call", "PCB", "Modular"]
    },
    mcqs: [
      {
        prompt: "What are the main types of user interfaces provided by an operating system?",
        options: [
          "Command-Line Interface (CLI) and Graphical User Interface (GUI)",
          "Shared Memory and Message Passing",
          "Simple Structure and Layered Structure",
          "AMP and SMP"
        ],
        correct: 0,
        explanationAr: "واجهات المستخدم هي Command-Line Interface (CLI) و Graphical User Interface (GUI)."
      },
      {
        prompt: "What does CLI stand for in operating system interfaces?",
        options: [
          "Central Layered Interface",
          "Core Logic Instruction",
          "Command-Line Interface",
          "Control Lock Mechanism"
        ],
        correct: 2,
        explanationAr: "CLI هي اختصار Command-Line Interface."
      }
    ]
  },
  {
    id: 5,
    code: "Q05",
    chapterId: 2,
    question: "What are the six types of system calls?",
    questionAr: "ما هي الأنواع الستة لنداءات النظام (System Calls)؟",
    answerType: "numbered",
    officialPoints: [
      "Process Control.",
      "File Manipulation.",
      "Device Manipulation.",
      "Information Maintenance.",
      "Communications.",
      "Protection."
    ],
    theme: {
      accent: "#0891B2",
      accentStrong: "#0E7490",
      secondary: "#22D3EE",
      tintLight: "#ECFEFF",
      tintDark: "#091D24",
      pattern: "rings",
      badgeAr: "بوابات النواة الستة (6 أنواع)",
      schematicTitle: "6 System Call Gateways"
    },
    arabicSummary: "من أهم أسئلة الشفوي لأنهم 6 نقاط! البرامج بتطلب خدمات من الـ Kernel في 6 مجالات: التحكم في العمليات (Process Control)، التعامل مع الملفات (File Manipulation)، التعامل مع الأجهزة (Device Manipulation)، صيانة المعلومات كالوقت والتاريخ (Information Maintenance)، الاتصالات (Communications)، والحماية (Protection).",
    mnemonic: {
      code: "P · F · D · I · C · P",
      tip: "تبدأ بحرف P وتنتهي بحرف P (Process Control ... Protection)! وفي النص عندك اتنين بنفس كلمة Manipulation ورا بعض: (File Manipulation ثم Device Manipulation)، وبعدهم Info Maintenance و Communications."
    },
    gradingPoints: [
      {
        official: "Process Control.",
        mustHave: [["process", "control"]],
        hint: "1. التحكم في العمليات (Process Control)"
      },
      {
        official: "File Manipulation.",
        mustHave: [["file", "manipulation"], ["file", "management"]],
        preferExact: ["file", "manipulation"],
        hint: "2. التعامل مع الملفات (File Manipulation)"
      },
      {
        official: "Device Manipulation.",
        mustHave: [["device", "manipulation"], ["device", "management"]],
        preferExact: ["device", "manipulation"],
        hint: "3. التعامل مع الأجهزة (Device Manipulation)"
      },
      {
        official: "Information Maintenance.",
        mustHave: [["information", "maintenance"]],
        hint: "4. صيانة المعلومات (Information Maintenance)"
      },
      {
        official: "Communications.",
        mustHave: [["communication"], ["communications"]],
        hint: "5. الاتصالات (Communications)"
      },
      {
        official: "Protection.",
        mustHave: [["protection"]],
        hint: "6. الحماية (Protection)"
      }
    ],
    cloze: {
      template: [
        "1. [0] Control.",
        "2. [1] Manipulation.",
        "3. [2] Manipulation.",
        "4. [3] Maintenance.",
        "5. [4].",
        "6. [5]."
      ],
      answers: ["Process", "File", "Device", "Information", "Communications", "Protection"],
      distractors: ["Throughput", "Deadlock", "Layered"]
    },
    mcqs: [
      {
        prompt: "Which of the following lists ALL six types of system calls?",
        options: [
          "Process Control, File Manipulation, Device Manipulation, Information Maintenance, Communications, Protection",
          "New, Ready, Running, Waiting, Terminated, Suspended",
          "FCFS, SJF, Priority, Round-Robin, Multilevel Queue, Feedback",
          "Simple, Layered, Microkernel, Modular, Hybrid, Exokernel"
        ],
        correct: 0,
        explanationAr: "الأنواع الستة هي: Process Control, File Manipulation, Device Manipulation, Information Maintenance, Communications, Protection."
      },
      {
        prompt: "Which of the following is NOT one of the six types of system calls?",
        options: [
          "Information Maintenance",
          "Device Manipulation",
          "Bounded Waiting",
          "Protection"
        ],
        correct: 2,
        explanationAr: "Bounded Waiting هو أحد شروط مشكلة الـ Critical-Section (Q15)، وليس نوعاً من System Calls."
      }
    ]
  },
  {
    id: 6,
    code: "Q06",
    chapterId: 2,
    question: "What is a system call?",
    questionAr: "ما هو نداء النظام (System Call)؟",
    answerType: "definition",
    officialPoints: [
      "A system call provides an interface to operating system services."
    ],
    theme: {
      accent: "#0F766E",
      accentStrong: "#115E59",
      secondary: "#5EEAD4",
      tintLight: "#F0FDFA",
      tintDark: "#0A1D1B",
      pattern: "bridge",
      badgeAr: "تعريف نداء النظام",
      schematicTitle: "User-to-Kernel Service Bridge"
    },
    arabicSummary: "الـ System Call هو همزة الوصل أو الواجهة البرمجية (Interface) اللي البرنامج بيستخدمها عشان يطلب خدمة من خدمات نظام التشغيل (Operating System Services).",
    mnemonic: {
      code: "Interface → OS Services",
      tip: "جملة واحدة من ذهب: 'provides an interface to operating system services' — افتكر كلمتين مفتاحيتين: Interface + OS Services."
    },
    gradingPoints: [
      {
        official: "A system call provides an interface to operating system services.",
        mustHave: [["interface", "services"], ["interface", "operating", "system"]],
        preferExact: ["provides", "interface", "operating", "system", "services"],
        hint: "التعريف الكامل: A system call provides an interface to operating system services."
      }
    ],
    cloze: {
      template: ["A system call provides an [0] to [1] [2]."],
      answers: ["interface", "operating system", "services"],
      distractors: ["hardware", "semaphore", "ready queue"]
    },
    mcqs: [
      {
        prompt: "What is a system call?",
        options: [
          "A data structure that contains information about a process",
          "A synchronization tool used to control access to shared resources",
          "An interface to operating system services",
          "A basic unit of CPU utilization"
        ],
        correct: 2,
        explanationAr: "التعريف الدقيق: A system call provides an interface to operating system services."
      },
      {
        prompt: "How do user programs request services from the operating system?",
        options: [
          "Through system calls, which provide an interface to operating system services",
          "By directly rewriting ROM memory",
          "By ignoring deadlocks",
          "Through Asymmetric Multiprocessing only"
        ],
        correct: 0,
        explanationAr: "نداء النظام (System Call) هو الذي يوفر واجهة لخدمات نظام التشغيل."
      }
    ]
  },
  {
    id: 7,
    code: "Q07",
    chapterId: 2,
    question: "What are the types of operating-system structures?",
    questionAr: "ما هي أنواع هياكل أنظمة التشغيل (OS Structures)؟",
    answerType: "numbered",
    officialPoints: [
      "Simple Structure.",
      "Layered Structure.",
      "Microkernel Structure.",
      "Modular Structure."
    ],
    theme: {
      accent: "#14B8A6",
      accentStrong: "#0D9488",
      secondary: "#34D399",
      tintLight: "#ECFDF5",
      tintDark: "#0B1E1A",
      pattern: "matrix",
      badgeAr: "معمارية النواة (4 هياكل)",
      schematicTitle: "4 Kernel Architecture Models"
    },
    arabicSummary: "إزاي بنبني نظام التشغيل نفسه من جوه؟ 4 طرق: هيكل بسيط غير مقسم (Simple)، أو مقسم لطبقات فوق بعض (Layered)، أو نواة صغيرة جداً والباقي خارجها (Microkernel)، أو نواة حديثة بوحدات قابلة للتحميل (Modular).",
    mnemonic: {
      code: "S · L · M · M",
      tip: "تدرج تطوري منطقي: Simple (بسيط) ← Layered (طبقات) ← Microkernel (نواة مصغرة) ← Modular (وحدات مرنة). وكل واحدة بعدها كلمة Structure!"
    },
    gradingPoints: [
      {
        official: "Simple Structure.",
        mustHave: [["simple"]],
        preferExact: ["simple", "structure"],
        hint: "1. الهيكل البسيط (Simple Structure)"
      },
      {
        official: "Layered Structure.",
        mustHave: [["layered"]],
        preferExact: ["layered", "structure"],
        hint: "2. الهيكل الطبقي (Layered Structure)"
      },
      {
        official: "Microkernel Structure.",
        mustHave: [["microkernel"], ["micro-kernel"]],
        preferExact: ["microkernel", "structure"],
        hint: "3. هيكل النواة المصغرة (Microkernel Structure)"
      },
      {
        official: "Modular Structure.",
        mustHave: [["modular"]],
        preferExact: ["modular", "structure"],
        hint: "4. الهيكل المعياري/الوحدات (Modular Structure)"
      }
    ],
    cloze: {
      template: [
        "1. [0] Structure.",
        "2. [1] Structure.",
        "3. [2] Structure.",
        "4. [3] Structure."
      ],
      answers: ["Simple", "Layered", "Microkernel", "Modular"],
      distractors: ["Symmetric", "Preemptive", "Volatile"]
    },
    mcqs: [
      {
        prompt: "What are the four types of operating-system structures?",
        options: [
          "Simple, Layered, Microkernel, and Modular Structure",
          "Many-to-One, One-to-One, Many-to-Many, and Two-Level",
          "Hardware, OS, Applications, and Users",
          "Prevention, Avoidance, Detection, and Ignore"
        ],
        correct: 0,
        explanationAr: "هياكل نظام التشغيل الأربعة هي: Simple, Layered, Microkernel, Modular Structure."
      },
      {
        prompt: "Which of the following is an operating-system structure type?",
        options: [
          "Round-Robin Structure",
          "Microkernel Structure",
          "Bounded-Waiting Structure",
          "Non-Volatile Structure"
        ],
        correct: 1,
        explanationAr: "Microkernel Structure هي إحدى البنى الأربع لنظام التشغيل."
      }
    ]
  },
  {
    id: 8,
    code: "Q08",
    chapterId: 3,
    question: "What are the five states of a process?",
    questionAr: "ما هي الحالات الخمس للعملية (Process States)؟",
    answerType: "numbered",
    officialPoints: [
      "New.",
      "Ready.",
      "Running.",
      "Waiting.",
      "Terminated."
    ],
    theme: {
      accent: "#7C3AED",
      accentStrong: "#6D28D9",
      secondary: "#A78BFA",
      tintLight: "#F5F3FF",
      tintDark: "#161129",
      pattern: "orbit",
      badgeAr: "دورة حياة العملية (5 حالات)",
      schematicTitle: "Process State Transition Diagram"
    },
    arabicSummary: "أي برنامج وهو بيتنفذ بيمر بـ 5 حالات: لسه بيتنشئ (New)، جاهز ومستني دوره على المعالج (Ready)، بيتنفذ فعلياً دلوقتي (Running)، واقف مستني I/O أو حدث (Waiting)، أو خلص تنفيذه تماماً (Terminated).",
    mnemonic: {
      code: "N → R → R → W → T",
      tip: "احكيها كقصة حياة في 5 كلمات: اتولد (New) ← استعد (Ready) ← جري واشتغل (Running) ← استنى إشارة (Waiting) ← انتهى (Terminated)."
    },
    gradingPoints: [
      {
        official: "New.",
        mustHave: [["new"]],
        hint: "1. الإنشاء (New)"
      },
      {
        official: "Ready.",
        mustHave: [["ready"]],
        hint: "2. الجاهزية في الطابور (Ready)"
      },
      {
        official: "Running.",
        mustHave: [["running"]],
        hint: "3. التنفيذ الفعلي (Running)"
      },
      {
        official: "Waiting.",
        mustHave: [["waiting"]],
        hint: "4. الانتظار لحدث أو I/O (Waiting)"
      },
      {
        official: "Terminated.",
        mustHave: [["terminated"]],
        hint: "5. الانتهاء (Terminated)"
      }
    ],
    cloze: {
      template: ["1. [0].", "2. [1].", "3. [2].", "4. [3].", "5. [4]."],
      answers: ["New", "Ready", "Running", "Waiting", "Terminated"],
      distractors: ["Blocked-Lock", "Preempted", "Modular"]
    },
    mcqs: [
      {
        prompt: "What are the five states of a process?",
        options: [
          "Start, Queue, Execute, Pause, Delete",
          "New, Ready, Running, Waiting, Terminated",
          "Created, Scheduled, Active, Sleeping, Zombie",
          "Init, Kernel, User, Shared, Closed"
        ],
        correct: 1,
        explanationAr: "الحالات الخمس الرسمية هي: New, Ready, Running, Waiting, Terminated."
      },
      {
        prompt: "Which state describes a process whose instructions are currently being executed by the CPU?",
        options: [
          "Ready",
          "Waiting",
          "Running",
          "New"
        ],
        correct: 2,
        explanationAr: "حالة Running تعني التنفيذ الفعلي على المعالج، بينما Ready تعني جاهز وينتظر دوره في الـ Ready Queue."
      }
    ]
  },
  {
    id: 9,
    code: "Q09",
    chapterId: 3,
    question: "What are the types of interprocess communication (IPC)?",
    questionAr: "ما هي أنواع التواصل بين العمليات (IPC)؟",
    answerType: "numbered",
    officialPoints: [
      "Shared Memory.",
      "Message Passing."
    ],
    theme: {
      accent: "#9333EA",
      accentStrong: "#7E22CE",
      secondary: "#C084FC",
      tintLight: "#FAF5FF",
      tintDark: "#1B1029",
      pattern: "pipes",
      badgeAr: "قنوات التواصل (IPC)",
      schematicTitle: "Shared Region vs Kernel Mailbox"
    },
    arabicSummary: "إزاي عمليتين (Processes) يكلموا بعض؟ طريقتين بس: يا إما نحجز لهم منطقة مشتركة في الرامات يقرأوا ويكتبوا فيها مباشرة (Shared Memory)، يا إما يبعتوا رسايل لبعض عن طريق الـ Kernel (Message Passing).",
    mnemonic: {
      code: "SM  &  MP",
      tip: "لاحظ التناظر الجميل في الحروف (S-M وعكسها M-P): Shared Memory و Message Passing!"
    },
    gradingPoints: [
      {
        official: "Shared Memory.",
        mustHave: [["shared", "memory"]],
        hint: "1. الذاكرة المشتركة (Shared Memory)"
      },
      {
        official: "Message Passing.",
        mustHave: [["message", "passing"]],
        hint: "2. تمرير الرسائل (Message Passing)"
      }
    ],
    cloze: {
      template: ["1. [0] [1].", "2. [2] [3]."],
      answers: ["Shared", "Memory", "Message", "Passing"],
      distractors: ["Virtual", "Queueing", "Kernel"]
    },
    mcqs: [
      {
        prompt: "What are the two fundamental models of interprocess communication (IPC)?",
        options: [
          "User Threads and Kernel Threads",
          "Shared Memory and Message Passing",
          "CLI and GUI",
          "Preemptive and Nonpreemptive"
        ],
        correct: 1,
        explanationAr: "نموذجا التواصل بين العمليات (IPC) هما Shared Memory و Message Passing."
      },
      {
        prompt: "In OS concepts, IPC stands for Interprocess Communication and consists of:",
        options: [
          "AMP and SMP",
          "RAM and ROM",
          "Shared Memory and Message Passing",
          "Mutual Exclusion and Progress"
        ],
        correct: 2,
        explanationAr: "طريقتا الـ IPC هما الذاكرة المشتركة (Shared Memory) وتمرير الرسائل (Message Passing)."
      }
    ]
  },
  {
    id: 10,
    code: "Q10",
    chapterId: 3,
    question: "What is a Process Control Block (PCB)?",
    questionAr: "ما هو جدول التحكم في العملية (PCB)؟",
    answerType: "definition",
    officialPoints: [
      "A PCB is a data structure that contains information about a process."
    ],
    theme: {
      accent: "#6366F1",
      accentStrong: "#4F46E5",
      secondary: "#A5B4FC",
      tintLight: "#EEF2FF",
      tintDark: "#13152C",
      pattern: "card",
      badgeAr: "بطاقة هوية العملية (PCB)",
      schematicTitle: "PCB Data Structure Record"
    },
    arabicSummary: "الـ PCB هو البطاقة الشخصية أو الملف بتاع كل Process جوه نظام التشغيل: عبارة عن هيكل بيانات (data structure) متسجل فيه كل المعلومات الخاصة بالعملية (حالتها، رقمها، عداد البرنامج، إلخ).",
    mnemonic: {
      code: "Data Structure → Info about a Process",
      tip: "جملة بسيطة جداً: 'A PCB is a data structure that contains information about a process' — احفظ الثنائي: Data Structure + Information about a process."
    },
    gradingPoints: [
      {
        official: "A PCB is a data structure that contains information about a process.",
        mustHave: [["data", "structure", "process"], ["contains", "information", "process"]],
        preferExact: ["data", "structure", "contains", "information", "process"],
        hint: "التعريف الكامل: A PCB is a data structure that contains information about a process."
      }
    ],
    cloze: {
      template: ["A PCB is a [0] that contains [1] about a [2]."],
      answers: ["data structure", "information", "process"],
      distractors: ["synchronization tool", "interface", "thread"]
    },
    mcqs: [
      {
        prompt: "What is a Process Control Block (PCB)?",
        options: [
          "A synchronization tool used to control access to shared resources",
          "A data structure that contains information about a process",
          "The process of selecting a process from the ready queue to execute",
          "An interface to operating system services"
        ],
        correct: 1,
        explanationAr: "الـ PCB هو هيكل بيانات يحتوي على معلومات العملية: A data structure that contains information about a process."
      },
      {
        prompt: "Which OS construct acts as the repository of information for a specific process?",
        options: [
          "System Call",
          "Semaphore",
          "Process Control Block (PCB)",
          "ROM"
        ],
        correct: 2,
        explanationAr: "الـ Process Control Block (PCB) هو هيكل البيانات الذي يحفظ معلومات كل عملية."
      }
    ]
  },
  {
    id: 11,
    code: "Q11",
    chapterId: 4,
    question: "What are the types of threads?",
    questionAr: "ما هي أنواع الخيوط (Threads)؟",
    answerType: "numbered",
    officialPoints: [
      "User Threads.",
      "Kernel Threads."
    ],
    theme: {
      accent: "#D97706",
      accentStrong: "#B45309",
      secondary: "#FBBF24",
      tintLight: "#FFFBEB",
      tintDark: "#23190B",
      pattern: "dual-lane",
      badgeAr: "مستويات الخيوط (User / Kernel)",
      schematicTitle: "User-Space vs Kernel-Space Threads"
    },
    arabicSummary: "الخيوط (Threads) بتتقسم حسب مين اللي بيديرها لنوعين: خيوط في مستوى المستخدم فوق النواة (User Threads)، وخيوط بتدعمها وتديرها النواة نفسها مباشرة (Kernel Threads).",
    mnemonic: {
      code: "User  &  Kernel",
      tip: "زي أي حاجة في الـ OS مقسومة نصين: فوق User Threads وتحت Kernel Threads!"
    },
    gradingPoints: [
      {
        official: "User Threads.",
        mustHave: [["user"]],
        preferExact: ["user", "threads"],
        hint: "1. خيوط المستخدم (User Threads)"
      },
      {
        official: "Kernel Threads.",
        mustHave: [["kernel"]],
        preferExact: ["kernel", "threads"],
        hint: "2. خيوط النواة (Kernel Threads)"
      }
    ],
    cloze: {
      template: ["1. [0] Threads.", "2. [1] Threads."],
      answers: ["User", "Kernel"],
      distractors: ["Hardware", "Volatile", "Modular"]
    },
    mcqs: [
      {
        prompt: "What are the two main types of threads?",
        options: [
          "Simple Threads and Layered Threads",
          "User Threads and Kernel Threads",
          "AMP Threads and SMP Threads",
          "Shared Threads and Message Threads"
        ],
        correct: 1,
        explanationAr: "أنواع الخيوط هي User Threads و Kernel Threads."
      },
      {
        prompt: "Threads managed directly by the operating system core are paired with user threads as:",
        options: [
          "User Threads and Kernel Threads",
          "CLI Threads and GUI Threads",
          "RAM Threads and ROM Threads",
          "Ready Threads and Waiting Threads"
        ],
        correct: 0,
        explanationAr: "الإجابة النموذجية هي: 1. User Threads. 2. Kernel Threads."
      }
    ]
  },
  {
    id: 12,
    code: "Q12",
    chapterId: 4,
    question: "What are the multithreading models?",
    questionAr: "ما هي نماذج تعدد الخيوط (Multithreading Models)؟",
    answerType: "numbered",
    officialPoints: [
      "Many-to-One Model.",
      "One-to-One Model.",
      "Many-to-Many Model.",
      "Two-Level Model."
    ],
    theme: {
      accent: "#EA580C",
      accentStrong: "#C2410C",
      secondary: "#FB923C",
      tintLight: "#FFF7ED",
      tintDark: "#24140B",
      pattern: "split",
      badgeAr: "نماذج الربط الأربعة (Models)",
      schematicTitle: "User-to-Kernel Thread Mapping"
    },
    arabicSummary: "إزاي نربط الـ User Threads بالـ Kernel Threads؟ في 4 نماذج: كتير لواحد (Many-to-One)، واحد لواحد (One-to-One)، كتير لكتير (Many-to-Many)، والنموذج الهجين ثنائي المستوى (Two-Level Model).",
    mnemonic: {
      code: "M:1 · 1:1 · M:M · 2-Level",
      tip: "احفظها كأرقام علاقات: (Many-to-One) ← (One-to-One) ← (Many-to-Many) ← والرابع اللي الناس بتنساه دايماً: (Two-Level Model)!"
    },
    gradingPoints: [
      {
        official: "Many-to-One Model.",
        mustHave: [["many-to-one"], ["many to one"]],
        hint: "1. نموذج كثير إلى واحد (Many-to-One Model)"
      },
      {
        official: "One-to-One Model.",
        mustHave: [["one-to-one"], ["one to one"]],
        mustNotHave: ["many"],
        hint: "2. نموذج واحد إلى واحد (One-to-One Model)"
      },
      {
        official: "Many-to-Many Model.",
        mustHave: [["many-to-many"], ["many to many"]],
        mustNotHave: ["one"],
        hint: "3. نموذج كثير إلى كثير (Many-to-Many Model)"
      },
      {
        official: "Two-Level Model.",
        mustHave: [["two-level"], ["two", "level"]],
        hint: "4. النموذج ثنائي المستوى (Two-Level Model)"
      }
    ],
    cloze: {
      template: [
        "1. [0] Model.",
        "2. [1] Model.",
        "3. [2] Model.",
        "4. [3] Model."
      ],
      answers: ["Many-to-One", "One-to-One", "Many-to-Many", "Two-Level"],
      distractors: ["One-to-Many", "Three-Tier", "Round-Robin"]
    },
    mcqs: [
      {
        prompt: "What are the four multithreading models?",
        options: [
          "Many-to-One, One-to-One, Many-to-Many, and Two-Level Model",
          "One-to-Many, Single-Core, Dual-Core, and Multi-Core Model",
          "Simple, Layered, Microkernel, and Modular Model",
          "FCFS, SJF, Priority, and Round-Robin Model"
        ],
        correct: 0,
        explanationAr: "النماذج الأربعة هي: Many-to-One, One-to-One, Many-to-Many, Two-Level Model."
      },
      {
        prompt: "Which of the following is NOT a standard multithreading model in your study sheet?",
        options: [
          "Many-to-One Model",
          "One-to-Many Model",
          "Two-Level Model",
          "Many-to-Many Model"
        ],
        correct: 1,
        explanationAr: "انتبه للفخ الشائع في الامتحان! لا يوجد One-to-Many؛ الموجود هو Many-to-One و One-to-One و Many-to-Many و Two-Level."
      }
    ]
  },
  {
    id: 13,
    code: "Q13",
    chapterId: 4,
    question: "What is a thread?",
    questionAr: "ما هو الخيط (Thread)؟",
    answerType: "definition",
    officialPoints: [
      "A thread is a basic unit of CPU utilization."
    ],
    theme: {
      accent: "#CA8A04",
      accentStrong: "#A16207",
      secondary: "#FACC15",
      tintLight: "#FEFCE8",
      tintDark: "#211C0A",
      pattern: "pulse",
      badgeAr: "وحدة استغلال المعالج",
      schematicTitle: "Basic Unit of CPU Utilization"
    },
    arabicSummary: "تعريف كلاسيكي من 6 كلمات لازم يتقال بالنص في الشفوي: الـ Thread هو الوحدة الأساسية لاستغلال المعالج (a basic unit of CPU utilization).",
    mnemonic: {
      code: "Basic Unit → CPU Utilization",
      tip: "6 كلمات رنانة وموزونة: 'A thread is a basic unit of CPU utilization' — ولاحظ إن نفس الجملة هتستخدمها تاني في السؤال الجاي Q14!"
    },
    gradingPoints: [
      {
        official: "A thread is a basic unit of CPU utilization.",
        mustHave: [["basic", "unit", "cpu"], ["unit", "cpu", "utilization"]],
        preferExact: ["basic", "unit", "cpu", "utilization"],
        hint: "التعريف الرسمي: A thread is a basic unit of CPU utilization."
      }
    ],
    cloze: {
      template: ["A thread is a [0] [1] of [2] [3]."],
      answers: ["basic", "unit", "CPU", "utilization"],
      distractors: ["data", "structure", "shared", "memory"]
    },
    mcqs: [
      {
        prompt: "How is a thread defined?",
        options: [
          "A data structure that contains information about a process",
          "A basic unit of CPU utilization",
          "An interface to operating system services",
          "A synchronization tool used to control access to shared resources"
        ],
        correct: 1,
        explanationAr: "التعريف الدقيق: A thread is a basic unit of CPU utilization."
      },
      {
        prompt: "Complete the definition: 'A thread is a basic unit of ______.'",
        options: [
          "ROM storage",
          "deadlock prevention",
          "CPU utilization",
          "file manipulation"
        ],
        correct: 2,
        explanationAr: "التكملة الصحيحة هي CPU utilization."
      }
    ]
  },
  {
    id: 14,
    code: "Q14",
    chapterId: 4,
    question: "What is the difference between a process and a thread?",
    questionAr: "ما الفرق بين العملية (Process) والخيط (Thread)؟",
    answerType: "bullets",
    officialPoints: [
      "A process is an executing program.",
      "A thread is a basic unit of CPU utilization within a process."
    ],
    theme: {
      accent: "#B45309",
      accentStrong: "#92400E",
      secondary: "#F59E0B",
      tintLight: "#FFFBEB",
      tintDark: "#22170C",
      pattern: "dual-lane",
      badgeAr: "مقارنة Process vs Thread",
      schematicTitle: "Executing Program vs Inner Thread"
    },
    arabicSummary: "أسهل سؤالين بيسلموا بعض! الـ Process هو برنامج قيد التنفيذ (an executing program)، والـ Thread هو نفس تعريف السؤال اللي فات بالظبط بس بتزود في آخره كلمتين: (within a process) يعني جوه العملية!",
    mnemonic: {
      code: "Process = Executing Program | Thread = Q13 + 'within a process'",
      tip: "حفظت Q13؟ يبقى حفظت Q14 مجاناً! الـ Process كلمتين (executing program)، والـ Thread نفس تعريف Q13 + within a process."
    },
    gradingPoints: [
      {
        official: "A process is an executing program.",
        mustHave: [["process", "executing", "program"], ["process", "program", "execution"]],
        preferExact: ["process", "executing", "program"],
        hint: "تعريف العملية: A process is an executing program."
      },
      {
        official: "A thread is a basic unit of CPU utilization within a process.",
        mustHave: [["thread", "unit", "cpu", "within", "process"], ["thread", "cpu", "utilization", "process"]],
        preferExact: ["thread", "basic", "unit", "cpu", "utilization", "within", "process"],
        hint: "تعريف الخيط مقارنة بالعملية: A thread is a basic unit of CPU utilization within a process."
      }
    ],
    cloze: {
      template: [
        "• A process is an [0] [1].",
        "• A thread is a [2] of [3] [4] a process."
      ],
      answers: ["executing", "program", "basic unit", "CPU utilization", "within"],
      distractors: ["volatile", "interface", "outside"]
    },
    mcqs: [
      {
        prompt: "What is the difference between a process and a thread?",
        options: [
          "A process is volatile; a thread is non-volatile.",
          "A process is an executing program; a thread is a basic unit of CPU utilization within a process.",
          "A process runs only in kernel mode; a thread runs only in user mode.",
          "A process is a synchronization tool; a thread is a data structure."
        ],
        correct: 1,
        explanationAr: "الفرق الرسمي: A process is an executing program، بينما A thread is a basic unit of CPU utilization within a process."
      },
      {
        prompt: "In Operating Systems, 'an executing program' is the exact definition of:",
        options: [
          "A thread",
          "A semaphore",
          "A process",
          "A system call"
        ],
        correct: 2,
        explanationAr: "البرنامج قيد التنفيذ (executing program) هو الـ Process."
      }
    ]
  },
  {
    id: 15,
    code: "Q15",
    chapterId: 5,
    question: "What are the three requirements of the critical-section problem?",
    questionAr: "ما هي الشروط الثلاثة لحل مشكلة المقطع الحرج (Critical-Section Problem)؟",
    answerType: "numbered",
    officialPoints: [
      "Mutual Exclusion.",
      "Progress.",
      "Bounded Waiting."
    ],
    theme: {
      accent: "#E11D48",
      accentStrong: "#BE123C",
      secondary: "#FB7185",
      tintLight: "#FFF1F2",
      tintDark: "#260F17",
      pattern: "vault",
      badgeAr: "أقفال المقطع الحرج (3 شروط)",
      schematicTitle: "3 Locks of Critical Section"
    },
    arabicSummary: "عشان نضمن إن محدش يبوظ البيانات المشتركة في الـ Critical Section، أي حل لازم يحقق 3 شروط: استبعاد متبادل يعني عملية واحدة بس جوه (Mutual Exclusion)، التقدم يعني لو فاضية منأجلش اختيار اللي يدخل بدون سبب (Progress)، وانتظار محدود يعني محدش يستنى للأبد (Bounded Waiting).",
    mnemonic: {
      code: "M · P · B",
      tip: "تخيل غرفة عمليات عليها 3 قوانين: (M)utual Exclusion واحد بس يدخل، (P)rogress لو فاضية حد يدخل فوراً، (B)ounded Waiting محدش يفضل في الطابور للأبد."
    },
    gradingPoints: [
      {
        official: "Mutual Exclusion.",
        mustHave: [["mutual", "exclusion"]],
        hint: "1. الاستبعاد المتبادل (Mutual Exclusion)"
      },
      {
        official: "Progress.",
        mustHave: [["progress"]],
        hint: "2. التقدم (Progress)"
      },
      {
        official: "Bounded Waiting.",
        mustHave: [["bounded", "waiting"]],
        hint: "3. الانتظار المحدود (Bounded Waiting)"
      }
    ],
    cloze: {
      template: ["1. [0] Exclusion.", "2. [1].", "3. [2] Waiting."],
      answers: ["Mutual", "Progress", "Bounded"],
      distractors: ["Preemptive", "Throughput", "Shared"]
    },
    mcqs: [
      {
        prompt: "What are the three requirements that a solution to the critical-section problem must satisfy?",
        options: [
          "Prevention, Avoidance, and Detection",
          "Mutual Exclusion, Progress, and Bounded Waiting",
          "Turnaround Time, Waiting Time, and Response Time",
          "New, Ready, and Running"
        ],
        correct: 1,
        explanationAr: "الشروط الثلاثة هي: Mutual Exclusion, Progress, Bounded Waiting."
      },
      {
        prompt: "Which requirement of the critical-section problem ensures there is a limit on how many times other processes can enter before a requesting process is granted access?",
        options: [
          "Bounded Waiting",
          "Ignore the Problem",
          "Asymmetric Multiprocessing",
          "File Manipulation"
        ],
        correct: 0,
        explanationAr: "شرط Bounded Waiting يضمن وجود حد للانتظار حتى لا تحدث مجاعة (Starvation)."
      }
    ]
  },
  {
    id: 16,
    code: "Q16",
    chapterId: 5,
    question: "What are the methods for handling deadlocks?",
    questionAr: "ما هي طرق التعامل مع الاختناق (Deadlocks)؟",
    answerType: "numbered",
    officialPoints: [
      "Deadlock Prevention.",
      "Deadlock Avoidance.",
      "Deadlock Detection and Recovery.",
      "Ignore the Problem."
    ],
    theme: {
      accent: "#DC2626",
      accentStrong: "#B91C1C",
      secondary: "#F87171",
      tintLight: "#FEF2F2",
      tintDark: "#261111",
      pattern: "deadlock",
      badgeAr: "استراتيجيات فك الاختناق (4 طرق)",
      schematicTitle: "4 Deadlock Handling Strategies"
    },
    arabicSummary: "لو العمليات قفلت على بعض (Deadlock) بنتصرف بواحدة من 4 طرق: نمنع حدوثه أصلاً بكسر أحد شروطه (Prevention)، نتفاداه بحسابات مسبقة زي Banker's Algorithm (Avoidance)، نسيبه يحصل وبعدين نكتشفه ونعالجه (Detection and Recovery)، أو نتجاهل المشكلة تماماً زي ما Windows و Linux بيعملوا غالباً (Ignore the Problem)!",
    mnemonic: {
      code: "P · A · D&R · Ignore",
      tip: "مرتبة زمنياً! قبل المشكلة: (Prevention ثم Avoidance) ← بعد وقوعها: (Detection and Recovery) ← الحل الرابع الطريف: (Ignore the Problem)."
    },
    gradingPoints: [
      {
        official: "Deadlock Prevention.",
        mustHave: [["prevention"]],
        preferExact: ["deadlock", "prevention"],
        hint: "1. الوقاية/المنع (Deadlock Prevention)"
      },
      {
        official: "Deadlock Avoidance.",
        mustHave: [["avoidance"]],
        preferExact: ["deadlock", "avoidance"],
        hint: "2. التجنب (Deadlock Avoidance)"
      },
      {
        official: "Deadlock Detection and Recovery.",
        mustHave: [["detection", "recovery"]],
        preferExact: ["deadlock", "detection", "recovery"],
        hint: "3. الاكتشاف والاستعادة — لا تنس كلمة Recovery! (Deadlock Detection and Recovery)"
      },
      {
        official: "Ignore the Problem.",
        mustHave: [["ignore"]],
        preferExact: ["ignore", "problem"],
        hint: "4. تجاهل المشكلة (Ignore the Problem)"
      }
    ],
    cloze: {
      template: [
        "1. Deadlock [0].",
        "2. Deadlock [1].",
        "3. Deadlock [2] and [3].",
        "4. [4] the Problem."
      ],
      answers: ["Prevention", "Avoidance", "Detection", "Recovery", "Ignore"],
      distractors: ["Protection", "Preemption", "Mutual"]
    },
    mcqs: [
      {
        prompt: "What are the four methods for handling deadlocks?",
        options: [
          "Deadlock Prevention, Deadlock Avoidance, Deadlock Detection and Recovery, Ignore the Problem",
          "Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait",
          "Simple, Layered, Microkernel, Modular",
          "Terminate, Preempt, Rollback, Reboot"
        ],
        correct: 0,
        explanationAr: "انتبه: طرق التعامل مع الـ Deadlock هي الأربعة: Prevention, Avoidance, Detection and Recovery, Ignore the Problem."
      },
      {
        prompt: "Which valid method for handling deadlocks is used by most general-purpose operating systems when deadlocks are rare?",
        options: [
          "Symmetric Multiprocessing",
          "Ignore the Problem",
          "Bounded Waiting",
          "Message Passing"
        ],
        correct: 1,
        explanationAr: "الطريقة الرابعة الرسمية في المذكرة هي: Ignore the Problem."
      }
    ]
  },
  {
    id: 17,
    code: "Q17",
    chapterId: 5,
    question: "What is a semaphore?",
    questionAr: "ما هو السيمافور (Semaphore)؟",
    answerType: "definition",
    officialPoints: [
      "A semaphore is a synchronization tool used to control access to shared resources."
    ],
    theme: {
      accent: "#DB2777",
      accentStrong: "#BE185D",
      secondary: "#F472B6",
      tintLight: "#FDF2F8",
      tintDark: "#26101D",
      pattern: "signal",
      badgeAr: "أداة التزامن (Semaphore)",
      schematicTitle: "Semaphore Resource Access Gate"
    },
    arabicSummary: "الـ Semaphore عامل زي إشارة المرور على جسر ضيق: هو أداة تزامن (synchronization tool) بتستخدم للتحكم في الوصول (control access) إلى الموارد المشتركة (shared resources).",
    mnemonic: {
      code: "Synchronization Tool → Control Access → Shared Resources",
      tip: "قسم التعريف لـ 3 محطات سهلة: (1) synchronization tool ← (2) used to control access ← (3) to shared resources."
    },
    gradingPoints: [
      {
        official: "A semaphore is a synchronization tool used to control access to shared resources.",
        mustHave: [["synchronization", "shared", "resources"], ["synchronization", "control", "access"]],
        preferExact: ["synchronization", "tool", "control", "access", "shared", "resources"],
        hint: "التعريف الرسمي: A semaphore is a synchronization tool used to control access to shared resources."
      }
    ],
    cloze: {
      template: ["A semaphore is a [0] used to [1] to [2]."],
      answers: ["synchronization tool", "control access", "shared resources"],
      distractors: ["data structure", "ready queue", "executing program"]
    },
    mcqs: [
      {
        prompt: "What is a semaphore?",
        options: [
          "A data structure that contains information about a process",
          "A basic unit of CPU utilization",
          "A synchronization tool used to control access to shared resources",
          "An interface to operating system services"
        ],
        correct: 2,
        explanationAr: "تعريف السيمافور: A semaphore is a synchronization tool used to control access to shared resources."
      },
      {
        prompt: "What is the primary purpose of a semaphore as a synchronization tool?",
        options: [
          "To convert ROM into volatile memory",
          "To control access to shared resources",
          "To provide a Graphical User Interface",
          "To select a process from the ready queue"
        ],
        correct: 1,
        explanationAr: "يُستخدم السيمافور لـ control access to shared resources."
      }
    ]
  },
  {
    id: 18,
    code: "Q18",
    chapterId: 6,
    question: "What are the types of CPU scheduling?",
    questionAr: "ما هي أنواع جدولة المعالج (CPU Scheduling Types)؟",
    answerType: "numbered",
    officialPoints: [
      "Preemptive Scheduling.",
      "Nonpreemptive Scheduling."
    ],
    theme: {
      accent: "#059669",
      accentStrong: "#047857",
      secondary: "#34D399",
      tintLight: "#ECFDF5",
      tintDark: "#0B2118",
      pattern: "switch",
      badgeAr: "أنواع الجدولة (مقاطعة / بدون)",
      schematicTitle: "Preemptive vs Nonpreemptive"
    },
    arabicSummary: "جدولة المعالج نوعين بس: إما النظام يقدر يقاطع العملية ويسحب منها الـ CPU لو جت عملية أهم أو وقتها خلص (Preemptive Scheduling)، أو لو العملية مسكت الـ CPU محدش يقدر يسحبه منها لحد ما تخلص أو تقف بنفسها للـ I/O (Nonpreemptive Scheduling).",
    mnemonic: {
      code: "Preemptive  vs  Nonpreemptive",
      tip: "نفس الكلمة بالظبط والثانية أولها Non! (Preemptive = قابلة للمقاطعة، Nonpreemptive = غير قابلة للمقاطعة)."
    },
    gradingPoints: [
      {
        official: "Preemptive Scheduling.",
        mustHave: [["preemptive"]],
        mustNotHave: ["nonpreemptive", "non-preemptive", "non preemptive"],
        hint: "1. الجدولة القابلة للمقاطعة (Preemptive Scheduling)"
      },
      {
        official: "Nonpreemptive Scheduling.",
        mustHave: [["nonpreemptive"], ["non-preemptive"], ["non", "preemptive"]],
        hint: "2. الجدولة غير القابلة للمقاطعة (Nonpreemptive Scheduling)"
      }
    ],
    cloze: {
      template: ["1. [0] Scheduling.", "2. [1] Scheduling."],
      answers: ["Preemptive", "Nonpreemptive"],
      distractors: ["Symmetric", "Asymmetric", "Modular"]
    },
    mcqs: [
      {
        prompt: "What are the two general types of CPU scheduling?",
        options: [
          "Preemptive Scheduling and Nonpreemptive Scheduling",
          "Shared Scheduling and Message Scheduling",
          "User Scheduling and Kernel Scheduling",
          "Volatile Scheduling and Non-volatile Scheduling"
        ],
        correct: 0,
        explanationAr: "نوعا جدولة المعالج هما: Preemptive Scheduling و Nonpreemptive Scheduling."
      },
      {
        prompt: "In CPU scheduling classification, Nonpreemptive Scheduling is paired with:",
        options: [
          "Layered Scheduling",
          "Preemptive Scheduling",
          "Bounded Scheduling",
          "Asymmetric Scheduling"
        ],
        correct: 1,
        explanationAr: "النوعان هما Preemptive Scheduling و Nonpreemptive Scheduling."
      }
    ]
  },
  {
    id: 19,
    code: "Q19",
    chapterId: 6,
    question: "What are the main CPU scheduling algorithms?",
    questionAr: "ما هي خوارزميات جدولة المعالج الرئيسية؟",
    answerType: "numbered",
    officialPoints: [
      "First-Come, First-Served (FCFS).",
      "Shortest-Job-First (SJF).",
      "Priority Scheduling.",
      "Round-Robin (RR).",
      "Multilevel Queue Scheduling.",
      "Multilevel Feedback Queue Scheduling."
    ],
    theme: {
      accent: "#16A34A",
      accentStrong: "#15803D",
      secondary: "#4ADE80",
      tintLight: "#F0FDF4",
      tintDark: "#0D2114",
      pattern: "gantt",
      badgeAr: "خوارزميات الجدولة الستة",
      schematicTitle: "6 CPU Scheduling Algorithms"
    },
    arabicSummary: "تاني سؤال فيه 6 نقاط في المنهج! الخوارزميات الستة: اللي ييجي الأول (FCFS)، الأقصر أولاً (SJF)، حسب الأولوية (Priority)، بالتناوب الزمني الدائري (Round-Robin)، طوابير متعددة المستويات (Multilevel Queue)، وطوابير متعددة المستويات مع انتقال العمليات بينها (Multilevel Feedback Queue).",
    mnemonic: {
      code: "FCFS · SJF · Priority · RR · MLQ · MLFQ",
      tip: "قسمهم 4 أساسيين + 2 إخوات في الآخر! الـ 4 الأساسيين: (FCFS → SJF → Priority → Round-Robin)، والاتنين الإخوات: (Multilevel Queue ثم نفس الاسم بزيادة كلمة Feedback!)."
    },
    gradingPoints: [
      {
        official: "First-Come, First-Served (FCFS).",
        mustHave: [["first", "come", "served"], ["fcfs"]],
        preferExact: ["first", "come", "served"],
        hint: "1. القادم أولاً يُخدم أولاً: First-Come, First-Served (FCFS)"
      },
      {
        official: "Shortest-Job-First (SJF).",
        mustHave: [["shortest", "job", "first"], ["sjf"]],
        preferExact: ["shortest", "job", "first"],
        hint: "2. الأقصر أولاً: Shortest-Job-First (SJF)"
      },
      {
        official: "Priority Scheduling.",
        mustHave: [["priority"]],
        preferExact: ["priority", "scheduling"],
        hint: "3. جدولة الأولوية: Priority Scheduling"
      },
      {
        official: "Round-Robin (RR).",
        mustHave: [["round", "robin"], ["round-robin"], ["rr"]],
        preferExact: ["round", "robin"],
        hint: "4. التناوب الدائري: Round-Robin (RR)"
      },
      {
        official: "Multilevel Queue Scheduling.",
        mustHave: [["multilevel", "queue"]],
        mustNotHave: ["feedback"],
        hint: "5. الطوابير متعددة المستويات (بدون Feedback): Multilevel Queue Scheduling"
      },
      {
        official: "Multilevel Feedback Queue Scheduling.",
        mustHave: [["multilevel", "feedback", "queue"]],
        hint: "6. الطوابير متعددة المستويات ذات التغذية الراجعة: Multilevel Feedback Queue Scheduling"
      }
    ],
    cloze: {
      template: [
        "1. [0] (FCFS).",
        "2. [1] (SJF).",
        "3. [2] Scheduling.",
        "4. [3] (RR).",
        "5. [4] Queue Scheduling.",
        "6. Multilevel [5] Queue Scheduling."
      ],
      answers: [
        "First-Come, First-Served",
        "Shortest-Job-First",
        "Priority",
        "Round-Robin",
        "Multilevel",
        "Feedback"
      ],
      distractors: ["Bounded", "Microkernel", "Throughput"]
    },
    mcqs: [
      {
        prompt: "Which list contains ALL six main CPU scheduling algorithms?",
        options: [
          "FCFS, SJF, Priority, Round-Robin, Multilevel Queue, Multilevel Feedback Queue",
          "CPU Utilization, Throughput, Turnaround, Waiting, Response, Quantum",
          "Process Control, File, Device, Info Maintenance, Communications, Protection",
          "Many-to-One, One-to-One, Many-to-Many, Two-Level, AMP, SMP"
        ],
        correct: 0,
        explanationAr: "الخوارزميات الستة هي: FCFS, SJF, Priority, Round-Robin (RR), Multilevel Queue, Multilevel Feedback Queue."
      },
      {
        prompt: "Which pair correctly completes the last two CPU scheduling algorithms after FCFS, SJF, Priority, and Round-Robin?",
        options: [
          "Shared Memory and Message Passing",
          "Multilevel Queue Scheduling and Multilevel Feedback Queue Scheduling",
          "Preemptive Scheduling and Nonpreemptive Scheduling",
          "Deadlock Prevention and Deadlock Avoidance"
        ],
        correct: 1,
        explanationAr: "الخوارزميتان الخامسة والسادسة هما Multilevel Queue Scheduling و Multilevel Feedback Queue Scheduling."
      }
    ]
  },
  {
    id: 20,
    code: "Q20",
    chapterId: 6,
    question: "What is CPU scheduling?",
    questionAr: "ما هي جدولة المعالج (CPU Scheduling)؟",
    answerType: "definition",
    officialPoints: [
      "CPU scheduling is the process of selecting a process from the ready queue to execute."
    ],
    theme: {
      accent: "#10B981",
      accentStrong: "#059669",
      secondary: "#6EE7B7",
      tintLight: "#ECFDF5",
      tintDark: "#0A2018",
      pattern: "queue",
      badgeAr: "تعريف جدولة المعالج",
      schematicTitle: "Ready Queue → CPU Dispatcher"
    },
    arabicSummary: "تعريف منطقي جداً: جدولة المعالج هي عملية اختيار عملية (selecting a process) من طابور الجاهزية (from the ready queue) عشان تتنفذ على المعالج (to execute).",
    mnemonic: {
      code: "Selecting a Process → from Ready Queue → to Execute",
      tip: "3 خطوات في جملة واحدة: تختار مين؟ (selecting a process) ← منين؟ (from the ready queue) ← ليه؟ (to execute)!"
    },
    gradingPoints: [
      {
        official: "CPU scheduling is the process of selecting a process from the ready queue to execute.",
        mustHave: [["selecting", "ready", "queue"], ["select", "process", "ready", "queue"]],
        preferExact: ["selecting", "process", "ready", "queue", "execute"],
        hint: "التعريف الرسمي: CPU scheduling is the process of selecting a process from the ready queue to execute."
      }
    ],
    cloze: {
      template: ["CPU scheduling is the process of [0] a process from the [1] to [2]."],
      answers: ["selecting", "ready queue", "execute"],
      distractors: ["terminating", "shared memory", "ignore"]
    },
    mcqs: [
      {
        prompt: "What is CPU scheduling?",
        options: [
          "A synchronization tool used to control access to shared resources",
          "The process of selecting a process from the ready queue to execute",
          "A data structure that contains information about a process",
          "An interface to operating system services"
        ],
        correct: 1,
        explanationAr: "التعريف الدقيق: CPU scheduling is the process of selecting a process from the ready queue to execute."
      },
      {
        prompt: "From which queue does CPU scheduling select a process to execute?",
        options: [
          "The deadlock queue",
          "The ROM queue",
          "The ready queue",
          "The semaphore queue"
        ],
        correct: 2,
        explanationAr: "يتم اختيار العملية من طابور الجاهزية (the ready queue) لتنفيذها."
      }
    ]
  },
  {
    id: 21,
    code: "Q21",
    chapterId: 6,
    question: "What are the CPU scheduling criteria?",
    questionAr: "ما هي معايير تقييم جدولة المعالج (CPU Scheduling Criteria)؟",
    answerType: "numbered",
    officialPoints: [
      "CPU Utilization.",
      "Throughput.",
      "Turnaround Time.",
      "Waiting Time.",
      "Response Time."
    ],
    theme: {
      accent: "#0D9488",
      accentStrong: "#0F766E",
      secondary: "#10B981",
      tintLight: "#F0FDFA",
      tintDark: "#0A1F1B",
      pattern: "radar",
      badgeAr: "معايير كفاءة الجدولة (5 معايير)",
      schematicTitle: "5 Performance Metrics Radar"
    },
    arabicSummary: "إزاي نحكم إن خوارزمية الجدولة ممتازة؟ بـ 5 معايير: عايزين نزود استغلال المعالج (CPU Utilization) والإنتاجية/عدد العمليات المنجزة (Throughput)، وعايزين نقلل 3 أزمنة: الزمن الكلي للعملية (Turnaround Time)، وقت الانتظار في الطابور (Waiting Time)، وسرعة أول استجابة (Response Time).",
    mnemonic: {
      code: "2 Maximize (CPU Util, Throughput) + 3 Times (T · W · R)",
      tip: "تقسيمة مستحيل تنساها: اتنين عايزين نكبرهم (CPU Utilization + Throughput) + تلاتة أزمنة آخرهم كلمة Time عايزين نقللهم: (Turnaround Time, Waiting Time, Response Time)!"
    },
    gradingPoints: [
      {
        official: "CPU Utilization.",
        mustHave: [["cpu", "utilization"]],
        hint: "1. نسبة استغلال المعالج (CPU Utilization)"
      },
      {
        official: "Throughput.",
        mustHave: [["throughput"]],
        hint: "2. الإنتاجية / معدل إنجاز العمليات (Throughput)"
      },
      {
        official: "Turnaround Time.",
        mustHave: [["turnaround"]],
        preferExact: ["turnaround", "time"],
        hint: "3. الزمن الكلي لدورة العملية (Turnaround Time)"
      },
      {
        official: "Waiting Time.",
        mustHave: [["waiting", "time"], ["waiting"]],
        preferExact: ["waiting", "time"],
        hint: "4. زمن الانتظار في طابور الجاهزية (Waiting Time)"
      },
      {
        official: "Response Time.",
        mustHave: [["response"]],
        preferExact: ["response", "time"],
        hint: "5. زمن الاستجابة الأولية (Response Time)"
      }
    ],
    cloze: {
      template: [
        "1. [0] Utilization.",
        "2. [1].",
        "3. [2] Time.",
        "4. [3] Time.",
        "5. [4] Time."
      ],
      answers: ["CPU", "Throughput", "Turnaround", "Waiting", "Response"],
      distractors: ["Bounded", "Preemptive", "Execution-Lock"]
    },
    mcqs: [
      {
        prompt: "What are the five CPU scheduling criteria?",
        options: [
          "CPU Utilization, Throughput, Turnaround Time, Waiting Time, Response Time",
          "New, Ready, Running, Waiting, Terminated",
          "FCFS, SJF, Priority, Round-Robin, Multilevel Queue",
          "Hardware, OS, Applications, Users, Network"
        ],
        correct: 0,
        explanationAr: "المعايير الخمسة هي: CPU Utilization, Throughput, Turnaround Time, Waiting Time, Response Time."
      },
      {
        prompt: "Which of the following is a CPU scheduling criterion rather than a CPU scheduling algorithm?",
        options: [
          "Round-Robin (RR)",
          "Shortest-Job-First (SJF)",
          "Throughput",
          "First-Come, First-Served (FCFS)"
        ],
        correct: 2,
        explanationAr: "الـ Throughput هو معيار قياس أداء (Criterion)، بينما الباقي خوارزميات جدولة (Algorithms)."
      }
    ]
  }
];
