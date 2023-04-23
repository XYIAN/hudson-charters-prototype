import React from 'react';

const UserList = ({users, setSelectedUser}) => {
    const renderTableHeader = () => {
        return (
            <tr>
                <th>User name</th>
                <th>Email</th>
                <th>Last login</th>
                <th>Enabled</th>
            </tr>
        );
    };
    const renderTableData = () => {
        if (!Array.isArray(users)) {
            return null;
        }
        return users.map((user) => {
            const { oid, firstName, lastName, email, lastLogon, enabled } =
                user;
            return (
                <tr
                    className="table-row"
                    key={oid}
                    onClick={() => handleRowClick(user)}
                >
                    <td>{`${firstName} ${lastName}`}</td>
                    <td>{email}</td>
                    <td>{lastLogon}</td>
                    <td>{enabled ? 'Yes' : 'No'}</td>
                </tr>
            );
        });
    };

    const handleRowClick = (user) => {
      console.log('Selected user:', user);
      setSelectedUser(user);

      //alert('User selected', selectedUser);
  };
    return (
        <table>
            <thead>{renderTableHeader()}</thead>
            <tbody>{renderTableData()}</tbody>
        </table>
    );
};

export default UserList ;
