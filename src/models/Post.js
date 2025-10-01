const mongoose = require('mongoose')

const PostSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true,
        maxlength: [100, 'Title cannot be more than 100 characters']
    },

    content: {
        type: String,
        required: [true, 'Please add post content']
    },

    userId: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
}, { timestamps: true})


PostSchema.pre('deleteOne', {document: true, query: false}, async function (next) {
    console.log(`Comments being removed from post ${this._id}`);
    await this.model('Comment').deleteMany({ postId: this._id})
    next()
})

PostSchema.virtual('comments', {
    ref: 'Comment', 
    localField: '_id',
    foreignField: 'postId',
    justOne: false
});

PostSchema.set('toObject', { virtuals: true });
PostSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Post', PostSchema)