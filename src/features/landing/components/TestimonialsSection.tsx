'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Container, Card } from '@/shared/components'
import { Star, Quote, User } from 'lucide-react'

const testimonials = [
  {
    name: '김철수 변호사',
    firm: '법무법인 정의',
    specialty: '형사전문',
    rating: 5,
    content: '유튜브 쇼츠 제작에 대한 고민이 많았는데, 이 서비스로 전문적이고 효과적인 콘텐츠를 쉽게 만들 수 있게 되었습니다. 클라이언트 상담 문의가 30% 증가했어요.',
    image: '/testimonials/lawyer1.jpg'
  },
  {
    name: '박영희 변호사',
    firm: '로펌 정성',
    specialty: '가족법전문',
    rating: 5,
    content: 'AI 기반 콘텐츠 생성이 이렇게 정확할 줄 몰랐습니다. 법률 윤리를 철저히 준수하면서도 매력적인 콘텐츠를 만들어주어서 안심하고 사용하고 있습니다.',
    image: '/testimonials/lawyer2.jpg'
  },
  {
    name: '이민준 변호사',
    firm: '법무법인 신뢰',
    specialty: '기업법무',
    rating: 5,
    content: '바쁜 업무 중에도 짧은 시간 안에 퀄리티 높은 마케팅 콘텐츠를 만들 수 있어서 정말 만족합니다. ROI도 기대 이상이에요.',
    image: '/testimonials/lawyer3.jpg'
  }
]

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary-100 text-secondary-800 rounded-full text-sm font-medium mb-6">
            <Star className="w-4 h-4" />
            고객 후기
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-accent-900 mb-6">
            변호사님들의{' '}
            <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              생생한 후기
            </span>
          </h2>
          <p className="text-lg text-accent-600 max-w-3xl mx-auto leading-relaxed">
            실제로 서비스를 이용하고 계신 변호사님들의 솔직한 후기를 확인해보세요.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full relative bg-white hover:shadow-xl transition-all duration-300 group">
                <div className="relative">
                  {/* Quote Icon */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                    <Quote className="w-4 h-4 text-white" />
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  {/* Content */}
                  <blockquote className="text-accent-700 leading-relaxed mb-6">
                    "{testimonial.content}"
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-200 to-secondary-200 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-accent-900 group-hover:text-primary-600 transition-colors">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-accent-600">
                        {testimonial.firm} · {testimonial.specialty}
                      </div>
                    </div>
                  </div>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-secondary-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { number: '4.9/5', label: '평균 만족도' },
            { number: '500+', label: '이용 변호사' },
            { number: '10k+', label: '제작 영상' },
            { number: '95%', label: '재이용률' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-2xl md:text-3xl font-bold text-primary-600 mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-accent-600">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}