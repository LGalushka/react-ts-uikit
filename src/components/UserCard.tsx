type UserCardProps = {
  name: string;
  age: number;
  isOnline: boolean;
};

const UserCard = ({ name, age, isOnline}: UserCardProps) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '16px', margin: '8px'}}>
      <h2>{name}</h2>
      <p>Возраст: {age}</p>
      <p>Статус: {isOnline ? '✅ Онлайн' : '❌ Офлайн'}</p>
    </div>
  )
}

export default UserCard;