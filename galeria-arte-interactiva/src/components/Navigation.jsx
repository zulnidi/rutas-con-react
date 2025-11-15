import { useNavigate } from 'react-router-dom';

const Navigation = ({ currentId, totalLength }) => {
  const navigate = useNavigate(); 

  // anterior y siguiente
  const prevId = currentId - 1;
  const nextId = currentId + 1;

  const isPrevDisabled = currentId <= 1;

  const isNextDisabled = currentId >= totalLength;

  const handlePrev = () => {
    if (!isPrevDisabled) {
      navigate(`/art/${prevId}`);
    }
  };

  const handleNext = () => {
    if (!isNextDisabled) {
      navigate(`/art/${nextId}`);
    }
  };

  const handleHome = () => {
    navigate('/home'); 
  };

  const buttonStyle = {
    padding: '10px 20px',
    margin: '0 10px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '1em',
    color: 'white',
  };

  return (
    <div style={{ marginTop: '30px' }}>
      {/* Botón Anterior */}
      <button 
        onClick={handlePrev} 
        disabled={isPrevDisabled}
        style={{ 
          ...buttonStyle, 
          backgroundColor: isPrevDisabled ? '#aaa' : '#4CAF50'
        }}
      >
        Anterior
      </button>

      <button 
        onClick={handleHome} 
        style={{ ...buttonStyle, backgroundColor: '#4CAF50' }}
      >
        Inicio
      </button>

      <button 
        onClick={handleNext} 
        disabled={isNextDisabled}
        style={{ 
          ...buttonStyle, 
          backgroundColor: isNextDisabled ? '#aaa' : '#4CAF50' 
        }}
      >
        Siguiente
      </button>
    </div>
  );
};

export default Navigation;