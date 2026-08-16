/* ============================================================
 *  VIEWLIST CATALOG - the ONLY file you need to edit
 * ============================================================
 *  1. Change SITE_NAME, SITE_DOMAIN, SITE_TAGLINE or SOCIAL_LINKS below.
 *  2. Add / remove / reorder a CATEGORY -> edit CATEGORIES below.
 *  3. Add / remove / reorder a SITE     -> edit that category sites array.
 *  4. RANKING = array order. First regular site = regular rank #1.
 *  5. Per-site options: tag, note, featured: true, premium: true, pinned: true, premiumRank: 1
 *  6. premium + pinned sites appear first by premiumRank.
 *  7. premium-only sites appear above normal sites by premiumRank.
 *  8. Per-category filters: edit that category filters array.
 *  9. title becomes the clean URL, e.g. /movies-and-tv-shows
 *  10. icon = any name from https://lucide.dev/icons
 * ============================================================ */

const SITE_NAME = "Viewlist";
const SITE_DOMAIN = "viewlist.net";
const SITE_TAGLINE = "Every good site. One clean list.";

const SOCIAL_LINKS = {
  discord: "https://discord.gg/2VWXMpzMj6",
  reddit: "https://www.reddit.com/r/viewlist"
};

const CATEGORIES = [
  {
    slug: "movies",
    name: "Movies & TV",
    title: "Movies & TV Shows",
    icon: "Clapperboard",
    description: "Free place to stream films and series - ad-supported studio channels, public-domain archives and library services.",
    sites: [
      {
        name: "vidbox.vc",
        url: "https://vidbox.vc",
        tag: "Movies",
        note: "Fast movie and TV search with clean playback pages",
        featured: true,
        premium: true
      },
      {
        name: "cinehd.vc",
        url: "https://cinehd.vc",
        tag: "HD",
        note: "Simple movie and series streaming directory"
      },
      {
        name: "autoembed.app",
        url: "https://watch-v2.autoembed.app",
        tag: "Embed",
        note: "Direct watch page for quick playback access"
      },
      {
        name: "braflix.me",
        url: "https://braflix.me",
        tag: "Movies",
        note: "Movie and TV streaming site with browsing filters",
        premium: true,
        pinned: true,
        premiumRank: 1
      },
      {
        name: "cinehd.dev",
        url: "https://cinehd.dev",
        tag: "android",
        note: "Enjoy unlimited movies, series, animes on CineHD App"
      },
      {
        name: "moviesdl.cc",
        url: "https://moviesdl.cc",
        tag: "download",
        note: "Your one place to download movies, series, animes"
      },
    ],
    filters: [
      {
        label: "Movies",
        match: [
          "movie",
          "movies",
          "films"
        ]
      },
      {
        label: "TV Shows",
        match: [
          "tv",
          "series",
          "shows"
        ]
      },
      {
        label: "HD",
        match: [
          "hd",
          "4k"
        ]
      },
      {
        label: "Embed",
        match: [
          "embed"
        ]
      },
      {
        label: "Android",
        match: [
          "android"
        ]
      },
      {
        label: "iOS",
        match: [
          "ios",
          "iphone",
          "ipad"
        ]
      },
      {
        label: "Android TV",
        match: [
          "android tv",
          "firestick",
          "fire tv"
        ]
      },
      {
        label: "Download",
        match: [
          "download",
          "dl"
        ]
      }
    ]
  },
  {
    slug: "ai",
    name: "AI",
    title: "AI Tools & Resources",
    path: "ai",
    icon: "Bot",
    description: "AI chatbots, model sites, creative tools, coding assistants and learning resources.",
    sites: [
      {
        name: "AI Studio",
        url: "https://aistudio.google.com/app/prompts/new_chat",
        tag: "Official Model Sites",
        note: "Gemini 3 Pro / 100 Daily / Sign-Up Required",
        featured: true
      },
      {
        name: "Microsoft Copilot",
        url: "https://copilot.microsoft.com",
        tag: "Official Model Sites",
        note: "GPT-5.1 / Unlimited"
      },
      {
        name: "Kimi",
        url: "https://www.kimi.com/",
        tag: "Official Model Sites",
        note: "Kimi K2 (Thinking) / Slides / Sign-Up Required"
      },
      {
        name: "Qwen",
        url: "https://chat.qwen.ai/",
        tag: "Official Model Sites",
        note: "Qwen3-Max / Unlimited",
        premium: true,
        pinned: true,
        premiumRank: 1
      },
      {
        name: "Grok",
        url: "https://grok.com/",
        tag: "Official Model Sites",
        note: "Grok 4 + Grok 3 Fast (96 daily) / Grok 4.1 (24 daily)",
        premium: true
      },
      {
        name: "Z.ai",
        url: "https://chat.z.ai/",
        tag: "Official Model Sites",
        note: "GLM 4.6 / Slides / Unlimited"
      },
      {
        name: "DeepSeek",
        url: "https://chat.deepseek.com/",
        tag: "Official Model Sites",
        note: "DeepSeek-V3.2 / Sign-Up Required / Unlimited"
      },
      {
        name: "Claude",
        url: "https://claude.ai/",
        tag: "Official Model Sites",
        note: "Claude 4.5 Sonnet / Sign-Up with Phone # Required"
      },
      {
        name: "Gemini",
        url: "https://gemini.google.com/",
        tag: "Official Model Sites",
        note: "Gemini 3 Pro (5 per day) / 2.5 Flash (Unlimited)"
      },
      {
        name: "ChatGPT",
        url: "https://chatgpt.com/",
        tag: "Official Model Sites",
        note: "GPT-5.1"
      },
      {
        name: "Ernie",
        url: "https://ernie.baidu.com/",
        tag: "Official Model Sites",
        note: "ERNIE X1.1"
      },
      {
        name: "Mistral",
        url: "https://chat.mistral.ai",
        tag: "Official Model Sites",
        note: "Magistral Medium / Privacy-Focused"
      },
      {
        name: "LongCat",
        url: "https://longcat.chat/",
        tag: "Official Model Sites",
        note: "LongCat-Flash-Chat / Unlimited"
      },
      {
        name: "MiniMax AI",
        url: "https://agent.minimax.io/",
        tag: "Official Model Sites",
        note: "MiniMax-M2"
      },
      {
        name: "Cohere",
        url: "https://dashboard.cohere.com/playground/chat",
        tag: "Official Model Sites",
        note: "Command-A-Reasoning / 1000 Monthly / Sign-Up Required"
      },
      {
        name: "Solar",
        url: "https://console.upstage.ai/playground/chat",
        tag: "Official Model Sites",
        note: "Solar Pro 2 Model / No Sign-Up"
      },
      {
        name: "StepFun",
        url: "https://stepfun.ai/",
        tag: "Official Model Sites",
        note: "Step 3 / DeepSeek R1 / Sign-Up Required"
      },
      {
        name: "Dolphin Chat",
        url: "https://chat.dphn.ai/",
        tag: "Official Model Sites",
        note: "Dolphin 24B / No Sign-Up"
      },
      {
        name: "dots-demo",
        url: "https://huggingface.co/spaces/rednote-hilab/dots-demo",
        tag: "Official Model Sites",
        note: "Dots Chatbot / No Sign-Up"
      },
      {
        name: "Apertus",
        url: "https://publicai.co/chat",
        tag: "Official Model Sites",
        note: "Apertus 70B"
      },
      {
        name: "Reka",
        url: "https://www.reka.ai/",
        tag: "Official Model Sites",
        note: "Reka Flash 3.1"
      },
      {
        name: "K2Think",
        url: "https://www.k2think.ai/",
        tag: "Official Model Sites",
        note: "LLM360 / MBZUAI (not Kimi) / Sign-Up Required"
      },
      {
        name: "Ai2 Playground",
        url: "https://playground.allenai.org/",
        tag: "Official Model Sites",
        note: "Olmo3 32B / No Sign-Up"
      },
      {
        name: "Free LLM API Resources",
        url: "https://github.com/cheahjs/free-llm-api-resources",
        tag: "Multiple Model Sites",
        note: "Chatbot Resources / Mirrors"
      },
      {
        name: "LMArena",
        url: "https://lmarena.ai/?mode=direct",
        tag: "Multiple Model Sites",
        note: "Multiple Chatbots / No Sign-Up / Reset Limits w / Temp Mail"
      },
      {
        name: "Yupp.ai",
        url: "https://yupp.ai/",
        tag: "Multiple Model Sites",
        note: "Gemini 3 Pro / GPT-5.1-high / Grok 4.1 / Qwen 3 Max"
      },
      {
        name: "ISH",
        url: "https://ish.chat/",
        tag: "Multiple Model Sites",
        note: "GPT-5 / Grok 4.1 / Kimi K2 / Multiple Chatbots"
      },
      {
        name: "HiveChat",
        url: "https://oi.wr.do/",
        tag: "Multiple Model Sites",
        note: "Kimi K2 / DeepSeek R1-0528 / Multiple Chatbots / Sign-Up Required"
      },
      {
        name: "zAI",
        url: "https://zai.is/",
        tag: "Multiple Model Sites",
        note: "o3-pro / GPT-5.2 / Claude 4 Opus / Gemini 2.5 Pro Required"
      },
      {
        name: "Together.ai",
        url: "https://chat.together.ai/",
        tag: "Multiple Model Sites",
        note: "DeepSeek V3.1 / Qwen 3 235B-2507 / Up-To 110 Daily"
      },
      {
        name: "Duck AI",
        url: "https://duck.ai/",
        tag: "Multiple Model Sites",
        note: "GPT-5 mini / Multiple Chatbots / No Sign-Up"
      },
      {
        name: "Woozlit",
        url: "https://woozlit.com/",
        tag: "Multiple Model Sites",
        note: "Gemini 3 / Multiple Chatbots / No Sign-Up"
      },
      {
        name: "Pollinations",
        url: "https://chat.pollinations.ai/",
        tag: "Multiple Model Sites",
        note: "Multiple Chatbots / No Sign-Up"
      },
      {
        name: "Groq",
        url: "https://groq.com/",
        tag: "Multiple Model Sites",
        note: "Kimi K2-0905 / GPT-OSS 120B / Sign-Up Required"
      },
      {
        name: "AI Assistant",
        url: "https://aiassistantbot.pages.dev/",
        tag: "Multiple Model Sites",
        note: "Deepseek-R1 / Qwen QwQ-32B / Multiple Chatbots / No Sign-Up"
      },
      {
        name: "Scira",
        url: "https://scira.ai/",
        tag: "Multiple Model Sites",
        note: "Grok 4 / Qwen 3 / AI Search Engine / No Sign-Up"
      },
      {
        name: "NVIDIA NIM",
        url: "https://build.nvidia.com/",
        tag: "Multiple Model Sites",
        note: "DeepSeek V3.1 / Kimi K2 / Multiple Chatbots / No Sign-Up"
      },
      {
        name: "FreePass",
        url: "https://freepass.ai/",
        tag: "Multiple Model Sites",
        note: "Gemini 2.5 Pro / GPT-5-chat / No Sign-Up"
      },
      {
        name: "Genspark",
        url: "https://www.genspark.ai/",
        tag: "Multiple Model Sites",
        note: "GPT-5-high / Gemini 3 Pro / Grok 4.1 / Sign-Up Required"
      },
      {
        name: "Awesome AI Web Search, 2",
        url: "https://github.com/felladrin/awesome-ai-web-search",
        tag: "Specialized Chatbots",
        note: "AI Search Engine Index"
      },
      {
        name: "LMArena",
        url: "https://lmarena.ai/?mode=direct&chat-modality=search",
        tag: "Specialized Chatbots",
        note: "AI Search Engine / No Sign-Up / Reset Limits w / Temp Mail"
      },
      {
        name: "Perplexity",
        url: "https://www.perplexity.ai/",
        tag: "Specialized Chatbots",
        note: "AI Search Engine"
      },
      {
        name: "NotebookLM",
        url: "https://notebooklm.google/",
        tag: "Specialized Chatbots",
        note: "Document Chatbot / Note-Taking"
      },
      {
        name: "Google AI Mode",
        url: "https://google.com/aimode",
        tag: "Specialized Chatbots",
        note: "AI Search Engine"
      },
      {
        name: "Perplexica",
        url: "https://github.com/ItzCrazyKns/Perplexica",
        tag: "Specialized Chatbots",
        note: "FOSS AI Search Engine / Self-Hosted"
      },
      {
        name: "Learn About",
        url: "https://learning.google.com/experiments/learn-about",
        tag: "Specialized Chatbots",
        note: "Google's Educational Search AIs"
      },
      {
        name: "SciSpace",
        url: "https://scispace.com/",
        tag: "Specialized Chatbots",
        note: "Research Chatbot"
      },
      {
        name: "Bohrium",
        url: "https://www.bohrium.com/",
        tag: "Specialized Chatbots",
        note: "Research Chatbot"
      },
      {
        name: "Scinito",
        url: "https://ekb.scinito.ai/ai/chat",
        tag: "Specialized Chatbots",
        note: "Research Chatbot"
      },
      {
        name: "Elicit",
        url: "https://elicit.com/",
        tag: "Specialized Chatbots",
        note: "Research Chatbot"
      },
      {
        name: "PrivateGPT",
        url: "https://privategpt.dev/",
        tag: "Specialized Chatbots",
        note: "Document Chatbot / Note-Taking"
      },
      {
        name: "Onyx",
        url: "https://www.onyx.app/",
        tag: "Specialized Chatbots",
        note: "Document Chatbot / Note-Taking"
      },
      {
        name: "DocsGPT",
        url: "https://www.docsgpt.cloud/",
        tag: "Specialized Chatbots",
        note: "Document Chatbot / Note-Taking"
      },
      {
        name: "Hyperspace",
        url: "https://hyper.space/",
        tag: "Specialized Chatbots",
        note: "P2P AI Network"
      },
      {
        name: "SillyTavern",
        url: "https://docs.sillytavern.app/",
        tag: "Local AI Frontends",
        note: "Self-Hosted Interface"
      },
      {
        name: "Open WebUI",
        url: "https://openwebui.com/",
        tag: "Local AI Frontends",
        note: "Self-Hosted Interface"
      },
      {
        name: "GPT4Free",
        url: "https://github.com/xtekky/gpt4free",
        tag: "Local AI Frontends",
        note: "Desktop App,"
      },
      {
        name: "Msty",
        url: "https://msty.app/",
        tag: "Local AI Frontends",
        note: "Download & Run Models Locally"
      },
      {
        name: "Cherry Studio",
        url: "https://github.com/CherryHQ/cherry-studio",
        tag: "Local AI Frontends",
        note: "Desktop App"
      },
      {
        name: "LobeChat",
        url: "https://lobechat.com/chat",
        tag: "Local AI Frontends",
        note: "Desktop App"
      },
      {
        name: "Noi",
        url: "https://noib.app/",
        tag: "Local AI Frontends",
        note: "Desktop App"
      },
      {
        name: "Chatbot UI",
        url: "https://chatbotui.com",
        tag: "Local AI Frontends",
        note: "Desktop App"
      },
      {
        name: "tgpt",
        url: "https://github.com/aandrew-me/tgpt",
        tag: "Local AI Frontends",
        note: "Self-Hosted"
      },
      {
        name: "ch.at",
        url: "https://github.com/Deep-ai-inc/ch.at",
        tag: "Local AI Frontends",
        note: "Self-Hosted / Minimal / Lightweight"
      },
      {
        name: "Jan",
        url: "https://jan.ai/",
        tag: "Self-Hosting Tools",
        note: "Self-Hosted"
      },
      {
        name: "LM Studio",
        url: "https://lmstudio.ai/",
        tag: "Self-Hosting Tools",
        note: "Self-Hosted"
      },
      {
        name: "llama.cpp",
        url: "https://github.com/ggerganov/llama.cpp",
        tag: "Self-Hosting Tools",
        note: "Self-Hosted Transformer-Based LLMs"
      },
      {
        name: "KoboldCpp",
        url: "https://github.com/LostRuins/koboldcpp",
        tag: "Self-Hosting Tools",
        note: "llama.cpp with API + GUI"
      },
      {
        name: "oobabooga",
        url: "https://github.com/oobabooga/text-generation-webui",
        tag: "Self-Hosting Tools",
        note: "Self-Hosted Models"
      },
      {
        name: "Aphrodite Engine",
        url: "https://aphrodite.pygmalion.chat/",
        tag: "Self-Hosting Tools",
        note: "Serve LLMs at Scale with Kobold & OpenAI APIs"
      },
      {
        name: "Petals",
        url: "https://petals.dev/",
        tag: "Self-Hosting Tools",
        note: "Self-Hosted"
      },
      {
        name: "Leon",
        url: "https://getleon.ai/",
        tag: "Self-Hosting Tools",
        note: "Self-Hosted"
      },
      {
        name: "Ollama",
        url: "https://ollama.com/",
        tag: "Self-Hosting Tools",
        note: "Self-Hosted"
      },
      {
        name: "ChatRTX",
        url: "https://www.nvidia.com/en-us/ai-on-rtx/chatrtx/",
        tag: "Self-Hosting Tools",
        note: "Self-Hosted / RTX 30+ Series GPU Only"
      },
      {
        name: "LoLLMs Web UI",
        url: "https://github.com/ParisNeo/lollms-webui",
        tag: "Self-Hosting Tools",
        note: "Self-Hosted"
      },
      {
        name: "AnythingLLM",
        url: "https://anythingllm.com/",
        tag: "Self-Hosting Tools",
        note: "Self-Hosted"
      },
      {
        name: "LibreChat",
        url: "https://librechat.ai/",
        tag: "Self-Hosting Tools",
        note: "Self-Hosted"
      },
      {
        name: "GPT4All",
        url: "https://www.nomic.ai/gpt4all",
        tag: "Self-Hosting Tools",
        note: "Self-Hosted"
      },
      {
        name: "llamafile",
        url: "https://github.com/Mozilla-Ocho/llamafile",
        tag: "Self-Hosting Tools",
        note: "Run LLM with Single Files"
      },
      {
        name: "LLM-API-Key-Proxy",
        url: "https://github.com/Mirrowel/LLM-API-Key-Proxy",
        tag: "Self-Hosting Tools",
        note: "LLM API Key Proxy"
      },
      {
        name: "Sukino-Findings",
        url: "https://rentry.org/Sukino-Findings",
        tag: "Roleplaying Chatbots",
        note: "AI Roleplay Resources"
      },
      {
        name: "PygmalionAI",
        url: "https://pygmalion.chat/",
        tag: "Roleplaying Chatbots",
        note: "Self-Hosted Roleplaying Models,"
      },
      {
        name: "FlowGPT",
        url: "https://flowgpt.com",
        tag: "Roleplaying Chatbots",
        note: "Roleplaying Chatbots / Some NSFW"
      },
      {
        name: "Chub",
        url: "https://chub.ai/",
        tag: "Roleplaying Chatbots",
        note: "Character Cards / Some NSFW"
      },
      {
        name: "Perchance",
        url: "https://perchance.org/ai-character-chat",
        tag: "Roleplaying Chatbots",
        note: "Roleplaying / No Sign-Up / Unlimited / Allows Images"
      },
      {
        name: "Llama + SillyTavern",
        url: "https://rentry.org/llama_v2_sillytavern",
        tag: "Roleplaying Chatbots",
        note: "Llama + SillyTavern Roleplaying Setup Guide / No Sign-Up"
      },
      {
        name: "KoboldAI",
        url: "https://koboldai.com/",
        tag: "Roleplaying Chatbots",
        note: "GUI for Roleplaying Chatbots / No Sign-Up"
      },
      {
        name: "Kajiwoto",
        url: "https://kajiwoto.ai/",
        tag: "Roleplaying Chatbots",
        note: "Chatbot Builders"
      },
      {
        name: "4thWall AI",
        url: "https://beta.4wall.ai/",
        tag: "Roleplaying Chatbots",
        note: "Roleplaying Chatbots"
      },
      {
        name: "WyvernChat",
        url: "https://app.wyvern.chat/",
        tag: "Roleplaying Chatbots",
        note: "Roleplaying Chatbots"
      },
      {
        name: "FictionLab",
        url: "https://fictionlab.ai/",
        tag: "Roleplaying Chatbots",
        note: "Roleplaying / Story Chatbot"
      },
      {
        name: "AI Dungeon",
        url: "https://aidungeon.com/",
        tag: "Roleplaying Chatbots",
        note: "Roleplaying / Story Chatbot / No Sign-Up"
      },
      {
        name: "Spellbound",
        url: "https://www.tryspellbound.com/",
        tag: "Roleplaying Chatbots",
        note: "Roleplaying / Story Chatbot / No Sign-Up"
      },
      {
        name: "TavernAI",
        url: "https://tavernai.net/",
        tag: "Roleplaying Chatbots",
        note: "Roleplaying / Story Chatbot"
      },
      {
        name: "KoboldAI Lite",
        url: "https://lite.koboldai.net/",
        tag: "Roleplaying Chatbots",
        note: "Roleplaying / No Sign-Up / Unlimited / Allows Images"
      },
      {
        name: "Crossing the Uncanny Valley",
        url: "https://www.sesame.com/research/crossing_the_uncanny_valley_of_voice#demo",
        tag: "Roleplaying Chatbots",
        note: "Realistic AI Voice Chatlooks"
      },
      {
        name: "Awesome AI Agents",
        url: "https://github.com/e2b-dev/awesome-ai-agents",
        tag: "Coding AIs",
        note: "Coding / Programming AIs"
      },
      {
        name: "Coding AI Benchmarks",
        url: "https://www.reddit.com/r/FREEMEDIAHECKYEAH/wiki/ai#wiki_.25B7_coding_benchmarks",
        tag: "Coding AIs"
      },
      {
        name: "Gemini CLI",
        url: "https://google-gemini.github.io/gemini-cli/",
        tag: "Coding AIs",
        note: "Coding AI"
      },
      {
        name: "GitHub Copilot",
        url: "https://github.com/features/copilot",
        tag: "Coding AIs",
        note: "Coding AI"
      },
      {
        name: "Google Antigravity",
        url: "https://antigravity.google/",
        tag: "Coding AIs",
        note: "Coding AI / Gemini 3 / Opus 4.5 / Limits Reset Every 5 Hours"
      },
      {
        name: "Sourcery",
        url: "https://sourcery.ai/",
        tag: "Coding AIs",
        note: "Auto-Pull Request Reviews"
      },
      {
        name: "Devv",
        url: "https://devv.ai/",
        tag: "Coding AIs",
        note: "Coding Search Engine"
      },
      {
        name: "Roo Code",
        url: "https://roocode.com/",
        tag: "Coding AIs",
        note: "Coding AI"
      },
      {
        name: "Code Web Chat",
        url: "https://codeweb.chat/",
        tag: "Coding AIs",
        note: "Coding AI / No Sign-Up"
      },
      {
        name: "Windsurf",
        url: "https://www.windsurf.com/",
        tag: "Coding AIs",
        note: "Coding AI"
      },
      {
        name: "Pieces",
        url: "https://pieces.app/",
        tag: "Coding AIs",
        note: "Multi-LLM Coding AI / GPT-4 / 4o for Free"
      },
      {
        name: "Qwen Code",
        url: "https://github.com/QwenLM/qwen-code",
        tag: "Coding AIs",
        note: "CLI Coding AI"
      },
      {
        name: "Llama Coder",
        url: "https://llamacoder.together.ai/",
        tag: "Coding AIs",
        note: "Code Generator / No Sign-Up"
      },
      {
        name: "imgcook",
        url: "https://imgcook.com",
        tag: "Coding AIs",
        note: "Coding AI / No Sign-Up"
      },
      {
        name: "Supermaven",
        url: "https://supermaven.com/",
        tag: "Coding AIs",
        note: "Coding AI / No Sign-Up"
      },
      {
        name: "OpenHands",
        url: "https://www.all-hands.dev/",
        tag: "Coding AIs",
        note: "Coding AI"
      },
      {
        name: "Continue",
        url: "https://continue.dev/",
        tag: "Coding AIs",
        note: "Coding AI"
      },
      {
        name: "Cursor",
        url: "https://rentry.co/FMHYB64#cursor",
        tag: "Coding AIs",
        note: "Coding AI"
      },
      {
        name: "GitWit",
        url: "https://gitwit.dev/",
        tag: "Coding AIs",
        note: "Coding AI"
      },
      {
        name: "AnyCoder",
        url: "https://huggingface.co/spaces/akhaliq/anycoder",
        tag: "Coding AIs",
        note: "Coding AI"
      },
      {
        name: "AI SDK",
        url: "https://sdk.vercel.ai/",
        tag: "Coding AIs",
        note: "Coding AI"
      },
      {
        name: "Qodo",
        url: "https://www.qodo.ai/",
        tag: "Coding AIs",
        note: "Coding AI"
      },
      {
        name: "Blackbox",
        url: "https://www.blackbox.ai/",
        tag: "Coding AIs",
        note: "Coding AI"
      },
      {
        name: "Seron",
        url: "https://www.seron.dev/",
        tag: "Coding AIs",
        note: "Coding AI"
      },
      {
        name: "Denigma",
        url: "https://denigma.app/",
        tag: "Coding AIs",
        note: "Coding AI / No Sign-Up"
      },
      {
        name: "Aider",
        url: "https://aider.chat/",
        tag: "Coding AIs",
        note: "Terminal Coding AI"
      },
      {
        name: "Codacy",
        url: "https://www.codacy.com/",
        tag: "Coding AIs",
        note: "Code Fixing AI"
      },
      {
        name: "Open Interpreter",
        url: "https://github.com/OpenInterpreter/open-interpreter",
        tag: "Coding AIs",
        note: "Run Code Locally / No Sign-Up"
      },
      {
        name: "Orchids",
        url: "https://orchids.app/",
        tag: "Coding AIs",
        note: "Text to Site Code"
      },
      {
        name: "v0",
        url: "https://v0.app/",
        tag: "Coding AIs",
        note: "Text to Site Code"
      },
      {
        name: "DeepSite",
        url: "https://huggingface.co/spaces/enzostvs/deepsite",
        tag: "Coding AIs",
        note: "Text to Site Code"
      },
      {
        name: "Bolt.new",
        url: "https://bolt.new/",
        tag: "Coding AIs",
        note: "AI Web App Builder"
      },
      {
        name: "Fragments",
        url: "https://fragments.e2b.dev/",
        tag: "Coding AIs",
        note: "AI App Builder"
      },
      {
        name: "Rork",
        url: "https://rork.com/",
        tag: "Coding AIs",
        note: "AI App Builder"
      },
      {
        name: "Code2prompt",
        url: "https://github.com/mufeedvh/code2prompt",
        tag: "Coding AIs",
        note: "Convert Codebase into Single LLM Prompt"
      },
      {
        name: "sindresorhus's Awesome ChatGPT",
        url: "https://github.com/sindresorhus/awesome-chatgpt",
        tag: "AI Tools",
        note: "AI Resources"
      },
      {
        name: "Every ChatGPT GUI",
        url: "https://github.com/billmei/every-chatgpt-gui",
        tag: "AI Tools",
        note: "ChatGPT GUI Index"
      },
      {
        name: "AI API Tools",
        url: "https://www.reddit.com/r/FREEMEDIAHECKYEAH/wiki/dev-tools/#wiki_.25B7_api_tools",
        tag: "AI Tools"
      },
      {
        name: "tldraw computer",
        url: "https://computer.tldraw.com/",
        tag: "AI Tools",
        note: "Create Component Workflows to Generate or Transform Data"
      },
      {
        name: "Page Assist",
        url: "https://github.com/n4ze3m/page-assist",
        tag: "AI Tools",
        note: "Extensions"
      },
      {
        name: "LLM",
        url: "https://llm.datasette.io/",
        tag: "AI Tools",
        note: "LLM CLI"
      },
      {
        name: "ChatPDF",
        url: "https://www.chatpdf.com/",
        tag: "AI Tools",
        note: "Turn Books / PDFs into Chatbots"
      },
      {
        name: "ChatGPT DeMod",
        url: "https://github.com/4as/ChatGPT-DeMod",
        tag: "AI Tools",
        note: "Block ChatGPT Moderation Checks"
      },
      {
        name: "Concierge",
        url: "https://askconcierge.ai/",
        tag: "AI Tools",
        note: "Connect Apps to AI"
      },
      {
        name: "MassiveMark",
        url: "https://www.bibcit.com/en/massivemark",
        tag: "AI Tools",
        note: "Convert LLM Chats to DOCX"
      },
      {
        name: "ChatGPT Widescreen",
        url: "https://chatgptevo.com/widescreen/",
        tag: "AI Tools",
        note: "ChatGPT Widescreen / Fullscreen"
      },
      {
        name: "Voice Control",
        url: "https://voicecontrol.chat/",
        tag: "AI Tools",
        note: "ChatGPT Voice Control"
      },
      {
        name: "screenpipe",
        url: "https://screenpi.pe/",
        tag: "AI Tools",
        note: "AI Screen Recorder / No Sign-Up"
      },
      {
        name: "ChatGPT Exporter",
        url: "https://greasyfork.org/en/scripts/456055",
        tag: "AI Tools",
        note: "Export Chats"
      },
      {
        name: "GPThemes",
        url: "https://github.com/itsmartashub/GPThemes",
        tag: "AI Tools",
        note: "ChatGPT Themes"
      },
      {
        name: "LLM Model VRAM Calculator",
        url: "https://huggingface.co/spaces/NyxKrage/LLM-Model-VRAM-Calculator",
        tag: "AI Tools",
        note: "LLM Requirement Calculators"
      },
      {
        name: "AI Piracy Resources",
        url: "https://rentry.org/aipiracyresources",
        tag: "AI Tools",
        note: "AI Piracy Guide / Resources"
      },
      {
        name: "L1B3RT4S",
        url: "https://github.com/elder-plinius/L1B3RT4S",
        tag: "AI Prompts",
        note: "Jailbreak Prompts"
      },
      {
        name: "BlackFriday GPTs Prompts",
        url: "https://github.com/friuns2/BlackFriday-GPTs-Prompts",
        tag: "AI Prompts",
        note: "Prompt Directory"
      },
      {
        name: "Leaked Prompts",
        url: "https://github.com/linexjlin/GPTs",
        tag: "AI Prompts",
        note: "Prompt Directory"
      },
      {
        name: "Prompt Engineering Guide",
        url: "https://www.promptingguide.ai",
        tag: "AI Prompts",
        note: "Prompting Guides"
      },
      {
        name: "r/ChatGPTJailbreak",
        url: "https://www.reddit.com/r/ChatGPTJailbreak/",
        tag: "AI Prompts",
        note: "AI Jailbreak Community"
      },
      {
        name: "ChatGPT System Prompt",
        url: "https://github.com/LouisShark/chatgpt_system_prompt",
        tag: "AI Prompts",
        note: "Prompt Directory"
      },
      {
        name: "The Big Prompt Library",
        url: "https://github.com/0xeb/TheBigPromptLibrary",
        tag: "AI Prompts",
        note: "Prompt Directory"
      },
      {
        name: "Jailbreak Listings",
        url: "https://rentry.org/jb-listing",
        tag: "AI Prompts",
        note: "Prompt Directory / Jailbreaks"
      },
      {
        name: "promptfoo",
        url: "https://www.promptfoo.dev/",
        tag: "AI Prompts",
        note: "Prompt Playgrounds"
      },
      {
        name: "Tensor Trust",
        url: "https://tensortrust.ai/",
        tag: "AI Prompts",
        note: "Prompting Skill Games"
      },
      {
        name: "Gobble Bot",
        url: "https://gobble.bot/",
        tag: "AI Prompts",
        note: "Generate Text Files for Chatbots"
      },
      {
        name: "LLM Explorer",
        url: "https://llm-explorer.com/",
        tag: "AI Indexes",
        note: "LLM Databases / Indexes"
      },
      {
        name: "FutureTools",
        url: "https://www.futuretools.io/?pricing-model=free",
        tag: "AI Indexes",
        note: "AI Directory"
      },
      {
        name: "Google Labs",
        url: "https://labs.google/",
        tag: "AI Indexes",
        note: "Google AI Experiments"
      },
      {
        name: "Perchance",
        url: "https://perchance.org/generators",
        tag: "AI Indexes",
        note: "Simple AI Builders"
      },
      {
        name: "YP for AI",
        url: "https://www.ypforai.com",
        tag: "AI Indexes",
        note: "AI Directory"
      },
      {
        name: "LLM Resources Hub",
        url: "https://llmresourceshub.vercel.app/",
        tag: "AI Indexes",
        note: "AI Directory"
      },
      {
        name: "Awesome AI Tools",
        url: "https://github.com/mahseema/awesome-ai-tools",
        tag: "AI Indexes",
        note: "AI Directory"
      },
      {
        name: "It's Better With AI",
        url: "https://itsbetterwithai.com/",
        tag: "AI Indexes",
        note: "AI Directory"
      },
      {
        name: "GPT Demo",
        url: "https://www.gptdemo.net/gpt/search?lg=en&cate=&keywords=&tags=free,&sort=popular",
        tag: "AI Indexes",
        note: "AI Directory"
      },
      {
        name: "ArtificialStudio",
        url: "https://app.artificialstudio.ai/tools",
        tag: "AI Indexes",
        note: "Multi-Tool Browser AIs"
      },
      {
        name: "Artificial Analysis",
        url: "https://artificialanalysis.ai/",
        tag: "AI Benchmarks",
        note: "Chatbot, Image, and Video Benchmarks"
      },
      {
        name: "Kaggle Benchmarks",
        url: "https://www.kaggle.com/benchmarks",
        tag: "AI Benchmarks",
        note: "Chatbot Leaderboards / Benchmarks"
      },
      {
        name: "LMArena",
        url: "https://lmarena.ai/leaderboard",
        tag: "AI Benchmarks",
        note: "Chatbot Leaderboards / Benchmarks"
      },
      {
        name: "OpenRouter",
        url: "https://openrouter.ai/rankings",
        tag: "AI Benchmarks",
        note: "Chatbot Popularity Rankings"
      },
      {
        name: "SEAL LLM Leaderboards",
        url: "https://scale.com/leaderboard",
        tag: "AI Benchmarks",
        note: "Chatbot Leaderboards"
      },
      {
        name: "Yupp Leaderboard",
        url: "https://yupp.ai/leaderboard",
        tag: "AI Benchmarks",
        note: "Chatbot Leaderboards / Benchmarks"
      },
      {
        name: "RankedAGI",
        url: "https://rankedagi.com/",
        tag: "AI Benchmarks",
        note: "Chatbot Leaderboards / Benchmarks"
      },
      {
        name: "LLM Stats",
        url: "https://llm-stats.com/",
        tag: "AI Benchmarks",
        note: "Chatbot Leaderboard"
      },
      {
        name: "OpenLM Arena",
        url: "https://openlm.ai/chatbot-arena/",
        tag: "AI Benchmarks",
        note: "Chatbot Leaderboard"
      },
      {
        name: "Wolfram LLM Benchmarking Project",
        url: "https://www.wolfram.com/llm-benchmarking-project/",
        tag: "AI Benchmarks",
        note: "Chatbot Leaderboards / Benchmarks"
      },
      {
        name: "Open VLM Leaderboard",
        url: "https://huggingface.co/spaces/opencompass/open_vlm_leaderboard",
        tag: "Specialized Benchmarks",
        note: "VLM Benchmark Leaderboard Aggregator"
      },
      {
        name: "Alpha Arena",
        url: "https://nof1.ai/",
        tag: "Specialized Benchmarks",
        note: "AI Investing Ability Benchmark"
      },
      {
        name: "DesignArena",
        url: "https://www.designarena.ai/",
        tag: "Specialized Benchmarks",
        note: "AI Design Benchmarks"
      },
      {
        name: "EQ-Bench",
        url: "https://eqbench.com/",
        tag: "Specialized Benchmarks",
        note: "AI Emotional Intelligence Benchmarks"
      },
      {
        name: "MathArena",
        url: "https://matharena.ai/",
        tag: "Specialized Benchmarks",
        note: "AI Mathematics Competitions / Benchmarks"
      },
      {
        name: "Simple Bench",
        url: "https://simple-bench.com/",
        tag: "Specialized Benchmarks",
        note: "AI Human Reasoning Benchmarks"
      },
      {
        name: "AI Elo",
        url: "https://aielo.co/",
        tag: "Specialized Benchmarks",
        note: "AI Game Competitions / Benchmarks"
      },
      {
        name: "VoxelBench",
        url: "https://voxelbench.ai/",
        tag: "Specialized Benchmarks",
        note: "Minecraft AI Generation Benchmark"
      },
      {
        name: "SWEBench",
        url: "https://www.swebench.com/",
        tag: "Coding Benchmarks",
        note: "Software Engineering AI Leaderboard / Benchmarks"
      },
      {
        name: "Aider LLM Leaderboards",
        url: "https://aider.chat/docs/leaderboards/",
        tag: "Coding Benchmarks",
        note: "Coding AI Leaderboard / Benchmarks"
      },
      {
        name: "AIBenchmarks",
        url: "https://aibenchmarks.net/",
        tag: "Coding Benchmarks",
        note: "Coding AI Leaderboard / Benchmarks"
      },
      {
        name: "WebDev Arena",
        url: "https://lmarena.ai/leaderboard/webdev",
        tag: "Coding Benchmarks",
        note: "Coding AI Leaderboard / Benchmarks"
      },
      {
        name: "TextFX",
        url: "https://textfx.withgoogle.com/",
        tag: "AI Writing Tools",
        note: "AI Creative Writing Tools / No Sign-Up"
      },
      {
        name: "Scrip AI",
        url: "https://scripai.com/",
        tag: "AI Writing Tools",
        note: "Online AI Text Tools"
      },
      {
        name: "Dreamily",
        url: "https://dreamily.ai/",
        tag: "AI Writing Tools",
        note: "Story Writing AI"
      },
      {
        name: "PerchanceStory",
        url: "https://perchancestory.com/",
        tag: "AI Writing Tools",
        note: "Story Writing AI"
      },
      {
        name: "Quarkle",
        url: "https://quarkle.ai/",
        tag: "AI Writing Tools",
        note: "AI Writing Assistant"
      },
      {
        name: "VBench",
        url: "https://huggingface.co/spaces/Vchitect/VBench_Leaderboard",
        tag: "Video Generation",
        note: "Video Generation Model Leaderboard"
      },
      {
        name: "Grok Imagine",
        url: "https://grok.com/imagine",
        tag: "Video Generation",
        note: "100 Daily / Imagine 0.9"
      },
      {
        name: "Sora",
        url: "https://openai.com/index/sora/",
        tag: "Video Generation",
        note: "6 Daily,"
      },
      {
        name: "Bing Create",
        url: "https://www.bing.com/images/create",
        tag: "Video Generation",
        note: "Sora 1 / No Image Input"
      },
      {
        name: "GeminiGen AI",
        url: "https://geminigen.ai/",
        tag: "Video Generation",
        note: "Unlimited / Sora 2 / Veo 3.1 / Nano Banana Pro"
      },
      {
        name: "PigenAI",
        url: "https://pigenai.art/",
        tag: "Video Generation",
        note: "10 Per Hour"
      },
      {
        name: "Whisk",
        url: "https://labs.google/fx/en/tools/whisk",
        tag: "Video Generation",
        note: "Veo 3 / 10 Monthly"
      },
      {
        name: "Vheer",
        url: "https://vheer.com/",
        tag: "Video Generation",
        note: "Unlimited / No Sign-Up"
      },
      {
        name: "Dreamina",
        url: "https://dreamina.capcut.com/ai-tool/home",
        tag: "Video Generation",
        note: "2 Daily"
      },
      {
        name: "Opal Veo 3",
        url: "https://opal.withgoogle.com/?flow=drive:/16qMbrhlc7gjTfI1zpnKbyoBxEcDRi4om&shared&mode=app",
        tag: "Video Generation",
        note: "Veo 3 / Use Alt Account"
      },
      {
        name: "PixVerse",
        url: "https://pixverse.ai/",
        tag: "Video Generation",
        note: "3 Daily"
      },
      {
        name: "Genmo",
        url: "https://www.genmo.ai/",
        tag: "Video Generation",
        note: "30 Monthly"
      },
      {
        name: "LMArena",
        url: "https://discord.com/invite/lmarena",
        tag: "Video Generation",
        note: "5 Daily / Random Models / Discord Only / Check #how-to-video-bot"
      },
      {
        name: "Vivago",
        url: "https://vivago.ai/",
        tag: "Video Generation",
        note: "1 Daily"
      },
      {
        name: "Wan AI",
        url: "https://wan.video/",
        tag: "Video Generation"
      },
      {
        name: "FramePack",
        url: "https://github.com/colinurbs/FramePack-Studio",
        tag: "Video Generation",
        note: "Desktop App / Local Models / NVIDIA GPU Required"
      },
      {
        name: "Eggnog",
        url: "https://www.eggnog.ai/",
        tag: "Video Generation",
        note: "AI Character Video Remixer + Editor"
      },
      {
        name: "LMArena Text to Image",
        url: "https://lmarena.ai/leaderboard/text-to-image",
        tag: "Image Generation",
        note: "Image Generator Benchmarks / Leaderboards"
      },
      {
        name: "AI Studio",
        url: "https://aistudio.google.com/generate-image",
        tag: "Image Generation",
        note: "Imagen 4 + Ultra / Nano Banana / Sign-Up Required"
      },
      {
        name: "LMArena",
        url: "https://lmarena.ai/?mode=direct&chat-modality=image",
        tag: "Image Generation",
        note: "Nano Banana Pro / Multiple Generators / Editing / Reset Limits w"
      },
      {
        name: "Hunyuan Image Generation",
        url: "https://hunyuan.tencent.com/image/en",
        tag: "Image Generation",
        note: "Hunyuan Image 3.0 / Unlimited"
      },
      {
        name: "Image-Editor",
        url: "https://image-editor.org/",
        tag: "Image Generation",
        note: "Unlimited / Editing / Nano Banana"
      },
      {
        name: "Recraft",
        url: "https://www.recraft.ai/",
        tag: "Image Generation",
        note: "30 Daily / Sign-Up Required"
      },
      {
        name: "ZonerAI",
        url: "https://zonerai.com/",
        tag: "Image Generation",
        note: "Unlimited / Editing"
      },
      {
        name: "Perchance",
        url: "https://perchance.org/ai-photo-generator",
        tag: "Image Generation",
        note: "Chroma / Unlimited / No Sign-Up"
      },
      {
        name: "ImageFX",
        url: "https://labs.google/fx/tools/image-fx",
        tag: "Image Generation",
        note: "Imagen 4 / Unlimited / Region-Based / Sign-Up Required"
      },
      {
        name: "Z-Image",
        url: "https://huggingface.co/spaces/Tongyi-MAI/Z-Image-Turbo",
        tag: "Image Generation",
        note: "z-Image"
      },
      {
        name: "Image Editor",
        url: "https://theresanaiforthat.com/@taaft/image-to-image-generator/",
        tag: "Image Generation",
        note: "Unlimited / Editing / Flux Kontext Dev"
      },
      {
        name: "Mage",
        url: "https://www.mage.space/",
        tag: "Image Generation",
        note: "Flux Schnell"
      },
      {
        name: "AIGazou",
        url: "https://muryou-aigazou.com/",
        tag: "Image Generation",
        note: "Flux / Stable Diffustion / Chroma / Unlimited"
      },
      {
        name: "Reve Image",
        url: "https://app.reve.com",
        tag: "Image Generation",
        note: "20 Daily / Editing / Sign-Up Required"
      },
      {
        name: "Coze",
        url: "https://space.coze.cn/",
        tag: "Image Generation",
        note: "Seadream 4.0 / SoTA Image Gen / 50 Daily / Sign-Up with Phone # Required"
      },
      {
        name: "imgsys",
        url: "https://imgsys.org/",
        tag: "Image Generation",
        note: "Compare Generators / Unlimited / No Direct Mode"
      },
      {
        name: "Diffusers Image Outpaint",
        url: "https://huggingface.co/spaces/fffiloni/diffusers-image-outpaint",
        tag: "Image Generation",
        note: "AI Image Extender"
      },
      {
        name: "Genie",
        url: "https://lumalabs.ai/genie",
        tag: "Image Generation",
        note: "3D Image Generators"
      },
      {
        name: "Interactive Scenes",
        url: "https://lumalabs.ai/interactive-scenes",
        tag: "Image Generation",
        note: "Generate Interactive Scenes"
      },
      {
        name: "Illusion Diffusion",
        url: "https://huggingface.co/spaces/AP123/IllusionDiffusion",
        tag: "Image Generation",
        note: "Illusion Artwork Generator"
      },
      {
        name: "Stability Matrix",
        url: "https://lykos.ai/",
        tag: "Local Frontends"
      },
      {
        name: "Invoke",
        url: "https://invoke-ai.github.io/InvokeAI/",
        tag: "Local Frontends"
      },
      {
        name: "ComfyUI",
        url: "https://www.comfy.org/",
        tag: "Local Frontends"
      },
      {
        name: "Fooocus",
        url: "https://github.com/lllyasviel/Fooocus",
        tag: "Local Frontends"
      },
      {
        name: "Mochi Diffusion",
        url: "https://github.com/MochiDiffusion/MochiDiffusion",
        tag: "Local Frontends",
        note: "Stable Diffusion for Mac"
      },
      {
        name: "DiffusionBee",
        url: "https://diffusionbee.com/",
        tag: "Local Frontends",
        note: "Stable Diffusion for Mac"
      },
      {
        name: "Automatic1111",
        url: "https://github.com/AUTOMATIC1111/stable-diffusion-webui",
        tag: "Local Frontends"
      },
      {
        name: "StableStudio",
        url: "https://github.com/Stability-AI/StableStudio",
        tag: "Local Frontends"
      },
      {
        name: "Easy Diffusion",
        url: "https://easydiffusion.github.io/",
        tag: "Local Frontends"
      },
      {
        name: "Makeayo",
        url: "https://makeayo.com",
        tag: "Local Frontends"
      },
      {
        name: "biniou",
        url: "https://github.com/Woolverine94/biniou",
        tag: "Local Frontends"
      },
      {
        name: "Sygil WebUI",
        url: "https://sygil-dev.github.io/sygil-webui/",
        tag: "Local Frontends"
      },
      {
        name: "Radiata",
        url: "https://ddpn08.github.io/Radiata/en/",
        tag: "Local Frontends"
      },
      {
        name: "SD WebUI Forge",
        url: "https://github.com/lllyasviel/stable-diffusion-webui-forge",
        tag: "Local Frontends"
      },
      {
        name: "ComfyUI-Zluda",
        url: "https://github.com/patientx/ComfyUI-Zluda",
        tag: "Local Frontends"
      },
      {
        name: "Amuse",
        url: "https://huggingface.co/TensorStack/Amuse",
        tag: "Local Frontends",
        note: "Stable Diffusion for AMD Systems"
      },
      {
        name: "Paper2GUI",
        url: "https://github.com/Baiyuetribe/paper2gui/blob/main/README_en.md",
        tag: "Guides / Tools",
        note: "AI Image Resources"
      },
      {
        name: "Civitai",
        url: "https://civitai.com/",
        tag: "Guides / Tools",
        note: "SD Model Index"
      },
      {
        name: "Prompy",
        url: "https://www.prompy.me/",
        tag: "Guides / Tools",
        note: "Prompt Indexes"
      },
      {
        name: "A Traveler's Guide to the Latent Space",
        url: "https://sweet-hall-e72.notion.site/A-Traveler-s-Guide-to-the-Latent-Space-85efba7e5e6a40e5bd3cae980f30235f",
        tag: "Guides / Tools",
        note: "AI Art Guide"
      },
      {
        name: "ImagePromptGuru",
        url: "https://imagepromptguru.net/",
        tag: "Guides / Tools",
        note: "Determine Image Prompts"
      },
      {
        name: "SD Dynamic Prompts",
        url: "https://github.com/adieyal/sd-dynamic-prompts",
        tag: "Guides / Tools",
        note: "Extension for Automatic1111"
      },
      {
        name: "AI Horde",
        url: "https://stablehorde.net/",
        tag: "Guides / Tools",
        note: "Stable Diffusion GPU Hoarde,,"
      },
      {
        name: "IOPaint",
        url: "https://www.iopaint.com/",
        tag: "Guides / Tools",
        note: "Image Fill / Item Removal"
      },
      {
        name: "Unstable Diffusion",
        url: "https://discord.com/invite/unstablediffusion",
        tag: "Guides / Tools",
        note: "AI Image Community"
      },
      {
        name: "Generative AI for Beginners",
        url: "https://microsoft.github.io/generative-ai-for-beginners/",
        tag: "Guides / Tools",
        note: "Generative AI Guides"
      },
      {
        name: "Suno",
        url: "https://suno.com/",
        tag: "Audio Generation",
        note: "10 Daily"
      },
      {
        name: "MusicFX",
        url: "https://labs.google/fx/tools/music-fx",
        tag: "Audio Generation"
      },
      {
        name: "WolframTones",
        url: "https://tones.wolfram.com/",
        tag: "Audio Generation"
      },
      {
        name: "Stable Audio",
        url: "https://www.stableaudio.com/",
        tag: "Audio Generation"
      },
      {
        name: "Fake Music Generator",
        url: "https://www.fakemusicgenerator.com/",
        tag: "Audio Generation"
      },
      {
        name: "MusicGen",
        url: "https://github.com/facebookresearch/audiocraft/blob/main/docs/MUSICGEN.md",
        tag: "Audio Generation"
      },
      {
        name: "Sonauto",
        url: "https://sonauto.ai/",
        tag: "Audio Generation"
      },
      {
        name: "Waveformer",
        url: "https://waveformer.replicate.dev/",
        tag: "Audio Generation"
      },
      {
        name: "SOUNDRAW",
        url: "https://soundraw.io/",
        tag: "Audio Generation"
      },
      {
        name: "Mubert",
        url: "https://mubert.com/",
        tag: "Audio Generation"
      },
      {
        name: "AIVA",
        url: "https://aiva.ai/",
        tag: "Audio Generation"
      },
      {
        name: "Boomy",
        url: "https://boomy.com/",
        tag: "Audio Generation"
      },
      {
        name: "Melobytes",
        url: "https://melobytes.com/en",
        tag: "Audio Generation"
      },
      {
        name: "MusicGPT",
        url: "https://musicgpt.com/",
        tag: "Audio Generation"
      },
      {
        name: "AI Jukebox",
        url: "https://huggingface.co/spaces/enzostvs/ai-jukebox",
        tag: "Audio Generation"
      },
      {
        name: "Eapy",
        url: "https://home.eapy.io/",
        tag: "Audio Generation",
        note: "MIDI Sample Generator"
      },
      {
        name: "Pack Generator",
        url: "https://output.com/products/pack-generator",
        tag: "Audio Generation",
        note: "Sample Pack Generator"
      },
      {
        name: "MMAudio",
        url: "https://hkchengrex.com/MMAudio/",
        tag: "Audio Generation",
        note: "Generate Audio for Silent Videos"
      },
      {
        name: "WOMBO",
        url: "https://www.wombo.ai/",
        tag: "Audio Generation",
        note: "AI Powered Lip Sync"
      },
      {
        name: "TTS Online",
        url: "https://www.text-to-speech.online/",
        tag: "Text to Speech"
      },
      {
        name: "Uberduck",
        url: "https://uberduck.ai/",
        tag: "Text to Speech"
      },
      {
        name: "Google Illuminate",
        url: "https://illuminate.google.com/",
        tag: "Text to Speech",
        note: "Generate AI Conversations"
      },
      {
        name: "ElevenLabs",
        url: "https://elevenlabs.io/",
        tag: "Text to Speech"
      },
      {
        name: "Google Speech Gen",
        url: "https://aistudio.google.com/generate-speech",
        tag: "Text to Speech"
      },
      {
        name: "TTS-WebUI",
        url: "https://ttswebui.com/",
        tag: "Text to Speech"
      },
      {
        name: "FakeYou",
        url: "https://fakeyou.com/",
        tag: "Text to Speech"
      },
      {
        name: "Tortoise TTS",
        url: "https://github.com/neonbjb/tortoise-tts",
        tag: "Text to Speech"
      },
      {
        name: "Bark",
        url: "https://github.com/suno-ai/bark",
        tag: "Text to Speech"
      },
      {
        name: "TTSOpenAI",
        url: "https://ttsopenai.com/",
        tag: "Text to Speech"
      },
      {
        name: "GPT-SoVITS",
        url: "https://github.com/RVC-Boss/GPT-SoVITS",
        tag: "Text to Speech"
      },
      {
        name: "Kyutai TTS",
        url: "https://kyutai.org/next/tts",
        tag: "Text to Speech"
      },
      {
        name: "LazyPy",
        url: "https://lazypy.ro/tts/",
        tag: "Text to Speech"
      },
      {
        name: "Kokoro TTS",
        url: "https://huggingface.co/spaces/hexgrad/Kokoro-TTS",
        tag: "Text to Speech"
      },
      {
        name: "Ondoku",
        url: "https://ondoku3.com/en/",
        tag: "Text to Speech"
      },
      {
        name: "Speechma",
        url: "https://speechma.com/",
        tag: "Text to Speech"
      },
      {
        name: "Kokoro-82M",
        url: "https://huggingface.co/hexgrad/Kokoro-82M",
        tag: "Text to Speech"
      },
      {
        name: "Chatterbox",
        url: "https://huggingface.co/spaces/ResembleAI/Chatterbox",
        tag: "Text to Speech"
      },
      {
        name: "AnyVoiceLab",
        url: "https://anyvoicelab.com/long-form-text-to-speech-converter/",
        tag: "Text to Speech"
      },
      {
        name: "VoiceCraft",
        url: "https://github.com/jasonppy/VoiceCraft",
        tag: "Text to Speech"
      },
      {
        name: "EmotiVoice",
        url: "https://github.com/netease-youdao/EmotiVoice",
        tag: "Text to Speech"
      },
      {
        name: "Cartesia",
        url: "https://play.cartesia.ai/",
        tag: "Text to Speech"
      },
      {
        name: "Fish Audio",
        url: "https://fish.audio/",
        tag: "Text to Speech"
      },
      {
        name: "Audio-WebUI",
        url: "https://github.com/gitmylo/audio-webui",
        tag: "Text to Speech"
      },
      {
        name: "VanillaVoice",
        url: "https://www.vanillavoice.com/",
        tag: "Text to Speech"
      },
      {
        name: "LOVO",
        url: "https://lovo.ai/",
        tag: "Text to Speech"
      },
      {
        name: "SoundofText",
        url: "https://soundoftext.com/",
        tag: "Text to Speech"
      },
      {
        name: "FreeTTS",
        url: "https://freetts.com/",
        tag: "Text to Speech"
      },
      {
        name: "Hume",
        url: "https://www.hume.ai/",
        tag: "Text to Speech"
      },
      {
        name: "NaturalReaders",
        url: "https://www.naturalreaders.com/online/",
        tag: "Text to Speech"
      },
      {
        name: "AIVocal",
        url: "https://aivocal.io/",
        tag: "Text to Speech"
      },
      {
        name: "Moe TTS",
        url: "https://huggingface.co/spaces/skytnt/moe-tts",
        tag: "Text to Speech"
      },
      {
        name: "Applio",
        url: "https://applio.org/",
        tag: "Voice Change / Clone",
        note: "Voice Cloning / No Sign-Up"
      },
      {
        name: "RVC V2",
        url: "https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI/blob/main/docs/en/README.en.md",
        tag: "Voice Change / Clone",
        note: "RVC V2 Voice Cloning (Locally)"
      },
      {
        name: "Voice Changer",
        url: "https://github.com/w-okada/voice-changer/blob/master/docs_i18n/README_en.md",
        tag: "Voice Change / Clone",
        note: "Real-Time Voice Changer (W-Okada)"
      },
      {
        name: "Replay",
        url: "https://www.weights.com/replay",
        tag: "Voice Change / Clone",
        note: "RVC Desktop App"
      },
      {
        name: "Weights",
        url: "https://www.weights.com/",
        tag: "Voice Change / Clone",
        note: "AI Voice Models and Guides"
      },
      {
        name: "AnyVoiceLab",
        url: "https://anyvoicelab.com/voice-cloning/",
        tag: "Voice Change / Clone",
        note: "Voice Cloning / No Sign-Up"
      },
      {
        name: "AllVoiceLab",
        url: "https://www.allvoicelab.com/",
        tag: "Voice Change / Clone",
        note: "Voice Cloning"
      },
      {
        name: "Zyphra",
        url: "https://playground.zyphra.com/audio",
        tag: "Voice Change / Clone",
        note: "Voice Cloning"
      },
      {
        name: "MultiSong Leaderboard",
        url: "https://mvsep.com/quality_checker/multisong_leaderboard",
        tag: "Voice Removal / Separation",
        note: "Music & Voice Separation AI Leaderboards"
      },
      {
        name: "UVR5 UI",
        url: "https://huggingface.co/spaces/Eddycrack864/UVR5-UI",
        tag: "Voice Removal / Separation"
      },
      {
        name: "MVSEP",
        url: "https://mvsep.com/",
        tag: "Voice Removal / Separation"
      },
      {
        name: "Splitter",
        url: "https://www.bandlab.com/splitter",
        tag: "Voice Removal / Separation"
      },
      {
        name: "MDX23",
        url: "https://github.com/jarredou/MVSEP-MDX23-Colab_v2",
        tag: "Voice Removal / Separation"
      },
      {
        name: "Music-Source-Separation",
        url: "https://github.com/jarredou/Music-Source-Separation-Training-Colab-Inference",
        tag: "Voice Removal / Separation"
      },
      {
        name: "VocalRemover",
        url: "https://vocalremover.org/",
        tag: "Voice Removal / Separation"
      },
      {
        name: "Audacity Effects",
        url: "https://www.audacityteam.org/download/openvino/",
        tag: "Voice Removal / Separation"
      },
      {
        name: "Ultimate Vocal Remover",
        url: "https://colab.research.google.com/github/NaJeongMo/Colaboratory-Notebook-for-Ultimate-Vocal-Remover/blob/main/Vocal%20Remover%205_arch.ipynb",
        tag: "Voice Removal / Separation"
      },
      {
        name: "Remove Vocals",
        url: "https://www.remove-vocals.com/",
        tag: "Voice Removal / Separation"
      },
      {
        name: "Vocali.se",
        url: "https://vocali.se/en",
        tag: "Voice Removal / Separation"
      },
      {
        name: "Mazmazika",
        url: "https://www.mazmazika.com/",
        tag: "Voice Removal / Separation"
      },
      {
        name: "Ezstems",
        url: "https://ezstems.com/",
        tag: "Voice Removal / Separation"
      }
    ],
    filters: [
      {
        label: "Chatbots",
        match: [
          "chatbot",
          "chatbots",
          "chat"
        ]
      },
      {
        label: "Coding",
        match: [
          "coding",
          "code",
          "programming",
          "developer"
        ]
      },
      {
        label: "Image",
        match: [
          "image",
          "images",
          "photo"
        ]
      },
      {
        label: "Video",
        match: [
          "video",
          "sora",
          "veo"
        ]
      },
      {
        label: "Writing",
        match: [
          "writing",
          "text",
          "writer"
        ]
      },
      {
        label: "Prompts",
        match: [
          "prompt",
          "prompts",
          "jailbreak"
        ]
      },
      {
        label: "Local",
        match: [
          "local",
          "desktop"
        ]
      },
      {
        label: "Self-hosted",
        match: [
          "self-hosted",
          "self hosted"
        ]
      },
      {
        label: "Models",
        match: [
          "model",
          "models",
          "llm"
        ]
      },
      {
        label: "Benchmarks",
        match: [
          "benchmark",
          "leaderboard",
          "rankings"
        ]
      }
    ]
  },
  {
    slug: "anime",
    name: "Anime",
    title: "Anime Streaming",
    icon: "Sparkles",
    description: "Anime streaming sites, indexes, subs, dubs and discovery resources.",
    sites: [
      {
        name: "Wotaku",
        url: "https://wotaku.wiki/websites",
        tag: "Anime Streaming",
        note: "Anime Site Indexes",
        featured: true
      },
      {
        name: "AnimeKai",
        url: "https://animekai.to/home",
        tag: "Anime Streaming",
        note: "Hard Subs / Dub / Auto-Next"
      },
      {
        name: "Miruro",
        url: "https://www.miruro.com/",
        tag: "Anime Streaming",
        note: "Hard Subs / Dub / Auto-Next"
      },
      {
        name: "HiAnime",
        url: "https://hianime.to/",
        tag: "Anime Streaming",
        note: "Sub / Dub / Auto-Next",
        premium: true,
        pinned: true,
        premiumRank: 1
      },
      {
        name: "HiAnime Resources",
        url: "https://hianime.tv/",
        tag: "Anime Streaming",
        premium: true
      }
    ],
    filters: [
      {
        label: "Indexes",
        match: [
          "index",
          "indexes"
        ]
      },
      {
        label: "Sub/Dub",
        match: [
          "sub",
          "subs",
          "dub"
        ]
      },
      {
        label: "Auto-next",
        match: [
          "auto-next",
          "autonext"
        ]
      },
      {
        label: "Resources",
        match: [
          "resource",
          "resources"
        ]
      }
    ]
  },
  {
    slug: "manga",
    name: "Manga",
    title: "Manga & Webtoons",
    icon: "BookOpen",
    description: "Manga readers, indexes and webtoon sources in ranked order.",
    sites: [
      {
        name: "Wotaku",
        url: "https://wotaku.wiki/websites#manga",
        tag: "Manga",
        note: "Manga Sites Indexes",
        featured: true
      },
      {
        name: "Rawmangaz",
        url: "https://claraiscute.neocities.org/Guides/rawmangaz/",
        tag: "Manga",
        note: "List of Raw Manga Sites"
      },
      {
        name: "Weeb Central",
        url: "https://weebcentral.com/",
        tag: "Manga"
      },
      {
        name: "MangaDex",
        url: "https://mangadex.org/",
        tag: "Manga",
        premium: true,
        pinned: true,
        premiumRank: 1
      },
      {
        name: "MangaPark",
        url: "https://mangapark.net/",
        tag: "Manga",
        premium: true
      },
      {
        name: "Comix",
        url: "https://comix.to/",
        tag: "Manga"
      },
      {
        name: "MangaFire",
        url: "https://mangafire.to/",
        tag: "Manga"
      },
      {
        name: "MangaNato",
        url: "https://www.manganato.gg/",
        tag: "Manga"
      },
      {
        name: "BATO.TO",
        url: "https://bato.to/",
        tag: "Manga"
      },
      {
        name: "Kagane",
        url: "https://kagane.org/",
        tag: "Manga"
      },
      {
        name: "Nyaa Manga / LNs",
        url: "https://nyaa.si/?f=0&c=3_0&q=",
        tag: "Manga",
        note: "Torrents"
      },
      {
        name: "MangaKatana",
        url: "https://mangakatana.com/",
        tag: "Manga"
      },
      {
        name: "Atsumaru",
        url: "https://atsu.moe/",
        tag: "Manga"
      },
      {
        name: "MangaBuddy",
        url: "https://mangabuddy.com",
        tag: "Manga"
      },
      {
        name: "MangaBall",
        url: "https://mangaball.net/",
        tag: "Manga"
      },
      {
        name: "mangapill",
        url: "https://mangapill.com/",
        tag: "Manga"
      },
      {
        name: "Like Manga",
        url: "https://likemanga.in/",
        tag: "Manga"
      },
      {
        name: "MangaHere",
        url: "https://www.mangahere.cc/",
        tag: "Manga"
      },
      {
        name: "MangaTaro",
        url: "https://mangataro.org/",
        tag: "Manga"
      },
      {
        name: "Rive Manga",
        url: "https://rivestream.org/manga",
        tag: "Manga"
      },
      {
        name: "MangaHaven",
        url: "https://mangahaven.net/",
        tag: "Manga"
      },
      {
        name: "Anibite Manga",
        url: "https://anibite.cc/manga",
        tag: "Manga"
      },
      {
        name: "The Manga Library",
        url: "https://rentry.co/FMHYB64#the-manga-library",
        tag: "Manga"
      },
      {
        name: "MangaHub",
        url: "https://mangahub.io/",
        tag: "Manga"
      },
      {
        name: "Cubari Proxy",
        url: "https://proxy.cubari.moe/",
        tag: "Manga",
        note: "Multi Site Web Client"
      },
      {
        name: "MangaBerri",
        url: "https://mangaberri.com/",
        tag: "Manga",
        note: "Use"
      },
      {
        name: "Mgeko",
        url: "https://www.mgeko.cc/",
        tag: "Manga",
        note: "Manhwa / Manhua"
      },
      {
        name: "Webtoon",
        url: "https://www.webtoons.com/",
        tag: "Manga",
        note: "Manhwa"
      },
      {
        name: "Toonily",
        url: "https://toonily.com/",
        tag: "Manga",
        note: "Manhwa"
      },
      {
        name: "ManhwaClan",
        url: "https://manhwaclan.com/",
        tag: "Manga",
        note: "Manhwa"
      },
      {
        name: "AquaReader",
        url: "https://aquareader.net/",
        tag: "Manga",
        note: "Manhua"
      },
      {
        name: "Great Discord Links",
        url: "https://discord.gg/xAsyVb52a9",
        tag: "Manga",
        note: "Manga Scanlation Groups"
      },
      {
        name: "Madokami",
        url: "https://wotaku.wiki/guides/manga/madokami",
        tag: "Manga",
        note: "Makokami Download Guide"
      },
      {
        name: "MediaBang",
        url: "https://medibang.com/mpc/",
        tag: "Manga",
        note: "User-Created Manga"
      },
      {
        name: "MP4DIRECTS",
        url: "https://mp4directs.com/",
        tag: "Manga",
        note: "Manga Downloads"
      },
      {
        name: "MangaUpdates",
        url: "https://www.mangaupdates.com/",
        tag: "Manga",
        note: "Manga Database / Releases Updates"
      },
      {
        name: "Manga CSE",
        url: "https://cse.google.com/cse?cx=006516753008110874046:4im0fkhej3z",
        tag: "Manga",
        note: "Multi-Site Manga Search"
      },
      {
        name: "PlayTorrio",
        url: "https://playtorrio.xyz/",
        tag: "Manga",
        note: "Manga App / Windows"
      },
      {
        name: "Seanime",
        url: "https://seanime.app/",
        tag: "Manga",
        note: "Self-Hosted Manga App"
      },
      {
        name: "Webcomic Reader",
        url: "https://openuserjs.org/scripts/anka-213/Webcomic_Reader",
        tag: "Manga",
        note: "Preloads Images, Remembers Progress and Keyboard Support"
      },
      {
        name: "BallonsTranslator",
        url: "https://github.com/dmMaze/BallonsTranslator/blob/master/README_EN.md",
        tag: "Manga",
        note: "Manga Translators"
      },
      {
        name: "Manga-Manager",
        url: "https://github.com/MangaManagerORG/Manga-Manager",
        tag: "Manga",
        note: "Manga Managers"
      },
      {
        name: "Scan Updates",
        url: "https://www.scanupdates.com/",
        tag: "Manga",
        note: "Scan Release Updates"
      }
    ],
    filters: [
      {
        label: "Readers",
        match: [
          "reader",
          "readers",
          "manga"
        ]
      },
      {
        label: "Downloads",
        match: [
          "download",
          "torrent"
        ]
      },
      {
        label: "Tools",
        match: [
          "tool",
          "tools",
          "manager"
        ]
      },
      {
        label: "Translators",
        match: [
          "translator",
          "translate"
        ]
      },
      {
        label: "Updates",
        match: [
          "updates",
          "release"
        ]
      },
      {
        label: "Webtoon",
        match: [
          "webtoon"
        ]
      }
    ]
  },
  {
    slug: "live-tv",
    name: "Live TV",
    title: "Live TV & Channels",
    icon: "Tv",
    description: "Live TV directories, IPTV players and channel resources.",
    sites: [
      {
        name: "tv.garden",
        url: "https://tv.garden/",
        tag: "Live TV",
        note: "TV / Sports",
        featured: true
      },
      {
        name: "PlayTorrio IPTV",
        url: "https://playtorrioiptv.pages.dev/",
        tag: "Live TV",
        note: "TV / Sports"
      },
      {
        name: "NTV",
        url: "https://ntvstream.cx/",
        tag: "Live TV",
        note: "TV / Sports / Aggregator"
      },
      {
        name: "DADDYLIVE",
        url: "https://daddylive.nl/",
        tag: "Live TV",
        note: "TV / Sports",
        premium: true,
        pinned: true,
        premiumRank: 1
      },
      {
        name: "EasyWebTV",
        url: "https://zhangboheng.github.io/Easy-Web-TV-M3u8/routes/countries.html",
        tag: "Live TV",
        note: "TV / Sports",
        premium: true
      },
      {
        name: "DaddyLive TV",
        url: "https://dlhd.dad/24-7-channels.php",
        tag: "Live TV",
        note: "TV"
      }
    ],
    filters: [
      {
        label: "IPTV",
        match: [
          "iptv",
          "m3u8",
          "playlist"
        ]
      },
      {
        label: "Sports",
        match: [
          "sports"
        ]
      },
      {
        label: "Players",
        match: [
          "player"
        ]
      },
      {
        label: "Android",
        match: [
          "android"
        ]
      },
      {
        label: "Smart TV",
        match: [
          "smart tv",
          "samsung",
          "lg tv",
          "firestick"
        ]
      }
    ]
  },
  {
    slug: "sports",
    name: "Live Sports",
    title: "Live Sports Streams",
    icon: "Trophy",
    description: "Sports calendars, stream aggregators and live match resources.",
    sites: [
      {
        name: "/sport calendars/, 2",
        url: "https://dan.valeena.dev/guides/sports-calendar",
        tag: "Live Sports",
        note: "Importable Sports Calendars",
        featured: true
      },
      {
        name: "SportyHunter",
        url: "https://sportyhunter.com/",
        tag: "Live Sports"
      },
      {
        name: "Streamed",
        url: "https://streamed.pk/",
        tag: "Live Sports"
      },
      {
        name: "NTV",
        url: "https://ntvstream.cx/",
        tag: "Live Sports",
        note: "TV / Sports / Aggregator",
        premium: true,
        pinned: true,
        premiumRank: 1
      },
      {
        name: "WatchSports",
        url: "https://watchsports.to/",
        tag: "Live Sports",
        note: "Stream Aggregator",
        premium: true
      },
      {
        name: "DaddyLive",
        url: "https://dlhd.dad/",
        tag: "Live Sports",
        note: "TV / Sports"
      }
    ],
    filters: [
      {
        label: "Calendars",
        match: [
          "calendar",
          "calendars"
        ]
      },
      {
        label: "Aggregators",
        match: [
          "aggregator"
        ]
      },
      {
        label: "Streams",
        match: [
          "stream",
          "streams"
        ]
      },
      {
        label: "TV",
        match: [
          "tv"
        ]
      }
    ]
  },
  {
    slug: "music",
    name: "Music",
    title: "Music & Audio",
    icon: "Music",
    description: "Music streaming, radio, discovery and audio resources.",
    sites: [
      {
        name: "YouTube Music",
        url: "https://music.youtube.com/",
        tag: "Streaming Sites",
        note: "YouTube Music WebUIs",
        featured: true
      },
      {
        name: "YouTube Music Tools",
        url: "https://themesong.app/",
        tag: "Streaming Sites"
      },
      {
        name: "DAB Music Player",
        url: "https://dab.yeet.su/",
        tag: "Streaming Sites",
        note: "Browser Music / Lossless / Sign-Up Required"
      },
      {
        name: "Reddit Music Player",
        url: "https://reddit.musicplayer.io/",
        tag: "Streaming Sites",
        note: "Subreddit Music Player",
        premium: true,
        pinned: true,
        premiumRank: 1
      },
      {
        name: "SoundCloud",
        url: "https://soundcloud.com/",
        tag: "Streaming Sites",
        note: "User Made Songs",
        premium: true
      },
      {
        name: "ArtistGrid",
        url: "https://artistgrid.cx/",
        tag: "Streaming Sites",
        note: "Unreleased"
      },
      {
        name: "Spotify",
        url: "https://open.spotify.com/",
        tag: "Streaming Sites",
        note: "Web Player"
      },
      {
        name: "squid.wtf",
        url: "https://tidal.squid.wtf",
        tag: "Streaming Sites",
        note: "HiFi Tidal Instances"
      },
      {
        name: "Audiomack",
        url: "https://audiomack.com/",
        tag: "Streaming Sites",
        note: "Browser Music"
      },
      {
        name: "Pandora",
        url: "https://www.pandora.com/",
        tag: "Streaming Sites",
        note: "Browser Music"
      },
      {
        name: "Jango",
        url: "https://jango.com/",
        tag: "Streaming Sites",
        note: "Browser Music"
      },
      {
        name: "YAMS",
        url: "https://yams.tf/",
        tag: "Streaming Sites",
        note: "Browser Music / Lossless / Sign-Up Required"
      },
      {
        name: "SoundClick",
        url: "https://www.soundclick.com/default.cfm",
        tag: "Streaming Sites",
        note: "Browser Music"
      },
      {
        name: "Mixupload",
        url: "https://mixupload.com/",
        tag: "Streaming Sites",
        note: "Browser Music"
      },
      {
        name: "zvu4no",
        url: "https://zvu4no.org/",
        tag: "Streaming Sites",
        note: "Russian Music / Use"
      },
      {
        name: "jiosaavn",
        url: "https://www.jiosaavn.com/",
        tag: "Streaming Sites",
        note: "Browser Music"
      },
      {
        name: "Ballsack TV",
        url: "https://bsky.app/profile/feed.ballsack.tv",
        tag: "Streaming Sites",
        note: "MTV Style User-Submitted Music Video Feed"
      },
      {
        name: "Hype Machine",
        url: "https://hypem.com/popular",
        tag: "Streaming Sites",
        note: "Rising"
      },
      {
        name: "Bandcamp",
        url: "https://bandcamp.com/discover/free-music",
        tag: "Streaming Sites",
        note: "Free Music Release Platform"
      },
      {
        name: "Mirlo",
        url: "https://mirlo.space/",
        tag: "Streaming Sites",
        note: "Free Music Release Platform"
      },
      {
        name: "Newgrounds Audio",
        url: "https://www.newgrounds.com/audio",
        tag: "Streaming Sites",
        note: "User-Made Electronic Music"
      },
      {
        name: "Audius",
        url: "https://audius.co/",
        tag: "Streaming Sites",
        note: "User Made Music"
      },
      {
        name: "AudionautiX",
        url: "https://audionautix.com/",
        tag: "Streaming Sites",
        note: "Mood-Based Streaming"
      },
      {
        name: "LostMyspace",
        url: "http://lostmyspace.com/",
        tag: "Streaming Sites",
        note: "Lost Myspace Songs"
      },
      {
        name: "Openwhyd",
        url: "https://openwhyd.org/",
        tag: "Streaming Sites",
        note: "Music Sharing Community"
      }
    ],
    filters: [
      {
        label: "Streaming",
        match: [
          "stream",
          "streaming",
          "web player"
        ]
      },
      {
        label: "Radio",
        match: [
          "radio"
        ]
      },
      {
        label: "Podcasts",
        match: [
          "podcast",
          "podcasts"
        ]
      },
      {
        label: "Downloads",
        match: [
          "download",
          "ripping"
        ]
      },
      {
        label: "Lyrics",
        match: [
          "lyric",
          "lyrics"
        ]
      },
      {
        label: "Tools",
        match: [
          "tool",
          "tools"
        ]
      }
    ]
  },
  {
    slug: "ebooks",
    name: "eBooks",
    title: "eBooks & Audiobooks",
    icon: "Library",
    description: "Ebook, audiobook and public-domain reading resources.",
    sites: [
      {
        name: "Open Slum",
        url: "https://open-slum.org/",
        tag: "Ebooks",
        note: "Book Site Index / Uptime Tracking",
        featured: true
      },
      {
        name: "Anna's Archive",
        url: "https://annas-archive.org/",
        tag: "Ebooks",
        note: "Books / Comics"
      },
      {
        name: "Z-Library",
        url: "https://z-lib.gd/",
        tag: "Ebooks",
        note: "Books / Comics,,"
      },
      {
        name: "Mobilism",
        url: "https://forum.mobilism.org",
        tag: "Ebooks",
        note: "Books / Audiobooks / Magazines / Newspapers",
        premium: true,
        pinned: true,
        premiumRank: 1
      },
      {
        name: "MyAnonaMouse",
        url: "https://www.myanonamouse.net/",
        tag: "Ebooks",
        note: "Books / Audiobooks / Comics / Sheet Music",
        premium: true
      },
      {
        name: "Library Genesis",
        url: "https://libgen.li/",
        tag: "Ebooks",
        note: "Books / Comics / Manga"
      },
      {
        name: "Internet Archive",
        url: "https://archive.org/details/texts",
        tag: "Ebooks",
        note: "Books / Audiobooks / Magazines / Newspapers"
      },
      {
        name: "WeLib",
        url: "https://welib.org/",
        tag: "Ebooks",
        note: "Anna's Archive Mirror"
      },
      {
        name: "eBookBB",
        url: "https://ebookbb.in/",
        tag: "Ebooks",
        note: "Books / Download"
      },
      {
        name: "iBookPile",
        url: "https://ibookpile.in/",
        tag: "Ebooks",
        note: "Books / Download"
      },
      {
        name: "Liber3",
        url: "https://liber3.eth.limo/",
        tag: "Ebooks",
        note: "Book Search / Download"
      },
      {
        name: "BookSee",
        url: "https://en.booksee.org/",
        tag: "Ebooks",
        note: "Book Search / Download"
      },
      {
        name: "eBookoz",
        url: "https://ebookoz.net/",
        tag: "Ebooks",
        note: "Books"
      },
      {
        name: "Bookstagram",
        url: "https://vk.com/bookstagram_eng",
        tag: "Ebooks",
        note: "Books / Magazines / VK"
      },
      {
        name: "dpgroup",
        url: "https://www.dpgroup.org/",
        tag: "Ebooks",
        note: "Books / Magazines / Sign-Up"
      },
      {
        name: "Library Land",
        url: "https://library.land/",
        tag: "Ebooks",
        note: "Books / Online Reading"
      },
      {
        name: "BookFrom.net",
        url: "https://www.bookfrom.net/",
        tag: "Ebooks",
        note: "Books / Online Reading"
      },
      {
        name: "Novel12",
        url: "https://novel12.com/",
        tag: "Ebooks",
        note: "Books / Online Reading"
      },
      {
        name: "ReadOnlineFreeBook",
        url: "https://readonlinefreebook.com/",
        tag: "Ebooks",
        note: "Books / Online Reading"
      },
      {
        name: "NovelsArchive",
        url: "https://t.me/NovelsArchive",
        tag: "Ebooks",
        note: "Books / Telegram"
      },
      {
        name: "BooksMania",
        url: "https://t.me/booksmania",
        tag: "Ebooks",
        note: "Books / Telegram"
      },
      {
        name: "BookArticlesBot",
        url: "https://t.me/BookArticlesBot",
        tag: "Ebooks",
        note: "Books / Telegram"
      },
      {
        name: "FreeBannedBooks",
        url: "https://freebannedbooks.org/",
        tag: "Ebooks",
        note: "US Banned Books"
      },
      {
        name: "Calibre",
        url: "https://calibre-ebook.com/",
        tag: "Ebooks",
        note: "Ebook Manager / Downloader"
      },
      {
        name: "Reading CSE",
        url: "https://cse.google.com/cse?cx=006516753008110874046:s9ddesylrm8",
        tag: "Ebooks",
        note: "Multi-Site Book Search"
      },
      {
        name: "Flibusta",
        url: "https://flibusta.is/",
        tag: "Ebooks",
        note: "Russian Ebook Library / Sign-Up / Use"
      },
      {
        name: "The Free Book Library",
        url: "https://ebooks.i2p/",
        tag: "Ebooks",
        note: "I2P Required"
      },
      {
        name: "r/FreeEBOOKS",
        url: "https://reddit.com/r/FreeEBOOKS",
        tag: "Ebooks",
        note: "Ebook Subreddit"
      },
      {
        name: "Book Search Guide",
        url: "https://docs.google.com/document/d/1ZwWs8JOrlkrrqiHwkQSwc4_NM85Zbzc9t9ifQ1rHZgM/mobilebasic",
        tag: "Ebooks",
        note: "Guide to Finding Articles / Books"
      },
      {
        name: "Request Guide",
        url: "https://github.com/fmhy/FMHY/wiki/FMHY%E2%80%90Notes.md#irc-highway-note",
        tag: "Ebooks"
      },
      {
        name: "Guide",
        url: "https://www.reddit.com/r/Piracy/comments/2oftbu/guide_the_idiot_proof_guide_to_downloading_ebooks/",
        tag: "Ebooks"
      },
      {
        name: "Mobilism Audiobooks",
        url: "https://forum.mobilism.org/viewforum.php?f=124",
        tag: "Downloading"
      },
      {
        name: "AudiobookBay",
        url: "https://audiobookbay.lu/",
        tag: "Downloading",
        note: "Torrents"
      },
      {
        name: "Audiobook CSE",
        url: "https://cse.google.com/cse?cx=006516753008110874046:cwbbza56vhd",
        tag: "Downloading",
        note: "Multi-Site Audiobook Search"
      },
      {
        name: "AudioBooksBee",
        url: "https://audiobooksbee.com/",
        tag: "Downloading"
      },
      {
        name: "LearnOutLoud",
        url: "https://www.learnoutloud.com/Free-Audiobooks",
        tag: "Downloading"
      },
      {
        name: "Golden Audiobooks",
        url: "https://goldenaudiobook.net/",
        tag: "Downloading"
      },
      {
        name: "DigitalBook",
        url: "https://www.digitalbook.io/",
        tag: "Downloading"
      },
      {
        name: "Librivox",
        url: "https://librivox.org/",
        tag: "Downloading"
      },
      {
        name: "Book Radio",
        url: "https://bookradio.vercel.app/",
        tag: "Downloading"
      },
      {
        name: "Audiobooks For Soul",
        url: "https://audiobooks4soul.com/",
        tag: "Downloading"
      },
      {
        name: "AppAudiobooks",
        url: "https://appaudiobooks.net/",
        tag: "Downloading"
      },
      {
        name: "LitGu.ru",
        url: "https://litgu.ru/",
        tag: "Downloading",
        note: "Use"
      },
      {
        name: "audiobooksEnglish",
        url: "https://t.me/audiobooks_English",
        tag: "Downloading",
        note: "Telegram"
      },
      {
        name: "Audible (selected)",
        url: "https://t.me/+GV_tJ_U7em04YjU9",
        tag: "Downloading",
        note: "Telegram"
      },
      {
        name: "FreeClassicAudiobooks",
        url: "https://www.freeclassicaudiobooks.com/",
        tag: "Downloading",
        note: "Classic Audiobooks"
      },
      {
        name: "Storynory",
        url: "https://www.storynory.com/",
        tag: "Downloading",
        note: "Children Audio Stories"
      },
      {
        name: "Audiobooks Poetry",
        url: "https://archive.org/details/audio_bookspoetry",
        tag: "Downloading",
        note: "Audiobooks / Poetry"
      },
      {
        name: "audiobook-dl",
        url: "https://github.com/jo1gi/audiobook-dl",
        tag: "Downloading",
        note: "Audiobook Download Tool"
      },
      {
        name: "Tokybook",
        url: "https://tokybook.com/",
        tag: "Streaming"
      },
      {
        name: "NEPU Audiobooks",
        url: "https://nepu.to/ebooks",
        tag: "Streaming"
      },
      {
        name: "FullLengthAudiobooks",
        url: "https://fulllengthaudiobooks.net/",
        tag: "Streaming"
      },
      {
        name: "HDAudiobooks",
        url: "https://hdaudiobooks.net/",
        tag: "Streaming"
      },
      {
        name: "BigAudiobooks",
        url: "https://bigaudiobooks.net/",
        tag: "Streaming"
      },
      {
        name: "HotAudioBooks",
        url: "https://hotaudiobooks.com/",
        tag: "Streaming"
      },
      {
        name: "BookAudiobook",
        url: "https://bookaudiobook.net/",
        tag: "Streaming"
      },
      {
        name: "GalaxyAudiobooks",
        url: "https://galaxyaudiobook.com/",
        tag: "Streaming"
      },
      {
        name: "Audiozaic",
        url: "https://audiozaic.com/",
        tag: "Streaming"
      },
      {
        name: "zAudiobooks",
        url: "https://zaudiobooks.com/",
        tag: "Streaming"
      },
      {
        name: "Find Audiobook",
        url: "https://findaudiobook.app/",
        tag: "Streaming"
      },
      {
        name: "Audio AZ",
        url: "https://audioaz.com/",
        tag: "Streaming"
      },
      {
        name: "r/audiobooksonyoutube",
        url: "https://reddit.com/r/audiobooksonyoutube",
        tag: "Streaming"
      },
      {
        name: "PlayTorrio",
        url: "https://playtorrio.xyz/",
        tag: "Streaming",
        note: "Audiobook App / Windows"
      },
      {
        name: "Spotify Audiobooks",
        url: "https://open.spotify.com/artist/1FSWXfsYsosTxjcV9WoLax",
        tag: "Streaming",
        note: "Select Playlists"
      }
    ],
    filters: [
      {
        label: "eBooks",
        match: [
          "ebook",
          "ebooks",
          "book"
        ]
      },
      {
        label: "Audiobooks",
        match: [
          "audiobook",
          "audiobooks"
        ]
      },
      {
        label: "Public Domain",
        match: [
          "public domain"
        ]
      },
      {
        label: "PDF",
        match: [
          "pdf"
        ]
      },
      {
        label: "Readers",
        match: [
          "reader",
          "readers"
        ]
      },
      {
        label: "Textbooks",
        match: [
          "textbook",
          "textbooks"
        ]
      },
      {
        label: "Academic",
        match: [
          "academic",
          "papers"
        ]
      }
    ]
  },
  {
    slug: "comics",
    name: "Comics",
    title: "Comics",
    icon: "BookMarked",
    description: "Comic reading sites, archives and comic discovery resources.",
    sites: [
      {
        name: "ReadComicsOnline",
        url: "https://readcomiconline.li/",
        tag: "Comics",
        featured: true
      },
      {
        name: "BatCave",
        url: "https://batcave.biz/",
        tag: "Comics",
        note: "May Require VPN"
      },
      {
        name: "GetComics",
        url: "https://getcomics.org/",
        tag: "Comics",
        note: "Download Comics"
      },
      {
        name: "ComicBookPlus",
        url: "https://comicbookplus.com/",
        tag: "Comics",
        note: "Golden Age Comics",
        premium: true,
        pinned: true,
        premiumRank: 1
      },
      {
        name: "Explosm",
        url: "https://explosm.net/rcg",
        tag: "Comics",
        note: "Cyanide & Happiness Webcomics",
        premium: true
      },
      {
        name: "xkcd",
        url: "https://xkcd.com/",
        tag: "Comics",
        note: "xkcd Webcomics"
      },
      {
        name: "Comic CSE",
        url: "https://cse.google.com/cse?cx=006516753008110874046:p4hgytyrohg",
        tag: "Comics",
        note: "Multi-Site Comic Search"
      },
      {
        name: "Cover",
        url: "https://frenchfrysoftware.com/cover/",
        tag: "Comics",
        note: "Comic Readers / Managers"
      },
      {
        name: "XOXO Comics",
        url: "https://xoxocomic.com/",
        tag: "Comics"
      },
      {
        name: "ReadAllComics",
        url: "https://readallcomics.com/",
        tag: "Comics"
      },
      {
        name: "Read Comics Online",
        url: "https://readcomicsonline.ru/",
        tag: "Comics"
      },
      {
        name: "4chan /co/",
        url: "https://boards.4channel.org/co/catalog#s=official%20win",
        tag: "Comics",
        note: "Weekly Downloads"
      },
      {
        name: "ZipComic",
        url: "https://www.zipcomic.com/",
        tag: "Comics"
      },
      {
        name: "OldComicsWorld",
        url: "https://oldcomicsworld.blogspot.com/",
        tag: "Comics",
        note: "Golden Age Comic Downloads"
      },
      {
        name: "DigitalComicMuseum",
        url: "https://digitalcomicmuseum.com/",
        tag: "Comics",
        note: "Golden Age Comic Downloads"
      },
      {
        name: "Comics Kingdom",
        url: "https://comicskingdom.com/",
        tag: "Comics",
        note: "Comics Strips"
      },
      {
        name: "GoComics",
        url: "https://www.gocomics.com/",
        tag: "Comics",
        note: "Comics Strips,"
      },
      {
        name: "The Oatmeal",
        url: "https://theoatmeal.com/",
        tag: "Comics",
        note: "Webcomics"
      },
      {
        name: "Hiveworks Comics",
        url: "https://www.thehiveworks.com/",
        tag: "Comics",
        note: "Webcomics"
      },
      {
        name: "Loading Artist",
        url: "https://loadingartist.com/",
        tag: "Comics",
        note: "Webcomics"
      },
      {
        name: "Collective of Heroes",
        url: "https://collectiveofheroes.net/",
        tag: "Comics",
        note: "Superhero Webcomics"
      },
      {
        name: "Comic Book Library",
        url: "http://nv3x2jozywh63fkohn5mwp2d73vasusjixn3im3ueof52fmbjsigw6ad.onion/",
        tag: "Comics",
        note: "Tor Required"
      },
      {
        name: "ComicEater",
        url: "https://github.com/kanjieater/ComicEater",
        tag: "Comics",
        note: "Comic Archiving Tools"
      },
      {
        name: "Comics Downloader",
        url: "https://github.com/Girbons/comics-downloader",
        tag: "Comics",
        note: "Comic Downloaders"
      },
      {
        name: "ComicReader",
        url: "https://comicreader.netlify.app/",
        tag: "Comics",
        note: "Online Comic Reader"
      },
      {
        name: "ComicFury",
        url: "https://comicfury.com/",
        tag: "Comics",
        note: "User-Made Comics"
      },
      {
        name: "Comic Translate",
        url: "https://github.com/ogkalu2/comic-translate",
        tag: "Comics",
        note: "Comic Translator"
      },
      {
        name: "Webcomix",
        url: "https://github.com/J-CPelletier/webcomix",
        tag: "Comics",
        note: "Webcomics Downloader"
      },
      {
        name: "Komga",
        url: "https://komga.org/",
        tag: "Comics",
        note: "Comic / Manga Media Server"
      },
      {
        name: "ComicTagger",
        url: "https://github.com/comictagger/comictagger",
        tag: "Comics",
        note: "Comic Metadata Tagger"
      }
    ],
    filters: [
      {
        label: "Comics",
        match: [
          "comic",
          "comics"
        ]
      },
      {
        label: "Webcomics",
        match: [
          "webcomic",
          "webcomics"
        ]
      },
      {
        label: "Archives",
        match: [
          "archive",
          "archives"
        ]
      },
      {
        label: "Tools",
        match: [
          "tool",
          "tools"
        ]
      }
    ]
  },
  {
    slug: "asian-drama",
    name: "Asian Drama",
    title: "Asian Drama",
    icon: "Drama",
    description: "Asian drama streaming indexes and TV/movie sources.",
    sites: [
      {
        name: "EverythingMoe",
        url: "https://everythingmoe.com/section/drama",
        tag: "Drama Streaming",
        note: "Index",
        featured: true
      },
      {
        name: "GoPlay",
        url: "https://goplay.su/",
        tag: "Drama Streaming",
        note: "TV / Movies"
      },
      {
        name: "Dramacool",
        url: "https://dramacool.com.tr/",
        tag: "Drama Streaming",
        note: "TV / Movies"
      },
      {
        name: "Einthusan",
        url: "https://einthusan.tv/intro/",
        tag: "Drama Streaming",
        note: "Movies",
        premium: true,
        pinned: true,
        premiumRank: 1
      },
      {
        name: "kisskh",
        url: "https://kisskh.ovh/",
        tag: "Drama Streaming",
        note: "TV / Movies",
        premium: true
      },
      {
        name: "Dramahood",
        url: "https://dramahood.top/",
        tag: "Drama Streaming",
        note: "TV / Movies"
      },
      {
        name: "Asiaflix",
        url: "https://asiaflix.net/",
        tag: "Drama Streaming",
        note: "TV / Movies"
      },
      {
        name: "Vidbox",
        url: "https://vidbox.cc/asian-drama",
        tag: "Drama Streaming",
        note: "TV / Movies"
      },
      {
        name: "KissAsian",
        url: "https://kissasian.video/",
        tag: "Drama Streaming",
        note: "TV / Movies"
      },
      {
        name: "Dramacool.sr",
        url: "https://www12.dramacool.sr/",
        tag: "Drama Streaming",
        note: "TV / Movies"
      },
      {
        name: "Dramacool9",
        url: "https://dramacools9.cam/",
        tag: "Drama Streaming",
        note: "TV / Movies"
      }
    ],
    filters: [
      {
        label: "Indexes",
        match: [
          "index",
          "indexes"
        ]
      },
      {
        label: "TV",
        match: [
          "tv"
        ]
      },
      {
        label: "Movies",
        match: [
          "movie",
          "movies"
        ]
      }
    ]
  },
  {
    slug: "games",
    name: "Games",
    title: "Games",
    icon: "Gamepad2",
    description: "Game download indexes, browser games, emulators and gaming resources.",
    sites: [
      {
        name: "r/PiratedGames Mega",
        url: "https://rentry.org/pgames",
        tag: "Download Games",
        note: "Piracy Indexes",
        featured: true
      },
      {
        name: "Wotaku",
        url: "https://wotaku.wiki/games",
        tag: "Download Games",
        note: "Otaku Games Indexes"
      },
      {
        name: "CS.RIN.RU",
        url: "https://cs.rin.ru/forum",
        tag: "Download Games",
        note: "Download / Torrent / Signup / PW: cs.rin.ru"
      },
      {
        name: "CS.RIN Tools",
        url: "https://github.com/fmhy/FMHY/wiki/FMHY%E2%80%90Notes.md#csrin-search",
        tag: "Download Games",
        note: "Important)",
        premium: true,
        pinned: true,
        premiumRank: 1
      },
      {
        name: "SteamRIP",
        url: "https://steamrip.com/",
        tag: "Download Games",
        note: "Download / Pre-Installed",
        premium: true
      },
      {
        name: "AnkerGames",
        url: "https://ankergames.net/",
        tag: "Download Games",
        note: "Download / Pre-Installed"
      },
      {
        name: "GOG Games",
        url: "https://gog-games.to/",
        tag: "Download Games",
        note: "Download / Torrent / GOG Games Only"
      },
      {
        name: "UnionCrax",
        url: "https://union-crax.xyz/",
        tag: "Download Games",
        note: "Download / Pre-Installed"
      },
      {
        name: "AstralGames",
        url: "https://astral-games.xyz/",
        tag: "Download Games",
        note: "Download / Achievements / Pre-Installed"
      },
      {
        name: "Online Fix",
        url: "https://online-fix.me/",
        tag: "Download Games",
        note: "Download / Torrent / Multiplayer / Signup"
      },
      {
        name: "SteamUnderground",
        url: "https://steamunderground.net/",
        tag: "Download Games",
        note: "Download / Pre-Installed"
      },
      {
        name: "Ova Games",
        url: "https://www.ovagames.com/",
        tag: "Download Games",
        note: "Download / PW: www.ovagames.com"
      },
      {
        name: "Torrminatorr",
        url: "https://forum.torrminatorr.com/",
        tag: "Download Games",
        note: "Download / Forum / Sign-Up Required"
      },
      {
        name: "Virgil Game Search",
        url: "https://virgil.samidy.com/Games/",
        tag: "Download Games",
        note: "Multi-Site Search Engines"
      },
      {
        name: "g4u",
        url: "https://g4u.to/",
        tag: "Download Games",
        note: "Download / PW: 404"
      },
      {
        name: "GLoad",
        url: "https://gload.to/",
        tag: "Download Games",
        note: "Download / Use"
      },
      {
        name: "GameBounty",
        url: "https://gamebounty.world/",
        tag: "Download Games",
        note: "Download"
      },
      {
        name: "scene cat",
        url: "https://rentry.co/FMHYB64#scene-cat",
        tag: "Download Games",
        note: "Download"
      },
      {
        name: "Fluxy Repacks",
        url: "https://fluxyrepacks.xyz/games",
        tag: "Download Games",
        note: "Download"
      },
      {
        name: "GoMorGames",
        url: "https://gomorgames.com/",
        tag: "Download Games",
        note: "Download"
      },
      {
        name: "appnetica",
        url: "https://appnetica.com/",
        tag: "Download Games",
        note: "Torrent / Pre-Installed / Use"
      },
      {
        name: "AtopGames",
        url: "https://atopgames.com/",
        tag: "Download Games",
        note: "Download / Pre-Installed"
      },
      {
        name: "ElEnemigos",
        url: "https://elenemigos.com/",
        tag: "Download Games",
        note: "Download / PW: elenemigos.com / Use"
      },
      {
        name: "Reloaded Steam",
        url: "https://reloadedsteam.com/",
        tag: "Download Games",
        note: "Download / Pre-Installed"
      },
      {
        name: "SteamGG",
        url: "https://steamgg.net/",
        tag: "Download Games",
        note: "Download / Pre-Installed"
      },
      {
        name: "Rexa Games",
        url: "https://rexagames.com/",
        tag: "Download Games",
        note: "Download / Pre-Installed"
      },
      {
        name: "SteamOra",
        url: "https://steamora.net/",
        tag: "Download Games",
        note: "Download / Pre-Installed"
      },
      {
        name: "TriahGames",
        url: "https://triahgames.com/",
        tag: "Download Games",
        note: "Download / PW: www.triahgames.com"
      },
      {
        name: "GetFreeGames",
        url: "https://getfreegames.net/",
        tag: "Download Games",
        note: "Download"
      },
      {
        name: "desolation",
        url: "https://rentry.co/FMHYB64#desolation",
        tag: "Download Games",
        note: "Download"
      },
      {
        name: "World of PC Games",
        url: "https://worldofpcgames.com/",
        tag: "Download Games",
        note: "Download / Pre-Installed / Use"
      },
      {
        name: "Games4U",
        url: "https://games4u.org/",
        tag: "Download Games",
        note: "Download / Use / Sources on DDL Pages"
      },
      {
        name: "CG Games",
        url: "https://www.cg-gamespc.com/",
        tag: "Download Games",
        note: "Download"
      },
      {
        name: "GamePCFull",
        url: "https://gamepcfull.com/",
        tag: "Download Games",
        note: "Download"
      },
      {
        name: "IRC Games",
        url: "https://redd.it/x804wg",
        tag: "Download Games",
        note: "Download Games via IRC"
      },
      {
        name: "FreeToGame",
        url: "https://www.freetogame.com/games",
        tag: "Download Games",
        note: "F2P Games"
      },
      {
        name: "Anti Denuvo Sanctuary",
        url: "https://rentry.co/FMHYB64#ads",
        tag: "Download Games",
        note: "Denuvo Games / Works Offline"
      },
      {
        name: "ROM Heaven CSF",
        url: "https://rentry.co/FMHYB64#csf",
        tag: "Download Games",
        note: "Clean Steam Files"
      },
      {
        name: "Allchemy",
        url: "https://allchemy.io/",
        tag: "Browser Games",
        note: "Infinite Item Crafting Games"
      },
      {
        name: "The World's Biggest Pac-Man",
        url: "https://worldsbiggestpacman.com/",
        tag: "Browser Games",
        note: "Infinite Custom Pac-Man"
      },
      {
        name: "Mario Kart PC",
        url: "https://mkpc.malahieude.net/mariokart.php",
        tag: "Browser Games",
        note: "Browser SNES Style Mario Kart / Multiplayer"
      },
      {
        name: "Marble Blast Gold Web",
        url: "https://marbleblast.vaniverse.io/",
        tag: "Browser Games",
        note: "Browser Marble Blast"
      },
      {
        name: "QWOP",
        url: "https://www.foddy.net/Athletics.html",
        tag: "Browser Games",
        note: "Ragdoll Running Game"
      },
      {
        name: "SMBGames",
        url: "https://smbgames.be/",
        tag: "Browser Games",
        note: "Browser Super Mario"
      },
      {
        name: "SMWGames",
        url: "https://www.smwgames.com/",
        tag: "Browser Games",
        note: "Modded Browser Super Mario World"
      },
      {
        name: "Level Share Square",
        url: "https://levelsharesquare.com/",
        tag: "Browser Games",
        note: "Custom Mario Fangame Maps"
      },
      {
        name: "Jelly Mario",
        url: "https://jellymar.io/",
        tag: "Browser Games",
        note: "Jelly Super Mario"
      },
      {
        name: "Snubby",
        url: "https://rentry.co/FMHYB64#sr-game",
        tag: "Browser Games",
        note: "Browser Slime Rancher"
      },
      {
        name: "CelesteClassic",
        url: "https://maddymakesgamesinc.itch.io/celesteclassic",
        tag: "Browser Games",
        note: "Full Classic Celeste"
      },
      {
        name: "Mega Man Games",
        url: "https://www.megamangames.net/",
        tag: "Browser Games",
        note: "Browser Mega Man"
      },
      {
        name: "TENNIS!",
        url: "https://snek-vunderkind.vercel.app/games/tennis.html",
        tag: "Browser Games",
        note: "JavaScript Pong"
      },
      {
        name: "SpaceCadetPinball",
        url: "https://alula.github.io/SpaceCadetPinball",
        tag: "Browser Games",
        note: "Browser Space Cadet Pinball"
      },
      {
        name: "Google Snake Mods",
        url: "https://googlesnakemods.com/",
        tag: "Browser Games"
      },
      {
        name: "LEGO Island Web Port",
        url: "https://isle.pizza/",
        tag: "Browser Games",
        note: "Browser LEGO Island"
      },
      {
        name: "Flappy Bird",
        url: "https://flappybird.io/",
        tag: "Browser Games",
        note: "HTML5 Flappy Bird"
      },
      {
        name: "Lain Game",
        url: "https://laingame.net/",
        tag: "Browser Games",
        note: "Lain Game Browser Emulator"
      },
      {
        name: "You Have Not Died Of Dysentery",
        url: "https://woe-industries.itch.io/you-have-not-died-of-dysentery",
        tag: "Browser Games",
        note: "Oregon Trail with Alt Dysentery Mechanics"
      },
      {
        name: "The Circle",
        url: "https://the-circle.app/",
        tag: "Browser Games",
        note: "Dodge Circles"
      },
      {
        name: "JoeDangerTheGame",
        url: "https://joedangerthegame.com/",
        tag: "Browser Games",
        note: "Trials Inspired Game"
      },
      {
        name: "Polka Dot Game",
        url: "https://www.polkadotgame.com/",
        tag: "Browser Games",
        note: "Dodge & Eat Dots"
      },
      {
        name: "Launch Ball",
        url: "https://launchball.sciencemuseum.org.uk/",
        tag: "Browser Games",
        note: "Physics Game w / Map Creator"
      },
      {
        name: "Spinner",
        url: "https://hyperspace-wizard.itch.io/spinner",
        tag: "Browser Games",
        note: "Spinner Timing Game"
      },
      {
        name: "Ehmorris",
        url: "https://ehmorris.com/lander/",
        tag: "Browser Games",
        note: "Spaceship Landing Game"
      },
      {
        name: "Dino Swords",
        url: "https://dinoswords.gg/",
        tag: "Browser Games",
        note: "Stay Alive by Jumping / Destroying Cacti"
      },
      {
        name: "Web osu!mania",
        url: "https://webosumania.com/",
        tag: "Browser Games",
        note: "Browser osu!mania Beatmaps"
      },
      {
        name: "Taiko Web",
        url: "https://cjdgrevival.com/",
        tag: "Browser Games",
        note: "Taiko no Tatsujin / Rhythm Game"
      },
      {
        name: "Rhythm Plus",
        url: "https://rhythm-plus.com",
        tag: "Browser Games",
        note: "Rhythm Game"
      },
      {
        name: "Bemuse",
        url: "https://bemuse.ninja/",
        tag: "Browser Games",
        note: "Rhythm Game"
      },
      {
        name: "Pulsus",
        url: "https://www.pulsus.cc/play/",
        tag: "Browser Games",
        note: "3x3 Letter Tile Rhythm Game"
      },
      {
        name: "Sans Fight",
        url: "https://jcw87.github.io/c2-sans-fight/",
        tag: "Browser Games",
        note: "Undertale Fight Simulator"
      },
      {
        name: "DB Evolution",
        url: "https://www.txori.com/dbdevolution",
        tag: "Browser Games",
        note: "Dragon Ball Fighting Game"
      },
      {
        name: "Slope Plus",
        url: "https://coweggs.itch.io/slope-plus",
        tag: "Browser Games",
        note: "Downhill Ball Game"
      },
      {
        name: "Rooms",
        url: "https://rooms.xyz/",
        tag: "Browser Games",
        note: "Room Design Game"
      },
      {
        name: "Haxball",
        url: "https://www.haxball.com/",
        tag: "Browser Games",
        note: "Physics-Based Soccer"
      },
      {
        name: "Mexican Train",
        url: "https://mexicantrain.online/",
        tag: "Browser Games",
        note: "Domino Train Game / Sign-Up Required"
      },
      {
        name: "racing-game",
        url: "https://racing.pmnd.rs/",
        tag: "Browser Games",
        note: "Driving Game / Sign-Up Required"
      },
      {
        name: "The Race",
        url: "https://therace.montblanclegend.com/",
        tag: "Browser Games",
        note: "Driving Game"
      },
      {
        name: "slow roads",
        url: "https://slowroads.io/",
        tag: "Browser Games",
        note: "Driving Game"
      },
      {
        name: "The Multiverse",
        url: "https://across-multiverse.com/",
        tag: "Browser Games",
        note: "Universe Exploration Game Across"
      },
      {
        name: "Messenger",
        url: "https://messenger.abeto.co/",
        tag: "Browser Games",
        note: "Relaxing 3D Delivery Game"
      },
      {
        name: "Starshine Legacy",
        url: "https://starshine-legacy.starstable.com/index.html",
        tag: "Browser Games",
        note: "3D Browser Mystery Game"
      },
      {
        name: "Neopets",
        url: "https://www.neopets.com/",
        tag: "Browser Games",
        note: "Virtual Pet Games / Sign-Up Required"
      },
      {
        name: "Gaia Online",
        url: "https://www.gaiaonline.com/",
        tag: "Browser Games",
        note: "Anime Virtual Pet / Sign-Up Required"
      },
      {
        name: "Edu-Games",
        url: "https://www.edu-games.org/",
        tag: "Browser Games",
        note: "Educational Games"
      },
      {
        name: "Flashpoint",
        url: "https://flashpointarchive.org/",
        tag: "Multi-Game Sites",
        note: "Flash Game Archives"
      },
      {
        name: "itch.io web games",
        url: "https://itch.io/games/free/platform-web",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "Newgrounds",
        url: "https://www.newgrounds.com/games",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "Armor Games",
        url: "https://armorgames.com/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "Nitrome",
        url: "https://www.nitrome.com/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "Browser Craft",
        url: "https://browsercraft.com/",
        tag: "Multi-Game Sites",
        note: "Indie Browser Games"
      },
      {
        name: "Addicting Games",
        url: "https://www.addictinggames.com/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "Kongregate",
        url: "https://www.kongregate.com/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "Y8",
        url: "https://www.y8.com/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "VAPOR",
        url: "https://vapor.my/",
        tag: "Multi-Game Sites",
        note: "Browser Games / Ports / Unblocked"
      },
      {
        name: "Truffled",
        url: "https://truffled.lol/g",
        tag: "Multi-Game Sites",
        note: "Browser Games / Ports / Unblocked"
      },
      {
        name: "Selenite",
        url: "https://selenite.cc/",
        tag: "Multi-Game Sites",
        note: "Browser Games / Ports / Unblocked"
      },
      {
        name: "Poki",
        url: "https://poki.com/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "Crazy Games",
        url: "https://www.crazygames.com/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "GamezHero",
        url: "https://www.gamezhero.com/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "Deepnight",
        url: "https://deepnight.net/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "Nicky Case",
        url: "https://ncase.me/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "yell0wsuit",
        url: "https://yell0wsuit.page/games.html",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "watabou",
        url: "https://watabou.itch.io/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "DAN-BALL",
        url: "https://dan-ball.jp/en/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "Miniplay",
        url: "https://www.miniplay.com/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "Yandex Games",
        url: "https://yandex.com/games/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "Arkadium",
        url: "https://www.arkadium.com/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "GamePix",
        url: "https://www.gamepix.com/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "RoundGames",
        url: "https://www.roundgames.com/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "Snokido",
        url: "https://www.snokido.com/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "Game-Game",
        url: "https://game-game.com/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "Alfy",
        url: "https://www.alfy.com/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "Andkon",
        url: "https://andkon.com/arcade/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "FreeGames",
        url: "https://freegames.org/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "Friv",
        url: "https://www.friv.com/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "Emupedia",
        url: "https://emupedia.net/beta/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "Cool Math Games",
        url: "https://www.coolmathgames.com/",
        tag: "Multi-Game Sites",
        note: "Browser Games"
      },
      {
        name: "Unblock KISD",
        url: "https://sites.google.com/view/unblockkisd/",
        tag: "Multi-Game Sites",
        note: "Browser Games / Unblocked"
      },
      {
        name: "UBG365",
        url: "https://ubg365.github.io/",
        tag: "Multi-Game Sites",
        note: "Browser Games / Unblocked"
      },
      {
        name: "US5",
        url: "https://us5.thetravelingtourguide.com/",
        tag: "Multi-Game Sites",
        note: "Browser Games / Unblocked"
      },
      {
        name: "r/WebGames",
        url: "https://reddit.com/r/WebGames",
        tag: "Multi-Game Sites",
        note: "Browser Games Subreddit"
      },
      {
        name: "Spatial",
        url: "https://www.spatial.io/",
        tag: "Multi-Game Sites",
        note: "3D Browser Games"
      },
      {
        name: "Curated PICO-8",
        url: "https://nerdyteachers.com/PICO-8/Games/",
        tag: "Multi-Game Sites",
        note: "PICO-8 Browser Games"
      },
      {
        name: "Noel Friedrich",
        url: "https://www.noel-friedrich.de/terminal/",
        tag: "Multi-Game Sites",
        note: "Browser Terminal Games"
      },
      {
        name: "ABA Games",
        url: "https://www.asahi-net.or.jp/~cs8k-cyu/browser.html",
        tag: "Multi-Game Sites",
        note: "Single Button Games"
      },
      {
        name: "FlashMuseum",
        url: "https://flashmuseum.org/",
        tag: "Multi-Game Sites",
        note: "Flash Games"
      },
      {
        name: "Arcade Prehacks",
        url: "https://www.arcadeprehacks.com/",
        tag: "Multi-Game Sites",
        note: "Flash Game Mods"
      },
      {
        name: "Js13kGames",
        url: "https://js13kgames.com/entries",
        tag: "Multi-Game Sites",
        note: "HTML5 Games"
      },
      {
        name: "iogames.space",
        url: "https://iogames.space/",
        tag: "Multi-Game Sites",
        note: "io Games"
      }
    ],
    filters: [
      {
        label: "PC Games",
        match: [
          "pc",
          "steam",
          "gog",
          "download games"
        ]
      },
      {
        label: "Browser Games",
        match: [
          "browser",
          "web games"
        ]
      },
      {
        label: "Mobile Games",
        match: [
          "android",
          "ios",
          "mobile"
        ]
      },
      {
        label: "Retro/ROMs",
        match: [
          "retro",
          "rom",
          "roms",
          "abandonware"
        ]
      },
      {
        label: "Emulators",
        match: [
          "emulator",
          "emulators",
          "emulation"
        ]
      },
      {
        label: "Multiplayer",
        match: [
          "multiplayer",
          "party"
        ]
      },
      {
        label: "Puzzle",
        match: [
          "puzzle",
          "wordle",
          "tetris"
        ]
      },
      {
        label: "Tabletop",
        match: [
          "tabletop",
          "board",
          "card"
        ]
      },
      {
        label: "Shooter",
        match: [
          "shooter"
        ]
      },
      {
        label: "RPG",
        match: [
          "rpg"
        ]
      }
    ]
  },
  {
    slug: "software",
    name: "Software",
    title: "Free & Open-Source Software",
    icon: "Package",
    description: "Free and open-source software indexes, Linux apps and macOS app directories.",
    sites: [
      {
        name: "GNOME Shell Extensions",
        url: "https://extensions.gnome.org/",
        tag: "Linux Apps",
        featured: true
      },
      {
        name: "Bottles",
        url: "https://usebottles.com/",
        tag: "Linux Apps",
        note: "Manage Wine containers"
      },
      {
        name: "WineHQ",
        url: "https://appdb.winehq.org/",
        tag: "Linux Apps",
        note: "Wine Compatibility Database"
      },
      {
        name: "Q4Wine",
        url: "https://sourceforge.net/projects/q4wine/",
        tag: "Linux Apps",
        note: "Wine GUI",
        premium: true,
        pinned: true,
        premiumRank: 1
      },
      {
        name: "AppImageLauncher",
        url: "https://github.com/TheAssassin/AppImageLauncher",
        tag: "Linux Apps",
        note: "Integrate AppImages to App Launchers",
        premium: true
      },
      {
        name: "winetricks",
        url: "https://github.com/Winetricks/winetricks",
        tag: "Linux Apps",
        note: "Wine Fixes"
      },
      {
        name: "rofi",
        url: "https://davatorium.github.io/rofi/",
        tag: "Linux Apps",
        note: "App Launchers / Keystroke Launchers"
      },
      {
        name: "FreeRDP",
        url: "https://www.freerdp.com/",
        tag: "Linux Apps",
        note: "Remote Desktop Clients"
      },
      {
        name: "shellgpt",
        url: "https://github.com/TheR1D/shell_gpt",
        tag: "Linux Apps",
        note: "AI Terminal Chatbot / GPT"
      },
      {
        name: "Darling",
        url: "https://www.darlinghq.org/",
        tag: "Linux Apps",
        note: "Run macOS Apps on Linux"
      },
      {
        name: "innoextract",
        url: "https://constexpr.org/innoextract/",
        tag: "Linux Apps",
        note: "Windows Installer Unpacker"
      },
      {
        name: "web2app",
        url: "https://github.com/hamza72x/web2app",
        tag: "Linux Apps",
        note: "Turn Webpages into Desktop Apps"
      },
      {
        name: "Autokey",
        url: "https://autokey.github.io/index.html",
        tag: "Linux Apps",
        note: "Linux Automation Utility"
      },
      {
        name: "ProtonTricks",
        url: "https://github.com/Matoking/protontricks",
        tag: "Linux Apps",
        note: "Run Winetricks Commands for Steam Play / Proton Games"
      },
      {
        name: "Touchegg",
        url: "https://github.com/JoseExposito/touchegg",
        tag: "Linux Apps",
        note: "Multi-Touch Gesture Recognizer"
      },
      {
        name: "Ghostwriter",
        url: "https://ghostwriter.kde.org/",
        tag: "Linux Apps",
        note: "Markdown Editor"
      },
      {
        name: "taskbook",
        url: "https://github.com/klaudiosinani/taskbook",
        tag: "Linux Apps",
        note: "Note Apps"
      },
      {
        name: "Featherpad",
        url: "https://github.com/tsujan/FeatherPad",
        tag: "Linux Apps",
        note: "Text Editors"
      },
      {
        name: "Kate Editor",
        url: "https://kate-editor.org/",
        tag: "Linux Apps",
        note: "Source Code Editor"
      },
      {
        name: "TextPieces",
        url: "https://gitlab.com/liferooter/textpieces",
        tag: "Linux Apps",
        note: "Quick Text Transformations"
      },
      {
        name: "Durdraw",
        url: "https://durdraw.org/",
        tag: "Linux Apps",
        note: "ASCII Editor"
      },
      {
        name: "ly",
        url: "https://github.com/fairyglade/ly",
        tag: "Linux Apps",
        note: "Display Manager with Console UI"
      },
      {
        name: "GammaStep",
        url: "https://gitlab.com/chinstrap/gammastep",
        tag: "Linux Apps",
        note: "Adjust Screen Temperature"
      },
      {
        name: "Weylus",
        url: "https://github.com/H-M-H/Weylus",
        tag: "Linux Apps",
        note: "Use Mobile Device as Trackpad"
      },
      {
        name: "AudioSource",
        url: "https://github.com/gdzx/audiosource",
        tag: "Linux Apps",
        note: "Use Mobile Device as Microphone"
      },
      {
        name: "Alpaca",
        url: "https://jeffser.com/alpaca/",
        tag: "Linux Apps",
        note: "Run LLMs on Linux"
      },
      {
        name: "nyrna",
        url: "https://nyrna.merritt.codes",
        tag: "Linux Apps",
        note: "Suspend Apps / Games"
      },
      {
        name: "Solaar",
        url: "https://github.com/pwr-Solaar/Solaar",
        tag: "Linux Apps",
        note: "Logitech Device Manager"
      },
      {
        name: "bluetuith",
        url: "https://github.com/darkhz/bluetuith",
        tag: "Linux Apps",
        note: "Bluetooth Manager"
      },
      {
        name: "libimobiledevice",
        url: "https://libimobiledevice.org",
        tag: "Linux Apps",
        note: "Communicate with iOS Devices"
      },
      {
        name: "Linux-PowerToys",
        url: "https://github.com/domferr/Linux-PowerToys",
        tag: "Linux Apps",
        note: "PowerToys for Linux"
      },
      {
        name: "Railway",
        url: "https://flathub.org/apps/de.schmidhuberj.DieBahn",
        tag: "Linux Apps",
        note: "Travel Info Manager"
      },
      {
        name: "Wike",
        url: "https://github.com/hugolabe/Wike",
        tag: "Linux Apps",
        note: "Wikipedia App"
      },
      {
        name: "Komikku",
        url: "https://komikku-app.github.io/",
        tag: "Linux Apps",
        note: "Manga Readers"
      },
      {
        name: "Mako",
        url: "https://github.com/emersion/mako",
        tag: "Linux Apps",
        note: "Customizable Notification Daemon"
      },
      {
        name: "Eloquent",
        url: "https://flathub.org/apps/re.sonny.Eloquent/",
        tag: "Linux Apps",
        note: "Grammar Check Apps"
      },
      {
        name: "KTouch",
        url: "https://apps.kde.org/ktouch/",
        tag: "Linux Apps",
        note: "Typing Practice"
      },
      {
        name: "ArchWiki App Sites",
        url: "https://wiki.archlinux.org/title/List_of_applications",
        tag: "Software Sites",
        note: "Linux Software / Site Index"
      },
      {
        name: "Awesome Linux Software",
        url: "https://luong-komorebi.github.io/Awesome-Linux-Software/",
        tag: "Software Sites",
        note: "FOSS Linux Software"
      },
      {
        name: "Awesome KDE",
        url: "https://github.com/francoism90/awesome-kde",
        tag: "Software Sites",
        note: "FOSS KDE Software"
      },
      {
        name: "Awesome GNOME",
        url: "https://github.com/Kazhnuz/awesome-gnome",
        tag: "Software Sites",
        note: "FOSS GNOME Software"
      },
      {
        name: "FOSS Software Packages",
        url: "https://en.wikipedia.org/wiki/List_of_free_and_open-source_software_packages",
        tag: "Software Sites",
        note: "FOSS Software Packages Index"
      },
      {
        name: "Kapital Sin",
        url: "https://www.kapitalsin.com/forum/index.php?board=5.0",
        tag: "Software Sites"
      },
      {
        name: "The Book of Secret Knowledge",
        url: "https://github.com/trimstray/the-book-of-secret-knowledge",
        tag: "Software Sites"
      },
      {
        name: "Linux Software CSE",
        url: "https://cse.google.com/cse?cx=81bd91729fe2a412b",
        tag: "Software Sites",
        note: "Multi-Site Software Search"
      },
      {
        name: "Awesome Linux Minimalism",
        url: "https://github.com/MindPatch/awesome-linux-minimalism",
        tag: "Software Sites",
        note: "FOSS Software"
      },
      {
        name: "FOSS Torrents",
        url: "https://fosstorrents.com/",
        tag: "Software Sites",
        note: "FOSS Software Torrents"
      },
      {
        name: "Open Source Linux Programs",
        url: "https://files.catbox.moe/o99qyz.jpg",
        tag: "Software Sites",
        note: "FOSS Software Chart"
      },
      {
        name: "Rim's Linux Wiki",
        url: "https://rlw.pages.dev/",
        tag: "Software Sites",
        note: "Linux Software / Tool Index"
      },
      {
        name: "KDE Applications",
        url: "https://apps.kde.org/",
        tag: "Software Sites",
        note: "KDE Apps & Themes"
      },
      {
        name: "Flatpak",
        url: "https://flatpak.org/",
        tag: "Software Sites",
        note: "Flatpak App Repositories"
      },
      {
        name: "SnapCraft",
        url: "https://snapcraft.io/store",
        tag: "Software Sites",
        note: "Snap Repository"
      },
      {
        name: "Nix",
        url: "https://nixos.org/",
        tag: "Software Sites",
        note: "Package Managers"
      },
      {
        name: "Pkgs",
        url: "https://pkgs.org/",
        tag: "Software Sites",
        note: "Searchable Linux Package Database"
      },
      {
        name: "cheat.sh",
        url: "https://github.com/chubin/cheat.sh",
        tag: "Software Sites",
        note: "App Repos"
      },
      {
        name: "AppImageHub",
        url: "https://www.appimagehub.com/",
        tag: "Software Sites",
        note: "Download Appimages"
      },
      {
        name: "Apps for GNOME",
        url: "https://apps.gnome.org/",
        tag: "Software Sites",
        note: "GNOME Apps"
      },
      {
        name: "emplace",
        url: "https://github.com/tversteeg/emplace",
        tag: "Software Sites",
        note: "System Package Sync"
      },
      {
        name: "Pacstall",
        url: "https://pacstall.dev/",
        tag: "Software Sites",
        note: "AUR-Inspired Package Manager for Ubuntu"
      },
      {
        name: "The Terminal Directory",
        url: "https://termui.sh/",
        tag: "Mac Apps",
        note: "List of Terminal Emulators"
      },
      {
        name: "gibMacOS",
        url: "https://github.com/corpnewt/gibMacOS",
        tag: "Mac Apps",
        note: "Download macOS"
      },
      {
        name: "NearDrop",
        url: "https://github.com/grishka/NearDrop",
        tag: "Mac Apps",
        note: "File Sharing Apps"
      },
      {
        name: "shottr",
        url: "https://shottr.cc/",
        tag: "Mac Apps",
        note: "Screenshot Tools"
      },
      {
        name: "Aptonic",
        url: "https://aptonic.com/",
        tag: "Mac Apps",
        note: "Mac Productivity App"
      },
      {
        name: "Ice Cubes",
        url: "https://apps.apple.com/us/app/ice-cubes-for-mastodon/id6444915884",
        tag: "Mac Apps",
        note: "Mastodon Client"
      },
      {
        name: "Sky.app",
        url: "https://github.com/jcsalterego/Sky.app",
        tag: "Mac Apps",
        note: "Bluesky Client"
      },
      {
        name: "Beta Profiles",
        url: "https://betaprofiles.com/",
        tag: "Mac Apps",
        note: "Download Pre-Release Versions macOS"
      },
      {
        name: "CloverBootloader",
        url: "https://github.com/CloverHackyColor/CloverBootloader/",
        tag: "Mac Apps",
        note: "Windows, Mac & Linux Bootloader"
      },
      {
        name: "Boot Camp",
        url: "https://support.apple.com/boot-camp",
        tag: "Mac Apps",
        note: "Windows Bootloader"
      },
      {
        name: "Tart",
        url: "https://tart.run/",
        tag: "Mac Apps",
        note: "Virtual Machine Manager"
      },
      {
        name: "UTM",
        url: "https://mac.getutm.app/",
        tag: "Mac Apps",
        note: "Virtual Machines / Run Linux / Windows on macOS"
      },
      {
        name: "Docker OSX",
        url: "https://github.com/sickcodes/Docker-OSX",
        tag: "Mac Apps",
        note: "Mac VM in Docker"
      },
      {
        name: "SwiftUI Win11",
        url: "https://jinxiansen.github.io/Windows11/",
        tag: "Mac Apps",
        note: "Windows 11 Desktop Client for macOS"
      },
      {
        name: "OrbStack",
        url: "https://orbstack.dev/",
        tag: "Mac Apps",
        note: "Docker Client"
      },
      {
        name: "Bookshelf",
        url: "https://apps.apple.com/us/app/bookshelf-reading-tracker/id1469372414",
        tag: "Mac Apps",
        note: "Book Tracker"
      },
      {
        name: "LimaVM",
        url: "https://lima-vm.io/",
        tag: "Mac Apps",
        note: "Linux VM"
      },
      {
        name: "PortingKit",
        url: "https://www.portingkit.com/",
        tag: "Mac Apps",
        note: "Run Windows Games / Programs on Mac"
      },
      {
        name: "OpenCore",
        url: "https://github.com/acidanthera/OpenCorePkg",
        tag: "Mac Apps",
        note: "Mac Bootloader"
      },
      {
        name: "PlayCover",
        url: "https://github.com/PlayCover/PlayCover",
        tag: "Mac Apps",
        note: "Run iOS Apps on Apple Silicon Macs"
      },
      {
        name: "rEFind",
        url: "https://www.rodsbooks.com/refind/",
        tag: "Mac Apps",
        note: "Boot Manager"
      },
      {
        name: "Kexts",
        url: "https://www.tonymacx86.com/resources/categories/kexts.11/",
        tag: "Mac Apps",
        note: "UEFI Kexts"
      },
      {
        name: "Adobe Downloader",
        url: "https://github.com/X1a0He/Adobe-Downloader/blob/main/readme-en.md",
        tag: "Mac Apps",
        note: "Adobe Product Downloader"
      },
      {
        name: "ss64 macOS",
        url: "https://ss64.com/mac/",
        tag: "Mac Apps",
        note: "macOS Bash Commands"
      },
      {
        name: "Left on Read",
        url: "https://leftonread.me/",
        tag: "Mac Apps",
        note: "iMessage Client"
      },
      {
        name: "MacBing",
        url: "https://goodsnooze.gumroad.com/l/macbing",
        tag: "Mac Apps",
        note: "AI Chatbots"
      },
      {
        name: "ViennaRSS",
        url: "https://www.vienna-rss.com/",
        tag: "Mac Apps",
        note: "RSS Feed Reader"
      },
      {
        name: "Tachidesk-Sorayomi",
        url: "https://github.com/Suwayomi/Tachidesk-Sorayomi",
        tag: "Mac Apps",
        note: "Manga Reader"
      },
      {
        name: "Dialect",
        url: "https://github.com/dialect-app/dialect",
        tag: "Mac Apps",
        note: "Translator"
      },
      {
        name: "Drafts",
        url: "https://getdrafts.com/",
        tag: "Mac Apps",
        note: "Text Editors / Notes"
      },
      {
        name: "Agenda",
        url: "https://agenda.com/",
        tag: "Mac Apps",
        note: "Mac Notes Organizer"
      },
      {
        name: "Taskpaper",
        url: "https://www.taskpaper.com/",
        tag: "Mac Apps",
        note: "To-Do Apps"
      },
      {
        name: "BibDesk",
        url: "https://bibdesk.sourceforge.io/",
        tag: "Mac Apps",
        note: "Bibliography Manager"
      },
      {
        name: "Microsoft Office",
        url: "https://rentry.co/FMHYB64#macos-office",
        tag: "Mac Apps",
        note: "Microsoft Office for macOS"
      },
      {
        name: "Hammerspoon",
        url: "https://www.hammerspoon.org/",
        tag: "Mac Apps",
        note: "Desktop Automation"
      },
      {
        name: "MacScripter",
        url: "https://www.macscripter.net/",
        tag: "Mac Apps",
        note: "Automation Forum"
      },
      {
        name: "pongoOS",
        url: "https://github.com/checkra1n/pongoOS",
        tag: "Mac Apps",
        note: "Mac Pre-Boot Executor"
      },
      {
        name: "Later",
        url: "https://getlater.app/",
        tag: "Mac Apps",
        note: "Restore App Sessions"
      },
      {
        name: "MacVim",
        url: "https://macvim.org/",
        tag: "Mac Apps",
        note: "Code Editors"
      },
      {
        name: "GrayJay",
        url: "https://grayjay.app/",
        tag: "Mac Apps",
        note: "YouTube, Twitch, Rumble, etc. / Avoid Playstore,,"
      },
      {
        name: "SD Buddy",
        url: "https://github.com/breadthe/sd-buddy",
        tag: "Mac Apps",
        note: "Stable Diffusion Apps"
      },
      {
        name: "ColorSlurp",
        url: "https://colorslurp.com/",
        tag: "Mac Apps",
        note: "Color Picker"
      },
      {
        name: "Use Contrast",
        url: "https://usecontrast.com/",
        tag: "Mac Apps",
        note: "Check Color Contrast Ratios"
      },
      {
        name: "Sim Daltoinism",
        url: "https://michelf.ca/projects/sim-daltonism/",
        tag: "Mac Apps",
        note: "Color Blindness Simulator"
      },
      {
        name: "AnimeBox",
        url: "https://www.animebox.es/",
        tag: "Mac Apps",
        note: "Booru Client"
      },
      {
        name: "Hachidori",
        url: "https://malupdaterosx.moe/hachidori/",
        tag: "Mac Apps",
        note: "Automatically Update MAL / Anilist / Kitsu Lists"
      },
      {
        name: "Magit!",
        url: "https://magit.vc/",
        tag: "Mac Apps",
        note: "Git Text-Based UI"
      },
      {
        name: "ProperTree",
        url: "https://github.com/corpnewt/ProperTree",
        tag: "Mac Apps",
        note: "GUI Plist Editor"
      },
      {
        name: "NHCalc",
        url: "https://github.com/KhaosT/nhcalc",
        tag: "Mac Apps",
        note: "Compute Image NeuralHash"
      },
      {
        name: "Does It Arm?",
        url: "https://doesitarm.com/",
        tag: "Mac Apps",
        note: "M2 / M3 App Compatibility Chart"
      },
      {
        name: "SelfControlApp",
        url: "https://selfcontrolapp.com/",
        tag: "Mac Apps",
        note: "Website Blocker"
      },
      {
        name: "Typist",
        url: "https://apps.apple.com/us/app/typist/id415166115?ign-mpt=uo%3D4&mt=12",
        tag: "Mac Apps",
        note: "Typing Practice"
      },
      {
        name: "Comet",
        url: "https://apps.apple.com/us/app/comet-for-reddit/id1146204813",
        tag: "Mac Apps",
        note: "Reddit Clients"
      },
      {
        name: "Sink It",
        url: "https://apps.apple.com/us/app/sink-it-for-reddit/id6449873635",
        tag: "Mac Apps",
        note: "Improved Reddit Comment Navigation"
      },
      {
        name: "Grayscale Mode",
        url: "https://github.com/rkbhochalya/grayscale-mode",
        tag: "Mac Apps",
        note: "Grayscale Control"
      },
      {
        name: "macOSicons",
        url: "https://macosicons.com/",
        tag: "Mac Apps",
        note: "Icons"
      },
      {
        name: "equinux",
        url: "https://equinux.github.io/",
        tag: "Mac Apps",
        note: "OS X Certificate Fix"
      },
      {
        name: "Lilu",
        url: "https://github.com/acidanthera/Lilu",
        tag: "Mac Apps",
        note: "Kext / Process Patcher"
      },
      {
        name: "TopNotch",
        url: "https://topnotch.app/",
        tag: "Mac Apps",
        note: "Remove The Notch"
      },
      {
        name: "Awesome macOS",
        url: "https://github.com/iCHAIT/awesome-macOS",
        tag: "Software Sites",
        note: "FOSS App Indexes"
      },
      {
        name: "Mac Menu Bar",
        url: "https://macmenubar.com/",
        tag: "Software Sites",
        note: "Menu Bar App Index"
      },
      {
        name: "Homebrew",
        url: "https://brew.sh/",
        tag: "Software Sites",
        note: "Package Managers"
      },
      {
        name: "AppsTorrent",
        url: "https://appstorrent.ru/",
        tag: "Software Sites"
      },
      {
        name: "nMac",
        url: "https://nmac.to/",
        tag: "Software Sites"
      },
      {
        name: "MacBB",
        url: "https://macbb.org/",
        tag: "Software Sites"
      },
      {
        name: "Antibiotic's",
        url: "https://t.me/AntibioticsChannel",
        tag: "Software Sites"
      },
      {
        name: "Haxmac",
        url: "https://haxmac.cc/",
        tag: "Software Sites"
      },
      {
        name: "Mac Torrents",
        url: "https://www.torrentmac.net/",
        tag: "Software Sites"
      },
      {
        name: "MacKed",
        url: "https://macked.app/",
        tag: "Software Sites"
      },
      {
        name: "WebCatalog",
        url: "https://webcatalog.io/",
        tag: "Software Sites",
        note: "Signup"
      },
      {
        name: "Macintosh Garden",
        url: "https://macintoshgarden.org/",
        tag: "Software Sites",
        note: "Oldschool Software"
      },
      {
        name: "MacintoshRepository",
        url: "https://www.macintoshrepository.org/",
        tag: "Software Sites",
        note: "Oldschool Software"
      },
      {
        name: "ThriftMac",
        url: "https://thriftmac.com/",
        tag: "Software Sites",
        note: "Freeware"
      },
      {
        name: "Sindre Sorhus",
        url: "https://sindresorhus.com/apps/free",
        tag: "Software Sites",
        note: "Freeware"
      },
      {
        name: "Latest",
        url: "https://github.com/mangerlahn/latest",
        tag: "Software Sites",
        note: "Software Updater"
      }
    ],
    filters: [
      {
        label: "Linux",
        match: [
          "linux"
        ]
      },
      {
        label: "macOS",
        match: [
          "mac",
          "macos"
        ]
      },
      {
        label: "Apps",
        match: [
          "apps",
          "applications"
        ]
      },
      {
        label: "System Tools",
        match: [
          "system"
        ]
      },
      {
        label: "Self-hosting",
        match: [
          "selfhost",
          "self-host",
          "server"
        ]
      },
      {
        label: "File Tools",
        match: [
          "file",
          "backup"
        ]
      },
      {
        label: "Gaming",
        match: [
          "gaming",
          "game"
        ]
      },
      {
        label: "Audio",
        match: [
          "audio"
        ]
      },
      {
        label: "Video",
        match: [
          "video"
        ]
      }
    ]
  },
  {
    slug: "learning",
    name: "Learning",
    title: "Courses & Learning",
    icon: "GraduationCap",
    description: "Course platforms, learning directories, tutorials and study tools.",
    sites: [
      {
        name: "Awesome Courses",
        url: "https://github.com/prakhar1989/awesome-courses/",
        tag: "Streaming",
        note: "Courses",
        featured: true
      },
      {
        name: "Limnology",
        url: "https://limnology.co/",
        tag: "Streaming",
        note: "Educational YouTube Channels"
      },
      {
        name: "edX",
        url: "https://www.edx.org/",
        tag: "Streaming",
        note: "Courses"
      },
      {
        name: "MitOpenCourseWare",
        url: "https://ocw.mit.edu/",
        tag: "Streaming",
        note: "Courses",
        premium: true,
        pinned: true,
        premiumRank: 1
      },
      {
        name: "Khan Academy",
        url: "https://www.khanacademy.org/",
        tag: "Streaming",
        note: "Courses",
        premium: true
      },
      {
        name: "Class Central",
        url: "https://www.classcentral.com/",
        tag: "Streaming",
        note: "Search for Courses"
      },
      {
        name: "Course CSE",
        url: "https://cse.google.com/cse?cx=67ed14bf7b99643e3",
        tag: "Streaming",
        note: "Multi-Site Course Search"
      },
      {
        name: "Educational Hub",
        url: "https://educationalhub.in/",
        tag: "Streaming",
        note: "Courses"
      },
      {
        name: "Git.ir",
        url: "https://en.git.ir/",
        tag: "Streaming",
        note: "Courses"
      },
      {
        name: "OpenLearn",
        url: "https://www.open.edu/openlearn/",
        tag: "Streaming",
        note: "Courses"
      },
      {
        name: "Alison",
        url: "https://alison.com/",
        tag: "Streaming",
        note: "Courses"
      },
      {
        name: "Saylor Academy",
        url: "https://learn.saylor.org/",
        tag: "Streaming",
        note: "Courses"
      },
      {
        name: "EbookFoundation Courses",
        url: "https://github.com/EbookFoundation/free-programming-books#free-online-courses",
        tag: "Streaming",
        note: "Courses"
      },
      {
        name: "OpenCulture",
        url: "https://www.openculture.com/freeonlinecourses",
        tag: "Streaming",
        note: "Courses"
      },
      {
        name: "DigitalGarage",
        url: "https://grow.google/intl/uk/courses-and-tools/",
        tag: "Streaming",
        note: "Google Courses"
      },
      {
        name: "OpenHPI",
        url: "https://open.hpi.de/",
        tag: "Streaming",
        note: "Courses"
      },
      {
        name: "OLI",
        url: "https://oli.cmu.edu/independent-learner-courses/",
        tag: "Streaming",
        note: "Courses"
      },
      {
        name: "LearnOutLoud",
        url: "https://www.learnoutloud.com/",
        tag: "Streaming",
        note: "Documentaries / Courses"
      },
      {
        name: "Video Lectures",
        url: "https://videolectures.net/",
        tag: "Streaming",
        note: "Lectures"
      },
      {
        name: "Gresham College",
        url: "https://www.gresham.ac.uk/",
        tag: "Streaming",
        note: "Lectures"
      },
      {
        name: "Crash Course",
        url: "https://thecrashcourse.com/",
        tag: "Streaming",
        note: "Topic Crash Courses"
      },
      {
        name: "Learn Anything",
        url: "https://learn-anything.xyz/",
        tag: "Learning Sites",
        note: "Learning Resource Search"
      },
      {
        name: "Wakelet",
        url: "https://wakelet.com/explore",
        tag: "Learning Sites",
        note: "Learning Resources"
      },
      {
        name: "WISC",
        url: "https://www.wisc-online.com/",
        tag: "Learning Sites",
        note: "Learning Resources"
      },
      {
        name: "OpenCulture",
        url: "https://www.openculture.com/",
        tag: "Learning Sites",
        note: "Learning Resources"
      },
      {
        name: "OSSU",
        url: "https://github.com/ossu/",
        tag: "Learning Sites",
        note: "Learning Resources"
      },
      {
        name: "The Free Learning List",
        url: "https://freelearninglist.org/",
        tag: "Learning Sites",
        note: "Learning Resources"
      },
      {
        name: "Awesome Educational Games",
        url: "https://github.com/yrgo/awesome-educational-games",
        tag: "Learning Sites",
        note: "Educational Games Index"
      },
      {
        name: "r/coolguides",
        url: "https://reddit.com/r/coolguides/",
        tag: "Learning Sites",
        note: "Guides & Tutorials"
      },
      {
        name: "r/educationalgifs",
        url: "https://reddit.com/r/educationalgifs",
        tag: "Learning Sites",
        note: "Learn with GIFs"
      },
      {
        name: "r/explainlikeimfive",
        url: "https://www.reddit.com/r/explainlikeimfive/",
        tag: "Learning Sites",
        note: "Have Anything Explained Very Simply"
      },
      {
        name: "The Punctuation Guide",
        url: "https://www.thepunctuationguide.com/",
        tag: "Learning Sites",
        note: "Punctuation Guide"
      },
      {
        name: "Basic Knowledge 101",
        url: "https://www.basicknowledge101.com/",
        tag: "Learning Sites",
        note: "Knowledgebase / Topic Learning"
      },
      {
        name: "media.ccc.de",
        url: "https://media.ccc.de/",
        tag: "Learning Sites",
        note: "Educational Presentations"
      },
      {
        name: "Ted Talks",
        url: "https://www.ted.com/",
        tag: "Learning Sites",
        note: "Inspiring and Educational Talks"
      },
      {
        name: "Stack Exchange",
        url: "https://stackexchange.com/",
        tag: "Learning Sites",
        note: "Q&A Communities"
      },
      {
        name: "ISODN",
        url: "https://discord.gg/k3zkD2y",
        tag: "Learning Sites",
        note: "International Science Olympiads Discord Community"
      },
      {
        name: "Learn About",
        url: "https://learning.google.com/experiments/learn-about",
        tag: "Learning Sites",
        note: "Google's Educational Search AIs"
      },
      {
        name: "AFAIK",
        url: "https://afaik.io/",
        tag: "Learning Sites",
        note: "Learning Map"
      },
      {
        name: "AnimaGraffs",
        url: "https://animagraffs.com/",
        tag: "Learning Sites",
        note: "Animated Infographs"
      },
      {
        name: "Memory Toys",
        url: "https://memory.toys/",
        tag: "Learning Sites",
        note: "Memory Tests / Training"
      },
      {
        name: "Information Is Beautiful",
        url: "https://informationisbeautiful.net/",
        tag: "Learning Sites",
        note: "Data / Information / Infographics / Visualizations"
      },
      {
        name: "HowStuffWorks",
        url: "https://www.howstuffworks.com/",
        tag: "Learning Sites",
        note: "Learn How Things Work"
      },
      {
        name: "Common Misconceptions",
        url: "https://en.wikipedia.org/wiki/List_of_common_misconceptions",
        tag: "Learning Sites",
        note: "Common Misconception Index"
      },
      {
        name: "masterWiki",
        url: "https://masterwiki.how/",
        tag: "Learning Sites",
        note: "MasterClass Classes Republished as wikiHow Articles"
      },
      {
        name: "LitCharts",
        url: "https://www.litcharts.com/",
        tag: "Learning Sites",
        note: "Literature Guides"
      },
      {
        name: "Appropedia",
        url: "https://www.appropedia.org/",
        tag: "Learning Sites",
        note: "Sustainability Wiki"
      },
      {
        name: "British & Exotic Mineralogy",
        url: "https://www.c82.net/mineralogy/",
        tag: "Learning Sites",
        note: "Mineralogy Database"
      },
      {
        name: "AirVectors",
        url: "https://www.airvectors.net/",
        tag: "Learning Sites",
        note: "Aircraft Indexes / Images"
      },
      {
        name: "ShipSpotting",
        url: "https://www.shipspotting.com/",
        tag: "Learning Sites",
        note: "Ship Index / Images"
      },
      {
        name: "HerbologyY",
        url: "https://t.me/HerbologyY",
        tag: "Learning Sites",
        note: "Herbology / Telegram"
      },
      {
        name: "Alchemy Forums",
        url: "https://alchemyforums.com/index.php",
        tag: "Learning Sites",
        note: "Alchemy Forum"
      },
      {
        name: "P2PU",
        url: "https://www.p2pu.org/",
        tag: "Learning Sites",
        note: "Join Learning Groups Using Free Courses"
      },
      {
        name: "Awesome Certificates",
        url: "https://panx.io/awesome-certificates/",
        tag: "Developer Learning",
        note: "Dev Course Indexes"
      },
      {
        name: "Awesome YouTubers",
        url: "https://github.com/JoseDeFreitas/awesome-youtubers",
        tag: "Developer Learning",
        note: "YouTube Dev Channels Indexes"
      },
      {
        name: "ProgrammingLearningResources",
        url: "https://rentry.co/ProgrammingLearningResources",
        tag: "Developer Learning",
        note: "Programming Learning Resources"
      },
      {
        name: "Python Discord",
        url: "https://pythondiscord.com/resources/",
        tag: "Developer Learning",
        note: "Python Learning Resources"
      },
      {
        name: "Roadmap",
        url: "https://roadmap.sh/",
        tag: "Developer Learning",
        note: "Developer Roadmaps"
      },
      {
        name: "Path to Senior Engineer",
        url: "https://github.com/jordan-cutler/path-to-senior-engineer-handbook",
        tag: "Developer Learning",
        note: "Software Engineer Resources"
      },
      {
        name: "freeCodeCamp",
        url: "https://www.freecodecamp.org/",
        tag: "Developer Learning",
        note: "Programming / Courses / Interactive"
      },
      {
        name: "git-cheat-sheet",
        url: "https://github.com/arslanbilal/git-cheat-sheet",
        tag: "Developer Learning",
        note: "Git Command Lists"
      },
      {
        name: "OpenVim",
        url: "https://openvim.com/",
        tag: "Developer Learning",
        note: "Interactive Vim Tutorials"
      },
      {
        name: "StarSQL",
        url: "https://selectstarsql.com/",
        tag: "Developer Learning",
        note: "SQL Lessons / Practice"
      },
      {
        name: "First Timers Only",
        url: "https://www.firsttimersonly.com/",
        tag: "Developer Learning",
        note: "Contribution Guide for Beginners"
      },
      {
        name: "Beej's Guide to Git",
        url: "https://beej.us/guide//",
        tag: "Developer Learning",
        note: "Git Guides / Tips"
      },
      {
        name: "Oh My Git!",
        url: "https://ohmygit.org/",
        tag: "Developer Learning",
        note: "Git Learning Game"
      },
      {
        name: "Git Tutorial",
        url: "https://4geeksacademy.github.io/git-interactive-tutorial/",
        tag: "Developer Learning",
        note: "Interactive Git Tutorial"
      },
      {
        name: "Learn Git Branching",
        url: "https://learngitbranching.js.org/",
        tag: "Developer Learning",
        note: "Interactive Git Branching Guide"
      },
      {
        name: "Git Time",
        url: "https://git.bradwoods.io/",
        tag: "Developer Learning",
        note: "Git Learning Game"
      },
      {
        name: "DevToolTips",
        url: "https://devtoolstips.org/",
        tag: "Developer Learning",
        note: "Developer Tips"
      },
      {
        name: "Checki0",
        url: "https://checkio.org/",
        tag: "Developer Learning",
        note: "Code Learning Games"
      },
      {
        name: "Scrimba",
        url: "https://scrimba.com/",
        tag: "Developer Learning",
        note: "Interactive Programming Courses"
      },
      {
        name: "CloudSkillsBoost",
        url: "https://www.cloudskillsboost.google/paths",
        tag: "Developer Learning",
        note: "Programming Courses"
      },
      {
        name: "MOOC.fi",
        url: "https://www.mooc.fi/en/",
        tag: "Developer Learning",
        note: "Programming Courses"
      },
      {
        name: "EggHead",
        url: "https://egghead.io/",
        tag: "Developer Learning",
        note: "Programming Courses"
      },
      {
        name: "TechSchool",
        url: "https://techschool.dev/en",
        tag: "Developer Learning",
        note: "Programming Courses"
      },
      {
        name: "Josh Comeau",
        url: "https://www.joshwcomeau.com/",
        tag: "Developer Learning",
        note: "Programming Tutorials"
      },
      {
        name: "Scratch",
        url: "https://scratch.mit.edu/",
        tag: "Developer Learning",
        note: "Beginner Programming Learning"
      },
      {
        name: "USACO Guide",
        url: "https://usaco.guide/",
        tag: "Developer Learning",
        note: "Competitive Programming Lessons"
      },
      {
        name: "Beej's Guides",
        url: "https://www.beej.us/guide/",
        tag: "Developer Learning",
        note: "Programming Guides"
      },
      {
        name: "CodinGame",
        url: "https://www.codingame.com/",
        tag: "Developer Learning",
        note: "Games to Practice Coding / Programming"
      },
      {
        name: "Advent of Code",
        url: "https://adventofcode.com/",
        tag: "Developer Learning",
        note: "Programming Puzzles"
      },
      {
        name: "Project Based Learning",
        url: "https://github.com/practical-tutorials/project-based-learning",
        tag: "Developer Learning",
        note: "Collection of Project-Based Tutorials"
      },
      {
        name: "Interview University",
        url: "https://github.com/jwasham/coding-interview-university",
        tag: "Developer Learning",
        note: "Software Engineer Study Guides"
      },
      {
        name: "System Design 101",
        url: "https://github.com/ByteByteGoHq/system-design-101",
        tag: "Developer Learning",
        note: "System Design Guides"
      },
      {
        name: "CLIG",
        url: "https://clig.dev/",
        tag: "Developer Learning",
        note: "CLI Design Guide"
      },
      {
        name: "LearnToCloud",
        url: "https://learntocloud.guide/",
        tag: "Developer Learning",
        note: "Cloud Computing Guide"
      },
      {
        name: "Swift Playgrounds",
        url: "https://developer.apple.com/tutorials/swiftui",
        tag: "Developer Learning",
        note: "Learn Swift UI"
      },
      {
        name: "rTorr",
        url: "https://vim.rtorr.com/",
        tag: "Developer Learning",
        note: "Vim Editor Cheat Sheets"
      },
      {
        name: "Vim University",
        url: "https://github.com/wincent/vim-university",
        tag: "Developer Learning",
        note: "Vim Tips"
      },
      {
        name: "VimTip",
        url: "https://vim.fandom.com/wiki/Category:VimTip",
        tag: "Developer Learning",
        note: "Vim Editor Tips"
      },
      {
        name: "Vim Adventures",
        url: "https://vim-adventures.com/",
        tag: "Developer Learning",
        note: "Vim Learning Game"
      },
      {
        name: "High Assurance Rust",
        url: "https://highassurance.rs/",
        tag: "Developer Learning",
        note: "Software Development Guide"
      },
      {
        name: "LearningSEO.io",
        url: "https://learningseo.io/",
        tag: "Developer Learning",
        note: "SEO Learning"
      },
      {
        name: "SQL PD",
        url: "https://sqlpd.com/",
        tag: "Developer Learning",
        note: "SQL Learning Games"
      },
      {
        name: "PostgreSQL Tutorial",
        url: "https://neon.tech/postgresql/tutorial",
        tag: "Developer Learning",
        note: "PostgreSQL Tutorial"
      },
      {
        name: "MySQL Tutorial",
        url: "https://www.mysqltutorial.org/",
        tag: "Developer Learning",
        note: "MySQL Tutorial"
      },
      {
        name: "LearnOpenGL",
        url: "https://learnopengl.com/",
        tag: "Developer Learning",
        note: "Learn OpenGL"
      },
      {
        name: "Devops Exercises",
        url: "https://github.com/bregman-arie/devops-exercises",
        tag: "Developer Learning",
        note: "DevOps Exercises"
      },
      {
        name: "90DaysOfDevOps",
        url: "https://github.com/MichaelCade/90DaysOfDevOps",
        tag: "Developer Learning",
        note: "Learn DevOps"
      },
      {
        name: "Hasura",
        url: "https://hasura.io/learn/",
        tag: "Developer Learning",
        note: "GraphQL Courses"
      },
      {
        name: "systemd-by-example",
        url: "https://systemd-by-example.com/",
        tag: "Developer Learning",
        note: "systemd Learning"
      },
      {
        name: "The Linux Kernel",
        url: "https://www.kernel.org/doc/html/latest/",
        tag: "Developer Learning",
        note: "Linux Kernel Development Guides"
      },
      {
        name: "Workbench",
        url: "https://apps.gnome.org/Workbench",
        tag: "Developer Learning",
        note: "Learn / Experiment with Gnome"
      },
      {
        name: "aman.ai",
        url: "https://aman.ai/",
        tag: "Developer Learning",
        note: "Artificial Intelligence / Deep Learning Stanford Notes"
      },
      {
        name: "LLM Visualization",
        url: "https://bbycroft.net/llm",
        tag: "Developer Learning",
        note: "Learn Machine Learning"
      },
      {
        name: "Transformer Explainer",
        url: "https://poloclub.github.io/transformer-explainer/",
        tag: "Developer Learning",
        note: "Transformer Visuzliation"
      },
      {
        name: "Approaching (Almost) Any Machine Learning Problem",
        url: "https://files.catbox.moe/b34jd4.pdf",
        tag: "Developer Learning",
        note: "Machine Learning Problem-Solving Book"
      },
      {
        name: "Deep ML",
        url: "https://www.deep-ml.com/",
        tag: "Developer Learning",
        note: "Solve Machine Learning Problems"
      },
      {
        name: "AI-For-Beginners",
        url: "https://github.com/microsoft/AI-For-Beginners",
        tag: "Developer Learning",
        note: "Machine Learning Guides"
      },
      {
        name: "ML Course Notes",
        url: "https://github.com/dair-ai/ML-Course-Notes",
        tag: "Developer Learning",
        note: "Machine Learning Course Notes"
      },
      {
        name: "100-Days-Of-ML-Code",
        url: "https://github.com/Avik-Jain/100-Days-Of-ML-Code",
        tag: "Developer Learning",
        note: "Machine / Deep Learning Courses"
      },
      {
        name: "minitorch",
        url: "https://github.com/minitorch/minitorch",
        tag: "Developer Learning",
        note: "Machine Learning Engineering Course Code"
      },
      {
        name: "ML YouTube Courses",
        url: "https://github.com/dair-ai/ML-YouTube-Courses",
        tag: "Developer Learning",
        note: "Machine Learning Courses on YouTube"
      }
    ],
    filters: [
      {
        label: "Courses",
        match: [
          "course",
          "courses",
          "edx",
          "khan"
        ]
      },
      {
        label: "Developer",
        match: [
          "developer",
          "programming",
          "coding"
        ]
      },
      {
        label: "Web Dev",
        match: [
          "web development",
          "html",
          "css",
          "mdn"
        ]
      },
      {
        label: "Computer Science",
        match: [
          "computer science",
          "cs50"
        ]
      },
      {
        label: "Math",
        match: [
          "math",
          "mathematics"
        ]
      },
      {
        label: "Science",
        match: [
          "physics",
          "chemistry",
          "biology",
          "science"
        ]
      },
      {
        label: "Language",
        match: [
          "language",
          "english",
          "japanese",
          "korean"
        ]
      },
      {
        label: "Study Tools",
        match: [
          "study",
          "research",
          "tools"
        ]
      }
    ]
  },
  {
    slug: "adblockers",
    name: "AdBlockers",
    title: "Ad Blockers & Privacy Tools",
    icon: "ShieldBan",
    description: "Ad blockers, filter lists, DNS blocking and privacy tools.",
    sites: [
      {
        name: "uBlock Origin",
        url: "https://github.com/gorhill/uBlock",
        tag: "Adblocking",
        note: "Adblockers",
        featured: true
      },
      {
        name: "Report Issues",
        url: "https://github.com/uBlockOrigin/uAssets/issues",
        tag: "Adblocking"
      },
      {
        name: "SponsorBlock",
        url: "https://sponsor.ajay.app/",
        tag: "Adblocking",
        note: "Skip Sponsored YouTube Ads"
      },
      {
        name: "SponsorBlock Tools",
        url: "https://github.com/mchangrh/sb.js",
        tag: "Adblocking",
        premium: true,
        pinned: true,
        premiumRank: 1
      },
      {
        name: "Disblock Origin",
        url: "https://codeberg.org/AllPurposeMat/Disblock-Origin",
        tag: "Adblocking",
        note: "Hide Discord Nitro / Boost Ads",
        premium: true
      },
      {
        name: "Popup Blocker (strict)",
        url: "https://github.com/schomery/popup-blocker",
        tag: "Adblocking",
        note: "Popup Blockers"
      },
      {
        name: "BehindTheOverlay",
        url: "https://github.com/NicolaeNMV/BehindTheOverlay",
        tag: "Adblocking",
        note: "Hide Website Overlays"
      },
      {
        name: "Spot SponsorBlock",
        url: "https://spotsponsorblock.org/",
        tag: "Adblocking",
        note: "Skip Sponsored Spotify Podcast Ads"
      },
      {
        name: "BilibiliSponsorBlock",
        url: "https://github.com/hanydd/BilibiliSponsorBlock",
        tag: "Adblocking",
        note: "Skip Sponsored Bilibili Ads"
      },
      {
        name: "LegitimateURLShortener",
        url: "https://raw.githubusercontent.com/DandelionSprout/adfilt/refs/heads/master/LegitimateURLShortener.txt",
        tag: "Adblock Filters",
        note: "Query Parameter Cleaning Rules"
      },
      {
        name: "Hagezi Blocklists",
        url: "https://github.com/hagezi/dns-blocklists",
        tag: "Adblock Filters",
        note: "Blocklist Collection"
      },
      {
        name: "FilterLists",
        url: "https://filterlists.com/",
        tag: "Adblock Filters",
        note: "Filter / Host List Directory"
      },
      {
        name: "FMHY Filterlist",
        url: "https://github.com/fmhy/FMHYFilterlist",
        tag: "Adblock Filters",
        note: "Unsafe Sites Filter"
      },
      {
        name: "Huge AI Blocklist",
        url: "https://github.com/laylavish/uBlockOrigin-HUGE-AI-Blocklist",
        tag: "Adblock Filters",
        note: "Removes AI Imagery from Search Engines"
      },
      {
        name: "DNS Providers",
        url: "https://adguard-dns.io/kb/general/dns-providers/",
        tag: "DNS Adblocking",
        note: "DNS Provider Index"
      },
      {
        name: "Pi-Hole",
        url: "https://pi-hole.net/",
        tag: "DNS Adblocking",
        note: "Self-Hosted DNS Adblocking"
      },
      {
        name: "Pi-Hole Tools",
        url: "https://firebog.net/",
        tag: "DNS Adblocking",
        note: "root)"
      },
      {
        name: "AdGuard Home",
        url: "https://adguard.com/en/adguard-home/overview.html",
        tag: "DNS Adblocking",
        note: "Self-Hosted DNS Adblocking"
      },
      {
        name: "Mullvad DNS",
        url: "https://mullvad.net/en/help/dns-over-https-and-dns-over-tls/",
        tag: "DNS Adblocking",
        note: "DNS Adblocking / Filtering"
      },
      {
        name: "DNS Speed Test",
        url: "https://dnsspeedtest.online/",
        tag: "DNS Adblocking",
        note: "DNS Speed Tests"
      },
      {
        name: "YogaDNS",
        url: "https://yogadns.com/",
        tag: "DNS Adblocking",
        note: "Custom DNS Client for Windows"
      },
      {
        name: "NextDNS",
        url: "https://nextdns.io",
        tag: "DNS Adblocking",
        note: "Customizable DNS Adblocking Service"
      },
      {
        name: "LibreDNS",
        url: "https://libredns.gr/",
        tag: "DNS Adblocking",
        note: "DNS Adblocking"
      },
      {
        name: "Tiarap",
        url: "https://doh.tiar.app/",
        tag: "DNS Adblocking",
        note: "DNS Adblocking"
      },
      {
        name: "Rethink DNS",
        url: "https://rethinkdns.com/configure",
        tag: "DNS Adblocking",
        note: "DNS Adblocking"
      },
      {
        name: "DNSWarden",
        url: "https://dnswarden.com/",
        tag: "DNS Adblocking",
        note: "DNS Adblocking"
      },
      {
        name: "Blocky",
        url: "https://0xerr0r.github.io/blocky/latest/",
        tag: "DNS Adblocking",
        note: "DNS Adblocking"
      },
      {
        name: "AdGuard DNS",
        url: "https://adguard-dns.io/",
        tag: "DNS Adblocking",
        note: "Customizable DNS Adblocking Service"
      },
      {
        name: "Control D",
        url: "https://controld.com/free-dns",
        tag: "DNS Adblocking",
        note: "Customizable DNS Adblocking Service"
      },
      {
        name: "NxFilter",
        url: "https://nxfilter.org/",
        tag: "DNS Adblocking",
        note: "Self-Hosted Customizable DNS Adblocking"
      },
      {
        name: "TBlock",
        url: "https://tblock.me/",
        tag: "DNS Adblocking",
        note: "DNS Adblocking Client"
      },
      {
        name: "Diversion",
        url: "https://diversion.ch/",
        tag: "DNS Adblocking",
        note: "Asuswrt-Merlin Router Adblock Manager"
      },
      {
        name: "Phishing Army",
        url: "https://phishing.army/",
        tag: "DNS Adblocking",
        note: "DNS Phishing Blocklist"
      },
      {
        name: "Technitium",
        url: "https://technitium.com/dns",
        tag: "DNS Adblocking",
        note: "Self-Hosted DNS Server"
      }
    ],
    filters: [
      {
        label: "Ad blockers",
        match: [
          "adblock",
          "adblocking",
          "ublock",
          "sponsorblock"
        ]
      },
      {
        label: "Filter Lists",
        match: [
          "filter",
          "blocklist",
          "hosts"
        ]
      },
      {
        label: "DNS",
        match: [
          "dns",
          "pihole",
          "pi-hole"
        ]
      },
      {
        label: "Privacy",
        match: [
          "privacy"
        ]
      },
      {
        label: "Browser",
        match: [
          "browser",
          "firefox",
          "chromium"
        ]
      },
      {
        label: "Security",
        match: [
          "security",
          "malware",
          "antivirus"
        ]
      }
    ]
  },
  {
    slug: "vpn",
    name: "VPN",
    title: "VPN Services",
    icon: "Lock",
    description: "VPN providers, VPN comparisons and network privacy tools.",
    sites: [
      {
        name: "Techlore Chart",
        url: "https://techlore.tech/vpn",
        tag: "VPN",
        note: "VPN Comparison Charts",
        featured: true
      },
      {
        name: "VPN Relationships",
        url: "https://kumu.io/Windscribe/vpn-relationships",
        tag: "VPN",
        note: "VPN Relationship Map"
      },
      {
        name: "WARP",
        url: "https://one.one.one.one/",
        tag: "VPN",
        note: "Free / Unlimited (kill switch),"
      },
      {
        name: "Proton VPN",
        url: "https://protonvpn.com",
        tag: "VPN",
        note: "Unlimited",
        premium: true,
        pinned: true,
        premiumRank: 1
      },
      {
        name: "Windscribe",
        url: "https://windscribe.com",
        tag: "VPN",
        note: "No Torrenting w / Free Plan / 10GB Monthly",
        premium: true
      },
      {
        name: "RiseupVPN",
        url: "https://riseup.net/en/vpn",
        tag: "VPN",
        note: "Free / Unlimited"
      },
      {
        name: "AirVPN",
        url: "https://airvpn.org/",
        tag: "VPN",
        note: "Paid"
      },
      {
        name: "Mullvad VPN",
        url: "https://mullvad.net/",
        tag: "VPN",
        note: "Paid"
      },
      {
        name: "IVPN",
        url: "https://www.ivpn.net/",
        tag: "VPN",
        note: "Paid"
      },
      {
        name: "PrivadoVPN",
        url: "https://privadovpn.com/software",
        tag: "VPN",
        note: "Free / 10GB Monthly / Unlimited Accounts via"
      },
      {
        name: "Calyx VPN",
        url: "https://calyxos.org/docs/guide/apps/calyx-vpn/",
        tag: "VPN",
        note: "Free / Unlimited"
      }
    ],
    filters: [
      {
        label: "VPN Providers",
        match: [
          "vpn",
          "proton",
          "windscribe",
          "mullvad"
        ]
      },
      {
        label: "VPN Servers",
        match: [
          "server",
          "wireguard",
          "openvpn"
        ]
      },
      {
        label: "Proxy",
        match: [
          "proxy"
        ]
      },
      {
        label: "WireGuard",
        match: [
          "wireguard"
        ]
      },
      {
        label: "Free",
        match: [
          "free"
        ]
      },
      {
        label: "Paid",
        match: [
          "paid"
        ]
      }
    ]
  }
];
