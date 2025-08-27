import React, { useEffect, useState } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonSpinner, IonToast } from '@ionic/react';
import axios from 'axios';
import { saveFavorite } from '../utils/storage';

const BookDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [book, setBook] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showToast, setShowToast] = useState(false);
  const navigate = useHistory();

  useEffect(() => {
    const fetchBook = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`https://www.googleapis.com/books/v1/volumes/${id}`);
        setBook(res.data);
      } catch (err) {
        setError('Error al cargar el libro.');
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  const handleAddFavorite = async () => {
    await saveFavorite(book);
    setShowToast(true);
  };

  if (loading) return <IonPage><IonContent className="ion-padding"><IonSpinner /></IonContent></IonPage>;
  if (error) return <IonPage><IonContent className="ion-padding">{error}</IonContent></IonPage>;
  if (!book) return null;

  const info = book.volumeInfo;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar style={{ '--background': 'linear-gradient(135deg, #1e1e1e, #2d2d2d)', '--color': 'white', borderBottom: '1px solid #333' }}>
          <IonTitle style={{ fontWeight: '600', fontSize: '16px', color: '#ffffff' }}>
            📖 {info.title}
          </IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <img 
            src={info.imageLinks?.thumbnail || info.imageLinks?.smallThumbnail || '/api/placeholder/200/300'} 
            alt={info.title} 
            style={{ 
              maxWidth: '200px', 
              maxHeight: '300px',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              objectFit: 'cover'
            }} 
          />
        </div>
        
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ 
            fontSize: '24px', 
            fontWeight: '700', 
            color: '#ffffff',
            marginBottom: '8px',
            lineHeight: '1.3'
          }}>
            {info.title}
          </h1>
          
          {info.subtitle && (
            <h2 style={{ 
              fontSize: '18px', 
              fontWeight: '400', 
              color: '#ccc',
              marginBottom: '12px'
            }}>
              {info.subtitle}
            </h2>
          )}
          
          <p style={{ 
            fontSize: '16px', 
            color: '#4f46e5',
            fontWeight: '500',
            marginBottom: '16px'
          }}>
            {info.authors?.join(', ') || 'Autor desconocido'}
          </p>
        </div>

        {info.description && (
          <div style={{ 
            background: '#1e1e1e',
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '20px',
            border: '1px solid #333'
          }}>
            <h3 style={{ 
              fontSize: '18px', 
              fontWeight: '600', 
              marginBottom: '12px',
              color: '#ffffff'
            }}>
              Descripción
            </h3>
            <p style={{ 
              lineHeight: '1.6', 
              color: '#ccc',
              fontSize: '14px'
            }}>
              {info.description.length > 300 
                ? `${info.description.substring(0, 300)}...` 
                : info.description}
            </p>
          </div>
        )}

        <div style={{ 
          background: '#1e1e1e',
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '24px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
          border: '1px solid #333'
        }} className="info-container">
          <h3 style={{ 
            fontSize: '16px', 
            fontWeight: '600', 
            marginBottom: '12px',
            color: '#ffffff'
          }}>
            Información del libro
          </h3>
          
          {info.publishedDate && (
            <div style={{ marginBottom: '8px' }}>
              <strong style={{ color: '#888' }}>Fecha de publicación:</strong>
              <span style={{ marginLeft: '8px', color: '#ccc' }}>{info.publishedDate}</span>
            </div>
          )}
          
          {info.publisher && (
            <div style={{ marginBottom: '8px' }}>
              <strong style={{ color: '#888' }}>Editorial:</strong>
              <span style={{ marginLeft: '8px', color: '#ccc' }}>{info.publisher}</span>
            </div>
          )}
          
          {info.pageCount && (
            <div style={{ marginBottom: '8px' }}>
              <strong style={{ color: '#888' }}>Páginas:</strong>
              <span style={{ marginLeft: '8px', color: '#ccc' }}>{info.pageCount}</span>
            </div>
          )}
          
          {info.categories && (
            <div>
              <strong style={{ color: '#888' }}>Categorías:</strong>
              <span style={{ marginLeft: '8px', color: '#ccc' }}>{info.categories.join(', ')}</span>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <IonButton 
            expand="block" 
            onClick={handleAddFavorite}
            className="secondary-button"
            style={{ flex: 1 }}
          >
            ⭐ Añadir a Favoritos
          </IonButton>
          
          <IonButton 
            fill="outline" 
            onClick={() => navigate.goBack()}
            style={{
              '--border-radius': '12px',
              '--border-color': '#3880ff',
              '--color': '#3880ff',
              fontWeight: '600',
              minWidth: '100px'
            }}
          >
            ← Volver
          </IonButton>
        </div>
        <IonToast isOpen={showToast} message="Libro añadido a favoritos" duration={1500} onDidDismiss={() => setShowToast(false)} />
      </IonContent>
    </IonPage>
  );
};

export default BookDetail;
