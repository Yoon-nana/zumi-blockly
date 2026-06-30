(function () {
  const colour = "#5ccfc2";

  Blockly.Blocks.zumi_train_knn = {
    init() {
      this.appendDummyInput().appendField("Train a KNN model");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour("#777777");
      this.setTooltip("색상/이미지 분류용 KNN 모델을 학습합니다.");
    },
  };

  Blockly.Blocks.zumi_get_model = {
    init() {
      this.appendDummyInput().appendField("Get model");
      this.setOutput(true, "Model");
      this.setColour(colour);
      this.setTooltip("학습된 모델을 가져옵니다.");
    },
  };

  Blockly.Blocks.zumi_predict_from_frame = {
    init() {
      this.appendValueInput("FRAME")
        .setCheck(["Image", "Frame"])
        .appendField("predict from frame");
      this.setOutput(true, "String");
      this.setColour(colour);
      this.setTooltip("카메라 프레임에서 라벨을 예측합니다.");
    },
  };
})();
