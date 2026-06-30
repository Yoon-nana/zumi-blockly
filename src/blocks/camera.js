(function () {
  const colour = "#cf4b46";

  Blockly.Blocks.zumi_import_camera = {
    init() {
      this.appendDummyInput().appendField("import camera");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(colour);
      this.setTooltip("카메라 사용 준비 코드를 추가합니다.");
    },
  };

  Blockly.Blocks.zumi_start_camera = {
    init() {
      this.appendDummyInput().appendField("start camera");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(colour);
      this.setTooltip("카메라 스트림을 시작합니다.");
    },
  };

  Blockly.Blocks.zumi_close_camera = {
    init() {
      this.appendDummyInput().appendField("close camera");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(colour);
      this.setTooltip("카메라를 종료합니다.");
    },
  };

  Blockly.Blocks.zumi_take_photo = {
    init() {
      this.appendDummyInput().appendField("take picture");
      this.setOutput(true, "Image");
      this.setColour(colour);
      this.setTooltip("카메라로 사진을 찍고 이미지 값을 반환합니다.");
    },
  };

  Blockly.Blocks.zumi_show_image = {
    init() {
      this.appendValueInput("IMAGE")
        .setCheck("Image")
        .appendField("show image");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(colour);
      this.setTooltip("이미지를 화면에 표시합니다.");
    },
  };

  Blockly.Blocks.zumi_qr_message = {
    init() {
      this.appendDummyInput().appendField("get QR code message");
      this.setOutput(true, "String");
      this.setColour(colour);
      this.setTooltip("QR 코드 메시지를 읽습니다.");
    },
  };

  Blockly.Blocks.zumi_find_stop_sign = {
    init() {
      this.appendValueInput("IMAGE")
        .setCheck("Image")
        .appendField("find stop sign in");
      this.setOutput(true, "Boolean");
      this.setColour(colour);
      this.setTooltip("이미지에서 정지 표지판을 찾습니다.");
    },
  };

  Blockly.Blocks.zumi_find_face = {
    init() {
      this.appendValueInput("IMAGE")
        .setCheck("Image")
        .appendField("find face in");
      this.setOutput(true, "Boolean");
      this.setColour(colour);
      this.setTooltip("이미지에서 얼굴을 찾습니다.");
    },
  };

  Blockly.Blocks.zumi_predict_color = {
    init() {
      this.appendValueInput("IMAGE")
        .setCheck("Image")
        .appendField("predict color in");
      this.setOutput(true, "String");
      this.setColour(colour);
      this.setTooltip("이미지의 색상 라벨을 예측합니다.");
    },
  };
})();
