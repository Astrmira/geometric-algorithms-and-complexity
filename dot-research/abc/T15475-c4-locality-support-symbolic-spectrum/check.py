from fractions import Fraction as F
from itertools import product,accumulate
import random,json
def eta(S):
 q=max(S)+1;n=1<<q;mask=n-1;E=[]
 for u in range(n):
  for bit in (0,1):
   # bit0 oldest in the previous q-letter word; append newest bit at q.
   z=u|(bit<<q);v=(z>>1)&mask
   prev=any(z>>s&1 for s in S);cur=any(z>>(s+1)&1 for s in S)
   E.append((u,v,int(prev and not cur),bit))
 def feas(rho):
  p,d=rho.numerator,rho.denominator;q=[0]*n
  for _ in range(n):
   ch=False
   for u,v,w,_ in E:
    z=q[u]+d*w-p
    if z>q[v]:q[v]=z;ch=True
   if not ch:return q
  return None
 vals=sorted({F(i,j)for j in range(1,n+1)for i in range(j+1)})
 l,r=0,len(vals)-1
 while l<r:
  m=(l+r)//2
  if feas(vals[m])is not None:r=m
  else:l=m+1
 rho=vals[l];Q=feas(rho);assert Q is not None
 # Recover a tight directed cycle, independently checking its literal periodic erosion.
 p,d=rho.numerator,rho.denominator;A=[[]for _ in range(n)]
 for u,v,w,b in E:
  if Q[v]==Q[u]+d*w-p:A[u].append((v,w,b))
 cl=[0]*n;stack=[];loc={};cycle=None
 def dfs(u):
  nonlocal cycle
  cl[u]=1;loc[u]=len(stack);stack.append(u)
  for v,w,b in A[u]:
   if cl[v]==1:cycle=stack[loc[v]:]+[v];return True
   if cl[v]==0 and dfs(v):return True
  stack.pop();loc.pop(u);cl[u]=2;return False
 for u in range(n):
  if cl[u]==0 and dfs(u):break
 assert cycle
 bits=[u&1 for u in cycle[:-1]];L=len(bits)
 vs=[any(bits[(i+s)%L]for s in S)for i in range(L)]
 assert F(sum(vs[i-1]and not vs[i]for i in range(L)),L)==rho
 assert all(Q[v]-Q[u]>=d*w-p for u,v,w,_ in E)
 return rho,bits,n,len(E)
def minrun(S):
 l=[];a=None;k=0
 for x in S:
  if a is not None and x!=a+1:l.append(k);k=0
  k+=1;a=x
 l.append(k);return min(l)
def widths(g,S,w):
 q=max(S)+1
 return [sum(w[s]*g[i+s]for s in S)for i in range(len(g)-q+1)]
def wins(G,S,w):
 A=[list(accumulate([F(0)]+widths(g,S,w)))for g in G]
 return [(sum(A[j][i]for j,i in enumerate(I)),sum(A[j][i+1]for j,i in enumerate(I)),I)for I in product(*(range(len(a)-1)for a in A))]
def greedy(W):
 P=[];e=None
 for l,u,I in sorted(W,key=lambda w:(w[1],w[0],w[2])):
  if e is None or l>=e:P.append((l,u,I));e=u
 return P
def ceil(x):return -((-x.numerator)//x.denominator)
def debt(G,S,w,pack,box):
 q=max(S)+1;p=minrun(S);B=ceil(1/min(w.values()))-1;total=F(0);ex=F(0);negative=None
 for j,(l,r)in enumerate(box):
  g=G[j];R={i:sum(I[j]==i for I in pack)for i in range(l,r)}
  total+=sum((R[i]-1)*sum(w[s]*g[i+s]for s in S)for i in R)
  for k in range(l,r+q-1):
   T=[k-s for s in S if k-s in R]
   c=sum(w[k-i]*(R[i]-1)for i in T)
   ex+=c*g[k]
   if c<0:negative=(j,T,R,l,r)
 assert total==ex<=0
 if negative is None:
  assert all(sum(I[j]==i for I in pack)==1 for j,(l,r)in enumerate(box)for i in range(l,r))
 else:
  j,T,R,l,r=negative;assert sum(R[i]for i in T)<=B
  # Intersections of removed support with current box: each internal removed run has length >=p.
  rem=[i for i in range(l,r)if i not in T]
  size=len(rem);parts=1+sum(b>a+1 for a,b in zip(rem,rem[1:]))if rem else 0
  if parts>=2:assert size+parts*p<=r-l+p
  else:assert len(T)>=1
def pack_lower(S,w,bits,d,m):
 q=max(S)+1;k=m+q;G=[]
 for j in range(1,d+1):
  delta=F(100*d)**(-j);R=F(100*d*k)/min(w.values());R=R**j
  G.append([R if bits[i%len(bits)]else delta for i in range(k-1)])
 A=[list(accumulate([F(0)]+widths(g,S,w)))for g in G]
 C=[i for i in range(m)if not any(bits[(i+s)%len(bits)]for s in S)and any(bits[(i-1+s)%len(bits)]for s in S)]
 choices=[list(range(0,m,2))]+[C]*(d-1)
 W=[(sum(A[j][i]for j,i in enumerate(I)),sum(A[j][i+1]for j,i in enumerate(I)),I)for I in product(*choices)]
 assert len(greedy(W))==len(W)
 return len(W)
def check():
 supports=[(0,),(0,1),(0,1,2),(0,2),(0,1,3),(0,1,3,4),(0,2,3,5),(0,2,5),(0,1,4,5),(0,1,2,5,6)]
 R=random.Random(913861);res=[];stocks=boxes=requests=0
 for S in supports:
  p=minrun(S);q=max(S)+1;rho,bits,n,e=eta(S)
  assert rho<=F(1,p+1)
  W=[R.randint(1,10)for _ in S];w=dict(zip(S,[F(x,sum(W))for x in W]))
  lowers=[pack_lower(S,w,bits,d,10)for d in(3,4)]
  res.append({'S':S,'eta':str(rho),'period':bits,'minrun':p,'states':n,'edges':e,'arity3_lower':lowers[0],'arity4_lower':lowers[1]})
  if len(S)==1:continue
  B=ceil(1/min(w.values()))-1
  for d in(2,3,4):
   for z in range(24):
    M=[R.randint(2,5)for _ in range(d)]
    G=[[F(R.randint(1,10))*F(10)**R.randint(-2,2)for _ in range(m+q-1)]for m in M]
    P={I for l,u,I in greedy(wins(G,S,w))}
    assert len(P)<=F(B,(p+1)**(d-1))*__import__('math').prod(m+p for m in M)-B
    stocks+=1;requests+=len(P)
    for s in range(20):
     box=[sorted(R.sample(range(m+1),2))for m in M];Q={I for I in P if all(l<=i<r for i,(l,r)in zip(I,box))}
     debt(G,S,w,Q,box);boxes+=1
 return {'supports':res,'random_stocks':stocks,'requests':requests,'debt_boxes':boxes,'all_support_positive_weights':True}
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))
