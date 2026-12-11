interface Props {
  quantity: number;
  setQuantity: (value: number) => void;
}

const maxValue = 10;
const minValue = 1;

const buttonStyle =
  "px-4 text-2xl enabled:cursor-pointer enabled:hover:text-primary disabled:opacity-30";

const ProductCartValue: React.FC<Props> = ({ quantity, setQuantity }) => (
  <div className="flex items-center rounded-lg border-2 border-gray-300 bg-white">
    <button
      type="button"
      aria-label="Decrease quantity"
      className={buttonStyle}
      disabled={quantity <= minValue}
      onClick={() => setQuantity(quantity - 1)}
    >
      -
    </button>
    <span className="w-6 text-center text-lg">{quantity}</span>
    <button
      type="button"
      aria-label="Increase quantity"
      className={buttonStyle}
      disabled={quantity >= maxValue}
      onClick={() => setQuantity(quantity + 1)}
    >
      +
    </button>
  </div>
);

export default ProductCartValue;
