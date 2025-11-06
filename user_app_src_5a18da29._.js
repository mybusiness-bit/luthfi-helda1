(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/user/app/src/components/sections/invitation-overlay.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/user/app/node_modules/lucide-react/dist/esm/icons/mail.js [app-client] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const laceBorderUrl = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c5b728e6-42aa-48bd-9e48-b595e9287580-zamza-my-id/assets/images/HEADBROWN4-1.png";
const coverImage = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/DSCF3591-1762343993479.JPG";
const InvitationOverlay = ({ onOpen })=>{
    _s();
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const guestName = searchParams.get("nama") || "Nama Tamu";
    const handleOpenInvitation = ()=>{
        setIsOpen(true);
        // Trigger music play and remove overlay
        setTimeout(()=>{
            onOpen();
        }, 300);
    };
    if (isOpen) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-orchids-id": "src/components/sections/invitation-overlay.tsx:31:4",
        "data-orchids-name": "div",
        className: "fixed inset-0 z-[100] bg-background flex items-center justify-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/invitation-overlay.tsx:33:6",
                "data-orchids-name": "div",
                className: "absolute inset-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        "data-orchids-id": "src/components/sections/invitation-overlay.tsx:34:8@coverImage",
                        "data-orchids-name": "img",
                        src: coverImage,
                        alt: "Wedding invitation cover",
                        fill: true,
                        className: "object-cover",
                        unoptimized: true,
                        priority: true
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/invitation-overlay.tsx",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src/components/sections/invitation-overlay.tsx:42:8",
                        "data-orchids-name": "div",
                        className: "absolute inset-0 bg-black/50"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/invitation-overlay.tsx",
                        lineNumber: 42,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/user/app/src/components/sections/invitation-overlay.tsx",
                lineNumber: 33,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                "data-orchids-id": "src/components/sections/invitation-overlay.tsx:46:6@laceBorderUrl",
                "data-orchids-name": "img",
                src: laceBorderUrl,
                alt: "Decorative lace border",
                width: 1539,
                height: 320,
                className: "absolute top-0 left-0 w-full z-10",
                unoptimized: true,
                priority: true
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/invitation-overlay.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                "data-orchids-id": "src/components/sections/invitation-overlay.tsx:55:6@laceBorderUrl",
                "data-orchids-name": "img",
                src: laceBorderUrl,
                alt: "Decorative lace border",
                width: 1539,
                height: 320,
                className: "absolute bottom-0 left-0 w-full z-10 transform scale-y-[-1]",
                unoptimized: true
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/invitation-overlay.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/invitation-overlay.tsx:65:6",
                "data-orchids-name": "div",
                className: "relative z-20 text-center px-6 max-w-md",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src/components/sections/invitation-overlay.tsx:66:8",
                        "data-orchids-name": "div",
                        className: "mb-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                "data-orchids-id": "src/components/sections/invitation-overlay.tsx:67:10",
                                "data-orchids-name": "h2",
                                className: "font-cormorant text-3xl font-medium text-cream-white mb-2",
                                children: "The Wedding Of"
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/invitation-overlay.tsx",
                                lineNumber: 67,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                "data-orchids-id": "src/components/sections/invitation-overlay.tsx:70:10",
                                "data-orchids-name": "h1",
                                className: "font-imperial text-6xl sm:text-7xl text-cream-white my-4",
                                children: "Luthfi & Helda"
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/invitation-overlay.tsx",
                                lineNumber: 70,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                "data-orchids-id": "src/components/sections/invitation-overlay.tsx:73:10",
                                "data-orchids-name": "p",
                                className: "font-inria text-lg text-cream-white/90 tracking-wider",
                                children: "Kamis, 23 Januari 2026"
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/invitation-overlay.tsx",
                                lineNumber: 73,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/user/app/src/components/sections/invitation-overlay.tsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src/components/sections/invitation-overlay.tsx:78:8",
                        "data-orchids-name": "div",
                        className: "mb-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                "data-orchids-id": "src/components/sections/invitation-overlay.tsx:79:10",
                                "data-orchids-name": "p",
                                className: "font-inria text-sm text-cream-white/80 mb-2",
                                children: "Kepada Yth."
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/invitation-overlay.tsx",
                                lineNumber: 79,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                "data-orchids-id": "src/components/sections/invitation-overlay.tsx:82:10",
                                "data-orchids-name": "p",
                                className: "font-imperial text-3xl text-cream-white",
                                children: guestName
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/invitation-overlay.tsx",
                                lineNumber: 82,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/user/app/src/components/sections/invitation-overlay.tsx",
                        lineNumber: 78,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        "data-orchids-id": "src/components/sections/invitation-overlay.tsx:87:8@handleOpenInvitation",
                        "data-orchids-name": "button",
                        onClick: handleOpenInvitation,
                        className: "group relative inline-flex items-center gap-2 bg-primary text-primary-foreground font-roboto px-8 py-3 rounded-md text-base hover:bg-primary/90 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                                "data-orchids-id": "src/components/sections/invitation-overlay.tsx:91:10",
                                "data-orchids-name": "Mail",
                                className: "w-5 h-5"
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/invitation-overlay.tsx",
                                lineNumber: 91,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "data-orchids-id": "src/components/sections/invitation-overlay.tsx:92:10",
                                "data-orchids-name": "span",
                                children: "Buka Undangan"
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/invitation-overlay.tsx",
                                lineNumber: 92,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/user/app/src/components/sections/invitation-overlay.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        "data-orchids-id": "src/components/sections/invitation-overlay.tsx:95:8",
                        "data-orchids-name": "p",
                        className: "font-inria text-xs text-cream-white/70 mt-6",
                        children: "Mohon maaf apabila ada kesalahan penulisan nama/gelar"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/invitation-overlay.tsx",
                        lineNumber: 95,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/user/app/src/components/sections/invitation-overlay.tsx",
                lineNumber: 65,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/user/app/src/components/sections/invitation-overlay.tsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
};
_s(InvitationOverlay, "GIlbOyEay0SPzFHT5dWHoIk/czY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"]
    ];
});
_c = InvitationOverlay;
const __TURBOPACK__default__export__ = InvitationOverlay;
var _c;
__turbopack_context__.k.register(_c, "InvitationOverlay");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/user/app/src/components/sections/hero-invitation.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__ = __turbopack_context__.i("[project]/user/app/node_modules/lucide-react/dist/esm/icons/calendar.js [app-client] (ecmascript) <export default as Calendar>");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const invitationImages = [
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/DSCF3591-1762343993479.JPG",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/DSCF3620-1762343986131.JPG"
];
const cardImage = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/DSCF3636-1762343993433.JPG";
const laceBorderUrl = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c5b728e6-42aa-48bd-9e48-b595e9287580-zamza-my-id/assets/images/HEADBROWN4-1.png";
const CountdownTimer = ()=>{
    _s();
    const calculateTimeLeft = ()=>{
        const difference = +new Date("2026-01-23T13:00:00") - +new Date();
        let timeLeft;
        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor(difference / (1000 * 60 * 60) % 24),
                minutes: Math.floor(difference / 1000 / 60 % 60),
                seconds: Math.floor(difference / 1000 % 60)
            };
        } else {
            timeLeft = {
                days: 0,
                hours: 0,
                minutes: 0,
                seconds: 0
            };
        }
        return timeLeft;
    };
    const [timeLeft, setTimeLeft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(calculateTimeLeft());
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CountdownTimer.useEffect": ()=>{
            const timer = setInterval({
                "CountdownTimer.useEffect.timer": ()=>{
                    setTimeLeft(calculateTimeLeft());
                }
            }["CountdownTimer.useEffect.timer"], 1000);
            return ({
                "CountdownTimer.useEffect": ()=>clearInterval(timer)
            })["CountdownTimer.useEffect"];
        }
    }["CountdownTimer.useEffect"], []);
    const timerComponents = [
        {
            label: 'Hari',
            value: timeLeft.days
        },
        {
            label: 'Jam',
            value: timeLeft.hours
        },
        {
            label: 'Menit',
            value: timeLeft.minutes
        },
        {
            label: 'Detik',
            value: timeLeft.seconds
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-orchids-id": "src/components/sections/hero-invitation.tsx:58:4",
        "data-orchids-name": "div",
        className: "flex justify-center gap-3 sm:gap-4",
        children: timerComponents.map(({ label, value })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/hero-invitation.tsx:60:8",
                "data-orchids-name": "div",
                className: "text-center w-[70px] h-[70px] flex flex-col justify-center items-center bg-card border border-border rounded-lg",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "data-orchids-id": "src/components/sections/hero-invitation.tsx:61:10",
                        "data-orchids-name": "span",
                        className: "text-[32px] font-cormorant font-semibold text-muted-foreground",
                        children: value !== undefined ? value : '0'
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                        lineNumber: 61,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "data-orchids-id": "src/components/sections/hero-invitation.tsx:64:10",
                        "data-orchids-name": "span",
                        className: "text-xs uppercase font-inria text-muted-foreground",
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                        lineNumber: 64,
                        columnNumber: 11
                    }, this)
                ]
            }, label, true, {
                fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                lineNumber: 60,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
        lineNumber: 58,
        columnNumber: 5
    }, this);
};
_s(CountdownTimer, "2yD7J9BRKO6eNclZT/dCzRz3Fpg=");
_c = CountdownTimer;
const Slideshow = ()=>{
    _s1();
    const [current, setCurrent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Slideshow.useEffect": ()=>{
            const timer = setInterval({
                "Slideshow.useEffect.timer": ()=>{
                    setCurrent({
                        "Slideshow.useEffect.timer": (prev)=>prev === invitationImages.length - 1 ? 0 : prev + 1
                    }["Slideshow.useEffect.timer"]);
                }
            }["Slideshow.useEffect.timer"], 1250 + 2250);
            return ({
                "Slideshow.useEffect": ()=>clearInterval(timer)
            })["Slideshow.useEffect"];
        }
    }["Slideshow.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-orchids-id": "src/components/sections/hero-invitation.tsx:84:8",
        "data-orchids-name": "div",
        className: "absolute inset-0",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                "data-orchids-id": "src/components/sections/hero-invitation.tsx:85:10",
                "data-orchids-name": "style",
                children: `
            @keyframes kenburns-in {
              from { transform: scale(1); }
              to { transform: scale(1.1); }
            }
            .animate-ken-burns-in {
              animation: kenburns-in 7s ease-out forwards;
            }
          `
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                lineNumber: 85,
                columnNumber: 11
            }, this),
            invitationImages.map((image, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "data-map-index": index,
                    "data-orchids-id": "src/components/sections/hero-invitation.tsx:95:12@invitationImages",
                    "data-orchids-name": "div",
                    className: `absolute inset-0 bg-cover bg-center transition-opacity duration-[2250ms] ${index === current ? 'opacity-100 animate-ken-burns-in' : 'opacity-0'}`,
                    style: {
                        backgroundImage: `url(${image})`
                    }
                }, index, false, {
                    fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                    lineNumber: 95,
                    columnNumber: 13
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
        lineNumber: 84,
        columnNumber: 9
    }, this);
};
_s1(Slideshow, "Ce5S7Zpl2S4YgGoPn+G4m52qKq8=");
_c1 = Slideshow;
const HeroInvitation = ()=>{
    _s2();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const guestName = searchParams.get('nama') || 'Nama Tamu';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-orchids-id": "src/components/sections/hero-invitation.tsx:112:4",
        "data-orchids-name": "div",
        className: "flex flex-col lg:flex-row w-full bg-background",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/hero-invitation.tsx:114:6",
                "data-orchids-name": "div",
                className: "relative lg:sticky lg:top-0 lg:w-1/2 w-full h-[90vh] lg:h-screen flex flex-col justify-center items-center overflow-hidden text-center text-cream-white p-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Slideshow, {
                        "data-orchids-id": "src/components/sections/hero-invitation.tsx:115:8",
                        "data-orchids-name": "Slideshow"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                        lineNumber: 115,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src/components/sections/hero-invitation.tsx:116:8",
                        "data-orchids-name": "div",
                        className: "absolute inset-0 bg-black/30"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                        lineNumber: 116,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        "data-orchids-id": "src/components/sections/hero-invitation.tsx:118:8@laceBorderUrl",
                        "data-orchids-name": "img",
                        src: laceBorderUrl,
                        alt: "Decorative lace border",
                        width: 1539,
                        height: 320,
                        className: "absolute top-0 left-0 w-full z-10",
                        unoptimized: true,
                        priority: true
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                        lineNumber: 118,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src/components/sections/hero-invitation.tsx:120:8",
                        "data-orchids-name": "div",
                        className: "relative z-20 flex flex-col items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                "data-orchids-id": "src/components/sections/hero-invitation.tsx:121:10",
                                "data-orchids-name": "h2",
                                className: "font-cormorant text-[32px] font-medium leading-tight",
                                children: "Your Are Invited!"
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                                lineNumber: 121,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                "data-orchids-id": "src/components/sections/hero-invitation.tsx:122:10",
                                "data-orchids-name": "p",
                                className: "font-inria text-base mt-8",
                                children: "Dear :"
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                                lineNumber: 122,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                "data-orchids-id": "src/components/sections/hero-invitation.tsx:123:10",
                                "data-orchids-name": "p",
                                className: "font-imperial text-5xl my-2 text-cream-white",
                                children: guestName
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                                lineNumber: 123,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                "data-orchids-id": "src/components/sections/hero-invitation.tsx:124:10",
                                "data-orchids-name": "p",
                                className: "font-inria text-sm max-w-xs",
                                children: "Please be a part of our happiest moment"
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                                lineNumber: 124,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                        lineNumber: 120,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        "data-orchids-id": "src/components/sections/hero-invitation.tsx:127:8@laceBorderUrl",
                        "data-orchids-name": "img",
                        src: laceBorderUrl,
                        alt: "Decorative lace border",
                        width: 1539,
                        height: 320,
                        className: "absolute bottom-0 left-0 w-full z-10 transform scale-y-[-1]",
                        unoptimized: true
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                        lineNumber: 127,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                lineNumber: 114,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/hero-invitation.tsx:131:6",
                "data-orchids-name": "div",
                className: "lg:w-1/2 w-full flex flex-col",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src/components/sections/hero-invitation.tsx:133:8",
                        "data-orchids-name": "div",
                        className: "relative flex-1 flex flex-col justify-center items-center text-center p-8 bg-foreground text-cream-white min-h-[50vh]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                "data-orchids-id": "src/components/sections/hero-invitation.tsx:134:10@cardImage",
                                "data-orchids-name": "img",
                                src: cardImage,
                                alt: "Yogi & Ely",
                                layout: "fill",
                                objectFit: "cover",
                                className: "opacity-30",
                                unoptimized: true
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                                lineNumber: 134,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src/components/sections/hero-invitation.tsx:135:10",
                                "data-orchids-name": "div",
                                className: "absolute inset-0 bg-black/50"
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                                lineNumber: 135,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src/components/sections/hero-invitation.tsx:136:10",
                                "data-orchids-name": "div",
                                className: "relative z-10",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        "data-orchids-id": "src/components/sections/hero-invitation.tsx:137:12",
                                        "data-orchids-name": "h3",
                                        className: "font-cormorant text-2xl font-light tracking-wider",
                                        children: "The Wedding Of"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                                        lineNumber: 137,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        "data-orchids-id": "src/components/sections/hero-invitation.tsx:138:12",
                                        "data-orchids-name": "h1",
                                        className: "font-imperial text-7xl my-4",
                                        children: "Luthfi & Helda"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                                        lineNumber: 138,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-orchids-id": "src/components/sections/hero-invitation.tsx:139:12",
                                        "data-orchids-name": "p",
                                        className: "font-inria text-lg tracking-wider",
                                        children: "Kamis, 23 Januari 2026"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                                        lineNumber: 139,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                                lineNumber: 136,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                        lineNumber: 133,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src/components/sections/hero-invitation.tsx:144:8",
                        "data-orchids-name": "div",
                        className: "bg-card text-foreground p-8 md:p-12 text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                "data-orchids-id": "src/components/sections/hero-invitation.tsx:145:10",
                                "data-orchids-name": "h4",
                                className: "font-cormorant text-2xl text-muted-foreground mb-6",
                                children: "Wedding Day"
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                                lineNumber: 145,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CountdownTimer, {
                                "data-orchids-id": "src/components/sections/hero-invitation.tsx:146:10",
                                "data-orchids-name": "CountdownTimer"
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                                lineNumber: 146,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                "data-orchids-id": "src/components/sections/hero-invitation.tsx:147:10",
                                "data-orchids-name": "a",
                                href: "#event",
                                className: "mt-8 inline-flex items-center bg-primary text-primary-foreground font-roboto px-8 py-3 rounded-md text-sm hover:bg-primary/90 transition-colors shadow-lg",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"], {
                                        "data-orchids-id": "src/components/sections/hero-invitation.tsx:148:12",
                                        "data-orchids-name": "Calendar",
                                        className: "mr-2 h-4 w-4"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                                        lineNumber: 148,
                                        columnNumber: 13
                                    }, this),
                                    "Save The Date"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                                lineNumber: 147,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                        lineNumber: 144,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
                lineNumber: 131,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/user/app/src/components/sections/hero-invitation.tsx",
        lineNumber: 112,
        columnNumber: 5
    }, this);
};
_s2(HeroInvitation, "a+DZx9DY26Zf8FVy1bxe3vp9l1w=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"]
    ];
});
_c2 = HeroInvitation;
const __TURBOPACK__default__export__ = HeroInvitation;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "CountdownTimer");
__turbopack_context__.k.register(_c1, "Slideshow");
__turbopack_context__.k.register(_c2, "HeroInvitation");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/user/app/src/components/sections/wedding-header.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarCheck$3e$__ = __turbopack_context__.i("[project]/user/app/node_modules/lucide-react/dist/esm/icons/calendar-check.js [app-client] (ecmascript) <export default as CalendarCheck>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const CountdownUnit = ({ value, label })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-orchids-id": "src/components/sections/wedding-header.tsx:8:2",
        "data-orchids-name": "div",
        className: "flex flex-col items-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/wedding-header.tsx:9:4",
                "data-orchids-name": "div",
                className: "border border-border rounded-lg w-[70px] h-[70px] flex items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    "data-orchids-id": "src/components/sections/wedding-header.tsx:10:6",
                    "data-orchids-name": "p",
                    className: "font-cormorant font-medium text-[40px] leading-none text-foreground",
                    children: value
                }, void 0, false, {
                    fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                    lineNumber: 10,
                    columnNumber: 7
                }, this)
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                lineNumber: 9,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "data-orchids-id": "src/components/sections/wedding-header.tsx:12:4",
                "data-orchids-name": "span",
                className: "font-inria text-[13px] text-foreground mt-2",
                children: label
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                lineNumber: 12,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
        lineNumber: 8,
        columnNumber: 3
    }, this);
