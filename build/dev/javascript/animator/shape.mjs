//# sourceMappingURL=shape.mjs.map
import { CustomType as $CustomType } from "./gleam.mjs";

export class Point extends $CustomType {
  constructor(x, y) {
    super();
    this.x = x;
    this.y = y;
  }
}
export const Point$Point = (x, y) => new Point(x, y);
export const Point$isPoint = (value) => value instanceof Point;
export const Point$Point$x = (value) => value.x;
export const Point$Point$0 = (value) => value.x;
export const Point$Point$y = (value) => value.y;
export const Point$Point$1 = (value) => value.y;

export class Line extends $CustomType {
  constructor(start, end) {
    super();
    this.start = start;
    this.end = end;
  }
}
export const Shape$Line = (start, end) => new Line(start, end);
export const Shape$isLine = (value) => value instanceof Line;
export const Shape$Line$start = (value) => value.start;
export const Shape$Line$0 = (value) => value.start;
export const Shape$Line$end = (value) => value.end;
export const Shape$Line$1 = (value) => value.end;

/**
 * Axis-aligned rectangle from corner a to corner b, filled with a solid
 * hue (degrees 0–360 → HSL).
 */
export class FilledRect extends $CustomType {
  constructor(a, b, hue) {
    super();
    this.a = a;
    this.b = b;
    this.hue = hue;
  }
}
export const Shape$FilledRect = (a, b, hue) => new FilledRect(a, b, hue);
export const Shape$isFilledRect = (value) => value instanceof FilledRect;
export const Shape$FilledRect$a = (value) => value.a;
export const Shape$FilledRect$0 = (value) => value.a;
export const Shape$FilledRect$b = (value) => value.b;
export const Shape$FilledRect$1 = (value) => value.b;
export const Shape$FilledRect$hue = (value) => value.hue;
export const Shape$FilledRect$2 = (value) => value.hue;

/**
 * Same rectangle, filled with a linear gradient from hue1 to hue2.
 */
export class GradientRect extends $CustomType {
  constructor(a, b, hue1, hue2) {
    super();
    this.a = a;
    this.b = b;
    this.hue1 = hue1;
    this.hue2 = hue2;
  }
}
export const Shape$GradientRect = (a, b, hue1, hue2) =>
  new GradientRect(a, b, hue1, hue2);
export const Shape$isGradientRect = (value) => value instanceof GradientRect;
export const Shape$GradientRect$a = (value) => value.a;
export const Shape$GradientRect$0 = (value) => value.a;
export const Shape$GradientRect$b = (value) => value.b;
export const Shape$GradientRect$1 = (value) => value.b;
export const Shape$GradientRect$hue1 = (value) => value.hue1;
export const Shape$GradientRect$2 = (value) => value.hue1;
export const Shape$GradientRect$hue2 = (value) => value.hue2;
export const Shape$GradientRect$3 = (value) => value.hue2;

/**
 * Circle centred at center with the given radius, solid fill hue.
 */
export class FilledCircle extends $CustomType {
  constructor(center, radius, hue) {
    super();
    this.center = center;
    this.radius = radius;
    this.hue = hue;
  }
}
export const Shape$FilledCircle = (center, radius, hue) =>
  new FilledCircle(center, radius, hue);
export const Shape$isFilledCircle = (value) => value instanceof FilledCircle;
export const Shape$FilledCircle$center = (value) => value.center;
export const Shape$FilledCircle$0 = (value) => value.center;
export const Shape$FilledCircle$radius = (value) => value.radius;
export const Shape$FilledCircle$1 = (value) => value.radius;
export const Shape$FilledCircle$hue = (value) => value.hue;
export const Shape$FilledCircle$2 = (value) => value.hue;

/**
 * Circle filled with a linear gradient from hue1 to hue2 across its box.
 */
export class GradientCircle extends $CustomType {
  constructor(center, radius, hue1, hue2) {
    super();
    this.center = center;
    this.radius = radius;
    this.hue1 = hue1;
    this.hue2 = hue2;
  }
}
export const Shape$GradientCircle = (center, radius, hue1, hue2) =>
  new GradientCircle(center, radius, hue1, hue2);
export const Shape$isGradientCircle = (value) =>
  value instanceof GradientCircle;
export const Shape$GradientCircle$center = (value) => value.center;
export const Shape$GradientCircle$0 = (value) => value.center;
export const Shape$GradientCircle$radius = (value) => value.radius;
export const Shape$GradientCircle$1 = (value) => value.radius;
export const Shape$GradientCircle$hue1 = (value) => value.hue1;
export const Shape$GradientCircle$2 = (value) => value.hue1;
export const Shape$GradientCircle$hue2 = (value) => value.hue2;
export const Shape$GradientCircle$3 = (value) => value.hue2;

/**
 * Draw `shape` rotated by a fixed angle (degrees) around `pivot`.
 */
export class Rotate extends $CustomType {
  constructor(shape, pivot, degrees) {
    super();
    this.shape = shape;
    this.pivot = pivot;
    this.degrees = degrees;
  }
}
export const Shape$Rotate = (shape, pivot, degrees) =>
  new Rotate(shape, pivot, degrees);
export const Shape$isRotate = (value) => value instanceof Rotate;
export const Shape$Rotate$shape = (value) => value.shape;
export const Shape$Rotate$0 = (value) => value.shape;
export const Shape$Rotate$pivot = (value) => value.pivot;
export const Shape$Rotate$1 = (value) => value.pivot;
export const Shape$Rotate$degrees = (value) => value.degrees;
export const Shape$Rotate$2 = (value) => value.degrees;

/**
 * Draw `shape` spinning around `pivot` at `deg_per_tenth` degrees per
 * animation clock tick (1/10 s).
 */
export class Spin extends $CustomType {
  constructor(shape, pivot, deg_per_tenth) {
    super();
    this.shape = shape;
    this.pivot = pivot;
    this.deg_per_tenth = deg_per_tenth;
  }
}
export const Shape$Spin = (shape, pivot, deg_per_tenth) =>
  new Spin(shape, pivot, deg_per_tenth);
export const Shape$isSpin = (value) => value instanceof Spin;
export const Shape$Spin$shape = (value) => value.shape;
export const Shape$Spin$0 = (value) => value.shape;
export const Shape$Spin$pivot = (value) => value.pivot;
export const Shape$Spin$1 = (value) => value.pivot;
export const Shape$Spin$deg_per_tenth = (value) => value.deg_per_tenth;
export const Shape$Spin$2 = (value) => value.deg_per_tenth;

export class Path extends $CustomType {
  constructor(shape, start, end, thickness) {
    super();
    this.shape = shape;
    this.start = start;
    this.end = end;
    this.thickness = thickness;
  }
}
export const Path$Path = (shape, start, end, thickness) =>
  new Path(shape, start, end, thickness);
export const Path$isPath = (value) => value instanceof Path;
export const Path$Path$shape = (value) => value.shape;
export const Path$Path$0 = (value) => value.shape;
export const Path$Path$start = (value) => value.start;
export const Path$Path$1 = (value) => value.start;
export const Path$Path$end = (value) => value.end;
export const Path$Path$2 = (value) => value.end;
export const Path$Path$thickness = (value) => value.thickness;
export const Path$Path$3 = (value) => value.thickness;
