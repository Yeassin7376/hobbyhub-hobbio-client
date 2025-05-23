import React from 'react';
import { useLoaderData } from 'react-router';

const MyGroups = () => {

    const groups = useLoaderData();
    console.log(groups);
    

    return (
        <div>
            
        </div>
    );
};

export default MyGroups;