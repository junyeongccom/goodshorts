'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Container, Card, Button } from '@/shared/components'
import { 
  Video, 
  FileText, 
  BarChart, 
  Settings,
  CheckCircle,
  ArrowRight,
  Play,
  Edit3
} from 'lucide-react'

const services = [
  {
    icon: Video,
    title: '유튜브 쇼츠 자동 생성',
    description: '법률 전문 지식을 바탕으로 매력적인 세로형 영상을 자동으로 제작합니다.',
    features: [
      '전문적인 템플릿 제공',
      '자막 자동 생성',
      '썸네일 최적화',
      '법률 키워드 최적화'
    ],
    gradient: 'from-red-500 to-pink-500',
    bgGradient: 'from-red-50 to-pink-50'
  },
  {
    icon: FileText,
    title: '콘텐츠 기획 & 스크립트',
    description: '법률 이슈와 트렌드를 분석하여 효과적인 콘텐츠 전략을 수립합니다.',
    features: [
      '법률 트렌드 분석',
      '타겟 고객 맞춤 스크립트',
      '윤리 규정 준수 검토',
      '키워드 연구 및 SEO'
    ],
    gradient: 'from-blue-500 to-cyan-500',
    bgGradient: 'from-blue-50 to-cyan-50'
  },
  {
    icon: BarChart,
    title: '성과 분석 & 최적화',
    description: '데이터 기반으로 콘텐츠 성과를 분석하고 마케팅 전략을 개선합니다.',
    features: [
      '실시간 성과 모니터링',
      '고객 반응 분석',
      'ROI 측정 및 리포트',
      '개선점 제안'
    ],
    gradient: 'from-green-500 to-emerald-500',
    bgGradient: 'from-green-50 to-emerald-50'
  },
  {
    icon: Settings,
    title: '맞춤형 브랜딩',
    description: '변호사님의 전문 분야와 브랜드 정체성에 맞는 일관된 콘텐츠를 제작합니다.',
    features: [
      '브랜드 컬러 & 로고 적용',
      '전문 분야별 특화',
      '일관된 톤앤매너',
      '개인 브랜딩 전략'
    ],
    gradient: 'from-purple-500 to-indigo-500',
    bgGradient: 'from-purple-50 to-indigo-50'
  }
]

export const ServicesSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-accent-50 to-white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary-100 text-secondary-800 rounded-full text-sm font-medium mb-6">
            <Play className="w-4 h-4" />
            전문 서비스
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-accent-900 mb-6">
            변호사를 위한{' '}
            <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              종합 마케팅 솔루션
            </span>
          </h2>
          <p className="text-lg text-accent-600 max-w-3xl mx-auto leading-relaxed">
            단순한 영상 제작을 넘어서 전략 수립부터 성과 분석까지, 
            변호사님의 성공적인 지식마케팅을 위한 모든 서비스를 제공합니다.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className={`h-full group cursor-pointer bg-gradient-to-br ${service.bgGradient} border-0 hover:shadow-2xl transition-all duration-500`}>
                <div className="relative">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`flex-shrink-0 p-3 rounded-xl bg-gradient-to-br ${service.gradient} group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-accent-900 mb-2 group-hover:text-primary-600 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-accent-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: (index * 0.1) + (featureIndex * 0.05) }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3"
                      >
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-accent-700">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-accent-200">
                    <Button 
                      variant="ghost" 
                      className="group-hover:text-primary-600 group-hover:bg-primary-50 p-0 h-auto font-semibold"
                    >
                      자세히 보기
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <div className="text-sm text-accent-500">
                      맞춤 상담 가능
                    </div>
                  </div>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-secondary-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Process Flow */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-accent-900 mb-4">
              간단한 3단계 프로세스
            </h3>
            <p className="text-accent-600">
              복잡한 설정 없이 바로 시작할 수 있습니다
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: '콘텐츠 입력', description: '법률 지식이나 주제를 간단히 입력하세요' },
              { step: '02', title: 'AI 분석 & 생성', description: '전문성을 검증하고 매력적인 영상을 생성합니다' },
              { step: '03', title: '배포 & 분석', description: '최적화된 콘텐츠를 배포하고 성과를 분석합니다' }
            ].map((process, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 text-white rounded-full flex items-center justify-center text-lg font-bold mx-auto">
                    {process.step}
                  </div>
                  {index < 2 && (
                    <div className="hidden md:block absolute top-1/2 left-full w-full h-0.5 bg-gradient-to-r from-primary-200 to-secondary-200 transform -translate-y-1/2"></div>
                  )}
                </div>
                <h4 className="text-lg font-semibold text-accent-900 mb-2">
                  {process.title}
                </h4>
                <p className="text-accent-600">
                  {process.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  )
}