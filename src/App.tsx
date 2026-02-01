import Button from "./components/Button"
import Greeting from "./components/Greeting"
import UserCard from "./components/UserCard"
import Card from "./components/Card"
import Heading from "./components/Heading"
import Alert from "./components/Alert"
import Counter from "./components/Counter"
import Container from "./components/Container"
import TodoList from "./components/TodoList"
import Avatar from "./components/Avatar"
import Badge from "./components/Badge"
import ProductCard from "./components/ProductCard"
import LinkButton from "./components/LinkButton"
import UserList from "./components/UserList"
import AlertComp from "./components/AlertComp"
import Accordion from "./components/Accordion"
import ThemeToggle from "./components/ThemeToggle"
import { useState } from "react"


function App() {

  const [isNight, setIsNight] = useState<boolean>(false);

  const handleClick = () => {
    alert('Кнопка нажата!')
  }

  const handleClickAvatar = () => {
    alert("Клик по аватару");
  };

  const handleClose = () => {
    alert("Уведомление закрыто!")
  }

  const product = {
  title: "Наушники",
  price: 5000,
  description: "Беспроводные наушники с шумоподавлением"
};

const users = [
  { id: 1, name: "Лилия", email: "lily@example.com" },
  { id: 2, name: "Алекс", email: "alex@example.com" },
  { id: 3, name: "Мария", email: "maria@example.com" }
];

  return (
    <div style={{ background: isNight ? '#222' : '#fff', color: isNight ? '#fff' : '#222', minHeight: '100vh', width: '100%'}}>
      <ThemeToggle isNight={isNight} onToggle={() => setIsNight(!isNight)} />

    
    <Greeting name="Квин"/>
    <UserCard name="Liliya" age={25} isOnline={false} />
    <UserCard name="Kristofer" age={45} isOnline={true} />

    <Button text="Основная" onClick={handleClick} />
    <Button text="Вторичная" onClick={handleClick} variant="secondary" />
    <Button text="Опаяная" onClick={handleClick} variant="danger" />
    <Button text="Отключена" onClick={handleClick} disabled={true} />

    <div>
      <Card title='Мой первый карточка'>
        <p>Это компонент внутри карточки</p>
        <p>Можно добавлять что угодно!</p>
        </Card>

      <Card title="Карточка с кнопкой">
        <p>Нажми на кнопку: </p>
        <button onClick={handleClick}>Клик!</button>
      </Card>
    </div>

    <div>
      <Heading text="Заголовок 1-го уровня" level={1}></Heading> 
      <Heading text="Заголовок 2-го уровня" level={2}></Heading>       
    </div>

    <div>
      <Alert message="Все отлично!" type="success" />
      <Alert message="Что-то не так" type="error" />
      <Alert message="Просто информация"/>
      <Alert message="Без иконки" type="info" showIcon={false}/>
    </div>

    <div>
      <Counter initialCount={1} onCountChange={(newCount) => console.log('Счетчик:', newCount)}/>
    </div>

    <Container maxWidth="600px">
      <h1>Заголовок контейнера</h1>
      <p>Какой то текст</p>
      <button>Кнопка</button>
    </Container>

    <TodoList todos={['Выучить React', 'Потренировать TypeScript', 'Сделать задание']} />

    <Avatar src='/src/assets/react.svg' alt="Liliya" size={60} isOnline={true} />
    <Avatar src='/src/assets/react.svg' alt="Liliya" size={40} onClick={handleClickAvatar}/>

    <Badge text="Новое" color="blue" />
    <Badge text="Горячее" color="red" />
    <Badge text="Бесплатно" color="green" />
    <Badge text="Обычное" />

    <ProductCard 
    product={product}
    onAddToCart={() => console.log('Добавлено в корзину:', product.title)} />

    <LinkButton  href="https://ru.wikipedia.org/wiki/React" openInNewTab={true}><b>Открыть</b></LinkButton> 
    <LinkButton  href="/README.md" variant="secondary" fullWidth={true}> <h2>Подробнее</h2> 🚀</LinkButton>

    <UserList users={users} />

    <AlertComp title="Мое сообщение" type="success" onClose={handleClose}> 
      Ваш заказ успешно <b>оплачен</b>.
    </AlertComp>
    <AlertComp type="error"
    title="Упс..."
    >
      Произошла системная ошибка, попробуйте позже.
    </AlertComp>
    <AlertComp type="warning" title="Внимание" onClose={() => console.log('Close warning')}>
      Ваша подписка скоро закончится.
    </AlertComp>

    <Accordion title="Нажми, чтобы узнать секрет">
      <p>Привет! Теперь ты умеешь работать с состоянием</p>
      <Badge text="Новинка" color="blue" />
    </Accordion>
    
    </div>

  )
}

export default App
