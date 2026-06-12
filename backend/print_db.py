import asyncio
from app.db.mongodb import listings_collection

async def main():
    cursor = listings_collection.find({})
    async for document in cursor:
        print(f"ID: {document['_id']}, Title: {document.get('title')}, Image: {document.get('image')}, Images: {document.get('images')}")

if __name__ == "__main__":
    asyncio.run(main())
