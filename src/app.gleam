//// Animator -- an application for program-generated drawings.

import builtins
import data.{Library}
import drawing
import editor
import errors
import evaluator.{VInt}
import examples
import gleam/dynamic/decode
import gleam/float
import gleam/int
import gleam/list
import gleam/option.{type Option, None, Some}
import gleam/result
import gleam/string
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/event
import mutable_dict
import parser
import render
import shape.{type Path}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = "https://Rxin-exe.github.io/animator/"

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = ""

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

/// Fallback / New-drawing starter that uses the fill-hue control.
const filled_starter =
  "fn draw(shape_slider: Int) -> List(Path) {
  [
    Path(
      FilledRect(Point(-180, -120), Point(180, 120), fill_hue),
      0,
      10,
      3,
    ),
    Path(
      GradientCircle(Point(0, 0), 70 + shape_slider / 2, fill_hue, fill_hue + 120),
      4,
      14,
      2,
    ),
  ]
}
"

/// Empty canvas for New drawings and replication challenge attempts.
const blank_starter =
  "fn draw(shape_slider: Int) -> List(Path) {
  []
}
"

const challenge_blank = blank_starter

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The code in the editor (always the current drawing's source).
    source: String,
    // Saved drawings: #(name, source), plus which name is selected.
    // current == "" means an unsaved blank draft from New.
    drawings: List(#(String, String)),
    current: String,
    // Inline naming field for New / Rename (empty mode = hidden).
    // naming_mode: "" | "new" | "rename"
    naming_mode: String,
    name_input: String,
    // Whether the code editor is shown.
    code_open: Bool,
    // None while the latest code runs cleanly; Some(message) after a parse
    // or evaluation failure, so the view can show it without mixing it into
    // a debug dump of paths.
    error: Option(String),
    // Value passed to draw as shape_slider, in [0, shape_max].
    shape_slider: Int,
    // Upper bound of the shape slider; editable so it isn't stuck at 100.
    shape_max: Int,
    // Fill color from the palette grid (hue 0–360); bound in draw code as fill_hue
    // and used by the paint bucket.
    fill_hue: Int,
    // Paint-bucket tool: click pockets formed by lines (string art, etc.).
    paint_bucket: Bool,
    // Eraser tool: click a filled pocket to clear just that fill.
    eraser: Bool,
    // After the drawing finishes, ripple the lines with a traveling wave.
    wave: Bool,
    // After the drawing finishes, sag / drip / snap the ink.
    ink: Bool,
    // Visual style pack: classic | neon | watercolor | blueprint.
    style: String,
    // Playback rate chosen by the speed slider: 1.0 is normal, negative
    // plays backward. Pause sets the canvas rate to 0 without changing this.
    speed: Float,
    // False while paused: canvas rate is 0 until Play.
    playing: Bool,
    // Canvas tools panel (bottom-right); starts collapsed for a clean view.
    controls_open: Bool,
    // Active tools tab: "play" | "paint" | "fx".
    tools_tab: String,
    // Replication challenge: recreate the current drawing from a hollow ghost.
    challenge_on: Bool,
    challenge_target: String,
    // Source to restore when leaving the challenge canvas.
    challenge_restore_source: String,
    challenge_best_ms: Float,
    challenge_last_pct: Float,
    challenge_elapsed_ms: Float,
    // Short status for library actions (saved / renamed / errors).
    notice: Option(String),
    // Delete requires a second click while this is True.
    delete_confirm: Bool,
  )
}

pub type Msg {
  SetCode(String)
  SelectDrawing(String)
  NewDrawing
  RenameDrawing
  DeleteDrawing
  SetNameInput(String)
  CommitName
  CancelNaming
  NameKey(String)
  SetShapeSlider(Int)
  SetShapeMax(Int)
  SetFillHue(Int)
  TogglePaintBucket
  ToggleEraser
  CanvasPaint(Float, Float)
  AutoRandomFills
  ClearFills
  SetSpeed(Float)
  Pause
  Play
  Reset
  ToggleWave
  ToggleInk
  SetStyle(String)
  ExportVideo
  ToggleControls
  SetToolsTab(String)
  StartChallenge
  LeaveChallenge
  CheckChallenge
  ChallengeTick

  // Layout controls
  ToggleCode
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let Library(drawings:, current:) = data.load_library()
  let source = case data.source_of(drawings, current) {
    Ok(s) -> s
    Error(_) -> filled_starter
  }
  #(
    Model(
      source:,
      drawings:,
      current:,
      naming_mode: "",
      name_input: "",
      code_open: True,
      error: None,
      shape_slider: 10,
      shape_max: 500,
      fill_hue: 200,
      paint_bucket: False,
      eraser: False,
      wave: False,
      ink: False,
      style: "classic",
      speed: 1.0,
      playing: True,
      controls_open: False,
      tools_tab: "play",
      challenge_on: False,
      challenge_target: "",
      challenge_restore_source: "",
      challenge_best_ms: 0.0,
      challenge_last_pct: 0.0,
      challenge_elapsed_ms: 0.0,
      notice: None,
      delete_confirm: False,
    ),
    // Mount the loaded drawing and evaluate it once.
    effect.batch([
      editor.mount(source, SetCode),
      effect.from(fn(dispatch) { dispatch(SetCode(source)) }),
    ]),
  )
}

