import React, { useContext } from "react";
import { PostContext } from "../Context/PostContext";
import Card from "./Card";
import Pagination from "./Pagination";

const CardList = () => {
  const { currentPosts, loading } = useContext(PostContext);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div>
      <div className="card-container">
        {currentPosts.map((post) => (
          <Card key={post.id} post={post} />
        ))}
      </div>
      <Pagination />
    </div>
  );
};

export default CardList;
