import Middleware from '../Base/Middleware.js';
import { GlobalsType } from '../Types/System.js';
/**
 * @module express-api/Middleware/Cors
 * @class Cors
 * @extends Middleware
 * @description Middleware class providing cors patching to outgoing response
 * @author Paul Smith (ulsmith) <paul.smith@ulsmith.net>
 * @license MIT
 */
export default class Cors<T extends GlobalsType> extends Middleware<T> {
    /**
     * @public @static @method corsHeaders
     * @description Build CORS headers when the request origin is on the allow list
     * @param {String} origin The request Origin header
     * @param {String} corsList Comma separated allow list from EAPI_CORS_LIST
     * @return {Object} CORS headers, or an empty object when the origin is not allowed
     */
    static corsHeaders(origin?: string, corsList?: string): {
        [key: string]: string;
    };
    /**
     * @public @method out
     * @description Invoke middleware for outgoing response
     * @param {Object} response The outgoing response to API Gateway
     */
    out(response: any): any;
}
//# sourceMappingURL=Cors.d.ts.map