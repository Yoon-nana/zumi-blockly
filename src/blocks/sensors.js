(function () {
  const colour = "#ee9938";

  Blockly.Blocks.zumi_ir_read = {
    init() {
      this.appendDummyInput()
        .appendField("IR read")
        .appendField(new Blockly.FieldDropdown([
          ["front left", "front_left"],
          ["front right", "front_right"],
          ["back left", "back_left"],
          ["back right", "back_right"],
          ["bottom left", "bottom_left"],
          ["bottom right", "bottom_right"],
        ]), "SENSOR");
      this.setOutput(true, "Number");
      this.setColour(colour);
      this.setTooltip("선택한 IR 센서 값을 읽습니다.");
    },
  };

  Blockly.Blocks.zumi_gyro_angle = {
    init() {
      this.appendDummyInput()
        .appendField("gyro angle")
        .appendField(new Blockly.FieldDropdown([
          ["x", "x"],
          ["y", "y"],
          ["z", "z"],
        ]), "AXIS");
      this.setOutput(true, "Number");
      this.setColour(colour);
      this.setTooltip("자이로스코프 축 값을 읽습니다.");
    },
  };

  Blockly.Blocks.zumi_calibrate_gyro = {
    init() {
      this.appendDummyInput().appendField("calibrate gyro");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(colour);
      this.setTooltip("자이로스코프를 보정합니다.");
    },
  };

  Blockly.Blocks.zumi_reset_gyro = {
    init() {
      this.appendDummyInput().appendField("reset gyro");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(colour);
      this.setTooltip("자이로 값을 초기화합니다.");
    },
  };

  Blockly.Blocks.zumi_battery_voltage = {
    init() {
      this.appendDummyInput().appendField("get battery voltage");
      this.setOutput(true, "Number");
      this.setColour(colour);
      this.setTooltip("배터리 전압을 읽습니다.");
    },
  };

  Blockly.Blocks.zumi_battery_percentage = {
    init() {
      this.appendDummyInput().appendField("get battery percentage");
      this.setOutput(true, "Number");
      this.setColour(colour);
      this.setTooltip("배터리 잔량 퍼센트를 읽습니다.");
    },
  };
})();
