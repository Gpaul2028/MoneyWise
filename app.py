"""Local Python server for the MoneyWise browser app.

The server only serves the app files. Ledger data stays in the browser's local
storage, which keeps each visitor's entries private and independent.
"""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os
import webbrowser


ROOT = Path(__file__).resolve().parent
PORT = int(os.environ.get("MONEYWISE_PORT", "8000"))


class MoneyWiseHandler(SimpleHTTPRequestHandler):
    """Serve only files inside the project folder."""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def main():
    address = ("127.0.0.1", PORT)
    server = ThreadingHTTPServer(address, MoneyWiseHandler)
    url = f"http://127.0.0.1:{PORT}/"
    print(f"MoneyWise is ready at {url}\nPress Ctrl+C to stop.")
    try:
        webbrowser.open(url)
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nMoneyWise server stopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
