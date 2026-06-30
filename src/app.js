(function () {
  const workspace = Blockly.inject("blocklyDiv", {
    toolbox: document.getElementById("toolbox"),
    trashcan: true,
    scrollbars: true,
    renderer: "zelos",
    theme: Blockly.Theme.defineTheme("zumiTheme", {
      base: Blockly.Themes.Classic,
      componentStyles: {
        workspaceBackgroundColour: "#fffaf0",
        toolboxBackgroundColour: "#1f2937",
        toolboxForegroundColour: "#fff",
        flyoutBackgroundColour: "#111827",
        flyoutForegroundColour: "#fff",
        scrollbarColour: "#ff9d6c",
        insertionMarkerColour: "#ff7a45",
      },
    }),
    grid: {
      spacing: 22,
      length: 3,
      colour: "#e8decc",
      snap: true,
    },
    zoom: {
      controls: true,
      wheel: true,
      startScale: 0.92,
      maxScale: 1.4,
      minScale: 0.55,
      scaleSpeed: 1.08,
    },
  });

  const codeOutput = document.getElementById("codeOutput");
  const lessonSelect = document.getElementById("lessonSelect");
  const lessonTag = document.getElementById("lessonTag");
  const missionTitle = document.getElementById("missionTitle");
  const missionBody = document.getElementById("missionBody");
  const missionChecks = document.getElementById("missionChecks");
  const canvas = document.getElementById("simCanvas");
  const ctx = canvas.getContext("2d");
  const simScreen = document.getElementById("simScreen");
  const simInfo = document.getElementById("simInfo");

  const sim = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    heading: 0,
    screen: "-",
    mood: "open",
    light: "#ff7a45",
    trail: [],
    runningToken: 0,
    message: "ready",
  };

  function updateCode() {
    let code = Blockly.Python.workspaceToCode(workspace).trim();
    if (!code) {
      code = "# 왼쪽에서 ZUMI 블록을 끌어와 조립해보세요.";
    } else {
      code = [
        "from zumi import Zumi",
        "import time",
        "",
        "zumi = Zumi()",
        "",
        code,
      ].join("\n");
    }
    codeOutput.textContent = code;
  }

  function renderLessons() {
    window.ZUMI_LESSONS.forEach((lesson) => {
      const option = document.createElement("option");
      option.value = lesson.id;
      option.textContent = lesson.label;
      lessonSelect.appendChild(option);
    });
    renderSelectedLesson();
  }

  function renderSelectedLesson() {
    const lesson = window.ZUMI_LESSONS.find((item) => item.id === lessonSelect.value) || window.ZUMI_LESSONS[0];
    lessonTag.textContent = lesson.tag;
    missionTitle.textContent = lesson.title;
    missionBody.textContent = lesson.body;
    missionChecks.replaceChildren(
      ...lesson.checks.map((check) => {
        const li = document.createElement("li");
        li.textContent = check;
        return li;
      }),
    );
  }

  function loadSquareDemo() {
    const xmlText = `
      <xml xmlns="https://developers.google.com/blockly/xml">
        <block type="zumi_calibrate_gyro" x="40" y="40">
          <next>
            <block type="controls_repeat_ext">
              <value name="TIMES">
                <shadow type="math_number">
                  <field name="NUM">4</field>
                </shadow>
              </value>
              <statement name="DO">
                <block type="zumi_forward">
                  <field name="SECONDS">2</field>
                  <field name="SPEED">40</field>
                  <next>
                    <block type="zumi_wait">
                      <field name="SECONDS">0.5</field>
                      <next>
                        <block type="zumi_turn">
                          <field name="DIRECTION">left</field>
                          <field name="DEGREES">90</field>
                        </block>
                      </next>
                    </block>
                  </next>
                </block>
              </statement>
            </block>
          </next>
        </block>
      </xml>`;
    workspace.clear();
    Blockly.Xml.domToWorkspace(Blockly.utils.xml.textToDom(xmlText), workspace);
    updateCode();
    resetSim();
  }

  function getNumber(block, fallback = 0) {
    if (!block) return fallback;
    if (block.type === "math_number") return Number(block.getFieldValue("NUM")) || fallback;
    const generated = Blockly.Python.blockToCode(block);
    const text = Array.isArray(generated) ? generated[0] : generated;
    const n = Number(String(text).replace(/[^\d.-]/g, ""));
    return Number.isFinite(n) ? n : fallback;
  }

  function getText(block, fallback = "") {
    if (!block) return fallback;
    if (block.type === "text") return block.getFieldValue("TEXT") || fallback;
    const generated = Blockly.Python.blockToCode(block);
    const text = Array.isArray(generated) ? generated[0] : generated;
    return String(text || fallback).replace(/^["']|["']$/g, "");
  }

  function walkSequence(block, actions = []) {
    let current = block;
    while (current) {
      actions.push(...blockToActions(current));
      current = current.getNextBlock();
    }
    return actions;
  }

  function blockToActions(block) {
    const type = block.type;
    if (type === "controls_repeat_ext") {
      const times = Math.max(0, Math.min(30, getNumber(block.getInputTargetBlock("TIMES"), 1)));
      const nested = walkSequence(block.getInputTargetBlock("DO"), []);
      return Array.from({ length: times }, () => nested).flat();
    }

    if (type === "controls_if") {
      return [
        { type: "note", text: "if 조건 확인" },
        ...walkSequence(block.getInputTargetBlock("DO0"), []),
      ];
    }

    if (type === "zumi_forward") {
      const seconds = Number(block.getFieldValue("SECONDS")) || 1;
      const speed = Number(block.getFieldValue("SPEED")) || 40;
      return [{ type: "move", distance: seconds * speed * 0.65, duration: Math.max(350, seconds * 450), label: "forward" }];
    }

    if (type === "zumi_reverse") {
      const seconds = Number(block.getFieldValue("SECONDS")) || 1;
      const speed = Number(block.getFieldValue("SPEED")) || 35;
      return [{ type: "move", distance: -seconds * speed * 0.65, duration: Math.max(350, seconds * 450), label: "reverse" }];
    }

    if (type === "zumi_turn") {
      const sign = block.getFieldValue("DIRECTION") === "left" ? -1 : 1;
      return [{ type: "turn", degrees: sign * (Number(block.getFieldValue("DEGREES")) || 90), duration: 500, label: "turn" }];
    }

    if (type === "zumi_uturn") {
      const sign = block.getFieldValue("DIRECTION") === "left" ? -1 : 1;
      return [{ type: "turn", degrees: sign * 180, duration: 700, label: "U-turn" }];
    }

    if (type === "zumi_parallel_park") {
      return [
        { type: "turn", degrees: 38, duration: 350, label: "parallel park" },
        { type: "move", distance: -28, duration: 450, label: "parallel park" },
        { type: "turn", degrees: -38, duration: 350, label: "parallel park" },
      ];
    }

    if (type === "zumi_stop") return [{ type: "note", text: "stop" }, { type: "wait", duration: 350 }];
    if (type === "zumi_wait") return [{ type: "wait", duration: Math.max(120, (Number(block.getFieldValue("SECONDS")) || 1) * 450) }];
    if (type === "zumi_calibrate_gyro") return [{ type: "note", text: "gyro calibrated" }];
    if (type === "zumi_reset_gyro") return [{ type: "note", text: "gyro reset" }];

    if (type === "zumi_shape_turn") {
      const direction = block.getFieldValue("DIRECTION") === "left" ? -1 : 1;
      const shape = block.getFieldValue("SHAPE");
      if (shape === "triangle") return polygonActions(3, direction);
      if (shape === "square") return polygonActions(4, direction);
      if (shape === "rectangle") return rectangleActions(direction);
      if (shape === "circle") return circleActions(direction);
    }

    if (type === "zumi_figure_eight") return [...circleActions(-1, 16), ...circleActions(1, 16)];
    if (type === "zumi_j_turn") {
      return [
        { type: "move", distance: 45, duration: 650, label: "J-turn" },
        ...circleActions(1, 8, 12),
      ];
    }

    if (type === "zumi_draw_text") return [{ type: "screen", text: block.getFieldValue("TEXT") || "message" }];
    if (type === "zumi_eye_expression") return [{ type: "eyes", mood: block.getFieldValue("EYES") }];
    if (type.endsWith("_eyes")) return [{ type: "eyes", mood: type.replace("zumi_", "").replace("_eyes", "") }];

    if (type === "zumi_play_note") return [{ type: "sound", text: `♪ ${block.getFieldValue("NOTE")}` }];
    if (type === "zumi_play_sound") return [{ type: "sound", text: block.getFieldValue("SOUND") }];
    if (type === "zumi_sound_effect") return [{ type: "sound", text: block.getFieldValue("EFFECT").replace("_", " ") }];

    if (type === "zumi_led") return [{ type: "light", color: block.getFieldValue("COLOR") }];
    if (type === "zumi_light") return [{ type: "note", text: `light ${block.getFieldValue("MODE")}` }];
    if (type === "zumi_lights_off") return [{ type: "light", color: "#cbd5e1" }];

    if (type === "zumi_start_camera") return [{ type: "screen", text: "CAM" }];
    if (type === "zumi_close_camera") return [{ type: "screen", text: "-" }];
    if (type === "zumi_take_photo") return [{ type: "screen", text: "PHOTO" }];
    if (type === "zumi_show_image") return [{ type: "screen", text: "IMAGE" }];
    if (type === "zumi_train_knn") return [{ type: "screen", text: "TRAIN" }];

    if (type === "text_print" || type === "zumi_print" || type === "zumi_console") {
      return [{ type: "note", text: getText(block.getInputTargetBlock("TEXT") || block.getInputTargetBlock("VALUE"), "console") }];
    }

    return [{ type: "note", text: type.replace("zumi_", "") }];
  }

  function polygonActions(sides, direction) {
    const turn = direction * (360 / sides);
    return Array.from({ length: sides }, () => [
      { type: "move", distance: 46, duration: 560, label: "shape" },
      { type: "turn", degrees: turn, duration: 360, label: "shape" },
    ]).flat();
  }

  function rectangleActions(direction) {
    return [
      { type: "move", distance: 62, duration: 650 },
      { type: "turn", degrees: direction * 90, duration: 360 },
      { type: "move", distance: 34, duration: 450 },
      { type: "turn", degrees: direction * 90, duration: 360 },
      { type: "move", distance: 62, duration: 650 },
      { type: "turn", degrees: direction * 90, duration: 360 },
      { type: "move", distance: 34, duration: 450 },
      { type: "turn", degrees: direction * 90, duration: 360 },
    ];
  }

  function circleActions(direction, steps = 18, stepDistance = 9) {
    return Array.from({ length: steps }, () => [
      { type: "move", distance: stepDistance, duration: 80 },
      { type: "turn", degrees: direction * (360 / steps), duration: 45 },
    ]).flat();
  }

  function workspaceToActions() {
    const blocks = workspace.getTopBlocks(true).filter((block) => !block.outputConnection);
    return blocks.flatMap((block) => walkSequence(block, []));
  }

  function resetSim() {
    sim.runningToken += 1;
    sim.x = canvas.width / 2;
    sim.y = canvas.height / 2;
    sim.heading = 0;
    sim.screen = "-";
    sim.mood = "open";
    sim.light = "#ff7a45";
    sim.trail = [{ x: sim.x, y: sim.y }];
    sim.message = "ready";
    drawSim();
  }

  function drawSim() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawGrid();
    drawTrail();
    drawCar();
    simScreen.textContent = `screen: ${sim.screen} / ${sim.mood} eyes`;
    simInfo.textContent = `x: ${Math.round(sim.x - canvas.width / 2)}, y: ${Math.round(canvas.height / 2 - sim.y)}, angle: ${Math.round(normalize(sim.heading))}° · ${sim.message}`;
  }

  function drawGrid() {
    ctx.save();
    ctx.strokeStyle = "#edf1f4";
    ctx.lineWidth = 1;
    for (let x = 0; x <= canvas.width; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y <= canvas.height; y += 20) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawTrail() {
    if (sim.trail.length < 2) return;
    ctx.save();
    ctx.strokeStyle = "#ff9d6c";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(sim.trail[0].x, sim.trail[0].y);
    sim.trail.forEach((point) => ctx.lineTo(point.x, point.y));
    ctx.stroke();
    ctx.restore();
  }

  function drawCar() {
    ctx.save();
    ctx.translate(sim.x, sim.y);
    ctx.rotate((sim.heading * Math.PI) / 180);

    ctx.shadowColor = "rgba(0,0,0,0.18)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;
    roundRect(-18, -26, 36, 52, 9, "#334155");
    ctx.shadowColor = "transparent";
    roundRect(-13, -20, 26, 14, 5, "#e0f2fe");
    roundRect(-11, 3, 22, 13, 4, "#111827");

    ctx.fillStyle = sim.light;
    ctx.beginPath();
    ctx.arc(-10, -23, 3, 0, Math.PI * 2);
    ctx.arc(10, -23, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 7px system-ui";
    ctx.textAlign = "center";
    ctx.fillText(screenShortText(), 0, 12);

    ctx.fillStyle = "#22c55e";
    ctx.beginPath();
    ctx.moveTo(0, -33);
    ctx.lineTo(-6, -23);
    ctx.lineTo(6, -23);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function roundRect(x, y, width, height, radius, fill) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.fill();
  }

  function screenShortText() {
    if (sim.screen && sim.screen !== "-") return String(sim.screen).slice(0, 6);
    const faces = {
      happy: "^_^",
      sad: "T_T",
      angry: "><",
      closed: "--",
      sleepy: "-_-",
      glimmer: "**",
      blinking: "o-",
      open: "oo",
    };
    return faces[sim.mood] || "oo";
  }

  function normalize(degrees) {
    return ((degrees % 360) + 360) % 360;
  }

  function nextFrame() {
    return new Promise((resolve) => requestAnimationFrame(resolve));
  }

  async function animateNumber(duration, update) {
    const start = performance.now();
    while (true) {
      const elapsed = performance.now() - start;
      const t = Math.min(1, elapsed / duration);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      update(eased);
      drawSim();
      if (t >= 1) break;
      await nextFrame();
    }
  }

  async function executeAction(action, token) {
    if (token !== sim.runningToken) return;
    if (action.type === "move") {
      const startX = sim.x;
      const startY = sim.y;
      const radians = (sim.heading * Math.PI) / 180;
      const dx = Math.sin(radians) * action.distance;
      const dy = -Math.cos(radians) * action.distance;
      sim.message = action.label || action.type;
      await animateNumber(action.duration, (t) => {
        sim.x = Math.max(18, Math.min(canvas.width - 18, startX + dx * t));
        sim.y = Math.max(26, Math.min(canvas.height - 26, startY + dy * t));
        const last = sim.trail[sim.trail.length - 1];
        if (!last || Math.hypot(last.x - sim.x, last.y - sim.y) > 2) sim.trail.push({ x: sim.x, y: sim.y });
      });
      return;
    }

    if (action.type === "turn") {
      const start = sim.heading;
      sim.message = action.label || "turn";
      await animateNumber(action.duration, (t) => {
        sim.heading = start + action.degrees * t;
      });
      return;
    }

    if (action.type === "wait") {
      sim.message = "wait";
      drawSim();
      await new Promise((resolve) => setTimeout(resolve, action.duration));
      return;
    }

    if (action.type === "screen") {
      sim.screen = action.text;
      sim.message = "screen";
      drawSim();
      await new Promise((resolve) => setTimeout(resolve, 250));
      return;
    }

    if (action.type === "eyes") {
      sim.mood = action.mood;
      sim.screen = "-";
      sim.message = "eyes";
      drawSim();
      await new Promise((resolve) => setTimeout(resolve, 250));
      return;
    }

    if (action.type === "sound") {
      sim.screen = action.text;
      sim.message = "sound";
      drawSim();
      await new Promise((resolve) => setTimeout(resolve, 350));
      return;
    }

    if (action.type === "light") {
      sim.light = action.color;
      sim.message = "light";
      drawSim();
      await new Promise((resolve) => setTimeout(resolve, 180));
      return;
    }

    sim.message = action.text || action.type;
    drawSim();
    await new Promise((resolve) => setTimeout(resolve, 180));
  }

  async function runSimulation() {
    const actions = workspaceToActions();
    resetSim();
    const token = sim.runningToken;
    if (!actions.length) {
      sim.message = "블록을 먼저 조립해줘";
      drawSim();
      return;
    }
    for (const action of actions) {
      if (token !== sim.runningToken) return;
      await executeAction(action, token);
    }
    sim.message = "done";
    drawSim();
  }

  document.getElementById("runSimBtn").addEventListener("click", runSimulation);
  document.getElementById("resetSimBtn").addEventListener("click", resetSim);
  document.getElementById("runDemoBtn").addEventListener("click", loadSquareDemo);
  document.getElementById("clearBtn").addEventListener("click", () => {
    workspace.clear();
    updateCode();
    resetSim();
  });
  document.getElementById("copyBtn").addEventListener("click", async () => {
    await navigator.clipboard.writeText(codeOutput.textContent);
  });
  lessonSelect.addEventListener("change", renderSelectedLesson);
  workspace.addChangeListener((event) => {
    if (!event.isUiEvent) updateCode();
  });

  renderLessons();
  updateCode();
  resetSim();
})();
