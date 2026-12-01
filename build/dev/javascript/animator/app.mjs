//# sourceMappingURL=app.mjs.map
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { Some, Option$None$const } from "../gleam_stdlib/gleam/option.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import { Library } from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import * as $evaluator from "./evaluator.mjs";
import { VInt } from "./evaluator.mjs";
import {
  Ok,
  toList,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
  divideFloat,
} from "./gleam.mjs";
import * as $mutable_dict from "./mutable_dict.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, drawings, current, naming_mode, name_input, code_open, error, shape_slider, shape_max, fill_hue, paint_bucket, eraser, wave, ink, style, speed, playing, controls_open, tools_tab, challenge_on, challenge_target, challenge_restore_source, challenge_best_ms, challenge_last_pct, challenge_elapsed_ms, notice) {
    super();
    this.source = source;
    this.drawings = drawings;
    this.current = current;
    this.naming_mode = naming_mode;
    this.name_input = name_input;
    this.code_open = code_open;
    this.error = error;
    this.shape_slider = shape_slider;
    this.shape_max = shape_max;
    this.fill_hue = fill_hue;
    this.paint_bucket = paint_bucket;
    this.eraser = eraser;
    this.wave = wave;
    this.ink = ink;
    this.style = style;
    this.speed = speed;
    this.playing = playing;
    this.controls_open = controls_open;
    this.tools_tab = tools_tab;
    this.challenge_on = challenge_on;
    this.challenge_target = challenge_target;
    this.challenge_restore_source = challenge_restore_source;
    this.challenge_best_ms = challenge_best_ms;
    this.challenge_last_pct = challenge_last_pct;
    this.challenge_elapsed_ms = challenge_elapsed_ms;
    this.notice = notice;
  }
}
export const Model$Model = (source, drawings, current, naming_mode, name_input, code_open, error, shape_slider, shape_max, fill_hue, paint_bucket, eraser, wave, ink, style, speed, playing, controls_open, tools_tab, challenge_on, challenge_target, challenge_restore_source, challenge_best_ms, challenge_last_pct, challenge_elapsed_ms, notice) =>
  new Model(source,
  drawings,
  current,
  naming_mode,
  name_input,
  code_open,
  error,
  shape_slider,
  shape_max,
  fill_hue,
  paint_bucket,
  eraser,
  wave,
  ink,
  style,
  speed,
  playing,
  controls_open,
  tools_tab,
  challenge_on,
  challenge_target,
  challenge_restore_source,
  challenge_best_ms,
  challenge_last_pct,
  challenge_elapsed_ms,
  notice);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$drawings = (value) => value.drawings;
export const Model$Model$1 = (value) => value.drawings;
export const Model$Model$current = (value) => value.current;
export const Model$Model$2 = (value) => value.current;
export const Model$Model$naming_mode = (value) => value.naming_mode;
export const Model$Model$3 = (value) => value.naming_mode;
export const Model$Model$name_input = (value) => value.name_input;
export const Model$Model$4 = (value) => value.name_input;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$5 = (value) => value.code_open;
export const Model$Model$error = (value) => value.error;
export const Model$Model$6 = (value) => value.error;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$7 = (value) => value.shape_slider;
export const Model$Model$shape_max = (value) => value.shape_max;
export const Model$Model$8 = (value) => value.shape_max;
export const Model$Model$fill_hue = (value) => value.fill_hue;
export const Model$Model$9 = (value) => value.fill_hue;
export const Model$Model$paint_bucket = (value) => value.paint_bucket;
export const Model$Model$10 = (value) => value.paint_bucket;
export const Model$Model$eraser = (value) => value.eraser;
export const Model$Model$11 = (value) => value.eraser;
export const Model$Model$wave = (value) => value.wave;
export const Model$Model$12 = (value) => value.wave;
export const Model$Model$ink = (value) => value.ink;
export const Model$Model$13 = (value) => value.ink;
export const Model$Model$style = (value) => value.style;
export const Model$Model$14 = (value) => value.style;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$15 = (value) => value.speed;
export const Model$Model$playing = (value) => value.playing;
export const Model$Model$16 = (value) => value.playing;
export const Model$Model$controls_open = (value) => value.controls_open;
export const Model$Model$17 = (value) => value.controls_open;
export const Model$Model$tools_tab = (value) => value.tools_tab;
export const Model$Model$18 = (value) => value.tools_tab;
export const Model$Model$challenge_on = (value) => value.challenge_on;
export const Model$Model$19 = (value) => value.challenge_on;
export const Model$Model$challenge_target = (value) => value.challenge_target;
export const Model$Model$20 = (value) => value.challenge_target;
export const Model$Model$challenge_restore_source = (value) =>
  value.challenge_restore_source;
export const Model$Model$21 = (value) => value.challenge_restore_source;
export const Model$Model$challenge_best_ms = (value) => value.challenge_best_ms;
export const Model$Model$22 = (value) => value.challenge_best_ms;
export const Model$Model$challenge_last_pct = (value) =>
  value.challenge_last_pct;
export const Model$Model$23 = (value) => value.challenge_last_pct;
export const Model$Model$challenge_elapsed_ms = (value) =>
  value.challenge_elapsed_ms;
export const Model$Model$24 = (value) => value.challenge_elapsed_ms;
export const Model$Model$notice = (value) => value.notice;
export const Model$Model$25 = (value) => value.notice;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class NewDrawing extends $CustomType {}
export const Msg$NewDrawing$const = new NewDrawing();
export const Msg$NewDrawing = () => Msg$NewDrawing$const;
export const Msg$isNewDrawing = (value) => value instanceof NewDrawing;

export class RenameDrawing extends $CustomType {}
export const Msg$RenameDrawing$const = new RenameDrawing();
export const Msg$RenameDrawing = () => Msg$RenameDrawing$const;
export const Msg$isRenameDrawing = (value) => value instanceof RenameDrawing;

export class SetNameInput extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetNameInput = ($0) => new SetNameInput($0);
export const Msg$isSetNameInput = (value) => value instanceof SetNameInput;
export const Msg$SetNameInput$0 = (value) => value[0];

export class CommitName extends $CustomType {}
export const Msg$CommitName$const = new CommitName();
export const Msg$CommitName = () => Msg$CommitName$const;
export const Msg$isCommitName = (value) => value instanceof CommitName;

export class CancelNaming extends $CustomType {}
export const Msg$CancelNaming$const = new CancelNaming();
export const Msg$CancelNaming = () => Msg$CancelNaming$const;
export const Msg$isCancelNaming = (value) => value instanceof CancelNaming;

export class NameKey extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$NameKey = ($0) => new NameKey($0);
export const Msg$isNameKey = (value) => value instanceof NameKey;
export const Msg$NameKey$0 = (value) => value[0];

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetShapeMax extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeMax = ($0) => new SetShapeMax($0);
export const Msg$isSetShapeMax = (value) => value instanceof SetShapeMax;
export const Msg$SetShapeMax$0 = (value) => value[0];

export class SetFillHue extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetFillHue = ($0) => new SetFillHue($0);
export const Msg$isSetFillHue = (value) => value instanceof SetFillHue;
export const Msg$SetFillHue$0 = (value) => value[0];

export class TogglePaintBucket extends $CustomType {}
export const Msg$TogglePaintBucket$const = new TogglePaintBucket();
export const Msg$TogglePaintBucket = () => Msg$TogglePaintBucket$const;
export const Msg$isTogglePaintBucket = (value) =>
  value instanceof TogglePaintBucket;

export class ToggleEraser extends $CustomType {}
export const Msg$ToggleEraser$const = new ToggleEraser();
export const Msg$ToggleEraser = () => Msg$ToggleEraser$const;
export const Msg$isToggleEraser = (value) => value instanceof ToggleEraser;

export class CanvasPaint extends $CustomType {
  constructor($0, $1) {
    super();
    this[0] = $0;
    this[1] = $1;
  }
}
export const Msg$CanvasPaint = ($0, $1) => new CanvasPaint($0, $1);
export const Msg$isCanvasPaint = (value) => value instanceof CanvasPaint;
export const Msg$CanvasPaint$0 = (value) => value[0];
export const Msg$CanvasPaint$1 = (value) => value[1];

export class AutoRandomFills extends $CustomType {}
export const Msg$AutoRandomFills$const = new AutoRandomFills();
export const Msg$AutoRandomFills = () => Msg$AutoRandomFills$const;
export const Msg$isAutoRandomFills = (value) =>
  value instanceof AutoRandomFills;

