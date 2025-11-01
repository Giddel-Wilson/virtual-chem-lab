import React, { useState, useEffect } from 'react';
import { Beaker, FlaskConical, Flame, Droplet, BookOpen, Brain, Info, ChevronRight, AlertCircle, CheckCircle, Menu, X } from 'lucide-react';

// Knowledge Base - Chemical reactions and tests
const KNOWLEDGE_BASE = {
  cations: {
    'Ag+': {
      name: 'Silver Ion',
      tests: [
        {
          reagent: 'HCl',
          result: 'White precipitate (AgCl)',
          observation: 'Curdy white precipitate forms immediately',
          reasoning: 'Ag+ + Cl- → AgCl (insoluble)'
        },
        {
          reagent: 'NH4OH',
          result: 'Precipitate dissolves',
          observation: 'AgCl dissolves in excess ammonia',
          reasoning: 'AgCl + 2NH3 → [Ag(NH3)2]+ + Cl-'
        }
      ],
      flameTest: 'No characteristic flame color'
    },
    'Cu2+': {
      name: 'Copper(II) Ion',
      tests: [
        {
          reagent: 'NaOH',
          result: 'Blue precipitate (Cu(OH)2)',
          observation: 'Pale blue gelatinous precipitate',
          reasoning: 'Cu2+ + 2OH- → Cu(OH)2'
        },
        {
          reagent: 'NH4OH',
          result: 'Deep blue solution',
          observation: 'Precipitate dissolves to form deep blue solution',
          reasoning: 'Cu(OH)2 + 4NH3 → [Cu(NH3)4]2+ + 2OH-'
        }
      ],
      flameTest: 'Blue-green flame'
    },
    'Fe3+': {
      name: 'Iron(III) Ion',
      tests: [
        {
          reagent: 'NaOH',
          result: 'Reddish-brown precipitate',
          observation: 'Rust-colored precipitate forms',
          reasoning: 'Fe3+ + 3OH- → Fe(OH)3'
        },
        {
          reagent: 'KSCN',
          result: 'Blood-red solution',
          observation: 'Intense red coloration',
          reasoning: 'Fe3+ + SCN- → [Fe(SCN)]2+'
        }
      ],
      flameTest: 'No characteristic flame color'
    },
    'Na+': {
      name: 'Sodium Ion',
      tests: [
        {
          reagent: 'No specific reagent test',
          result: 'Must use flame test',
          observation: 'Sodium salts are generally soluble',
          reasoning: 'Most sodium compounds remain in solution'
        }
      ],
      flameTest: 'Bright yellow flame'
    },
    'K+': {
      name: 'Potassium Ion',
      tests: [
        {
          reagent: 'No specific reagent test',
          result: 'Must use flame test',
          observation: 'Potassium salts are generally soluble',
          reasoning: 'Most potassium compounds remain in solution'
        }
      ],
      flameTest: 'Lilac/violet flame'
    }
  },
  anions: {
    'Cl-': {
      name: 'Chloride Ion',
      tests: [
        {
          reagent: 'AgNO3',
          result: 'White precipitate (AgCl)',
          observation: 'White curdy precipitate',
          reasoning: 'Ag+ + Cl- → AgCl'
        },
        {
          reagent: 'AgNO3 + HNO3',
          result: 'Precipitate insoluble in dilute HNO3',
          observation: 'Precipitate remains after adding acid',
          reasoning: 'Confirms presence of chloride'
        }
      ]
    },
    'SO42-': {
      name: 'Sulfate Ion',
      tests: [
        {
          reagent: 'BaCl2',
          result: 'White precipitate (BaSO4)',
          observation: 'Dense white precipitate',
          reasoning: 'Ba2+ + SO42- → BaSO4'
        },
        {
          reagent: 'BaCl2 + HCl',
          result: 'Precipitate insoluble in HCl',
          observation: 'Precipitate remains in acidic conditions',
          reasoning: 'BaSO4 is highly insoluble'
        }
      ]
    },
    'CO32-': {
      name: 'Carbonate Ion',
      tests: [
        {
          reagent: 'HCl',
          result: 'Effervescence (CO2 gas)',
          observation: 'Bubbles of gas evolve',
          reasoning: 'CO32- + 2H+ → H2O + CO2↑'
        },
        {
          reagent: 'Limewater',
          result: 'Limewater turns milky',
          observation: 'White precipitate in limewater',
          reasoning: 'CO2 + Ca(OH)2 → CaCO3 + H2O'
        }
      ]
    }
  },
  reagents: {
    'HCl': { name: 'Hydrochloric Acid', color: 'clear', hazard: 'corrosive' },
    'NaOH': { name: 'Sodium Hydroxide', color: 'clear', hazard: 'corrosive' },
    'NH4OH': { name: 'Ammonium Hydroxide', color: 'clear', hazard: 'irritant' },
    'AgNO3': { name: 'Silver Nitrate', color: 'clear', hazard: 'oxidizer' },
    'BaCl2': { name: 'Barium Chloride', color: 'clear', hazard: 'toxic' },
    'KSCN': { name: 'Potassium Thiocyanate', color: 'clear', hazard: 'toxic' },
    'H2SO4': { name: 'Sulfuric Acid', color: 'clear', hazard: 'corrosive' },
    'HNO3': { name: 'Nitric Acid', color: 'clear', hazard: 'corrosive' },
    'Water': { name: 'Distilled Water', color: 'clear', hazard: 'none' }
  }
};

