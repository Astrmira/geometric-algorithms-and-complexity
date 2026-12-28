import json,struct,sys,hashlib,collections,itertools,time
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R)
# Construct the FULL homogeneous chart from raw row incidence only; x=1+y.
b0={}
for r in R:
 v=sum(1<<i for i in r)
 while v:
  j=v.bit_length()-1
  if j in b0:v^=b0[j]
  else:b0[j]=v;break
a=[];f=0
for i in range(N):
 if i not in b0:a.append(1<<f);f+=1;continue
 v=b0[i]^(1<<i);q=0
 while v:
  bit=v&-v;q^=a[bit.bit_length()-1];v^=bit
 a.append(q)
s=[1]*N
assert all(a[i]^a[j]^a[k]==0 for i,j,k in R)
print('raw chart rank',f,'raw incidence rank',len(b0),flush=True)
def rank(xs):
 B={}
 for x in xs:
  while x:
   j=x.bit_length()-1
   if j in B:x^=B[j]
   else:B[j]=x;break
 return len(B)
d=rank(set(a));assert d==f and d+len(b0)==N
def chart(aa):
 normals=sorted(set(aa)-{0});idx={v:i for i,v in enumerate(normals)};rankn=rank(normals);s=len(normals)
 planes={tuple(sorted(idx[aa[i]] for i in r)) for r in R if all(aa[i] for i in r)};r=rank(sum(1<<v for v in p) for p in planes);assert r==s-rankn
 B={}
 # Exact independent ternary basis; row counts may be dependent.
 basis=[]
 for p in sorted(planes):
  v=sum(1<<j for j in p)
  while v:
   j=v.bit_length()-1
   if j in B:v^=B[j]
   else:B[j]=v;basis.append(p);break
 dsu=list(range(s))
 def f(x):
  while dsu[x]!=x:dsu[x]=dsu[dsu[x]];x=dsu[x]
  return x
 for p in basis:dsu[f(p[1])]=f(p[0]);dsu[f(p[2])]=f(p[0])
 c=len(set(f(i) for i in range(s)));return normals,idx,basis,{'s':s,'d':rankn,'r':r,'c':c,'b':2*r-s+c,'all_planes':len(planes)}
norm,idx,planes,initial=chart(a);print('initial',initial,flush=True)
# Predeclared threshold: if small intrinsic cycle excess, solve directly. Otherwise try max-pair
# actual label (mechanically found from dictionary; branch both evaluations), not a target-safe pin.
branches=[]
if initial['b']<=32:branches=[(a,s,None,None)]
else:
 S=set(norm);M={h:sum(x^h in S for x in S)//2 for h in norm};h=min(M,key=lambda x:(-M[x],x));j=h.bit_length()-1
 print('hub',hex(h),M[h],flush=True)
 for bit in (0,1):branches.append(([v^h if v>>j&1 else v for v in a],[b^bit if v>>j&1 else b for v,b in zip(a,s)],h,bit))
best=None;records=[]
for aa,ss,h,bit in branches:
 assert all(aa[i]^aa[j]^aa[k]==0 and ss[i]^ss[j]^ss[k]==1 for i,j,k in R)
 norms,ix,ps,p=chart(aa);n=len(norms)
 costs=[[0,0] for j in norms];fixed=0
 for v,b in zip(aa,ss):
  if v:costs[ix[v]][0]+=b;costs[ix[v]][1]+=1-b
  else:fixed+=b
 INF=10*N;fs={sc:[0 if x.bit_count()%2==0 else INF for x in range(8)] for sc in ps};fs.update({(i,):b for i,b in enumerate(costs)})
 remain=set(range(n));history=[];mx=0
 while remain:
  inc=collections.defaultdict(list)
  for sc in fs:
   for j in sc:inc[j].append(sc)
  v=min(remain,key=lambda i:(len(set(j for sc in inc[i] for j in sc)-{i}),len(inc[i]),i));touch=inc[v];nb=tuple(sorted(set(j for sc in touch for j in sc)-{v}));mx=max(mx,len(nb))
  if len(nb)>12:raise RuntimeError('width cap')
  mp={j:k for k,j in enumerate(nb)};out=[];choices=[]
  for m in range(1<<len(nb)):
   vv=[sum(fs[sc][sum((z if j==v else m>>mp[j]&1)<<k for k,j in enumerate(sc))] for sc in touch) for z in (0,1)];z=int(vv[1]<vv[0]);out.append(vv[z]);choices.append(z)
  for sc in touch:del fs[sc]
  if nb:fs[nb]=[a+b for a,b in zip(out,fs[nb])] if nb in fs else out
  else:fixed+=out[0]
  history.append((v,nb,choices));remain.remove(v)
 y={}
 for v,nb,choices in reversed(history):y[v]=choices[sum(y[j]<<k for k,j in enumerate(nb))]
 x=[(y[ix[v]] if v else 0)^b for v,b in zip(aa,ss)];W=sum(x);assert W==fixed and all(sum(x[i] for i in r)%2==1 for r in R)
 Q=sum(sum(x[i] for i in r)==3 for r in R);assert 3*W==N+2*Q
 rec=dict(p,hub=hex(h) if h else None,bit=bit,width=mx,W=W,Q3=Q,word_sha256=hashlib.sha256(bytes(x)).hexdigest(),word=x)
 records.append(rec);print({k:v for k,v in rec.items() if k!='word'},flush=True)
 if best is None or W<best:best=W
print('global exact W',best,'Q3',(3*best-N)//2,flush=True)
open(sys.argv[2],'w').write(json.dumps({'scope':'exact constructed raw-only full odd chart min W; direct if cycle excess<=32 else mechanically maximum actual collision hub conditioned in BOTH phases; no LP, target data, or universal success guarantee','raw_sha256':hashlib.sha256(raw).hexdigest(),'initial':initial,'records':records,'min_W':best,'min_Q3':(3*best-N)//2},indent=2)+'\n')
