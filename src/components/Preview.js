// src/components/Preview.js
const Preview = ({ content }) => {
    return (
        <div dangerouslySetInnerHTML={{ __html: content }} />
    );
};

export default Preview;
