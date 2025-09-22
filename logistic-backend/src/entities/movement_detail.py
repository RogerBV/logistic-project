from .common.base import Base
from .common.base_entity import BaseEntity
from sqlalchemy import Column, String, Integer, DECIMAL, ForeignKey
from sqlalchemy.orm import relationship
from .product import Product
from .movement import Movement

class MovementDetail(Base, BaseEntity):
    __tablename__='MovementDetail'
    product_id=Column(Integer, ForeignKey('Product.id'), nullable=False)
    product = relationship('Product', backref = 'movementdetails', lazy = 'joined')
    count = Column(DECIMAL, nullable=False)
    movementId = Column(Integer, ForeignKey('Movement.id'), nullable=False)
    movement = relationship('Movement', backref='movementDetails', lazy='joined')
