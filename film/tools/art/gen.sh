#!/usr/bin/env bash
# usage: gen.sh <name> <prompt-file> <ref.png>...   -> gen/<name>/<name>.png (Codex native image generation)
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"; name="$1"; prompt="$2"; shift 2
dir="$here/gen/$name"; mkdir -p "$dir"
args=(); for r in "$@"; do cp "$r" "$dir/ref-$(basename "$r")"; args+=(-i "$dir/ref-$(basename "$r")"); done
{ cat "$prompt"; printf '\n\nUse your built-in image_gen tool with the attached image(s) as reference images. Generate exactly ONE image, landscape or portrait exactly like the first reference unless told otherwise. Do not post-process it with code. Copy the result into the current directory as ./%s.png and print its pixel size.\n' "$name"; } > "$dir/prompt.txt"
codex exec --skip-git-repo-check --sandbox workspace-write -C "$dir" "${args[@]}" < "$dir/prompt.txt" > "$dir/run.log" 2>&1
ls -l "$dir/$name.png"
