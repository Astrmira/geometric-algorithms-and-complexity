import json,sys,hashlib,collections,itertools,time
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R)
# Full homogeneous chart, raw-only.
B={}
for r in R:
 v=sum(1<<i for i in r)
 while v:
  j=v.bit_length()-1
  if j in B:v^=B[j]
  else:B[j]=v;break
A=[];d=0
for i in range(N):
 if i not in B:A.append(1<<d);d+=1;continue
 v=B[i]^(1<<i);q=0
 while v:
  bit=v&-v;q^=A[bit.bit_length()-1];v^=bit
 A.append(q)
assert d+len(B)==N and all(A[i]^A[j]^A[k]==0 for i,j,k in R)
cnt=collections.Counter(A);s=len(cnt)-(0 in cnt);cost={v:(n,0) for v,n in cnt.items() if v};constant=cnt[0]
planes={tuple(sorted(A[i] for i in r)) for r in R if all(A[i] for i in r)}
def components(cost,planes):
 P={v:v for v in cost}
 def find(v):
  while P[v]!=v:P[v]=P[P[v]];v=P[v]
  return v
 for r in planes:
  u=find(r[0])
  for x in r[1:]:P[find(x)]=u
 C=collections.defaultdict(dict);G=collections.defaultdict(set)
 for v,w in cost.items():C[find(v)][v]=w
 for r in planes:G[find(r[0])].add(r)
 return [(C[k],G[k]) for k in sorted(C)]
def basis(cost,planes):
 S=sorted(cost);idx={v:i for i,v in enumerate(S)};B={};out=[]
 for p in sorted(planes):
  v=sum(1<<idx[x] for x in p)
  while v:
   j=v.bit_length()-1
   if j in B:v^=B[j]
   else:B[j]=v;out.append(p);break
 return out
def rank(vs):
 p={}
 for x in vs:
  while x:
   j=x.bit_length()-1
   if j in p:x^=p[j]
   else:p[j]=x;break
 return len(p)
initial=components(cost,planes);stats=[]
for c,p in initial:
 r=len(basis(c,p));assert r+rank(c)==len(c);stats.append((len(c),r,2*r-len(c)+1))
assert sum(x[0]-x[1] for x in stats)==d
print('raw',N,'d',d,'s',s,'c',len(initial),'b_total',sum(x[2] for x in stats),'largest_component',max(stats),'max_b',max(x[2] for x in stats),'component_types',collections.Counter(stats).most_common(12),flush=True)
trace=collections.Counter();records=[];maxwidth=0
INF=10*N
def direct(c,p):
 import heapq
 global maxwidth
 fs={x:[0 if m.bit_count()%2==0 else INF for m in range(8)] for x in basis(c,p)}
 fs.update({(v,):list(w) for v,w in c.items()});remaining=set(c);history=[];constant=0;mx=0
 inc={v:set() for v in c}
 for sc in fs:
  for v in sc:inc[v].add(sc)
 heap=[];ver={v:0 for v in c}
 def push(v):
  if v not in remaining:return
  nb=set(x for sc in inc[v] for x in sc)-{v};ver[v]+=1;heapq.heappush(heap,(len(nb),len(inc[v]),v,ver[v]))
 for v in c:push(v)
 while remaining:
  while True:
   ndeg,nfac,v,z=heapq.heappop(heap)
   if v in remaining and ver[v]==z:break
  touch=sorted(inc[v]);nb=tuple(sorted(set(x for sc in touch for x in sc)-{v}));mx=max(mx,len(nb));assert len(nb)==ndeg
  if len(nb)>12:return None
  pos={j:k for k,j in enumerate(nb)};out=[];choice=[]
  for m in range(1<<len(nb)):
   w=[sum(fs[sc][sum((z if j==v else m>>pos[j]&1)<<k for k,j in enumerate(sc))] for sc in touch) for z in (0,1)]
   q=int(w[1]<w[0]);out.append(w[q]);choice.append(q)
  for sc in touch:
   del fs[sc]
   for j in sc:inc[j].remove(sc)
  if nb:
   if nb in fs:fs[nb]=[x+y for x,y in zip(out,fs[nb])]
   else:
    fs[nb]=out
    for j in nb:inc[j].add(nb)
  else:constant+=out[0]
  history.append((v,nb,choice));remaining.remove(v)
  for j in nb:push(j)
 y={}
 for v,nb,choice in reversed(history):y[v]=choice[sum(y[j]<<k for k,j in enumerate(nb))]
 assert sum(c[v][y[v]] for v in c)==constant and all(y[i]^y[j]^y[k]==0 for i,j,k in p)
 maxwidth=max(maxwidth,mx);trace['direct']+=1;return constant,y
