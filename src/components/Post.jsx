import React from 'react';

const Post = ({ post, onLike, onDislike }) => {
  return (
    <div style={{ border: '1px solid #ddd', padding: 15, marginBottom: 12, borderRadius: 6 }}>
      <p>{post.content}</p>
      <div>
        <button onClick={() => onLike(post.id)} style={{ marginRight: 10 }}>
          👍 Like ({post.likes})
        </button>
        <button onClick={() => onDislike(post.id)}>
          👎 Dislike ({post.dislikes})
        </button>
      </div>
    </div>
  );
};

export default Post;
