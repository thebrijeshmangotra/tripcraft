(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/constant.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$IconComponents$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/IconComponents.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/message-circle.js [app-client] (ecmascript) <export default as MessageCircle>");
;
;
;
const supabaseUrl = ("TURBOPACK compile-time value", "https://ajdejrfprzdiokljhhxy.supabase.co") || "https://ajdejrfprzdiokljhhxy.supabase.co";
const supabaseKey = ("TURBOPACK compile-time value", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFqZGVqcmZwcnpkaW9rbGpoaHh5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEwOTM3OTAsImV4cCI6MjA3NjY2OTc5MH0.ZlVdeY9btALGIBWgpDUUA1utO2XYjnjiXrU0g-hJphQ") || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFqZGVqcmZwcnpkaW9rbGpoaHh5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEwOTM3OTAsImV4cCI6MjA3NjY2OTc5MH0.ZlVdeY9btALGIBWgpDUUA1utO2XYjnjiXrU0g-hJphQ";
const geminiApiKey = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.GEMINI_API_KEY || "AIzaSyAST1S7pLUJIRfytEPuaJQbANgN4CniwtY";
const sideBarConstants = [
    {
        id: "trip-planner",
        path: "/",
        title: "Trip Planner",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {}, void 0, false, {
            fileName: "[project]/lib/constant.tsx",
            lineNumber: 20,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "travel-history",
        path: "/history",
        title: "Travel History",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$IconComponents$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HistoryIcon"], {}, void 0, false, {
            fileName: "[project]/lib/constant.tsx",
            lineNumber: 26,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0))
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/supabase.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "supabase",
    ()=>supabase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$module$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/module/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constant$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/constant.tsx [app-client] (ecmascript)");
;
;
const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$module$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constant$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabaseUrl"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constant$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabaseKey"]);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/services/ollamaService.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generateItinerary",
    ()=>generateItinerary
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const OLLAMA_BASE_URL = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.OLLAMA_BASE_URL || "http://localhost:11434";
const MODEL_NAME = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.OLLAMA_MODEL || "qwen2.5:7b";
async function generateItinerary(tripDetails) {
    const prompt = createItineraryPrompt(tripDetails);
    try {
        const response = await fetch(`${OLLAMA_BASE_URL}/api/generate`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: MODEL_NAME,
                prompt,
                stream: false,
                format: "json"
            })
        });
        if (!response.ok) {
            throw new Error(`Ollama API error: ${response.status}`);
        }
        const data = await response.json();
        return JSON.parse(data.response);
    } catch (error) {
        console.error("Ollama generation failed:", error);
        throw new Error("Failed to generate itinerary with Ollama");
    }
}
function createItineraryPrompt(details) {
    return `Create a detailed travel itinerary in JSON format for:
- Destination: ${details.destination}
- Dates: ${details.startDate} to ${details.endDate}
- People: ${details.personCount}
- Budget: ₹${details.budget}
- Activities: ${details.activities.join(", ")}

Return JSON with this exact structure:
{
  "title": "Trip title",
  "days": [
    {
      "day": 1,
      "date": "YYYY-MM-DD",
      "activities": [
        {
          "time": "9:00 AM",
          "title": "Activity name",
          "description": "Detailed description",
          "travel_time_to_next": "15 minutes",
          "booking_type": "hotel|restaurant|activity|taxi",
          "location": {"lat": 0, "lng": 0}
        }
      ]
    }
  ]
}`;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/services/historyService.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/services/pdfService.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/stores/ai-store.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAIStore",
    ()=>useAIStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
;
const useAIStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])((set)=>({
        responses: [],
        currentResponse: null,
        addResponse: (response)=>set((state)=>({
                    responses: [
                        response,
                        ...state.responses
                    ]
                })),
        setCurrentResponse: (response)=>set({
                currentResponse: response
            }),
        updateResponse: (id, updates)=>set((state)=>({
                    responses: state.responses.map((r)=>r.id === id ? {
                            ...r,
                            ...updates
                        } : r)
                }))
    }));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/hooks/use-ai.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAIGenerate",
    ()=>useAIGenerate,
    "useAIModels",
    ()=>useAIModels
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/useMutation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$stores$2f$ai$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/stores/ai-store.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
;
;
const generateAIResponse = async (request)=>{
    const response = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            ...request,
            stream: false
        })
    });
    if (!response.ok) throw new Error('AI request failed');
    return response.json();
};
const useAIGenerate = ()=>{
    _s();
    const { addResponse, updateResponse } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$stores$2f$ai$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAIStore"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: generateAIResponse,
        onMutate: {
            "useAIGenerate.useMutation": (variables)=>{
                const id = Date.now().toString();
                const newResponse = {
                    id,
                    prompt: variables.prompt,
                    response: '',
                    timestamp: Date.now(),
                    isLoading: true
                };
                addResponse(newResponse);
                return {
                    id
                };
            }
        }["useAIGenerate.useMutation"],
        onSuccess: {
            "useAIGenerate.useMutation": (data, variables, context)=>{
                if (context?.id) {
                    updateResponse(context.id, {
                        response: data.response,
                        isLoading: false
                    });
                }
            }
        }["useAIGenerate.useMutation"],
        onError: {
            "useAIGenerate.useMutation": (error, variables, context)=>{
                if (context?.id) {
                    updateResponse(context.id, {
                        response: 'Error generating response',
                        isLoading: false
                    });
                }
            }
        }["useAIGenerate.useMutation"]
    });
};
_s(useAIGenerate, "FTiBkgAOw4ieNBAEvNXT+m35vE4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$stores$2f$ai$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAIStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"]
    ];
});
const useAIModels = ()=>{
    _s1();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            'ai-models'
        ],
        queryFn: {
            "useAIModels.useQuery": async ()=>{
                const response = await fetch('http://localhost:11434/api/tags');
                if (!response.ok) throw new Error('Failed to fetch models');
                return response.json();
            }
        }["useAIModels.useQuery"]
    });
};
_s1(useAIModels, "4ZpngI1uv+Uo3WQHEZmTQ5FNM+k=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/stores/history-store.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useHistoryStore",
    ()=>useHistoryStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/supabase.ts [app-client] (ecmascript)");
;
;
const useHistoryStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])((set, get)=>({
        history: [],
        isLoading: false,
        fetchHistory: async ()=>{
            set({
                isLoading: true
            });
            try {
                const { data: { user } } = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].auth.getUser();
                if (!user) return;
                const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('trip_history').select('*').eq('user_id', user.id).order('created_at', {
                    ascending: false
                });
                if (error) throw error;
                set({
                    history: data || []
                });
            } catch (error) {
                console.error('Error fetching history:', error);
            } finally{
                set({
                    isLoading: false
                });
            }
        },
        saveTrip: async (tripData)=>{
            try {
                const { data: { user } } = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].auth.getUser();
                if (!user) throw new Error('User not authenticated');
                const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('trip_history').insert([
                    {
                        ...tripData,
                        user_id: user.id
                    }
                ]).select().single();
                if (error) throw error;
                set((state)=>({
                        history: [
                            data,
                            ...state.history
                        ]
                    }));
            } catch (error) {
                console.error('Error saving trip:', error);
            }
        },
        deleteTrip: async (id)=>{
            try {
                const { error } = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('trip_history').delete().eq('id', id);
                if (error) throw error;
                set((state)=>({
                        history: state.history.filter((item)=>item.id !== id)
                    }));
            } catch (error) {
                console.error('Error deleting trip:', error);
            }
        }
    }));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/types/index.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/LazyComponent.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
