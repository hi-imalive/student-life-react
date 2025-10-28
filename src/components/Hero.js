import React from 'react';
import bgImage from '../assets/BG.jpg';
import FeatureCard from './FeatureCard';
import '../styles/Hero.css';

const Hero = () => {
    const features = [{
            icon: '📚',
            title: 'Study Resources',
            description: 'Access notes, guides, and tools to make your study sessions smarter.',
            color: '#4f8cff',
            link: '#education',
            linkText: 'Explore'
        },
        {
            icon: '💬',
            title: 'Community Zone',
            description: 'Talk, rant, or find your people — it\'s all student stories here!',
            color: '#9f4bff',
            link: '#community',
            linkText: 'Join In'
        },
        {
            icon: '🎧',
            title: 'Fun & Chill',
            description: 'Memes, playlists, and creative corners to keep your spirit alive.',
            color: '#ff4fa3',
            link: '#entertainment',
            linkText: 'Vibe Here'
        }
    ];

    return ( <
        section className = "hero-block" >
        <
        div className = "hero-content" >
        <
        div className = "hero-text" >
        <
        h1 className = "super-malibu fade-in" >
        <
        span > Welcome to Student Life!! < /span> < /
        h1 > <
        p className = "moghul-desc fade-in" >
        Where study meets fun, ideas meet people, and students meet their vibe🚀 <
        /p> < /
        div >

        <
        div className = "feature-cards" > {
            features.map((feature, index) => ( <
                FeatureCard key = { index }
                icon = { feature.icon }
                title = { feature.title }
                description = { feature.description }
                color = { feature.color }
                link = { feature.link }
                linkText = { feature.linkText }
                />
            ))
        } <
        /div>

        <
        div className = "cta-button" >
        <
        a href = "#"
        className = "fade-in" >
        Join the Community <
        /a> < /
        div > <
        /div> < /
        section >
    );
};

export default Hero;