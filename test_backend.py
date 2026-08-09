from http.server import BaseHTTPRequestHandler, HTTPServer
import json

class FloopTestHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        # Respond to Flutter that everything is working
        self.send_response(200)
        self.send_header('Content-type', 'application/json')
        # Allow cross-origin communication
        self.send_header('Access-Control-Allow-Origin', '*') 
        self.end_headers()
        
        reply = {"status": "Connected", "message": "Hello Victor! Your Flutter frontend works!"}
        self.wfile.write(json.dumps(reply).encode('utf-8'))
        
        # This will print directly in your terminal when Flutter connects!
        print("\n⚡ [PYTHON BACKEND]: 🎉 boom! Flutter just sent an emoji signal to me!")

# Run the server locally inside your Codespace on port 8000
server = HTTPServer(('127.0.0.1', 8000), FloopTestHandler)
print("🚀 Python test server is awake and listening on http://127.0.0.1:8000...")
server.serve_forever()