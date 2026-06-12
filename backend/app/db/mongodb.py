import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")

client = AsyncIOMotorClient(MONGO_URI)
db = client.get_database("airbnb_clone")

listings_collection = db.get_collection("listings")
bookings_collection = db.get_collection("bookings")
users_collection = db.get_collection("users")
messages_collection = db.get_collection("messages")
