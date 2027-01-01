AIRSYNTH v1.1 - Local edition
=============================

Windows (64-bit / x64)
1. Extract the complete ZIP, e.g. D:\Projects\AIRSYNTH.
2. Double-click start_windows.bat. Keep the launcher window open.
3. Open the local page in Chrome or Edge with hardware acceleration enabled.
4. Click Start camera and allow camera access. Pinch thumb and index
   together to play. Move horizontally for pitch and vertically for expression.
5. Alternatively choose Practice mode, play the on-screen pads, use
   A S D F G H J K L, or hold and drag on the stage.
6. Close the launcher or press Ctrl+C to stop the server.

Version 1.1
- AIRSYNTH branding and a compact, professional dark/orange workspace.
- Removed the sound engine settings panel and footer privacy slogan.
- The built-in synth uses a fixed C pentatonic scale at octave 4.
- Mirror camera and Show hand skeleton remain in the camera toolbar.
- Session log with CSV export, practice pads, loop recorder, and
  Stop all sound remain available.

The hand model, browser code and WebAssembly are bundled. No sign-in,
paid API, billing or internet is required for local use. No microphone
access is requested. The launcher binds to 127.0.0.1 only.
The Full ZIP includes official portable Python 3.13.11 for Windows x64.
The Source ZIP excludes the runtime; install Python 3 or use your existing one.
For macOS/Linux with Python 3 installed, run python3 launch_local.py.
If using installed Python on Windows, run py -3 launch_local.py.
Do not open web/index.html directly (file://): use the launcher so
browser modules and tracking assets can load over localhost.

Editable files
web/index.html   Workspace interface
web/style.css    Layout and colors
web/app.mjs      Application, gesture tracking, event log, and loops
web/core.mjs     Pitch, scale, and gesture math
web/audio.mjs    Built-in Web Audio synthesizer
web/vendor/      MediaPipe dependencies and licenses
launch_local.py  Local HTTP server
start_windows.bat  Windows launcher
runtime/         Portable Python distribution and license

See PROJECT_README.md for architecture and developer notes.
