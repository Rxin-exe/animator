//# sourceMappingURL=render.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
  setWave as set_wave,
  setInk as set_ink,
  setStyle as set_style,
  exportVideo as export_video,
  getChallengeBest as get_challenge_best,
  getChallengeElapsed as get_challenge_elapsed,
  startChallenge as start_challenge,
  clearChallenge as clear_challenge,
  scoreChallenge as score_challenge,
  after,
  addFloodFill as add_flood_fill,
  clearFloodFills as clear_flood_fills,
  eraseFloodFill as erase_flood_fill,
  autoRandomFloodFills as auto_random_flood_fills,
} from "./canvas.mjs";
import {
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
} from "./gleam.mjs";
import { cos, sin, random } from "./math_ffi.mjs";
import * as $shape from "./shape.mjs";
import {
  FilledCircle,
  FilledRect,
  GradientCircle,
  GradientRect,
  Line,
  Path,
  Point,
  Rotate,
  Spin,
} from "./shape.mjs";

export {
  add_flood_fill,
  after,
  auto_random_flood_fills,
  clear_challenge,
  clear_flood_fills,
  erase_flood_fill,
  export_video,
  get_challenge_best,
  get_challenge_elapsed,
  random,
  reset_clock,
  score_challenge,
  set_drawing,
  set_ink,
  set_speed,
  set_style,
  set_wave,
  start_challenge,
};

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end, fill_mode, fill_color, fill_color2, closed, pivot_x, pivot_y, base_angle, spin_rate) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
    this.fill_mode = fill_mode;
    this.fill_color = fill_color;
    this.fill_color2 = fill_color2;
    this.closed = closed;
    this.pivot_x = pivot_x;
    this.pivot_y = pivot_y;
    this.base_angle = base_angle;
    this.spin_rate = spin_rate;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end, fill_mode, fill_color, fill_color2, closed, pivot_x, pivot_y, base_angle, spin_rate) =>
  new RenderPath(points,
  thickness,
  color,
  start,
  end,
  fill_mode,
  fill_color,
  fill_color2,
  closed,
  pivot_x,
  pivot_y,
  base_angle,
  spin_rate);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;
export const RenderPath$RenderPath$fill_mode = (value) => value.fill_mode;
export const RenderPath$RenderPath$5 = (value) => value.fill_mode;
export const RenderPath$RenderPath$fill_color = (value) => value.fill_color;
export const RenderPath$RenderPath$6 = (value) => value.fill_color;
export const RenderPath$RenderPath$fill_color2 = (value) => value.fill_color2;
export const RenderPath$RenderPath$7 = (value) => value.fill_color2;
export const RenderPath$RenderPath$closed = (value) => value.closed;
export const RenderPath$RenderPath$8 = (value) => value.closed;
export const RenderPath$RenderPath$pivot_x = (value) => value.pivot_x;
export const RenderPath$RenderPath$9 = (value) => value.pivot_x;
export const RenderPath$RenderPath$pivot_y = (value) => value.pivot_y;
export const RenderPath$RenderPath$10 = (value) => value.pivot_y;
export const RenderPath$RenderPath$base_angle = (value) => value.base_angle;
export const RenderPath$RenderPath$11 = (value) => value.base_angle;
export const RenderPath$RenderPath$spin_rate = (value) => value.spin_rate;
export const RenderPath$RenderPath$12 = (value) => value.spin_rate;

const circle_segments = 48;

const pi = 3.141592653589793;

function with_transform(rp, pivot_x, pivot_y, base_angle, spin_rate) {
  return new RenderPath(
    rp.points,
    rp.thickness,
    rp.color,
    rp.start,
    rp.end,
    rp.fill_mode,
    rp.fill_color,
    rp.fill_color2,
    rp.closed,
    pivot_x,
    pivot_y,
    base_angle,
    spin_rate,
  );
}

function stroke_for(_) {
  return "rgba(255, 255, 255, 0.85)";
}

