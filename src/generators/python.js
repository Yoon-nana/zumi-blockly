(function () {
  const python = Blockly.Python;

  python.addReservedWords("zumi,time,camera");

  function statement(code) {
    return `${code}\n`;
  }

  python.forBlock.zumi_forward = function (block) {
    return statement(`zumi.forward(duration=${block.getFieldValue("SECONDS")}, speed=${block.getFieldValue("SPEED")})`);
  };

  python.forBlock.zumi_reverse = function (block) {
    return statement(`zumi.reverse(duration=${block.getFieldValue("SECONDS")}, speed=${block.getFieldValue("SPEED")})`);
  };

  python.forBlock.zumi_turn = function (block) {
    const direction = block.getFieldValue("DIRECTION");
    return statement(`zumi.turn_${direction}(degrees=${block.getFieldValue("DEGREES")})`);
  };

  python.forBlock.zumi_uturn = function (block) {
    return statement(`zumi.u_turn(direction="${block.getFieldValue("DIRECTION")}", speed=${block.getFieldValue("SPEED")})`);
  };

  python.forBlock.zumi_parallel_park = function (block) {
    return statement("zumi.parallel_park()");
  };

  python.forBlock.zumi_stop = function () {
    return statement("zumi.stop()");
  };

  python.forBlock.zumi_wait = function (block) {
    return statement(`time.sleep(${block.getFieldValue("SECONDS")})`);
  };

  python.forBlock.zumi_draw_text = function (block) {
    return statement(`zumi.screen.draw_text(${JSON.stringify(block.getFieldValue("TEXT"))})`);
  };

  python.forBlock.zumi_show_eyes = function (block) {
    return statement(`zumi.screen.show_eyes("${block.getFieldValue("EYES")}")`);
  };

  python.forBlock.zumi_eye_expression = function (block) {
    return statement(`zumi.screen.show_eyes("${block.getFieldValue("EYES")}")`);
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
  ].forEach(([type, expression]) => {
    python.forBlock[type] = function () {
      return statement(`zumi.screen.show_eyes("${expression}")`);
    };
  });

  python.forBlock.zumi_play_note = function (block) {
    return statement(`zumi.sound.play_note("${block.getFieldValue("NOTE")}", milliseconds=${block.getFieldValue("MS")})`);
  };

  python.forBlock.zumi_sound_effect = function (block) {
    return statement(`zumi.sound.${block.getFieldValue("EFFECT")}()`);
  };

  python.forBlock.zumi_play_sound = function (block) {
    return statement(`zumi.sound.play("${block.getFieldValue("SOUND")}")`);
  };

  python.forBlock.zumi_led = function (block) {
    return statement(`zumi.led.set("${block.getFieldValue("SIDE")}", "${block.getFieldValue("COLOR")}")`);
  };

  python.forBlock.zumi_light = function (block) {
    return statement(`zumi.lights.${block.getFieldValue("MODE")}("${block.getFieldValue("SIDE")}")`);
  };

  python.forBlock.zumi_lights_off = function () {
    return statement("zumi.lights.off()");
  };

  python.forBlock.zumi_shape_turn = function (block) {
    return statement(`zumi.shapes.${block.getFieldValue("SHAPE")}(direction="${block.getFieldValue("DIRECTION")}")`);
  };

  python.forBlock.zumi_figure_eight = function () {
    return statement("zumi.shapes.figure_eight()");
  };

  python.forBlock.zumi_j_turn = function () {
    return statement("zumi.shapes.j_turn()");
  };

  python.forBlock.zumi_ir_read = function (block) {
    return [`zumi.ir.read("${block.getFieldValue("SENSOR")}")`, python.ORDER_FUNCTION_CALL];
  };

  python.forBlock.zumi_gyro_angle = function (block) {
    return [`zumi.gyro.angle("${block.getFieldValue("AXIS")}")`, python.ORDER_FUNCTION_CALL];
  };

  python.forBlock.zumi_calibrate_gyro = function () {
    return statement("zumi.gyro.calibrate()");
  };

  python.forBlock.zumi_reset_gyro = function () {
    return statement("zumi.gyro.reset()");
  };

  python.forBlock.zumi_battery_voltage = function () {
    return ["zumi.battery.voltage()", python.ORDER_FUNCTION_CALL];
  };

  python.forBlock.zumi_battery_percentage = function () {
    return ["zumi.battery.percentage()", python.ORDER_FUNCTION_CALL];
  };

  python.forBlock.zumi_import_camera = function () {
    return statement("camera = zumi.camera.open()");
  };

  python.forBlock.zumi_start_camera = function () {
    return statement("camera.start()");
  };

  python.forBlock.zumi_close_camera = function () {
    return statement("camera.close()");
  };

  python.forBlock.zumi_take_photo = function () {
    return ["camera.take_photo()", python.ORDER_FUNCTION_CALL];
  };

  python.forBlock.zumi_show_image = function (block) {
    const image = python.valueToCode(block, "IMAGE", python.ORDER_NONE) || "image";
    return statement(`camera.show_image(${image})`);
  };

  python.forBlock.zumi_qr_message = function () {
    return ["camera.get_qr_code_message()", python.ORDER_FUNCTION_CALL];
  };

  python.forBlock.zumi_find_stop_sign = function (block) {
    const image = python.valueToCode(block, "IMAGE", python.ORDER_NONE) || "image";
    return [`camera.find_stop_sign(${image})`, python.ORDER_FUNCTION_CALL];
  };

  python.forBlock.zumi_find_face = function (block) {
    const image = python.valueToCode(block, "IMAGE", python.ORDER_NONE) || "image";
    return [`camera.find_face(${image})`, python.ORDER_FUNCTION_CALL];
  };

  python.forBlock.zumi_predict_color = function (block) {
    const image = python.valueToCode(block, "IMAGE", python.ORDER_NONE) || "image";
    return [`camera.predict_color(${image})`, python.ORDER_FUNCTION_CALL];
  };

  python.forBlock.zumi_train_knn = function () {
    return statement("model = zumi.ai.train_knn_model()");
  };

  python.forBlock.zumi_get_model = function () {
    return ["model", python.ORDER_ATOMIC];
  };

  python.forBlock.zumi_predict_from_frame = function (block) {
    const frame = python.valueToCode(block, "FRAME", python.ORDER_NONE) || "frame";
    return [`model.predict(${frame})`, python.ORDER_FUNCTION_CALL];
  };

  python.forBlock.zumi_print = function (block) {
    const value = python.valueToCode(block, "VALUE", python.ORDER_NONE) || "''";
    return statement(`print(${value})`);
  };

  python.forBlock.zumi_console = function (block) {
    const value = python.valueToCode(block, "VALUE", python.ORDER_NONE) || "''";
    return statement(`print(${value})`);
  };
})();
