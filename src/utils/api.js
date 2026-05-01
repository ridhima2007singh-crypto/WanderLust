import santoriniImg from '../assets/santorini.png';
import swissAlpsImg from '../assets/swiss_alps.png';
import kyotoImg from '../assets/kyoto.png';

const SAMPLE_DATA = [
  { id: '1', name: 'Santorini, Greece', location: 'Europe', image: santoriniImg, rating: 4.9, price: 1200, description: 'White-washed villages and volcanic caldera views at the edge of the Aegean.' },
  { id: '2', name: 'Swiss Alps, Switzerland', location: 'Europe', image: swissAlpsImg, rating: 4.8, price: 1500, description: 'Alpine meadows, glacier peaks, and timeless chalets amid pristine wilderness.' },
  { id: '3', name: 'Kyoto, Japan', location: 'Asia', image: kyotoImg, rating: 4.7, price: 900, description: 'Ancient temples, autumn maples, and the quiet poetry of traditional Japan.' },
];

// USER: PLEASE PASTE YOUR GOOGLE API KEY HERE
const GOOGLE_API_KEY = 'AIzaSyABUo2BRk17Hkx9SZzqlqrvwhMsBnpbpY0'; 

/**
 * Fetch places from Google Places API with fallback to sample data.
 * Note: Browser-side fetching from maps.googleapis.com usually requires 
 * a proxy or using the Maps JavaScript SDK to avoid CORS issues.
 */
export const fetchPlaces = async (query = '', limit = 10) => {
  // If no key is provided, return sample data immediately
  if (!GOOGLE_API_KEY) {
    return getFallbackData(query);
  }

  try {
    // We use a CORS proxy for the REST API in a browser environment
    // or you can use the Maps JavaScript SDK for a more production-ready approach.
    const searchUrl = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(query || 'top travel destinations')}&key=${GOOGLE_API_KEY}`;
    
    // Switch to a more reliable CORS proxy
    const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(searchUrl)}`;
    
    const response = await fetch(proxyUrl);
    if (!response.ok) throw new Error('Network response was not ok');
    
    const result = await response.json();

    if (result.status !== 'OK' && result.status !== 'ZERO_RESULTS') {
      throw new Error(`Google API Error: ${result.status}`);
    }

    const places = result.results || [];

    if (places.length === 0) {
      return getFallbackData(query);
    }

    return places.slice(0, limit).map(place => ({
      id: place.place_id,
      name: place.name,
      location: place.formatted_address.split(',').pop().trim(),
      // Use Unsplash for high-res "Luxury" style images, as Google thumbnail quality varies
      image: `https://source.unsplash.com/featured/800x600?${encodeURIComponent(place.name + ' ' + (place.formatted_address || 'travel'))}`,
      rating: place.rating || (4 + Math.random()).toFixed(1),
      price: Math.floor(Math.random() * 1500) + 800, // Simulated price for the luxury theme
      description: `Explore the breathtaking sights of ${place.name}, a premier destination in ${place.formatted_address}.`
    }));

  } catch (error) {
    console.warn('Google Places fetch failed, using fallback:', error.message);
    return getFallbackData(query);
  }
};

const getFallbackData = (query) => {
  if (!query) return SAMPLE_DATA;
  
  const filtered = SAMPLE_DATA.filter(d => 
    d.name.toLowerCase().includes(query.toLowerCase()) || 
    d.location.toLowerCase().includes(query.toLowerCase())
  );
  
  // If search yields no local matches, return all sample data as "suggestions"
  return filtered.length > 0 ? filtered : SAMPLE_DATA;
};
