from fastapi import APIRouter, Depends
from src.models.registered_product_model import RegisteredProductModel
from src.models.new_product_model import NewProductModel
from src.dao.product_dao import ProductDAO
from src.dao.dependencies import get_db
from sqlalchemy.orm import Session
from fastapi import UploadFile

product_router = APIRouter(
    prefix='/Products',
    tags=['Products']
)

@product_router.get('')
async def get_products(db: Session = Depends(get_db)) -> list[RegisteredProductModel]:
    product_dao = ProductDAO(db)
    return await product_dao.ge()


@product_router.put('')
async def create_product(new_product_model: NewProductModel, file: UploadFile, db: Session = Depends(get_db)) -> RegisteredProductModel:
    product_dao = ProductDAO(db)
    return await product_dao.create_product(new_product_model, file)