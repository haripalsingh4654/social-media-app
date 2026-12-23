const express = require("express")
const multer = require("multer")
const uploadFile = require("./services/storage.service")
const postModel = require("./models/post.model") 
const cors = require("cors")

const app = express()

app.use(express.json())
app.use(cors({
    origin: [
        "http://localhost:5173",
        process.env.FRONTEND_URL
    ].filter(Boolean)
}));

const upload = multer({storage:multer.memoryStorage()})


app.post("/create-post", upload.single("image"), async (req, res) => {

    try {

        // ImageKit par image upload karna
        const result = await uploadFile(req.file.buffer)

        console.log(result)

        // Database mein post create karna
        const post = await postModel.create({
            image: result.url,
            caption: req.body.caption
        })

        // Successful response
        return res.status(201).json({
            message: "Post created successfully",
            post
        })

    } catch (error) {

        console.log(error)

        // Error response
        return res.status(500).json({
            message: "Something went wrong"
        })

    }

})



app.get("/posts", async (req, res) => {

    try {

        // Database se saare posts fetch karna
        const posts = await postModel.find()

        // Posts successfully mil gaye
        return res.status(200).json({
            message: "Posts fetched successfully",
            posts
        })

    } catch (error) {

        console.log(error)

        // Agar koi error aata hai
        return res.status(500).json({
            message: "Something went wrong"
        })

    }

})




app.delete("/delete-post/:id", async (req, res) => {

    try {

        // URL se post ki ID lena
        const id = req.params.id

        // Database mein post find karke delete karna
        const deletedPost = await postModel.findByIdAndDelete(id)

        // Agar post nahi mili
        if (!deletedPost) {
            return res.status(404).json({
                message: "Post not found"
            })
        }

        // Agar post delete ho gayi
        return res.status(200).json({
            message: "Post deleted successfully"
        })

    } catch (error) {

        console.log(error)

        return res.status(500).json({
            message: "Something went wrong"
        })

    }

})


module.exports = app
