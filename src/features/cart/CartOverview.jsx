import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getTotalCartPrice, getTotalCartQuantity } from './cartSlice';
import { formatCurrency } from '../../utils/helpers';

function CartOverview() {
  const totalCartQuantity = useSelector(getTotalCartQuantity);
  const totalCartPrice = useSelector(getTotalCartPrice);

  if (!totalCartQuantity) return null;

  return (
    <div className="flex items-center justify-between bg-gradient-to-r from-stone-800 via-stone-900 to-stone-800 px-4 py-4 text-sm uppercase text-stone-200 shadow-2xl sm:px-6 md:text-base">
      <p className="space-x-4 font-semibold text-stone-300 sm:space-x-6">
        <span className="inline-flex items-center gap-1">
          <span className="text-lg">🍕</span>
          {totalCartQuantity} pizzas
        </span>
        <span className="text-yellow-400">{formatCurrency(totalCartPrice)}</span>
      </p>
      <Link to="/cart" className="transform rounded-full bg-yellow-500 px-4 py-2 font-bold text-stone-900 transition-all duration-200 hover:scale-105 hover:bg-yellow-400">Open cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;
