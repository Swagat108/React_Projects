import React ,{useId} from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectedCurrency = "usd",
  amountDisabled = false,
  currencyDisabled = false,
  className = "",
}) {

  const id = useId();  // --> Another hook in react used to generate the random id , better practice nowdays in MAANG companies.
  return (
    <div className={`bg-white p-3 rounded-lg text-sm flex ${className}`}>
      <div className="w-1-2">
        <label htmlFor={id} className="text-black/40 mb-2 inline-block">{label}</label>
        <input
          id={id}
          type="number"
          className="outline-none w-full bg-transparent py-1.5"
          value={amount}
          disabled={amountDisabled}
          onChange={(e) => onAmountChange && onAmountChange(e.target.value)}
        />
      </div>
      <div className="w-1/2 flex flex-wrap justify-end text-right">
        <p className="text-black/40 mb-2 w-full">Currency Type</p>
        <select
          className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none"
          value={selectedCurrency}
          disabled={currencyDisabled}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}

          {/* Why value matters
      1. Backend / Logic uses value, not text
      <option value="INR">Indian Rupee</option>
      User sees → "Indian Rupee"
      Code/backend gets → "INR"

      This separation is very important */}

          {/* . Required in React controlled components
      <select value={currency}>
      React matches using value, not inner text */}

          {/* value = actual data (ID)
      key = React’s tracking ID    */}

        </select>
      </div>
    </div>
  );
}
export default InputBox;
