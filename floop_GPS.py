import math
 
# 1. The Haversine Formula Engine
def calculate_distance(lat1, lon1, lat2, lon2):
   """
   Calculates the distance in kilometers between two GPS coordinates.
   """
   # Radius of the Earth in kilometers
   R = 6371.0
 
   # Convert degrees to radians
   lat1, lon1, lat2, lon2 = map(math.radians, [lat1, lon1, lat2, lon2])
 
   # Changes in coordinates
   dlat = lat2 - lat1
   dlon = lon2 - lon1
 
   # Haversine calculation
   a = math.sin(dlat / 2)**2 + math.cos(lat1) * math.cos(lat2) * math.sin(dlon / 2)**2
   c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
 
   distance = R * c
   return round(distance, 1)  # Round to 1 decimal place (e.g., 2.5 km)
 
 
# 2. Mock Floop Database of Users Nearby
# Imagine you are currently in London, UK at coordinates: (51.5074, -0.1278)
my_latitude = 51.5074
my_longitude = -0.1278
 
floop_users_database = [
   {"username": "David (Super-Hero Dev)", "lat": 51.5200, "lon": -0.1300, "status": "Coding Floop!"},
   {"username": "Sarah (Uncompressed Video Fan)", "lat": 51.4900, "lon": -0.1000, "status": "Listening to Apple Music"},
   {"username": "Enoch (Beta Tester)", "lat": 6.5244, "lon": 3.3792, "status": "Testing from Nigeria"} # Very far away!
]
 
 
# 3. Backend Processing Logic
print("--- Floop ∞ Nearby Friends Radar ---")
print(f"Your Current Location: Lat {my_latitude}, Lon {my_longitude}\n")
 
for user in floop_users_database:
   # Calculate kilometers between you and the user
   km_away = calculate_distance(my_latitude, my_longitude, user["lat"], user["lon"])
   
   print(f"👤 {user['username']}")
   print(f"   💭 Status: {user['status']}")
   
   # Badoo-style distance display logic
   if km_away > 2000:
       print(f"   📍 Distance: Extremely far away ({km_away} km)")
   else:
       print(f"   📍 Distance: {km_away} km away from you")
   print("-" * 35)
 