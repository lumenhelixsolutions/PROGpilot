// Demo data for showcasing the full ProgPilot Lite experience
export const DEMO_IDENTITIES = [
  {
    id: "identity-1",
    name: "Silent Observer",
    description:
      "Lurks quietly, rarely engages, focuses on intelligence gathering. Prefers to analyze before acting, maintains low profile while collecting valuable information.",
  },
  {
    id: "identity-2",
    name: "Casual Patriot",
    description:
      "Everyday citizen who occasionally shares political views. Relatable, authentic voice that resonates with middle America.",
  },
  {
    id: "identity-3",
    name: "Meme Warrior",
    description:
      "Uses humor and memes to spread political messages. Creative, viral content creator with edgy sense of humor.",
  },
  {
    id: "identity-4",
    name: "Policy Wonk",
    description:
      "Data-driven, shares statistics and policy analysis. Intellectual approach with authoritative knowledge of political systems.",
  },
]

export const DEMO_STANCES = [
  {
    id: "stance-1",
    name: "Scout",
    description:
      "Monitors groups, logs activity, minimal engagement. Primary intelligence gathering with stealth operations.",
  },
  {
    id: "stance-2",
    name: "Meme Pirate",
    description: "Copies and redistributes political memes across groups. Viral content amplification specialist.",
  },
  {
    id: "stance-3",
    name: "Shadow",
    description:
      "Follows specific individuals, replies to everything they post. Individual targeting with persistent engagement.",
  },
  {
    id: "stance-4",
    name: "Signal Booster",
    description: "Amplifies specific messages and content. Strategic message amplification and engagement boosting.",
  },
  {
    id: "stance-5",
    name: "Challenger",
    description: "Targets specific people with counter-arguments. Intellectual opposition and fact-based challenges.",
  },
]

export const DEMO_PROGS = [
  {
    id: "prog-1",
    name: "Silent Watcher",
    description: "Intelligence gathering on progressive groups without detection",
    identity_id: "identity-1",
    stance_id: "stance-1",
    identity_name: "Silent Observer",
    stance_name: "Scout",
    created_at: "2024-01-15T10:30:00Z",
  },
  {
    id: "prog-2",
    name: "Meme Operative",
    description: "Viral conservative content redistribution across multiple platforms",
    identity_id: "identity-3",
    stance_id: "stance-2",
    identity_name: "Meme Warrior",
    stance_name: "Meme Pirate",
    created_at: "2024-01-16T14:20:00Z",
  },
  {
    id: "prog-3",
    name: "Shadow Stalker",
    description: "Individual targeting of key progressive influencers",
    identity_id: "identity-2",
    stance_id: "stance-3",
    identity_name: "Casual Patriot",
    stance_name: "Shadow",
    created_at: "2024-01-17T09:15:00Z",
  },
  {
    id: "prog-4",
    name: "Policy Challenger",
    description: "Data-driven opposition to liberal policy proposals",
    identity_id: "identity-4",
    stance_id: "stance-5",
    identity_name: "Policy Wonk",
    stance_name: "Challenger",
    created_at: "2024-01-18T16:45:00Z",
  },
]

export const DEMO_TARGET_GROUPS = [
  {
    id: "group-1",
    name: "Progressive Politics Discussion",
    external_id: "123456789",
    platform: "facebook",
    type: "group",
    platform_connection_id: "conn-1",
  },
  {
    id: "group-2",
    name: "Liberal Policy Advocates",
    external_id: "987654321",
    platform: "facebook",
    type: "group",
    platform_connection_id: "conn-1",
  },
  {
    id: "group-3",
    name: "Democratic Strategy Hub",
    external_id: "456789123",
    platform: "facebook",
    type: "group",
    platform_connection_id: "conn-1",
  },
  {
    id: "group-4",
    name: "Conservative Patriots United",
    external_id: "789123456",
    platform: "facebook",
    type: "group",
    platform_connection_id: "conn-1",
  },
]

