import type { RovodevModel, ApprovalMode } from "../constants.js";
/**
 * Options for executing Rovodev CLI
 */
export interface RovodevExecutionOptions {
    prompt: string;
    model?: RovodevModel;
    sandbox?: boolean;
    approvalMode?: ApprovalMode;
    yolo?: boolean;
    allFiles?: boolean;
    debug?: boolean;
    codeMode?: boolean;
    reviewMode?: boolean;
    optimize?: boolean;
    explain?: boolean;
    onProgress?: (output: string) => void;
}
/**
 * Execute Rovodev CLI with the given options
 */
export declare function executeRovodevCLI(options: RovodevExecutionOptions): Promise<string>;
/**
 * Execute a simple command (like echo or help)
 */
export declare function executeSimpleCommand(command: string, args?: string[]): Promise<string>;
//# sourceMappingURL=rovodevExecutor.d.ts.map