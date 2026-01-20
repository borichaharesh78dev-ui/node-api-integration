import axios from "axios";

export const fetchPosts = async() => {
    try{

        const response = await axios.get("https://jsonplaceholder.typicode.com/posts",{timeout:5000});
        
        return response.data;

    }catch(error){
        console.log("Error calling third party api.", error.message);

        throw new Error("failed to fetch posts from external API");
    }
};