export type NewsArticle = {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  image: {
    id: string;
  };
};

export type Track = {
  number: number;
  title: string;
  duration: string;
};

export type Album = {
  id: string;
  title: string;
  releaseYear: number;
  image: {
    id: string;
  };
  tracks: Track[];
};

export type TourDate = {
  id: string;
  date: string;
  city: string;
  country: string;
  venue: string;
};

export type BandMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: {
    id: string;
  };
};
