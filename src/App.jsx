import React, { useState, useEffect, useMemo } from 'react';
import { Layout, Header } from './components/Layout';
import { InputArea } from './components/InputArea';
import { ModelSelector } from './components/ModelSelector';
import { CostCard } from './components/CostCard';
import { CurrencyToggle } from './components/CurrencyToggle';
import { fetchModels } from './services/openrouter';
import { countTokens } from './services/tokenizer';

function App() {
  const [models, setModels] = useState([]);
  const [selectedModelIds, setSelectedModelIds] = useState([]);
  const [input, setInput] = useState("");
  const [currency, setCurrency] = useState("EUR");
  const [loading, setLoading] = useState(true);

  const addLoremIpsum = () => {
    const loremText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";
    setInput(prev => prev ? prev + "\n\n" + loremText : loremText);
  };

  // Load models on mount
  useEffect(() => {
    fetchModels().then(data => {
      setModels(data);
      // Select flagships by default
      if (data.length > 0) {
        const flagships = ["openai/gpt-5.2-pro", "openai/gpt-5.2-nano", "openai/gpt-4o", "anthropic/claude-3.5-sonnet", "google/gemini-1.5-pro"];
        const toSelect = data.filter(m => flagships.includes(m.id)).map(m => m.id);

        // Fallback to top 3 if flagships not found for some reason
        setSelectedModelIds(toSelect.length > 0 ? toSelect : data.slice(0, 3).map(m => m.id));
      }
      setLoading(false);
    });
  }, []);

  // Calculate tokens
  const tokenCount = useMemo(() => countTokens(input), [input]);

  // Derive selected models
  const selectedModels = useMemo(() =>
    models.filter(m => selectedModelIds.includes(m.id)),
    [models, selectedModelIds]);

  // Find cheapest
  const cheapestModelId = useMemo(() => {
    if (selectedModels.length === 0) return null;
    return selectedModels.reduce((prev, curr) =>
      prev.inputPrice < curr.inputPrice ? prev : curr
    ).id;
  }, [selectedModels]);

  return (
    <Layout>
      <Header title="biLLM">
        <CurrencyToggle value={currency} onChange={setCurrency} />
      </Header>

      <div className="flex flex-col gap-6">
        {/* Top Row: Input and Model Selection side-by-side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Input (Large) */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="bg-card border rounded-2xl shadow-sm overflow-hidden flex flex-col min-h-[400px]">
              <div className="p-4 border-b bg-muted/40 font-medium text-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span>Input & Context</span>
                </div>
                <button
                  onClick={addLoremIpsum}
                  className="text-xs bg-primary/10 text-primary hover:bg-primary/20 px-2.5 py-1 rounded-md transition-colors font-semibold"
                >
                  + Add Lorem Ipsum
                </button>
              </div>
              <div className="flex-1 p-4">
                <InputArea
                  value={input}
                  onChange={setInput}
                  placeholder="Type or paste text/JSON here to compare costs..."
                />
              </div>
            </div>
          </div>

          {/* Model Selection (Sidebar) */}
          <div className="lg:col-span-4 flex flex-col">
            <ModelSelector
              models={models}
              selectedModelIds={selectedModelIds}
              onSelectionChange={setSelectedModelIds}
            />
          </div>
        </div>

        {/* Bottom Row: Cost Comparison Full Width */}
        <div className="w-full">
          <div className="bg-card/50 border rounded-2xl shadow-sm p-6 overflow-hidden">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">Cost Comparison</h2>
              <div className="text-sm text-muted-foreground">
                Based on <span className="font-mono font-bold text-foreground">{tokenCount.toLocaleString()}</span> tokens
              </div>
            </div>

            <div className="w-full">
              {loading && <div className="text-center py-20 text-muted-foreground animate-pulse">Loading models...</div>}

              {!loading && selectedModels.length === 0 && (
                <div className="text-center py-20 text-muted-foreground border-2 border-dashed rounded-2xl">
                  Select models to see costs
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                {selectedModels.map(model => (
                  <CostCard
                    key={model.id}
                    model={model}
                    tokenCount={tokenCount}
                    currency={currency}
                    isCheapest={model.id === cheapestModelId}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default App;
