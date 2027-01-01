"""Serve AIRSYNTH only on the user's own device, using the standard library."""
import argparse
import http.server
import mimetypes
import pathlib
import threading
import webbrowser

ROOT = pathlib.Path(__file__).resolve().parent / "web"
mimetypes.add_type("text/javascript", ".mjs")
mimetypes.add_type("application/wasm", ".wasm")
mimetypes.add_type("application/octet-stream", ".task")

class LocalHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def list_directory(self, path):
        self.send_error(404, "Not found")
        return None

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cache-Control", "no-cache")
        self.send_header("Permissions-Policy", "camera=(self), microphone=()")
        super().end_headers()

def main():
    parser = argparse.ArgumentParser(description="AIRSYNTH local studio")
    parser.add_argument("--no-open", action="store_true", help="Do not open browser")
    args = parser.parse_args()
    if not (ROOT / "index.html").is_file():
        raise SystemExit("Web files missing. Please extract the entire ZIP.")
    try:
        server = http.server.ThreadingHTTPServer(("127.0.0.1", 8765), LocalHandler)
    except OSError:
        server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), LocalHandler)
    with server:
        url = f"http://127.0.0.1:{server.server_port}/"
        print("AIRSYNTH - Local HTML studio", flush=True)
        print("Open this URL in Chrome or Edge:", url, flush=True)
        print("Only this computer can connect. Close this window or press Ctrl+C to stop.", flush=True)
        if not args.no_open:
            threading.Thread(target=webbrowser.open, args=(url,), daemon=True).start()
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("\nLocal server stopped.", flush=True)

if __name__ == "__main__":
    main()
