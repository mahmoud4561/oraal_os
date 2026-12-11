(function () {
  var STORAGE_KEY = "os_oral_mastery_v1";
  var chapters = window.OS_CHAPTERS || [];
  var questions = window.OS_QUESTIONS || [];

  var defaultPersisted = {
    colorScheme: "dark",
    currentId: 1,
    mastery: {}, // qId -> "mastered" | "learning"
    streak: 0
  };

  function loadPersisted() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return Object.assign({}, defaultPersisted, { mastery: {} });
      var parsed = JSON.parse(raw);
      return {
        colorScheme: parsed.colorScheme === "light" ? "light" : "dark",
        currentId: Number(parsed.currentId) || 1,
        mastery: parsed.mastery && typeof parsed.mastery === "object" ? parsed.mastery : {},
        streak: Number(parsed.streak) || 0
      };
    } catch (e) {
      return Object.assign({}, defaultPersisted, { mastery: {} });
    }
  }

  var persisted = loadPersisted();

  var state = {
    currentId: persisted.currentId,
    mode: "study", // "study" | "cloze" | "mcq" | "essay"
    navFilter: "all", // "all" | "unmastered" | "mastered"
    diagramManualReveal: null, // null = automatic per mode, boolean = overridden
    diagramMatchedMap: null,

    // Mode 1: Study
    studyAllMasked: false,
    studyMaskedPoints: {},

    // Mode 2: Cloze
    clozeSlots: [],
    clozeActiveSlot: 0,
    clozeBank: [],
    clozeChecked: false,

    // Mode 3: MCQ
    mcqVariantIdx: 0,
    mcqSelected: null,

    // Mode 4: Essay
    essayStyle: "slots", // "slots" | "free"
    essaySlotValues: [],
    essayFreeValue: "",
    essayGradeResult: null,
    isRecordingVoice: false,

    // Full Mixed Exam Session
    examSession: null
  };

  function savePersisted() {
    try {
      persisted.currentId = state.currentId;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch (e) {}
  }

  function getQuestion(id) {
    for (var i = 0; i < questions.length; i++) {
      if (questions[i].id === id) return questions[i];
    }
    return questions[0];
  }

  function getChapter(chId) {
    for (var i = 0; i < chapters.length; i++) {
      if (chapters[i].id === chId) return chapters[i];
    }
    return chapters[0];
  }

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Speech Synthesis (Oral Exam Pronunciation)
  function speakEnglish(text) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    var utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = 0.93;
    window.speechSynthesis.speak(utter);
  }

  // Apply Dynamic Per-Question Theme & Color Scheme
  function applyQuestionTheme(q) {
    var root = document.documentElement;
    var isLight = persisted.colorScheme === "light";
    root.setAttribute("data-color-scheme", persisted.colorScheme);

    var iconEl = document.getElementById("colorSchemeIcon");
    if (iconEl) iconEl.textContent = isLight ? "🌙" : "☀️";

    root.style.setProperty("--q-accent", q.theme.accent);
    root.style.setProperty("--q-accent-strong", q.theme.accentStrong);
    root.style.setProperty("--q-secondary", q.theme.secondary);
    root.style.setProperty("--q-tint", isLight ? q.theme.tintLight : q.theme.tintDark);

    var backdrop = document.getElementById("ambientBackdrop");
    if (backdrop) backdrop.setAttribute("data-pattern", q.theme.pattern);

    var emblem = document.getElementById("brandEmblem");
    if (emblem) emblem.textContent = q.code;
  }

  // Initialize Per-Question Mode State
  function prepareQuestionState(q) {
    state.diagramManualReveal = null;
    state.diagramMatchedMap = null;
    state.studyMaskedPoints = {};
    if (state.studyAllMasked) {
      q.officialPoints.forEach(function (_, idx) {
        state.studyMaskedPoints[idx] = true;
      });
    }

    // Prepare Cloze
    state.clozeSlots = q.cloze.answers.map(function () {
      return null;
    });
    state.clozeActiveSlot = 0;
    var rawChips = q.cloze.answers.concat(q.cloze.distractors || []).map(function (word, idx) {
      return { id: "chip_" + idx, word: word };
    });
    state.clozeBank = shuffleArray(rawChips);
    state.clozeChecked = false;

    // Prepare MCQ
    if (!state.examSession) {
      state.mcqVariantIdx = 0;
    }
    state.mcqSelected = null;

    // Prepare Essay
    state.essaySlotValues = q.officialPoints.map(function () {
      return "";
    });
    state.essayFreeValue = "";
    state.essayGradeResult = null;
  }

  // Determine whether schematic labels should be revealed right now
  function shouldRevealDiagram() {
    if (state.diagramManualReveal !== null) {
      return state.diagramManualReveal;
    }
    if (state.mode === "study") {
      return !state.studyAllMasked;
    }
    if (state.mode === "cloze") {
      return state.clozeChecked;
    }
    if (state.mode === "mcq") {
      return state.mcqSelected !== null;
    }
    if (state.mode === "essay") {
      return state.essayGradeResult !== null;
    }
    return true;
  }

  // Smart Point-by-Point Grader for Essay Mode
  function normalizeTokens(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[^a-z0-9\-\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function doesTextMatchRule(normText, rule) {
    if (!normText) return false;
    if (rule.mustNotHave) {
      for (var n = 0; n < rule.mustNotHave.length; n++) {
        if (normText.indexOf(rule.mustNotHave[n].toLowerCase()) !== -1) {
          return false;
        }
      }
    }
    var padded = " " + normText.replace(/-/g, " ") + " ";
    var rawWithHyphens = " " + normText + " ";

    for (var g = 0; g < rule.mustHave.length; g++) {
      var group = rule.mustHave[g];
      var allFound = true;
      for (var k = 0; k < group.length; k++) {
        var kw = group[k].toLowerCase();
        var kwNoHyphen = kw.replace(/-/g, " ");
        var found =
          rawWithHyphens.indexOf(" " + kw + " ") !== -1 ||
          padded.indexOf(" " + kwNoHyphen + " ") !== -1 ||
          (kw.length >= 5 && normText.indexOf(kw.slice(0, kw.length - 1)) !== -1);
        if (!found) {
          allFound = false;
          break;
        }
      }
      if (allFound) return true;
    }
    return false;
  }

  function gradeEssaySubmission(q) {
    var rules = q.gradingPoints;
    var segments = [];

    if (state.essayStyle === "slots") {
      segments = state.essaySlotValues.map(normalizeTokens).filter(Boolean);
    } else {
      var lines = state.essayFreeValue
        .split(/[\n;•]+/)
        .map(normalizeTokens)
        .filter(Boolean);
      segments = lines.length ? lines : [normalizeTokens(state.essayFreeValue)];
    }

    var matchedMap = {};
    var usedSegments = {};
    var hitsCount = 0;

    // First pass: segment-by-segment matching (supports unordered answers cleanly!)
    rules.forEach(function (rule, rIdx) {
      var hit = false;
      for (var s = 0; s < segments.length; s++) {
        if (rules.length > 1 && segments.length >= rules.length && usedSegments[s]) continue;
        if (doesTextMatchRule(segments[s], rule)) {
          hit = true;
          usedSegments[s] = true;
          break;
        }
      }
      // Fallback: check combined free text if user wrote everything in one paragraph without newlines (only for rules without negative guards)
      if (!hit && state.essayStyle === "free" && !rule.mustNotHave) {
        var combined = normalizeTokens(state.essayFreeValue);
        if (doesTextMatchRule(combined, rule)) {
          hit = true;
        }
      }
      matchedMap[rIdx] = hit;
      if (hit) hitsCount++;
    });

    var total = rules.length;
    var percent = Math.round((hitsCount / total) * 100);

    return {
      hitsCount: hitsCount,
      total: total,
      percent: percent,
      matchedMap: matchedMap
    };
  }

  function updateMasteryOnOutcome(qId, isSuccess, promoteToMastered) {
    if (isSuccess) {
      persisted.streak = (persisted.streak || 0) + 1;
      if (promoteToMastered) {
        persisted.mastery[qId] = "mastered";
      } else if (!persisted.mastery[qId]) {
        persisted.mastery[qId] = "learning";
      }
    } else {
      persisted.streak = 0;
      if (persisted.mastery[qId] !== "mastered") {
        persisted.mastery[qId] = "learning";
      }
    }
    savePersisted();
  }

  // Render Top Stats & Sidebar Navigator
  function renderStatsAndSidebar() {
    var masteredTotal = 0;
    questions.forEach(function (q) {
      if (persisted.mastery[q.id] === "mastered") masteredTotal++;
    });
    var pct = Math.round((masteredTotal / questions.length) * 100);

    document.getElementById("masteredCount").textContent = masteredTotal + " / " + questions.length;
    document.getElementById("streakCount").textContent = String(persisted.streak || 0);
    document.getElementById("masteryPercent").textContent = pct + "%";
    document.getElementById("masteryFill").style.width = pct + "%";
    document.getElementById("masteryProgressBar").setAttribute("aria-valuenow", String(pct));

    // Filter tabs active class
    document.querySelectorAll(".filter-pill").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-filter") === state.navFilter);
    });

    var listEl = document.getElementById("chaptersList");
    var html = "";

    chapters.forEach(function (ch) {
      var chQuestions = questions.filter(function (q) {
        if (q.chapterId !== ch.id) return false;
        var st = persisted.mastery[q.id];
        if (state.navFilter === "mastered") return st === "mastered";
        if (state.navFilter === "unmastered") return st !== "mastered";
        return true;
      });

      if (!chQuestions.length) return;

      html +=
        '<div class="chapter-group">' +
        '<div class="chapter-group-title">' +
        "<span>" + escapeHtml(ch.code + " · " + ch.titleAr) + "</span>" +
        "<span>" + chQuestions.length + "</span>" +
        "</div>" +
        '<div class="chapter-q-pills">';

      chQuestions.forEach(function (q) {
        var isCurrent = q.id === state.currentId;
        var st = persisted.mastery[q.id];
        var dotCls = st === "mastered" ? "is-mastered" : st === "learning" ? "is-learning" : "";
        var shortTitle = q.question.replace(/^What (are|is) (the )?/i, "");
        shortTitle = shortTitle.charAt(0).toUpperCase() + shortTitle.slice(1);

        html +=
          '<button type="button" class="q-nav-item' + (isCurrent ? " is-current" : "") + '" data-qid="' + q.id + '">' +
          '<span class="q-status-dot ' + dotCls + '"></span>' +
          '<span class="q-nav-label">' + escapeHtml(shortTitle) + "</span>" +
          '<span class="q-nav-code">' + q.code + "</span>" +
          "</button>";
      });

      html += "</div></div>";
    });

    if (!html) {
      html =
        '<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:0.85rem;">' +
        (state.navFilter === "mastered"
          ? "لم تحدد أسئلة كمتقنة بعد — ابدأ بحل المقالي أو اضغط (تثبيت الإتقان)!"
          : "عاش جداً! أتقنت كل الـ 21 سؤالاً 🎉") +
        "</div>";
    }

    listEl.innerHTML = html;

    listEl.querySelectorAll(".q-nav-item").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = Number(btn.getAttribute("data-qid"));
        if (state.examSession) return; // Lock random jumping mid-exam
        selectQuestion(targetId);
      });
    });
  }

  // Render Mode 1: Smart Study
  function renderStudyMode(q, container) {
    var allMasked = state.studyAllMasked;
    var pointsHtml = q.officialPoints
      .map(function (pt, idx) {
        var isMasked = !!state.studyMaskedPoints[idx];
        var marker = q.answerType === "numbered" ? idx + 1 : q.answerType === "bullets" ? "•" : "✓";
        return (
          '<div class="answer-point-row' + (isMasked ? " is-masked" : "") + '" data-pt-idx="' + idx + '" title="اضغط لإخفاء أو إظهار النقطة للتسميع">' +
          '<div class="point-left">' +
          '<span class="point-index">' + marker + "</span>" +
          '<span class="point-text">' + escapeHtml(pt) + "</span>" +
          "</div>" +
          '<span class="point-hint-chip">' + (isMasked ? "اضغط للإظهار" : "🔊 / إخفاء") + "</span>" +
          "</div>"
        );
      })
      .join("");

    container.innerHTML =
      '<div class="study-toolbar">' +
      '<span class="study-toolbar-title">📄 الإجابة النموذجية الرسمية (اضغط على أي سطر لإخفائه وتسميعه لنفسك)</span>' +
      '<div class="study-actions">' +
      '<button type="button" class="mini-action-btn" id="speakAnswerBtn">🔊 نطق الإجابة كاملة</button>' +
      '<button type="button" class="mini-action-btn" id="toggleMaskAllPtsBtn">' +
      (allMasked ? "👁️ إظهار كل النقاط" : "🙈 إخفاء الكل للتسميع الشفوي") +
      "</button>" +
      "</div>" +
      "</div>" +
      '<div class="official-answer-box">' + pointsHtml + "</div>" +
      '<div class="arabic-explain-card">' +
      "<h4>💡 الفهم السريع بالعربي (عشان متنساش في الشفوي)</h4>" +
      "<p>" + escapeHtml(q.arabicSummary) + "</p>" +
      "</div>";

    document.getElementById("speakAnswerBtn").addEventListener("click", function () {
      speakEnglish(q.question + " ... Answer: " + q.officialPoints.join(" "));
    });

    document.getElementById("toggleMaskAllPtsBtn").addEventListener("click", function () {
      state.studyAllMasked = !state.studyAllMasked;
      state.studyMaskedPoints = {};
      if (state.studyAllMasked) {
        q.officialPoints.forEach(function (_, i) {
          state.studyMaskedPoints[i] = true;
        });
      }
      state.diagramManualReveal = null;
      renderAll();
    });

    container.querySelectorAll(".answer-point-row").forEach(function (row) {
      row.addEventListener("click", function () {
        var idx = Number(row.getAttribute("data-pt-idx"));
        if (state.studyMaskedPoints[idx]) {
          delete state.studyMaskedPoints[idx];
          speakEnglish(q.officialPoints[idx]);
        } else {
          state.studyMaskedPoints[idx] = true;
        }
        renderStudyMode(q, container);
      });
    });
  }

  // Render Mode 2: Cloze Builder
  function renderClozeMode(q, container) {
    var linesHtml = q.cloze.template
      .map(function (line) {
        var escaped = escapeHtml(line);
        var replaced = escaped.replace(/\[(\d+)\]/g, function (_, numStr) {
          var sIdx = Number(numStr);
          var chosen = state.clozeSlots[sIdx];
          var cls = "cloze-blank";
          if (!state.clozeChecked && state.clozeActiveSlot === sIdx) cls += " is-active-slot";
          if (state.clozeChecked) {
            var isOk = chosen && chosen.word === q.cloze.answers[sIdx];
            cls += isOk ? " is-correct" : " is-wrong";
          }
          var label = chosen ? escapeHtml(chosen.word) : "___ (" + (sIdx + 1) + ") ___";
          return '<button type="button" class="' + cls + '" data-slot="' + sIdx + '">' + label + "</button>";
        });
        return '<div class="cloze-line">' + replaced + "</div>";
      })
      .join("");

    var usedChipIds = {};
    state.clozeSlots.forEach(function (c) {
      if (c) usedChipIds[c.id] = true;
    });

    var bankHtml = state.clozeBank
      .map(function (chip) {
        var isUsed = !!usedChipIds[chip.id];
        return (
          '<button type="button" class="word-chip" data-chip-id="' +
          chip.id +
          '" ' +
          (isUsed || state.clozeChecked ? "disabled" : "") +
          ">" +
          escapeHtml(chip.word) +
          "</button>"
        );
      })
      .join("");

    var feedbackHtml = "";
    if (state.clozeChecked) {
      var correctCount = 0;
      q.cloze.answers.forEach(function (ans, idx) {
        if (state.clozeSlots[idx] && state.clozeSlots[idx].word === ans) correctCount++;
      });
      var allRight = correctCount === q.cloze.answers.length;
      feedbackHtml =
        '<div class="feedback-banner ' + (allRight ? "is-ok" : "is-warn") + '">' +
        "<strong>" +
        (allRight
          ? "✅ ممتاز! ركّبت الإجابة النموذجية 100% بالكلمات الدقيقة — جاهز دلوقتي لامتحان اختر والمقالي!"
          : "⚠️ أصبت في " + correctCount + " من " + q.cloze.answers.length + " — الإجابة الصحيحة: " + escapeHtml(q.cloze.answers.join(" · "))) +
        "</strong>" +
        "</div>";
    }

    var allFilled = state.clozeSlots.every(Boolean);

    container.innerHTML =
      '<div class="cloze-box">' +
      '<p class="cloze-instruction">🧩 اضغط على الكلمات بالأسفل بالترتيب لملء الفراغات وتثبيت المصطلحات الإنجليزية قبل الكتابة المقالية:</p>' +
      '<div class="cloze-lines">' + linesHtml + "</div>" +
      '<div class="word-bank">' + bankHtml + "</div>" +
      '<div class="essay-action-bar">' +
      (!state.clozeChecked
        ? '<button type="button" class="icon-btn" id="checkClozeBtn"' + (!allFilled ? "" : "") + ">✓ تحقق من التركيب</button>"
        : '<button type="button" class="icon-btn" id="retryClozeBtn">🔄 إعادة التركيب مرة أخرى</button>') +
      "</div>" +
      feedbackHtml +
      "</div>";

    container.querySelectorAll(".cloze-blank").forEach(function (slotBtn) {
      slotBtn.addEventListener("click", function () {
        if (state.clozeChecked) return;
        var sIdx = Number(slotBtn.getAttribute("data-slot"));
        if (state.clozeSlots[sIdx]) {
          state.clozeSlots[sIdx] = null;
        }
        state.clozeActiveSlot = sIdx;
        renderClozeMode(q, container);
      });
    });

    container.querySelectorAll(".word-chip").forEach(function (chipBtn) {
      chipBtn.addEventListener("click", function () {
        if (state.clozeChecked) return;
        var chipId = chipBtn.getAttribute("data-chip-id");
        var chipObj = null;
        for (var i = 0; i < state.clozeBank.length; i++) {
          if (state.clozeBank[i].id === chipId) {
            chipObj = state.clozeBank[i];
            break;
          }
        }
        if (!chipObj) return;
        state.clozeSlots[state.clozeActiveSlot] = chipObj;

        // Move active slot to next empty blank
        var nextEmpty = -1;
        for (var j = 0; j < state.clozeSlots.length; j++) {
          if (!state.clozeSlots[j]) {
            nextEmpty = j;
            break;
          }
        }
        if (nextEmpty !== -1) {
          state.clozeActiveSlot = nextEmpty;
        }
        renderClozeMode(q, container);
      });
    });

    var checkBtn = document.getElementById("checkClozeBtn");
    if (checkBtn) {
      checkBtn.addEventListener("click", function () {
        state.clozeChecked = true;
        var allOk = q.cloze.answers.every(function (ans, i) {
          return state.clozeSlots[i] && state.clozeSlots[i].word === ans;
        });
        updateMasteryOnOutcome(q.id, allOk, false);
        renderAll();
      });
    }

    var retryBtn = document.getElementById("retryClozeBtn");
    if (retryBtn) {
      retryBtn.addEventListener("click", function () {
        state.clozeSlots = q.cloze.answers.map(function () {
          return null;
        });
        state.clozeActiveSlot = 0;
        state.clozeBank = shuffleArray(state.clozeBank);
        state.clozeChecked = false;
        renderAll();
      });
    }
  }

  // Render Mode 3: Smart MCQ
  function renderMcqMode(q, container) {
    var mcq = q.mcqs[state.mcqVariantIdx] || q.mcqs[0];
    var letters = ["A", "B", "C", "D"];

    var variantsBar = "";
    if (!state.examSession && q.mcqs.length > 1) {
      variantsBar =
        '<div class="mcq-header-row">' +
        '<span style="font-size:0.84rem;color:var(--text-secondary);">اختر نمط السؤال للتدريب:</span>' +
        '<div class="variant-pills">' +
        '<button type="button" class="variant-pill' + (state.mcqVariantIdx === 0 ? " is-active" : "") + '" data-v="0">سؤال مباشر (Recall)</button>' +
        '<button type="button" class="variant-pill' + (state.mcqVariantIdx === 1 ? " is-active" : "") + '" data-v="1">سؤال فخ / تركيز (Trap)</button>' +
        "</div>" +
        "</div>";
    }

    var optsHtml = mcq.options
      .map(function (optText, idx) {
        var cls = "mcq-option-btn";
        if (state.mcqSelected !== null) {
          if (idx === mcq.correct) cls += " is-correct";
          else if (idx === state.mcqSelected) cls += " is-wrong";
        }
        return (
          '<button type="button" class="' +
          cls +
          '" data-opt="' +
          idx +
          '" ' +
          (state.mcqSelected !== null ? "disabled" : "") +
          ">" +
          '<span class="mcq-letter">' + letters[idx] + "</span>" +
          "<span>" + escapeHtml(optText) + "</span>" +
          "</button>"
        );
      })
      .join("");

    var feedbackHtml = "";
    if (state.mcqSelected !== null) {
      var isRight = state.mcqSelected === mcq.correct;
      feedbackHtml =
        '<div class="feedback-banner ' + (isRight ? "is-ok" : "is-err") + '">' +
        "<strong>" + (isRight ? "🎯 إجابة صحيحة!" : "❌ إجابة غير دقيقة — ركز في الفرق:") + "</strong>" +
        '<p style="margin:6px 0 0;">' + escapeHtml(mcq.explanationAr) + "</p>" +
        "</div>";
    }

    container.innerHTML =
      variantsBar +
      '<div class="mcq-prompt-en">' + escapeHtml(mcq.prompt) + "</div>" +
      '<div class="mcq-options-list">' + optsHtml + "</div>" +
      feedbackHtml;

    container.querySelectorAll(".variant-pill").forEach(function (vBtn) {
      vBtn.addEventListener("click", function () {
        state.mcqVariantIdx = Number(vBtn.getAttribute("data-v"));
        state.mcqSelected = null;
        renderAll();
      });
    });

    container.querySelectorAll(".mcq-option-btn").forEach(function (oBtn) {
      oBtn.addEventListener("click", function () {
        var picked = Number(oBtn.getAttribute("data-opt"));
        handleMcqAnswer(q, picked);
      });
    });
  }

  function handleMcqAnswer(q, pickedIdx) {
    if (state.mcqSelected !== null) return;
    state.mcqSelected = pickedIdx;
    var mcq = q.mcqs[state.mcqVariantIdx] || q.mcqs[0];
    var isRight = pickedIdx === mcq.correct;

    updateMasteryOnOutcome(q.id, isRight, false);

    if (state.examSession) {
      recordExamStepOutcome(q.id, "mcq", isRight ? 100 : 0);
    }
    renderAll();
  }

  // Render Mode 4: Written / Essay Exam
  function renderEssayMode(q, container) {
    var hasSpeechRec = "webkitSpeechRecognition" in window || "SpeechRecognition" in window;

    var topToggle =
      '<div class="essay-controls-top">' +
      '<span style="font-size:0.84rem;color:var(--text-secondary);">✍️ اكتب الإجابة بالإنجليزية كما ستقولها في الشفوي (لا يشترط الترتيب):</span>' +
      '<div class="variant-pills">' +
      '<button type="button" class="variant-pill' + (state.essayStyle === "slots" ? " is-active" : "") + '" data-estyle="slots">نقاط منظمة (' + q.officialPoints.length + ")</button>" +
      '<button type="button" class="variant-pill' + (state.essayStyle === "free" ? " is-active" : "") + '" data-estyle="free">مقالي حر' + (hasSpeechRec ? " + 🎤 صوت" : "") + "</button>" +
      "</div>" +
      "</div>";

    var inputsHtml = "";
    if (state.essayStyle === "slots") {
      inputsHtml =
        '<div class="essay-slots-wrap">' +
        q.officialPoints
          .map(function (_, idx) {
            var placeholder =
              q.officialPoints.length === 1
                ? "Write the complete definition in English..."
                : "Point #" + (idx + 1) + " in English...";
            return (
              '<div class="essay-slot-row">' +
              '<span class="point-index">' + (idx + 1) + "</span>" +
              '<input type="text" class="essay-slot-input" data-slot-input="' +
              idx +
              '" value="' +
              escapeHtml(state.essaySlotValues[idx] || "") +
              '" placeholder="' +
              placeholder +
              '" autocomplete="off" spellcheck="true" />' +
              "</div>"
            );
          })
          .join("") +
        "</div>";
    } else {
      inputsHtml =
        '<textarea class="essay-free-textarea" id="essayFreeTextarea" placeholder="Type all points or the full answer here in English (one point per line is great)...">' +
        escapeHtml(state.essayFreeValue) +
        "</textarea>";
    }

    var voiceBtnHtml =
      hasSpeechRec
        ? '<button type="button" class="mini-action-btn" id="voiceDictateBtn">' +
          (state.isRecordingVoice ? "🔴 جاري الاستماع..." : "🎤 جاوب بصوتك (شفوي)") +
          "</button>"
        : "";

    var reportHtml = "";
    if (state.essayGradeResult) {
      var res = state.essayGradeResult;
      var badgeTone = res.percent === 100 ? "is-ok" : res.percent >= 50 ? "is-warn" : "is-err";
      var checklistHtml = q.gradingPoints
        .map(function (gp, idx) {
          var hit = res.matchedMap[idx];
          return (
            '<div class="grade-item ' + (hit ? "is-hit" : "is-missed") + '">' +
            "<div>" +
            "<strong>" + (hit ? "✓ " : "✗ ") + escapeHtml(gp.official) + "</strong>" +
            "</div>" +
            '<span class="grade-item-ar">' + (hit ? "ممتاز — كتبتها صح" : escapeHtml(gp.hint)) + "</span>" +
            "</div>"
          );
        })
        .join("");

      reportHtml =
        '<div class="grade-report">' +
        '<div class="grade-report-head">' +
        "<strong>📊 نتيجة التصحيح الذكي ومقارنة الحل النموذجي:</strong>" +
        '<span class="q-code-badge" style="background:' +
        (res.percent === 100 ? "var(--ok)" : res.percent >= 50 ? "var(--warn)" : "var(--err)") +
        '">' +
        res.hitsCount +
        " / " +
        res.total +
        " (" +
        res.percent +
        "%)</span>" +
        "</div>" +
        '<div class="grade-checklist">' + checklistHtml + "</div>" +
        '<div class="feedback-banner ' + badgeTone + '" style="margin-top:12px;">' +
        (res.percent === 100
          ? "🏆 الله ينور! إجابة نموذجية كاملة — تم تسجيل هذا السؤال كـ (متقن ✓) في خريطتك!"
          : "💡 الطريقة الأسرع للحفظ: اقرأ النقاط الحمراء الناقصة بصوت عالٍ الآن، ثم اضغط (إخفاء الحل وإعادة الكتابة) واكتبها من ذاكرتك فوراً!") +
        "</div>" +
        "</div>";
    }

    container.innerHTML =
      topToggle +
      inputsHtml +
      '<div class="essay-action-bar">' +
      '<button type="button" class="icon-btn" id="gradeEssayBtn">✓ صحّح إجابتي وقارن بالحل</button>' +
      voiceBtnHtml +
      (state.essayGradeResult && state.essayGradeResult.percent < 100
        ? '<button type="button" class="mini-action-btn" id="retryMissedEssayBtn">🔄 إخفاء الحل وإعادة الكتابة للتثبيت</button>'
        : "") +
      (!state.examSession && !state.essayGradeResult
        ? '<button type="button" class="mini-action-btn" id="peekHintBtn">💡 تلميح أول حرف</button>'
        : "") +
      "</div>" +
      '<div id="essayHintArea"></div>' +
      reportHtml;

    // Bind Style Toggle
    container.querySelectorAll("[data-estyle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.essayStyle = btn.getAttribute("data-estyle");
        renderEssayMode(q, container);
      });
    });

    // Bind Inputs
    container.querySelectorAll(".essay-slot-input").forEach(function (inp) {
      inp.addEventListener("input", function () {
        var idx = Number(inp.getAttribute("data-slot-input"));
        state.essaySlotValues[idx] = inp.value;
      });
      inp.addEventListener("keydown", function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
          submitEssayGrade(q);
        }
      });
    });

    var freeArea = document.getElementById("essayFreeTextarea");
    if (freeArea) {
      freeArea.addEventListener("input", function () {
        state.essayFreeValue = freeArea.value;
      });
      freeArea.addEventListener("keydown", function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
          submitEssayGrade(q);
        }
      });
    }

    document.getElementById("gradeEssayBtn").addEventListener("click", function () {
      submitEssayGrade(q);
    });

    var retryMissedBtn = document.getElementById("retryMissedEssayBtn");
    if (retryMissedBtn) {
      retryMissedBtn.addEventListener("click", function () {
        state.essayGradeResult = null;
        state.diagramMatchedMap = null;
        state.diagramManualReveal = null;
        renderAll();
      });
    }

    var peekBtn = document.getElementById("peekHintBtn");
    if (peekBtn) {
      peekBtn.addEventListener("click", function () {
        var firstLetters = q.officialPoints
          .map(function (pt, idx) {
            var words = pt.replace(/\.$/, "").split(" ");
            return (idx + 1) + ") " + words[0].slice(0, 3) + "... (" + words.length + " words)";
          })
          .join("   |   ");
        document.getElementById("essayHintArea").innerHTML =
          '<div class="feedback-banner is-warn" dir="ltr" style="font-family:var(--font-mono);font-size:0.82rem;">Hint: ' +
          escapeHtml(firstLetters) +
          "</div>";
      });
    }

    var voiceBtn = document.getElementById("voiceDictateBtn");
    if (voiceBtn) {
      voiceBtn.addEventListener("click", function () {
        startVoiceDictation(q);
      });
    }
  }

  function submitEssayGrade(q) {
    var result = gradeEssaySubmission(q);
    state.essayGradeResult = result;
    state.diagramMatchedMap = result.matchedMap;

    var isFull = result.percent === 100;
    updateMasteryOnOutcome(q.id, result.percent >= 75, isFull);

    if (state.examSession) {
      recordExamStepOutcome(q.id, "essay", result.percent);
    }
    renderAll();
  }

  function startVoiceDictation(q) {
    var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec || state.isRecordingVoice) return;

    state.essayStyle = "free";
    state.isRecordingVoice = true;
    renderAll();

    var rec = new SpeechRec();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    rec.onresult = function (event) {
      var transcript = event.results[0][0].transcript;
      state.essayFreeValue = (state.essayFreeValue ? state.essayFreeValue + "\n" : "") + transcript;
    };
    rec.onerror = function () {
      state.isRecordingVoice = false;
      renderAll();
    };
    rec.onend = function () {
      state.isRecordingVoice = false;
      renderAll();
    };
    rec.start();
  }

  // Full Mixed Exam Simulator Logic
  function openExamSetupModal() {
    var backdrop = document.getElementById("examModalBackdrop");
    var modal = document.getElementById("examModalContent");
    backdrop.classList.remove("hidden");

    var unmasteredCount = questions.filter(function (q) {
      return persisted.mastery[q.id] !== "mastered";
    }).length;

    var cfg = {
      scope: "all", // "all" | "unmastered"
      format: "mixed", // "mixed" | "mcq" | "essay"
      order: "random" // "random" | "ordered"
    };

    function renderSetup() {
      modal.innerHTML =
        '<h3 id="examModalTitle">🎯 إعداد محاكي الامتحان التفاعلي</h3>' +
        '<p style="margin:0 0 14px;color:var(--text-secondary);font-size:0.9rem;">اختبر حفظك للأسئلة بدون شفرات مساعدة، مع تصحيح فوري وتقرير بنقاط الضعف في النهاية:</p>' +
        '<div class="exam-config-group">' +
        "<label>1. نطاق الأسئلة:</label>" +
        '<div class="config-options">' +
        '<button type="button" class="config-opt-btn' + (cfg.scope === "all" ? " is-selected" : "") + '" data-k="scope" data-v="all">كل المنهج (21 سؤال)</button>' +
        '<button type="button" class="config-opt-btn' + (cfg.scope === "unmastered" ? " is-selected" : "") + '" data-k="scope" data-v="unmastered"' + (unmasteredCount === 0 ? " disabled" : "") + ">غير المتقن فقط (" + unmasteredCount + ")</button>" +
        "</div>" +
        "</div>" +
        '<div class="exam-config-group">' +
        "<label>2. نوع الأسئلة:</label>" +
        '<div class="config-options">' +
        '<button type="button" class="config-opt-btn' + (cfg.format === "mixed" ? " is-selected" : "") + '" data-k="format" data-v="mixed">مخلّط (اختر + مقالي)</button>' +
        '<button type="button" class="config-opt-btn' + (cfg.format === "mcq" ? " is-selected" : "") + '" data-k="format" data-v="mcq">اختر فقط (MCQ)</button>' +
        '<button type="button" class="config-opt-btn' + (cfg.format === "essay" ? " is-selected" : "") + '" data-k="format" data-v="essay">مقالي فقط (تسميع كامل)</button>' +
        "</div>" +
        "</div>" +
        '<div class="exam-config-group">' +
        "<label>3. ترتيب العرض:</label>" +
        '<div class="config-options">' +
        '<button type="button" class="config-opt-btn' + (cfg.order === "random" ? " is-selected" : "") + '" data-k="order" data-v="random">عشوائي (امتحان حقيقي)</button>' +
        '<button type="button" class="config-opt-btn' + (cfg.order === "ordered" ? " is-selected" : "") + '" data-k="order" data-v="ordered">بترتيب المذكرة (Q01→Q21)</button>' +
        "</div>" +
        "</div>" +
        '<div style="display:flex;gap:10px;justify-content:flex-end;margin-top:22px;">' +
        '<button type="button" class="nav-step-btn" id="cancelExamModalBtn">إلغاء</button>' +
        '<button type="button" class="primary-flow-btn" id="launchExamNowBtn">🚀 ابدأ الامتحان الآن</button>' +
        "</div>";

      modal.querySelectorAll(".config-opt-btn").forEach(function (b) {
        b.addEventListener("click", function () {
          cfg[b.getAttribute("data-k")] = b.getAttribute("data-v");
          renderSetup();
        });
      });

      document.getElementById("cancelExamModalBtn").addEventListener("click", function () {
        backdrop.classList.add("hidden");
      });

      document.getElementById("launchExamNowBtn").addEventListener("click", function () {
        backdrop.classList.add("hidden");
        startExamSession(cfg);
      });
    }

    renderSetup();
  }

  function startExamSession(cfg) {
    var pool = questions.filter(function (q) {
      if (cfg.scope === "unmastered") return persisted.mastery[q.id] !== "mastered";
      return true;
    });
    if (!pool.length) pool = questions.slice();
    if (cfg.order === "random") pool = shuffleArray(pool);

    var steps = pool.map(function (q, idx) {
      var stepMode = cfg.format;
      if (cfg.format === "mixed") {
        stepMode = idx % 2 === 0 ? "mcq" : "essay";
      }
      return {
        qId: q.id,
        mode: stepMode,
        mcqVariant: Math.floor(Math.random() * q.mcqs.length),
        score: null
      };
    });

    state.examSession = {
      steps: steps,
      index: 0
    };

    loadExamStep(0);
  }

  function loadExamStep(idx) {
    var sess = state.examSession;
    if (!sess || idx < 0 || idx >= sess.steps.length) return;
    sess.index = idx;
    var step = sess.steps[idx];
    state.currentId = step.qId;
    state.mode = step.mode;
    prepareQuestionState(getQuestion(step.qId));
    if (step.mode === "mcq") {
      state.mcqVariantIdx = step.mcqVariant;
    }
    renderAll();
  }

  function recordExamStepOutcome(qId, mode, percentScore) {
    var sess = state.examSession;
    if (!sess) return;
    var step = sess.steps[sess.index];
    if (step && step.qId === qId && step.score === null) {
      step.score = percentScore;
    }
  }

  function finishExamSession() {
    var sess = state.examSession;
    if (!sess) return;

    var answered = sess.steps.filter(function (s) {
      return s.score !== null;
    });
    var totalScore = sess.steps.reduce(function (acc, s) {
      return acc + (s.score || 0);
    }, 0);
    var avg = Math.round(totalScore / sess.steps.length);
    var weakSteps = sess.steps.filter(function (s) {
      return (s.score || 0) < 100;
    });

    state.examSession = null;
    state.mode = "study";
    prepareQuestionState(getQuestion(state.currentId));
    renderAll();

    var backdrop = document.getElementById("examModalBackdrop");
    var modal = document.getElementById("examModalContent");
    backdrop.classList.remove("hidden");

    var weakListHtml = weakSteps.length
      ? '<div style="margin-top:14px;max-height:220px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;">' +
        weakSteps
          .map(function (ws) {
            var wq = getQuestion(ws.qId);
            return (
              '<div class="grade-item is-missed" dir="ltr">' +
              "<strong>" + wq.code + ": " + escapeHtml(wq.question) + "</strong>" +
              "<span>" + (ws.score === null ? "لم يُحل" : ws.score + "%") + "</span>" +
              "</div>"
            );
          })
          .join("") +
        "</div>"
      : '<div class="feedback-banner is-ok">🏆 علامة كاملة 100% في جميع أسئلة الامتحان! أنت جاهز تماماً للامتحان الشفوي!</div>';

    modal.innerHTML =
      '<h3 id="examModalTitle">📊 النتيجة النهائية للامتحان التفاعلي</h3>' +
      '<p style="color:var(--text-secondary);margin:4px 0 14px;">أجبت على ' + answered.length + " من " + sess.steps.length + " سؤال — متوسط الدرجة الكلية: <strong style='color:var(--text-primary);font-size:1.15rem;'>" + avg + "%</strong></p>" +
      (weakSteps.length ? "<p style='font-size:0.86rem;margin:0;'>الأسئلة التي تحتاج مراجعة وتثبيت:</p>" : "") +
      weakListHtml +
      '<div style="display:flex;gap:10px;justify-content:flex-end;margin-top:20px;">' +
      (weakSteps.length
        ? '<button type="button" class="icon-btn" id="jumpFirstWeakBtn">📖 راجع أول سؤال أخطأت فيه</button>'
        : "") +
      '<button type="button" class="primary-flow-btn" id="closeResultModalBtn">تم</button>' +
      "</div>";

    var jumpBtn = document.getElementById("jumpFirstWeakBtn");
    if (jumpBtn && weakSteps.length) {
      jumpBtn.addEventListener("click", function () {
        backdrop.classList.add("hidden");
        selectQuestion(weakSteps[0].qId);
      });
    }

    document.getElementById("closeResultModalBtn").addEventListener("click", function () {
      backdrop.classList.add("hidden");
    });
  }

  // Question & Stage Navigation
  function selectQuestion(qId) {
    state.currentId = qId;
    savePersisted();
    prepareQuestionState(getQuestion(qId));
    renderAll();
  }

  function advanceSmartFlow() {
    var q = getQuestion(state.currentId);

    // During Full Exam Session, move to next exam question or finish
    if (state.examSession) {
      var sess = state.examSession;
      if (sess.index + 1 < sess.steps.length) {
        loadExamStep(sess.index + 1);
      } else {
        finishExamSession();
      }
      return;
    }

    // Outside Full Exam: Guided 4-Step Mastery Loop (Study -> Cloze -> MCQ -> Essay -> Next Question!)
    var order = ["study", "cloze", "mcq", "essay"];
    var curIdx = order.indexOf(state.mode);
    if (curIdx < order.length - 1) {
      state.mode = order[curIdx + 1];
      state.diagramManualReveal = null;
      renderAll();
    } else {
      // Move to next question in Study Mode
      var nextId = q.id < questions.length ? q.id + 1 : 1;
      state.mode = "study";
      selectQuestion(nextId);
    }
  }

  // Main Render Orchestrator
  function renderAll() {
    var q = getQuestion(state.currentId);
    var ch = getChapter(q.chapterId);

    applyQuestionTheme(q);
    renderStatsAndSidebar();

    // Header Banner
    document.getElementById("activeChapterBanner").textContent =
      ch.code + " · " + ch.titleAr + " (" + ch.titleEn + ")";

    // Mode Tabs
    var modeSwitcher = document.querySelector(".mode-switcher");
    modeSwitcher.classList.toggle("hidden", !!state.examSession);
    document.querySelectorAll(".mode-tab").forEach(function (tab) {
      tab.classList.toggle("is-active", tab.getAttribute("data-mode") === state.mode);
    });

    // Live Exam Banner
    var examBar = document.getElementById("examLiveBar");
    if (state.examSession) {
      examBar.classList.remove("hidden");
      var s = state.examSession;
      var earned = s.steps.reduce(function (acc, st) {
        return acc + (st.score !== null ? st.score : 0);
      }, 0);
      var doneCount = s.steps.filter(function (st) {
        return st.score !== null;
      }).length;
      document.getElementById("examStepCounter").textContent =
        "سؤال " + (s.index + 1) + " من " + s.steps.length + " (" + (state.mode === "mcq" ? "اختر" : "مقالي") + ")";
      document.getElementById("examLiveScore").textContent =
        "المتوسط: " + (doneCount ? Math.round(earned / doneCount) + "%" : "—");
    } else {
      examBar.classList.add("hidden");
    }

    // Question Meta & Headings
    document.getElementById("qCodeBadge").textContent = q.code;
    document.getElementById("qTopicBadge").textContent = q.theme.badgeAr;
    document.getElementById("qPointsCountBadge").textContent =
      q.officialPoints.length === 1 ? "تعريف واحد مركز" : q.officialPoints.length + " نقاط مطلوبة";
    document.getElementById("qTitleEn").textContent = q.question;
    document.getElementById("qTitleAr").textContent = q.questionAr;

    var masterBtn = document.getElementById("toggleMasteredBtn");
    var isMastered = persisted.mastery[q.id] === "mastered";
    masterBtn.textContent = isMastered ? "★ متقن ✓" : "☆ تثبيت الإتقان";
    masterBtn.classList.toggle("is-mastered-btn", isMastered);

    // Render Active Mode Content
    var contentArea = document.getElementById("modeContentArea");
    if (state.mode === "study") {
      renderStudyMode(q, contentArea);
    } else if (state.mode === "cloze") {
      renderClozeMode(q, contentArea);
    } else if (state.mode === "mcq") {
      renderMcqMode(q, contentArea);
    } else if (state.mode === "essay") {
      renderEssayMode(q, contentArea);
    }

    // Render Right-Side Visual Schematic & Mnemonic Vault
    document.getElementById("schematicTitle").textContent = q.theme.schematicTitle;
    var revealDiag = shouldRevealDiagram();
    document.getElementById("schematicStage").innerHTML = window.renderQuestionSchematic(q.id, {
      reveal: revealDiag,
      matchedMap: state.diagramMatchedMap
    });

    var toggleDiagBtn = document.getElementById("toggleDiagramMaskBtn");
    toggleDiagBtn.classList.toggle("hidden", !!state.examSession);
    toggleDiagBtn.textContent = revealDiag ? "🙈 إخفاء البيانات" : "👁️ إظهار البيانات";

    var mnemonicVault = document.getElementById("mnemonicVault");
    // Hide mnemonic cheat code during active unanswered exam step so it's a real test!
    var hideMnemonicNow =
      (state.mode === "mcq" && state.mcqSelected === null) ||
      (state.mode === "essay" && state.essayGradeResult === null) ||
      (state.mode === "cloze" && !state.clozeChecked);
    mnemonicVault.classList.toggle("hidden", hideMnemonicNow);
    document.getElementById("mnemonicCode").textContent = q.mnemonic.code;
    document.getElementById("mnemonicTip").textContent = q.mnemonic.tip;

    // Footer Flow Buttons
    var prevBtn = document.getElementById("prevQuestionBtn");
    var nextBtn = document.getElementById("nextQuestionBtn");
    var flowBtn = document.getElementById("nextStageActionBtn");

    if (state.examSession) {
      prevBtn.disabled = state.examSession.index === 0;
      nextBtn.classList.add("hidden");
      var isLast = state.examSession.index === state.examSession.steps.length - 1;
      flowBtn.querySelector("span").textContent = isLast ? "إنهاء الامتحان وعرض النتيجة 🏆" : "السؤال التالي في الامتحان ←";
    } else {
      nextBtn.classList.remove("hidden");
      prevBtn.disabled = q.id === 1;
      nextBtn.disabled = q.id === questions.length;
      var flowLabels = {
        study: "الخطوة 2: ركّب الكلمات المفتاحية ←",
        cloze: "الخطوة 3: اختبر نفسك (اختر) ←",
        mcq: "الخطوة 4: سمّع بالكتابة (مقالي) ←",
        essay: q.id < questions.length ? "السؤال التالي (" + getQuestion(q.id + 1).code + ") ←" : "العودة لأول سؤال (Q01) ↺"
      };
      flowBtn.querySelector("span").textContent = flowLabels[state.mode];
    }
  }

  // Global Event Listeners
  function bindGlobalEvents() {
    document.getElementById("colorSchemeBtn").addEventListener("click", function () {
      persisted.colorScheme = persisted.colorScheme === "dark" ? "light" : "dark";
      savePersisted();
      renderAll();
    });

    document.querySelectorAll(".mode-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        if (state.examSession) return;
        state.mode = tab.getAttribute("data-mode");
        state.diagramManualReveal = null;
        renderAll();
      });
    });

    document.querySelectorAll(".filter-pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        state.navFilter = pill.getAttribute("data-filter");
        renderStatsAndSidebar();
      });
    });

    document.getElementById("speakQuestionBtn").addEventListener("click", function () {
      var q = getQuestion(state.currentId);
      speakEnglish(q.question);
    });

    document.getElementById("toggleMasteredBtn").addEventListener("click", function () {
      var q = getQuestion(state.currentId);
      if (persisted.mastery[q.id] === "mastered") {
        delete persisted.mastery[q.id];
      } else {
        persisted.mastery[q.id] = "mastered";
      }
      savePersisted();
      renderAll();
    });

    document.getElementById("toggleDiagramMaskBtn").addEventListener("click", function () {
      var cur = shouldRevealDiagram();
      state.diagramManualReveal = !cur;
      renderAll();
    });

    document.getElementById("prevQuestionBtn").addEventListener("click", function () {
      if (state.examSession) {
        if (state.examSession.index > 0) loadExamStep(state.examSession.index - 1);
        return;
      }
      if (state.currentId > 1) selectQuestion(state.currentId - 1);
    });

    document.getElementById("nextQuestionBtn").addEventListener("click", function () {
      if (state.currentId < questions.length) selectQuestion(state.currentId + 1);
    });

    document.getElementById("nextStageActionBtn").addEventListener("click", function () {
      advanceSmartFlow();
    });

    document.getElementById("openExamModalBtn").addEventListener("click", function () {
      openExamSetupModal();
    });

    document.getElementById("exitExamBtn").addEventListener("click", function () {
      finishExamSession();
    });

    document.getElementById("resetProgressBtn").addEventListener("click", function () {
      if (window.confirm("هل تريد تصفير علامات الإتقان والبدء من جديد؟")) {
        persisted.mastery = {};
        persisted.streak = 0;
        savePersisted();
        renderAll();
      }
    });

    // Keyboard Shortcuts for rapid studying
    document.addEventListener("keydown", function (e) {
      var tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (state.mode === "mcq" && ["1", "2", "3", "4"].indexOf(e.key) !== -1) {
        var idx = Number(e.key) - 1;
        var q = getQuestion(state.currentId);
        handleMcqAnswer(q, idx);
      } else if (!state.examSession && e.key === "ArrowLeft" && state.currentId < questions.length) {
        selectQuestion(state.currentId + 1);
      } else if (!state.examSession && e.key === "ArrowRight" && state.currentId > 1) {
        selectQuestion(state.currentId - 1);
      }
    });
  }

  // Boot
  prepareQuestionState(getQuestion(state.currentId));
  bindGlobalEvents();
  renderAll();
})();
