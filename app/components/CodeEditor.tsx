'use client';

import { useCallback, useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play, RotateCcw, Copy, Check, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import clsx from 'clsx';
import { TestCase } from '../types';

interface TestResult {
  passed: boolean;
  description: string;
  expected: string;
  actual: string;
  error?: string;
}

interface CodeEditorProps {
  code: string;
  onChange: (code: string) => void;
  language?: 'javascript' | 'typescript';
  readOnly?: boolean;
  height?: string;
  testCases?: TestCase[];
  onTestComplete?: (allPassed: boolean, results: TestResult[]) => void;
}

export default function CodeEditor({
  code,
  onChange,
  language = 'javascript',
  readOnly = false,
  height = '400px',
  testCases = [],
  onTestComplete,
}: CodeEditorProps) {
  const [output, setOutput] = useState<string>('');
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [showTests, setShowTests] = useState(false);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [code]);

  // Helper to safely stringify values for comparison
  const stringify = (val: unknown): string => {
    if (val === undefined) return 'undefined';
    if (val === null) return 'null';
    if (typeof val === 'function') return val.toString();
    try {
      return JSON.stringify(val);
    } catch {
      return String(val);
    }
  };

  // Run test cases against user's code
  const runTests = useCallback(() => {
    if (testCases.length === 0) return [];

    const results: TestResult[] = [];

    for (const testCase of testCases) {
      try {
        // Create the user's function from their code
        // eslint-disable-next-line no-new-func
        const createFn = new Function(`
          ${code}
          return ${testCase.input};
        `);
        
        const actual = createFn();
        const actualStr = stringify(actual);
        const expectedStr = testCase.expectedOutput;
        
        // Compare results - try to parse expected if it looks like JSON
        let passed = false;
        try {
          const expectedParsed = JSON.parse(expectedStr);
          const actualParsed = typeof actual === 'string' ? JSON.parse(actual) : actual;
          passed = stringify(actualParsed) === stringify(expectedParsed);
        } catch {
          // Fall back to string comparison
          passed = actualStr === expectedStr || actualStr === `"${expectedStr}"` || actual === expectedStr;
        }

        results.push({
          passed,
          description: testCase.description || testCase.input,
          expected: expectedStr,
          actual: actualStr,
        });
      } catch (err) {
        results.push({
          passed: false,
          description: testCase.description || testCase.input,
          expected: testCase.expectedOutput,
          actual: 'Error',
          error: err instanceof Error ? err.message : 'Unknown error',
        });
      }
    }

    return results;
  }, [code, testCases]);

  const runCode = useCallback(() => {
    setIsRunning(true);
    setOutput('');
    setError(null);
    setTestResults([]);
    setShowTests(false);

    // Capture console.log output
    const logs: string[] = [];
    const originalLog = console.log;
    console.log = (...args) => {
      logs.push(args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
      ).join(' '));
    };

    try {
      // Create a sandboxed function
      // eslint-disable-next-line no-new-func
      const fn = new Function(code);
      const result = fn();
      
      if (result !== undefined) {
        logs.push(`→ ${typeof result === 'object' ? JSON.stringify(result, null, 2) : result}`);
      }
      
      setOutput(logs.join('\n'));

      // Run test cases if available
      if (testCases.length > 0) {
        const results = runTests();
        setTestResults(results);
        setShowTests(true);
        
        const allPassed = results.every(r => r.passed);
        if (onTestComplete) {
          onTestComplete(allPassed, results);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      console.log = originalLog;
      setIsRunning(false);
    }
  }, [code, testCases, runTests, onTestComplete]);

  const resetCode = useCallback(() => {
    setOutput('');
    setError(null);
    setTestResults([]);
    setShowTests(false);
  }, []);

  const passedCount = testResults.filter(r => r.passed).length;
  const totalTests = testResults.length;

  return (
    <div className="flex flex-col h-full">
      {/* Editor toolbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-[var(--bg-tertiary)] border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2">
          <span className="text-xs text-[var(--text-tertiary)] uppercase tracking-wider">
            {language}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-md text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-all"
            title="Copy code"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
          </button>
          <button
            onClick={resetCode}
            className="p-1.5 rounded-md text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-all"
            title="Reset output"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={runCode}
            disabled={isRunning}
            className={clsx(
              'btn btn-primary py-1.5 px-3',
              isRunning && 'opacity-50 cursor-not-allowed'
            )}
          >
            {isRunning ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Play className="w-4 h-4" />
            )}
            {testCases.length > 0 ? 'Run Tests' : 'Run'}
          </button>
        </div>
      </div>

      {/* Monaco Editor */}
      <div className="flex-1 min-h-0">
        <Editor
          height={height}
          language={language}
          value={code}
          onChange={(value) => onChange(value || '')}
          theme="vs-dark"
          options={{
            readOnly,
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: 'var(--font-mono)',
            lineNumbers: 'on',
            roundedSelection: true,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            padding: { top: 16, bottom: 16 },
            tabSize: 2,
            wordWrap: 'on',
            folding: true,
            lineDecorationsWidth: 8,
          }}
        />
      </div>

      {/* Output panel */}
      {(output || error || showTests) && (
        <div className="border-t border-[var(--border-subtle)]">
          {/* Test Results */}
          {showTests && testResults.length > 0 && (
            <div className="bg-[var(--bg-secondary)]">
              <div className="px-4 py-2 bg-[var(--bg-tertiary)] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[var(--text-tertiary)] uppercase tracking-wider">
                    Test Results
                  </span>
                  <span className={clsx(
                    'px-2 py-0.5 rounded-full text-xs font-medium',
                    passedCount === totalTests 
                      ? 'bg-emerald-500/15 text-emerald-500' 
                      : 'bg-amber-500/15 text-amber-500'
                  )}>
                    {passedCount}/{totalTests} Passed
                  </span>
                </div>
                {passedCount === totalTests && (
                  <div className="flex items-center gap-1 text-emerald-500 text-xs">
                    <CheckCircle2 className="w-4 h-4" />
                    All tests passed!
                  </div>
                )}
              </div>
              <div className="p-2 space-y-1.5 max-h-48 overflow-auto">
                {testResults.map((result, idx) => (
                  <div 
                    key={idx}
                    className={clsx(
                      'p-2.5 rounded-lg text-sm',
                      result.passed 
                        ? 'bg-emerald-500/5 border border-emerald-500/20' 
                        : 'bg-red-500/5 border border-red-500/20'
                    )}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {result.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                      )}
                      <span className={clsx(
                        'font-medium',
                        result.passed ? 'text-emerald-400' : 'text-red-400'
                      )}>
                        Test {idx + 1}: {result.passed ? 'Passed' : 'Failed'}
                      </span>
                    </div>
                    <div className="ml-6 text-xs space-y-0.5 text-[var(--text-secondary)]">
                      <div className="font-mono opacity-80">{result.description}</div>
                      {!result.passed && (
                        <>
                          <div className="text-[var(--text-tertiary)]">
                            Expected: <span className="text-emerald-400">{result.expected}</span>
                          </div>
                          <div className="text-[var(--text-tertiary)]">
                            Got: <span className="text-red-400">{result.actual}</span>
                          </div>
                          {result.error && (
                            <div className="text-red-400">Error: {result.error}</div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Console Output */}
          {(output || error) && (
            <>
              <div className="px-4 py-2 bg-[var(--bg-tertiary)] flex items-center justify-between">
                <span className="text-xs text-[var(--text-tertiary)] uppercase tracking-wider">
                  Console Output
                </span>
                <button
                  onClick={resetCode}
                  className="text-xs text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                >
                  Clear
                </button>
              </div>
              <pre className={clsx(
                'p-4 text-sm font-mono overflow-auto max-h-32',
                error ? 'text-red-400 bg-red-500/5' : 'text-emerald-400 bg-[var(--bg-secondary)]'
              )}>
                {error || output || 'No output'}
              </pre>
            </>
          )}
        </div>
      )}
    </div>
  );
}

// Re-export TestResult type for use in parent components
export type { TestResult };

