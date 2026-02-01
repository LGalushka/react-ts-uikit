import type React from "react";

type Message = 'success' | 'error' | 'warning'

export type AlertCompProps = {
  type: Message;
  title: string;
  children: React.ReactNode;
  onClose?: () => void;
}

const AlertComp = ({ type, title, children, onClose}: AlertCompProps) => {
  const colorStyle: Record<Message, React.CSSProperties> = {
    success: {color: "black", backgroundColor: 'green'},
    error: {color: 'white', backgroundColor: 'red'},
    warning: {color: 'black', backgroundColor: 'yellow'}
  }

  const combaned: React.CSSProperties = {
    ...colorStyle[type],
    border: '1px solid #ccc',
    padding: '5px 10px',
    textAlign: 'center',
    width: '150px'
  }

  return (
    <div style={combaned}>
      <h3>{title}</h3>
      <div>{children}</div>
      {onClose && (
        <button 
        onClick={onClose}
        style={{ marginTop: '10px', cursor: 'pointer' }}
        >
          Закрыть
          </button>)}
    </div>
  )

}

export default AlertComp;
