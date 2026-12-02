import SocketManager from '@components/websocket/SocketManager';
import SocketState from '@components/websocket/SocketState';
import React, { createContext, useEffect } from 'react';
import { useSetRecoilState } from 'recoil';

const socketManager = new SocketManager();

export const SocketManagerContext = createContext<SocketManager>(socketManager);

type ProviderProps = {
  children: React.ReactNode;
};

export function SocketManagerProvider({children}: ProviderProps): JSX.Element
{
  const setSocketState = useSetRecoilState(SocketState);

  // Socket state only changes from socket events, which always fire after this effect has run.
  useEffect(() => {
    socketManager.setSocketState = setSocketState;
  }, [setSocketState]);

  return <SocketManagerContext.Provider value={socketManager}>{children}</SocketManagerContext.Provider>;
}
