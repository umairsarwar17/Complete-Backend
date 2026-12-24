
function PostCard({ post }) {
    return (
        <div className="post-card">
            <img src={post.image} alt={post.title} />

            <div className="post-content">
                <h2>{post.title}</h2>

                <p>{post.description}</p>

                <p className="post-category">
                    {post.category}
                </p>

                <p>
                    <strong>Tags:</strong> {post.tags.join(', ')}
                </p>
            </div>
        </div>
    );
}

export default PostCard;
