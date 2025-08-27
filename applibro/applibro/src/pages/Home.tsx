import React, { useState } from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonButton, IonList, IonItem, IonLabel, IonImg, IonSpinner } from '@ionic/react';
import axios from 'axios';
import { useHistory } from 'react-router-dom';

const Home: React.FC = () => {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const history = useHistory();

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    setError('');
    try {
      const res = await axios.get(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`);
      setBooks(res.data.items || []);
    } catch (err) {
      setError('Error al buscar libros.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar style={{ '--background': 'linear-gradient(135deg, #1e1e1e, #2d2d2d)', '--color': 'white', borderBottom: '1px solid #333' }}>
          <IonTitle style={{ fontWeight: '600', fontSize: '18px', color: '#ffffff' }}>
             Encuentra el libro que buscas!
          </IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div style={{ marginBottom: '20px' }}>
          <IonInput 
            placeholder="Buscar libro por título, autor..." 
            value={query} 
            onIonChange={e => setQuery(e.detail.value!)}
            style={{ 
              '--background': '#1e1e1e',
              '--border-radius': '12px',
              '--padding-start': '16px',
              '--padding-end': '16px',
              '--color': '#ffffff !important',
              '--placeholder-color': '#888 !important',
              marginBottom: '12px',
              border: '1px solid #333'
            }}
          />
          <IonButton 
            expand="block" 
            onClick={handleSearch} 
            disabled={loading}
            className="primary-button"
          >
            {loading ? 'Buscando...' : 'Buscar Libros'}
          </IonButton>
        </div>
        
        {loading && (
          <div className="loading-container">
            <IonSpinner name="crescent" color="primary" />
            <p className="loading-text">Buscando libros...</p>
          </div>
        )}
        
        {error && (
          <div className="error-message">
            <strong>Error:</strong> {error}
          </div>
        )}
        
        <IonList style={{ '--ion-item-background': 'transparent' }}>
          {books.map(book => (
            <IonItem 
              key={book.id} 
              button 
              onClick={() => history.push(`/detalle/${book.id}`)}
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
                    color: '#ffffff',
                    marginBottom: '4px',
                    lineHeight: '1.3'
                  }}>
                    {book.volumeInfo.title}
                  </h2>
                  <p style={{ 
                    color: '#ccc', 
                    fontSize: '14px',
                    marginBottom: '8px'
                  }}>
                    {book.volumeInfo.authors?.join(', ') || 'Autor desconocido'}
                  </p>
                  {book.volumeInfo.publishedDate && (
                    <p style={{ 
                      color: '#888', 
                      fontSize: '12px',
                      margin: 0
                    }}>
                      Publicado: {book.volumeInfo.publishedDate}
                    </p>
                  )}
                </IonLabel>
              </div>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Home;
