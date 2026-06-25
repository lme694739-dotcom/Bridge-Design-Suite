/**
 * ==========================================================
 * Bridge Design Studio
 * Project Model
 * Version 0.1
 * ==========================================================
 */

export const project = {

    info: {

        projectName: "Untitled Project",

        bridgeName: "",

        location: "",

        client: "",

        designer: "",

        reviewer: "",

        designCode: "IRC + IS 456",

        units: "Metric"

    },

    geometry: {

        retainedHeight: 11.50,

        footingWidth: 7.00,

        footingThickness: 1.00,

        heel: 3.00,

        toe: 2.00,

        stemThicknessTop: 0.50,

        stemThicknessBottom: 0.80,

        backwallHeight: 1.20,

        backwallThickness: 0.30,

        shearKeyDepth: 0.60,

        shearKeyWidth: 0.40

    },

    material: {

        concreteGrade: "M30",

        steelGrade: "Fe500",

        unitWeightConcrete: 25

    },

    soil: {

        unitWeight: 18,

        phi: 30,

        cohesion: 0,

        allowableBearing: 250

    },

    loads: {

        surcharge: 20,

        liveLoadReaction: 0,

        brakingForce: 0,

        seismicCoefficient: 0

    },

    results: {}

};