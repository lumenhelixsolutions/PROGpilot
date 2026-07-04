"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Target,
  Shield,
  Zap,
  Users,
  Globe,
  Brain,
  Clock,
  Database,
  Search,
  Camera,
  AlertTriangle,
  FileText,
  Eye,
  Lock,
  Server,
} from "lucide-react"

export default function AboutClient() {
  const [activeTab, setActiveTab] = useState("mission")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4 py-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 mb-4">
          <Shield className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
          ProgPilot Lite
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">Advanced Counter-Propaganda Operations Platform</p>
        <div className="flex items-center justify-center gap-3">
          <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">Version 1.0</Badge>
          <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active Development</Badge>
          <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">Q4 2024</Badge>
        </div>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-slate-900/50 border border-cyan-500/20">
          <TabsTrigger value="mission" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
            Mission
          </TabsTrigger>
          <TabsTrigger
            value="capabilities"
            className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400"
          >
            Capabilities
          </TabsTrigger>
          <TabsTrigger value="roadmap" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
            Roadmap
          </TabsTrigger>
          <TabsTrigger
            value="accountability"
            className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400"
          >
            Accountability
          </TabsTrigger>
        </TabsList>

        {/* Mission Tab */}
        <TabsContent value="mission" className="space-y-6 mt-6">
          <Card className="bg-slate-900/50 border-cyan-500/20">
            <CardHeader>
              <CardTitle className="text-2xl text-cyan-400 flex items-center gap-2">
                <Target className="w-6 h-6" />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-slate-300">
              <p className="text-lg leading-relaxed">
                ProgPilot Lite empowers organizations and individuals to combat disinformation, counter propaganda, and
                defend democratic values through advanced AI-powered content generation and deployment systems.
              </p>
              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div className="p-4 bg-slate-800/50 border border-cyan-500/20 rounded-lg">
                  <h3 className="text-cyan-400 font-semibold mb-2 flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Defend Democracy
                  </h3>
                  <p className="text-sm text-slate-400">
                    Counter authoritarian narratives and protect democratic institutions from coordinated disinformation
                    campaigns.
                  </p>
                </div>
                <div className="p-4 bg-slate-800/50 border border-cyan-500/20 rounded-lg">
                  <h3 className="text-cyan-400 font-semibold mb-2 flex items-center gap-2">
                    <Brain className="w-5 h-5" />
                    AI-Powered Intelligence
                  </h3>
                  <p className="text-sm text-slate-400">
                    Leverage cutting-edge AI to generate contextually relevant counter-narratives at scale.
                  </p>
                </div>
                <div className="p-4 bg-slate-800/50 border border-cyan-500/20 rounded-lg">
                  <h3 className="text-cyan-400 font-semibold mb-2 flex items-center gap-2">
                    <Globe className="w-5 h-5" />
                    Global Reach
                  </h3>
                  <p className="text-sm text-slate-400">
                    Deploy operations across multiple platforms and languages to maximize impact.
                  </p>
                </div>
                <div className="p-4 bg-slate-800/50 border border-cyan-500/20 rounded-lg">
                  <h3 className="text-cyan-400 font-semibold mb-2 flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Community Driven
                  </h3>
                  <p className="text-sm text-slate-400">
                    Build coalitions of truth-seekers working together to combat misinformation.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-cyan-500/20">
            <CardHeader>
              <CardTitle className="text-xl text-cyan-400">Threat Landscape</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-slate-300">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-red-500 mt-2"></div>
                  <p>
                    <span className="text-red-400 font-semibold">Coordinated Disinformation:</span> State-sponsored
                    campaigns spreading false narratives
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-orange-500 mt-2"></div>
                  <p>
                    <span className="text-orange-400 font-semibold">Extremist Radicalization:</span> Online pipelines
                    converting vulnerable individuals
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-yellow-500 mt-2"></div>
                  <p>
                    <span className="text-yellow-400 font-semibold">Platform Manipulation:</span> Algorithmic
                    amplification of divisive content
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-cyan-500 mt-2"></div>
                  <p>
                    <span className="text-cyan-400 font-semibold">ProgPilot Solution:</span> Automated, scalable
                    counter-narrative deployment
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Capabilities Tab */}
        <TabsContent value="capabilities" className="space-y-6 mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-slate-900/50 border-cyan-500/20">
              <CardHeader>
                <CardTitle className="text-cyan-400 flex items-center gap-2">
                  <Brain className="w-5 h-5" />
                  Identity Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-slate-300">
                <p>Create and manage diverse AI personas with unique characteristics:</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-slate-400 ml-4">
                  <li>Age, location, and demographic profiles</li>
                  <li>Political and ideological stances</li>
                  <li>Communication styles and tone</li>
                  <li>Credibility scoring and reputation</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-cyan-500/20">
              <CardHeader>
                <CardTitle className="text-cyan-400 flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Propaganda Builder
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-slate-300">
                <p>Craft compelling counter-narratives with:</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-slate-400 ml-4">
                  <li>Stance and policy positioning</li>
                  <li>Multi-platform content templates</li>
                  <li>A/B testing and optimization</li>
                  <li>Ethical guidelines compliance</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-cyan-500/20">
              <CardHeader>
                <CardTitle className="text-cyan-400 flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Deployment Engine
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-slate-300">
                <p>Strategic content deployment across:</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-slate-400 ml-4">
                  <li>Facebook groups and pages</li>
                  <li>Twitter/X communities</li>
                  <li>Reddit forums and subreddits</li>
                  <li>Custom platform integrations</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-cyan-500/20">
              <CardHeader>
                <CardTitle className="text-cyan-400 flex items-center gap-2">
                  <Database className="w-5 h-5" />
                  Activity Logging
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-slate-300">
                <p>Comprehensive data collection for accountability:</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-slate-400 ml-4">
                  <li>Profile identification (real & bot accounts)</li>
                  <li>Screenshot capture of all interactions</li>
                  <li>Traffic pattern analysis</li>
                  <li>Full post and reaction logging</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-cyan-500/20">
              <CardHeader>
                <CardTitle className="text-cyan-400 flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Safety & Compliance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-slate-300">
                <p>Built-in safeguards ensure:</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-slate-400 ml-4">
                  <li>Content moderation filters</li>
                  <li>Platform TOS compliance</li>
                  <li>Rate limiting and throttling</li>
                  <li>Audit trail and logging</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-cyan-500/20">
              <CardHeader>
                <CardTitle className="text-cyan-400 flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Team Collaboration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-slate-300">
                <p>Coordinate operations with:</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-slate-400 ml-4">
                  <li>Multi-user access controls</li>
                  <li>Campaign sharing and templates</li>
                  <li>Activity logs and attribution</li>
                  <li>Real-time collaboration tools</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Roadmap Tab */}
        <TabsContent value="roadmap" className="space-y-6 mt-6">
          <div className="space-y-6">
            {/* Q4 2024 */}
            <Card className="bg-slate-900/50 border-cyan-500/20">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-cyan-400 flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Q4 2024 - Foundation
                  </CardTitle>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30">IN PROGRESS</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="text-cyan-300 font-semibold">Platform Core</h4>
                    <ul className="text-sm text-slate-400 space-y-1">
                      <li>✓ Identity management system</li>
                      <li>✓ Propaganda builder interface</li>
                      <li>✓ Facebook/Google OAuth integration</li>
                      <li>⏳ Basic deployment engine</li>
                      <li>⏳ Activity logging infrastructure</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-cyan-300 font-semibold">Data Collection</h4>
                    <ul className="text-sm text-slate-400 space-y-1">
                      <li>⏳ Profile tracking database</li>
                      <li>⏳ Screenshot capture system</li>
                      <li>⏳ Post and reaction logging</li>
                      <li>⏳ Bot detection algorithms</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Q1 2025 */}
            <Card className="bg-slate-900/50 border-cyan-500/20">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-cyan-400 flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    Q1 2025 - Scale
                  </CardTitle>
                  <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">PLANNED</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="text-cyan-300 font-semibold">Features</h4>
                    <ul className="text-sm text-slate-400 space-y-1">
                      <li>Twitter/X integration</li>
                      <li>Advanced analytics dashboard</li>
                      <li>Campaign scheduling & automation</li>
                      <li>A/B testing framework</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-cyan-300 font-semibold">Accountability Database</h4>
                    <ul className="text-sm text-slate-400 space-y-1">
                      <li>Enhanced profile classification</li>
                      <li>Automated screenshot archival</li>
                      <li>Cross-platform identity linking</li>
                      <li>Behavioral pattern recognition</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Q2-Q3 2025 */}
            <Card className="bg-slate-900/50 border-cyan-500/20">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-cyan-400 flex items-center gap-2">
                    <Database className="w-5 h-5" />
                    Q2-Q3 2025 - Public Accountability Platform
                  </CardTitle>
                  <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">ROADMAP</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="text-cyan-300 font-semibold">Search Portal Features</h4>
                    <ul className="text-sm text-slate-400 space-y-1">
                      <li>Public searchable database launch</li>
                      <li>Name, username, and handle search</li>
                      <li>Full screenshot evidence archive</li>
                      <li>Timestamped interaction logs</li>
                      <li>Racist/bigoted/fascist content tagging</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-cyan-300 font-semibold">Verification & Moderation</h4>
                    <ul className="text-sm text-slate-400 space-y-1">
                      <li>AI-powered content classification</li>
                      <li>Human review for sensitive cases</li>
                      <li>Source verification and validation</li>
                      <li>Dispute resolution system</li>
                      <li>Legal compliance framework</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Q4 2025 */}
            <Card className="bg-slate-900/50 border-cyan-500/20">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-cyan-400 flex items-center gap-2">
                    <Globe className="w-5 h-5" />
                    Q4 2025 - Global Accountability Network
                  </CardTitle>
                  <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">VISION</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="text-cyan-300 font-semibold">Advanced Features</h4>
                    <ul className="text-sm text-slate-400 space-y-1">
                      <li>API for employers, institutions, media</li>
                      <li>Real-time alert system for new incidents</li>
                      <li>Historical behavior tracking over years</li>
                      <li>Network analysis of hate groups</li>
                      <li>Impact reports and redemption pathways</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-cyan-300 font-semibold">Partnership Ecosystem</h4>
                    <ul className="text-sm text-slate-400 space-y-1">
                      <li>Integration with HR background checks</li>
                      <li>Academic research collaborations</li>
                      <li>Journalism and media partnerships</li>
                      <li>Legal evidence repository</li>
                      <li>Civil rights organization coordination</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Accountability Database Tab */}
        <TabsContent value="accountability" className="space-y-6 mt-6">
          <Card className="bg-slate-900/50 border-orange-500/30">
            <CardHeader>
              <CardTitle className="text-2xl text-orange-400 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6" />
                The Accountability Database
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg text-slate-300 leading-relaxed">
                ProgPilot is building the most comprehensive public database of online hate speech, bigotry, and fascist
                activity. Every interaction our agents observe is logged, screenshotted, and catalogued for future
                public searchability.
              </p>
              <div className="p-4 bg-orange-500/10 border-l-4 border-orange-500 rounded-r-lg">
                <p className="text-orange-300 font-semibold mb-2">Our Commitment to Transparency</p>
                <p className="text-slate-400 text-sm">
                  Hate has no place in the shadows. By documenting and exposing racist, bigoted, and fascist behavior
                  online, we create permanent accountability for those who spread hatred and division.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-slate-900/50 border-cyan-500/20">
              <CardHeader>
                <CardTitle className="text-cyan-400 flex items-center gap-2">
                  <Database className="w-5 h-5" />
                  What We Track
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="text-cyan-300 font-semibold text-sm">Profile Information</h4>
                      <p className="text-slate-400 text-xs mt-1">
                        Real names, usernames, profile photos, account history, platform IDs, linked accounts, and
                        demographic data
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="text-cyan-300 font-semibold text-sm">Content & Posts</h4>
                      <p className="text-slate-400 text-xs mt-1">
                        All posts, comments, replies, shares, and reactions containing hate speech, bigotry, fascist
                        ideology, or extremist content
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Camera className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="text-cyan-300 font-semibold text-sm">Screenshot Evidence</h4>
                      <p className="text-slate-400 text-xs mt-1">
                        Timestamped screenshots of every flagged interaction, preserved exactly as it appeared online
                        with full context
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Eye className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="text-cyan-300 font-semibold text-sm">Behavioral Patterns</h4>
                      <p className="text-slate-400 text-xs mt-1">
                        Frequency of hate speech, escalation patterns, group affiliations, coordinated harassment
                        campaigns
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Target className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="text-cyan-300 font-semibold text-sm">Bot vs Real Classification</h4>
                      <p className="text-slate-400 text-xs mt-1">
                        AI-powered detection to distinguish authentic human accounts from automated bot networks
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-cyan-500/20">
              <CardHeader>
                <CardTitle className="text-cyan-400 flex items-center gap-2">
                  <Search className="w-5 h-5" />
                  Public Search Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-slate-800/50 border border-cyan-500/20 rounded-lg">
                    <h4 className="text-cyan-300 font-semibold text-sm mb-2">Search by Identity</h4>
                    <p className="text-slate-400 text-xs">
                      Look up any individual by real name, username, email, or social media handle across all platforms
                    </p>
                  </div>

                  <div className="p-3 bg-slate-800/50 border border-cyan-500/20 rounded-lg">
                    <h4 className="text-cyan-300 font-semibold text-sm mb-2">Filter by Behavior Type</h4>
                    <p className="text-slate-400 text-xs">
                      Browse records tagged as racist, bigoted, antisemitic, homophobic, transphobic, misogynistic, or
                      fascist content
                    </p>
                  </div>

                  <div className="p-3 bg-slate-800/50 border border-cyan-500/20 rounded-lg">
                    <h4 className="text-cyan-300 font-semibold text-sm mb-2">Timeline View</h4>
                    <p className="text-slate-400 text-xs">
                      See complete history of hateful behavior over time with dates, platforms, and full context
                    </p>
                  </div>

                  <div className="p-3 bg-slate-800/50 border border-cyan-500/20 rounded-lg">
                    <h4 className="text-cyan-300 font-semibold text-sm mb-2">Evidence Export</h4>
                    <p className="text-slate-400 text-xs">
                      Download comprehensive reports with screenshots for legal proceedings, HR investigations, or media
                      reporting
                    </p>
                  </div>

                  <div className="p-3 bg-slate-800/50 border border-cyan-500/20 rounded-lg">
                    <h4 className="text-cyan-300 font-semibold text-sm mb-2">Network Mapping</h4>
                    <p className="text-slate-400 text-xs">
                      Visualize connections between hate groups, coordinated harassment campaigns, and extremist
                      networks
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-slate-900/50 border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-purple-400 flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Use Cases & Applications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="text-purple-300 font-semibold">Professional & Institutional</h4>
                  <ul className="space-y-2 text-sm text-slate-400">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>
                        <strong className="text-purple-300">Employers:</strong> Screen potential hires for history of
                        online hate speech and extremism
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>
                        <strong className="text-purple-300">Universities:</strong> Review applicants and protect campus
                        communities from known bad actors
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>
                        <strong className="text-purple-300">Law Enforcement:</strong> Build cases against hate crimes
                        and extremist threats
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>
                        <strong className="text-purple-300">Legal Teams:</strong> Gather evidence for defamation,
                        harassment, and civil rights cases
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="text-purple-300 font-semibold">Public Interest & Media</h4>
                  <ul className="space-y-2 text-sm text-slate-400">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>
                        <strong className="text-purple-300">Journalists:</strong> Investigate and report on extremist
                        movements and hate groups
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>
                        <strong className="text-purple-300">Researchers:</strong> Study patterns of online
                        radicalization and hate speech propagation
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>
                        <strong className="text-purple-300">Activists:</strong> Expose and counter organized hate
                        campaigns in real-time
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>
                        <strong className="text-purple-300">General Public:</strong> Make informed decisions about who
                        to associate with, support, or avoid
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-green-500/20">
            <CardHeader>
              <CardTitle className="text-green-400 flex items-center gap-2">
                <Lock className="w-5 h-5" />
                Privacy, Ethics & Legal Compliance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-slate-300">
                  Our accountability database operates within strict ethical and legal guidelines:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <h4 className="text-green-300 font-semibold mb-2 text-sm">Public Information Only</h4>
                    <p className="text-slate-400 text-xs">
                      We only archive content that was publicly posted and visible to others. Private messages and
                      non-public information are never collected.
                    </p>
                  </div>
                  <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <h4 className="text-green-300 font-semibold mb-2 text-sm">Context Preservation</h4>
                    <p className="text-slate-400 text-xs">
                      Every screenshot includes full thread context, timestamps, and surrounding conversation to prevent
                      misrepresentation.
                    </p>
                  </div>
                  <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <h4 className="text-green-300 font-semibold mb-2 text-sm">Right to Context</h4>
                    <p className="text-slate-400 text-xs">
                      Individuals can submit additional context, clarifications, or evidence of changed behavior for
                      inclusion in their records.
                    </p>
                  </div>
                  <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <h4 className="text-green-300 font-semibold mb-2 text-sm">Legal Compliance</h4>
                    <p className="text-slate-400 text-xs">
                      All data collection and publication complies with applicable laws regarding public information,
                      free speech, and defamation.
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-slate-800/50 border-l-4 border-cyan-500 rounded-r-lg">
                  <p className="text-cyan-300 font-semibold mb-2">Why This Matters</p>
                  <p className="text-slate-400 text-sm">
                    For too long, individuals have been able to spread hate online with impunity, hiding behind
                    anonymity or the ephemeral nature of social media. Our database ensures that words have
                    consequences, that hate speech is remembered, and that society can make informed decisions about who
                    to trust, hire, admit, or platforming.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-cyan-500/20">
            <CardHeader>
              <CardTitle className="text-cyan-400 flex items-center gap-2">
                <Server className="w-5 h-5" />
                Technical Architecture
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-slate-800/50 border border-cyan-500/20 rounded-lg">
                  <h4 className="text-cyan-300 font-semibold text-sm mb-3">Data Collection</h4>
                  <ul className="text-xs text-slate-400 space-y-1">
                    <li>• Real-time API monitoring</li>
                    <li>• Automated screenshot capture</li>
                    <li>• Metadata extraction</li>
                    <li>• Bot detection algorithms</li>
                    <li>• Cross-platform identity linking</li>
                  </ul>
                </div>
                <div className="p-4 bg-slate-800/50 border border-cyan-500/20 rounded-lg">
                  <h4 className="text-cyan-300 font-semibold text-sm mb-3">Storage & Processing</h4>
                  <ul className="text-xs text-slate-400 space-y-1">
                    <li>• PostgreSQL for structured data</li>
                    <li>• Object storage for screenshots</li>
                    <li>• Full-text search indexing</li>
                    <li>• AI content classification</li>
                    <li>• Redundant backups</li>
                  </ul>
                </div>
                <div className="p-4 bg-slate-800/50 border border-cyan-500/20 rounded-lg">
                  <h4 className="text-cyan-300 font-semibold text-sm mb-3">Public Interface</h4>
                  <ul className="text-xs text-slate-400 space-y-1">
                    <li>• Advanced search portal</li>
                    <li>• API for institutional access</li>
                    <li>• Export and reporting tools</li>
                    <li>• Mobile-responsive design</li>
                    <li>• Global CDN delivery</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
