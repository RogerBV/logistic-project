import type { ICategory } from "./entities/category.interface"

interface CategoryListProps {
    categoriesParam: ICategory[]
}

export default function CategoryList({ categoriesParam }: CategoryListProps) {

    
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800">Category List</h2>
                <p className="text-sm text-gray-600 mt-1">
                    {categoriesParam.length} found{categoriesParam.length !== 1 ? 's' : ''} categories{categoriesParam.length !== 1 ? 's' : ''}
                </p>
            </div>
            
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                ID
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Category Name
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {categoriesParam.map((element, index) => (
                            <tr 
                                key={element.id || index}
                                className="hover:bg-gray-50 transition-colors duration-150"
                            >
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                    {element.id}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                    {element.name}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            
            {categoriesParam.length === 0 && (
                <div className="text-center py-12">
                    <div className="text-gray-400 text-6xl mb-4">📁</div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">There is not categories</h3>
                    <p className="text-gray-500">No se encontraron categorías para mostrar.</p>
                </div>
            )}
        </div>
    )
}