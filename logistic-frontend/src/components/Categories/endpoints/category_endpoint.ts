const BACKEND_SERVER = import.meta.env.VITE_BACKEND_SERVER

const getCategoryList = async () => {
    const response = await fetch('http://'+ BACKEND_SERVER +':8000/Categories')
    const result = await response.json()
    return result
}

const saveCategory = async (categoryName: string) => {
    const requestOptions = {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            name: categoryName
        })
    }
    
    const response = await fetch('http://' + BACKEND_SERVER + ':8000/Categories', requestOptions)
    const result = await response.json();
    return result;
}

export {
    getCategoryList,
    saveCategory
}