def solve(c,p,depth=0):
 # Structural geometry-only recursion, full period hub if strong actual m; otherwise exact direct DP.
 assert depth<=8
 if not c:return 0,{}
 r=len(basis(c,p));b=2*r-len(c)+1
 # Prioritize fast direct solver for small components and sparse relation geometry.
 if b<=32 or len(c)<=64:
  x=direct(c,p)
  if x is not None:return x
 S=set(c);h=None;m=0
 # Exact collision counts from complete actual full plane bank: each plane incident to h is one pair
 # if all dependencies included; full ternary closure is extracted by hash scan only on candidate h.
 # For period use actual plane degree as candidate ordering, compute actual collision on top 32; if
 # no strong candidate, direct solver or UNKNOWN; not guaranteed max on incomplete row bank.
 deg=collections.Counter(v for r in p for v in r)
 for v in sorted(S,key=lambda v:(-deg[v],v))[:32]:
  q=sum(v^w in S for w in S)//2
  if q>m:m=q;h=v
 if h is None or m*4<len(S) or depth==8:
  return direct(c,p)
 trace['hub']+=1;trace['max_hub_depth']=max(trace['max_hub_depth'],depth+1)
 j=h.bit_length()-1;proj={v:v^h if v>>j&1 else v for v in c}
 qq={tuple(sorted(proj[v] for v in t)) for t in p if all(proj[v] for v in t)}
 best=None
 for z in (0,1):
  cc={};const=0
  for v,(a,b) in c.items():
   u=proj[v];swap=(v>>j&1)&z
   if not u:const+=(a,b)[swap]
   else:
    x,y=(b,a) if swap else (a,b);g,k=cc.get(u,(0,0));cc[u]=(g+x,k+y)
  y={};w=const
  for c1,p1 in components(cc,qq):
   res=solve(c1,p1,depth+1)
   if res is None:return None
   k,y0=res;w+=k;y.update(y0)
  out={v:(y.get(proj[v],0)^((v>>j&1)&z)) for v in c}
  assert sum(c[v][out[v]] for v in c)==w and all(out[i]^out[j]^out[k]==0 for i,j,k in p)
  if best is None or w<best[0]:best=(w,out)
 return best
Y={};W=constant;failed=[]
for i,(c,p) in enumerate(initial):
 r=solve(c,p)
 if r is None:failed.append({'component':i,'stats':stats[i]});continue
 w,y=r;Y.update(y);W+=w
 if (i+1)%500==0:print('progress',i+1,'/',len(initial),'unknown',len(failed),flush=True)
rec={'scope':'raw-only component split, exact complete actual ternary basis min weight with measured period candidate branches and width cap12; unknown on failed comp','raw_sha256':hashlib.sha256(raw).hexdigest(),'N':N,'d':d,'s':s,'component_count':len(initial),'max_component_b':max(x[2] for x in stats),'component_stats':stats,'trace':dict(trace),'maxwidth':maxwidth,'failed_components':failed}
if not failed:
 x=[1^(Y[v] if v else 0) for v in A];assert sum(x)==W and all(sum(x[j] for j in r)%2==1 for r in R)
 rec.update({'W':W,'Q3':(3*W-N)//2,'word_sha256':hashlib.sha256(bytes(x)).hexdigest(),'word':x})
open(sys.argv[2],'w').write(json.dumps(rec,indent=2)+'\n');print({k:v for k,v in rec.items() if k not in ('word','component_stats')},flush=True)
