import { useEffect, useState, lazy, Suspense } from 'react';
import Shimmer from './Shimmer';
import { useParams } from 'react-router-dom';
import { BrowserRouter, Link } from 'react-router-dom';
// import About from './About';
import useRestrauntMenu from './useRestrauntMenu';
import useOnlineStatus from './useOnlineStatus';

const About = lazy(() => import('./About'));

const App = () => {
  const online = useOnlineStatus();
  const restInfo = useRestrauntMenu();
  console.log(restInfo);
  console.log('online', online);
  // const [resinfo, setResinfo] = useState(null);
  const params = useParams();
  console.log(params);

  if (restInfo === null) return <Shimmer />;
  return (
    <BrowserRouter>
      <div className='m-4'>
        <Suspense fallback={<h1>Loding...</h1>}>
          <Link to={restInfo[1].image}>
            <About />
          </Link>
        </Suspense>
         <h1 className='m-4 text-center font-bold text-2xl'>Menu</h1>

        <div className='bg-gray-100 text-black flex flex-wrap gap-4'>
    
          {restInfo.map(i => (
            <div className='bg-blue-100 hover:bg-blue-200 p-4 m-4 w-45'>

              <Link key={i.id} to={i.image}>
               <img src={i.image} /> 
               {i.price}{" "} 
               {i.category}
              </Link>

            </div>
          ))}
        </div>
      </div>
    </BrowserRouter>
  );
};
export default App;
