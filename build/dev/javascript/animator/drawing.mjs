//# sourceMappingURL=drawing.mjs.map
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $errors from "./errors.mjs";
import { BadDrawing, EvalError$PathLimit$const } from "./errors.mjs";
import * as $evaluator from "./evaluator.mjs";
import { VData, VInt, VList } from "./evaluator.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
} from "./gleam.mjs";
import * as $limits from "./limits.mjs";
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

function to_point(v) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      return new Error(new BadDrawing("expected a Point"));
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return new Error(new BadDrawing("expected a Point"));
      } else if ($1.tail instanceof $Empty) {
        let $2 = $.head;
        if ($2 instanceof VInt) {
          let $3 = $1.head;
          if ($3 instanceof VInt && v.tag === "Point") {
            let x = $2[0];
            let y = $3[0];
            return new Ok(new Point($int.to_float(x), $int.to_float(y)));
          } else {
            return new Error(new BadDrawing("expected a Point"));
          }
        } else {
          return new Error(new BadDrawing("expected a Point"));
        }
      } else {
        return new Error(new BadDrawing("expected a Point"));
      }
    }
  } else {
    return new Error(new BadDrawing("expected a Point"));
  }
}

function to_shape(v) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      return new Error(
        new BadDrawing("a Path's shape must be a recognized shape"),
      );
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return new Error(
          new BadDrawing("a Path's shape must be a recognized shape"),
        );
      } else {
        let $2 = $1.tail;
        if ($2 instanceof $Empty) {
          if (v.tag === "Line") {
            let start = $.head;
            let end = $1.head;
            return $result.try$(
              to_point(start),
              (a) => {
                return $result.try$(
                  to_point(end),
                  (b) => { return new Ok(new Line(a, b)); },
                );
              },
            );
          } else {
            return new Error(
              new BadDrawing("a Path's shape must be a recognized shape"),
            );
          }
        } else {
          let $3 = $2.tail;
          if ($3 instanceof $Empty) {
            let $4 = $2.head;
            if ($4 instanceof VInt) {
              let $5 = v.tag;
              if ($5 === "FilledRect") {
                let a = $.head;
                let b = $1.head;
                let hue = $4[0];
                return $result.try$(
                  to_point(a),
                  (p) => {
                    return $result.try$(
                      to_point(b),
                      (q) => {
                        return new Ok(new FilledRect(p, q, $int.to_float(hue)));
                      },
                    );
                  },
                );
              } else if ($5 === "FilledCircle") {
                let $6 = $1.head;
                if ($6 instanceof VInt) {
                  let center = $.head;
                  let hue = $4[0];
                  let radius = $6[0];
                  return $result.try$(
                    to_point(center),
                    (c) => {
                      return new Ok(
                        new FilledCircle(
                          c,
                          $int.to_float(radius),
                          $int.to_float(hue),
                        ),
                      );
                    },
                  );
                } else {
                  return new Error(
                    new BadDrawing("a Path's shape must be a recognized shape"),
                  );
                }
              } else if ($5 === "Rotate") {
                let inner = $.head;
                let pivot = $1.head;
                let degrees = $4[0];
                return $result.try$(
                  to_shape(inner),
                  (s) => {
                    return $result.try$(
                      to_point(pivot),
                      (p) => {
                        return new Ok(new Rotate(s, p, $int.to_float(degrees)));
                      },
                    );
                  },
                );
              } else if ($5 === "Spin") {
                let inner = $.head;
                let pivot = $1.head;
                let rate = $4[0];
                return $result.try$(
                  to_shape(inner),
                  (s) => {
                    return $result.try$(
                      to_point(pivot),
                      (p) => {
                        return new Ok(new Spin(s, p, $int.to_float(rate)));
                      },
                    );
                  },
                );
              } else {
                return new Error(
                  new BadDrawing("a Path's shape must be a recognized shape"),
                );
              }
            } else {
              return new Error(
                new BadDrawing("a Path's shape must be a recognized shape"),
              );
            }
          } else if ($3.tail instanceof $Empty) {
            let $4 = $2.head;
            if ($4 instanceof VInt) {
              let $5 = $3.head;
              if ($5 instanceof VInt) {
                let $6 = v.tag;
                if ($6 === "GradientRect") {
                  let a = $.head;
                  let b = $1.head;
                  let h1 = $4[0];
                  let h2 = $5[0];
                  return $result.try$(
                    to_point(a),
                    (p) => {
                      return $result.try$(
                        to_point(b),
                        (q) => {
                          return new Ok(
                            new GradientRect(
                              p,
                              q,
                              $int.to_float(h1),
                              $int.to_float(h2),
                            ),
                          );
                        },
                      );
                    },
                  );
                } else if ($6 === "GradientCircle") {
                  let $7 = $1.head;
                  if ($7 instanceof VInt) {
                    let center = $.head;
                    let h1 = $4[0];
                    let h2 = $5[0];
                    let radius = $7[0];
                    return $result.try$(
                      to_point(center),
                      (c) => {
                        return new Ok(
                          new GradientCircle(
                            c,
                            $int.to_float(radius),
                            $int.to_float(h1),
                            $int.to_float(h2),
                          ),
                        );
                      },
                    );
                  } else {
                    return new Error(
                      new BadDrawing(
                        "a Path's shape must be a recognized shape",
                      ),
                    );
                  }
                } else {
                  return new Error(
                    new BadDrawing("a Path's shape must be a recognized shape"),
                  );
                }
              } else {
                return new Error(
                  new BadDrawing("a Path's shape must be a recognized shape"),
                );
              }
            } else {
              return new Error(
                new BadDrawing("a Path's shape must be a recognized shape"),
              );
            }
          } else {
            return new Error(
              new BadDrawing("a Path's shape must be a recognized shape"),
            );
          }
        }
      }
    }
  } else {
    return new Error(
      new BadDrawing("a Path's shape must be a recognized shape"),
    );
  }
}

