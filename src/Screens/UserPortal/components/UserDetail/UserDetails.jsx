import React from 'react';
import './_userdetails.scss';
import axios from 'axios';

const UserDetails = ({ user }) => {
    const [userData, setUserData] = React.useState({});

    React.useEffect(() => {
        const fetchUsers = async () => {
            try {
                // console.log(user.oid, 'testtt');
                const response = await axios.get(`/users/User${user.oid}.json`);
                setUserData(response.data);
                console.log('!!!!', response.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchUsers();
    }, [user.oid]);

    console.log('USER DATA for:', userData.oid, userData);
    //console.log(userData.addresses, '!!!!!!!\n\n!!!!!!');

    return (
        <div className="user-details">
            <h2>{`${userData.firstName} ${user.lastName} `}</h2>
            <p>Email: {user.email}</p>
            <p>Last Logon: {user.lastLogon}</p>
            <p>Enabled: {user.enabled.toString()}</p>

            <div className="addresses">
                {/* {/* <h5>Addresses</h5> */}
                {/* <p>Home: {userData.addresses.email}</p> */}
                {/* <p>Work: {userData.addresses.home}</p> */}
            </div>
        </div>
    );
};

export default UserDetails;
