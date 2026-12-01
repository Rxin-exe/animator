//// Convert each shape into a list of points called a RenderPath.

import gleam/float
import gleam/int
import gleam/list
import shape.{
  type Path, type Point, FilledCircle, FilledRect, GradientCircle, GradientRect,
  Line, Path, Point, Rotate, Spin,
}

@external(javascript, "./math_ffi.mjs", "cos")
fn cos(x: Float) -> Float

@external(javascript, "./math_ffi.mjs", "sin")
fn sin(x: Float) -> Float

@external(javascript, "./math_ffi.mjs", "random")
pub fn random() -> Float

const pi = 3.141592653589793

/// One path as canvas.mjs setDrawing consumes it (field by field): the
/// polyline, stroke colour/width, optional fill, optional spin/rotate about a
/// pivot, and the start and end times (in tenths of a second).
pub type RenderPath {
  RenderPath(
    points: List(Point),
    thickness: Float,
    color: String,
    start: Float,
    end: Float,
    // "none" | "solid" | "gradient" — kept as strings for a simple JS boundary.
    fill_mode: String,
    fill_color: String,
    fill_color2: String,
    closed: Bool,
    pivot_x: Float,
    pivot_y: Float,
    /// Fixed rotation in degrees (from Rotate).
    base_angle: Float,
    /// Extra degrees per clock tick (from Spin); angle = base + rate * clock.
    spin_rate: Float,
  )
}

// ── The canvas (canvas.mjs) ───────────────────────────────────────────────────

@external(javascript, "./canvas.mjs", "setDrawing")
pub fn set_drawing(paths: List(RenderPath)) -> Nil

@external(javascript, "./canvas.mjs", "setSpeed")
pub fn set_speed(rate: Float) -> Nil

@external(javascript, "./canvas.mjs", "resetClock")
pub fn reset_clock() -> Nil

@external(javascript, "./canvas.mjs", "setWave")
pub fn set_wave(on: Bool) -> Nil

@external(javascript, "./canvas.mjs", "setInk")
pub fn set_ink(on: Bool) -> Nil

@external(javascript, "./canvas.mjs", "setStyle")
pub fn set_style(name: String) -> Nil

@external(javascript, "./canvas.mjs", "exportVideo")
pub fn export_video() -> Nil

@external(javascript, "./canvas.mjs", "getChallengeBest")
pub fn get_challenge_best(target_name: String) -> Float

@external(javascript, "./canvas.mjs", "getChallengeElapsed")
pub fn get_challenge_elapsed() -> Float

@external(javascript, "./canvas.mjs", "startChallenge")
pub fn start_challenge(paths: List(RenderPath), target_name: String) -> Nil

@external(javascript, "./canvas.mjs", "clearChallenge")
pub fn clear_challenge() -> Nil

@external(javascript, "./canvas.mjs", "scoreChallenge")
pub fn score_challenge() -> Float

@external(javascript, "./canvas.mjs", "after")
pub fn after(ms: Int, cb: fn() -> Nil) -> Nil

@external(javascript, "./canvas.mjs", "addFloodFill")
pub fn add_flood_fill(
  nx: Float,
  ny: Float,
  hue1: Float,
  hue2: Float,
  gradient: Bool,
) -> Nil

@external(javascript, "./canvas.mjs", "clearFloodFills")
pub fn clear_flood_fills() -> Nil

@external(javascript, "./canvas.mjs", "eraseFloodFill")
pub fn erase_flood_fill(nx: Float, ny: Float) -> Nil

@external(javascript, "./canvas.mjs", "autoRandomFloodFills")
pub fn auto_random_flood_fills(count: Int) -> Nil

const circle_segments = 48

pub fn render_path(path: Path, stroke: String) -> RenderPath {
  case path.shape {
    Line(a, b) ->
      plain(
        [a, b],
        path,
        stroke,
        "none",
        "",
        "",
        False,
      )

    FilledRect(a, b, hue) -> {
      let fill = hue_to_css(hue)
      plain(
        rect_points(a, b),
        path,
        stroke_for(fill),
        "solid",
        fill,
        fill,
        True,
      )
    }

    GradientRect(a, b, h1, h2) -> {
      let c1 = hue_to_css(h1)
      let c2 = hue_to_css(h2)
      plain(
        rect_points(a, b),
        path,
        stroke_for(c1),
        "gradient",
        c1,
        c2,
        True,
      )
    }

    FilledCircle(center, radius, hue) -> {
      let fill = hue_to_css(hue)
      plain(
        circle_points(center, radius),
        path,
        stroke_for(fill),
        "solid",
        fill,
        fill,
        True,
      )
    }

    GradientCircle(center, radius, h1, h2) -> {
      let c1 = hue_to_css(h1)
      let c2 = hue_to_css(h2)
      plain(
        circle_points(center, radius),
        path,
        stroke_for(c1),
        "gradient",
        c1,
        c2,
        True,
      )
    }

    Rotate(inner, pivot, degrees) -> {
      let inner_path = Path(inner, path.start, path.end, path.thickness)
      let rp = render_path(inner_path, stroke)
      // Outermost pivot wins; keep any spin from an inner Spin(...).
      with_transform(
        rp,
        pivot.x,
        pivot.y,
        rp.base_angle +. degrees,
        rp.spin_rate,
      )
    }

    Spin(inner, pivot, rate) -> {
      let inner_path = Path(inner, path.start, path.end, path.thickness)
      let rp = render_path(inner_path, stroke)
      // Outermost pivot wins; keep any fixed angle from an inner Rotate(...).
      with_transform(
        rp,
        pivot.x,
        pivot.y,
        rp.base_angle,
        rp.spin_rate +. rate,
      )
    }
  }
}

fn plain(
  points: List(Point),
  path: Path,
  stroke: String,
  mode: String,
  fill1: String,
  fill2: String,
  closed: Bool,
) -> RenderPath {
  RenderPath(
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
  )
}

fn with_transform(
  rp: RenderPath,
  pivot_x: Float,
  pivot_y: Float,
  base_angle: Float,
  spin_rate: Float,
) -> RenderPath {
  RenderPath(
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
  )
}

fn rect_points(a: Point, b: Point) -> List(Point) {
  let Point(x0, y0) = a
  let Point(x1, y1) = b
  [
    Point(x0, y0),
    Point(x1, y0),
    Point(x1, y1),
    Point(x0, y1),
  ]
}

fn circle_points(center: Point, radius: Float) -> List(Point) {
  let Point(cx, cy) = center
  circle_points_loop(cx, cy, radius, 0, [])
}

fn circle_points_loop(
  cx: Float,
  cy: Float,
  radius: Float,
  i: Int,
  acc: List(Point),
) -> List(Point) {
  case i >= circle_segments {
    True -> list.reverse(acc)
    False -> {
      let t =
        int.to_float(i) *. 2.0 *. pi /. int.to_float(circle_segments)
      circle_points_loop(
        cx,
        cy,
        radius,
        i + 1,
        [Point(cx +. radius *. cos(t), cy +. radius *. sin(t)), ..acc],
      )
    }
  }
}

fn hue_to_css(hue: Float) -> String {
  "hsl(" <> float.to_string(hue) <> ", 75%, 55%)"
}

fn stroke_for(_fill: String) -> String {
  "rgba(255, 255, 255, 0.85)"
}
