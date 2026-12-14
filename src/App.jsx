import { useMemo, useState } from 'react'
import { Activity, ArrowRight, BarChart3, Cpu, HardDrive, Layers, RotateCcw, Zap } from 'lucide-react'
import { runPageAlgorithm } from './algorithms/page'
import { runDiskAlgorithm } from './algorithms/disk'

const pageDefaults = '7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2'
const diskDefaults = '98, 183, 37, 122, 14, 124, 65, 67'

export default function App() {
  const [section, setSection] = useState('page')
  const [pageAlgo, setPageAlgo] = useState('FIFO')
  const [pagesInput, setPagesInput] = useState(pageDefaults)
  const [capacity, setCapacity] = useState(3)
  const [diskAlgo, setDiskAlgo] = useState('FCFS')
  const [requestsInput, setRequestsInput] = useState(diskDefaults)
  const [head, setHead] = useState(53)
  const [direction, setDirection] = useState('right')
  const [ran, setRan] = useState(true)

  const pages = useMemo(() => pagesInput.split(/[,\s]+/).map(Number).filter(Number.isFinite), [pagesInput])
  const requests = useMemo(() => requestsInput.split(/[,\s]+/).map(Number).filter(v => Number.isFinite(v) && v >= 0 && v <= 199), [requestsInput])
  const pageResult = useMemo(() => runPageAlgorithm(pageAlgo, pages, Math.max(1, Number(capacity) || 1)), [pageAlgo, pages, capacity, ran])
  const diskResult = useMemo(() => runDiskAlgorithm(diskAlgo, requests, Number(head) || 0, direction), [diskAlgo, requests, head, direction, ran])
  const reset = () => { setPagesInput(pageDefaults); setCapacity(3); setPageAlgo('FIFO'); setRequestsInput(diskDefaults); setHead(53); setDiskAlgo('FCFS'); setDirection('right'); setRan(v => !v) }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-icon"><Cpu size={21}/></div><div><b>OS SIMULATOR</b><small>LEARNING LAB</small></div></div>
      <div className="nav-label">WORKSPACE</div>
      <button className={`nav-item ${section === 'page' ? 'active' : ''}`} onClick={() => setSection('page')}><Layers size={18}/> Page Replacement</button>
      <button className={`nav-item ${section === 'disk' ? 'active' : ''}`} onClick={() => setSection('disk')}><HardDrive size={18}/> Disk Scheduling</button>
      <div className="sidebar-bottom"><div className="status-dot"/> Algorithms ready <span>v1.0</span></div>
    </aside>
    <main className="main">
      <header className="topbar"><div><span className="crumb">Workspace</span><ArrowRight size={13}/><strong>{section === 'page' ? 'Page Replacement' : 'Disk Scheduling'}</strong></div><div className="top-right"><span className="live-dot"/> Interactive simulator</div></header>
      <section className="content">
        <div className="hero"><div><div className="eyebrow"><Zap size={13}/> OPERATING SYSTEMS • VISUAL LAB</div><h1>{section === 'page' ? 'Page Replacement' : 'Disk Scheduling'} <span>Simulator</span></h1><p>{section === 'page' ? 'Explore how operating systems manage memory when page faults occur.' : 'Visualize how disk scheduling algorithms order requests and reduce head movement.'}</p></div><button className="reset" onClick={reset}><RotateCcw size={15}/> Reset example</button></div>
        {section === 'page' ? <PagePanel {...{pageAlgo,setPageAlgo,pagesInput,setPagesInput,capacity,setCapacity,pages,pageResult,setRan,ran}}/> : <DiskPanel {...{diskAlgo,setDiskAlgo,requestsInput,setRequestsInput,head,setHead,direction,setDirection,requests,diskResult,setRan,ran}}/>}
        <footer>Built for Operating Systems learning <span>•</span> Page Replacement & Disk Scheduling</footer>
      </section>
    </main>
  </div>
}

