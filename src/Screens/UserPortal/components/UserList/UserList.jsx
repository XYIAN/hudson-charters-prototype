import React from 'react';
import './_userlist.scss';

const UserList = ({ users, onUserSelect }) => {
  const handleUserClick = (user) => {
    onUserSelect(user);
  };

  const handleDeleteUserClick = (user) => {
    // delete user logic
  };

  const renderUserRow = (user) => {
    const rowClasses = ['user-row'];

    // if (user === selectedUser) {
    //   rowClasses.push('user-row--selected');
    // }

    return (
      <div className={rowClasses.join(' ')} key={user.oid} onClick={() => handleUserClick(user)}>
        <div>{user.firstName}</div>
        <div>{user.lastName}</div>
        <div>{user.email}</div>
        <div>{user.lastLogon}</div>
        <div>{user.enabled.toString()}</div>
        <button onClick={() => handleDeleteUserClick(user)}>Delete</button>
        <button>Info</button>
      </div>
    );
  };

  return (
    <div className="user-list">
      <div className="user-row user-row--header">
        <div>First Name</div>
        <div>Last Name</div>
        <div>Email</div>
        <div>Last Logon</div>
        <div>Enabled</div>
      </div>
      {users.map(renderUserRow)}
    </div>
  );
};

export default UserList;
