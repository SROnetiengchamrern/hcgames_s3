import { Navigate, Route, Routes } from 'react-router-dom';
import { Shell } from './Shell';
import { Deposit, Withdraw } from './pages/Wallet';
import { Account } from './pages/Account';
import { Play } from './pages/Play';
import { Info, Promo } from './pages/Info';
import { useDesign } from './designs/DesignContext';
import { indexFor, lobbyFor } from './designs/load';

function IndexPage() {
  const { design } = useDesign();
  const Index = indexFor(design.id);
  return <Index />;
}

function LobbyPage({ kind }) {
  const { design } = useDesign();
  const Lobby = lobbyFor(kind, design.id);
  return <Lobby />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<IndexPage />} />
        <Route path="casino" element={<LobbyPage kind="casino" />} />
        <Route path="slots" element={<LobbyPage kind="slots" />} />
        <Route path="sports" element={<LobbyPage kind="sports" />} />
        <Route path="crash" element={<LobbyPage kind="crash" />} />
        <Route path="fishing" element={<LobbyPage kind="fishing" />} />
        <Route path="lottery" element={<LobbyPage kind="lottery" />} />
        <Route path="number" element={<LobbyPage kind="number" />} />
        <Route path="arcade" element={<LobbyPage kind="arcade" />} />
        <Route path="poker" element={<LobbyPage kind="poker" />} />
        <Route path="cockfight" element={<LobbyPage kind="cockfight" />} />
        <Route path="free-event" element={<LobbyPage kind="free" />} />
        <Route path="promo" element={<Promo />} />
        <Route path="affiliate" element={<Info topic="affiliate" />} />
        <Route path="download" element={<Info topic="download" />} />
        <Route path="contact" element={<Info topic="contact" />} />
        <Route path="info/:topic" element={<Info />} />
        <Route path="deposit" element={<Deposit />} />
        <Route path="withdraw" element={<Withdraw />} />
        <Route path="account" element={<Navigate to="/account/basic" replace />} />
        <Route path="account/:section" element={<Account />} />
        <Route path="play/:id" element={<Play />} />
        <Route path="*" element={<Info topic="missing" />} />
      </Route>
    </Routes>
  );
}
