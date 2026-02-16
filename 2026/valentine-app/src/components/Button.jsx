const Button = ({ children, variant, onMouseEnter, onClick }) => {
  const baseClasses = "min-w-[140px] px-10 py-3.5 rounded-full font-medium text-[17px] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-opacity-50";
  let specificClasses = "";

  if (variant === "yes") {
    // Gojo's Blue technique
    specificClasses = "bg-blue-600 text-white hover:bg-blue-700 active:scale-95 focus:ring-blue-400 shadow-lg shadow-blue-500/30";
  } else if (variant === "no") {
    // Gojo's Red technique
    specificClasses = "bg-red-500 text-white hover:bg-red-600 active:scale-95 focus:ring-red-400 shadow-lg shadow-red-500/30";
  }

  return (
    <button
      className={`${baseClasses} ${specificClasses}`}
      onMouseEnter={onMouseEnter}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
