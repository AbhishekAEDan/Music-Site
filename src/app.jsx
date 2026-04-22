function App() {
  return (
    <>
      <window.Nav />
      <main>
        <window.Hero />
        <window.Listen />
        <window.About />
        <window.Contact />
      </main>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
