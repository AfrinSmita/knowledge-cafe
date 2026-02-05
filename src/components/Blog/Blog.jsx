import { CiBookmark } from "react-icons/ci";
import PropTypes from 'prop-types';

const Blog = ({blog, handleAddToBookmark, handleReadingTime}) => {
    const {title, cover, author, author_img, posted_date, reading_time, hashtags} = blog;
    return (
        <div className='mb-20 space-y-4'>
            <img className='w-full mb-8' src={cover} alt={`cover picture of title ${title}`} />
            <div className='flex justify-between mb-4 space-y-4'>
                <div className='flex'>
                    <img src={author_img} alt={`profile picture of author ${author}`} className='w-12 rounded-full' />
                    <div  className='ml-6'>
                        <h3 className='text-2xl'>{author}</h3>
                        <p>{posted_date}</p>
                    </div>
                </div>
                <div>
                    <span>{reading_time} min read</span>
                    <button onClick={() => handleAddToBookmark(blog)} className="ml-2 text-2xl"><CiBookmark></CiBookmark></button>
                </div>
            </div>
            <h2 className='text-4xl'>{title}</h2>
            <p>
                {
                    hashtags.map((hashtag, index) => <span key={index} className='text-blue-500'>#{hashtag} </span>)
                }
            </p>

            <button 
            onClick={()=>handleReadingTime(reading_time)}
            className="text-purple-600 font-bold underline">Mark as Read</button>
            
        </div>
    );
};

Blog.propTypes = {
    blog: PropTypes.object.isRequired,
    handleAddToBookmark: PropTypes.func,
    handleReadingTime: PropTypes.func
};

export default Blog;