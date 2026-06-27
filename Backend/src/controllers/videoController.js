const {
    addVideo,
    fetchVideos,
    fetchVideo,
    likeVideoService,
    commentService,
    bookmarkService,
    getCommentsService,
} = require("../services/videoService");

const createVideo = async (req, res) => {

    try {

        const {
            title,
            description,
            category,
            file_path,
        } = req.body;

        const video = await addVideo(
            title,
            description,
            category,
            file_path
        );

        res.status(201).json(video);

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }

};

const getAllVideos = async (req, res) => {

    try {

        const videos = await fetchVideos();

        res.json(videos);

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }

};

const getVideoById = async (req, res) => {

    try {

        const video = await fetchVideo(req.params.id);

        if (!video) {
            return res.status(404).json({
                message: "Video not found",
            });
        }

        res.json(video);

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }

};
const likeVideo = async (req, res) => {
    try {
        const result = await likeVideoService(req.user.id, req.params.id);
        res.json(result);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const addComment = async (req, res) => {
    try {
        const comment = await commentService(
            req.user.id,
            req.params.id,
            req.body.content
        );

        res.status(201).json(comment);

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const bookmarkVideo = async (req, res) => {
    try {
        const result = await bookmarkService(req.user.id, req.params.id);
        res.json(result);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const getComments = async (req, res) => {
    try {
        const comments = await getCommentsService(req.params.id);
        res.json(comments);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = {
    createVideo,
    getAllVideos,
    getVideoById,
    likeVideo,
    addComment,
    bookmarkVideo,
    getComments
};