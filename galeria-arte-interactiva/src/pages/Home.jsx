import ArtworkLink from '../components/ArtworkLink';
import { artworks } from '../data/artworks'; 

const Home = () => { 
  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1 style={{ color: '#006600', marginBottom: '40px' }}>
        Bienvenido a la Galería de Arte Futurista
      </h1>
      <div>
        {artworks.map(art => (
          <ArtworkLink 
            key={art.id} 
            id={art.id} 
            title={art.title} 
          />
        ))}
      </div>
      <p style={{ marginTop: '40px', fontSize: '0.9em', color: '#666' }}>
      </p>
    </div>
  );
};

export default Home;