import React from 'react';
import './UserTable.scss';

const UserTable = ({ users }) => {
  return (
    <table className="user-table">
      <thead>
        <tr>
          <th>OID</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Email</th>
          <th>Last Logon</th>
          <th>Enabled</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users.map(user => (
          <tr key={user.oid} className="table-row">
            <td>{user.oid}</td>
            <td>{user.firstName}</td>
            <td>{user.lastName}</td>
            <td>{user.email}</td>
            <td>{user.lastLogon}</td>
            <td>{user.enabled.toString()}</td>
            <td>
              <button className="info-button">Info</button>
              <button className="delete-button">Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default UserTable;
