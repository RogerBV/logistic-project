from pydantic import BaseModel

class NewProductModel(BaseModel):
    name: str
    categoryId: int