export class ClearFills extends $CustomType {}
export const Msg$ClearFills$const = new ClearFills();
export const Msg$ClearFills = () => Msg$ClearFills$const;
export const Msg$isClearFills = (value) => value instanceof ClearFills;

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class Pause extends $CustomType {}
export const Msg$Pause$const = new Pause();
export const Msg$Pause = () => Msg$Pause$const;
export const Msg$isPause = (value) => value instanceof Pause;

export class Play extends $CustomType {}
export const Msg$Play$const = new Play();
export const Msg$Play = () => Msg$Play$const;
export const Msg$isPlay = (value) => value instanceof Play;

export class Reset extends $CustomType {}
export const Msg$Reset$const = new Reset();
export const Msg$Reset = () => Msg$Reset$const;
export const Msg$isReset = (value) => value instanceof Reset;

export class ToggleWave extends $CustomType {}
export const Msg$ToggleWave$const = new ToggleWave();
export const Msg$ToggleWave = () => Msg$ToggleWave$const;
export const Msg$isToggleWave = (value) => value instanceof ToggleWave;

export class ToggleInk extends $CustomType {}
export const Msg$ToggleInk$const = new ToggleInk();
export const Msg$ToggleInk = () => Msg$ToggleInk$const;
export const Msg$isToggleInk = (value) => value instanceof ToggleInk;

export class SetStyle extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetStyle = ($0) => new SetStyle($0);
export const Msg$isSetStyle = (value) => value instanceof SetStyle;
export const Msg$SetStyle$0 = (value) => value[0];

export class ExportVideo extends $CustomType {}
export const Msg$ExportVideo$const = new ExportVideo();
export const Msg$ExportVideo = () => Msg$ExportVideo$const;
export const Msg$isExportVideo = (value) => value instanceof ExportVideo;

export class ToggleControls extends $CustomType {}
export const Msg$ToggleControls$const = new ToggleControls();
export const Msg$ToggleControls = () => Msg$ToggleControls$const;
export const Msg$isToggleControls = (value) => value instanceof ToggleControls;

export class SetToolsTab extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetToolsTab = ($0) => new SetToolsTab($0);
export const Msg$isSetToolsTab = (value) => value instanceof SetToolsTab;
export const Msg$SetToolsTab$0 = (value) => value[0];

export class StartChallenge extends $CustomType {}
export const Msg$StartChallenge$const = new StartChallenge();
export const Msg$StartChallenge = () => Msg$StartChallenge$const;
export const Msg$isStartChallenge = (value) => value instanceof StartChallenge;

export class LeaveChallenge extends $CustomType {}
export const Msg$LeaveChallenge$const = new LeaveChallenge();
export const Msg$LeaveChallenge = () => Msg$LeaveChallenge$const;
export const Msg$isLeaveChallenge = (value) => value instanceof LeaveChallenge;

export class CheckChallenge extends $CustomType {}
export const Msg$CheckChallenge$const = new CheckChallenge();
export const Msg$CheckChallenge = () => Msg$CheckChallenge$const;
export const Msg$isCheckChallenge = (value) => value instanceof CheckChallenge;

export class ChallengeTick extends $CustomType {}
export const Msg$ChallengeTick$const = new ChallengeTick();
export const Msg$ChallengeTick = () => Msg$ChallengeTick$const;
export const Msg$isChallengeTick = (value) => value instanceof ChallengeTick;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

/**
 * Fallback / New-drawing starter that uses the fill-hue control.
 * 
 * @ignore
 */
const filled_starter = "fn draw(shape_slider: Int) -> List(Path) {\n  [\n    Path(\n      FilledRect(Point(-180, -120), Point(180, 120), fill_hue),\n      0,\n      10,\n      3,\n    ),\n    Path(\n      GradientCircle(Point(0, 0), 70 + shape_slider / 2, fill_hue, fill_hue + 120),\n      4,\n      14,\n      2,\n    ),\n  ]\n}\n";

/**
 * Empty canvas used while attempting a replication challenge.
 * 
 * @ignore
 */
const challenge_blank = "fn draw(shape_slider: Int) -> List(Path) {\n  []\n}\n";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

export function init(_) {
  let $ = $data.load_library();
  let drawings = $.drawings;
  let current = $.current;
  let _block;
  let $1 = $data.source_of(drawings, current);
  if ($1 instanceof Ok) {
    let s = $1[0];
    _block = s;
  } else {
    _block = filled_starter;
  }
  let source = _block;
  return [
    new Model(
      source,
      drawings,
      current,
      "",
      "",
      true,
      Option$None$const,
      10,
      500,
      200,
      false,
      false,
      false,
      false,
      "classic",
      1.0,
      true,
      false,
      "play",
      false,
      "",
      "",
      0.0,
      0.0,
      0.0,
      Option$None$const,
    ),
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from((dispatch) => { return dispatch(new SetCode(source)); }),
          $List$Empty$const,
        ),
      ),
    ),
  ];
}

function format_pct(pct) {
  let $ = pct <= 0.0;
  if ($) {
    return "—";
  } else {
    let tenths = $float.round(pct * 10.0);
    let whole = globalThis.Math.trunc(tenths / 10);
    let frac = tenths % 10;
    return (($int.to_string(whole) + ".") + $int.to_string(frac)) + "%";
  }
}

function format_ms(ms) {
  let $ = ms <= 0.0;
  if ($) {
    return "—";
  } else {
    let cents = $float.round(ms / 10.0);
    let whole = globalThis.Math.trunc(cents / 100);
    let frac = cents % 100;
    let _block;
    let $1 = frac < 10;
    if ($1) {
      _block = "0" + $int.to_string(frac);
    } else {
      _block = $int.to_string(frac);
    }
    let frac_s = _block;
    return (($int.to_string(whole) + ".") + frac_s) + "s";
  }
}

function challenge_tick_effect() {
  return $effect.from(
    (dispatch) => {
      return $render.after(
        200,
        () => { return dispatch(Msg$ChallengeTick$const); },
      );
    },
  );
}

function run_source(shape_slider, fill_hue, source) {
  let frame = $builtins.global_frame();
  $mutable_dict.insert(frame, "fill_hue", new VInt(fill_hue));
  let $ = $parser.parse_program(source, frame);
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function persist(drawings, current) {
  return $data.save_library(new Library(drawings, current));
}

/**
 * Load source into CodeMirror and run SetCode so the canvas updates too.
 * 
 * @ignore
 */
function open_drawing(source) {
  return $effect.batch(
    listPrepend(
      $effect.from((_) => { return $render.clear_flood_fills(); }),
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from((dispatch) => { return dispatch(new SetCode(source)); }),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function blank_canvas() {
  return $effect.from(
    (_) => {
      $render.clear_flood_fills();
      $render.set_drawing($List$Empty$const);
      return $render.reset_clock();
    },
  );
}

function check_challenge_match(model) {
  let $ = model.challenge_on;
  if ($) {
    let pct = $render.score_challenge();
    let best = $render.get_challenge_best(model.challenge_target);
    let elapsed = $render.get_challenge_elapsed();
    let _block;
    let $1 = pct >= 70.0;
    if ($1) {
      _block = new Some(
        ((((("Matched " + format_pct(pct)) + " in ") + format_ms(elapsed)) + " (best ") + format_ms(
          best,
        )) + ")",
      );
    } else {
      _block = new Some(
        ("Match " + format_pct(pct)) + " — need 70%+ to stop the clock",
      );
    }
    let notice = _block;
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        best,
        pct,
        elapsed,
        notice,
      ),
      $effect.none(),
    ];
  } else {
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        new Some("Start a challenge first"),
      ),
      $effect.none(),
    ];
  }
}

function leave_challenge_run(model) {
  let _block;
  let $ = model.challenge_restore_source;
  if ($ === "") {
    _block = model.source;
  } else {
    _block = $;
  }
  let restore = _block;
  let model$1 = new Model(
    restore,
    model.drawings,
    model.current,
    model.naming_mode,
    model.name_input,
    true,
    model.error,
    model.shape_slider,
    model.shape_max,
    model.fill_hue,
    model.paint_bucket,
    model.eraser,
    model.wave,
    model.ink,
    model.style,
    model.speed,
    model.playing,
    model.controls_open,
    model.tools_tab,
    false,
    "",
    "",
    model.challenge_best_ms,
    0.0,
    0.0,
    new Some("Challenge canvas closed"),
  );
  return [
    model$1,
    $effect.batch(
      listPrepend(
        $effect.from((_) => { return $render.clear_challenge(); }),
        listPrepend(open_drawing(restore), $List$Empty$const),
      ),
    ),
  ];
}

