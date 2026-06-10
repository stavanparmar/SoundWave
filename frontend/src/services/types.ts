// Mirrors the backend Jamendo shape for type-safe mapping
export interface JamendoTrack {
  id: string;
  name: string;
  duration: number;
  artist_id: string;
  artist_name: string;
  album_id: string;
  album_name: string;
  album_image: string;
  image: string;
  audio: string;
  audiodownload: string;
  shareurl: string;
  shorturl: string;
  license_ccurl: string;
}
