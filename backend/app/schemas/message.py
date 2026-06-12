from pydantic import BaseModel

class MessageCreate(BaseModel):
    senderEmail: str
    receiverEmail: str
    messageText: str
    timestamp: str
    senderName: str
    senderAvatar: str