fn format_pct(pct: Float) -> String {
  case pct <=. 0.0 {
    True -> "—"
    False -> {
      let tenths = float.round(pct *. 10.0)
      let whole = tenths / 10
      let frac = tenths % 10
      int.to_string(whole) <> "." <> int.to_string(frac) <> "%"
    }
  }
}

fn format_ms(ms: Float) -> String {
  case ms <=. 0.0 {
    True -> "—"
    False -> {
      let cents = float.round(ms /. 10.0)
      let whole = cents / 100
      let frac = cents % 100
      let frac_s = case frac < 10 {
        True -> "0" <> int.to_string(frac)
        False -> int.to_string(frac)
      }
      int.to_string(whole) <> "." <> frac_s <> "s"
    }
  }
}

fn challenge_tick_effect() -> Effect(Msg) {
  effect.from(fn(dispatch) {
    render.after(200, fn() { dispatch(ChallengeTick) })
  })
}

// Parse and evaluate a draw function at the given shape-slider value, returning
// the rendered paths on success, or a human-readable message on failure.
// Binds fill_hue in the global frame so draw code can read the color slider.
fn run_source(
  shape_slider: Int,
  fill_hue: Int,
  source: String,
) -> Result(List(Path), String) {
  let frame = builtins.global_frame()
  mutable_dict.insert(frame, "fill_hue", VInt(fill_hue))
  case parser.parse_program(source, frame) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.try_draw(shape_slider, program)
      // Convert Error(EvalError) to Error(String) with a useful error message.
      |> result.map_error(errors.error_message)
  }
}

