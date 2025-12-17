import React from 'react';
import * as Icons from 'lucide-react';

const FilterSidebar = ({ filters, onFilterChange }) => {
  const getIcon = (iconName) => {
    const IconComponent = Icons?.[iconName] || Icons.HelpCircle;
    return IconComponent;
  };

  const FilterIcon = getIcon('Filter');
  const ResetIcon = getIcon('RotateCcw');

  const difficulties = ['Beginner', 'Intermediate', 'Advanced'];
  const muscleGroups = ['Chest', 'Back', 'Legs', 'Core', 'Shoulders', 'Arms', 'Full Body'];
  const equipmentTypes = ['None', 'Pull-up Bar', 'Parallel Bars', 'Resistance Bands', 'Rings'];

  const handleFilterChange = (filterType, value) => {
    onFilterChange({
      ...filters,
      [filterType]: value === filters[filterType] ? '' : value
    });
  };

  const clearAllFilters = () => {
    onFilterChange({
      difficulty: '',
      muscleGroup: '',
      equipment: ''
    });
  };

  return (
    <div className="bg-white/30 backdrop-blur-md rounded-2xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <FilterIcon className="w-5 h-5 text-gray-700" />
          <h3 className="font-semibold text-gray-800">Filters</h3>
        </div>
        <button
          onClick={clearAllFilters}
          className="text-sm text-blue-600 hover:text-blue-700 flex items-center space-x-1"
        >
          <ResetIcon className="w-4 h-4" />
          <span>Clear</span>
        </button>
      </div>

      {/* Difficulty Filter */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-700 mb-3">Difficulty</h4>
        <div className="space-y-2">
          {difficulties.map((difficulty) => (
            <label
              key={difficulty}
              className="flex items-center space-x-3 cursor-pointer hover:bg-white/50 rounded-lg p-2 transition-colors"
            >
              <input
                type="radio"
                name="difficulty"
                checked={filters.difficulty === difficulty}
                onChange={() => handleFilterChange('difficulty', difficulty)}
                className="w-4 h-4 text-blue-600 bg-white border-gray-300 focus:ring-blue-500"
              />
              <span className="text-gray-700">{difficulty}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Muscle Group Filter */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-700 mb-3">Muscle Group</h4>
        <div className="space-y-2">
          {muscleGroups.map((group) => (
            <label
              key={group}
              className="flex items-center space-x-3 cursor-pointer hover:bg-white/50 rounded-lg p-2 transition-colors"
            >
              <input
                type="radio"
                name="muscleGroup"
                checked={filters.muscleGroup === group}
                onChange={() => handleFilterChange('muscleGroup', group)}
                className="w-4 h-4 text-blue-600 bg-white border-gray-300 focus:ring-blue-500"
              />
              <span className="text-gray-700">{group}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Equipment Filter */}
      <div>
        <h4 className="font-medium text-gray-700 mb-3">Equipment</h4>
        <div className="space-y-2">
          {equipmentTypes.map((equipment) => (
            <label
              key={equipment}
              className="flex items-center space-x-3 cursor-pointer hover:bg-white/50 rounded-lg p-2 transition-colors"
            >
              <input
                type="radio"
                name="equipment"
                checked={filters.equipment === equipment}
                onChange={() => handleFilterChange('equipment', equipment)}
                className="w-4 h-4 text-blue-600 bg-white border-gray-300 focus:ring-blue-500"
              />
              <span className="text-gray-700">{equipment}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;