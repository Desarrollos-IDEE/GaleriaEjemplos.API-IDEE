
'use client';
import React, { Component } from 'react';

import SamplesCard from '@/components/Card/Card';
import Header from '@/components/Header/Header';

import './HomePage.css';

class Home extends Component {

    constructor(props) {
        super(props);

        this.state = {
            searchQuery: '',
            activeCategory: null
        };

        this.handleSearch = this.handleSearch.bind(this);
        this.handleCategoryChange = this.handleCategoryChange.bind(this);
    }

    handleSearch(query) {
        this.setState({ searchQuery: query });
    }

    handleCategoryChange(category) {
        this.setState({ activeCategory: category });
    }

    render() {
        const { title1, title2, subtitle, description, metadatos } = this.props;
        const { searchQuery, activeCategory } = this.state;

        const searchLower = (searchQuery || '').trim().toLowerCase();

        const categoryLabels = {
            todos: 'Todos',
            capas: 'Capas',
            simbolizacion: 'Simbolización',
            plugins: 'Plugins',
            mapas: 'Mapas',
            otros: 'Otros visualizadores',
            controlesopciones: 'Controles básicos y Opciones',
            utilidades: 'Utilidades',
        };

        const subcategoryLabels = {
            raster: 'Capas ráster',
            vectoriales: 'Capas vectoriales',
            wms: 'Servicios WMS',
            wfs: 'Servicios WFS',
            geojson: 'GeoJSON',
            generica: 'Simbolización Genérica',
            avanzada: 'Simbolización Avanzada',
            controlesbasicos: 'Controles básicos',
            opciones: 'Opciones de visualización',
            plugins: 'Plugins',
            utilidades: 'Utilidades',
        };

        // Filtrar ejemplos por búsqueda
        const filtered = (metadatos || []).filter(feature => {
            if (!feature.id) return false;
            if (!searchLower) return true;

            const title = (feature.title || '').toLowerCase();
            const desc = (feature.description || '').toLowerCase();

            return title.includes(searchLower) || desc.includes(searchLower);
        });

        // Agrupar por categoría y subcategoría
        const grouped = filtered.reduce((groups, feature) => {
            const category = (feature.category || 'otros').toLowerCase();
            const subcategory = feature.subcategory?.trim().toLowerCase();

            if (!groups[category]) {
                groups[category] = {};
            }

            const key = subcategory || '_general';

            if (!groups[category][key]) {
                groups[category][key] = [];
            }

            groups[category][key].push(feature);

            return groups;
        }, {});

        // Orden de las categorías
        const categoryOrder = [
            'capas',
            'simbolizacion',
            'controlesopciones',
            'plugins',
            'utilidades',
            'mapas',
            'otros',
        ];

        const categories = [
            'todos',
            ...categoryOrder.filter(category => grouped[category]),
            ...Object.keys(grouped).filter(
                category => !categoryOrder.includes(category)
            )
        ];

        // Categoría seleccionada
        const selectedCategory = categories.includes(activeCategory) ? activeCategory : 'todos';

        return (
            <div className="home">
                <Header onSearch={this.handleSearch} />

                <div id="viewer">
                    <section className="intro">
                        <h1 id="title1" dangerouslySetInnerHTML={{ __html: title1.es }} />
                        <h1 id="title2" dangerouslySetInnerHTML={{ __html: title2.es }} />
                        <h2 id="subtitle" dangerouslySetInnerHTML={{ __html: subtitle.es }} />
                        <p id="description" dangerouslySetInnerHTML={{ __html: description.es }} />
                    </section>

                    <section className="gallery">

                        {/* Navegación horizontal */}
                        <nav className="category-nav">
                            {categories.map(category => {

                                const count = category === 'todos'
                                    ? filtered.length
                                    : Object.values(grouped[category])
                                        .reduce((total, items) => total + items.length, 0);

                                return (
                                    <button
                                        key={category}
                                        className={`category-tab ${selectedCategory === category ? 'active' : ''}`}
                                        onClick={() => this.handleCategoryChange(category)}
                                    >
                                        {categoryLabels[category] ||
                                            category.charAt(0).toUpperCase() + category.slice(1)}

                                        <span className="category-count">
                                            {count}
                                        </span>
                                    </button>
                                );
                            })}
                        </nav>

                        {/* Contenido de la categoría seleccionada */}
                        <div className="category-content">

                            {selectedCategory === 'todos' ? (

                                [
                                    ...categoryOrder.filter(category => grouped[category]),
                                    ...Object.keys(grouped).filter(
                                        category => !categoryOrder.includes(category)
                                    )
                                ].map(category => {
                                    const subcategories = grouped[category];

                                    return (

                                        <React.Fragment key={category}>

                                            {Object.entries(subcategories).map(
                                                ([subcategory, features]) => (

                                                    <section
                                                        className="subcategory-section"
                                                        key={`${category}-${subcategory}`}
                                                    >

                                                        {subcategory !== '_general' && (
                                                            <h3 className="subcategory-title">
                                                                {subcategoryLabels[subcategory] ||
                                                                    subcategory.charAt(0).toUpperCase() +
                                                                    subcategory.slice(1)}
                                                            </h3>
                                                        )}

                                                        <div className="card-grid">
                                                            {features.map(feature => (
                                                                <SamplesCard
                                                                    key={feature.id}
                                                                    title={feature.title}
                                                                    description={feature.description}
                                                                    onClick={() => {
                                                                        const title = encodeURIComponent(
                                                                            feature.title || feature.id || 'Ejemplo'
                                                                        );

                                                                        window.open(
                                                                            `/GaleriaEjemplos_API-IDEE/${feature.id}?title=${title}`,
                                                                            '_blank',
                                                                            'noopener,noreferrer'
                                                                        );
                                                                    }}
                                                                />
                                                            ))}
                                                        </div>

                                                    </section>
                                                )
                                            )}

                                        </React.Fragment>
                                    );
                                })

                            ) : selectedCategory && grouped[selectedCategory] ? (

                                Object.entries(grouped[selectedCategory]).map(
                                    ([subcategory, features]) => (

                                        <section
                                            className="subcategory-section"
                                            key={`${selectedCategory}-${subcategory}`}
                                        >

                                            {subcategory !== '_general' && (
                                                <h3 className="subcategory-title">
                                                    {subcategoryLabels[subcategory] ||
                                                        subcategory.charAt(0).toUpperCase() +
                                                        subcategory.slice(1)}
                                                </h3>
                                            )}

                                            <div className="card-grid">
                                                {features.map(feature => (
                                                    <SamplesCard
                                                        key={feature.id}
                                                        title={feature.title}
                                                        description={feature.description}
                                                        onClick={() => {
                                                            const title = encodeURIComponent(
                                                                feature.title || feature.id || 'Ejemplo'
                                                            );

                                                            window.open(
                                                                `/GaleriaEjemplos_API-IDEE/${feature.id}?title=${title}`,
                                                                '_blank',
                                                                'noopener,noreferrer'
                                                            );
                                                        }}
                                                    />
                                                ))}
                                            </div>

                                        </section>
                                    )
                                )

                            ) : (
                                <p className="no-results">
                                    No se han encontrado ejemplos.
                                </p>
                            )}

                        </div>

                    </section>
                </div>
            </div>
        );
    }
}

export default Home;
