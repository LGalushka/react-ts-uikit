type GreetingProos = {
  name: string;
};

const Greeting = ({ name }: GreetingProos) => {
  return <h1>Привет, {name} ! </h1>
}

export default Greeting;