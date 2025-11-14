function App() {
  return (
    <div>
      /* This one shouldn't exists */
      <div className="opacity-35">Tailwind Default Opacity</div>
      /* Only this one should exists */
      <div className="opacity-custom">Custom Opacity</div>
    </div>
  );
}

export default App;
