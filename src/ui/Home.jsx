import { useSelector } from 'react-redux';
import CreateUser from '../features/user/CreateUser';
import Button from './Button';

function Home() {
  const username = useSelector((state) => state.user.username);

  return (
    <div className="my-10 px-4 text-center sm:my-16">
      <div className="animate-fade-in">
        <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-6xl">
          <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
            The best pizza.
          </span>
        </h1>
        <p className="mb-8 text-lg text-stone-600 md:text-xl">
          <span className="inline-block animate-bounce-slow">🍕</span>
          {' '}Straight out of the oven, straight to you.{' '}
          <span className="inline-block animate-bounce-slow animation-delay-300">🔥</span>
        </p>
      </div>

      {username === '' ? (
        <CreateUser />
      ) : (
        <Button to="/menu" type="primary">
          Continue ordering, {username}
        </Button>
      )}
    </div>
  );
}

export default Home;
