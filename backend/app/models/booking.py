from pydantic import BaseModel, Field, BeforeValidator
from typing import Annotated, Optional

PyObjectId = Annotated[str, BeforeValidator(str)]

class BookingModel(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    listingId: str
    where: str
    dates: str
    guests: str
    totalPrice: str
    userEmail: Optional[str] = None

    model_config = {
        "populate_by_name": True,
        "json_schema_extra": {
            "example": {
                "listingId": "goa-1",
                "where": "Calangute, Goa",
                "dates": "June 15 - June 17",
                "guests": "2 guests",
                "totalPrice": "₹14,003",
                "userEmail": "ramadevi@gmail.com"
            }
        }
    }