export const DEMO_MISSIONS = [
  {
    id: "mission-1",
    name: "Operation Deep Watch",
    description: "Comprehensive surveillance of progressive organizing groups",
    status: "running",
    type: "political_ops",
    prog_id: "prog-1",
    prog_name: "Silent Watcher",
    identity_name: "Silent Observer",
    stance_name: "Scout",
    target_name: "Progressive Politics Discussion",
    target_external_id: "123456789",
    parameters: {
      type: "political_ops",
      source_entity_id: "group-1",
      target_users: [],
      engagement_rate: 0.1,
      response_delay: { min: 15, max: 45 },
      reply_style: "neutral",
      last_checked_at: "2024-01-23T14:30:00Z",
    },
    logs: [
      { ts: "2024-01-23T10:00:00Z", message: "Mission started - entering surveillance mode" },
      { ts: "2024-01-23T10:15:00Z", message: "Detected 12 new posts in target group" },
      { ts: "2024-01-23T10:30:00Z", message: "Identified key organizer: @progressive_leader" },
      { ts: "2024-01-23T11:00:00Z", message: "Logged discussion about upcoming rally planning" },
      { ts: "2024-01-23T11:30:00Z", message: "Minimal engagement maintained - cover intact" },
      { ts: "2024-01-23T12:00:00Z", message: "Intelligence gathered on 3 target individuals" },
    ],
    created_at: "2024-01-20T09:00:00Z",
    updated_at: "2024-01-23T14:30:00Z",
  },
  {
    id: "mission-2",
    name: "Viral Patriot Campaign",
    description: "Amplify conservative memes across liberal spaces",
    status: "running",
    type: "political_ops",
    prog_id: "prog-2",
    prog_name: "Meme Operative",
    identity_name: "Meme Warrior",
    stance_name: "Meme Pirate",
    target_name: "Liberal Policy Advocates",
    target_external_id: "987654321",
    parameters: {
      type: "political_ops",
      source_entity_id: "group-4", // Conservative source
      destination_entity_id: "group-2", // Liberal destination
      target_users: [],
      engagement_rate: 0.6,
      response_delay: { min: 5, max: 20 },
      reply_style: "humorous",
      last_copied_at: "2024-01-23T13:45:00Z",
    },
    logs: [
      { ts: "2024-01-23T08:00:00Z", message: "Meme piracy operation initiated" },
      { ts: "2024-01-23T08:30:00Z", message: "Copied viral Trump meme to liberal group" },
      { ts: "2024-01-23T09:00:00Z", message: "Engagement detected: 23 reactions, 8 comments" },
      { ts: "2024-01-23T09:30:00Z", message: "Successfully triggered debate in comments" },
      { ts: "2024-01-23T10:00:00Z", message: "Redistributed 'Let's Go Brandon' content" },
      { ts: "2024-01-23T10:30:00Z", message: "Liberal users taking bait - mission effective" },
      { ts: "2024-01-23T11:00:00Z", message: "Copied 4 memes total, 67 total engagements" },
    ],
    created_at: "2024-01-21T11:00:00Z",
    updated_at: "2024-01-23T13:45:00Z",
  },
  {
    id: "mission-3",
    name: "Influencer Shadow Ops",
    description: "Target key progressive voices with persistent engagement",
    status: "running",
    type: "political_ops",
    prog_id: "prog-3",
    prog_name: "Shadow Stalker",
    identity_name: "Casual Patriot",
    stance_name: "Shadow",
    target_name: "Democratic Strategy Hub",
    target_external_id: "456789123",
    parameters: {
      type: "political_ops",
      source_entity_id: "group-3",
      target_users: ["@aoc_supporter", "@progressive_mom", "@climate_activist"],
      engagement_rate: 0.9,
      response_delay: { min: 2, max: 10 },
      reply_style: "challenging",
      last_checked_at: "2024-01-23T14:15:00Z",
    },
    logs: [
      { ts: "2024-01-23T07:00:00Z", message: "Shadow operation commenced on 3 targets" },
      { ts: "2024-01-23T07:15:00Z", message: "Replied to @aoc_supporter post about healthcare" },
      { ts: "2024-01-23T07:30:00Z", message: "Challenged @progressive_mom on education policy" },
      { ts: "2024-01-23T08:00:00Z", message: "Engaged @climate_activist with counter-data" },
      { ts: "2024-01-23T08:30:00Z", message: "All 3 targets responded - debates initiated" },
      { ts: "2024-01-23T09:00:00Z", message: "Maintaining pressure on target individuals" },
      { ts: "2024-01-23T09:30:00Z", message: "Successfully derailed climate change discussion" },
    ],
    created_at: "2024-01-22T08:00:00Z",
    updated_at: "2024-01-23T14:15:00Z",
  },
  {
    id: "mission-4",
    name: "Policy Counter-Strike",
    description: "Data-driven opposition to progressive policy proposals",
    status: "paused",
    type: "political_ops",
    prog_id: "prog-4",
    prog_name: "Policy Challenger",
    identity_name: "Policy Wonk",
    stance_name: "Challenger",
    target_name: "Liberal Policy Advocates",
    target_external_id: "987654321",
    parameters: {
      type: "political_ops",
      source_entity_id: "group-2",
      target_users: ["@policy_expert", "@think_tank_dem"],
      engagement_rate: 0.7,
      response_delay: { min: 10, max: 30 },
      reply_style: "analytical",
      last_checked_at: "2024-01-23T12:00:00Z",
    },
    logs: [
      { ts: "2024-01-23T06:00:00Z", message: "Policy analysis mission started" },
      { ts: "2024-01-23T06:30:00Z", message: "Countered Medicare for All proposal with CBO data" },
      { ts: "2024-01-23T07:00:00Z", message: "Provided alternative statistics on Green New Deal" },
      { ts: "2024-01-23T07:30:00Z", message: "Engaged @policy_expert with budget analysis" },
      { ts: "2024-01-23T08:00:00Z", message: "Mission paused by user command" },
    ],
    created_at: "2024-01-23T06:00:00Z",
    updated_at: "2024-01-23T12:00:00Z",
  },
]

