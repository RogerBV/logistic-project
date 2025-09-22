export default function Settings() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">⚙️ Configuración</h1>
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Configuración del Sistema</h2>
        <p className="text-gray-600 mb-6">
          Personaliza la configuración de tu sistema logístico.
        </p>
        
        <div className="space-y-6">
          <div className="border-b border-gray-200 pb-4">
            <h3 className="font-semibold text-lg mb-2">Configuración General</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span>Notificaciones por email</span>
                <input type="checkbox" className="rounded" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <span>Modo oscuro</span>
                <input type="checkbox" className="rounded" />
              </div>
              <div className="flex items-center justify-between">
                <span>Auto-guardado</span>
                <input type="checkbox" className="rounded" defaultChecked />
              </div>
            </div>
          </div>
          
          <div className="border-b border-gray-200 pb-4">
            <h3 className="font-semibold text-lg mb-2">Configuración de Inventario</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nivel mínimo de stock
                </label>
                <input 
                  type="number" 
                  className="border border-gray-300 rounded-md px-3 py-2 w-32" 
                  defaultValue="10"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Unidad de medida por defecto
                </label>
                <select className="border border-gray-300 rounded-md px-3 py-2">
                  <option>Unidades</option>
                  <option>Kilogramos</option>
                  <option>Litros</option>
                  <option>Cajas</option>
                </select>
              </div>
            </div>
          </div>
          
          <div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
              Guardar Configuración
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
