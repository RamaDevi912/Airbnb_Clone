from fastapi import APIRouter, HTTPException, status
from typing import List
from app.db.mongodb import bookings_collection
from app.models.booking import BookingModel
from app.schemas.booking import BookingCreate

router = APIRouter(prefix="/api/bookings", tags=["bookings"])

from typing import List, Optional

@router.get("/", response_model=List[BookingModel])
async def get_bookings(email: Optional[str] = None):
    query = {"userEmail": email} if email else {}
    cursor = bookings_collection.find(query)
    results = []
    async for document in cursor:
        results.append(document)
    return results

@router.post("/", response_model=BookingModel, status_code=status.HTTP_201_CREATED)
async def create_booking(booking: BookingCreate):
    new_booking_dict = booking.model_dump()
    result = await bookings_collection.insert_one(new_booking_dict)
    
    # Retrieve created booking
    created_booking = await bookings_collection.find_one({"_id": result.inserted_id})
    if created_booking:
        # Check if this is an experience and decrement spots
        from app.db.mongodb import listings_collection
        from app.websocket import manager
        from bson import ObjectId
        try:
            listing = await listings_collection.find_one({"_id": ObjectId(booking.listingId)})
            if listing and listing.get("isExperience"):
                slots = listing.get("slots", [])
                num_guests = 1
                try:
                    num_guests = int(booking.guests.split()[0])
                except Exception:
                    pass
                
                updated = False
                for slot in slots:
                    if slot.get("time") == booking.dates:
                        slot["spots"] = max(0, slot.get("spots", 50) - num_guests)
                        updated = True
                        break
                
                if updated:
                    await listings_collection.update_one(
                        {"_id": ObjectId(booking.listingId)},
                        {"$set": {"slots": slots}}
                    )
                    # Broadcast the real-time update to all active websocket clients
                    await manager.broadcast({
                        "type": "SPOT_UPDATE",
                        "listingId": booking.listingId,
                        "slots": slots
                    })
        except Exception as e:
            print(f"Error updating experience spots: {e}")
            
        return created_booking
    raise HTTPException(status_code=400, detail="Booking creation failed")
