(function () {
  const drivingColour = "#55b98d";

  Blockly.Blocks.zumi_forward = {
    init() {
      this.appendDummyInput()
        .appendField("forward")
        .appendField(new Blockly.FieldNumber(2, 0, 60, 0.1), "SECONDS")
        .appendField("sec speed")
        .appendField(new Blockly.FieldNumber(40, 0, 100, 1), "SPEED");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(drivingColour);
      this.setTooltip("지정한 시간과 속도로 앞으로 이동합니다.");
    },
  };

  Blockly.Blocks.zumi_reverse = {
    init() {
      this.appendDummyInput()
        .appendField("reverse")
        .appendField(new Blockly.FieldNumber(2, 0, 60, 0.1), "SECONDS")
        .appendField("sec speed")
        .appendField(new Blockly.FieldNumber(35, 0, 100, 1), "SPEED");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(drivingColour);
      this.setTooltip("지정한 시간과 속도로 뒤로 이동합니다.");
    },
  };

  Blockly.Blocks.zumi_turn = {
    init() {
      this.appendDummyInput()
        .appendField("turn")
        .appendField(new Blockly.FieldDropdown([
          ["left", "left"],
          ["right", "right"],
        ]), "DIRECTION")
        .appendField(new Blockly.FieldNumber(90, -360, 360, 1), "DEGREES")
        .appendField("degrees");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(drivingColour);
      this.setTooltip("왼쪽 또는 오른쪽으로 지정 각도만큼 회전합니다.");
    },
  };

  Blockly.Blocks.zumi_uturn = {
    init() {
      this.appendDummyInput()
        .appendField(new Blockly.FieldDropdown([
          ["left", "left"],
          ["right", "right"],
        ]), "DIRECTION")
        .appendField("U-turn with")
        .appendField(new Blockly.FieldNumber(25, 0, 100, 1), "SPEED");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(drivingColour);
      this.setTooltip("천천히 유턴합니다.");
    },
  };

  Blockly.Blocks.zumi_parallel_park = {
    init() {
      this.appendDummyInput().appendField("parallel park");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(drivingColour);
      this.setTooltip("평행주차 동작을 실행합니다.");
    },
  };

  Blockly.Blocks.zumi_stop = {
    init() {
      this.appendDummyInput().appendField("stop");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(drivingColour);
      this.setTooltip("주미를 정지합니다.");
    },
  };
})();
