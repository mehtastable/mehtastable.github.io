/* meh.AIBench — data file.
   The monthly scheduled refresh edits ONLY this file. Keep it valid JS:
   window.LAC_DATA = { ... };
   Units: params in billions, sizes in GB, bandwidth in GB/s. */
window.LAC_DATA = {
  updated: "2026-12-20",
  changelog: [
    { date: "2026-12-20", note: "Added every Mac M-series chip: M1 Pro/Max/Ultra, M2 to M2 Ultra, M3 to M3 Max and M4/M4 Pro, each calibrated with measured llama.cpp speeds. Hardened the app for public use." },
    { date: "2026-12-20", note: "Added time to first response (measured prompt speeds for 18 chips), full answer time, model quality scores (Artificial Analysis v5 and v4) with quantization accuracy loss, and a quality vs speed view." },
    { date: "2026-12-20", note: "Added estimated prices (US, Dec 2026), power draw, cost per tok/s and electricity estimates. Chart bars are now colored by speed rating. GPU and memory prices are inflated by the 2026 memory shortage." },
    { date: "2026-12-20", note: "Renamed to meh.AIBench, with a violet logo and dot (Aether's AI accent, matching the meh.Finance brand pattern). Added charts: speed, times-faster and memory-fit bars, speed vs conversation length, multi-user scaling, and estimated-vs-measured." },
    { date: "2026-12-20", note: "Added 61 measured benchmarks and per-chip calibration. Apple M1/M5/M5 Pro estimates rose ~30%; Ultra-chip estimates fell. Estimates now include an overhead per token and reading the conversation's context." },
    { date: "2026-12-20", note: "First version: 16 models, 23 systems, multi-user and remote-access guides." }
  ],

  sources: {
    wikiAS:     { t: "Wikipedia: Apple silicon (M-series memory options and bandwidth)", u: "https://en.wikipedia.org/wiki/Apple_silicon" },
    lcpp15013:  { t: "llama.cpp discussion #15013: CUDA scoreboard (pp512/tg128, Llama 2 7B Q4_0)", u: "https://github.com/ggml-org/llama.cpp/discussions/15013" },
    lhlStrix:   { t: "lhl/strix-halo-testing via Level1Techs: Strix Halo pp512 1,294 tok/s (Vulkan)", u: "https://forum.level1techs.com/t/strix-halo-ryzen-ai-max-395-llm-benchmark-results/233796" },
    xtxRocm:    { t: "RX 7900 XTX ROCm llama-bench (pp512 3,800 tok/s)", u: "https://github.com/1337hero/rx7900xtx-llama-bench-rocm" },
    ppMoE:      { t: "Strix Halo MoE vs dense prompt speeds (Framework community tests)", u: "https://community.frame.work/t/amd-strix-halo-ryzen-ai-max-395-gpu-llm-performance-tests/72521" },
    aaV5:       { t: "Artificial Analysis Intelligence Index v5 scores (via Benchmark Almanac, Dec 2026)", u: "https://www.benchmarkalmanac.com/benchmarks/artificial-analysis-intelligence-index/" },
    aaQwen4:    { t: "Artificial Analysis: Qwen4 35B A3B (24 at xhigh)", u: "https://artificialanalysis.ai/models/qwen4-35b-a3b" },
    aaLead:     { t: "Artificial Analysis leaderboard (GLM-5.3-Flash Max 26)", u: "https://artificialanalysis.ai/leaderboards/models" },
    aaGemma4:   { t: "Artificial Analysis: Gemma 4 launch scores (v4 index, Apr 2026)", u: "https://artificialanalysis.ai/articles/gemma-4-everything-you-need-to-know" },
    aaQwen36:   { t: "Artificial Analysis on X: Qwen3.6 27B launch scores (v4 index)", u: "https://x.com/ArtificialAnlys/status/2049881951260283097" },
    quantStudy: { t: "Which quantization should I use? llama.cpp quants on Llama-3.1-8B (arXiv 2601.14277)", u: "https://arxiv.org/html/2601.14277v1" },
    applenum:   { t: "Apple by the Numbers: US Apple Store prices by configuration (18 Dec 2026)", u: "http://www.applenumbers.com/pricing/mac-prices/" },
    tomsgpu:    { t: "Aliteq summary of Tom's Hardware GPU price index (14 Dec 2026)", u: "https://aliteq.com/gpu-price-surge" },
    ccgpu:      { t: "Capital & Compute: RTX 50 street vs MSRP (1 Dec 2026)", u: "https://capitalandcompute.net/gpu-prices/nvidia/" },
    used3090:   { t: "pcprice.watch: used RTX 3090 eBay sold median (Dec 2026)", u: "https://www.pcprice.watch/search/RTX3090/US/GPU" },
    used4090:   { t: "pcprice.watch: used RTX 4090 eBay sold median (Dec 2026)", u: "https://www.pcprice.watch/search/RTX4090/US/GPU" },
    pro6000p:   { t: "Neoxis: RTX PRO 6000 at $16,000 on NVIDIA's store (6 Dec 2026)", u: "https://neoxis.ai/blog/gpu-ram-prices/" },
    r9700p:     { t: "RunAIHome: Radeon AI PRO R9700 street $1,999.99+ (15 Dec 2026)", u: "https://runaihome.com/blog/amd-radeon-ai-pro-r9700-local-ai-hardware-guide-2026/" },
    sparkp:     { t: "Guaardvark: DGX Spark price history ($6,950 since 2 Oct 2026)", u: "https://guaardvark.com/hardware/nvidia-dgx-spark/" },
    framework:  { t: "MyMiningRig: Framework Desktop 128GB $3,449, 64GB $1,959 (Nov 2026)", u: "https://myminingrig.com/ai-rigs/ai-pcs/framework-desktop-ai-max/" },
    ramp:       { t: "Tom's Hardware RAM price index: cheapest 64GB DDR5-6000 $1,079", u: "https://www.tomshardware.com/pc-components/ram/ram-price-index-2026-lowest-price-on-ddr5-and-ddr4-memory-of-all-capacities" },
    pwrStrix:   { t: "Tom's Hardware DGX Spark review: Strix Halo ~112 W under LLM load", u: "https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review/4" },
    pwrSpark:   { t: "HotHardware DGX Spark review: 75–80 W typical, 145–160 W heavy", u: "https://hothardware.com/reviews/nvidia-dgx-spark-hands-on?page=2" },
    pwrMac:     { t: "Local AI power guide: Mac Studio M4 Max 60–100 W", u: "https://docs.bswen.com/blog/2026-03-15-local-ai-power-efficiency-guide" },
    pwrUltra:   { t: "SesameDisk: M3 Ultra 100–150 W vs RTX 5090 system 550–575 W", u: "https://sesamedisk.com/best-gpu-for-local-large-language/" },
    aibench:    { t: "The AI Bench: community-measured calibration table (aggregates llama.cpp #4167, #15013, #16578, #10879, LocalScore, Hardware Corner, oMLX)", u: "https://theaibench.ai/methodology/calibration/" },
    llmspeed:   { t: "llm-speed.com: signed community benchmark runs", u: "https://llm-speed.com/" },
    khadim:     { t: "khadim.tech: measured local LLM tok/s", u: "https://khadim.tech/llm-benchmarks" },
    kunal:      { t: "Kunal Ganglani: local LLM benchmark database (measured rows)", u: "https://www.kunalganglani.com/llm-benchmarks" },
    gpch:       { t: "GamingPCHardware: local LLM tok/s by hardware tier (Oct 2026)", u: "https://gamingpchardware.com/local-llm-tokens-per-second-benchmark/" },
    l1t:        { t: "Level1Techs: Mac Studio M5 Ultra 512 GB local AI benchmark", u: "https://forum.level1techs.com/t/mac-studio-m5-ultra-512-gb-local-ai-benchmark-native-mtp-35-to-79-64k-caching-4-client-serving-powermetrics-telemetry/261515" },
    lcpp4167:   { t: "llama.cpp discussion #4167: Apple Silicon benchmark thread", u: "https://github.com/ggml-org/llama.cpp/discussions/4167" },
    hle:        { t: "Homelab Explained: best local LLM per memory size (Dec 2026)", u: "https://www.homelabexplained.com/guides/best-local-llm/" },
    vdf:        { t: "vdf.ai: best local LLMs and hardware (Dec 2026)", u: "https://vdf.ai/resources/local-llm/" },
    locul:      { t: "locul.ai: best local LLM by RAM and VRAM (Dec 2026)", u: "https://locul.ai/blog/best-local-llm" },
    m1:         { t: "M1 vs M2 vs M3 vs M4 for LLMs (M1 = 68.25 GB/s)", u: "https://mljourney.com/?p=4513" },
    llmrunM1:   { t: "llmrun.dev: MacBook Air M1 16 GB model fit", u: "https://llmrun.dev/device/macbook-air-13-m1-16gb?models-page=9" },
    appleM5:    { t: "Apple: MacBook Pro M5 tech specs (153 GB/s)", u: "https://images.apple.com/macbook-pro/specs/" },
    appleM5PM:  { t: "Apple: MacBook Pro M5 Pro / M5 Max tech specs", u: "https://support.apple.com/126319" },
    wikiM5:     { t: "Wikipedia: Apple M5 (and M6) chip table", u: "https://en.wikipedia.org/wiki/Apple_M5" },
    desk2026:   { t: "Production Expert: Mac Studio and Mac mini with M6 / M5 Ultra", u: "https://www.production-expert.com/production-expert-1/apple-updates-mac-studio-and-mac-mini-with-new-m6-and-m5-ultra-chips" },
    applemag:   { t: "AppleMagazine: Mac mini M6 bandwidth 153 / 170 GB/s", u: "https://applemagazine.com/mac-mini-and-mac-studio-available-m6-m5-ultra/" },
    wikiStudio: { t: "Wikipedia: Mac Studio (M5 Ultra shipping, memory options)", u: "https://en.wikipedia.org/wiki/Mac_Studio" },
    bwlist:     { t: "Bandwidth classes: RTX / Mac / DGX Spark / Strix Halo", u: "https://guchengwei.github.io/link-vault/d/x-2041331757329285589-theahmadosman" },
    glukhov:    { t: "GPUs for AI in 2026: NVIDIA, AMD, Intel compared", u: "https://www.glukhov.org/hardware/ai/gpu-comparison-ai-workloads-nvidia-amd-intel/" },
    gigagpu:    { t: "GPU bandwidth list (3090, 4060 Ti, Strix…)", u: "https://gigagpu.com/?p=14012" },
    localai:    { t: "GPU memory bandwidth table for local LLM speed", u: "https://localaimaster.com/blog/gpu-memory-bandwidth-local-llm" },
    strix:      { t: "Ryzen AI Max+ 395 vs RTX 5090 (AMD's 256 GB/s figure)", u: "https://datacenterdisk.com/compare/ryzen-ai-max-395-vs-rtx-5090" },
    strixReal:  { t: "Strix Halo for local LLMs (~215 GB/s measured)", u: "https://dev.to/jovan_chan_9500711396d4e6/amd-ryzen-ai-max-395-strix-halo-for-local-llms-in-2026-128gb-unified-memory-100-ts-on-30b-2875" },
    m4bench:    { t: "M4 Max llama.cpp verified tok/s (calibration)", u: "https://markaicode.com/benchmarks/ollama-llama-31-m4-max-throughput-benchmark/" },
    r3070:      { t: "llama.cpp tok/s: RTX 3070 vs Ryzen 9 (calibration)", u: "https://markaicode.com/benchmarks/llamacpp-tokens-per-second-benchmark/" },
    tomsM4:     { t: "Tom's Hardware: bandwidth isn't everything (M4 Max vs GB10 vs Strix)", u: "https://www.tomshardware.com/desktops/exploring-apple-silicons-local-ai-performance-with-the-mac-studio-and-m4-max-m4-max-beats-gb10-and-strix-halo-in-decode-throughput-but-memory-bandwidth-isnt-everything/4" },
    ollamaVllm: { t: "SitePoint: Ollama vs vLLM, 1 vs 50 users on an RTX 4090", u: "https://www.sitepoint.com/ollama-vs-vllm-performance-benchmark-2026/" },
    redhat:     { t: "Red Hat: vLLM vs llama.cpp under concurrent load", u: "https://developers.redhat.com/articles/2025/09/30/vllm-or-llamacpp-choosing-right-llm-inference-engine-your-use-case" },
    vllmmlx:    { t: "arXiv: vllm-mlx, continuous batching on Apple Silicon", u: "https://arxiv.org/pdf/2601.19139" },
    owuiOllama: { t: "Open WebUI docs: OLLAMA_NUM_PARALLEL defaults to 1", u: "https://docs.openwebui.com/getting-started/quick-start/connect-a-provider/starting-with-ollama" },
    ollamaPar:  { t: "Ollama concurrent requests: memory grows per parallel slot", u: "https://mljourney.com/?p=7256" },
    ollamaFaq:  { t: "Ollama FAQ (context length, network, tunnels)", u: "https://docs.ollama.com/faq" },
    owuiMulti:  { t: "Open WebUI multi-user setup: auth, roles, model access", u: "https://dev.to/jovan_chan_9500711396d4e6/open-webui-multi-user-setup-2026-auth-user-roles-and-model-access-controls-40le" },
    tailscale:  { t: "Home AI server with Tailscale: access your LLM anywhere", u: "https://dev.to/jovan_chan_9500711396d4e6/home-ai-server-with-tailscale-access-your-llm-from-anywhere-2026-n7a" },
    remoteSec:  { t: "Ollama network remote access + security checklist", u: "https://www.serverman.co.uk/ai/ollama/ollama-network-remote-access/" },
    exposed:    { t: "Twingate: 175,000 Ollama servers exposed to the internet", u: "https://www.twingate.com/blog/ollama-server-exposure" },
    wireguard:  { t: "Remote Ollama via Tailscale or WireGuard, no public ports", u: "https://www.glukhov.org/llm-hosting/ollama/ollama-remote-access/" }
  },

  /* q4: published Q4 download (GB) or null to compute. kv: rough MB per 1K tokens of context at FP16 (Gemma 4 values reduced for sliding-window attention, checked against long-context measurements).
     fixed: ships in a native 4-bit format, quant selector ignored. */
  models: [
    { id: "q35-4b",   name: "Qwen3.5 4B",        org: "Alibaba",  total: 4,    active: 4,   q4: 3.3, ctx: "262K",      lic: "Apache 2.0", kv: 20,  tags: ["general", "small"], src: "hle", quality: { v5: null, v4: null } },
    { id: "g4-e4b",   name: "Gemma 4 E4B",       org: "Google",   total: 4.5,  active: 4.5, q4: 6.6, ctx: "128K",      lic: "Apache 2.0", kv: 10,  tags: ["multimodal", "small"], src: "vdf", note: "4.5B effective; 8B including per-layer embeddings", quality: { v5: 5, v4: 19, v5src: "aaV5", v4src: "aaGemma4" } },
    { id: "q35-9b",   name: "Qwen3.5 9B",        org: "Alibaba",  total: 9,    active: 9,   q4: 6.6, ctx: "262K",      lic: "Apache 2.0", kv: 35,  tags: ["general", "vision"], src: "hle", quality: { v5: null, v4: null } },
    { id: "g4-12b",   name: "Gemma 4 12B",       org: "Google",   total: 12,   active: 12,  q4: 8.0, ctx: "128K",      lic: "Apache 2.0", kv: 20,  tags: ["multimodal"], src: "hle", quality: { v5: 3, v4: null, v5src: "aaV5" } },
    { id: "gptoss20", name: "gpt-oss-20b",       org: "OpenAI",   total: 21,   active: 3.6, q4: 14,  ctx: "131K",      lic: "Apache 2.0", kv: 25,  tags: ["reasoning", "moe"], src: "hle", fixed: true, note: "Ships in MXFP4; quant setting ignored", quality: { v5: null, v4: null }, ppf: 0.6 },
    { id: "g4-26a4",  name: "Gemma 4 26B A4B",   org: "Google",   total: 26,   active: 3.8, q4: 18,  ctx: "256K",      lic: "Apache 2.0", kv: 12,  tags: ["multimodal", "moe"], src: "hle", quality: { v5: 4, v4: 31, v5src: "aaV5", v4src: "aaGemma4" }, ppf: 0.45 },
    { id: "q36-27b",  name: "Qwen3.6 27B",       org: "Alibaba",  total: 27,   active: 27,  q4: 17,  ctx: "262K",      lic: "Apache 2.0", kv: 64,  tags: ["coding", "agents"], src: "hle", quality: { v5: null, v4: 46, v4src: "aaQwen36" } },
    { id: "q38-27b",  name: "Qwen3.8 27B",       org: "Alibaba",  total: 27,   active: 27,  q4: 18,  ctx: "262K (1M)", lic: "Apache 2.0", kv: 64,  tags: ["general", "coding"], src: "vdf", quality: { v5: 20, v4: null, v5src: "aaV5" } },
    { id: "g4-31b",   name: "Gemma 4 31B",       org: "Google",   total: 30.7, active: 30.7,q4: 20,  ctx: "256K",      lic: "Apache 2.0", kv: 32, tags: ["multimodal"], src: "hle", quality: { v5: 4, v4: 39, v5src: "aaV5", v4src: "aaGemma4" } },
    { id: "q36-35a3", ovh: 3.5, name: "Qwen3.6 35B-A3B",   org: "Alibaba",  total: 35,   active: 3,   q4: 24,  ctx: "262K",      lic: "Apache 2.0", kv: 40,  tags: ["coding", "moe"], src: "hle", quality: { v5: null, v4: 43, v4src: "aaQwen36" }, ppf: 0.25 },
    { id: "q4-35a3", ovh: 3.5,  name: "Qwen4 35B-A3B",     org: "Alibaba",  total: 35,   active: 3,   q4: 37,  ctx: "1M",        lic: "Apache 2.0", kv: 40,  tags: ["coding", "agents", "moe"], src: "vdf", note: "Released early Dec 2026. Download includes a 20B n-gram table, so it is bigger than '35B' suggests", quality: { v5: 24, v4: null, v5src: "aaQwen4" }, ppf: 0.25 },
    { id: "qcn-80a3", ovh: 3.5, name: "Qwen3-Coder-Next",  org: "Alibaba",  total: 80,   active: 3,   q4: 49,  ctx: "256K",      lic: "Apache 2.0", kv: 50,  tags: ["coding", "agents", "moe"], src: "vdf", note: "Q4 size is the source's estimate", quality: { v5: null, v4: null }, ppf: 0.25 },
    { id: "gptoss120",name: "gpt-oss-120b",      org: "OpenAI",   total: 117,  active: 5.1, q4: 65,  ctx: "131K",      lic: "Apache 2.0", kv: 40,  tags: ["reasoning", "moe"], src: "hle", fixed: true, note: "Ships in MXFP4; quant setting ignored", quality: { v5: 4, v4: 33, v5src: "aaV5", v4src: "aaQwen36" }, ppf: 0.6 },
    { id: "q35-122",  name: "Qwen3.5 122B-A10B", org: "Alibaba",  total: 122,  active: 10,  q4: 81,  ctx: "262K",      lic: "Apache 2.0", kv: 60,  tags: ["general", "moe"], src: "hle", quality: { v5: null, v4: 42, v4src: "aaQwen36" }, ppf: 0.45 },
    { id: "dsv4f",    name: "DeepSeek-V4-Flash", org: "DeepSeek", total: 284,  active: 13,  q4: null,ctx: "1M",        lic: "MIT",        kv: 80,  tags: ["general", "moe"], src: "vdf", note: "No Q4 size published; computed from parameters", quality: { v5: null, v4: null }, ppf: 0.45 },
    { id: "glm53f",   name: "GLM-5.3-Flash",     org: "Zhipu",    total: 320,  active: 18,  q4: 200, ctx: "1M",        lic: "MIT",        kv: 120, tags: ["general", "moe"], src: "vdf", note: "~200 GB community build", quality: { v5: 26, v4: null, v5src: "aaLead" }, ppf: 0.45 }
  ],

  /* kind: gpu | unified | apu | cpu. vendor drives efficiency. bwByMem overrides bw for specific memory sizes.
     group drives the picker. current: still sold new. */
  systems: [
    { id: "air-m1", chip: "m1",   group: "Apple — M1 family", name: "MacBook Air M1 (2020)",       kind: "unified", vendor: "apple", mem: [8, 16], def: 16, bw: 68.25, src: "m1", note: "Same chip as the M1 MacBook Pro 13 and Mac mini. Air is fanless: long runs can throttle. 16 GB leaves ~10–12 GB for the GPU.", owned: true, watts: 20 },
    { id: "m1pro", chip: "m1pro", group: "Apple — M1 family", name: "M1 Pro (MacBook Pro 14/16, 2021)", kind: "unified", vendor: "apple", mem: [16, 32], def: 32, bw: 204.8, src: "wikiAS", note: "16-core GPU figures; the 14-core version reads prompts about 13% slower.", price: null, priceNote: "Discontinued; used prices vary too much to list", watts: 40 },
    { id: "m1max", chip: "m1max", group: "Apple — M1 family", name: "M1 Max (MacBook Pro 14/16, Mac Studio 2022)", kind: "unified", vendor: "apple", mem: [32, 64], def: 64, bw: 409.6, src: "wikiAS", note: "32-core GPU figures.", price: null, priceNote: "Discontinued; used prices vary too much to list", watts: 80 },
    { id: "m1ultra", chip: "m1ultra", group: "Apple — M1 family", name: "M1 Ultra (Mac Studio 2022)", kind: "unified", vendor: "apple", mem: [64, 128], def: 128, bw: 819.2, src: "wikiAS", note: "64-core GPU figures. Ultra chips use their bandwidth less efficiently than Max chips.", price: null, priceNote: "Discontinued; used prices vary too much to list", watts: 130 },
    { id: "m2", chip: "m2", group: "Apple — M2 family", name: "M2 (MacBook Air, MacBook Pro 13, Mac mini)", kind: "unified", vendor: "apple", mem: [8, 16, 24], def: 24, bw: 102.4, src: "wikiAS", note: "10-core GPU figures.", price: null, priceNote: "Discontinued; used prices vary too much to list", watts: 22 },
    { id: "m2pro", chip: "m2pro", group: "Apple — M2 family", name: "M2 Pro (MacBook Pro 14/16, Mac mini)", kind: "unified", vendor: "apple", mem: [16, 32], def: 32, bw: 204.8, src: "wikiAS", note: "19-core GPU figures.", price: null, priceNote: "Discontinued; used prices vary too much to list", watts: 45 },
    { id: "m2max", chip: "m2max", group: "Apple — M2 family", name: "M2 Max (MacBook Pro 14/16, Mac Studio 2023)", kind: "unified", vendor: "apple", mem: [32, 64, 96], def: 96, bw: 409.6, src: "wikiAS", note: "38-core GPU figures.", price: null, priceNote: "Discontinued; used prices vary too much to list", watts: 85 },
    { id: "m2ultra", chip: "m2ultra", group: "Apple — M2 family", name: "M2 Ultra (Mac Studio, Mac Pro 2023)", kind: "unified", vendor: "apple", mem: [64, 128, 192], def: 192, bw: 819.2, src: "wikiAS", note: "76-core GPU figures.", price: null, priceNote: "Discontinued; used prices vary too much to list", watts: 140 },
    { id: "m3", chip: "m3", group: "Apple — M3 family", name: "M3 (MacBook Air, MacBook Pro 14)", kind: "unified", vendor: "apple", mem: [8, 16, 24], def: 24, bw: 102.4, src: "wikiAS", note: "10-core GPU figures. The Air is fanless.", price: null, priceNote: "Discontinued; used prices vary too much to list", watts: 22 },
    { id: "m3pro", chip: "m3pro", group: "Apple — M3 family", name: "M3 Pro (MacBook Pro 14/16)", kind: "unified", vendor: "apple", mem: [18, 36], def: 36, bw: 153.6, src: "wikiAS", note: "18-core GPU figures. M3 Pro has less bandwidth than M1/M2 Pro.", price: null, priceNote: "Discontinued; used prices vary too much to list", watts: 45 },
    { id: "m3max", chip: "m3max", group: "Apple — M3 family", name: "M3 Max (MacBook Pro 14/16)", kind: "unified", vendor: "apple", mem: [36, 48, 64, 96, 128], def: 128, bw: 409.6, bwByMem: { "36": 307.2, "96": 307.2 }, src: "wikiAS", note: "36 GB and 96 GB are the 30-core GPU at 307 GB/s; 48/64/128 GB are 40-core at 410 GB/s.", price: null, priceNote: "Discontinued; used prices vary too much to list", watts: 90 },
    { id: "m4", chip: "m4", group: "Apple — M4 family", name: "M4 (MacBook Air, MacBook Pro 14, Mac mini)", kind: "unified", vendor: "apple", mem: [16, 24, 32], def: 32, bw: 120, src: "wikiAS", note: "10-core GPU figures.", price: null, priceNote: "Discontinued; used prices vary too much to list", watts: 25 },
    { id: "m4pro", chip: "m4pro", group: "Apple — M4 family", name: "M4 Pro (MacBook Pro 14/16, Mac mini)", kind: "unified", vendor: "apple", mem: [24, 48, 64], def: 64, bw: 273, src: "wikiAS", note: "20-core GPU figures.", price: null, priceNote: "Discontinued; used prices vary too much to list", watts: 50 },
    { id: "air-m5", chip: "m5",   group: "Apple — current laptops",  name: "MacBook Air M5",              kind: "unified", vendor: "apple", mem: [16, 24, 32], def: 32, bw: 153, src: "appleM5", current: true, note: "Same M5 chip as the 14-inch MacBook Pro M5. The Air is fanless: long runs can throttle.", price: { "16": 1299, "24": 1499, "32": 1699 }, priceSrc: "applenum", watts: 25 },
    { id: "mbp-m5p", chip: "m5pro",  group: "Apple — current laptops",  name: "MacBook Pro M5 Pro",          kind: "unified", vendor: "apple", mem: [24, 48, 64], def: 64, bw: 307, src: "appleM5PM", current: true, price: { "24": 2499, "48": 3099, "64": 3699 }, priceSrc: "applenum", watts: 55 },
    { id: "mbp-m5x", chip: "m5max",  group: "Apple — current laptops",  name: "MacBook Pro M5 Max",          kind: "unified", vendor: "apple", mem: [36, 48, 64, 128], def: 128, bw: 614, bwByMem: { "36": 460 }, src: "appleM5PM", current: true, note: "36 GB config is the 32-core GPU at 460 GB/s; others are 40-core at 614 GB/s.", price: { "36": 4099, "48": 4699, "64": 5099, "128": 6699 }, priceSrc: "applenum", watts: 90 },
    { id: "mini-m6", chip: "m6",  group: "Apple — current desktops", name: "Mac mini M6",                 kind: "unified", vendor: "apple", mem: [16, 24, 32], def: 32, bw: 170, bwByMem: { "16": 153 }, src: "applemag", current: true, price: { "16": 899, "24": 1099, "32": 1299 }, priceSrc: "applenum", watts: 30 },
    { id: "mini-m5p", chip: "m5pro", group: "Apple — current desktops", name: "Mac mini M5 Pro",             kind: "unified", vendor: "apple", mem: [24, 48, 64], def: 64, bw: 307, src: "desk2026", current: true, note: "Good always-on home server: small, quiet, low idle power.", price: { "24": 1699, "48": 2299, "64": 2699 }, priceSrc: "applenum", watts: 55 },
    { id: "std-m5x", chip: "m5max",  group: "Apple — current desktops", name: "Mac Studio M5 Max",           kind: "unified", vendor: "apple", mem: [36, 48, 64, 128], def: 128, bw: 614, bwByMem: { "36": 460 }, src: "desk2026", current: true, price: { "36": 2499, "48": 3099, "64": 3499, "128": 5099 }, priceSrc: "applenum", watts: 80, wattsSrc: "pwrMac" },
    { id: "std-m5u", chip: "m5ultra",  group: "Apple — current desktops", name: "Mac Studio M5 Ultra",         kind: "unified", vendor: "apple", mem: [96, 256, 512], def: 256, bw: 1200, src: "wikiStudio", current: true, price: { "96": 5499, "256": 9499, "512": 22299 }, priceSrc: "applenum", watts: 150 },
    { id: "std-m4x", chip: "m4max",  group: "Apple — M4 family", name: "M4 Max (MacBook Pro 14/16, Mac Studio 2025)", kind: "unified", vendor: "apple", mem: [36, 48, 64, 128], def: 128, bw: 546, bwByMem: { "36": 409.6 }, src: "wikiAS", price: null, priceNote: "Discontinued; used prices vary too much to list", note: "36 GB is the 32-core GPU at 410 GB/s; others are 40-core at 546 GB/s.", watts: 80, wattsSrc: "pwrMac" },
    { id: "std-m3u", chip: "m3ultra",  group: "Apple — M3 family", name: "M3 Ultra (Mac Studio 2025)", kind: "unified", vendor: "apple", mem: [96, 256, 512], def: 256, bw: 819.2, src: "wikiAS", price: null, priceNote: "Discontinued; used prices vary too much to list", watts: 125, wattsSrc: "pwrUltra" },

    { id: "rtx5060ti", chip: "rtx5060ti",group: "Windows/Linux — NVIDIA",   name: "RTX 5060 Ti 16GB PC",         kind: "gpu", vendor: "nvidia", mem: [16], def: 16, bw: 448,  src: "glukhov", current: true, gpuPrice: 799, priceSrc: "tomsgpu", watts: 250 },
    { id: "rtx5070ti", chip: "rtx5070ti",group: "Windows/Linux — NVIDIA",   name: "RTX 5070 Ti 16GB PC",         kind: "gpu", vendor: "nvidia", mem: [16], def: 16, bw: 896,  src: "glukhov", current: true, gpuPrice: 1399, priceSrc: "tomsgpu", watts: 350 },
    { id: "rtx5080", chip: "rtx5080",  group: "Windows/Linux — NVIDIA",   name: "RTX 5080 16GB PC",            kind: "gpu", vendor: "nvidia", mem: [16], def: 16, bw: 960,  src: "glukhov", current: true, gpuPrice: 2099, priceSrc: "tomsgpu", watts: 400 },
    { id: "rtx3090", chip: "rtx3090",  group: "Windows/Linux — NVIDIA",   name: "RTX 3090 24GB PC (used)",     kind: "gpu", vendor: "nvidia", mem: [24], def: 24, bw: 936,  src: "gigagpu", gpuPrice: 1604, priceSrc: "used3090", priceNote: "Used, eBay sold median", watts: 400 },
    { id: "rtx4090", chip: "rtx4090",  group: "Windows/Linux — NVIDIA",   name: "RTX 4090 24GB PC",            kind: "gpu", vendor: "nvidia", mem: [24], def: 24, bw: 1008, src: "bwlist", gpuPrice: 3247, priceSrc: "used4090", priceNote: "Used, eBay sold median", watts: 450 },
    { id: "rtx5090", chip: "rtx5090",  group: "Windows/Linux — NVIDIA",   name: "RTX 5090 32GB PC",            kind: "gpu", vendor: "nvidia", mem: [32], def: 32, bw: 1792, src: "glukhov", current: true, gpuPrice: 6995, priceSrc: "tomsgpu", watts: 560, wattsSrc: "pwrUltra" },
    { id: "2x3090", chip: "rtx3090",   group: "Windows/Linux — NVIDIA",   name: "2× RTX 3090 PC (48GB)",       kind: "gpu", vendor: "nvidia", mem: [48], def: 48, bw: 936,  src: "gigagpu", note: "Layer split runs the cards in turn, so speed is about one card's bandwidth. vLLM tensor parallel can do better.", gpuPrice: 3208, priceSrc: "used3090", priceNote: "Two used cards at the eBay median; needs a bigger PSU and board", watts: 750 },
    { id: "pro6000", chip: "gb202",  group: "Windows/Linux — NVIDIA",   name: "RTX PRO 6000 Blackwell 96GB", kind: "gpu", vendor: "nvidia", mem: [96], def: 96, bw: 1792, src: "glukhov", current: true, gpuPrice: 16000, priceSrc: "pro6000p", watts: 650 },

    { id: "spark", chip: "spark",    group: "Mini AI boxes",            name: "NVIDIA DGX Spark (GB10)",     kind: "apu", vendor: "nvidia", mem: [128], def: 128, bw: 273, src: "vdf", current: true, price: { "128": 6950 }, priceSrc: "sparkp", watts: 110, wattsSrc: "pwrSpark" },
    { id: "strix", chip: "strix",    group: "Mini AI boxes",            name: "Ryzen AI Max+ 395 (Strix Halo)", kind: "apu", vendor: "amd", mem: [64, 128], def: 128, bw: 256, src: "strix", current: true, note: "Up to 96 GB assignable to the GPU on Windows; Linux can go higher. ~215 GB/s measured.", price: { "64": 1959, "128": 3449 }, priceSrc: "framework", priceNote: "Framework Desktop DIY edition (no SSD/OS)", watts: 112, wattsSrc: "pwrStrix" },

    { id: "rx7900xtx", chip: "rx7900xtx",group: "AMD & other",              name: "Radeon RX 7900 XTX 24GB PC",  kind: "gpu", vendor: "amd", mem: [24], def: 24, bw: 960, src: "bwlist", gpuPrice: null, priceNote: "No reliable current price found", watts: 400 },
    { id: "r9700", chip: "r9700",    group: "AMD & other",              name: "Radeon AI PRO R9700 32GB PC", kind: "gpu", vendor: "amd", mem: [32], def: 32, bw: 640, src: "bwlist", current: true, gpuPrice: 1999, priceSrc: "r9700p", watts: 350 },
    { id: "cpu-ddr5", chip: "cpu-ddr5", group: "AMD & other",              name: "Desktop CPU only (DDR5-6000)",kind: "cpu", vendor: "x86", mem: [32, 64, 96, 128], def: 64, bw: 96, src: "bwlist", note: "No GPU; llama.cpp on CPU.", gpuPrice: 0, priceNote: "Base PC only (no GPU)", watts: 150 }
  ],

  /* Calibration. Per-chip efficiency is computed in the page from the "calibration" benchmarks below
     (rows with model: null), so app-model rows stay an independent accuracy check.
     time per token = bytes read / (bandwidth × efficiency) + overhead. */
  calib: {
    denseOvhMs: 0.4,
    moeOvhMs: 2.0,
    fallbackEff: { apple: 0.79, appleUltra: 0.53, nvidia: 0.78, amd: 0.80, apu: 0.80, qcom: 0.6, x86: 0.6 },
    chipFallback: { m6: "m5", gb202: "rtx5090" },
    /* Prompt reading (prefill) is compute-bound. ppRef = measured pp512 tok/s on llama.cpp's fixed test
       (Llama 2 7B Q4_0, 6.74B params). Prefill for another model ≈ ppRef × 6.74 / active params × model ppf
       (MoE routing makes prefill less efficient: gpt-oss ≈ 0.6, Qwen 35B-A3B family ≈ 0.25, other MoE ≈ 0.45),
       and slows as prompts get longer (assumed: halves by 32K tokens). */
    ppRef: {
      m1pro: { pp: 266.25, src: "lcpp4167" },
      m1max: { pp: 530.06, src: "lcpp4167" },
      m1ultra: { pp: 1030.04, src: "lcpp4167" },
      m2: { pp: 179.57, src: "lcpp4167" },
      m2pro: { pp: 341.19, src: "lcpp4167" },
      m2max: { pp: 671.31, src: "lcpp4167" },
      m2ultra: { pp: 1238.48, src: "lcpp4167" },
      m3: { pp: 186.75, src: "lcpp4167" },
      m3pro: { pp: 341.67, src: "lcpp4167" },
      m3max: { pp: 759.7, src: "lcpp4167" },
      m4: { pp: 221.29, src: "lcpp4167" },
      m4pro: { pp: 439.78, src: "lcpp4167" },
      m1:      { pp: 117.96,  src: "lcpp4167", note: "M1, 8-core GPU" },
      m5:      { pp: 722.79,  src: "lcpp4167" },
      m6:      { pp: 988.93,  src: "lcpp4167", note: "M6 8-core GPU result" },
      m5pro:   { pp: 1620.64, src: "lcpp4167", note: "20-core GPU; 16-core measured 1,340" },
      m5max:   { pp: 3219.99, src: "lcpp4167", note: "40-core GPU" },
      m5ultra: { pp: 4944.66, src: "lcpp4167", note: "80-core GPU; the 64-core config will be lower" },
      m4max:   { pp: 885.68,  src: "lcpp4167", note: "40-core GPU" },
      m3ultra: { pp: 1471.24, src: "lcpp4167", note: "80-core GPU" },
      rtx3090: { pp: 5560.06, src: "lcpp15013" },
      rtx4090: { pp: 14770.63,src: "lcpp15013" },
      rtx5060ti:{ pp: 4195.53,src: "lcpp15013" },
      rtx5070ti:{ pp: 8419.56,src: "lcpp15013" },
      rtx5080: { pp: 9487.70, src: "lcpp15013" },
      rtx5090: { pp: 14970.15,src: "lcpp15013" },
      gb202:   { pp: 16618.98,src: "lcpp15013", note: "RTX PRO 6000 Blackwell" },
      spark:   { pp: 3661.37, src: "lcpp15013" },
      strix:   { pp: 1294,    src: "lhlStrix", note: "Vulkan; ROCm HIP is much slower" },
      rx7900xtx:{ pp: 3800.57,src: "xtxRocm", note: "ROCm" }
    },
    ppHalfCtx: 32768,
    /* Accuracy lost to quantization vs full precision (average of 5 benchmarks, Llama-3.1-8B; quantStudy). */
    quantLoss: { Q3_K_M: 0.020, Q4_K_M: 0.005, Q5_K_M: 0.002, Q6_K: 0.004, Q8_0: 0.001, FP16: 0 },
  },

  /* Measured results. sys = chip key. model = app model id, or null for a calibration-only model
     (then label + bytes = GB read per token, dense). ctx = tokens in context when measured.
     spec: true = speculative decoding / MTP (shown, never used for comparisons). */
  benchmarks: [
    // --- Calibration: llama.cpp fixed test, Llama 2 7B Q4_0 (3.82 GB), tg128 at 512 ctx ---
    { sys: "m1",        model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Metal", ctx: 512, tg: 14.15,  date: "2023-12-02", src: "aibench", via: "llama.cpp #4167" },
    { sys: "m5",        model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Metal", ctx: 512, tg: 31.88,  date: "2026-08-30", src: "aibench", via: "llama.cpp #4167 (MacBook Air M5 16GB)" },
    { sys: "m5pro",     model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Metal", ctx: 512, tg: 66.33,  date: "2026-08-31", src: "aibench", via: "llama.cpp #4167" },
    { sys: "m5max",     model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Metal", ctx: 512, tg: 119.92, date: "2026-08-25", src: "aibench", via: "llama.cpp #4167 (M5 Max 128GB)" },
    { sys: "m5ultra",   model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Metal", ctx: 512, tg: 179.1,  date: "2026-09-30", src: "aibench", via: "llama.cpp #4167 (Mac Studio 256GB)" },
    { sys: "m4max",     model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Metal", ctx: 512, tg: 83.06,  date: "2024-11-13", src: "aibench", via: "llama.cpp #4167 (40-core)" },
    { sys: "m3ultra",   model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Metal", ctx: 512, tg: 92.14,  date: "2025-03-23", src: "aibench", via: "llama.cpp #4167" },
    { sys: "rtx5060ti", model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench CUDA -fa 1", ctx: 512, tg: 93.46,  date: "2025-08-02", src: "aibench", via: "llama.cpp #15013" },
    { sys: "rtx5070ti", model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench CUDA -fa 1", ctx: 512, tg: 182.43, date: "2025-12-07", src: "aibench", via: "llama.cpp #15013" },
    { sys: "rtx5080",   model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench CUDA -fa 1", ctx: 512, tg: 184.68, date: "2025-08-28", src: "aibench", via: "llama.cpp #15013" },
    { sys: "rtx3090",   model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench CUDA -fa 1", ctx: 512, tg: 161.89, date: "2025-08-01", src: "aibench", via: "llama.cpp #15013" },
    { sys: "rtx4090",   model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench CUDA -fa 1", ctx: 512, tg: 188.96, date: "2025-08-06", src: "aibench", via: "llama.cpp #15013" },
    { sys: "rtx5090",   model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench CUDA -fa 1", ctx: 512, tg: 300.4,  date: "2025-10-23", src: "aibench", via: "llama.cpp #15013" },
    { sys: "spark",     model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench CUDA 13 -fa 1", ctx: 512, tg: 56.74, date: "2025-10-15", src: "aibench", via: "llama.cpp #15013" },
    { sys: "rx7900xtx", model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Vulkan -fa 1", ctx: 512, tg: 190.92, date: "2026-09-10", src: "aibench", via: "llama.cpp #10879" },
    { sys: "strix",     model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Vulkan RADV -fa 1", ctx: 512, tg: 51.88, date: "2025-08-27", src: "aibench", via: "lhl/strix-halo-testing" },
    { sys: "m1pro", model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Metal", ctx: 512, tg: 36.41, date: "2023-2024", src: "lcpp4167", via: "summary table, build 8e672ef" },
    { sys: "m1max", model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Metal", ctx: 512, tg: 61.19, date: "2023-2024", src: "lcpp4167", via: "summary table, build 8e672ef" },
    { sys: "m1ultra", model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Metal", ctx: 512, tg: 83.73, date: "2023-2024", src: "lcpp4167", via: "summary table, build 8e672ef" },
    { sys: "m2", model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Metal", ctx: 512, tg: 21.91, date: "2023-2024", src: "lcpp4167", via: "summary table, build 8e672ef" },
    { sys: "m2pro", model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Metal", ctx: 512, tg: 38.86, date: "2023-2024", src: "lcpp4167", via: "summary table, build 8e672ef" },
    { sys: "m2max", model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Metal", ctx: 512, tg: 65.95, date: "2023-2024", src: "lcpp4167", via: "summary table, build 8e672ef" },
    { sys: "m2ultra", model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Metal", ctx: 512, tg: 94.27, date: "2023-2024", src: "lcpp4167", via: "summary table, build 8e672ef" },
    { sys: "m3", model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Metal", ctx: 512, tg: 21.34, date: "2023-2024", src: "lcpp4167", via: "summary table, build 8e672ef" },
    { sys: "m3pro", model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Metal", ctx: 512, tg: 30.74, date: "2023-2024", src: "lcpp4167", via: "summary table, build 8e672ef" },
    { sys: "m3max", model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Metal", ctx: 512, tg: 66.31, date: "2023-2024", src: "lcpp4167", via: "summary table, build 8e672ef" },
    { sys: "m4", model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Metal", ctx: 512, tg: 24.11, date: "2023-2024", src: "lcpp4167", via: "summary table, build 8e672ef" },
    { sys: "m4pro", model: null, label: "Llama 2 7B", bytes: 3.82, quant: "Q4_0", rt: "llama-bench Metal", ctx: 512, tg: 50.74, date: "2023-2024", src: "lcpp4167", via: "summary table, build 8e672ef" },
    // --- Calibration: other measured dense models ---
    { sys: "m1",        model: null, label: "Llama 3.1 8B", bytes: 4.92, quant: "Q4_K_M", rt: "Ollama", ctx: 2048, tg: 12, date: "2026", src: "kunal" },
    { sys: "m1",        model: null, label: "Llama 3.2 3B", bytes: 2.02, quant: "Q4_K_M", rt: "Ollama", ctx: 2048, tg: 30, date: "2026", src: "kunal" },
    { sys: "m4max",     model: null, label: "Llama 3.1 8B", bytes: 4.92, quant: "Q4_K_M", rt: "LocalScore", ctx: 2048, tg: 52.9, date: "2026", src: "aibench", via: "LocalScore (M4 Max 128GB)" },
    { sys: "rtx5060ti", model: null, label: "Llama 3.1 8B", bytes: 4.92, quant: "Q4_K_M", rt: "LocalScore", ctx: 2048, tg: 59, date: "2026", src: "aibench", via: "LocalScore" },
    { sys: "cpu-ddr5",  model: null, label: "Llama 3.1 8B", bytes: 4.92, quant: "Q4_K_M", rt: "LocalScore (Ryzen 9 9950X)", ctx: 2048, tg: 11.5, date: "2026", src: "gpch", via: "LocalScore via PopularAI" },
    { sys: "rtx3090",   model: null, label: "Qwen2.5 14B", bytes: 8.99, quant: "Q4_K_M", rt: "llama.cpp", ctx: 2048, tg: 55,  date: "2026", src: "kunal" },
    { sys: "rtx4090",   model: null, label: "Qwen2.5 14B", bytes: 8.99, quant: "Q4_K_M", rt: "llama.cpp", ctx: 2048, tg: 92,  date: "2026", src: "kunal" },
    { sys: "rtx5090",   model: null, label: "Qwen2.5 14B", bytes: 8.99, quant: "Q4_K_M", rt: "llama.cpp", ctx: 2048, tg: 145, date: "2026", src: "kunal" },
    { sys: "rx7900xtx", model: null, label: "Qwen2.5 14B", bytes: 8.99, quant: "Q4_K_M", rt: "llama.cpp ROCm", ctx: 2048, tg: 62, date: "2026", src: "kunal" },
    { sys: "rtx3090",   model: null, label: "Qwen2.5 32B", bytes: 19.85, quant: "Q4_K_M", rt: "llama.cpp", ctx: 2048, tg: 28, date: "2026", src: "kunal" },
    { sys: "rtx4090",   model: null, label: "Qwen2.5 32B", bytes: 19.85, quant: "Q4_K_M", rt: "llama.cpp", ctx: 2048, tg: 42, date: "2026", src: "kunal" },
    { sys: "rtx5090",   model: null, label: "Qwen2.5 32B", bytes: 19.85, quant: "Q4_K_M", rt: "llama.cpp", ctx: 2048, tg: 75, date: "2026", src: "kunal" },

    // --- Measured results for models in this app (used for display and the accuracy check, not calibration) ---
    { sys: "rtx5090",   model: "q38-27b",  quant: "not stated", rt: "llama.cpp", ctx: 2048, tg: 67.96, date: "2026-11-17", src: "llmspeed" },
    { sys: "rtx5090",   model: "q38-27b",  quant: "not stated", rt: "llama.cpp", ctx: 2048, tg: 71.27, date: "2026-11-17", src: "llmspeed" },
    { sys: "rtx4090",   model: "q38-27b",  quant: "not stated", rt: "llama.cpp", ctx: 2048, tg: 41.66, date: "2026-11-17", src: "llmspeed" },
    { sys: "rtx4090",   model: "q38-27b",  quant: "not stated", rt: "llama.cpp", ctx: 2048, tg: 43.83, date: "2026-11-17", src: "llmspeed" },
    { sys: "rtx3090",   model: "q38-27b",  quant: "not stated", rt: "llama.cpp", ctx: 2048, tg: 37.09, date: "2026-11-17", src: "llmspeed" },
    { sys: "rtx3090",   model: "q38-27b",  quant: "not stated", rt: "llama.cpp", ctx: 2048, tg: 38.95, date: "2026-11-17", src: "llmspeed" },
    { sys: "m5pro",     model: "q38-27b",  quant: "UD-Q4_K_XL", rt: "llama-bench Metal, FA on", ctx: 512,   tg: 13.4,  date: "2026-10-10", src: "aibench", via: "MacBook Pro M5 Pro 64GB" },
    { sys: "m5pro",     model: "q38-27b",  quant: "UD-Q4_K_XL", rt: "llama-bench Metal, FA on", ctx: 32768, tg: 10.28, date: "2026-10-10", src: "aibench", via: "after 32K tokens" },
    { sys: "rtx5090",   model: "g4-12b",   quant: "QAT 4-bit",  rt: "llama.cpp", ctx: 2048, tg: 139.9, date: "2026-11-17", src: "llmspeed" },
    { sys: "rtx5090",   model: "gptoss20", quant: "MXFP4", rt: "llama.cpp", ctx: 2048, tg: 324.2, date: "2026-11", src: "llmspeed", via: "chat-short" },
    { sys: "rtx5090",   model: "gptoss20", quant: "MXFP4", rt: "llama.cpp CUDA", ctx: 2048, tg: 395, date: "2026-12", src: "khadim" },
    { sys: "rtx5090",   model: "gptoss20", quant: "MXFP4", rt: "Ollama", ctx: 2048, tg: 205, date: "2026", src: "gpch", via: "LMSYS DGX Spark review" },
    { sys: "rtx4090",   model: "gptoss20", quant: "MXFP4", rt: "llama.cpp", ctx: 2048, tg: 242.6, date: "2026-11", src: "llmspeed" },
    { sys: "rtx4090",   model: "gptoss20", quant: "MXFP4", rt: "Ollama", ctx: 2048, tg: 280, date: "2026", src: "khadim", via: "published measurement" },
    { sys: "rtx4090",   model: "gptoss20", quant: "MXFP4", rt: "llama.cpp Vulkan", ctx: 2048, tg: 189, date: "2026", src: "khadim", via: "published measurement" },
    { sys: "rtx3090",   model: "gptoss20", quant: "MXFP4", rt: "llama.cpp", ctx: 2048, tg: 207.2, date: "2026-11", src: "llmspeed" },
    { sys: "rtx3090",   model: "gptoss20", quant: "MXFP4", rt: "llama.cpp CUDA -fa 1", ctx: 4096, tg: 147.5, date: "2026-03", src: "aibench", via: "Hardware Corner" },
    { sys: "m3ultra",   model: "gptoss20", quant: "MXFP4", rt: "not stated", ctx: 2048, tg: 152.7, date: "2026-11", src: "llmspeed" },
    { sys: "m4max",     model: "gptoss20", quant: "MXFP4", rt: "llama-bench Metal -fa 1", ctx: 512, tg: 117.83, date: "2025-11-16", src: "aibench", via: "llama.cpp #16578 (M4 Max 64GB)" },
    { sys: "spark",     model: "gptoss20", quant: "MXFP4", rt: "llama-bench CUDA -fa 1", ctx: 512, tg: 86.23, date: "2025-11-16", src: "aibench", via: "llama.cpp #16578" },
    { sys: "rtx5060ti", model: "gptoss20", quant: "MXFP4", rt: "llama.cpp CUDA, FA on", ctx: 131072, tg: 43.8, date: "2026-03", src: "aibench", via: "Hardware Corner; 128K context likely spills to RAM" },
    { sys: "spark",     model: "gptoss120", quant: "MXFP4", rt: "llama-bench CUDA -fa 1", ctx: 512,   tg: 58.72, date: "2026-02-05", src: "aibench", via: "llama.cpp DGX Spark benchmarks" },
    { sys: "spark",     model: "gptoss120", quant: "MXFP4", rt: "llama.cpp", ctx: 32768, tg: 42.8, date: "2026-02", src: "gpch", via: "llama.cpp #16578" },
    { sys: "strix",     model: "gptoss120", quant: "MXFP4", rt: "llama.cpp ROCm", ctx: 2048, tg: 49, date: "2026", src: "gpch", via: "community results compiled by AIMultiple" },
    { sys: "strix",     model: "gptoss120", quant: "MXFP4", rt: "llama.cpp Vulkan", ctx: 2048, tg: 54.5, date: "2026", src: "gpch", via: "community results compiled by AIMultiple" },
    { sys: "m5max",     model: "gptoss120", quant: "MXFP4 (MLX)", rt: "mlx_lm", ctx: 4096, tg: 87.9, date: "2026-03-11", src: "aibench", via: "Hardware Corner (14\" MBP 128GB)" },
    { sys: "m3ultra",   model: "gptoss120", quant: "MLX 8-bit", rt: "oMLX 0.5.7", ctx: 1024, tg: 67.8, date: "2026-08-06", src: "aibench", via: "oMLX" },
    { sys: "m5max",     model: "q35-122",  quant: "MLX 4-bit", rt: "mlx_lm", ctx: 4096, tg: 65.9, date: "2026-03-11", src: "aibench", via: "Hardware Corner (14\" MBP 128GB)" },
    { sys: "rtx5090",   model: "g4-31b",   quant: "Q4_K", rt: "llama.cpp CUDA, FA on", ctx: 131072, tg: 43.4, date: "2026-03", src: "aibench", via: "Hardware Corner, long context" },
    { sys: "rtx3090",   model: "g4-31b",   quant: "Q4_K", rt: "llama.cpp CUDA, FA on", ctx: 32768,  tg: 31.4, date: "2026-03", src: "aibench", via: "Hardware Corner" },
    { sys: "rtx3090",   model: "g4-26a4",  quant: "Q4_K", rt: "llama.cpp CUDA, FA on", ctx: 262144, tg: 64.4, date: "2026-03", src: "aibench", via: "Hardware Corner, very long context" },
    { sys: "m5ultra",   model: "glm53f",   quant: "278 GiB build", rt: "llama.cpp b12726", ctx: 2048, tg: 32.5, date: "2026-12", src: "l1t", via: "Mac Studio M5 Ultra 512GB, MTP off" },
    { sys: "m5ultra",   model: "glm53f",   quant: "278 GiB build", rt: "llama.cpp + draft MTP", ctx: 2048, tg: 48.5, date: "2026-12", src: "l1t", spec: true }
  ],

  /* Cost assumptions (editable in the app). basePC = CPU, motherboard, 64 GB DDR5, PSU, case, SSD for GPU builds;
     the 64 GB DDR5 kit alone is ~$1,000-1,079 in Dec 2026 (ramp). kWh price is a placeholder: set your own rate. */
  costDefaults: { basePC: 1900, basePCSrc: "ramp", kwh: 0.15, hours: 4 },
  priceDate: "2026-12-18",

  defaults: {
    baseline: "air-m1",
    selected: ["air-m1", "air-m5", "mini-m6", "mini-m5p", "mbp-m5x", "std-m5x", "std-m5u", "rtx5060ti", "rtx3090", "rtx5090", "strix", "spark"]
  },

  /* Concurrency scaling: aggregate tok/s ≈ single × N^a (capped at N).
     ollamaPar fitted to SitePoint (62 → 155 tok/s at 50 users ⇒ a≈0.23);
     vllm fitted to SitePoint (71 → 920 at 50 users ⇒ a≈0.65);
     llamacppNp and vllmMlx are assumptions between those two. */
  runtimesConcurrency: [
    { id: "ollama1",  name: "Ollama (default, 1 at a time)",           a: 0,    where: "any",    src: "owuiOllama", note: "Requests queue. Everyone else waits while one answer streams." },
    { id: "ollamaN",  name: "Ollama with OLLAMA_NUM_PARALLEL=N",       a: 0.23, where: "any",    src: "ollamaVllm", note: "Shares the model; each slot adds its own KV cache. Works for a handful of users." },
    { id: "llamaNp",  name: "llama.cpp server (-np N)",                a: 0.35, where: "any",    src: "redhat",     note: "Assumed scaling. Parallel slots with a shared model; you pick context per slot.", assumed: true },
    { id: "vllmMlx",  name: "vllm-mlx (Apple Silicon)",                a: 0.45, where: "apple",  src: "vllmmlx",    note: "Continuous batching on Macs; paper reports strong scaling. Exponent assumed.", assumed: true },
    { id: "vllm",     name: "vLLM / SGLang (NVIDIA, Linux)",           a: 0.65, where: "gpuOnly",src: "ollamaVllm", note: "Continuous batching. The whole model plus KV must fit in GPU memory: no RAM offload." }
  ],

  runtimes: [
    { name: "Ollama", plat: ["Mac", "Windows", "Linux"], best: "Easiest start, simple local API", body: "One command downloads and runs a model. Built on llama.cpp; on Macs a newer MLX backend speeds things up. Default context depends on memory (4K under 24 GB), so raise it for coding and agents. Handles one request at a time unless OLLAMA_NUM_PARALLEL is raised." },
    { name: "LM Studio", plat: ["Mac", "Windows", "Linux"], best: "GUI users, trying many models", body: "Desktop app with a model browser that flags what fits. Runs GGUF via llama.cpp everywhere and MLX models on Apple Silicon. Has a local server you can expose to your network." },
    { name: "llama.cpp", plat: ["Mac", "Windows", "Linux"], best: "Max control, GPU + RAM mixes", body: "The engine under most local tools. Backends for CUDA, Metal, Vulkan, ROCm and CPU. Partial offload (-ngl), MoE expert offload (--n-cpu-moe), KV cache quantization, parallel slots (-np), and llama-bench to measure your real speed." },
    { name: "MLX / mlx-lm", plat: ["Mac"], best: "Fastest single-user option on Macs", body: "Apple's framework built for unified memory. Usually the quickest way to run a model on Apple Silicon, especially for prompt processing on M5-generation chips." },
    { name: "vllm-mlx", plat: ["Mac"], best: "Several users or agents on one Mac", body: "Brings continuous batching and prefix caching to Apple Silicon, so throughput keeps climbing as concurrent requests rise instead of queuing." },
    { name: "vLLM / SGLang", plat: ["Linux", "NVIDIA", "AMD"], best: "Multi-user and agent serving", body: "Server engines built for throughput: many requests share each forward pass. The model must fit in GPU memory. Overkill for one person chatting; the right tool for a shared homelab endpoint or many agents." }
  ]
};
