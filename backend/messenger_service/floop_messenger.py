from flask import Flask, render_template_string, request
 
app = Flask(__name__)
 
@app.route('/')
def messenger_dashboard():
   # Extract the user data being carried over from the Floop core platform pipeline
   current_user = request.args.get('user', 'Flooper User')
   user_phone = request.args.get('phone', 'No Number Configured')
   
   html_messenger = f"""
   <!DOCTYPE html>
   <html lang="en">
   <head>
       <meta charset="UTF-8">
       <title>Floop Messenger &infin;</title>
   </head>
   <body style="font-family: 'Segoe UI', sans-serif; background-color: #0b141a; margin: 0; padding: 20px; display: flex; justify-content: center;">
       
       <div style="width: 100%; max-width: 450px; background-color: #222e35; height: 650px; border-radius: 16px; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 8px 24px rgba(0,0,0,0.6);">
           
           <div style="background: linear-gradient(90deg, #1877f2, #9c27b0); color: white; padding: 15px; display: flex; align-items: center; justify-content: space-between;">
               <div style="display: flex; align-items: center;">
                   <div style="width: 42px; height: 42px; background-color: #ffeb3b; border-radius: 50%; margin-right: 12px; display: flex; justify-content: center; align-items: center; font-size: 20px;">👤</div>
                   <div>
                       <h3 style="margin: 0; font-size: 16px;">{current_user}</h3>
                       <span style="font-size: 11px; color: #e9edef; display: block;">Line: {user_phone}</span>
                   </div>
               </div>
               
               <div style="display: flex; gap: 12px; font-size: 18px;">
                   <span title="Start Audio Group Call" style="cursor: pointer; background: rgba(255,255,255,0.2); padding: 6px; border-radius: 50%;">📞<sup>+</sup></span>
                   <span title="Start Video Group Call" style="cursor: pointer; background: rgba(255,255,255,0.2); padding: 6px; border-radius: 50%;">📹<sup>+</sup></span>
                   <span style="font-weight: 900; font-size: 15px; margin-left: 5px;">&infin;</span>
               </div>
           </div>
 
           <div style="background-color: #111b21; padding: 10px; border-bottom: 1px solid #2f3b43; display: flex; justify-content: space-around;">
               <button style="background: #202c33; color: #00a884; border: none; padding: 6px 12px; border-radius: 20px; font-weight: bold; font-size: 12px; cursor: pointer;">
                   🟢 Start Group Audio Call
               </button>
               <button style="background: #202c33; color: #a80084; border: none; padding: 6px 12px; border-radius: 20px; font-weight: bold; font-size: 12px; cursor: pointer;">
                   🎦 Start Group Video Call
               </button>
           </div>
 
           <div style="flex: 1; padding: 20px; background-color: #0b141a; display: flex; flex-direction: column; justify-content: flex-end; gap: 10px;">
               <div style="background-color: #202c33; color: #e9edef; padding: 10px 14px; border-radius: 8px; max-width: 75%; font-size: 14px; margin-right: auto;">
                   Welcome to Floop Messenger! Your phone system verified successfully. Try invoking an audio or video group call above.
               </div>
               <div style="background-color: #005c4b; color: #e9edef; padding: 10px 14px; border-radius: 8px; max-width: 75%; font-size: 14px; margin-left: auto;">
                   Awesome, the high fidelity streaming pipeline is ready! 🦸‍♂️⚡
               </div>
           </div>
 
           <div style="padding: 12px; background-color: #202c33; display: flex; align-items: center;">
               <span style="font-size: 22px; margin-right: 10px; cursor: pointer;">🦸‍♂️</span>
               <input type="text" placeholder="Type an uncompressed secure message..." style="flex: 1; padding: 12px; background-color: #2a3942; border: none; border-radius: 8px; color: white; outline: none; margin-right: 10px; font-size: 14px;">
               <button style="background: linear-gradient(90deg, #1877f2, #e91e63); color: white; border: none; padding: 10px 16px; border-radius: 8px; cursor: pointer; font-weight: bold; font-size: 14px;">Send</button>
           </div>
       </div>
 
   </body>
   </html>
   """
   return render_template_string(html_messenger)
 
if __name__ == '__main__':
   app.run(port=5002, debug=True)
 