function PagePanel(p) {
  return <>
    <div className="stats">
      <Stat icon={<Activity/>} label="PAGE REFERENCES" value={p.pages.length}/>
      <Stat icon={<Zap/>} label="PAGE FAULTS" value={p.pageResult.faults}/>
      <Stat icon={<BarChart3/>} label="PAGE HITS" value={p.pageResult.hits}/>
      <Stat icon={<Activity/>} label="HIT RATE" value={`${p.pageResult.hitRate.toFixed(1)}%`}/>
    </div>
    <div className="layout-grid">
      <div className="panel controls"><PanelTitle number="01" title="Simulation controls" subtitle="Configure your memory reference string."/>
        <label>ALGORITHM</label><div className="segmented">{['FIFO','LRU','Optimal'].map(a=><button key={a} className={p.pageAlgo===a?'selected':''} onClick={()=>{p.setPageAlgo(a);p.setRan(!p.ran)}}>{a}</button>)}</div>
        <label>PAGE REFERENCE STRING</label><textarea value={p.pagesInput} onChange={e=>p.setPagesInput(e.target.value)} rows="3"/>
        <small className="hint">Separate page numbers using commas or spaces.</small>
        <label>NUMBER OF FRAMES</label><div className="range-row"><input type="range" min="1" max="7" value={p.capacity} onChange={e=>p.setCapacity(Number(e.target.value))}/><b>{p.capacity} frames</b></div>
        <button className="primary" onClick={()=>p.setRan(!p.ran)}>Run simulation <ArrowRight size={16}/></button>
      </div>
      <div className="panel output"><PanelTitle number="02" title="Frame-by-frame visualization" subtitle="Track hits and faults for each page request."/>
        <div className="legend"><span><i className="hit"/> Hit</span><span><i className="fault"/> Fault</span></div>
        <div className="table-wrap"><table className="frame-table"><thead><tr><th>PAGE</th>{p.pageResult.history.map((_,i)=><th key={i}>{i+1}</th>)}</tr></thead><tbody>{Array.from({length:p.capacity},(_,row)=><tr key={row}><td>Frame {row+1}</td>{p.pageResult.history.map((step,i)=><td key={i}><span className={`cell ${step.hit?'hit-cell':'fault-cell'}`}>{step.frames[row] ?? '—'}</span></td>)}</tr>)}
        <tr><td>STATUS</td>{p.pageResult.history.map((step,i)=><td key={i}><span className={`status ${step.hit?'hit-text':'fault-text'}`}>{step.hit?'H':'F'}</span></td>)}</tr></tbody></table></div>
        <div className="summary"><div><small>TOTAL REFERENCES</small><b>{p.pages.length}</b></div><div><small>FAULTS</small><b className="red">{p.pageResult.faults}</b></div><div><small>HITS</small><b className="green">{p.pageResult.hits}</b></div></div>
      </div>
    </div>
    <div className="info-panel"><b>How it works</b><p>{p.pageAlgo === 'FIFO' ? 'FIFO replaces the page that has been in memory the longest.' : p.pageAlgo === 'LRU' ? 'LRU replaces the page that has not been used for the longest time.' : 'Optimal replaces the page whose next use is farthest in the future (or is never used again).'}</p></div>
  </>
}

function DiskPanel(p) {
  const positions = p.diskResult.path
  return <>
    <div className="stats">
      <Stat icon={<HardDrive/>} label="DISK REQUESTS" value={p.requests.length}/>
      <Stat icon={<Activity/>} label="INITIAL HEAD" value={p.head}/>
      <Stat icon={<Zap/>} label="TOTAL MOVEMENT" value={p.diskResult.movement}/>
      <Stat icon={<BarChart3/>} label="ALGORITHM" value={p.diskAlgo}/>
    </div>
    <div className="layout-grid">
      <div className="panel controls"><PanelTitle number="01" title="Simulation controls" subtitle="Configure disk requests and head position."/>
        <label>ALGORITHM</label><div className="segmented">{['FCFS','SSTF','SCAN'].map(a=><button key={a} className={p.diskAlgo===a?'selected':''} onClick={()=>{p.setDiskAlgo(a);p.setRan(!p.ran)}}>{a}</button>)}</div>
        <label>DISK REQUEST QUEUE</label><textarea value={p.requestsInput} onChange={e=>p.setRequestsInput(e.target.value)} rows="3"/>
        <small className="hint">Enter cylinder numbers from 0 to 199.</small>
        <label>INITIAL HEAD POSITION</label><div className="range-row"><input type="range" min="0" max="199" value={p.head} onChange={e=>p.setHead(Number(e.target.value))}/><b>{p.head}</b></div>
        {p.diskAlgo==='SCAN' && <><label>INITIAL DIRECTION</label><div className="segmented"><button className={p.direction==='left'?'selected':''} onClick={()=>p.setDirection('left')}>Left</button><button className={p.direction==='right'?'selected':''} onClick={()=>p.setDirection('right')}>Right</button></div></>}
        <button className="primary" onClick={()=>p.setRan(!p.ran)}>Run simulation <ArrowRight size={16}/></button>
      </div>
      <div className="panel output"><PanelTitle number="02" title="Request service order" subtitle="The sequence in which the disk head visits cylinders."/>
        <div className="sequence"><div className="sequence-label">SERVICE SEQUENCE</div><div className="sequence-list">{positions.map((v,i)=><span key={i} className={i===0?'start-node':'node'}>{v}{i<positions.length-1&&<ArrowRight size={13}/>}</span>)}</div></div>
        <div className="disk-track"><div className="track-labels"><span>0</span><span>50</span><span>100</span><span>150</span><span>199</span></div><div className="track-line"><div className="track-marker" style={{left:`${Math.min(100,Math.max(0,p.head/199*100))}%`}} title={`Head: ${p.head}`}/>{p.requests.map((v,i)=><div className="request-marker" key={i} style={{left:`${v/199*100}%`}} title={`Request ${v}`}/>)}</div><small className="hint">Initial head and pending requests on the disk cylinder range.</small></div>
        <div className="movement-card"><small>TOTAL HEAD MOVEMENT</small><strong>{p.diskResult.movement} <em>cylinders</em></strong><p>Sum of the absolute distance between consecutive head positions.</p></div>
      </div>
    </div>
    <div className="info-panel"><b>How it works</b><p>{p.diskAlgo==='FCFS'?'FCFS serves disk requests in the same order they arrive.':p.diskAlgo==='SSTF'?'SSTF selects the pending request closest to the current head position.':'SCAN moves the head in one direction to the disk end, then reverses direction to service remaining requests.'}</p></div>
  </>
}

function Stat({icon,label,value}) { return <div className="stat-card"><div className="stat-icon">{icon}</div><div><small>{label}</small><strong>{value}</strong></div></div> }
function PanelTitle({number,title,subtitle}) { return <div className="panel-title"><span>{number}</span><div><h2>{title}</h2><p>{subtitle}</p></div></div> }
