import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

# Load env variables
load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")

SEED_LISTINGS = [
  {
    "type": "Bungalow in Calangute",
    "price": "₹14,003 for 2 nights",
    "rating": 4.98,
    "isGuestFavorite": True,
    "image": "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80",
    "category": "goa"
  },
  {
    "type": "Apartment in Candolim",
    "price": "₹11,412 for 2 nights",
    "rating": 4.84,
    "isGuestFavorite": False,
    "image": "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=600&q=80",
    "category": "goa"
  },
  {
    "type": "Flat in Siolim",
    "price": "₹5,478 for 2 nights",
    "rating": 4.95,
    "isGuestFavorite": True,
    "image": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80",
    "category": "goa"
  },
  {
    "type": "Flat in Siolim",
    "price": "₹5,239 for 2 nights",
    "rating": 4.93,
    "isGuestFavorite": True,
    "image": "https://images.unsplash.com/photo-1579725942955-4d8377f8c66a?auto=format&fit=crop&w=600&q=80",
    "category": "goa"
  },
  {
    "type": "Home in Calangute",
    "price": "₹20,028 for 2 nights",
    "rating": 5.0,
    "isGuestFavorite": True,
    "image": "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=600&q=80",
    "category": "goa"
  },
  {
    "type": "Home in Candolim",
    "price": "₹72,000 for 2 nights",
    "rating": 4.95,
    "isGuestFavorite": False,
    "image": "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=600&q=80",
    "category": "goa"
  },
  {
    "type": "Flat in Anjuna",
    "price": "₹6,845 for 2 nights",
    "rating": 5.0,
    "isGuestFavorite": True,
    "image": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80",
    "category": "goa"
  },
  {
    "type": "Villa in Lonavala",
    "price": "₹25,000 for 2 nights",
    "rating": 4.9,
    "isGuestFavorite": True,
    "image": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=600&q=80",
    "category": "lonavala"
  },
  {
    "type": "Cottage in Lonavala",
    "price": "₹12,000 for 2 nights",
    "rating": 4.75,
    "isGuestFavorite": False,
    "image": "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=600&q=80",
    "category": "lonavala"
  },
  {
    "type": "Luxury Villa in Lonavala",
    "price": "₹45,000 for 2 nights",
    "rating": 4.98,
    "isGuestFavorite": True,
    "image": "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=600&q=80",
    "category": "lonavala"
  },
  {
    "type": "Resort Room in Lonavala",
    "price": "₹8,500 for 2 nights",
    "rating": 4.6,
    "isGuestFavorite": False,
    "image": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
    "category": "lonavala"
  },
  {
    "type": "Glass House in Lonavala",
    "price": "₹35,000 for 2 nights",
    "rating": 4.88,
    "isGuestFavorite": True,
    "image": "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=600&q=80",
    "category": "lonavala"
  },
  {
    "type": "Farmhouse in Lonavala",
    "price": "₹18,000 for 2 nights",
    "rating": 4.7,
    "isGuestFavorite": False,
    "image": "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=600&q=80",
    "category": "lonavala"
  },
  {
    "type": "Treehouse in Lonavala",
    "price": "₹15,000 for 2 nights",
    "rating": 4.85,
    "isGuestFavorite": True,
    "image": "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?auto=format&fit=crop&w=600&q=80",
    "category": "lonavala"
  }
]

async def update():
    client = AsyncIOMotorClient(MONGO_URI)
    db = client.get_database("airbnb_clone")
    listings_collection = db.get_collection("listings")
    
    print("Clearing database listings...")
    await listings_collection.delete_many({})
    
    print("Inserting updated pixel-perfect listings...")
    result = await listings_collection.insert_many(SEED_LISTINGS)
    print(f"Successfully seeded {len(result.inserted_ids)} listings.")

if __name__ == "__main__":
    asyncio.run(update())
