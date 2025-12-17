import React from 'react';
import * as Icons from 'lucide-react';

const ExerciseCard = ({ exercise }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getIcon = (iconName) => {
    const IconComponent = Icons?.[iconName] || Icons.HelpCircle;
    return IconComponent;
  };

  const EquipmentIcon = getIcon('Dumbbell');
  const MuscleIcon = getIcon('Activity');
  const PlayIcon = getIcon('Play');

  return (
    <div className="bg-white/30 backdrop-blur-md rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105">
      {/* Exercise Image */}
      <div className="relative h-48 overflow-hidden group">
        <img
          src={exercise.thumbnail}
          alt={exercise.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="bg-white/90 backdrop-blur-md rounded-full p-3 hover:bg-white transition-colors">
            <PlayIcon className="w-6 h-6 text-blue-600" />
          </button>
        </div>
        
        {/* Difficulty Badge */}
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(exercise.difficulty)}`}>
            {exercise.difficulty}
          </span>
        </div>
      </div>

      {/* Exercise Details */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{exercise.name}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{exercise.description}</p>
        
        {/* Exercise Meta */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <MuscleIcon className="w-4 h-4 mr-2 text-purple-500" />
            <span>{exercise.muscleGroup}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <EquipmentIcon className="w-4 h-4 mr-2 text-blue-500" />
            <span>{exercise.equipment}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-2 px-4 rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-200 text-sm font-medium">
            View Details
          </button>
          <button className="p-2 border border-gray-300 rounded-lg hover:bg-white/50 transition-colors">
            <Icons.Bookmark className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExerciseCard;