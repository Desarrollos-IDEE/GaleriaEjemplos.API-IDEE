'use client';
import React, { Component } from 'react';

import './Card.css';

class SamplesCard extends Component {

    render() {
        const { title, description, onClick } = this.props;

        return (
            <article className="card-container">
                <div className="card-body">
                    <h3 className="card-title">{title}</h3>
                    <p className="card-description">{description}</p>
                    <button className="card-button" onClick={onClick}>
                        Ver ejemplo <span aria-hidden="true">→</span>
                    </button>
                </div>
            </article>
        );
    }
}

export default SamplesCard;
