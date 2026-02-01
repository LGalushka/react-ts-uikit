type CardProps = {
  title: string;
  children: React.ReactNode;
};

const Card = ( { title, children}: CardProps) => {
  return (
    <div style={{ border: '2px solid #333', borderRadius: '8px', padding: '16px'}}>
      <h2>{title}</h2>
      <div>{children}</div>
    </div>
  )
}

export default Card;