"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useState } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const experience = [
  {
    company: "Sprouts AI", role: "Software Engineer · Core Infrastructure, Kubernetes Platform", place: "Chicago, IL", time: "Mar 2025 — Present",
    bullets: [
      "Sustained 99.95% availability on a highly available 24x7 service by operating 25+ microservices on Oracle Kubernetes Engine (OKE) across 3 node pools (12 to 30 nodes), tuning requests/limits and QoS classes, HPA behavior, pod disruption budgets, topology spread, and probes, secured with least-privilege OCI IAM compartments, instance principals, and Kubernetes RBAC.",
      "Cut cluster provisioning and upgrade effort 60% by building Go control-plane services and custom Kubernetes controllers (client-go informers, watches, work queues, reconciliation loops, leader election) with Terraform IaC that provision, upgrade, and manage clusters and node pools across multiple OCI regions.",
      "Improved p95 latency 35% on Go services handling 100K+ requests and events per day by profiling with pprof, execution traces, and the race detector to remove goroutine leaks, lock contention, and GC pressure, then enforcing bounded concurrency, low-allocation hot paths, and graceful shutdown.",
      "Reduced mean time to detect 40% and cascading failure impact 35% while holding SLOs (99.95% availability, p95 under 250 ms) by implementing error budgets, burn-rate alerts, retries with backoff and jitter, circuit breakers, graceful degradation, and OpenTelemetry logging, metrics, and tracing on Prometheus, Grafana, and OCI Monitoring.",
      "Cut incident resolution time 45% by debugging Pending pods, CrashLoopBackOff, OOMKilled containers, failed probes, node pressure, scheduling constraints, and NetworkPolicy faults using Kubernetes events, kube-state-metrics, API-server and controller telemetry, and distributed traces, and by tracking upstream CNCF issues and deprecations.",
    ],
  },
  {
    company: "Resilience Inc", role: "Software Engineer · Backend, Distributed Systems", place: "Chicago, IL", time: "Aug 2023 — Mar 2025",
    bullets: [
      "Cut page load time 30% for 10K+ users by architecting stateless, horizontally scalable Go and Java services and REST APIs with event-driven, queue-based service-to-service communication and distributed state on Redis and Kafka.",
      "Improved p99 latency 45% under peak load by profiling hot paths, adding caching and connection pooling, tuning goroutine worker pools, and optimizing data structures and algorithms in high-throughput, low-latency cloud services.",
      "Eliminated duplicate-event and partial-failure incidents by implementing idempotency, deduplication, timeouts, retries with exponential backoff, circuit breakers, rate limiting, backpressure, and health and readiness endpoints across APIs and workers.",
      "Doubled release frequency with zero-downtime and canary deploys by building CI/CD pipelines (GitHub Actions), Docker image builds, Kubernetes rolling deployments, table-driven and race-detector tests with static analysis gates, and AI-assisted development (Claude Code, Cursor, Copilot) for coding, testing, debugging, and documentation.",
      "Reduced production issue resolution time 35% by owning on-call rotations and incident response, debugging complex failures across application, container, networking, and storage layers, and driving root cause analysis and postmortems into operational reviews.",
    ],
  },
  {
    company: "Tata Steel", role: "Software Engineer · Java, Cloud Platform Infrastructure", place: "", time: "Apr 2018 — Aug 2023",
    bullets: [
      "Improved API response times 40% with 99.99% uptime by architecting cloud-native Java (Spring Boot) microservices with horizontal and vertical scaling on business-critical enterprise cloud infrastructure.",
      "Migrated 30+ legacy services onto Docker and Kubernetes by defining Deployments, StatefulSets, DaemonSets, Services, ConfigMaps, Secrets, and probes, cutting environment setup time 50% and standardizing cloud-native patterns across teams.",
      "Enabled safe patching, upgrades, and rollbacks with 60% less manual effort by developing automation scripts, Helm charts, Infrastructure as Code, and deployment tooling governed by change management and recovery plans.",
      "Secured multi-tenant cloud environments by implementing access controls, encryption in transit and at rest, and security gap remediation, keeping infrastructure compliant with industry standards.",
      "Strengthened 24x7 operational readiness by leading on-call incident response, root cause analysis, and capacity planning, improving runbooks and deployment monitoring, and leading a cross-functional Agile team through design reviews, code reviews, and load testing.",
    ],
  },
];