function to_render_paths(paths) {
  return $list.map(paths, (p) => { return $render.render_path(p, "white"); });
}

function start_challenge_run(model) {
  let $ = model.current;
  if ($ === "") {
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        new Some("Save/open a named drawing before replicating"),
      ),
      $effect.none(),
    ];
  } else {
    let target = $;
    let $1 = run_source(model.shape_slider, model.fill_hue, model.source);
    if ($1 instanceof Ok) {
      let $2 = $1[0];
      if ($2 instanceof $Empty) {
        return [
          new Model(
            model.source,
            model.drawings,
            model.current,
            model.naming_mode,
            model.name_input,
            model.code_open,
            model.error,
            model.shape_slider,
            model.shape_max,
            model.fill_hue,
            model.paint_bucket,
            model.eraser,
            model.wave,
            model.ink,
            model.style,
            model.speed,
            model.playing,
            model.controls_open,
            model.tools_tab,
            model.challenge_on,
            model.challenge_target,
            model.challenge_restore_source,
            model.challenge_best_ms,
            model.challenge_last_pct,
            model.challenge_elapsed_ms,
            new Some("Drawing is empty — nothing to replicate"),
          ),
          $effect.none(),
        ];
      } else {
        let paths = $2;
        let best = $render.get_challenge_best(target);
        let restore = model.source;
        return [
          new Model(
            challenge_blank,
            model.drawings,
            model.current,
            model.naming_mode,
            model.name_input,
            false,
            Option$None$const,
            model.shape_slider,
            model.shape_max,
            model.fill_hue,
            model.paint_bucket,
            model.eraser,
            model.wave,
            model.ink,
            model.style,
            model.speed,
            model.playing,
            model.controls_open,
            model.tools_tab,
            true,
            target,
            restore,
            best,
            0.0,
            0.0,
            new Some(
              ("Replicate “" + target) + "” — hollow ghost is the target; Check at ≥70%",
            ),
          ),
          $effect.batch(
            listPrepend(
              $effect.from(
                (_) => {
                  $render.clear_flood_fills();
                  $render.start_challenge(to_render_paths(paths), target);
                  $render.set_drawing($List$Empty$const);
                  return $render.reset_clock();
                },
              ),
              listPrepend(
                $editor.mount(
                  challenge_blank,
                  (var0) => { return new SetCode(var0); },
                ),
                listPrepend(challenge_tick_effect(), $List$Empty$const),
              ),
            ),
          ),
        ];
      }
    } else {
      let msg = $1[0];
      return [
        new Model(
          model.source,
          model.drawings,
          model.current,
          model.naming_mode,
          model.name_input,
          model.code_open,
          new Some(msg),
          model.shape_slider,
          model.shape_max,
          model.fill_hue,
          model.paint_bucket,
          model.eraser,
          model.wave,
          model.ink,
          model.style,
          model.speed,
          model.playing,
          model.controls_open,
          model.tools_tab,
          model.challenge_on,
          model.challenge_target,
          model.challenge_restore_source,
          model.challenge_best_ms,
          model.challenge_last_pct,
          model.challenge_elapsed_ms,
          new Some("Fix the drawing first"),
        ),
        $effect.none(),
      ];
    }
  }
}

/**
 * Push paths but keep the current clock (used when the shape slider moves).
 * 
 * @ignore
 */
function update_drawing(paths) {
  return $effect.from(
    (_) => { return $render.set_drawing(to_render_paths(paths)); },
  );
}

/**
 * Re-evaluate draw at model.shape_slider and push paths without resetting
 * the clock (shape / max changes).
 * 
 * @ignore
 */
function apply_shape(model) {
  let $ = run_source(model.shape_slider, model.fill_hue, model.source);
  if ($ instanceof Ok) {
    let paths = $[0];
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        Option$None$const,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        model.notice,
      ),
      update_drawing(paths),
    ];
  } else {
    let msg = $[0];
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        new Some(msg),
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        model.notice,
      ),
      $effect.none(),
    ];
  }
}

function commit_naming(model) {
  let name = $string.trim(model.name_input);
  let $ = model.naming_mode;
  if (name === "") {
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        new Some("Type a name first"),
      ),
      $effect.none(),
    ];
  } else if ($ === "new") {
    let $1 = $data.has_name(model.drawings, name);
    if ($1) {
      return [
        new Model(
          model.source,
          model.drawings,
          model.current,
          model.naming_mode,
          model.name_input,
          model.code_open,
          model.error,
          model.shape_slider,
          model.shape_max,
          model.fill_hue,
          model.paint_bucket,
          model.eraser,
          model.wave,
          model.ink,
          model.style,
          model.speed,
          model.playing,
          model.controls_open,
          model.tools_tab,
          model.challenge_on,
          model.challenge_target,
          model.challenge_restore_source,
          model.challenge_best_ms,
          model.challenge_last_pct,
          model.challenge_elapsed_ms,
          new Some(("“" + name) + "” already exists"),
        ),
        $effect.none(),
      ];
    } else {
      let _block;
      let $2 = model.current;
      if ($2 === "") {
        _block = model.drawings;
      } else {
        let cur = $2;
        _block = $data.upsert(model.drawings, cur, model.source);
      }
      let drawings = _block;
      let drawings$1 = $data.upsert(drawings, name, filled_starter);
      persist(drawings$1, name);
      return [
        new Model(
          filled_starter,
          drawings$1,
          name,
          "",
          "",
          model.code_open,
          Option$None$const,
          model.shape_slider,
          model.shape_max,
          model.fill_hue,
          model.paint_bucket,
          model.eraser,
          model.wave,
          model.ink,
          model.style,
          model.speed,
          model.playing,
          model.controls_open,
          model.tools_tab,
          model.challenge_on,
          model.challenge_target,
          model.challenge_restore_source,
          model.challenge_best_ms,
          model.challenge_last_pct,
          model.challenge_elapsed_ms,
          new Some(("Created “" + name) + "”"),
        ),
        open_drawing(filled_starter),
      ];
    }
  } else if ($ === "rename") {
    let $1 = model.current;
    if ($1 === "") {
      return [
        new Model(
          model.source,
          model.drawings,
          model.current,
          "",
          model.name_input,
          model.code_open,
          model.error,
          model.shape_slider,
          model.shape_max,
          model.fill_hue,
          model.paint_bucket,
          model.eraser,
          model.wave,
          model.ink,
          model.style,
          model.speed,
          model.playing,
          model.controls_open,
          model.tools_tab,
          model.challenge_on,
          model.challenge_target,
          model.challenge_restore_source,
          model.challenge_best_ms,
          model.challenge_last_pct,
          model.challenge_elapsed_ms,
          new Some("Open a saved drawing to rename it"),
        ),
        $effect.none(),
      ];
    } else {
      let old = $1;
      let $2 = $data.rename(model.drawings, old, name);
      if ($2 instanceof Ok) {
        let drawings = $2[0];
        let drawings$1 = $data.upsert(drawings, name, model.source);
        persist(drawings$1, name);
        return [
          new Model(
            model.source,
            drawings$1,
            name,
            "",
            "",
            model.code_open,
            model.error,
            model.shape_slider,
            model.shape_max,
            model.fill_hue,
            model.paint_bucket,
            model.eraser,
            model.wave,
            model.ink,
            model.style,
            model.speed,
            model.playing,
            model.controls_open,
            model.tools_tab,
            model.challenge_on,
            model.challenge_target,
            model.challenge_restore_source,
            model.challenge_best_ms,
            model.challenge_last_pct,
            model.challenge_elapsed_ms,
            new Some(("Renamed to “" + name) + "”"),
          ),
          $effect.none(),
        ];
      } else {
        return [
          new Model(
            model.source,
            model.drawings,
            model.current,
            model.naming_mode,
            model.name_input,
            model.code_open,
            model.error,
            model.shape_slider,
            model.shape_max,
            model.fill_hue,
            model.paint_bucket,
            model.eraser,
            model.wave,
            model.ink,
            model.style,
            model.speed,
            model.playing,
            model.controls_open,
            model.tools_tab,
            model.challenge_on,
            model.challenge_target,
            model.challenge_restore_source,
            model.challenge_best_ms,
            model.challenge_last_pct,
            model.challenge_elapsed_ms,
            new Some(("“" + name) + "” already exists"),
          ),
          $effect.none(),
        ];
      }
    }
  } else {
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        "",
        "",
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        Option$None$const,
      ),
      $effect.none(),
    ];
  }
}