fn persist(drawings: List(#(String, String)), current: String) -> Nil {
  data.save_library(Library(drawings:, current:))
}

/// Load source into CodeMirror and run SetCode so the canvas updates too.
fn open_drawing(source: String) -> Effect(Msg) {
  effect.batch([
    effect.from(fn(_) { render.clear_flood_fills() }),
    editor.mount(source, SetCode),
    effect.from(fn(dispatch) { dispatch(SetCode(source)) }),
  ])
}

fn blank_canvas() -> Effect(Msg) {
  effect.from(fn(_) {
    render.clear_flood_fills()
    render.set_drawing([])
    render.reset_clock()
  })
}

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    ToggleControls -> #(
      Model(..model, controls_open: !model.controls_open),
      effect.none(),
    )

    SetToolsTab(tab) -> #(Model(..model, tools_tab: tab), effect.none())

    // After each keystroke: save only once the drawing has a name.
    // During a challenge, edits are a temporary attempt and must not overwrite
    // the library drawing being replicated.
    SetCode(text) -> {
      let model = case model.challenge_on {
        True -> Model(..model, source: text)
        False ->
          case model.current {
            "" -> Model(..model, source: text)
            _ -> {
              let drawings = data.upsert(model.drawings, model.current, text)
              persist(drawings, model.current)
              Model(..model, drawings:, source: text)
            }
          }
      }
      case text {
        "" -> #(Model(..model, error: None), blank_canvas())
        _ ->
          case run_source(model.shape_slider, model.fill_hue, text) {
            Ok(paths) -> #(Model(..model, error: None), animate_drawing(paths))
            Error(msg) -> #(Model(..model, error: Some(msg)), effect.none())
          }
      }
    }

    // Select is navigation only — switch among existing drawings.
    SelectDrawing(name) ->
      switch_drawing(Model(..model, delete_confirm: False), name)

    // Begin inline naming (browser prompt is blocked in many environments).
    NewDrawing ->
      case model.challenge_on {
        True ->
          leave_then(model, fn(m) {
            #(
              Model(
                ..m,
                naming_mode: "new",
                name_input: "",
                delete_confirm: False,
                notice: None,
              ),
              effect.none(),
            )
          })
        False -> #(
          Model(
            ..model,
            naming_mode: "new",
            name_input: "",
            delete_confirm: False,
            notice: None,
          ),
          effect.none(),
        )
      }

    RenameDrawing ->
      case model.current {
        "" -> #(
          Model(..model, notice: Some("Open a saved drawing to rename it")),
          effect.none(),
        )
        cur -> #(
          Model(
            ..model,
            naming_mode: "rename",
            name_input: cur,
            delete_confirm: False,
            notice: None,
          ),
          effect.none(),
        )
      }

    DeleteDrawing ->
      case model.delete_confirm {
        False -> #(Model(..model, delete_confirm: True), effect.none())
        True -> delete_current_drawing(model)
      }

    SetNameInput(text) -> #(Model(..model, name_input: text), effect.none())

    CancelNaming -> #(
      Model(..model, naming_mode: "", name_input: "", notice: None),
      effect.none(),
    )

    CommitName -> commit_naming(model)

    NameKey(key) ->
      case key {
        "Enter" -> commit_naming(model)
        "Escape" -> #(
          Model(..model, naming_mode: "", name_input: "", notice: None),
          effect.none(),
        )
        _ -> #(model, effect.none())
      }

    // Shape slider: re-run draw with the new value, swap geometry, keep clock
    // so a finished drawing updates in place instead of replaying.
    SetShapeSlider(value) ->
      apply_shape(
        Model(..model, shape_slider: int.clamp(value, 0, model.shape_max)),
      )

    // Change the slider's upper bound. Clamp the current value if needed.
    SetShapeMax(max) -> {
      let shape_max = int.max(1, max)
      let shape_slider = int.clamp(model.shape_slider, 0, shape_max)
      apply_shape(Model(..model, shape_max:, shape_slider:))
    }

    SetFillHue(hue) ->
      apply_shape(Model(..model, fill_hue: int.clamp(hue, 0, 360)))

    TogglePaintBucket -> {
      let on = !model.paint_bucket
      let notice = case on {
        True ->
          Some("Paint bucket on — pick a palette color, then click a pocket.")
        False -> Some("Paint bucket off")
      }
      #(Model(..model, paint_bucket: on, eraser: False, notice:), effect.none())
    }

    ToggleEraser -> {
      let on = !model.eraser
      let notice = case on {
        True -> Some("Eraser on — click a filled shape or pocket to clear it.")
        False -> Some("Eraser off")
      }
      #(Model(..model, eraser: on, paint_bucket: False, notice:), effect.none())
    }

    CanvasPaint(nx, ny) ->
      case model.paint_bucket, model.eraser {
        True, _ -> {
          let h = int.to_float(model.fill_hue)
          #(
            Model(..model, notice: Some("Filled with palette color")),
            effect.from(fn(_) { render.add_flood_fill(nx, ny, h, h, False) }),
          )
        }
        False, True -> #(
          Model(..model, notice: Some("Erased fill")),
          effect.from(fn(_) { render.erase_flood_fill(nx, ny) }),
        )
        False, False -> #(model, effect.none())
      }

    AutoRandomFills -> #(
      Model(
        ..model,
        notice: Some(
          "Filled every interior pocket with a random gradient (one-time bake)",
        ),
      ),
      effect.from(fn(_) { render.auto_random_flood_fills(0) }),
    )

    ClearFills -> #(
      Model(..model, notice: Some("Cleared paint-bucket fills")),
      effect.from(fn(_) { render.clear_flood_fills() }),
    )

    // Speed slider: remember the chosen rate; apply it only while playing so
    // Pause isn't undone by dragging the slider.
    SetSpeed(rate) -> {
      let model = Model(..model, speed: rate)
      case model.playing {
        True -> #(model, effect.from(fn(_) { render.set_speed(rate) }))
        False -> #(model, effect.none())
      }
    }

    Pause -> #(
      Model(..model, playing: False),
      effect.from(fn(_) { render.set_speed(0.0) }),
    )

    Play -> #(
      Model(..model, playing: True),
      effect.from(fn(_) { render.set_speed(model.speed) }),
    )

    // Jump to an empty canvas; leave play/pause and speed as they are.
    Reset -> #(model, effect.from(fn(_) { render.reset_clock() }))

    ToggleWave -> {
      let on = !model.wave
      let notice = case on {
        True -> Some("Wave on — lines ripple after the drawing finishes.")
        False -> Some("Wave off")
      }
      #(
        Model(..model, wave: on, notice:),
        effect.from(fn(_) { render.set_wave(on) }),
      )
    }

    ToggleInk -> {
      let on = !model.ink
      let notice = case on {
        True ->
          Some("Ink physics on — strokes sag, drip, and snap when finished.")
        False -> Some("Ink physics off")
      }
      #(
        Model(..model, ink: on, notice:),
        effect.from(fn(_) { render.set_ink(on) }),
      )
    }

    SetStyle(name) -> #(
      Model(..model, style: name, notice: Some("Style: " <> name)),
      effect.from(fn(_) { render.set_style(name) }),
    )

    ExportVideo -> #(
      Model(
        ..model,
        notice: Some("Exporting WebM — playthrough + effects tail…"),
      ),
      effect.from(fn(_) { render.export_video() }),
    )

    StartChallenge -> start_challenge_run(model)

    LeaveChallenge -> leave_challenge_run(model)

    CheckChallenge -> check_challenge_match(model)

    ChallengeTick -> {
      case model.challenge_on {
        False -> #(model, effect.none())
        True -> #(
          Model(
            ..model,
            challenge_elapsed_ms: render.get_challenge_elapsed(),
            challenge_best_ms: render.get_challenge_best(model.challenge_target),
          ),
          challenge_tick_effect(),
        )
      }
    }
  }
}

