from fastapi import APIRouter, HTTPException, Query, status
from typing import List
from app.db.mongodb import messages_collection
from app.models.message import MessageModel
from app.schemas.message import MessageCreate
from app.websocket import manager

router = APIRouter(prefix="/api/messages", tags=["messages"])

@router.get("/", response_model=List[MessageModel])
async def get_messages(email: str = Query(..., description="Email of the logged in user")):
    cursor = messages_collection.find({
        "$or": [
            {"senderEmail": email},
            {"receiverEmail": email}
        ]
    }).sort("timestamp", 1)
    
    results = []
    async for document in cursor:
        results.append(document)
    return results

@router.post("/", response_model=MessageModel, status_code=status.HTTP_201_CREATED)
async def send_message(message: MessageCreate):
    new_msg = message.model_dump()
    result = await messages_collection.insert_one(new_msg)
    created_msg = await messages_collection.find_one({"_id": result.inserted_id})
    if created_msg:
        # Broadcast via websocket
        await manager.broadcast({
            "type": "NEW_MESSAGE",
            "message": {
                "id": str(created_msg["_id"]),
                "senderEmail": created_msg["senderEmail"],
                "receiverEmail": created_msg["receiverEmail"],
                "messageText": created_msg["messageText"],
                "timestamp": created_msg["timestamp"],
                "senderName": created_msg["senderName"],
                "senderAvatar": created_msg["senderAvatar"]
            }
        })
        return created_msg
    raise HTTPException(status_code=400, detail="Failed to send message")

@router.post("/seed", status_code=status.HTTP_201_CREATED)
async def seed_messages():
    await messages_collection.delete_many({})
    mock_messages = [
        {
            "senderEmail": "ramadevi@gmail.com",
            "receiverEmail": "samuel@airbnb-host.com",
            "messageText": "Hi Samuel, looking forward to our photo shoot tomorrow!",
            "timestamp": "2026-06-12T10:00:00Z",
            "senderName": "Rama Devi",
            "senderAvatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&h=80&q=80"
        },
        {
            "senderEmail": "samuel@airbnb-host.com",
            "receiverEmail": "ramadevi@gmail.com",
            "messageText": "Hi Rama! Yes, all set for tomorrow. Please wear comfortable shoes as we will be walking through Colaba.",
            "timestamp": "2026-06-12T10:05:00Z",
            "senderName": "Samuel",
            "senderAvatar": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&h=80&q=80"
        },
        {
            "senderEmail": "guest@airbnb-clone.com",
            "receiverEmail": "yash@airbnb-host.com",
            "messageText": "Hello Yash, is it possible to check in early at 10:00 AM?",
            "timestamp": "2026-06-12T12:00:00Z",
            "senderName": "Guest User",
            "senderAvatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80"
        },
        {
            "senderEmail": "yash@airbnb-host.com",
            "receiverEmail": "guest@airbnb-clone.com",
            "messageText": "Hi Guest, early check-in is fine as the room is ready. See you soon!",
            "timestamp": "2026-06-12T12:10:00Z",
            "senderName": "Yash",
            "senderAvatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=80"
        }
    ]
    result = await messages_collection.insert_many(mock_messages)
    return {"message": f"Successfully seeded {len(result.inserted_ids)} messages."}
