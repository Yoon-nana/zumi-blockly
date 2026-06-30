(function () {
  const colour = "#8e44ad";

  Blockly.Blocks.zumi_wait = {
    init() {
      this.appendDummyInput()
        .appendField("wait")
        .appendField(new Blockly.FieldNumber(1, 0, 60, 0.1), "SECONDS")
        .appendField("sec");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour("#fbbc04");
      this.setTooltip("지정한 시간만큼 기다립니다.");
    },
  };

  Blockly.Blocks.zumi_draw_text = {
    init() {
      this.appendDummyInput()
        .appendField("draw text")
        .appendField(new Blockly.FieldTextInput("Hello Zumi!"), "TEXT");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour("#9bd5e8");
      this.setTooltip("주미 화면에 문자를 표시합니다.");
    },
  };

  Blockly.Blocks.zumi_show_eyes = {
    init() {
      this.appendDummyInput()
        .appendField("show eyes")
        .appendField(new Blockly.FieldDropdown([
          ["happy", "happy"],
          ["sad", "sad"],
          ["angry", "angry"],
          ["blink", "blink"],
        ]), "EYES");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(colour);
      this.setTooltip("주미 화면에 눈 표정을 표시합니다.");
    },
  };

  Blockly.Blocks.zumi_eye_expression = {
    init() {
      this.appendDummyInput()
        .appendField("show")
        .appendField(new Blockly.FieldDropdown([
          ["sad", "sad"],
          ["closed", "closed"],
          ["sleepy", "sleepy"],
          ["happy", "happy"],
          ["glimmer", "glimmer"],
          ["blinking", "blinking"],
          ["angry", "angry"],
          ["open", "open"],
        ]), "EYES")
        .appendField("eyes");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour("#9bd5e8");
      this.setTooltip("주미 눈 표정을 선택해서 표시합니다.");
    },
  };

  [
    ["zumi_sad_eyes", "sad"],
    ["zumi_closed_eyes", "closed"],
    ["zumi_sleepy_eyes", "sleepy"],
    ["zumi_happy_eyes", "happy"],
    ["zumi_glimmer_eyes", "glimmer"],
    ["zumi_blinking_eyes", "blinking"],
    ["zumi_angry_eyes", "angry"],
    ["zumi_open_eyes", "open"],
  ].forEach(([type, label]) => {
    Blockly.Blocks[type] = {
      init() {
        this.appendDummyInput().appendField(label).appendField("eyes");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour("#9bd5e8");
        this.setTooltip(`${label} 눈 표정을 표시합니다.`);
      },
    };
  });

  Blockly.Blocks.zumi_play_sound = {
    init() {
      this.appendDummyInput()
        .appendField("play sound")
        .appendField(new Blockly.FieldDropdown([
          ["beep", "beep"],
          ["success", "success"],
          ["warning", "warning"],
          ["hello", "hello"],
        ]), "SOUND");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour("#d94aa2");
      this.setTooltip("소리를 재생합니다.");
    },
  };

  Blockly.Blocks.zumi_play_note = {
    init() {
      this.appendDummyInput()
        .appendField("play")
        .appendField(new Blockly.FieldDropdown([
          ["C2", "C2"],
          ["D2", "D2"],
          ["E2", "E2"],
          ["F2", "F2"],
          ["G2", "G2"],
          ["A2", "A2"],
          ["B2", "B2"],
          ["C3", "C3"],
        ]), "NOTE")
        .appendField("for")
        .appendField(new Blockly.FieldNumber(1000, 0, 10000, 50), "MS")
        .appendField("milliseconds");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour("#d94aa2");
      this.setTooltip("지정한 음을 지정 시간 동안 재생합니다.");
    },
  };

  Blockly.Blocks.zumi_sound_effect = {
    init() {
      this.appendDummyInput()
        .appendField(new Blockly.FieldDropdown([
          ["angry", "angry"],
          ["happy", "happy"],
          ["blink", "blink"],
          ["celebrate", "celebrate"],
          ["wake up", "wake_up"],
          ["desoriented", "desoriented"],
          ["oops front", "oops_front"],
          ["oops back", "oops_back"],
        ]), "EFFECT");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour("#d94aa2");
      this.setTooltip("주미 내장 효과음을 재생합니다.");
    },
  };
})();
