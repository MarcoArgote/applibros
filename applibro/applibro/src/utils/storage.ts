import { Storage } from '@ionic/storage';

const storage = new Storage();
storage.create();

const FAVORITES_KEY = 'favorites';

export async function getFavorites() {
  return (await storage.get(FAVORITES_KEY)) || [];
}

export async function saveFavorite(book: any) {
  const favs = await getFavorites();
  if (!favs.find((b: any) => b.id === book.id)) {
    favs.push(book);
    await storage.set(FAVORITES_KEY, favs);
  }
}

export async function removeFavorite(id: string) {
  let favs = await getFavorites();
  favs = favs.filter((b: any) => b.id !== id);
  await storage.set(FAVORITES_KEY, favs);
}
