from pydantic import BaseModel

class BookingCreate(BaseModel):
    listingId: str
    where: str
    dates: str
    guests: str
    totalPrice: str