;
const LazyComponent = ({ component: Component, fallback = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
    className: "animate-pulse bg-muted rounded h-32"
}, void 0, false, {
    fileName: "[project]/components/LazyComponent.tsx",
    lineNumber: 13,
    columnNumber: 14
}, ("TURBOPACK compile-time value", void 0)), condition = true, children, ...props })=>{
    if (!condition) {
        return children || null;
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
        fallback: fallback,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Component, {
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
_c = LazyComponent;
const __TURBOPACK__default__export__ = LazyComponent;
var _c;
__turbopack_context__.k.register(_c, "LazyComponent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PlaneIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plane.js [app-client] (ecmascript) <export default as PlaneIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/supabase.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$ollamaService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/services/ollamaService.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$historyService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/services/historyService.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$pdfService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/services/pdfService.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$hooks$2f$use$2d$ai$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/hooks/use-ai.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$stores$2f$history$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/stores/history-store.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$state$2d$banner$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/state-banner.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dayjs$2f$dayjs$2e$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/dayjs/dayjs.min.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/types/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LazyComponent$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/LazyComponent.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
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
const ItineraryDisplay = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["lazy"])(_c = ()=>__turbopack_context__.A("[project]/components/ItineraryDisplay.tsx [app-client] (ecmascript, async loader)"));
_c1 = ItineraryDisplay;
const TripForm = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["lazy"])(_c2 = ()=>__turbopack_context__.A("[project]/components/TripForm.tsx [app-client] (ecmascript, async loader)"));
_c3 = TripForm;
const Home = ()=>{
    _s();
    const [tripDetails, setTripDetails] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        destination: "Goa, India",
        startDate: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dayjs$2f$dayjs$2e$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])().format("YYYY-MM-DD").toString(),
        endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        personCount: 2,
        activities: [
            __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["availableActivities"][0],
            __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["availableActivities"][2]
        ],
        mapPins: [],
        budget: 50000,
        searchRadius: 10
    });
    const [itinerary, setItinerary] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const { mutate: generateAI, isPending: isAILoading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$hooks$2f$use$2d$ai$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAIGenerate"])();
    const [modalContent, setModalContent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [view] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("planner");
    const [selectedHistoryItem] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [_user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // const [showAuthModal, setShowAuthModal] = useState(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Home.useEffect": ()=>{
            // Check for existing session
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].auth.getSession().then({
                "Home.useEffect": ({ data: { session } })=>{
                    setUser(session?.user ?? null);
                }
            }["Home.useEffect"]);
            // Listen for auth changes
            const { data: { subscription } } = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].auth.onAuthStateChange({
                "Home.useEffect": (_event, session)=>{
                    setUser(session?.user ?? null);
                }
            }["Home.useEffect"]);
            return ({
                "Home.useEffect": ()=>subscription.unsubscribe()
            })["Home.useEffect"];
        }
    }["Home.useEffect"], []);
    const itineraryRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const handleFormChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Home.useCallback[handleFormChange]": (newDetails)=>{
            setTripDetails({
                "Home.useCallback[handleFormChange]": (prev)=>({
                        ...prev,
                        ...newDetails
                    })
            }["Home.useCallback[handleFormChange]"]);
        }
    }["Home.useCallback[handleFormChange]"], []);
    console.log("tripDetails", tripDetails);
    const handleGeneratePlan = async ()=>{
        setIsLoading(true);
        setError(null);
        setItinerary(null);
        try {
            const plan = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$ollamaService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateItinerary"])(tripDetails);
            setItinerary(plan);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$historyService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveItinerary"])(plan);
            // Save to user history
            const { saveTrip } = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$stores$2f$history$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHistoryStore"].getState();
            await saveTrip({
                destination: tripDetails.destination,
                start_date: tripDetails.startDate,
                end_date: tripDetails.endDate,
                person_count: tripDetails.personCount,
                budget: tripDetails.budget,
                activities: tripDetails.activities,
                itinerary: plan
            });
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
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$pdfService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generatePdf"])(itineraryRef.current, currentPlan?.title || "Trip-Plan");
        }
    };
    const handleSendEmail = ()=>{
        const currentPlan = view === "history-detail" ? selectedHistoryItem : itinerary;
        const email = prompt("Please enter your email to send the itinerary:");
        if (email) {
            alert(`A PDF of your itinerary for "${currentPlan?.title}" will be sent to ${email}. (This is a simulation)`);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in h-auto",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "lg:col-span-4 xl:col-span-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LazyComponent$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    component: TripForm,
                    fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "h-96 bg-card border rounded-lg animate-pulse"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 138,
                        columnNumber: 13
                    }, void 0),
                    tripDetails: tripDetails,
                    onDetailsChange: handleFormChange,
                    onSubmit: handleGeneratePlan,
                    isLoading: isLoading
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 135,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 134,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "lg:col-span-8 xl:col-span-9 bg-card border border-border rounded-lg p-6 min-h-[600px] flex flex-col",
                children: [
                    isLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$state$2d$banner$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SpinnerEmpty"], {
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
                        lineNumber: 149,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$state$2d$banner$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ErrorEmpty"], {
                        title: "Oops! Something went wrong.",
                        description: error || "Please try again later."
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 168,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    itinerary && !isLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LazyComponent$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        component: ItineraryDisplay,
                        condition: !!itinerary && !isLoading,
                        fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-96 animate-pulse bg-muted rounded"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 177,
                            columnNumber: 23
                        }, void 0),
                        ref: itineraryRef,
                        plan: itinerary,
                        onBooking: handleBooking,
                        onDownloadPdf: handleDownloadPdf,
                        onSendEmail: handleSendEmail
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 174,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    !isLoading && !error && !itinerary && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$state$2d$banner$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmptyMuted"], {
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PlaneIcon$3e$__["PlaneIcon"], {
                            className: "text-blue-500"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 187,
                            columnNumber: 19
                        }, void 0),
                        title: "Your Itinerary Awaits",
                        description: "Fill in your travel details on the left and click 'Generate Plan' to let our AI create a personalized journey just for you."
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 186,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 147,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 133,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Home, "epyFtYyrSsU97D7Bvu5PXr/1RDg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$hooks$2f$use$2d$ai$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAIGenerate"]
    ];
});
_c4 = Home;
const __TURBOPACK__default__export__ = Home;
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "ItineraryDisplay$lazy");
__turbopack_context__.k.register(_c1, "ItineraryDisplay");
__turbopack_context__.k.register(_c2, "TripForm$lazy");
__turbopack_context__.k.register(_c3, "TripForm");
__turbopack_context__.k.register(_c4, "Home");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_a63d9ba4._.js.map