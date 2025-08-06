'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Container, Card } from '@/shared/components'
import { 
  Brain, 
  Zap, 
  Shield, 
  Target, 
  Clock, 
  TrendingUp,
  Users,
  Award,
  Lightbulb
} from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'AI 기반 콘텐츠 생성',
    description: '법률 전문 지식을 바탕으로 정확하고 신뢰할 수 있는 콘텐츠를 자동 생성합니다.',
    gradient: 'from-primary-500 to-primary-600'
  },
  {
    icon: Shield,
    title: '법률 윤리 준수',
    description: '변호사 윤리와 법률 광고 규정을 철저히 준수하여 안전한 마케팅을 보장합니다.',
    gradient: 'from-green-500 to-green-600'
  },
  {
    icon: Target,
    title: '타겟 맞춤 최적화',
    description: '법률 분야와 타겟 고객층을 분석하여 최적의 콘텐츠 전략을 제공합니다.',
    gradient: 'from-purple-500 to-purple-600'
  },
  {
    icon: Clock,
    title: '빠른 제작 시간',
    description: '몇 분 안에 전문적인 유튜브 쇼츠를 생성하여 효율적인 마케팅이 가능합니다.',
    gradient: 'from-orange-500 to-orange-600'
  },
  {
    icon: TrendingUp,
    title: '성과 분석 리포트',
    description: '조회수, 참여도, 전환율 등을 종합 분석하여 마케팅 ROI를 극대화합니다.',
    gradient: 'from-secondary-500 to-secondary-600'
  },
  {
    icon: Users,
    title: '전문가 검토 시스템',
    description: '법률 전문가의 검토를 거쳐 콘텐츠의 정확성과 전문성을 보장합니다.',
    gradient: 'from-blue-500 to-blue-600'
  }
]

export const FeaturesSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-medium mb-6">
            <Lightbulb className="w-4 h-4" />
            혁신적인 기능들
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-accent-900 mb-6">
            변호사 마케팅을 위한{' '}
            <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              특별한 기능
            </span>
          </h2>
          <p className="text-lg text-accent-600 max-w-3xl mx-auto leading-relaxed">
            법률 전문성과 최신 AI 기술을 결합하여 변호사님들의 
            지식마케팅을 한 단계 업그레이드시켜드립니다.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full group cursor-pointer border-0 bg-gradient-to-br from-white to-accent-50 hover:from-accent-50 hover:to-white">
                <div className="relative">
                  {/* Icon */}
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-bold text-accent-900 mb-4 group-hover:text-primary-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-accent-600 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-secondary-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl border border-primary-200">
            <Award className="w-8 h-8 text-primary-600" />
            <div className="text-left">
              <div className="font-semibold text-accent-900">전문성과 혁신의 만남</div>
              <div className="text-sm text-accent-600">법률 마케팅의 새로운 기준을 제시합니다</div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}