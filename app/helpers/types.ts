export interface Address {
  line1: string;
  line2?: string;
  pincode: string;
}

export interface PlayerData {
  name: string;
  address: Address;
  playingStatus: string;
  sport: string;
  feedback?: string;
}
