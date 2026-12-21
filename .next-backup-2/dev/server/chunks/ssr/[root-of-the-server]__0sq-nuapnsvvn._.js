module.exports = [
"[externals]/next/dist/server/app-render/module-loading/track-module-loading.external.js [external] (next/dist/server/app-render/module-loading/track-module-loading.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/module-loading/track-module-loading.external.js", () => require("next/dist/server/app-render/module-loading/track-module-loading.external.js"));

module.exports = mod;
}),
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[project]/app/opengraph-image--metadata.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$opengraph$2d$image$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/opengraph-image.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$lib$2f$metadata$2f$get$2d$metadata$2d$route$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.29.13_@opentelemetry+api@1.10.0_@playwright+test@1.65.0_@type_5374c575d15d0b25a76e595009718d71/node_modules/next/dist/lib/metadata/get-metadata-route.js [app-rsc] (ecmascript)");
;
;
const imageModule = {
    alt: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$opengraph$2d$image$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["alt"],
    contentType: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$opengraph$2d$image$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["contentType"],
    size: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$opengraph$2d$image$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["size"]
};
async function __TURBOPACK__default__export__(props) {
    const { __metadata_id__: _, ...params } = await props.params;
    const imageUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$lib$2f$metadata$2f$get$2d$metadata$2d$route$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fillMetadataSegment"])("/", params, "opengraph-image", false);
    function getImageMetadata(imageMetadata, idParam) {
        const data = {
            alt: imageMetadata.alt,
            type: imageMetadata.contentType || 'image/png',
            url: imageUrl + (idParam ? '/' + idParam : '') + '?' + "a0fddf22cb0feec0"
        };
        const { size } = imageMetadata;
        if (size) {
            data.width = size.width;
            data.height = size.height;
        }
        return data;
    }
    return [
        getImageMetadata(imageModule, '')
    ];
}
}),
"[project]/app/opengraph-image--metadata.js [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/opengraph-image--metadata.js [app-rsc] (ecmascript)"));
}),
"[project]/app/opengraph-image.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "alt",
    ()=>alt,
    "contentType",
    ()=>contentType,
    "default",
    ()=>OpenGraphImage,
    "size",
    ()=>size
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.29.13_@opentelemetry+api@1.10.0_@playwright+test@1.65.0_@type_5374c575d15d0b25a76e595009718d71/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$og$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.29.13_@opentelemetry+api@1.10.0_@playwright+test@1.65.0_@type_5374c575d15d0b25a76e595009718d71/node_modules/next/og.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/brand.ts [app-rsc] (ecmascript)");
;
;
;
const alt = `${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND_NAME"]} — ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND_TAGLINE"]}`;
const size = {
    width: 1200,
    height: 630
};
const contentType = "image/png";
function getSiteHostname(url) {
    try {
        return new URL(url).hostname.replace(/^www\./, "");
    } catch  {
        return url.replace(/^https?:\/\//, "").replace(/^www\./, "");
    }
}
async function OpenGraphImage() {
    const domain = getSiteHostname(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_URL"]);
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$og$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ImageResponse"](/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 64px",
            backgroundColor: "#0E1012",
            backgroundImage: "radial-gradient(circle at 18% 12%, rgba(224, 138, 102, 0.22), transparent 46%), radial-gradient(circle at 86% 84%, rgba(180, 83, 47, 0.20), transparent 48%)",
            color: "#F2F3F4",
            fontFamily: "sans-serif"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                            padding: "10px 20px",
                            borderRadius: "9999px",
                            backgroundColor: "#15181B",
                            border: "1px solid #25292D",
                            fontSize: "20px",
                            color: "#F2F3F4"
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    width: "12px",
                                    height: "12px",
                                    borderRadius: "9999px",
                                    backgroundColor: "#10B981"
                                }
                            }, void 0, false, {
                                fileName: "[project]/app/opengraph-image.tsx",
                                lineNumber: 61,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Taking on new website projects"
                            }, void 0, false, {
                                fileName: "[project]/app/opengraph-image.tsx",
                                lineNumber: 69,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/opengraph-image.tsx",
                        lineNumber: 48,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            padding: "10px 20px",
                            borderRadius: "9999px",
                            backgroundColor: "#15181B",
                            border: "1px solid #25292D",
                            fontSize: "20px",
                            color: "#98A0A8"
                        },
                        children: domain
                    }, void 0, false, {
                        fileName: "[project]/app/opengraph-image.tsx",
                        lineNumber: 72,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/opengraph-image.tsx",
                lineNumber: 40,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px",
                    maxWidth: "960px"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            fontSize: "26px",
                            fontWeight: 700,
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            color: "#E08A66"
                        },
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND_NAME"]
                    }, void 0, false, {
                        fileName: "[project]/app/opengraph-image.tsx",
                        lineNumber: 97,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "flex",
                            fontSize: "66px",
                            fontWeight: 800,
                            lineHeight: 1.08,
                            letterSpacing: "-0.02em",
                            color: "#F2F3F4"
                        },
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND_TAGLINE"]
                    }, void 0, false, {
                        fileName: "[project]/app/opengraph-image.tsx",
                        lineNumber: 111,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "flex",
                            fontSize: "26px",
                            lineHeight: 1.4,
                            color: "#98A0A8"
                        },
                        children: "Pages open instantly, look great on any screen, and help customers find you on Google."
                    }, void 0, false, {
                        fileName: "[project]/app/opengraph-image.tsx",
                        lineNumber: 124,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/opengraph-image.tsx",
                lineNumber: 89,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            gap: "14px"
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: "flex",
                                    padding: "12px 20px",
                                    borderRadius: "14px",
                                    backgroundColor: "#121218",
                                    border: "1px solid #22222E",
                                    fontSize: "20px",
                                    color: "#FAFAFC"
                                },
                                children: "Pages open instantly"
                            }, void 0, false, {
                                fileName: "[project]/app/opengraph-image.tsx",
                                lineNumber: 153,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: "flex",
                                    padding: "12px 20px",
                                    borderRadius: "14px",
                                    backgroundColor: "#121218",
                                    border: "1px solid #22222E",
                                    fontSize: "20px",
                                    color: "#FAFAFC"
                                },
                                children: "Looks great on any screen"
                            }, void 0, false, {
                                fileName: "[project]/app/opengraph-image.tsx",
                                lineNumber: 166,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/opengraph-image.tsx",
                        lineNumber: 146,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            padding: "14px 26px",
                            borderRadius: "16px",
                            backgroundColor: "#B4532F",
                            color: "#F4F5F6",
                            fontSize: "22px",
                            fontWeight: 700
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "Chat on WhatsApp"
                        }, void 0, false, {
                            fileName: "[project]/app/opengraph-image.tsx",
                            lineNumber: 194,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/opengraph-image.tsx",
                        lineNumber: 181,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/opengraph-image.tsx",
                lineNumber: 138,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/opengraph-image.tsx",
        lineNumber: 24,
        columnNumber: 7
    }, this), {
        ...size
    });
}
}),
"[project]/lib/brand.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// TODO(owner): "ClickGrow" is a temporary test name — update BRAND_NAME, logo, and icons when final brand is chosen.
__turbopack_context__.s([
    "BRAND_LOCATION",
    ()=>BRAND_LOCATION,
    "BRAND_LOGO_HEIGHT",
    ()=>BRAND_LOGO_HEIGHT,
    "BRAND_LOGO_URL",
    ()=>BRAND_LOGO_URL,
    "BRAND_LOGO_WIDTH",
    ()=>BRAND_LOGO_WIDTH,
    "BRAND_NAME",
    ()=>BRAND_NAME,
    "BRAND_SOCIALS",
    ()=>BRAND_SOCIALS,
    "BRAND_TAGLINE",
    ()=>BRAND_TAGLINE,
    "CONTACT_EMAIL",
    ()=>CONTACT_EMAIL,
    "OWNER_NAME",
    ()=>OWNER_NAME,
    "SITE_URL",
    ()=>SITE_URL
]);
const BRAND_NAME = "ClickGrow";
const BRAND_TAGLINE = "Websites that bring you customers";
const SITE_URL = ("TURBOPACK compile-time value", "https://tnwr.in") || "https://tnwr.in";
const OWNER_NAME = "Rahul Tanwar";
const CONTACT_EMAIL = process.env.NEXT_EMAIL || ("TURBOPACK compile-time value", "rahul@tnwr.in") || process.env.CONTACT_EMAIL || "rahul@tnwr.in";
const BRAND_LOCATION = "Himachal Pradesh, India";
const BRAND_SOCIALS = {
    github: "https://github.com/rahultanwar007",
    linkedin: "https://linkedin.com/in/rahultanwar"
};
const BRAND_LOGO_URL = "https://res.cloudinary.com/duzsrrztk/image/upload/v1797412268/clickgrow_xhdwio.png";
const BRAND_LOGO_WIDTH = 2172;
const BRAND_LOGO_HEIGHT = 724;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0sq-nuapnsvvn._.js.map