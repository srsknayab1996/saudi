import http.server
import socketserver
import os

# Change to the project directory
os.chdir(r'c:\Users\Lucky\Desktop\saudi project')

PORT = 8082

Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Server running at http://localhost:{PORT}/")
    httpd.serve_forever()