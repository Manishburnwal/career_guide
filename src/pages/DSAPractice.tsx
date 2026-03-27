import { useState, useCallback, useRef, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProblemById, getPlaceholderProblem, DSA_PROBLEM_DETAILS } from '@/lib/dsaProblems';
import { DSA_QUESTIONS } from '@/lib/dsaQuestions';
import { AppLayout } from '@/components/layout';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  executeCode,
  wrapWithHarness,
  normalizeOutput,
  type TestCase,
} from "@/lib/codeExecutor";
import {
  Play,
  Send,
  Code2,
  Terminal,
  Cpu,
  CheckCircle2,
  RotateCcw,
  Sun,
  Moon,
  Copy,
  Check,
  Loader2,
  XCircle,
  AlertTriangle,
} from 'lucide-react';
import { toast } from "sonner";

/* ─── Default problem ID ─── */
const DEFAULT_PROBLEM_ID = "arr-1";

/* ─── Result types ─── */
interface CaseResult {
  id: number;
  passed: boolean;
  actual: string;
  expected: string;
  error: string | null;
  time: number; // ms
}

/* ─── Theme palettes ─── */
const themes = {
  dark: {
    bg: "bg-zinc-950", text: "text-zinc-100", border: "border-zinc-800",
    navBg: "bg-zinc-900/50", panelBg: "bg-zinc-900/30",
    editorBg: "bg-[#1e1e1e]", gutterBg: "bg-zinc-900/50", gutterText: "text-zinc-600",
    editorText: "text-zinc-300", terminalBg: "bg-zinc-900", terminalTabBg: "bg-zinc-900/80",
    tabActive: "data-[state=active]:bg-zinc-800 data-[state=active]:text-zinc-100",
    tabInactive: "text-zinc-500",
    caseActive: "border-zinc-700 text-zinc-300 bg-zinc-800/50 hover:bg-zinc-800",
    caseInactive: "text-zinc-500 hover:text-zinc-300",
    inputBg: "bg-zinc-950 border-zinc-800", inputLabel: "text-zinc-500", inputText: "text-zinc-300",
    selectBg: "bg-zinc-900 border-zinc-700", selectContentBg: "bg-zinc-900 border-zinc-800",
    iconBtn: "text-zinc-400 hover:text-white hover:bg-zinc-800",
    descTabActive: "data-[state=active]:text-zinc-100", descTabInactive: "text-zinc-400",
    tagBg: "bg-zinc-800 text-zinc-400 border-zinc-700", descText: "text-zinc-300",
    constraintText: "text-zinc-400", titleText: "text-zinc-100", resultText: "text-zinc-300",
    placeholderText: "text-zinc-500", handleBg: "bg-zinc-800",
  },
  light: {
    bg: "bg-white", text: "text-zinc-900", border: "border-zinc-200",
    navBg: "bg-zinc-50/80", panelBg: "bg-zinc-50/50",
    editorBg: "bg-white", gutterBg: "bg-zinc-100/80", gutterText: "text-zinc-400",
    editorText: "text-zinc-800", terminalBg: "bg-zinc-50", terminalTabBg: "bg-zinc-50/80",
    tabActive: "data-[state=active]:bg-zinc-200 data-[state=active]:text-zinc-900",
    tabInactive: "text-zinc-500",
    caseActive: "border-zinc-300 text-zinc-700 bg-zinc-200/60 hover:bg-zinc-200",
    caseInactive: "text-zinc-500 hover:text-zinc-700",
    inputBg: "bg-zinc-100 border-zinc-200", inputLabel: "text-zinc-500", inputText: "text-zinc-800",
    selectBg: "bg-white border-zinc-300", selectContentBg: "bg-white border-zinc-200",
    iconBtn: "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200",
    descTabActive: "data-[state=active]:text-zinc-900", descTabInactive: "text-zinc-500",
    tagBg: "bg-zinc-200 text-zinc-600 border-zinc-300", descText: "text-zinc-700",
    constraintText: "text-zinc-500", titleText: "text-zinc-900", resultText: "text-zinc-800",
    placeholderText: "text-zinc-400", handleBg: "bg-zinc-200",
  },
};

/* ════════════════════════════════════════════════════════════════════
   Main Component
   ════════════════════════════════════════════════════════════════════ */