const projects = [
  { name:"Experimental Operating System", type:"Systems · Architecture", source:"https://github.com/devthedevil/EXPOS", note:"An operating system built from the machine model upward." },
  { name:"Character Device Driver", type:"Linux Kernel · C", source:"https://github.com/devthedevil/Character-Device-Driver", note:"Kernel-space I/O, lifecycle, and device semantics." },
  { name:"CME MDP 3.0 Feed Handler", type:"C++ · UDP Multicast", source:"https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-", note:"A low-latency multicast market-data ingestion path." },
  { name:"Voting App", type:"Kubernetes · Microservices", source:"https://github.com/devthedevil/Kubernetes-K8", note:"A containerized service graph deployed and operated on Kubernetes." },
  { name:"Real-time Market Analysis", type:"Streaming · PySpark", source:"https://github.com/devthedevil/Realtime-Stock-Market-Analysis" },
  { name:"16-Bit RISC Processor", type:"Hardware · ISA", source:"https://github.com/devthedevil/Hardware-lab" },
  { name:"oxide-hv", type:"Rust · Hypervisor", source:"https://github.com/devthedevil/oxide-hv", demo:"https://oxide-hv.vercel.app/" },
  { name:"Hire Loop", type:"Go · gRPC", source:"https://github.com/devthedevil/hireloop" },
  { name:"MCP", type:"Model Context Protocol", source:"https://github.com/devthedevil/MCP" },
  { name:"AgentFlow", type:"LangChain · Orchestration", source:"https://github.com/devthedevil/openAI-Agent-SDK" },
  { name:"AskMyStore", type:"LangGraph · Orchestration", source:"https://github.com/devthedevil/AskMyStore", demo:"https://ask-my-store.vercel.app/" },
  { name:"LangChain Chat with Search", type:"LangChain · AI", source:"https://github.com/devthedevil/LangChain-Chat-with-Search" },
  { name:"TradeSentinel", type:"Analytics · Markets", source:"https://github.com/devthedevil/tradesentinel", demo:"https://tradesentinel.vercel.app/" },
  { name:"STRANGERS", type:"React · Web", source:"https://github.com/devthedevil/Strangers", demo:"https://strangers-react.vercel.app/" },
  { name:"Pitch Perfect", type:"iOS · Swift", source:"https://github.com/devthedevil/Pitch_Perfect" },
  { name:"Tic Tac Toe", type:"Android", source:"https://github.com/devthedevil/TicTacToe-Game" },
];

const failureModes = [
  { name:"Node loss", signal:"3 nodes unavailable", response:"Reschedule + rebalance", before:"68%", after:"99.95%", detail:"Pod disruption budgets, topology spread, probes, and bounded degradation keep the service inside its error budget." },
  { name:"Dependency timeout", signal:"p99 > 1.4 s", response:"Isolate + back off", before:"41%", after:"96%", detail:"Deadlines, jittered retries, circuit breakers, and idempotency stop one slow dependency from becoming a fleet-wide event." },
  { name:"Traffic surge", signal:"4.2× baseline", response:"Scale + shed load", before:"52%", after:"98%", detail:"HPA policy, backpressure, rate limits, and low-allocation hot paths protect capacity while the system catches up." },
];

function Out({href,children,className=""}:{href:string;children:React.ReactNode;className?:string}) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children}<span aria-hidden="true"> ↗</span></a>;
}

function Topology() {
  const nodes = [
    ["api","15%","22%"],["etcd","48%","12%"],["scheduler","77%","25%"],["controller","30%","55%"],["worker-01","64%","53%"],["worker-02","18%","78%"],["worker-03","52%","81%"],["worker-04","82%","72%"],
  ];
  return <div className="topology" aria-label="Animated multi-region control-plane topology">
    <div className="topology-cap"><span>REGION / US-CHICAGO-1</span><i>● healthy</i></div>
    <div className="mesh">
      <div className="orbit o1"/><div className="orbit o2"/><div className="mesh-core"><span>RECONCILE</span><b>desired = actual</b></div>
      {nodes.map(([name,left,top],i)=><div className={`mesh-node m${i}`} style={{left,top}} key={name}><i/><span>{name}</span><small>{i<4?"control":"node"}</small></div>)}
      {Array.from({length:7}).map((_,i)=><i className={`packet p${i}`} key={i}/>) }
    </div>
    <div className="topology-stats"><div><span>AVAILABILITY</span><b>99.95%</b></div><div><span>P95 LATENCY</span><b>214 ms</b></div><div><span>ACTIVE NODES</span><b>30 / 30</b></div></div>
  </div>;
}

