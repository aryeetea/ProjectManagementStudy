import { useState, useEffect } from "react";
import { RouterProvider } from "react-router";
import { router } from "./routes";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { PlayerProvider, usePlayer } from "./context/PlayerContext";

function AppInner() {
  const { playerName } = usePlayer();
  const [ready, setReady] = useState(!!playerName);

  useEffect(() => {
    if (playerName) setReady(true);
  }, [playerName]);

  return (
    <>
      {!ready && <WelcomeScreen onEnter={() => setReady(true)} />}
      <RouterProvider router={router} />
    </>
  );
}

export default function App() {
  return (
    <PlayerProvider>
      <AppInner />
    </PlayerProvider>
  );
}
