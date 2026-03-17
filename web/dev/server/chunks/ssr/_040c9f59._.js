module.exports = [
"[project]/services/http.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HttpError",
    ()=>HttpError,
    "apiFetch",
    ()=>apiFetch
]);
class HttpError extends Error {
    status;
    data;
    constructor(message, status, data){
        super(message);
        this.name = "HttpError";
        this.status = status;
        this.data = data;
    }
}
function isPlainObject(value) {
    return typeof value === "object" && value !== null && Object.prototype.toString.call(value) === "[object Object]";
}
function toHeaders(init) {
    if (!init) return new Headers();
    return init instanceof Headers ? new Headers(init) : new Headers(init);
}
async function apiFetch(input, init = {}) {
    const { method = "GET", body, headers, ...rest } = init;
    const resolvedHeaders = toHeaders(headers);
    if (body !== undefined) {
        if (!resolvedHeaders.has("content-type")) {
            resolvedHeaders.set("content-type", "application/json");
        }
    }
    const requestInit = {
        ...rest,
        method,
        headers: resolvedHeaders,
        body: body === undefined ? undefined : typeof body === "string" ? body : isPlainObject(body) || Array.isArray(body) ? JSON.stringify(body) : body
    };
    const { mockFetch } = await __turbopack_context__.A("[project]/services/interceptors/mock.ts [app-rsc] (ecmascript, async loader)");
    const response = await mockFetch(input, requestInit);
    const contentType = response.headers.get("content-type") ?? "";
    const isJson = contentType.includes("application/json");
    const data = isJson ? await response.json().catch(()=>undefined) : undefined;
    if (!response.ok) {
        const message = data?.message ?? response.statusText ?? "Request failed";
        throw new HttpError(message, response.status, data);
    }
    return data;
}
}),
"[project]/services/api/refining.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "postRefiningCalculate",
    ()=>postRefiningCalculate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$http$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/services/http.ts [app-rsc] (ecmascript)");
;
async function postRefiningCalculate(body, init) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$http$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["apiFetch"])("/api/v1/refining/calculate", {
        method: "POST",
        body,
        cache: "no-store",
        next: init?.next
    });
}
}),
"[project]/features/calculator/services/actions.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"407de1e9c566847a3efec4208d0aecf04239328b84":"calculateRefiningAction"},"",""] */ __turbopack_context__.s([
    "calculateRefiningAction",
    ()=>calculateRefiningAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$api$2f$refining$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/services/api/refining.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
async function calculateRefiningAction(input) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$api$2f$refining$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["postRefiningCalculate"])(input);
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    calculateRefiningAction
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(calculateRefiningAction, "407de1e9c566847a3efec4208d0aecf04239328b84", null);
}),
"[project]/.next-internal/server/app/(routes)/calculator/page/actions.js { ACTIONS_MODULE0 => \"[project]/features/calculator/services/actions.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$features$2f$calculator$2f$services$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/features/calculator/services/actions.ts [app-rsc] (ecmascript)");
;
}),
"[project]/.next-internal/server/app/(routes)/calculator/page/actions.js { ACTIONS_MODULE0 => \"[project]/features/calculator/services/actions.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "407de1e9c566847a3efec4208d0aecf04239328b84",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$features$2f$calculator$2f$services$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["calculateRefiningAction"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$next$2d$internal$2f$server$2f$app$2f28$routes$292f$calculator$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$features$2f$calculator$2f$services$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.next-internal/server/app/(routes)/calculator/page/actions.js { ACTIONS_MODULE0 => "[project]/features/calculator/services/actions.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$features$2f$calculator$2f$services$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/features/calculator/services/actions.ts [app-rsc] (ecmascript)");
}),
"[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

/* eslint-disable import/no-extraneous-dependencies */ Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "registerServerReference", {
    enumerable: true,
    get: function() {
        return _server.registerServerReference;
    }
});
const _server = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)"); //# sourceMappingURL=server-reference.js.map
}),
"[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

// This function ensures that all the exported values are valid server actions,
// during the runtime. By definition all actions are required to be async
// functions, but here we can only check that they are functions.
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ensureServerEntryExports", {
    enumerable: true,
    get: function() {
        return ensureServerEntryExports;
    }
});
function ensureServerEntryExports(actions) {
    for(let i = 0; i < actions.length; i++){
        const action = actions[i];
        if (typeof action !== 'function') {
            throw Object.defineProperty(new Error(`A "use server" file can only export async functions, found ${typeof action}.\nRead more: https://nextjs.org/docs/messages/invalid-use-server-value`), "__NEXT_ERROR_CODE", {
                value: "E352",
                enumerable: false,
                configurable: true
            });
        }
    }
} //# sourceMappingURL=action-validate.js.map
}),
];

//# sourceMappingURL=_040c9f59._.js.map