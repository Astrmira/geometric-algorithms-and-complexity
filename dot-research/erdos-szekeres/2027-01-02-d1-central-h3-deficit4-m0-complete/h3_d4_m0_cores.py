#!/usr/bin/env python3
"""Exact certified finite geometry branches, then proof-core transfer over δ4 masks."""
import pathlib,json,hashlib,subprocess,sys,time,gzip,tempfile,collections,random
from pysat.solvers import Solver
import central_h3_reduced_rank as G
P={p:i+1 for i,p in enumerate(G.pts)}
H=lambda b:hashlib.sha256(b).hexdigest()
def norm(c):return tuple(sorted(c))
def restrict(r):
 A,B,Z,M,O=r;Q=[]
 for i in G.E:Q.append((P['W',i] if O>>i&1 else -P['W',i],))
 for i in G.D:
  Q.append((P['W',i] if Z>>i&1 else -P['W',i],));Q.append((P['M',i] if M>>i&1 else -P['M',i],))
 for k,types,occupied in [('S',G.S,A),('V',G.V,B)]:
  for i in types:
   if occupied>>i&1:Q.append((P[k,i],P['W',i]))
   else:Q.extend([(-P[k,i],),(-P['W',i],)])
 return Q
src='central-h3-deficit4-combined-core-residual.out';rows=[tuple(map(int,l.split()[1:])) for l in open(src) if l.startswith('case ')]
assert len(rows)==22533
tr={i:G.T.index(sum(1<<(3*(z%3)+z//3) for z in range(9) if t>>z&1)) for i,t in enumerate(G.T)}
def trans(m):return sum(1<<tr[i] for i in range(20) if m>>i&1)
def swap(r):A,B,Z,M,O=r;return trans(B),trans(A),trans(Z),trans(M),trans(O)
assert set(rows)=={swap(r) for r in rows};cases=sorted(r for r in rows if r<=swap(r) and r[4].bit_count()==0);assert len(cases)==18==len(set(cases))
ids={};defn=[]
def bm(Q):
 b=0
 for c in Q:
  c=norm(c)
  if c not in ids:ids[c]=len(defn);defn.append(c)
  b|=1<<ids[c]
 return b
Q4=[(bm(restrict(r)),bm(restrict(swap(r)))) for r in cases]
covered=set();out=[]
def apply(Q):
 b=bm(Q);new={i for i,(s,t) in enumerate(Q4) if s&b==b or t&b==b};covered.update(new);return len(new)
for f in ['h3-d3-compact-cores-0-50.json','h3-cross-deficit-cores-first100.json']:
 for a in json.load(open(f)):apply(a['qcore'])
assert not covered
p=pathlib.Path('h3-d4-m0-cores.json')
if p.exists():
 out=json.loads(p.read_text())
 for a in out:
  if a['status'] in ('UNSAT','BCP'):apply(a['qcore'])
print('CATALOGUE',len(rows),len(cases),'initial covered',len(covered),flush=True)
base=pathlib.Path('central-h3-reduced-0-6-light.cnf');C=[tuple(map(int,l.split()[:-1])) for l in base.read_bytes().splitlines()[1:]];N=len(C)
R=random.Random(202701012332);done={a['id'] for a in out}
# Favor occupancy masks participating in many nearby cases; use exact
# clause-frequency score as discovery heuristic, never a proof.
freq=collections.Counter(c for r in cases for c in map(norm,restrict(r)))
scores=[sum(freq[c] for c in map(norm,restrict(r)))/len(restrict(r)) for r in cases]
t=time.time();limit=int(sys.argv[1]) if len(sys.argv)>1 else 50
for step in range(limit):
 avail=[i for i in range(len(cases)) if i not in covered and i not in done]
 if not avail:break
 sample=R.sample(avail,min(200,len(avail)));i=max(sample,key=lambda j:scores[j]);r0=cases[i];Q=restrict(r0);C.extend(Q)
 a=dict(id=i,case=r0,restrictions=Q)
 with tempfile.TemporaryDirectory(prefix='h3-d4m0-branch-',dir='.') as tmp:
  r=pathlib.Path(tmp);f=r/'restrictions';f.write_text('1\n%d %d\n'%(i,len(Q))+''.join(' '.join(map(str,c))+' 0\n' for c in Q));prefix=str(r/'case-');stem=prefix+str(i)
  subprocess.run(['./h3_branch_reduce',str(base),str(f),prefix],check=True,capture_output=True,text=True)
  z=subprocess.run(['./h3_branch_verify',str(base),str(f),prefix],check=True,capture_output=True,text=True)
  a['reason_verifier']=z.stdout.strip()
  data=pathlib.Path(stem+'.units').read_bytes();a['units_sha']=H(data);a['unit_count']=len(data.splitlines());a['unit_bytes']=len(data)
  A=set();reason={};order=[];conf=None
  for l in data.splitlines():
   x,j=map(int,l.split())
   if not x:assert all(-y in A for y in C[j]);conf=j;break
   assert x not in A and -x not in A and x in C[j] and all(y==x or -y in A for y in C[j])
   A.add(x);reason[x]=j;order.append(x)
  seen=set();qids=set();ss=[];todo=[]
  if conf is not None:
   a['status']='BCP'
   if conf>=N:qids.add(conf-N)
   todo.extend(-x for x in C[conf]);ss=[(0,conf,())];proof='0\n'
  else:
   raw=pathlib.Path(stem+'.cnf').read_bytes();a['cnf_sha']=H(raw);a['cnf_size']=len(raw)
   Z=[list(map(int,l.split()[:-1])) for l in raw.splitlines()[1:]]
   with Solver(name='glucose4',bootstrap_with=Z,with_proof=True) as s:
    s.conf_budget(100000);ans=s.solve_limited();a['status']='UNKNOWN' if ans is None else ('SAT' if ans else 'UNSAT');a['stats']=s.accum_stats()
    if ans is False:
     raw=('\n'.join(s.get_proof())+'\n').encode()
     rup=b''.join(l for l in raw.splitlines(keepends=True) if not l.startswith(b'd'))
     dg=gzip.compress(raw,compresslevel=9,mtime=0);rg=gzip.compress(rup,compresslevel=9,mtime=0)
     pathlib.Path(f'h3-d4m0-case-{i}.drat.gz').write_bytes(dg);pathlib.Path(f'h3-d4m0-case-{i}.rup.gz').write_bytes(rg)
     a.update(drat_sha=H(raw),drat_gzip_sha=H(dg),rup_sha=H(rup),gzip_sha=H(rg),rup_additions=len(rup.splitlines()))
     pathlib.Path(stem+'.rup').write_bytes(rup)
     z=subprocess.run(['./rank_rup_monotone_fast',stem+'.cnf',stem+'.rup'],check=True,capture_output=True,text=True);assert 'RUP PASS' in z.stdout or 'BASE UP PASS' in z.stdout;a['rup_verifier']=z.stdout.strip()
    elif ans:
     pathlib.Path(f'h3-d4m0-case-{i}.model.json').write_text(json.dumps(s.get_model()))
   if a['status']!='UNSAT':
    out.append(a);p.write_text(json.dumps(out,separators=(',',':')));done.add(i);del C[N:]
    print('NOT CERTIFIED',i,a['status'],a.get('stats'),flush=True);continue
   subprocess.run(['./rank_rup_backwards_extract',stem+'.cnf',stem+'.rup',stem+'.coreids',stem+'.core.rup'],check=True,capture_output=True,text=True)
   proof=pathlib.Path(stem+'.core.rup').read_text();used=set(map(int,open(stem+'.coreids')));n=0
   for j,c in enumerate(C):
    if any(x in A for x in c):continue
    if n in used:
     todo.extend(-x for x in c if -x in A);ss.append((n,j,tuple(x for x in c if -x not in A)))
     if j>=N:qids.add(j-N)
    n+=1
   assert len(ss)==len(used)
  while todo:
   x=todo.pop()
   if x in seen:continue
   seen.add(x);j=reason[x]
   if j>=N:qids.add(j-N)
   todo.extend(-y for y in C[j] if y!=x)
  trace=[(x,reason[x]) for x in order if x in seen];A0=set()
  for x,j in trace:
   assert (j<N or j-N in qids) and x not in A0 and -x not in A0 and x in C[j] and all(y==x or -y in A0 for y in C[j]);A0.add(x)
  for nr,j,c in ss:
   assert j<N or j-N in qids;assert not any(x in A0 for x in C[j]) and tuple(x for x in C[j] if -x not in A0)==c
  f=r/'compact.cnf';f.write_text('p cnf 188461 %d\n'%len(ss)+''.join(' '.join(map(str,c))+' 0\n' for nr,j,c in ss));g=r/'compact.rup';g.write_text(proof)
  z=subprocess.run(['./rank_rup_monotone_fast',str(f),str(g)],check=True,capture_output=True,text=True);assert 'RUP PASS' in z.stdout or 'BASE UP PASS' in z.stdout
 qcore=[Q[j] for j in sorted(qids)];n0=len(covered);count=apply(qcore);assert i in covered
 a.update(qids=sorted(qids),qcore=qcore,trace=trace,rows=ss,core_rup=proof,core_verifier=z.stdout.strip(),new_covered=len(covered)-n0,global_covered=len(covered))
 out.append(a);p.write_text(json.dumps(out,separators=(',',':')));done.add(i);del C[N:]
 print('CERT',i,a['status'],'qcore',len(qcore),'trace',len(trace),'rows',len(ss),'rup',len(proof.splitlines()),'new',len(covered)-n0,'total',len(covered),'elapsed',round(time.time()-t,2),flush=True)
print('DONE',len(out),'covered',len(covered),'of',len(cases),flush=True)