fn start_challenge_run(model: Model) -> #(Model, Effect(Msg)) {
  case model.current {
    "" -> #(
      Model(
        ..model,
        notice: Some("Save/open a named drawing before replicating"),
      ),
      effect.none(),
    )
    target ->
      case run_source(model.shape_slider, model.fill_hue, model.source) {
        Error(msg) -> #(
          Model(
            ..model,
            error: Some(msg),
            notice: Some("Fix the drawing first"),
          ),
          effect.none(),
        )
        Ok([]) -> #(
          Model(
            ..model,
            notice: Some("Drawing is empty — nothing to replicate"),
          ),
          effect.none(),
        )
        Ok(paths) -> {
          let best = render.get_challenge_best(target)
          let restore = model.source
          #(
            Model(
              ..model,
              challenge_on: True,
              challenge_target: target,
              challenge_restore_source: restore,
              challenge_best_ms: best,
              challenge_last_pct: 0.0,
              challenge_elapsed_ms: 0.0,
              code_open: False,
              source: challenge_blank,
              error: None,
              notice: Some(
                "Replicate “"
                <> target
                <> "” — hollow ghost is the target; Check at ≥70%",
              ),
            ),
            effect.batch([
              effect.from(fn(_) {
                render.clear_flood_fills()
                render.start_challenge(to_render_paths(paths), target)
                render.set_drawing([])
                render.reset_clock()
              }),
              editor.mount(challenge_blank, SetCode),
              challenge_tick_effect(),
            ]),
          )
        }
      }
  }
}

fn leave_challenge_run(model: Model) -> #(Model, Effect(Msg)) {
  let restore = case model.challenge_restore_source {
    "" -> model.source
    src -> src
  }
  let model =
    Model(
      ..model,
      challenge_on: False,
      challenge_target: "",
      challenge_restore_source: "",
      challenge_last_pct: 0.0,
      challenge_elapsed_ms: 0.0,
      code_open: True,
      source: restore,
      notice: Some("Challenge canvas closed"),
    )
  #(
    model,
    effect.batch([
      effect.from(fn(_) { render.clear_challenge() }),
      open_drawing(restore),
    ]),
  )
}

fn check_challenge_match(model: Model) -> #(Model, Effect(Msg)) {
  case model.challenge_on {
    False -> #(
      Model(..model, notice: Some("Start a challenge first")),
      effect.none(),
    )
    True -> {
      let pct = render.score_challenge()
      let best = render.get_challenge_best(model.challenge_target)
      let elapsed = render.get_challenge_elapsed()
      let notice = case pct >=. 70.0 {
        True ->
          Some(
            "Matched "
            <> format_pct(pct)
            <> " in "
            <> format_ms(elapsed)
            <> " (best "
            <> format_ms(best)
            <> ")",
          )
        False ->
          Some("Match " <> format_pct(pct) <> " — need 70%+ to stop the clock")
      }
      #(
        Model(
          ..model,
          challenge_last_pct: pct,
          challenge_best_ms: best,
          challenge_elapsed_ms: elapsed,
          notice:,
        ),
        effect.none(),
      )
    }
  }
}

fn delete_current_drawing(model: Model) -> #(Model, Effect(Msg)) {
  case model.challenge_on {
    True -> leave_then(model, delete_current_drawing)
    False ->
      case model.current {
        "" -> #(
          Model(
            ..model,
            delete_confirm: False,
            notice: Some("Open a saved drawing to delete it"),
          ),
          effect.none(),
        )
        name ->
          case data.delete(model.drawings, name) {
            Error(_) -> #(
              Model(
                ..model,
                delete_confirm: False,
                notice: Some("Couldn't delete that drawing"),
              ),
              effect.none(),
            )
            Ok([]) -> {
              // Keep a usable library: fall back to the built-in examples.
              let drawings = examples.all
              let current = case drawings {
                [#(n, _), ..] -> n
                [] -> "drawing"
              }
              let source = case data.source_of(drawings, current) {
                Ok(s) -> s
                Error(_) -> blank_starter
              }
              persist(drawings, current)
              #(
                Model(
                  ..model,
                  drawings:,
                  current:,
                  source:,
                  delete_confirm: False,
                  notice: Some("Deleted “" <> name <> "”"),
                ),
                open_drawing(source),
              )
            }
            Ok(drawings) -> {
              let next = case drawings {
                [#(n, _), ..] -> n
                [] -> ""
              }
              let source = case data.source_of(drawings, next) {
                Ok(s) -> s
                Error(_) -> blank_starter
              }
              persist(drawings, next)
              #(
                Model(
                  ..model,
                  drawings:,
                  current: next,
                  source:,
                  delete_confirm: False,
                  notice: Some("Deleted “" <> name <> "”"),
                ),
                open_drawing(source),
              )
            }
          }
      }
  }
}

