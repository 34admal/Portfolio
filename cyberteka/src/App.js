import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Routes>
      <Route path="/" element={<div>Главная — Выбор клуба</div>} />
      <Route path="/profsoyuznaya" element={<div>Клуб на Профсоюзной</div>} />
      <Route path="/baumanskaya" element={<div>Клуб на Бауманской</div>} />
      <Route path="*" element={<div>404 — Страница не найдена</div>} />
    </Routes>
  );
}

export default App;
