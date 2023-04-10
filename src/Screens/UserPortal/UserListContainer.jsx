import React from 'react';
import { BigTitle } from '../../themes/common/text-elements';
import axios from 'axios';
import './_userListContainer.scss';
import UserDetails from './components/UserDetail/UserDetails';

const UserListContainer = () => {
    const [users, setUsers] = React.useState([]);
    const [selectedUser, setSelectedUser] = React.useState('');

    React.useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get('/users/AllUsers.json');
                //alert('data', response.data);
                setUsers(response.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchUsers();
    }, []);

    const [userData, setUserData] = React.useState([]);

    const fetchUsersDetails = async (seelctedUser) => {
        try {
            const response = await axios.get(`/users/User${selectedUser.oid}.json`);
            //alert('data', response.data);
            setUserData(response.data);
            //console.log("!!!!", response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleRowClick = (user) => {
        console.log('Selected user:', user);
        setSelectedUser(user);
        console.log('Selected user:', selectedUser);
        fetchUsersDetails(selectedUser.oid);
        //alert('User selected', selectedUser);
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
                    </div>
                </div>
                <div className="userContainer-detailsRight">
                    {/* user details will go here */}
                    {selectedUser && <UserDetails user={selectedUser} />}
                </div>
            </div>
        </div>
    );
};

export default UserListContainer;
