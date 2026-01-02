#!/usr/bin/env python3
"""
Tea Hills Dental Retreat - Local Development Server
Run this script to start the website locally.

Usage:
    python server.py

Then open:
    - Customer Site: http://localhost:8000/customer/
    - Admin Panel: http://localhost:8000/admin/
    
Admin Login:
    Username: admin
    Password: teahills2025
"""

import http.server
import socketserver
import os
import webbrowser
from threading import Timer

PORT = 8000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)
    
    def end_headers(self):
        # Enable CORS for local development
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        super().end_headers()

def open_browser():
    webbrowser.open(f'http://localhost:{PORT}/customer/')

if __name__ == "__main__":
    print("=" * 60)
    print("🦷 Tea Hills Dental Retreat - Development Server")
    print("=" * 60)
    print()
    print(f"📍 Server running at: http://localhost:{PORT}")
    print()
    print("🌐 Customer Website: http://localhost:{}/customer/".format(PORT))
    print("🔐 Admin Dashboard:  http://localhost:{}/admin/".format(PORT))
    print()
    print("📋 Admin Credentials:")
    print("   Username: admin")
    print("   Password: teahills2025")
    print()
    print("Press Ctrl+C to stop the server")
    print("=" * 60)
    
    # Open browser after a short delay
    Timer(1.5, open_browser).start()
    
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\nServer stopped. Goodbye! 👋")
