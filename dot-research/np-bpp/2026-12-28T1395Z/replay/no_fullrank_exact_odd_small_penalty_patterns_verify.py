# Independent bounded-pattern audit: enumerate all singleton/pairs from exact mass bound,
# reconstruct pin system across all candidate RHS simultaneously, tensorized min-fill DP.
import json,struct,collections,itertools,sys,hashlib
import numpy as np
from fractions import Fraction
raw=open(sys.argv[1],'rb').read();assert hashlib.sha256(raw).hexdigest()=='245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e'
rows=json.loads(raw)['rows'];N=len(rows);aliases=json.load(open(sys.argv[2]))['read']
b=open(sys.argv[3],'rb').read();n,words=struct.unpack_from('<II',b);w=words*8;D=[int.from_bytes(b[8+i*w:8+(i+1)*w],'little') for i in range(n)]
a=[D[j] if j>=0 else 0 for j,o in aliases];o=[t for j,t in aliases]
cert=json.load(open(sys.argv[4]));result=json.load(open(sys.argv[5]));W=result['min_W'];bound=2*(3*W-N)
atoms=cert['records'][0]['certificate_atoms'];pins=[(int(v['U'][0],16),1-v['phase'],2*Fraction(v['t'])) for v in atoms if len(v['U'])==1]
assert len(pins)==144 and min(v[2] for v in pins)==144 and bound==288
patterns=[0]+[1<<i for i,v in enumerate(pins) if v[2]<=bound]+[(1<<i)|(1<<j) for i,j in itertools.combinations(range(len(pins)),2) if pins[i][2]+pins[j][2]<=bound]
# Independent elimination from low pivot (opposite of proposal).
basis={};bad=0;K=len(patterns);ALL=(1<<K)-1
for i,(u,e,t) in enumerate(pins):
 v=(ALL if e else 0)^sum(1<<k for k,m in enumerate(patterns) if m>>i&1)
 while u:
  bit=u&-u
  if bit in basis:h,z=basis[bit];u^=h;v^=z
  else:basis[bit]=(u,v);break
 if not u:bad|=v
keep=[k for k in range(K) if not (bad>>k)&1];masks=[patterns[k] for k in keep];assert len(keep)==181
ps=[]
for u,e in zip(a,o):
 v=ALL if e else 0
 for bit,(h,z) in sorted(basis.items()):
  if u&bit:u^=h;v^=z
 ps.append((u,v))
assert all(ps[i][0]^ps[j][0]^ps[k][0]==0 and (ps[i][1]^ps[j][1]^ps[k][1]^ALL)&~bad==0 for i,j,k in rows)
norm=sorted(set(x for x,z in ps)-{0});idx={x:i for i,x in enumerate(norm)};assert len(norm)==531
def rank(a):
 p={}
 for u in a:
  while u:
   bit=u&-u
   if bit in p:u^=p[bit]
   else:p[bit]=u;break
 return len(p)
planes={tuple(sorted(idx[ps[i][0]] for i in r)) for r in rows if all(ps[i][0] for i in r)}
assert rank(norm)==307 and len(planes)==rank(sum(1<<i for i in p) for p in planes)==224
# Reduce each of the 181 RHS to an actual objective; parallel tensor min-sum.
m=len(keep);fixed=np.zeros(m,dtype=np.int64);un=np.zeros((len(norm),m,2),dtype=np.int64)
for (u,z),count in collections.Counter(ps).items():
 vals=np.array([z>>k&1 for k in keep],dtype=np.int64)*count
 if u==0:fixed+=vals
 else:un[idx[u],:,0]+=vals;un[idx[u],:,1]+=count-vals
INF=10*N
fac={p:np.broadcast_to(np.array([0 if v.bit_count()%2==0 else INF for v in range(8)]),(m,8)).copy() for p in planes}
fac.update({(i,):un[i] for i in range(len(norm))});remain=set(range(len(norm)));width=0
while remain:
 adjacency=collections.defaultdict(set)
 for p in fac:
  for i in p:adjacency[i].update(p)
 def score(v):
  n=adjacency[v]-{v};g=sum(b not in adjacency[a] for a,b in itertools.combinations(n,2));return (g,len(n),-v)
 v=min(remain,key=score);touch=[p for p in fac if v in p];ns=tuple(sorted(set(j for p in touch for j in p)-{v}));width=max(width,len(ns));assert len(ns)<=8
 out=[]
 for val in (0,1):
  t=np.zeros((m,1<<len(ns)),np.int64)
  for p in touch:
   ids=[sum((val if j==v else a>>ns.index(j)&1)<<k for k,j in enumerate(p)) for a in range(1<<len(ns))]
   t+=fac[p][:,ids]
  out.append(t)
 t=np.minimum(*out)
 for p in touch:del fac[p]
 if ns:fac[ns]=fac.get(ns,0)+t
 else:fixed+=t[:,0]
 remain.remove(v)
assert not fac
expect={0:result['baseline_W']};expect.update({int(mask,16):w for mask,c,w in result['pattern_results']})
assert set(expect)==set(masks) and all(int(w)==expect[mask] for mask,w in zip(masks,fixed))
assert min(fixed)==W
x=result['word'];assert len(x)==N and all(v in (0,1) for v in x) and all(sum(x[i] for i in r)%2==1 for r in rows) and sum(x)==W
assert hashlib.sha256(bytes(x)).hexdigest()==result['word_sha256']
print(json.dumps({'patterns_before_consistency':K,'consistent_patterns':m,'min_fill_width':width,'actual_min_W':int(min(fixed)),'actual_min_Q3':(3*W-N)//2,'all_pattern_minima_match':True,'word_sha256':result['word_sha256'],'scope':'independent low-pivot batched RHS and vectorized min-fill DP; exact no numerical optimization'}))