function circle_points_loop(loop$cx, loop$cy, loop$radius, loop$i, loop$acc) {
  while (true) {
    let cx = loop$cx;
    let cy = loop$cy;
    let radius = loop$radius;
    let i = loop$i;
    let acc = loop$acc;
    let $ = i >= circle_segments;
    if ($) {
      return $list.reverse(acc);
    } else {
      let t = divideFloat(
        (($int.to_float(i) * 2.0) * pi),
        $int.to_float(circle_segments)
      );
      loop$cx = cx;
      loop$cy = cy;
      loop$radius = radius;
      loop$i = i + 1;
      loop$acc = listPrepend(
        new Point(cx + (radius * cos(t)), cy + (radius * sin(t))),
        acc,
      );
    }
  }
}

function circle_points(center, radius) {
  let cx = center.x;
  let cy = center.y;
  return circle_points_loop(cx, cy, radius, 0, $List$Empty$const);
}

function plain(points, path, stroke, mode, fill1, fill2, closed) {
  return new RenderPath(
    points,
    path.thickness,
    stroke,
    path.start,
    path.end,
    mode,
    fill1,
    fill2,
    closed,
    0.0,
    0.0,
    0.0,
    0.0,
  );
}

function hue_to_css(hue) {
  return ("hsl(" + $float.to_string(hue)) + ", 75%, 55%)";
}

function rect_points(a, b) {
  let x0 = a.x;
  let y0 = a.y;
  let x1 = b.x;
  let y1 = b.y;
  return listPrepend(
    new Point(x0, y0),
    listPrepend(
      new Point(x1, y0),
      listPrepend(
        new Point(x1, y1),
        listPrepend(new Point(x0, y1), $List$Empty$const),
      ),
    ),
  );
}

export function render_path(path, stroke) {
  let $ = path.shape;
  if ($ instanceof Line) {
    let a = $.start;
    let b = $.end;
    return plain(
      listPrepend(a, listPrepend(b, $List$Empty$const)),
      path,
      stroke,
      "none",
      "",
      "",
      false,
    );
  } else if ($ instanceof FilledRect) {
    let a = $.a;
    let b = $.b;
    let hue = $.hue;
    let fill = hue_to_css(hue);
    return plain(
      rect_points(a, b),
      path,
      stroke_for(fill),
      "solid",
      fill,
      fill,
      true,
    );
  } else if ($ instanceof GradientRect) {
    let a = $.a;
    let b = $.b;
    let h1 = $.hue1;
    let h2 = $.hue2;
    let c1 = hue_to_css(h1);
    let c2 = hue_to_css(h2);
    return plain(
      rect_points(a, b),
      path,
      stroke_for(c1),
      "gradient",
      c1,
      c2,
      true,
    );
  } else if ($ instanceof FilledCircle) {
    let center = $.center;
    let radius = $.radius;
    let hue = $.hue;
    let fill = hue_to_css(hue);
    return plain(
      circle_points(center, radius),
      path,
      stroke_for(fill),
      "solid",
      fill,
      fill,
      true,
    );
  } else if ($ instanceof GradientCircle) {
    let center = $.center;
    let radius = $.radius;
    let h1 = $.hue1;
    let h2 = $.hue2;
    let c1 = hue_to_css(h1);
    let c2 = hue_to_css(h2);
    return plain(
      circle_points(center, radius),
      path,
      stroke_for(c1),
      "gradient",
      c1,
      c2,
      true,
    );
  } else if ($ instanceof Rotate) {
    let inner = $.shape;
    let pivot = $.pivot;
    let degrees = $.degrees;
    let inner_path = new Path(inner, path.start, path.end, path.thickness);
    let rp = render_path(inner_path, stroke);
    return with_transform(
      rp,
      pivot.x,
      pivot.y,
      rp.base_angle + degrees,
      rp.spin_rate,
    );
  } else {
    let inner = $.shape;
    let pivot = $.pivot;
    let rate = $.deg_per_tenth;
    let inner_path = new Path(inner, path.start, path.end, path.thickness);
    let rp = render_path(inner_path, stroke);
    return with_transform(
      rp,
      pivot.x,
      pivot.y,
      rp.base_angle,
      rp.spin_rate + rate,
    );
  }
}
