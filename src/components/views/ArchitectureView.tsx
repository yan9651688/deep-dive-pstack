import { FiveLayerArchitecture } from '../diagrams/FiveLayerArchitecture'
import { ContextEconomicsDiagram } from '../diagrams/ContextEconomicsDiagram'
import { LifecyclePipeline } from '../diagrams/LifecyclePipeline'
import { PlainEnglishIntro } from '../layout/PlainEnglishIntro'

interface ArchitectureViewProps {
  onGoQuickstart?: () => void
}

/**
 * 架构图谱专题页：汇聚五层认知调度架构、上下文经济学对比与端到端门禁流水线
 */
export function ArchitectureView({ onGoQuickstart }: ArchitectureViewProps) {
  return (
    <div className="space-y-6 animate-fade-up">
      <PlainEnglishIntro
        image="./images/doodle-toolbox.jpg"
        badge="30 秒大白话导读"
        headline="为什么装了 59 个技能，AI 反而更聪明、不犯迷糊？"
        plainText="把 59 条规矩全倒在桌上，AI 脑容量瞬间被占满。pstack 把其中 58 把工具默认锁在工具箱里，平时零打扰，只有你叫总管 /poteto-mode 干活时，才掏出当前任务要用的那 2–3 把。"
        onGoQuickstart={onGoQuickstart}
      />
      <FiveLayerArchitecture />
      <ContextEconomicsDiagram />
      <LifecyclePipeline />
    </div>
  )
}
