#backend/app/main.py


from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
# from app.routers import auth
from app.routers import auth
app = FastAPI(title="Land Estate API")

# ✅ CORS CONFIG (FIXES FAILED FETCH)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # OK for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"status": "Land Estate API running"}

app.include_router(auth.router, prefix="/auth", tags=["Auth"])
