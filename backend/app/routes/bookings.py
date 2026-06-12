from fastapi import APIRouter, HTTPException, status
from typing import List
from app.db.mongodb import bookings_collection
from app.models.booking import BookingModel
from app.schemas.booking import BookingCreate

router = APIRouter(prefix="/api/bookings", tags=["bookings"])

@router.get("/", response_model=List[BookingModel])
async def get_bookings():
    cursor = bookings_collection.find({})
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
        return created_booking
    raise HTTPException(status_code=400, detail="Booking creation failed")
