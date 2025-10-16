import http.server
import socketserver

PORT = 8000

Handler = http.server.SimpleHTTPRequestHandler
Handler.extensions_map.update({
    '.js': 'application/javascript',
    '.html': 'text/html',
    '.css': 'text/css',
    '.csv': 'text/csv',
    '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
})

print(f"启动服务器在端口 {PORT}...")
print(f"请在浏览器中访问: http://localhost:{PORT}")
print("按 Ctrl+C 停止服务器")

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print("服务器运行中...")
    httpd.serve_forever()