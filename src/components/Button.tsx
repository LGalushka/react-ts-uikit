import type React from "react";

type ButtonProps = {
  text: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
};

const Button = ({
  text,
  onClick,
  variant = 'primary',
  disabled = false
}: ButtonProps) => {
  const styles: Record<string, React.CSSProperties> = {
    primary: { backgroundColor: 'blue', color: 'white'},
    secondary: { backgroundColor: 'gray', color: 'white'},
    danger: { backgroundColor: 'red', color: 'white'}
  };
  return (
    <button
    onClick={onClick}
    disabled={disabled}
    style={{
      ...styles[variant],
      padding: '10px 20px',
      border: 'none',
      borderRadius: '4px',
      cursor: disabled ? 'not-allowed' : 'pointer',
    }}
    > 
    {text}
    </button>
  )
}

export default Button;