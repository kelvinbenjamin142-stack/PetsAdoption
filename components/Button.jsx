


const Button = ({ className, label, ...props }) => {
  return (
    <button 
      className={`${className} py-2 px-4 rounded`}
      {...props} // This spreads onClick and any other props onto the HTML button
    >
      {label}
    </button>
  );
};

export default Button;
