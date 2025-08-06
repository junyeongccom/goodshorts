'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Container, Button } from '@/shared/components'
import { 
  ArrowRight, 
  Play, 
  Sparkles, 
  Clock, 
  TrendingUp,
  Shield
} from 'lucide-react'

export const CTASection: React.FC = () => {
  return (
    <section className="py-20 relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full blur-2xl"></div>
      </div>

      <Container className="relative z-10">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 text-white rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
              <Sparkles className="w-4 h-4" />
              지금 시작하세요
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              변호사 마케팅의{' '}
              <span className="bg-gradient-to-r from-secondary-200 to-white bg-clip-text text-transparent">
                새로운 시대
              </span>
              <br />
              지금 시작하세요
            </h2>

            <p className="text-lg md:text-xl text-white/90 mb-12 leading-relaxed max-w-3xl mx-auto">
              14일 무료 체험으로 AI가 만드는 전문적인 유튜브 쇼츠의 
              <br className="hidden md:block" />
              파워를 직접 경험해보세요. 신용카드 없이도 시작할 수 있습니다.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <Button 
                size="lg" 
                className="bg-white text-primary-600 hover:bg-white/90 hover:text-primary-700 shadow-xl group px-8 py-4 text-lg font-semibold"
              >
                <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                14일 무료 체험 시작
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="border-2 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm px-8 py-4 text-lg"
              >
                <TrendingUp className="w-5 h-5 mr-2" />
                데모 영상 보기
              </Button>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                {
                  icon: Clock,
                  title: '5분 만에 설정',
                  description: '복잡한 설정 없이 바로 시작'
                },
                {
                  icon: Shield,
                  title: '법률 윤리 준수',
                  description: '안전하고 전문적인 콘텐츠'
                },
                {
                  icon: TrendingUp,
                  title: 'ROI 보장',
                  description: '성과 측정과 개선 제안'
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="inline-flex p-3 bg-white/20 rounded-xl mb-4 backdrop-blur-sm">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-white/80 text-sm">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex flex-wrap items-center justify-center gap-8 text-white/80"
            >
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span className="text-sm">SSL 보안 인증</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-400 rounded-full"></div>
                <span className="text-sm">99.9% 업타임</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span className="text-sm">24/7 고객지원</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm">500+ 만족 고객</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Container>

      {/* Decorative Elements */}
      <motion.div
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="absolute top-10 right-10 w-20 h-20 border-2 border-white/20 rounded-full"
      />
      <motion.div
        animate={{ 
          rotate: [360, 0],
          scale: [1, 0.9, 1]
        }}
        transition={{ 
          duration: 15, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="absolute bottom-10 left-10 w-16 h-16 border-2 border-secondary-300/30 rounded-full"
      />
    </section>
  )
}