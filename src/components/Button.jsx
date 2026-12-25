const Button = ({ text, disabled }) => {
  return (
    <button className="primary-btn" disabled={disabled}>
      {text}
    </button>
    // console.log("Button rendered")
  );
};

export default Button;
