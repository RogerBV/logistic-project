from sqlalchemy.orm import Session
from src.entities.product import Product
from src.models.new_product_model import NewProductModel
from src.models.registered_product_model import RegisteredProductModel
from src.mappers.product_mapper import (to_product_entity, to_registered_product_model)

class ProductDAO():
    def __init__(self, db: Session):
        self.db = db
        
    async def get_products(self) -> list[RegisteredProductModel]:
        products = self.db.query(Product).all()
        return [to_registered_product_model(obj) for obj in products]
        
    async def create_product(self, new_product_model: NewProductModel) -> RegisteredProductModel:
        new_product_entity = to_product_entity(new_product_model)
        self.db.add(new_product_entity)
        self.db.commit()
        self.db.refresh(new_product_entity)
        return to_registered_product_model(new_product_entity)