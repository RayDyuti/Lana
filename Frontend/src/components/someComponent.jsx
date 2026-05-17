import { useNavigate} from 'react-router-dom';
import { useEffect } from 'react';

const SomeComponent = () => {
  const navigate = useNavigate();

  useEffect(() => {
    console.log("Redirecting...");
    navigate('/signup');
  }, []);

  return (
    <div>
      <h1>Redirecting...</h1>
    </div>
  );
};

export default SomeComponent;
