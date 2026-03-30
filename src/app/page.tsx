'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Bot,
  Brain,
  Zap,
  Database,
  MessageSquare,
  Settings,
  ArrowRight,
  Mail,
  ChevronRight,
  Terminal,
  Cpu,
  Globe,
  Shield,
  Rocket,
  Code2,
  Sparkles,
} from 'lucide-react';

// Particle component
function Particles() {
  return (
    <div className="particles">
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 15}s`,
            animationDuration: `${15 + Math.random() * 10}s`,
            width: `${2 + Math.random() * 4}px`,
            height: `${2 + Math.random() * 4}px`,
            background: i % 3 === 0 
              ? 'rgba(0, 245, 255, 0.6)' 
              : i % 3 === 1 
                ? 'rgba(191, 0, 255, 0.6)' 
                : 'rgba(0, 255, 136, 0.6)',
          }}
        />
      ))}
    </div>
  );
}

// Typing effect hook
function useTypingEffect(texts: string[], typingSpeed = 100, deletingSpeed = 50, pauseDuration = 2000) {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentText.length) {
          setDisplayText(currentText.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), pauseDuration);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % texts.length);
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, textIndex, texts, typingSpeed, deletingSpeed, pauseDuration]);

  return displayText;
}

// Service Card Component
function ServiceCard({ 
  icon: Icon, 
  title, 
  description, 
  delay = 0 
}: { 
  icon: React.ElementType; 
  title: string; 
  description: string; 
  delay?: number;
}) {
  return (
    <Card className="glass-card group hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,245,255,0.2)] overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="p-6 relative z-10">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-7 h-7 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
        </div>
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
          {title}
        </h3>
        <p className="text-gray-400 leading-relaxed">
          {description}
        </p>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
    </Card>
  );
}

// Feature Item Component
function FeatureItem({ 
  icon: Icon, 
  title, 
  description 
}: { 
  icon: React.ElementType; 
  title: string; 
  description: string;
}) {
  return (
    <div className="flex items-start gap-4 group">
      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-6 h-6 text-cyan-400" />
      </div>
      <div>
        <h4 className="text-lg font-semibold text-white mb-1 group-hover:text-cyan-300 transition-colors">
          {title}
        </h4>
        <p className="text-gray-400 text-sm">{description}</p>
      </div>
    </div>
  );
}

// Process Step Component
function ProcessStep({ 
  number, 
  title, 
  description, 
  isLast = false 
}: { 
  number: string; 
  title: string; 
  description: string; 
  isLast?: boolean;
}) {
  return (
    <div className="relative pl-8">
      <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-xs font-bold text-black">
        {number}
      </div>
      {!isLast && (
        <div className="absolute left-[11px] top-6 w-0.5 h-full bg-gradient-to-b from-cyan-500/50 to-purple-500/50" />
      )}
      <div className="pb-8">
        <h4 className="text-lg font-semibold text-white mb-2">{title}</h4>
        <p className="text-gray-400">{description}</p>
      </div>
    </div>
  );
}

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  
  const typingText = useTypingEffect([
    '企业 Agent 一站式解决方案',
    '智能体定制开发',
    'AI 技术咨询与培训',
    '企业知识库建设',
    '智能客服系统',
  ], 80, 40, 1500);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['home', 'services', 'features', 'process', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Particles />
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-black/80 backdrop-blur-xl border-b border-cyan-500/20' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-xl blur-md opacity-50 group-hover:opacity-80 transition-opacity duration-300" />
                <div className="relative w-10 h-10 bg-gradient-to-br from-cyan-500/90 to-purple-500/90 rounded-xl p-1 shadow-lg shadow-cyan-500/20 overflow-hidden flex items-center justify-center">
                  <img src="/logo.png" alt="Pacer Logo" className="w-full h-full object-contain" />
                </div>
              </div>
              <span className="text-xl font-bold gradient-text">Pacer</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              {[
                { id: 'home', label: '首页' },
                { id: 'services', label: '服务' },
                { id: 'features', label: '优势' },
                { id: 'process', label: '流程' },
                { id: 'contact', label: '联系我们' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-colors relative ${
                    activeSection === item.id 
                      ? 'text-cyan-400' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 to-purple-500" />
                  )}
                </button>
              ))}
            </div>
            
            <Button 
              className="cyber-btn bg-gradient-to-r from-cyan-500 to-purple-500 text-black font-semibold hover:shadow-[0_0_20px_rgba(0,245,255,0.5)]"
              onClick={() => scrollToSection('contact')}
            >
              开始合作
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center relative z-10">
            {/* Code-style badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 border border-cyan-500/30 mb-8">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-mono text-cyan-400">
                <span className="text-purple-400">const</span> future = <span className="text-green-400">&quot;AI&quot;</span>;
              </span>
            </div>
            
            {/* Main Title */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight">
              <span className="text-white">以速度定义未来</span>
              <br />
              <span className="gradient-text">用智能领跑时代</span>
            </h1>
            
            {/* Typing Effect */}
            <div className="h-16 flex items-center justify-center mb-8">
              <p className="text-xl md:text-2xl text-gray-300 font-light">
                <span className="text-cyan-400">&gt;</span> {typingText}
                <span className="animate-pulse text-cyan-400">|</span>
              </p>
            </div>
            
            {/* Description */}
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Pacer 专注于企业 AI 智能体解决方案，帮助企业快速构建专属 AI 生态，
              <br className="hidden md:block" />
              实现从传统运营到智能驱动的跨越式转型。
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="cyber-btn bg-gradient-to-r from-cyan-500 to-purple-500 text-black font-bold text-lg px-8 py-6 h-auto hover:shadow-[0_0_30px_rgba(0,245,255,0.5)] pulse-glow"
                onClick={() => scrollToSection('services')}
              >
                探索服务
                <Rocket className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 font-semibold text-lg px-8 py-6 h-auto"
                onClick={() => scrollToSection('contact')}
              >
                联系我们
                <Mail className="w-5 h-5 ml-2" />
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto">
              {[
                { value: '100+', label: '企业客户' },
                { value: '500+', label: 'AI 项目交付' },
                { value: '99%', label: '客户满意度' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-10 w-32 h-32 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-40 h-40 rounded-full bg-purple-500/10 blur-3xl" />
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 mb-6">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-medium text-purple-400">核心服务</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-white">全方位</span>
              <span className="gradient-text"> AI 解决方案</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              从战略咨询到技术落地，我们提供端到端的企业 AI 转型服务
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard
              icon={Bot}
              title="企业智能体定制开发"
              description="根据企业业务场景，定制开发专属 AI Agent，实现业务流程智能化、自动化"
            />
            <ServiceCard
              icon={Brain}
              title="AI 技术咨询与培训"
              description="提供 AI 战略规划、技术选型、团队培训等一站式咨询服务"
            />
            <ServiceCard
              icon={Database}
              title="企业知识库建设"
              description="构建企业专属知识库，让 AI 拥有企业智慧，实现精准知识检索与问答"
            />
            <ServiceCard
              icon={MessageSquare}
              title="智能客服系统"
              description="打造 7x24 小时在线智能客服，提升客户体验，降低运营成本"
            />
            <ServiceCard
              icon={Settings}
              title="流程自动化解决方案"
              description="通过 AI Agent 实现业务流程自动化，提升效率，减少人工错误"
            />
            <ServiceCard
              icon={Cpu}
              title="数据分析与洞察"
              description="利用 AI 技术深度挖掘数据价值，为企业决策提供智能支持"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 relative bg-gradient-to-b from-transparent via-purple-900/10 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 mb-6">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-medium text-cyan-400">核心优势</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="text-white">为什么选择</span>
                <span className="gradient-text"> Pacer</span>
              </h2>
              <p className="text-gray-400 mb-10 leading-relaxed">
                我们不仅仅是技术提供商，更是您 AI 转型路上的战略合作伙伴。
                凭借深厚的技术积累和丰富的行业经验，我们帮助企业在 AI 时代保持领先。
              </p>
              
              <div className="space-y-6">
                <FeatureItem
                  icon={Code2}
                  title="技术领先"
                  description="掌握前沿 AI 技术，持续跟进最新研究成果"
                />
                <FeatureItem
                  icon={Shield}
                  title="安全可靠"
                  description="企业级安全保障，数据隐私全程保护"
                />
                <FeatureItem
                  icon={Globe}
                  title="全球视野"
                  description="对标国际一流实践，结合本土化需求"
                />
                <FeatureItem
                  icon={Rocket}
                  title="快速落地"
                  description="敏捷开发流程，确保项目按时高质量交付"
                />
              </div>
            </div>
            
            {/* Code Visualization */}
            <div className="relative">
              <div className="code-block p-6 text-sm leading-relaxed">
                <div className="flex items-center gap-2 mb-4 pb-4 border-b border-cyan-500/20">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="ml-2 text-gray-500 text-xs">pacer-agent.py</span>
                </div>
                <pre className="text-gray-300 overflow-x-auto">
{`<span className="text-purple-400">class</span> <span className="text-cyan-400">PacerAgent</span>:
    <span className="text-purple-400">def</span> <span className="text-yellow-400">__init__</span>(self):
        self.intelligence = <span className="text-green-400">"advanced"</span>
        self.speed = <span className="text-green-400">"lightning"</span>
        self.reliability = <span className="text-cyan-400">100</span>
    
    <span className="text-purple-400">async def</span> <span className="text-yellow-400">solve</span>(self, problem):
        <span className="text-gray-500"># Analyze with AI</span>
        solution = <span className="text-purple-400">await</span> self.brain.think(problem)
        <span className="text-purple-400">return</span> self.optimize(solution)

<span className="text-gray-500"># Initialize your AI journey</span>
agent = PacerAgent()
result = <span className="text-purple-400">await</span> agent.solve(your_business)`}
                </pre>
              </div>
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-cyan-500/20 blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-purple-500/20 blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 mb-6">
              <ChevronRight className="w-4 h-4 text-green-400" />
              <span className="text-sm font-medium text-green-400">合作流程</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-white">四步开启</span>
              <span className="gradient-text"> AI 之旅</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              简单高效的协作流程，让您的 AI 项目快速落地
            </p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <ProcessStep
              number="01"
              title="需求调研"
              description="深入了解您的业务场景、痛点需求和期望目标，制定个性化解决方案"
            />
            <ProcessStep
              number="02"
              title="方案设计"
              description="基于调研结果，设计技术架构和实施路径，确保方案可行且高效"
            />
            <ProcessStep
              number="03"
              title="敏捷开发"
              description="采用迭代开发模式，快速交付可用版本，持续优化改进"
            />
            <ProcessStep
              number="04"
              title="交付运维"
              description="完成项目交付，提供培训支持和持续运维服务，确保稳定运行"
              isLast
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-cyan-500/20" />
            <div className="absolute inset-0 bg-black/50 backdrop-blur-xl" />
            <div className="absolute inset-0 grid-bg opacity-30" />
            
            <div className="relative z-10 py-20 px-8 text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="text-white">开启您的</span>
                <span className="gradient-text"> AI 转型之旅</span>
              </h2>
              <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                立即联系我们，获取专业的 AI 解决方案咨询
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <a
                  href="mailto:andyyi0624@163.com"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 text-black font-bold rounded-lg hover:shadow-[0_0_30px_rgba(0,245,255,0.5)] transition-all duration-300 cyber-btn"
                >
                  <Mail className="w-5 h-5" />
                  andyyi0624@163.com
                </a>
                <div className="flex items-center gap-2 text-gray-400">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span>响应时间 &lt; 24小时</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-lg blur-sm opacity-40 group-hover:opacity-70 transition-opacity duration-300" />
                <div className="relative w-8 h-8 bg-gradient-to-br from-cyan-500/90 to-purple-500/90 rounded-lg p-1 shadow-md shadow-cyan-500/20 overflow-hidden flex items-center justify-center">
                  <img src="/logo.png" alt="Pacer Logo" className="w-full h-full object-contain" />
                </div>
              </div>
              <span className="text-lg font-bold gradient-text">Pacer</span>
            </div>
            
            <div className="flex items-center gap-8 text-sm text-gray-400">
              <span>企业 Agent 一站式解决方案</span>
            </div>
            
            <div className="flex items-center gap-6">
              <a 
                href="mailto:andyyi0624@163.com"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-cyan-500/10 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Pacer. All rights reserved. 以速度定义未来。
          </div>
        </div>
      </footer>
    </div>
  );
}
