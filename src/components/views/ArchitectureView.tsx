import { FiveLayerArchitecture } from '../diagrams/FiveLayerArchitecture'
import { ContextEconomicsDiagram } from '../diagrams/ContextEconomicsDiagram'
import { LifecyclePipeline } from '../diagrams/LifecyclePipeline'

/**
 * 架构图谱专题页：汇聚五层认知调度架构、上下文经济学对比与端到端门禁流水线
 */
export function ArchitectureView() {
  return (
    <div className="space-y-6 animate-fade-up">
      <FiveLayerArchitecture />
      <ContextEconomicsDiagram />
      <LifecyclePipeline />
    </div>
  )
}
