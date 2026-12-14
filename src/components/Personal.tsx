import React from 'react';
import Bootcamp from './../posts/Bootcamp';
import Design from './../posts/Design';
import CreatureFeatures from './../posts/CreatureFeatures';

function Personal() {
    return (
        <div className="page">
            <Bootcamp />
            <Design />
            <CreatureFeatures />
        </div>
    );
}

export default Personal;
