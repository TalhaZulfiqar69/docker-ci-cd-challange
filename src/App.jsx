import './App.css';
import Counter from './counter/Counter';

const App = () => {
  return (
    <>
      <section id="center">
        <div className="hero"></div>{' '}
        <div>
          <h1>Get started</h1>
          <p>Welcome to your new React Counter Application</p>
        </div>
        <Counter />
      </section>
    </>
  );
};

export default App;