_c = CountdownUnit;
const WeddingHeader = ()=>{
    _s();
    const images = [
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/DSCF3623-1762343987758.JPG",
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/DSCF3627-1762343964623.JPG"
    ];
    const [currentImageIndex, setCurrentImageIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WeddingHeader.useEffect": ()=>{
            const interval = setInterval({
                "WeddingHeader.useEffect.interval": ()=>{
                    setCurrentImageIndex({
                        "WeddingHeader.useEffect.interval": (prevIndex)=>(prevIndex + 1) % images.length
                    }["WeddingHeader.useEffect.interval"]);
                }
            }["WeddingHeader.useEffect.interval"], 3500);
            return ({
                "WeddingHeader.useEffect": ()=>clearInterval(interval)
            })["WeddingHeader.useEffect"];
        }
    }["WeddingHeader.useEffect"], [
        images.length
    ]);
    const calculateTimeLeft = ()=>{
        const weddingDate = new Date("2026-01-23T13:00:00").getTime();
        const now = new Date().getTime();
        const difference = weddingDate - now;
        let timeLeft = {
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0
        };
        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor(difference / (1000 * 60 * 60) % 24),
                minutes: Math.floor(difference / 1000 / 60 % 60),
                seconds: Math.floor(difference / 1000 % 60)
            };
        }
        return timeLeft;
    };
    const [timeLeft, setTimeLeft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(calculateTimeLeft());
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WeddingHeader.useEffect": ()=>{
            const timer = setTimeout({
                "WeddingHeader.useEffect.timer": ()=>{
                    setTimeLeft(calculateTimeLeft());
                }
            }["WeddingHeader.useEffect.timer"], 1000);
            return ({
                "WeddingHeader.useEffect": ()=>clearTimeout(timer)
            })["WeddingHeader.useEffect"];
        }
    }["WeddingHeader.useEffect"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-orchids-id": "src/components/sections/wedding-header.tsx:60:4",
        "data-orchids-name": "div",
        className: "mx-auto max-w-[720px] px-5",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "data-orchids-id": "src/components/sections/wedding-header.tsx:61:6",
            "data-orchids-name": "div",
            className: "bg-[#F5E6D3] rounded-[10px] shadow-[0_4px_12px_rgba(0,0,0,0.1)]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    "data-orchids-id": "src/components/sections/wedding-header.tsx:62:8",
                    "data-orchids-name": "img",
                    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c5b728e6-42aa-48bd-9e48-b595e9287580-zamza-my-id/assets/images/HEADBROWN4-1.png",
                    alt: "Decorative lace border",
                    width: 1539,
                    height: 320,
                    className: "w-full h-auto",
                    priority: true
                }, void 0, false, {
                    fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                    lineNumber: 62,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "data-orchids-id": "src/components/sections/wedding-header.tsx:70:8",
                    "data-orchids-name": "div",
                    className: "px-3 pt-3 pb-6 md:px-6 md:pt-6 md:pb-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "data-orchids-id": "src/components/sections/wedding-header.tsx:71:10",
                            "data-orchids-name": "div",
                            className: "relative rounded-[10px] overflow-hidden min-h-[400px]",
                            children: [
                                images.map((src, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-map-index": index,
                                        "data-orchids-id": "src/components/sections/wedding-header.tsx:73:14@images",
                                        "data-orchids-name": "div",
                                        className: "absolute inset-0 w-full h-full",
                                        style: {
                                            transition: "transform 2250ms ease-in-out",
                                            transform: `translateX(${(index - currentImageIndex) * 100}%)`
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            "data-map-index": index,
                                            "data-orchids-id": "src/components/sections/wedding-header.tsx:81:16@images",
                                            "data-orchids-name": "img",
                                            src: src,
                                            alt: `Couple photo ${index + 1}`,
                                            fill: true,
                                            className: "object-cover",
                                            sizes: "(max-width: 768px) 100vw, 720px",
                                            priority: index === 0
                                        }, void 0, false, {
                                            fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                                            lineNumber: 81,
                                            columnNumber: 17
                                        }, this)
                                    }, src, false, {
                                        fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                                        lineNumber: 73,
                                        columnNumber: 15
                                    }, this)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    "data-orchids-id": "src/components/sections/wedding-header.tsx:91:12",
                                    "data-orchids-name": "div",
                                    className: "absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/40 p-8 text-center text-white",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            "data-orchids-id": "src/components/sections/wedding-header.tsx:92:14",
                                            "data-orchids-name": "p",
                                            className: "font-lora text-[20px] text-shadow-[0_2px_4px_rgba(0,0,0,0.5)]",
                                            children: "The Wedding Of"
                                        }, void 0, false, {
                                            fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                                            lineNumber: 92,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            "data-orchids-id": "src/components/sections/wedding-header.tsx:95:14",
                                            "data-orchids-name": "h1",
                                            className: "font-imperial my-2 text-[80px] leading-none text-white text-shadow-[0_2px_4px_rgba(0,0,0,0.5)]",
                                            children: "Luthfi & Helda"
                                        }, void 0, false, {
                                            fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                                            lineNumber: 95,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            "data-orchids-id": "src/components/sections/wedding-header.tsx:98:14",
                                            "data-orchids-name": "p",
                                            className: "font-lora text-base text-shadow-[0_2px_4px_rgba(0,0,0,0.5)]",
                                            children: "Kamis, 23 Januari 2026"
                                        }, void 0, false, {
                                            fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                                            lineNumber: 98,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                                    lineNumber: 91,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                            lineNumber: 71,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "data-orchids-id": "src/components/sections/wedding-header.tsx:104:10",
                            "data-orchids-name": "div",
                            className: "pt-10 text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    "data-orchids-id": "src/components/sections/wedding-header.tsx:105:12",
                                    "data-orchids-name": "p",
                                    className: "font-cormorant text-[30px] text-[#4A3425] mb-6",
                                    children: "Wedding Day"
                                }, void 0, false, {
                                    fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                                    lineNumber: 105,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    "data-orchids-id": "src/components/sections/wedding-header.tsx:108:12",
                                    "data-orchids-name": "div",
                                    className: "flex justify-center gap-2.5 sm:gap-4 md:gap-5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CountdownUnit, {
                                            "data-orchids-id": "src/components/sections/wedding-header.tsx:109:14",
                                            "data-orchids-name": "CountdownUnit",
                                            value: timeLeft.days,
                                            label: "Hari"
                                        }, void 0, false, {
                                            fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                                            lineNumber: 109,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CountdownUnit, {
                                            "data-orchids-id": "src/components/sections/wedding-header.tsx:110:14",
                                            "data-orchids-name": "CountdownUnit",
                                            value: timeLeft.hours,
                                            label: "Jam"
                                        }, void 0, false, {
                                            fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                                            lineNumber: 110,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CountdownUnit, {
                                            "data-orchids-id": "src/components/sections/wedding-header.tsx:111:14",
                                            "data-orchids-name": "CountdownUnit",
                                            value: timeLeft.minutes,
                                            label: "Menit"
                                        }, void 0, false, {
                                            fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                                            lineNumber: 111,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CountdownUnit, {
                                            "data-orchids-id": "src/components/sections/wedding-header.tsx:112:14",
                                            "data-orchids-name": "CountdownUnit",
                                            value: timeLeft.seconds,
                                            label: "Detik"
                                        }, void 0, false, {
                                            fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                                            lineNumber: 112,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                                    lineNumber: 108,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    "data-orchids-id": "src/components/sections/wedding-header.tsx:115:12",
                                    "data-orchids-name": "div",
                                    className: "mt-8",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        "data-orchids-id": "src/components/sections/wedding-header.tsx:116:14",
                                        "data-orchids-name": "a",
                                        href: "#event",
                                        className: "inline-flex items-center justify-center gap-2.5 rounded-[5px] bg-primary px-7 py-3 font-roboto text-sm font-medium text-dark-brown transition-colors hover:bg-primary/90",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "data-orchids-id": "src/components/sections/wedding-header.tsx:120:16",
                                                "data-orchids-name": "span",
                                                className: "tracking-wide",
                                                children: "Save The Date"
                                            }, void 0, false, {
                                                fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                                                lineNumber: 120,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarCheck$3e$__["CalendarCheck"], {
                                                "data-orchids-id": "src/components/sections/wedding-header.tsx:121:16",
                                                "data-orchids-name": "CalendarCheck",
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                                                lineNumber: 121,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                                        lineNumber: 116,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                                    lineNumber: 115,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                            lineNumber: 104,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                    lineNumber: 70,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    "data-orchids-id": "src/components/sections/wedding-header.tsx:126:8",
                    "data-orchids-name": "img",
                    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c5b728e6-42aa-48bd-9e48-b595e9287580-zamza-my-id/assets/images/HEADBROWN4-1.png",
                    alt: "Decorative lace border",
                    width: 1539,
                    height: 320,
                    className: "h-auto w-full rotate-180"
                }, void 0, false, {
                    fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
                    lineNumber: 126,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
            lineNumber: 61,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/user/app/src/components/sections/wedding-header.tsx",
        lineNumber: 60,
        columnNumber: 5
    }, this);
};
_s(WeddingHeader, "zTz9fJOxoSKyP90YHUpkMwQgfeY=");
_c1 = WeddingHeader;
const __TURBOPACK__default__export__ = WeddingHeader;
var _c, _c1;
__turbopack_context__.k.register(_c, "CountdownUnit");
__turbopack_context__.k.register(_c1, "WeddingHeader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/user/app/src/components/sections/quran-verse.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/image.js [app-client] (ecmascript)");
;
;
const QuranVerse = ()=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        "data-orchids-id": "src/components/sections/quran-verse.tsx:5:4",
        "data-orchids-name": "section",
        className: "bg-[#F5E6D3] overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/quran-verse.tsx:6:6",
                "data-orchids-name": "div",
                className: "w-full h-auto",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    "data-orchids-id": "src/components/sections/quran-verse.tsx:7:8",
                    "data-orchids-name": "img",
                    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c5b728e6-42aa-48bd-9e48-b595e9287580-zamza-my-id/assets/images/HEADBROWN4-1.png",
                    alt: "Decorative top border",
                    width: 1539,
                    height: 320,
                    className: "w-full h-auto"
                }, void 0, false, {
                    fileName: "[project]/user/app/src/components/sections/quran-verse.tsx",
                    lineNumber: 7,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/quran-verse.tsx",
                lineNumber: 6,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/quran-verse.tsx:16:6",
                "data-orchids-name": "div",
                className: "container py-16 md:py-20",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "data-orchids-id": "src/components/sections/quran-verse.tsx:17:8",
                    "data-orchids-name": "div",
                    className: "text-center max-w-4xl mx-auto",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            "data-orchids-id": "src/components/sections/quran-verse.tsx:18:10",
                            "data-orchids-name": "h3",
                            className: "font-cormorant font-medium text-3xl text-[#6B5344]",
                            children: "Ar-Rum:21"
                        }, void 0, false, {
                            fileName: "[project]/user/app/src/components/sections/quran-verse.tsx",
                            lineNumber: 18,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "data-orchids-id": "src/components/sections/quran-verse.tsx:22:10",
                            "data-orchids-name": "div",
                            className: "flex justify-center my-6 md:my-8",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src/components/sections/quran-verse.tsx:23:12",
                                "data-orchids-name": "div",
                                className: "w-20 h-px bg-[#6B5344]"
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/quran-verse.tsx",
                                lineNumber: 23,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/user/app/src/components/sections/quran-verse.tsx",
                            lineNumber: 22,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            "data-orchids-id": "src/components/sections/quran-verse.tsx:26:10",
                            "data-orchids-name": "p",
                            className: "font-lora italic text-base md:text-lg text-[#6B5344] leading-relaxed",
                            children: '"Dan di antara ayat-ayat-Nya ialah Dia menciptakan untukmu istri-istri dari jenismu sendiri, supaya kamu merasa nyaman kepadanya, dan dijadikan-Nya di antaramu mawadah dan rahmah. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berpikir"'
                        }, void 0, false, {
                            fileName: "[project]/user/app/src/components/sections/quran-verse.tsx",
                            lineNumber: 26,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "data-orchids-id": "src/components/sections/quran-verse.tsx:30:10",
                            "data-orchids-name": "div",
                            className: "flex justify-center my-6 md:my-8",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src/components/sections/quran-verse.tsx:31:12",
                                "data-orchids-name": "div",
                                className: "w-20 h-px bg-[#6B5344]"
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/quran-verse.tsx",
                                lineNumber: 31,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/user/app/src/components/sections/quran-verse.tsx",
                            lineNumber: 30,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/user/app/src/components/sections/quran-verse.tsx",
                    lineNumber: 17,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/quran-verse.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/quran-verse.tsx:36:6",
                "data-orchids-name": "div",
                className: "w-full h-auto",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    "data-orchids-id": "src/components/sections/quran-verse.tsx:37:8",
                    "data-orchids-name": "img",
                    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c5b728e6-42aa-48bd-9e48-b595e9287580-zamza-my-id/assets/images/HEADBROWN4-1.png",
                    alt: "Decorative bottom border",
                    width: 1539,
                    height: 320,
                    className: "w-full h-auto transform -scale-y-100"
                }, void 0, false, {
                    fileName: "[project]/user/app/src/components/sections/quran-verse.tsx",
                    lineNumber: 37,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/quran-verse.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/user/app/src/components/sections/quran-verse.tsx",
        lineNumber: 5,
        columnNumber: 5
    }, this);
};
_c = QuranVerse;
const __TURBOPACK__default__export__ = QuranVerse;
var _c;
__turbopack_context__.k.register(_c, "QuranVerse");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/user/app/src/components/sections/wedding-couple.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$instagram$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Instagram$3e$__ = __turbopack_context__.i("[project]/user/app/node_modules/lucide-react/dist/esm/icons/instagram.js [app-client] (ecmascript) <export default as Instagram>");
;
;
;
const WeddingCouple = ()=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        "data-orchids-id": "src/components/sections/wedding-couple.tsx:6:4",
        "data-orchids-name": "section",
        id: "couple",
        className: "relative bg-[#4A3728] text-[#F5E6D3] text-center overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/wedding-couple.tsx:11:6",
                "data-orchids-name": "div",
                className: "absolute inset-0 z-0",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    "data-orchids-id": "src/components/sections/wedding-couple.tsx:12:8",
                    "data-orchids-name": "img",
                    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/DSCF3632-1762414902777.JPG",
                    alt: "Couple background",
                    layout: "fill",
                    objectFit: "cover",
                    className: "opacity-[0.13]",
                    quality: 80
                }, void 0, false, {
                    fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                    lineNumber: 12,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                lineNumber: 11,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/wedding-couple.tsx:23:6",
                "data-orchids-name": "div",
                className: "absolute top-0 left-0 right-0 z-20 -mt-16 sm:-mt-24 md:-mt-32 lg:-mt-40 xl:-mt-48",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    "data-orchids-id": "src/components/sections/wedding-couple.tsx:24:8",
                    "data-orchids-name": "img",
                    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c5b728e6-42aa-48bd-9e48-b595e9287580-zamza-my-id/assets/images/HEADBROWN4-1.png",
                    alt: "Decorative Border",
                    width: 1539,
                    height: 320,
                    className: "w-full h-auto"
                }, void 0, false, {
                    fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                    lineNumber: 24,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/wedding-couple.tsx:33:6",
                "data-orchids-name": "div",
                className: "relative z-10 max-w-6xl mx-auto pt-[100px] pb-[150px] px-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src/components/sections/wedding-couple.tsx:35:8",
                        "data-orchids-name": "div",
                        className: "mb-16",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                "data-orchids-id": "src/components/sections/wedding-couple.tsx:36:10",
                                "data-orchids-name": "h2",
                                className: "font-cormorant text-[38px] mb-4",
                                children: "Wedding Couple"
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                lineNumber: 36,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                "data-orchids-id": "src/components/sections/wedding-couple.tsx:39:10",
                                "data-orchids-name": "p",
                                className: "font-inria text-[17px] leading-[1.6em] max-w-2xl mx-auto",
                                children: [
                                    "Maha Suci Allah Subhanahu wa Ta'ala yang telah menciptakan makhluk-Nya berpasang-pasangan.",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                        "data-orchids-id": "src/components/sections/wedding-couple.tsx:41:12",
                                        "data-orchids-name": "br"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                        lineNumber: 41,
                                        columnNumber: 13
                                    }, this),
                                    "Ya Allah, perkenankanlah dan Ridhoilah Pernikahan Kami."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                lineNumber: 39,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                        lineNumber: 35,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src/components/sections/wedding-couple.tsx:47:8",
                        "data-orchids-name": "div",
                        className: "grid grid-cols-1 lg:grid-cols-2 gap-y-16 lg:gap-x-8 items-start",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src/components/sections/wedding-couple.tsx:49:10",
                                "data-orchids-name": "div",
                                className: "flex flex-col items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        "data-orchids-id": "src/components/sections/wedding-couple.tsx:50:12",
                                        "data-orchids-name": "h3",
                                        className: "font-imperial text-[58px] leading-none mb-6",
                                        children: "The Groom"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                        lineNumber: 50,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src/components/sections/wedding-couple.tsx:53:12",
                                        "data-orchids-name": "div",
                                        className: "w-[250px] h-[250px] relative",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            "data-orchids-id": "src/components/sections/wedding-couple.tsx:54:14",
                                            "data-orchids-name": "img",
                                            src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/DSCF3620-1762343986131.JPG",
                                            alt: "Luthfi, The Groom",
                                            layout: "fill",
                                            objectFit: "cover",
                                            className: "rounded-full border-4 border-[#D4A574]"
                                        }, void 0, false, {
                                            fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                            lineNumber: 54,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                        lineNumber: 53,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                        "data-orchids-id": "src/components/sections/wedding-couple.tsx:62:12",
                                        "data-orchids-name": "h4",
                                        className: "font-cormorant text-[68px] leading-tight mt-6",
                                        children: "Luthfi"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                        lineNumber: 62,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-orchids-id": "src/components/sections/wedding-couple.tsx:65:12",
                                        "data-orchids-name": "p",
                                        className: "font-inria text-[23px]",
                                        children: "M. Luthfi Riyadh Akbar"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                        lineNumber: 65,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src/components/sections/wedding-couple.tsx:66:12",
                                        "data-orchids-name": "div",
                                        className: "w-[60px] h-px bg-[#D4A574] my-4"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                        lineNumber: 66,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-orchids-id": "src/components/sections/wedding-couple.tsx:67:12",
                                        "data-orchids-name": "p",
                                        className: "font-inria text-[15px] max-w-xs leading-relaxed",
                                        children: "Putra ketiga dari alm. Bapak Muhamad Shodiq & Almh. Ibu Siti Chasanah"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                        lineNumber: 67,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        "data-orchids-id": "src/components/sections/wedding-couple.tsx:70:12",
                                        "data-orchids-name": "a",
                                        href: "https://www.instagram.com/luthfiriyadakbar",
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "mt-6 inline-flex items-center gap-2 px-[25px] py-[11px] bg-[#D4A574] text-[#FFF9F0] rounded-full text-[15px] font-roboto transition-transform hover:scale-105",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$instagram$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Instagram$3e$__["Instagram"], {
                                                "data-orchids-id": "src/components/sections/wedding-couple.tsx:76:14",
                                                "data-orchids-name": "Instagram",
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                                lineNumber: 76,
                                                columnNumber: 15
                                            }, this),
                                            "@luthfiriyadakbar"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                        lineNumber: 70,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                lineNumber: 49,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src/components/sections/wedding-couple.tsx:82:10",
                                "data-orchids-name": "div",
                                className: "flex flex-col items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        "data-orchids-id": "src/components/sections/wedding-couple.tsx:83:12",
                                        "data-orchids-name": "h3",
                                        className: "font-imperial text-[58px] leading-none mb-6",
                                        children: "The Bride"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                        lineNumber: 83,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src/components/sections/wedding-couple.tsx:86:12",
                                        "data-orchids-name": "div",
                                        className: "w-[250px] h-[250px] relative",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            "data-orchids-id": "src/components/sections/wedding-couple.tsx:87:14",
                                            "data-orchids-name": "img",
                                            src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/DSCF3620-1762343986131.JPG",
                                            alt: "Helda, The Bride",
                                            layout: "fill",
                                            objectFit: "cover",
                                            className: "rounded-full border-4 border-[#D4A574]"
                                        }, void 0, false, {
                                            fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                            lineNumber: 87,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                        lineNumber: 86,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                        "data-orchids-id": "src/components/sections/wedding-couple.tsx:95:12",
                                        "data-orchids-name": "h4",
                                        className: "font-cormorant text-[68px] leading-tight mt-6",
                                        children: "Helda"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                        lineNumber: 95,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-orchids-id": "src/components/sections/wedding-couple.tsx:98:12",
                                        "data-orchids-name": "p",
                                        className: "font-inria text-[23px]",
                                        children: "Asyifa Helda Ismahara"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                        lineNumber: 98,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src/components/sections/wedding-couple.tsx:99:12",
                                        "data-orchids-name": "div",
                                        className: "w-[60px] h-px bg-[#D4A574] my-4"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                        lineNumber: 99,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-orchids-id": "src/components/sections/wedding-couple.tsx:100:12",
                                        "data-orchids-name": "p",
                                        className: "font-inria text-[15px] max-w-xs leading-relaxed",
                                        children: "Putri pertama dari Bapak Umar Syarif & Ibu Anis Yulfida"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                        lineNumber: 100,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        "data-orchids-id": "src/components/sections/wedding-couple.tsx:103:12",
                                        "data-orchids-name": "a",
                                        href: "https://www.instagram.com/_asyifahelda",
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "mt-6 inline-flex items-center gap-2 px-[25px] py-[11px] bg-[#D4A574] text-[#FFF9F0] rounded-full text-[15px] font-roboto transition-transform hover:scale-105",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$instagram$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Instagram$3e$__["Instagram"], {
                                                "data-orchids-id": "src/components/sections/wedding-couple.tsx:109:14",
                                                "data-orchids-name": "Instagram",
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                                lineNumber: 109,
                                                columnNumber: 15
                                            }, this),
                                            "@_asyifahelda"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                        lineNumber: 103,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                                lineNumber: 82,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                lineNumber: 33,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/wedding-couple.tsx:117:6",
                "data-orchids-name": "div",
                className: "absolute bottom-0 left-0 right-0 z-20 -mb-16 sm:-mb-24 md:-mb-32 lg:-mb-40 xl:-mb-48 transform -scale-y-100",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    "data-orchids-id": "src/components/sections/wedding-couple.tsx:118:8",
                    "data-orchids-name": "img",
                    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c5b728e6-42aa-48bd-9e48-b595e9287580-zamza-my-id/assets/images/HEADBROWN4-1.png",
                    alt: "Decorative Border",
                    width: 1539,
                    height: 320,
                    className: "w-full h-auto"
                }, void 0, false, {
                    fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                    lineNumber: 118,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
                lineNumber: 117,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/user/app/src/components/sections/wedding-couple.tsx",
        lineNumber: 6,
        columnNumber: 5
    }, this);
};
_c = WeddingCouple;
const __TURBOPACK__default__export__ = WeddingCouple;
var _c;
__turbopack_context__.k.register(_c, "WeddingCouple");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/user/app/src/components/sections/love-story-timeline.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$react$2d$intersection$2d$observer$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/react-intersection-observer/dist/index.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const timelineData = [
    {
        title: "Awal Bertemu",
        date: "2022",
        description: "Pada tahun 2022 hanya mengetahui tentang namanya di sebuah acara."
    },
    {
        title: "Awal Hubungan",
        date: "Agustus 2025",
        description: "Pada tahun 2025 bulan Agustus abang memutuskan untuk mengkhitbah saya, dan kami mulai menjalin hubungan yang serius menuju jenjang pernikahan."
    },
    {
        title: "Lamaran",
        date: "Desember 2025",
        description: "Setelah menjalin hubungan, kami memutuskan untuk mengadakan lamaran di bulan Desember 2025 sebagai langkah awal menuju pernikahan kami."
    },
    {
        title: "Pernikahan",
        date: "23-24 Januari 2026",
        description: "Kami mengadakan akad nikah di tanggal 23 Januari 2026 dan acara resepsi di tanggal 24 Januari 2026. Ini adalah momen paling membahagiakan dalam hidup kami."
    }
];
const Divider = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-orchids-id": "src/components/sections/love-story-timeline.tsx:30:2",
        "data-orchids-name": "div",
        className: "w-full flex justify-center my-8",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "data-orchids-id": "src/components/sections/love-story-timeline.tsx:31:4",
            "data-orchids-name": "div",
            className: "w-20 border-t border-[#8B6F47]"
        }, void 0, false, {
            fileName: "[project]/user/app/src/components/sections/love-story-timeline.tsx",
            lineNumber: 31,
            columnNumber: 5
        }, this)
    }, void 0, false, {
        fileName: "[project]/user/app/src/components/sections/love-story-timeline.tsx",
        lineNumber: 30,
        columnNumber: 3
    }, this);
