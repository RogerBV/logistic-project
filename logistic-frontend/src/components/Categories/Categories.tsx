import { useEffect, useState } from "react";
import CategoryDetail from "./CategoryDetail";
import CategoryList from "./CategoryList";
import { getCategoryList } from "./endpoints/category_endpoint";
import type { ICategory } from "./entities/category.interface";

export default function Categories() {
    const [categories, setCategories] = useState<ICategory[]>([])

    const fetchCategoryList = async () => {
        const result = await getCategoryList();
        setCategories(result)
    }

    useEffect(()=> {fetchCategoryList()}, [])

    

    return (<div className="flex w-full">
        <div className="w-1/2 p-4 text-white">
            <CategoryList categoriesParam={categories} />
        </div>
        <div className="w-1/2 p-4 text-white">
            <CategoryDetail onHandleList={fetchCategoryList} />
        </div>
    </div>)
}