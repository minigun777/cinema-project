import { Typography, Descriptions, Spin, message } from 'antd';
import { useState, useEffect } from 'react';
import MovieCard from '../../components/MovieCard/MovieCard.jsx';
import './UserPage.css';

const { Title } = Typography;

function UserPage() {
  // Состояние для данных пользователя и списка фильмов
  const [userData, setUserData] = useState(null);
  const [savedFilms, setSavedFilms] = useState([]);
  const [loading, setLoading] = useState(true);

  // Имитация загрузки данных пользователя с бэкенда
  const fetchUserData = async () => {
    try {
      // Имитация задержки сети
      await new Promise(resolve => setTimeout(resolve, 600));

      // Моковые данные, которые пришли бы с бэкенда
      const mockUserData = {
        name: 'Ксения Цыгулева',
        email: 'example@mail.ru',
        role: 'критик',
        favorite_genres: 'драма, боевик, фантастика',
      };

      setUserData(mockUserData);
    } catch (error) {
      console.error('Ошибка загрузки данных пользователя:', error);
      message.error('Не удалось загрузить данные профиля');
    }
  };

  // Имитация загрузки сохраненных фильмов с бэкенда
  const fetchSavedFilms = async () => {
    try {
      // Моковые данные с картинками
      const mockFilms = [
        { 
          id: 1, 
          filmTitle: 'Дюна: Часть вторая', 
          year: 2024,
          imageUrl: 'https://m.media-amazon.com/images/M/MV5BN2QyZGU4MDctNjMzYy00MTFjLTg1MWYtZTMyM2NhODc1NDg1XkEyXkFqcGdeQXVyMTAzMDk0Mjgz._V1_FMjpg_UX1000_.jpg'
        },
        { 
          id: 2, 
          filmTitle: 'Оппенгеймер', 
          year: 2023,
          imageUrl: 'https://m.media-amazon.com/images/M/MV5BMDBmYTZjNjUtN2M1MS00MTQ2LTk2ODgtNzc2M2QyZGE5NTVjXkEyXkFqcGdeQXVyNzAwMjU2MTY@._V1_.jpg'
        },
        { 
          id: 3, 
          filmTitle: 'Барби', 
          year: 2023,
          imageUrl: 'https://m.media-amazon.com/images/M/MV5BNjU3N2QxNzYtMjk1NC00MTc4LTk1NTQtMmUxNTljM2I0NDA5XkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_FMjpg_UX1000_.jpg'
        },
        { 
          id: 4, 
          filmTitle: 'Вызов', 
          year: 2023,
          imageUrl: null // Нет картинки - будет серый фон
        },
        { 
          id: 5, 
          filmTitle: 'Гарри Поттер и Философский камень', 
          year: 2001,
          imageUrl: 'https://m.media-amazon.com/images/M/MV5BNjQ3NWNlNmQtMTE5ZS00MDdmLTlkZjUtZTBlM2UxMGFiMTU3XkEyXkFqcGdeQXVyNjUwNzk3NDc@._V1_.jpg'
        },
        { 
          id: 6, 
          filmTitle: 'Аватар', 
          year: 2009,
          imageUrl: '' // Пустая строка - тоже будет серый фон
        },
      ];

      setSavedFilms(mockFilms);
    } catch (error) {
      console.error('Ошибка загрузки сохраненных фильмов:', error);
      message.error('Не удалось загрузить список фильмов');
    }
  };

  // Загружаем все данные при монтировании компонента
  useEffect(() => {
    const loadAllData = async () => {
      setLoading(true);
      await Promise.all([fetchUserData(), fetchSavedFilms()]);
      setLoading(false);
    };

    loadAllData();
  }, []);

  // Форматируем данные для компонента Descriptions
  const borderedItems = userData
    ? [
        {
          key: 'name',
          label: 'Имя',
          children: userData.name,
        },
        {
          key: 'email',
          label: 'Почта',
          children: userData.email,
        },
        {
          key: 'role',
          label: 'Роль',
          children: userData.role,
        },
        {
          key: 'favorite_genres',
          label: 'Любимые жанры',
          children: userData.favorite_genres,
        },
      ]
    : [];

  if (loading) {
    return (
      <div style={{ padding: 40, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <Spin size="large" tip="Загрузка профиля..." />
      </div>
    );
  }

  return (
    <div style={{ padding: 40 }}>
      <Title level={2} style={{ fontWeight: 'bold' }}>
        Обо мне
      </Title>
      <Descriptions
        bordered
        items={borderedItems}
        column={1}
        style={{ maxWidth: '800px' }}
      />
      
      <Title level={2} style={{ fontWeight: 'bold', marginTop: 40 }}>
        Сохраненные фильмы
      </Title>
      
      {savedFilms.length > 0 ? (
        <div className='movie-card-container'>
          {savedFilms.map(film => (
            <MovieCard
              key={film.id} 
              filmTitle={film.filmTitle} 
              year={film.year}
              imageUrl={film.imageUrl}
            />
          ))}
        </div>
      ) : (
        <p>У вас пока нет сохраненных фильмов.</p>
      )}
    </div>
  );
}

export default UserPage;