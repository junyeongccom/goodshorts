'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Container, Card, Button } from '@/shared/components'
import { 
  Check, 
  Crown, 
  Zap, 
  Shield,
  Star,
  ArrowRight
} from 'lucide-react'

const plans = [
  {
    name: '스타터',
    price: '99,000',
    period: '월',
    description: '개인 변호사를 위한 기본 플랜',
    icon: Zap,
    gradient: 'from-blue-500 to-cyan-500',
    bgGradient: 'from-blue-50 to-cyan-50',
    popular: false,
    features: [
      '월 10개 쇼츠 생성',
      '기본 템플릿 20종',
      '자동 자막 생성',
      '기본 썸네일',
      '이메일 지원',
      '성과 리포트 (월 1회)'
    ],
    notIncluded: [
      '맞춤형 브랜딩',
      '우선 지원',
      '고급 분석'
    ]
  },
  {
    name: '프로페셔널',
    price: '199,000',
    period: '월',
    description: '성장하는 로펌을 위한 최적 플랜',
    icon: Crown,
    gradient: 'from-primary-500 to-secondary-500',
    bgGradient: 'from-primary-50 to-secondary-50',
    popular: true,
    features: [
      '월 30개 쇼츠 생성',
      '프리미엄 템플릿 50종',
      '자동 자막 + 음성 생성',
      '맞춤형 썸네일',
      '브랜드 로고 적용',
      '우선 이메일 지원',
      '성과 리포트 (주 1회)',
      '키워드 최적화',
      '트렌드 분석'
    ],
    notIncluded: [
      '전담 매니저',
      '무제한 생성'
    ]
  },
  {
    name: '엔터프라이즈',
    price: '맞춤',
    period: '상담',
    description: '대형 로펌을 위한 프리미엄 플랜',
    icon: Shield,
    gradient: 'from-purple-500 to-indigo-500',
    bgGradient: 'from-purple-50 to-indigo-50',
    popular: false,
    features: [
      '무제한 쇼츠 생성',
      '전용 템플릿 제작',
      'AI 음성 클로닝',
      '완전 맞춤형 브랜딩',
      '전담 매니저',
      '24/7 우선 지원',
      '실시간 성과 분석',
      '고급 SEO 최적화',
      '멀티 채널 배포',
      '맞춤형 교육'
    ],
    notIncluded: []
  }
]

export const PricingSection: React.FC = () => {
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
            <Star className="w-4 h-4" />
            요금제
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-accent-900 mb-6">
            변호사님께{' '}
            <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              최적화된 요금제
            </span>
          </h2>
          <p className="text-lg text-accent-600 max-w-3xl mx-auto leading-relaxed">
            사무실 규모와 필요에 맞는 요금제를 선택하세요. 
            언제든지 업그레이드하거나 다운그레이드할 수 있습니다.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                    가장 인기
                  </div>
                </div>
              )}

              <Card className={`h-full relative ${plan.popular ? 'border-2 border-primary-200 shadow-xl scale-105' : ''} bg-gradient-to-br ${plan.bgGradient} hover:shadow-2xl transition-all duration-500 group`}>
                <div className="relative">
                  {/* Header */}
                  <div className="text-center mb-8">
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${plan.gradient} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <plan.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-accent-900 mb-2">
                      {plan.name}
                    </h3>
                    
                    <p className="text-accent-600 mb-6">
                      {plan.description}
                    </p>

                    {/* Price */}
                    <div className="mb-6">
                      {plan.price === '맞춤' ? (
                        <div className="text-3xl font-bold text-accent-900">
                          맞춤 상담
                        </div>
                      ) : (
                        <div className="flex items-baseline justify-center gap-2">
                          <span className="text-4xl font-bold text-accent-900">
                            ₩{plan.price}
                          </span>
                          <span className="text-accent-600">
                            /{plan.period}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: (index * 0.1) + (featureIndex * 0.05) }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3"
                      >
                        <div className="flex-shrink-0 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                          <Check className="w-3 h-3 text-green-600" />
                        </div>
                        <span className="text-accent-700">{feature}</span>
                      </motion.div>
                    ))}
                    
                    {plan.notIncluded.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-center gap-3 opacity-50"
                      >
                        <div className="flex-shrink-0 w-5 h-5 bg-accent-100 rounded-full flex items-center justify-center">
                          <div className="w-3 h-0.5 bg-accent-400"></div>
                        </div>
                        <span className="text-accent-500 line-through">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <Button 
                    className={`w-full ${plan.popular ? 'bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700' : ''}`}
                    variant={plan.popular ? 'primary' : 'outline'}
                    size="lg"
                  >
                    {plan.price === '맞춤' ? '상담 신청하기' : '시작하기'}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>

                  {/* 14일 무료 체험 */}
                  {plan.price !== '맞춤' && (
                    <div className="text-center mt-4">
                      <span className="text-sm text-accent-600">
                        14일 무료 체험 포함
                      </span>
                    </div>
                  )}

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-secondary-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-r from-accent-50 to-primary-50 rounded-2xl p-8 border border-accent-200">
            <h3 className="text-2xl font-bold text-accent-900 mb-4">
              더 궁금한 것이 있으신가요?
            </h3>
            <p className="text-accent-600 mb-6">
              전문 상담팀이 변호사님의 사무실에 최적화된 솔루션을 제안해드립니다.
            </p>
            <Button size="lg" className="group">
              무료 상담 신청
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}