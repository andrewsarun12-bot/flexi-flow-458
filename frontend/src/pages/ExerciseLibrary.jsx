import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ExerciseCard from '../components/ExerciseCard';
import FilterSidebar from '../components/FilterSidebar';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';

const ExerciseLibrary = () => {
  const [exercises, setExercises] = useState([]);
  const [filteredExercises, setFilteredExercises] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    difficulty: '',
    muscleGroup: '',
    equipment: ''
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const exercisesPerPage = 9;

  // Mock data for demonstration
  const mockExercises = [
    {
      id: 1,
      name: "Push-Ups",
      difficulty: "Beginner",
      muscleGroup: "Chest",
      equipment: "None",
      description: "Classic bodyweight exercise targeting chest, shoulders, and triceps.",
      videoUrl: "https://example.com/pushups",
      thumbnail: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=400&h=300&fit=crop"
    },
    {
      id: 2,
      name: "Pull-Ups",
      difficulty: "Intermediate",
      muscleGroup: "Back",
      equipment: "Pull-up Bar",
      description: "Compound exercise for upper body strength and back development.",
      videoUrl: "https://example.com/pullups",
      thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      name: "Squats",
      difficulty: "Beginner",
      muscleGroup: "Legs",
      equipment: "None",
      description: "Fundamental lower body exercise for strength and mobility.",
      videoUrl: "https://example.com/squats",
      thumbnail: "https://images.unsplash.com/photo-1574680096145-d05b474e215c?w=400&h=300&fit=crop"
    },
    {
      id: 4,
      name: "Plank",
      difficulty: "Beginner",
      muscleGroup: "Core",
      equipment: "None",
      description: "Isometric core exercise for stability and strength.",
      videoUrl: "https://example.com/plank",
      thumbnail: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=400&h=300&fit=crop"
    },
    {
      id: 5,
      name: "Muscle-Ups",
      difficulty: "Advanced",
      muscleGroup: "Full Body",
      equipment: "Pull-up Bar",
      description: "Advanced calisthenics movement combining pull-up and dip.",
      videoUrl: "https://example.com/muscleups",
      thumbnail: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=300&fit=crop"
    },
    {
      id: 6,
      name: "Lunges",
      difficulty: "Beginner",
      muscleGroup: "Legs",
      equipment: "None",
      description: "Unilateral leg exercise for balance and strength.",
      videoUrl: "https://example.com/lunges",
      thumbnail: "https://images.unsplash.com/photo-1609899464726-209befaac5bc?w=400&h=300&fit=crop"
    },
    {
      id: 7,
      name: "Handstand Push-Ups",
      difficulty: "Advanced",
      muscleGroup: "Shoulders",
      equipment: "None",
      description: "Inverted push-up variation for advanced shoulder strength.",
      videoUrl: "https://example.com/handstand",
      thumbnail: "https://images.unsplash.com/photo-1609899464726-209befaac5bc?w=400&h=300&fit=crop"
    },
    {
      id: 8,
      name: "Dips",
      difficulty: "Intermediate",
      muscleGroup: "Chest",
      equipment: "Parallel Bars",
      description: "Upper body pushing exercise targeting chest and triceps.",
      videoUrl: "https://example.com/dips",
      thumbnail: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=400&h=300&fit=crop"
    }
  ];

  useEffect(() => {
    // TODO: Connect to the backend API when ready
    // const fetchExercises = async () => {
    //   try {
    //     const response = await fetch('http://localhost:8000/api/exercises');
    //     const data = await response.json();
    //     setExercises(data);
    //     setFilteredExercises(data);
    //   } catch (error) {
    //     console.error("Error fetching exercises:", error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchExercises();

    // Using mock data for now
    setTimeout(() => {
      setExercises(mockExercises);
      setFilteredExercises(mockExercises);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    let filtered = exercises;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(exercise =>
        exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exercise.muscleGroup.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply difficulty filter
    if (filters.difficulty) {
      filtered = filtered.filter(exercise => exercise.difficulty === filters.difficulty);
    }

    // Apply muscle group filter
    if (filters.muscleGroup) {
      filtered = filtered.filter(exercise => exercise.muscleGroup === filters.muscleGroup);
    }

    // Apply equipment filter
    if (filters.equipment) {
      filtered = filtered.filter(exercise => exercise.equipment === filters.equipment);
    }

    setFilteredExercises(filtered);
    setCurrentPage(1);
  }, [searchTerm, filters, exercises]);

  // Pagination logic
  const indexOfLastExercise = currentPage * exercisesPerPage;
  const indexOfFirstExercise = indexOfLastExercise - exercisesPerPage;
  const currentExercises = filteredExercises.slice(indexOfFirstExercise, indexOfLastExercise);
  const totalPages = Math.ceil(filteredExercises.length / exercisesPerPage);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Exercise Library
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover calisthenics movements tailored to your fitness level. Filter by difficulty, muscle group, and equipment.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar onSearch={handleSearch} />
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filter Sidebar */}
          <div className="lg:w-1/4">
            <div className="sticky top-4">
              <FilterSidebar 
                filters={filters}
                onFilterChange={handleFilterChange}
              />
            </div>
          </div>

          {/* Exercise Grid */}
          <div className="lg:w-3/4">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white/30 backdrop-blur-md rounded-2xl p-6 animate-pulse">
                    <div className="h-48 bg-gray-200 rounded-xl mb-4"></div>
                    <div className="h-6 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                  </div>
                ))}
              </div>
            ) : (
              <>
                <div className="mb-6 flex justify-between items-center">
                  <p className="text-gray-600">
                    Showing {currentExercises.length} of {filteredExercises.length} exercises
                  </p>
                </div>

                {currentExercises.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="bg-white/30 backdrop-blur-md rounded-2xl p-8 max-w-md mx-auto">
                      <p className="text-gray-600 text-lg">No exercises found matching your criteria.</p>
                      <button 
                        onClick={() => {
                          setFilters({ difficulty: '', muscleGroup: '', equipment: '' });
                          setSearchTerm('');
                        }}
                        className="mt-4 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-200"
                      >
                        Clear Filters
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {currentExercises.map((exercise) => (
                      <ExerciseCard key={exercise.id} exercise={exercise} />
                    ))}
                  </div>
                )}

                {totalPages > 1 && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                )}
              </>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ExerciseLibrary;