fn switch_drawing(model: Model, name: String) -> #(Model, Effect(Msg)) {
  case model.challenge_on {
    True -> leave_then(model, fn(m) { switch_drawing(m, name) })
    False ->
      case name == model.current {
        True -> #(model, effect.none())
        False ->
          case data.source_of(model.drawings, name) {
            Error(_) -> #(
              Model(..model, notice: Some("Couldn't open that drawing")),
              effect.none(),
            )
            Ok(source) -> {
              // Persist the drawing we're leaving only if it was already named.
              let drawings = case model.current {
                "" -> model.drawings
                _ -> data.upsert(model.drawings, model.current, model.source)
              }
              persist(drawings, name)
              #(
                Model(
                  ..model,
                  drawings:,
                  current: name,
                  name_input: name,
                  source:,
                  notice: None,
                ),
                open_drawing(source),
              )
            }
          }
      }
  }
}

fn commit_naming(model: Model) -> #(Model, Effect(Msg)) {
  let name = string.trim(model.name_input)
  case model.naming_mode, name {
    _, "" -> #(Model(..model, notice: Some("Type a name first")), effect.none())
    "new", _ ->
      case data.has_name(model.drawings, name) {
        True -> #(
          Model(..model, notice: Some("“" <> name <> "” already exists")),
          effect.none(),
        )
        False -> {
          let drawings = case model.current {
            "" -> model.drawings
            cur -> data.upsert(model.drawings, cur, model.source)
          }
          let drawings = data.upsert(drawings, name, blank_starter)
          persist(drawings, name)
          #(
            Model(
              ..model,
              drawings:,
              current: name,
              naming_mode: "",
              name_input: "",
              source: blank_starter,
              error: None,
              notice: Some("Created “" <> name <> "”"),
            ),
            open_drawing(blank_starter),
          )
        }
      }
    "rename", _ ->
      case model.current {
        "" -> #(
          Model(
            ..model,
            naming_mode: "",
            notice: Some("Open a saved drawing to rename it"),
          ),
          effect.none(),
        )
        old ->
          case data.rename(model.drawings, old, name) {
            Error(_) -> #(
              Model(..model, notice: Some("“" <> name <> "” already exists")),
              effect.none(),
            )
            Ok(drawings) -> {
              let drawings = data.upsert(drawings, name, model.source)
              persist(drawings, name)
              #(
                Model(
                  ..model,
                  drawings:,
                  current: name,
                  naming_mode: "",
                  name_input: "",
                  notice: Some("Renamed to “" <> name <> "”"),
                ),
                effect.none(),
              )
            }
          }
      }
    _, _ -> #(
      Model(..model, naming_mode: "", name_input: "", notice: None),
      effect.none(),
    )
  }
}

fn leave_then(
  model: Model,
  next: fn(Model) -> #(Model, Effect(Msg)),
) -> #(Model, Effect(Msg)) {
  let #(left, leave_fx) = leave_challenge_run(model)
  let #(model2, next_fx) = next(left)
  #(model2, effect.batch([leave_fx, next_fx]))
}

/// Re-evaluate draw at model.shape_slider and push paths without resetting
/// the clock (shape / max changes).
fn apply_shape(model: Model) -> #(Model, Effect(Msg)) {
  case run_source(model.shape_slider, model.fill_hue, model.source) {
    Ok(paths) -> #(Model(..model, error: None), update_drawing(paths))
    Error(msg) -> #(Model(..model, error: Some(msg)), effect.none())
  }
}

fn to_render_paths(paths: List(Path)) -> List(render.RenderPath) {
  list.map(paths, fn(p) { render.render_path(p, "white") })
}

/// Push paths and restart the clock (used after code changes).
fn animate_drawing(paths: List(Path)) -> Effect(Msg) {
  effect.from(fn(_dispatch) {
    render.set_drawing(to_render_paths(paths))
    render.reset_clock()
  })
}

/// Push paths but keep the current clock (used when the shape slider moves).
fn update_drawing(paths: List(Path)) -> Effect(Msg) {
  effect.from(fn(_dispatch) { render.set_drawing(to_render_paths(paths)) })
}

// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and its rendered output on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      editor.view_panel(ToggleCode, view_drawing_select(model)),
    ]),
    view_anim(model),
  ])
}

/// Compact library controls: switch drawing, create, or rename.
fn view_drawing_select(model: Model) -> Element(Msg) {
  case model.naming_mode {
    "" -> view_library_idle(model)
    mode -> view_library_naming(model, mode)
  }
}

