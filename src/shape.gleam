//// The drawing Path types produced by the evaluator and rendered by the
//// animator.
////
//// The canvas maps a 1000-wide box centred on the origin onto its full size, and
//// x, y, and thickness are all in those units.

/// A point in world coordinates.
pub type Point {
  Point(x: Float, y: Float)
}

pub type Shape {
  Line(start: Point, end: Point)
  /// Axis-aligned rectangle from corner a to corner b, filled with a solid
  /// hue (degrees 0–360 → HSL).
  FilledRect(a: Point, b: Point, hue: Float)
  /// Same rectangle, filled with a linear gradient from hue1 to hue2.
  GradientRect(a: Point, b: Point, hue1: Float, hue2: Float)
  /// Circle centred at center with the given radius, solid fill hue.
  FilledCircle(center: Point, radius: Float, hue: Float)
  /// Circle filled with a linear gradient from hue1 to hue2 across its box.
  GradientCircle(center: Point, radius: Float, hue1: Float, hue2: Float)
  /// Draw `shape` rotated by a fixed angle (degrees) around `pivot`.
  Rotate(shape: Shape, pivot: Point, degrees: Float)
  /// Draw `shape` spinning around `pivot` at `deg_per_tenth` degrees per
  /// animation clock tick (1/10 s).
  Spin(shape: Shape, pivot: Point, deg_per_tenth: Float)
}

pub type Path {
  // start and end are the times (in tenths of a second) between which the path is
  // drawn: the reveal runs linearly from nothing at start to the complete shape at
  // end. A path with end <= start appears complete the moment it starts.
  Path(shape: Shape, start: Float, end: Float, thickness: Float)
}
