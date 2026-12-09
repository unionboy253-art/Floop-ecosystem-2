import 'dart:io';
import 'dart:convert';

void main() async {
  print("📡 [DART]: Trying to send signal to Python...");
  
  try {
    final client = HttpClient();
    final request = await client.getUrl(Uri.parse('http://127.0.0.1:8000'));
    final response = await request.close();
    final responseBody = await response.transform(utf8.decoder).join();
    
    print("📡 [DART RESULT]: Python answered back -> $responseBody");
  } catch (e) {
    print("❌ [DART ERROR]: Could not reach Python backend. Error: $e");
  }
}