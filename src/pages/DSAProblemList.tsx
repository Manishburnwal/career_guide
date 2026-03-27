import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { DSA_QUESTIONS, type DSAQuestion } from "@/lib/dsaQuestions";
import { DSA_PROBLEM_DETAILS } from "@/lib/dsaProblems";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Sidebar } from "@/components/layout/Sidebar";
import { Button } from "@/components/ui/button";
import {
  Menu,
  Search,
  Code2,
  ChevronRight,
  CheckCircle2,
  Filter,
} from "lucide-react";

/* ─── constants ─── */

const TOPIC_LABELS: Record<string, string> = {
  all: "All Topics",
  arrays: "Arrays",
  strings: "Strings",
  "linked-lists": "Linked Lists",
  stacks: "Stacks",
  queues: "Queues",
  trees: "Trees",
  graphs: "Graphs",
  "dynamic-programming": "Dynamic Programming",
  recursion: "Recursion",
  sorting: "Sorting",
  searching: "Searching",
  hashing: "Hashing",
  heap: "Heap",
  greedy: "Greedy",
  backtracking: "Backtracking",
  "bit-manipulation": "Bit Manipulation",
  math: "Math",
  "two-pointers": "Two Pointers",
  "sliding-window": "Sliding Window",
};

const DIFF_COLORS: Record<string, string> = {
  easy: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  medium: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  hard: "bg-rose-500/15 text-rose-400 border-rose-500/30",
};

/* track which IDs have full playground data */
const playgroundIds = new Set(DSA_PROBLEM_DETAILS.map((p) => p.id));

/* ─── component ─── */

export default function DSAProblemList() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [topicFilter, setTopicFilter] = useState("all");
  const [diffFilter, setDiffFilter] = useState("all");

  const filtered = useMemo(() => {
    let list: DSAQuestion[] = DSA_QUESTIONS;

    if (topicFilter !== "all") {
      list = list.filter((q) => q.topic === topicFilter);
    }

    if (diffFilter !== "all") {
      list = list.filter((q) => q.difficulty === diffFilter);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    return list;
  }, [search, topicFilter, diffFilter]);

  /* stats */
  const totalCount = DSA_QUESTIONS.length;
  const easyCount = DSA_QUESTIONS.filter((q) => q.difficulty === "easy").length;
  const mediumCount = DSA_QUESTIONS.filter(
    (q) => q.difficulty === "medium"
  ).length;
  const hardCount = DSA_QUESTIONS.filter((q) => q.difficulty === "hard").length;

  return (
    <div className="flex h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      <main className="flex-1 overflow-y-auto lg:ml-20">
        {/* top bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-background/80 backdrop-blur-md px-4 lg:px-8">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <Code2 className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
              DSA Playground
            </h1>
          </div>
        </header>

        <div className="mx-auto max-w-6xl px-4 py-8 lg:px-8 space-y-8">
          {/* ─── Stats Row ─── */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Total", count: totalCount, color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
              { label: "Easy", count: easyCount, color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
              { label: "Medium", count: mediumCount, color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
              { label: "Hard", count: hardCount, color: "text-rose-400 bg-rose-500/10 border-rose-500/20" },
            ].map((s) => (
              <div
                key={s.label}
                className={cn(
                  "rounded-xl border p-4 text-center backdrop-blur-sm",
                  s.color
                )}
              >
                <p className="text-2xl font-bold">{s.count}</p>
                <p className="text-xs uppercase tracking-wide opacity-80">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          {/* ─── Search & Filters ─── */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search problems..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-card border-border"
              />
            </div>

            <div className="flex gap-3">
              <Select value={topicFilter} onValueChange={setTopicFilter}>
                <SelectTrigger className="w-[180px] bg-card border-border">
                  <Filter className="h-4 w-4 mr-2 text-muted-foreground" />
                  <SelectValue placeholder="Topic" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(TOPIC_LABELS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={diffFilter} onValueChange={setDiffFilter}>
                <SelectTrigger className="w-[140px] bg-card border-border">
                  <SelectValue placeholder="Difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="easy">Easy</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="hard">Hard</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* ─── Problem Table ─── */}
          <div className="rounded-xl border border-border bg-card/60 backdrop-blur-sm overflow-hidden">
            {/* header */}
            <div className="hidden sm:grid grid-cols-[1fr_120px_160px_50px] gap-4 px-6 py-3 text-xs uppercase tracking-wider text-muted-foreground border-b border-border bg-muted/30">
              <span>Problem</span>
              <span>Difficulty</span>
              <span>Topic</span>
              <span></span>
            </div>

            {/* rows */}
            {filtered.length === 0 && (
              <div className="text-center py-16 text-muted-foreground">
                <p className="text-lg font-medium">No problems found</p>
                <p className="text-sm mt-1">Try adjusting your search or filters.</p>
              </div>
            )}

            {filtered.map((q, idx) => {
              const hasPlayground = playgroundIds.has(q.id);
              return (
                <Link
                  key={q.id}
                  to={`/dsa-practice/${q.id}`}
                  className={cn(
                    "group grid grid-cols-1 sm:grid-cols-[1fr_120px_160px_50px] gap-2 sm:gap-4 px-6 py-4 items-center transition-colors hover:bg-muted/40 cursor-pointer",
                    idx !== filtered.length - 1 && "border-b border-border/50"
                  )}
                >
                  {/* name + description */}
                  <div className="flex items-center gap-3 min-w-0">
                    {hasPlayground && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    )}
                    <div className="min-w-0">
                      <p className="font-medium truncate text-foreground group-hover:text-primary transition-colors">
                        {q.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {q.description}
                      </p>
                    </div>
                  </div>

                  {/* difficulty badge */}
                  <div>
                    <Badge
                      variant="outline"
                      className={cn(
                        "capitalize text-xs font-medium",
                        DIFF_COLORS[q.difficulty]
                      )}
                    >
                      {q.difficulty}
                    </Badge>
                  </div>

                  {/* topic */}
                  <div>
                    <span className="text-xs text-muted-foreground capitalize">
                      {q.topic.replace(/-/g, " ")}
                    </span>
                  </div>

                  {/* arrow */}
                  <div className="hidden sm:flex justify-end">
                    <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </Link>
              );
            })}
          </div>

          <p className="text-center text-xs text-muted-foreground">
            Showing {filtered.length} of {totalCount} problems •{" "}
            <span className="text-emerald-400">✓</span> = Full playground
            available
          </p>
        </div>
      </main>
    </div>
  );
}
