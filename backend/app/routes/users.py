from fastapi import APIRouter, HTTPException, status
from typing import List
from app.db.mongodb import users_collection
from app.models.user import UserModel
from app.schemas.user import UserCreate

router = APIRouter(prefix="/api/users", tags=["users"])

MOCK_USERS = [
    {
        "name": "Rama Devi",
        "email": "ramadevi@gmail.com",
        "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&h=80&q=80"
    },
    {
        "name": "John Doe",
        "email": "johndoe@gmail.com",
        "avatar": "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&h=80&q=80"
    },
    {
        "name": "Guest User",
        "email": "guest@airbnb-clone.com",
        "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80"
    }
]

@router.post("/seed", status_code=status.HTTP_201_CREATED)
async def seed_users():
    await users_collection.delete_many({})
    result = await users_collection.insert_many(MOCK_USERS)
    return {"message": f"Successfully seeded {len(result.inserted_ids)} users."}

@router.post("/login", response_model=UserModel)
async def login_user(user: UserCreate):
    existing_user = await users_collection.find_one({"email": user.email})
    if existing_user:
        return existing_user
    
    # Otherwise sign up / create user
    new_user_dict = user.model_dump()
    result = await users_collection.insert_one(new_user_dict)
    created_user = await users_collection.find_one({"_id": result.inserted_id})
    if created_user:
        return created_user
    raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Failed to create user")

@router.get("/{email}", response_model=UserModel)
async def get_user_by_email(email: str):
    user = await users_collection.find_one({"email": email})
    if user:
        return user
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