function leave_then(model, next) {
  let $ = leave_challenge_run(model);
  let left = $[0];
  let leave_fx = $[1];
  let $1 = next(left);
  let model2 = $1[0];
  let next_fx = $1[1];
  return [
    model2,
    $effect.batch(
      listPrepend(leave_fx, listPrepend(next_fx, $List$Empty$const)),
    ),
  ];
}

function switch_drawing(model, name) {
  let $ = model.challenge_on;
  if ($) {
    return leave_then(model, (m) => { return switch_drawing(m, name); });
  } else {
    let $1 = name === model.current;
    if ($1) {
      return [model, $effect.none()];
    } else {
      let $2 = $data.source_of(model.drawings, name);
      if ($2 instanceof Ok) {
        let source = $2[0];
        let _block;
        let $3 = model.current;
        if ($3 === "") {
          _block = model.drawings;
        } else {
          _block = $data.upsert(model.drawings, model.current, model.source);
        }
        let drawings = _block;
        persist(drawings, name);
        return [
          new Model(
            source,
            drawings,
            name,
            model.naming_mode,
            name,
            model.code_open,
            model.error,
            model.shape_slider,
            model.shape_max,
            model.fill_hue,
            model.paint_bucket,
            model.eraser,
            model.wave,
            model.ink,
            model.style,
            model.speed,
            model.playing,
            model.controls_open,
            model.tools_tab,
            model.challenge_on,
            model.challenge_target,
            model.challenge_restore_source,
            model.challenge_best_ms,
            model.challenge_last_pct,
            model.challenge_elapsed_ms,
            Option$None$const,
          ),
          open_drawing(source),
        ];
      } else {
        return [
          new Model(
            model.source,
            model.drawings,
            model.current,
            model.naming_mode,
            model.name_input,
            model.code_open,
            model.error,
            model.shape_slider,
            model.shape_max,
            model.fill_hue,
            model.paint_bucket,
            model.eraser,
            model.wave,
            model.ink,
            model.style,
            model.speed,
            model.playing,
            model.controls_open,
            model.tools_tab,
            model.challenge_on,
            model.challenge_target,
            model.challenge_restore_source,
            model.challenge_best_ms,
            model.challenge_last_pct,
            model.challenge_elapsed_ms,
            new Some("Couldn't open that drawing"),
          ),
          $effect.none(),
        ];
      }
    }
  }
}

/**
 * Push paths and restart the clock (used after code changes).
 * 
 * @ignore
 */