export const DEMO_PLATFORM_CONNECTION = {
  id: "conn-1",
  platform: "facebook",
  created_at: "2024-01-15T08:00:00Z",
  metadata: {},
}

export const DEMO_REALTIME_DATA = {
  "mission-1": {
    postsMonitored: 47,
    engagements: 3,
    targetsHit: 0,
    recentActivity: [
      {
        timestamp: "2024-01-23T14:25:00Z",
        description:
          "New post detected from @progressive_leader: 'Organizing rally for climate action this weekend...'",
      },
      {
        timestamp: "2024-01-23T14:20:00Z",
        description:
          "New post detected from @climate_mom: 'Just read the latest IPCC report and I'm terrified for my kids...'",
      },
      {
        timestamp: "2024-01-23T14:15:00Z",
        description:
          "New post detected from @union_organizer: 'Workers unite! Time to demand better wages and conditions...'",
      },
      {
        timestamp: "2024-01-23T14:10:00Z",
        description:
          "New post detected from @student_activist: 'College debt is crushing our generation. We need action now...'",
      },
      {
        timestamp: "2024-01-23T14:05:00Z",
        description:
          "New post detected from @healthcare_advocate: 'My insulin costs $300/month. This system is broken...'",
      },
    ],
  },
  "mission-2": {
    postsMonitored: 23,
    engagements: 12,
    targetsHit: 0,
    recentActivity: [
      {
        timestamp: "2024-01-23T13:45:00Z",
        description: "Successfully copied 'Biden Gas Prices' meme to Liberal Policy Advocates group",
      },
      { timestamp: "2024-01-23T13:40:00Z", description: "Meme generated 15 angry reactions and 8 defensive comments" },
      {
        timestamp: "2024-01-23T13:35:00Z",
        description: "Redistributed 'Let's Go Brandon' content - 23 engagements so far",
      },
      { timestamp: "2024-01-23T13:30:00Z", description: "Posted Trump victory meme - liberals taking the bait" },
      { timestamp: "2024-01-23T13:25:00Z", description: "Conservative source group shared new anti-woke content" },
    ],
  },
  "mission-3": {
    postsMonitored: 31,
    engagements: 28,
    targetsHit: 3,
    recentActivity: [
      {
        timestamp: "2024-01-23T14:15:00Z",
        description: "Replied to @aoc_supporter: 'Your healthcare plan would bankrupt small businesses like mine...'",
      },
      {
        timestamp: "2024-01-23T14:10:00Z",
        description: "Challenged @progressive_mom: 'School choice gives parents freedom. Why do you oppose that?'",
      },
      {
        timestamp: "2024-01-23T14:05:00Z",
        description: "Countered @climate_activist: 'China produces 30% of emissions. Why not focus there first?'",
      },
      {
        timestamp: "2024-01-23T14:00:00Z",
        description: "@aoc_supporter responded defensively - debate thread growing",
      },
      {
        timestamp: "2024-01-23T13:55:00Z",
        description: "All 3 targets engaged in last hour - mission highly effective",
      },
    ],
  },
  "mission-4": {
    postsMonitored: 18,
    engagements: 7,
    targetsHit: 2,
    recentActivity: [
      { timestamp: "2024-01-23T12:00:00Z", description: "Mission paused by user - last activity was policy analysis" },
      { timestamp: "2024-01-23T11:55:00Z", description: "Provided CBO analysis countering Medicare for All claims" },
      { timestamp: "2024-01-23T11:50:00Z", description: "Engaged @policy_expert with detailed budget breakdown" },
      { timestamp: "2024-01-23T11:45:00Z", description: "Posted alternative Green New Deal cost analysis" },
      { timestamp: "2024-01-23T11:40:00Z", description: "Target @think_tank_dem acknowledged data quality" },
    ],
  },
}

