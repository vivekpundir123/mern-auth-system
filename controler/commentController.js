const Comment = require("../models/commentModel");

const CreateComments = async (req, res) => {
  try {

    const comment = new Comment({
      article: req.params.id,
      user: req.user.id,
      text: req.body.text
    });

    await comment.save();

    return res.status(201).json({
      success: true,
      message: "Comment added successfully",
      comment
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message
    });

  }
};


//getComment
const getComment = async(req , res)=>{
    try {
        const comment = await Comment.find().populate("user","name").populate("article", "title")
        return res.status(200).json({
            success: true,
            comment
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

//deleteComment by loged users

const deleteComment = async(req , res)=>{
    try {
        const deletcomment = await Comment.findById(req.params.id)
        console.log(deletcomment)
        if(!deletcomment){
            res.status(404).json({
                message: "comment not found"
            })
        }
       
        
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

module.exports = {CreateComments,
                getComment,
                deleteComment
}