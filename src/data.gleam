//// The library of saved drawings. A drawing is a name and the source of its draw
//// function.

import examples
import gleam/dynamic/decode
import gleam/json
import gleam/list
import gleam/result

/// One key holds the whole library (names, sources, and which is selected).
const storage_key = "animator-library"

// ── localStorage (data_ffi.mjs) ───────────────────────────────────────────────

/// The string stored in localStorage under key, or an Error if there isn't one.
@external(javascript, "./data_ffi.mjs", "storageGet")
pub fn storage_get(key: String) -> Result(String, Nil)

/// Store value in localStorage under key, replacing anything already there. If that
/// isn't possible, this logs the reason to the browser console.
@external(javascript, "./data_ffi.mjs", "storageSet")
pub fn storage_set(key: String, value: String) -> Nil

// ── Prompts (data_ffi.mjs) ────────────────────────────────────────────────────

/// Prompt the user to name a new drawing; "" (empty string) means they
/// cancelled or left it blank.
@external(javascript, "./data_ffi.mjs", "promptDrawingName")
pub fn prompt_drawing_name() -> String

/// Prompt to rename a drawing; `current` is the default text in the dialog.
/// "" means cancelled or blank.
@external(javascript, "./data_ffi.mjs", "promptDrawingRename")
pub fn prompt_drawing_rename(current: String) -> String

// ── Library ───────────────────────────────────────────────────────────────────

pub type Library {
  Library(drawings: List(#(String, String)), current: String)
}

/// Load the saved library, or start from examples.all when nothing is stored /
/// the stored JSON can't be read.
pub fn load_library() -> Library {
  case storage_get(storage_key) {
    Error(_) -> default_library()
    Ok(raw) ->
      case decode_library(raw) {
        Ok(lib) -> lib
        Error(_) -> default_library()
      }
  }
}

/// Persist the full library under the single storage key.
pub fn save_library(library: Library) -> Nil {
  storage_set(storage_key, encode_library(library))
}

/// Insert or replace the source for name, keeping order: existing names stay
/// in place; a brand-new name is appended.
pub fn upsert(
  drawings: List(#(String, String)),
  name: String,
  source: String,
) -> List(#(String, String)) {
  case list.any(drawings, fn(d) { d.0 == name }) {
    True ->
      list.map(drawings, fn(d) {
        case d.0 == name {
          True -> #(name, source)
          False -> d
        }
      })
    False -> list.append(drawings, [#(name, source)])
  }
}

/// Source text for the named drawing, if present.
pub fn source_of(
  drawings: List(#(String, String)),
  name: String,
) -> Result(String, Nil) {
  list.find_map(drawings, fn(d) {
    case d.0 == name {
      True -> Ok(d.1)
      False -> Error(Nil)
    }
  })
}

/// True when a drawing with this name already exists.
pub fn has_name(drawings: List(#(String, String)), name: String) -> Bool {
  list.any(drawings, fn(d) { d.0 == name })
}

/// Remove the named drawing. Fails if it isn't in the library.
pub fn delete(
  drawings: List(#(String, String)),
  name: String,
) -> Result(List(#(String, String)), Nil) {
  case has_name(drawings, name) {
    False -> Error(Nil)
    True -> Ok(list.filter(drawings, fn(d) { d.0 != name }))
  }
}

/// Rename old_name to new_name in place. Fails if old is missing or new_name
/// is already used by a different drawing.
pub fn rename(
  drawings: List(#(String, String)),
  old_name: String,
  new_name: String,
) -> Result(List(#(String, String)), Nil) {
  case old_name == new_name {
    True -> Ok(drawings)
    False ->
      case has_name(drawings, new_name) {
        True -> Error(Nil)
        False ->
          case has_name(drawings, old_name) {
            False -> Error(Nil)
            True ->
              Ok(
                list.map(drawings, fn(d) {
                  case d.0 == old_name {
                    True -> #(new_name, d.1)
                    False -> d
                  }
                }),
              )
          }
      }
  }
}

fn default_library() -> Library {
  let drawings = examples.all
  let current = case drawings {
    [#(name, _), ..] -> name
    [] -> "drawing"
  }
  Library(drawings:, current:)
}

fn encode_library(library: Library) -> String {
  json.object([
    #("current", json.string(library.current)),
    #(
      "drawings",
      json.array(library.drawings, fn(d) {
        json.object([
          #("name", json.string(d.0)),
          #("source", json.string(d.1)),
        ])
      }),
    ),
  ])
  |> json.to_string
}

fn decode_library(raw: String) -> Result(Library, Nil) {
  let drawing_decoder = {
    use name <- decode.field("name", decode.string)
    use source <- decode.field("source", decode.string)
    decode.success(#(name, source))
  }
  let library_decoder = {
    use current <- decode.field("current", decode.string)
    use drawings <- decode.field("drawings", decode.list(drawing_decoder))
    decode.success(Library(drawings:, current:))
  }
  json.parse(from: raw, using: library_decoder)
  |> result.replace_error(Nil)
  |> result.try(fn(lib) {
    // Drop empty libraries and unknown current names.
    case lib.drawings {
      [] -> Error(Nil)
      _ ->
        case source_of(lib.drawings, lib.current) {
          Ok(_) -> Ok(lib)
          Error(_) -> {
            let assert [#(name, _), ..] = lib.drawings
            Ok(Library(..lib, current: name))
          }
        }
    }
  })
}
