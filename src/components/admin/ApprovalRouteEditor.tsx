import React, { useState } from 'react';
import { ChevronUp, ChevronDown, Trash2, Plus, GripVertical, Check } from 'lucide-react';
import { ApprovalRouteStep } from '../../utils/adminSettings';

interface ApprovalRouteEditorProps {
  route: ApprovalRouteStep[];
  onUpdateRoute: (route: ApprovalRouteStep[]) => void;
  availablePositions: string[];
}

export default function ApprovalRouteEditor({ 
  route, 
  onUpdateRoute,
  availablePositions 
}: ApprovalRouteEditorProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    
    const newRoute = [...route];
    const temp = newRoute[index];
    newRoute[index] = newRoute[index - 1];
    newRoute[index - 1] = temp;
    
    // Update order
    newRoute.forEach((step, i) => {
      step.order = i + 1;
    });
    
    onUpdateRoute(newRoute);
  };

  const handleMoveDown = (index: number) => {
    if (index === route.length - 1) return;
    
    const newRoute = [...route];
    const temp = newRoute[index];
    newRoute[index] = newRoute[index + 1];
    newRoute[index + 1] = temp;
    
    // Update order
    newRoute.forEach((step, i) => {
      step.order = i + 1;
    });
    
    onUpdateRoute(newRoute);
  };

  const handleDelete = (index: number) => {
    const newRoute = route.filter((_, i) => i !== index);
    
    // Update order
    newRoute.forEach((step, i) => {
      step.order = i + 1;
    });
    
    onUpdateRoute(newRoute);
  };

  const handleUpdatePosition = (index: number, position: string) => {
    const newRoute = [...route];
    newRoute[index] = { ...newRoute[index], position };
    onUpdateRoute(newRoute);
  };

  const handleToggleRequired = (index: number) => {
    const newRoute = [...route];
    newRoute[index] = { ...newRoute[index], required: !newRoute[index].required };
    onUpdateRoute(newRoute);
  };

  const handleAddStep = () => {
    const newStep: ApprovalRouteStep = {
      position: availablePositions[0] || 'Директор',
      order: route.length + 1,
      required: true
    };
    onUpdateRoute([...route, newStep]);
  };

  // Drag and Drop handlers
  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    
    if (draggedIndex === null || draggedIndex === index) return;
    
    const newRoute = [...route];
    const draggedItem = newRoute[draggedIndex];
    
    // Remove from old position
    newRoute.splice(draggedIndex, 1);
    // Insert at new position
    newRoute.splice(index, 0, draggedItem);
    
    // Update order
    newRoute.forEach((step, i) => {
      step.order = i + 1;
    });
    
    onUpdateRoute(newRoute);
    setDraggedIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-base md:text-lg font-medium text-gray-900">
          Маршрут согласования
        </h3>
        <span className="text-xs md:text-sm text-gray-500">
          {route.length} {route.length === 1 ? 'этап' : 'этапов'}
        </span>
      </div>

      {/* Route Steps */}
      <div className="space-y-3">
        {route.map((step, index) => (
          <div
            key={index}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDragEnd={handleDragEnd}
            className={`
              bg-white border-2 rounded-xl p-3 md:p-4 transition-all
              ${draggedIndex === index 
                ? 'border-purple-400 shadow-lg scale-105 opacity-50' 
                : 'border-gray-200 hover:border-purple-300 hover:shadow-md'
              }
            `}
          >
            {/* Step Header */}
            <div className="flex items-center gap-3 mb-3">
              {/* Drag Handle */}
              <div className="cursor-move text-gray-400 hover:text-purple-600 transition-colors">
                <GripVertical className="w-5 h-5" />
              </div>

              {/* Step Number */}
              <div className="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-full flex items-center justify-center font-semibold text-sm md:text-base shadow-md">
                {index + 1}
              </div>

              {/* Step Label */}
              <span className="text-xs md:text-sm font-medium text-gray-600">
                Этап {index + 1}
              </span>

              {/* Spacer */}
              <div className="flex-1" />

              {/* Move Buttons */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleMoveUp(index)}
                  disabled={index === 0}
                  className={`
                    p-1.5 md:p-2 rounded-lg transition-all
                    ${index === 0
                      ? 'text-gray-300 cursor-not-allowed'
                      : 'text-gray-600 hover:bg-purple-50 hover:text-purple-600'
                    }
                  `}
                  title="Переместить вверх"
                >
                  <ChevronUp className="w-4 h-4 md:w-5 md:h-5" />
                </button>
                
                <button
                  onClick={() => handleMoveDown(index)}
                  disabled={index === route.length - 1}
                  className={`
                    p-1.5 md:p-2 rounded-lg transition-all
                    ${index === route.length - 1
                      ? 'text-gray-300 cursor-not-allowed'
                      : 'text-gray-600 hover:bg-purple-50 hover:text-purple-600'
                    }
                  `}
                  title="Переместить вниз"
                >
                  <ChevronDown className="w-4 h-4 md:w-5 md:h-5" />
                </button>

                <button
                  onClick={() => handleDelete(index)}
                  className="p-1.5 md:p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                  title="Удалить"
                >
                  <Trash2 className="w-4 h-4 md:w-5 md:h-5" />
                </button>
              </div>
            </div>

            {/* Step Content */}
            <div className="space-y-3 ml-11 md:ml-14">
              {/* Position Dropdown */}
              <div>
                <label className="block text-xs text-gray-600 mb-1.5">
                  Должность согласующего
                </label>
                <select
                  value={step.position}
                  onChange={(e) => handleUpdatePosition(index, e.target.value)}
                  className="w-full px-3 py-2 md:py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
                >
                  {availablePositions.map((pos) => (
                    <option key={pos} value={pos}>
                      {pos}
                    </option>
                  ))}
                </select>
              </div>

              {/* Required Checkbox */}
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={step.required}
                    onChange={() => handleToggleRequired(index)}
                    className="sr-only peer"
                  />
                  <div className="w-5 h-5 border-2 border-gray-300 rounded peer-checked:bg-purple-600 peer-checked:border-purple-600 transition-all flex items-center justify-center">
                    {step.required && <Check className="w-3.5 h-3.5 text-white" />}
                  </div>
                </div>
                <span className="text-sm text-gray-700 group-hover:text-purple-600 transition-colors">
                  Обязательный этап
                </span>
              </label>

              {/* Optional Info */}
              {!step.required && (
                <div className="text-xs text-amber-600 bg-amber-50 px-3 py-2 rounded-lg">
                  ⚠️ Этот этап можно пропустить
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {route.length === 0 && (
        <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
          <div className="text-gray-400 mb-2">
            <GripVertical className="w-12 h-12 mx-auto" />
          </div>
          <p className="text-sm text-gray-600 mb-1">Маршрут пустой</p>
          <p className="text-xs text-gray-500">Добавьте первый этап согласования</p>
        </div>
      )}

      {/* Add Step Button */}
      <button
        onClick={handleAddStep}
        disabled={availablePositions.length === 0}
        className={`
          w-full flex items-center justify-center gap-2 px-4 py-3 md:py-4 rounded-xl font-medium transition-all
          ${availablePositions.length === 0
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : 'bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white shadow-md hover:shadow-lg active:scale-95'
          }
        `}
      >
        <Plus className="w-5 h-5" />
        <span className="text-sm md:text-base">Добавить этап</span>
      </button>

      {/* Info Card */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <h4 className="text-sm font-medium text-blue-900 mb-2">
          💡 Как использовать
        </h4>
        <ul className="text-xs text-blue-800 space-y-1">
          <li>• Перетаскивайте этапы для изменения порядка</li>
          <li>• Используйте стрелки ⬆️⬇️ для перемещения</li>
          <li>• Снимите галочку "Обязательный", чтобы этап можно было пропустить</li>
          <li>• Порядок автоматически обновляется при изменениях</li>
        </ul>
      </div>
    </div>
  );
}
