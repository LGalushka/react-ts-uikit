type AvatarProps = {
  src: string;
  alt: string;
  size?: number;
  isOnline?:boolean;
  onClick?: () => void;
}

const Avatar = ({ src, alt, size= 50, isOnline=false, onClick }: AvatarProps) => {
  return (
    <div onClick={onClick} style={{ cursor: 'pointer'}}>
      <img  
      style={{ 
        border: '1px solid #ccc', 
        borderRadius: '10px'}}

      src={src} alt={alt} width={size}  />
      {isOnline && '🟢'}
 
    </div>
  )
}

export default Avatar;