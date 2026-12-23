
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react'
import axios from "axios"
import { useNavigate } from "react-router-dom"

const Feed = () => {

  const [posts, setPosts] = useState([])
  const navigate = useNavigate()

  // Fetch all posts
  const fetchPosts = () => {

    axios.get("http://localhost:3000/posts")
      .then((res) => {
        setPosts(res.data.posts)
      })
      .catch((err) => {
        console.log("Error fetching posts:", err)
      })

  }

  useEffect(() => {
    fetchPosts()
  }, [])

  // Delete post
  const handleDelete = async (id) => {

    try {

      await axios.delete(`http://localhost:3000/delete-post/${id}`)

      // Deleted post ko frontend se remove karna
      setPosts((prevPosts) =>
        prevPosts.filter((post) => post._id !== id)
      )

    } catch (error) {

      console.log("Error deleting post:", error)
      alert("Error deleting post")

    }

  }

  return (
    <section className='feed-section'>

      <div className="feed-header">

        <div>
          <span className="feed-eyebrow">THE CREATIVE SPACE</span>
          <h1>Discover <span>inspiration.</span></h1>
          <p>A collection of ideas, moments and creativity.</p>
        </div>

        <div className="feed-header-right">

          <div className="feed-count">
            <span>{posts.length.toString().padStart(2, '0')}</span>
            <small>POSTS</small>
          </div>

          <button
            className="create-post-btn"
            onClick={() => navigate("/create-post")}
          >
            <span>+</span> Create Post
          </button>

        </div>

      </div>

      <div className="feed-container">

        {posts.length > 0 ? (

          posts.map((post, index) => (

            <article
              key={post._id}
              className={`post-card card-${index % 6}`}
            >

              <div className="post-image-wrapper">

                <img
                  src={post.image}
                  alt={post.caption}
                  loading="lazy"
                />

                <span className="post-number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <button
                  className="delete-post-btn"
                  onClick={() => handleDelete(post._id)}
                >
                  <span>✕</span> Delete
                </button>

              </div>

              <div className="post-info">
                <p>{post.caption}</p>
                <span className="post-category">CREATIVE JOURNAL</span>
              </div>

            </article>

          ))

        ) : (

          <div className="empty-feed">
            <span>✳</span>
            <h2>Your creative space awaits.</h2>
            <p>Be the first to share something inspiring.</p>
          </div>

        )}

      </div>

    </section>
  )
}

export default Feed
