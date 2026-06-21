export type TaskKey = "memory" | "resume" | "github" | "ats" | "market" | "ml";

export interface CopilotTask {
    key: TaskKey;
    label: string;
    status: "pending" | "running" | "success" | "failed" | "skipped";
    message?: string;
    result?: any;
}

export interface CopilotState {
    goal: string;
    tasks: CopilotTask[];
    currentTaskIndex: number;
    finalReport?: string;
    error?: string;
}

export interface UserProfileData {
    user_email: string;
    github_username?: string;
    resume_text?: string;
    skills?: string;
    interests?: string;
}

export interface CopilotLogMessage {
    type: "status" | "task_start" | "task_success" | "task_failed" | "synthesizer_start" | "synthesizer_success" | "complete" | "error";
    message: string;
    taskKey?: TaskKey;
    data?: any;
}
