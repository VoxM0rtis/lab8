import React, { useState } from 'react';
import Header from './labs/lab7/Header';
import Footer from './labs/lab3/Footer';
import Content from './labs/lab2/Content';
import MenuDrawer from './labs/lab7/MenuDrawer';
import BottomActions from './labs/lab7/BottomActions';

function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    // Общий макет страницы: шапка, область с меню и контентом, футер
    <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', paddingBottom: 72 }}>
      <Header onMenuClick={() => setDrawerOpen(true)} />
      <MenuDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
        {/* Передаем выбранную лабораторную в контент для отображения */}
        <Content />
      </div>
      <Footer />
      <BottomActions />
    </div>
  );
}

export default App;