// Expert System Inference Engine
class InferenceEngine {
  constructor(knowledgeBase) {
    this.kb = knowledgeBase;
    this.observations = [];
  }

  addObservation(obs) {
    this.observations.push(obs);
  }

  analyzeReaction(sample, reagent) {
    const ions = [...Object.keys(this.kb.cations), ...Object.keys(this.kb.anions)];
    
    for (const ion of ions) {
      const ionData = this.kb.cations[ion] || this.kb.anions[ion];
      if (!ionData) continue;

      for (const test of ionData.tests) {
        if (test.reagent === reagent) {
          return {
            ion,
            ionName: ionData.name,
            expectedResult: test.result,
            observation: test.observation,
            reasoning: test.reasoning,
            confidence: 'high'
          };
        }
      }
    }

    return {
      expectedResult: 'No reaction expected',
      observation: 'No visible change',
      reasoning: 'This reagent does not react with common ions in this sample',
      confidence: 'low'
    };
  }

  identifyIon(observations) {
    const candidates = new Map();

    observations.forEach(obs => {
      const result = this.analyzeReaction(obs.sample, obs.reagent);
      if (result.ion) {
        candidates.set(result.ion, (candidates.get(result.ion) || 0) + 1);
      }
    });

    if (candidates.size === 0) return null;

    const mostLikely = [...candidates.entries()].sort((a, b) => b[1] - a[1])[0];
    const ionData = this.kb.cations[mostLikely[0]] || this.kb.anions[mostLikely[0]];

    return {
      ion: mostLikely[0],
      name: ionData.name,
      confidence: mostLikely[1] / observations.length,
      supporting_tests: observations.length
    };
  }
}

