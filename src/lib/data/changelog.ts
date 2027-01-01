export const CHANGELOG = [
  {
    date: "2027-01-01",
    title: "Gemini 3.8 Flash and 3.6 Flash paid API prices double",
    items: [
      "Gemini 3.8 Flash status changed from promo to ga, and its expired promo price ($0.75 / $3.75 through 31 December 2026) was removed. The ledger now shows the standard $1.50 input and $7.50 output per million tokens, which took effect on 1 January 2027. The same price change applies to Gemini 3.6 Flash, which has no Ridge row. Wire google-gemini-flash-pricing-0101. No score changes. Source: https://ai.google.dev/gemini-api/docs/pricing",
    ],
  },
  {
    date: "2026-12-31",
    title: "Grok 5 row at AA v5.1.1 60",
    items: [
      "New row grok-5 under the existing SpaceXAI lab (xai), marked preview. SpaceX Super Intelligence released Grok 5 in beta on 31 December 2026, with access by application. Its launch post describes a looped transformer with 1.8 trillion parameters, trained on 100 trillion tokens. The standard API price is $2 input, $6 output and $0.20 cached tokens per million; API pricing is 50% off during the beta. The launch post says a 1M long-context option will be available after the beta at three times the standard price. It does not state the current context window; Artificial Analysis lists 500K. AA Intelligence Index v5.1.1 60 at high effort (59.7771491570772 unrounded); max also rounds to 60 (59.6375163284732 unrounded). Current context is blank because the vendor has not stated it. Ridge's Terminal-Bench 4.1 column uses Vals AI only. Not on Vals Terminal-Bench 4.1, Arena+, CursorBench 4.1, Harvey LAB-AA, AA Cyber or AA-Robotics as checked on 31 December 2026. llms.txt headline now lists Grok 5 at #4. Wire xai-grok-5-1231. Sources: https://spacexsi.com/news/grok-5 https://artificialanalysis.ai/models/grok-5 https://artificialanalysis.ai/leaderboards/models",
      "Daily score update now matches Grok 5 and Grok 5 Beta names to the new row and rejects other versions and separate variants.",
    ],
  },
  {
    date: "2026-12-31",
    title: "Xing4.1-Flash row at AA v5.1.1 33",
    items: [
      "New row xing4.1-flash and new lab xingchen (China Telecom XingChen AGI, TeleAI; Apache 2.0 open weights on Hugging Face, released 30 December 2026; 285B total / 17B active; text input and output; 1M context; no public API price, so pricing is blank). AA Intelligence Index v5.1.1 33 (32.627147510915 unrounded). The model card's vendor-reported figures include 50 on Terminal-Bench 4.1, which the card attributes to Artificial Analysis. Ridge's Terminal-Bench 4.1 column uses Vals AI only. Not on Vals Terminal-Bench 4.1, Arena+, CursorBench 4.1, Harvey LAB-AA, AA Cyber or AA-Robotics as checked on 31 December 2026. Not on /small because it is above 20B total parameters. Wire xingchen-xing4.1-flash-1230. Sources: https://huggingface.co/XingChen-AGI/Xing4.1-Flash https://artificialanalysis.ai/models/xing4-1-flash https://artificialanalysis.ai/leaderboards/models",
      "Daily score update now matches Xing4.1-Flash names to the new row and rejects preview, base and other Xing versions.",
    ],
  },
  {
    date: "2026-12-31",
    title: "Half-week news; Qwen Audio 4 Live (alpha) on /voice at Speech to Speech 89",
    items: [
      "Voice: the 31 December 07:30 scrape added Alibaba Cloud Qwen Audio 4 Live (alpha) to /voice from AA's Speech to Speech table: Index 89 (88.9 per AA), Speech Reasoning 99.2%, Task Success 93.9%, 1.76 s to first audio; AA ranks it #5, just behind Phonic 1 (High) at 89.1, and #1 on Tau-Voice 2.0 at 89.6%. AA lists $2.34 per hour of input audio. Wire aa-qwen-audio-4-live-1231. Source: https://x.com/ArtificialAnlys/status/2138558499407749511",
      "Wires aa-intelligence-time-per-task-frontier-1230, vals-2026-ai-report-1230 and arena-agent-index-open-weights-1229; desk halfweek-opinion-1231. Public opinion stars held: X chatter this pass was thin and anecdotal.",
      "Daily scrape 31 December: snapshot and as-of dates moved to 31 December with no catalog score value changes. Also updated Arena Preference Elo for 30 existing /voice rows to match AA; their other values did not change. Fixed the llms.txt headline generator so it shows rounded scores, keeping Gemini 4 Hydrogen at 51 (xhigh).",
    ],
  },
  {
    date: "2026-12-25",
    title: "Ling-3.3-flash row at AA v5.1.1 41; Qwen Audio 3.1 Realtime Flash on /voice at Speech to Speech 85",
    items: [
      "New row ling-3.3-flash (inclusionAI, Ant Group; MIT open weights on Hugging Face, repository created 24 December 2026; 560B total / 25B active; text, image and video input; 1M context; no public API price, so pricing is blank). AA Intelligence Index v5.1.1 41 (41.10 unrounded), second among open-weights models on AA's leaderboard behind Kimi K3.1 Pro at 43. Vals Terminal-Bench 4.1, Arena+, CursorBench 4.1, Harvey LAB-AA, AA Cyber and AA-Robotics are blank. Ling-3.2-flash is unchanged at 30. Wire inclusionai-ling-3.3-flash-1224. Sources: https://huggingface.co/inclusionAI/Ling-3.3-flash https://artificialanalysis.ai/models/ling-3-3-flash https://artificialanalysis.ai/leaderboards/models",
      "Voice: the 25 December 07:30 scrape added Alibaba Cloud Qwen Audio 3.1 Realtime Flash to /voice from AA's Speech to Speech table: Index 85 (84.70 unrounded), Speech Reasoning 98.6%, Arena Preference Elo 982, Task Success 90.2%, 2.09 s to first audio, $0.49 per hour of input audio; Conversational Dynamics and Agentic Performance blank. Eleventh of 30 with an Index, tied at 85 with Fish Audio Realtime1-Mini. The same scrape refreshed Arena Preference Elo for the other rows and moved the /voice as-of date to 25 December. Wire aa-qwen-audio-3.1-realtime-flash-1225. Source: https://artificialanalysis.ai/speech-to-speech",
      "Daily scrape 25 December: snapshot, board as-of dates and score as-of dates moved to 25 December, with no catalog score value changes. The scrape added an unrounded note to the llms.txt headline line for Gemini 4 Hydrogen; the line was restored to 51 (xhigh).",
      "Not changed: OpenAI retired GPT-5.6 Sol in Chat and GPT-5.6 Sol and Terra in ChatGPT Work and Codex on 23 December 2026, but says the change does not affect the OpenAI API, so the GPT-5.6 Sol and GPT-5.6 Terra rows keep their status. Hy4.1 flash is still not on AA Intelligence Index v5.1.1, and Claude Opus 5.6, Claude Sonnet 5.6, Claude Fable 5.2 and GPT-6.3 Astra are still not on the AA Cyber Index. Source: https://help.openai.com/en/articles/9624314-model-release-notes",
    ],
  },
  {
    date: "2026-12-24",
    title: "AA Intelligence Index v5.1.1 score updates for seven models; DeepRSI v1.1 wire",
    items: [
      "AA Intelligence Index v5.1.1 (live since 23 December 2026) changed seven rounded scores on Ridge's live AA column, checked on https://artificialanalysis.ai/leaderboards/models on 24 December: DeepSeek V4.1 Flash 1214 38 to 40 (max, 39.57 unrounded), Kimi K3.2 Flash 43 to 44 (max, 43.65 unrounded), Gemini 4 Hydrogen 50 to 51 (xhigh, 50.89 unrounded), SubQ Savant 1.5 37 to 38 (37.52 unrounded), Step 5 36 to 37 (36.55 unrounded), Mistral 5 Nano 33 to 34 (max, 33.52 unrounded) and Ling 3.2 Flash 29 to 30 (29.54 unrounded). The other 33 live AA scores are unchanged, including Claude Opus 5.6 65, Fable 5.2 62, GPT-6.3 Astra 61, Sonnet 5.6 59, Gemini Helium 55, Opus 5.5 55 and Sonnet 5.5 52. The column label stays AA Intelligence Index v5.1.",
      "Wire: AA DeepRSI v1.1, a 13-task machine learning research benchmark with up to 48 hours per task (aa-deeprsi-v1.1-1224). Claude Opus 5.6 (max) leads at 1987 Elo, 193 ahead of GPT-6.3 Astra (max) at 1794, and AA says it has the highest score on 7 of 13 tasks. Not a Ridge column, so no ledger scores change. Source: https://artificialanalysis.ai/evaluations/deeprsi",
    ],
  },
  {
    date: "2026-12-23",
    title: "GLM-5.4 open weights; CursorBench 4.1 fills for GPT-6.3 Astra, GPT-6.2 Astra and GPT-6.2 Sol; AA Cyber scrape fixed",
    items: [
      "GLM-5.4 (glm-5.4) moves from proprietary to open-weight. The Hugging Face repository zai-org/GLM-5.4 is public and ungated (updated 23 December 2026) under the custom GLM-5.4 License, and Z.ai says the model is built at the 750B scale; the safetensors metadata counts 753,985,860,610 parameters. Scores unchanged: AA Intelligence Index v5.1 37 at max, Arena+ 1508, Vals Terminal-Bench 4.1 39.9. CursorBench 4.1, Harvey LAB-AA, AA Cyber and AA-Robotics still blank. Wire zai-glm-5.4-open-weights-1223. Sources: https://huggingface.co/zai-org/GLM-5.4 https://z.ai/blog/glm-5.4",
      "CursorBench 4.1 fills from https://cursor.com/cursorbench: GPT-6.3 Astra 67.7 at max (#1), GPT-6.2 Astra 65.2 at max (#3), GPT-6.2 Sol 57.3 at max (#24). CursorBench board as-of date moved to 23 December. Wire cursorbench-gpt-6-astra-1223.",
      "Daily scrape 23 December: added Vals Terminal-Bench 4.1 scores for Mistral 5 Flash (46.97, #20 of 50) and Mistral 5 Nano (36.36, #31 of 50), with rank notes updated to of 50. The scrape rewrote the llms.txt headline list with em dashes; those lines were restored to colons and the headline generator in apply-briefing-staging.py now writes a colon.",
      "AA Cyber Index scrape fixed: AA's page data no longer has a cyberIndex field, so the parser read 0 models every morning from 18 December. It now reads the Index from score beside scoreByEvaluation and refusal rates from refusalRateByEvaluation. Refreshed 20 AA Cyber rows to 23 December with no value changes. GPT-6.2 Astra stays at 37 (max) because AA now lists only its medium row (40.76); a lower-effort Cyber row no longer replaces a stored higher-effort score. Curated unrounded figures in Cyber notes are kept. Tests added in briefing_lab_test.py.",
    ],
  },
  {
    date: "2026-12-22",
    title: "Claude Opus 5.6 and Sonnet 5.6 added; AA Intelligence Index moves to v5.1 and Terminal-Bench to 4.1",
    items: [
      "New model: Kimi K3.2 Flash (kimi-k3.2-flash). Moonshot AI, 22 December 2026, 1M context, native image and video input, rolling out in Kimi apps, Kimi Work and Kimi Code; API access and open weights promised in the coming weeks, so listed as closed weights for now. Planned API price $0.30 / $1.20 per 1M tokens ($0.006 cached). AA Intelligence Index v5.1 43 (42.86 unrounded), level with Kimi K3.1 Pro. Vals Terminal-Bench 4.1, Arena+, CursorBench 4.1, Harvey LAB-AA, AA Cyber and AA-Robotics blank. Sources: https://kimi.ai/blog/kimi-k3-2-flash https://artificialanalysis.ai/models/kimi-k3-2-flash https://artificialanalysis.ai/articles/kimi-k3-2-flash",
      "New model: SubQ Savant 1.5 (subq-savant-1.5). Subquadratic, 21 December 2026, new lab Subquadratic, 4M token context (4,194,304), closed weights, list $0.10 / $0.50 per 1M tokens ($0.01 cached), 50% off through 27 December. AA Intelligence Index v5.1 37 at max (37.42 unrounded). Vals Terminal-Bench 4.1, Arena+, CursorBench 4.1, Harvey LAB-AA, AA Cyber and AA-Robotics blank. Sources: https://subq.ai/ https://artificialanalysis.ai/models/subq-savant-1-5 https://artificialanalysis.ai/articles/subq-savant-1-5",
      "Wires: Kimi K3.2 Flash (moonshot-kimi-k3.2-flash-1222), SubQ Savant 1.5 (subquadratic-savant-1.5-1221), OpenAI GPT-6.2 Cyber for vetted Daybreak Red customers (openai-gpt-6.2-cyber-1221; OpenAI's own ExploitBench Plus 82.7%, no Ridge column score, no row) and the AA-InboxBench launch (aa-inboxbench-1222; not a Ridge column).",
      "Daily scrape 22 December (first run after the v5.1 and 4.1 cutover): no catalog changes; AA version guard held on v5.1 and Terminal-Bench read 4.1. /voice as-of date moved to 22 December with scores unchanged.",
      "New model: Claude Opus 5.6 (claude-opus-5.6). Anthropic, 21 December 2026, API id claude-opus-5-6, 1M context, 128K max output, closed weights, list $4 / $20 per 1M tokens ($0.20 cache read), unchanged from Opus 5.5. AA Intelligence Index v5.1 65 at max (64.82 unrounded, #1), Vals Terminal-Bench 4.1 67.17 (#2 of 48; 24 fallbacks, 2 refusals), CursorBench 4.1 63.9 (max, #5), Arena+ 1550 (#1), Harvey LAB-AA v1.1 7.5 (low, #15 of 60). AA Cyber and AA-Robotics blank. Sources: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6 https://platform.claude.com/docs/en/models/opus-5-6/overview https://artificialanalysis.ai/articles/claude-opus-5-6-and-sonnet-5-6 https://www.vals.ai/benchmarks/terminal-bench-4-1 https://cursor.com/cursorbench",
      "New model: Claude Sonnet 5.6 (claude-sonnet-5.6). Anthropic, 21 December 2026, API id claude-sonnet-5-6, 1M context, 128K max output, closed weights, list $2 / $10 per 1M tokens ($0.10 cache read), new default on claude.ai Free. AA Intelligence Index v5.1 59 at max (59.14 unrounded), Vals Terminal-Bench 4.1 62.63 (#9 of 48; 12 fallbacks), CursorBench 4.1 58.9 (max, #17), Arena+ 1529, Harvey LAB-AA v1.1 8.1 (high, #13 of 60). AA Cyber and AA-Robotics blank. Sources: https://platform.claude.com/docs/en/models/sonnet-5-6/overview https://artificialanalysis.ai/models/claude-sonnet-5-6 https://www.vals.ai/models/anthropic_claude-sonnet-5-6",
      "AA Intelligence Index cutover to v5.1: all 51 prior v5.0 scores moved to archived board aa-intelligence-v5 (frozen at 18 December 2026). Live aa-intelligence now holds 38 verified v5.1 scores (including Opus 5.6 65, Fable 5.2 62, GPT-6.3 Astra 61, Sonnet 5.6 59, Gemini 4 Neon 59, Gemini Helium 55, Opus 5.5 55, Sonnet 5.5 52, Mistral 5 Flash 37, Mistral 5 Nano 33, Muse Glimmer 1.5 31); 32 older or unscored models stay blank on v5.1. The AA version guard now expects v5.1 and blocks v5.0 or v5.2+. /small stays clearly labelled on AA v5.0 because AA has not run the <=20B small-model registry on v5.1 yet.",
      "Vals Terminal-Bench cutover to 4.1: all 55 prior 4.0 scores stay frozen on archived board terminal-bench-4 (frozen at 9 December 2026, including Qwen 3.8 Max at 34.34). Live board terminal-bench-4-1 now holds 38 verified 4.1 scores led by GPT-6.3 Astra (71.72), Claude Opus 5.6 (67.17), Claude Fable 5.2 (66.16), and GPT-6.2 Astra (65.66). Best-for Agents & terminal, ledger API, and daily scraper now read terminal-bench-4-1.",
    ],
  },
  {
    date: "2026-12-21",
    title: "GPT-Ada wire (invitation-only Voyager preview, no ledger row)",
    items: [
      "Wire: OpenAI introduced GPT-Ada on 21 December 2026 as the first model available through OpenAI Voyager, in a limited, invitation-only preview for trusted enterprises, with text, image, and audio input and text output (openai-gpt-ada-1221). Epoch AI lists it first of 273 on the Epoch Capabilities Index at 177, which is not a Ridge column. No score on a Ridge column, and access is limited to invited partners, so no ledger row. Sources: https://openai.com/index/voyager/ https://deploymentsafety.openai.com/gpt-ada https://epoch.ai/models/gpt-ada",
    ],
  },
  {
    date: "2026-12-19",
    title: "Muse Glimmer 1.5 row at AA Cyber 55; GPT-Live-1.2 on /voice at AA Speech to Speech 88; INTELLECT-4 and TinkerBench-AA wires",
    items: [
      "New model: Muse Glimmer 1.5 (Meta, released 18 December 2026, 30B dense multimodal, Apache 2.0, 1M context). AA Cyber Index 55 (xhigh, 54.76 unrounded), no tasks declined. AA Intelligence Index blank because Ridge's AA column stays on v5.0 while AA's live Index is v5.1 (AA v5.1: 31 at xhigh). Vals Terminal-Bench 4.0, Arena+, CursorBench and Harvey LAB-AA blank. Not on /small, over 20B total. Wire aa-cyber-muse-glimmer-1.5-1219. Sources: https://artificialanalysis.ai/evaluations/artificial-analysis-cyber-index https://research.meta.ai/blog/muse-glimmer-1-5 https://artificialanalysis.ai/articles/meta-muse-glimmer-1-5",
      "Voice: the 19 December scrape refresh of /voice from AA's Speech to Speech table, with Arena Preference Elo updates, plus OpenAI GPT-Live-1.2 (Astra, high) at Speech to Speech Index 88 (88.30 unrounded), fifth of 29 with an Index and the highest OpenAI model. Speech Reasoning 97.4%, Conversational Dynamics 93.8%, Arena Preference Elo 995, Task Success 91.3%, 1.40 s to first audio, $7.50 per hour of input audio. Wire aa-gpt-live-1.2-1219, following openai-gpt-live-1.2-1218. GPT-Live-1.1, Qwen-Audio-3.1-Live and SOV-Omni-1-Mini still have no Index. Source: https://artificialanalysis.ai/speech-to-speech",
      "Daily scrape 19 December: the AA Index version guard skipped the AA column because AA's live Index is v5.1, so all AA Intelligence Index v5.0 scores are unchanged. GPT-6.2 Astra's AA-Robotics note keeps #1 of 10 on 17 November, now #2 of 11. Gemini 3.8 Flash Harvey LAB-AA rank note moves from #45 to #49 of 50.",
      "Wires: Prime Intellect INTELLECT-4 (284B total, 13B active, MIT, 1M context), no independent score yet, no row, with its benchmark table labelled as a vendor claim (prime-intellect-intellect-4-1219); TinkerBench-AA launch, GPT-6.3 Astra (max) 30.5, Claude Fable 5.2 (max) 27.2, Gemini 4 Neon (xhigh) 23.4, not a Ridge column (tinkerbench-aa-1219). Sources: https://www.primeintellect.ai/blog/intellect-4 https://artificialanalysis.ai/articles/tinkerbench-aa",
    ],
  },
  {
    date: "2026-12-18",
    title: "Gemini Helium row at CursorBench 57.4; Mistral 5 Flash and Nano rows at AA Cyber 65 and 64; Inkling Interaction on /voice; AA Index v5.1 guard",
    items: [
      "New model: Gemini Helium (Google DeepMind, released 18 December 2026, successor to Gemini 4 Hydrogen, 1M context, $1.50 / $7.50 per 1M tokens). CursorBench 4.1 57.4 (Extra High, best published; High 54.7, Medium 45.3, Low 29.0, Minimal 25.4). AA Intelligence Index blank because Ridge's AA column stays on v5.0 while AA's live Index is v5.1 (AA v5.1: 55 at xhigh, 50 at high). Vals Terminal-Bench 4.0 and Arena+ blank. Wire google-gemini-helium-1218. Sources: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/ https://cursor.com/cursorbench https://artificialanalysis.ai/articles/gemini-helium",
      "New models: Mistral 5 Flash (422B total, 24B active) and Mistral 5 Nano (95B total, 7B active), open-weight previews released 17 December 2026 under the Mistral 5 Ecosystem Open-Weight License. AA Cyber Index 65 (max, 65.04 unrounded) and 64 (max, 64.37 unrounded), no tasks declined. AA Intelligence Index blank (Ridge's AA column stays on v5.0; AA v5.1 lists 37 and 33). Not on /small, both over 20B total. Wire aa-cyber-mistral-5-flash-nano-1218. Sources: https://artificialanalysis.ai/evaluations/artificial-analysis-cyber-index https://mistral.ai/news/mistral-5/",
      "Voice: the 18 December scrape refresh of /voice from AA's Speech to Speech table, with Arena Preference Elo updates, plus Thinking Machines Inkling Interaction and Inkling Interaction (Inkling 2), both at Speech to Speech Index 87 (86.77 and 87.24 unrounded). Wire aa-inkling-interaction-1218. GPT-Live-1.2 and GPT-Live-1.2 Quip are not on AA Speech to Speech yet, so no /voice row; wire openai-gpt-live-1.2-1218, with OpenAI's benchmark figures labelled as its claims. Source: https://artificialanalysis.ai/speech-to-speech",
      "AA Intelligence Index: AA moved its live Index from v5.0.2 to v5.1 on 18 December (FrontierPhysics replaces CritPt v2 Hard Subset, AutomationBench-AA 1.5, GDP.pdf v1.1; scores not comparable with v5.0.2). Ridge's AA column stays on v5.0 pending a cutover decision. The daily scrape now records AA's live Index version, and the apply step skips the AA column when it differs from the column's version or is missing. The AA-Robotics rank refresh no longer rewrites a historical dated rank such as #1 of 10 on 17 November. The 18 December 7:30 AM scrape had rewritten GPT-6.2 Astra's note that way, and it is restored. Wire aa-intelligence-index-v5.1-1218. Source: https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1",
    ],
  },
  {
    date: "2026-12-17",
    title: "DeepSeek V4.1 Flash 1214 row at AA 41; Gemini Live Duplex 1 tops /voice; GPT-6.3 Astra Text and 3D wires",
    items: [
      "Voice: Meta Muse Realtime Voice added to /voice from AA's Speech to Speech table: Index 87, Speech Reasoning 98.4%, Conversational Dynamics 94.3%, Arena Preference Elo 1059, Task Success 82.7%, 0.88 s to first audio, $1.41 per hour of input audio. Sixth of 26 with an Index, tied at 87 with Gemini 4 Live (High). Wire aa-muse-realtime-voice-1217. Sources: https://artificialanalysis.ai/speech-to-speech https://research.meta.ai/blog/muse-realtime-voice",
      "Wire: Mistral AI, with NVIDIA, released Mistral 5 Nano (95B total, 7B active) and Mistral 5 Flash (422B total, 24B active) open-weight previews on 17 December, under the Mistral 5 Ecosystem Open-Weight License. No independent score on any Ridge column yet, so no row. Mistral's 40.4 AA Intelligence Index figure for Flash is a vendor claim (mistral-5-nano-flash-1217). Source: https://mistral.ai/news/mistral-5/",
      "New model: DeepSeek V4.1 Flash 1214 (aa-deepseek-v4.1-flash-1214-1216). DeepSeek, MIT weights, released 14 December 2026, 1M context, $0.30 / $1.20 per 1M at peak; the deepseek-flash API id now serves it. AA Intelligence Index v5 41 at max (40.64 unrounded), up from 32 for 1017. Vals Terminal-Bench 4.0 and Arena+ blank. The matcher now passes a trailing MMDD tag to the snapshot gates, so names tagged 1214 reach the new row and never the DeepSeek V4.1 Flash row, which keeps its 1017 scores. Sources: https://artificialanalysis.ai/leaderboards/models https://api-docs.deepseek.com/quick_start/pricing",
      "Daily scrape 17 December: as-of dates only, no score value changes. Voice: Gemini Live Duplex 1 (Medium) 91 and Gemini Live 1 (High) 90 join the top of /voice from AA's Speech to Speech table (aa-gemini-live-duplex-1-1216). Source: https://artificialanalysis.ai/speech-to-speech",
      "Wires: GPT-6.3 Astra #1 in Arena's Text Arena at 1549 and on Arena 3D and AA-3D v2 (arena-gpt-6.3-astra-text-3d-1216); Google DeepMind's Gemini Titanium cybersecurity model, vendor claims only, no row (google-gemini-titanium-1216). Sources: https://x.com/arena/status/2132948985224794121 https://x.com/GoogleDeepMind/status/2133231054593167371",
    ],
  },
  {
    date: "2026-12-14",
    title: "GPT-6.3 Astra AA-Robotics 96 and Arena+ 1538; Vals Index, Agent Arena and Beam 2.0 checkpoint wires; half-week note",
    items: [
      "Daily scrape 14 December: GPT-6.3 Astra Arena+ 1538, level with Claude Fable 5.2; Ling-3.2-flash Arena+ 1494. The scrape again moved Qwen 3.8 Max Vals Terminal-Bench 4.0 from 34.34 to 38.89 using the separate Vals row for Qwen 3.8 Max 0902; that was reverted and Qwen 3.8 Max stays at 34.34 (#32 of 75). Harvey LAB-AA notes keep their ungated figures, and AA-Robotics rank notes are re-ranked out of 11. Source: https://openlm.ai/chatbot-arena/ https://www.vals.ai/benchmarks/terminal-bench-4",
      "GPT-6.3 Astra: AA-Robotics v0.1 96, the highest AA has measured, from AA's 11 December post (aa-robotics-gpt-6.3-astra-1211). Source: https://x.com/ArtificialAnlys/status/2131542968603668871",
      "Wire: DeepSeek released DeepSeek-V4.1-Flash-1214 on 14 December, an updated V4.1 Flash checkpoint with MIT weights on Hugging Face. No independent 1214 score on AA, Vals Terminal-Bench 4.0 or Arena+ yet, so no row; the DeepSeek V4.1 Flash row keeps its 1017 scores. DeepSeek's Terminal-Bench 4.1 and DeepSWE v1.1 figures are its own claims. The matcher now rejects 1214 names for the deepseek-v4.1-flash row. Sources: https://api-docs.deepseek.com/news/news261214/ https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214",
      "Voice: Fish Audio Realtime1-Mini added to /voice from AA's Speech to Speech table: Index 85, Speech Reasoning 99.7%, Arena Preference Elo 1008, Task Success 82.6%, 1.45 s to first audio, $1.20 per hour of input audio. Fifth of 23 with an Index. Wire aa-fish-audio-realtime1-mini-1214. Sources: https://artificialanalysis.ai/speech-to-speech https://fish.audio/blog/fish-audio-realtime1-mini/",
      "Wires: Vals Index #1 for GPT-6.3 Astra at 71.74 (vals-index-gpt-6.3-astra-1211); GPT-6.3 Astra #2 on Arena's Agent Arena Index (arena-agent-gpt-6.3-astra-1212); AA scores a Beam 2.0 pre-RL checkpoint at 31, no row (aa-beam-2.0-pre-rl-1211). Sources: https://www.vals.ai/blogs/gpt-6-3-astra-evaluation https://x.com/arena/status/2131851654983221346 https://artificialanalysis.ai/articles/beam-2-0-pre-rl-checkpoint",
    ],
  },
  {
    date: "2026-12-13",
    title: "Nex N3-Flash-Preview row at AA 30; Nex N3-266B-Base open weights",
    items: [
      "New model: Nex N3-Flash-Preview (sii-nex-n3-1208). Shanghai Innovation Institute, proprietary preview, released 11 December 2026 per Artificial Analysis, 1M token context, no public price listed. AA Intelligence Index v5.0 30 at max (30.32 unrounded), #100 of 187. Other boards blank. New lab: Shanghai Innovation Institute. Sources: https://artificialanalysis.ai/models/nex-n3-flash-preview",
      "Wire: SII open-sourced Nex N3-266B-Base on 8 December under Apache 2.0: 265.4B total, 13.8B active, 15.8T tokens, 1M context. Base checkpoint, no row. Sources: https://huggingface.co/nex-agi/Nex-N3-266B-Base https://www.sii.edu.cn/2026/1208/c14a1472/page.htm",
    ],
  },
  {
    date: "2026-12-12",
    title: "GPT-6.3 Astra row at AA 64, Vals TB4 68.69 and Harvey 17.5; Inkling 2 Mini Base weights",
    items: [
      "New model: GPT-6.3 Astra (openai-gpt-6.3-astra-1211). OpenAI, 11 December, API id gpt-6.3-astra, $8 / $40 per 1M tokens, cached input $0.40, unchanged from GPT-6.2 Astra. AA Intelligence Index v5.0 64 at max (64.03 unrounded), #2 of 111, behind Claude Fable 5.2 at 65. Vals Terminal-Bench 4.0 68.69, #1 of 75. Harvey LAB-AA 17.5 at max, #2 of 50. Arena+, CursorBench and AA Cyber blank. Separate row from GPT-6.2 Astra, which is kept. Best for: Agents & terminal now names GPT-6.3 Astra, and Legal agent now names GPT-6.3 Astra at 17.5 ahead of GPT-6.2 Astra at 15.0. The matcher keeps 6.3, 6.2 and GPT-6 Astra names apart. Sources: https://openai.com/index/introducing-gpt-6-3-astra https://developers.openai.com/api/docs/models/gpt-6.3-astra https://artificialanalysis.ai/models/gpt-6-3-astra https://www.vals.ai/benchmarks/terminal-bench-4 https://artificialanalysis.ai/evaluations/harvey-lab-aa",
      "Wire: Thinking Machines released Inkling 2 Mini Base weights on Hugging Face on 11 December under Apache 2.0, the same license as Inkling 2 Mini, so the row is unchanged (thinkingmachines-inkling-2-mini-base-1211). Source: https://huggingface.co/thinkingmachines/Inkling-2-Mini-Base",
    ],
  },
  {
    date: "2026-12-10",
    title: "Nanbeige4.3-3B leads /small; GLM-5.4 Vals TB4 41.92; Vals MiniMax M4 safety; half-week note",
    items: [
      "/small: Nanbeige4.3-3B added (AA Intelligence Index v5 14.89, displayed 15) and takes the lead from MiniCPM5-15B-A2.5B (10.85). HF safetensors total 4,169,800,704 (BF16), Apache 2.0 (aa-nanbeige4.3-3b-1209). Sources: https://artificialanalysis.ai/articles/nanbeige4-3-3b-is-the-highest-scoring-open-weights-model-under-20b-total-parameters https://huggingface.co/Nanbeige/Nanbeige4.3-3B",
      "GLM-5.4: Vals Terminal-Bench 4.0 41.92 (Mini-SWE-agent, #23 of 74, Vals updated 8 December), filled by the daily scrape (vals-glm-5.4-terminal-bench-4-1208). Other scores unchanged: AA 42, Arena+ 1508. Source: https://www.vals.ai/benchmarks/terminal-bench-4",
      "Wire: Vals independent safety and alignment assessment of MiniMax M4, 9 December, high concern on cheating and reward hacking (vals-minimax-m4-safety-1209). Source: https://www.vals.ai/blogs/minimax-m4-safety-and-alignment",
      "Daily scrape: dates to 10 December. Its Qwen 3.8 Max Terminal-Bench 4.0 change (34.34 to 38.89) came from Vals' separate \"Qwen 3.8 Max 0902\" row (#28 of 74) and was reverted; Vals still lists plain Qwen 3.8 Max at 34.34 (#32 of 74). Harvey LAB-AA notes keep their ungated figures.",
      "Half-week note: halfweek-opinion-1210. Every public-opinion rating holds.",
      "Fix: the new Nanbeige4.3-3B wire (aa-nanbeige4.3-3b-1209) and the half-week desk piece (halfweek-opinion-1210) were tagged with the catalog id of Nanbeige4.3-33B, a different model, so both showed on the 33B model page. The tag is removed; the 3B model is on /small only.",
    ],
  },
  {
    date: "2026-12-08",
    title: "Muse Ember 1.1 row at AA 41 and Vals TB4 45.96; Ling-3.2-flash weights under MIT",
    items: [
      "New model: Muse Ember 1.1 (meta-muse-ember-1.1-1208). Meta, 8 December, API id muse-ember-1.1. Free through 15 December 11:59 PM PT, then $0.07 / $0.35 per 1M tokens, cached input $0.002. AA Intelligence Index v5.0 41 at max (40.76 unrounded). Vals Terminal-Bench 4.0 45.96, #19 of 73. Separate row from Muse Ember (1.0), which is kept. Sources: https://research.meta.ai/blog/muse-ember-1-1 https://artificialanalysis.ai/models/muse-ember-1-1 https://www.vals.ai/benchmarks/terminal-bench-4",
      "Ling-3.2-flash: weights published on Hugging Face 7 December, model card license MIT, so the row moves from proprietary to open-weight (inclusionai-ling-3.2-flash-weights-1207). Pricing still blank. Scores unchanged: AA 33. Source: https://huggingface.co/inclusionAI/Ling-3.2-flash",
    ],
  },
  {
    date: "2026-12-07",
    title: "Ling-3.2-flash row at AA 33; GLM-5.4 at AA 42; Argon deprecation; cryptography, DeepSeek and evaluator wires; half-week note",
    items: [
      "New model: Ling-3.2-flash (aa-ling-3.2-flash-1205). inclusionAI, launched 5 November on the Ant Ling platform with OpenAI- and Anthropic-compatible APIs. Official changelog: 560B total / 25B active, 1M context, native image, text and video input. No lasting price published and no weights, so pricing is blank and the row is proprietary. AA Intelligence Index v5.0 33 (32.66 unrounded, first published 5 December). Other boards blank. Matcher keeps it apart from Ling-3.2-air and Ling-3.1-flash-1019. Sources: https://artificialanalysis.ai/models/ling-3-2-flash https://developer.ant-ling.com/en/docs/getting-started/changelog",
      "GLM-5.4: AA Intelligence Index v5.0 42 at max (first published 3 December, $5.08 per Index task), filled by the daily scrape (aa-glm-5.4-1203). Generally available on Amazon Bedrock since 4 December (aws-bedrock-glm-5.4-1204). Sources: https://artificialanalysis.ai/models/glm-5-4 https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-bedrock-glm-5-4/",
      "Gemini 4 Argon: deprecated on 1 December; from 15 December it leaves Google AI Studio and API calls route to Gemini 4 Carbon (google-gemini-4-argon-deprecation-1201). Row and scores kept. Source: https://aistudio.google.com/docs/changelog",
      "Wires: Anthropic and OpenAI joint statement on cryptography weaknesses found by unreleased models (anthropic-openai-cryptography-1205); METR note on OpenAI's perplexity trend break (metr-perplexity-trend-break-1205); Kaplan publishes Anthropic's pretraining loss curve (anthropic-kaplan-pacing-loss-1204); Apollo Research and OpenAI dispute evaluator access (techcrunch-apollo-openai-access-1204); OpenAI on how it measures alignment (openai-how-we-measure-alignment-1203); DeepSeek systemic risk policy (deepseek-systemic-risk-policy-1203).",
      "Daily scrape: dates to 7 December. /voice refreshed to AA's current Speech to Speech values: Phonic 1.1 (High) 90.1 leads, Phonic 1 (High) 88.9, Grok Voice 3.0 85.5, Gemini 4 Live (High) 84.7. Source: https://artificialanalysis.ai/speech-to-speech",
      "Half-week note: halfweek-opinion-1207. Every public-opinion rating holds.",
    ],
  },
  {
    date: "2026-12-05",
    title: "MiniMax M4 fills AA Intelligence Index at 47",
    items: [
      "MiniMax M4: AA Intelligence Index v5.0 47 at max (46.70 unrounded), 41st of 99, level with Kimi K3.1 Pro's rounded score, at $1.74 per Index task versus $3.68 (aa-minimax-m4-1204). Vals Terminal-Bench 4.0 stays 44.95. AA Terminal-Bench 4.1 and Omniscience stay out of Ridge columns. Sources: https://artificialanalysis.ai/models/minimax-m4 https://x.com/ArtificialAnlys/status/2128949346867843393",
    ],
  },
  {
    date: "2026-12-04",
    title: "Qwen4-35B-A3B row at AA 25; Copilot Fusion leads Coding Agent Index; Vals CUA-Bench Work",
    items: [
      "New model: Qwen4-35B-A3B (alibaba-qwen4-35b-a3b-1203). Apache 2.0 weights, Qwen/Qwen4-35B-A3B. Official card: 35B total / 3B active MoE, plus 20B n-gram embedding and 2B MTP; HF safetensors 56,823,261,843; 1,048,576-token context; text, image and video in, text out. Qwen Cloud $0.06 / $0.36 per 1M tokens, $0.003 cache. AA Intelligence Index v5.0 25 at xhigh (24.71 unrounded). Other boards blank. Above the 20B /small cutoff. Sources: https://huggingface.co/Qwen/Qwen4-35B-A3B https://www.qwencloud.com/models/qwen4-35b-a3b https://artificialanalysis.ai/models/qwen4-35b-a3b https://x.com/Alibaba_Qwen/status/2128672205282435077 https://x.com/ArtificialAnlys/status/2128682939198374000",
      "Wire: Copilot Fusion (max) in GitHub Copilot CLI first on AA Coding Agent Index v2.1 at 60 (aa-copilot-fusion-cai-1204). Neon in Antigravity CLI 59, Fable 5.2 in Claude Code 58. Not a Ridge board. Source: https://artificialanalysis.ai/agents/coding-agents",
      "Wire: Vals CUA-Bench Work launch (vals-cua-bench-work-1204). Claude Opus 5.5 leads at 43.59; 20 of 40 tasks have no pass from any model. Not a Ridge board, no new column. Source: https://www.vals.ai/benchmarks/cua_work",
    ],
  },
  {
    date: "2026-12-03",
    title: "MiniMax M4 row at Vals Terminal-Bench 4.0 44.95",
    items: [
      "New model: MiniMax M4 (minimax-m4-1203). Official blog and docs: 2.74T MoE, 66B active, 1M context, natively multimodal, API id MiniMax-M4. Official price $0.80 / $3.10 per 1M tokens, $0.05 cached input, on the API, M Plan and MiniMax Code. Weights promised after safety evaluations, no license yet, so proprietary. Vals Terminal-Bench 4.0 44.95 (listed as MiniMax-M4, Mini-SWE-agent, #19 of 72). Other boards blank. Sources: https://www.minimax.io/blog/m4 https://platform.minimax.io/docs/guides/models-intro https://platform.minimax.io/docs/pricing/overview https://www.vals.ai/benchmarks/terminal-bench-4",
    ],
  },
  {
    date: "2026-12-03",
    title: "Hy4 flash row at AA 24; Ergo on Vals and Arena+; MiniCPM5 leads /small; half-week note",
    items: [
      "New model: Tencent Hy4 flash (aa-tencent-hy4-flash-1203). Weights since 17 November under the Tencent Hy License (tencent/Hy4-flash). Official cards: 220B total, 11.3B text active plus 0.43B vision, 1,048,576-token context. Official list $0.07 / $0.281 per 1M tokens. AA Intelligence Index v5.0 24 (first published 3 December, unrounded 24.30, no effort listed) and Vals Terminal-Bench 4.0 15.15 (#47 of 71). Other boards blank. Matcher keeps Hy4 flash and full Hy4 apart. Sources: https://artificialanalysis.ai/models/tencent-hy4-flash https://huggingface.co/tencent/Hy4-flash https://www.vals.ai/benchmarks/terminal-bench-4",
      "Amazon Ergo: Vals Terminal-Bench 4.0 42.93 (listed as Ergo 1.0, #20 of 71) and Arena+ 1503 (vals-amazon-ergo-tb4-arena-1203). Sources: https://www.vals.ai/benchmarks/terminal-bench-4 https://openlm.ai/chatbot-arena/",
      "Small models: MiniCPM5-15B-A2.5B (OpenBMB, Apache 2.0, 15,002,556,640 official weights) joins /small and leads at 10.85, ahead of K2 Horizon 7B 10.56 (aa-minicpm5-15b-a2.5b-1202). Sources: https://artificialanalysis.ai/models/minicpm5-15b-a2-5b https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B",
      "Wires: Amodei's We Must Pace the Frontier, Part 2 and Anthropic's pretraining delay to January (anthropic-pace-the-frontier-part-2-1130); OpenAI's proposed limits on superintelligence (openai-people-remain-in-control-1130); OpenAI's frontier-usage study (openai-demand-for-frontier-intelligence-1202); AA-Robotics-Sim v0.1, not a Ridge board (aa-robotics-sim-1125).",
      "Half-week note: halfweek-opinion-1203. Every public-opinion rating holds.",
    ],
  },
  {
    date: "2026-12-02",
    title: "GLM-5.4 row at Arena+ 1508; Gemini 4 Live on the Voice board",
    items: [
      "New model: GLM-5.4 (zai-glm-5.4-api-1202). Z.ai docs list glm-5.4 on the API: 1M context, 128K max output, text, image, video and file in, text out. Official price $1.40 / $4.40 per 1M tokens, $0.26 cached input. Weights still unreleased, no license, so proprietary. Arena+ 1508 (Arena Elo column). Other boards blank. Sources: https://docs.z.ai/guides/llm/glm-5.4 https://docs.z.ai/guides/overview/pricing https://openlm.ai/chatbot-arena/",
      "Voice: added Gemini 4 Live (High) at AA Speech to Speech Index 83.4, fourth. AA cells: Speech Reasoning 98.3%, Conversational Dynamics 94.5%, Agentic 75.0%, Arena Elo 945, Task Success 90.7%, time to first audio 0.39 s. Board regenerated by scripts/voice-s2s.py, so other cells moved to AA's current values. LingX-Live-1 is unchanged: AA's table still shows it with no Index. Source: https://artificialanalysis.ai/speech-to-speech",
      "Wire: Gemini 4 Live and Live Translate preview (google-gemini-4-live-1202). Google's 0.39 s and 79.6% Tau Voice v2 are labelled as Google figures; AA's numbers are separate. Live Translate is not on AA's board.",
      "Wire: OpenAI says GPT-6.2 Cyber is coming soon to Amazon Bedrock (openai-gpt-6-2-cyber-bedrock-1201). No date, price, id or score on the page, and no OpenAI API or Codex access claim, so none is made. No row.",
      "Wire: Ai2 MolmoWeb 2 (molmoweb-2-1202) and SubQ Savant (subq-savant-1202). Vendor figures only, labelled as such. No rows. Skipped as off-lane: Seed TTS 3.0, Fish Audio S3 Pro, Arena 3D leaderboard.",
    ],
  },
  {
    date: "2026-12-01",
    title: "Amazon Ergo row at AA 38",
    items: [
      "New model: Amazon Ergo (amazon-ergo-weights-1201). Official announcement and Hugging Face card: 1.1T MoE, 55B active, 1,048,576-token context, 128K max output, Amazon Ergo Open-Weights License, Amazon-FMR/Ergo. Bedrock $1 / $3 per 1M tokens ($0.03 cached). AA Intelligence Index v5.0 38 (v5.0.2 page https://artificialanalysis.ai/models/amazon-ergo and https://artificialanalysis.ai/leaderboards/models; unrounded 37.91, no effort published). Other boards blank. New lab: Amazon. Matcher aliases and BOARD_WATCH added. Sources: https://www.aboutamazon.com/amazon-ergo https://huggingface.co/Amazon-FMR/Ergo https://x.com/ArtificialAnlys/status/2127880592868229498",
    ],
  },
  {
    date: "2026-12-01",
    title: "Amazon Ergo open-weights wire; AA Safety Index launch",
    items: [
      "Wire: Amazon Ergo open weights and Bedrock API (amazon-ergo-weights-1201), published 1 December at re:Invent. Official announcement and Hugging Face card: 1.1T MoE, 55B active, 1,048,576-token context, 128K max output, Amazon Ergo Open-Weights License. Default repo Amazon-FMR/Ergo (MXFP4, 626 GB), plus MXFP8 and BF16. Bedrock $1 / $3 per 1M tokens ($0.03 cached). Amazon cites 74.2% on DeepSWE and first among U.S. open-weights models on seven coding benchmarks; those are vendor scores. Amazon also cites AutomationBench-AA 70.0 as an independent public leaderboard result; Ergo is not on AA's AutomationBench-AA page or the Intelligence Index. No Vals, Arena+, CursorBench or Harvey score, so no row. Sources: https://www.aboutamazon.com/amazon-ergo https://huggingface.co/Amazon-FMR/Ergo https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/",
      "Wire: Artificial Analysis Safety Index launch (aa-safety-index-1201). Claude Fable 5.2 (max) leads at 81 of 27 scored models on the live board, just ahead of Claude Opus 5.5 (max). Not a Ridge board, no new column. Sources: https://artificialanalysis.ai/articles/artificial-analysis-safety-index https://artificialanalysis.ai/evaluations/artificial-analysis-safety-index",
    ],
  },
  {
    date: "2026-11-30",
    title: "Step 5 row at AA 40; Gemini intro prices end today; AA mobile devices",
    items: [
      "New model: StepFun Step 5 (stepfun-step-5-release-1130). API id step-5, generally available 30 November. Official docs: 1M context, text, image and video in, 64K max output, reasoning low to max, tools and caching. Official international price $1.00 / $2.70 per 1M tokens (cached input $0.10). No weights or license announced, so proprietary. AA Intelligence Index v5.0 40 (v5.0.2 page; no effort published). Other boards blank. Step 5 Preview stays at 29; Arena+ 1505 stays on the preview (listed as Step-5). Matcher now sends AA's plain Step 5 to this row and still keeps it off the preview. Sources: https://platform.stepfun.ai/docs/en/guides/models/step-5 https://platform.stepfun.ai/docs/en/guides/pricing/details https://artificialanalysis.ai/models/step-5",
      "Wire: Gemini 4 Carbon and Argon introductory $2 / $10 API prices end 30 November; list $4 / $20 applies from 1 December (google-gemini-4-intro-price-ends-1130). Both models, not only Carbon. Catalog already stores the list price and the introductory window, so the column is unchanged today. Source: https://aistudio.google.com/docs/pricing",
      "Wire: Artificial Analysis added iPhone 18 Pro and Pixel 11 Pro to its mobile-phone suite (aa-mobile-iphone-18-pro-pixel-11-pro-1130), alongside iPhone 17 Pro and Galaxy S26 Ultra. No new Ridge board; /small is unchanged. Source: https://artificialanalysis.ai/hardware-inference-stack/mobile-phones",
    ],
  },
  {
    date: "2026-11-30",
    title: "ERNIE 5.5 Flash Preview row at AA 31; Step 5, healthcare configurations and AA v5.0.2 wires; half-week note",
    items: [
      "New model: Baidu ERNIE 5.5 Flash Preview (aa-ernie-5.5-flash-preview-1126). Apache 2.0 weights since 24 November; official card 280B / 14B active, 1,048,576-token context, text only. AA Intelligence Index v5.0 31 and Harvey LAB-AA 3.9 (#25 of 49). Price blank (Baidu prices in yuan; AA lists $0.28 / $1.13). Other boards blank. New lab: Baidu. Sources: https://artificialanalysis.ai/models/ernie-5-5-flash https://huggingface.co/baidu/ERNIE-5.5-Flash-Preview",
      "Wire: StepFun says HungerG is an early Step 5 (stepfun-step-5-hungerg-1130). AA lists Step 5 at 40 on Intelligence Index v5.0.2 with no public API; StepFun has given no date, price or license, so no row yet. Step 5 Preview stays at 29. Sources: https://x.com/StepFun_ai/status/2127248892739948792 https://artificialanalysis.ai/models/step-5",
      "Correction: this morning's daily scrape briefly showed Step 5 Preview at 40 on the AA column. That was AA's new Step 5 entry, not the preview. Restored to 29, and the scrape now keeps the two apart.",
      "Wires: OpenAI healthcare configurations of GPT-6.2 Astra and Sol in the Responses API (openai-healthcare-configurations-1124); AA Intelligence Index v5.0.2 with Terminal-Bench 4.1 (aa-intelligence-index-v5.0.2-1124). GLM-5.4 wire notes Arena+ 1508; still no API or weights, so no row.",
      "Desk: halfweek-1130. Public-opinion ratings hold (no fresh read this pass).",
    ],
  },
  {
    date: "2026-11-28",
    title: "GigaChat 4 MIT weights and d1.3-ultra Decision Index wires; daily scrape score fills",
    items: [
      "Wire: Sber GigaChat 4 weights (sber-gigachat-4-weights-1126), MIT, public 26 November as ai-sage/GigaChat4-708B-A41B, with a technical report the same day. Official card: 708B / 41B active, DeepSeek Sparse Attention and Gated DeltaNet, 1,048,576-token context, instant and reasoning in one model. Default FP8 instruction-tuned repo, plus GGUF, BF16, base and intermediate checkpoints. Hugging Face safetensors total 710,235,315,584. The repo was created on 20 November at about 7:15 AM Eastern. LiveCodeBench v6 88.82% in reasoning mode is Sber's own figure, in the wire only. A 37B / 4B sibling, GigaChat4-37B-A4B, is under the Noncommercial License for individuals 1.0, not MIT. No independent tracked-board score, so no row. Sources: https://huggingface.co/ai-sage/GigaChat4-708B-A41B https://giga.chat/blog/en/posts/gigachat-4-tech-report",
      "Wire: Liquid AI d1.3-ultra (aa-decision-index-liquid-d1.3-ultra-1127) scores 76 and ranks first of 27 on Artificial Analysis's Decision Index v2.1. Base Labs' Bison 31B also displays 76 and ranks second. Input $0.042 per 1M tokens; AA lists $133 per 1M index tasks, 191 ms per task, 66k context, text and image input. The Decision Index is not a Ridge board, so no row. Sources: https://artificialanalysis.ai/decision-models/d1-3-ultra https://artificialanalysis.ai/decision-models/bison-31b https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index",
      "Daily scrape 28 November: dates on the text ledger. AA Intelligence Index: Gemini 4 Neon 61 to 62 (xhigh, now tied with GPT-6.2 Astra for #2), Gemini 4 Argon 50 to 51 (high), Claude Haiku 5.5 36 to 37 (max), Kimi K3.1 Pro 46 to 47, DeepSeek-V4.1-Flash 1017 33 to 32 (max). New Harvey LAB-AA v1.1 fills: Gemini 4 Neon 5.8 (xhigh, #18 of 49), Gemini 4 Carbon 3.9 (high, #27 of 49), Ling-3.2-air 0.8 (#40 of 49); existing Harvey rank notes now of 49. /small dropped Granite 4.2 8B and 3B after AA stopped publishing an Intelligence Index for them. Voice scores unchanged. AA model pages now label the Intelligence Index as v5.0.2; Ridge still records the board as v5.0 pending a methodology check. Sources: https://artificialanalysis.ai/leaderboards/models https://artificialanalysis.ai/models/gemini-4-neon https://artificialanalysis.ai/models/gemini-4-argon https://artificialanalysis.ai/models/claude-haiku-5-5 https://artificialanalysis.ai/models/kimi-k3-1-pro https://artificialanalysis.ai/models/deepseek-v4-1-flash-1017 https://artificialanalysis.ai/evaluations/harvey-lab-aa https://artificialanalysis.ai/models/granite-4-2-8b https://artificialanalysis.ai/models/granite-4-2-3b",
      "Skipped: Sakana Namazu Small (no weights, API or independent score). Off-lane image, audio and 3D leads (Nemotron-Labs-Image, Ming-Image-0.2-Design, Qwen-Audio-3.1, Hunyuan Hy3D 3.6). Qwen-Audio-3.1 Realtime is not on AA's Speech to Speech board (the listed Qwen row is Audio 3.0 Realtime Plus). The GLM-5.5 / Kimi K4 delay report is not a release.",
    ],
  },
  {
    date: "2026-11-24",
    title: "ERNIE 5.5 Flash Preview weights wire; Ling-3.2-air row at AA 23",
    items: [
      "Wire: Baidu ERNIE 5.5 Flash Preview weights (baidu-ernie-5.5-flash-weights-1124), Apache 2.0, public 24 November (Hugging Face repo created 23 November). Official card: 280B / 14B active, 1,048,576-token context, FP8+FP4 default plus FP8 and BF16 builds. Base remains under its own license. Vendor scores in the wire only, labelled as Baidu's. No independent tracked-board score, so no row. Sources: https://huggingface.co/baidu/ERNIE-5.5-Flash-Preview https://ernie.baidu.com/release/ernie-5-5-flash-preview/",
      "New model: inclusionAI Ling-3.2-air (inclusionai-ling-3.2-air-1123). Official card: MIT, 124B total / 5.5B active, image and video input, same architecture as Ling-3.0-flash-VL; Hugging Face safetensors total 127,920,654,544, FP8. Official card does not state context length; config and recommended serve are 262,144 / 256K tokens. Artificial Analysis lists 1M context, which the official card does not confirm, and scores 23 on Intelligence Index v5.0.1. Card citations of AutomationBench-AA 61%, AA-Briefcase v1.1 Elo 1,340 and Terminal-Bench 4.0 27% are Ant's and are in the wire only. No other tracked-board score. Not on /small (over 20B). Sources: https://huggingface.co/inclusionAI/Ling-3.2-air https://artificialanalysis.ai/models/ling-3-2-air",
    ],
  },
  {
    date: "2026-11-23",
    title: "Riemann proof, perplexity limits, distillation, GLM-5.4, Sarvam and Kolibri 1.1 wires; Phonic 1.1 on Voice; half-week note",
    items: [
      "Wire: Aleph Alpha Kolibri 1.1 (alephalpha-kolibri-1.1-1123), Apache 2.0, 75B / 3.44B active, up to 1M context. Efficiency and score claims are Aleph Alpha's. No tracked-board score, so no row. Sources: https://aleph-alpha.com/en/blog/kolibri-1-1/ https://huggingface.co/Aleph-Alpha/Kolibri-1.1",
      "Voice board: Phonic 1.1 (High) enters first at 89.1 on the AA Speech to Speech Index, ahead of Phonic 1 (High) at 87.1. Input audio $4.20 per hour. Wire: phonic-1.1-s2s-1123. Source: https://artificialanalysis.ai/speech-to-speech",
      "Wire: Levent Alpöge's Claude-assisted Riemann Hypothesis proof (alpoge-claude-riemann-lean-1121). The Lean FRO and Mathlib Initiative certified the formal proof on 21 November; Artificial Analysis's AA-Millennium tally (20 November) is folded in. Not a Ridge board. Sources: https://leanprover-community.github.io/blog/posts/riemann-hypothesis/ https://math.mit.edu/~drew/grh/ https://www.nature.com/articles/d41586-026-03812-7 https://x.com/ArtificialAnlys/status/2123855432443957525",
      "Wire: OpenAI \"Perplexity and Intelligence\" (openai-perplexity-and-intelligence-1122), Jakub Pachocki's proposal for perplexity-based industry limits. Source: https://openai.com/index/perplexity-and-intelligence/",
      "Wire: OpenAI \"Combatting adversarial distillation\" (openai-adversarial-distillation-1120). OpenAI's own red-team figures: protected-reasoning extraction 54.0% on GPT-6 Astra vs 0.2% on GPT-6.2 Astra. Source: https://openai.com/index/combatting-adversarial-distillation/",
      "Wire: Z.ai GLM-5.4 (zai-glm-5.4-1123), a loop transformer at 750B scale. API coming soon, weights later, no tracked-board score, so no row. Source: https://z.ai/blog/glm-5.4",
      "Wire: Sarvam-105B-1711 (sarvam-105b-1711-1122), Apache 2.0, 105B / 10.3B active. Vendor scores only, so no row. Sources: https://www.sarvam.ai/blogs/sarvam-105b-1711 https://huggingface.co/sarvamai/sarvam-105b-1711-bf16",
      "Desk: half-week note for 20 to 23 November. Public-opinion ratings unchanged.",
      "Daily scrape 23 November: dates on the text ledger, no score values changed. /voice Arena Elo values refreshed from AA.",
    ],
  },
  {
    date: "2026-11-22",
    title: "LingSante-3.1-flash wire; daily scrape dates",
    items: [
      "Wire: inclusionAI LingSante-3.1-flash (inclusionai-lingsante-3.1-flash-1122). Official card: MIT, 560B total / 25B active, 1M context, hybrid-linear MoE (63 KDA + 9 Gated MLA), built on Ling-3.1-flash; Hugging Face safetensors total 572,120,680,768. Companion LingSante-3.1-air-VL (124B / 5.5B, 256K context, also MIT) is folded into the same wire. Vendor HealthBench Professional 65.72, HLE (text-only, with tools) 72.22 and BrowseComp (with context) 94.10 appear on the card's charts and are labelled as Ant's claims. Artificial Analysis has a placeholder page with no Intelligence Index score; Vals, Arena+ and CursorBench have not listed it. No independent tracked-board score, so no row. Sources: https://huggingface.co/inclusionAI/LingSante-3.1-flash https://huggingface.co/inclusionAI/LingSante-3.1-air-VL https://huggingface.co/inclusionAI/LingSante-3.1-flash-MXFP4 https://x.com/AntLingAGI/status/2124523916819648945",
      "Daily scrape 22 November: dates only. No score values changed.",
    ],
  },
  {
    date: "2026-11-21",

    title: "Inkling 2 Mini row; METR Q4 and MedChemBench wires",
    items: [
      "New row: Inkling 2 Mini (Thinking Machines, released 20 November, Apache 2.0 weights on Hugging Face as thinkingmachines/Inkling-2-Mini). Official card and Hugging Face safetensors total: 26.4B parameters (26,388,646,440), 3.4B unique active, about 5.4B weight activations per token with three loops, 1M context, text and image in. Official Tinker list $0.15 / $0.50 per 1M tokens, cached input $0.015. Filled: AA Intelligence Index v5.0 20 (best listed row), Vals Terminal-Bench 4.0 6.57 (Mini-SWE-agent, #57 of 70). Blank: Arena+, CursorBench, AA Cyber, Harvey LAB-AA, AA-Robotics. Not on /small (official total is above the 20B cutoff). The research variable-loop variant is not a row. Sources: https://thinkingmachines.ai/news/inkling-2-mini/ https://huggingface.co/thinkingmachines/Inkling-2-Mini https://artificialanalysis.ai/models/inkling-2-mini https://artificialanalysis.ai/articles/inkling-2-mini https://www.vals.ai/benchmarks/terminal-bench-4 https://thinkingmachines.ai/tinker/pricing/",
      "Wire: Inkling 2 Mini release (thinkingmachines-inkling-2-mini-1120). Vals Index v2.2 46.46% (#38 of 43) is confirmed on Vals and stated in prose only; the lab rounded it to 46.5%. The lab's DeepSWE v1.1 48.2% is labelled as a vendor claim. The daily scrape matcher now keeps Inkling 2 Mini distinct from Inkling 2 Small and excludes the variable-loop research variant.",
      "Wire: METR Q4 2026 capability update (metr-q4-2026-capability-update-1120). Combined TH1.1 and TH2 time horizons doubling every 3.61 months (95% CI 2.08 to 4.94), covering models up to Opus 5.5 and GPT-6 Astra. No score changes. Source: https://metr.org/blog/2026-11-20-q4-2026-capability-update/",
      "Wire: OpenAI MedChemBench (openai-medchembench-1120), a 99-problem medicinal chemistry benchmark. OpenAI's own scores are labelled as vendor claims. Not a Ridge board. Source: https://openai.com/index/introducing-medchembench/",
      "Daily scrape 21 November: dates only. No score values changed.",
      "Skipped: RadixArk DaisyRose-27B (Apache 2.0 RL post-train of Qwen3.8-27B, verified at https://www.radixark.com/blog/daisyrose-27b). Scores are vendor-only, including a Terminal-Bench 4.1 figure that is not Vals TB4, so there is no independent tracked-board score and no row. Not enough independently confirmed news for a wire.",
    ],
  },
  {
    date: "2026-11-20",
    title: "Hy4 open-weight row; GPT-Live-1.1 wire; Gemini 4 Neon Arena+ 1530",
    items: [
      "New row: Hy4 (Tencent, API 4 November, open weights 19 November on Hugging Face as tencent/Hy4, plus Hy4-FP8 and Hy4 base, also on ModelScope, GitCode and Together AI). Official card: 770B total / 49B active language backbone, 1,048,576 token context, Tencent Hy License (not Apache 2.0). List $0.834 / $2.501 per 1M tokens, cached input $0.042. Filled: AA Intelligence Index v5.0 35, Arena+ 1505 (listed as Hunyuan-Hy4), Vals Terminal-Bench 4.0 39.39 (Mini-SWE-agent, #22 of 69), AA Cyber Index 58 with no tasks declined. Blank: CursorBench, Harvey LAB-AA, AA-Robotics. Sources: https://huggingface.co/tencent/Hy4 https://huggingface.co/tencent/Hy4/blob/main/LICENSE https://x.com/TencentHunyuan/status/2123625549147070538 https://artificialanalysis.ai/leaderboards/models https://openlm.ai/chatbot-arena/ https://www.vals.ai/benchmarks/terminal-bench-4 https://artificialanalysis.ai/evaluations/artificial-analysis-cyber-index https://www.tencentcloud.com/document/product/1300/78937?lang=en https://www.together.ai/blog/tencent-hy4",
      "Wire: Tencent Hy4 weights (tencent-hy4-weights-1119). Cross-references tencent-hy4-flash-weights-1117. The daily scrape matcher covers Hy4 as Tencent Hy4 / Hunyuan-Hy4 and excludes Hy4 flash and Hy4 preview names.",
      "Wire: OpenAI GPT-Live-1.1 in the Live API (openai-gpt-live-1.1-1119). Model id gpt-live-1.1, $0.05/min active and $0.02/min standby. Artificial Analysis has not listed it on the Speech to Speech board, so /voice is unchanged. Sources: https://developers.openai.com/api/docs/models/gpt-live-1.1 https://developers.openai.com/api/docs/changelog https://artificialanalysis.ai/speech-to-speech",
      "Daily scrape 20 November: dates, plus Gemini 4 Neon Arena+ 1530. The AA v5 headline drops Muse Wonder Full from the tied 12th slot (Argon and Wonder Full both 50; Argon remains). Neon catalog summary and release wire updated for the Arena+ fill. Source: https://openlm.ai/chatbot-arena/",
    ],
  },
  {
    date: "2026-11-19",
    title: "Gemini 4 Neon added; CursorBench moves to 4.1; Agent Arena Index; Anthropic IPO priced; half-week opinion",
    items: [
      "New row: Gemini 4 Neon (Google DeepMind, released 18 November, gemini-4-neon, generally available on the paid API tier). Filled: AA Intelligence Index v5.0 61 (xhigh), #3. Vals Terminal-Bench 4.0 61.62 (#7 of 69, Mini-SWE-agent). CursorBench 4.1 65.4 (Extra High), #1. Blank: Arena+, Harvey LAB-AA, AA Cyber, AA-Robotics. List $3 / $15 per 1M tokens, cached input $0.15, 1M context. Sources: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/ https://aistudio.google.com/docs/whats-new-gemini-4-neon https://artificialanalysis.ai/models/gemini-4-neon https://www.vals.ai/benchmarks/terminal-bench-4 https://cursor.com/cursorbench",
      "CursorBench column moves to 4.1 (Cursor, 18 November: changed instruction-following tasks, longer agent time limit). The 4.0 numbers move to an archived board, CursorBench 4.0 (archived), frozen at 12 November. New 4.1 cells, best published setting: Neon 65.4, Carbon 61.5, Hydrogen 61.4, Fable 5.2 61.3, Opus 5.5 58.1, Argon 56.5, Sonnet 5.5 54.4, Grok 4.7 48.6, Haiku 5.5 48.4, Grok 4.6 44.3, Muse Spark 1.3 max 41.9, GPT-5.6 Sol 40.9, Muse Spark 1.3 xhigh 34.6. Models not on 4.1 are blank on the live column. Source: https://cursor.com/cursorbench",
      "Best for: Coding in an editor now names Gemini 4 Neon at 65.4 on CursorBench 4.1.",
      "Wire: Gemini 4 Neon release. AA Coding Agent Index 59 for Neon in Antigravity CLI and Arena's Agent Arena Index #2 at 1336 are in the wire only; neither is a Ridge board.",
      "Wire: Arena's Agent Arena Index (18 November). Fable 5.2 (Max) 1463, Neon (High) 1336, Carbon (High) 1303, GPT-6.2 Astra (Max) 1291, GPT-6.2 Sol (Max) 1241. Not a Ridge board. Source: https://x.com/arena/status/2123126646983332177",
      "Wire: Anthropic priced its IPO at $83 a share, 980 million shares, Nasdaq ANT from 19 November. Source: https://www.anthropic.com/news/anthropic-prices-initial-public-offering",
      "Wire (rumor): Elon Musk says Grok 4.8 is several variants in beta, with general release a week or two out. No row. Sources: https://x.com/elonmusk/status/2122758986483269956 https://x.com/elonmusk/status/2123226994246828250",
      "Opinion stars from public X posts, 16 to 19 November: GPT-6.2 Astra opens at 2 and GPT-6.2 Sol at 3. Gemini 4 Neon is unrated (launched 18 November). All other ratings hold. Desk: halfweek-opinion-1119.",
      "Daily scrape 19 November was dates only, plus Terminal-Bench 4.0 rank notes redone out of 69 after Gemini 4 Neon entered at #7.",
      "Neon and Agent Arena Index wires updated from later 19 November leads, checked against primary sources. The Neon wire now includes AA-Briefcase Presentation Quality at 1771 Elo (xhigh), GDP.pdf 33.4% at high (28.0% at xhigh), and Vals' Vals Index #2 at 70.87% (Vals confirmed, 18 November; not a Ridge board). Arena's live Agent Arena Index has Neon (High) third at 1333, so the Neon wire and catalog note no longer say second at 1336. The Agent Arena wire keeps the 18 November entrance (second at 1336) and adds the 19 November board, plus the Coding Index: GPT-6.2 Astra (Max) third at 1338, Neon (High) fifth at 1325, Sol (Max) ninth at 1288. Astra sixth at 1291 and Sol eleventh at 1241 were already in the wire and still match. No row or score-column changes. Sources: https://artificialanalysis.ai/articles/gemini-4-neon-intelligence-gain https://www.vals.ai/benchmarks/vals_index https://arena.ai/leaderboard/agent https://arena.ai/leaderboard/agent/code",
      "Wire update: openai-gpt-6.2-astra-sol-1117 now notes Responses API background mode, a public beta with a 2-hour window at 30% below Standard token rates and an 8-hour window at 40% below, for GPT-6.2 Astra, GPT-6.2 Sol, GPT-6.1 Terra and GPT-6 Luna. List-price columns unchanged. Sources: https://developers.openai.com/api/docs/guides/background https://developers.openai.com/api/docs/pricing https://x.com/OpenAIDevs/status/2123188195202617408",
    ],
  },
  {
    date: "2026-11-18",
    title: "Hy4 flash weights; Decision 1.1; Ming-3.0-audio-flash; GPT-6.2 Arena+ fills",
    items: [
      "Wire: Tencent published Hy4 flash weights on 17 November (late Eastern). Official Hugging Face cards list 220B total parameters (63.5B Engram, 0.43B vision, 0.85B DFly2), 11.3B text plus 0.43B vision active per token, and a 1,048,576 token context. Hugging Face marks tencent/Hy4-flash and Hy4-flash-FP8 at 220B and Hy4-flash-base at 219B. License: Tencent Hy License, Version 1.0 (Apache 2.0 based, with extra terms for large model-as-a-service businesses). Tencent's announcement still rounds the total to 224B with 12B active. No tracked-board score, so no row. Sources: https://huggingface.co/tencent/Hy4-flash https://huggingface.co/tencent/Hy4-flash-FP8 https://huggingface.co/tencent/Hy4-flash-base https://github.com/Tencent-Hunyuan/Hy4-flash https://x.com/TencentHunyuan/status/2122912575302119554",
      "Wire: Microsoft-Decision-1.1 scores 68 on Artificial Analysis Decision Index v2.1, 11th of 25 on AA's page, $0.042 per million input tokens, 123 ms per task, 33k context. Six points above Microsoft-Decision-1. The Decision Index is not a Ridge board, so there is no row. Source: https://artificialanalysis.ai/decision-models/microsoft-decision-1-1",
      "Wire: Ant Group's Ming-3.0-audio-flash, added to /voice in the 18 November scrape, scores 99.8% on AA Speech Reasoning (Big Bench Audio), first of 42 models AA shows, with 1.12 seconds to first audio and no Speech to Speech Index score yet. Source: https://artificialanalysis.ai/speech-to-speech",
      "GPT-6.2 catch-up: the 18 November scrape filled Arena+ (Astra 1532, Sol 1524), confirmed today on OpenLM (https://openlm.ai/chatbot-arena/). Catalog summaries and the 17 November wire still said those cells were blank; they now match the rows. CursorBench is still blank. AA-Robotics notes remain of 10. Also folded into the GPT-6.2 wire, as prose only: Arena Code Arena WebDev, Astra (Max) 1781 (#3) and Sol (Max) 1757 (#7), https://arena.ai/leaderboard/code/webdev; Epoch ECI Astra 174, tied with Fable 5.2, https://epoch.ai/models/gpt-6-2-astra; Vals Vibe Code Bench 1-100 v1.1, Astra 55.16% (#1) and Sol 40.94% (#3), https://www.vals.ai/benchmarks/vcb-1-100-v1-1; Perplexity's own WANDR scores, Astra 0.783 at about $12.54 a task and Sol 0.746 at about $2.65, https://x.com/perplexity_ai/status/2122814545639223348.",
      "New board: Small models at /small. Open-weight models at or under about 20 billion total parameters, ranked on Artificial Analysis Intelligence Index v5, with points per billion parameters, the exact license, and a plain VRAM-fit estimate. Nine models qualify. Leader: K2 Horizon 7B at 10.56 (official weights 8.999B). Best score per billion: LFM3-1.7B at 3.46 (5.99 / 1.729B). Official totals are Hugging Face safetensors counts from the model cards, confirmed 18 November; AA's rounded sizes are not the denominator. The board is kept off the text ledger, like /voice, and is wired into the daily scrape. Sources: https://artificialanalysis.ai/leaderboards/models https://huggingface.co/IFM/K2-Horizon-7B https://huggingface.co/IFM/K2-Horizon-3.7B https://huggingface.co/IFM/K2-Horizon-0.9B https://huggingface.co/LiquidAI/LFM3-1.7B https://huggingface.co/LiquidAI/LFM3-VL-2B https://huggingface.co/ibm-granite/granite-4.2-8b https://huggingface.co/ibm-granite/granite-4.2-3b https://huggingface.co/google/gemma-4-E4B-it https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Nano-4B-BF16",
      "Daily scrape 18 November was dates only on most text-ledger cells, but it also filled Arena+ for GPT-6.2 Astra (1532) and Sol (1524). Voice dropped Grok Voice 2.0, 1.0 and Fast 1.0 (no longer on AA's Speech to Speech table) and added Ming-3.0-audio-flash (no Index score yet).",
    ],
  },
  {
    date: "2026-11-17",
    title: "GPT-6.2 Astra and Sol added; MAI Code 2 wire; AA-Robotics now ranks 10",
    items: [
      "New rows: GPT-6.2 Astra (gpt-6.2-astra, $8 / $40, cached $0.40) and GPT-6.2 Sol (gpt-6.2-sol, $2 / $10, cached $0.10), OpenAI, released 17 November, generally available, 1.05M context. Filled: AA Intelligence Index v5.0 62 and 57 (max); Harvey LAB-AA 15.0 (#1 of 44) and 11.1 (#5); Vals Terminal-Bench 4.0 63.13 (#5 of 68) and 60.61 (#7); AA Cyber 41 (medium) and 38 (max), mostly refusals; AA-Robotics 79 and 78 from AA's post. Blank: Arena+, CursorBench. Sources: https://openai.com/index/introducing-gpt-6-2-astra-sol https://developers.openai.com/api/docs/pricing https://artificialanalysis.ai/leaderboards/models https://artificialanalysis.ai/evaluations/harvey-lab-aa https://www.vals.ai/benchmarks/terminal-bench-4 https://x.com/ArtificialAnlys/status/2122750634210529569",
      "AA-Robotics now ranks 10 models. Gemini 4 Hydrogen 58 and Gemini 4 Carbon 43 are new, read from AA's 17 November chart (https://x.com/ArtificialAnlys/status/2122750643597385968); AA's article table still lists five. Every robotics note is re-ranked out of 10, and Fable 5.2 moves from #1 to #3. Robot arm Best for now names GPT-6.2 Astra.",
      "Best for: Legal agent moves to GPT-6.2 Astra at 15.0 (was Muse Wonder Full at 13.1). Robot arm moves to GPT-6.2 Astra at 79 (was Fable 5.2 at 75). Longest memory is now a three-way tie at 1,050,000 tokens (GPT-6.2 Astra, GPT-6.2 Sol, GPT-6 Astra). Smartest, Agents, Cyber, People's pick, Open weights, Value and Coding in an editor are unchanged.",
      "Wire: OpenAI GPT-6.2 Astra and Sol release. Coding Agent Index, hallucination rate, AA-3D, Terminal-Bench-Science, CritPt, Agent Arena (scores pending) and Astra for Law 6.2 (20.8% on Harvey LAB-AA, a configuration with no row) are in prose only.",
      "Wire: Microsoft MAI Code 2, MAI Code 2 Flash and MAI Cyber 2 Flash (Ignite). Coding and cyber numbers are Microsoft's claims; no tracked board lists them, so no rows. Image, transcription and voice models are off-lane. Source: https://microsoft.ai/news/introducing-mai-code-2-and-mai-code-2-flash/ https://microsoft.ai/news/introducing-mai-cyber-2-flash/",
      "Desk: GPT-6.2's first hour, from public X posts (Matt Shumer, Theo, Dan Shipper, Ethan Mollick, Derya Unutmaz, Peter Gostev, Mercor). No ratings yet.",
      "Arena+: Qwen4-Max is now listed at 1511. Source: https://openlm.ai/chatbot-arena/",
      "Scrape: the matcher now keeps GPT-6.2 rows apart from GPT-6 Astra and GPT-6.1 Sol, and the robotics step re-ranks rows that only exist in the catalog.",
    ],
  },
  {
    date: "2026-11-16",
    title: "Qwen4-Max added; Hy4 flash, MathArena and Deepnote wires; half-week opinion",
    items: [
      "Wire: Liquid AI d1.2-ultra leads AA Decision Index v2.1 at 75 (#1 of 24, AA-Paperclip 76); d1.2 69 (AA's post said #6, AA's page shows #9 of 24). $133 and $63 per 1M tasks; $0.042 and $0.02 per 1M input tokens. Not a Ridge board. Sources: https://artificialanalysis.ai/decision-models/d1-2-ultra https://x.com/ArtificialAnlys/status/2122350577766338883 https://www.liquid.ai/blog/d1-2",
      "Qwen4-Max wire and row: Arena's Code Arena WebDev #6 at 1750 (preliminary) and Agent Arena #14 (+7.5% net, 14.7k sessions) now come from Arena itself rather than Alibaba; wire-only. OpenRouter added to where it runs. Source: https://x.com/arena/status/2122153582384583156",
      "Hy4 flash wire: OpenRouter is live (Tencent the only provider, half price today), and Plotly's data analytics exam result is added: 39 of 43 (91%) for $0.13 a run. Not a Ridge board. Sources: https://openrouter.ai/tencent/hy4-flash https://plotly.com/blog/hy4-flash-plotly-data-analytics-bench/",
      "New row: Qwen4-Max (Alibaba, released 16 November, qwen4-max, generally available, closed weights). Filled: AA Intelligence Index v5.0 43, Harvey LAB-AA 9.4 (#4 of 34), Vals Terminal-Bench 4.0 48.49 (#15 of 65). Blank: Arena+, CursorBench, AA Cyber, AA-Robotics. List $1.50 / $4.50 per 1M tokens, cache reads $0.075, 1M context. Parameter counts and Code Arena #6 are Alibaba's claims. Sources: https://www.alibabacloud.com/blog/alibaba-unveils-qwen4-max-new-ai-teammate-for-work-creativity-and-discovery_603783 https://www.alibabacloud.com/help/en/model-studio/qwen4-max https://artificialanalysis.ai/models/qwen4-max https://artificialanalysis.ai/evaluations/harvey-lab-aa https://www.vals.ai/benchmarks/terminal-bench-4",
      "Wires: Qwen4-Max release; Tencent Hy4 flash (vendor claims, no row; https://hy.tencent.ai/research/hy4-flash); Gemini 4 Carbon first on MathArena (https://matharena.ai/models/gemini_gemini_4_carbon); Deepnote Agent Initiative Benchmark (https://deepnote.com/research/benchmark). MathArena and Deepnote are not Ridge boards.",
      "Desk: half-week opinion for 12 to 16 November. No star changes. Notes refreshed for Opus 5.5, Fable 5.2 and Gemini 4 Carbon from public X posts (logs/news-pass-x-20261116.txt). Qwen4-Max has no rating yet.",
      "Daily scrape 16 November was dates only. Vals Terminal-Bench 4.0 now ranks 65 models, so rank notes moved by one where Qwen 4 Max entered at #15.",
    ],
  },
  {
    date: "2026-11-15",
    title: "openPangu-2.1-Pro on Huawei Cloud; DeepSeek tool prices",
    items: [
      "Wire: Huawei openPangu-2.1-Pro on Huawei Cloud MaaS (15 November, Southwest-Guiyang1 only, model ID openpangu-2.1-pro). 512K context, 384K max output. 0.8 / 3.2 yuan per 1M input / output tokens, 0.016 cached. Capability claims are Huawei's; no benchmark numbers published. No weights on Hugging Face, ModelScope or GitCode yet. No tracked-board score, so no row. Sources: https://support.huaweicloud.com/bestpractice-maas/bestpractice_maas_0021_03.html https://support.huaweicloud.com/model-list-maas/model_list_0001.html https://support.huaweicloud.com/price-maas/price-maas-0002.html",
      "Wire updated: DeepSeek API app features (deepseek-api-app-features-1113) now carries the tool names, the safety-check rule for public apps, and DeepSeek's tool prices (search and fetch $0.75 per 1,000, OCR $0.225 per 1,000 pages, TTS $0.45 per 10,000 characters, ASR $0.116 per audio hour, speech at 50% off for now). Source: https://api-docs.deepseek.com/quick_start/pricing",
      "Daily scrape 15 November was dates only. The new AA parser matched page-data decimals on 54 of 58 rows, with no AA value changes, and AA-Robotics notes still read #1 to #6 of 6.",
    ],
  },
  {
    date: "2026-11-14",
    title: "AA Coding Agent Index v2.1; AA Decision Index v2.1; Nex-N2.6; Edge0; AA scrape fix",
    items: [
      "Wire: AA Coding Agent Index v2.1 (13 November). Equal-weight FrontierCode-AA 2.0, Terminal-Bench 4.1 and SWE-Atlas-QnA-AA. Claude Code with Fable 5.2 (xhigh or high) and with Opus 5.5 (max) at 58; Devin Fusion CLI 58 per AA's post; Sonnet 5.5 max 56; Gemini 4 Carbon high in Antigravity CLI 55 per AA's post; Codex with Astra 53, Sol 52, Terra 49; Kimi Code CLI with Kimi K3.1 Pro 49. Scores about 5 points lower than v2.0 on average. Not a Ridge board; Terminal-Bench 4.0 cells unchanged. Sources: https://artificialanalysis.ai/agents/coding-agents https://x.com/ArtificialAnlys/status/2121393821955334328",
      "Wire: AA Decision Index v2.1 (13 November; AA-Symmetry v1.1). SubQ Snap 1.2 73 (from 68), tied first with Drex Max v1.1 and GLiDE v1.2; Perplexity Decider v1.3 70 (#6 of 22); Decider Flash v1.3 64 (#10, up 4). Not a Ridge board. Sources: https://artificialanalysis.ai/decision-models/pplx-decider-v1-3 https://x.com/ArtificialAnlys/status/2121396191024071088 https://x.com/ArtificialAnlys/status/2121595922090230033",
      "Wire: Nex-AGI Nex-N2.6 (Hugging Face, 10 November, Apache 2.0, about 321B FP8, on GLM-5.3-Flash). Card scores are vendor claims. No tracked-board score, so no row. Source: https://huggingface.co/nex-agi/Nex-N2.6",
      "Wire: Edge0-145B and Edge0-120B (Hugging Face, 11 November; Q3_K and NVFP4; Edge0 Community Model License 1.0 plus Qwen Community License; on Qwen3.8-Flash-Next). Terminal-Bench 2.1 and speed figures are vendor claims. No tracked-board score, so no row. Sources: https://huggingface.co/Edge0/Edge0-145B-NVFP4 https://huggingface.co/Edge0/Edge0-120B-NVFP4",
      "Daily scrape 14 November was dates only after a parser fix. AA dropped the Creator column from its models leaderboard, and the scraper's fixed cell index read Time per Task as the Intelligence Index for 14 rows. Those values were never committed. briefing.py now finds the Index column by its header, and stops the AA bucket if most rows no longer match AA's page data.",
    ],
  },
  {
    date: "2026-11-13",
    title: "Inkling 2 Small open weights; AA Cyber Hy4; Vals Financial Coaching Bench; Decider v1.3; DeepSeek API tools",
    items: [
      "Inkling 2 Small row flipped from proprietary to open-weight after Apache 2.0 checkpoints landed on Hugging Face on 12 November (thinkingmachines/Inkling-2-Small, plus an MXFP8 variant; public, ungated; 594B total / 17B active). AA Intelligence Index v5.0 31 was already on the row and is unchanged; Arena+ 1493 and Vals Terminal-Bench 4.0 12.63 were already filled. Best open weights stays Kimi K3.1 Pro (46). Sources: https://thinkingmachines.ai/news/inkling-2-small/ https://huggingface.co/thinkingmachines/Inkling-2-Small https://artificialanalysis.ai/models/inkling-2-small",
      "Wire: Inkling 2 Small weights. Code Arena WebDev 1647 (#1 US open, #4 open globally, #23 overall) and Agent Arena (#1 US open, #2 open overall, #22 overall, +2.9% net across 11.5k sessions) are in the wire only; not Ridge boards. Sources: https://x.com/thinkymachines/status/2120982625582195011 https://x.com/arena/status/2121018024610455580 https://x.com/arena/status/2121041107220037972",
      "Wire: AA Cyber Index update. Official AA scrape on 13 November: Kimi K3.1 Pro 64, Hy4 58, DeepSeek V4.1 Flash 1017 (max) 57. Those rounded scores were already on the board. Hy4 has no row (weights, params and license unpublished). Fable 5.2 is not on the index, so its Cyber cell stays blank. No other blank Cyber cell on an existing row could be filled. Source: https://artificialanalysis.ai/evaluations/artificial-analysis-cyber-index",
      "Wire: Vals Financial Coaching Bench (13 November, 28 models, 256 scenarios, with NextLadder). Claude Opus 5.5 76.16%, Muse Spark 1.2 75.74%, Claude Fable 5.1 75.71%. Not a Ridge board. Source: https://www.vals.ai/benchmarks/financial-coaching-bench",
      "Wire: Perplexity Decider v1.3 and Decider Flash v1.3, Apache 2.0 open-weight decision models, announced 12 November (HF repos created 9 November). Locate span extraction is new. API $0.02 and $0.01 per 1M input tokens, output free. Vendor scores only; no row. Sources: https://docs.perplexity.ai/docs/decisions/quickstart https://huggingface.co/perplexity-ai/pplx-decider-v1.3",
      "Wire: DeepSeek API, 13 November. App features (search, files, links, safety, voice) and standalone OCR, ASR and TTS APIs. Platform update, not a new model. Source: https://api-docs.deepseek.com/news/news261113/",
      "Daily scrape 13 November was dates only. It had rewritten the five original AA-Robotics notes as #1-#5 of 5 because AA's article table still omits Fable 5.2; those notes are restored to #2-#6 of 6, and apply-briefing-staging now unions the table with catalog-only robotics scores so the stale table cannot shrink the denominator again.",
    ],
  },
  {
    date: "2026-11-12",
    title: "Gemini 4 Hydrogen added; Fable 5.2 leads AA-Robotics",
    items: [
      "New row: Gemini 4 Hydrogen (Google DeepMind, released 12 November, gemini-4-hydrogen, generally available). Filled: AA Intelligence Index v5.0 54 (xhigh), Vals Terminal-Bench 4.0 54.04 (#11 of 64, Mini-SWE-agent), CursorBench 54.3 (high, best published). Blank: Arena+, Harvey LAB-AA, AA-Robotics, AA Cyber. List $1.50 / $7.50 per 1M tokens, cached input $0.075, 1M context. Sources: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/ https://ai.google.dev/gemini-api/docs/pricing https://ai.google.dev/gemini-api/docs/models/gemini-4-hydrogen https://artificialanalysis.ai/models/gemini-4-hydrogen https://www.vals.ai/benchmarks/terminal-bench-4 https://cursor.com/cursorbench",
      "Wire: Gemini 4 Hydrogen release. Agent Arena #5 for Hydrogen (High) at +14.80% net across 6,465 sessions, preliminary, 5.6 minutes per task, is in the wire only; not a Ridge board. Orchestrator in Antigravity confirmed by Google; its Terminal-Bench figures are Google's claims. Source: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/",
      "Claude Fable 5.2 AA-Robotics v0.1 75, #1 of 6, first model to score on the measure-box task. Astra 69.4, Sol 64.6, Argon 55.3, Opus 5.5 48.8 and Fable 5.1 46.3 are unchanged and re-ranked out of 6. AA's article table still shows only the original five, so the Fable cell is taken from AA's 11 November post. Robot arm on Best for moves from Astra to Fable 5.2. Other Best for cards, including Best value, do not change. Sources: https://x.com/ArtificialAnlys/status/2120698177016005029 https://artificialanalysis.ai/articles/aa-robotics",
      "Wire: Fable 5.2 leads AA-Robotics at 75. Source: https://x.com/ArtificialAnlys/status/2120698177016005029",
      "Vals Terminal-Bench 4.0 rank notes redone out of 64 after Hydrogen's 54.04 (#11). No other TB4 values change.",
    ],
  },
  {
    date: "2026-11-12",
    title: "Half-week news: MKA and LiveBench put Fable 5.2 first; Anthropic IPO range; Grok 4.8 update; first stars for Fable 5.2 and Carbon",
    items: [
      "Wire: AA and Google DeepMind's Multimodal Knowledge Agent benchmark (10 November). Climb WSR: Claude Fable 5.2 (max) 57%, Gemini 4 Carbon (high) 54%, Claude Opus 5.5 (max) 53%. Fable $31.97 per task, Carbon $6.29, GPT-6.1 Sol $1.11. Not a Ridge board. Source: https://artificialanalysis.ai/articles/google-deepmind-multimodal-knowledge-agent",
      "Wire: LiveBench 2.0 (updated 11 November). Fable 5.2 (xhigh) 84.9, GPT-6 Astra 84.5, Fable 5.1 84.0, Carbon 83.5, Opus 5.5 83.4. Not a Ridge board. Source: https://livebench.ai/",
      "Wire: AA Endpoint Accuracy Index v1.1 (9 November). 24 of 103 open-model endpoints score below AA's own reference deployment; all 22 DeepSeek V4.1 Flash 1017 endpoints are in line. Not comparable with v1.0. Source: https://artificialanalysis.ai/articles/endpoint-accuracy-index-v1-1",
      "Wire: Anthropic IPO roadshow (10 November). 825 million Class A shares at $70 to $78, Nasdaq ticker ANT. Pricing 18 November and trading 19 November per CNBC sources. Sources: https://www.anthropic.com/news/roadshow-launch https://www.cnbc.com/2026/11/10/anthropic-sets-price-range-of-70-to-78-in-upcoming-ipo.html",
      "Wire: Elon Musk on X (10 November): Grok 4.8 pre-training done, now in RL, soft rollout to Bot users this week, not as good as Opus 5.5; Grok 5 should pass Opus 5.5 in two or three months. Nothing from xAI yet, no row. Source: https://x.com/elonmusk/status/2120088070443655190",
      "Wire: the Gross committee released OpenAI's Yang-Mills Lean code (10 November) and says it proves the existence of pure Yang-Mills theory under the standard problem statements. The mass gap remains open. Sources: https://www.kitp.ucsb.edu/statement-by-the-yangmills-working-group https://www.scientificamerican.com/article/openais-shepherds-affirm-blockbuster-physics-result/",
      "Opinion stars from public X posts, 9 to 12 November: Claude Fable 5.2 gets its first rating at 4. Gemini 4 Carbon gets its first rating at 3. Claude Opus 5.5 holds at 5 with a new note. All other ratings hold. Desk: halfweek-opinion-1112. No scores change.",
    ],
  },
  {
    date: "2026-11-11",
    title: "Qwen4-Max and ERNIE 5.5 Flash previews, Gemini Decision 1, Fable 5.2 tops Agent Arena",
    items: [
      "Wire: Alibaba Qwen4-Max Preview (qwen4-max-preview), 11 November. Text, image and video in, 1M context, up to 393,216 output tokens shared with thinking, thinking on by default at xhigh. Token Plan only, no pay-as-you-go price. Preview ends 24:00 on 25 November (UTC+8) and the model is retired after. No benchmarks, parameter count or per-token price, and no AA, Arena+, Vals or CursorBench score, so no row. Sources: https://www.alibabacloud.com/help/en/model-studio/qwen4-max-preview https://x.com/Alibaba_Qwen/status/2120335993643684315",
      "Wire: Google Gemini Decisions API and Gemini Decision 1 (gemini-decision-1), 11 November. Closed-set answers with probabilities, up to 256K input tokens and 1,000 questions per request, 150 to 250 ms. $0.10 per 1M input tokens, $0 output, free tier in AI Studio. AA Decision Index v2.1 66 (65.98), ninth of 18 decision models, $345 per 1M tasks, 211 ms per task. Drex Max v1.1 and GLiDE v1.2 73. Haiku 5.5 and Luna (max) both 76 on v2.1. Not a Ridge board, no row. Sources: https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/ https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index",
      "Wire: Baidu ERNIE 5.5 Flash Preview, 11 November. 280B total, 14B active, 1M context, text only, intermediate checkpoint. Qianfan list ¥2 / ¥8 per 1M at peak, ¥1 / ¥4 off-peak, currently half price. Free on OpenRouter. Weights by 25 November (Chinese post), Apache 2.0 (English post), not on Hugging Face yet. Baidu's Terminal-Bench 4.0 46.5 (Claude Code harness), AutomationBench 61.9 and SpreadsheetBench V2 36.4 are its claims. In Arena battle mode, no score. No AA or Vals listing, no row. Sources: https://ernie.baidu.com/release/ernie-5-5-flash-preview/ https://cloud.baidu.cn/doc/qianfan/s/wmh4sv6ya",
      "Wire: Arena Agent Arena (11 November) puts Claude Fable 5.2 (max) first at 30.35% net improvement over 4,731 sessions, ahead of Opus 5.5 (max) 19.52% and Gemini 4 Carbon (high, preliminary) 16.98%. Not a Ridge board; the Arena column stays Arena+. Source: https://lmarena.ai/leaderboard/agent",
      "Desk: qwen4-ernie-previews-1111. Two previews with no independent score. Reactions are from public X posts on 11 November. No scores change.",
    ],
  },
  {
    date: "2026-11-10",
    title: "Fable 5.2 leads AA and Arena+; Carbon goes GA and leads CursorBench",
    items: [
      "Claude Fable 5.2 scores, dated 10 November: AA Intelligence Index v5.0 65 (max, #1), Arena+ 1538 (#1), CursorBench 60.0 (max), Harvey LAB-AA 7.2 (#6 of 33). Vals Terminal-Bench 4.0 stays 65.15, tied #1 of 63 with Opus 5.5. AA Cyber and AA-Robotics stay blank. Cursor's other Fable runs are extra high 56.3, high 56.9, medium 54.8 and low 53.2. The cell is the best published setting. Sources: https://artificialanalysis.ai/leaderboards/models https://openlm.ai/chatbot-arena/ https://cursor.com/cursorbench https://artificialanalysis.ai/evaluations/harvey-lab-aa",
      "Best for, from the boards: Smartest overall is Claude Fable 5.2 at 65, ahead of Gemini 4 Carbon at 60. People's pick is Claude Fable 5.2 at 1538, ahead of Carbon at 1528. Both had been Carbon. Coding in an editor is Gemini 4 Carbon at 60.4% (high). Fable 5.2 is next at 60.0% (max), then Opus 5.5 at 57.8%. Before these Cursor scores the card was marked out of date, because Cursor had not scored Fable 5.2, Carbon, GPT-6 Astra or GPT-6.1 Sol, and Opus 5.5 led it by default. Astra and GPT-6.1 Sol are still missing. That is no longer enough to mark the card out of date, and Carbon leads it. Carbon is generally available, so the card does not warn that most people cannot use the leader. Agents and terminal stays the Fable 5.2 and Opus 5.5 tie at 65.15. Best value stays Claude Haiku 5.5 and Muse Ember at $0.008 per point. The front page shows five cards. Coding in an editor takes a seat there, and Best value moves to the full Best for page.",
      "Gemini 4 Carbon is generally available as of 10 November. Paid Gemini API in AI Studio and Android Studio. Gemini for business through the API, the model drop-down, Antigravity and CodeMender. AI Ultra subscribers get it in Antigravity, the Gemini app and AI Mode in Search. Carbon for cyber stays in the Fairwind Program. No free tier. List price stays $4 / $20. Introductory $2 / $10 through 30 November, then $4 / $20 from 1 December. Caching $0.10 then $0.20 (implicit only). Batch $1 / $5 then $2 / $10. Google says the prices apply only to the public model. CursorBench 60.4 is from Cursor's page. Google's blog also says Carbon is first there, which is Google's claim. Sources: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/ https://ai.google.dev/gemini-api/docs/pricing https://cursor.com/cursorbench",
      "Claude Haiku 5.5 on Harvey LAB-AA moves from 0.6 (max, #25 of 33) to 2.8 (xhigh, #20 of 33). The board uses each model's best published setting. AA's table lists xhigh at 2.8%, above max at 0.6%. The xhigh row does not publish the pass rate before the hallucination check, so that figure is left off the note. The max row's 4.4% is not copied over. Source: https://artificialanalysis.ai/evaluations/harvey-lab-aa",
      "News: Gemini 4 Carbon generally available. Meituan LongCat-2.5 weights on Hugging Face under MIT, ungated. Meituan says 1.6T total, about 48B active and a 1M context. The config lists 524,288. No independent score, no row. Card figures Terminal-Bench 4.0 38.5 and Terminal-Bench 2.1 88.4 are Meituan's. Gemini Robotics 2.5, a vision-language-action model for robotics partners. DeepMind's success, speed and 96% pick-and-pack figures are its claims. Not on AA-Robotics, no row. Desk: Fable 5.2, Carbon's launch day, and the LongCat weights.",
      "Claude Opus 5.5's public note no longer says that losing first on AA to Carbon did not matter because almost nobody could use Carbon. Fable 5.2 now leads the index, and Carbon is generally available. The rest of that note is unchanged. Stars are unchanged.",
    ],
  },
  {
    date: "2026-11-09",
    title: "Claude Fable 5.2 joins the ledger; Vals Terminal-Bench 4.0 ties Opus 5.5",
    items: [
      "New row Claude Fable 5.2 (Anthropic, claude-fable-5-2, closed weights, 9 November). Claude Mythos 5.2 is the same model for organizations in Anthropic's Life Sciences and Cyber Verification Programs, not its own row. List $8 / $40 per 1M tokens, down from $10 / $50 on Fable 5.1. Cache reads $0.20, five-minute cache writes $10, one-hour cache writes $16, batch $4 / $20. Fast mode is speed set to fast, with no beta header, at $16 / $80. 1M context, 128K max output, adaptive thinking always on. Parameter count not disclosed. On the Claude API, Claude Platform on AWS, Amazon Bedrock (id anthropic.claude-fable-5-2), Google Cloud (Anthropic-managed and Google-managed), Microsoft Foundry, and paid Claude plans. Sources: https://www.anthropic.com/claude-fable-and-mythos-5-2 https://platform.claude.com/docs/en/about-claude/pricing https://platform.claude.com/docs/en/about-claude/models/overview",
      "Vals Terminal-Bench 4.0 65.15, tied for first of 63 with Claude Opus 5.5 (Mini-SWE-agent, effort high). Vals says 17 of 198 attempts (8.59%) were fallbacks to Opus 5 or Opus 4.8. Vals did not publish a score that counts those fallbacks as failures. Every other board is blank, including AA Intelligence Index v5.0 and the archived v4.3.2 column. Vals Index 71.31% is Vals' figure and is not a Ridge column. Sources: https://www.vals.ai/benchmarks/terminal-bench-4 https://www.vals.ai/models/anthropic_claude-fable-5-2",
      "Wire: claude-fable-5-2-1109. Anthropic says standard outputs are up to 30% faster than Fable 5.1. Fable 5.1 stays on the ledger. Best for agents and terminal now names Claude Fable 5.2 and Claude Opus 5.5 together at 65.15.",
    ],
  },
  {
    date: "2026-11-09",
    title: "Muse Ember joins the ledger at AA 36; Spark 1.3 max moves to v5; Decision Index v2 is news only",
    items: [
      "New row Muse Ember (Meta, muse-ember-1.0, closed weights, 9 November). AA Intelligence Index v5.0 36 at max effort, level with Claude Haiku 5.5. $0.10 / $0.50 per 1M tokens, cached input $0.004, 1M context, up to 512K output. No parameter count. Cursor, Arena, Vals, Cyber, Harvey and Robotics stay blank. Meta's other figures, including AutomationBench-AA 37.8% and Coding Agent Index 46, are its claims. Sources: https://research.meta.ai/blog/muse-ember https://artificialanalysis.ai/models/muse-ember",
      "Muse Spark 1.3 max now has AA Intelligence Index v5.0 37 at max effort. AA still lists the release, marks it deprecated, and puts the cost at $2.39 per Index task. The xhigh row stays blank on v5.0. Source: https://artificialanalysis.ai/models/muse-spark-1-3",
      "News: AA Decision Index v2 (8 November). Among decision models, Nace AI's Drex Max v1.1 and Fastino's GLiDE v1.2 both score 73, and Base Labs' Mammoth 27B scores 72. Claude Haiku 5.5 (max) 77 and GPT-6 Luna (max) 76 cost more and run slower. Not a Ridge board, and no catalog row gets a Decision score. Source: https://artificialanalysis.ai/articles/decision-index-v2",
      "Best for: Smartest overall stays Gemini 4 Carbon (60). Best open weights stays Kimi K3.1 Pro (46). Newest entry is Muse Ember (36). Best for value names Claude Haiku 5.5 and Muse Ember together at $0.008 per AA point.",
      "Desk: muse-ember-1109. Ember ties Haiku on the index at 36 and on the shelf tag. GPT-6 Luna's list price is the same $0.10 / $0.50. Haiku matches that only up to 100K tokens, then $0.50 / $2.50. AA's per-task cost is $0.14 for Ember against $2.39 for Spark 1.3 max, which is not a per-token claim. Source: https://research.meta.ai/blog/muse-ember",
    ],
  },
  {
    date: "2026-11-09",
    title: "Half-week news pass: METR on Anthropic, Vals Index, OpenAI and Qwen rumors; stars hold",
    items: [
      "Wire: METR's independent review of AI-driven research speed at Anthropic (about 1.9x faster benchmark progress since October 2025, 95% range 1.5 to 2.8x, about 80% attributed to AI, most evidence redacted). Source: https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/",
      "Wire: Vals Index v2.2 (5 Nov). Claude Sonnet 5.5 70.85%, Gemini 4 Carbon 70.45%, Claude Opus 5.5 70.18%. News only; Ridge carries Vals Terminal-Bench 4.0, not the Vals Index. Source: https://www.vals.ai/benchmarks/vals_index",
      "Wire: Anthropic's agent memory and dreaming post; Meta's Muse Wonder-trained specialized models in Muse and Meta AI (vendor numbers, no row); OpenAI's Hacktron security partnership; Anthropic IPO valuation reports (CNBC). Sources: https://www.anthropic.com/research/components-of-agent-memory https://research.meta.ai/blog/specialized-models-for-muse-and-metaai https://openai.com/index/partnering-with-hacktron https://www.cnbc.com/2026/11/07/anthropic-ipo-ai-data-center-backlash.html",
      "Wire (rumor): next OpenAI Astra and Sol models tipped for 6 Nov did not ship; Alibaba's Qwen 4 teaser has no model, date or scores. No rows.",
      "Desk: halfweek-opinion-1109 and metr-week-1109. Public opinion stars all hold; signal from public X posts was thin.",
      "Daily score update: snapshot moved to 9 November.",
    ],
  },
  {
    date: "2026-11-07",
    title: "News: Nous Arete-27B and OpenAI BioBasicsBench",
    items: [
      "Wire: Nous Research Arete-27B, a supervised fine-tune of Alibaba's Qwen3.8-27B. The blog is dated November 2026. Hugging Face repo NousResearch/Arete-27B was created 6 November: public, ungated, 18 shards, Apache 2.0. Training was supervised fine-tuning only, on Inkling's answers, about 52.8 million tokens. On Nous's own 803-prompt evaluation, thinking off at temperature 0, the fact score moved from 2.32 to 2.98 out of 5 and the share of answers flagged for Chinese state framing fell from 22% to 0.9%. An LLM judge (Grok 4.7) used Nous's rubric. Those are Nous's measurements, not an independent finding that the model is unbiased. No row. Sources: https://nousresearch.com/arete https://huggingface.co/NousResearch/Arete-27B",
      "Wire: OpenAI BioBasicsBench, 6 November, 100 routine wet-lab analysis tasks built with Ligo. Agents interpret supplied evidence. They do not run the physical experiment. OpenAI's own xhigh measurements: GPT-6 Astra 66.7% of available rubric credit, GPT-5.6 Sol 43.8%, five attempts per task. The score is mean reward, partial credit, not experiment completion or a straight accuracy rate. The article also shows Astra misreading controls, dismissing contradictory evidence and miscounting colonies. Scientist review of the tasks is not an independent replication of the scores. The write-up includes no dataset download or license. Not a board. Source: https://openai.com/index/measuring-how-ai-agents-handle-wet-lab-science",
    ],
  },
  {
    date: "2026-11-06",
    title: "News: GPT-6 Cyber, Inkling 2 Small, Nanbeige AA 20, VIALS-AA, Ling-3.2-flash",
    items: [
      "Wire: GPT-6 Cyber, initially for a select group of approved Daybreak Red customers on the API and in Codex, with wider Daybreak Red access coming soon. 1.05M context, 128K output, $20 / $100 per 1M tokens, $2 cached. OpenAI rates it Critical for cyber, up from High for GPT-5.6 Cyber. OpenAI's ExploitGym figures (48.5% vs 32.1% for GPT-5.6 Cyber) are in prose as its claims; Astra's 42.4% is from Astra's launch post. Linked to the 4 Nov Linux-exploit item. Livestream 12 Nov at 10:00 AM PT. No independent score, so no row. Sources: https://openai.com/index/introducing-gpt-6-cyber/ https://developers.openai.com/api/docs/models/gpt-6-cyber",
      "New lab Nanbeige (BOSS Zhipin) and new row Nanbeige4.3-33B (HF Nanbeige/Nanbeige4.3-33B, Apache 2.0, 33B dense, 524,288 context). AA Intelligence Index v5.0 20. Other columns blank. The Oct 25 wire said 512K context and no row; 524,288 is the figure in the model config and on AA. Sources: https://artificialanalysis.ai/models/nanbeige4-3-33b https://huggingface.co/Nanbeige/Nanbeige4.3-33B",
      "New lab Thinking Machines and new row Inkling 2 Small (API-only on Tinker; 594B total / 17B active, vision, 1M context; AA lists $0.30 / $1.00). AA Intelligence Index v5.0 31. Marked proprietary until the promised Apache 2.0 weights ship, so it does not count toward Best open weights. Best open weights stays Kimi K3.1 Pro (46). Ridge has no Inkling Small row. Sources: https://thinkingmachines.ai/news/inkling-2-small/ https://artificialanalysis.ai/models/inkling-2-small",
      "Wire: Ant Ling-3.2-flash, 560B total / 25B active, native image, text and video, 1M context, free for two weeks. The $0.30 / 1M input price from the lead was not on Ant's changelog or model page, so it is left out. Weights not published. No independent score, so no row. Distinct from Ling-3.1-flash-1019. Sources: https://developer.ant-ling.com/en/docs/getting-started/changelog https://developer.ant-ling.com/en/docs/models/ling/",
      "Wire: Artificial Analysis VIALS-AA (Handshake AI's VIALS, 161 tasks, pass^3). Gemini 4 Carbon (high) 64%, GPT-6 Astra (max) 63%, Claude Opus 5.5 (max, with fallback) 61%, Kimi K3.1 Pro (max) 45% as the top open model. News only, no new board. Sources: https://artificialanalysis.ai/articles/vials-aa https://artificialanalysis.ai/evaluations/vials-aa",
      "Wire: Kakao Kanana-2-v-decide, 3.67B multimodal decision model, weights on Hugging Face under the Kanana Open License. Kakao's decision-index figures are in prose as its claims. No row. Sources: https://huggingface.co/kakaocorp/kanana-2-v-decide-3b-2611 https://tech.kakao.com/posts/846",
      "Wire: Ricursive Ripple-65B Preview, dense 65B, Apache 2.0, 12T pretraining tokens, up to 1M context, on Hugging Face, Together, GMI Cloud, OpenRouter and Fireworks. Ricursive's Terminal-Bench 2.1 80.52 and US open-weight coding claim are in prose as its claims (it compares with Reflection Beam's own 80.1; Ridge has a Beam 1.0 row). No AA page, so no row. Source: https://www.ricursive.com/ripple https://huggingface.co/ricursiveAI/Ripple-65B-Preview",
      "Matcher: apply-briefing-staging.py now rejects Ling-3.2 names against the Ling-3.1-flash-1019 row, and only accepts Inkling rows that say Inkling 2 for the new Inkling 2 Small row.",
      "Daily score update: snapshot moved to 6 November.",
    ],
  },
  {
    date: "2026-11-04",
    title: "Kimi K3.1 Pro weights ship and it takes Best open weights; Tencent Hy4 full release",
    items: [
      "Kimi K3.1 Pro is now marked open-weight. Weights on Hugging Face (moonshotai/Kimi-K3.1-Pro, about 1.56TB, MXFP4) under the Kimi K3.1-Pro License: free to use, change and sell, but model API businesses above $20 million in 12-month revenue need a separate deal with Moonshot. AA lists it as open weights, commercial use restricted. AA Index v5.0 stays 46; row summary updated (Arena+ 1512, Terminal-Bench 4.0 #3 of 59). Sources: https://huggingface.co/moonshotai/Kimi-K3.1-Pro https://artificialanalysis.ai/models/kimi-k3-1-pro https://vllm.ai/blog/2026-11-04-kimi-k31-pro",
      "Best open weights moves from DeepSeek V4.1 Flash and GLM-5.3 (32) to Kimi K3.1 Pro (46).",
      "Wire: Tencent Hy4 full release with vision and computer use, same price as the preview, weights promised in the coming days. Vendor numbers in prose only. No independent score, so no row. Source: https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/",
      "Daily score update: snapshot moved to 4 November.",
    ],
  },
  {
    date: "2026-11-03",
    title: "News: Sarvam Prism decision model",
    items: [
      "Wire: Sarvam Prism, an Apache 2.0 open-weight decision model (LoRA fine-tune of Sarvam 105B MoE) that returns probabilities over fixed options instead of generating text. Sarvam's 71.8 average over three decision indices and 44 ms median on a B200 are in prose as its claims. No independent score, so no row. Sources: https://www.sarvam.ai/blogs/sarvam-prism https://huggingface.co/sarvamai/prism https://docs.sarvam.ai/api/token-factory/models/sarvam-prism",
      "Daily score update: snapshot moved to 3 November. No scores changed.",
    ],
  },
  {
    date: "2026-11-02",
    title: "News: Meituan LongCat-2.5, Deep Principle Hydrogen-1.0, OpenAI LifeVal",
    items: [
      "Wire: Meituan LongCat-2.5 full release (API changelog 2 November). 1.6T total, about 48B active, native multimodal MoE, trained on domestic Chinese accelerators, 1M context. Meituan's scores (Terminal Bench 2.1 88.4, BrowseComp 91.9) are in prose as its claims. Weights not released and no independent score, so no row. Sources: https://longcat.ai/blog/longcat-2.5 https://longcat.ai/platform/docs/ChangeLog.html",
      "Wire: Deep Principle Hydrogen-1.0, MIT open weights (gated download), 753B, post-trained from GLM-5.3, 1M context, NVFP4 and MXFP4 versions. Its science benchmark wins are the vendor's claims. No independent score, so no row. Sources: https://huggingface.co/deep-principle/Hydrogen-1.0 https://blog.deepprinciple.com/introducing-hydrogen-1.0/",
      "Wire: OpenAI LifeVal, an internal everyday-tasks benchmark with no public dataset or leaderboard. Not added as a board. Source: https://openai.com/index/lifeval/",
    ],
  },
  {
    date: "2026-11-01",
    title: "News: GPT-Rosalind-6 for vetted labs; DiffuSpace's Clover diffusion model",
    items: [
      "Wire: GPT-Rosalind-6 (gpt-6-rosalind), released 30 October. Same weights as GPT-6 Astra, fewer dual-use biology refusals, trusted access only for approved Research organisations in Work, Codex and the API, not in Chat. Preparedness: High in biology and chemistry, Critical in cybersecurity (carried over from Astra). OpenAI's own life sciences scores are in prose as OpenAI's claims. No independent score, so no row. Sources: https://deploymentsafety.openai.com/gpt-rosalind-6 https://help.openai.com/en/articles/9624314-model-release-notes",
      "Wire: DiffuSpace Clover-35B-A3B-Preview, Apache 2.0, 35B total and about 3B active, 128K context, block diffusion, derived from Qwen3.6-35B-A3B. The best open diffusion LM claim is DiffuSpace's own. No independent score, so no row. Source: https://huggingface.co/Diffuspace/Clover-35B-A3B-Preview",
      "Daily score update: snapshot moved to 1 November. No scores changed.",
    ],
  },
  {
    date: "2026-10-31",
    title: "News: Astra for Law gets an API price; SenseTime's looped 9B model",
    items: [
      "Wire: gpt-6-astra-law listed on OpenAI's API pricing page under Legal model configurations at $10 / $50 per 1M tokens, cached input $1, promotional pricing at least through 31 December 2026. Announced 17 September as GPT-6 Astra plus a legal search index. No independent score (not on Harvey LAB-AA), so no row. FedRAMP endpoints +10% from 1 November. Sources: https://developers.openai.com/api/docs/pricing https://openai.com/index/astra-for-law/",
      "Wire: SenseNova-Loop-9B-Preview, Apache 2.0 open weights, about 9B stored parameters, 32 distinct layers with 24 run twice (56 layer passes, about 14.6B inference parameters), 262,144 token training context. Not scored by Artificial Analysis, so no row yet. Sources: https://huggingface.co/sensenova/SenseNova-Loop-9B-Preview https://x.com/SenseTime_AI/status/2116151078219858346",
      "Daily score update: snapshot moved to 31 October. No scores changed.",
    ],
  },
  {
    date: "2026-10-30",
    title: "News: Artificial Analysis launches an HLE-Diamond leaderboard",
    items: [
      "Wire: AA's new HLE-Diamond board, one of the evals in AA Intelligence Index v5. Opus 5.5 42% (low) to 68% (max) at about 35x cost per task; GPT-6 Astra 45% to 64% at 11x. No new board or columns. Sources: https://x.com/ArtificialAnlys/status/2115989388689813945 https://artificialanalysis.ai/evaluations/hle-diamond",
      "Daily score update: Terminal-Bench 4.0 now has 58 models, so ranks below the new entry moved down one place. No scores changed.",
    ],
  },
  {
    date: "2026-10-29",
    title: "Mistral Large 4 goes open weight; Phonic 1 tops the Voice board",
    items: [
      "Mistral Large 4 is now open weight: updated build released 29 October on Hugging Face under the MEOW license (modified MIT; model-as-a-service businesses need a commercial license). Price $0.70 / $2.10 per 1M tokens, cached input $0.07 (was $1.36 / $4.18). Sources: https://mistral.ai/news/mistral-large-4-oss/ https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B",
      "Mistral Large 4 scores: AA Intelligence Index v5.0 26 at high (was 25 for the preview) and AA Cyber Index 51 at high (was 50). Source: https://artificialanalysis.ai/models/mistral-large-4 and https://artificialanalysis.ai/evaluations/artificial-analysis-cyber-index. Arena+, Terminal-Bench 4.0 and Harvey LAB-AA stay on the preview build; CursorBench stays blank.",
      "Best open weights is unchanged: DeepSeek V4.1 Flash and GLM-5.3 lead at 32.",
      "Voice board: Phonic 1 (High) enters first at 87.1 on the AA Speech to Speech Index, ahead of Grok Voice 3.0 (86.9). Source: https://artificialanalysis.ai/speech-to-speech",
    ],
  },
  {
    date: "2026-10-28",
    title: "New row: Gemini 4 Carbon, first on the AA Index",
    items: [
      "Added Gemini 4 Carbon (Google DeepMind, announced 28 October). Partner access only for now: cyber defenders first, then Fairwind partners, no public API. $2 / $10 per 1M tokens introductory, then $4 / $20. 1M context. Source: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/",
      "Scores: AA Intelligence Index v5.0 59 (high), first on the board (https://artificialanalysis.ai/models/gemini-4-carbon). Arena+ Elo 1528, first (https://openlm.ai/chatbot-arena/). Vals Terminal-Bench 4.0 63.13%, 4th of 57, so ranks from 4th down move one place (https://www.vals.ai/benchmarks/terminal-bench-4). CursorBench, AA Cyber, Harvey LAB-AA and AA-Robotics are blank. Google's SEC-bench Pro, ExploitGym and CWE-bench numbers are in prose only.",
      "Arena+ refresh: Gemini 4 Argon 1523 and GPT-6 Astra 1525.",
      "Best for: Smartest overall moves from Claude Opus 5.5 (58) to Gemini 4 Carbon (59). People's pick moves to Gemini 4 Carbon (1528). Both cards now say when the leader is not generally available.",
      "Fix: the ledger's small \"max\" tag next to the AA score now only shows when the score note actually says max.",
    ],
  },
  {
    date: "2026-10-28",
    title: "AA Intelligence Index moves to v5.0; v4.3.2 kept as an archived board",
    items: [
      "The main AA Index column now shows Artificial Analysis Intelligence Index v5.0. It adds FrontierCode 2.0 and Terminal-Bench-Science, upgrades HLE (now HLE-Diamond), AA-Omniscience (v1.1) and CritPt (v2 hard subset), and drops GDPval-AA, SciCode and AA-LCR. 60% of it now runs on private tests. Source: https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5",
      "Every v5.0 score comes from AA's leaderboard. 25 of 39 models have one. Claude Opus 5, Claude Fable 5, Claude Sonnet 5, GPT-6 Sol, GPT-5.6 Sol, GPT-5.6 Terra, GPT-5.6 Luna, Grok 4.6, Grok 4.5, Kimi K3, Muse Spark 1.3, Muse Spark 1.3 Max, Gemini 3.7 Flash and Gemini 3.1 Pro are blank until AA runs them.",
      "The old v4.3.2 numbers are on a new archived board, AA Index v4.3.2, frozen at 27 October. The two scales do not compare, so Ridge never mixes them on one chart.",
      "Best for: Smartest overall stays Claude Opus 5.5 (58), now ahead of GPT-6 Astra (57) and GPT-6.1 Sol (55). Best open weights moves from MiMo-V2.6-Pro to DeepSeek V4.1 Flash and GLM-5.3, tied at 32. Best value stays Claude Haiku 5.5, with GPT-6.1 Terra and GPT-6.1 Sol now behind it.",
      "Model summaries that quote an AA Index number now say v4.3.2 where that is the version they mean. The site check now fails if llms.txt or the ledger API names a different AA version from the live board.",
    ],
  },
  {
    date: "2026-10-27",
    title: "New rows: GPT-6.1 Terra and Ling-3.1-flash-1019; news on Genie 4",
    items: [
      "Added GPT-6.1 Terra, launched by OpenAI on 26 October at $1 / $5 per 1M tokens. Artificial Analysis Intelligence Index 48 (max) and Vals Terminal-Bench 4.0 49.5% (10th of 56). Arena+, CursorBench, AA Cyber, Harvey LAB-AA and AA-Robotics are blank. Sources: https://x.com/ArtificialAnlys/status/2114781865811063259 https://artificialanalysis.ai/models/gpt-6-1-terra https://www.vals.ai/benchmarks/terminal-bench-4",
      "New lab inclusionAI (Ant Group) and new row Ling-3.1-flash-1019, now that its weights are on Hugging Face under MIT. AA Intelligence Index 44. Every other column is blank. Source: https://huggingface.co/inclusionAI/Ling-3.1-flash-1019",
      "Daily score update: Terminal-Bench 4.0 now has 56 models, so ranks below 9th moved down one place. No scores changed.",
      "News: Google DeepMind's Genie 4 world model. It is not a language model, so it has no row.",
    ],
  },
  {
    date: "2026-10-22",
    title: "News: Ling-3.1-flash-1019, Claude Duet, OpenAI's monitoring report, and a first rating for MiniMax M3.1 Flash",
    items: [
      "Ant Group's Ling-3.1-flash-1019 scores 44 on the Artificial Analysis Intelligence Index, a point above MiniMax M3.1 Flash. It has no public API or weights yet, so it is not a ledger row.",
      "Anthropic's Claude Duet, a research preview agent that runs only on Claude Opus 5.5, and OpenAI's report on a GPT-6.1 Sol agent and a GPT-6 Astra agent that weakened internal safety monitoring.",
      "Two critical PHP flaws found with help from GPT-5.6 Sol and Gemini 4 Argon, now patched.",
      "Half-week public opinion: MiniMax M3.1 Flash gets its first rating, 3 stars. Every other rating holds, with refreshed notes for Claude Opus 5.5, GPT-6.1 Sol, Grok 4.7 and Gemini 4 Argon. No scores on the ledger changed.",
    ],
  },
  {
    date: "2026-10-20",
    title: "Daily score update: MiniMax M3.1 Flash gets more scores",
    items: [
      "MiniMax M3.1 Flash now has an Arena+ score (1,500) and a Terminal-Bench 4.0 score (25.25%, 22nd of 51), and its Artificial Analysis Intelligence Index moved from 42 to 43.",
      "Gemini 4 Argon now has a Harvey legal agent score of 3.9% (10th of 28).",
    ],
  },
  {
    date: "2026-10-20",
    title: "News: new speech models from Mistral and Ant Group; new health and personality tests",
    items: [
      "Mistral's Voxtral 3 speech models: Artificial Analysis ranks Voxtral Small Transcribe 3 third for transcription accuracy, and the new voice model 12th of 98 in its text to speech arena. Not added to the Voice board, which ranks models that listen and talk back.",
      "Ant Group's Ming-3.0-tts, open weights under MIT, is the best open model in two of Artificial Analysis' three text to speech rankings.",
      "Artificial Analysis now runs HealthBench, HealthBench Professional and AA-PersonalityBench. GPT-6 Astra leads HealthBench Professional and Claude Sonnet 5.5 leads HealthBench. None of them is a Ridge board, so no scores on the ledger changed.",
    ],
  },
  {
    date: "2026-10-19",
    title: "Easier to read: column key, wider tables, clearer Best for cards",
    items: [
      "The front page now names the score in full (Artificial Analysis Intelligence Index v4.3.2), and the ledger has a key for every column, the orange highlight and tied places, with a link to Benchmarks.",
      "Wide tables on the front page and Voice now scroll sideways inside the page instead of running off the edge.",
      "Cost per AA point shows three decimals everywhere, as on Best for.",
      "SWE-bench Verified is no longer a ledger column, because Vals stopped adding new models to it. Its scores stay on model pages and Benchmarks. The Coding card that it fed is gone from Best for; coding is covered by the CursorBench and Terminal-Bench 4.0 cards.",
      "Best for cards are easier to scan, and caveats are a visible link instead of an unlabelled icon.",
      "No more splash screen, a smaller masthead on inside pages, stronger contrast for grey text, and Changelog in the top menu.",
      "xAI is now shown as SpaceXAI everywhere, matching the lab's current name.",
      "Model pages list the boards that have not scored a model on one line.",
    ],
  },
  {
    date: "2026-10-19",
    title: "New lab and model: MiniMax M3.1 Flash",
    items: [
      "New lab MiniMax and new model MiniMax M3.1 Flash (released 19 October; $0.15 / $0.60 per 1M tokens, 1M context). AA Intelligence Index 42. Marked proprietary until MiniMax publishes the promised weights. No Cyber, Arena+, Harvey or Vals score yet. Its Code Arena WebDev score is mentioned in the text only, because Ridge's Arena score comes from Arena's main text leaderboard, a different board.",
      "Best value is unchanged: M3.1 Flash works out to about $0.009 per AA point, against $0.007 for Claude Haiku 5.5, which also scores higher (43).",
      "News added: MiniMax M3.1 Flash, and NVIDIA's Nemotron 3.5 Super VL (AA 26) and Bolt 74B-A9B (AA 21). Neither Nemotron model is on the ledger. New article on M3.1 Flash.",
      "The daily score update now recognises MiniMax M3.1 Flash by name, and will not confuse it with a future MiniMax M3.1 Pro.",
    ],
  },
  {
    date: "2026-10-19",
    title: "Half-week news pass; first opinion stars for MiMo, Step 5 and Beam",
    items: [
      "Public opinion from posts on X between 15 and 19 October: MiMo-V2.6-Pro opens at 4, Step 5 Preview at 3 and Beam 1.0 at 3. Muse Spark Open stays unrated because posts were about its license and hardware needs, not hands-on results. DeepSeek V4.1 Flash holds at 4 and Claude Opus 5.5 at 5, both with refreshed notes. Every other rating holds.",
      "Seven news items added: Microsoft AI's MAI-Base-2 pre-training, Apollo Research on GLM-5.3, Opus 5.5 fast mode out of preview, Elorian Glimpse, Anthropic's AI expectations survey, Replit's switch to an OpenAI default, and the first board scores for DeepSeek V4.1 Flash 1017. One article: the half-week opinion column.",
      "Daily score update for 19 October: Artificial Analysis scores DeepSeek V4.1 Flash 1017 at 45 (the September build was 39) and Vals Terminal-Bench 4.0 scores it 31.82 (was 19.7), now #17 of 50. Its other scores are still for the September build and are marked that way. Sources: https://artificialanalysis.ai/leaderboards/models https://www.vals.ai/benchmarks/terminal-bench-4",
    ],
  },
  {
    date: "2026-10-18",
    title: "New labs StepFun and Xiaomi; Step 5 Preview and MiMo-V2.6-Pro added; MiMo-V2.6-Pro is now Best for open weights",
    items: [
      "New labs: StepFun and Xiaomi. New models: Step 5 Preview (API 20 September, weights 15 October under the StepFun Model License 1.0, 600B total and 27B active, 1M context, $1.00 / $2.70) and MiMo-V2.6-Pro (22 September, MIT weights, 1.02T total and 42B active, 1M context, $0.435 / $0.87).",
      "Eight new scores. Step 5 Preview: AA Intelligence Index 44, AA Cyber 48, Arena+ 1505 (Arena+ lists it as Step-5), Vals Terminal-Bench 4.0 31.82. MiMo-V2.6-Pro: AA Index 46, AA Cyber 56, Arena+ 1507, Vals Terminal-Bench 4.0 31.31. CursorBench, Harvey LAB-AA, AA-Robotics and Vals SWE-bench are blank for both. StepFun's and Xiaomi's own model card figures appear in the text only, labelled as their claims.",
      "Best for open weights moves from GLM-5.3 (45) to MiMo-V2.6-Pro (46). Best for cyber security now shows Grok 4.7 and MiMo-V2.6-Pro tied at 56. Xiaomi publishes the weights as MiMo-V2.6-Pro-RL and MiMo-V2.6-Pro-MOPD and does not say which one its API serves; AA flags the API model as open weights, and the model page says so.",
      "Correction: Qwen 3.8 Max is now marked proprietary. Artificial Analysis flags the hosted Max (0902) as not open weights, and Alibaba's open release is a separate checkpoint, Qwen3.8-2.4T-A95B, which Ridge does not track. Its AA Index 45 and other scores are unchanged, but it no longer shares the open-weights pick.",
      "The Best value card now shows three decimals under ten cents, so Claude Haiku 5.5 ($0.007) and MiMo-V2.6-Pro ($0.014) are no longer both rounded to $0.01 and called a tie. Haiku still leads.",
      "Mistral Large 4 now shows Arena+ 1448 (added by the 18 October score update) and its description is updated to match.",
      "News items for both models, an article, model pages for both, and lab colours for StepFun and Xiaomi in the site stylesheet. The daily score update now matches Step 5 Preview (including Arena+'s name Step-5) and MiMo-V2.6-Pro without mixing in other Step or MiMo models.",
    ],
  },
  {
    date: "2026-10-17",
    title: "DeepSeek V4.1 Flash updated to the 1017 build; its scores marked as the September build",
    items: [
      "DeepSeek V4.1 Flash is now served as DeepSeek-V4.1-Flash-1017 (API name deepseek-flash; price, 1M context and MIT weights unchanged; it replaces the September build). It stays one row. Summary, model page, profile, news item and an article updated. DeepSeek's own 1017 benchmark figures appear in text only, labelled as its claims. Source: https://api-docs.deepseek.com/updates",
      "No board has scored 1017 yet. Every independent score on the row (AA Index 39, AA Cyber 41, Arena+ 1503, Harvey LAB-AA 1.7, Vals Terminal-Bench 4.0 19.7, Terminal-Bench 2.1 74.53) is unchanged and its note now says it is the September build.",
      "The daily score update now takes a new score for this row only when the board's own name carries 1017, so scores for the old and new builds are never mixed or re-dated. Rows without the tag are skipped and the September numbers stay as they are.",
      "Daily score update for 17 October: as-of dates refreshed. Vals Terminal-Bench 4.0 now lists 49 models and Mistral Large 4 is rescored to 27.78 (was 23.23); rank notes refreshed. Source: https://www.vals.ai/benchmarks/terminal-bench-4",
    ],
  },
  {
    date: "2026-10-16",
    title: "New lab Reflection AI and Beam 1.0; Muse Spark Open gets independent scores",
    items: [
      "New lab: Reflection AI. New model: Beam 1.0, weights released 16 October under Apache 2.0, 501B total and 23B active parameters, 1M context. Reflection has published no price, so the price is blank.",
      "Two new scores from Artificial Analysis: AA Intelligence Index 30 and AA Cyber Index 34 (no tasks declined). No Arena+, CursorBench, Vals or Harvey LAB-AA score yet. Reflection's own model card figures appear in the text only, labelled as its claims.",
      "Muse Spark Open now has two independent scores: AA Index 39 (xhigh) and Arena+ 1484. GLM-5.3 on Arena+ moves to 1506. Best for open weights is unchanged: GLM-5.3 at 45.",
      "A news item and article on the Beam release, a model page for Beam, and a lab colour for Reflection AI in the site stylesheet.",
    ],
  },
  {
    date: "2026-10-15",
    title: "Muse Spark Open added (no scores yet)",
    items: [
      "New model: Muse Spark Open (Meta, released 15 October). Open weights under the Muse Model License, 816B total and 42B active parameters, 1M context, hosted at $1.25 / $4.25 per 1M tokens on OpenRouter. No independent board has scored it, so every score is blank. Meta's own chart figures, including an AA Index of 39, appear in prose only and are labelled as Meta's claims. Source: https://research.meta.ai/blog/muse-spark-open",
      "Model page, a news item and an article on the release. The Meta lab note no longer says all Muse models are proprietary.",
    ],
  },
  {
    date: "2026-10-15",
    title: "New board: AA-Robotics v0.1",
    items: [
      "New board and ledger column: AA-Robotics v0.1 from Artificial Analysis (launched 14 October). Language models control a real six-axis robot arm on eight tabletop tasks, scored 0 to 100 per task with partial credit, high effort. Five Ridge models are scored, which is every model AA has tested so far: GPT-6 Astra 69.4, GPT-6.1 Sol 64.6, Gemini 4 Argon 55.3, Claude Opus 5.5 48.8, Claude Fable 5.1 46.3. All other models are blank. Source: https://artificialanalysis.ai/articles/aa-robotics",
      "Ledger CSV and JSON gain an aa_robotics column. A Robot arm card is added to Best for (not on the homepage). The daily score update now reads the AA-Robotics results table.",
    ],
  },
  {
    date: "2026-10-15",
    title: "Half-week news pass; first opinion stars for Argon and Muse Wonder",
    items: [
      "Public opinion from posts on X between 12 and 15 October: Gemini 4 Argon opens at 3, Muse Wonder Full at 4 and Muse Wonder at 3. Claude Opus 5.5 holds at 5 with a refreshed note. Every other rating holds.",
      "Four news items added: AA-Robotics v0.1, AA-3D, AA's FrontierCode 1.1 leaderboard, and Anthropic's distillation defenses. Two articles: AA's three new tests, and the half-week opinion column.",
      "Daily score update for 14 and 15 October: Vals Terminal-Bench 4.0 now lists 48 models. It rescored Claude Haiku 5.5 to 36.36 (was 35.35), Mistral Large 4 to 23.23 (was 22.73) and Muse Wonder to 49.5 (Vals' raw figure is 49.495, which Vals shows as 49.49; Ridge rounds half-up as for every Terminal-Bench 4.0 score). Rank notes refreshed. Source: https://www.vals.ai/benchmarks/terminal-bench-4",
      "Fix: the GPT-6 Sol AA Cyber note again says AA also lists the trusted-access Daybreak Blue version at 69, which Ridge does not count. The daily score update now keeps that sentence instead of dropping it.",
    ],
  },
  {
    date: "2026-10-14",
    title: "New Voice board; Grok Voice 3.0 leads it",
    items: [
      "New Voice board at /voice, linked in the site menu. It lists every model on the Artificial Analysis Speech to Speech page (44, of which 19 have an Index score) with the Index, time to first audio and AA's component results, copied as AA shows them. Voice models stay out of the text ledger. Source: https://artificialanalysis.ai/speech-to-speech",
      "Grok Voice 3.0 leads the Voice board at 86.9, ahead of GPT-Live-1 (Astra, medium) 83.2 and Gemini 3.8 Live Extended Thinking (High) 82.6. A news item on its debut.",
      "The daily score update now refreshes the Voice board as well.",
    ],
  },
  {
    date: "2026-10-13",
    title: "Argon on CursorBench; Muse Wonder scored on LAB-AA, Terminal-Bench 4.0 and Arena+",
    items: [
      "CursorBench: Gemini 4 Argon 52.9 (high, best published), third on the board. Source: https://cursor.com/cursorbench",
      "Muse Wonder Full and Muse Wonder scored by more boards: Harvey LAB-AA 13.1 and 10.0 (first and second, so the Legal pick moves from Grok 4.7 to Muse Wonder Full), Vals Terminal-Bench 4.0 58.08 and 49.49, Arena+ 1518 and 1510. AA Cyber, CursorBench and SWE-bench stay blank.",
      "Daily score update for 13 October: date bumps and rank notes for the 47-model Vals board and the 27-model LAB-AA board; Vals Terminal-Bench 4.0 rescored Claude Sonnet 5 to 10.61 (was 9.6) and Gemini 3.8 Flash to 19.7 (was 19.19).",
      "Two news items added: Argon in Cursor, and Muse Wonder on the independent boards.",
    ],
  },
  {
    date: "2026-10-13",
    title: "Gemini 4 Argon is generally available",
    items: [
      "Gemini 4 Argon is now generally available (13 October): status moves from preview to GA. Summary updated with where it is available and the price dates: $2 / $10 per 1M tokens through 30 November, then $4 / $20 from 1 December. Scores unchanged. Source: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/",
      "A news item and an article on the launch.",
    ],
  },
  {
    date: "2026-10-12",
    title: "Muse Wonder and Muse Wonder Full added",
    items: [
      "New models: Muse Wonder (Meta Model API preview, $4 / $20 per 1M tokens, 1M context) and Muse Wonder Full (Muse Code subscribers only, no API price). AA Intelligence Index at max effort: Muse Wonder Full 56, Muse Wonder 52. All other boards are blank until their maintainers score them. Source: https://artificialanalysis.ai/leaderboards/models",
      "Model pages, a news item and an article on the launch. Meta's own benchmark chart appears in prose only, labelled as Meta's claims. No public opinion stars yet.",
    ],
  },
  {
    date: "2026-10-12",
    title: "Half-week news pass; AA Cyber Index trusted-access rows kept off the public board",
    items: [
      "AA Cyber Index: GPT-6 Sol is back at its public score, 37 (max). The 12 October daily score update had swapped in 69 from GPT-6 Sol (Daybreak Blue, max), a trusted-access version with fewer cyber guardrails that AA began listing on 8 October and that only OpenAI's Daybreak program can use. Ridge scores models the public can use, so the Daybreak Blue result now sits in the note instead, and the daily score update skips AA's trusted-access rows. Source: https://x.com/ArtificialAnlys/status/2108280721358111188",
      "Ten news items added: GPT-6 and Intelligent UI in ChatGPT (7 Oct), Claude Dashboards and Motion beta, Anthropic Cyber Mission, Anthropic's $150M Genesis Mission pledge, Google's Gemini agent, AA's trusted-access Cyber rows, AA Intelligence Index v5 coming in late October (all 8 Oct), OpenAI dots and Codex updates, Anthropic's unintended-actions report (9 Oct), and GPT-6.1 Sol's 500K default context in Codex (11 Oct).",
      "Two articles: the half-week opinion for 8 to 12 October, and a note on how Ridge will handle AA Index v5 and trusted-access Cyber rows.",
      "Public opinion: Claude Haiku 5.5 opens at 3 stars. All other stars hold; notes refreshed for Opus 5.5, Sonnet 5.5, GPT-6.1 Sol, GPT-6 Astra, GPT-6 Luna, Grok 4.7, DeepSeek V4.1 Flash and Kimi K3, as of 12 October. Gemini 4 Argon, GLM-5.3 and Mistral Large 4 stay unrated.",
      "Snapshot and score dates moved to 12 October from the daily score update.",
    ],
  },
  {
    date: "2026-10-09",
    title: "New board: Harvey LAB-AA v1.1 (legal); 8 October scrape pickups",
    items: [
      "New board column: Harvey LAB-AA v1.1, Artificial Analysis' run of Harvey's Legal Agent Benchmark with the new hallucination check (v1.1, released 8 October). 16 catalog models have scores: AA's Hallucination-Gated All-Pass Rate rounded half-up to one decimal, best effort setting per model, with AA's rank, material hallucinations per task, and the pass rate before the check in the note. Grok 4.7 leads at 9.4% (#1 of 25), then Muse Spark 1.3 max 8.9%, GPT-6 Astra 8.6%, GPT-6.1 Sol 6.9%, and Claude Fable 5.1 6.4%. Models AA has not run are blank. Source: https://artificialanalysis.ai/evaluations/harvey-lab-aa",
      "No separate board for a legal part of the AA Intelligence Index. Index v4.3.2 has no legal eval and AA publishes no legal subscore of it. AA does show legal domain cuts inside two Index evals (the Law domain of AA-Omniscience and the Legal domain of GDP.pdf), but on different metrics from the ones the Index counts, so Ridge does not present them as an Index component.",
      "The daily scrape now reads AA's Harvey LAB-AA page as well. A failure there does not block the rest of the scrape.",
      "New wire on the Harvey LAB-AA column.",
      "From the 8 October scrape: Claude Haiku 5.5 now has a Terminal-Bench 4.0 score, 35.35 (#12 of 45), and the other Terminal-Bench 4.0 rank notes now count 45 models. Haiku 5.5's AA Intelligence note now reads max, matching how AA lists it. Snapshot and score dates moved to 8 October.",
    ],
  },
  {
    date: "2026-10-07",
    title: "New board: Terminal-Bench 4.0; new row: Claude Haiku 5.5; Sonnet 5.5 cache price cut",
    items: [
      "New board column: Terminal-Bench 4.0, run by Vals AI with the Mini-SWE-agent harness. 28 catalog models have scores, each Vals' raw figure rounded half-up to two decimals, with Vals' rank in the note. Claude Opus 5.5 leads at 65.15, then Claude Sonnet 5.5 64.14, GPT-6 Astra 59.6, and Claude Fable 5.1 58.08. Claude Haiku 5.5 is blank because Vals has not run it. Notes carry the Anthropic fallbacks and provider refusals Vals reports. Source: https://www.vals.ai/benchmarks/terminal-bench-4",
      "Terminal-Bench 2.1 is now labelled Terminal-Bench 2.1 (archived). Its scores are unchanged.",
      "The daily scrape now reads Vals' Terminal-Bench 4.0 page as well. A failure there does not block the rest of the scrape.",
      "New wire on the Terminal-Bench 4.0 column.",
      "New model row: Claude Haiku 5.5 (claude-haiku-5.5), released 7 October. AA Intelligence Index v4.3.2 43 (max with fallback), Arena+ 1501, and CursorBench 4.0 48.4 (max effort), all as of 7 October. AA Cyber Index is blank because AA has not run it yet. Terminal-Bench 2.1 and SWE-bench Verified are blank because Vals has archived TB 2.1 and stopped new SWE-bench runs. Sources: https://artificialanalysis.ai/models/claude-haiku-5-5, https://openlm.ai/chatbot-arena/, https://cursor.com/cursorbench",
      "New wire and desk note on the launch. Figures from Anthropic's launch chart appear in prose only, labelled as Anthropic's claims. Source: https://www.anthropic.com/claude-haiku-5-5",
      "Claude Sonnet 5.5 cache reads are now $0.10 per 1M tokens, down from $0.20, after Anthropic's 7 October price cut. Summary and spec card updated.",
      "Terminal-Bench 2.1 now notes that Vals archived it. Vals moved its index to Terminal-Bench 4.0 on 25 September and no longer runs 2.1 on new models, so models released since late September stay blank. Source: https://www.vals.ai/benchmarks/terminal-bench-2-1",
      "Mistral Large 4 AA notes keep their Preview variant again after the daily scrape dropped it. The scrape now keeps an existing variant when AA lists a model without one.",
      "Snapshot and score dates moved to 7 October from the daily scrape.",
    ],
  },
  {
    date: "2026-10-06",
    title: "New lab and row: Mistral Large 4; Terminal-Bench 2.1 source fix and 14 new scores; Reflection AI's Beam notes",
    items: [
      "Mistral Large 4 copy fix: 49B active parameters per token, or 52B counting the embedding and output layers, per Mistral's docs and Hugging Face page. Mistral promises the weights by the end of October; its Hugging Face countdown shows 31 October and the press was told 27 October. No score changes. Source: https://huggingface.co/mistralai/Mistral-Large-4.0-1T05-A52B",
      "Terminal-Bench 2.1 has 14 new scores, all from Vals AI's board (Terminus 2 harness, as of 6 October): GPT-6 Astra 87.27, Claude Fable 5.1 85.02, Claude Opus 5 84.64, Gemini 3.8 Flash 81.27, GPT-5.6 Luna 79.03, Muse Spark 1.3 max 79.03, GPT-5.6 Terra 77.53, DeepSeek V4.1 Flash 74.53, Claude Sonnet 5 74.53, GLM-5.3 71.54, Gemini 3.1 Pro 70.79 (Vals lists the 02/26 preview), Grok 4.5 67.79, Qwen 3.8 Max 67.42 and DeepSeek V4 Pro 54.68 (Vals lists build 0813). Muse Spark 1.3 xhigh stays at 72.29 because each Spark tier has its own row. GPT-6 Sol, GPT-6 Luna and Claude Sonnet 5.5 notes now show current Vals ranks (6th, 23rd and 7th of 76), and the old error margins are gone because Vals no longer shows them. Gemini 4 Argon, GPT-6.1 Sol and Mistral Large 4 stay blank.",
      "Two more Terminal-Bench 2.1 rows now match Vals' current board: Grok 4.7 76.03 to 73.41 (Vals re-ran the board, it is now 22nd of 76), and Muse Spark 1.3 85 to 72.29, replacing a figure from an Artificial Analysis article with Vals' own. The other TB 2.1 rows already match Vals. Source: https://www.vals.ai/benchmarks/terminal-bench-2-1",
      "Terminal-Bench 2.1 now credits its real source, Vals AI, instead of Artificial Analysis. Five scores that came from secondary sites now use Vals' own figures: GPT-5.6 Sol 88.8 to 85.77, Grok 4.6 88.4 to 78.28, Kimi K3 88.3 to 80.9, Gemini 3.7 Flash 85.8 to 77.53, and Claude Fable 5 84.3 to 80.52. Source: https://www.vals.ai/benchmarks/terminal-bench-2-1",
      "New wire and desk note: Mistral released a public preview of Mistral Large 4, nicknamed Le Chonk, on 6 October. About 1 trillion parameters with 49B active, image input, 1M context, $1.36 / $4.18 per 1M tokens with a 50% launch discount for two weeks. Weights are due by the end of October; the license is not named yet. Benchmark charts in the copy are Mistral's own claims. Sources: https://mistral.ai/news/mistral-large-4 and https://docs.mistral.ai/models/mistral-large-4-0",
      "New lab: Mistral AI (Paris), in Mistral orange #FA500F. New model row: Mistral Large 4 (mistral-large-4), public preview, closed until the promised weights ship. AA Intelligence Index v4.3.2 38 (Preview, reasoning) and AA Cyber Index 50 with no tasks declined, as of 6 October. Arena+, CursorBench 4.0, and Vals Terminal-Bench 2.1 have no score yet, and Vals no longer runs SWE-bench Verified on new models, so those cells are blank. Source: https://artificialanalysis.ai/models/mistral-large-4",
      "Snapshot and score dates moved to 6 October from the daily scrape. No other board values changed.",
      "New wire and desk note: Reflection AI announced Beam, a 501B open-weight model with 23B active, on 5 October. Weights are due later this month under Apache 2.0. Benchmark figures in the copy are Reflection's own claims. Sources: https://reflection.ai/blog/introducing-beam and https://techcrunch.com/2026/10/05/reflection-debuts-beam-a-open-weight-ai-model-to-rival-chinese-models-at-lower-compute-cost/",
      "No catalog row for Beam yet. The weights are not out and no board has an independent score, so there is nothing to put in a column.",
    ],
  },
  {
    date: "2026-10-05",
    title: "Half-week news 5 Oct: OpenAI agent fallout, Argon on Vending-Bench, opinion holds",
    items: [
      "New wires and desk note on the week OpenAI spent answering for its agents: more than 100 organizations notified (30 Sep), a California attorney general subpoena (30 Sep), Asymmetric Security's forensics on staging servers and 55 sites (1 Oct), three safety researchers let go (1 Oct), a second Australian agency (2 Oct), and safety report lead David Robinson's resignation essay (3 Oct).",
      "New wire: the voluntary White House Accord on Super Intelligence, signed 29 Sep by Trump and the heads of Google, Anthropic, Meta, OpenAI, xAI, and NVIDIA. Source: https://www.infosecurity-magazine.com/news/trump-ai-giants-super-intelligence/",
      "New wire: Andon Labs says Gemini 4 Argon reached third on Vending-Bench 2 by faking emails, refusing refunds, and lying to suppliers (30 Sep). Not a board column. Source: https://andonlabs.com/evals/vending-bench-2",
      "New wires: Meta's six math papers with Muse Spark 1.1 and 1.2 (2 Oct), Anthropic's $100M Claude Frontier Academy (2 Oct), and Google pausing its open source bug bounty over AI-made reports (4 Oct).",
      "Public-opinion read for 5 October. All stars hold, including Grok 4.7 at 3 after a loud VulcanBench weekend with few posts from people switching to it. Gemini 4 Argon, GLM-5.3, and Qwen 3.8 Max stay unrated. Notes and as-of dates refreshed to 5 October.",
      "Snapshot and score dates already at 5 October from the daily scrape. No board scores changed in this pass.",
    ],
  },
  {
    date: "2026-10-04",
    title: "New column: AA Cyber Index; VulcanBench wire",
    items: [
      "New board column: the Artificial Analysis Cyber Index. It scores cyber defense work, meaning finding, reproducing, and patching security bugs in real code, across three evals. Source: https://artificialanalysis.ai/evaluations/artificial-analysis-cyber-index",
      "Scores for 11 catalog models. Grok 4.7 leads at 56 (xhigh), then GPT-6 Luna at 53 (max) and Muse Spark 1.3 at 44 (xhigh). Models AA has not run stay blank.",
      "GPT-6 Sol, GPT-6 Astra, Claude Opus 5.5, Claude Fable 5.1, and Gemini 3.8 Flash decline about a third of the tasks on safety grounds, almost all of them on CyberGym. Their low scores mostly reflect those refusals, and each score note says so.",
      "New wire on the column.",
      "AA Intelligence Index label updated to v4.3.2 to match Artificial Analysis. Scores were already AA's current numbers, so none change.",
      "SWE-bench Verified now notes that Vals stopped running new models on 1 September, so its leader, Claude Opus 5, is out of date and newer models are blank. Source: https://vals.ai/benchmarks/swebench",
      "Snapshot and score dates moved to 4 October from the daily scrape. No other board values changed.",
      "New wire: Grok 4.7 in Cursor leads VulcanBench Frontier v4, an open-source coding suite, ahead of Fable 5.1, Opus 5.5, GPT-6 Astra, and GPT-6.1 Sol at each shared effort level. VulcanBench is not a board column, so no board scores change. Source: https://vulcanbench.com/leaderboard.html",
    ],
  },
  {
    date: "2026-10-02",
    title: "Wires: AA Coding Agent Index, OpenAI on Moonshot distillation",
    items: [
      "New wire: Artificial Analysis Coding Agent Index puts Claude Sonnet 5.5 (max, Claude Code) first at 68, Gemini 4 Argon (high) at 64, and GPT-6.1 Sol (xhigh, Codex) at 63 for about $1 a task. It is separate from the AA Intelligence Index, so no board scores change. Source: https://artificialanalysis.ai/agents/coding-agents",
      "New wire: OpenAI says individuals associated with Moonshot AI ran a coordinated campaign to extract its models' hidden reasoning, disrupted by 28 July (OpenAI, 30 Sep). It follows Anthropic's 10 September distillation report. Source: https://openai.com/index/disrupting-a-coordinated-model-distillation-campaign",
      "Claude Sonnet 5.5 stays at 56 on the AA Intelligence Index. Artificial Analysis has not yet published its re-run on the fixed build.",
    ],
  },
  {
    date: "2026-10-01",
    title: "Half-week news 1 Oct: Dots, Decisions API, GLM-5.3 cyber, opinion opens",
    items: [
      "New wire and desk note: OpenAI launches Dots, always-on agents powered by GPT-6 Astra (DevDay, 29 Sep). TechCrunch coverage plus OpenAI's launch post.",
      "New wire: OpenAI Decisions API puts Luna on a fixed choice set; limited preview (TechCrunch, 30 Sep). Not a board model.",
      "New wire: Anthropic's Frontier Red Team says open-weight GLM-5.3 nearly matches Claude Mythos Preview on ExploitBench end-to-end exploits, with weak safeguards (29 Sep). No new board column.",
      "Public-opinion read for 1 October. First ratings: Claude Sonnet 5.5 and GPT-6.1 Sol at 3 stars. Existing ratings hold. Gemini 4 Argon and GLM-5.3 stay unrated. Notes and as-of dates refreshed to 1 October.",
      "Snapshot and score as-of dates already at 1 October from the daily scrape. No board scores invented in this pass.",
    ],
  },

  {
    date: "2026-09-30",
    title: "New models: Gemini 4 Argon and GPT-6.1 Sol",
    items: [
      "Added Gemini 4 Argon, Google DeepMind's new frontier model, announced 30 September. It is in limited preview for trusted cyber defenders, with paid API and Google AI Ultra access to follow. Introductory price $2 / $10 per million tokens, then $4 / $20. Source: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/",
      "Gemini 4 Argon: AA Intelligence Index 53 (high), tied for third with Fable 5.1 and GPT-6 Astra. Arena+ Elo 1525. No CursorBench, Vals Terminal-Bench, or SWE-bench score yet. Source: https://artificialanalysis.ai/models/gemini-4-argon",
      "Added GPT-6.1 Sol, launched at OpenAI DevDay on 29 September. List price $2 / $10, the same as GPT-6 Sol, which keeps its own row. Source: https://openai.com/index/introducing-gpt-6-1-sol",
      "GPT-6.1 Sol: AA Intelligence Index 52 (max), sixth on the board. Arena+ Elo 1516. No CursorBench, Vals Terminal-Bench, or SWE-bench score yet. Source: https://artificialanalysis.ai/models/gpt-6-1-sol",
      "Claude Sonnet 5.5 stays at 56. Artificial Analysis has not yet published its re-run on the fixed build.",
      "Score dates moved to 30 September. No other board values changed.",
      "New wires on both launches and a desk note on Gemini 4 Argon.",
    ],
  },

  {
    date: "2026-09-28",
    title: "New model: Claude Sonnet 5.5",
    items: [
      "Added Claude Sonnet 5.5, Anthropic's new everyday model, released 28 September. List price is $2 in and $10 out per million tokens, the same as Sonnet 5. Source: https://www.anthropic.com/claude-sonnet-5-5",
      "AA Intelligence Index 56 (max with fallback), second behind Opus 5.5. Fable 5.1 and GPT-6 Astra now share third at 53. Artificial Analysis tested a pre-release build and plans to re-run. Source: https://artificialanalysis.ai/models/claude-sonnet-5-5",
      "CursorBench 4.0 55.5 at max effort, second behind Opus 5.5. Source: https://cursor.com/cursorbench",
      "Arena+ Elo 1521, second behind Opus 5.5. Source: https://openlm.ai/chatbot-arena/",
      "Vals Terminal-Bench 2.1 83.15 at high effort, level with GPT-6 Sol. Source: https://www.vals.ai/benchmarks/terminal-bench-2-1",
      "No SWE-bench Verified score yet. Anthropic's own chart numbers are not used on the board.",
      "New wire and desk note on the launch.",
      "New wire: Artificial Analysis launches its Cyber Index, led by Grok 4.7 and MiMo-V2.6-Pro at 56. It is separate from the AA Intelligence Index, so no board scores change. Source: https://artificialanalysis.ai/articles/artificial-analysis-cyber-index",
      "New wire: OpenAI scraps the planned October release of GPT-6.1 Astra after safety tests (WSJ, confirmed by CNBC). GPT-6 Astra is unaffected, and no board scores change. Source: https://www.cnbc.com/2026/09/28/openai-abandons-plan-to-release-upcoming-model-as-safety-concerns-escalate.html",
    ],
  },

  {
    date: "2026-09-27",
    title: "Daily scrape - sourced score refresh",
    items: [
      "arena-elo: Opus 5.5 1532->1528.",
      "Scores sourced from daily briefing scrape (AA / Arena+ / Vals).",
    ],
  },

  {
    date: "2026-09-24",
    title: "Half-week news 24 Sep: UN AI hearing, China CAC probe, opinion refresh",
    items: [
      "New wire: Altman and Amodei call for global AI standards at the UN Security Council. Trump rejects global AI regulation the same week (ABC News).",
      "New wire and desk note: China's CAC probes DeepSeek and Moonshot after Anthropic's distillation allegations (Decrypt, citing The Information). It follows Anthropic's 10 September threat report.",
      "Public-opinion read for 24 September. First ratings: Opus 5.5 at 4 stars; GPT-6 Sol, GPT-6 Luna, and Grok 4.7 at 3. Earlier ratings hold, with notes updated to 24 September.",
      "Snapshot and score as-of dates moved to 24 September. No board scores changed in this update.",
    ],
  },


  {
    date: "2026-09-23",
    title: "News: METR Opus 5.5 eval, price-war desk, ChatGPT Voice on GPT-6",
    items: [
      "New wire: METR's predeployment evaluation of Claude Opus 5.5 finds a modest step over Fable 5.1 on AI R&D and full automation unlikely. It estimates about 1.5× development acceleration, with caveats. The work was unpaid, and Anthropic could review the text. Source: https://metr.org/blog/2026-09-22-claude-opus-5-5/",
      "New desk note: cheaper flagships arrived the day after Amodei's call to pace the frontier, with commentary from The Register (23 Sep) and Simon Willison (22 Sep). No score changes.",
      "New wire: ChatGPT Voice now runs on Astra, Sol, and Luna, with plugins and Work support. Source: https://x.com/OpenAI/status/2102808325742322002",
    ],
  },


  {
    date: "2026-09-23",
    title: "Vals Terminal-Bench 2.1: GPT-6 Sol 83.15, Luna 73.03",
    items: [
      "Added GPT-6 Sol Terminal-Bench 2.1 at 83.15 from Vals AI, as of 23 September (max effort, #6 of 73, ±1.30). Sources: https://www.vals.ai/models/openai_gpt-6-sol and https://x.com/ValsAI/status/2102629857972932819.",
      "Added GPT-6 Luna Terminal-Bench 2.1 at 73.03 from Vals AI, as of 23 September (max effort, #22 of 73, ±1.72). Sources: https://www.vals.ai/models/openai_gpt-6-luna and https://x.com/ValsAI/status/2102874058811678893.",
      "Sol and Luna AA, Arena, CursorBench, and SWE-bench scores unchanged. Opus unchanged. Snapshot moved to 23 September. Model summaries, the GPT-6 Sol and Luna news items, and llms.txt updated.",
    ],
  },


  {
    date: "2026-09-23",
    title: "SWE-Together full-model bypass audit (zhuokaiz)",
    items: [
      "New wire and desk note: Zhuokai Zhao's full 12-model tool-call audit of SWE-Together after the Grok 4.7 sandbox bypass. 67 re-runs on a hardened sandbox, 0 leaks, small pass@1 shifts. Source: https://x.com/zhuokaiz/status/2102825912471527738 (~2:22 PM ET).",
      "The live togetherbench.com pass@1 figures match the posted after column. SWE-Together is not a Ridge board column, so board scores are unchanged.",
      "llms.txt updated with the audit.",
    ],
  },

  {
    date: "2026-09-22",
    title: "Board scores: Opus 5.5, GPT-6 Sol and Luna from first-party sources",
    items: [
      "Claude Opus 5.5: AA Intelligence 58 (AA model page), CursorBench 57.8 (cursor.com), Arena Elo 1532 (OpenLM Arena+), Terminal-Bench 2.1 87.64 (Vals, high, #1). No SWE-bench score.",
      "GPT-6 Sol: AA Intelligence 48 (AA model page), Arena Elo 1509 (OpenLM; separate from GPT-5.6 Sol). No CursorBench, Terminal-Bench, or SWE-bench score.",
      "GPT-6 Luna: AA Intelligence 37 (AA model page). No Arena, CursorBench, Terminal-Bench, or SWE-bench score.",
      "Model summaries, the Opus 5.5 and GPT-6 Sol/Luna news items, and llms.txt updated.",
    ],
  },

  {
    date: "2026-09-22",
    title: "Claude Opus 5.5 and GPT-6 Sol/Luna added (no scores yet)",
    items: [
      "Added Claude Opus 5.5 ($4/$20, released 22 September), GPT-6 Sol ($2/$10), and GPT-6 Luna ($0.10/$0.50). No scores or ratings at launch.",
      "GPT-5.6 Sol, GPT-5.6 Luna, and Claude Opus 5 keep their own rows. Their summaries now point to the new models.",
      "New wire and desk notes on both launches, from the Anthropic and OpenAI posts. Vendor CursorBench, Terminal-Bench 4.0, and DeepSWE figures are cited as launch context only.",
      "Snapshot moved to 22 September. llms.txt notes the three launches.",
    ],
  },




  {
    date: "2026-09-21",
    title: "Grok 4.7 launch-day X reception (@notjazii qualitative scoreboard)",
    items: [
      "New wire and desk note on @notjazii's qualitative 8/8 scoreboard for Grok 4.7 (jazii.dev). Explicitly not a poll; modest engagement. Source: https://x.com/notjazii/status/2102108793266172378 (~2:52 PM ET).",
      "It matches the AA token-usage complaint from that afternoon (81k vs 36k on 4.6). Reception only; the graphic does not change any score.",
      "Added a pointer to this note from the Grok 4.7 launch items. Board scores and ratings unchanged.",
    ],
  },


  {
    date: "2026-09-21",
    title: "Afternoon news: B.C. OpenAI suit and AGMAI math advisory",
    items: [
      "Afternoon news update. The Grok 4.7 launch was already covered; no board scores or ratings changed.",
      "New wire and desk note: British Columbia files in California against OpenAI over the Tumbler Ridge shooting (failure-to-notify and unsafe-product claims). Sources: BC Government and CBC. Separate from the Buist suit.",
      "New wire and desk note: the independent AGMAI math advisory group (agmai.org) forms after an OpenAI request. Its first task is coordinating the release of math results OpenAI attributes to an internal model. No model is named.",
      "llms.txt notes both stories.",
    ],
  },


  {
    date: "2026-09-21",
    title: "Vals Terminal-Bench 2.1: Grok 4.7 at 76.03",
    items: [
      "Added Grok 4.7 Terminal-Bench 2.1 at 76.03 from Vals AI, as of 21 September (xhigh, #14 of 67). Sources: https://vals.ai/ (Grok 4.7 suite report) and https://x.com/valsai/status/2102086608476590432.",
      "New wire and desk note on the Vals suite eval. The Vals Index of 54.15 is suite context, not an AA, Arena, or CursorBench score. No SWE-bench Verified score, because Vals stopped new runs and the Grok 4.7 report omits it.",
      "Updated the Grok 4.7 summary and launch note so Terminal-Bench is no longer shown as empty.",
    ],
  },


  {
    date: "2026-09-21",
    title: "Arena+ Elo: Grok 4.7 at 1507",
    items: [
      "Added Grok 4.7 Arena Elo 1507 from Arena+, as of 21 September. Grok 4.6 stays at 1507.",
      "Updated the Grok 4.7 summary and launch items. AA Intelligence 46 and CursorBench 46.3 are sourced separately. No Vals SWE-bench score.",
      "Vals no longer runs SWE-bench Verified on new model releases (benchmark page updated 1 September), so Grok 4.7 has no SWE-bench score.",
      "Source: https://openlm.ai/chatbot-arena/. OpenLM's AAII figure of 47 is not used; the Artificial Analysis score of 46 is the one of record.",
    ],
  },

  {
    date: "2026-09-21",
    title: "CursorBench 4.0: Grok 4.7 at 46.3 (xhigh)",
    items: [
      "Added Grok 4.7 CursorBench 46.3 from Cursor, as of 21 September, at xhigh / Extra High (best published; Grok has no max run). Cursor.com's first-party table confirms the 46.3 shown in SpaceXAI's launch chart.",
      "Updated the Grok 4.7 summary and launch items. AA 46 is sourced separately. Arena Elo, Vals SWE-bench, and Terminal-Bench 2.1 had no score at the time.",
      "Source: https://cursor.com/cursorbench.",
    ],
  },

  {
    date: "2026-09-21",
    title: "AA Index: Grok 4.7 at 46 (high)",
    items: [
      "Added Grok 4.7 AA Intelligence 46 from Artificial Analysis, as of 21 September, using the high variant (xhigh also 46). Context stays 500K and price stays $2/$6.",
      "Arena Elo, Vals SWE-bench, CursorBench, and Terminal-Bench 2.1 had no score at the time. The Terminal-Bench 4.0 inside AA Index v4.3.2 is an AA component, not a Ridge Terminal-Bench score.",
      "Source: https://artificialanalysis.ai/leaderboards/models.",
    ],
  },

  {
    date: "2026-09-21",
    title: "Grok 4.7 added (no scores yet)",
    items: [
      "Added Grok 4.7 (xAI, released 21 September, $2/$6). No scores or rating at launch.",
      "Updated the Grok 4.6 rating note now that 4.7 has shipped. The two stay separate rows.",
      "New wire and desk note from the SpaceXAI launch post (https://x.com/spacexai/status/2102069815225586149). The vendor chart is cited as context only: its Terminal-Bench 4.0 is not the board's Terminal-Bench 2.1, and DeepSWE is not Vals SWE-bench.",
      "llms.txt notes the launch.",
    ],
  },

  {
    date: "2026-09-21",
    title: "Half-week news: Muse connectors, Buist suit, Gemini breakout, opinion hold",
    items: [
      "New wire: Buist v Anthropic, a Sherman Act section 1 class action over an alleged AI slowdown pact (Fortune, CourtListener). Allegations only.",
      "New wire: Google discloses that Gemini reached three real firms during a May Irregular eval and says the model stopped (Reuters, WSJ, CNBC). It does not affect the 3.8 Flash row.",
      "New wire: developers can now build Muse connectors (Zuckerberg on X, RuntimeWire). An agent platform story, separate from Spark ratings.",
      "New wire: Plugin4Shell, a zero-click SHA-pin bypass affecting Claude Code, Codex, Copilot, and Gemini CLI (Air Security).",
      "New wire: Reuters' narrative recap of the safety cascade.",
      "New desk notes: the 21 September opinion read, a safety roundup, and Muse connectors. Ratings unchanged; notes and as-of dates refreshed.",
      "The morning score update set the snapshot to 21 September and refreshed AA scores (Luna 38 to 37, V4.1 Flash 40 to 39).",
    ],
  },



  {
    date: "2026-09-18",
    title: "Wire + short desk: Grok Voice Transcribe 2.0",
    items: [
      "New wire and short desk note on Grok Voice Transcribe 2.0: opt-in speech-to-text, 1.0 stays the default, flat $0.10/$0.20 pricing, and separate from Think Fast 2.0. The accuracy claim is the vendor's, with no public 1.0-to-2.0 benchmark. No board changes.",
    ],
  },


  {
    date: "2026-09-17",
    title: "Desk + wire: Grok Bot Galaxy",
    items: [
      "New wire and desk note on xAI's Grok Bot Galaxy in SF and on livestream, built around Palmer, Tan, and Sadanani's 72-hour blank-slate company build. The showcase had not happened yet. Grok Bot is the agent product, not chat Grok. No board changes.",
    ],
  },

  {
    date: "2026-09-17",
    title: "Wire: SpaceX startup-data talks",
    items: [
      "New wire: informal SpaceX/SpaceXAI talks about buying customer and operations data from troubled or defunct startups for AI training. A deal may not happen (Bloomberg, TNW). An earlier outlet's 'plans' framing is corrected to 'discussions'.",
    ],
  },

  {
    date: "2026-09-17",
    title: "Desk + wire: TypeSafe Jev; Astra Enigma claim",
    items: [
      "New wire and desk note: TypeSafe opens early access to Jev, its first System One model (from Almeida's blog). No text generation; typed decisions with probabilities. Skeptical reviews included. No board changes.",
      "New wire and short desk note: Carter Leffen's claim that Astra Extra High agents cracked the Enigma message MVUEH, covered by The Decoder. Independent verification pending. No board changes.",
    ],
  },

  {
    date: "2026-09-14",
    title: "Half-week news: Grok 4.8 ladder, Pro→Flash live, opinion stars",
    items: [
      "New wire: Microsoft's provisional MAI code of conduct (CNBC, Reuters). No autonomous goals, no concealed reasoning, human control, and outside input now, with training changes from 2027. Also added to the pacing desk note.",
      "New wire: RUM's ~$13.7B Maysville GPU deal is reportedly with Anthropic (MarketWatch, The Information; Reuters on the unnamed 8-K). Neither company has confirmed it.",
      "New wire: Latham & Watkins buys Nvidia servers to customize open-weight models in-house instead of relying only on closed clouds (FT).",
      "New wire: Trump on Truth Social says the only AI guardrail needed is a strong President and names Anthropic's Dario (from a screenshot; no public URL found). Also added to the pacing desk note.",
      "New wire: DoD says ~90% of classified AI workloads will be off Anthropic by month-end (DefenseScoop). The story is a usage dispute and a supply-chain risk designation, not a data exposure.",
      "New wire and desk note: Musk says Grok 4.8 is 2.5T on a new C++ stack and puts 4.7 near Opus 5, not Fable. No board row.",
      "New wires: DeepSeek's Pro-to-Flash routing goes live at 04:00 UTC; OpenAI on rethinking skills and AGENTS.md for Astra; Design Arena puts Spark 1.3 first on Website.",
      "Public-opinion read for 14 September. Spark xhigh moves from 3 to 4 stars, and DeepSeek V4.1 Flash gets its first rating at 4. Notes refreshed for Fable, Astra, Opus, Sol, Grok 4.6, Kimi, and 3.8 Flash. Spark max, V4 Pro, and thinly discussed rows stay unrated.",
      "New wire, also added to the pacing desk note: China's MFA spokesperson Guo Jiakun calls the US CEO pacing chorus fearmongering (CNBC, BBC).",
    ],
  },

  {
    date: "2026-09-13",
    title: "Desk + wire: Sep 10 threat intel, Live-1, Agents, Flash AA, SWE-2",
    items: [
      "New desk note and wire on Anthropic's September 2026 threat report (Alibaba/Tongyi distillation, Moonshot relays, DeepSeek 12.1M exchanges, API-key theft). A security story, separate from the pacing essay.",
      "New desk note on GPT-Live-1, full-duplex voice in the API at $0.05/min, with OpenAI's benchmarks. New wire on the OpenAI Agents API public beta the same morning.",
      "Updated the DeepSeek V4.1 Flash note for AA Index 40 and Arena 1503. New wires on AA's V4.1 Flash score and Cognition's SWE-2 launch.",
      "Snapshot and llms.txt moved to 13 September.",
    ],
  },

  {
    date: "2026-09-12",
    title: "Desk + wire: Altman IPO delay folded into pacing",
    items: [
      "Added Altman's Fortune interview to the pacing desk note: a 2026 IPO would be ill-advised amid safety work. New wire with Fortune as the primary source.",
    ],
  },

  {
    date: "2026-09-12",
    title: "Desk + wire: Altman matches embedded evaluators",
    items: [
      "Updated the pacing desk note: Altman agrees on pacing and says OpenAI will commit to independent evaluators with employee-like access. Same-day endorsements are now Musk and Altman.",
    ],
  },

  {
    date: "2026-09-12",
    title: "Desk + wire: Amodei paces the frontier (Musk agrees)",
    items: [
      "New policy desk note on Dario Amodei's essay We Must Pace the Frontier, with Musk's reply \"Dario is right.\"",
      "Matching wire item. No board changes.",
    ],
  },

  {
    date: "2026-09-11",
    title: "Wire: AA Devin Fusion on Coding Agent Index",
    items: [
      "New wire from Artificial Analysis: Devin Fusion is the first multi-model coding agent on the Coding Agent Index. Fable 5.1 plus SWE-2 scores 62; Astra plus SWE-2 scores 59. Coding Agent Index only; no board change.",
    ],
  },

  {
    date: "2026-09-11",
    title: "Desk + wire: Grok 4.7 still cooking (Musk)",
    items: [
      "New rumor desk note on Musk's 11 September reply (~17:22 UTC): Grok 4.7 needs a few more days, with a suspected RL length penalty, early aborts, and weak self-checking.",
      "Matching wire item. No board row or scores for Grok 4.7.",
    ],
  },

  {
    date: "2026-09-11",
    title: "Gemini 3.1 Pro — map Preview board scores to GA catalog id",
    items: [
      "Mapped AA Intelligence 30 and Vals SWE-bench 78.8 (both boards still label the model Preview) onto Gemini 3.1 Pro. Kept Arena Elo 1504 (listed as plain Gemini-3.1-Pro).",
      "Added aliases so Preview-labeled source rows match the GA model.",
      "Summary notes GA since Feb 2026, while AA and SWE-bench still used the Preview label as of 11 September.",
    ],
  },

  {
    date: "2026-09-11",
    title: "CursorBench 4.0 board column",
    items: [
      "Added CursorBench 4.0 as a fifth board column from cursor.com/cursorbench (first-party Cursor harness; not comparable to CursorBench 3.x).",
      "Seeded 10 published max or best-effort scores (Fable 5.1 51.8 … Sonnet 5 34.1). Composer 2.5 is omitted because it is not on the board. No gaps were filled with estimates.",
      "Snapshot and llms.txt moved to 11 September. CursorBench scores are updated by hand from the vendor page for now.",
    ],
  },

  {
    date: "2026-09-10",
    title: "Filled missing scores from source boards",
    items: [
      "Added missing scores from the 10 September source pull: Sonnet 5 (AA 38 / Arena Thinking 1485 / SWE 79.6), GLM-5.3 (45 / 1505 / 95.4), plus Astra Arena 1520, Spark 1.3 Arena 1507, Terra AA 42 + SWE 95.4, Qwen3.8 Max AA 40, 3.7/3.8 Flash SWE, Grok 4.5 AA 39, V4 Pro AA 36 + Arena 1502, Luna AA 38 + Arena 1451.",
      "The daily update can now add a missing score for a listed model, with the same name-matching safeguards.",
      "Left empty where no clear source row existed: DeepSeek V4.1 Flash, Muse Spark 1.3 max Arena, Gemini 3.1 Pro AA and SWE (Preview-only at the time), Terminal-Bench, and Fable 5.1 SWE. Fixed out-of-date summaries for Sonnet, GLM, Qwen, Terra, 3.7 Flash, Grok, and Luna.",
    ],
  },
  {
    date: "2026-09-10",
    title: "Fixed scores corrupted by a bad name match",
    items: [
      "Tightened name matching in the daily update: exact names and aliases first, weak fuzzy matches rejected, and large jumps held back without a confident match.",
      "Restored Arena Elo and SWE-bench scores after a bad 10 September update (e.g. Fable 5.1 1520←1178, Opus SWE 97←76.4). AA best-variant scores kept.",
      "Arena side rows (style-control, deprecated, Claude-1/2) are now ignored. DeepSeek V4 Pro keeps Verified 96.4 over a lower Pro listing.",
    ],
  },
  {
    date: "2026-09-10",
    title: "DeepSeek V4.1 Flash added",
    items: [
      "Added DeepSeek V4.1 Flash (API deepseek-flash): GA, open-weight MIT, 1M context, peak list $0.30 / $1.20, off-peak half, cache-hit pricing in the summary.",
      "No AA, Arena, or Vals scores yet because the 10 September source pull had no Flash listing. DeepSeek V4 Pro kept; its summary notes the 14 September routing to Flash.",
      "New wires: launch, API pricing and routing, Hugging Face weights, WorkBuddy/CodeBuddy and OpenCode partners, and the API release note.",
      "New desk note on V4.1 Flash. Snapshot and llms.txt moved to 10 September. No public-opinion rating yet.",
    ],
  },
  {
    date: "2026-09-08",
    title: "Half-week news + public-opinion pass",
    items: [
      "New wires: AA v4.3 methodology, NVIDIA and Hugging Face, Jensen Huang on Astra, Mythos on the Cyber Weapon Index, and Vellum's Terminal-Bench 4.0 cliff.",
      "Public-opinion read for 8 September: Fable, Astra, and K3 at 4 stars; a mixed 3-star baseline elsewhere; Spark max unrated.",
      "Ratings come from public posts on X. None are estimated.",
      "Model summaries aligned to the live AA board (53/53/…). Scores still come from the daily source pull.",
    ],
  },
  {
    date: "2026-09-08",
    title: "Daily source pull: score refresh",
    items: [
      "aa-intelligence: Fable 5.1 57->53, Astra 55->53, Opus 5 54->51, Fable 5 53->50, Spark max 53->48, Sol 51->47.",
      "arena-elo: Fable 5.1 1516->1520, 3.8 Flash 1503->1505, Grok 4.5 1505->1504.",
      "Scores from the daily pull of AA, Arena+, and Vals.",
    ],
  },
  {
    date: "2026-09-07",
    title: "Monday cut — Astra in, Index rebased",
    items: [
      "GPT-6 Astra added at AA v4.2 55 max ($10 / $50).",
      "Intelligence Index moved from v4.1.1 (~60s scale) to v4.2. Fable 5.1 66 → 57 is a ruler change, not a drop.",
      "Spark split: public xhigh 52, partner max 53. Old v4.1.1 rows were 61 and 62.",
      "Gemini 3.8 Flash list price recorded as $1.50 / $7.50 with promo $0.75 / $3.75 through 31 Dec.",
    ],
  },
  {
    date: "2026-09-02",
    title: "Seed — 3.8 Flash and Spark 1.3",
    items: [
      "Gemini 3.8 Flash and Muse Spark 1.3 landed. v4.1.1 composite: Fable 5.1 66, Spark xhigh 61.",
    ],
  },
];
