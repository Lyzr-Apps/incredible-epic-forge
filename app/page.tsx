'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ChevronDown, ChevronUp, Copy, Download, RotateCcw, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Competitor {
  rank: number
  company_name: string
  website: string
  pricing_tiers: Array<{ name: string; price: string; features: string[] }>
  key_differentiators: string[]
  target_segment: string
}

interface PricingTier {
  name: string
  monthly_price: string
  annual_price: string
  features: string[]
  recommended: boolean
}

interface Strategy {
  usp_headline: string
  positioning_points: string[]
  target_customer: {
    segment: string
    age_range: string
    key_motivations: string[]
  }
  pricing_strategy: {
    tiers: PricingTier[]
    competitive_advantage: string
    rationale: string
  }
  market_opportunity: string
}

interface ResearchData {
  competitors: Competitor[]
  market_insights: string
  research_summary: string
}

interface GeneratedCode {
  html: string
  css: string
  javascript: string
  code_summary: {
    sections: string[]
    responsive_breakpoints: string[]
    interactive_features: string[]
    accessibility_features: string[]
  }
}

type WorkflowStage = 'idle' | 'researching' | 'strategizing' | 'generating' | 'complete'

export default function HomePage() {
  const [productIdea, setProductIdea] = useState('Subscription Service for rare, ethically-sourced premium teas')
  const [stage, setStage] = useState<WorkflowStage>('idle')
  const [researchData, setResearchData] = useState<ResearchData | null>(null)
  const [strategyData, setStrategyData] = useState<Strategy | null>(null)
  const [codeData, setCodeData] = useState<GeneratedCode | null>(null)
  const [expandedPanel, setExpandedPanel] = useState<string | null>(null)
  const [copiedCode, setCopiedCode] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentTab, setCurrentTab] = useState('html')

  const handleLaunch = async () => {
    if (!productIdea.trim()) {
      setError('Please enter a product idea')
      return
    }

    setError(null)
    setStage('researching')
    setResearchData(null)
    setStrategyData(null)
    setCodeData(null)
    setExpandedPanel('research')

    try {
      // Stage 1: Competitive Research
      const researchResponse = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: productIdea,
          agent_id: '69284df9e758b644132e811c'
        })
      })

      const researchResult = await researchResponse.json()

      if (!researchResult.success) {
        throw new Error('Research failed')
      }

      const parsedResearch = typeof researchResult.response === 'string'
        ? JSON.parse(researchResult.response)
        : researchResult.response

      const research = parsedResearch.result || parsedResearch

      setResearchData(research)
      setStage('strategizing')
      setExpandedPanel('strategy')

      // Stage 2: Market Strategy
      const strategyResponse = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: JSON.stringify({
            product_idea: productIdea,
            research_data: research
          }),
          agent_id: '69284e0574293a73c7361271'
        })
      })

      const strategyResult = await strategyResponse.json()

      if (!strategyResult.success) {
        throw new Error('Strategy generation failed')
      }

      const parsedStrategy = typeof strategyResult.response === 'string'
        ? JSON.parse(strategyResult.response)
        : strategyResult.response

      const strategy = parsedStrategy.result || parsedStrategy

      setStrategyData(strategy)
      setStage('generating')
      setExpandedPanel('code')

      // Stage 3: Landing Page Generation
      const codeResponse = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: JSON.stringify(strategy),
          agent_id: '69284e1bcebc7452a28fd6d0'
        })
      })

      const codeResult = await codeResponse.json()

      if (!codeResult.success) {
        throw new Error('Code generation failed')
      }

      const parsedCode = typeof codeResult.response === 'string'
        ? JSON.parse(codeResult.response)
        : codeResult.response

      const code = parsedCode.result || parsedCode

      setCodeData(code)
      setStage('complete')
      setExpandedPanel(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      setStage('idle')
    }
  }

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code)
      setCopiedCode(true)
      setTimeout(() => setCopiedCode(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const downloadCode = () => {
    if (!codeData) return

    const zip = new JSZip()

    zip.file('index.html', codeData.html)
    zip.file('styles.css', codeData.css)
    zip.file('script.js', codeData.javascript)

    zip.generateAsync({ type: 'blob' }).then((blob: Blob) => {
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'landing-page.zip'
      link.click()
      URL.revokeObjectURL(url)
    })
  }

  const handleReset = () => {
    setProductIdea('Subscription Service for rare, ethically-sourced premium teas')
    setStage('idle')
    setResearchData(null)
    setStrategyData(null)
    setCodeData(null)
    setError(null)
    setExpandedPanel(null)
  }

  const isProcessing = stage !== 'idle' && stage !== 'complete'

  // Load JSZip library on mount
  useEffect(() => {
    if (typeof window !== 'undefined' && !(window as any).JSZip) {
      const script = document.createElement('script')
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js'
      document.head.appendChild(script)
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-600">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Product Launch Platform</h1>
                <p className="text-sm text-slate-600">Rare Tea Subscription Edition</p>
              </div>
            </div>
            {stage !== 'idle' && (
              <Button variant="outline" size="sm" onClick={handleReset}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Start New
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero Section */}
        {stage === 'idle' && !error && (
          <div className="mb-8 space-y-6">
            <div className="text-center">
              <h2 className="mb-3 text-4xl font-bold text-slate-900">
                Launch Your Product in Minutes
              </h2>
              <p className="text-lg text-slate-600">
                Get comprehensive competitive research, winning strategy, and production-ready code
              </p>
            </div>

            <Card className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-white">
              <CardHeader>
                <CardTitle className="text-lg">Product Idea</CardTitle>
                <CardDescription>
                  Describe your product vision. We'll handle the research, strategy, and code.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  value={productIdea}
                  onChange={(e) => setProductIdea(e.target.value)}
                  placeholder="Enter your product idea..."
                  className="min-h-24 resize-none"
                  maxLength={500}
                />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">
                    {productIdea.length}/500 characters
                  </span>
                  <Button
                    onClick={handleLaunch}
                    disabled={!productIdea.trim()}
                    className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                    size="lg"
                  >
                    <Zap className="mr-2 h-5 w-5" />
                    Launch Product
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Error State */}
        {error && (
          <Card className="mb-8 border-red-200 bg-red-50">
            <CardContent className="pt-6">
              <p className="text-red-900 font-medium">Error: {error}</p>
              <Button onClick={handleReset} variant="outline" className="mt-4">
                Try Again
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Progress Indicators */}
        {isProcessing && (
          <div className="mb-8 space-y-2">
            <div className="flex items-center gap-3">
              <div className={cn(
                'h-3 w-3 rounded-full',
                stage === 'researching' || stage === 'strategizing' || stage === 'generating'
                  ? 'bg-green-600 animate-pulse'
                  : 'bg-green-600'
              )} />
              <span className="text-slate-700 font-medium">
                {stage === 'researching' && 'Researching competitors...'}
                {stage === 'strategizing' && 'Crafting strategy...'}
                {stage === 'generating' && 'Generating landing page...'}
              </span>
            </div>
          </div>
        )}

        {/* Results Panels */}
        {(researchData || strategyData || codeData) && (
          <div className="space-y-4">
            {/* Research Panel */}
            <Card className={cn(
              'transition-all',
              expandedPanel === 'research' && 'ring-2 ring-green-200'
            )}>
              <CardHeader
                className="cursor-pointer"
                onClick={() => setExpandedPanel(expandedPanel === 'research' ? null : 'research')}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-600 text-white text-sm font-bold">
                      1
                    </div>
                    <div>
                      <CardTitle>Competitive Research</CardTitle>
                      <CardDescription>Top 3 competitors identified</CardDescription>
                    </div>
                  </div>
                  {expandedPanel === 'research' ? (
                    <ChevronUp className="h-5 w-5" />
                  ) : (
                    <ChevronDown className="h-5 w-5" />
                  )}
                </div>
              </CardHeader>

              {expandedPanel === 'research' && researchData && (
                <CardContent className="space-y-6">
                  {/* Competitors Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-slate-200">
                          <th className="px-4 py-3 text-left font-semibold text-slate-900">
                            Company
                          </th>
                          <th className="px-4 py-3 text-left font-semibold text-slate-900">
                            Pricing Tiers
                          </th>
                          <th className="px-4 py-3 text-left font-semibold text-slate-900">
                            Key Features
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {researchData.competitors.map((competitor, idx) => (
                          <tr
                            key={idx}
                            className={cn(
                              'border-b border-slate-100',
                              idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'
                            )}
                          >
                            <td className="px-4 py-3">
                              <div>
                                <p className="font-semibold text-slate-900">
                                  {competitor.company_name}
                                </p>
                                <p className="text-xs text-slate-500">{competitor.target_segment}</p>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="space-y-1">
                                {competitor.pricing_tiers.map((tier, tidx) => (
                                  <p key={tidx} className="text-slate-700">
                                    {tier.name}: {tier.price}
                                  </p>
                                ))}
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex flex-wrap gap-1">
                                {competitor.key_differentiators.slice(0, 2).map((diff, didx) => (
                                  <span
                                    key={didx}
                                    className="inline-block rounded-full bg-green-100 px-2 py-1 text-xs text-green-800"
                                  >
                                    {diff}
                                  </span>
                                ))}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Market Insights */}
                  <div className="rounded-lg bg-blue-50 p-4 border border-blue-200">
                    <p className="text-sm font-semibold text-blue-900 mb-2">Market Insights</p>
                    <p className="text-sm text-blue-800">{researchData.market_insights}</p>
                  </div>

                  <div className="rounded-lg bg-slate-100 p-4">
                    <p className="text-sm text-slate-700">{researchData.research_summary}</p>
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Strategy Panel */}
            {strategyData && (
              <Card className={cn(
                'transition-all',
                expandedPanel === 'strategy' && 'ring-2 ring-green-200'
              )}>
                <CardHeader
                  className="cursor-pointer"
                  onClick={() => setExpandedPanel(expandedPanel === 'strategy' ? null : 'strategy')}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-600 text-white text-sm font-bold">
                        2
                      </div>
                      <div>
                        <CardTitle>Your Strategy</CardTitle>
                        <CardDescription>USP, positioning, and pricing</CardDescription>
                      </div>
                    </div>
                    {expandedPanel === 'strategy' ? (
                      <ChevronUp className="h-5 w-5" />
                    ) : (
                      <ChevronDown className="h-5 w-5" />
                    )}
                  </div>
                </CardHeader>

                {expandedPanel === 'strategy' && (
                  <CardContent className="space-y-6">
                    {/* USP */}
                    <div>
                      <p className="text-sm font-semibold text-slate-600 mb-2">UNIQUE SELLING PROPOSITION</p>
                      <p className="text-2xl font-bold text-slate-900">
                        {strategyData.usp_headline}
                      </p>
                    </div>

                    {/* Positioning Points */}
                    <div>
                      <p className="text-sm font-semibold text-slate-600 mb-3">KEY POSITIONING POINTS</p>
                      <ul className="space-y-2">
                        {strategyData.positioning_points.map((point, idx) => (
                          <li key={idx} className="flex gap-3 text-slate-700">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-700 text-sm font-bold flex-shrink-0">
                              ✓
                            </span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Target Customer */}
                    <div className="rounded-lg bg-slate-100 p-4">
                      <p className="text-sm font-semibold text-slate-900 mb-2">Target Customer</p>
                      <div className="space-y-1 text-sm text-slate-700">
                        <p><span className="font-semibold">Segment:</span> {strategyData.target_customer.segment}</p>
                        <p><span className="font-semibold">Age Range:</span> {strategyData.target_customer.age_range}</p>
                        <p className="font-semibold mt-2">Key Motivations:</p>
                        <ul className="list-disc list-inside space-y-1">
                          {strategyData.target_customer.key_motivations.map((motivation, idx) => (
                            <li key={idx}>{motivation}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Pricing Tiers */}
                    <div>
                      <p className="text-sm font-semibold text-slate-600 mb-4">PRICING TIERS</p>
                      <div className="grid gap-4 md:grid-cols-3">
                        {strategyData.pricing_strategy.tiers.map((tier, idx) => (
                          <Card
                            key={idx}
                            className={cn(
                              'transition-all border-2',
                              tier.recommended
                                ? 'border-green-600 ring-2 ring-green-200 bg-gradient-to-br from-green-50 to-white'
                                : 'border-slate-200'
                            )}
                          >
                            <CardHeader className="pb-3">
                              <div className="flex items-start justify-between">
                                <CardTitle className="text-lg">{tier.name}</CardTitle>
                                {tier.recommended && (
                                  <span className="rounded-full bg-green-600 px-3 py-1 text-xs font-semibold text-white">
                                    RECOMMENDED
                                  </span>
                                )}
                              </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div>
                                <p className="text-sm text-slate-600">Monthly</p>
                                <p className="text-2xl font-bold text-slate-900">{tier.monthly_price}</p>
                              </div>
                              <div className="border-t border-slate-200 pt-4">
                                <p className="text-sm text-slate-600 mb-3">Includes:</p>
                                <ul className="space-y-2">
                                  {tier.features.map((feature, fidx) => (
                                    <li key={fidx} className="flex gap-2 text-sm text-slate-700">
                                      <span className="text-green-600 flex-shrink-0">✓</span>
                                      {feature}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>

                    {/* Competitive Advantage */}
                    <div className="rounded-lg border border-green-200 bg-green-50 p-4">
                      <p className="text-sm font-semibold text-green-900 mb-2">Competitive Advantage</p>
                      <p className="text-sm text-green-800">{strategyData.pricing_strategy.competitive_advantage}</p>
                    </div>
                  </CardContent>
                )}
              </Card>
            )}

            {/* Code Panel */}
            {codeData && (
              <Card className={cn(
                'transition-all',
                expandedPanel === 'code' && 'ring-2 ring-green-200'
              )}>
                <CardHeader
                  className="cursor-pointer"
                  onClick={() => setExpandedPanel(expandedPanel === 'code' ? null : 'code')}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-600 text-white text-sm font-bold">
                        3
                      </div>
                      <div>
                        <CardTitle>Landing Page Code</CardTitle>
                        <CardDescription>Production-ready HTML, CSS, and JavaScript</CardDescription>
                      </div>
                    </div>
                    {expandedPanel === 'code' ? (
                      <ChevronUp className="h-5 w-5" />
                    ) : (
                      <ChevronDown className="h-5 w-5" />
                    )}
                  </div>
                </CardHeader>

                {expandedPanel === 'code' && (
                  <CardContent className="space-y-4">
                    {/* Code Summary */}
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
                        <p className="text-xs font-semibold text-slate-600 mb-2">SECTIONS</p>
                        <div className="flex flex-wrap gap-1">
                          {codeData.code_summary.sections.map((section, idx) => (
                            <span
                              key={idx}
                              className="inline-block rounded bg-slate-200 px-2 py-1 text-xs text-slate-700"
                            >
                              {section}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
                        <p className="text-xs font-semibold text-slate-600 mb-2">FEATURES</p>
                        <div className="flex flex-wrap gap-1">
                          {codeData.code_summary.interactive_features.slice(0, 4).map((feature, idx) => (
                            <span
                              key={idx}
                              className="inline-block rounded bg-slate-200 px-2 py-1 text-xs text-slate-700"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Code Tabs */}
                    <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="html">HTML</TabsTrigger>
                        <TabsTrigger value="css">CSS</TabsTrigger>
                        <TabsTrigger value="js">JavaScript</TabsTrigger>
                      </TabsList>

                      <TabsContent value="html" className="space-y-2">
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => copyCode(codeData.html)}
                            className="flex-1"
                          >
                            <Copy className="mr-2 h-4 w-4" />
                            {copiedCode && currentTab === 'html' ? 'Copied!' : 'Copy'}
                          </Button>
                        </div>
                        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-xs text-slate-100 h-96">
                          <code>{codeData.html}</code>
                        </pre>
                      </TabsContent>

                      <TabsContent value="css" className="space-y-2">
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => copyCode(codeData.css)}
                            className="flex-1"
                          >
                            <Copy className="mr-2 h-4 w-4" />
                            {copiedCode && currentTab === 'css' ? 'Copied!' : 'Copy'}
                          </Button>
                        </div>
                        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-xs text-slate-100 h-96">
                          <code>{codeData.css}</code>
                        </pre>
                      </TabsContent>

                      <TabsContent value="js" className="space-y-2">
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => copyCode(codeData.javascript)}
                            className="flex-1"
                          >
                            <Copy className="mr-2 h-4 w-4" />
                            {copiedCode && currentTab === 'js' ? 'Copied!' : 'Copy'}
                          </Button>
                        </div>
                        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-xs text-slate-100 h-96">
                          <code>{codeData.javascript}</code>
                        </pre>
                      </TabsContent>
                    </Tabs>

                    {/* Download Button */}
                    <Button
                      onClick={downloadCode}
                      className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                      size="lg"
                    >
                      <Download className="mr-2 h-5 w-5" />
                      Download as ZIP
                    </Button>
                  </CardContent>
                )}
              </Card>
            )}

            {/* Action Buttons */}
            {stage === 'complete' && (
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="flex-1"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Start New Product
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Empty State */}
        {stage === 'idle' && !researchData && !error && (
          <div className="mt-12 text-center text-slate-500">
            <p className="text-sm">Enter your product idea above to get started</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 mt-12">
        <div className="mx-auto max-w-6xl px-4 text-center text-sm text-slate-600">
          <p>Powered by AI agents for competitive research, strategy, and code generation</p>
        </div>
      </footer>
    </div>
  )
}

// JSZip type declaration
declare class JSZip {
  file(name: string, content: string): JSZip
  generateAsync(config: { type: string }): Promise<Blob>
}
