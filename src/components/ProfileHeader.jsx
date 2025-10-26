import React from 'react';

const ProfileHeader = ({ name, image, bio }) => {
  return (
    <div className="profile-header">
      <img src={image} alt={`${name}'s profile`} />
      <h2>{name}</h2>
      {bio && <p className="profile-bio">{bio}</p>}
    </div>
  );
};

export default ProfileHeader;
