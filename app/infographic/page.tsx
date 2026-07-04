"use client"

export default function InfographicPage() {
  return (
    <div className="min-h-screen bg-black text-cyan-400 p-8 print:p-0">
      {/* Header */}
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-8 border-b-2 border-cyan-500 pb-6">
          <h1 className="text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            PROGPILOT
          </h1>
          <p className="text-xl text-cyan-300">Counter-Propaganda Intelligence System</p>
        </div>

        {/* Mission Statement */}
        <div className="mb-8 border-2 border-cyan-500/30 p-6 rounded-lg bg-cyan-950/10">
          <h2 className="text-3xl font-bold text-cyan-400 mb-4 flex items-center gap-2">
            <span className="text-cyan-500">▶</span> MISSION
          </h2>
          <p className="text-cyan-100 text-lg mb-4">
            ProgPilot is an autonomous counter-propaganda system designed to combat fascist narratives, disinformation,
            and hate speech across social media platforms. By deploying intelligent agents that can identify,
            contextualize, and counter dangerous propaganda in real-time, we aim to protect democratic discourse and
            prevent the normalization of extremist ideologies.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="border border-cyan-500/30 p-3 rounded">
              <h3 className="text-cyan-400 font-bold mb-2">THREAT LANDSCAPE</h3>
              <ul className="text-sm text-cyan-200 space-y-1">
                <li>• Rising fascist movements globally</li>
                <li>• Coordinated disinformation campaigns</li>
                <li>• Algorithmic amplification of hate</li>
                <li>• Erosion of democratic institutions</li>
              </ul>
            </div>
            <div className="border border-cyan-500/30 p-3 rounded">
              <h3 className="text-cyan-400 font-bold mb-2">OUR APPROACH</h3>
              <ul className="text-sm text-cyan-200 space-y-1">
                <li>• AI-powered detection and response</li>
                <li>• Evidence-based counter-narratives</li>
                <li>• Coordinated agent deployments</li>
                <li>• Transparent accountability systems</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Capabilities Grid */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-cyan-400 mb-4 flex items-center gap-2">
            <span className="text-cyan-500">▶</span> CORE CAPABILITIES
          </h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="border-2 border-cyan-500/30 p-4 rounded-lg bg-cyan-950/10">
              <div className="text-cyan-400 font-bold text-xl mb-2">Identity Creation</div>
              <p className="text-cyan-200 text-sm mb-3">
                Generate authentic-seeming social media profiles with detailed backstories, consistent personas, and
                verifiable digital footprints.
              </p>
              <div className="text-cyan-300 text-xs space-y-1">
                <div>• Biographical generation</div>
                <div>• Profile photos & assets</div>
                <div>• Activity history simulation</div>
              </div>
            </div>

            <div className="border-2 border-cyan-500/30 p-4 rounded-lg bg-cyan-950/10">
              <div className="text-cyan-400 font-bold text-xl mb-2">Stance Engineering</div>
              <p className="text-cyan-200 text-sm mb-3">
                Develop counter-narrative frameworks with evidence-based arguments, rhetorical strategies, and adaptive
                messaging.
              </p>
              <div className="text-cyan-300 text-xs space-y-1">
                <div>• Argument construction</div>
                <div>• Evidence compilation</div>
                <div>• Tone calibration</div>
              </div>
            </div>

            <div className="border-2 border-cyan-500/30 p-4 rounded-lg bg-cyan-950/10">
              <div className="text-cyan-400 font-bold text-xl mb-2">Prog Orchestration</div>
              <p className="text-cyan-200 text-sm mb-3">
                Coordinate multi-agent operations with strategic targeting, timing optimization, and impact
                amplification.
              </p>
              <div className="text-cyan-300 text-xs space-y-1">
                <div>• Multi-platform sync</div>
                <div>• Coordinated messaging</div>
                <div>• Impact maximization</div>
              </div>
            </div>

            <div className="border-2 border-cyan-500/30 p-4 rounded-lg bg-cyan-950/10">
              <div className="text-cyan-400 font-bold text-xl mb-2">Deployment Engine</div>
              <p className="text-cyan-200 text-sm mb-3">
                Execute campaigns across Facebook, Twitter, Instagram with automated posting, engagement, and response
                systems.
              </p>
              <div className="text-cyan-300 text-xs space-y-1">
                <div>• Cross-platform automation</div>
                <div>• OAuth integration</div>
                <div>• Rate limit management</div>
              </div>
            </div>

            <div className="border-2 border-cyan-500/30 p-4 rounded-lg bg-cyan-950/10">
              <div className="text-cyan-400 font-bold text-xl mb-2">Intelligence Gathering</div>
              <p className="text-cyan-200 text-sm mb-3">
                Monitor propaganda patterns, track influencer networks, analyze sentiment trends, and identify emerging
                threats.
              </p>
              <div className="text-cyan-300 text-xs space-y-1">
                <div>• Pattern recognition</div>
                <div>• Network analysis</div>
                <div>• Threat detection</div>
              </div>
            </div>

            <div className="border-2 border-cyan-500/30 p-4 rounded-lg bg-cyan-950/10">
              <div className="text-cyan-400 font-bold text-xl mb-2">Agent Management</div>
              <p className="text-cyan-200 text-sm mb-3">
                Real-time monitoring of agent activities, performance metrics, conversation logs, and mission success
                rates.
              </p>
              <div className="text-cyan-300 text-xs space-y-1">
                <div>• Live activity feeds</div>
                <div>• Performance analytics</div>
                <div>• Mission coordination</div>
              </div>
            </div>
          </div>
        </div>

        {/* Roadmap Timeline */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-cyan-400 mb-4 flex items-center gap-2">
            <span className="text-cyan-500">▶</span> DEVELOPMENT ROADMAP
          </h2>
          <div className="space-y-3">
            <div className="border-l-4 border-cyan-500 pl-6 py-3 bg-cyan-950/10">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-cyan-400 font-bold text-lg">PHASE 1: FOUNDATION</span>
                <span className="text-cyan-300 text-sm">Q4 2024</span>
                <span className="bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded text-xs">IN PROGRESS</span>
              </div>
              <div className="grid grid-cols-4 gap-3 text-sm text-cyan-200">
                <div>✓ Core platform architecture</div>
                <div>✓ Identity generation system</div>
                <div>✓ Basic stance creation</div>
                <div>✓ Single-platform deployment</div>
              </div>
            </div>

            <div className="border-l-4 border-cyan-400 pl-6 py-3 bg-cyan-950/10">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-cyan-400 font-bold text-lg">PHASE 2: EXPANSION</span>
                <span className="text-cyan-300 text-sm">Q1-Q2 2025</span>
              </div>
              <div className="grid grid-cols-4 gap-3 text-sm text-cyan-200">
                <div>• Multi-platform support</div>
                <div>• Advanced NLP integration</div>
                <div>• Coordinated campaigns</div>
                <div>• Real-time monitoring</div>
              </div>
            </div>

            <div className="border-l-4 border-cyan-300 pl-6 py-3 bg-cyan-950/10">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-cyan-400 font-bold text-lg">PHASE 3: INTELLIGENCE</span>
                <span className="text-cyan-300 text-sm">Q3 2025</span>
              </div>
              <div className="grid grid-cols-4 gap-3 text-sm text-cyan-200">
                <div>• ML-powered targeting</div>
                <div>• Network analysis tools</div>
                <div>• Predictive threat modeling</div>
                <div>• Automated response systems</div>
              </div>
            </div>

            <div className="border-l-4 border-cyan-200 pl-6 py-3 bg-cyan-950/10">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-cyan-400 font-bold text-lg">PHASE 4: SCALE</span>
                <span className="text-cyan-300 text-sm">Q4 2025</span>
              </div>
              <div className="grid grid-cols-4 gap-3 text-sm text-cyan-200">
                <div>• Global deployment capability</div>
                <div>• Multi-language support</div>
                <div>• Partner API ecosystem</div>
                <div>• Enterprise features</div>
              </div>
            </div>
          </div>
        </div>

        {/* Accountability Database */}
        <div className="mb-8 border-2 border-red-500/30 p-6 rounded-lg bg-red-950/10">
          <h2 className="text-3xl font-bold text-red-400 mb-4 flex items-center gap-2">
            <span className="text-red-500">▶</span> ACCOUNTABILITY DATABASE
          </h2>

          <div className="mb-4">
            <h3 className="text-xl font-bold text-red-300 mb-2">Public Accountability System</h3>
            <p className="text-red-100 mb-4">
              A comprehensive logging and archival system that tracks, documents, and makes publicly searchable all
              racist, bigoted, and fascist behavior online. Every hateful post, comment, and interaction is permanently
              recorded with full context, screenshots, and linked to verified identities.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <h3 className="text-red-400 font-bold mb-2">WHAT WE TRACK</h3>
              <ul className="text-sm text-red-200 space-y-1">
                <li>✓ Real names and usernames across platforms</li>
                <li>✓ Screenshots of all hateful content</li>
                <li>✓ Timestamps and full context</li>
                <li>✓ Racist, bigoted, and fascist statements</li>
                <li>✓ Bot vs real account classification</li>
                <li>✓ Cross-platform identity linking</li>
                <li>✓ Network connections to hate groups</li>
                <li>✓ Geographic and demographic data</li>
              </ul>
            </div>
            <div>
              <h3 className="text-red-400 font-bold mb-2">PUBLIC SEARCH FEATURES</h3>
              <ul className="text-sm text-red-200 space-y-1">
                <li>→ Search by real name or username</li>
                <li>→ Filter by type of behavior (racism, bigotry, fascism)</li>
                <li>→ View complete timeline of hateful activity</li>
                <li>→ Download screenshot evidence packages</li>
                <li>→ See linked accounts across platforms</li>
                <li>→ Export reports for HR, legal, or academic use</li>
                <li>→ Track behavior patterns over time</li>
                <li>→ Identify coordinated hate campaigns</li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="border border-red-500/30 p-3 rounded">
              <h4 className="text-red-400 font-bold text-sm mb-2">FOR EMPLOYERS</h4>
              <p className="text-red-200 text-xs">
                Screen candidates for history of hate speech, bigotry, or extremist affiliations before hiring.
              </p>
            </div>
            <div className="border border-red-500/30 p-3 rounded">
              <h4 className="text-red-400 font-bold text-sm mb-2">FOR UNIVERSITIES</h4>
              <p className="text-red-200 text-xs">
                Review applicants for racist, bigoted, or extremist behavior that violates campus values.
              </p>
            </div>
            <div className="border border-red-500/30 p-3 rounded">
              <h4 className="text-red-400 font-bold text-sm mb-2">FOR LAW ENFORCEMENT</h4>
              <p className="text-red-200 text-xs">
                Track radicalization patterns and identify threats through documented extremist activity.
              </p>
            </div>
            <div className="border border-red-500/30 p-3 rounded">
              <h4 className="text-red-400 font-bold text-sm mb-2">FOR JOURNALISTS</h4>
              <p className="text-red-200 text-xs">
                Research public figures and document patterns of hate speech with verified evidence.
              </p>
            </div>
            <div className="border border-red-500/30 p-3 rounded">
              <h4 className="text-red-400 font-bold text-sm mb-2">FOR RESEARCHERS</h4>
              <p className="text-red-200 text-xs">
                Analyze hate speech trends, network effects, and radicalization pathways with real data.
              </p>
            </div>
            <div className="border border-red-500/30 p-3 rounded">
              <h4 className="text-red-400 font-bold text-sm mb-2">FOR THE PUBLIC</h4>
              <p className="text-red-200 text-xs">
                Know who in your community has a history of racist, bigoted, or fascist behavior online.
              </p>
            </div>
          </div>

          <div className="border-t border-red-500/30 pt-4 mt-4">
            <h3 className="text-red-400 font-bold mb-2">TECHNICAL ARCHITECTURE</h3>
            <div className="grid grid-cols-3 gap-4 text-sm text-red-200">
              <div>
                <div className="font-bold text-red-300 mb-1">Data Collection</div>
                <div>• Real-time monitoring across platforms</div>
                <div>• Automated screenshot capture</div>
                <div>• Content analysis and classification</div>
                <div>• Identity verification and linking</div>
              </div>
              <div>
                <div className="font-bold text-red-300 mb-1">Storage & Indexing</div>
                <div>• Permanent archival storage</div>
                <div>• Full-text search indexing</div>
                <div>• Graph database for networks</div>
                <div>• Blockchain verification logs</div>
              </div>
              <div>
                <div className="font-bold text-red-300 mb-1">Public Interface</div>
                <div>• Advanced search by name/handle</div>
                <div>• Timeline visualization</div>
                <div>• Evidence package exports</div>
                <div>• API for third-party integration</div>
              </div>
            </div>
          </div>

          <div className="border-t border-red-500/30 pt-4 mt-4">
            <h3 className="text-red-400 font-bold mb-2">PRIVACY & LEGAL FRAMEWORK</h3>
            <p className="text-red-200 text-sm">
              All documented content is <span className="font-bold">publicly posted material</span>. We do not hack,
              breach, or access private accounts. Our database archives only what individuals have chosen to share
              publicly online. This serves as a permanent public record of their own freely expressed views and actions,
              accessible to anyone who wishes to know the truth about someone's character and beliefs before engaging
              with them professionally, academically, or personally.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center border-t-2 border-cyan-500 pt-6 mt-8">
          <p className="text-cyan-400 font-bold text-lg mb-2">PROGPILOT: Counter-Propaganda Intelligence System</p>
          <p className="text-cyan-300 text-sm">Autonomous AI agents fighting fascism, one post at a time.</p>
          <div className="mt-4 text-cyan-500 text-xs">
            <p>Technology Stack: Next.js 14 • React 18 • TypeScript • Tailwind CSS • PostgreSQL • AI SDK</p>
            <p>Integrations: Facebook Graph API • Twitter API v2 • Instagram API • OpenAI GPT-4</p>
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          @page {
            size: A1 landscape;
            margin: 0;
          }
          body {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      `}</style>
    </div>
  )
}
