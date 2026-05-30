import React from 'react'

const Post = ({curr}) => {
  return (
    <div>
        <div>
            <h2>{curr.title}</h2>
            <p>{curr.content}</p>
            <p><i>{curr.author}</i></p>
        </div>
        <div>
            <button>Edit</button>
            <button>Delete</button>
        </div>
    </div>
  )
}

export default Post