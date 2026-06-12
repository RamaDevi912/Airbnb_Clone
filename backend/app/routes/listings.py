from fastapi import APIRouter, HTTPException, Query, status
from typing import List, Optional
from bson import ObjectId
from app.db.mongodb import listings_collection
from app.models.listing import ListingModel
from app.schemas.listing import ListingCreate
from app.db.seed_data import SEED_LISTINGS

router = APIRouter(prefix="/api/listings", tags=["listings"])

@router.get("/search", response_model=List[ListingModel])
async def search_listings(
    location: Optional[str] = None, 
    guests: Optional[int] = None
):
    query = {}
    if location:
        query["location"] = {"$regex": location, "$options": "i"}
    if guests is not None:
        # Filter by guest capacity (listing must accommodate at least the requested number of guests)
        query["guests"] = {"$gte": guests}

    cursor = listings_collection.find(query)
    results = []
    async for document in cursor:
        results.append(document)
    return results

@router.get("/", response_model=List[ListingModel])
async def get_listings(
    category: Optional[str] = None, 
    search: Optional[str] = None
):
    query = {}
    if category:
        query["category"] = category
    
    if search:
        # Case insensitive text search on title or location or type
        query["$or"] = [
            {"title": {"$regex": search, "$options": "i"}},
            {"location": {"$regex": search, "$options": "i"}},
            {"type": {"$regex": search, "$options": "i"}}
        ]

    cursor = listings_collection.find(query)
    results = []
    async for document in cursor:
        results.append(document)
    return results

@router.post("/", response_model=ListingModel, status_code=status.HTTP_201_CREATED)
async def create_listing(listing: ListingCreate):
    new_listing_dict = listing.model_dump()
    
    # Auto-fill compatibility fields if not set
    if not new_listing_dict.get("type"):
        new_listing_dict["type"] = new_listing_dict.get("title")
    if not new_listing_dict.get("image") and new_listing_dict.get("images"):
        new_listing_dict["image"] = new_listing_dict["images"][0]
    if not new_listing_dict.get("category"):
        loc = new_listing_dict.get("location", "").lower()
        if "goa" in loc:
            new_listing_dict["category"] = "goa"
        elif "lonavala" in loc:
            new_listing_dict["category"] = "lonavala"
        else:
            new_listing_dict["category"] = "other"

    result = await listings_collection.insert_one(new_listing_dict)
    
    created_listing = await listings_collection.find_one({"_id": result.inserted_id})
    if created_listing:
        return created_listing
    raise HTTPException(status_code=400, detail="Listing creation failed")

@router.post("/seed", status_code=status.HTTP_201_CREATED)
async def seed_listings():
    # Clear existing listings and insert fresh listings
    await listings_collection.delete_many({})
    
    # Auto-populate experience fields if not present
    for listing in SEED_LISTINGS:
        if (
            listing.get("category") in ["experiences", "airbnb_originals", "happening_today", "experiences_this_weekend"]
            or "From" in str(listing.get("price"))
        ):
            listing["isExperience"] = True
            if "hostName" not in listing or not listing["hostName"]:
                listing["hostName"] = "Yash"
            if "slots" not in listing or not listing["slots"]:
                listing["slots"] = [
                    {"time": "Tomorrow, 13 June, 8:30 am - 1:15 pm", "spots": 50},
                    {"time": "Tomorrow, 13 June, 10:00 am - 2:45 pm", "spots": 50}
                ]
            if "highlights" not in listing or not listing["highlights"]:
                listing["highlights"] = [
                    {"title": "Guided Tour", "description": "A fully guided tour with a certified local host."},
                    {"title": "Transport Included", "description": "All local transport, ferry tickets, or entry fees covered."}
                ]
        else:
            listing["isExperience"] = False
            
    result = await listings_collection.insert_many(SEED_LISTINGS)
    return {"message": f"Successfully seeded {len(result.inserted_ids)} listings."}

@router.get("/{id}", response_model=ListingModel)
async def get_listing_by_id(id: str):
    try:
        obj_id = ObjectId(id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid listing ID format")

    document = await listings_collection.find_one({"_id": obj_id})
    if document:
        return document
    raise HTTPException(status_code=404, detail="Listing not found")

