import React from 'react';
import './_userdetails.scss';
import axios from 'axios';
const UserDetails = ({ user }) => {
    const [users, setUsers] = React.useState([]);
    React.useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get(`/users/User${user.oid}.json`);
                //alert('data', response.data);
                setUsers(response.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchUsers();
    }, []);
    if (!user) {
        return (
            <div className="user-details">
                <p>Select a user to see details</p>
            </div>
        );
    }

    return (
        <div className="user-details">
            <h2>{`${users.firstName} ${users.lastName}`}</h2>
            <p>Email: {user.email}</p>
            <p>Last Logon: {user.lastLogon}</p>
            <p>Enabled: {user.enabled.toString()}</p>
        </div>
    );
};

export default UserDetails;