fn view_library_idle(model: Model) -> Element(Msg) {
  let drawing_options =
    list.map(model.drawings, fn(d) {
      let #(name, _) = d
      html.option(
        [attr.value(name), attr.selected(name == model.current)],
        name,
      )
    })
  html.div([attr.class("library-bar")], [
    html.select(
      [
        attr.class("drawing-select"),
        attr.attribute("data-test-id", "drawing-select"),
        attr.attribute("title", "Switch drawing"),
        attr.disabled(model.challenge_on),
        event.on_change(SelectDrawing),
      ],
      drawing_options,
    ),
    html.button(
      [
        attr.class("icon-btn"),
        attr.attribute("title", "Create a new named drawing"),
        attr.disabled(model.challenge_on),
        event.on_click(NewDrawing),
      ],
      [html.text("New")],
    ),
    html.button(
      [
        attr.class("icon-btn"),
        attr.attribute("title", "Rename the current drawing"),
        attr.disabled(model.challenge_on || model.current == ""),
        event.on_click(RenameDrawing),
      ],
      [html.text("Rename")],
    ),
    html.button(
      [
        attr.class(case model.delete_confirm {
          True -> "icon-btn icon-btn-on"
          False -> "icon-btn"
        }),
        attr.attribute(
          "title",
          case model.delete_confirm {
            True -> "Click again to permanently delete"
            False -> "Delete the current drawing"
          },
        ),
        attr.disabled(model.challenge_on || model.current == ""),
        event.on_click(DeleteDrawing),
      ],
      [
        html.text(case model.delete_confirm {
          True -> "Confirm"
          False -> "Delete"
        }),
      ],
    ),
  ])
}

fn view_library_naming(model: Model, mode: String) -> Element(Msg) {
  let #(placeholder, confirm) = case mode {
    "rename" -> #("New name", "Save")
    _ -> #("Drawing name", "Create")
  }
  html.div([attr.class("library-bar")], [
    html.input([
      attr.class("name-input"),
      attr.type_("text"),
      attr.placeholder(placeholder),
      attr.value(model.name_input),
      attr.attribute("aria-label", placeholder),
      attr.attribute("autofocus", "true"),
      event.on_input(SetNameInput),
      event.on_keydown(NameKey),
    ]),
    html.button(
      [
        attr.class("icon-btn icon-btn-on"),
        attr.attribute("title", confirm),
        event.on_click(CommitName),
      ],
      [html.text(confirm)],
    ),
    html.button(
      [
        attr.class("icon-btn"),
        attr.attribute("title", "Cancel"),
        event.on_click(CancelNaming),
      ],
      [html.text("Cancel")],
    ),
  ])
}

fn view_anim(model: Model) -> Element(Msg) {
  let canvas_class = case model.paint_bucket, model.eraser {
    True, _ -> "canvas canvas-paint"
    False, True -> "canvas canvas-erase"
    False, False -> "canvas"
  }
  html.div([attr.class("canvas-area")], [
    view_reveal_code(model),
    view_controls(model),
    // canvas.mjs looks up this id and draws into it. The .canvas class keeps
    // it a centred square so drawings aren't stretched.
    html.canvas([
      attr.id("animation-canvas"),
      attr.class(canvas_class),
      on_canvas_paint(),
    ]),
    view_error(model.error),
  ])
}

fn decode_number() -> decode.Decoder(Float) {
  decode.one_of(decode.float, or: [
    decode.map(decode.int, int.to_float),
  ])
}

/// Normalize click position to 0–1 so the paint bucket survives canvas resizes.
fn on_canvas_paint() -> attr.Attribute(Msg) {
  event.on("click", {
    use ox <- decode.field("offsetX", decode_number())
    use oy <- decode.field("offsetY", decode_number())
    use width <- decode.subfield(
      ["currentTarget", "clientWidth"],
      decode_number(),
    )
    use height <- decode.subfield(
      ["currentTarget", "clientHeight"],
      decode_number(),
    )
    let w = case width <=. 0.0 {
      True -> 1.0
      False -> width
    }
    let h = case height <=. 0.0 {
      True -> 1.0
      False -> height
    }
    decode.success(CanvasPaint(ox /. w, oy /. h))
  })
}

fn view_controls(model: Model) -> Element(Msg) {
  let shell_class = case model.controls_open {
    True -> "controls controls-open"
    False -> "controls controls-collapsed"
  }
  html.div([attr.class(shell_class)], [
    html.button(
      [
        attr.class("icon-btn controls-toggle"),
        attr.attribute("title", case model.controls_open {
          True -> "Hide tools"
          False -> "Show tools"
        }),
        event.on_click(ToggleControls),
      ],
      [
        html.text(case model.controls_open {
          True -> "▾ Tools"
          False -> "▴ Tools"
        }),
      ],
    ),
    // Always in the tree (CSS hides when collapsed) so Gradescope test ids stay findable.
    html.div([attr.class("controls-body")], [
      view_tools_tabs(model.tools_tab),
      // Panels stay mounted (visually hidden when inactive) so slider test ids remain.
      view_tab_panel("play", model.tools_tab, view_play_tab(model)),
      view_tab_panel("paint", model.tools_tab, view_paint_tab(model)),
      view_tab_panel("fx", model.tools_tab, view_fx_tab(model)),
    ]),
  ])
}

