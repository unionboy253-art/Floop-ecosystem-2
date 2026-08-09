import 'package:flutter/material.dart';
import 'dart:io'; 
import 'dart:convert';

void main() {
  runApp(const FloopApp());
}

class FloopApp extends StatelessWidget {
  const FloopApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'Floop Messenger',
      theme: ThemeData(
        primarySwatch: Colors.deepPurple,
        brightness: Brightness.dark,
      ),
      home: const ChatScreen(),
    );
  }
}

class ChatScreen extends StatelessWidget {
  const ChatScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('🎈 Floop Chat Handshake'),
        centerTitle: true,
      ),
      body: Column(
        children: [
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(16.0),
              children: const [
                ChatBubble(message: "System: Tap the amber emoji icon at the bottom right to ping Python!", isMe: false),
              ],
            ),
          ),
          const TextingInputBar(),
        ],
      ),
    );
  }
}

class ChatBubble extends StatelessWidget {
  final String message;
  final bool isMe;
  const ChatBubble({Key? key, required this.message, required this.isMe}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Align(
      alignment: isMe ? Alignment.centerRight : Alignment.centerLeft,
      child: Container(
        margin: const EdgeInsets.symmetric(vertical: 5.0),
        padding: const EdgeInsets.all(12.0),
        decoration: BoxDecoration(
          color: isMe ? Colors.deepPurple : Colors.grey[800],
          borderRadius: BorderRadius.circular(15),
        ),
        child: Text(message, style: const TextStyle(color: Colors.white)),
      ),
    );
  }
}

class TextingInputBar extends StatelessWidget {
  const TextingInputBar({Key? key}) : super(key: key);

  // 🚨 HERE IS YOUR WORKING NETWORK PING 🚨
  void pingPythonBackend() async {
    print("📡 [FLUTTER]: Trying to send signal to Python...");
    try {
      final client = HttpClient();
      final request = await client.getUrl(Uri.parse('http://127.0.0.1:8000'));
      final response = await request.close();
      final responseBody = await response.transform(utf8.decoder).join();
      
      print("📡 [FLUTTER RESULT]: Python answered back -> $responseBody");
    } catch (e) {
      print("❌ [FLUTTER ERROR]: Could not reach Python backend. Error: $e");
    }
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(8.0),
      color: Colors.black26,
      child: Row(
        children: [
          const Expanded(
            child: TextField(
              decoration: InputDecoration(
                hintText: "Type a message...",
                border: InputBorder.none,
              ),
            ),
          ),
          IconButton(
            icon: const Icon(Icons.sentiment_very_satisfied, color: Colors.amber, size: 28),
            onPressed: () {
              // 🚨 THIS WIRES THE BUTTON TO THE PING 🚨
              pingPythonBackend();
            },
          ),
        ],
      ),
    );
  }
}