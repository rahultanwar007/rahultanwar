module.exports = [
"[externals]/next/dist/server/lib/incremental-cache/tags-manifest.external.js [external] (next/dist/server/lib/incremental-cache/tags-manifest.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/lib/incremental-cache/tags-manifest.external.js", () => require("next/dist/server/lib/incremental-cache/tags-manifest.external.js"));

module.exports = mod;
}),
"[project]/app/(site)/layout.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "default",
    ()=>SiteLayout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.29.13_@opentelemetry+api@1.10.0_@playwright+test@1.65.0_@type_5374c575d15d0b25a76e595009718d71/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$navbar$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/site/navbar.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$footer$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/site/footer.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$floating$2d$whatsapp$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/site/floating-whatsapp.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$json$2d$ld$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/site/json-ld.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$queries$2f$site$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/queries/site.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/env.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/brand.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$queries$2f$site$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$queries$2f$site$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
;
async function SiteLayout({ children }) {
    const settings = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$queries$2f$site$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSiteSettings"])();
    const siteEmail = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["env"].NEXT_EMAIL || settings?.email || __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_EMAIL"] || __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CONTACT_EMAIL"];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex flex-col w-full text-foreground",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$json$2d$ld$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["OrganizationJsonLd"], {}, void 0, false, {
                fileName: "[project]/app/(site)/layout.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$json$2d$ld$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PersonJsonLd"], {}, void 0, false, {
                fileName: "[project]/app/(site)/layout.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$navbar$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Navbar"], {}, void 0, false, {
                fileName: "[project]/app/(site)/layout.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex-1 w-full fade-slide",
                children: children
            }, void 0, false, {
                fileName: "[project]/app/(site)/layout.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$footer$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Footer"], {
                email: siteEmail,
                githubUrl: settings?.githubUrl ?? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND_SOCIALS"].github,
                linkedinUrl: settings?.linkedinUrl ?? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND_SOCIALS"].linkedin
            }, void 0, false, {
                fileName: "[project]/app/(site)/layout.tsx",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$floating$2d$whatsapp$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["FloatingWhatsApp"], {}, void 0, false, {
                fileName: "[project]/app/(site)/layout.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/(site)/layout.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/app/(site)/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/(site)/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/components/site/floating-whatsapp.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FloatingWhatsApp",
    ()=>FloatingWhatsApp
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.29.13_@opentelemetry+api@1.10.0_@playwright+test@1.65.0_@type_5374c575d15d0b25a76e595009718d71/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.29.13_@opentelemetry+api@1.10.0_@playwright+test@1.65.0_@type_5374c575d15d0b25a76e595009718d71/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/message-circle.mjs [app-rsc] (ecmascript) <export default as MessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/whatsapp.ts [app-rsc] (ecmascript)");
;
;
;
;
function FloatingWhatsApp() {
    const href = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getWhatsAppUrl"])("Hi, I'd like to discuss a website for my business.");
    const external = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isExternalWhatsAppUrl"])(href);
    const classes = "fixed z-30 bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px))] right-4 md:bottom-[calc(1.5rem+env(safe-area-inset-bottom,0px))] md:right-6 h-12 w-12 md:h-14 md:w-14 rounded-full bg-emerald-700 text-white hover:bg-emerald-600 hover:scale-105 floating-wa-pulse shadow-lg shadow-emerald-700/25 active:scale-95 transition flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
    const content = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                className: "h-6 w-6",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/components/site/floating-whatsapp.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: "Chat on WhatsApp"
            }, void 0, false, {
                fileName: "[project]/components/site/floating-whatsapp.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/site/floating-whatsapp.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
    if (external) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
            href: href,
            target: "_blank",
            rel: "noopener noreferrer",
            "aria-label": "Chat on WhatsApp",
            title: "Chat on WhatsApp",
            className: classes,
            children: content
        }, void 0, false, {
            fileName: "[project]/components/site/floating-whatsapp.tsx",
            lineNumber: 23,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
        href: href,
        "aria-label": "Chat on WhatsApp",
        title: "Chat on WhatsApp",
        className: classes,
        children: content
    }, void 0, false, {
        fileName: "[project]/components/site/floating-whatsapp.tsx",
        lineNumber: 37,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/site/footer.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Footer",
    ()=>Footer
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.29.13_@opentelemetry+api@1.10.0_@playwright+test@1.65.0_@type_5374c575d15d0b25a76e595009718d71/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const Footer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call Footer() from the server but Footer is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/site/footer.tsx", "Footer");
}),
"[project]/components/site/footer.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$footer$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/site/footer.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$footer$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/site/json-ld.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ArticleJsonLd",
    ()=>ArticleJsonLd,
    "OrganizationJsonLd",
    ()=>OrganizationJsonLd,
    "PersonJsonLd",
    ()=>PersonJsonLd,
    "ProjectJsonLd",
    ()=>ProjectJsonLd
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.29.13_@opentelemetry+api@1.10.0_@playwright+test@1.65.0_@type_5374c575d15d0b25a76e595009718d71/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/brand.ts [app-rsc] (ecmascript)");
;
function safeJsonLd(schema) {
    return JSON.stringify(schema).replace(/</g, "\\u003c");
}
;
function OrganizationJsonLd() {
    const schema = {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND_NAME"],
        description: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND_TAGLINE"],
        url: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_URL"],
        logo: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND_LOGO_URL"],
        email: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CONTACT_EMAIL"],
        founder: {
            "@type": "Person",
            name: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["OWNER_NAME"]
        },
        address: {
            "@type": "PostalAddress",
            addressRegion: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND_LOCATION"],
            addressCountry: "IN"
        },
        sameAs: [
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND_SOCIALS"].github,
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND_SOCIALS"].linkedin
        ]
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("script", {
        type: "application/ld+json",
        dangerouslySetInnerHTML: {
            __html: safeJsonLd(schema)
        }
    }, void 0, false, {
        fileName: "[project]/components/site/json-ld.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
function PersonJsonLd() {
    const schema = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["OWNER_NAME"],
        url: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_URL"],
        image: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND_LOGO_URL"],
        jobTitle: `Founder at ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND_NAME"]}`,
        worksFor: {
            "@type": "Organization",
            name: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND_NAME"],
            url: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_URL"]
        },
        sameAs: [
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND_SOCIALS"].github,
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND_SOCIALS"].linkedin
        ]
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("script", {
        type: "application/ld+json",
        dangerouslySetInnerHTML: {
            __html: safeJsonLd(schema)
        }
    }, void 0, false, {
        fileName: "[project]/components/site/json-ld.tsx",
        lineNumber: 63,
        columnNumber: 5
    }, this);
}
function ArticleJsonLd({ title, description, publishedAt, url, imageUrl }) {
    const schema = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: title,
        description,
        datePublished: publishedAt,
        dateModified: publishedAt,
        url,
        image: imageUrl || `${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_URL"]}/opengraph-image`,
        author: {
            "@type": "Person",
            name: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["OWNER_NAME"],
            url: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_URL"]
        },
        publisher: {
            "@type": "Organization",
            name: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND_NAME"],
            logo: {
                "@type": "ImageObject",
                url: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND_LOGO_URL"]
            }
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("script", {
        type: "application/ld+json",
        dangerouslySetInnerHTML: {
            __html: safeJsonLd(schema)
        }
    }, void 0, false, {
        fileName: "[project]/components/site/json-ld.tsx",
        lineNumber: 108,
        columnNumber: 5
    }, this);
}
function ProjectJsonLd({ title, description, url }) {
    const schema = {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: title,
        description,
        url,
        creator: {
            "@type": "Organization",
            name: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND_NAME"],
            url: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_URL"]
        },
        author: {
            "@type": "Person",
            name: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["OWNER_NAME"]
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("script", {
        type: "application/ld+json",
        dangerouslySetInnerHTML: {
            __html: safeJsonLd(schema)
        }
    }, void 0, false, {
        fileName: "[project]/components/site/json-ld.tsx",
        lineNumber: 142,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/site/navbar.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Navbar",
    ()=>Navbar
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.29.13_@opentelemetry+api@1.10.0_@playwright+test@1.65.0_@type_5374c575d15d0b25a76e595009718d71/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const Navbar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call Navbar() from the server but Navbar is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/site/navbar.tsx", "Navbar");
}),
"[project]/components/site/navbar.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$navbar$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/site/navbar.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$navbar$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/lib/env.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SITE_EMAIL",
    ()=>SITE_EMAIL,
    "env",
    ()=>env
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .object>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .string>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .enum>");
;
const envSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    // Database
    DATABASE_URL: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1, "DATABASE_URL is required").default("postgresql://portfolio:portfolio@localhost:5432/portfolio"),
    // Redis
    REDIS_URL: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().default("redis://localhost:6379"),
    // Better Auth
    BETTER_AUTH_SECRET: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().default(()=>process.env.AUTH_SECRET || "dev-secret-change-in-production-min-32-chars"),
    BETTER_AUTH_URL: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().url().default("http://localhost:3000"),
    // Storage
    STORAGE_PROVIDER: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "cloudinary",
        "s3"
    ]).default("cloudinary"),
    // Cloudinary
    CLOUDINARY_CLOUD_NAME: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    CLOUDINARY_API_KEY: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    CLOUDINARY_API_SECRET: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    // AWS S3
    AWS_REGION: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().default("ap-south-1"),
    AWS_ACCESS_KEY_ID: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    AWS_SECRET_ACCESS_KEY: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    AWS_S3_BUCKET: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    AWS_ENDPOINT: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    // Email
    RESEND_API_KEY: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    NEXT_EMAIL: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().email().optional(),
    NEXT_PUBLIC_EMAIL: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().email().optional(),
    CONTACT_EMAIL: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().email().default("rahul@tnwr.in"),
    // Spam Protection (Turnstile)
    TURNSTILE_SECRET_KEY: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    // Site Info
    NEXT_PUBLIC_SITE_URL: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().url().default("http://localhost:3000"),
    NEXT_PUBLIC_WHATSAPP_NUMBER: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    NODE_ENV: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zod$40$4$2e$6$2e$7$2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "development",
        "production",
        "test"
    ]).default("development")
});
const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
    console.error("❌ Invalid environment variables:", parsed.error.flatten().fieldErrors);
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
}
const env = parsed.success ? parsed.data : envSchema.parse({});
const SITE_EMAIL = env.NEXT_EMAIL || env.NEXT_PUBLIC_EMAIL || env.CONTACT_EMAIL;
}),
"[project]/lib/prisma.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "prisma",
    ()=>prisma
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$pg$40$8$2e$23$2e$1$2f$node_modules$2f$pg$29$__ = __turbopack_context__.i("[externals]/pg [external] (pg, esm_import, [project]/node_modules/.pnpm/pg@8.23.1/node_modules/pg)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$prisma$2b$adapter$2d$pg$40$7$2e$10$2e$1$2f$node_modules$2f40$prisma$2f$adapter$2d$pg$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@prisma+adapter-pg@7.10.1/node_modules/@prisma/adapter-pg/dist/index.mjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$prisma$2b$client$40$7$2e$10$2e$1_prisma$40$7$2e$10$2e$1_$40$types$2b$node$40$22$2e$20$2e$5_$40$types$2b$react$2d$dom$40$19$2e$3$2e$0_$40$types$2b$_3a8ef182954666fb0a9c787121234ea5$2f$node_modules$2f40$prisma$2f$client$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/node_modules/.pnpm/@prisma+client@7.10.1_prisma@7.10.1_@types+node@22.20.5_@types+react-dom@19.3.0_@types+_3a8ef182954666fb0a9c787121234ea5/node_modules/@prisma/client)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/env.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$pg$40$8$2e$23$2e$1$2f$node_modules$2f$pg$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$prisma$2b$adapter$2d$pg$40$7$2e$10$2e$1$2f$node_modules$2f40$prisma$2f$adapter$2d$pg$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$pg$40$8$2e$23$2e$1$2f$node_modules$2f$pg$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$prisma$2b$adapter$2d$pg$40$7$2e$10$2e$1$2f$node_modules$2f40$prisma$2f$adapter$2d$pg$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
const globalForPrisma = globalThis;
function createPrismaClient() {
    const connectionString = process.env.DATABASE_URL || __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["env"].DATABASE_URL || "postgresql://portfolio:portfolio@localhost:5432/portfolio";
    const pool = globalForPrisma.pgPool ?? new __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$pg$40$8$2e$23$2e$1$2f$node_modules$2f$pg$29$__["Pool"]({
        connectionString,
        max: 3,
        connectionTimeoutMillis: 5000
    });
    if ("TURBOPACK compile-time truthy", 1) {
        globalForPrisma.pgPool = pool;
    }
    const adapter = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$prisma$2b$adapter$2d$pg$40$7$2e$10$2e$1$2f$node_modules$2f40$prisma$2f$adapter$2d$pg$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PrismaPg"](pool);
    return new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$prisma$2b$client$40$7$2e$10$2e$1_prisma$40$7$2e$10$2e$1_$40$types$2b$node$40$22$2e$20$2e$5_$40$types$2b$react$2d$dom$40$19$2e$3$2e$0_$40$types$2b$_3a8ef182954666fb0a9c787121234ea5$2f$node_modules$2f40$prisma$2f$client$29$__["PrismaClient"]({
        adapter
    });
}
const prisma = globalForPrisma.prisma ?? createPrismaClient();
if ("TURBOPACK compile-time truthy", 1) {
    globalForPrisma.prisma = prisma;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/queries/site.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "$$RSC_SERVER_CACHE_0",
    ()=>$$RSC_SERVER_CACHE_0,
    "$$RSC_SERVER_CACHE_1",
    ()=>$$RSC_SERVER_CACHE_1,
    "$$RSC_SERVER_CACHE_2",
    ()=>$$RSC_SERVER_CACHE_2,
    "$$RSC_SERVER_CACHE_3",
    ()=>$$RSC_SERVER_CACHE_3,
    "$$RSC_SERVER_CACHE_4",
    ()=>$$RSC_SERVER_CACHE_4,
    "$$RSC_SERVER_CACHE_5",
    ()=>$$RSC_SERVER_CACHE_5,
    "$$RSC_SERVER_CACHE_6",
    ()=>$$RSC_SERVER_CACHE_6,
    "$$RSC_SERVER_CACHE_7",
    ()=>$$RSC_SERVER_CACHE_7,
    "$$RSC_SERVER_CACHE_8",
    ()=>$$RSC_SERVER_CACHE_8,
    "$$RSC_SERVER_CACHE_9",
    ()=>$$RSC_SERVER_CACHE_9,
    "getAboutData",
    ()=>getAboutData,
    "getAllTags",
    ()=>getAllTags,
    "getHomepageData",
    ()=>getHomepageData,
    "getPostBySlug",
    ()=>getPostBySlug,
    "getPosts",
    ()=>getPosts,
    "getProjectBySlug",
    ()=>getProjectBySlug,
    "getProjects",
    ()=>getProjects,
    "getServicesData",
    ()=>getServicesData,
    "getSiteSettings",
    ()=>getSiteSettings,
    "getUnreadInquiriesCount",
    ()=>getUnreadInquiriesCount
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.29.13_@opentelemetry+api@1.10.0_@playwright+test@1.65.0_@type_5374c575d15d0b25a76e595009718d71/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$cache$2d$wrapper$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.29.13_@opentelemetry+api@1.10.0_@playwright+test@1.65.0_@type_5374c575d15d0b25a76e595009718d71/node_modules/next/dist/build/webpack/loaders/next-flight-loader/cache-wrapper.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.29.13_@opentelemetry+api@1.10.0_@playwright+test@1.65.0_@type_5374c575d15d0b25a76e595009718d71/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
/* __next_internal_action_entry_do_not_use__ [{"80103f1632eea8b6e5113e1d07ac854b9bb9b1bb81":{"name":"$$RSC_SERVER_CACHE_0"},"80480d77e491d98b9b9e902189c938eee80ea22a64":{"name":"$$RSC_SERVER_CACHE_7"},"8079a41f129e40b99eae0e368bc7ac1383e303ebcc":{"name":"$$RSC_SERVER_CACHE_6"},"807c31abb658720a54a9427c836173fdf782256233":{"name":"$$RSC_SERVER_CACHE_1"},"80b54cab8e92dca1fb9ec661384b8ebbb0cd78057d":{"name":"$$RSC_SERVER_CACHE_9"},"80d8ea2dd7490fded265e3a0925ad1b7f17fcca99a":{"name":"$$RSC_SERVER_CACHE_8"},"c03168a6087f3369820eb3e1238801ad52a8dbf79f":{"name":"$$RSC_SERVER_CACHE_3"},"c035c10380c124e9c57567a7f9175b1a1c064dc5c8":{"name":"$$RSC_SERVER_CACHE_2"},"c0d4b47ce1281136c696c1fafa517bb62f05def04a":{"name":"$$RSC_SERVER_CACHE_5"},"c0e103f7c90e5c09b1d518815562ec1e765834f607":{"name":"$$RSC_SERVER_CACHE_4"}},"lib/queries/site.ts",""] */ var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.29.13_@opentelemetry+api@1.10.0_@playwright+test@1.65.0_@type_5374c575d15d0b25a76e595009718d71/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
function applyCache(tags, profile) {
    try {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cacheTag"])(...tags);
        const timeProfiles = {
            hours: {
                revalidate: 3600,
                expire: 86400
            },
            days: {
                revalidate: 86400,
                expire: 604800
            },
            weeks: {
                revalidate: 604800,
                expire: 2592000
            }
        };
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cacheLife"])(timeProfiles[profile]);
    } catch  {
    // Graceful fallback outside Next.js request/compile context (e.g. Vitest)
    }
}
const $$RSC_SERVER_CACHE_0_INNER = async function getSiteSettings() {
    applyCache([
        "settings"
    ], "days");
    try {
        return await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].siteSettings.findUnique({
            where: {
                id: "singleton"
            }
        });
    } catch (err) {
        console.warn("[getSiteSettings] DB unavailable during build:", err.message);
        return null;
    }
};
var $$RSC_SERVER_CACHE_0 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(function getSiteSettings() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$cache$2d$wrapper$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])("default", "80103f1632eea8b6e5113e1d07ac854b9bb9b1bb81", 0, $$RSC_SERVER_CACHE_0_INNER, []);
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])($$RSC_SERVER_CACHE_0, "80103f1632eea8b6e5113e1d07ac854b9bb9b1bb81", null);
Object["defineProperty"]($$RSC_SERVER_CACHE_0, "name", {
    value: "getSiteSettings"
});
var getSiteSettings = $$RSC_SERVER_CACHE_0;
const $$RSC_SERVER_CACHE_1_INNER = async function getHomepageData() {
    applyCache([
        "homepage",
        "settings",
        "services",
        "skills",
        "projects",
        "testimonials",
        "posts"
    ], "hours");
    try {
        const [settings, services, skills, projects, experiences, testimonials, recentPosts] = await Promise.all([
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].siteSettings.findUnique({
                where: {
                    id: "singleton"
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].service.findMany({
                where: {
                    visible: true
                },
                orderBy: {
                    order: "asc"
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].skill.findMany({
                orderBy: [
                    {
                        category: "asc"
                    },
                    {
                        order: "asc"
                    }
                ]
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].project.findMany({
                where: {
                    status: "PUBLISHED"
                },
                orderBy: [
                    {
                        featured: "desc"
                    },
                    {
                        order: "asc"
                    }
                ],
                take: 6,
                include: {
                    coverMedia: true,
                    mobileCoverMedia: true
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].experience.findMany({
                where: {
                    visible: true
                },
                orderBy: {
                    order: "asc"
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].testimonial.findMany({
                where: {
                    visible: true
                },
                orderBy: {
                    order: "asc"
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].post.findMany({
                where: {
                    status: "PUBLISHED"
                },
                orderBy: {
                    publishedAt: "desc"
                },
                take: 3,
                include: {
                    coverMedia: true,
                    tags: {
                        include: {
                            tag: true
                        }
                    }
                }
            })
        ]);
        return {
            settings,
            services,
            skills,
            projects,
            experiences,
            testimonials,
            recentPosts
        };
    } catch (err) {
        console.warn("[getHomepageData] DB unavailable during build:", err.message);
        return {
            settings: null,
            services: [],
            skills: [],
            projects: [],
            experiences: [],
            testimonials: [],
            recentPosts: []
        };
    }
};
var $$RSC_SERVER_CACHE_1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(function getHomepageData() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$cache$2d$wrapper$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])("default", "807c31abb658720a54a9427c836173fdf782256233", 0, $$RSC_SERVER_CACHE_1_INNER, []);
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])($$RSC_SERVER_CACHE_1, "807c31abb658720a54a9427c836173fdf782256233", null);
Object["defineProperty"]($$RSC_SERVER_CACHE_1, "name", {
    value: "getHomepageData"
});
var getHomepageData = $$RSC_SERVER_CACHE_1;
function normalizeProjectCategoryFilter(category) {
    if (!category || category === "all" || category === "All Projects") {
        return undefined;
    }
    const key = category.toLowerCase();
    if (key === "fullstack" || key === "full-stack" || key === "full stack") {
        return [
            "Full-Stack",
            "Full Stack",
            "fullstack"
        ];
    }
    if (key === "backend" || key === "backend & api") {
        return [
            "Backend & API",
            "backend",
            "API & Tools"
        ];
    }
    if (key === "ai" || key === "ai & ml") {
        return [
            "AI & ML",
            "ai"
        ];
    }
    if (key === "frontend") {
        return [
            "Frontend",
            "frontend"
        ];
    }
    return [
        category
    ];
}
const $$RSC_SERVER_CACHE_2_INNER = async function getProjects(category) {
    applyCache([
        "projects"
    ], "hours");
    const categoryMatches = normalizeProjectCategoryFilter(category);
    try {
        return await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].project.findMany({
            where: {
                status: "PUBLISHED",
                ...categoryMatches ? {
                    category: {
                        in: categoryMatches
                    }
                } : {}
            },
            orderBy: [
                {
                    featured: "desc"
                },
                {
                    order: "asc"
                }
            ],
            include: {
                coverMedia: true,
                mobileCoverMedia: true,
                images: {
                    include: {
                        media: true
                    },
                    orderBy: {
                        order: "asc"
                    }
                }
            }
        });
    } catch (err) {
        console.warn("[getProjects] DB unavailable during build:", err.message);
        return [];
    }
};
var $$RSC_SERVER_CACHE_2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(function getProjects() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$cache$2d$wrapper$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])("default", "c035c10380c124e9c57567a7f9175b1a1c064dc5c8", 0, $$RSC_SERVER_CACHE_2_INNER, Array.prototype.slice.call(arguments, 0, 1));
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])($$RSC_SERVER_CACHE_2, "c035c10380c124e9c57567a7f9175b1a1c064dc5c8", null);
Object["defineProperty"]($$RSC_SERVER_CACHE_2, "name", {
    value: "getProjects"
});
var getProjects = $$RSC_SERVER_CACHE_2;
const $$RSC_SERVER_CACHE_3_INNER = async function getProjectBySlug(slug) {
    applyCache([
        "projects",
        `project:${slug}`
    ], "days");
    try {
        return await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].project.findUnique({
            where: {
                slug
            },
            include: {
                coverMedia: true,
                mobileCoverMedia: true,
                images: {
                    include: {
                        media: true
                    },
                    orderBy: {
                        order: "asc"
                    }
                }
            }
        });
    } catch (err) {
        console.warn("[getProjectBySlug] DB unavailable during build:", err.message);
        return null;
    }
};
var $$RSC_SERVER_CACHE_3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(function getProjectBySlug() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$cache$2d$wrapper$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])("default", "c03168a6087f3369820eb3e1238801ad52a8dbf79f", 0, $$RSC_SERVER_CACHE_3_INNER, Array.prototype.slice.call(arguments, 0, 1));
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])($$RSC_SERVER_CACHE_3, "c03168a6087f3369820eb3e1238801ad52a8dbf79f", null);
Object["defineProperty"]($$RSC_SERVER_CACHE_3, "name", {
    value: "getProjectBySlug"
});
var getProjectBySlug = $$RSC_SERVER_CACHE_3;
const $$RSC_SERVER_CACHE_4_INNER = async function getPosts(tagSlug) {
    applyCache([
        "posts"
    ], "hours");
    try {
        return await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].post.findMany({
            where: {
                status: "PUBLISHED",
                ...tagSlug ? {
                    tags: {
                        some: {
                            tag: {
                                slug: tagSlug
                            }
                        }
                    }
                } : {}
            },
            orderBy: {
                publishedAt: "desc"
            },
            include: {
                coverMedia: true,
                tags: {
                    include: {
                        tag: true
                    }
                }
            }
        });
    } catch (err) {
        console.warn("[getPosts] DB unavailable during build:", err.message);
        return [];
    }
};
var $$RSC_SERVER_CACHE_4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(function getPosts() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$cache$2d$wrapper$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])("default", "c0e103f7c90e5c09b1d518815562ec1e765834f607", 0, $$RSC_SERVER_CACHE_4_INNER, Array.prototype.slice.call(arguments, 0, 1));
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])($$RSC_SERVER_CACHE_4, "c0e103f7c90e5c09b1d518815562ec1e765834f607", null);
Object["defineProperty"]($$RSC_SERVER_CACHE_4, "name", {
    value: "getPosts"
});
var getPosts = $$RSC_SERVER_CACHE_4;
const $$RSC_SERVER_CACHE_5_INNER = async function getPostBySlug(slug) {
    applyCache([
        "posts",
        `post:${slug}`
    ], "days");
    try {
        return await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].post.findUnique({
            where: {
                slug,
                status: "PUBLISHED"
            },
            include: {
                coverMedia: true,
                tags: {
                    include: {
                        tag: true
                    }
                }
            }
        });
    } catch (err) {
        console.warn("[getPostBySlug] DB unavailable during build:", err.message);
        return null;
    }
};
var $$RSC_SERVER_CACHE_5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(function getPostBySlug() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$cache$2d$wrapper$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])("default", "c0d4b47ce1281136c696c1fafa517bb62f05def04a", 0, $$RSC_SERVER_CACHE_5_INNER, Array.prototype.slice.call(arguments, 0, 1));
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])($$RSC_SERVER_CACHE_5, "c0d4b47ce1281136c696c1fafa517bb62f05def04a", null);
Object["defineProperty"]($$RSC_SERVER_CACHE_5, "name", {
    value: "getPostBySlug"
});
var getPostBySlug = $$RSC_SERVER_CACHE_5;
const $$RSC_SERVER_CACHE_6_INNER = async function getServicesData() {
    applyCache([
        "services"
    ], "days");
    try {
        return await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].service.findMany({
            where: {
                visible: true
            },
            orderBy: {
                order: "asc"
            }
        });
    } catch (err) {
        console.warn("[getServicesData] DB unavailable during build:", err.message);
        return [];
    }
};
var $$RSC_SERVER_CACHE_6 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(function getServicesData() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$cache$2d$wrapper$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])("default", "8079a41f129e40b99eae0e368bc7ac1383e303ebcc", 0, $$RSC_SERVER_CACHE_6_INNER, []);
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])($$RSC_SERVER_CACHE_6, "8079a41f129e40b99eae0e368bc7ac1383e303ebcc", null);
Object["defineProperty"]($$RSC_SERVER_CACHE_6, "name", {
    value: "getServicesData"
});
var getServicesData = $$RSC_SERVER_CACHE_6;
const $$RSC_SERVER_CACHE_7_INNER = async function getAboutData() {
    applyCache([
        "experiences",
        "skills",
        "testimonials"
    ], "days");
    try {
        const [experiences, skills, testimonials] = await Promise.all([
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].experience.findMany({
                where: {
                    visible: true
                },
                orderBy: {
                    order: "asc"
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].skill.findMany({
                orderBy: [
                    {
                        category: "asc"
                    },
                    {
                        order: "asc"
                    }
                ]
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].testimonial.findMany({
                where: {
                    visible: true
                },
                orderBy: {
                    order: "asc"
                }
            })
        ]);
        return {
            experiences,
            skills,
            testimonials
        };
    } catch (err) {
        console.warn("[getAboutData] DB unavailable during build:", err.message);
        return {
            experiences: [],
            skills: [],
            testimonials: []
        };
    }
};
var $$RSC_SERVER_CACHE_7 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(function getAboutData() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$cache$2d$wrapper$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])("default", "80480d77e491d98b9b9e902189c938eee80ea22a64", 0, $$RSC_SERVER_CACHE_7_INNER, []);
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])($$RSC_SERVER_CACHE_7, "80480d77e491d98b9b9e902189c938eee80ea22a64", null);
Object["defineProperty"]($$RSC_SERVER_CACHE_7, "name", {
    value: "getAboutData"
});
var getAboutData = $$RSC_SERVER_CACHE_7;
const $$RSC_SERVER_CACHE_8_INNER = async function getAllTags() {
    applyCache([
        "tags",
        "posts"
    ], "days");
    try {
        return await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].tag.findMany({
            include: {
                _count: {
                    select: {
                        posts: true
                    }
                }
            }
        });
    } catch (err) {
        console.warn("[getAllTags] DB unavailable during build:", err.message);
        return [];
    }
};
var $$RSC_SERVER_CACHE_8 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(function getAllTags() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$cache$2d$wrapper$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])("default", "80d8ea2dd7490fded265e3a0925ad1b7f17fcca99a", 0, $$RSC_SERVER_CACHE_8_INNER, []);
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])($$RSC_SERVER_CACHE_8, "80d8ea2dd7490fded265e3a0925ad1b7f17fcca99a", null);
Object["defineProperty"]($$RSC_SERVER_CACHE_8, "name", {
    value: "getAllTags"
});
var getAllTags = $$RSC_SERVER_CACHE_8;
const $$RSC_SERVER_CACHE_9_INNER = async function getUnreadInquiriesCount() {
    applyCache([
        "inquiries"
    ], "hours");
    try {
        return await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].inquiry.count({
            where: {
                status: "NEW"
            }
        });
    } catch  {
        return 0;
    }
};
var $$RSC_SERVER_CACHE_9 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(function getUnreadInquiriesCount() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$cache$2d$wrapper$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])("default", "80b54cab8e92dca1fb9ec661384b8ebbb0cd78057d", 0, $$RSC_SERVER_CACHE_9_INNER, []);
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])($$RSC_SERVER_CACHE_9, "80b54cab8e92dca1fb9ec661384b8ebbb0cd78057d", null);
Object["defineProperty"]($$RSC_SERVER_CACHE_9, "name", {
    value: "getUnreadInquiriesCount"
});
var getUnreadInquiriesCount = $$RSC_SERVER_CACHE_9;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1xx3t8z_0rqrl._.js.map