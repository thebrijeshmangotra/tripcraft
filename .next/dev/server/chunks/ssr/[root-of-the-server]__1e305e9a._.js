module.exports = [
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/punycode [external] (punycode, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("punycode", () => require("punycode"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[project]/lib/constant.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "geminiApiKey",
    ()=>geminiApiKey,
    "sideBarConstants",
    ()=>sideBarConstants,
    "supabaseKey",
    ()=>supabaseKey,
    "supabaseUrl",
    ()=>supabaseUrl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$IconComponents$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/IconComponents.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/message-circle.js [app-ssr] (ecmascript) <export default as MessageCircle>");
;
;
;
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://ajdejrfprzdiokljhhxy.supabase.co";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFqZGVqcmZwcnpkaW9rbGpoaHh5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEwOTM3OTAsImV4cCI6MjA3NjY2OTc5MH0.ZlVdeY9btALGIBWgpDUUA1utO2XYjnjiXrU0g-hJphQ";
const geminiApiKey = process.env.GEMINI_API_KEY || "AIzaSyAST1S7pLUJIRfytEPuaJQbANgN4CniwtY";
const sideBarConstants = [
    {
        id: "trip-planner",
        path: "/",
        title: "Trip Planner",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {}, void 0, false, {
            fileName: "[project]/lib/constant.tsx",
            lineNumber: 20,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "travel-history",
        path: "/history",
        title: "Travel History",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$IconComponents$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HistoryIcon"], {}, void 0, false, {
            fileName: "[project]/lib/constant.tsx",
            lineNumber: 26,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0))
    }
];
}),
"[project]/lib/supabase.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "supabase",
    ()=>supabase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$module$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/module/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constant$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/constant.tsx [app-ssr] (ecmascript)");
;
;
const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$module$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constant$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["supabaseUrl"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constant$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["supabaseKey"]);
}),
"[externals]/child_process [external] (child_process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("child_process", () => require("child_process"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/os [external] (os, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/process [external] (process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("process", () => require("process"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/querystring [external] (querystring, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("querystring", () => require("querystring"));

module.exports = mod;
}),
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/net [external] (net, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),
"[externals]/tls [external] (tls, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),
"[externals]/fs/promises [external] (fs/promises, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs/promises", () => require("fs/promises"));

