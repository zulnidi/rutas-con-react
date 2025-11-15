import { useParams, useNavigate } from 'react-router-dom';
import { artworks } from '../data/artworks';
import Navigation from '../components/Navigation';

const ArtView = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // busca la obra, parseamos a int ya que espera un string
  const artwork = artworks.find(art => art.id === parseInt(id));

  // si no encuentra la ruta redirige al home
  if (!artwork) {
    navigate('/home'); 
    return null; 
  }

  const { title, author, imageUrl } = artwork;
  const totalArtworks = artworks.length;
  const currentId = parseInt(id);

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h2 style={{ color: '#555', marginBottom: '30px' }}>
        {title}
      </h2>

      <div style={{ 
        maxWidth: '800px', 
        margin: '0 auto', 
        border: '1px solid #ddd', 
        padding: '20px', 
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        backgroundColor: 'white'
      }}>
        <img 
          src={imageUrl} 
          alt={title} 
          style={{ width: '100%', height: 'auto', display: 'block' }} 
        />
        <p style={{ marginTop: '15px', fontSize: '1.1em', fontWeight: 'bold' }}>
          Autor: {author}
        </p>
      </div>

      <Navigation 
        currentId={currentId} 
        totalLength={totalArtworks} 
      />
    </div>
  );
};

export default ArtView;