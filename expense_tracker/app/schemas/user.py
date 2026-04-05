from pydantic import BaseModel, EmailStr
from pydantic import ConfigDict

class UserBase(BaseModel):
    name: str
    surname: str
    email: EmailStr

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int

    model_config = ConfigDict(from_attributes=True)