fn view_tools_tabs(active: String) -> Element(Msg) {
  html.div([attr.class("tools-tabs")], [
    tools_tab_btn("play", "Play", active),
    tools_tab_btn("paint", "Paint", active),
    tools_tab_btn("fx", "FX", active),
  ])
}

fn tools_tab_btn(id: String, label: String, active: String) -> Element(Msg) {
  html.button(
    [
      attr.class(case id == active {
        True -> "tools-tab tools-tab-active"
        False -> "tools-tab"
      }),
      attr.type_("button"),
      event.on_click(SetToolsTab(id)),
    ],
    [html.text(label)],
  )
}

fn view_tab_panel(
  id: String,
  active: String,
  content: List(Element(Msg)),
) -> Element(Msg) {
  let class = case id == active {
    True -> "tab-panel"
    False -> "tab-panel tab-panel-hidden"
  }
  html.div([attr.class(class)], content)
}

fn view_play_tab(model: Model) -> List(Element(Msg)) {
  [
    html.div([attr.class("playback")], [
      html.button(
        [
          attr.class("icon-btn"),
          attr.attribute("title", "Pause"),
          attr.disabled(!model.playing),
          event.on_click(Pause),
        ],
        [html.text("❚❚")],
      ),
      html.button(
        [
          attr.class("icon-btn"),
          attr.attribute("title", "Play"),
          attr.disabled(model.playing),
          event.on_click(Play),
        ],
        [html.text("▶")],
      ),
      html.button(
        [
          attr.class("icon-btn"),
          attr.attribute("title", "Reset"),
          event.on_click(Reset),
        ],
        [html.text("↺")],
      ),
    ]),
    html.label([attr.class("control")], [
      html.span([], [
        html.text(
          "shape "
          <> int.to_string(model.shape_slider)
          <> "/"
          <> int.to_string(model.shape_max),
        ),
      ]),
      html.input([
        attr.type_("range"),
        attr.min("0"),
        attr.max(int.to_string(model.shape_max)),
        attr.step("1"),
        attr.value(int.to_string(model.shape_slider)),
        attr.attribute("data-test-id", "shape-slider"),
        event.on_input(fn(s) {
          case int.parse(s) {
            Ok(n) -> SetShapeSlider(n)
            Error(_) -> SetShapeSlider(model.shape_slider)
          }
        }),
      ]),
    ]),
    html.label([attr.class("control")], [
      html.span([], [html.text("max " <> int.to_string(model.shape_max))]),
      html.input([
        attr.type_("range"),
        attr.min("1"),
        attr.max("1000"),
        attr.step("1"),
        attr.value(int.to_string(model.shape_max)),
        event.on_input(fn(s) {
          case int.parse(s) {
            Ok(n) -> SetShapeMax(n)
            Error(_) -> SetShapeMax(model.shape_max)
          }
        }),
      ]),
    ]),
    html.label([attr.class("control")], [
      html.span([], [html.text("speed " <> speed_label(model.speed))]),
      html.input([
        attr.type_("range"),
        attr.min("-20"),
        attr.max("20"),
        attr.step("1"),
        attr.value(int.to_string(speed_to_tenths(model.speed))),
        attr.attribute("data-test-id", "speed-slider"),
        event.on_input(fn(s) {
          case int.parse(s) {
            Ok(tenths) -> SetSpeed(tenths_to_speed(tenths))
            Error(_) -> SetSpeed(model.speed)
          }
        }),
      ]),
    ]),
    view_challenge_controls(model),
  ]
}

fn view_challenge_controls(model: Model) -> Element(Msg) {
  let label = case model.challenge_on {
    True -> "replicating “" <> model.challenge_target <> "”"
    False -> "replicate this drawing"
  }
  html.div([attr.class("challenge-box")], [
    html.span([attr.class("control-label")], [html.text(label)]),
    html.span([attr.class("challenge-score")], [
      html.text(
        format_ms(model.challenge_elapsed_ms)
        <> " · best "
        <> format_ms(model.challenge_best_ms)
        <> " · match "
        <> format_pct(model.challenge_last_pct),
      ),
    ]),
    html.div([attr.class("paint-tools")], [
      html.button(
        [
          attr.class(case model.challenge_on {
            True -> "icon-btn icon-btn-on"
            False -> "icon-btn"
          }),
          attr.attribute(
            "title",
            "Snapshot this drawing as a hollow ghost and start a timed blank canvas",
          ),
          attr.disabled(model.challenge_on || model.current == ""),
          event.on_click(StartChallenge),
        ],
        [html.text("Start")],
      ),
      html.button(
        [
          attr.class("icon-btn"),
          attr.attribute("title", "Score match (≥70% stops the clock)"),
          attr.disabled(!model.challenge_on),
          event.on_click(CheckChallenge),
        ],
        [html.text("Check")],
      ),
      html.button(
        [
          attr.class("icon-btn"),
          attr.attribute(
            "title",
            "Close the challenge canvas and restore the drawing",
          ),
          attr.disabled(!model.challenge_on),
          event.on_click(LeaveChallenge),
        ],
        [html.text("Done")],
      ),
    ]),
  ])
}

