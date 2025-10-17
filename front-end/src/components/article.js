import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Articles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fonction pour récupérer les articles
    const fetchArticles = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/article/get');
        if (!response.ok) {
          throw new Error('Erreur lors du chargement des articles');
        }
        const data = await response.json();
        setArticles(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  return (
    <div>
      <h1>Liste des articles</h1>
      <Link to="/add-article">
        <button style={{ marginBottom: '20px', padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Ajouter un article
        </button>
      </Link>

      {loading ? (
        <p>Chargement des articles...</p>
      ) : (
        <ul>
          {articles.map((article) => (
            <li key={article._id} style={{ marginBottom: '10px', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}>
              <Link to={`/article/${article._id}`} style={{ textDecoration: 'none', color: '#007bff' }}>
                {article.name}
              </Link>
              <p>Prix: {article.price}€</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Articles;