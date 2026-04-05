from fastapi import FastAPI
from app.db.database import engine, Base
from app.models import user, category, expense
from app.api.routers import auth, categories, expenses

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Expense Tracker API", version="1.0.0")

app.include_router(auth.router)
app.include_router(categories.router)
app.include_router(expenses.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Expense Tracker API"}
