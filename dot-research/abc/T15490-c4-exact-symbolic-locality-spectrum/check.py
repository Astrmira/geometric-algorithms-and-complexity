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
def runs_at(G,S,t,eta0):
 q=max(S)+1;M=[max(G[i+s]for s in S)for i in range(len(G)-q+1)];m=len(M)
 runs=[];rid={}
 for i,v in enumerate(M):
  if v<=t:
   if i==0 or M[i-1]>t:runs.append([])
   runs[-1].append(i);rid[i]=len(runs)-1
 assert len(runs)<=eta0*(m-1)+2**q+1
 # Direct binary erosion threshold check; equality must count as narrow.
 z=[x>t for x in G]
 assert [v>t for v in M]==[any(z[i+s]for s in S)for i in range(m)]
 return runs,rid
def dominant_check(G,S,W,ETA):
 d=len(G)
 M=[[max(g[i+s]for s in ss)for i in range(len(g)-max(ss))]for g,ss in zip(G,S)]
 A=[widths(g,ss,w)for g,ss,w in zip(G,S,W)]
 B=[list(accumulate([F(0)]+a))for a in A]
 V=[(sum(B[j][i]for j,i in enumerate(I)),sum(B[j][i+1]for j,i in enumerate(I)),I)for I in product(*(range(len(a))for a in A))]
 P=greedy(V);assign={};tie=0
 for l,u,I in P:
  t=max(M[j][i]for j,i in enumerate(I));J=[j for j,i in enumerate(I)if M[j][i]==t];tie+=len(J)>1
  j=J[0];assign.setdefault((j,I[j]),[]).append((l,u,I))
 totalbound=F(0);groups=tests=0
 for (j,i),Q in assign.items():
  t=M[j][i];a=A[j][i];wm=min(W[j].values());assert wm*t<=a<=t
  axes=[u for u in range(d)if u!=j]
  runmaps={u:runs_at(G[u],S[u],t,ETA[u])for u in axes}
  tests+=len(axes)
  R={u:len(runmaps[u][0])for u in axes};N={u:len(runmaps[u][1])for u in axes}
  blocks={}
  for l,h,I in Q:
   assert all(M[u][I[u]]<=t for u in axes)
   key=tuple(runmaps[u][1][I[u]]for u in axes);blocks.setdefault(key,[]).append((l,h,I))
  groups+=len(blocks)
  for key,T in blocks.items():
   L=[runmaps[u][0][k]for u,k in zip(axes,key)]
   lo=B[j][i]+sum(B[u][r[0]]for u,r in zip(axes,L))
   hi=B[j][i+1]+sum(B[u][r[-1]+1]for u,r in zip(axes,L))
   assert all(lo<=l<h<=hi and h-l>=a for l,h,_ in T)
   assert hi-lo<=a+t*sum(map(len,L))
   assert len(T)*a<=hi-lo and len(T)<=1+F(sum(map(len,L)),wm)
  bound=F(__import__('math').prod(R.values()))+sum(F(N[u]*__import__('math').prod(R[v]for v in axes if v!=u),wm)for u in axes)
  assert len(Q)<=bound;totalbound+=bound
 assert sum(map(len,assign.values()))==len(P) and len(P)<=totalbound
 # Uniform finite bound, using only k (not run sizes), for all possible dominant indices.
 k=[len(g)+1 for g in G];C=[2**(max(ss)+1)+1 for ss in S]
 RR=[ETA[j]*(k[j]-(max(S[j])+1)-1)+C[j]for j in range(d)]
 coarse=F(0)
 for j in range(d):
  ax=[u for u in range(d)if u!=j]
  coarse+=len(A[j])*(__import__('math').prod(RR[u]for u in ax)+sum(F(len(A[u]),min(W[j].values()))*__import__('math').prod(RR[v]for v in ax if v!=u)for u in ax))
 assert len(P)<=coarse
 return len(P),len(assign),groups,tie,tests
def mixed_lower(S,W,ETA,bits,k):
 d=len(S);G=[];mi=min(min(w.values())for w in W);base=F(100*d*k)/mi
 for j,ss in enumerate(S):
  delta=F(100*d)**(-j-1);R=base**(j+1);b=bits[j]
  G.append([R if b[i%len(b)]else delta for i in range(k-1)])
 A=[list(accumulate([F(0)]+widths(g,ss,w)))for g,ss,w in zip(G,S,W)]
 C=[]
 for j,ss in enumerate(S):
  m=k-max(ss)-1;b=bits[j]
  C.append([i for i in range(m)if not any(b[(i+s)%len(b)]for s in ss)and any(b[(i-1+s)%len(b)]for s in ss)])
 choices=[list(range(0,len(A[0])-1,2))]+C[1:]
 P=[(sum(A[j][i]for j,i in enumerate(I)),sum(A[j][i+1]for j,i in enumerate(I)),I)for I in product(*choices)]
 assert len(greedy(P))==len(P)
 return {'axes':[list(ss)for ss in S],'sites':k,'counts':[len(c)for c in choices],'pack':len(P),'normalized':str(F(len(P),k**d))}
def check():
 R=random.Random(39499)
 supp=[(0,),(0,1),(0,1,3),(0,2),(0,2,3,5),(0,2,5),(0,1,4,5),(0,1,2,5,6)]
 E={s:eta(s)[:2]for s in supp};counts=[0]*5;stocks=0
 for d in(2,3,4,5,6):
  for z in range(40 if d<=4 else 15):
   S=[R.choice(supp)for _ in range(d)];G=[];W=[]
   if z%3==0:S=[S[0]]*d
   k=R.randint(max(max(s)for s in S)+3,max(max(s)for s in S)+(4 if d<=4 else 3))
   for ss in S:
    vals=[R.randint(1,10)for _ in ss];W.append(dict(zip(ss,[F(v,sum(vals))for v in vals])))
    if z%2:G.append([F(R.randint(1,8))*F(10)**R.randint(-3,3)for _ in range(k-1)])
    else:G.append([F(R.randint(1,8))for _ in range(k-1)])
   Q=dominant_check(G,S,W,[E[s][0]for s in S]);stocks+=1
   counts=[a+b for a,b in zip(counts,Q)]
 lower=[]
 for ss in [(supp[0],supp[2],supp[4]),(supp[3],supp[5],supp[6],supp[7]),(supp[2],supp[2],supp[2],supp[2])]:
  W=[]
  for s in ss:
   vals=[R.randint(1,10)for _ in s];W.append(dict(zip(s,[F(v,sum(vals))for v in vals])))
  lower.append(mixed_lower(ss,W,[E[s][0]for s in ss],[E[s][1]for s in ss],25))
 return {'random_stocks':stocks,'selected':counts[0],'dominant_indices':counts[1],'run_products_with_pack':counts[2],'dominant_ties_resolved':counts[3],'threshold_runs_tested':counts[4],'mixed_lower':lower,'support_eta':{','.join(map(str,s)):str(E[s][0])for s in supp}}
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))
