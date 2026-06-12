from pydantic import BaseModel, Field, BeforeValidator
from typing import Annotated, Optional, List

PyObjectId = Annotated[str, BeforeValidator(str)]

class ListingModel(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    title: str
    location: str
    price: str
    rating: float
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
    hostSub: Optional[str] = None
    hostAvatar: Optional[str] = None
    meetingPoint: Optional[str] = None
    meetingLocation: Optional[str] = None
    aboutMeBio: Optional[str] = None

    model_config = {
        "populate_by_name": True,
        "json_schema_extra": {
            "example": {
                "title": "Bungalow in Calangute",
                "location": "Calangute, Goa",
                "price": "₹14,003 for 2 nights",
                "rating": 4.98,
                "images": [
                    "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80"
                ],
                "description": "A beautiful and cozy bungalow with warm lamp lighting.",
                "guests": 4,
                "bedrooms": 2,
                "bathrooms": 2,
                "type": "Bungalow in Calangute",
                "isGuestFavorite": True,
                "image": "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80",
                "category": "goa"
            }
        }
    }
