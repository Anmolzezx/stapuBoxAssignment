import { PlayerData } from '../helpers/types';
import apiClient from './apiClient';

export const getSportsList = () => {
  return apiClient.get<string[]>('/sports/');
};

export const savePlayerData = (playerData: PlayerData) => {
  return apiClient.post('/trial/player', {
    player_data: playerData,
  });
};
export const getPlayerData = () => {
  return apiClient.get<PlayerData>('/trial/player');
};
