type ContainerProps  = {
  children: React.ReactNode;
  maxWidth?: string;
}

const Container = ({ children, maxWidth= '100%'}: ContainerProps) => {
  return (
    <div 
    style={{ 
      maxWidth: maxWidth,
      margin: '10px auto',
      padding: ' 0 16px'
      }}>
    {children}</div>
  )
  
}

export default Container;