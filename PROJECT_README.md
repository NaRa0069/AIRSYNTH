# AIRSYNTH

Version 1.1 | Gesture-controlled musical instrument | A Project by NaRa

AIRSYNTH is a client-side instrument that converts hand gestures into synthesized notes. The application uses MediaPipe Hand Landmarker (Tasks Vision 0.10.21), Canvas, and native Web Audio. There are no service fees, accounts or remote inference calls in the local edition.

## Running the project

- Extract the entire Full ZIP and execute `start_windows.bat` on Windows x64.
- The Source ZIP contains all editable code, documentation and model assets but omits the portable runtime. Use installed Python 3 with `python3 launch_local.py` (or `py -3 launch_local.py` on Windows).
- The launcher serves the `web/` directory at localhost; do not open the HTML via a file URL.
- Start the camera, grant browser permission, and use a well-lit scene. Practice mode does not require a camera.

## Project structure

| File | Responsibility |
| --- | --- |
| `web/index.html` | Performance stage, camera options, pads, loop recorder, event log |
| `web/style.css` | Responsive charcoal and orange interface |
| `web/app.mjs` | Camera lifecycle, tracking, gesture state, events and loop scheduling |
| `web/core.mjs` | Pure gesture calculations and note mapping |
| `web/audio.mjs` | Oscillator voices, envelopes, filters, delay, mixer and output |
| `web/vendor/` | Local hand model, MediaPipe JS/WASM, upstream metadata and licenses |
| `launch_local.py` | Loopback HTTP server and browser launcher |
| `runtime/` | Portable Python for Windows x64 (Full ZIP only) |

## Signal flow

Camera → Hand Landmarker (up to two hands, 21 points per hand) → pinch detection → note and expression mapping → Web Audio synth → speakers.

The normalized thumb/index distance is divided by the hand's wrist-to-middle-knuckle distance. Pinch onset is 0.32 and release is 0.45 to prevent rapid toggling. Horizontal pinch position selects one of nine C pentatonic notes starting at C4; vertical position controls expression. Fixed defaults in `app.mjs` use the analog synth, master volume 60%, and echo 15%. No sound-settings panel is displayed. Mirror and skeleton checkboxes control the camera overlay, and the selected view settings are stored locally.

Notes can also be triggered by the pads, keyboard or practice stage. The loop recorder captures the user's note events for up to 60 seconds; playback reconstructs notes with the synthesizer, not recorded audio or video. The timestamped session log retains the latest 600 events and can export CSV. Stop all sound releases voices and halts loop playback and active camera tracking.

## Dependencies and distribution

MediaPipe: https://github.com/google-ai-edge/mediapipe (Apache 2.0; see `web/vendor/LICENSE`).
Hand model: https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task.
Python: official 3.13.11 embeddable x64 distribution (see `runtime/LICENSE.txt`).

Third-party source and license documentation are preserved unchanged. The entire UI, launcher and project documentation use AIRSYNTH branding. Camera access and rendering depend on browser permissions and hardware/WebGL support.
