import { RESUME_CHUNKS, ResumeChunk } from "../../data/resumeKnowledgeBase";

export interface RetrievedChunk {
  id: string;
  section: string;
  title: string;
  anchor: string;
  score: number;
  confidence: number;
  snippet: string;
}

export interface RagResult {
  answer: string;
  bullets: string[];
  sources: RetrievedChunk[];
  matchedIds: string[];
}

const STOP_WORDS = new Set([
  "a",
  "about",
  "an",
  "and",
  "any",
  "are",
  "as",
  "at",
  "be",
  "been",
  "being",
  "but",
  "by",
  "can",
  "could",
  "did",
  "do",
  "does",
  "done",
  "for",
  "from",
  "get",
  "got",
  "had",
  "has",
  "have",
  "he",
  "her",
  "here",
  "him",
  "his",
  "how",
  "i",
  "if",
  "in",
  "into",
  "is",
  "it",
  "its",
  "know",
  "me",
  "more",
  "my",
  "of",
  "on",
  "or",
  "our",
  "please",
  "show",
  "some",
  "tell",
  "that",
  "the",
  "their",
  "them",
  "there",
  "these",
  "they",
  "this",
  "those",
  "to",
  "us",
  "used",
  "using",
  "was",
  "we",
  "were",
  "what",
  "when",
  "where",
  "which",
  "who",
  "why",
  "will",
  "with",
  "would",
  "you",
  "your",
]);

const SYNONYMS: Record<string, string[]> = {
  job: ["experience", "role", "company", "loginradius", "work"],
  work: ["experience", "role", "job", "project", "loginradius"],
  career: ["experience", "education", "degree", "background"],
  tech: ["skills", "stack", "java", "javascript", "spring", "react"],
  tool: ["skills", "testing", "jenkins", "docker", "aws", "postman"],
  stack: ["skills", "java", "spring", "node", "react", "aws"],
  test: ["testing", "junit", "mockito", "rest assured", "postman", "qa", "regression"],
  qa: ["testing", "junit", "mockito", "postman", "regression"],
  auth: ["oauth", "oidc", "iam", "authentication", "authorization"],
  login: ["oauth", "oidc", "iam", "loginradius", "authentication"],
  security: ["oauth", "oidc", "iam", "authentication", "authorization"],
  study: ["education", "degree", "iiit", "hitam", "cgpa"],
  college: ["education", "iiit", "hitam", "degree"],
  school: ["education", "iiit", "hitam", "degree"],
  university: ["education", "iiit", "hitam"],
  gpa: ["cgpa", "8.8", "7.26", "education"],
  grade: ["cgpa", "8.8", "7.26", "education"],
  score: ["cgpa", "8.8", "7.26"],
  paper: ["publication", "research", "twitter", "gesture", "ijetms", "iccicn"],
  research: ["publication", "speech lab", "iiit", "patent"],
  ai: ["mcp", "nlp", "ml", "hugging face", "pytorch", "tensorflow", "humanizer"],
  ml: ["machine learning", "pytorch", "tensorflow", "scikit", "nlp", "byol"],
  cloud: ["aws", "ec2", "gcp", "docker"],
  devops: ["jenkins", "github actions", "maven", "docker", "git", "ci/cd"],
  cicd: ["jenkins", "github actions", "maven", "testing"],
  hire: ["summary", "contact", "experience", "skills", "email", "loginradius"],
  strength: ["summary", "skills", "experience", "loginradius"],
  fit: ["summary", "skills", "experience"],
  reach: ["contact", "email", "phone", "linkedin"],
  mail: ["email", "contact"],
  call: ["phone", "contact"],
  live: ["location", "hyderabad", "india"],
  stay: ["location", "hyderabad", "india"],
  based: ["location", "hyderabad", "india"],
  cert: ["certification", "google", "microsoft", "nptel", "vcet"],
};

function stemToken(token: string): string {
  if (token.length <= 3) return token;
  if (token.endsWith("ies") && token.length > 4) return `${token.slice(0, -3)}y`;
  if (token.endsWith("ing") && token.length > 5) return token.slice(0, -3);
  if (token.endsWith("tion") && token.length > 6) return token.slice(0, -4);
  if (token.endsWith("ment") && token.length > 6) return token.slice(0, -4);
  if (token.endsWith("ed") && token.length > 4) return token.slice(0, -2);
  if (token.endsWith("es") && token.length > 4) return token.slice(0, -2);
  if (token.endsWith("s") && !token.endsWith("ss") && token.length > 3) {
    return token.slice(0, -1);
  }
  return token;
}

function tokenize(text: string, includeStopWords = false): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9.+/#-]+/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 1 && (includeStopWords || !STOP_WORDS.has(token)))
    .map(stemToken);
}

