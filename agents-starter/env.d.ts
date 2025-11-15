declare namespace Cloudflare {
	interface Env {
		Chat: DurableObjectNamespace<import("./src/server").Chat>;
		AI: Ai;
		OPENAI_API_KEY: string; // <-- Add this
	}
}
interface Env extends Cloudflare.Env {}
