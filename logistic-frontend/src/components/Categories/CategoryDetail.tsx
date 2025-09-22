import { useState } from "react";
import { saveCategory } from "./endpoints/category_endpoint";

interface CategoryDetailProps {
    onHandleList: () => void
}

export default function CategoryDetail({ 
    onHandleList
}: CategoryDetailProps) {
    
    const [categoryName, setCategoryName] = useState('')

    const handleSave = async () => {
        await saveCategory(categoryName)
        setCategoryName('')
        await onHandleList()
    }

    var id = 0

    return (
        <div className="bg-white rounded-lg shadow-md p-6">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                    {id > 0 ? 'Edit Category' : 'New Category'}
                </h2>
                <p className="text-gray-600">
                    {id > 0 
                        ? 'Update the data of the selected category.' 
                        : 'Complete the data to create a new category.'
                    }
                </p>
            </div>

            <form className="space-y-6">
                <div>
                    <label 
                        htmlFor="categoryName" 
                        className="block text-sm font-medium text-gray-700 mb-2"
                    >
                        Category Name
                    </label>
                    <input
                        type="text"
                        id="categoryName"
                        value={categoryName || ''}
                        onChange={(e) => {
                            setCategoryName(e.target.value)
                        }}
                        placeholder="Enter the category name"
                        className="w-full px-3 py-2 border-2 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-gray-900 bg-white"
                        style={{ 
                            color: 'black', 
                            backgroundColor: 'white',
                            fontSize: '16px',
                            fontWeight: 'normal'
                        }}
                        autoComplete="off"
                    />
                    {categoryName.trim() === '' && (
                        <p className="mt-1 text-sm text-red-600">
                            The name of a category is a must
                        </p>
                    )}
                </div>

                <div className="flex justify-end space-x-3">
                    <button
                        type="button"
                        onClick={() => setCategoryName('')}
                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={() => handleSave()}
                        disabled={categoryName.trim().length == 0}
                        className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                    >
                        {id > 0 ? 'Update' : 'Save'}
                    </button>
                </div>
            </form>
        </div>
    );
}