import React from 'react';

// Add CSS for badge styling
const badgeStyle: React.CSSProperties = {
  display: 'inline-block',
  padding: '0.25em 0.6em',
  fontSize: '0.75em',
  fontWeight: 600,
  color: '#fff',
  backgroundColor: '#007bff',
  borderRadius: '0.5em',
  marginRight: '0.5em',
  marginBottom: '0.25em',
};

type TagListProps = {
  tags: string[];
};

const TagList: React.FC<TagListProps> = ({ tags }) => (
  <div>
    {tags.map(tag => (
      <span key={tag} style={badgeStyle}>{tag}</span>
    ))}
  </div>
);

export default TagList;