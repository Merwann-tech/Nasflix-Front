'use client';

import { useState, useEffect } from 'react';
import { Menu, Search, User, Plus, Home, Trash2 } from 'lucide-react';
import HouseButton from '../components/housBtn';

const fetchUserHouses = async () => {
  try {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000";
    const token = localStorage.getItem('token');
    if (!token) throw new Error('No token found');
    const response = await fetch(backendUrl+'/houses', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
    });
    if (!response.ok) {
      throw new Error('Failed to fetch houses');
    }
    const data = await response.json();
    console.log(data)
    return data.houses;
  } catch (error) {
    console.error('Error fetching houses:', error);
    return [];
  }
};

const mockMovies = [
  {
    id: 'movie-1',
    title: 'Inception',
    synopsis: 'Un voleur qui s\'empare de secrets d\'entreprise...',
    imageUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80',
    duration: 148,
    releaseDate: '2010',
  },
  {
    id: 'movie-2',
    title: 'Interstellar',
    synopsis: 'Une équipe d\'explorateurs voyage à travers un trou de ver...',
    imageUrl: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=800&q=80',
    duration: 169,
    releaseDate: '2014',
  },
  {
    id: 'movie-3',
    title: 'Interstellar',
    synopsis: 'Une équipe d\'explorateurs voyage à travers un trou de ver...',
    imageUrl: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=800&q=80',
    duration: 169,
    releaseDate: '2014',
  }
];

const MovieCard = ({ movie }: { movie: typeof mockMovies[number] }) => (
  <div className="relative group w-full md:w-1/2 h-64 bg-gray-800 rounded-md overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-[1.02] hover:z-10">
    <img 
      src={movie.imageUrl} 
      alt={movie.title} 
      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
    />
    <div className="absolute bottom-0 left-0 right-0 p-4 bg-linear-to-t from-black via-black/60 to-transparent">
      <h3 className="text-white font-bold text-lg">{movie.title}</h3>
      <div className="flex items-center space-x-2 text-xs text-gray-300 mt-1">
        <span className="text-green-400 font-semibold">98% Match</span>
        <span>{movie.releaseDate}</span>
        <span className="border border-gray-500 px-1 rounded text-[10px]">HD</span>
      </div>
    </div>
  </div>
);

export default function NasflixPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [houses, setHouses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHouses = async () => {
      setLoading(true);
      const fetchedHouses = await fetchUserHouses();
      setHouses(Array.isArray(fetchedHouses) ? fetchedHouses : []);
      setLoading(false);
    };
    loadHouses();
  }, []);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex flex-col h-screen bg-[#141414] text-white font-sans overflow-hidden">
      
      <header className="flex items-center justify-between px-4 py-3 bg-black/90 sticky top-0 z-50 border-b border-gray-800">
        <div className="flex items-center gap-4">
          <button onClick={toggleSidebar} className="p-1 hover:bg-gray-800 rounded transition">
            <Menu className="w-6 h-6 text-white" />
          </button>
          
          <span className="text-red-600 font-bold text-2xl tracking-widest hidden sm:block">NASFLIX</span>
        </div>

        <div className="flex-1 max-w-xl mx-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Titres, personnes, genres..."
              className="w-full bg-[#2b2b2b] text-white border border-transparent focus:border-white/50 rounded-sm py-1.5 px-4 pl-10 focus:outline-none transition-all placeholder-gray-400 text-sm"
            />
            <Search className="absolute left-2 top-1.5 w-4 h-4 text-gray-400" />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 hover:opacity-80">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
            </div>
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative">

        <aside 
          className={`
            bg-black w-64 shrink-0 flex flex-col border-r border-gray-800 
            absolute md:static z-40 h-full transition-transform duration-300 ease-in-out
            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          `}
        >
          <nav className="p-4 flex flex-col h-full">
            
            <div className="flex-1 overflow-y-auto">
              {loading ? (
                <div className="text-gray-500 text-center">Chargement...</div>
              ) : (
                houses.map((house) => (
                  <div key={house.id} className="mb-6">
                    <div className="flex items-center gap-3 text-gray-300 hover:text-white w-full p-2 rounded hover:bg-gray-800 transition">
                      <Home className="w-5 h-5" />
                      <span className="font-semibold text-sm uppercase tracking-wider">{house.name}</span>
                      <button className="text-red-500 hover:text-red-400 transition ml-auto"
                      onClick={
                        async () => {
                          if (window.confirm(`Voulez-vous vraiment supprimer la maison "${house.name}" ?`)) {
                            try {
                              const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000";
                              const token = localStorage.getItem('token');
                              const response = await fetch(`${backendUrl}/houses/${house.id}`, {
                                method: 'DELETE',
                                headers: {
                                  'Authorization': `Bearer ${token}`
                                }
                              });
                              if (response.ok) {
                                setHouses(houses.filter(h => h.id !== house.id));
                              }
                            } catch (error) {
                              console.error('Erreur lors de la suppression:', error);
                            }
                          }
                        }
                      }
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <hr className="border-gray-800 my-4" />

                    <div className="px-2">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-gray-500 font-bold text-xs uppercase">Catégories</h3>
                        <button className="text-gray-400 hover:text-white transition">
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <ul className="space-y-1">
                        {house.categories?.map((cat: any) => (
                          <li key={cat.id}>
                            <a href="#" className="block px-2 py-1.5 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded transition">
                              {cat.name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))
              )}
            </div>

            <hr className="border-gray-800 my-4" />

            <HouseButton />
          </nav>
        </aside>

        {isSidebarOpen && (
          <div 
            className="absolute inset-0 bg-black/50 z-30 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        <main className="flex-1 bg-[#141414] overflow-y-auto p-4 md:p-8 scrollbar-hide">
          
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-white">
              À l'affiche dans {houses[0]?.name || 'Ma Maison'}
            </h2>
            <div className="hidden md:flex gap-2">
               <button className="border border-gray-600 p-1 px-3 rounded text-xs hover:border-white">Grille</button>
               <button className="border border-gray-600 p-1 px-3 rounded text-xs hover:border-white">Liste</button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-6 mb-10">
            {mockMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
            
            <div className="w-full md:w-1/2 h-64 border-2 border-gray-800 border-dashed rounded-md flex items-center justify-center text-gray-600 hover:border-gray-600 hover:text-gray-400 cursor-pointer transition">
                <div className="flex flex-col items-center">
                    <Plus className="w-10 h-10 mb-2" />
                    <span>Ajouter un film</span>
                </div>
            </div>
          </div>

          <section className="mt-8">
            <h3 className="text-xl font-medium text-white mb-4">Reprendre la lecture</h3>
            <div className="w-full h-32 bg-gray-900 rounded flex items-center justify-center text-gray-500">
              Zone de contenu supplémentaire...
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}
