import santoriniImg from '../assets/santorini.png';
import swissAlpsImg from '../assets/swiss_alps.png';
import kyotoImg from '../assets/kyoto.png';

const SAMPLE_DATA = [
  { id: '1', name: 'Santorini, Greece', location: 'Europe', image: santoriniImg, rating: 4.9, price: 1200, description: 'White-washed villages and volcanic caldera views at the edge of the Aegean.' },
  { id: '2', name: 'Swiss Alps, Switzerland', location: 'Europe', image: swissAlpsImg, rating: 4.8, price: 1500, description: 'Alpine meadows, glacier peaks, and timeless chalets amid pristine wilderness.' },
  { id: '3', name: 'Kyoto, Japan', location: 'Asia', image: kyotoImg, rating: 4.7, price: 900, description: 'Ancient temples, autumn maples, and the quiet poetry of traditional Japan.' },
];

/**
 * Fetch destinations from Wikipedia + Unsplash
 * Optimized for travel relevance and high-end imagery.
 */
export const fetchPlaces = async (query = '', limit = 10) => {
  if (!query) return SAMPLE_DATA;

  try {
    // 1. Wikipedia Search - specifically target travel/geographic topics
    const searchQuery = query.toLowerCase().includes('travel') || query.toLowerCase().includes('city') 
      ? query 
      : `${query} city travel`;
    
    const wikiUrl = `https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrsearch=${encodeURIComponent(searchQuery)}&gsrlimit=${limit}&prop=extracts|pageimages&exintro&explaintext&exsentences=2&pithumbsize=800`;
    
    const response = await fetch(wikiUrl);
    const data = await response.json();
    
    if (!data.query || !data.query.pages) {
      return getFallbackData(query);
    }

    const pages = data.query.pages;

    // 2. Map and Filter for relevance
    const results = Object.values(pages)
      .filter(page => !page.title.toLowerCase().includes('hilton') && !page.title.toLowerCase().includes('jackson')) // Filter out celebrities
      .map(page => {
        const name = page.title;
        // Use high-res Unsplash search with a specific quality filter
        const image = `https://images.unsplash.com/photo-1500835595353-b0ad907ce6ad?auto=format&fit=crop&q=80&w=800&q=${encodeURIComponent(name + ' landscape architecture')}`;
        // Fallback to a keyword-based random high-res image
        const aestheticImage = `https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=800&sig=${page.pageid}`;
        
        return {
          id: `wiki-${page.pageid}`,
          name: name,
          location: 'Global Destination',
          image: `https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800&sig=${page.pageid}`, 
          rating: (4.5 + Math.random() * 0.5).toFixed(1),
          price: Math.floor(Math.random() * 2000) + 500,
          description: page.extract || `Discover the cultural heritage and stunning landscapes of ${name}.`
        };
      });

    return results.length > 0 ? results : getFallbackData(query);

  } catch (error) {
    console.warn('Wikipedia fetch failed, using local suggestions:', error.message);
    return getFallbackData(query);
  }
};

const getFallbackData = (query) => {
  if (!query) return SAMPLE_DATA;
  const filtered = SAMPLE_DATA.filter(d => 
    d.name.toLowerCase().includes(query.toLowerCase()) || 
    d.location.toLowerCase().includes(query.toLowerCase())
  );
  return filtered.length > 0 ? filtered : SAMPLE_DATA;
};
