import React, { useContext } from "react";
import { PostContext } from "../Context/PostContext";
import '../App.css'
import cross from '../assets/close.png'
const Card = ({ post }) => {
    const { removePost } = useContext(PostContext);

    return (
        <div className="card">

            <div style={{ padding: 15, height: 'auto' }}>
                <h3 style={{ height: 10 }}>{post.title}</h3>
                <img style={{}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPhxlyilKD7h0hUJ6Jqvg7GIGTh0Dl6hWdPw&s" />

                <p>{post.body}</p>
                <img src={cross} className="remove-btn" onClick={() => removePost(post.id)} />

            </div>
        </div>
    );
};

export default Card;