_c = Divider;
const TimelineItem = ({ item, index })=>{
    _s();
    const { ref, inView } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$react$2d$intersection$2d$observer$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"])({
        triggerOnce: true,
        threshold: 0.1
    });
    const descriptionParts = item.description.includes('"') ? item.description.split('"') : [
        item.description,
        ''
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-orchids-id": "src/components/sections/love-story-timeline.tsx:44:4",
        "data-orchids-name": "div",
        ref: ref,
        className: `text-center ${inView ? 'animate__animated animate__fadeInUp' : 'opacity-0'}`,
        style: {
            animationDelay: `${index * 0.2}s`
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Divider, {
                "data-orchids-id": "src/components/sections/love-story-timeline.tsx:49:6",
                "data-orchids-name": "Divider"
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/love-story-timeline.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                "data-orchids-id": "src/components/sections/love-story-timeline.tsx:50:6",
                "data-orchids-name": "h3",
                className: "font-imperial text-3xl md:text-4xl text-[#8B6F47]",
                children: item.title
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/love-story-timeline.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            item.date && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                "data-orchids-id": "src/components/sections/love-story-timeline.tsx:54:8",
                "data-orchids-name": "p",
                className: "font-cormorant text-base text-[#8B6F47] mt-2 mb-4",
                children: item.date
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/love-story-timeline.tsx",
                lineNumber: 54,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                "data-orchids-id": "src/components/sections/love-story-timeline.tsx:58:6",
                "data-orchids-name": "p",
                className: "font-inria text-base leading-relaxed text-[#4A3425]",
                children: [
                    descriptionParts[0],
                    descriptionParts[1] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "data-orchids-id": "src/components/sections/love-story-timeline.tsx:61:10",
                        "data-orchids-name": "span",
                        className: "italic",
                        children: [
                            '"',
                            descriptionParts[1],
                            '"'
                        ]
                    }, void 0, true, {
                        fileName: "[project]/user/app/src/components/sections/love-story-timeline.tsx",
                        lineNumber: 61,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/user/app/src/components/sections/love-story-timeline.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/user/app/src/components/sections/love-story-timeline.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
};
_s(TimelineItem, "oyd/E8SD7Fx4uOp6P7gVV2pVlaE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$react$2d$intersection$2d$observer$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"]
    ];
});
_c1 = TimelineItem;
const LoveStoryTimeline = ()=>{
    _s1();
    const { ref: imagesRef, inView: imagesInView } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$react$2d$intersection$2d$observer$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"])({
        triggerOnce: true,
        threshold: 0.1
    });
    const { ref: headingRef, inView: headingInView } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$react$2d$intersection$2d$observer$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"])({
        triggerOnce: true,
        threshold: 0.1
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        "data-orchids-id": "src/components/sections/love-story-timeline.tsx:73:4",
        "data-orchids-name": "section",
        id: "story",
        className: "relative bg-[#F5E6D3] py-20 lg:py-24 overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                "data-orchids-id": "src/components/sections/love-story-timeline.tsx:74:6",
                "data-orchids-name": "img",
                src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c5b728e6-42aa-48bd-9e48-b595e9287580-zamza-my-id/assets/images/HEADBROWN4-1.png",
                alt: "Lace border top",
                layout: "fill",
                objectFit: "cover",
                objectPosition: "top",
                className: "!relative !w-full !h-auto -mb-1 z-10",
                priority: true
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/love-story-timeline.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/love-story-timeline.tsx:84:6",
                "data-orchids-name": "div",
                className: "container relative z-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src/components/sections/love-story-timeline.tsx:85:8",
                        "data-orchids-name": "div",
                        ref: imagesRef,
                        className: `flex justify-center items-center gap-4 sm:gap-8 mb-12 ${imagesInView ? 'animate__animated animate__fadeInUp' : 'opacity-0'}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src/components/sections/love-story-timeline.tsx:89:10",
                                "data-orchids-name": "div",
                                className: "transform -rotate-6",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    "data-orchids-id": "src/components/sections/love-story-timeline.tsx:90:12",
                                    "data-orchids-name": "img",
                                    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/DSCF3644-1762343990060.JPG",
                                    alt: "A man and a woman posing for a photo",
                                    width: 200,
                                    height: 250,
                                    className: "object-cover w-32 h-40 sm:w-40 sm:h-52 border-[5px] border-white shadow-lg"
                                }, void 0, false, {
                                    fileName: "[project]/user/app/src/components/sections/love-story-timeline.tsx",
                                    lineNumber: 90,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/love-story-timeline.tsx",
                                lineNumber: 89,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src/components/sections/love-story-timeline.tsx:98:10",
                                "data-orchids-name": "div",
                                className: "transform rotate-6",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    "data-orchids-id": "src/components/sections/love-story-timeline.tsx:99:12",
                                    "data-orchids-name": "img",
                                    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/DSCF3646-1762343925252.JPG",
                                    alt: "A man and a woman posing for a photo with a blurred background",
                                    width: 200,
                                    height: 250,
                                    className: "object-cover w-32 h-40 sm:w-40 sm:h-52 border-[5px] border-white shadow-lg"
                                }, void 0, false, {
                                    fileName: "[project]/user/app/src/components/sections/love-story-timeline.tsx",
                                    lineNumber: 99,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/love-story-timeline.tsx",
                                lineNumber: 98,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/user/app/src/components/sections/love-story-timeline.tsx",
                        lineNumber: 85,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        "data-orchids-id": "src/components/sections/love-story-timeline.tsx:109:8",
                        "data-orchids-name": "h2",
                        ref: headingRef,
                        className: `text-center font-cormorant text-3xl md:text-4xl text-[#8B6F47] mb-6 ${headingInView ? 'animate__animated animate__fadeInUp' : 'opacity-0'}`,
                        style: {
                            animationDelay: '0.2s'
                        },
                        children: "Wedding Story"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/love-story-timeline.tsx",
                        lineNumber: 109,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src/components/sections/love-story-timeline.tsx:117:8",
                        "data-orchids-name": "div",
                        className: "max-w-3xl mx-auto",
                        children: timelineData.map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TimelineItem, {
                                "data-map-index": index,
                                "data-orchids-id": "src/components/sections/love-story-timeline.tsx:119:12@timelineData",
                                "data-orchids-name": "TimelineItem",
                                item: item,
                                index: index
                            }, index, false, {
                                fileName: "[project]/user/app/src/components/sections/love-story-timeline.tsx",
                                lineNumber: 119,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/love-story-timeline.tsx",
                        lineNumber: 117,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/user/app/src/components/sections/love-story-timeline.tsx",
                lineNumber: 84,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                "data-orchids-id": "src/components/sections/love-story-timeline.tsx:124:6",
                "data-orchids-name": "img",
                src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c5b728e6-42aa-48bd-9e48-b595e9287580-zamza-my-id/assets/images/HEADBROWN4-1.png",
                alt: "Lace border bottom",
                layout: "fill",
                objectFit: "cover",
                objectPosition: "bottom",
                className: "!relative !w-full !h-auto -mt-1 z-10 transform -scale-y-100"
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/love-story-timeline.tsx",
                lineNumber: 124,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/user/app/src/components/sections/love-story-timeline.tsx",
        lineNumber: 73,
        columnNumber: 5
    }, this);
};
_s1(LoveStoryTimeline, "wbVPgYl9lvez3VSNc1UFbL6KwKs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$react$2d$intersection$2d$observer$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"],
        __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$react$2d$intersection$2d$observer$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"]
    ];
});
_c2 = LoveStoryTimeline;
const __TURBOPACK__default__export__ = LoveStoryTimeline;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "Divider");
__turbopack_context__.k.register(_c1, "TimelineItem");
__turbopack_context__.k.register(_c2, "LoveStoryTimeline");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/user/app/src/components/sections/wedding-events.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/user/app/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-client] (ecmascript) <export default as MapPin>");
;
;
;
const EventCard = ({ title, day, dateNumber, month, year, time, venue, mapLink })=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-orchids-id": "src/components/sections/wedding-events.tsx:17:4",
        "data-orchids-name": "div",
        className: "bg-[#725845] rounded-[20px] p-8 md:p-10 flex flex-col items-center text-center text-[#F5E6D3] flex-1",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                "data-orchids-id": "src/components/sections/wedding-events.tsx:18:6",
                "data-orchids-name": "h3",
                className: "font-imperial text-[42px] leading-none text-center",
                children: title
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/wedding-events.tsx:19:6",
                "data-orchids-name": "div",
                className: "w-20 h-px bg-[#F5E6D3] my-4"
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/wedding-events.tsx:21:6",
                "data-orchids-name": "div",
                className: "w-full border-y border-[#C9A882] py-5 my-5 flex justify-between items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        "data-orchids-id": "src/components/sections/wedding-events.tsx:22:8",
                        "data-orchids-name": "p",
                        className: "font-cormorant font-medium text-xl",
                        children: month
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src/components/sections/wedding-events.tsx:23:8",
                        "data-orchids-name": "div",
                        className: "flex flex-col items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                "data-orchids-id": "src/components/sections/wedding-events.tsx:24:10",
                                "data-orchids-name": "p",
                                className: "font-inria text-sm font-light",
                                children: day
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
                                lineNumber: 24,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "data-orchids-id": "src/components/sections/wedding-events.tsx:25:10",
                                "data-orchids-name": "span",
                                className: "font-cormorant font-semibold text-7xl leading-[0.9]",
                                children: dateNumber
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
                                lineNumber: 25,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
                        lineNumber: 23,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        "data-orchids-id": "src/components/sections/wedding-events.tsx:27:8",
                        "data-orchids-name": "p",
                        className: "font-cormorant font-medium text-xl",
                        children: year
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                "data-orchids-id": "src/components/sections/wedding-events.tsx:30:6",
                "data-orchids-name": "p",
                className: "font-inria text-sm leading-relaxed mt-1",
                children: time
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                "data-orchids-id": "src/components/sections/wedding-events.tsx:31:6",
                "data-orchids-name": "p",
                className: "font-inria text-sm leading-relaxed mt-2",
                dangerouslySetInnerHTML: {
                    __html: venue.replace(/\n/g, '<br />')
                }
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                "data-orchids-id": "src/components/sections/wedding-events.tsx:33:6",
                "data-orchids-name": "a",
                href: mapLink,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "mt-6 inline-flex items-center gap-2 bg-[#F5E6D3] text-[#4A3425] font-roboto font-medium text-sm py-3 px-6 rounded-lg transition-opacity hover:opacity-90",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                        "data-orchids-id": "src/components/sections/wedding-events.tsx:39:8",
                        "data-orchids-name": "MapPin",
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this),
                    "Kunjungi Lokasi"
                ]
            }, void 0, true, {
                fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
                lineNumber: 33,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
};
_c = EventCard;
const WeddingEvents = ()=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        "data-orchids-id": "src/components/sections/wedding-events.tsx:49:4",
        "data-orchids-name": "section",
        id: "event",
        className: "bg-[#4A3425] py-24 px-5 relative overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                "data-orchids-id": "src/components/sections/wedding-events.tsx:50:6",
                "data-orchids-name": "img",
                src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c5b728e6-42aa-48bd-9e48-b595e9287580-zamza-my-id/assets/images/HEADBROWN4-1.png",
                alt: "Decorative lace border",
                width: 1539,
                height: 320,
                className: "absolute top-0 left-0 w-full h-auto object-contain object-top z-0"
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/wedding-events.tsx:58:6",
                "data-orchids-name": "div",
                className: "container mx-auto max-w-4xl text-center relative z-10",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        "data-orchids-id": "src/components/sections/wedding-events.tsx:59:8",
                        "data-orchids-name": "h2",
                        className: "font-cormorant text-5xl font-normal text-[#F5E6D3] mb-12",
                        children: "Wedding Event"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src/components/sections/wedding-events.tsx:62:8",
                        "data-orchids-name": "div",
                        className: "flex flex-col md:flex-row items-stretch justify-center gap-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(EventCard, {
                                "data-orchids-id": "src/components/sections/wedding-events.tsx:63:10",
                                "data-orchids-name": "EventCard",
                                title: "Akad Nikah",
                                day: "Kamis,",
                                dateNumber: "23",
                                month: "Januari",
                                year: "2026",
                                time: "Pukul 13.00 WIB",
                                venue: "Jl. Suburan No.67, Kebonagung, Semarang Timur, Kota Semarang",
                                mapLink: "https://maps.google.com/?q=Jl.+Suburan+No.67+Kebonagung+Semarang+Timur"
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
                                lineNumber: 63,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(EventCard, {
                                "data-orchids-id": "src/components/sections/wedding-events.tsx:73:10",
                                "data-orchids-name": "EventCard",
                                title: "Acara Resepsi",
                                day: "Jumat,",
                                dateNumber: "24",
                                month: "Januari",
                                year: "2026",
                                time: "Pukul 10.00 - 11.30 WIB",
                                venue: "Gedung USM",
                                mapLink: "https://maps.google.com/?q=Gedung+USM+Semarang"
                            }, void 0, false, {
                                fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
                                lineNumber: 73,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
                        lineNumber: 62,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                "data-orchids-id": "src/components/sections/wedding-events.tsx:86:6",
                "data-orchids-name": "img",
                src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c5b728e6-42aa-48bd-9e48-b595e9287580-zamza-my-id/assets/images/HEADBROWN4-1.png",
                alt: "Decorative lace border",
                width: 1539,
                height: 320,
                className: "absolute bottom-0 left-0 w-full h-auto object-contain object-bottom transform scale-y-[-1] z-0"
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
                lineNumber: 86,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/user/app/src/components/sections/wedding-events.tsx",
        lineNumber: 49,
        columnNumber: 5
    }, this);
};
_c1 = WeddingEvents;
const __TURBOPACK__default__export__ = WeddingEvents;
var _c, _c1;
__turbopack_context__.k.register(_c, "EventCard");
__turbopack_context__.k.register(_c1, "WeddingEvents");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/user/app/src/lib/utils.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "cn": (()=>cn)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/user/app/src/components/ui/button.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "Button": (()=>Button),
    "buttonVariants": (()=>buttonVariants)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/@radix-ui/react-slot/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/src/lib/utils.ts [app-client] (ecmascript)");
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
            destructive: "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
            outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
            secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
            ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
            link: "text-primary underline-offset-4 hover:underline"
        },
        size: {
            default: "h-9 px-4 py-2 has-[>svg]:px-3",
            sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
            lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
            icon: "size-9"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
});
function Button({ className, variant, size, asChild = false, ...props }) {
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Slot"] : "button";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        "data-orchids-id": "src/components/ui/button.tsx:51:4",
        "data-orchids-name": "Comp",
        "data-slot": "button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
            variant,
            size,
            className
        })),
        ...props
    }, void 0, false, {
        fileName: "[project]/user/app/src/components/ui/button.tsx",
        lineNumber: 51,
        columnNumber: 5
    }, this);
}
_c = Button;
;
var _c;
__turbopack_context__.k.register(_c, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/user/app/src/components/ui/carousel.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "Carousel": (()=>Carousel),
    "CarouselContent": (()=>CarouselContent),
    "CarouselItem": (()=>CarouselItem),
    "CarouselNext": (()=>CarouselNext),
    "CarouselPrevious": (()=>CarouselPrevious)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$embla$2d$carousel$2d$react$2f$esm$2f$embla$2d$carousel$2d$react$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/embla-carousel-react/esm/embla-carousel-react.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/user/app/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/user/app/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/src/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/src/components/ui/button.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature(), _s5 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const CarouselContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function useCarousel() {
    _s();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(CarouselContext);
    if (!context) {
        throw new Error("useCarousel must be used within a <Carousel />");
    }
    return context;
}
_s(useCarousel, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
function Carousel({ orientation = "horizontal", opts, setApi, plugins, className, children, ...props }) {
    _s1();
    const [carouselRef, api] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$embla$2d$carousel$2d$react$2f$esm$2f$embla$2d$carousel$2d$react$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])({
        ...opts,
        axis: orientation === "horizontal" ? "x" : "y"
    }, plugins);
    const [canScrollPrev, setCanScrollPrev] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [canScrollNext, setCanScrollNext] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const onSelect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Carousel.useCallback[onSelect]": (api)=>{
            if (!api) return;
            setCanScrollPrev(api.canScrollPrev());
            setCanScrollNext(api.canScrollNext());
        }
    }["Carousel.useCallback[onSelect]"], []);
    const scrollPrev = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Carousel.useCallback[scrollPrev]": ()=>{
            api?.scrollPrev();
        }
    }["Carousel.useCallback[scrollPrev]"], [
        api
    ]);
    const scrollNext = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Carousel.useCallback[scrollNext]": ()=>{
            api?.scrollNext();
        }
    }["Carousel.useCallback[scrollNext]"], [
        api
    ]);
    const handleKeyDown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Carousel.useCallback[handleKeyDown]": (event)=>{
            if (event.key === "ArrowLeft") {
                event.preventDefault();
                scrollPrev();
            } else if (event.key === "ArrowRight") {
                event.preventDefault();
                scrollNext();
            }
        }
    }["Carousel.useCallback[handleKeyDown]"], [
        scrollPrev,
        scrollNext
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Carousel.useEffect": ()=>{
            if (!api || !setApi) return;
            setApi(api);
        }
    }["Carousel.useEffect"], [
        api,
        setApi
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Carousel.useEffect": ()=>{
            if (!api) return;
            onSelect(api);
            api.on("reInit", onSelect);
            api.on("select", onSelect);
            return ({
                "Carousel.useEffect": ()=>{
                    api?.off("select", onSelect);
                }
            })["Carousel.useEffect"];
        }
    }["Carousel.useEffect"], [
        api,
        onSelect
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CarouselContext.Provider, {
        "data-orchids-id": "src/components/ui/carousel.tsx:108:4",
        "data-orchids-name": "CarouselContext.Provider",
        value: {
            carouselRef,
            api: api,
            opts,
            orientation: orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
            scrollPrev,
            scrollNext,
            canScrollPrev,
            canScrollNext
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "data-orchids-id": "src/components/ui/carousel.tsx:121:6@handleKeyDown",
            "data-orchids-name": "div",
            onKeyDownCapture: handleKeyDown,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative", className),
            role: "region",
            "aria-roledescription": "carousel",
            "data-slot": "carousel",
            ...props,
            children: children
        }, void 0, false, {
            fileName: "[project]/user/app/src/components/ui/carousel.tsx",
            lineNumber: 121,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/user/app/src/components/ui/carousel.tsx",
        lineNumber: 108,
        columnNumber: 5
    }, this);
}
_s1(Carousel, "72w3/pym1wz2ZcTGqySg56b8KiQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$embla$2d$carousel$2d$react$2f$esm$2f$embla$2d$carousel$2d$react$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = Carousel;
function CarouselContent({ className, ...props }) {
    _s2();
    const { carouselRef, orientation } = useCarousel();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-orchids-id": "src/components/ui/carousel.tsx:139:4",
        "data-orchids-name": "div",
        ref: carouselRef,
        className: "overflow-hidden",
        "data-slot": "carousel-content",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "data-orchids-id": "src/components/ui/carousel.tsx:144:6",
            "data-orchids-name": "div",
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex", orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col", className),
            ...props
        }, void 0, false, {
            fileName: "[project]/user/app/src/components/ui/carousel.tsx",
            lineNumber: 144,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/user/app/src/components/ui/carousel.tsx",
        lineNumber: 139,
        columnNumber: 5
    }, this);
}
_s2(CarouselContent, "YNqN7/p8l2NfYueiPechI4IqsYo=", false, function() {
    return [
        useCarousel
    ];
});
_c1 = CarouselContent;
function CarouselItem({ className, ...props }) {
    _s3();
    const { orientation } = useCarousel();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-orchids-id": "src/components/ui/carousel.tsx:160:4",
        "data-orchids-name": "div",
        role: "group",
        "aria-roledescription": "slide",
        "data-slot": "carousel-item",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("min-w-0 shrink-0 grow-0 basis-full", orientation === "horizontal" ? "pl-4" : "pt-4", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/user/app/src/components/ui/carousel.tsx",
        lineNumber: 160,
        columnNumber: 5
    }, this);
}
_s3(CarouselItem, "bPPpMbUdjWnfcwMzP4altEp5ZJs=", false, function() {
    return [
        useCarousel
    ];
});
_c2 = CarouselItem;
function CarouselPrevious({ className, variant = "outline", size = "icon", ...props }) {
    _s4();
    const { orientation, scrollPrev, canScrollPrev } = useCarousel();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
        "data-orchids-id": "src/components/ui/carousel.tsx:183:4@scrollPrev",
        "data-orchids-name": "Button",
        "data-slot": "carousel-previous",
        variant: variant,
        size: size,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("absolute size-8 rounded-full", orientation === "horizontal" ? "top-1/2 -left-12 -translate-y-1/2" : "-top-12 left-1/2 -translate-x-1/2 rotate-90", className),
        disabled: !canScrollPrev,
        onClick: scrollPrev,
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                "data-orchids-id": "src/components/ui/carousel.tsx:198:6",
                "data-orchids-name": "ArrowLeft"
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/ui/carousel.tsx",
                lineNumber: 198,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "data-orchids-id": "src/components/ui/carousel.tsx:199:6",
                "data-orchids-name": "span",
                className: "sr-only",
                children: "Previous slide"
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/ui/carousel.tsx",
                lineNumber: 199,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/user/app/src/components/ui/carousel.tsx",
        lineNumber: 183,
        columnNumber: 5
    }, this);
}
_s4(CarouselPrevious, "StVzzFT/dKvE6v0nHx014nh7DNA=", false, function() {
    return [
        useCarousel
    ];
});
_c3 = CarouselPrevious;
function CarouselNext({ className, variant = "outline", size = "icon", ...props }) {
    _s5();
    const { orientation, scrollNext, canScrollNext } = useCarousel();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
        "data-orchids-id": "src/components/ui/carousel.tsx:213:4@scrollNext",
        "data-orchids-name": "Button",
        "data-slot": "carousel-next",
        variant: variant,
        size: size,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("absolute size-8 rounded-full", orientation === "horizontal" ? "top-1/2 -right-12 -translate-y-1/2" : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90", className),
        disabled: !canScrollNext,
        onClick: scrollNext,
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                "data-orchids-id": "src/components/ui/carousel.tsx:228:6",
                "data-orchids-name": "ArrowRight"
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/ui/carousel.tsx",
                lineNumber: 228,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "data-orchids-id": "src/components/ui/carousel.tsx:229:6",
                "data-orchids-name": "span",
                className: "sr-only",
                children: "Next slide"
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/ui/carousel.tsx",
                lineNumber: 229,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/user/app/src/components/ui/carousel.tsx",
        lineNumber: 213,
        columnNumber: 5
    }, this);
}
_s5(CarouselNext, "VthXVrvg+0LPsG5FRGeAaBGswm4=", false, function() {
    return [
        useCarousel
    ];
});
_c4 = CarouselNext;
;
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "Carousel");
__turbopack_context__.k.register(_c1, "CarouselContent");
__turbopack_context__.k.register(_c2, "CarouselItem");
__turbopack_context__.k.register(_c3, "CarouselPrevious");
__turbopack_context__.k.register(_c4, "CarouselNext");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/user/app/src/components/sections/photo-gallery.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$ui$2f$carousel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/src/components/ui/carousel.tsx [app-client] (ecmascript)");
"use client";
;
;
;
const galleryImages = [
    {
        src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/DSCF3591-1762343993479.JPG",
        alt: "Couple in traditional attire."
    },
    {
        src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/DSCF3620-1762343986131.JPG",
        alt: "Couple in formal attire close-up."
    },
    {
        src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/DSCF3623-1762343987758.JPG",
        alt: "Couple posing together."
    },
    {
        src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/DSCF3632-1762343965136.JPG",
        alt: "Couple in a celebration moment."
    }
];
const PhotoGallery = ()=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        "data-orchids-id": "src/components/sections/photo-gallery.tsx:34:4",
        "data-orchids-name": "section",
        className: "bg-background py-16 md:py-24",
        id: "gallery",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "data-orchids-id": "src/components/sections/photo-gallery.tsx:35:6",
            "data-orchids-name": "div",
            className: "container mx-auto px-0 sm:px-4",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$ui$2f$carousel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Carousel"], {
                "data-orchids-id": "src/components/sections/photo-gallery.tsx:36:8",
                "data-orchids-name": "Carousel",
                opts: {
                    align: "start",
                    loop: true
                },
                className: "w-full",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$ui$2f$carousel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CarouselContent"], {
                        "data-orchids-id": "src/components/sections/photo-gallery.tsx:43:10",
                        "data-orchids-name": "CarouselContent",
                        className: "-ml-3 sm:-ml-4",
                        children: galleryImages.map((image, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$ui$2f$carousel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CarouselItem"], {
                                "data-map-index": index,
                                "data-orchids-id": "src/components/sections/photo-gallery.tsx:45:14@galleryImages",
                                "data-orchids-name": "CarouselItem",
                                className: "pl-3 sm:pl-4 basis-[85%] sm:basis-1/2 lg:basis-1/3",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    "data-map-index": index,
                                    "data-orchids-id": "src/components/sections/photo-gallery.tsx:49:16@galleryImages",
                                    "data-orchids-name": "div",
                                    className: "p-1",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-map-index": index,
                                        "data-orchids-id": "src/components/sections/photo-gallery.tsx:50:18@galleryImages",
                                        "data-orchids-name": "div",
                                        className: "relative aspect-square overflow-hidden rounded-md shadow-md border border-black/10",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            "data-map-index": index,
                                            "data-orchids-id": "src/components/sections/photo-gallery.tsx:51:20@galleryImages",
                                            "data-orchids-name": "img",
                                            src: image.src,
                                            alt: image.alt,
                                            fill: true,
                                            className: "object-cover transition-transform duration-300 hover:scale-105",
                                            sizes: "(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 33vw"
                                        }, void 0, false, {
                                            fileName: "[project]/user/app/src/components/sections/photo-gallery.tsx",
                                            lineNumber: 51,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/photo-gallery.tsx",
                                        lineNumber: 50,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/user/app/src/components/sections/photo-gallery.tsx",
                                    lineNumber: 49,
                                    columnNumber: 17
                                }, this)
                            }, index, false, {
                                fileName: "[project]/user/app/src/components/sections/photo-gallery.tsx",
                                lineNumber: 45,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/photo-gallery.tsx",
                        lineNumber: 43,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$ui$2f$carousel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CarouselPrevious"], {
                        "data-orchids-id": "src/components/sections/photo-gallery.tsx:63:10",
                        "data-orchids-name": "CarouselPrevious",
                        className: "absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 size-8 md:size-10 bg-dark-brown/60 text-cream-white border-0 rounded-full hover:bg-dark-brown transition-colors"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/photo-gallery.tsx",
                        lineNumber: 63,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$ui$2f$carousel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CarouselNext"], {
                        "data-orchids-id": "src/components/sections/photo-gallery.tsx:64:10",
                        "data-orchids-name": "CarouselNext",
                        className: "absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 size-8 md:size-10 bg-dark-brown/60 text-cream-white border-0 rounded-full hover:bg-dark-brown transition-colors"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/photo-gallery.tsx",
                        lineNumber: 64,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/user/app/src/components/sections/photo-gallery.tsx",
                lineNumber: 36,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/user/app/src/components/sections/photo-gallery.tsx",
            lineNumber: 35,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/user/app/src/components/sections/photo-gallery.tsx",
        lineNumber: 34,
        columnNumber: 5
    }, this);
};
_c = PhotoGallery;
const __TURBOPACK__default__export__ = PhotoGallery;
var _c;
__turbopack_context__.k.register(_c, "PhotoGallery");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/user/app/src/components/sections/guest-comments.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/sonner/dist/index.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const GuestComments = ()=>{
    _s();
    const [name, setName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [message, setMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [attendance, setAttendance] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [comments, setComments] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isSubmitting, setIsSubmitting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    // Fetch comments from API
    const fetchComments = async ()=>{
        try {
            const response = await fetch("/api/comments");
            const data = await response.json();
            if (data.success) {
                setComments(data.comments);
            }
        } catch (error) {
            console.error("Error fetching comments:", error);
        } finally{
            setIsLoading(false);
        }
    };
    // Initial fetch on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GuestComments.useEffect": ()=>{
            fetchComments();
        }
    }["GuestComments.useEffect"], []);
    // Polling for realtime updates - fetch every 3 seconds
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GuestComments.useEffect": ()=>{
            const interval = setInterval({
                "GuestComments.useEffect.interval": ()=>{
                    fetchComments();
                }
            }["GuestComments.useEffect.interval"], 3000); // Poll every 3 seconds
            return ({
                "GuestComments.useEffect": ()=>clearInterval(interval)
            })["GuestComments.useEffect"];
        }
    }["GuestComments.useEffect"], []);
    const handleSubmit = async (e)=>{
        e.preventDefault();
        if (!name.trim() || !message.trim() || !attendance) {
            __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].error("Mohon isi semua field");
            return;
        }
        setIsSubmitting(true);
        try {
            const response = await fetch("/api/comments", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name.trim(),
                    message: message.trim(),
                    attendance
                })
            });
            const data = await response.json();
            if (data.success) {
                __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success("Komentar berhasil dikirim!");
                // Clear form
                setName("");
                setMessage("");
                setAttendance("");
                // Immediately fetch latest comments
                await fetchComments();
            } else {
                __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].error(data.error || "Gagal mengirim komentar");
            }
        } catch (error) {
            console.error("Error submitting comment:", error);
            __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].error("Gagal mengirim komentar");
        } finally{
            setIsSubmitting(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        "data-orchids-id": "src/components/sections/guest-comments.tsx:100:8",
        "data-orchids-name": "section",
        id: "guestbook",
        className: "bg-[#F5E6D3] py-20 px-4 sm:px-6 lg:px-8 relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/guest-comments.tsx:101:12",
                "data-orchids-name": "div",
                className: "absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl px-4 sm:px-6 lg:px-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    "data-orchids-id": "src/components/sections/guest-comments.tsx:102:16",
                    "data-orchids-name": "img",
                    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c5b728e6-42aa-48bd-9e48-b595e9287580-zamza-my-id/assets/images/HEADBROWN4-1.png",
                    alt: "Decorative Border",
                    width: 1539,
                    height: 320,
                    className: "w-full h-auto"
                }, void 0, false, {
                    fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                    lineNumber: 102,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                lineNumber: 101,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/guest-comments.tsx:111:12",
                "data-orchids-name": "div",
                className: "container mx-auto max-w-3xl text-center text-foreground relative z-10 pt-16 md:pt-24",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        "data-orchids-id": "src/components/sections/guest-comments.tsx:112:16",
                        "data-orchids-name": "h2",
                        className: "font-cormorant text-4xl md:text-5xl font-medium mb-4",
                        children: "Beri Doa & Ucapan Terbaikmu"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                        lineNumber: 112,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        "data-orchids-id": "src/components/sections/guest-comments.tsx:115:16",
                        "data-orchids-name": "p",
                        className: "font-inria mb-2",
                        children: "Tuliskan harapan dan doa terbaik Anda untuk kedua mempelai melalui kolom berikut:"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                        lineNumber: 115,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        "data-orchids-id": "src/components/sections/guest-comments.tsx:118:16",
                        "data-orchids-name": "p",
                        className: "font-inria text-sm italic",
                        children: "*Mohon maaf! Khusus untuk tamu undangan"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                        lineNumber: 118,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src/components/sections/guest-comments.tsx:120:16",
                        "data-orchids-name": "div",
                        className: "bg-card border border-border/50 rounded-lg shadow-lg text-left p-6 md:p-8 mt-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                "data-orchids-id": "src/components/sections/guest-comments.tsx:121:20@handleSubmit",
                                "data-orchids-name": "form",
                                onSubmit: handleSubmit,
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        "data-orchids-id": "src/components/sections/guest-comments.tsx:122:24",
                                        "data-orchids-name": "input",
                                        type: "text",
                                        placeholder: "Nama",
                                        value: name,
                                        onChange: (e)=>setName(e.target.value),
                                        disabled: isSubmitting,
                                        className: "w-full bg-white border border-gray-300 rounded-md py-2.5 px-4 text-foreground placeholder:text-gray-500 focus:ring-ring focus:border-ring transition-colors disabled:opacity-50"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                        lineNumber: 122,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                        "data-orchids-id": "src/components/sections/guest-comments.tsx:130:24",
                                        "data-orchids-name": "textarea",
                                        placeholder: "Ucapan",
                                        value: message,
                                        onChange: (e)=>setMessage(e.target.value),
                                        disabled: isSubmitting,
                                        className: "w-full bg-white border border-gray-300 rounded-md py-2.5 px-4 text-foreground placeholder:text-gray-500 focus:ring-ring focus:border-ring transition-colors min-h-[120px] disabled:opacity-50",
                                        rows: 4
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                        lineNumber: 130,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src/components/sections/guest-comments.tsx:139:24",
                                        "data-orchids-name": "div",
                                        className: "relative",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            "data-orchids-id": "src/components/sections/guest-comments.tsx:140:28",
                                            "data-orchids-name": "select",
                                            value: attendance,
                                            onChange: (e)=>setAttendance(e.target.value),
                                            disabled: isSubmitting,
                                            className: `w-full appearance-none bg-white border border-gray-300 rounded-md py-2.5 px-4 focus:ring-ring focus:border-ring transition-colors disabled:opacity-50 ${!attendance ? 'text-gray-500' : 'text-foreground'}`,
                                            required: true,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    "data-orchids-id": "src/components/sections/guest-comments.tsx:149:32",
                                                    "data-orchids-name": "option",
                                                    value: "",
                                                    disabled: true,
                                                    children: "Konfirmasi Kehadiran"
                                                }, void 0, false, {
                                                    fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                                    lineNumber: 149,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    "data-orchids-id": "src/components/sections/guest-comments.tsx:150:32",
                                                    "data-orchids-name": "option",
                                                    value: "Hadir",
                                                    className: "text-foreground",
                                                    children: "Hadir"
                                                }, void 0, false, {
                                                    fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                                    lineNumber: 150,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    "data-orchids-id": "src/components/sections/guest-comments.tsx:151:32",
                                                    "data-orchids-name": "option",
                                                    value: "Tidak Hadir",
                                                    className: "text-foreground",
                                                    children: "Tidak Hadir"
                                                }, void 0, false, {
                                                    fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                                    lineNumber: 151,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    "data-orchids-id": "src/components/sections/guest-comments.tsx:152:32",
                                                    "data-orchids-name": "option",
                                                    value: "Ragu-ragu",
                                                    className: "text-foreground",
                                                    children: "Ragu-ragu"
                                                }, void 0, false, {
                                                    fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                                    lineNumber: 152,
                                                    columnNumber: 33
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                            lineNumber: 140,
                                            columnNumber: 29
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                        lineNumber: 139,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "data-orchids-id": "src/components/sections/guest-comments.tsx:156:24",
                                        "data-orchids-name": "button",
                                        type: "submit",
                                        disabled: isSubmitting,
                                        className: "w-full bg-primary hover:bg-primary/90 text-primary-foreground font-roboto font-medium py-3 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                                        children: isSubmitting ? "Mengirim..." : "Kirim"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                        lineNumber: 156,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                lineNumber: 121,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src/components/sections/guest-comments.tsx:165:20",
                                "data-orchids-name": "div",
                                className: "mt-12",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        "data-orchids-id": "src/components/sections/guest-comments.tsx:166:24",
                                        "data-orchids-name": "h3",
                                        className: "font-bold text-lg text-foreground mb-4",
                                        children: isLoading ? "Memuat..." : `${comments.length} Comments`
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                        lineNumber: 166,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src/components/sections/guest-comments.tsx:169:24",
                                        "data-orchids-name": "div",
                                        className: "space-y-6 max-h-[400px] overflow-y-auto pr-4 -mr-4",
                                        children: isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            "data-orchids-id": "src/components/sections/guest-comments.tsx:171:32",
                                            "data-orchids-name": "p",
                                            className: "text-center text-muted-foreground py-8",
                                            children: "Memuat komentar..."
                                        }, void 0, false, {
                                            fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                            lineNumber: 171,
                                            columnNumber: 33
                                        }, this) : comments.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            "data-orchids-id": "src/components/sections/guest-comments.tsx:173:32",
                                            "data-orchids-name": "p",
                                            className: "text-center text-muted-foreground py-8",
                                            children: "Belum ada komentar. Jadilah yang pertama!"
                                        }, void 0, false, {
                                            fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                            lineNumber: 173,
                                            columnNumber: 33
                                        }, this) : comments.map((comment)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src/components/sections/guest-comments.tsx:176:36@comments",
                                                "data-orchids-name": "div",
                                                className: "border-b border-border/20 pb-4 last:border-b-0",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src/components/sections/guest-comments.tsx:177:40@comments",
                                                        "data-orchids-name": "div",
                                                        className: "flex items-center gap-2 mb-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                "data-orchids-id": "src/components/sections/guest-comments.tsx:178:44@comments",
                                                                "data-orchids-name": "p",
                                                                className: "font-bold text-foreground",
                                                                children: comment.name
                                                            }, void 0, false, {
                                                                fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                                                lineNumber: 178,
                                                                columnNumber: 45
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                "data-orchids-id": "src/components/sections/guest-comments.tsx:179:44@comments",
                                                                "data-orchids-name": "span",
                                                                className: "bg-accent text-accent-foreground text-[10px] font-semibold px-2 py-0.5 rounded-sm",
                                                                children: comment.status
                                                            }, void 0, false, {
                                                                fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                                                lineNumber: 179,
                                                                columnNumber: 45
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                                        lineNumber: 177,
                                                        columnNumber: 41
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        "data-orchids-id": "src/components/sections/guest-comments.tsx:183:40@comments",
                                                        "data-orchids-name": "p",
                                                        className: "text-xs text-muted-foreground mb-2",
                                                        children: comment.timestamp
                                                    }, void 0, false, {
                                                        fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                                        lineNumber: 183,
                                                        columnNumber: 41
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        "data-orchids-id": "src/components/sections/guest-comments.tsx:184:40@comments",
                                                        "data-orchids-name": "p",
                                                        className: "font-inria text-foreground text-sm whitespace-pre-line",
                                                        children: comment.message
                                                    }, void 0, false, {
                                                        fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                                        lineNumber: 184,
                                                        columnNumber: 41
                                                    }, this)
                                                ]
                                            }, comment.id, true, {
                                                fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                                lineNumber: 176,
                                                columnNumber: 37
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                        lineNumber: 169,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                lineNumber: 165,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src/components/sections/guest-comments.tsx:191:20",
                                "data-orchids-name": "div",
                                className: "flex justify-center items-center gap-x-3 sm:gap-x-4 mt-8 text-sm font-roboto",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        "data-orchids-id": "src/components/sections/guest-comments.tsx:192:23",
                                        "data-orchids-name": "a",
                                        href: "#",
                                        className: "text-muted-foreground hover:text-foreground transition-colors",
                                        children: "← Previous"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                        lineNumber: 192,
                                        columnNumber: 24
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        "data-orchids-id": "src/components/sections/guest-comments.tsx:193:23",
                                        "data-orchids-name": "a",
                                        href: "#",
                                        className: "text-foreground font-bold px-2",
                                        children: "1"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                        lineNumber: 193,
                                        columnNumber: 24
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        "data-orchids-id": "src/components/sections/guest-comments.tsx:194:23",
                                        "data-orchids-name": "a",
                                        href: "#",
                                        className: "text-muted-foreground hover:text-foreground transition-colors px-2",
                                        children: "2"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                        lineNumber: 194,
                                        columnNumber: 24
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        "data-orchids-id": "src/components/sections/guest-comments.tsx:195:23",
                                        "data-orchids-name": "a",
                                        href: "#",
                                        className: "text-muted-foreground hover:text-foreground transition-colors px-2",
                                        children: "3"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                        lineNumber: 195,
                                        columnNumber: 24
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        "data-orchids-id": "src/components/sections/guest-comments.tsx:196:23",
                                        "data-orchids-name": "a",
                                        href: "#",
                                        className: "text-muted-foreground hover:text-foreground transition-colors px-2",
                                        children: "4"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                        lineNumber: 196,
                                        columnNumber: 24
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        "data-orchids-id": "src/components/sections/guest-comments.tsx:197:23",
                                        "data-orchids-name": "a",
                                        href: "#",
                                        className: "text-muted-foreground hover:text-foreground transition-colors",
                                        children: "Next →"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                        lineNumber: 197,
                                        columnNumber: 24
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                                lineNumber: 191,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                        lineNumber: 120,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
                lineNumber: 111,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/user/app/src/components/sections/guest-comments.tsx",
        lineNumber: 100,
        columnNumber: 9
    }, this);
};
_s(GuestComments, "f4vF3a5p2+D6RwGazWWOb30cduc=");
_c = GuestComments;
const __TURBOPACK__default__export__ = GuestComments;
var _c;
__turbopack_context__.k.register(_c, "GuestComments");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/user/app/src/components/sections/closing-thanks.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/image.js [app-client] (ecmascript)");
;
;
const ClosingThanks = ()=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        "data-orchids-id": "src/components/sections/closing-thanks.tsx:5:4",
        "data-orchids-name": "section",
        className: "relative bg-[#4a3425] text-center overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/closing-thanks.tsx:7:6",
                "data-orchids-name": "div",
                className: "absolute inset-0",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    "data-orchids-id": "src/components/sections/closing-thanks.tsx:8:8",
                    "data-orchids-name": "img",
                    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/DSCF3636-1762343993433.JPG",
                    alt: "Luthfi & Helda background",
                    fill: true,
                    className: "object-cover"
                }, void 0, false, {
                    fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                    lineNumber: 8,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                lineNumber: 7,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/closing-thanks.tsx:17:6",
                "data-orchids-name": "div",
                className: "absolute inset-0 bg-black/70 z-10"
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/closing-thanks.tsx:20:6",
                "data-orchids-name": "div",
                className: "absolute top-0 left-0 right-0 w-full z-20",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    "data-orchids-id": "src/components/sections/closing-thanks.tsx:21:8",
                    "data-orchids-name": "img",
                    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c5b728e6-42aa-48bd-9e48-b595e9287580-zamza-my-id/assets/images/HEADBROWN4-1.png",
                    alt: "Decorative lace border",
                    width: 1539,
                    height: 320,
                    className: "w-full",
                    priority: true
                }, void 0, false, {
                    fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                    lineNumber: 21,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/closing-thanks.tsx:31:6",
                "data-orchids-name": "div",
                className: "relative z-30 container mx-auto px-4 py-24 md:py-32 flex flex-col items-center text-[#F5E6D3]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        "data-orchids-id": "src/components/sections/closing-thanks.tsx:32:8",
                        "data-orchids-name": "h2",
                        className: "font-cormorant text-4xl md:text-5xl font-normal",
                        children: "Terima Kasih"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        "data-orchids-id": "src/components/sections/closing-thanks.tsx:36:8",
                        "data-orchids-name": "p",
                        className: "font-inria text-base md:text-lg mt-2 mb-6",
                        children: "Atas Kehadiran & Doa Restunya"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src/components/sections/closing-thanks.tsx:40:8",
                        "data-orchids-name": "div",
                        className: "w-48 h-px bg-[#F5E6D3]/50"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        "data-orchids-id": "src/components/sections/closing-thanks.tsx:42:8",
                        "data-orchids-name": "p",
                        className: "font-inria text-sm md:text-base max-w-xl lg:max-w-2xl mx-auto leading-relaxed mt-6 mb-8",
                        children: "Merupakan suatu kehormatan dan kebahagiaan bagi kami sekeluarga apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai. Atas kehadiran serta doa restu, kami ucapkan terima kasih."
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                        lineNumber: 42,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        "data-orchids-id": "src/components/sections/closing-thanks.tsx:46:8",
                        "data-orchids-name": "p",
                        className: "font-inria text-base md:text-lg mt-8 mb-2",
                        children: "Sampai Jumpa di Hari Bahagia Kami,"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        "data-orchids-id": "src/components/sections/closing-thanks.tsx:50:8",
                        "data-orchids-name": "h1",
                        className: "font-imperial text-7xl md:text-8xl text-cream-white my-4",
                        children: "Luthfi & Helda"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src/components/sections/closing-thanks.tsx:54:8",
                        "data-orchids-name": "div",
                        className: "w-full max-w-4xl mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src/components/sections/closing-thanks.tsx:55:10",
                                "data-orchids-name": "div",
                                className: "flex flex-col items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-orchids-id": "src/components/sections/closing-thanks.tsx:56:12",
                                        "data-orchids-name": "p",
                                        className: "font-cormorant text-lg",
                                        children: "Keluarga Besar"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                                        lineNumber: 56,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-orchids-id": "src/components/sections/closing-thanks.tsx:57:12",
                                        "data-orchids-name": "p",
                                        className: "font-imperial text-4xl my-2",
                                        children: "Mempelai Pria"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                                        lineNumber: 57,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src/components/sections/closing-thanks.tsx:58:12",
                                        "data-orchids-name": "div",
                                        className: "w-32 h-px bg-[#F5E6D3]/50 my-2"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                                        lineNumber: 58,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-orchids-id": "src/components/sections/closing-thanks.tsx:59:12",
                                        "data-orchids-name": "p",
                                        className: "font-inria text-sm mt-2",
                                        children: "Bapak alm. Muhamad Shodiq & Almh. Ibu Siti Chasanah"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                                        lineNumber: 59,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                                lineNumber: 55,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src/components/sections/closing-thanks.tsx:64:10",
                                "data-orchids-name": "div",
                                className: "flex flex-col items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-orchids-id": "src/components/sections/closing-thanks.tsx:65:12",
                                        "data-orchids-name": "p",
                                        className: "font-cormorant text-lg",
                                        children: "Keluarga Besar"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                                        lineNumber: 65,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-orchids-id": "src/components/sections/closing-thanks.tsx:66:12",
                                        "data-orchids-name": "p",
                                        className: "font-imperial text-4xl my-2",
                                        children: "Mempelai Wanita"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                                        lineNumber: 66,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src/components/sections/closing-thanks.tsx:67:12",
                                        "data-orchids-name": "div",
                                        className: "w-32 h-px bg-[#F5E6D3]/50 my-2"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                                        lineNumber: 67,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-orchids-id": "src/components/sections/closing-thanks.tsx:68:12",
                                        "data-orchids-name": "p",
                                        className: "font-inria text-sm mt-2",
                                        children: "Bapak Umar Syarif & Ibu Anis Yulfida"
                                    }, void 0, false, {
                                        fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                                        lineNumber: 68,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                                lineNumber: 64,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                        lineNumber: 54,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/user/app/src/components/sections/closing-thanks.tsx",
        lineNumber: 5,
        columnNumber: 5
    }, this);
};
_c = ClosingThanks;
const __TURBOPACK__default__export__ = ClosingThanks;
var _c;
__turbopack_context__.k.register(_c, "ClosingThanks");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/user/app/src/components/sections/music-player.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/user/app/node_modules/lucide-react/dist/esm/icons/play.js [app-client] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__ = __turbopack_context__.i("[project]/user/app/node_modules/lucide-react/dist/esm/icons/pause.js [app-client] (ecmascript) <export default as Pause>");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__VolumeX$3e$__ = __turbopack_context__.i("[project]/user/app/node_modules/lucide-react/dist/esm/icons/volume-x.js [app-client] (ecmascript) <export default as VolumeX>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
/**
 * A floating music player component that provides background music control.
 * It appears as a fixed button in the bottom-right corner of the viewport,
 * styled according to the wedding invitation's theme.
 */ const MusicPlayer = ({ autoPlay = false })=>{
    _s();
    const audioRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [isPlaying, setIsPlaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [hasError, setHasError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const togglePlay = ()=>{
        const audio = audioRef.current;
        if (!audio) return;
        if (hasError) {
            console.log("Cannot play: audio has error");
            return;
        }
        if (isPlaying) {
            audio.pause();
        } else {
            audio.play().catch((error)=>{
                console.error("Audio playback failed:", error);
                setIsPlaying(false);
                setHasError(true);
            });
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MusicPlayer.useEffect": ()=>{
            if (autoPlay && audioRef.current) {
                const timer = setTimeout({
                    "MusicPlayer.useEffect.timer": ()=>{
                        console.log("Attempting auto-play...");
                        audioRef.current?.play().catch({
                            "MusicPlayer.useEffect.timer": (error)=>{
                                console.error("Auto-play failed:", error);
                                setHasError(true);
                            }
                        }["MusicPlayer.useEffect.timer"]);
                    }
                }["MusicPlayer.useEffect.timer"], 1000);
                return ({
                    "MusicPlayer.useEffect": ()=>clearTimeout(timer)
                })["MusicPlayer.useEffect"];
            }
        }
    }["MusicPlayer.useEffect"], [
        autoPlay
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MusicPlayer.useEffect": ()=>{
            const audio = audioRef.current;
            const handlePlay = {
                "MusicPlayer.useEffect.handlePlay": ()=>{
                    console.log("Audio playing");
                    setIsPlaying(true);
                    setHasError(false);
                }
            }["MusicPlayer.useEffect.handlePlay"];
            const handlePause = {
                "MusicPlayer.useEffect.handlePause": ()=>{
                    console.log("Audio paused");
                    setIsPlaying(false);
                }
            }["MusicPlayer.useEffect.handlePause"];
            const handleError = {
                "MusicPlayer.useEffect.handleError": (e)=>{
                    console.error("Audio error occurred:", e);
                    console.error("Audio error details:", e.target?.error);
                    setIsPlaying(false);
                    setHasError(true);
                    setIsLoading(false);
                }
            }["MusicPlayer.useEffect.handleError"];
            const handleCanPlay = {
                "MusicPlayer.useEffect.handleCanPlay": ()=>{
                    console.log("Audio can play - loaded successfully");
                    setIsLoading(false);
                    setHasError(false);
                }
            }["MusicPlayer.useEffect.handleCanPlay"];
            const handleLoadStart = {
                "MusicPlayer.useEffect.handleLoadStart": ()=>{
                    console.log("Audio loading started...");
                    setIsLoading(true);
                }
            }["MusicPlayer.useEffect.handleLoadStart"];
            if (audio) {
                audio.addEventListener("play", handlePlay);
                audio.addEventListener("pause", handlePause);
                audio.addEventListener("ended", handlePause);
                audio.addEventListener("error", handleError);
                audio.addEventListener("canplay", handleCanPlay);
                audio.addEventListener("loadstart", handleLoadStart);
            }
            return ({
                "MusicPlayer.useEffect": ()=>{
                    if (audio) {
                        audio.removeEventListener("play", handlePlay);
                        audio.removeEventListener("pause", handlePause);
                        audio.removeEventListener("ended", handlePause);
                        audio.removeEventListener("error", handleError);
                        audio.removeEventListener("canplay", handleCanPlay);
                        audio.removeEventListener("loadstart", handleLoadStart);
                    }
                }
            })["MusicPlayer.useEffect"];
        }
    }["MusicPlayer.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("audio", {
                "data-orchids-id": "src/components/sections/music-player.tsx:111:6@audioRef",
                "data-orchids-name": "audio",
                ref: audioRef,
                loop: true,
                preload: "auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("source", {
                        "data-orchids-id": "src/components/sections/music-player.tsx:116:8",
                        "data-orchids-name": "source",
                        src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/penjaga-hati-1762439308425.m4a",
                        type: "audio/mp4"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/music-player.tsx",
                        lineNumber: 116,
                        columnNumber: 9
                    }, this),
                    "Your browser does not support the audio element."
                ]
            }, void 0, true, {
                fileName: "[project]/user/app/src/components/sections/music-player.tsx",
                lineNumber: 111,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src/components/sections/music-player.tsx:120:6",
                "data-orchids-name": "div",
                className: "fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        "data-orchids-id": "src/components/sections/music-player.tsx:121:8@togglePlay",
                        "data-orchids-name": "button",
                        onClick: togglePlay,
                        "aria-label": isPlaying ? "Pause music" : "Play music",
                        disabled: hasError,
                        className: `
            w-14 h-14 bg-accent text-accent-foreground rounded-full 
            flex items-center justify-center 
            shadow-lg focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2
            transition-all duration-300 ease-in-out hover:scale-110
            ${isPlaying ? "animate-pulse" : ""}
            ${hasError ? "opacity-50 cursor-not-allowed" : ""}
            ${isLoading ? "opacity-70" : ""}
          `,
                        children: hasError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__VolumeX$3e$__["VolumeX"], {
                            "data-orchids-id": "src/components/sections/music-player.tsx:136:12",
                            "data-orchids-name": "VolumeX",
                            className: "w-6 h-6"
                        }, void 0, false, {
                            fileName: "[project]/user/app/src/components/sections/music-player.tsx",
                            lineNumber: 136,
                            columnNumber: 13
                        }, this) : isPlaying ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__["Pause"], {
                            "data-orchids-id": "src/components/sections/music-player.tsx:138:12",
                            "data-orchids-name": "Pause",
                            className: "w-6 h-6",
                            fill: "currentColor"
                        }, void 0, false, {
                            fileName: "[project]/user/app/src/components/sections/music-player.tsx",
                            lineNumber: 138,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                            "data-orchids-id": "src/components/sections/music-player.tsx:140:12",
                            "data-orchids-name": "Play",
                            className: "w-6 h-6 ml-1",
                            fill: "currentColor"
                        }, void 0, false, {
                            fileName: "[project]/user/app/src/components/sections/music-player.tsx",
                            lineNumber: 140,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/music-player.tsx",
                        lineNumber: 121,
                        columnNumber: 9
                    }, this),
                    hasError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src/components/sections/music-player.tsx:146:10",
                        "data-orchids-name": "div",
                        className: "absolute -top-12 right-0 bg-destructive text-destructive-foreground px-3 py-1 rounded text-xs whitespace-nowrap",
                        children: "Audio gagal dimuat"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/components/sections/music-player.tsx",
                        lineNumber: 146,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/user/app/src/components/sections/music-player.tsx",
                lineNumber: 120,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
};
_s(MusicPlayer, "a/LDghSG+Via34cRJ9v0aXT6EXo=");
_c = MusicPlayer;
const __TURBOPACK__default__export__ = MusicPlayer;
var _c;
__turbopack_context__.k.register(_c, "MusicPlayer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/user/app/src/app/page.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>Home)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$invitation$2d$overlay$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/src/components/sections/invitation-overlay.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$hero$2d$invitation$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/src/components/sections/hero-invitation.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$wedding$2d$header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/src/components/sections/wedding-header.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$quran$2d$verse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/src/components/sections/quran-verse.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$wedding$2d$couple$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/src/components/sections/wedding-couple.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$love$2d$story$2d$timeline$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/src/components/sections/love-story-timeline.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$wedding$2d$events$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/src/components/sections/wedding-events.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$photo$2d$gallery$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/src/components/sections/photo-gallery.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$guest$2d$comments$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/src/components/sections/guest-comments.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$closing$2d$thanks$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/src/components/sections/closing-thanks.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$music$2d$player$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/user/app/src/components/sections/music-player.tsx [app-client] (ecmascript)");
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
function Home() {
    _s();
    const [isInvitationOpened, setIsInvitationOpened] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$invitation$2d$overlay$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                "data-orchids-id": "src/app/page.tsx:21:6",
                "data-orchids-name": "InvitationOverlay",
                onOpen: ()=>setIsInvitationOpened(true)
            }, void 0, false, {
                fileName: "[project]/user/app/src/app/page.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                "data-orchids-id": "src/app/page.tsx:23:6",
                "data-orchids-name": "main",
                className: "min-h-screen",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$hero$2d$invitation$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        "data-orchids-id": "src/app/page.tsx:24:8",
                        "data-orchids-name": "HeroInvitation"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/app/page.tsx",
                        lineNumber: 24,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src/app/page.tsx:26:8",
                        "data-orchids-name": "div",
                        className: "bg-background py-16",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$wedding$2d$header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            "data-orchids-id": "src/app/page.tsx:27:10",
                            "data-orchids-name": "WeddingHeader"
                        }, void 0, false, {
                            fileName: "[project]/user/app/src/app/page.tsx",
                            lineNumber: 27,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/app/page.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$quran$2d$verse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        "data-orchids-id": "src/app/page.tsx:30:8",
                        "data-orchids-name": "QuranVerse"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/app/page.tsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$wedding$2d$couple$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        "data-orchids-id": "src/app/page.tsx:32:8",
                        "data-orchids-name": "WeddingCouple"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/app/page.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$love$2d$story$2d$timeline$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        "data-orchids-id": "src/app/page.tsx:34:8",
                        "data-orchids-name": "LoveStoryTimeline"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/app/page.tsx",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$wedding$2d$events$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        "data-orchids-id": "src/app/page.tsx:36:8",
                        "data-orchids-name": "WeddingEvents"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/app/page.tsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$photo$2d$gallery$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        "data-orchids-id": "src/app/page.tsx:38:8",
                        "data-orchids-name": "PhotoGallery"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/app/page.tsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$guest$2d$comments$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        "data-orchids-id": "src/app/page.tsx:40:8",
                        "data-orchids-name": "GuestComments"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/app/page.tsx",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$closing$2d$thanks$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        "data-orchids-id": "src/app/page.tsx:42:8",
                        "data-orchids-name": "ClosingThanks"
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/app/page.tsx",
                        lineNumber: 42,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$user$2f$app$2f$src$2f$components$2f$sections$2f$music$2d$player$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        "data-orchids-id": "src/app/page.tsx:44:8",
                        "data-orchids-name": "MusicPlayer",
                        autoPlay: isInvitationOpened
                    }, void 0, false, {
                        fileName: "[project]/user/app/src/app/page.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/user/app/src/app/page.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s(Home, "NOC33aUacQrlGxBO/mYB/4dsWNw=");
_c = Home;
var _c;
__turbopack_context__.k.register(_c, "Home");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
}]);

//# sourceMappingURL=user_app_src_5a18da29._.js.map