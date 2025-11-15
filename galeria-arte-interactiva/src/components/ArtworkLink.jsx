import { Link } from 'react-router-dom';

const ArtworkLink = ({ id, title }) => { 
  return (
    <div style={{ margin: '10px 0' }}>
      <Link 
        to={`/art/${id}`} 
        style={{ color: '#006600', textDecoration: 'none', fontSize: '1.2em' }}
      >
        {title}
      </Link>
    </div>
  );
};

export default ArtworkLink;