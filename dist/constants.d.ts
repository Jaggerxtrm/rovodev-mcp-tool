/**
 * Constants and configuration for Rovodev MCP Tool
 */
export declare const LOG_PREFIX = "[RMCPT]";
export declare const ROVODEV_MODELS: {
    readonly PRIMARY: "default";
    readonly FALLBACK: "basic";
    readonly ADVANCED: "advanced";
    readonly BASIC: "basic";
    readonly EXPERT: "expert";
};
export declare const CLI: {
    readonly COMMANDS: {
        readonly ROVODEV: "acli";
        readonly SUBCOMMAND: "rovodev";
        readonly ECHO: "echo";
    };
    readonly FLAGS: {
        readonly PROMPT: "-p";
        readonly MODEL: "--model";
        readonly SANDBOX: "--sandbox";
        readonly APPROVAL_MODE: "--approval-mode";
        readonly YOLO: "--yolo";
        readonly ALL_FILES: "--all-files";
        readonly DEBUG: "--debug";
        readonly CODE_MODE: "--code-mode";
        readonly REVIEW_MODE: "--review";
        readonly OPTIMIZE: "--optimize";
        readonly EXPLAIN: "--explain";
    };
};
export declare const ERROR_MESSAGES: {
    readonly NO_PROMPT_PROVIDED: "No prompt provided. Please include a prompt in your request.";
    readonly ROVODEV_CLI_NOT_FOUND: "acli rovodev command not found. Please ensure it's installed and available in your PATH";
    readonly TOOL_NOT_FOUND: "Tool not found in registry";
    readonly INVALID_ARGUMENTS: "Invalid tool arguments";
    readonly EXECUTION_FAILED: "Tool execution failed";
    readonly QUOTA_EXCEEDED: "Quota exceeded for primary model, attempting fallback...";
    readonly VALIDATION_FAILED: "Tool response validation failed";
};
export declare const STATUS_MESSAGES: {
    readonly STARTING_ANALYSIS: "🔍 Starting analysis (may take time for large files)...";
    readonly PROCESSING: "📊 Processing your request...";
    readonly THINKING: "🧠 Analyzing...";
    readonly SEARCHING: "🔎 Searching codebase...";
    readonly SWITCHING_MODEL: "⚡ Switching to fallback model...";
    readonly COMPLETED: "✅ Analysis complete";
    readonly FAILED: "❌ Analysis failed";
};
export declare const MCP_CONFIG: {
    readonly SERVER_NAME: "rovodev-cli-mcp";
    readonly VERSION: "1.0.0";
    readonly CAPABILITIES: {
        readonly tools: {};
        readonly prompts: {};
        readonly logging: {};
    };
    readonly KEEP_ALIVE_INTERVAL: 25000;
};
export declare const APPROVAL_MODES: {
    readonly PLAN: "plan";
    readonly DEFAULT: "default";
    readonly AUTO_EDIT: "auto-edit";
    readonly YOLO: "yolo";
};
export type RovodevModel = typeof ROVODEV_MODELS[keyof typeof ROVODEV_MODELS];
export type ApprovalMode = typeof APPROVAL_MODES[keyof typeof APPROVAL_MODES];
//# sourceMappingURL=constants.d.ts.map