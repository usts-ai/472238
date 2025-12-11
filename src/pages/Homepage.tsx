import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Hero from '../components/Hero';
import SearchBar from '../components/SearchBar';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  unit: string;
  location: string;
  image: string;
  producer: string;
  rating: number;
  available: boolean;
}

const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Tomates cerises bio',
    category: 'Légumes',
    price: 4.5,
    unit: 'kg',
    location: 'Normandie',
    image: 'https://images.unsplash.com/photo-1546094097-3c0ddfb5c2d0?w=800&q=80',
    producer: 'Ferme du Val',
    rating: 4.8,
    available: true,
  },
  {
    id: 2,
    name: 'Pommes Golden',
    category: 'Fruits',
    price: 3.2,
    unit: 'kg',
    location: 'Bretagne',
    image: 'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?w=800&q=80',
    producer: 'Verger Bio',
    rating: 4.9,
    available: true,
  },
  {
    id: 3,
    name: 'Blé tendre',
    category: 'Céréales',
    price: 280,
    unit: 'tonne',
    location: 'Nouvelle-Aquitaine',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80',
    producer: 'Coopérative Agricole',
    rating: 4.7,
    available: true,
  },
  {
    id: 4,
    name: 'Agneau entier',
    category: 'Viande',
    price: 18.5,
    unit: 'kg',
    location: 'Occitanie',
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=800&q=80',
    producer: 'Élevage Montagne',
    rating: 5.0,
    available: true,
  },
  {
    id: 5,
    name: 'Fromage de chèvre',
    category: 'Produits laitiers',
    price: 12.5,
    unit: 'pièce',
    location: 'Pays de la Loire',
    image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=800&q=80',
    producer: 'Fromagerie Artisanale',
    rating: 4.6,
    available: true,
  },
  {
    id: 6,
    name: 'Miel de lavande',
    category: 'Miel',
    price: 15.0,
    unit: 'pot 500g',
    location: 'Provence',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&q=80',
    producer: 'Rucher des Alpes',
    rating: 4.9,
    available: true,
  },
  {
    id: 7,
    name: 'Carottes primeurs',
    category: 'Légumes',
    price: 2.8,
    unit: 'kg',
    location: 'Île-de-France',
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=800&q=80',
    producer: 'Maraîchage Bio',
    rating: 4.5,
    available: false,
  },
  {
    id: 8,
    name: 'Fraises Gariguette',
    category: 'Fruits',
    price: 6.5,
    unit: 'kg',
    location: 'Bretagne',
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=800&q=80',
    producer: 'Ferme Les Saveurs',
    rating: 4.8,
    available: true,
  },
  {
    id: 9,
    name: 'Maïs grain',
    category: 'Céréales',
    price: 220,
    unit: 'tonne',
    location: 'Nouvelle-Aquitaine',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80',
    producer: 'Céréales du Sud',
    rating: 4.6,
    available: true,
  },
  {
    id: 10,
    name: 'Bœuf Charolais',
    category: 'Viande',
    price: 24.0,
    unit: 'kg',
    location: 'Bourgogne',
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=800&q=80',
    producer: 'Élevage Traditionnel',
    rating: 4.9,
    available: true,
  },
  {
    id: 11,
    name: 'Yaourt nature',
    category: 'Produits laitiers',
    price: 3.5,
    unit: 'pack 4',
    location: 'Normandie',
    image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=800&q=80',
    producer: 'Laiterie Bio',
    rating: 4.7,
    available: true,
  },
  {
    id: 12,
    name: 'Miel de forêt',
    category: 'Miel',
    price: 16.5,
    unit: 'pot 500g',
    location: 'Alsace',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&q=80',
    producer: 'Apiculteur des Vosges',
    rating: 5.0,
    available: true,
  },
];

const Homepage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    location: '',
    priceRange: '',
  });

  const filteredProducts = useMemo(() => {
    return mockProducts.filter((product) => {
      const matchesSearch =
        searchQuery === '' ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.producer.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        filters.category === '' ||
        product.category.toLowerCase() === filters.category.toLowerCase();

      const matchesLocation =
        filters.location === '' ||
        product.location.toLowerCase().includes(filters.location.toLowerCase());

      const matchesPrice =
        filters.priceRange === '' ||
        (() => {
          const [min, max] = filters.priceRange.split('-').map(Number);
          if (filters.priceRange.endsWith('+')) {
            return product.price >= 200;
          }
          return product.price >= min && product.price <= max;
        })();

      return (
        matchesSearch && matchesCategory && matchesLocation && matchesPrice
      );
    });
  }, [searchQuery, filters]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleFilterChange = (newFilters: {
    category: string;
    location: string;
    priceRange: string;
  }) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Hero />

      <section id="produits" className="py-20">
        <SearchBar onSearch={handleSearch} onFilterChange={handleFilterChange} />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Produits disponibles
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Découvrez notre sélection de produits agricoles frais et de qualité,
              directement des producteurs
            </p>
            <div className="mt-4 text-gray-500">
              {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''} trouvé{filteredProducts.length > 1 ? 's' : ''}
            </div>
          </motion.div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-xl text-gray-600 mb-4">
                Aucun produit ne correspond à votre recherche
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSearchQuery('');
                  setFilters({ category: '', location: '', priceRange: '' });
                }}
                className="px-6 py-3 bg-green-600 text-white rounded-full font-semibold hover:bg-green-700"
              >
                Réinitialiser les filtres
              </motion.button>
            </motion.div>
          )}
        </div>
      </section>

      <section id="comment" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Comment ça marche ?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Trois étapes simples pour commencer à utiliser notre plateforme
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Créez votre compte',
                description:
                  'Inscrivez-vous en quelques minutes et créez votre profil de producteur ou d\'acheteur',
                icon: '👤',
              },
              {
                step: '2',
                title: 'Publiez ou recherchez',
                description:
                  'Ajoutez vos produits à la vente ou explorez notre catalogue pour trouver ce dont vous avez besoin',
                icon: '🔍',
              },
              {
                step: '3',
                title: 'Échangez en toute sécurité',
                description:
                  'Contactez les vendeurs, négociez les prix et finalisez vos transactions en toute confiance',
                icon: '🤝',
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl shadow-lg text-center"
              >
                <div className="text-6xl mb-4">{item.icon}</div>
                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="producteurs" className="py-20 bg-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Rejoignez nos producteurs
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Plus de 2 500 producteurs nous font déjà confiance
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: 'Ferme du Val',
                location: 'Normandie',
                products: 45,
                rating: 4.9,
                image:
                  'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400&q=80',
              },
              {
                name: 'Verger Bio',
                location: 'Bretagne',
                products: 32,
                rating: 4.8,
                image:
                  'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400&q=80',
              },
              {
                name: 'Élevage Montagne',
                location: 'Occitanie',
                products: 28,
                rating: 5.0,
                image:
                  'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400&q=80',
              },
              {
                name: 'Fromagerie Artisanale',
                location: 'Pays de la Loire',
                products: 15,
                rating: 4.7,
                image:
                  'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400&q=80',
              },
            ].map((producer, index) => (
              <motion.div
                key={producer.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <div className="h-32 overflow-hidden">
                  <img
                    src={producer.image}
                    alt={producer.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">
                    {producer.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">{producer.location}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">
                      {producer.products} produits
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400">★</span>
                      <span className="font-semibold">{producer.rating}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Homepage;
