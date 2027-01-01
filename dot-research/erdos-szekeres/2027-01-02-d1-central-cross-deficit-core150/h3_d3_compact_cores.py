#!/usr/bin/env python3
"""Proof-guided projection of actual category restrictions, independently checked."""
import pathlib,json,hashlib,subprocess,sys,time
import central_h3_reduced_rank as G
P={p:i+1 for i,p in enumerate(G.pts)}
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
m=json.load(open('central-h3-deficit3-bridge-optional.json'));cases=m['cases'];res=m['residualIds'];assert len(res)==1858
allQ={i:set(map(norm,restrict(cases[i]))) for i in res}
p=pathlib.Path('central-h3-reduced-0-6-light.cnf');s=p.read_text().splitlines();C=[tuple(map(int,l.split()[:-1])) for l in s[1:]];N=len(C);del s
rows=json.load(open('h3-d3-batch-0-100.json'));assert len(rows)==100 and all(a['status']=='UNSAT' for a in rows)
lo=int(sys.argv[1]);hi=min(100,int(sys.argv[2]));out=[];covered=set();t=time.time();name=f'h3-d3-compact-cores-{lo}-{hi}'
H=lambda b:hashlib.sha256(b).hexdigest()
for a in rows[lo:hi]:
 i=a['id'];Q=list(map(tuple,a['restrictions']));assert Q==restrict(cases[i])
 stem=f'h3-d3-case-{i}';C.extend(Q)
 assert H(pathlib.Path(stem+'.cnf').read_bytes())==a['cnf_sha'] and H(pathlib.Path(stem+'.units').read_bytes())==a['units_sha']
 r=subprocess.run(['./rank_rup_backwards_extract',stem+'.cnf',stem+'.drat',stem+'.coreids',stem+'.core.rup'],check=True,capture_output=True,text=True)
 # Assignment from recorded full deterministic witness.
 A=set();reason={};order=[]
 for l in open(stem+'.units'):
  x,j=map(int,l.split());assert x and x not in A and -x not in A and x in C[j] and all(y==x or -y in A for y in C[j])
  A.add(x);reason[x]=j;order.append(x)
 used=set(map(int,open(stem+'.coreids')));todo=[];n=0;ss=[];qids=set()
 for j,c in enumerate(C):
  if any(x in A for x in c):continue
  if n in used:
   todo.extend(-x for x in c if -x in A);ss.append((n,j,tuple(x for x in c if -x not in A)))
   if j>=N:qids.add(j-N)
  n+=1
 assert len(ss)==len(used)
 seen=set()
 while todo:
  x=todo.pop()
  if x in seen:continue
  seen.add(x);j=reason[x]
  if j>=N:qids.add(j-N)
  todo.extend(-y for y in C[j] if y!=x)
 trace=[(x,reason[x]) for x in order if x in seen]
 # Independent restricted direct verification, with only actual Q core clauses.
 A0=set()
 for x,j in trace:
  assert (j<N or j-N in qids) and x not in A0 and -x not in A0 and x in C[j] and all(y==x or -y in A0 for y in C[j])
  A0.add(x)
 for n,j,c in ss:
  assert j<N or j-N in qids
  assert not any(x in A0 for x in C[j]) and tuple(x for x in C[j] if -x not in A0)==c
 # Forward replay using only the selected derived rows and extracted prior additions.
 p=pathlib.Path(stem+'.compact.cnf')
 with p.open('w') as f:
  print('p cnf',188461,len(ss),file=f)
  for n,j,c in ss:print(*c,0,file=f)
 z=subprocess.run(['./rank_rup_monotone_fast',str(p),stem+'.core.rup'],check=True,capture_output=True,text=True);assert 'RUP PASS' in z.stdout or 'BASE UP PASS' in z.stdout
 qcore=[Q[j] for j in sorted(qids)];need=set(map(norm,qcore));cov=[j for j,q in allQ.items() if need<=q];assert i in cov
 covered.update(cov)
 cert=dict(id=i,qids=sorted(qids),qcore=qcore,trace=trace,rows=ss,core_rup=pathlib.Path(stem+'.core.rup').read_text(),verifier=z.stdout.strip(),covered=cov)
 out.append(cert);pathlib.Path(name+'.json').write_text(json.dumps(out,separators=(',',':')))
 print(i,'Qcore',len(qcore),'trace',len(trace),'rows',len(ss),'covers',len(cov),'cumulative',len(covered),'elapsed',round(time.time()-t,2),flush=True)
 del C[N:]
print('TOTAL COVER',len(covered),'from',len(out),flush=True)
