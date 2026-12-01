//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
  promptDrawingRename as prompt_drawing_rename,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";

export { prompt_drawing_name, prompt_drawing_rename, storage_get, storage_set };

const FILEPATH = "src/data.gleam";

export class Library extends $CustomType {
  constructor(drawings, current) {
    super();
    this.drawings = drawings;
    this.current = current;
  }
}
export const Library$Library = (drawings, current) =>
  new Library(drawings, current);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$0 = (value) => value.drawings;
export const Library$Library$current = (value) => value.current;
export const Library$Library$1 = (value) => value.current;

/**
 * One key holds the whole library (names, sources, and which is selected).
 * 
 * @ignore
 */
const storage_key = "animator-library";

function default_library() {
  let drawings = $examples.all;
  let _block;
  if (drawings instanceof $Empty) {
    _block = "drawing";
  } else {
    let name = drawings.head[0];
    _block = name;
  }
  let current = _block;
  return new Library(drawings, current);
}

/**
 * Source text for the named drawing, if present.
 */
export function source_of(drawings, name) {
  return $list.find_map(
    drawings,
    (d) => {
      let $ = d[0] === name;
      if ($) {
        return new Ok(d[1]);
      } else {
        return new Error(undefined);
      }
    },
  );
}

function decode_library(raw) {
  let drawing_decoder = $decode.field(
    "name",
    $decode.string,
    (name) => {
      return $decode.field(
        "source",
        $decode.string,
        (source) => { return $decode.success([name, source]); },
      );
    },
  );
  let library_decoder = $decode.field(
    "current",
    $decode.string,
    (current) => {
      return $decode.field(
        "drawings",
        $decode.list(drawing_decoder),
        (drawings) => { return $decode.success(new Library(drawings, current)); },
      );
    },
  );
  let _pipe = $json.parse(raw, library_decoder);
  let _pipe$1 = $result.replace_error(_pipe, undefined);
  return $result.try$(
    _pipe$1,
    (lib) => {
      let $ = lib.drawings;
      if ($ instanceof $Empty) {
        return new Error(undefined);
      } else {
        let $1 = source_of(lib.drawings, lib.current);
        if ($1 instanceof Ok) {
          return new Ok(lib);
        } else {
          let $2 = lib.drawings;
          let name;
          if ($2 instanceof $Empty) {
            throw makeError(
              "let_assert",
              FILEPATH,
              "data",
              172,
              "decode_library",
              "Pattern match failed, no pattern matched the value.",
              {
                value: $2,
                start: 5392,
                end: 5434,
                pattern_start: 5403,
                pattern_end: 5419
              }
            )
          } else {
            name = $2.head[0];
          }
          return new Ok(new Library(lib.drawings, name));
        }
      }
    },
  );
}

/**
 * Load the saved library, or start from examples.all when nothing is stored /
 * the stored JSON can't be read.
 */
export function load_library() {
  let $ = storage_get(storage_key);
  if ($ instanceof Ok) {
    let raw = $[0];
    let $1 = decode_library(raw);
    if ($1 instanceof Ok) {
      let lib = $1[0];
      return lib;
    } else {
      return default_library();
    }
  } else {
    return default_library();
  }
}

function encode_library(library) {
  let _pipe = $json.object(
    listPrepend(
      ["current", $json.string(library.current)],
      listPrepend(
        [
          "drawings",
          $json.array(
            library.drawings,
            (d) => {
              return $json.object(
                listPrepend(
                  ["name", $json.string(d[0])],
                  listPrepend(["source", $json.string(d[1])], $List$Empty$const),
                ),
              );
            },
          ),
        ],
        $List$Empty$const,
      ),
    ),
  );
  return $json.to_string(_pipe);
}

/**
 * Persist the full library under the single storage key.
 */
export function save_library(library) {
  return storage_set(storage_key, encode_library(library));
}

/**
 * Insert or replace the source for name, keeping order: existing names stay
 * in place; a brand-new name is appended.
 */
export function upsert(drawings, name, source) {
  let $ = $list.any(drawings, (d) => { return d[0] === name; });
  if ($) {
    return $list.map(
      drawings,
      (d) => {
        let $1 = d[0] === name;
        if ($1) {
          return [name, source];
        } else {
          return d;
        }
      },
    );
  } else {
    return $list.append(
      drawings,
      listPrepend([name, source], $List$Empty$const),
    );
  }
}

/**
 * True when a drawing with this name already exists.
 */
export function has_name(drawings, name) {
  return $list.any(drawings, (d) => { return d[0] === name; });
}

/**
 * Rename old_name to new_name in place. Fails if old is missing or new_name
 * is already used by a different drawing.
 */
export function rename(drawings, old_name, new_name) {
  let $ = old_name === new_name;
  if ($) {
    return new Ok(drawings);
  } else {
    let $1 = has_name(drawings, new_name);
    if ($1) {
      return new Error(undefined);
    } else {
      let $2 = has_name(drawings, old_name);
      if ($2) {
        return new Ok(
          $list.map(
            drawings,
            (d) => {
              let $3 = d[0] === old_name;
              if ($3) {
                return [new_name, d[1]];
              } else {
                return d;
              }
            },
          ),
        );
      } else {
        return new Error(undefined);
      }
    }
  }
}
