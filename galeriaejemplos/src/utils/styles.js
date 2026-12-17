export function styles() {
    if (typeof window === 'undefined' || !window.IDEE) return {};

    var rangos_usuario = [10, 20, 30, 40, 50];

    function rndInt0_255() { return (Math.floor(Math.random() * 255) + 1).toString(); };
    function rndInt0_10() { return ((Math.floor(Math.random() * 10) + 1)) };

    function createStyle(type, parameters, parameterCode) {
        const style = new IDEE.style[type](...parameters);

        Object.defineProperty(style, '__generatorInfo', {
            value: {
                type,
                parameterCode
            }
        });

        return style;
    }

    return {

        point: new IDEE.style.Generic({
            point: {
                radius: 2,
                fill: {
                    color: 'black',
                    opacity: 0.5
                }
            }
        }),

        estilo_gr: new IDEE.style.Generic({
            line: {
                fill: {
                    color: 'white',
                    width: 1
                },
                stroke: {
                    color: 'red',
                    width: 2,
                },
            }
        }),

        estilo_rios: new IDEE.style.Generic({
            line: {
                fill: {
                    color: 'white',
                    width: 1
                },
                stroke: {
                    color: 'blue',
                    width: 3,
                },
            }
        }),

        estilo_regente: new IDEE.style.Generic({
            point: {
                radius: 2,
                fill: {
                    color: 'black',
                    opacity: 0.5
                }
            }
        }),

        estilo_polygon: new IDEE.style.Generic({
            polygon: {
                stroke: {
                    color: '#FF0000',
                    width: 0.5
                },
                fill: {
                    color: 'pink',
                    opacity: 0.5
                }
            }
        }),

        randomPointStyle: new IDEE.style.Generic({
            point: {
                radius: function (feature, map) {
                    return rndInt0_10();
                },
                fill: {
                    color:
                        // Si se utiliza función, ésta se lanza en cada evento que se hace en mapa
                        function (feature, map) {
                            return 'rgba(' + rndInt0_255() + ',' + rndInt0_255() + ',' + rndInt0_255() + ',0.8)';
                        },
                    opacity: 0.8
                },
                stroke: {
                    // Si no se utiliza función, el estilo se queda estático en su creación
                    color: 'rgba(' + rndInt0_255() + ',' + rndInt0_255() + ',' + rndInt0_255() + ',0.8)',
                    width: 4
                }
            }
        }),

        estilo_CCAA: new IDEE.style.Generic({
            polygon: {
                fill: {
                    color: (feature) => {
                        let nameunit = feature.getAttributes().nameunit;
                        if (['Canarias', 'País Vasco/Euskadi'].includes(nameunit)) {
                            return 'blue';
                        } else {
                            return 'red';
                        }
                    },
                    opacity: (feature) => {
                        let nameunit = feature.getAttributes().nameunit;
                        if (['Canarias', 'País Vasco/Euskadi'].includes(nameunit)) {
                            return 0.7;
                        } else {
                            return 0.2;
                        }
                    },
                },
                stroke: {
                    color: 'grey',
                    width: 2,
                },
            }
        }),


        estilo_Municipios: new IDEE.style.Generic({
            polygon: {
                fill: {
                    color: (feature) => {
                        let nameunit = feature.getAttributes().nameunit;
                        if (['Santa Cruz de la Palma', 'Bilbao'].includes(nameunit)) {
                            return 'blue';
                        } else {
                            return 'red';
                        }
                    },
                    opacity: (feature) => {
                        let nameunit = feature.getAttributes().nameunit;
                        if (['Santa Cruz de la Palma', 'Bilbao'].includes(nameunit)) {
                            return 0.7;
                        } else {
                            return 0.3;
                        }
                    },
                },
                stroke: {
                    color: 'grey',
                    width: 1,
                },
            }
        }),

        estilo1: new IDEE.style.Generic({
            point: {
                radius: 7,

                fill: {
                    color: 'purple',
                    opacity: 0.3,
                },
                stroke: {
                    color: '#D358F7',
                    width: 0.3,
                    width: 2,
                    linedash: [5, 5, 20],
                    linedashoffset: 1,
                    linecap: 'square',
                    linejoin: 'miter',
                    miterlimit: 15,
                    opacity: 1,
                },
            },
            polygon: {
                fill: {
                    color: 'A9F5F2',
                    opacity: 0.5,
                },
                stroke: {
                    color: '#01DFD7',
                    width: 2
                }
            },
            line: {
                fill: {
                    color: 'red',
                    opacity: 0.7,
                },
                stroke: {
                    color: '#FF0000',
                    width: 0.9
                }

            }
        }),

        choropleth: createStyle(
            'Choropleth',
            [
                'id',
                ['#000000', '#008000'],
                IDEE.style.quantification.JENKS(3)
            ],
            [
                "'id'",
                "['#000000', '#008000']",
                'IDEE.style.quantification.JENKS(3)'
            ]
        ),

        choropleth2: createStyle(
            'Choropleth',
            [
                'codigo',
                ["red", "blue", "purple"],
                () => rangos_usuario
            ],
            [
                "'codigo'",
                "['red', 'blue', 'purple']",
                '() => rangos_usuario'
            ]
        ),

        categoryStyle: createStyle(
            'Category',
            [
                'provincia',
            ],
            [
                "'provincia'",
            ]
        ),

        proportionalStyle: createStyle(
            'Proportional',
            [
                'altitude',
                5,
                15,
                new IDEE.style.Generic({
                    point: {
                        fill: {
                            color: 'red',
                            opacity: 0.5,
                        },
                        stroke: {
                            color: 'yellow',
                            width: 2,
                        },
                        radius: 8,
                    }
                })
            ],
            [
                "'altitude'",
                '5',
                '15',
                `new IDEE.style.Generic({
                    point: {
                        fill: {
                            color: 'red',
                            opacity: 0.5,
                        },
                        stroke: {
                            color: 'yellow',
                            width: 2,
                        },
                        radius: 8,
                    }
                })`
            ]
        )
    };
}