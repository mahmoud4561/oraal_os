(function () {
  function slot(text, maskLabel, reveal, matched) {
    if (!reveal) {
      return '<span class="diag-mask">' + maskLabel + "</span>";
    }
    var cls = "diag-reveal" + (matched === false ? " is-missed" : matched === true ? " is-hit" : "");
    return '<span class="' + cls + '">' + text + "</span>";
  }

  function statusClass(idx, matchedMap, reveal) {
    if (!reveal || !matchedMap) return "";
    if (matchedMap[idx] === true) return " node-hit";
    if (matchedMap[idx] === false) return " node-missed";
    return "";
  }

  window.renderQuestionSchematic = function (qId, opts) {
    var reveal = !!(opts && opts.reveal);
    var matched = (opts && opts.matchedMap) || null;

    switch (qId) {
      case 1: // 4 Components of a Computer System
        return (
          '<div class="schem schem-stack">' +
          '<div class="schem-caption">Vertical System Hierarchy (Top → Bottom)</div>' +
          '<div class="stack-tower">' +
          '<div class="stack-layer layer-4' + statusClass(3, matched, reveal) + '" data-idx="3">' +
          '<span class="layer-num">04</span>' +
          '<div class="layer-body">' + slot("Users", "[ ? Layer 4 ]", reveal) + '<small>Human / External Actors</small></div>' +
          "</div>" +
          '<div class="stack-arrow">⇅</div>' +
          '<div class="stack-layer layer-3' + statusClass(2, matched, reveal) + '" data-idx="2">' +
          '<span class="layer-num">03</span>' +
          '<div class="layer-body">' + slot("Application Programs", "[ ? Layer 3 ]", reveal) + '<small>Compilers, Browsers, Tools</small></div>' +
          "</div>" +
          '<div class="stack-arrow">⇅</div>' +
          '<div class="stack-layer layer-2' + statusClass(1, matched, reveal) + '" data-idx="1">' +
          '<span class="layer-num">02</span>' +
          '<div class="layer-body">' + slot("Operating System", "[ ? Layer 2 ]", reveal) + '<small>Resource Coordinator</small></div>' +
          "</div>" +
          '<div class="stack-arrow">⇅</div>' +
          '<div class="stack-layer layer-1' + statusClass(0, matched, reveal) + '" data-idx="0">' +
          '<span class="layer-num">01</span>' +
          '<div class="layer-body">' + slot("Hardware", "[ ? Layer 1 ]", reveal) + '<small>CPU · Memory · I/O Devices</small></div>' +
          "</div>" +
          "</div>" +
          "</div>"
        );

      case 2: // AMP vs SMP
        return (
          '<div class="schem schem-split2">' +
          '<div class="split-card' + statusClass(0, matched, reveal) + '">' +
          '<div class="split-tag">Architecture 01</div>' +
          '<div class="cpu-topology amp-topo">' +
          '<div class="cpu-boss">BOSS CPU</div>' +
          '<div class="cpu-branches"><span>Worker 1</span><span>Worker 2</span></div>' +
          "</div>" +
          '<div class="split-title">' + slot("Asymmetric Multiprocessing (AMP)", "[ ? Boss-Worker Type ]", reveal) + "</div>" +
          "</div>" +
          '<div class="split-card' + statusClass(1, matched, reveal) + '">' +
          '<div class="split-tag">Architecture 02</div>' +
          '<div class="cpu-topology smp-topo">' +
          '<div class="cpu-peers"><span>CPU 1</span><span>CPU 2</span><span>CPU 3</span></div>' +
          '<div class="shared-bus">Shared Memory Bus (Peers)</div>' +
          "</div>" +
          '<div class="split-title">' + slot("Symmetric Multiprocessing (SMP)", "[ ? Equal-Peers Type ]", reveal) + "</div>" +
          "</div>" +
          "</div>"
        );

      case 3: // RAM vs ROM
        return (
          '<div class="schem schem-memory">' +
          '<div class="power-banner">⚡ Power Disconnected Simulation</div>' +
          '<div class="schem-split2">' +
          '<div class="mem-chip ram-chip' + statusClass(0, matched, reveal) + '">' +
          '<div class="chip-pins"><i></i><i></i><i></i><i></i></div>' +
          '<div class="chip-name">RAM</div>' +
          '<div class="chip-cells faded"><span>0</span><span>0</span><span>0</span><span>0</span></div>' +
          '<div class="chip-verdict">' + slot("Volatile memory", "[ ? Memory Nature ]", reveal) + "</div>" +
          '<small>Clears when power turns OFF</small>' +
          "</div>" +
          '<div class="mem-chip rom-chip' + statusClass(1, matched, reveal) + '">' +
          '<div class="chip-pins"><i></i><i></i><i></i><i></i></div>' +
          '<div class="chip-name">ROM</div>' +
          '<div class="chip-cells intact"><span>1</span><span>0</span><span>1</span><span>1</span></div>' +
          '<div class="chip-verdict">' + slot("Non-volatile memory", "[ ? Memory Nature ]", reveal) + "</div>" +
          '<small>Retains data permanently</small>' +
          "</div>" +
          "</div>" +
          "</div>"
        );

      case 4: // CLI vs GUI
        return (
          '<div class="schem schem-split2">' +
          '<div class="ui-mock cli-mock' + statusClass(0, matched, reveal) + '">' +
          '<div class="mock-bar"><span></span><span></span><span></span></div>' +
          '<div class="cli-screen"><code>$ ls -la /kernel<br>&gt; executing...<span class="blink">_</span></code></div>' +
          '<div class="split-title">' + slot("Command-Line Interface (CLI)", "[ ? Text Commands UI ]", reveal) + "</div>" +
          "</div>" +
          '<div class="ui-mock gui-mock' + statusClass(1, matched, reveal) + '">' +
          '<div class="mock-bar"><span></span><span></span><span></span></div>' +
          '<div class="gui-screen"><div class="gui-icon">📁</div><div class="gui-icon">⚙️</div><div class="gui-cursor">↖</div></div>' +
          '<div class="split-title">' + slot("Graphical User Interface (GUI)", "[ ? Windows & Icons UI ]", reveal) + "</div>" +
          "</div>" +
          "</div>"
        );

      case 5: // 6 Types of System Calls
        var scItems = [
          { code: "P", text: "Process Control", icon: "⚡" },
          { code: "F", text: "File Manipulation", icon: "📄" },
          { code: "D", text: "Device Manipulation", icon: "🔌" },
          { code: "I", text: "Information Maintenance", icon: "🕒" },
          { code: "C", text: "Communications", icon: "🔗" },
          { code: "P", text: "Protection", icon: "🛡️" }
        ];
        var scHtml = scItems
          .map(function (it, i) {
            return (
              '<div class="hex-card' + statusClass(i, matched, reveal) + '">' +
              '<span class="hex-icon">' + it.icon + "</span>" +
              '<div class="hex-label">' + slot(it.text, "[ " + (i + 1) + " · " + it.code + "... ]", reveal) + "</div>" +
              "</div>"
            );
          })
          .join("");
        return (
          '<div class="schem">' +
          '<div class="schem-caption">Kernel Service Gateways (P · F · D · I · C · P)</div>' +
          '<div class="hex-grid6">' + scHtml + "</div>" +
          "</div>"
        );

      case 6: // What is a system call?
        return (
          '<div class="schem schem-bridge">' +
          '<div class="bridge-box user-box"><strong>User Application</strong><small>User Mode</small></div>' +
          '<div class="bridge-connector' + statusClass(0, matched, reveal) + '">' +
          '<div class="bridge-pill">SYSTEM CALL</div>' +
          '<div class="bridge-line">⟶ trap / API ⟶</div>' +
          '<div class="bridge-def">' + slot("Provides an interface to OS services", "[ ? Role of System Call ]", reveal) + "</div>" +
          "</div>" +
          '<div class="bridge-box kernel-box"><strong>OS Services</strong><small>Kernel Mode</small></div>' +
          "</div>"
        );

      case 7: // 4 OS Structures
        var structs = [
          { tag: "01 · Monolithic", name: "Simple Structure", viz: "▭" },
          { tag: "02 · Tiered Rings", name: "Layered Structure", viz: "☰" },
          { tag: "03 · Minimal Core", name: "Microkernel Structure", viz: "◉" },
          { tag: "04 · Loadable Modules", name: "Modular Structure", viz: "❖" }
        ];
        return (
          '<div class="schem">' +
          '<div class="schem-caption">4 Kernel Structural Blueprints (S · L · M · M)</div>' +
          '<div class="quad-grid">' +
          structs
            .map(function (s, i) {
              return (
                '<div class="quad-card' + statusClass(i, matched, reveal) + '">' +
                '<div class="quad-viz">' + s.viz + "</div>" +
                '<small>' + s.tag + "</small>" +
                '<strong>' + slot(s.name, "[ ? Structure " + (i + 1) + " ]", reveal) + "</strong>" +
                "</div>"
              );
            })
            .join("") +
          "</div>" +
          "</div>"
        );

      case 8: // 5 States of a Process
        return (
          '<div class="schem schem-states">' +
          '<div class="schem-caption">Process Lifecycle State Machine</div>' +
          '<div class="state-machine">' +
          '<div class="state-row top-row">' +
          '<div class="p-state s-new' + statusClass(0, matched, reveal) + '"><small>1</small>' + slot("New", "[ 1 ]", reveal) + "</div>" +
          '<span class="s-arr">→</span>' +
          '<div class="p-state s-ready' + statusClass(1, matched, reveal) + '"><small>2</small>' + slot("Ready", "[ 2 ]", reveal) + "</div>" +
          '<span class="s-arr">⇄</span>' +
          '<div class="p-state s-run' + statusClass(2, matched, reveal) + '"><small>3</small>' + slot("Running", "[ 3 ]", reveal) + "</div>" +
          '<span class="s-arr">→</span>' +
          '<div class="p-state s-term' + statusClass(4, matched, reveal) + '"><small>5</small>' + slot("Terminated", "[ 5 ]", reveal) + "</div>" +
          "</div>" +
          '<div class="state-row bottom-row">' +
          '<span class="s-loop">↖ I/O Done —</span>' +
          '<div class="p-state s-wait' + statusClass(3, matched, reveal) + '"><small>4</small>' + slot("Waiting", "[ 4 ]", reveal) + "</div>" +
          '<span class="s-loop">— I/O Wait ↙</span>' +
          "</div>" +
          "</div>" +
          "</div>"
        );

      case 9: // IPC: Shared Memory vs Message Passing
        return (
          '<div class="schem schem-split2">' +
          '<div class="ipc-card' + statusClass(0, matched, reveal) + '">' +
          '<div class="ipc-diagram">' +
          '<span class="proc-pill">Process A</span>' +
          '<span class="shared-zone">⇄ Common RAM Block ⇄</span>' +
          '<span class="proc-pill">Process B</span>' +
          "</div>" +
          '<div class="split-title">' + slot("Shared Memory", "[ ? IPC Model 1 ]", reveal) + "</div>" +
          "</div>" +
          '<div class="ipc-card' + statusClass(1, matched, reveal) + '">' +
          '<div class="ipc-diagram">' +
          '<span class="proc-pill">Process A</span>' +
          '<span class="msg-zone">✉ send() → Kernel → recv() ✉</span>' +
          '<span class="proc-pill">Process B</span>' +
          "</div>" +
          '<div class="split-title">' + slot("Message Passing", "[ ? IPC Model 2 ]", reveal) + "</div>" +
          "</div>" +
          "</div>"
        );

      case 10: // PCB
        return (
          '<div class="schem">' +
          '<div class="pcb-record' + statusClass(0, matched, reveal) + '">' +
          '<div class="pcb-header"><span>PCB // PID #4092</span><span>KERNEL RECORD</span></div>' +
          '<div class="pcb-fields">' +
          '<span>Process State</span><span>Program Counter</span><span>CPU Registers</span><span>Memory Limits</span>' +
          "</div>" +
          '<div class="pcb-footer">' +
          slot("Data structure containing information about a process", "[ ? Exact Definition of PCB ]", reveal) +
          "</div>" +
          "</div>" +
          "</div>"
        );

      case 11: // User Threads vs Kernel Threads
        return (
          '<div class="schem schem-levels">' +
          '<div class="level-band user-band' + statusClass(0, matched, reveal) + '">' +
          '<div class="wave-threads"><span>∿ T1</span><span>∿ T2</span><span>∿ T3</span></div>' +
          '<div class="band-info"><strong>' + slot("User Threads", "[ ? Above Kernel ]", reveal) + '</strong><small>Managed in User Space</small></div>' +
          "</div>" +
          '<div class="kernel-divider"><span>USER / KERNEL BOUNDARY</span></div>' +
          '<div class="level-band kernel-band' + statusClass(1, matched, reveal) + '">' +
          '<div class="wave-threads"><span>⚙ K1</span><span>⚙ K2</span></div>' +
          '<div class="band-info"><strong>' + slot("Kernel Threads", "[ ? Inside OS Core ]", reveal) + '</strong><small>Managed Directly by OS Kernel</small></div>' +
          "</div>" +
          "</div>"
        );

      case 12: // 4 Multithreading Models
        var models = [
          { ratio: "U U U → K", name: "Many-to-One Model" },
          { ratio: "U→K · U→K", name: "One-to-One Model" },
          { ratio: "U U U ⇄ K K", name: "Many-to-Many Model" },
          { ratio: "M:M + Bound 1:1", name: "Two-Level Model" }
        ];
        return (
          '<div class="schem">' +
          '<div class="schem-caption">User-to-Kernel Thread Mapping Topologies</div>' +
          '<div class="quad-grid">' +
          models
            .map(function (m, i) {
              return (
                '<div class="quad-card' + statusClass(i, matched, reveal) + '">' +
                '<code class="ratio-badge">' + m.ratio + "</code>" +
                '<strong>' + slot(m.name, "[ ? Model " + (i + 1) + " ]", reveal) + "</strong>" +
                "</div>"
              );
            })
            .join("") +
          "</div>" +
          "</div>"
        );

      case 13: // What is a thread?
        return (
          '<div class="schem">' +
          '<div class="thread-atom' + statusClass(0, matched, reveal) + '">' +
          '<div class="atom-ring"><span class="atom-wave">∿∿∿</span></div>' +
          '<div class="atom-meta"><span>Thread ID · PC · Registers · Stack</span></div>' +
          '<div class="atom-def">' + slot("Basic unit of CPU utilization", "[ ? Core Definition of a Thread ]", reveal) + "</div>" +
          "</div>" +
          "</div>"
        );

      case 14: // Process vs Thread
        return (
          '<div class="schem">' +
          '<div class="proc-container' + statusClass(0, matched, reveal) + '">' +
          '<div class="proc-shell-head">' +
          '<span class="tag-pill">PROCESS</span> ' +
          slot("An executing program", "[ ? What is a Process ]", reveal) +
          "</div>" +
          '<div class="inner-threads' + statusClass(1, matched, reveal) + '">' +
          '<div class="inner-t-pills"><span>∿ Thread 1</span><span>∿ Thread 2</span><span>∿ Thread 3</span></div>' +
          '<div class="inner-t-def">' +
          slot("Basic unit of CPU utilization within a process", "[ ? What is a Thread inside it ]", reveal) +
          "</div>" +
          "</div>" +
          "</div>" +
          "</div>"
        );

      case 15: // 3 Critical-Section Requirements
        var locks = [
          { icon: "🔒", hint: "Only ONE inside at a time", name: "Mutual Exclusion" },
          { icon: "⏩", hint: "No unjustified delay when empty", name: "Progress" },
          { icon: "⏳", hint: "Finite wait turn limit", name: "Bounded Waiting" }
        ];
        return (
          '<div class="schem">' +
          '<div class="schem-caption">3 Safeguards of Critical Section (M · P · B)</div>' +
          '<div class="tri-locks">' +
          locks
            .map(function (l, i) {
              return (
                '<div class="lock-pillar' + statusClass(i, matched, reveal) + '">' +
                '<div class="lock-glyph">' + l.icon + "</div>" +
                '<strong>' + slot(l.name, "[ ? Rule " + (i + 1) + " ]", reveal) + "</strong>" +
                "<small>" + l.hint + "</small>" +
                "</div>"
              );
            })
            .join("") +
          "</div>" +
          "</div>"
        );

      case 16: // 4 Methods for Handling Deadlocks
        var dl = [
          { phase: "Before · Break Condition", name: "Deadlock Prevention" },
          { phase: "Before · Safe State Check", name: "Deadlock Avoidance" },
          { phase: "After · Find & Resolve", name: "Deadlock Detection and Recovery" },
          { phase: "Pragmatic · Ostrich Policy", name: "Ignore the Problem" }
        ];
        return (
          '<div class="schem">' +
          '<div class="schem-caption">4 Deadlock Defense Strategies</div>' +
          '<div class="quad-grid">' +
          dl
            .map(function (d, i) {
              return (
                '<div class="quad-card' + statusClass(i, matched, reveal) + '">' +
                "<small>" + d.phase + "</small>" +
                '<strong>' + slot(d.name, "[ ? Strategy " + (i + 1) + " ]", reveal) + "</strong>" +
                "</div>"
              );
            })
            .join("") +
          "</div>" +
          "</div>"
        );

      case 17: // Semaphore
        return (
          '<div class="schem">' +
          '<div class="sema-gate' + statusClass(0, matched, reveal) + '">' +
          '<div class="sema-lights"><span class="l-red"></span><span class="l-amber"></span><span class="l-green"></span></div>' +
          '<div class="sema-ops"><code>wait(S)</code> <span>S = 1</span> <code>signal(S)</code></div>' +
          '<div class="sema-def">' +
          slot("Synchronization tool used to control access to shared resources", "[ ? Purpose & Definition of Semaphore ]", reveal) +
          "</div>" +
          "</div>" +
          "</div>"
        );

      case 18: // Preemptive vs Nonpreemptive
        return (
          '<div class="schem schem-split2">' +
          '<div class="sched-mode-card' + statusClass(0, matched, reveal) + '">' +
          '<div class="timeline-bar"><span class="seg-a">P1</span><span class="seg-int">⚡ Interrupt!</span><span class="seg-b">P2</span></div>' +
          '<div class="split-title">' + slot("Preemptive Scheduling", "[ ? Interruptible Type ]", reveal) + "</div>" +
          "<small>OS can forcibly switch CPU away</small>" +
          "</div>" +
          '<div class="sched-mode-card' + statusClass(1, matched, reveal) + '">' +
          '<div class="timeline-bar"><span class="seg-full">P1 Runs Until Completion / Wait</span></div>' +
          '<div class="split-title">' + slot("Nonpreemptive Scheduling", "[ ? Continuous Type ]", reveal) + "</div>" +
          "<small>Process keeps CPU voluntarily</small>" +
          "</div>" +
          "</div>"
        );

      case 19: // 6 CPU Scheduling Algorithms
        var algs = [
          { tag: "FIFO Order", name: "First-Come, First-Served (FCFS)" },
          { tag: "Min Burst", name: "Shortest-Job-First (SJF)" },
          { tag: "Rank Weight", name: "Priority Scheduling" },
          { tag: "Time Quantum", name: "Round-Robin (RR)" },
          { tag: "Fixed Queues", name: "Multilevel Queue Scheduling" },
          { tag: "Adaptive Queues", name: "Multilevel Feedback Queue" }
        ];
        return (
          '<div class="schem">' +
          '<div class="schem-caption">6 CPU Scheduling Algorithms</div>' +
          '<div class="hex-grid6">' +
          algs
            .map(function (a, i) {
              return (
                '<div class="hex-card' + statusClass(i, matched, reveal) + '">' +
                '<small class="alg-tag">' + a.tag + "</small>" +
                '<div class="hex-label">' + slot(a.name, "[ Algorithm " + (i + 1) + " ]", reveal) + "</div>" +
                "</div>"
              );
            })
            .join("") +
          "</div>" +
          "</div>"
        );

      case 20: // What is CPU scheduling?
        return (
          '<div class="schem schem-bridge">' +
          '<div class="queue-strip"><span>P4</span><span>P3</span><span>P2</span><span class="picked">P1</span><small>Ready Queue</small></div>' +
          '<div class="bridge-connector' + statusClass(0, matched, reveal) + '">' +
          '<div class="bridge-pill">SCHEDULER</div>' +
          '<div class="bridge-def">' + slot("Selecting a process from the ready queue to execute", "[ ? Action of CPU Scheduler ]", reveal) + "</div>" +
          "</div>" +
          '<div class="bridge-box kernel-box"><strong>CPU CORE</strong><small>Execute</small></div>' +
          "</div>"
        );

      case 21: // 5 CPU Scheduling Criteria
        var crit = [
          { dir: "↑ MAX", name: "CPU Utilization" },
          { dir: "↑ MAX", name: "Throughput" },
          { dir: "↓ MIN", name: "Turnaround Time" },
          { dir: "↓ MIN", name: "Waiting Time" },
          { dir: "↓ MIN", name: "Response Time" }
        ];
        return (
          '<div class="schem">' +
          '<div class="schem-caption">2 Maximize Gains (↑) + 3 Minimize Delays (↓)</div>' +
          '<div class="criteria-bars">' +
          crit
            .map(function (c, i) {
              var isMax = i < 2;
              return (
                '<div class="crit-row ' + (isMax ? "is-max" : "is-min") + statusClass(i, matched, reveal) + '">' +
                '<span class="crit-dir">' + c.dir + "</span>" +
                '<strong class="crit-name">' + slot(c.name, "[ ? Metric " + (i + 1) + " ]", reveal) + "</strong>" +
                "</div>"
              );
            })
            .join("") +
          "</div>" +
          "</div>"
        );

      default:
        return "";
    }
  };
})();