function to_path(v) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      return new Error(new BadDrawing("some element is not a well-formed path"));
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return new Error(
          new BadDrawing("some element is not a well-formed path"),
        );
      } else {
        let $2 = $1.tail;
        if ($2 instanceof $Empty) {
          return new Error(
            new BadDrawing("some element is not a well-formed path"),
          );
        } else {
          let $3 = $2.tail;
          if ($3 instanceof $Empty) {
            return new Error(
              new BadDrawing("some element is not a well-formed path"),
            );
          } else if ($3.tail instanceof $Empty) {
            let $4 = $1.head;
            if ($4 instanceof VInt) {
              let $5 = $2.head;
              if ($5 instanceof VInt) {
                let $6 = $3.head;
                if ($6 instanceof VInt && v.tag === "Path") {
                  let shape = $.head;
                  let start = $4[0];
                  let end = $5[0];
                  let thickness = $6[0];
                  return $result.try$(
                    to_shape(shape),
                    (s) => {
                      return new Ok(
                        new Path(
                          s,
                          $int.to_float(start),
                          $int.to_float(end),
                          $int.to_float(thickness),
                        ),
                      );
                    },
                  );
                } else {
                  return new Error(
                    new BadDrawing("some element is not a well-formed path"),
                  );
                }
              } else {
                return new Error(
                  new BadDrawing("some element is not a well-formed path"),
                );
              }
            } else {
              return new Error(
                new BadDrawing("some element is not a well-formed path"),
              );
            }
          } else {
            return new Error(
              new BadDrawing("some element is not a well-formed path"),
            );
          }
        }
      }
    }
  } else {
    return new Error(new BadDrawing("some element is not a well-formed path"));
  }
}

/**
 * Call the program's draw function on shape_slider, returning its list of
 * paths or the evaluation error, so the app can show failures.
 */
export function try_draw(shape_slider, global) {
  let $ = $evaluator.run(
    "draw",
    listPrepend(new VInt(shape_slider), $List$Empty$const),
    global,
  );
  if ($ instanceof Ok) {
    let $1 = $[0];
    if ($1 instanceof VList) {
      let items = $1[0];
      let $2 = $list.length(items) > $limits.path_limit;
      if ($2) {
        return new Error(EvalError$PathLimit$const);
      } else {
        return $list.try_map(items, to_path);
      }
    } else {
      return new Error(new BadDrawing("return value of draw is not a list"));
    }
  } else {
    return $;
  }
}
