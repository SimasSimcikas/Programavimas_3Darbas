import React, { createContext, useContext, useState } from 'react';
import { SAMPLE_LISTINGS } from '../data/ListingData';

import Consoles1 from '../assets/Consoles.png';
import Consoles2 from '../assets/Consoles2.png';
import Consoles3 from '../assets/Consoles3.png';

export type Listing = {
  id: string;
  title: string;
  description: string;
  price: number;
  contact: string;
  category: string;
  images: any[];
  createdAt: number;
};

type ListingContextType = {
  listings: Listing[];
  addListing: (l: Omit<Listing, 'id' | 'createdAt' | 'images'>) => void;
  deleteListing: (id: string) => void;
  filter: string;
  setFilter: (f: string) => void;
};

const ListingContext = createContext<ListingContextType | undefined>(undefined);

export const ListingProvider = ({ children }: { children: React.ReactNode }) => {
  const defaultImages = [Consoles1, Consoles2, Consoles3];

  const [listings, setListings] = useState<Listing[]>(() =>
    SAMPLE_LISTINGS.map((item) => ({
      ...item,
      images: [defaultImages[Math.floor(Math.random() * defaultImages.length)]],
    }))
  );

  const [filter, setFilter] = useState('all');

  const addListing = (l: Omit<Listing, 'id' | 'createdAt' | 'images'>) => {
    const randomImage = defaultImages[Math.floor(Math.random() * defaultImages.length)];

    const newItem: Listing = {
      ...l,
      id: Math.random().toString(36).substring(2, 9),
      createdAt: Date.now(),
      images: [randomImage],
    };

    setListings((prev) => [newItem, ...prev]);
  };

  const deleteListing = (id: string) => {
    setListings((prev) => prev.filter((l) => l.id !== id));
  };

  return (
    <ListingContext.Provider
      value={{ listings, addListing, deleteListing, filter, setFilter }}
    >
      {children}
    </ListingContext.Provider>
  );
};

export const useListings = () => {
  const ctx = useContext(ListingContext);
  if (!ctx) throw new Error('Jau kazka primaliai');
  return ctx;
};
