import React from 'react';
import '../styles/FeatureCard.css';

const FeatureCard = ({ icon, title, description, color, link, linkText }) => {
    return ( <
        div className = "feature-card fade-in" >
        <
        h3 className = "kg-penmanship"
        style = {
            { color } } > { icon } { title } <
        /h3> <
        p className = "magic-vintage-desc" > { description } < /p> <
        a href = { link }
        style = {
            { color } } > { linkText } <
        /a> <
        /div>
    );
};

export default FeatureCard;