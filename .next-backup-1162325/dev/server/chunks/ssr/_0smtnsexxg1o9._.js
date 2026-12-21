module.exports = [
"[project]/components/site/device-frames.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BrowserFrame",
    ()=>BrowserFrame,
    "PhoneFrame",
    ()=>PhoneFrame,
    "cleanDisplayDomain",
    ()=>cleanDisplayDomain,
    "resolveProjectScreenshotSrc",
    ()=>resolveProjectScreenshotSrc,
    "shouldSkipNextImageOptimization",
    ()=>shouldSkipNextImageOptimization
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.29.13_@opentelemetry+api@1.10.0_@playwright+test@1.65.0_@type_5374c575d15d0b25a76e595009718d71/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.29.13_@opentelemetry+api@1.10.0_@playwright+test@1.65.0_@type_5374c575d15d0b25a76e595009718d71/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.29.13_@opentelemetry+api@1.10.0_@playwright+test@1.65.0_@type_5374c575d15d0b25a76e595009718d71/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$screenshot$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/screenshot.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$cn$40$0$2e$5$2e$2$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/cn@0.5.2/node_modules/cn/dist/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-ssr] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/external-link.mjs [app-ssr] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/globe.mjs [app-ssr] (ecmascript) <export default as Globe>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/lock.mjs [app-ssr] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/smartphone.mjs [app-ssr] (ecmascript) <export default as Smartphone>");
"use client";
;
;
;
;
;
;
const ALLOWED_IMAGE_HOSTS = new Set([
    "res.cloudinary.com",
    "api.microlink.io",
    "s0.wp.com"
]);
function shouldSkipNextImageOptimization(src) {
    if (!src) return true;
    if (src.startsWith("/api/")) return true;
    if (src.startsWith("data:") || src.startsWith("blob:")) return true;
    if (src.split("?", 1)[0].toLowerCase().endsWith(".svg")) return true;
    if (src.startsWith("/")) return false;
    try {
        const parsed = new URL(src);
        if (parsed.protocol !== "https:") return true;
        const host = parsed.hostname.toLowerCase();
        if (ALLOWED_IMAGE_HOSTS.has(host) || host.endsWith(".amazonaws.com")) {
            return false;
        }
        return true;
    } catch  {
        return true;
    }
}
function cleanDisplayDomain(url) {
    if (!url) return "live-preview";
    try {
        const parsed = new URL(url);
        return parsed.hostname.replace(/^www\./, "");
    } catch  {
        return url.replace(/^https?:\/\//, "").replace(/^www\./, "");
    }
}
function resolveProjectScreenshotSrc({ coverUrl, mobileCoverUrl, liveUrl, viewport, cacheVersion }) {
    const versionParam = cacheVersion ? `&v=${cacheVersion}` : "";
    if (viewport === "desktop") {
        if (coverUrl) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$screenshot$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["optimizeScreenshotUrl"])(coverUrl, "desktop");
        if (liveUrl) {
            return `/api/screenshot?url=${encodeURIComponent(liveUrl)}&viewport=desktop${versionParam}`;
        }
        if (mobileCoverUrl) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$screenshot$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["optimizeScreenshotUrl"])(mobileCoverUrl, "desktop");
        return null;
    }
    if (mobileCoverUrl) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$screenshot$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["optimizeScreenshotUrl"])(mobileCoverUrl, "mobile");
    if (!coverUrl && liveUrl) {
        return `/api/screenshot?url=${encodeURIComponent(liveUrl)}&viewport=mobile${versionParam}`;
    }
    if (coverUrl) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$screenshot$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["optimizeScreenshotUrl"])(coverUrl, "mobile");
    return null;
}
function BrowserFrame({ src, alt, liveUrl, domainLabel, cacheVersion, width = 1440, height = 900, sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 640px", priority = false, preload = false, showVisitBadge = true, fallbackTitle, fallbackSubtitle = "Live client website", className, imageClassName }) {
    const [loadedSrc, setLoadedSrc] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [errorSrc, setErrorSrc] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const resolvedSrc = src ?? resolveProjectScreenshotSrc({
        liveUrl,
        viewport: "desktop",
        cacheVersion
    });
    const domain = domainLabel || cleanDisplayDomain(liveUrl);
    const shouldPreload = Boolean(preload || priority);
    const isLoaded = Boolean(resolvedSrc && loadedSrc === resolvedSrc);
    const hasError = Boolean(resolvedSrc && errorSrc === resolvedSrc);
    const unoptimized = resolvedSrc ? shouldSkipNextImageOptimization(resolvedSrc) : true;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$cn$40$0$2e$5$2e$2$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("group/browser relative w-full rounded-xl overflow-hidden border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-md", className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between gap-2 px-3 py-2 border-b border-border bg-secondary/50 select-none",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1.5 shrink-0",
                        "aria-hidden": "true",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-2.5 h-2.5 rounded-full bg-red-400/80 dark:bg-red-500/70"
                            }, void 0, false, {
                                fileName: "[project]/components/site/device-frames.tsx",
                                lineNumber: 145,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-2.5 h-2.5 rounded-full bg-amber-400/80 dark:bg-amber-500/70"
                            }, void 0, false, {
                                fileName: "[project]/components/site/device-frames.tsx",
                                lineNumber: 146,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-2.5 h-2.5 rounded-full bg-emerald-400/80 dark:bg-emerald-500/70"
                            }, void 0, false, {
                                fileName: "[project]/components/site/device-frames.tsx",
                                lineNumber: 147,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/site/device-frames.tsx",
                        lineNumber: 144,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-background/80 border border-border text-sm font-mono text-muted-foreground min-w-0 max-w-[200px] sm:max-w-xs",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                className: "w-3.5 h-3.5 text-primary shrink-0",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/components/site/device-frames.tsx",
                                lineNumber: 151,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "truncate",
                                children: domain
                            }, void 0, false, {
                                fileName: "[project]/components/site/device-frames.tsx",
                                lineNumber: 152,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/site/device-frames.tsx",
                        lineNumber: 150,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1 text-muted-foreground shrink-0",
                        children: liveUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: liveUrl,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            "aria-label": `Open ${domain} in new tab`,
                            className: "p-1 rounded hover:text-primary transition",
                            onClick: (e)=>e.stopPropagation(),
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                className: "w-3.5 h-3.5",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/components/site/device-frames.tsx",
                                lineNumber: 165,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/site/device-frames.tsx",
                            lineNumber: 157,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__["Globe"], {
                            className: "w-3.5 h-3.5 opacity-60",
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/components/site/device-frames.tsx",
                            lineNumber: 168,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/site/device-frames.tsx",
                        lineNumber: 155,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/site/device-frames.tsx",
                lineNumber: 143,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative w-full aspect-[16/10] bg-background overflow-hidden flex items-center justify-center",
                children: [
                    resolvedSrc && !isLoaded && !hasError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-muted/50 animate-pulse flex flex-col items-center justify-center gap-2 z-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__["Globe"], {
                                className: "w-6 h-6 text-muted-foreground/50 animate-spin",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/components/site/device-frames.tsx",
                                lineNumber: 177,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm font-mono text-muted-foreground/70",
                                children: "Loading preview..."
                            }, void 0, false, {
                                fileName: "[project]/components/site/device-frames.tsx",
                                lineNumber: 181,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/site/device-frames.tsx",
                        lineNumber: 176,
                        columnNumber: 11
                    }, this),
                    resolvedSrc && !hasError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                        src: resolvedSrc,
                        alt: alt,
                        width: width,
                        height: height,
                        sizes: sizes,
                        quality: 75,
                        preload: shouldPreload,
                        loading: shouldPreload ? undefined : "lazy",
                        unoptimized: unoptimized,
                        onLoad: ()=>setLoadedSrc(resolvedSrc),
                        onError: ()=>{
                            setErrorSrc(resolvedSrc);
                            setLoadedSrc(resolvedSrc);
                        },
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$cn$40$0$2e$5$2e$2$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("w-full h-full object-cover object-top transition-all duration-500 ease-out group-hover/browser:scale-[1.03]", isLoaded ? "opacity-100" : "opacity-0", imageClassName)
                    }, void 0, false, {
                        fileName: "[project]/components/site/device-frames.tsx",
                        lineNumber: 188,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full h-full flex flex-col items-center justify-center p-6 text-center bg-secondary/30",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__["Globe"], {
                                className: "w-8 h-8 text-primary/40 mb-2",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/components/site/device-frames.tsx",
                                lineNumber: 211,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "font-display text-base font-semibold text-foreground",
                                children: fallbackTitle || alt
                            }, void 0, false, {
                                fileName: "[project]/components/site/device-frames.tsx",
                                lineNumber: 212,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-sm text-muted-foreground mt-0.5",
                                children: fallbackSubtitle
                            }, void 0, false, {
                                fileName: "[project]/components/site/device-frames.tsx",
                                lineNumber: 215,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/site/device-frames.tsx",
                        lineNumber: 210,
                        columnNumber: 11
                    }, this),
                    liveUrl && showVisitBadge && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: liveUrl,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-background/90 hover:bg-background text-foreground text-sm font-semibold shadow-lg border border-border backdrop-blur-md sm:opacity-0 sm:group-hover/browser:opacity-100 transition-all duration-200",
                        onClick: (e)=>e.stopPropagation(),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Visit Live Site"
                            }, void 0, false, {
                                fileName: "[project]/components/site/device-frames.tsx",
                                lineNumber: 229,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                className: "w-4 h-4 text-primary",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/components/site/device-frames.tsx",
                                lineNumber: 230,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/site/device-frames.tsx",
                        lineNumber: 222,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/site/device-frames.tsx",
                lineNumber: 174,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/site/device-frames.tsx",
        lineNumber: 136,
        columnNumber: 5
    }, this);
}
function PhoneFrame({ src, alt, liveUrl, cacheVersion, width = 390, height = 844, sizes = "(max-width: 640px) 75vw, 280px", priority = false, preload = false, fallbackTitle, className, imageClassName }) {
    const [loadedSrc, setLoadedSrc] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [errorSrc, setErrorSrc] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const resolvedSrc = src ?? resolveProjectScreenshotSrc({
        liveUrl,
        viewport: "mobile",
        cacheVersion
    });
    const shouldPreload = Boolean(preload || priority);
    const isLoaded = Boolean(resolvedSrc && loadedSrc === resolvedSrc);
    const hasError = Boolean(resolvedSrc && errorSrc === resolvedSrc);
    const unoptimized = resolvedSrc ? shouldSkipNextImageOptimization(resolvedSrc) : true;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$cn$40$0$2e$5$2e$2$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("relative w-full max-w-[280px] mx-auto rounded-[2.25rem] border-4 border-border bg-card shadow-xl p-2 select-none", className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-20 h-4 mx-auto mb-1.5 rounded-full bg-secondary border border-border/80",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/components/site/device-frames.tsx",
                lineNumber: 293,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative w-full aspect-[9/19.5] rounded-[1.75rem] overflow-hidden bg-background border border-border/60 flex items-center justify-center",
                children: [
                    resolvedSrc && !isLoaded && !hasError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-muted/50 animate-pulse flex flex-col items-center justify-center gap-2 z-0 p-4 text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__["Smartphone"], {
                                className: "w-6 h-6 text-muted-foreground/50",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/components/site/device-frames.tsx",
                                lineNumber: 302,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm font-mono text-muted-foreground/70",
                                children: "Loading mobile view..."
                            }, void 0, false, {
                                fileName: "[project]/components/site/device-frames.tsx",
                                lineNumber: 306,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/site/device-frames.tsx",
                        lineNumber: 301,
                        columnNumber: 11
                    }, this),
                    resolvedSrc && !hasError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                        src: resolvedSrc,
                        alt: alt,
                        width: width,
                        height: height,
                        sizes: sizes,
                        quality: 75,
                        preload: shouldPreload,
                        loading: shouldPreload ? undefined : "lazy",
                        unoptimized: unoptimized,
                        onLoad: ()=>setLoadedSrc(resolvedSrc),
                        onError: ()=>{
                            setErrorSrc(resolvedSrc);
                            setLoadedSrc(resolvedSrc);
                        },
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$cn$40$0$2e$5$2e$2$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("w-full h-full object-cover object-top transition-opacity duration-500 ease-out", isLoaded ? "opacity-100" : "opacity-0", imageClassName)
                    }, void 0, false, {
                        fileName: "[project]/components/site/device-frames.tsx",
                        lineNumber: 313,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full h-full flex flex-col items-center justify-center p-5 text-center bg-secondary/30",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__["Smartphone"], {
                                className: "w-7 h-7 text-primary/40 mb-2",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/components/site/device-frames.tsx",
                                lineNumber: 336,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "font-display text-sm font-semibold text-foreground",
                                children: fallbackTitle || alt
                            }, void 0, false, {
                                fileName: "[project]/components/site/device-frames.tsx",
                                lineNumber: 340,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-sm text-muted-foreground mt-1",
                                children: "Mobile preview"
                            }, void 0, false, {
                                fileName: "[project]/components/site/device-frames.tsx",
                                lineNumber: 343,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/site/device-frames.tsx",
                        lineNumber: 335,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/site/device-frames.tsx",
                lineNumber: 299,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-24 h-1 mx-auto mt-2 rounded-full bg-muted-foreground/30",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/components/site/device-frames.tsx",
                lineNumber: 351,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/site/device-frames.tsx",
        lineNumber: 286,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/site/reveal.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Reveal",
    ()=>Reveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.29.13_@opentelemetry+api@1.10.0_@playwright+test@1.65.0_@type_5374c575d15d0b25a76e595009718d71/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.29.13_@opentelemetry+api@1.10.0_@playwright+test@1.65.0_@type_5374c575d15d0b25a76e595009718d71/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$cn$40$0$2e$5$2e$2$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/cn@0.5.2/node_modules/cn/dist/index.js [app-ssr] (ecmascript) <locals>");
"use client";
;
;
;
function Reveal({ children, className, variant = "up", delay = 0 }) {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [revealed, setRevealed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = ref.current;
        if (!el) return;
        const prefersReducedMotion = ("TURBOPACK compile-time value", "undefined") !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
            const id = requestAnimationFrame(()=>setRevealed(true));
            return ()=>cancelAnimationFrame(id);
        }
        if (el.getBoundingClientRect().top < window.innerHeight * 0.78) {
            const id = requestAnimationFrame(()=>setRevealed(true));
            return ()=>cancelAnimationFrame(id);
        }
        const observer = new IntersectionObserver((entries)=>{
            for (const entry of entries){
                if (entry.isIntersecting) {
                    setRevealed(true);
                    observer.unobserve(el);
                    break;
                }
            }
        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -60px 0px"
        });
        observer.observe(el);
        return ()=>observer.disconnect();
    }, []);
    const style = delay ? {
        "--reveal-delay": `${delay}ms`
    } : undefined;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$29$2e$13_$40$opentelemetry$2b$api$40$1$2e$10$2e$0_$40$playwright$2b$test$40$1$2e$65$2e$0_$40$type_5374c575d15d0b25a76e595009718d71$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        "data-revealed": revealed ? "true" : "false",
        "data-reveal-variant": variant,
        style: style,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$cn$40$0$2e$5$2e$2$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("reveal-item", className),
        children: children
    }, void 0, false, {
        fileName: "[project]/components/site/reveal.tsx",
        lineNumber: 68,
        columnNumber: 5
    }, this);
}
}),
"[project]/lib/screenshot.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildFallbackScreenshotUrl",
    ()=>buildFallbackScreenshotUrl,
    "buildMicrolinkScreenshotUrl",
    ()=>buildMicrolinkScreenshotUrl,
    "fetchLiveScreenshotBuffer",
    ()=>fetchLiveScreenshotBuffer,
    "optimizeScreenshotUrl",
    ()=>optimizeScreenshotUrl
]);
function optimizeScreenshotUrl(url, viewport) {
    if (!url.includes("res.cloudinary.com/") || !url.includes("/image/upload/")) {
        return url;
    }
    // Avoid double-transforming URLs that already specify optimization directives
    if (/\/image\/upload\/[^/]*f_auto/.test(url)) {
        return url;
    }
    const width = viewport === "mobile" ? 540 : 1200;
    return url.replace("/image/upload/", `/image/upload/f_auto,q_auto:good,w_${width}/`);
}
function buildMicrolinkScreenshotUrl(targetUrl, viewport) {
    const base = `https://api.microlink.io/?url=${encodeURIComponent(targetUrl)}&screenshot=true&meta=false&embed=screenshot.url`;
    if (viewport === "mobile") {
        return `${base}&viewport.width=390&viewport.height=844&viewport.isMobile=true&viewport.deviceScaleFactor=2`;
    }
    return `${base}&viewport.width=1440&viewport.height=900&viewport.isMobile=false&viewport.deviceScaleFactor=2`;
}
function buildFallbackScreenshotUrl(targetUrl, viewport) {
    const width = viewport === "mobile" ? 480 : 1280;
    return `https://s0.wp.com/mshots/v1/${encodeURIComponent(targetUrl)}?w=${width}`;
}
async function fetchLiveScreenshotBuffer(targetUrl, viewport) {
    const urls = [
        buildMicrolinkScreenshotUrl(targetUrl, viewport),
        buildFallbackScreenshotUrl(targetUrl, viewport)
    ];
    let lastError = null;
    for (const upstreamUrl of urls){
        try {
            const res = await fetch(upstreamUrl, {
                signal: AbortSignal.timeout(10000),
                headers: {
                    "User-Agent": "tnwr-portfolio-screenshot-bot/1.0"
                }
            });
            if (!res.ok) {
                lastError = new Error(`Upstream returned HTTP ${res.status}`);
                continue;
            }
            const contentType = res.headers.get("content-type") || "image/png";
            if (!contentType.startsWith("image/")) {
                lastError = new Error(`Unexpected content-type: ${contentType}`);
                continue;
            }
            const arrayBuffer = await res.arrayBuffer();
            if (arrayBuffer.byteLength < 1000) {
                lastError = new Error("Captured image buffer was empty or too small");
                continue;
            }
            return {
                buffer: Buffer.from(arrayBuffer),
                contentType
            };
        } catch (err) {
            lastError = err instanceof Error ? err : new Error(String(err));
        }
    }
    throw lastError || new Error("Failed to capture live screenshot");
}
}),
"[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/external-link.mjs [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconData",
    ()=>__iconData,
    "default",
    ()=>ExternalLink
]);
/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/createLucideIcon.mjs [app-ssr] (ecmascript)");
;
const __iconData = {
    name: "external-link",
    size: 24,
    node: [
        [
            "path",
            {
                d: "M15 3h6v6",
                key: "1q9fwt"
            }
        ],
        [
            "path",
            {
                d: "M10 14 21 3",
                key: "gplh6r"
            }
        ],
        [
            "path",
            {
                d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
                key: "a6xqqp"
            }
        ]
    ]
};
__iconData.node;
const ExternalLink = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])(__iconData);
;
}),
"[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/external-link.mjs [app-ssr] (ecmascript) <export default as ExternalLink>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ExternalLink",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/external-link.mjs [app-ssr] (ecmascript)");
}),
"[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/globe.mjs [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconData",
    ()=>__iconData,
    "default",
    ()=>Globe
]);
/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/createLucideIcon.mjs [app-ssr] (ecmascript)");
;
const __iconData = {
    name: "globe",
    size: 24,
    node: [
        [
            "circle",
            {
                cx: "12",
                cy: "12",
                r: "10",
                key: "1mglay"
            }
        ],
        [
            "path",
            {
                d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
                key: "13o1zl"
            }
        ],
        [
            "path",
            {
                d: "M2 12h20",
                key: "9i4pu4"
            }
        ]
    ]
};
__iconData.node;
const Globe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])(__iconData);
;
}),
"[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/globe.mjs [app-ssr] (ecmascript) <export default as Globe>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Globe",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/globe.mjs [app-ssr] (ecmascript)");
}),
"[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/lock.mjs [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconData",
    ()=>__iconData,
    "default",
    ()=>Lock
]);
/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/createLucideIcon.mjs [app-ssr] (ecmascript)");
;
const __iconData = {
    name: "lock",
    size: 24,
    node: [
        [
            "rect",
            {
                width: "18",
                height: "11",
                x: "3",
                y: "11",
                rx: "2",
                ry: "2",
                key: "1w4ew1"
            }
        ],
        [
            "path",
            {
                d: "M7 11V7a5 5 0 0 1 10 0v4",
                key: "fwvmzm"
            }
        ]
    ]
};
__iconData.node;
const Lock = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])(__iconData);
;
}),
"[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/lock.mjs [app-ssr] (ecmascript) <export default as Lock>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Lock",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/lock.mjs [app-ssr] (ecmascript)");
}),
"[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/smartphone.mjs [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconData",
    ()=>__iconData,
    "default",
    ()=>Smartphone
]);
/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/createLucideIcon.mjs [app-ssr] (ecmascript)");
;
const __iconData = {
    name: "smartphone",
    size: 24,
    node: [
        [
            "rect",
            {
                width: "14",
                height: "20",
                x: "5",
                y: "2",
                rx: "2",
                ry: "2",
                key: "1yt0o3"
            }
        ],
        [
            "path",
            {
                d: "M12 18h.01",
                key: "mhygvu"
            }
        ]
    ]
};
__iconData.node;
const Smartphone = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])(__iconData);
;
}),
"[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/smartphone.mjs [app-ssr] (ecmascript) <export default as Smartphone>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Smartphone",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$72$2e$0_$40$types$2b$react$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.72.0_@types+react@19.3.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/smartphone.mjs [app-ssr] (ecmascript)");
}),
];

//# sourceMappingURL=_0smtnsexxg1o9._.js.map