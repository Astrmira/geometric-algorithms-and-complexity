from itertools import combinations,product
import random,json
checks=0
def ck(v):
 global checks
 checks+=1
 assert v
class Fenwick:
 def __init__(self,W):
  self.W=W;self.N=len(W);self.c=[0]*(self.N+1);self.v=[0]*(self.N+1)
 def add(self,i,d):
  v=d*self.W[i];i+=1
  while i<=self.N:self.c[i]+=d;self.v[i]+=v;i+=i&-i
 def sum(self,i,A):
  s=0
  while i>0:s+=A[i];i-=i&-i
  return s
 def count(self):return self.sum(self.N,self.c)
 def cheapest(self,k):
  if k<0 or k>self.count():return None
  if k==0:return 0
  i=0;cnt=0;tot=0;step=1<<(self.N.bit_length()-1)
  while step:
   j=i+step
   if j<=self.N and cnt+self.c[j]<k:i=j;cnt+=self.c[j];tot+=self.v[j]
   step//=2
  ck(i<self.N and k-cnt==1)
  return tot+(k-cnt)*self.W[i]
def sweep(lo,hi,w,L,K):
 n=len(w);uo=sorted(range(n),key=lambda i:(hi[i],i));ll=sorted(range(n),key=lambda i:(lo[i],i));co=sorted(range(n),key=lambda i:(w[i],i));idx={h:j for j,h in enumerate(co)}
 A=Fenwick([w[i] for i in co]);C=Fenwick([w[i] for i in co]);pos=0;best=None;threshold=None
 for h in uo:
  while pos<n and (lo[ll[pos]],ll[pos])<=(hi[h],h):C.add(idx[ll[pos]],1);pos+=1
  C.add(idx[h],-1);ck(C.count()==pos-A.count()-1)
  a=A.cheapest(L-1);b=C.cheapest(max(0,pos-K))
  if a is not None and b is not None:
   val=w[h]+a+b
   if best is None or val<=best:best=val;threshold=h
  A.add(idx[h],1)
 ck(best is not None);return best,threshold
stats=dict(banks=0,selected_masks=0,weighted_LK_cases=0,fenwick_threshold_checks=0,exact_completion_banks=0,exact_completion_assignments=0,exact_completion_mask_checks=0,monge_adjacent_checks=0,monge_argmin_checks=0,frontier_submodular_checks=0)
rng=random.Random(999137);example=None
for n in range(1,11):
 for rep in range(35):
  lo=[rng.randrange(-3,5) for _ in range(n)];hi=[l+rng.randrange(0,6) for l in lo];w=[rng.randrange(1,40) for _ in range(n)]
  if rep==0:lo=[0]*n;hi=[0]*n
  if rep==1:lo=[0]*n;hi=[1]*n
  if rep==2:lo=list(range(n));hi=lo[:]
  U=sorted(range(n),key=lambda i:(hi[i],i));Lkey=[(lo[i],i) for i in range(n)];Ukey=[(hi[i],i) for i in range(n)]
  B={h:{i for i in range(n) if Lkey[i]<=Ukey[h]} for h in range(n)}
  A={h:{i for i in range(n) if Ukey[i]<Ukey[h]} for h in range(n)}
  C={h:B[h]-A[h]-{h} for h in range(n)}
  ck(all(C[h]=={i for i in range(n) if Lkey[i]<=Ukey[h]<Ukey[i]} for h in range(n)))
  bv={};bc={};worsttab=[]
  for mask in range(1<<n):
   H={i for i in range(n) if mask>>i&1};cost=sum(w[i] for i in H);o=sorted(range(n),key=lambda i:(hi[i] if i in H else lo[i],i));cnt=0;seq=[]
   for K,i in enumerate(o,1):
    cnt+=i in H;seq.append(cnt)
    for L in range(1,cnt+1):
     key=(L,K);bv[key]=min(bv.get(key,cost),cost);bc[key]=min(bc.get(key,len(H)),len(H))
   worsttab.append(seq);stats['selected_masks']+=1
  M={}
  for K in range(1,n+1):
   for L in range(1,K+1):
    h0=U[L-1];target=L+max(0,len(B[h0])-K);ck(target==bc[L,K]);cand=[]
    for pos,h in enumerate(U,1):
     d=max(0,len(B[h])-K);pa=sorted(w[i] for i in A[h]);pc=sorted(w[i] for i in C[h])
     if len(pa)<L-1 or len(pc)<d:ck(not L<=pos<=K);continue
     ck(L<=pos<=K);M[pos,L,K]=w[h]+sum(pa[:L-1])+sum(pc[:d]);cand.append((M[pos,L,K],pos,h))
    best=min(cand,key=lambda x:(x[0],-x[1]));ck(best[0]==bv[L,K]);sbest,sh=sweep(lo,hi,w,L,K)
    ck((sbest,sh)==(best[0],best[2]));stats['weighted_LK_cases']+=1;stats['fenwick_threshold_checks']+=n
  arg={key:max(pos for pos in range(key[0],key[1]+1) if M[pos,*key]==bv[key]) for key in bv}
  for K in range(1,n+1):
   for L in range(1,K):
    ck(arg[L,K]<=arg[L+1,K]);stats['monge_argmin_checks']+=1
    for h in range(L+1,K):
     ck(M[h,L,K]+M[h+1,L+1,K]<=M[h,L+1,K]+M[h+1,L,K]);stats['monge_adjacent_checks']+=1
  for L in range(1,n+1):
   for K in range(L,n):
    ck(arg[L,K]<=arg[L,K+1]);stats['monge_argmin_checks']+=1
    for h in range(L,K):
     ck(M[h,L,K]+M[h+1,L,K+1]<=M[h,L,K+1]+M[h+1,L,K]);stats['monge_adjacent_checks']+=1
  for L in range(1,n):
   for K in range(L+1,n):
    ck(bv[L,K]+bv[L+1,K+1]<=bv[L+1,K]+bv[L,K+1]);stats['frontier_submodular_checks']+=1
  if example is None:
   for K in range(2,n+1):
    vals=[0]+[bv[L,K] for L in range(1,K+1)]
    if any(vals[i+1]-vals[i]<vals[i]-vals[i-1] for i in range(1,K)):
     example=dict(lo=lo,hi=hi,w=w,K=K,values=vals);break
  if n<=5 and rep<4:
   grids=[list(range(2*l,2*u+1)) for l,u in zip(lo,hi)]
   for scores in product(*grids):
    o=sorted(range(n),key=lambda i:(scores[i],i))
    for mask in range(1<<n):
     cnt=0
     for K,i in enumerate(o,1):
      cnt+=(mask>>i)&1;ck(cnt>=worsttab[mask][K-1]);stats['exact_completion_mask_checks']+=1
    stats['exact_completion_assignments']+=1
   stats['exact_completion_banks']+=1
  stats['banks']+=1
print(json.dumps(dict(checks=checks,stats=stats,nonconvex_frontier_example=example),sort_keys=True))
