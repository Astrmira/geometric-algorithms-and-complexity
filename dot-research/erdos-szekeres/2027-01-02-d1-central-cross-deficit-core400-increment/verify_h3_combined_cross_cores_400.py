#!/usr/bin/env python3
"""Independent original-row forward proof replay and exact combined δ4 coverage."""
import pathlib,json,hashlib,subprocess,tempfile,sys,collections
import central_h3_reduced_rank as G
P={p:i+1 for i,p in enumerate(G.pts)}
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
base=pathlib.Path('central-h3-reduced-0-6-light.cnf')
if not base.exists():
 nv,C,_,_,_=G.generate(False,0,6)
 with base.open('w') as f:
  print('p cnf',nv,len(C),file=f)
  for c in C:print(*c,0,file=f)
raw=base.read_bytes();assert hashlib.sha256(raw).hexdigest()=='3b46cccd2bbccdceba4b3c41e23d27503eb44a5acd628e764004e18f0b2930d9'
C=[tuple(map(int,l.split()[:-1])) for l in raw.splitlines()[1:]];N=len(C);assert N==1042762;del raw
files=sys.argv[1:] or ['h3-d3-compact-cores-0-50.json','h3-cross-deficit-cores-final300.json','h3-d4-adaptive-cores-first50.json']
cores=[]
for f in files:
 for a in json.load(open(f)):
  if 'status' in a and a['status'] not in ('UNSAT','BCP'):continue
  cores.append(a)
totalunits=totalrows=totalrup=0;checks=[]
with tempfile.TemporaryDirectory(prefix='h3-replay-combined-cores-',dir='.') as r:
 p=pathlib.Path(r)/'compact.cnf';q=pathlib.Path(r)/'compact.rup'
 for a in cores:
  i=a['id'];r0=a.get('case')
  if r0 is None:assert i in res;r0=cases[i]
  Q=restrict(r0);idx=a['qids'];assert idx==sorted(set(idx)) and [list(Q[j]) for j in idx]==a['qcore']
  if 'restrictions' in a:assert [list(c) for c in Q]==a['restrictions']
  active=set(idx)
  def row(j):
   assert 0<=j<N+len(Q)
   if j<N:return C[j]
   assert j-N in active;return Q[j-N]
  V=set()
  for x,j in a['trace']:
   c=row(j);assert x and x not in V and -x not in V and x in c and all(y==x or -y in V for y in c);V.add(x);totalunits+=1
  R=[]
  for nr,j,c0 in a['rows']:
   c=row(j);assert not any(x in V for x in c) and [x for x in c if -x not in V]==c0
   R.append(c0);totalrows+=1
  p.write_text('p cnf 188461 %d\n'%len(R)+''.join(' '.join(map(str,c))+' 0\n' for c in R))
  q.write_text(a['core_rup']);totalrup+=len(a['core_rup'].splitlines())
  z=subprocess.run(['./rank_rup_monotone_fast',str(p),str(q)],check=True,capture_output=True,text=True);assert 'RUP PASS' in z.stdout or 'BASE UP PASS' in z.stdout
  checks.append((r0,z.stdout.strip()))
print('FORWARD ORIGINAL CORE PASS',len(cores),totalunits,totalrows,totalrup,flush=True)
norm=lambda c:tuple(sorted(c));ids={}
def mask(Q):
 r=0
 for c in Q:
  c=norm(c)
  if c not in ids:ids[c]=len(ids)
  r|=1<<ids[c]
 return r
K=[mask(a['qcore']) for a in cores]
tr={i:G.T.index(sum(1<<(3*(z%3)+z//3) for z in range(9) if t>>z&1)) for i,t in enumerate(G.T)}
def trans(m):return sum(1<<tr[i] for i in range(20) if m>>i&1)
def swap(r):A,B,Z,M,O=r;return trans(B),trans(A),trans(Z),trans(M),trans(O)
def covered(r,mirror=True):
 p=mask(restrict(r));q=mask(restrict(swap(r))) if mirror else 0
 return any(p&k==k or (mirror and q&k==k) for k in K)
h3=sum(covered(cases[i],False) for i in res)
banks={}
for f in ['central-h3-deficit4-prop.out','central-h3-deficit4-crossing-v4.out','central-h3-deficit4-crossing-v6r.out','central-h3-deficit4-endpoint-dichotomy.out','central-h3-deficit4-rank-prop-endpoint.out','central-h3-deficit4-endpoint-order-v8.out']:
 p=pathlib.Path(f);data=p.read_text().splitlines();assert data[-1].startswith(('RANK PROP','ORDER SCREEN','ENDPOINT DICHOTOMY'))
 rows=set(tuple(map(int,l.split()[1:])) for l in data if l.startswith('case '));assert set(rows)=={swap(r) for r in rows};banks[f]=rows
R={}
for f,rows in banks.items():
 rem=sorted(r for r in rows if not covered(r))
 R[f]={'input':len(rows),'excluded':len(rows)-len(rem),'remaining':len(rem)}
B=banks['central-h3-deficit4-rank-prop-endpoint.out']&banks['central-h3-deficit4-endpoint-order-v8.out']&banks['central-h3-deficit4-crossing-v6r.out']
rem=sorted(r for r in B if not covered(r));assert set(rem)=={swap(r) for r in rem}
reps=sum(r<=swap(r) for r in rem)
pathlib.Path('central-h3-deficit4-combined-core-residual-400.out').write_text(''.join('case '+' '.join(map(str,r))+'\n' for r in rem))
report=dict(cores=len(cores),unit_reasons=totalunits,original_rows=totalrows,core_rup_additions=totalrup,delta3_covered=h3,delta4=R,combined={'intersection_before_cores':len(B),'remaining':len(rem),'mirror_reps':reps,'sha':hashlib.sha256(pathlib.Path('central-h3-deficit4-combined-core-residual-400.out').read_bytes()).hexdigest()})
pathlib.Path('h3-combined-cores-forward-result-400.json').write_text(json.dumps(report,indent=2));print(json.dumps(report,indent=2))
