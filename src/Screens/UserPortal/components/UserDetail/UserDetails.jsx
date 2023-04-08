import React from 'react';
import './_userdetails.scss';

const UserDetails = ({ user }) => {
  if (!user) {
    return (
      <div className="user-details">
        <p>Select a user to see details</p>
      </div>
    );
  }

  return (
    <div className="user-details">
      <h2>{`${user.firstName} ${user.lastName}`}</h2>
      <p>Email: {user.email}</p>
      <p>Last Logon: {user.lastLogon}</p>
      <p>Enabled: {user.enabled.toString()}</p>
    </div>
  );
};

export default UserDetails;