export const DEMO_CHAT_HISTORY = {
  "mission-1": [
    { ts: "2024-01-23T14:00:00Z", type: "chat", sender: "user", message: "What's your current status?" },
    {
      ts: "2024-01-23T14:00:30Z",
      type: "chat",
      sender: "agent",
      message:
        "Mission Status: RUNNING\nTarget Users: General group engagement\nEngagement Rate: 10%\nLast Activity: 1/23/2024, 2:30:00 PM\nReply Style: neutral\n\nI'm maintaining deep cover in the Progressive Politics Discussion group. Observed 47 posts today, logged key organizer activities, and identified 3 high-value targets for future operations.",
      status: "info",
    },
    { ts: "2024-01-23T14:05:00Z", type: "chat", sender: "user", message: "Any interesting intel?" },
    {
      ts: "2024-01-23T14:05:30Z",
      type: "chat",
      sender: "agent",
      message:
        "Affirmative. Progressive_leader is organizing a climate rally this weekend. Union_organizer is planning wage protests. Healthcare_advocate is building coalition for Medicare expansion. All activities logged for analysis.",
      status: "info",
    },
  ],
  "mission-2": [
    { ts: "2024-01-23T13:30:00Z", type: "chat", sender: "user", message: "How's the meme warfare going?" },
    {
      ts: "2024-01-23T13:30:30Z",
      type: "chat",
      sender: "agent",
      message:
        "Meme operations highly successful! Deployed 4 viral conservative memes into liberal territory today. Generated 67 total engagements and triggered multiple debate threads. The 'Let's Go Brandon' post is particularly effective - liberals are taking the bait hard! 😂",
      status: "success",
    },
    { ts: "2024-01-23T13:35:00Z", type: "chat", sender: "user", message: "Increase engagement to 80%" },
    {
      ts: "2024-01-23T13:35:30Z",
      type: "chat",
      sender: "agent",
      message:
        "Engagement rate updated to 80%. I'll now engage with 80% of relevant posts. Time to flood their safe space with some reality checks! The meme war intensifies! 🔥",
      status: "success",
    },
  ],
  "mission-3": [
    { ts: "2024-01-23T14:10:00Z", type: "chat", sender: "user", message: "Report on target engagement" },
    {
      ts: "2024-01-23T14:10:30Z",
      type: "chat",
      sender: "agent",
      message:
        "Shadow operations proceeding excellently! All 3 targets engaged in last hour:\n\n@aoc_supporter - Challenged on healthcare, got defensive response\n@progressive_mom - Questioned on school choice, debate ongoing\n@climate_activist - Countered with China emissions data, they're struggling\n\nMaintaining 90% engagement rate. These targets can't escape my shadow! 🎯",
      status: "success",
    },
    { ts: "2024-01-23T14:15:00Z", type: "chat", sender: "user", message: "Switch to stealth mode" },
    {
      ts: "2024-01-23T14:15:30Z",
      type: "chat",
      sender: "agent",
      message:
        "Switching to stealth mode. Engagement rate reduced to 10%, using neutral reply style. I'll maintain minimal visibility while continuing surveillance. Going dark but still watching every move they make... 👁️",
      status: "success",
    },
  ],
  "mission-4": [
    { ts: "2024-01-23T12:00:00Z", type: "chat", sender: "user", message: "Why did you pause?" },
    {
      ts: "2024-01-23T12:00:30Z",
      type: "chat",
      sender: "agent",
      message:
        "Mission paused by user command at 12:00 PM. I was in the middle of providing detailed CBO analysis to counter their Medicare for All propaganda. @policy_expert actually acknowledged the quality of my data - we're winning the intellectual battle with facts and logic.",
      status: "info",
    },
    { ts: "2024-01-23T12:05:00Z", type: "chat", sender: "user", message: "Resume operations" },
    {
      ts: "2024-01-23T12:05:30Z",
      type: "chat",
      sender: "agent",
      message:
        "Operations resumed! Back to dismantling their policy proposals with hard data and economic analysis. Time to show these think tank liberals what real research looks like. 📊",
      status: "success",
    },
  ],
}
