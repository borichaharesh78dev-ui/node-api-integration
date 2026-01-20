import { fetchPosts } from "../services/post.service.js";

export const getPosts = async (req, res) => {
    try{

        const posts = await fetchPosts();

        res.status(200).json({
            success: true,
            count: posts.length,
            data: posts
        });

    }catch(error){
        res.status(500).json({
            success:false,
            message: error.message
        });
    }
}