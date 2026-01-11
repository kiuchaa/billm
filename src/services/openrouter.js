// Curated list of popular and legacy AI models with accurate pricing (per 1M tokens)
const CURATED_MODELS = [
    // --- OpenAI ---
    {
        id: "openai/gpt-5.2-pro",
        name: "OpenAI: GPT-5.2 Pro",
        inputPrice: 21.00,
        outputPrice: 168.00,
        context_length: 16385,
        family: "OpenAI",
        status: "New"
    },
    {
        id: "openai/gpt-5.2-nano",
        name: "OpenAI: GPT-5.2 Nano",
        inputPrice: 0.10,
        outputPrice: 0.40,
        context_length: 128000,
        family: "OpenAI",
        status: "New"
    },
    {
        id: "openai/gpt-4o",
        name: "OpenAI: GPT-4o",
        inputPrice: 2.50,
        outputPrice: 10.00,
        context_length: 128000,
        family: "OpenAI",
        status: "Popular"
    },
    {
        id: "openai/gpt-4o-mini",
        name: "OpenAI: GPT-4o-mini",
        inputPrice: 0.15,
        outputPrice: 0.60,
        context_length: 128000,
        family: "OpenAI",
        status: "Popular"
    },
    {
        id: "openai/gpt-4-turbo",
        name: "OpenAI: GPT-4 Turbo",
        inputPrice: 10.00,
        outputPrice: 30.00,
        context_length: 128000,
        family: "OpenAI",
        status: "Legacy Popular"
    },
    {
        id: "openai/gpt-4",
        name: "OpenAI: GPT-4",
        inputPrice: 30.00,
        outputPrice: 60.00,
        context_length: 8192,
        family: "OpenAI",
        status: "Legacy"
    },
    {
        id: "openai/gpt-3.5-turbo",
        name: "OpenAI: GPT-3.5 Turbo",
        inputPrice: 0.50,
        outputPrice: 1.50,
        context_length: 16385,
        family: "OpenAI",
        status: "Legacy"
    },

    // --- Anthropic ---
    {
        id: "anthropic/claude-3.5-sonnet",
        name: "Anthropic: Claude 3.5 Sonnet",
        inputPrice: 3.00,
        outputPrice: 15.00,
        context_length: 200000,
        family: "Anthropic",
        status: "Popular"
    },
    {
        id: "anthropic/claude-3.5-haiku",
        name: "Anthropic: Claude 3.5 Haiku",
        inputPrice: 1.00,
        outputPrice: 5.00,
        context_length: 200000,
        family: "Anthropic",
        status: "Popular"
    },
    {
        id: "anthropic/claude-3-opus",
        name: "Anthropic: Claude 3 Opus",
        inputPrice: 15.00,
        outputPrice: 75.00,
        context_length: 200000,
        family: "Anthropic",
        status: "Legacy Popular"
    },
    {
        id: "anthropic/claude-3-haiku",
        name: "Anthropic: Claude 3 Haiku",
        inputPrice: 0.25,
        outputPrice: 1.25,
        context_length: 200000,
        family: "Anthropic",
        status: "Legacy"
    },

    // --- Google ---
    {
        id: "google/gemini-1.5-pro",
        name: "Google: Gemini 1.5 Pro",
        inputPrice: 1.25,
        outputPrice: 5.00,
        context_length: 2000000,
        family: "Google",
        status: "Popular"
    },
    {
        id: "google/gemini-1.5-flash",
        name: "Google: Gemini 1.5 Flash",
        inputPrice: 0.075,
        outputPrice: 0.30,
        context_length: 1000000,
        family: "Google",
        status: "Popular"
    },
    {
        id: "google/gemini-1.0-pro",
        name: "Google: Gemini 1.0 Pro",
        inputPrice: 0.50,
        outputPrice: 1.50,
        context_length: 32768,
        family: "Google",
        status: "Legacy"
    },

    // --- Meta & Open Source ---
    {
        id: "meta/llama-3.1-405b",
        name: "Meta: Llama 3.1 405B",
        inputPrice: 5.00,
        outputPrice: 15.00,
        context_length: 128000,
        family: "Meta",
        status: "Popular"
    },
    {
        id: "meta/llama-3.1-70b",
        name: "Meta: Llama 3.1 70B",
        inputPrice: 0.60,
        outputPrice: 0.60,
        context_length: 128000,
        family: "Meta",
        status: "Popular"
    },
    {
        id: "deepseek/deepseek-v3",
        name: "DeepSeek: V3",
        inputPrice: 0.14,
        outputPrice: 0.28,
        context_length: 128000,
        family: "DeepSeek",
        status: "Popular"
    },
    {
        id: "mistral/mistral-large-2",
        name: "Mistral: Large 2",
        inputPrice: 2.00,
        outputPrice: 6.00,
        context_length: 128000,
        family: "Mistral",
        status: "Popular"
    }
];

const POPULAR_KEYWORDS = [
    'gpt', 'claude', 'gemini', 'llama', 'mistral', 'deepseek',
    'o1', 'o3', 'sonnet', 'opus', 'flash'
];

const ALLOWED_PROVIDERS = [
    'openai', 'anthropic', 'google', 'meta-llama', 'mistralai', 'deepseek', 'x-ai'
];

export const fetchModels = async () => {
    try {
        const response = await fetch("https://openrouter.ai/api/v1/models");
        if (!response.ok) throw new Error("API fetch failed");

        const { data } = await response.json();
        const curatedIds = new Set(CURATED_MODELS.map(m => m.id));

        const apiModels = data
            .filter(m => {
                const id = m.id.toLowerCase();
                const provider = id.split('/')[0];

                // Skip curated ones to avoid duplicates
                if (curatedIds.has(m.id)) return false;

                // Skip free models
                if (parseFloat(m.pricing.prompt) === 0) return false;

                // Restrict to major providers only (Removes Amazon, etc.)
                if (!ALLOWED_PROVIDERS.includes(provider)) return false;

                // Filter out specific unwanted IDs
                if (id.includes('amazon') || id.includes('self-hosted') || id.includes('test')) return false;

                // Popular keywords check
                const name = m.name.toLowerCase();
                return POPULAR_KEYWORDS.some(kw => name.includes(kw) || id.includes(kw));
            })
            .map(m => {
                const providerRaw = m.id.split('/')[0];
                const family = providerRaw === 'meta-llama' ? 'Meta' :
                    providerRaw === 'mistralai' ? 'Mistral' :
                        providerRaw.charAt(0).toUpperCase() + providerRaw.slice(1);

                return {
                    id: m.id,
                    name: m.name || m.id.split('/').pop(),
                    inputPrice: parseFloat(m.pricing.prompt) * 1000000,
                    outputPrice: parseFloat(m.pricing.completion) * 1000000,
                    context_length: m.context_length,
                    family: family,
                    status: "Popular"
                };
            });

        const allModels = [...CURATED_MODELS, ...apiModels];

        return allModels.sort((a, b) => {
            // Sort by family priority first, then price
            if (a.family !== b.family) return a.family.localeCompare(b.family);
            return a.inputPrice - b.inputPrice;
        });

    } catch (error) {
        console.error("Error merging models:", error);
        return CURATED_MODELS;
    }
};

export const EXCHANGE_RATE_EUR = 0.92;
