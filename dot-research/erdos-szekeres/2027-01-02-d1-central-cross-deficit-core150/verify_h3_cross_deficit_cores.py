#!/usr/bin/env python3
"""Forward independent core verifier. Never invokes discovery/backward extraction/solver."""
import pathlib,json,hashlib,subprocess,tempfile,sys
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
files=sys.argv[1:] or ['h3-d3-compact-cores-0-50.json','h3-cross-deficit-cores-first100.json']
cores=[]
for f in files:cores+=json.load(open(f))
assert len({a['id'] for a in cores})==len(cores)
totalunits=totalrows=totalrup=0;checks=[]
with tempfile.TemporaryDirectory(prefix='h3-replay-cores-',dir='.') as r:
 p=pathlib.Path(r)/'compact.cnf';q=pathlib.Path(r)/'compact.rup'
 for a in cores:
  i=a['id'];assert i in res;Q=restrict(cases[i]);idx=a['qids'];assert idx==sorted(set(idx)) and [list(Q[j]) for j in idx]==a['qcore']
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
  checks.append((i,z.stdout.strip()))
print('FORWARD ORIGINAL CORE PASS',len(cores),totalunits,totalrows,totalrup,flush=True)
# Independently exact set containment via packed clause membership.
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
def covered(r,mirror):
 p=mask(restrict(r));q=mask(restrict(swap(r))) if mirror else 0
 return any(p&k==k or (mirror and q&k==k) for k in K)
h3=sum(covered(cases[i],False) for i in res)
R={}
for f in ['central-h3-deficit4-prop.out','central-h3-deficit4-crossing-v4.out']:
 p=pathlib.Path(f)
 if not p.exists():continue
 data=p.read_text().splitlines();assert data[-1].startswith(('RANK PROP','ORDER SCREEN'))
 rows=[tuple(map(int,l.split()[1:])) for l in data if l.startswith('case ')]
 assert len(rows)==len(set(rows)) and set(rows)=={swap(r) for r in rows}
 rem=[r for r in rows if not covered(r,True)]
 R[f]={'input':len(rows),'excluded':len(rows)-len(rem),'remaining':len(rem)}
 pathlib.Path(f+'.core-residual').write_text(''.join('case '+' '.join(map(str,r))+'\n' for r in rem))
report=dict(cores=len(cores),unit_reasons=totalunits,original_rows=totalrows,core_rup_additions=totalrup,delta3_covered=h3,delta4=R)
pathlib.Path('h3-cross-cores-forward-result.json').write_text(json.dumps(report,indent=2));print(json.dumps(report,indent=2))
