import React, { useEffect, useState } from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonImg, IonSpinner } from '@ionic/react';
import { getFavorites } from '../utils/storage';
import { useHistory } from 'react-router-dom';

const Favorites: React.FC = () => {
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useHistory();

  useEffect(() => {
    const fetchFavorites = async () => {
      setLoading(true);
      const favs = await getFavorites();
      setFavorites(favs);
      setLoading(false);
    };
    fetchFavorites();
  }, []);

  if (loading) return <IonPage><IonContent className="ion-padding"><IonSpinner /></IonContent></IonPage>;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar style={{ '--background': 'linear-gradient(135deg, #1e1e1e, #2d2d2d)', '--color': 'white', borderBottom: '1px solid #333' }}>
          <IonTitle style={{ fontWeight: '600', fontSize: '18px', color: '#ffffff' }}>
            ⭐ Mis Favoritos
          </IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonList style={{ '--ion-item-background': 'transparent' }}>
          {favorites.length === 0 && (
            <div className="empty-state">
              <div className="empty-state-icon">📚</div>
              <h3 className="empty-state-title">
                No tienes favoritos aún
              </h3>
              <p className="empty-state-text">
                Busca libros y añádelos a favoritos para verlos aquí
              </p>
            </div>
          )}
          
          {favorites.map((book: any) => (
            <IonItem 
              key={book.id} 
              button 
              onClick={() => navigate.push(`/detalle/${book.id}`)}
              className="book-card"
            >
              <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                <IonImg 
                  src={book.volumeInfo.imageLinks?.thumbnail || '/api/placeholder/60/90'} 
                  style={{ 
                    width: '60px', 
                    height: '90px', 
                    marginRight: '16px',
                    borderRadius: '6px',
                    objectFit: 'cover'
                  }} 
                />
                <IonLabel style={{ flex: 1 }}>
                  <h2 style={{ 
                    fontWeight: '600', 
                    fontSize: '16px', 
                    color: '#1a1a1a',
                    marginBottom: '4px',
                    lineHeight: '1.3'
                  }}>
                    {book.volumeInfo.title}
                  </h2>
                  <p style={{ 
                    color: '#666', 
                    fontSize: '14px',
                    marginBottom: '8px'
                  }}>
                    {book.volumeInfo.authors?.join(', ') || 'Autor desconocido'}
                  </p>
                  {book.volumeInfo.publishedDate && (
                    <p style={{ 
                      color: '#999', 
                      fontSize: '12px',
                      margin: 0
                    }}>
                      Publicado: {book.volumeInfo.publishedDate}
                    </p>
                  )}
                </IonLabel>
                <div style={{ 
                  background: '#10dc60',
                  borderRadius: '50%',
                  width: '24px',
                  height: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginLeft: '12px'
                }}>
                  <span style={{ color: 'white', fontSize: '12px' }}>⭐</span>
                </div>
              </div>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Favorites;
