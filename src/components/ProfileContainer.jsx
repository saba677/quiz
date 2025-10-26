import React from 'react';
import ProfileHeader from './ProfileHeader';
import ProfileStats from './ProfileStats';
import './Profile.css';

const ProfileContainer = ({ user }) => {
  return (
    <div className="profile-container">
      <ProfileHeader name={user.name} image={user.image} bio={user.bio} />
      <ProfileStats followers={user.followers} posts={user.posts} likes={user.likes} />
    </div>
  );
};

export default ProfileContainer;
