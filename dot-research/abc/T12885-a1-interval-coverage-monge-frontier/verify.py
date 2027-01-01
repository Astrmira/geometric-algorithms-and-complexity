from itertools import combinations
import random,json
checks=0
def ck(v):
 global checks
 checks+=1
 assert v
class Persistent:
 def __init__(self,w):
  self.w=w;self.n=len(w);self.nodes=[(0,0,0,0)]
 def update(self,node,idx,d,lo=0,hi=None):
  if hi is None:hi=self.n
  c,v,L,R=self.nodes[node]
  if hi-lo==1:
   ck(c+d in (0,1));self.nodes.append((c+d,v+d*self.w[idx],0,0));return len(self.nodes)-1
  mid=(lo+hi)//2
  if idx<mid:L=self.update(L,idx,d,lo,mid)
  else:R=self.update(R,idx,d,mid,hi)
  c1,v1,*_=self.nodes[L];c2,v2,*_=self.nodes[R];self.nodes.append((c1+c2,v1+v2,L,R));return len(self.nodes)-1
 def sumcheap(self,node,k,lo=0,hi=None):
  if hi is None:hi=self.n
  c,v,L,R=self.nodes[node];ck(0<=k<=c)
  if k==0:return 0
  if k==c:return v
  mid=(lo+hi)//2;cl,vl,*_=self.nodes[L]
  if k<=cl:return self.sumcheap(L,k,lo,mid)
  return vl+self.sumcheap(R,k-cl,mid,hi)
def models(lo,hi,w):
 n=len(w);uo=sorted(range(n),key=lambda i:(hi[i],i));ll=sorted(range(n),key=lambda i:(lo[i],i));co=sorted(range(n),key=lambda i:(w[i],i));ix={h:j for j,h in enumerate(co)}
 T=Persistent([w[i] for i in co]);A=C=0;pos=0;rows=[None]
 for h in uo:
  while pos<n and (lo[ll[pos]],ll[pos])<=(hi[h],h):C=T.update(C,ix[ll[pos]],1);pos+=1
  C=T.update(C,ix[h],-1);ck(T.nodes[C][0]==pos-T.nodes[A][0]-1)
  rows.append((w[h],A,C,pos));A=T.update(A,ix[h],1)
 def M(h,L,K):
  if not L<=h<=K:return None
  cost,A,C,b=rows[h]
  return cost+T.sumcheap(A,L-1)+T.sumcheap(C,max(0,b-K))
 return M,T
def divide(cols,lo,hi,fun,kmin,kmax):
 ans={};evals=0
 def rec(a,b,l,h):
  nonlocal evals
  if a>b:return
  mid=(a+b)//2;K=cols[mid];left=max(l,kmin(K));right=min(h,kmax(K));ck(left<=right)
  vals=[]
  for j in range(left,right+1):
   vals.append((fun(j,K),j));evals+=1
  val,j=min(vals,key=lambda z:(z[0],-z[1]));ans[K]=(val,j)
  rec(a,mid-1,l,j);rec(mid+1,b,j,h)
 rec(0,len(cols)-1,lo,hi);return ans,evals
stats=dict(banks=0,persistent_nodes=0,frontier_columns=0,divide_evaluations=0,exhaustive_matrix_evaluations=0,full_submodular_corners=0)
rng=random.Random(781191);nonconv=None
for n in list(range(1,20))+[24,32,48,64,96,128]:
 for rep in range(12):
  lo=[rng.randrange(-8,9) for _ in range(n)];hi=[l+rng.randrange(0,16) for l in lo];w=[rng.randrange(1,90) for _ in range(n)]
  if rep==0:lo=[0]*n;hi=[1]*n
  M,T=models(lo,hi,w)
  Ks=list(range(1,n+1)) if n<=12 else sorted(set([1,n//3,n//2,n,rng.randrange(1,n+1)]))
  Ls=Ks;F={}
  for K in Ks:
   ans,c=divide(list(range(1,K+1)),1,K,lambda h,L:M(h,L,K),lambda L:L,lambda L:K)
   for L in range(1,K+1):
    b=min(((M(h,L,K),h) for h in range(L,K+1)),key=lambda z:(z[0],-z[1]));ck(ans[L]==b);F[L,K]=b[0];stats['exhaustive_matrix_evaluations']+=K-L+1
   stats['frontier_columns']+=K;stats['divide_evaluations']+=c
   if nonconv is None:
    vals=[F[L,K] for L in range(1,K+1)]
    if any(vals[i+1]-vals[i]<vals[i]-vals[i-1] for i in range(1,len(vals)-1)):
     nonconv=dict(n=n,lo=lo,hi=hi,w=w,K=K,values=vals)
  for L in Ls:
   ans,c=divide(list(range(L,n+1)),L,n,lambda h,K:M(h,L,K),lambda K:L,lambda K:K)
   for K in range(L,n+1):
    b=min(((M(h,L,K),h) for h in range(L,K+1)),key=lambda z:(z[0],-z[1]));ck(ans[K]==b);ck((L,K) not in F or F[L,K]==b[0]);F[L,K]=b[0];stats['exhaustive_matrix_evaluations']+=K-L+1
   stats['frontier_columns']+=n-L+1;stats['divide_evaluations']+=c
  if n<=12:
   for a,b in combinations(range(1,n+1),2):
    for c,d in combinations(range(b,n+1),2):
     ck(F[a,c]+F[b,d]<=F[a,d]+F[b,c]);stats['full_submodular_corners']+=1
  stats['banks']+=1;stats['persistent_nodes']+=len(T.nodes)
print(json.dumps(dict(checks=checks,stats=stats,nonconvex_positive_recall_example=nonconv),sort_keys=True))
