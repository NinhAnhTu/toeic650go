import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Today from './pages/Today.jsx';
import Roadmap from './pages/Roadmap.jsx';
import Day from './pages/Day.jsx';
import Practice from './pages/Practice.jsx';
import Tests from './pages/Tests.jsx';
import Mistakes from './pages/Mistakes.jsx';
import Vocab from './pages/Vocab.jsx';
import EtsSheet from './pages/EtsSheet.jsx';
import Resources from './pages/Resources.jsx';
import Settings from './pages/Settings.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Today />} />
        <Route path="lo-trinh" element={<Roadmap />} />
        <Route path="ngay/:n" element={<Day />} />
        <Route path="lam-bai/:setId" element={<Practice />} />
        <Route path="thi-thu" element={<Tests />} />
        <Route path="so-loi" element={<Mistakes />} />
        <Route path="tu-vung" element={<Vocab />} />
        <Route path="phieu-ets" element={<EtsSheet />} />
        <Route path="phieu-ets/:id" element={<EtsSheet />} />
        <Route path="tai-lieu" element={<Resources />} />
        <Route path="cai-dat" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
