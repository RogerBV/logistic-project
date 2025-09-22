from .common.base import Base
from .common.base_entity import BaseEntity
from sqlalchemy import Column, String, Integer, ForeignKey
from sqlalchemy.orm import relationship
from .category import Category

class Product(Base, BaseEntity):
    __tablename__="Product"
    name = Column(String(50), nullable=False)
    categoryId = Column(Integer, ForeignKey('Category.id'), nullable=False)
    category = relationship('Category', backref='products', lazy='joined')