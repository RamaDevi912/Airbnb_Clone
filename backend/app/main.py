import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.listings import router as listings_router, seed_listings
from app.routes.bookings import router as bookings_router
from app.routes.users import router as users_router, seed_users
from app.routes.messages import router as messages_router, seed_messages

app = FastAPI(
    title="Airbnb Clone API",
    description="FastAPI + MongoDB backend for Airbnb Clone",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow React Dev Server and others
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(listings_router)
app.include_router(bookings_router)
app.include_router(users_router)
app.include_router(messages_router)

@app.on_event("startup")
async def on_startup():
    # Automatically seed database with mock data on startup if it's empty
    try:
        msg1 = await seed_listings()
        msg2 = await seed_users()
        msg3 = await seed_messages()
        print(f"Startup seed: {msg1}, {msg2}, {msg3}")
    except Exception as e:
        print(f"Failed to seed on startup: {e}")

from fastapi import WebSocket, WebSocketDisconnect
from app.websocket import manager

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            await websocket.receive_text()
    except WebSocketDisconnect:
        manager.disconnect(websocket)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Airbnb Clone API. Access documentation at /docs"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
