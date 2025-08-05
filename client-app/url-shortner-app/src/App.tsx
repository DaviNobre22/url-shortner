import * as React from 'react';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Container from './components/Container/Container';


interface IAppProps {
}

const App: React.FunctionComponent<IAppProps> = () => {
  return (
    <div className="min-h-screen flex flex-col ">
      <meta name="viewport" content="width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=5.0" />
      <Header />
      <main className="flex-grow overflow-x-hidden">
        <Container />
      </main>
      <Footer />
    </div>
  );
};

export default App;