function animate_drawing(paths) {
  return $effect.from(
    (_) => {
      $render.set_drawing(to_render_paths(paths));
      return $render.reset_clock();
    },
  );
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let _block;
    let $ = model.challenge_on;
    if ($) {
      _block = new Model(
        text,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        model.notice,
      );
    } else {
      let $1 = model.current;
      if ($1 === "") {
        _block = new Model(
          text,
          model.drawings,
          model.current,
          model.naming_mode,
          model.name_input,
          model.code_open,
          model.error,
          model.shape_slider,
          model.shape_max,
          model.fill_hue,
          model.paint_bucket,
          model.eraser,
          model.wave,
          model.ink,
          model.style,
          model.speed,
          model.playing,
          model.controls_open,
          model.tools_tab,
          model.challenge_on,
          model.challenge_target,
          model.challenge_restore_source,
          model.challenge_best_ms,
          model.challenge_last_pct,
          model.challenge_elapsed_ms,
          model.notice,
        );
      } else {
        let drawings = $data.upsert(model.drawings, model.current, text);
        persist(drawings, model.current);
        _block = new Model(
          text,
          drawings,
          model.current,
          model.naming_mode,
          model.name_input,
          model.code_open,
          model.error,
          model.shape_slider,
          model.shape_max,
          model.fill_hue,
          model.paint_bucket,
          model.eraser,
          model.wave,
          model.ink,
          model.style,
          model.speed,
          model.playing,
          model.controls_open,
          model.tools_tab,
          model.challenge_on,
          model.challenge_target,
          model.challenge_restore_source,
          model.challenge_best_ms,
          model.challenge_last_pct,
          model.challenge_elapsed_ms,
          model.notice,
        );
      }
    }
    let model$1 = _block;
    if (text === "") {
      return [
        new Model(
          model$1.source,
          model$1.drawings,
          model$1.current,
          model$1.naming_mode,
          model$1.name_input,
          model$1.code_open,
          Option$None$const,
          model$1.shape_slider,
          model$1.shape_max,
          model$1.fill_hue,
          model$1.paint_bucket,
          model$1.eraser,
          model$1.wave,
          model$1.ink,
          model$1.style,
          model$1.speed,
          model$1.playing,
          model$1.controls_open,
          model$1.tools_tab,
          model$1.challenge_on,
          model$1.challenge_target,
          model$1.challenge_restore_source,
          model$1.challenge_best_ms,
          model$1.challenge_last_pct,
          model$1.challenge_elapsed_ms,
          model$1.notice,
        ),
        blank_canvas(),
      ];
    } else {
      let $1 = run_source(model$1.shape_slider, model$1.fill_hue, text);
      if ($1 instanceof Ok) {
        let paths = $1[0];
        return [
          new Model(
            model$1.source,
            model$1.drawings,
            model$1.current,
            model$1.naming_mode,
            model$1.name_input,
            model$1.code_open,
            Option$None$const,
            model$1.shape_slider,
            model$1.shape_max,
            model$1.fill_hue,
            model$1.paint_bucket,
            model$1.eraser,
            model$1.wave,
            model$1.ink,
            model$1.style,
            model$1.speed,
            model$1.playing,
            model$1.controls_open,
            model$1.tools_tab,
            model$1.challenge_on,
            model$1.challenge_target,
            model$1.challenge_restore_source,
            model$1.challenge_best_ms,
            model$1.challenge_last_pct,
            model$1.challenge_elapsed_ms,
            model$1.notice,
          ),
          animate_drawing(paths),
        ];
      } else {
        let msg$1 = $1[0];
        return [
          new Model(
            model$1.source,
            model$1.drawings,
            model$1.current,
            model$1.naming_mode,
            model$1.name_input,
            model$1.code_open,
            new Some(msg$1),
            model$1.shape_slider,
            model$1.shape_max,
            model$1.fill_hue,
            model$1.paint_bucket,
            model$1.eraser,
            model$1.wave,
            model$1.ink,
            model$1.style,
            model$1.speed,
            model$1.playing,
            model$1.controls_open,
            model$1.tools_tab,
            model$1.challenge_on,
            model$1.challenge_target,
            model$1.challenge_restore_source,
            model$1.challenge_best_ms,
            model$1.challenge_last_pct,
            model$1.challenge_elapsed_ms,
            model$1.notice,
          ),
          $effect.none(),
        ];
      }
    }
  } else if (msg instanceof SelectDrawing) {
    let name = msg[0];
    return switch_drawing(model, name);
  } else if (msg instanceof NewDrawing) {
    let $ = model.challenge_on;
    if ($) {
      return leave_then(
        model,
        (m) => {
          return [
            new Model(
              m.source,
              m.drawings,
              m.current,
              "new",
              "",
              m.code_open,
              m.error,
              m.shape_slider,
              m.shape_max,
              m.fill_hue,
              m.paint_bucket,
              m.eraser,
              m.wave,
              m.ink,
              m.style,
              m.speed,
              m.playing,
              m.controls_open,
              m.tools_tab,
              m.challenge_on,
              m.challenge_target,
              m.challenge_restore_source,
              m.challenge_best_ms,
              m.challenge_last_pct,
              m.challenge_elapsed_ms,
              Option$None$const,
            ),
            $effect.none(),
          ];
        },
      );
    } else {
      return [
        new Model(
          model.source,
          model.drawings,
          model.current,
          "new",
          "",
          model.code_open,
          model.error,
          model.shape_slider,
          model.shape_max,
          model.fill_hue,
          model.paint_bucket,
          model.eraser,
          model.wave,
          model.ink,
          model.style,
          model.speed,
          model.playing,
          model.controls_open,
          model.tools_tab,
          model.challenge_on,
          model.challenge_target,
          model.challenge_restore_source,
          model.challenge_best_ms,
          model.challenge_last_pct,
          model.challenge_elapsed_ms,
          Option$None$const,
        ),
        $effect.none(),
      ];
    }
  } else if (msg instanceof RenameDrawing) {
    let $ = model.current;
    if ($ === "") {
      return [
        new Model(
          model.source,
          model.drawings,
          model.current,
          model.naming_mode,
          model.name_input,
          model.code_open,
          model.error,
          model.shape_slider,
          model.shape_max,
          model.fill_hue,
          model.paint_bucket,
          model.eraser,
          model.wave,
          model.ink,
          model.style,
          model.speed,
          model.playing,
          model.controls_open,
          model.tools_tab,
          model.challenge_on,
          model.challenge_target,
          model.challenge_restore_source,
          model.challenge_best_ms,
          model.challenge_last_pct,
          model.challenge_elapsed_ms,
          new Some("Open a saved drawing to rename it"),
        ),
        $effect.none(),
      ];
    } else {
      let cur = $;
      return [
        new Model(
          model.source,
          model.drawings,
          model.current,
          "rename",
          cur,
          model.code_open,
          model.error,
          model.shape_slider,
          model.shape_max,
          model.fill_hue,
          model.paint_bucket,
          model.eraser,
          model.wave,
          model.ink,
          model.style,
          model.speed,
          model.playing,
          model.controls_open,
          model.tools_tab,
          model.challenge_on,
          model.challenge_target,
          model.challenge_restore_source,
          model.challenge_best_ms,
          model.challenge_last_pct,
          model.challenge_elapsed_ms,
          Option$None$const,
        ),
        $effect.none(),
      ];
    }
  } else if (msg instanceof SetNameInput) {
    let text = msg[0];
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        text,
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        model.notice,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof CommitName) {
    return commit_naming(model);
  } else if (msg instanceof CancelNaming) {
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        "",
        "",
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        Option$None$const,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof NameKey) {
    let key = msg[0];
    if (key === "Enter") {
      return commit_naming(model);
    } else if (key === "Escape") {
      return [
        new Model(
          model.source,
          model.drawings,
          model.current,
          "",
          "",
          model.code_open,
          model.error,
          model.shape_slider,
          model.shape_max,
          model.fill_hue,
          model.paint_bucket,
          model.eraser,
          model.wave,
          model.ink,
          model.style,
          model.speed,
          model.playing,
          model.controls_open,
          model.tools_tab,
          model.challenge_on,
          model.challenge_target,
          model.challenge_restore_source,
          model.challenge_best_ms,
          model.challenge_last_pct,
          model.challenge_elapsed_ms,
          Option$None$const,
        ),
        $effect.none(),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetShapeSlider) {
    let value = msg[0];
    return apply_shape(
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        model.error,
        $int.clamp(value, 0, model.shape_max),
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        model.notice,
      ),
    );
  } else if (msg instanceof SetShapeMax) {
    let max = msg[0];
    let shape_max = $int.max(1, max);
    let shape_slider = $int.clamp(model.shape_slider, 0, shape_max);
    return apply_shape(
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        model.error,
        shape_slider,
        shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        model.notice,
      ),
    );
  } else if (msg instanceof SetFillHue) {
    let hue = msg[0];
    return apply_shape(
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        $int.clamp(hue, 0, 360),
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        model.notice,
      ),
    );
  } else if (msg instanceof TogglePaintBucket) {
    let on = !model.paint_bucket;
    let _block;
    if (on) {
      _block = new Some(
        "Paint bucket on — pick a palette color, then click a pocket.",
      );
    } else {
      _block = new Some("Paint bucket off");
    }
    let notice = _block;
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        on,
        false,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        notice,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof ToggleEraser) {
    let on = !model.eraser;
    let _block;
    if (on) {
      _block = new Some(
        "Eraser on — click a filled shape or pocket to clear it.",
      );
    } else {
      _block = new Some("Eraser off");
    }
    let notice = _block;
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        false,
        on,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        notice,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof CanvasPaint) {
    let nx = msg[0];
    let ny = msg[1];
    let $ = model.paint_bucket;
    let $1 = model.eraser;
    if ($) {
      let h = $int.to_float(model.fill_hue);
      return [
        new Model(
          model.source,
          model.drawings,
          model.current,
          model.naming_mode,
          model.name_input,
          model.code_open,
          model.error,
          model.shape_slider,
          model.shape_max,
          model.fill_hue,
          model.paint_bucket,
          model.eraser,
          model.wave,
          model.ink,
          model.style,
          model.speed,
          model.playing,
          model.controls_open,
          model.tools_tab,
          model.challenge_on,
          model.challenge_target,
          model.challenge_restore_source,
          model.challenge_best_ms,
          model.challenge_last_pct,
          model.challenge_elapsed_ms,
          new Some("Filled with palette color"),
        ),
        $effect.from(
          (_) => { return $render.add_flood_fill(nx, ny, h, h, false); },
        ),
      ];
    } else if ($1) {
      return [
        new Model(
          model.source,
          model.drawings,
          model.current,
          model.naming_mode,
          model.name_input,
          model.code_open,
          model.error,
          model.shape_slider,
          model.shape_max,
          model.fill_hue,
          model.paint_bucket,
          model.eraser,
          model.wave,
          model.ink,
          model.style,
          model.speed,
          model.playing,
          model.controls_open,
          model.tools_tab,
          model.challenge_on,
          model.challenge_target,
          model.challenge_restore_source,
          model.challenge_best_ms,
          model.challenge_last_pct,
          model.challenge_elapsed_ms,
          new Some("Erased fill"),
        ),
        $effect.from((_) => { return $render.erase_flood_fill(nx, ny); }),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof AutoRandomFills) {
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        new Some(
          "Filled every interior pocket with a random gradient (one-time bake)",
        ),
      ),
      $effect.from((_) => { return $render.auto_random_flood_fills(0); }),
    ];
  } else if (msg instanceof ClearFills) {
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        new Some("Cleared paint-bucket fills"),
      ),
      $effect.from((_) => { return $render.clear_flood_fills(); }),
    ];
  } else if (msg instanceof SetSpeed) {
    let rate = msg[0];
    let model$1 = new Model(
      model.source,
      model.drawings,
      model.current,
      model.naming_mode,
      model.name_input,
      model.code_open,
      model.error,
      model.shape_slider,
      model.shape_max,
      model.fill_hue,
      model.paint_bucket,
      model.eraser,
      model.wave,
      model.ink,
      model.style,
      rate,
      model.playing,
      model.controls_open,
      model.tools_tab,
      model.challenge_on,
      model.challenge_target,
      model.challenge_restore_source,
      model.challenge_best_ms,
      model.challenge_last_pct,
      model.challenge_elapsed_ms,
      model.notice,
    );
    let $ = model$1.playing;
    if ($) {
      return [model$1, $effect.from((_) => { return $render.set_speed(rate); })];
    } else {
      return [model$1, $effect.none()];
    }
  } else if (msg instanceof Pause) {
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        false,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        model.notice,
      ),
      $effect.from((_) => { return $render.set_speed(0.0); }),
    ];
  } else if (msg instanceof Play) {
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        true,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        model.notice,
      ),
      $effect.from((_) => { return $render.set_speed(model.speed); }),
    ];
  } else if (msg instanceof Reset) {
    return [model, $effect.from((_) => { return $render.reset_clock(); })];
  } else if (msg instanceof ToggleWave) {
    let on = !model.wave;
    let _block;
    if (on) {
      _block = new Some("Wave on — lines ripple after the drawing finishes.");
    } else {
      _block = new Some("Wave off");
    }
    let notice = _block;
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        on,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        notice,
      ),
      $effect.from((_) => { return $render.set_wave(on); }),
    ];
  } else if (msg instanceof ToggleInk) {
    let on = !model.ink;
    let _block;
    if (on) {
      _block = new Some(
        "Ink physics on — strokes sag, drip, and snap when finished.",
      );
    } else {
      _block = new Some("Ink physics off");
    }
    let notice = _block;
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        on,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        notice,
      ),
      $effect.from((_) => { return $render.set_ink(on); }),
    ];
  } else if (msg instanceof SetStyle) {
    let name = msg[0];
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        name,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        new Some("Style: " + name),
      ),
      $effect.from((_) => { return $render.set_style(name); }),
    ];
  } else if (msg instanceof ExportVideo) {
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        new Some("Exporting WebM — playthrough + effects tail…"),
      ),
      $effect.from((_) => { return $render.export_video(); }),
    ];
  } else if (msg instanceof ToggleControls) {
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        !model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        model.notice,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof SetToolsTab) {
    let tab = msg[0];
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        model.notice,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof StartChallenge) {
    return start_challenge_run(model);
  } else if (msg instanceof LeaveChallenge) {
    return leave_challenge_run(model);
  } else if (msg instanceof CheckChallenge) {
    return check_challenge_match(model);
  } else if (msg instanceof ChallengeTick) {
    let $ = model.challenge_on;
    if ($) {
      return [
        new Model(
          model.source,
          model.drawings,
          model.current,
          model.naming_mode,
          model.name_input,
          model.code_open,
          model.error,
          model.shape_slider,
          model.shape_max,
          model.fill_hue,
          model.paint_bucket,
          model.eraser,
          model.wave,
          model.ink,
          model.style,
          model.speed,
          model.playing,
          model.controls_open,
          model.tools_tab,
          model.challenge_on,
          model.challenge_target,
          model.challenge_restore_source,
          $render.get_challenge_best(model.challenge_target),
          model.challenge_last_pct,
          $render.get_challenge_elapsed(),
          model.notice,
        ),
        challenge_tick_effect(),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else {
    return [
      new Model(
        model.source,
        model.drawings,
        model.current,
        model.naming_mode,
        model.name_input,
        !model.code_open,
        model.error,
        model.shape_slider,
        model.shape_max,
        model.fill_hue,
        model.paint_bucket,
        model.eraser,
        model.wave,
        model.ink,
        model.style,
        model.speed,
        model.playing,
        model.controls_open,
        model.tools_tab,
        model.challenge_on,
        model.challenge_target,
        model.challenge_restore_source,
        model.challenge_best_ms,
        model.challenge_last_pct,
        model.challenge_elapsed_ms,
        model.notice,
      ),
      $effect.none(),
    ];
  }
}

/**
 * Banner for the latest parse/eval failure. Hidden while error is None so
 * a clean run doesn't leave stale text over the canvas.
 * 
 * @ignore
 */
function view_error(error) {
  if (error instanceof Some) {
    let msg = error[0];
    return $html.pre(
      listPrepend($attr.class$("output output-error"), $List$Empty$const),
      listPrepend($html.text(msg), $List$Empty$const),
    );
  } else {
    return $element.none();
  }
}

function decode_number() {
  return $decode.one_of(
    $decode.float,
    listPrepend($decode.map($decode.int, $int.to_float), $List$Empty$const),
  );
}

/**
 * Normalize click position to 0–1 so the paint bucket survives canvas resizes.
 * 
 * @ignore
 */
function on_canvas_paint() {
  return $event.on(
    "click",
    $decode.field(
      "offsetX",
      decode_number(),
      (ox) => {
        return $decode.field(
          "offsetY",
          decode_number(),
          (oy) => {
            return $decode.subfield(
              listPrepend(
                "currentTarget",
                listPrepend("clientWidth", $List$Empty$const),
              ),
              decode_number(),
              (width) => {
                return $decode.subfield(
                  listPrepend(
                    "currentTarget",
                    listPrepend("clientHeight", $List$Empty$const),
                  ),
                  decode_number(),
                  (height) => {
                    let _block;
                    let $ = width <= 0.0;
                    if ($) {
                      _block = 1.0;
                    } else {
                      _block = width;
                    }
                    let w = _block;
                    let _block$1;
                    let $1 = height <= 0.0;
                    if ($1) {
                      _block$1 = 1.0;
                    } else {
                      _block$1 = height;
                    }
                    let h = _block$1;
                    return $decode.success(
                      new CanvasPaint(divideFloat(ox, w), divideFloat(oy, h)),
                    );
                  },
                );
              },
            );
          },
        );
      },
    ),
  );
}

function style_option(name, selected) {
  return $html.option(
    listPrepend(
      $attr.value(name),
      listPrepend($attr.selected(name === selected), $List$Empty$const),
    ),
    name,
  );
}

function view_fx_tab(model) {
  return listPrepend(
    $html.label(
      listPrepend($attr.class$("control"), $List$Empty$const),
      listPrepend(
        $html.span(
          $List$Empty$const,
          listPrepend($html.text("look"), $List$Empty$const),
        ),
        listPrepend(
          $html.select(
            listPrepend(
              $attr.class$("drawing-select style-select"),
              listPrepend(
                $event.on_input((var0) => { return new SetStyle(var0); }),
                $List$Empty$const,
              ),
            ),
            listPrepend(
              style_option("classic", model.style),
              listPrepend(
                style_option("neon", model.style),
                listPrepend(
                  style_option("watercolor", model.style),
                  listPrepend(
                    style_option("blueprint", model.style),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
          ),
          $List$Empty$const,
        ),
      ),
    ),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("paint-tools"), $List$Empty$const),
        listPrepend(
          $html.button(
            listPrepend(
              $attr.class$(
                (() => {
                  let $ = model.wave;
                  if ($) {
                    return "icon-btn icon-btn-on";
                  } else {
                    return "icon-btn";
                  }
                })(),
              ),
              listPrepend(
                $attr.attribute(
                  "title",
                  "Wave: ripple lines after the drawing finishes",
                ),
                listPrepend(
                  $event.on_click(Msg$ToggleWave$const),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend(
              $html.text(
                (() => {
                  let $ = model.wave;
                  if ($) {
                    return "Wave ✓";
                  } else {
                    return "Wave";
                  }
                })(),
              ),
              $List$Empty$const,
            ),
          ),
          listPrepend(
            $html.button(
              listPrepend(
                $attr.class$(
                  (() => {
                    let $ = model.ink;
                    if ($) {
                      return "icon-btn icon-btn-on";
                    } else {
                      return "icon-btn";
                    }
                  })(),
                ),
                listPrepend(
                  $attr.attribute(
                    "title",
                    "Ink: sag, drip, and snap after the drawing finishes",
                  ),
                  listPrepend(
                    $event.on_click(Msg$ToggleInk$const),
                    $List$Empty$const,
                  ),
                ),
              ),
              listPrepend(
                $html.text(
                  (() => {
                    let $ = model.ink;
                    if ($) {
                      return "Ink ✓";
                    } else {
                      return "Ink";
                    }
                  })(),
                ),
                $List$Empty$const,
              ),
            ),
            listPrepend(
              $html.button(
                listPrepend(
                  $attr.class$("icon-btn"),
                  listPrepend(
                    $attr.attribute("title", "Export a WebM of the playthrough"),
                    listPrepend(
                      $event.on_click(Msg$ExportVideo$const),
                      $List$Empty$const,
                    ),
                  ),
                ),
                listPrepend($html.text("Export"), $List$Empty$const),
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ),
      $List$Empty$const,
    ),
  );
}

function view_tab_panel(id, active, content) {
  let _block;
  let $ = id === active;
  if ($) {
    _block = "tab-panel";
  } else {
    _block = "tab-panel tab-panel-hidden";
  }
  let class$ = _block;
  return $html.div(
    listPrepend($attr.class$(class$), $List$Empty$const),
    content,
  );
}

function palette_hues() {
  return toList([
    0,
    20,
    40,
    60,
    80,
    100,
    120,
    140,
    160,
    180,
    200,
    220,
    240,
    260,
    280,
    300,
    320,
    340,
  ]);
}

function view_color_grid(selected) {
  return $html.div(
    listPrepend($attr.class$("color-grid"), $List$Empty$const),
    $list.map(
      palette_hues(),
      (hue) => {
        let _block;
        let $ = hue === selected;
        if ($) {
          _block = "color-cell color-cell-selected";
        } else {
          _block = "color-cell";
        }
        let selected_class = _block;
        return $html.button(
          listPrepend(
            $attr.class$(selected_class),
            listPrepend(
              $attr.type_("button"),
              listPrepend(
                $attr.attribute("title", "hue " + $int.to_string(hue)),
                listPrepend(
                  $attr.style(
                    "background",
                    ("hsl(" + $int.to_string(hue)) + ", 75%, 55%)",
                  ),
                  listPrepend(
                    $event.on_click(new SetFillHue(hue)),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
          ),
          $List$Empty$const,
        );
      },
    ),
  );
}

function view_paint_tab(model) {
  return listPrepend(
    $html.div(
      listPrepend($attr.class$("control"), $List$Empty$const),
      listPrepend(
        $html.span(
          $List$Empty$const,
          listPrepend($html.text("palette"), $List$Empty$const),
        ),
        listPrepend(view_color_grid(model.fill_hue), $List$Empty$const),
      ),
    ),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("paint-tools"), $List$Empty$const),
        listPrepend(
          $html.button(
            listPrepend(
              $attr.class$(
                (() => {
                  let $ = model.paint_bucket;
                  if ($) {
                    return "icon-btn icon-btn-on";
                  } else {
                    return "icon-btn";
                  }
                })(),
              ),
              listPrepend(
                $attr.attribute(
                  "title",
                  "Fill pockets with the selected palette color",
                ),
                listPrepend(
                  $event.on_click(Msg$TogglePaintBucket$const),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend(
              $html.text(
                (() => {
                  let $ = model.paint_bucket;
                  if ($) {
                    return "Bucket ✓";
                  } else {
                    return "Bucket";
                  }
                })(),
              ),
              $List$Empty$const,
            ),
          ),
          listPrepend(
            $html.button(
              listPrepend(
                $attr.class$(
                  (() => {
                    let $ = model.eraser;
                    if ($) {
                      return "icon-btn icon-btn-on";
                    } else {
                      return "icon-btn";
                    }
                  })(),
                ),
                listPrepend(
                  $attr.attribute("title", "Erase a filled pocket"),
                  listPrepend(
                    $event.on_click(Msg$ToggleEraser$const),
                    $List$Empty$const,
                  ),
                ),
              ),
              listPrepend(
                $html.text(
                  (() => {
                    let $ = model.eraser;
                    if ($) {
                      return "Eraser ✓";
                    } else {
                      return "Eraser";
                    }
                  })(),
                ),
                $List$Empty$const,
              ),
            ),
            listPrepend(
              $html.button(
                listPrepend(
                  $attr.class$("icon-btn"),
                  listPrepend(
                    $attr.attribute("title", "Auto-fill every pocket"),
                    listPrepend(
                      $event.on_click(Msg$AutoRandomFills$const),
                      $List$Empty$const,
                    ),
                  ),
                ),
                listPrepend($html.text("Auto"), $List$Empty$const),
              ),
              listPrepend(
                $html.button(
                  listPrepend(
                    $attr.class$("icon-btn"),
                    listPrepend(
                      $attr.attribute("title", "Clear fills"),
                      listPrepend(
                        $event.on_click(Msg$ClearFills$const),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                  listPrepend($html.text("Clear"), $List$Empty$const),
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ),
      $List$Empty$const,
    ),
  );
}

function view_challenge_controls(model) {
  let _block;
  let $ = model.challenge_on;
  if ($) {
    _block = ("replicating “" + model.challenge_target) + "”";
  } else {
    _block = "replicate this drawing";
  }
  let label = _block;
  return $html.div(
    listPrepend($attr.class$("challenge-box"), $List$Empty$const),
    listPrepend(
      $html.span(
        listPrepend($attr.class$("control-label"), $List$Empty$const),
        listPrepend($html.text(label), $List$Empty$const),
      ),
      listPrepend(
        $html.span(
          listPrepend($attr.class$("challenge-score"), $List$Empty$const),
          listPrepend(
            $html.text(
              (((format_ms(model.challenge_elapsed_ms) + " · best ") + format_ms(
                model.challenge_best_ms,
              )) + " · match ") + format_pct(model.challenge_last_pct),
            ),
            $List$Empty$const,
          ),
        ),
        listPrepend(
          $html.div(
            listPrepend($attr.class$("paint-tools"), $List$Empty$const),
            listPrepend(
              $html.button(
                listPrepend(
                  $attr.class$(
                    (() => {
                      let $1 = model.challenge_on;
                      if ($1) {
                        return "icon-btn icon-btn-on";
                      } else {
                        return "icon-btn";
                      }
                    })(),
                  ),
                  listPrepend(
                    $attr.attribute(
                      "title",
                      "Snapshot this drawing as a hollow ghost and start a timed blank canvas",
                    ),
                    listPrepend(
                      $attr.disabled(
                        model.challenge_on || (model.current === ""),
                      ),
                      listPrepend(
                        $event.on_click(Msg$StartChallenge$const),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                ),
                listPrepend($html.text("Start"), $List$Empty$const),
              ),
              listPrepend(
                $html.button(
                  listPrepend(
                    $attr.class$("icon-btn"),
                    listPrepend(
                      $attr.attribute(
                        "title",
                        "Score match (≥70% stops the clock)",
                      ),
                      listPrepend(
                        $attr.disabled(!model.challenge_on),
                        listPrepend(
                          $event.on_click(Msg$CheckChallenge$const),
                          $List$Empty$const,
                        ),
                      ),
                    ),
                  ),
                  listPrepend($html.text("Check"), $List$Empty$const),
                ),
                listPrepend(
                  $html.button(
                    listPrepend(
                      $attr.class$("icon-btn"),
                      listPrepend(
                        $attr.attribute(
                          "title",
                          "Close the challenge canvas and restore the drawing",
                        ),
                        listPrepend(
                          $attr.disabled(!model.challenge_on),
                          listPrepend(
                            $event.on_click(Msg$LeaveChallenge$const),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                    listPrepend($html.text("Done"), $List$Empty$const),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function tenths_to_speed(tenths) {
  return $int.to_float($int.clamp(tenths, -20, 20)) / 10.0;
}

function speed_to_tenths(rate) {
  let _pipe = $float.round(rate * 10.0);
  return $int.clamp(_pipe, -20, 20);
}

function speed_label(rate) {
  return $float.to_string(tenths_to_speed(speed_to_tenths(rate)));
}

function view_play_tab(model) {
  return listPrepend(
    $html.div(
      listPrepend($attr.class$("playback"), $List$Empty$const),
      listPrepend(
        $html.button(
          listPrepend(
            $attr.class$("icon-btn"),
            listPrepend(
              $attr.attribute("title", "Pause"),
              listPrepend(
                $attr.disabled(!model.playing),
                listPrepend($event.on_click(Msg$Pause$const), $List$Empty$const),
              ),
            ),
          ),
          listPrepend($html.text("❚❚"), $List$Empty$const),
        ),
        listPrepend(
          $html.button(
            listPrepend(
              $attr.class$("icon-btn"),
              listPrepend(
                $attr.attribute("title", "Play"),
                listPrepend(
                  $attr.disabled(model.playing),
                  listPrepend(
                    $event.on_click(Msg$Play$const),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
            listPrepend($html.text("▶"), $List$Empty$const),
          ),
          listPrepend(
            $html.button(
              listPrepend(
                $attr.class$("icon-btn"),
                listPrepend(
                  $attr.attribute("title", "Reset"),
                  listPrepend(
                    $event.on_click(Msg$Reset$const),
                    $List$Empty$const,
                  ),
                ),
              ),
              listPrepend($html.text("↺"), $List$Empty$const),
            ),
            $List$Empty$const,
          ),
        ),
      ),
    ),
    listPrepend(
      $html.label(
        listPrepend($attr.class$("control"), $List$Empty$const),
        listPrepend(
          $html.span(
            $List$Empty$const,
            listPrepend(
              $html.text(
                (("shape " + $int.to_string(model.shape_slider)) + "/") + $int.to_string(
                  model.shape_max,
                ),
              ),
              $List$Empty$const,
            ),
          ),
          listPrepend(
            $html.input(
              listPrepend(
                $attr.type_("range"),
                listPrepend(
                  $attr.min("0"),
                  listPrepend(
                    $attr.max($int.to_string(model.shape_max)),
                    listPrepend(
                      $attr.step("1"),
                      listPrepend(
                        $attr.value($int.to_string(model.shape_slider)),
                        listPrepend(
                          $attr.attribute("data-test-id", "shape-slider"),
                          listPrepend(
                            $event.on_input(
                              (s) => {
                                let $ = $int.parse(s);
                                if ($ instanceof Ok) {
                                  let n = $[0];
                                  return new SetShapeSlider(n);
                                } else {
                                  return new SetShapeSlider(model.shape_slider);
                                }
                              },
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
            $List$Empty$const,
          ),
        ),
      ),
      listPrepend(
        $html.label(
          listPrepend($attr.class$("control"), $List$Empty$const),
          listPrepend(
            $html.span(
              $List$Empty$const,
              listPrepend(
                $html.text("max " + $int.to_string(model.shape_max)),
                $List$Empty$const,
              ),
            ),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.type_("range"),
                  listPrepend(
                    $attr.min("1"),
                    listPrepend(
                      $attr.max("1000"),
                      listPrepend(
                        $attr.step("1"),
                        listPrepend(
                          $attr.value($int.to_string(model.shape_max)),
                          listPrepend(
                            $event.on_input(
                              (s) => {
                                let $ = $int.parse(s);
                                if ($ instanceof Ok) {
                                  let n = $[0];
                                  return new SetShapeMax(n);
                                } else {
                                  return new SetShapeMax(model.shape_max);
                                }
                              },
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          $html.label(
            listPrepend($attr.class$("control"), $List$Empty$const),
            listPrepend(
              $html.span(
                $List$Empty$const,
                listPrepend(
                  $html.text("speed " + speed_label(model.speed)),
                  $List$Empty$const,
                ),
              ),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.type_("range"),
                    listPrepend(
                      $attr.min("-20"),
                      listPrepend(
                        $attr.max("20"),
                        listPrepend(
                          $attr.step("1"),
                          listPrepend(
                            $attr.value(
                              $int.to_string(speed_to_tenths(model.speed)),
                            ),
                            listPrepend(
                              $attr.attribute("data-test-id", "speed-slider"),
                              listPrepend(
                                $event.on_input(
                                  (s) => {
                                    let $ = $int.parse(s);
                                    if ($ instanceof Ok) {
                                      let tenths = $[0];
                                      return new SetSpeed(
                                        tenths_to_speed(tenths),
                                      );
                                    } else {
                                      return new SetSpeed(model.speed);
                                    }
                                  },
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
          listPrepend(view_challenge_controls(model), $List$Empty$const),
        ),
      ),
    ),
  );
}

function tools_tab_btn(id, label, active) {
  return $html.button(
    listPrepend(
      $attr.class$(
        (() => {
          let $ = id === active;
          if ($) {
            return "tools-tab tools-tab-active";
          } else {
            return "tools-tab";
          }
        })(),
      ),
      listPrepend(
        $attr.type_("button"),
        listPrepend($event.on_click(new SetToolsTab(id)), $List$Empty$const),
      ),
    ),
    listPrepend($html.text(label), $List$Empty$const),
  );
}

function view_tools_tabs(active) {
  return $html.div(
    listPrepend($attr.class$("tools-tabs"), $List$Empty$const),
    listPrepend(
      tools_tab_btn("play", "Play", active),
      listPrepend(
        tools_tab_btn("paint", "Paint", active),
        listPrepend(tools_tab_btn("fx", "FX", active), $List$Empty$const),
      ),
    ),
  );
}

function view_controls(model) {
  let _block;
  let $ = model.controls_open;
  if ($) {
    _block = "controls controls-open";
  } else {
    _block = "controls controls-collapsed";
  }
  let shell_class = _block;
  return $html.div(
    listPrepend($attr.class$(shell_class), $List$Empty$const),
    listPrepend(
      $html.button(
        listPrepend(
          $attr.class$("icon-btn controls-toggle"),
          listPrepend(
            $attr.attribute(
              "title",
              (() => {
                let $1 = model.controls_open;
                if ($1) {
                  return "Hide tools";
                } else {
                  return "Show tools";
                }
              })(),
            ),
            listPrepend(
              $event.on_click(Msg$ToggleControls$const),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          $html.text(
            (() => {
              let $1 = model.controls_open;
              if ($1) {
                return "▾ Tools";
              } else {
                return "▴ Tools";
              }
            })(),
          ),
          $List$Empty$const,
        ),
      ),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("controls-body"), $List$Empty$const),
          listPrepend(
            view_tools_tabs(model.tools_tab),
            listPrepend(
              view_tab_panel("play", model.tools_tab, view_play_tab(model)),
              listPrepend(
                view_tab_panel("paint", model.tools_tab, view_paint_tab(model)),
                listPrepend(
                  view_tab_panel("fx", model.tools_tab, view_fx_tab(model)),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  let _block;
  let $ = model.paint_bucket;
  let $1 = model.eraser;
  if ($) {
    _block = "canvas canvas-paint";
  } else if ($1) {
    _block = "canvas canvas-erase";
  } else {
    _block = "canvas";
  }
  let canvas_class = _block;
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        view_controls(model),
        listPrepend(
          $html.canvas(
            listPrepend(
              $attr.id("animation-canvas"),
              listPrepend(
                $attr.class$(canvas_class),
                listPrepend(on_canvas_paint(), $List$Empty$const),
              ),
            ),
          ),
          listPrepend(view_error(model.error), $List$Empty$const),
        ),
      ),
    ),
  );
}

function view_library_naming(model, mode) {
  let _block;
  if (mode === "rename") {
    _block = ["New name", "Save"];
  } else {
    _block = ["Drawing name", "Create"];
  }
  let $ = _block;
  let placeholder = $[0];
  let confirm = $[1];
  return $html.div(
    listPrepend($attr.class$("library-bar"), $List$Empty$const),
    listPrepend(
      $html.input(
        listPrepend(
          $attr.class$("name-input"),
          listPrepend(
            $attr.type_("text"),
            listPrepend(
              $attr.placeholder(placeholder),
              listPrepend(
                $attr.value(model.name_input),
                listPrepend(
                  $attr.attribute("aria-label", placeholder),
                  listPrepend(
                    $attr.attribute("autofocus", "true"),
                    listPrepend(
                      $event.on_input(
                        (var0) => { return new SetNameInput(var0); },
                      ),
                      listPrepend(
                        $event.on_keydown(
                          (var0) => { return new NameKey(var0); },
                        ),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      listPrepend(
        $html.button(
          listPrepend(
            $attr.class$("icon-btn icon-btn-on"),
            listPrepend(
              $attr.attribute("title", confirm),
              listPrepend(
                $event.on_click(Msg$CommitName$const),
                $List$Empty$const,
              ),
            ),
          ),
          listPrepend($html.text(confirm), $List$Empty$const),
        ),
        listPrepend(
          $html.button(
            listPrepend(
              $attr.class$("icon-btn"),
              listPrepend(
                $attr.attribute("title", "Cancel"),
                listPrepend(
                  $event.on_click(Msg$CancelNaming$const),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend($html.text("Cancel"), $List$Empty$const),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_library_idle(model) {
  let drawing_options = $list.map(
    model.drawings,
    (d) => {
      let name = d[0];
      return $html.option(
        listPrepend(
          $attr.value(name),
          listPrepend($attr.selected(name === model.current), $List$Empty$const),
        ),
        name,
      );
    },
  );
  return $html.div(
    listPrepend($attr.class$("library-bar"), $List$Empty$const),
    listPrepend(
      $html.select(
        listPrepend(
          $attr.class$("drawing-select"),
          listPrepend(
            $attr.attribute("data-test-id", "drawing-select"),
            listPrepend(
              $attr.attribute("title", "Switch drawing"),
              listPrepend(
                $attr.disabled(model.challenge_on),
                listPrepend(
                  $event.on_change(
                    (var0) => { return new SelectDrawing(var0); },
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
        ),
        drawing_options,
      ),
      listPrepend(
        $html.button(
          listPrepend(
            $attr.class$("icon-btn"),
            listPrepend(
              $attr.attribute("title", "Create a new named drawing"),
              listPrepend(
                $attr.disabled(model.challenge_on),
                listPrepend(
                  $event.on_click(Msg$NewDrawing$const),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          listPrepend($html.text("New"), $List$Empty$const),
        ),
        listPrepend(
          $html.button(
            listPrepend(
              $attr.class$("icon-btn"),
              listPrepend(
                $attr.attribute("title", "Rename the current drawing"),
                listPrepend(
                  $attr.disabled(model.challenge_on || (model.current === "")),
                  listPrepend(
                    $event.on_click(Msg$RenameDrawing$const),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
            listPrepend($html.text("Rename"), $List$Empty$const),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

/**
 * Compact library controls: switch drawing, create, or rename.
 * 
 * @ignore
 */
function view_drawing_select(model) {
  let $ = model.naming_mode;
  if ($ === "") {
    return view_library_idle(model);
  } else {
    let mode = $;
    return view_library_naming(model, mode);
  }
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend(
          $editor.view_panel(Msg$ToggleCode$const, view_drawing_select(model)),
          $List$Empty$const,
        ),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      1372,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 39747,
        end: 39796,
        pattern_start: 39758,
        pattern_end: 39763
      }
    )
  }
  return undefined;
}
