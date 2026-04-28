import { useEffect } from 'react';
import { io } from 'socket.io-client';
import { useQueryClient } from '@tanstack/react-query';

export const useWebSockets = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (!token) return;

    const socket = io('http://localhost:8000/stats', {
      auth: { token },
      transports: ['websocket'],
    });

    socket.on('connect', () => {
      console.log('Connected to realtime stats websocket');
    });

    socket.on('click.processed', () => {
      // Instantly refresh dashboard metrics
      queryClient.invalidateQueries({ queryKey: ['queues', 'health'] });
      queryClient.invalidateQueries({ queryKey: ['campaigns'] });
    });
    
    socket.on('email.processed', () => {
      // Instantly refresh dashboard metrics
      queryClient.invalidateQueries({ queryKey: ['queues', 'health'] });
      queryClient.invalidateQueries({ queryKey: ['campaigns'] });
    });

    return () => {
      socket.disconnect();
    };
  }, [queryClient]);
};
