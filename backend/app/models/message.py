from pydantic import BaseModel, Field, BeforeValidator
from typing import Annotated, Optional

PyObjectId = Annotated[str, BeforeValidator(str)]

class MessageModel(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    senderEmail: str
    receiverEmail: str
    messageText: str
    timestamp: str
    senderName: str
    senderAvatar: str

    model_config = {
        "populate_by_name": True,
        "json_schema_extra": {
            "example": {
                "senderEmail": "ramadevi@gmail.com",
                "receiverEmail": "host@airbnb.com",
                "messageText": "Hello, is the villa available this weekend?",
                "timestamp": "2026-06-12T16:12:00Z",
                "senderName": "Rama Devi",
                "senderAvatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&h=80&q=80"
            }
        }
    }