const App = () => {
  const [currentView, setCurrentView] = useState('home');
  const [selectedApparatus, setSelectedApparatus] = useState(null);
  const [selectedReagent, setSelectedReagent] = useState(null);
  const [selectedSample, setSelectedSample] = useState(null);
  const [labState, setLabState] = useState({
    beaker: { liquid: null, color: 'clear', amount: 0 },
    testTube: { liquid: null, color: 'clear', amount: 0 },
    bunsenBurner: { active: false, heating: null }
  });
  const [reactionResult, setReactionResult] = useState(null);
  const [expertAnalysis, setExpertAnalysis] = useState(null);
  const [testHistory, setTestHistory] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showLibrary, setShowLibrary] = useState(false);

  const inferenceEngine = new InferenceEngine(KNOWLEDGE_BASE);

  const performTest = () => {
    if (!selectedSample || !selectedReagent) {
      alert('Please select both a sample and a reagent');
      return;
    }

    const result = inferenceEngine.analyzeReaction(selectedSample, selectedReagent);
    setReactionResult(result);
    setExpertAnalysis(result);

    const observation = {
      sample: selectedSample,
      reagent: selectedReagent,
      result: result.expectedResult,
      timestamp: new Date().toLocaleTimeString()
    };

    setTestHistory([...testHistory, observation]);
    inferenceEngine.addObservation(observation);

    // Simulate visual reaction
    if (result.expectedResult.includes('precipitate')) {
      setLabState(prev => ({
        ...prev,
        beaker: { ...prev.beaker, color: 'with-precipitate' }
      }));
    }
  };

  const flameTest = (ion) => {
    const ionData = KNOWLEDGE_BASE.cations[ion];
    if (!ionData) return;

    setLabState(prev => ({
      ...prev,
      bunsenBurner: { active: true, heating: ion }
    }));

    const flameColor = ionData.flameTest;
    setReactionResult({
      expectedResult: flameColor,
      observation: `Flame changes to ${flameColor.toLowerCase()}`,
      reasoning: `${ionData.name} produces characteristic ${flameColor.toLowerCase()} in flame test`,
      confidence: 'high'
    });

    setTimeout(() => {
      setLabState(prev => ({
        ...prev,
        bunsenBurner: { active: false, heating: null }
      }));
    }, 3000);
  };

  const resetLab = () => {
    setLabState({
      beaker: { liquid: null, color: 'clear', amount: 0 },
      testTube: { liquid: null, color: 'clear', amount: 0 },
      bunsenBurner: { active: false, heating: null }
    });
    setReactionResult(null);
    setExpertAnalysis(null);
    setSelectedReagent(null);
    setSelectedSample(null);
  };

  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8 w-screen">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Beaker className="w-16 h-16 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Qualitative Chemical Analysis Expert System
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            An intelligent virtual laboratory for learning qualitative chemical analysis through interactive simulations and expert guidance
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12 justify-center">
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <FlaskConical className="w-8 h-8 text-blue-600 mr-3" />
              <h3 className="text-xl font-semibold">Virtual Lab</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Perform qualitative analysis experiments in a safe, simulated environment with realistic chemical reactions
            </p>
            <button
              onClick={() => setCurrentView('lab')}
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Enter Lab
            </button>
          </div>

          {/* <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <Brain className="w-8 h-8 text-purple-600 mr-3" />
              <h3 className="text-xl font-semibold">Expert System</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Get real-time expert guidance and explanations powered by rule-based reasoning and chemical knowledge
            </p>
            <button
              onClick={() => setCurrentView('expert')}
              className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Consult Expert
            </button>
          </div> */}

          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <BookOpen className="w-8 h-8 text-green-600 mr-3" />
              <h3 className="text-xl font-semibold">Test Library</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Explore comprehensive library of qualitative analysis tests and procedures for self-paced learning
            </p>
            <button
              onClick={() => setShowLibrary(true)}
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Browse Library
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-4">About This System</h2>
          <div className="space-y-4 text-gray-700">
            <p>
              This expert system combines virtual laboratory simulations with artificial intelligence to provide an interactive learning experience for qualitative chemical analysis.
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Safe experimentation without hazardous reagents</li>
              <li>Real-time expert feedback and reasoning explanations</li>
              <li>Comprehensive test library for self-paced learning</li>
              <li>Identification of cations and anions through systematic testing</li>
              <li>Visual representations of chemical reactions</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  const VirtualLab = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 w-screen">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold flex items-center text-black">
              <FlaskConical className="mr-2 text-indigo-600" />
              Virtual Chemistry Laboratory
            </h2>
            <button
              onClick={() => setCurrentView('home')}
              className="px-4 py-2 bg-slate-300 rounded-lg hover:bg-slate-200 transition-colors text-gray-600"
            >
              Exit Lab
            </button>
          </div>
          <p className="text-gray-600">
            Select a sample and reagent to perform qualitative analysis tests
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Sample Selection */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <Droplet className="mr-2 text-blue-600" />
              Sample Selection
            </h3>
            <div className="space-y-2">
              {Object.keys(KNOWLEDGE_BASE.cations).map(ion => (
                <button
                  key={ion}
                  onClick={() => setSelectedSample(ion)}
                  className={`w-full p-3 rounded-lg text-left transition-colors ${
                    selectedSample === ion
                      ? 'bg-purple-600 text-white'
                      : 'bg-white hover:bg-gray-200'
                  } ${
                    selectedSample !== ion
                      ? 'text-black'
                      : 'hover:bg-purple-600'
                  }`}
                >
                  <div className="font-semibold">{ion}</div>
                  <div className="text-sm opacity-75">
                    {KNOWLEDGE_BASE.cations[ion].name}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Lab Workspace */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Lab Workspace</h3>
            
            <div className="space-y-6">
              {/* Beaker */}
              <div className="flex flex-col items-center">
                <div className="relative w-32 h-40 border-4 border-blue-300 rounded-b-lg bg-gradient-to-b from-transparent to-blue-50">
                  {labState.beaker.amount > 0 && (
                    <div
                      className={`absolute bottom-0 w-full rounded-b-lg transition-all ${
                        labState.beaker.color === 'with-precipitate'
                          ? 'bg-gray-300'
                          : 'bg-blue-100'
                      }`}
                      style={{ height: `${labState.beaker.amount}%` }}
                    />
                  )}
                </div>
                <p className="mt-2 text-sm text-gray-600">Beaker</p>
              </div>

              {/* Bunsen Burner */}
              <div className="flex flex-col items-center">
                <div className="relative">
                  <Flame
                    className={`w-16 h-16 ${
                      labState.bunsenBurner.active
                        ? 'text-orange-500 animate-pulse'
                        : 'text-gray-300'
                    }`}
                  />
                </div>
                <button
                  onClick={() => selectedSample && flameTest(selectedSample)}
                  disabled={!selectedSample}
                  className="mt-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  Flame Test
                </button>
              </div>

              {/* Test Controls */}
              <div className="space-y-2">
                <button
                  onClick={performTest}
                  disabled={!selectedSample || !selectedReagent}
                  className="w-full px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-semibold"
                >
                  Perform Test
                </button>
                <button
                  onClick={resetLab}
                  className="w-full px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                >
                  Reset Lab
                </button>
              </div>
            </div>
          </div>

          {/* Reagent Selection */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <FlaskConical className="mr-2 text-green-600" />
              Reagent Selection
            </h3>
            <div className="space-y-2">
              {Object.keys(KNOWLEDGE_BASE.reagents).map(reagent => (
                <button
                  key={reagent}
                  onClick={() => setSelectedReagent(reagent)}
                  className={`w-full p-3 rounded-lg text-left transition-colors ${
                    selectedReagent === reagent
                      ? 'bg-green-600 text-white'
                      : 'bg-white hover:bg-gray-200'
                  } ${
                    selectedReagent !== reagent
                      ? 'text-black'
                      : 'hover:bg-green-600'
                  }`}
                >
                  <div className="font-semibold">{reagent}</div>
                  <div className="text-sm opacity-75">
                    {KNOWLEDGE_BASE.reagents[reagent].name}
                  </div>
                  <div className="text-xs mt-1 opacity-60">
                    ⚠️ {KNOWLEDGE_BASE.reagents[reagent].hazard}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Panel */}
        {reactionResult && (
          <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <AlertCircle className="mr-2 text-yellow-600" />
              Observation & Expert Analysis
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-indigo-600 mb-2">Observation</h4>
                <p className="text-gray-700 mb-4">{reactionResult.observation}</p>
                
                <h4 className="font-semibold text-indigo-600 mb-2">Expected Result</h4>
                <p className="text-gray-700">{reactionResult.expectedResult}</p>
              </div>
              <div>
                <h4 className="font-semibold text-purple-600 mb-2">Expert Reasoning</h4>
                <p className="text-gray-700 mb-4">{reactionResult.reasoning}</p>
                
                {reactionResult.ionName && (
                  <div className="mt-4 p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center text-green-700">
                      <CheckCircle className="mr-2" />
                      <span className="font-semibold">Identified: {reactionResult.ionName}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Test History */}
        {testHistory.length > 0 && (
          <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4 text-black">Test History</h3>
            <div className="space-y-2">
              {testHistory.map((test, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-500">{test.timestamp}</span>
                    <span className="font-medium text-gray-500">{test.sample}</span>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                    <span className="font-medium text-gray-500">{test.reagent}</span>
                  </div>
                  <span className="text-sm text-gray-600">{test.result}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const TestLibrary = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center text-black">
              <BookOpen className="mr-2 text-green-600" />
              Qualitative Analysis Test Library
            </h2>
            <button
              onClick={() => setShowLibrary(false)}
              className="p-2 hover:bg-gray-100 rounded-lg text-red-600"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-8">
          <div>
            <h3 className="text-xl font-semibold mb-4 text-indigo-600">Cation Tests</h3>
            <div className="space-y-4">
              {Object.entries(KNOWLEDGE_BASE.cations).map(([ion, data]) => (
                <div key={ion} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <h4 className="font-semibold text-lg mb-2 text-gray-500">{ion} - {data.name}</h4>
                  <div className="space-y-3">
                    {data.tests.map((test, idx) => (
                      <div key={idx} className="bg-gray-50 p-3 rounded">
                        <div className="font-medium text-indigo-600">Reagent: {test.reagent}</div>
                        <div className="text-sm text-gray-700 mt-1">
                          <strong>Result:</strong> {test.result}
                        </div>
                        <div className="text-sm text-gray-600 mt-1">
                          <strong>Observation:</strong> {test.observation}
                        </div>
                        <div className="text-sm text-gray-600 mt-1">
                          <strong>Reasoning:</strong> {test.reasoning}
                        </div>
                      </div>
                    ))}
                    {data.flameTest && (
                      <div className="bg-orange-50 p-3 rounded">
                        <div className="font-medium text-orange-600">Flame Test</div>
                        <div className="text-sm text-gray-700 mt-1">{data.flameTest}</div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4 text-purple-600">Anion Tests</h3>
            <div className="space-y-4">
              {Object.entries(KNOWLEDGE_BASE.anions).map(([ion, data]) => (
                <div key={ion} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <h4 className="font-semibold text-lg mb-2 text-gray-500">{ion} - {data.name}</h4>
                  <div className="space-y-3">
                    {data.tests.map((test, idx) => (
                      <div key={idx} className="bg-gray-50 p-3 rounded">
                        <div className="font-medium text-purple-600">Reagent: {test.reagent}</div>
                        <div className="text-sm text-gray-700 mt-1">
                          <strong>Result:</strong> {test.result}
                        </div>
                        <div className="text-sm text-gray-600 mt-1">
                          <strong>Observation:</strong> {test.observation}
                        </div>
                        <div className="text-sm text-gray-600 mt-1">
                          <strong>Reasoning:</strong> {test.reasoning}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      {currentView === 'home' && <HomePage />}
      {currentView === 'lab' && <VirtualLab />}
      {showLibrary && <TestLibrary />}
    </div>
  );
};

export default App;