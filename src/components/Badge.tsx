import type React from "react";

type Color = 'blue' | 'green' | 'red' | 'gray';

type BadgeProps = {
  text: string;
  color?: Color;
  rounded?: boolean;
}

const Badge = ({ text, color='green', rounded=true}: BadgeProps) => {
  const styles: Record<Color, React.CSSProperties> = {
    blue:{color: 'blue'},
    green: {color: 'green'},
    red: {color: 'red'},
    gray: {color: 'gray'}
  }

  // Создаем итоговый объект стилей
  const combinesStyle: React.CSSProperties = {
    ...styles[color],
    borderRadius: rounded ? '10px' : '0px',
    border: '1px solid currentColor',
    width: '150px',
    textAlign: 'center'
  }
  return (
    <div style={combinesStyle}>
      <p>{text}</p>
    </div>
  )
}

export default Badge;