export default function DSAPractice() {
  const { problemId } = useParams<{ problemId: string }>();

  /* ── Look up the problem from the data or generate a placeholder ── */
  const currentProblem = useMemo(() => {
    const id = problemId ?? DEFAULT_PROBLEM_ID;
    const found = getProblemById(id);
    if (found) return found;
    // fall back to question list metadata for a placeholder
    const q = DSA_QUESTIONS.find((qn) => qn.id === id);
    if (q) return getPlaceholderProblem(q.id, q.name, q.difficulty, q.tags, q.description);
    return getProblemById(DEFAULT_PROBLEM_ID)!;
  }, [problemId]);

  const CODE_TEMPLATES = currentProblem.codeTemplates;
  const TEST_CASES: TestCase[] = currentProblem.testCases;

  const [language, setLanguage] = useState("cpp");
  const [editorTheme, setEditorTheme] = useState<"dark" | "light">("dark");
  const [code, setCode] = useState(CODE_TEMPLATES.cpp);
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeCase, setActiveCase] = useState(1);
  const [bottomTab, setBottomTab] = useState("testcase");
  const [copied, setCopied] = useState(false);
  const [outputLines, setOutputLines] = useState<string[]>([]);
  const [caseResults, setCaseResults] = useState<CaseResult[]>([]);
  const isMobile = useIsMobile();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const t = themes[editorTheme];

  const problem = {
    title: currentProblem.title,
    difficulty: currentProblem.difficulty,
    tags: currentProblem.tags,
    description: currentProblem.description,
    constraints: currentProblem.constraints,
  };

  /* ── Language change → swap template ── */
  const handleLanguageChange = useCallback((lang: string) => {
    setLanguage(lang);
    setCode(CODE_TEMPLATES[lang] ?? "");
  }, []);

  /* ── Copy code ── */
  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success("Code copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  }, [code]);

  /* ── Reset code ── */
  const handleReset = useCallback(() => {
    setCode(CODE_TEMPLATES[language] ?? "");
    setOutputLines([]);
    setCaseResults([]);
    toast.info("Code reset to template");
  }, [language]);

  /* ═══════════════  RUN – single test case  ═══════════════ */
  const handleRun = useCallback(async () => {
    if (isRunning || isSubmitting) return;
    setIsRunning(true);
    setBottomTab("result");
    setOutputLines(["⏳ Compiling & running..."]);
    setCaseResults([]);

    const tc = TEST_CASES.find((c) => c.id === activeCase) ?? TEST_CASES[0];

    try {
      const wrapped = wrapWithHarness(language, code, tc);
      const start = performance.now();
      const result = await executeCode(language, wrapped);
      const elapsed = Math.round(performance.now() - start);

      if (result.compilationError) {
        setOutputLines([
          "❌ Compilation Error\n",
          result.compilationError,
        ]);
        setCaseResults([{
          id: tc.id, passed: false, actual: "", expected: tc.expected,
          error: result.compilationError, time: elapsed,
        }]);
        toast.error("Compilation Error");
        return;
      }

      if (result.timedOut) {
        setOutputLines(["⏰ Time Limit Exceeded"]);
        setCaseResults([{
          id: tc.id, passed: false, actual: "", expected: tc.expected,
          error: "Time Limit Exceeded", time: elapsed,
        }]);
        toast.error("Time Limit Exceeded");
        return;
      }

      const actual = result.stdout.trim();
      const passed = normalizeOutput(actual) === normalizeOutput(tc.expected);

      const lines: string[] = [];
      lines.push(`━━━ Test Case ${tc.id} ━━━`);
      lines.push(`Input:    nums = ${tc.inputs.nums}, target = ${tc.inputs.target}`);
      lines.push(`Output:   ${actual}`);
      lines.push(`Expected: ${tc.expected}`);
      if (result.stderr) lines.push(`\nStderr:\n${result.stderr}`);
      lines.push("");
      lines.push(passed ? `✅ Test Case ${tc.id} Passed!` : `❌ Test Case ${tc.id} Failed`);
      lines.push(`\n⏱  ${elapsed} ms`);

      setOutputLines(lines);
      setCaseResults([{ id: tc.id, passed, actual, expected: tc.expected, error: null, time: elapsed }]);!passed ? toast.error(`Test Case ${tc.id} failed`) : toast.success(`Test Case ${tc.id} passed`);
    } catch (err: any) {
      setOutputLines(["❌ Execution Error\n", err.message || String(err)]);
      toast.error("Execution failed");
    } finally {
      setIsRunning(false);
    }
  }, [activeCase, code, language, isRunning, isSubmitting]);

  /* ═══════════════  SUBMIT – all test cases  ═══════════════ */
  const handleSubmit = useCallback(async () => {
    if (isRunning || isSubmitting) return;
    setIsSubmitting(true);
    setBottomTab("result");
    setOutputLines(["⏳ Compiling & running all test cases..."]);
    setCaseResults([]);

    const results: CaseResult[] = [];
    const lines: string[] = [];
    let allPassed = true;

    try {
      for (const tc of TEST_CASES) {
        const wrapped = wrapWithHarness(language, code, tc);
        const start = performance.now();

        try {
          const result = await executeCode(language, wrapped);
          const elapsed = Math.round(performance.now() - start);

          if (result.compilationError) {
            lines.push(`━━━ Test Case ${tc.id} ━━━`);
            lines.push(`❌ Compilation Error`);
            lines.push(result.compilationError);
            lines.push("");
            results.push({ id: tc.id, passed: false, actual: "", expected: tc.expected, error: result.compilationError, time: elapsed });
            allPassed = false;
            // Stop on compilation error since all cases will fail the same way
            break;
          }

          if (result.timedOut) {
            lines.push(`━━━ Test Case ${tc.id} ━━━`);
            lines.push(`⏰ Time Limit Exceeded`);
            lines.push("");
            results.push({ id: tc.id, passed: false, actual: "", expected: tc.expected, error: "TLE", time: elapsed });
            allPassed = false;
            continue;
          }

          const actual = result.stdout.trim();
          const passed = normalizeOutput(actual) === normalizeOutput(tc.expected);

          lines.push(`━━━ Test Case ${tc.id} ━━━`);
          lines.push(`Input:    nums = ${tc.inputs.nums}, target = ${tc.inputs.target}`);
          lines.push(`Output:   ${actual}`);
          lines.push(`Expected: ${tc.expected}`);
          if (result.stderr) lines.push(`Stderr: ${result.stderr.trim()}`);
          lines.push(passed ? `✅ Passed` : `❌ Failed`);
          lines.push("");

          if (!passed) allPassed = false;
          results.push({ id: tc.id, passed, actual, expected: tc.expected, error: null, time: elapsed });
        } catch (err: any) {
          lines.push(`━━━ Test Case ${tc.id} ━━━`);
          lines.push(`❌ Error: ${err.message}`);
          lines.push("");
          results.push({ id: tc.id, passed: false, actual: "", expected: tc.expected, error: err.message, time: 0 });
          allPassed = false;
        }

        // Update output progressively
        setOutputLines([...lines]);
        setCaseResults([...results]);
      }

      const passedCount = results.filter((r) => r.passed).length;
      lines.push("═══════════════════════════════════════");
      if (allPassed) {
        lines.push(`\n🎉 Accepted — ${passedCount}/${TEST_CASES.length} test cases passed!`);
        toast.success("Accepted! All test cases passed 🎉");
      } else {
        lines.push(`\n❌ Wrong Answer — ${passedCount}/${TEST_CASES.length} test cases passed`);
        toast.error(`${passedCount}/${TEST_CASES.length} test cases passed`);
      }
      setOutputLines([...lines]);
    } catch (err: any) {
      setOutputLines(["❌ Execution Error\n", err.message || String(err)]);
      toast.error("Execution failed");
    } finally {
      setIsSubmitting(false);
    }
  }, [code, language, isRunning, isSubmitting]);

  /* ── Line count for gutter ── */
  const lineCount = code.split("\n").length;

  return (
    <AppLayout>
      <div className={`h-[calc(100vh-4rem)] w-full flex flex-col ${t.bg} ${t.text} overflow-hidden rounded-lg border ${t.border} shadow-2xl transition-colors duration-300`}>

        {/* ─── Top Navigation Bar ─── */}
        <div className={`h-14 border-b ${t.border} ${t.navBg} flex items-center justify-between px-4 backdrop-blur-sm`}>
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-primary/10 rounded-md">
              <Code2 className="h-5 w-5 text-primary" />
            </div>
            <h1 className="font-bold text-lg tracking-tight">
              DSA <span className="text-primary">Playground</span>
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Select value={language} onValueChange={handleLanguageChange}>
              <SelectTrigger className={`w-[140px] ${t.selectBg} h-8 text-xs`}>
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent className={t.selectContentBg}>
                <SelectItem value="cpp">C++ (GCC 10)</SelectItem>
                <SelectItem value="java">Java 15</SelectItem>
                <SelectItem value="python">Python 3</SelectItem>
                <SelectItem value="javascript">JavaScript</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="ghost" size="icon" className={`h-8 w-8 ${t.iconBtn}`}
              onClick={() => setEditorTheme((p) => p === "dark" ? "light" : "dark")}
              title={`Switch to ${editorTheme === "dark" ? "light" : "dark"} mode`}
            >
              {editorTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>

            <Button variant="ghost" size="icon" className={`h-8 w-8 ${t.iconBtn}`} onClick={handleCopy} title="Copy code">
              {copied ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
            </Button>

            <Button variant="ghost" size="icon" className={`h-8 w-8 ${t.iconBtn}`} onClick={handleReset} title="Reset code">
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* ─── Main Content ─── */}
        <ResizablePanelGroup direction={isMobile ? "vertical" : "horizontal"} className="flex-1">

          {/* LEFT: Problem Description */}
          <ResizablePanel defaultSize={40} minSize={25} className={t.panelBg}>
            <Tabs defaultValue="description" className="h-full flex flex-col">
              <div className={`border-b ${t.border} px-4 ${t.navBg}`}>
                <TabsList className="bg-transparent p-0 h-10 gap-4">
                  {["description", "editorial", "submissions"].map((tab) => (
                    <TabsTrigger key={tab} value={tab}
                      className={`data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-1 h-full font-normal ${t.descTabInactive} ${t.descTabActive}`}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              <ScrollArea className="flex-1">
                <TabsContent value="description" className="m-0 p-6 space-y-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className={`text-2xl font-semibold ${t.titleText}`}>{problem.title}</h2>
                      <Badge variant="outline" className="border-green-500/30 text-green-400 bg-green-500/10">
                        {problem.difficulty}
                      </Badge>
                    </div>
                    <div className="flex gap-2 mb-6">
                      {problem.tags.map((tag) => (
                        <span key={tag} className={`px-2 py-0.5 rounded text-xs border ${t.tagBg}`}>{tag}</span>
                      ))}
                    </div>
                    <div className={`prose prose-sm max-w-none ${t.descText} space-y-4`}>
                      <p className="whitespace-pre-wrap leading-relaxed">{problem.description}</p>
                      <div className="my-6 space-y-2">
                        <h3 className={`font-semibold ${t.titleText}`}>Constraints:</h3>
                        <ul className={`list-disc pl-5 space-y-1 ${t.constraintText}`}>
                          {problem.constraints.map((c, i) => <li key={i} className="font-mono text-xs">{c}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="editorial" className="m-0 p-6">
                  <div className={`flex flex-col items-center justify-center h-48 ${t.placeholderText}`}>
                    <p>Editorial content locked</p>
                    <Button variant="link" className="text-primary">Unlock with Premium</Button>
                  </div>
                </TabsContent>
                <TabsContent value="submissions" className="m-0 p-6">
                  <div className={`flex flex-col items-center justify-center h-48 ${t.placeholderText}`}>
                    <p>No submissions yet</p>
                    <p className="text-xs mt-1">Submit your solution to see results here</p>
                  </div>
                </TabsContent>
              </ScrollArea>
            </Tabs>
          </ResizablePanel>

          <ResizableHandle className={`w-1 ${t.handleBg} hover:bg-primary/50 transition-colors`} />

          {/* RIGHT: Editor + Terminal */}
          <ResizablePanel defaultSize={60}>
            <ResizablePanelGroup direction="vertical">

              {/* Code Editor */}
              <ResizablePanel defaultSize={65} className={`${t.editorBg} transition-colors duration-300`}>
                <div className="h-full flex flex-col">
                  <div className="flex-1 relative font-mono text-sm">
                    <div className={`absolute left-0 top-0 bottom-0 w-12 ${t.gutterBg} border-r ${t.border} flex flex-col items-end pt-4 pr-3 ${t.gutterText} select-none overflow-hidden`}>
                      {Array.from({ length: Math.max(lineCount, 20) }).map((_, i) => (
                        <div key={i} className="h-6 leading-6 text-xs">{i + 1}</div>
                      ))}
                    </div>
                    <textarea
                      ref={textareaRef}
                      className={`absolute inset-0 left-12 w-[calc(100%-3rem)] h-full bg-transparent ${t.editorText} p-4 pt-4 resize-none focus:outline-none leading-6 selection:bg-primary/20 font-mono transition-colors duration-300`}
                      spellCheck={false}
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Tab") {
                          e.preventDefault();
                          const start = e.currentTarget.selectionStart;
                          const end = e.currentTarget.selectionEnd;
                          const newCode = code.substring(0, start) + "    " + code.substring(end);
                          setCode(newCode);
                          requestAnimationFrame(() => {
                            if (textareaRef.current) {
                              textareaRef.current.selectionStart = start + 4;
                              textareaRef.current.selectionEnd = start + 4;
                            }
                          });
                        }
                      }}
                    />
                  </div>
                </div>
              </ResizablePanel>

              <ResizableHandle className={`h-1 ${t.handleBg} hover:bg-primary/50 transition-colors`} />

              {/* Testcases & Console */}
              <ResizablePanel defaultSize={35} className={`${t.terminalBg} border-t ${t.border} transition-colors duration-300`}>
                <Tabs value={bottomTab} onValueChange={setBottomTab} className="h-full flex flex-col">
                  <div className={`flex items-center justify-between px-2 ${t.terminalTabBg} border-b ${t.border}`}>
                    <TabsList className="bg-transparent h-9 gap-2">
                      <TabsTrigger value="testcase" className={`${t.tabActive} ${t.tabInactive} text-xs px-3 py-1.5 h-auto rounded-md`}>
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" /> Testcase
                      </TabsTrigger>
                      <TabsTrigger value="result" className={`${t.tabActive} ${t.tabInactive} text-xs px-3 py-1.5 h-auto rounded-md`}>
                        <Terminal className="w-3.5 h-3.5 mr-1.5" /> Result
                      </TabsTrigger>
                    </TabsList>

                    <div className="flex items-center gap-2 py-2">
                      <Button variant="ghost" size="sm"
                        className={`${t.iconBtn} h-7 text-xs font-normal border ${t.border}`}
                        onClick={handleRun} disabled={isRunning || isSubmitting}
                      >
                        {isRunning ? <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" /> : <Play className="w-3.5 h-3.5 mr-1.5" />}
                        Run
                      </Button>
                      <Button size="sm"
                        className="h-7 text-xs bg-green-600 hover:bg-green-500 text-white hover:shadow-[0_0_12px_rgba(34,197,94,0.5)] transition-all"
                        onClick={handleSubmit} disabled={isRunning || isSubmitting}
                      >
                        {isSubmitting ? <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" /> : <Send className="w-3.5 h-3.5 mr-1.5" />}
                        Submit
                      </Button>
                    </div>
                  </div>

                  {/* Testcase tab */}
                  <TabsContent value="testcase" className="m-0 p-4 flex-1 overflow-auto">
                    <div className="space-y-4">
                      <div className="flex gap-2">
                        {TEST_CASES.map((tc) => (
                          <Button key={tc.id}
                            variant={activeCase === tc.id ? "outline" : "ghost"} size="sm"
                            className={`h-7 text-xs ${activeCase === tc.id ? t.caseActive : t.caseInactive}`}
                            onClick={() => setActiveCase(tc.id)}
                          >
                            {/* Show pass/fail dot if we have results */}
                            {caseResults.find((r) => r.id === tc.id) && (
                              caseResults.find((r) => r.id === tc.id)!.passed
                                ? <CheckCircle2 className="w-3 h-3 mr-1 text-green-400" />
                                : <XCircle className="w-3 h-3 mr-1 text-red-400" />
                            )}
                            Case {tc.id}
                          </Button>
                        ))}
                      </div>
                      {(() => {
                        const tc = TEST_CASES.find((c) => c.id === activeCase) ?? TEST_CASES[0];
                        return (
                          <div className="space-y-3">
                            <div className="space-y-1">
                              <label className={`text-xs font-medium ${t.inputLabel}`}>nums =</label>
                              <div className={`${t.inputBg} border rounded p-2 text-sm ${t.inputText} font-mono`}>{tc.inputs.nums}</div>
                            </div>
                            <div className="space-y-1">
                              <label className={`text-xs font-medium ${t.inputLabel}`}>target =</label>
                              <div className={`${t.inputBg} border rounded p-2 text-sm ${t.inputText} font-mono`}>{tc.inputs.target}</div>
                            </div>
                            <div className="space-y-1">
                              <label className={`text-xs font-medium ${t.inputLabel}`}>Expected =</label>
                              <div className={`${t.inputBg} border rounded p-2 text-sm ${t.inputText} font-mono`}>{tc.expected}</div>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </TabsContent>

                  {/* Result tab */}
                  <TabsContent value="result" className="m-0 p-4 flex-1 overflow-auto">
                    {outputLines.length > 0 ? (
                      <pre className={`font-mono text-sm ${t.resultText} whitespace-pre-wrap leading-relaxed`}>
                        {outputLines.join("\n")}
                      </pre>
                    ) : (
                      <div className={`h-full flex flex-col items-center justify-center ${t.placeholderText} text-sm`}>
                        <Cpu className="w-8 h-8 mb-2 opacity-50" />
                        <p>Run your code to see results</p>
                      </div>
                    )}
                  </TabsContent>
                </Tabs>
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </AppLayout>
  );
}
