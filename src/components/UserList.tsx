type User = {
  id: number;
  name: string;
  email: string;
}

type UserListProps = {
  users: User[];
}

const UserList = ({ users }: UserListProps) => {
  if(users.length === 0){
    return <p>Нет пользователей</p>
  }
  return (
    <>
      {users.map((item)=> 
      <div 
      style={{ 
        border: '1px solid #ccc', 
        padding: '16px', 
        borderRadius: '10px',
        width: '250px',
        margin: '8px'
        }}
      key={item.id}>
        <h3>Имя: {item.name}</h3>
        <p>Email: {item.email}</p>
        </div>
      )}
 </>
  )  
}

export default UserList;