function FailureLab() {
  const [mode,setMode]=useState(0); const item=failureModes[mode];
  return <div className="failure-lab">
    <div className="failure-nav">{failureModes.map((m,i)=><button onClick={()=>setMode(i)} className={mode===i?"active":""} key={m.name}><span>0{i+1}</span>{m.name}</button>)}</div>
    <div className="failure-stage">
      <div className="stage-head"><span>FAULT INJECTION / {item.name.toUpperCase()}</span><i>containment verified</i></div>
      <div className="signal-row"><div><small>DETECTED SIGNAL</small><b>{item.signal}</b></div><span>→</span><div><small>CONTROL RESPONSE</small><b>{item.response}</b></div></div>
      <div className="recovery-meter"><div><span>Without controls</span><b>{item.before}</b><i style={{"--meter":item.before} as React.CSSProperties}/></div><div><span>With controls</span><b>{item.after}</b><i style={{"--meter":item.after} as React.CSSProperties}/></div></div>
      <p>{item.detail}</p><div className="terminal"><span>$ platform verify --failure={item.name.toLowerCase().replaceAll(" ","-")}</span><b>PASS</b></div>
    </div>
  </div>;
}

export default function PlatformPortfolio(){
  const words=["observable","recoverable","scalable","secure"];
  const [word,setWord]=useState(0); const [all,setAll]=useState(false);
  const visible=useMemo(()=>all?projects:projects.slice(0,6),[all]);
  useEffect(()=>{const id=window.setInterval(()=>setWord(v=>(v+1)%words.length),2200);return()=>window.clearInterval(id)},[words.length]);
  return <main id="top">
    <nav className="nav shell"><a href="#top" className="brand"><span>DK</span><b>DEV KUMAR</b></a><div className="nav-links"><a href="#architecture">Architecture</a><a href="#experience">Experience</a><a href="#builds">Builds</a></div><a className="nav-contact" href="mailto:devkumar.dklv@gmail.com">Connect ↗</a></nav>

    <header className="hero shell">
      <div className="hero-copy"><div className="eyebrow"><span/> PLATFORM SOFTWARE · DISTRIBUTED SYSTEMS</div><h1>Infrastructure<br/>should <em>explain itself.</em></h1><p>I build control planes and cloud services that stay understandable under load—designed for scale, instrumented for truth, and owned through recovery.</p><div className="hero-actions"><a className="button primary" href="#architecture">Inspect the system ↓</a><a className="button secondary" href={`${basePath}/Dev-Kumar-Resume.docx`} download>Résumé ↘</a></div><div className="profiles"><Out href="https://github.com/devthedevil">GitHub</Out><Out href="https://leetcode.com/u/dev_kumar_dklv/">LeetCode</Out><a href="mailto:devkumar.dklv@gmail.com">Email ↗</a></div></div>
      <Topology/><div className="word-cycle"><span>BUILT TO BE</span><b key={words[word]}>{words[word]}</b></div>
    </header>

    <section className="proof shell"><div><span>PLATFORM AVAILABILITY</span><b>99.95%</b><small>across 25+ services</small></div><div><span>PROVISIONING TOIL</span><b>−60%</b><small>controller automation</small></div><div><span>P99 LATENCY</span><b>−45%</b><small>under peak load</small></div><div><span>INCIDENT RESOLUTION</span><b>−45%</b><small>telemetry to cause</small></div></section>

    <section className="section shell" id="architecture"><div className="section-tag">01 / CONTROL PLANE</div><div className="section-intro"><h2>Desired state.<br/><em>Continuously earned.</em></h2><p>A platform is a living contract between intent and reality. The loop watches, decides, acts, and measures—without losing the context needed to debug the next edge case.</p></div>
      <div className="control-loop"><div className="loop-center"><span>RECONCILE</span><b>actual → desired</b><small>idempotent by design</small></div>{[["01","WATCH","events + state"],["02","DIFF","intent vs reality"],["03","PLAN","bounded change"],["04","ACT","safe convergence"],["05","VERIFY","SLO + telemetry"]].map(([n,a,b],i)=><article className={`loop-step l${i}`} key={a}><span>{n}</span><b>{a}</b><small>{b}</small></article>)}<div className="loop-ring r1"/><div className="loop-ring r2"/></div>
    </section>

    <section className="section dark-band"><div className="shell"><div className="section-tag">02 / FAILURE LAB</div><div className="section-intro compact"><h2>Assume failure.<br/><em>Engineer the boundary.</em></h2><p>Resilience is a set of deliberate limits: deadlines, budgets, backpressure, isolation, and observable recovery.</p></div><FailureLab/></div></section>

    <section className="section shell principles"><div className="section-tag">03 / ENGINEERING PRACTICE</div><div className="section-intro"><h2>The work behind<br/><em>the uptime.</em></h2><p>Reliability comes from a habit of looking closer—at traces, race reports, flame graphs, Kubernetes events, and the contract a downstream team is relying on.</p></div><div className="principle-grid">{[
      ["TRACE BEFORE GUESS","Follow the request across service boundaries. Find the first broken assumption, not the loudest symptom.","OpenTelemetry · metrics · logs"],
      ["AUTOMATE THE REPEAT","Turn a solved incident into a controller, test, alert, or runbook so the next response starts further ahead.","Go · Terraform · CI/CD"],
      ["DESIGN THE EXIT","Every rollout needs a rollback; every retry needs a deadline; every dependency needs a degradation path.","canary · backoff · circuit break"],
      ["READ THE SOURCE","When behavior and documentation disagree, reproduce the issue, inspect the implementation, and contribute the learning upstream.","Kubernetes · CNCF · OSS"],
    ].map(([a,b,c],i)=><article key={a}><span>0{i+1}</span><h3>{a}</h3><p>{b}</p><small>{c}</small></article>)}</div></section>

    <section className="section experience shell" id="experience"><div className="section-tag">04 / EXPERIENCE</div><div className="section-intro"><h2>Systems owned<br/><em>end to end.</em></h2><p>Eight-plus years across cloud platform engineering, distributed services, Kubernetes operations, and production reliability.</p></div><div className="timeline">{experience.map((job,i)=><article className="job" key={job.company}><div className="job-index"><span>0{i+1}</span><time>{job.time}</time></div><div className="job-main"><header><div><h3>{job.company}</h3><p>{job.role}</p></div>{job.place&&<i>{job.place}</i>}</header><ul>{job.bullets.map(b=><li key={b}>{b}</li>)}</ul></div></article>)}</div></section>

    <section className="section atlas"><div className="shell atlas-grid"><div className="atlas-copy"><div className="section-tag">05 / PLATFORM ATLAS</div><h2>Scale is a shape.<br/><em>Make it legible.</em></h2><p>A service graph becomes operable when ownership, signal flow, and failure boundaries remain visible. The same curiosity that begins at a packet or process extends to the full fleet.</p><div className="atlas-tags"><span>multi-region</span><span>multi-tenant</span><span>high availability</span><span>least privilege</span></div></div><div className="atlas-image"><img src={`${basePath}/og.png`} alt="Abstract distributed control-plane topology"/><div className="scanline"/></div></div></section>

    <section className="section shell" id="builds"><div className="section-tag">06 / BUILDS</div><div className="section-intro"><h2>Curiosity,<br/><em>compiled.</em></h2><p>Hands-on work across kernel interfaces, operating systems, Kubernetes, low-latency networking, orchestration, and applied AI.</p></div><div className="project-grid">{visible.map((p,i)=><article className={i<4?"project featured":"project"} key={p.name}><div className="project-cap"><span>{String(i+1).padStart(2,"0")}</span><i>{p.type}</i></div><h3>{p.name}</h3>{p.note&&<p>{p.note}</p>}<div className="project-links"><Out href={p.source}>SourceCode</Out>{p.demo&&<Out href={p.demo}>Technical Demo</Out>}</div></article>)}</div><button className="show-all" onClick={()=>setAll(v=>!v)}>{all?"Show selected systems":`Open full project index · ${projects.length}`}<span>{all?"↑":"↓"}</span></button></section>

    <section className="section research shell"><div className="paper-mark">IEEE<span>10094480</span></div><div><div className="section-tag">07 / RESEARCH</div><h2>Comparative Study of Movie Recommendation Systems using Feature Engineering</h2><p>Published work in comparative evaluation and feature engineering—a reminder that evidence should be reproducible, not merely persuasive.</p><div className="paper-links"><Out href="https://ieeexplore.ieee.org/document/10094480">Paper</Out><Out href="https://github.com/devthedevil/Comparative-Study-of-Movie-Recommendation-System/blob/main/Netflix_Movie.ipynb">SourceCode</Out><Out href="https://drive.google.com/file/d/1rayr6Cht6quyLUJOXWOAcBi_rxQp2Ol0/view">Certificate</Out></div></div></section>

    <section className="section contact shell"><div className="eyebrow"><span/> NEXT SYSTEM / OPEN</div><h2>Build it to last.<br/><em>Know why it does.</em></h2><p>Cloud control planes · Distributed systems · Kubernetes · Reliability engineering</p><div><a className="button primary" href="mailto:devkumar.dklv@gmail.com">Start a conversation ↗</a><Out className="plain-link" href="https://github.com/devthedevil">Explore the code</Out></div></section>
  </main>;
}
