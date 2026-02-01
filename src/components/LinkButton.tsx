import type React from "react";

type StyleVariant = 'primary' | 'secondary' | 'danger';

type LinkButtonProps = {
  children: React.ReactNode;
  href: string;
  openInNewTab?: boolean;
  variant?: StyleVariant;
  fullWidth?: boolean;
}

const LinkButton = ({ children, href, openInNewTab=false, variant='primary', fullWidth=false}: LinkButtonProps) => {
  const stylesVar: Record<StyleVariant, React.CSSProperties> = {
    primary: {color: 'white', backgroundColor: 'blue'},
    secondary: {color: 'gray', backgroundColor: 'transparent'},
    danger: {color: 'red', backgroundColor: 'black'}
  }
const combaned: React.CSSProperties = {
  ...stylesVar[variant],
  border: '1px solid #ccc',
  textDecoration: 'none',
  padding: '5px 10px',
  display: fullWidth ? 'block' : 'inline-block',
  width: fullWidth ? '100%' : 'auto',
  textAlign: 'center',
}
return (
    <a 
    href={href}
    style={combaned}
    target={openInNewTab ? '_blank' : undefined}
    rel={openInNewTab ? 'noopener noreferrer' : undefined}
    >
      {children}
    </a>  
);
};

export default LinkButton;