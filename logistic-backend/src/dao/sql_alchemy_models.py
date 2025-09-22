from src.entities.common.base import base_metadata
from src.entities.common.config import DATABASE_URI
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from src.entities.category import Category
from src.entities.product import Product
from src.entities.movement import Movement
from src.entities.movement_detail import MovementDetail
from src.entities.product_file import ProductFile
import psycopg2

engine = create_engine(DATABASE_URI)
SessionLocal = sessionmaker(bind=engine)

# base_metadata.create_all(engine)