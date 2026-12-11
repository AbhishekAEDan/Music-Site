function App() {
  window.useScrollReveals();
  return (
    <>
      <window.Nav />
      <main>
        <window.Hero />
        <window.LyricBand />
        <window.Listen />
        <window.About />
        <window.Contact />
      </main>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