function buildTrigrams(text: string): Map<string, number> {
  const normalized = ` ${text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;
  const map = new Map<string, number>();
  for (let i = 0; i <= normalized.length - 3; i++) {
    const tri = normalized.slice(i, i + 3);
    map.set(tri, (map.get(tri) || 0) + 1);
  }
  return map;
}

function cosineSimilarity(a: Map<string, number>, b: Map<string, number>): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  a.forEach((val, key) => {
    normA += val * val;
    const bVal = b.get(key);
    if (bVal) dot += val * bVal;
  });
  b.forEach((val) => {
    normB += val * val;
  });
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

// Precompute BM25 index & trigrams once at module load
interface IndexedChunk {
  chunk: ResumeChunk;
  tf: Map<string, number>;
  length: number;
  trigrams: Map<string, number>;
  rawTextLower: string;
}

const INDEXED_CHUNKS: IndexedChunk[] = RESUME_CHUNKS.map((chunk) => {
  const fullText = `${chunk.section} ${chunk.title} ${chunk.keywords.join(" ")} ${chunk.summary} ${chunk.details.join(" ")}`;
  const tokens = tokenize(fullText);
  const tf = new Map<string, number>();
  tokens.forEach((t) => tf.set(t, (tf.get(t) || 0) + 1));
  return {
    chunk,
    tf,
    length: tokens.length,
    trigrams: buildTrigrams(`${chunk.title} ${chunk.keywords.join(" ")} ${chunk.summary}`),
    rawTextLower: fullText.toLowerCase(),
  };
});

const AVG_DOC_LEN =
  INDEXED_CHUNKS.reduce((acc, item) => acc + item.length, 0) / INDEXED_CHUNKS.length;

const IDF = new Map<string, number>();
(() => {
  const df = new Map<string, number>();
  const N = INDEXED_CHUNKS.length;
  INDEXED_CHUNKS.forEach(({ tf }) => {
    tf.forEach((_count, term) => {
      df.set(term, (df.get(term) || 0) + 1);
    });
  });
  df.forEach((freq, term) => {
    IDF.set(term, Math.log((N - freq + 0.5) / (freq + 0.5) + 1));
  });
})();

function expandQueryTokens(tokens: string[]): string[] {
  const expanded = new Set<string>(tokens);
  tokens.forEach((token) => {
    const mapped = SYNONYMS[token];
    if (mapped) {
      mapped.forEach((m) => tokenize(m).forEach((st) => expanded.add(st)));
    }
  });
  return Array.from(expanded);
}

function scoreIndexedChunk(
  item: IndexedChunk,
  query: string,
  expandedTokens: string[],
  queryTrigrams: Map<string, number>,
  recentIds: string[]
): number {
  const lowerQuery = query.toLowerCase();
  const k1 = 1.4;
  const b = 0.65;
  let bm25 = 0;

  for (const term of expandedTokens) {
    const freq = item.tf.get(term) || 0;
    if (freq > 0) {
      const idf = IDF.get(term) ?? 1.2;
      bm25 +=
        (idf * freq * (k1 + 1)) /
        (freq + k1 * (1 - b + (b * item.length) / AVG_DOC_LEN));
    }
  }

  let exactBoost = 0;
  for (const kw of item.chunk.keywords) {
    if (lowerQuery.includes(kw)) {
      exactBoost += kw.includes(" ") ? 5.5 : 3.2;
    }
  }

  const trigramSim = cosineSimilarity(queryTrigrams, item.trigrams) * 6.5;
  const contextBoost = recentIds.includes(item.chunk.id) ? 1.1 : 0;

  return bm25 + exactBoost + trigramSim + contextBoost;
}

function isWalkthroughQuery(query: string): boolean {
  const q = query.toLowerCase().trim();
  return (
    q.includes("walkthrough") ||
    q.includes("walk me through") ||
    q.includes("walk through") ||
    q.includes("full resume") ||
    q.includes("entire resume") ||
    q.includes("summarize") ||
    q.includes("overview") ||
    q === "resume" ||
    q === "summary" ||
    q === "tell me about him" ||
    q === "tell me about nithin" ||
    q === "who is nithin"
  );
}

function isFollowUpQuery(query: string): boolean {
  const q = query.toLowerCase().trim();
  return (
    /^(tell me more|more details|elaborate|what else|explain more|go deeper|and what about|how about that)/.test(
      q
    ) ||
    ((q.includes("there") || q.includes("that role") || q.includes("that project")) &&
      q.split(/\s+/).length <= 8)
  );
}

function isVerificationQuery(query: string): boolean {
  const q = query.toLowerCase().trim();
  return /^(does he|has he|did he|is he|can he|do you|have you|did you|are you|any experience)/.test(
    q
  );
}

function isRoleFitQuery(query: string): boolean {
  const q = query.toLowerCase();
  return (
    q.includes("why hire") ||
    q.includes("good fit") ||
    q.includes("suitable") ||
    q.includes("strength") ||
    q.includes("should we hire")
  );
}

function extractQueriedTermsForVerification(query: string): string[] {
  return query
    .toLowerCase()
    .replace(/^(does he know|has he used|has he worked with|did he use|is he familiar with|can he work with|do you know|have you used|any experience in|any experience with)\s*/i, "")
    .replace(/[?.,!]+$/g, "")
    .split(/\s+(?:or|and|,)\s+|\s+/)
    .map((w) => w.trim())
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
}

function toRetrievedSource(chunk: ResumeChunk, score: number, maxScore: number): RetrievedChunk {
  const ratio = maxScore > 0 ? score / maxScore : 0.5;
  const confidence = Math.min(99, Math.max(58, Math.round(62 + ratio * 35)));
  return {
    id: chunk.id,
    section: chunk.section,
    title: chunk.title,
    anchor: chunk.anchor,
    score: Number(score.toFixed(2)),
    confidence,
    snippet: chunk.summary,
  };
}

function isGreeting(query: string): boolean {
  const q = query.toLowerCase().replace(/[^a-z\s]/g, "").trim();
  return /^(hi+|he+y+|hello+|hola|yo|good\s+(morning|afternoon|evening)|namaste)$/.test(
    q
  );
}

function isThanks(query: string): boolean {
  const q = query.toLowerCase().replace(/[^a-z\s]/g, "").trim();
  return /^(thanks|thank\s+you|thx|ty|cool|great|awesome|nice|ok|okay)$/.test(
    q
  );
}

export function queryResumeRag(
  rawQuery: string,
  recentChunkIds: string[] = []
): RagResult {
  const query = rawQuery.trim();
  if (!query) {
    return {
      answer:
        "Ask me any free-form question about Nithin's resume—experience, skills, projects, education, patent, or publications.",
      bullets: [],
      sources: [],
      matchedIds: [],
    };
  }

  if (isGreeting(query)) {
    return {
      answer:
        "Hi! Welcome to Nithin's Resume Assistant. You can ask me anything about his background or ask for a full resume walkthrough.",
      bullets: [
        "Try: \"Walk me through your resume\"",
        "Try: \"What does he do at LoginRadius?\"",
        "Try: \"Does he know Spring Boot, OAuth 2.0, or JUnit?\"",
      ],
      sources: [
        toRetrievedSource(RESUME_CHUNKS[0], 9.5, 10),
        toRetrievedSource(RESUME_CHUNKS[1], 9, 10),
      ],
      matchedIds: ["summary-profile", "exp-loginradius-overview"],
    };
  }

  if (isThanks(query)) {
    return {
      answer:
        "You're welcome! Let me know if you'd like to explore any specific role, project, skill, or Nithin's contact details.",
      bullets: [],
      sources: [
        toRetrievedSource(RESUME_CHUNKS[RESUME_CHUNKS.length - 1], 9, 10),
      ],
      matchedIds: recentChunkIds,
    };
  }

  if (isWalkthroughQuery(query)) {
    const ids = [
      "summary-profile",
      "exp-loginradius-overview",
      "exp-loginradius-iam-mcp",
      "edu-iiith",
      "proj-learning-hub",
      "patent-violence",
    ];
    const chunks = RESUME_CHUNKS.filter((c) => ids.includes(c.id));
    return {
      answer:
        "Here is an end-to-end walkthrough of Nithin Rontala's resume—from his current engineering role to his education, projects, and research:",
      bullets: [
        "Current Role — Associate Software Engineer at LoginRadius (Mar 2026 – Present): Develops backend features in Java & JavaScript, implements OAuth 2.0/OIDC IAM workflows, integrates AI tools via MCP, and runs API/integration/regression testing with Jenkins, GitHub Actions, Git & Maven.",
        "Prior Experience — AI/ML Developer at BYOL Academy (Sep 2025 – Mar 2026, AI Humanizer on AWS EC2), AI Developer at Kautilya AI (Nov 2025 – Jan 2026, Snapchat & Google Ads automation), and Speech Lab Research Intern at IIIT Hyderabad (2023 – 2024).",
        "Education & Certifications — M.S. in Data Science at IIIT Hyderabad (2024 – 2026, CGPA 8.8), B.Tech in CSE at HITAM (2020 – 2024, CGPA 7.26), plus certifications from Google (Cloud Agentic AI), Microsoft (Generative AI), NPTEL, and VCET.",
        "Projects, Patent & Research — Learning Hub (React, MongoDB), AI Humanizer (Hugging Face, AWS EC2), Indian Patent Application No. 202341029626 (Real-Time CCTV Violence Detection), and 2 publications (IJETMS 2024, ICCICN-24).",
      ],
      sources: chunks.map((chunk, i) =>
        toRetrievedSource(chunk, 10 - i * 0.4, 10)
      ),
      matchedIds: chunks.map((c) => c.id),
    };
  }

  // Handle conversational follow-ups using previous turn's chunks
  if (isFollowUpQuery(query) && recentChunkIds.length > 0) {
    const followUpChunks = RESUME_CHUNKS.filter((c) =>
      recentChunkIds.includes(c.id)
    );
    if (followUpChunks.length > 0) {
      const lead = followUpChunks[0];
      const allDetails = followUpChunks.flatMap((c) => c.details);
      return {
        answer: `Following up on ${lead.title}: ${lead.summary}`,
        bullets: Array.from(new Set(allDetails)).slice(0, 5),
        sources: followUpChunks.map((chunk, i) =>
          toRetrievedSource(chunk, 9 - i * 0.6, 9)
        ),
        matchedIds: followUpChunks.map((c) => c.id),
      };
    }
  }

  const rawTokens = tokenize(query);
  const expandedTokens = expandQueryTokens(rawTokens);
  const queryTrigrams = buildTrigrams(query);

  const scored = INDEXED_CHUNKS.map((item) => ({
    item,
    score: scoreIndexedChunk(
      item,
      query,
      expandedTokens,
      queryTrigrams,
      recentChunkIds
    ),
  }))
    .sort((a, b) => b.score - a.score);

  const topScore = scored[0]?.score ?? 0;
  const minThreshold = 2.1;

  if (topScore < minThreshold) {
    return {
      answer:
        "I didn't find that specific topic in Nithin's resume. Try asking about his Java/Spring Boot backend work, OAuth 2.0/OIDC & MCP at LoginRadius, testing/CI-CD tools, AWS/AI projects, IIIT Hyderabad M.S., patent, or contact details.",
      bullets: [],
      sources: [
        toRetrievedSource(RESUME_CHUNKS[0], 5, 10),
        toRetrievedSource(RESUME_CHUNKS[RESUME_CHUNKS.length - 1], 4.2, 10),
      ],
      matchedIds: [],
    };
  }

  const topK = scored
    .filter((s, idx) => idx === 0 || s.score >= Math.max(minThreshold, topScore * 0.48))
    .slice(0, 3);

  const primary = topK[0].item.chunk;
  const secondary = topK.slice(1).map((x) => x.item.chunk);

  // Verification / Yes-No handling
  if (isVerificationQuery(query)) {
    const queriedTerms = extractQueriedTermsForVerification(query);
    const combinedText = topK
      .map((k) => k.item.rawTextLower)
      .join(" ");
    const directlyMentioned = queriedTerms.filter(
      (term) =>
        combinedText.includes(term) ||
        topK.some((k) => k.item.tf.has(stemToken(term)))
    );

    if (directlyMentioned.length > 0) {
      const bullets = Array.from(
        new Set(topK.flatMap((k) => k.item.chunk.details))
      ).slice(0, 4);
      return {
        answer: `Yes — Nithin's resume highlights ${directlyMentioned.join(", ")} under ${primary.title}. ${primary.summary}`,
        bullets,
        sources: topK.map((entry) =>
          toRetrievedSource(entry.item.chunk, entry.score, topScore)
        ),
        matchedIds: topK.map((e) => e.item.chunk.id),
      };
    }

    return {
      answer: `That exact term isn't explicitly listed in Nithin's resume, though the closest matching area is ${primary.title}:`,
      bullets: primary.details.slice(0, 3),
      sources: topK.map((entry) =>
        toRetrievedSource(entry.item.chunk, entry.score, topScore)
      ),
      matchedIds: topK.map((e) => e.item.chunk.id),
    };
  }

  // Role-fit / Evaluation synthesis
  if (isRoleFitQuery(query)) {
    const bullets = Array.from(
      new Set([
        primary.summary,
        ...primary.details.slice(0, 2),
        ...secondary.map((s) => `${s.title}: ${s.summary}`),
      ])
    ).slice(0, 5);
    return {
      answer:
        "Based on the retrieved sections of Nithin's resume, here is how his background aligns:",
      bullets,
      sources: topK.map((entry) =>
        toRetrievedSource(entry.item.chunk, entry.score, topScore)
      ),
      matchedIds: topK.map((e) => e.item.chunk.id),
    };
  }

  // Standard query-aware grounded answer
  const bullets = Array.from(
    new Set([
      ...primary.details,
      ...secondary.flatMap((s) => [`${s.title}: ${s.summary}`]),
    ])
  ).slice(0, 5);

  return {
    answer: primary.summary,
    bullets,
    sources: topK.map((entry) =>
      toRetrievedSource(entry.item.chunk, entry.score, topScore)
    ),
    matchedIds: topK.map((e) => e.item.chunk.id),
  };
}
