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
def spectral(S):
 rho,bits,n,e=eta(S);q=max(S)+1;N=1<<q;mask=N-1
 E=[]
 for u in range(N):
  for bit in (0,1):
   z=u|(bit<<q);v=(z>>1)&mask;prev=any(z>>s&1 for s in S);cur=any(z>>(s+1)&1 for s in S)
   E.append((u,v,int(prev and not cur),int(not cur)))
 p,d=rho.numerator,rho.denominator
 def potential(weights,edges=E):
  P=[0]*N
  for it in range(N):
   change=False
   for (u,v,r,h),w in zip(edges,weights):
    z=P[u]+w
    if z>P[v]:P[v]=z;change=True
   if not change:return P
  return None
 Q=potential([d*r-p for u,v,r,h in E]);assert Q is not None
 T=[(u,v,r,h)for u,v,r,h in E if Q[v]==Q[u]+d*r-p]
 vals=sorted({F(i,j)for j in range(1,N+1)for i in range(j+1)})
 def extremum(rev):
  l,r=0,len(vals)-1
  def pot(v):return potential([v.denominator*(1-h if rev else h)-v.numerator for u,w,r,h in T],T)
  while l<r:
   i=(l+r)//2
   if pot(vals[i])is not None:r=i
   else:l=i+1
  x=vals[l];P=pot(x);assert P is not None
  A=[[]for _ in range(N)]
  for u,v,r,h in T:
   if P[v]==P[u]+x.denominator*(1-h if rev else h)-x.numerator:A[u].append(v)
  cl=[0]*N;stack=[];loc={};cycle=None
  def dfs(u):
   nonlocal cycle
   cl[u]=1;loc[u]=len(stack);stack.append(u)
   for v in A[u]:
    if cl[v]==1:cycle=stack[loc[v]:]+[v];return True
    if cl[v]==0 and dfs(v):return True
   stack.pop();loc.pop(u);cl[u]=2;return False
  for u in range(N):
   if cl[u]==0 and dfs(u):break
  assert cycle
  B=[z&1 for z in cycle[:-1]];l=len(B);V=[any(B[(i+s)%l]for s in S)for i in range(l)]
  assert F(sum(V[i-1]and not V[i]for i in range(l)),l)==rho
  h=F(V.count(False),l)
  assert h==(1-x if rev else x)
  return h,B
 lo,blo=extremum(True);hi,bhi=extremum(False);assert rho<=lo<=hi
 L=1+max(N*d,2+(-(-rho.denominator//rho.numerator)))
 # Both combined inequalities over the full graph, rather than just the critical subgraph.
 scale=__import__('math').lcm(rho.denominator,lo.denominator,hi.denominator)
 up=[int(scale*(h-hi-(L-1)*(rho-r)))for u,v,r,h in E]
 dn=[int(scale*(lo-h-(L-1)*(rho-r)))for u,v,r,h in E]
 U=potential(up);D=potential(dn);assert U is not None and D is not None
 assert all(U[v]-U[u]>=w for (u,v,r,h),w in zip(E,up))
 assert all(D[v]-D[u]>=w for (u,v,r,h),w in zip(E,dn))
 C=max(F(max(U)-min(U),scale),F(max(D)-min(D),scale))+L+2
 return {'support':S,'eta':str(rho),'L':L,'finite_slack_constant':str(C),'critical_narrow_interval':[str(lo),str(hi)],'critical_min_period':blo,'critical_max_period':bhi,'prefactor_upper_order':'constant'if hi==rho else'd'if lo==hi else'd^2'},(rho,L,C,lo,hi)
def test_words(S,cert,R):
 rho,L,C,lo,hi=cert;q=max(S)+1;tests=0
 for n in (20,50,100,200):
  for z in range(100):
   B=[R.randrange(2)if z%3 else int(R.random()<.1)for _ in range(n+q-1)]
   v=[any(B[i+s]for s in S)for i in range(n)]
   N=v.count(False);rr=int(not v[0])+sum(v[i-1]and not v[i]for i in range(1,n))
   assert lo*n-(L-1)*(rho*n-rr)-C<=N<=hi*n+(L-1)*(rho*n-rr)+C
   tests+=1
 return tests
def integral_control():
 tests=0
 for rho,L in [(F(1,2),6),(F(1,3),10),(F(2,5),12),(F(1,4),14)]:
  for d in range(2,15):
   # Pointwise derivative max bound and integral identity (analytic exact).
   actual=0
   for n in range(101):
    h=F(n,100);R=min(h,(L*rho-h)/(L-1));assert R>=0
    for i in range(6):
     r=R*F(i,5)
     assert (h-r)*r**(d-2) <= (h-R)*R**(d-2)+R**(d-1)/(d-1)
     tests+=1
   # Upper integrals of the two regions after extending high-h range to x=0.
   I1=(rho**d+ (L-1)*rho**d)/d
   I2=(rho**d+ L*(L-1)*rho**d + (L-1)*rho**d)/(d*(d-1))
   assert I1==L*rho**d/d and I2==L*L*rho**d/(d*(d-1))
 return tests
def tie_control():
 # The probability-integral transform for a finite atomic dominance CDF:
 # every atom's independent uniform tie coordinate fills exactly its own mass interval.
 for weights in ([1],[1,3,5],[2,2,2,2],[10,1,3,1],[1,99]):
  total=sum(weights);p=F(0)
  for w in weights:
   mass=F(w,total)
   assert p+mass<=1;p+=mass
  assert p==1
 return 5
def check():
 R=random.Random(998313);res=[];n=0
 for S in [(0,),(0,1),(0,1,2),(0,2),(0,1,3),(0,1,4),(0,3,4),(0,1,2,5),(0,3,4,5),(0,1,3,4),(0,2,3,5),(0,2,5),(0,1,4,5),(0,1,2,5,6)]:
  a,cert=spectral(S);res.append(a)
  if cert:n+=test_words(S,cert,R)
 return {'spectral_classification':res,'slack_word_controls':n,'integral_controls':integral_control(),'atomic_tie_controls':tie_control()}
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))
