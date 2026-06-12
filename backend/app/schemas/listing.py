from pydantic import BaseModel
from typing import Optional, List

class ListingCreate(BaseModel):
    title: str
    location: str
    price: str
    rating: float = 5.0
    images: List[str]
    description: str
    guests: int
    bedrooms: int
    bathrooms: int
    
    # Compatibility fields for original UI
    type: Optional[str] = None
    isGuestFavorite: Optional[bool] = False
    image: Optional[str] = None
    category: Optional[str] = None
    
    # Experience-specific fields
    isExperience: Optional[bool] = False
    hostName: Optional[str] = "Yash"
    highlights: Optional[List[dict]] = None
    slots: Optional[List[dict]] = None
