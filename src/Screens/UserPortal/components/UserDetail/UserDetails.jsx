import React from 'react';
import './_userdetails.scss';
import axios from 'axios';

const UserDetails = ({ user }) => {

    const [userData, setUserData] = React.useState([]);

    React.useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get(`/users/User${user.oid}.json`);
                setUserData(response.data);
                //console.log("!!!!", response.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchUsers();
    }, [setUserData, userData, user]);

    console.log(userData.firstName, userData.lastName);
    
    return (
        <div className="user-details">
            <h2>{`${user.firstName} ${user.lastName} ${user.lastName}`}</h2>
            <p>Email: {user.email}</p>
            <p>Last Logon: {user.lastLogon}</p>
            <p>Enabled: {user.enabled.toString()}</p>

            <div className="addresses">
                {/* <h5>Addresses</h5>
                <p>Home: {users.addresses.home}</p>
                <p>Work: {users.addresses.home}</p> */}
            </div>
        </div>
    );
};

export default UserDetails;
