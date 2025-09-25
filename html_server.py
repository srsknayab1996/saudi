#!/usr/bin/env python3
"""
Simple HTTP Server for Saudi Cybersecurity Workforce Optimization System
Serve HTML interface locally
"""

import http.server
import socketserver
import os
import webbrowser
import threading
import time

# Define the port to run the server on
PORT = 8080

# Get the current directory (where this script is located)
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

def start_server():
    """Start the HTTP server"""
    try:
        with socketserver.TCPServer(("", PORT), Handler) as httpd:
            print(f"🚀 Saudi Cybersecurity Workforce Optimization System")
            print(f"🌐 Serving HTML interface at: http://localhost:{PORT}")
            print(f"📂 Serving files from: {DIRECTORY}")
            print(f"⏹️  Press Ctrl+C to stop the server")
            print()
            
            # Open browser automatically after a short delay
            def open_browser():
                time.sleep(2)
                webbrowser.open(f"http://localhost:{PORT}")
            
            # Start browser opening in a separate thread
            browser_thread = threading.Thread(target=open_browser)
            browser_thread.daemon = True
            browser_thread.start()
            
            # Start the server
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print("\n🛑 Server stopped by user")
    except Exception as e:
        print(f"❌ Error starting server: {e}")

if __name__ == "__main__":
    start_server()