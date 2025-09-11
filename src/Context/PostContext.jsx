import React, { createContext, useState, useEffect } from 'react';

export const PostContext = createContext();

export const PostProvider = ({ children }) => {
  const [allPosts, setAllPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const cardsPerPage = 6;

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      fetch('https://jsonplaceholder.typicode.com/posts')
        .then(res => res.json())
        .then(data => {
          setAllPosts(data);
          setLoading(false);
        })
        .catch(error => {
          console.error('Error fetching data:', error);
          setLoading(false);
        });
    }, 5000); // Simulate 5 seconds loading
  }, []);

  const totalPages = Math.ceil(allPosts.length / cardsPerPage);

  const getCurrentPosts = () => {
    const start = (currentPage - 1) * cardsPerPage;
    return allPosts.slice(start, start + cardsPerPage);
  };

  const currentPosts = getCurrentPosts();

  const goToPage = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const removePost = (postId) => {
    const newPosts = allPosts.filter(post => post.id !== postId);
    setAllPosts(newPosts);

    // Adjust page if needed
    const newTotalPages = Math.ceil(newPosts.length / cardsPerPage);
    if (currentPage > newTotalPages) {
      setCurrentPage(newTotalPages);
    }
  };

  return (
    <PostContext.Provider value={{
      currentPosts,
      currentPage,
      totalPages,
      goToPage,
      removePost,
      loading
    }}>
      {children}
    </PostContext.Provider>
  );
};