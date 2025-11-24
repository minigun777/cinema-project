import { Card } from 'antd';
import './MovieCard.css';

const { Meta } = Card;

function MovieCard({ filmTitle, year, imageUrl }) {
  return (
    <Card
      hoverable
      className="movie-card"
      cover={
        imageUrl ? (
          <img 
            alt={filmTitle} 
            src={imageUrl} 
            onError={(e) => {
              // Если картинка не загружается, скрываем img для серого фона
              e.target.style.display = 'none';
            }}
          />
        ) : (
          <div className="no-image-placeholder">
            <span>Нет изображения</span>
          </div>
        )
      }
    >
      <Meta
        title={filmTitle}
        description={`Год: ${year}`}
      />
    </Card>
  );
}

export default MovieCard;