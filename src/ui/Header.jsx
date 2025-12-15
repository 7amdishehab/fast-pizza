import { Link } from 'react-router-dom';
import SearchOrder from '../features/order/SearchOrder';
import Username from '../features/user/Username';

function Header() {
  return (
    <header className="flex items-center justify-between border-b border-stone-200 bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-400 px-4 py-4 uppercase shadow-lg sm:px-6">
      <Link to="/" className="transform font-bold tracking-widest transition-transform duration-200 hover:scale-105">
        🍕 Fast React Pizza Co.
      </Link>

      <SearchOrder />
      <Username />
    </header>
  );
}

export default Header;
