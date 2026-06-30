(function () {
  const colour = "#8a60d1";

  Blockly.Blocks.zumi_led = {
    init() {
      this.appendDummyInput()
        .appendField("LED")
        .appendField(new Blockly.FieldDropdown([
          ["left", "left"],
          ["right", "right"],
          ["both", "both"],
        ]), "SIDE")
        .appendField(new Blockly.FieldColour("#ff0000"), "COLOR");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(colour);
      this.setTooltip("LED 색상을 설정합니다.");
    },
  };

  Blockly.Blocks.zumi_light = {
    init() {
      this.appendDummyInput()
        .appendField("light")
        .appendField(new Blockly.FieldDropdown([
          ["left", "left"],
          ["right", "right"],
          ["both", "both"],
        ]), "SIDE")
        .appendField(new Blockly.FieldDropdown([
          ["on", "on"],
          ["off", "off"],
          ["blink", "blink"],
        ]), "MODE");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(colour);
      this.setTooltip("라이트를 켜거나 끄거나 깜빡입니다.");
    },
  };

  Blockly.Blocks.zumi_lights_off = {
    init() {
      this.appendDummyInput().appendField("lights off");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(colour);
      this.setTooltip("모든 라이트를 끕니다.");
    },
  };
})();
