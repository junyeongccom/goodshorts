'use client'

import React from 'react'
import { Container } from './Container'
import { 
  Youtube, 
  Mail, 
  Phone, 
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Shield,
  Award
} from 'lucide-react'

export const Footer: React.FC = () => {
  return (
    <footer className="bg-accent-900 text-white">
      <Container>
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                  <Youtube className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">LawyerShorts</span>
              </div>
              <p className="text-accent-300 mb-6 leading-relaxed">
                변호사를 위한 AI 기반 유튜브 쇼츠 생성 솔루션으로 
                전문적이고 효과적인 지식마케팅을 시작하세요.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 bg-accent-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 bg-accent-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 bg-accent-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 bg-accent-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-lg font-semibold mb-6">서비스</h3>
              <ul className="space-y-3">
                {[
                  '유튜브 쇼츠 생성',
                  '콘텐츠 기획',
                  '브랜드 마케팅',
                  '성과 분석',
                  '맞춤형 컨설팅',
                  'API 서비스'
                ].map((item, index) => (
                  <li key={index}>
                    <a href="#" className="text-accent-300 hover:text-primary-400 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-semibold mb-6">지원</h3>
              <ul className="space-y-3">
                {[
                  '도움말 센터',
                  '사용자 가이드',
                  '비디오 튜토리얼',
                  'FAQ',
                  '커뮤니티',
                  '기술 지원'
                ].map((item, index) => (
                  <li key={index}>
                    <a href="#" className="text-accent-300 hover:text-primary-400 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-semibold mb-6">연락처</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary-400 mt-0.5" />
                  <div>
                    <div className="text-accent-300">02-1234-5678</div>
                    <div className="text-sm text-accent-500">평일 09:00 - 18:00</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-primary-400 mt-0.5" />
                  <div>
                    <div className="text-accent-300">support@lawyershorts.com</div>
                    <div className="text-sm text-accent-500">24시간 이내 답변</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary-400 mt-0.5" />
                  <div>
                    <div className="text-accent-300">서울시 강남구 테헤란로 123</div>
                    <div className="text-sm text-accent-500">법무타워 15층</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="py-8 border-t border-accent-800">
          <div className="flex flex-wrap items-center justify-center gap-8">
            <div className="flex items-center gap-2 text-accent-400">
              <Shield className="w-5 h-5" />
              <span className="text-sm">SSL 보안 인증</span>
            </div>
            <div className="flex items-center gap-2 text-accent-400">
              <Award className="w-5 h-5" />
              <span className="text-sm">ISO 27001 인증</span>
            </div>
            <div className="flex items-center gap-2 text-accent-400">
              <Shield className="w-5 h-5" />
              <span className="text-sm">GDPR 준수</span>
            </div>
            <div className="flex items-center gap-2 text-accent-400">
              <Award className="w-5 h-5" />
              <span className="text-sm">변호사협회 인증</span>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-accent-800">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-accent-400 text-sm mb-4 md:mb-0">
              © 2024 LawyerShorts. All rights reserved.
            </div>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-accent-400 hover:text-primary-400 transition-colors">
                개인정보처리방침
              </a>
              <a href="#" className="text-accent-400 hover:text-primary-400 transition-colors">
                서비스 이용약관
              </a>
              <a href="#" className="text-accent-400 hover:text-primary-400 transition-colors">
                쿠키 정책
              </a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}