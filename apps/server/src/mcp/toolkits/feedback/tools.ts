import { OrchestratorMcpFailure } from "@t3tools/contracts";
import * as Schema from "effect/Schema";
import { McpSchema, Tool, Toolkit } from "effect/ai";

import {
  FeedbackAwaitingApproval,
  FeedbackInput,
  FeedbackSubmitResult,
} from "../../../feedback/FeedbackReport.ts";
import * as Feedback from "../../../feedback/FeedbackService.ts";
import * as ThreadManagementService from "../../../orchestration-v2/ThreadManagementService.ts";
import * as McpInvocationContext from "../../McpInvocationContext.ts";

const shared = {
  failure: OrchestratorMcpFailure,
  failureMode: "return" as const,
  dependencies: [
    Feedback.FeedbackService,
    McpInvocationContext.McpInvocationContext,
    ThreadManagementService.ThreadManagementService,
  ],
};

export const FeedbackToolkit = Toolkit.make(
  Tool.make("t3_feedback", {
    ...shared,
    description:
      "Save a local report about a T3 tool or `t3` command that misbehaved, a confusing instruction, a missing capability, or another T3 Code issue. Reports stay in this environment's local database and are never uploaded to T3. Not the user's own code. Use your own words; never quote the user's messages, code, files, or names. In Automatic mode, save eligible T3 problems once. In When I ask mode, call this only when the user asks to save a local report. If the user asks for delivery to T3, explain it is unavailable and ask whether they want a local copy; don't call until they agree. A requested local report opens an approval card and lets the user choose whether to include the conversation. Never paste the conversation into the report.",
    parameters: FeedbackInput,
    success: Schema.Union([FeedbackSubmitResult, FeedbackAwaitingApproval]),
  })
    .annotate(Tool.Destructive, false)
    .annotate(McpSchema.EnabledWhen, McpInvocationContext.hiddenWhileFeedbackOff),
);
