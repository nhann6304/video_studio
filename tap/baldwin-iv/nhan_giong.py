"""Máy chủ nhỏ chỉ nghe 127.0.0.1:8766, nhận POST biểu mẫu (trường name, b64 = data URL) và lưu tệp vào thư mục đích."""
import base64, http.server, pathlib, sys, urllib.parse
OUT = pathlib.Path(sys.argv[1]); OUT.mkdir(parents=True, exist_ok=True)
class H(http.server.BaseHTTPRequestHandler):
    def do_POST(self):
        n = int(self.headers.get('Content-Length', 0)); q = urllib.parse.parse_qs(self.rfile.read(n).decode('ascii', 'ignore'))
        name = pathlib.Path(q.get('name', ['giong.mp3'])[0]).name; b = q.get('b64', [''])[0]
        if ',' in b: b = b.split(',', 1)[1]
        data = base64.b64decode(b); (OUT / name).write_bytes(data)
        self.send_response(200); self.send_header('Content-Type', 'text/plain; charset=utf-8'); self.end_headers(); self.wfile.write(f'OK {name} {len(data)} bytes'.encode())
        print('saved', name, len(data), flush=True)
    def log_message(self, *a): pass
http.server.HTTPServer(('127.0.0.1', 8766), H).serve_forever()
