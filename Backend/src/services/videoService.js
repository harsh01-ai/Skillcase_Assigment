const pool = require("../config/db");

const addVideo = async (title, description, category, file_path) => {

    const result = await pool.query(
        `INSERT INTO videos
        (title, description, category, file_path)
        VALUES($1,$2,$3,$4)
        RETURNING *`,
        [title, description, category, file_path]
    );

    return result.rows[0];
};

const fetchVideos = async () => {

    const result = await pool.query(
        `SELECT * FROM videos
         ORDER BY created_at DESC`
    );

    return result.rows;
};

const fetchVideo = async (id) => {

    const result = await pool.query(
        `SELECT * FROM videos WHERE id=$1`,
        [id]
    );

    return result.rows[0];
};
const likeVideoService = async (userId, videoId) => {

    const client = await pool.connect();

    try {

        await client.query("BEGIN");

        const alreadyLiked = await client.query(
            "SELECT * FROM likes WHERE user_id=$1 AND video_id=$2",
            [userId, videoId]
        );

        if (alreadyLiked.rows.length > 0) {
            throw new Error("Already liked");
        }

        await client.query(
            "INSERT INTO likes(user_id,video_id) VALUES($1,$2)",
            [userId, videoId]
        );

        await client.query(
            "UPDATE videos SET like_count = like_count + 1 WHERE id=$1",
            [videoId]
        );

        await client.query("COMMIT");

        return {
            message: "Video liked"
        };

    } catch (err) {

        await client.query("ROLLBACK");
        throw err;

    } finally {

        client.release();

    }

};
const commentService = async (userId, videoId, content) => {

    const result = await pool.query(
        `INSERT INTO comments(user_id,video_id,content)
         VALUES($1,$2,$3)
         RETURNING *`,
        [userId, videoId, content]
    );

    return result.rows[0];

};
const bookmarkService = async (userId, videoId) => {

    const alreadyBookmarked = await pool.query(
        "SELECT * FROM bookmarks WHERE user_id=$1 AND video_id=$2",
        [userId, videoId]
    );

    if (alreadyBookmarked.rows.length > 0) {
        throw new Error("Already bookmarked");
    }

    await pool.query(
        "INSERT INTO bookmarks(user_id,video_id) VALUES($1,$2)",
        [userId, videoId]
    );

    return {
        message: "Bookmarked"
    };

};
const getCommentsService = async (videoId) => {

    const result = await pool.query(
        `SELECT comments.*, users.name
         FROM comments
         JOIN users
         ON comments.user_id = users.id
         WHERE video_id=$1
         ORDER BY created_at DESC`,
        [videoId]
    );

    return result.rows;

};

module.exports = {
    addVideo,
    fetchVideos,
    fetchVideo,
    likeVideoService,
    commentService,
    bookmarkService,
    getCommentsService,
};