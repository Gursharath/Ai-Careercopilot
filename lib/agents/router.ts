import { careerAgent } from "./career-agent"

import { resumeAgent } from "./resume-agent"

import { interviewAgent } from "./interview-agent"

import { jobAgent } from "./job-agent"

import { mlAgent } from "./ml-agent"

export function getAgent(
    type: string
) {
    switch (type) {
        case "career":
            return careerAgent

        case "resume":
            return resumeAgent

        case "interview":
            return interviewAgent

        case "job":
            return jobAgent

        case "ml":
            return mlAgent

        default:
            return careerAgent
    }
}