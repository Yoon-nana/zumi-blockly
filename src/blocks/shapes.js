(function () {
  const colour = "#5298dc";

  Blockly.Blocks.zumi_shape_turn = {
    init() {
      this.appendDummyInput()
        .appendField(new Blockly.FieldDropdown([
          ["left", "left"],
          ["right", "right"],
        ]), "DIRECTION")
        .appendField(new Blockly.FieldDropdown([
          ["triangle", "triangle"],
          ["square", "square"],
          ["rectangle", "rectangle"],
          ["circle", "circle"],
        ]), "SHAPE");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(colour);
      this.setTooltip("선택한 방향으로 기본 도형 주행을 실행합니다.");
    },
  };

  Blockly.Blocks.zumi_figure_eight = {
    init() {
      this.appendDummyInput().appendField("figure 8");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(colour);
      this.setTooltip("8자 모양으로 주행합니다.");
    },
  };

  Blockly.Blocks.zumi_j_turn = {
    init() {
      this.appendDummyInput().appendField("J-turn");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(colour);
      this.setTooltip("J-turn 주행을 실행합니다.");
    },
  };
})();
