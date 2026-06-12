from pydantic import BaseModel, Field, BeforeValidator
from typing import Annotated, Optional

PyObjectId = Annotated[str, BeforeValidator(str)]

class UserModel(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    name: str
    email: str
    avatar: str

    model_config = {
        "populate_by_name": True,
        "json_schema_extra": {
            "example": {
                "name": "Rama Devi",
                "email": "ramadevi@gmail.com",
                "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&h=80&q=80"
            }
        }
    }
