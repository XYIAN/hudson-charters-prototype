import React from 'react';
import { BigTitle } from '../../themes/common/text-elements';
import axios from 'axios';
import './_userListContainer.scss';

const UserListContainer = () => {
    const [users, setUsers] = React.useState([]);
    const [selectedUser, setSelectedUser] = React.useState(null);

    React.useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get(
                    '../../../public/users/AllUsers.json'
                );
                alert('data', response.data);
                setUsers(response.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchUsers();
    }, []);

    const handleRowClick = (user) => {
        setSelectedUser(user);
    };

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
                <tr key={oid} onClick={() => handleRowClick(user)}>
                    <td>{`${firstName} ${lastName}`}</td>
                    <td>{email}</td>
                    <td>{lastLogon}</td>
                    <td>{enabled ? 'Yes' : 'No'}</td>
                </tr>
            );
        });
    };

    return (
        <div className="userContainer">
            <BigTitle>User Editor Prototype</BigTitle>
            <div className="userContainer-wrapper">
                <div className="userContainer-listLeft">
                    <div className="table-container">
                        <table>
                            <thead>{renderTableHeader()}</thead>
                            <tbody>{renderTableData()}</tbody>
                        </table>
                        {/* {selectedUser && <UserDetail user={selectedUser} />} */}
                    </div>
                </div>
                <div className="userContainer-detailsRight">
                    {/* user details will go here */}
                    test2
                </div>
            </div>
        </div>
    );
};

export default UserListContainer;
