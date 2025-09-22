from sqlalchemy.orm import Session
from src.entities.product_file import ProductFile
from fastapi import UploadFile


class ProductFileDAO():
    def __init__(self, db: Session):
        self.db = db
        