function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
}) {
  const baseStyle =
    "px-6 py-3 rounded-xl font-semibold transition duration-300";

  const variants = {
    primary:
      "bg-orange-500 text-white hover:bg-orange-600",

    secondary:
      "border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white",

    dark:
      "bg-slate-900 text-white hover:bg-slate-800",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]}`}
    >
      {children}
    </button>
  );
}

export default Button;