from .common.base import Base
from .common.base_entity import BaseEntity
from .product import Product
from sqlalchemy import Column, String, Integer, ForeignKey
from sqlalchemy.orm import relationship

class ProductFile(Base, BaseEntity):
    __tablename__='ProductFile'
    file_name = Column(String(50), nullable=False)
    original_file_name = Column(String(100), nullable=False)
    file_extension = Column(String(5), nullable=False)
    file_url = Column(String(800), nullable=False)
    productId = Column(Integer, ForeignKey('Product.id'), nullable=False)
    product = relationship('Product', backref='ProductFiles', lazy='joined')