from .common.base import Base
from .common.base_entity import BaseEntity
from sqlalchemy import Column, String, Date

class Movement(Base, BaseEntity):
    __tablename__='Movement'
    date = Column(Date, nullable=False)
    type = Column(String, nullable=False)
    