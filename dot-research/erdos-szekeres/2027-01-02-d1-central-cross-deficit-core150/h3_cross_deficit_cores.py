#!/usr/bin/env python3
"""Extract exact original-base restrictions supporting RUP proofs.
A proof transfers to any occupancy category (any deficit) containing that Qcore."""
import pathlib,json,hashlib,subprocess,sys,time,gzip,tempfile,glob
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
m=json.load(open('central-h3-deficit3-bridge-optional.json'));cases=m['cases'];res=m['residualIds'];assert len(res)==1858
m4=[tuple(map(int,l.split()[1:])) for l in open('central-h3-deficit4-prop.out') if l.startswith('case ')]
assert len(m4)==109347
tr={i:G.T.index(sum(1<<(3*(z%3)+z//3) for z in range(9) if t>>z&1)) for i,t in enumerate(G.T)}
def trans(m):return sum(1<<tr[i] for i in range(20) if m>>i&1)
def swap(r):A,B,Z,M,O=r;return trans(B),trans(A),trans(Z),trans(M),trans(O)
assert set(m4)=={swap(r) for r in m4}
ids={};defn=[]
def bitmask(Q):
 b=0
 for c in Q:
  c=norm(c)
  if c not in ids:ids[c]=len(defn);defn.append(c)
  b|=1<<ids[c]
 return b
Q3={i:bitmask(restrict(cases[i])) for i in res}
Q4=[(bitmask(restrict(r)),bitmask(restrict(swap(r)))) for r in m4]
covered3=set();covered4=set();cores=[]
def apply(q):
 b=bitmask(q)
 for i,s in Q3.items():
  if s&b==b:covered3.add(i)
 for i,(s,t) in enumerate(Q4):
  if s&b==b or t&b==b:covered4.add(i)
for a in json.load(open('h3-d3-compact-cores-0-50.json')):
 apply(a['qcore'])
print('INITIAL COVER',len(covered3),len(covered4),flush=True)
out=pathlib.Path('h3-cross-deficit-cores.json')
if out.exists():
 cores=json.loads(out.read_text())
 for a in cores:apply(a['qcore'])
 print('RESUMED',len(cores),len(covered3),len(covered4),flush=True)
p=pathlib.Path('central-h3-reduced-0-6-light.cnf');s=p.read_text().splitlines();C=[tuple(map(int,l.split()[:-1])) for l in s[1:]];N=len(C);del s
rows={}
for f in glob.glob('h3-d3-stream-*.json'):
 try:z=json.load(open(f))
 except json.JSONDecodeError:continue
 for a in z:
  if a['status'] in ('UNSAT','BCP'):rows[a['id']]=a
todo=sorted(rows.values(),key=lambda z:(z.get('rup_additions',0),z['units_count'],z['id']))
limit=int(sys.argv[1]);t=time.time();count=0
for a in todo:
 i=a['id']
 if i in covered3:continue
 Q=restrict(cases[i]);assert Q==list(map(tuple,a['restrictions']));C.extend(Q)
 with tempfile.TemporaryDirectory(prefix='h3-cross-core-',dir='.') as tmp:
  r=pathlib.Path(tmp);p=r/'restrictions'
  p.write_text('1\n%d %d\n'%(i,len(Q))+''.join(' '.join(map(str,c))+' 0\n' for c in Q))
  prefix=str(r/'case-');stem=prefix+str(i)
  subprocess.run(['./h3_branch_reduce','central-h3-reduced-0-6-light.cnf',str(p),prefix],check=True,capture_output=True,text=True)
  u=pathlib.Path(stem+'.units').read_bytes();assert H(u)==a['units_sha']
  A=set();reason={};order=[];conf=None
  for l in u.splitlines():
   x,j=map(int,l.split())
   if not x:
    assert all(-y in A for y in C[j]);conf=j;break
   assert x not in A and -x not in A and x in C[j] and all(y==x or -y in A for y in C[j])
   A.add(x);reason[x]=j;order.append(x)
  seen=set();qids=set();ss=[];todo0=[]
  if conf is not None:
   assert a['status']=='BCP'
   if conf>=N:qids.add(conf-N)
   todo0.extend(-x for x in C[conf]);proof='0\n';ss=[(0,conf,())]
  else:
   assert a['status']=='UNSAT'
   b=pathlib.Path(stem+'.cnf').read_bytes();assert H(b)==a['cnf_sha']
   raw=gzip.decompress(pathlib.Path(f'h3-d3-case-{i}.rup.gz').read_bytes());assert H(raw)==a['rup_sha']
   pathlib.Path(stem+'.rup').write_bytes(raw)
   subprocess.run(['./rank_rup_backwards_extract',stem+'.cnf',stem+'.rup',stem+'.coreids',stem+'.core.rup'],check=True,capture_output=True,text=True)
   proof=pathlib.Path(stem+'.core.rup').read_text()
   used=set(map(int,open(stem+'.coreids')));n=0
   for j,c in enumerate(C):
    if any(x in A for x in c):continue
    if n in used:
     todo0.extend(-x for x in c if -x in A);ss.append((n,j,tuple(x for x in c if -x not in A)))
     if j>=N:qids.add(j-N)
    n+=1
   assert len(ss)==len(used)
  while todo0:
   x=todo0.pop()
   if x in seen:continue
   seen.add(x);j=reason[x]
   if j>=N:qids.add(j-N)
   todo0.extend(-y for y in C[j] if y!=x)
  trace=[(x,reason[x]) for x in order if x in seen]
  A0=set()
  for x,j in trace:
   assert (j<N or j-N in qids) and x not in A0 and -x not in A0 and x in C[j] and all(y==x or -y in A0 for y in C[j])
   A0.add(x)
  for n,j,c in ss:
   assert j<N or j-N in qids
   assert not any(x in A0 for x in C[j]) and tuple(x for x in C[j] if -x not in A0)==c
  p=r/'compact.cnf';p.write_text('p cnf 188461 %d\n'%len(ss)+''.join(' '.join(map(str,c))+' 0\n' for n,j,c in ss))
  q=r/'compact.rup';q.write_text(proof)
  z=subprocess.run(['./rank_rup_monotone_fast',str(p),str(q)],check=True,capture_output=True,text=True);assert 'RUP PASS' in z.stdout or 'BASE UP PASS' in z.stdout
 qcore=[Q[j] for j in sorted(qids)];c0,c1=len(covered3),len(covered4);apply(qcore);assert i in covered3
 cert=dict(id=i,qids=sorted(qids),qcore=qcore,trace=trace,rows=ss,core_rup=proof,verifier=z.stdout.strip(),new3=len(covered3)-c0,new4=len(covered4)-c1,total3=len(covered3),total4=len(covered4))
 cores.append(cert);out.write_text(json.dumps(cores,separators=(',',':')))
 count+=1;print(i,'Qcore',len(qcore),'trace',len(trace),'rows',len(ss),'delta3+',len(covered3)-c0,'delta4+',len(covered4)-c1,'TOTAL',len(covered3),len(covered4),'elapsed',round(time.time()-t,2),flush=True)
 del C[N:]
 if count>=limit:break
print('DONE',count,len(covered3),len(covered4),flush=True)
