export type ProjectImage = {
  src: string
  alt: string
  caption: string
  analysis: string
  width: number
  height: number
  wide?: boolean
}

const image = (name: string, alt: string, caption: string, analysis: string, width: number, height: number, wide = false): ProjectImage => ({
  src: `${import.meta.env.BASE_URL}assets/projects/${name}${name.endsWith('.svg') ? '' : '.webp'}`, alt, caption, analysis, width, height, wide,
})

// Match the public profile's chapters; combine original diagrams with source screenshots.
export const projectMedia: Record<string, Record<string, ProjectImage[]>> = {
  rag: {
    '论文采集与知识图谱构建': [
      image('rag-index-flow-original.svg', '自绘 LightRAG 论文文本切分、实体关系抽取及三类索引构建流程', '建库过程 · 从文本到知识索引', '先构建实体关系与向量索引，同时保留可回溯的原文片段，为查询提供基础。', 1280, 490, true),
    ],
    '双层关键词与图谱检索': [
      image('rag-query-flow-original.svg', '自绘 LightRAG 关键词解析、Local Global Naive 检索及回答生成流程', '查询过程 · 按问题粒度组织证据', '具体实体、抽象主题及原文检索对应不同入口；召回证据整理为上下文后，再生成带来源的回答。', 1280, 630, true),
    ],
    '多模式检索实现': [
      image('rag-hybrid-flow-original.svg', '自绘 Local 与 Global 两路检索汇入 Hybrid 上下文的流程', '模式组合 · Local 与 Global 汇合', '两路召回的上下文合并去重，兼顾具体细节和主题关系，再交给 LLM 生成回答。', 1280, 500, true),
    ],
    '验证场景与部署实践': [
      image('rag-graph-600', '600 篇摘要阶段的知识图谱分布截图', '构建阶段记录 · 600 篇摘要', '观察中心聚集和外围离散节点，作为检查实体组织与数据分布的线索。', 1280, 766),
      image('rag-graph-1500', '扩展至 1500 篇论文摘要后的知识图谱界面截图', '构建阶段记录 · 1,500 篇摘要', '检查扩展后的实体和关系连接；图谱密度本身不代表检索准确率。', 1280, 733),
    ],
  },
  alignment: {
    'SFT 监督微调': [
      image('alignment-sft-config', 'LLaMAFactory 中 SFT 数据集、学习率、训练轮次和梯度累积配置截图', '训练过程 · SFT 配置', '记录数据集选择、学习率、训练轮次、截断长度与梯度累积等实验设置。', 1280, 371, true),
      image('alignment-sft-loss', 'SFT 训练 loss 和验证 loss 随训练步数变化的曲线', '训练结果 · SFT loss 曲线', '训练和验证 loss 随步数下降后趋于平稳，用于观察收敛过程及两条曲线的差距。', 576, 455, true),
    ],
    'DPO 对齐与效果迭代': [
      image('alignment-dpo-initial', '早期 DPO 实验的 loss、accuracy 和 margin 曲线', '早期实验 · 偏好准确率快速饱和', 'accuracy 较早接近饱和，是进一步检查数据难度、验证依据与过拟合风险的线索。', 785, 557),
      image('alignment-dpo-single-turn', '单轮 DPO 实验的训练及验证 loss 和偏好准确率对比', '迭代实验 · 单轮 DPO 对比', '比较训练与验证的变化，关注验证准确率的平台期，以及后续是否出现差距扩大。', 1176, 588),
    ],
    'Checkpoint 选择与真实对话评估': [
      image('alignment-dpo-comparison', '后续 DPO 实验中训练和验证的 loss 与准确率变化曲线', '结果分析 · 训练与验证共同观察', '结合 loss、偏好准确率、训练与验证差距和真实对话测试选择 checkpoint，避免只看某一个指标。', 1168, 638, true),
    ],
  },
}
