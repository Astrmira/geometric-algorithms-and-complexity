import json,struct,sys,hashlib,collections,itertools,time
from fractions import Fraction as F
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R)
assert hashlib.sha256(raw).hexdigest()=='245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e'
alias=json.load(open(sys.argv[2]));bb=open(sys.argv[3],'rb').read();k,w=struct.unpack_from('<II',bb);B=8*w;D=[int.from_bytes(bb[8+i*B:8+(i+1)*B],'little') for i in range(k)]
a0=[D[i] if i>=0 else 0 for i,z in alias['read']];s0=[z for i,z in alias['read']]
p=json.load(open(sys.argv[4]));un=[(int(a['U'][0],16),1-a['phase'],2*F(a['t'])) for a in p['records'][0]['certificate_atoms'] if len(a['U'])==1];m=len(un);assert m==144 and min(x[2] for x in un)==144
# Pin equation elimination, tracking RHS as affine function of all proposed violation bits.
basis={};deps=[]
for i,(v,z,weight) in enumerate(un):
 mask=1<<i
 while v:
  j=v.bit_length()-1
  if j in basis:u,t,b=basis[j];v^=u;z^=t;mask^=b
  else:basis[j]=(v,z,mask);break
 if not v:assert z==0;deps.append(mask)
assert len(basis)==141 and len(deps)==3
aa=[];off=[];pm=[]
for v,z in zip(a0,s0):
 mask=0
 for j,(u,b,t) in sorted(basis.items(),reverse=True):
  if v>>j&1:v^=u;z^=b;mask^=t
 aa.append(v);off.append(z);pm.append(mask)
assert all(aa[i]^aa[j]^aa[k]==0 and off[i]^off[j]^off[k]==1 for i,j,k in R)
norm=sorted(set(aa)-{0});ix={a:i for i,a in enumerate(norm)};s=len(norm);assert s==531
planes=sorted({tuple(sorted(ix[aa[i]] for i in row)) for row in R if all(aa[i] for i in row)});assert len(planes)==224
def rank(xs):
 b={}
 for v in xs:
  while v:
   j=v.bit_length()-1
   if j in b:v^=b[j]
   else:b[j]=v;break
 return len(b)
assert rank(norm)==307 and rank(sum(1<<v for v in row) for row in planes)==224
# Aggregate actual physical multiplicities including pin-dependent offsets. No target data.
counts=collections.Counter((ix.get(a,-1),z,t) for a,z,t in zip(aa,off,pm))
# Precompute elimination scopes and code maps, exact Boolean XOR factor tables.
scopes=set(planes)|{(i,) for i in range(s)};remain=set(range(s));order=[];maxw=0
while remain:
 inc=collections.defaultdict(list)
 for sc in scopes:
  for i in sc:inc[i].append(sc)
 v=min(remain,key=lambda j:(len(set(q for sc in inc[j] for q in sc)-{j}),len(inc[j]),j))
 touch=sorted(inc[v]);nb=tuple(sorted(set(j for sc in touch for j in sc)-{v}));maxw=max(maxw,len(nb));assert len(nb)<=3
 mp={j:k for k,j in enumerate(nb)}
 maps=[[[sum((z if j==v else (a>>mp[j]&1))<<k for k,j in enumerate(sc)) for sc in touch] for z in (0,1)] for a in range(1<<len(nb))]
 for sc in touch:scopes.remove(sc)
 merge=nb in scopes
 if nb:scopes.add(nb)
 order.append((v,touch,nb,maps,merge));remain.remove(v)
assert maxw<=3
INF=N+1
def solve(mask,backfill=False):
 assert all((mask&d).bit_count()%2==0 for d in deps)
 c=[[0,0] for _ in norm];fixed=0
 for (i,z,t),mult in counts.items():
  v=z^((t&mask).bit_count()%2)
  if i<0:fixed+=mult*v
  else:c[i][0]+=mult*v;c[i][1]+=mult*(1-v)
 fs={p:[0 if a.bit_count()%2==0 else INF for a in range(8)] for p in planes}
 fs.update({(i,):a for i,a in enumerate(c)})
 hist=[]
 for v,touch,nb,maps,merge in order:
  ff=[fs.pop(sc) for sc in touch];out=[];choice=[]
  for codes in maps:
   w=[sum(f[j] for f,j in zip(ff,a)) for a in codes]
   z=int(w[1]<w[0]);out.append(w[z]);choice.append(z)
  if nb:
   if merge:out=[a+b for a,b in zip(out,fs[nb])]
   fs[nb]=out
  else:fixed+=out[0]
  if backfill:hist.append((v,nb,choice))
 assert not fs and fixed<=N
 if backfill:
  y={}
  for v,nb,choice in reversed(hist):y[v]=choice[sum(y[j]<<k for k,j in enumerate(nb))]
  x=[(y[ix[a]] if a else 0)^z^((t&mask).bit_count()%2) for a,z,t in zip(aa,off,pm)]
  assert sum(x)==fixed and all(sum(x[i] for i in row)%2==1 for row in R)
  q=sum(sum(x[i] for i in row)==3 for row in R);assert 3*sum(x)==N+2*q
  return fixed,x
 return fixed
start=time.monotonic();w0=solve(0);best=w0;bm=0;print('baseline',w0,'Q3',(3*w0-N)//2,'width',maxw,'groups',len(counts),flush=True)
# Every violation costs its certified positive indicator weight in 4Q3.
# Enumerate only patterns with certificate lower <= current incumbent; dynamic pruning.
weights=[v[2] for v in un];idx=sorted(range(m),key=lambda i:(weights[i],i));tested=0;inconsistent=0;hist=collections.Counter();results=[]
def scan(start,mask,cost,depth):
 global tested,inconsistent,best,bm
 if depth:
  if any((mask&d).bit_count()%2 for d in deps):inconsistent+=1
  else:
   w=solve(mask);tested+=1;hist[depth]+=1;results.append([hex(mask),str(cost),w])
   if w<best:best=w;bm=mask;print('new best',depth,w,'Q3',(3*w-N)//2,flush=True)
 for j in range(start,m):
  i=idx[j];new=cost+weights[i]
  if new>2*(3*best-N):break
  scan(j+1,mask|(1<<i),new,depth+1)
 if tested>100000:raise RuntimeError('pattern cap')
scan(0,0,F(0),0)
w,x=solve(bm,True);assert w==best
output={'scope':'exact full GF2 odd chart optimum via certified unary penalty threshold, exhaustive consistent violation patterns, complete actual ternary relation kernel and exact unary weight DP; not arbitrary legal gap','baseline_W':w0,'min_W':w,'min_Q3':(3*w-N)//2,'pattern_count':tested,'inconsistent_prefixes':inconsistent,'depth_hist':dict(hist),'best_pattern':hex(bm),'width':maxw,'word_sha256':hashlib.sha256(bytes(x)).hexdigest(),'word':x,'pattern_results':results,'seconds':time.monotonic()-start}
print({k:v for k,v in output.items() if k not in ('word','pattern_results')},flush=True)
open(sys.argv[5],'w').write(json.dumps(output,indent=2)+'\n')
