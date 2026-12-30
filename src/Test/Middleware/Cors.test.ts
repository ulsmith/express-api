import Cors from '../../Middleware/Cors';
import { GlobalsType } from '../../Types/System';

const mockGlobals: GlobalsType = {
	$environment: { NODE_ENV: 'test', EAPI_CORS_LIST: 'https://example.com, https://app.example' },
	$client: { origin: 'https://example.com' },
	$services: {},
	$socket: {} as any,
	$io: {} as any,
};

describe('Cors', () => {
	let cors: Cors<GlobalsType>;
	let mockResponse: any;

	beforeEach(() => {
		cors = new Cors(mockGlobals);
		mockResponse = {
			headers: {},
			status: 200,
			body: { data: 'test' },
		};
	});

	describe('corsHeaders', () => {
		it('should return CORS headers for an allowed origin', () => {
			const headers = Cors.corsHeaders('https://example.com', 'https://example.com, https://app.example');
			expect(headers['Access-Control-Allow-Origin']).toBe('https://example.com');
			expect(headers['Access-Control-Allow-Credentials']).toBe('true');
			expect(headers['Vary']).toBe('Origin');
		});

		it('should trim allow list entries', () => {
			const headers = Cors.corsHeaders('https://app.example', 'https://example.com, https://app.example');
			expect(headers['Access-Control-Allow-Origin']).toBe('https://app.example');
		});

		it('should return no headers for a disallowed origin', () => {
			expect(Cors.corsHeaders('https://evil.example', 'https://example.com')).toEqual({});
		});

		it('should return no headers when origin or list is missing', () => {
			expect(Cors.corsHeaders(undefined, 'https://example.com')).toEqual({});
			expect(Cors.corsHeaders('https://example.com', undefined)).toEqual({});
		});
	});

	describe('out', () => {
		it('should add CORS headers to response', () => {
			const result = cors.out(mockResponse);
			expect(result.headers['Access-Control-Allow-Origin']).toBe('https://example.com');
			expect(result.headers['Access-Control-Allow-Credentials']).toBe('true');
			expect(result.headers['Vary']).toBe('Origin');
		});

		it('should set Access-Control-Allow-Headers', () => {
			const result = cors.out(mockResponse);
			expect(result.headers['Access-Control-Allow-Headers']).toBe('Accept, Cache-Control, Content-Type, Content-Length, Authorization, Pragma, Expires, Api-Key, Accept-Encoding');
		});

		it('should set Access-Control-Allow-Methods', () => {
			const result = cors.out(mockResponse);
			expect(result.headers['Access-Control-Allow-Methods']).toBe('GET, POST, PUT, DELETE, OPTIONS, PATCH');
		});

		it('should set Access-Control-Expose-Headers', () => {
			const result = cors.out(mockResponse);
			expect(result.headers['Access-Control-Expose-Headers']).toBe('Cache-Control, Content-Type, Authorization, Pragma, Expires');
		});

		it('should preserve existing headers', () => {
			mockResponse.headers['Content-Type'] = 'application/json';
			const result = cors.out(mockResponse);
			expect(result.headers['Content-Type']).toBe('application/json');
		});

		it('should preserve response body and status', () => {
			const result = cors.out(mockResponse);
			expect(result.body).toEqual({ data: 'test' });
			expect(result.status).toBe(200);
		});

		it('should not reflect a disallowed origin', () => {
			const blocked = new Cors({
				...mockGlobals,
				$client: { origin: 'https://evil.example' },
			});
			mockResponse.headers['Access-Control-Allow-Origin'] = 'https://evil.example';
			mockResponse.headers['Access-Control-Allow-Credentials'] = 'true';

			const result = blocked.out(mockResponse);

			expect(result.headers['Access-Control-Allow-Origin']).toBeUndefined();
			expect(result.headers['Access-Control-Allow-Credentials']).toBeUndefined();
		});
	});
});
