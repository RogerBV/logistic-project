from src.models.new_product_model import NewProductModel
from src.models.registered_product_model import RegisteredProductModel
from src.entities.product import Product

def to_product_entity(new_product_model: NewProductModel) -> Product:
    return Product(
        name = new_product_model.name,
        categoryId = new_product_model.categoryId,
    )
    
def to_registered_product_model(product_entity: Product) -> RegisteredProductModel:
    return RegisteredProductModel(
        id = product_entity.id,
        name=product_entity.name,
        categoryId=product_entity.categoryId,
        categoryName=product_entity.category.name,
    )