module.exports = mod;
}),
"[project]/services/geminiService.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generateItinerary",
    ()=>generateItinerary
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@google/genai/dist/node/index.mjs [app-ssr] (ecmascript)");
;
const API_KEY = process.env.API_KEY || "AIzaSyAST1S7pLUJIRfytEPuaJQbANgN4CniwtY";
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
const ai = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GoogleGenAI"]({
    apiKey: API_KEY
});
const itinerarySchema = {
    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Type"].OBJECT,
    properties: {
        title: {
            type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Type"].STRING,
            description: "A catchy, short title for the overall trip plan."
        },
        days: {
            type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Type"].ARRAY,
            description: "An array of daily plans.",
            items: {
                type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Type"].OBJECT,
                properties: {
                    day: {
                        type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Type"].INTEGER,
                        description: "The day number (1, 2, 3...)."
                    },
                    date: {
                        type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Type"].STRING,
                        description: "The full date for this day's plan in YYYY-MM-DD format."
                    },
                    activities: {
                        type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Type"].ARRAY,
                        description: "A list of activities for the day.",
                        items: {
                            type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Type"].OBJECT,
                            properties: {
                                time: {
                                    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Type"].STRING,
                                    description: "The suggested time for the activity (e.g., '9:00 AM')."
                                },
                                title: {
                                    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Type"].STRING,
                                    description: "The name of the activity or meal."
                                },
                                description: {
                                    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Type"].STRING,
                                    description: "A brief, engaging description of the activity."
                                },
                                travel_time_to_next: {
                                    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Type"].STRING,
                                    description: "Estimated travel time to the next major activity (e.g., '20 minutes'). Can be null for the last activity.",
                                    nullable: true
                                },
                                booking_type: {
                                    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Type"].STRING,
                                    description: "Type of booking needed. Can be 'hotel', 'restaurant', 'activity', 'taxi', or null.",
                                    enum: [
                                        "hotel",
                                        "restaurant",
                                        "activity",
                                        "taxi",
                                        null
                                    ],
                                    nullable: true
                                },
                                location: {
                                    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Type"].OBJECT,
                                    description: "Geographic coordinates (latitude, longitude) of the activity's physical location. MUST be provided for all physical locations. Set to null if not applicable (e.g., 'free time').",
                                    properties: {
                                        lat: {
                                            type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Type"].NUMBER,
                                            description: "Latitude"
                                        },
                                        lng: {
                                            type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Type"].NUMBER,
                                            description: "Longitude"
                                        }
                                    },
                                    required: [
                                        "lat",
                                        "lng"
                                    ],
                                    nullable: true
                                }
                            },
                            required: [
                                "time",
                                "title",
                                "description",
                                "location"
                            ]
                        }
                    }
                },
                required: [
                    "day",
                    "date",
                    "activities"
                ]
            }
        }
    },
    required: [
        "title",
        "days"
    ]
};
const generateItinerary = async (details)=>{
    const { destination, startDate, endDate, personCount, activities, mapPins, budget, searchRadius } = details;
    const budgetPrompt = budget > 0 ? `The total budget for the trip for ${personCount} people is approximately ${budget} INR. Please suggest hotels, activities, and dining options that are mindful of this budget (e.g., provide a mix of options or focus on value-for-money choices).` : "No specific budget provided.";
    const pinsPrompt = mapPins.length > 0 ? `The user has pinned specific locations of interest at these coordinates (latitude, longitude): ${mapPins.map((p)=>`(${p.lat.toFixed(4)}, ${p.lng.toFixed(4)})`).join(", ")}. Please try to incorporate these locations or suggest activities nearby.` : "None specified.";
    const radiusPrompt = mapPins.length > 0 && searchRadius > 0 ? `When suggesting activities near the pinned locations, try to keep them within a ${searchRadius} km radius of at least one of the pins.` : "Not applicable.";
    const prompt = `
        You are an expert travel planner for India. Create a detailed, day-by-day itinerary based on the user's request.
        The plan must follow the provided JSON schema.

        Key instructions:
        - The first activity on Day 1 should be a 'hotel' suggestion.
        - For every entry with a physical location (hotel, restaurant, landmark, etc.), you MUST provide its geographical coordinates in the 'location' field. This is critical for mapping the itinerary. If an activity is general (like 'Relax') and has no specific point, set 'location' to null.
        - Include breakfast, lunch, and dinner, marking them as 'restaurant' booking types.
        - Logically sequence activities from morning to night.
        - For each activity, provide a time, title, and a brief, engaging description.
        - Estimate travel time to the next major activity.
        - Assign 'booking_type' ('hotel', 'restaurant', 'activity', 'taxi') for actionable items. Use null if not applicable.
        - Create a catchy, short title for the overall trip.

        User's Trip Details:
        - Destination: ${destination}
        - Dates: From ${startDate} to ${endDate}
        - Travelers: ${personCount}
        - Preferred Activities: ${activities.join(", ")}
        - Budget: ${budgetPrompt}
        - Pinned Locations: ${pinsPrompt}
        - Search Radius Constraint: ${radiusPrompt}

        Return ONLY the JSON object that strictly adheres to the schema. Do not include any extra text or markdown.
    `;
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: itinerarySchema
            }
        });
        const text = response.text.trim();
        const parsedJson = JSON.parse(text);
        // Basic validation
        if (!parsedJson.title || !Array.isArray(parsedJson.days)) {
            throw new Error("Invalid itinerary structure received from AI.");
        }
        return parsedJson;
    } catch (error) {
        console.error("Error generating itinerary from Gemini:", error);
        throw new Error("Failed to parse or receive valid itinerary from AI.");
    }
};
}),
"[project]/services/historyService.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getHistory",
    ()=>getHistory,
    "mockHistory",
    ()=>mockHistory,
    "saveItinerary",
    ()=>saveItinerary
]);
const HISTORY_KEY = "gemini-trip-planner-history";
const mockHistory = [
    {
        title: "Historical Journey through Delhi",
        days: [
            {
                day: 1,
                date: "2024-08-15",
                activities: [
                    {
                        time: "2:00 PM",
                        title: "Check-in: The Imperial Hotel",
                        description: "Settle into your luxurious room at one of Delhi's most iconic hotels.",
                        travel_time_to_next: "30 minutes",
                        booking_type: "hotel",
                        location: {
                            lat: 28.6273,
                            lng: 77.2167
                        }
                    },
                    {
                        time: "4:00 PM",
                        title: "India Gate",
                        description: "Visit the iconic war memorial.",
                        travel_time_to_next: "20 minutes",
                        booking_type: "activity",
                        location: {
                            lat: 28.6129,
                            lng: 77.2295
                        }
                    },
                    {
                        time: "7:00 PM",
                        title: "Dinner at Bukhara",
                        description: "Experience world-renowned North-West Frontier cuisine.",
                        travel_time_to_next: null,
                        booking_type: "restaurant",
                        location: {
                            lat: 28.5969,
                            lng: 77.1764
                        }
                    }
                ]
            }
        ]
    },
    {
        title: "Mumbai Film City Exploration",
        days: [
            {
                day: 1,
                date: "2024-07-20",
                activities: [
                    {
                        time: "1:00 PM",
                        title: "Check-in: Taj Lands End",
                        description: "Enjoy views of the Arabian Sea.",
                        travel_time_to_next: "45 minutes",
                        booking_type: "hotel",
                        location: {
                            lat: 19.043,
                            lng: 72.822
                        }
                    },
                    {
                        time: "3:00 PM",
                        title: "Film City Tour",
                        description: "A guided tour of Bollywood's famous studios.",
                        travel_time_to_next: "30 minutes",
                        booking_type: "activity",
                        location: {
                            lat: 19.162,
                            lng: 72.871
                        }
                    },
                    {
                        time: "8:00 PM",
                        title: "Dinner at Wasabi by Morimoto",
                        description: "Authentic Japanese cuisine at The Taj Mahal Palace hotel.",
                        travel_time_to_next: null,
                        booking_type: "restaurant",
                        location: {
                            lat: 18.921,
                            lng: 72.833
                        }
                    }
                ]
            }
        ]
    }
];
const getHistory = ()=>{
    try {
        const storedHistory = localStorage.getItem(HISTORY_KEY);
        if (storedHistory) {
            return JSON.parse(storedHistory);
        }
        // If no history, seed with mock data
        localStorage.setItem(HISTORY_KEY, JSON.stringify(mockHistory));
        return mockHistory;
    } catch (error) {
        console.error("Failed to load travel history:", error);
        return [];
    }
};
const saveItinerary = (itinerary)=>{
    try {
        const history = getHistory();
        // Prepend new itinerary to history to show it first
        const updatedHistory = [
            itinerary,
            ...history
        ];
        localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
        return updatedHistory;
    } catch (error) {
        console.error("Failed to save itinerary:", error);
        return getHistory();
    }
};
;
}),
"[project]/services/pdfService.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// This tells TypeScript that these variables are globally available,
// as they are loaded from a <script> tag in index.html.
__turbopack_context__.s([
    "generatePdf",
    ()=>generatePdf
]);
const generatePdf = async (element, fileName)=>{
    if (typeof jspdf === "undefined" || typeof html2canvas === "undefined") {
        alert("PDF generation libraries are not loaded. Please check your internet connection and try again.");
        return;
    }
    try {
        // Use html2canvas to capture the element
        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            logging: false
        });
        const imgData = canvas.toDataURL("image/png");
        // Initialize jsPDF
        const { jsPDF } = jspdf;
        const pdf = new jsPDF({
            orientation: "portrait",
            unit: "px",
            format: "a4"
        });
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const ratio = canvasWidth / canvasHeight;
        let imgWidth = pdfWidth;
        let imgHeight = imgWidth / ratio;
        let heightLeft = imgHeight;
        let position = 0;
        // Add image to PDF
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
        // If content is longer than one page, add new pages
        while(heightLeft > 0){
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
            heightLeft -= pdfHeight;
        }
        // Save the PDF
        pdf.save(`${fileName.replace(/ /g, "_")}.pdf`);
    } catch (error) {
        console.error("Error generating PDF:", error);
        alert("An error occurred while generating the PDF.");
    }
};
}),
"[project]/types/index.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "availableActivities",
    ()=>availableActivities
]);
const availableActivities = [
    "Adventure & Outdoors",
    "History & Culture",
    "Relaxation & Wellness",
    "Food & Culinary",
    "Shopping",
    "Nightlife"
];
}),
"[project]/components/LazyComponent.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
const LazyComponent = ({ component: Component, fallback = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
    className: "animate-pulse bg-muted rounded h-32"
}, void 0, false, {
    fileName: "[project]/components/LazyComponent.tsx",
    lineNumber: 13,
    columnNumber: 14
}, ("TURBOPACK compile-time value", void 0)), condition = true, children, ...props })=>{
    if (!condition) {
        return children || null;
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Suspense"], {
        fallback: fallback,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Component, {
            ...props
        }, void 0, false, {
            fileName: "[project]/components/LazyComponent.tsx",
            lineNumber: 24,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/components/LazyComponent.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = LazyComponent;
}),
"[project]/public/flying-airplane-with-travel-bag-bnbicons.com.png (static in ecmascript, tag client)", ((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/flying-airplane-with-travel-bag-bnbicons.com.a3bbb131.png");}),
"[project]/public/flying-airplane-with-travel-bag-bnbicons.com.png.mjs { IMAGE => \"[project]/public/flying-airplane-with-travel-bag-bnbicons.com.png (static in ecmascript, tag client)\" } [app-ssr] (structured image object with data url, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$public$2f$flying$2d$airplane$2d$with$2d$travel$2d$bag$2d$bnbicons$2e$com$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/public/flying-airplane-with-travel-bag-bnbicons.com.png (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$public$2f$flying$2d$airplane$2d$with$2d$travel$2d$bag$2d$bnbicons$2e$com$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 1024,
    height: 1024,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAe0lEQVR42mWNzQqDMBCE8/5vVCg91P5deyhSPEgQJfjPxiBmXTWaiIofe9jZYXbYeGRYxsCcHmZJRABgd2avRVFKaHKRxVGM2DtDSfm4XL83z7+/oapNzhm6bX+vD/f/gfcUPETE9RWR1p1qVC6SNOFbwrUbiGzzzjgxAR6IuMvXFccyAAAAAElFTkSuQmCC"
};
}),
"[project]/app/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/supabase.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$geminiService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/services/geminiService.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$historyService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/services/historyService.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$pdfService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/services/pdfService.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$state$2d$banner$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/state-banner.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dayjs$2f$dayjs$2e$min$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/dayjs/dayjs.min.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/types/index.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LazyComponent$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/LazyComponent.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$public$2f$flying$2d$airplane$2d$with$2d$travel$2d$bag$2d$bnbicons$2e$com$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$public$2f$flying$2d$airplane$2d$with$2d$travel$2d$bag$2d$bnbicons$2e$com$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$ssr$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/public/flying-airplane-with-travel-bag-bnbicons.com.png.mjs { IMAGE => "[project]/public/flying-airplane-with-travel-bag-bnbicons.com.png (static in ecmascript, tag client)" } [app-ssr] (structured image object with data url, ecmascript)');
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
const ItineraryDisplay = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["lazy"])(()=>__turbopack_context__.A("[project]/components/ItineraryDisplay.tsx [app-ssr] (ecmascript, async loader)"));
const TripForm = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["lazy"])(()=>__turbopack_context__.A("[project]/components/TripForm.tsx [app-ssr] (ecmascript, async loader)"));
const Home = ()=>{
    const [tripDetails, setTripDetails] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        destination: "Goa, India",
        startDate: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dayjs$2f$dayjs$2e$min$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])().format("YYYY-MM-DD").toString(),
        endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        personCount: 2,
        activities: [
            __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["availableActivities"][0],
            __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["availableActivities"][2]
        ],
        mapPins: [],
        budget: 50000,
        searchRadius: 10
    });
    const [itinerary, setItinerary] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [modalContent, setModalContent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [view] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("planner");
    const [selectedHistoryItem] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [_user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // const [showAuthModal, setShowAuthModal] = useState(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // Check for existing session
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["supabase"].auth.getSession().then(({ data: { session } })=>{
            setUser(session?.user ?? null);
        });
        // Listen for auth changes
        const { data: { subscription } } = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["supabase"].auth.onAuthStateChange((_event, session)=>{
            setUser(session?.user ?? null);
        });
        return ()=>subscription.unsubscribe();
    }, []);
    const itineraryRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const handleFormChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((newDetails)=>{
        setTripDetails((prev)=>({
                ...prev,
                ...newDetails
            }));
    }, []);
    const handleGeneratePlan = async ()=>{
        setIsLoading(true);
        setError(null);
        setItinerary(null);
        try {
            const plan = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$geminiService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["generateItinerary"])(tripDetails);
            setItinerary(plan);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$historyService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["saveItinerary"])(plan);
        } catch (err) {
            console.error(err);
            setError("Failed to generate itinerary. The AI model might be busy. Please try again.");
        } finally{
            setIsLoading(false);
        }
    };
    const handleBooking = (type, title)=>{
        setModalContent({
            title: `Book Your ${type}`,
            body: `You are about to book for "${title}". Our platform would typically connect to multiple booking APIs for Indian users to find the best deals. For now, this is a demonstration.`
        });
    };
    const handleDownloadPdf = ()=>{
        if (itineraryRef.current) {
            const currentPlan = view === "history-detail" ? selectedHistoryItem : itinerary;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$pdfService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["generatePdf"])(itineraryRef.current, currentPlan?.title || "Trip-Plan");
        }
    };
    const handleSendEmail = ()=>{
        const currentPlan = view === "history-detail" ? selectedHistoryItem : itinerary;
        const email = prompt("Please enter your email to send the itinerary:");
        if (email) {
            alert(`A PDF of your itinerary for "${currentPlan?.title}" will be sent to ${email}. (This is a simulation)`);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in h-auto",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "lg:col-span-4 xl:col-span-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LazyComponent$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    component: TripForm,
                    fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "h-96 bg-card border rounded-lg animate-pulse"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 124,
                        columnNumber: 13
                    }, void 0),
                    tripDetails: tripDetails,
                    onDetailsChange: handleFormChange,
                    onSubmit: handleGeneratePlan,
                    isLoading: isLoading
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 121,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 120,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "lg:col-span-8 xl:col-span-9 bg-card border border-border rounded-lg p-6 min-h-[600px] flex flex-col",
                children: [
                    isLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$state$2d$banner$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SpinnerEmpty"], {
                        loadingType: "icon",
                        title: [
                            "Generating Your Dream Trip...",
                            "Crafting Perfect Itinerary...",
                            "Finding Best Destinations...",
                            "Optimizing Travel Routes...",
                            "Personalizing Recommendations..."
                        ],
                        description: [
                            "Our AI is crafting the perfect itinerary for you. This might take a moment.",
                            "Analyzing thousands of destinations to match your preferences.",
                            "Comparing flights, hotels, and activities for the best deals.",
                            "Creating a personalized travel experience just for you.",
                            "AI can make mistakes - please double-check facts with internet research."
                        ]
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 135,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$state$2d$banner$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ErrorEmpty"], {
                        title: "Oops! Something went wrong.",
                        description: error || "Please try again later."
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 154,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    itinerary && !isLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LazyComponent$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        component: ItineraryDisplay,
                        condition: !!itinerary && !isLoading,
                        fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-96 animate-pulse bg-muted rounded"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 163,
                            columnNumber: 23
                        }, void 0),
                        ref: itineraryRef,
                        plan: itinerary,
                        onBooking: handleBooking,
                        onDownloadPdf: handleDownloadPdf,
                        onSendEmail: handleSendEmail
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 160,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    !isLoading && !error && !itinerary && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                src: __TURBOPACK__imported__module__$5b$project$5d2f$public$2f$flying$2d$airplane$2d$with$2d$travel$2d$bag$2d$bnbicons$2e$com$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$public$2f$flying$2d$airplane$2d$with$2d$travel$2d$bag$2d$bnbicons$2e$com$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$ssr$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                                alt: "Flying Airplane",
                                className: "h-[620px] w-[620px]"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 173,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$state$2d$banner$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EmptyMuted"], {
                                title: "Your Itinerary Awaits",
                                description: "Fill in your travel details on the left and click 'Generate Plan' to let our AI create a personalized journey just for you."
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 178,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 133,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 119,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = Home;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1e305e9a._.js.map