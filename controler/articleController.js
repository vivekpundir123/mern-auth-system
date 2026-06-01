const Article = require("../models/Article");

//article crate 
const articleData = async (req, res) => {
  try {
    const { title, content, tags } = req.body;
     console.log(req.body);


    const article = new Article({
   title,
   content,
   author: req.user.id,
   tags,
});

    await article.save();

    return res.status(201).json({
      message: "Article created successfully",
      article,
    });

  } catch (error) {
    return res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

//get all article
const getAllarticle = async(req , res)=>{
    try {
        const articles =  await Article.find().populate("author" , "name email")
       return res.json({
        message:"all  articles fateched",
        totalarticles : articles.length,
        articles
       })
        
    } catch (error) {
        console.log(error)
        res.send(error)
    }
}


//get single Article
const getSingleaticle = async(req , res)=>{
 try {
    const id = req.params.id
    const article = await  Article.findById(id).populate("author","name email")
    if(!article){
        return res.status(401).json({
            message:"article not found"
        })
    }
    return  res.status(200).json({
        message: "single article fetched",
        article
    })
    
 } catch (error) {
    return  res.status(500).json({
        message: "server error",
        error: error.message
    })
 }
}

// Update Article API
const updateArticle = async (req, res) => {
   try {

      const id = req.params.id;

      const article = await Article.findById(id);

      if (!article) {
         return res.status(404).json({
            message: "Article not found"
         });
      }

      const author = article.author.toString();

      console.log("Article Author:", author);
      console.log("Logged In User:", req.user.id);

      if (author !== req.user.id) {
         return res.status(403).json({
            message: "Unauthorized User"
         });
      }

      const updatedArticle = await Article.findByIdAndUpdate(
         id,
         req.body,
         { new: true }
      );

      return res.status(200).json({
         message: "Article updated successfully",
         updatedArticle
      });

   } catch (error) {

      return res.status(500).json({
         message: "Server Error",
         error: error.message
      });
   }
};

//Delete Article Api
const deleteArticle = async (req, res) => {
  try {

    const id = req.params.id;

    const article = await Article.findById(id);

    if (!article) {
      return res.status(404).json({
        message: "Article not found",
      });
    }

    const author = article.author.toString();

    console.log("Article Author:", author);
    console.log("Logged In User:", req.user.id);
    console.log("Full req.user:", req.user);

    if (author !== req.user.id) {
      return res.status(403).json({
        message: "You are not authorized to delete this article",
      });
    }

    await Article.findByIdAndDelete(id);

    return res.status(200).json({
      message: "Article deleted successfully",
    });

  } catch (error) {

    return res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

module.exports = {articleData,
                getAllarticle,
                getSingleaticle,
                updateArticle,
                deleteArticle
};