const Button = ({
  label,
  onClick,
  className = "",
  type = "button",
  disabled = false,
  children,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`w-full p-3 text-white font-semibold rounded-md ${className}`}
    >
      {label ?? children}
    </button>
  );
};

export default Button;
