import { WorkflowDetail } from "@/components/workflows/workflow-detail"

export default function WorkflowDetailPage({ params }: { params: { id: string } }) {
  return <WorkflowDetail workflowId={params.id} />
}
