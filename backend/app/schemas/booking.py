from pydantic import BaseModel
from typing import Optional

class BookingCreate(BaseModel):
    listingId: str
    where: str
    dates: str
    guests: str
    totalPrice: str
    userEmail: Optional[str] = None