fn view_paint_tab(model: Model) -> List(Element(Msg)) {
  [
    html.div([attr.class("control")], [
      html.span([], [html.text("palette")]),
      view_color_grid(model.fill_hue),
    ]),
    html.div([attr.class("paint-tools")], [
      html.button(
        [
          attr.class(case model.paint_bucket {
            True -> "icon-btn icon-btn-on"
            False -> "icon-btn"
          }),
          attr.attribute(
            "title",
            "Fill pockets with the selected palette color",
          ),
          event.on_click(TogglePaintBucket),
        ],
        [
          html.text(case model.paint_bucket {
            True -> "Bucket ✓"
            False -> "Bucket"
          }),
        ],
      ),
      html.button(
        [
          attr.class(case model.eraser {
            True -> "icon-btn icon-btn-on"
            False -> "icon-btn"
          }),
          attr.attribute("title", "Erase a filled pocket"),
          event.on_click(ToggleEraser),
        ],
        [
          html.text(case model.eraser {
            True -> "Eraser ✓"
            False -> "Eraser"
          }),
        ],
      ),
      html.button(
        [
          attr.class("icon-btn"),
          attr.attribute("title", "Auto-fill every pocket"),
          event.on_click(AutoRandomFills),
        ],
        [html.text("Auto")],
      ),
      html.button(
        [
          attr.class("icon-btn"),
          attr.attribute("title", "Clear fills"),
          event.on_click(ClearFills),
        ],
        [html.text("Clear")],
      ),
    ]),
  ]
}

fn view_fx_tab(model: Model) -> List(Element(Msg)) {
  [
    html.label([attr.class("control")], [
      html.span([], [html.text("look")]),
      html.select(
        [attr.class("drawing-select style-select"), event.on_input(SetStyle)],
        [
          style_option("classic", model.style),
          style_option("neon", model.style),
          style_option("watercolor", model.style),
          style_option("blueprint", model.style),
        ],
      ),
    ]),
    html.div([attr.class("paint-tools")], [
      html.button(
        [
          attr.class(case model.wave {
            True -> "icon-btn icon-btn-on"
            False -> "icon-btn"
          }),
          attr.attribute(
            "title",
            "Wave: ripple lines after the drawing finishes",
          ),
          event.on_click(ToggleWave),
        ],
        [
          html.text(case model.wave {
            True -> "Wave ✓"
            False -> "Wave"
          }),
        ],
      ),
      html.button(
        [
          attr.class(case model.ink {
            True -> "icon-btn icon-btn-on"
            False -> "icon-btn"
          }),
          attr.attribute(
            "title",
            "Ink: sag, drip, and snap after the drawing finishes",
          ),
          event.on_click(ToggleInk),
        ],
        [
          html.text(case model.ink {
            True -> "Ink ✓"
            False -> "Ink"
          }),
        ],
      ),
      html.button(
        [
          attr.class("icon-btn"),
          attr.attribute("title", "Export a WebM of the playthrough"),
          event.on_click(ExportVideo),
        ],
        [html.text("Export")],
      ),
    ]),
  ]
}

fn style_option(name: String, selected: String) -> Element(Msg) {
  html.option([attr.value(name), attr.selected(name == selected)], name)
}

fn palette_hues() -> List(Int) {
  [
    0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300,
    320, 340,
  ]
}

fn view_color_grid(selected: Int) -> Element(Msg) {
  html.div(
    [attr.class("color-grid")],
    list.map(palette_hues(), fn(hue) {
      let selected_class = case hue == selected {
        True -> "color-cell color-cell-selected"
        False -> "color-cell"
      }
      html.button(
        [
          attr.class(selected_class),
          attr.type_("button"),
          attr.attribute("title", "hue " <> int.to_string(hue)),
          attr.style(
            "background",
            "hsl(" <> int.to_string(hue) <> ", 75%, 55%)",
          ),
          event.on_click(SetFillHue(hue)),
        ],
        [],
      )
    }),
  )
}

fn speed_to_tenths(rate: Float) -> Int {
  float.round(rate *. 10.0)
  |> int.clamp(-20, 20)
}

fn tenths_to_speed(tenths: Int) -> Float {
  int.to_float(int.clamp(tenths, -20, 20)) /. 10.0
}

fn speed_label(rate: Float) -> String {
  float.to_string(tenths_to_speed(speed_to_tenths(rate)))
}

/// Banner for the latest parse/eval failure. Hidden while error is None so
/// a clean run doesn't leave stale text over the canvas.
fn view_error(error: Option(String)) -> Element(Msg) {
  case error {
    None -> element.none()
    Some(msg) -> html.pre([attr.class("output output-error")], [html.text(msg)])
  }
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
