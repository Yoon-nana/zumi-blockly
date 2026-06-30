(function () {
  Blockly.Blocks.zumi_print = {
    init() {
      this.appendValueInput("VALUE").appendField("print");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour("#b7b7b7");
      this.setTooltip("값을 출력합니다.");
    },
  };

  Blockly.Blocks.zumi_console = {
    init() {
      this.appendValueInput("VALUE").appendField("console");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour("#b7b7b7");
      this.setTooltip("값을 콘솔에 출력합니다.");
    },
  };
})();
