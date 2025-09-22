from pydantic import BaseModel

class RegisteredProductModel(BaseModel):
    id: int
    name: str
    categoryId: int
    categoryName: str