import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { likePost, dislikePost } from '../redux/postsSlice';
import Post from './Post';

const PostList = () => {
  const posts = useSelector((state) => state.posts.posts);
  const dispatch = useDispatch();

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      <h2 style={{ textAlign: 'center', marginBottom: 20 }}>Posts</h2>
      {posts.map((post) => (
        <Post
          key={post.id}
          post={post}
          onLike={(id) => dispatch(likePost(id))}
          onDislike={(id) => dispatch(dislikePost(id))}
        />
      ))}
    </div>
  );
};

export default PostList;
