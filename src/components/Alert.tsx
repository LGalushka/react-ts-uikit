import type React from "react";

type InfoType = 'success' | 'warning' | 'error' | 'info'

type AlertProps = {
  message: string;
  type?: InfoType;
  showIcon?: boolean;
}


const Alert = ({ message, type='info', showIcon=true}: AlertProps) => {
  const styles: Record<InfoType, React.CSSProperties> = {
    success: { backgroundColor: 'green', color: 'white', padding: '12px', borderRadius: '4px', marginBottom: '10px'},
    warning: { backgroundColor: 'orange', color: 'black', padding: '12px', borderRadius: '4px', marginBottom: '10px'},
    error: { backgroundColor: 'red', color: 'white', padding: '12px', borderRadius: '4px', marginBottom: '10px'},
    info: {backgroundColor: '#ccc', color: 'blue', padding: '12px', borderRadius: '4px', marginBottom: '10px'}
  }

  return (
    <div style={styles[type]}>
      {showIcon && type === 'success' && '✅'}
      {showIcon && type === 'warning' && '⚠️'}
      {showIcon && type === 'error' && '❌'}
      {showIcon && type === 'info' && 'ℹ️'}
      <p>{message}</p>

    
    </div>
  )
}

export default Alert;