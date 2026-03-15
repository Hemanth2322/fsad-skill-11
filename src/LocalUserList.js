import React, { useState, useEffect } from "react";

function LocalUserList() {

    const [users,setUsers] = useState([]);
    const [loading,setLoading] = useState(true);

    useEffect(()=>{
        fetch("/users.json")
            .then(res=>res.json())
            .then(data=>{
                setUsers(data);
                setLoading(false);
            });
    },[]);

    if(loading) return <h2>Loading...</h2>;

    return(
        <div>
            <h2>Local Users</h2>

            <ul>
                {users.map(user=>(
                    <li key={user.id}>
                        {user.name} | {user.email} | {user.phone}
                    </li>
                ))}
            </ul>

        </div>
    );
}

export default LocalUserList;
