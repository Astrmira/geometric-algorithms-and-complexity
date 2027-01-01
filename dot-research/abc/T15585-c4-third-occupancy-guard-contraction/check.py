from fractions import Fraction as F
from itertools import product
from collections import Counter
import random,json

def graph(S,extended=False):
 q=max(S)+1;N=1<<(q+int(extended));mask=N-1;jmask=sum(1<<s for s in S);E=[]
 for u in range(N):
  for b in (0,1):
   z=u|(b<<(q+int(extended)));v=(z>>1)&mask
   h=[not bool(z&(jmask<<i)) for i in range(2+int(extended))]
   E.append((u,v,int(not h[-2] and h[-1]),int(h[-1]),int(all(h)) if extended else 0))
 return N,E

def pot(n,E,weights):
 P=[0]*n
 for it in range(n):
  ch=False
  for (u,v,*_),w in zip(E,weights):
   z=P[u]+w
   if z>P[v]:P[v]=z;ch=True
  if not ch:
   assert all(P[v]-P[u]>=w for (u,v,*_),w in zip(E,weights))
   return P
 return None

def eta_cert(S):
 n,E=graph(S)
 D=[[0]*n]
 for i in range(n):
  a=[-n]*n
  for u,v,w,_,_ in E:a[v]=max(a[v],D[-1][u]+w)
  D.append(a)
 rho=F(max(min((D[n][v]-D[k][v])/(n-k)for k in range(n))for v in range(n))).limit_denominator(n) # only a candidate; exact potential + tight cycle certify
 p,l=rho.numerator,rho.denominator
 P=pot(n,E,[l*r-p for u,v,r,h,z in E]);assert P is not None
 T=[a for a in E if P[a[1]]==P[a[0]]+l*a[2]-p]
 # Find one cycle independently in the tight subgraph.
 A=[[]for _ in range(n)]
 for u,v,*_ in T:A[u].append(v)
 color=[0]*n;stack=[];idx={};cycle=[]
 def dfs(u):
  color[u]=1;idx[u]=len(stack);stack.append(u)
  for v in A[u]:
   if color[v]==1:cycle.extend(stack[idx[v]:]);return True
   if color[v]==0 and dfs(v):return True
  stack.pop();idx.pop(u);color[u]=2;return False
 for u in range(n):
  if color[u]==0 and dfs(u):break
 assert cycle
 word=[u&1 for u in cycle]
 R,H=literal(S,word);assert R==rho
 return rho,n,T,len(E),word

def literal(S,word):
 n=len(word);h=[not any(word[(i+s)%n]for s in S)for i in range(n)]
 return F(sum(not h[i-1] and h[i]for i in range(n)),n),F(sum(h),n)

def main_census():
 rows=[];edge_count=0;examples=[]
 targets={(0,1,2,5):(F(3,7),F(3,7),7,7),(0,1,4):(F(1,3),F(1,2),3,6),(0,1,2,5,6):(F(1,4),F(3,8),4,8)}
 for q in range(2,9):
  vals=Counter();mx=0
  for bits in range(1<<(q-2)):
   S=(0,)+tuple(i+1 for i in range(q-2)if bits>>i&1)+(q-1,)
   rho,n,T,e,word=eta_cert(S);vals[str(rho)]+=1
   N,E=graph(S,True);p,l=rho.numerator,rho.denominator;K=N*l
   P=pot(N,E,[l*z-K*(p-l*r)for u,v,r,h,z in E])
   assert P is not None,(S,rho)
   edge_count+=e+len(E);mx=max(mx,max(P)-min(P))
   if S in targets:
    lo,hi,loL,hiL=targets[S]
    assert literal(S,[0]*(loL-1)+[1])==(rho,lo)
    assert literal(S,[0]*(hiL-1)+[1])==(rho,hi)
    H=pot(n,T,[hi.denominator*h-hi.numerator for u,v,r,h,z in T])
    D=pot(n,T,[lo.numerator-lo.denominator*h for u,v,r,h,z in T])
    assert H is not None and D is not None
    examples.append(dict(S=S,eta=str(rho),h_range=[str(lo),str(hi)],critical_triple=0,K=K,scaled_third_potential_span=max(P)-min(P)))
  rows.append(dict(span=q,support_count=sum(vals.values()),eta_frequency=vals,max_scaled_third_span=mx))
 assert sum(row['support_count']for row in rows)==127
 S=(0,1,2,3,7,8);N,E=graph(S,True);P=pot(N,E,[5*r-1 for u,v,r,h,z in E]);assert P is not None
 T=[a for a in E if P[a[1]]==P[a[0]]+5*a[2]-1]
 assert literal(S,[1]+[0]*4)==(F(1,5),F(1,5))
 word=[1]+[0]*9;assert literal(S,word)==(F(1,5),F(2,5))
 h=[not any(word[(i+s)%10]for s in S)for i in range(10)]
 assert sum(h[i] and h[(i+1)%10] and h[(i+2)%10]for i in range(10))==1
 assert pot(N,T,[5*h-2 for u,v,r,h,z in T]) is not None
 assert pot(N,T,[1-5*h for u,v,r,h,z in T]) is not None
 assert pot(N,T,[10*z-1 for u,v,r,h,z in T]) is not None
 edge_count+=len(E)+3*len(T)
 counter={'support':S,'eta':'1/5','critical_narrow_interval':['1/5','2/5'],'critical_triple':'1/10','literal_narrow_word':h,'tight_edges':len(T)}
 return rows,examples,edge_count,counter

def runs(M,t):
 out=[]
 for i,x in enumerate(M):
  if x>t:continue
  if i and M[i-1]<=t:out[-1].append(i)
  else:out.append([i])
 return out
def intervals(gs,S,weights):
 n=len(gs)-max(S)
 a=[sum(w*gs[i+s]for w,s in zip(weights,S))for i in range(n)]
 M=[max(gs[i+s]for s in S)for i in range(n)]
 L=F(0);W=[]
 for x in a:W.append((L,L+x));L+=x
 return M,W

def physical():
 rng=random.Random(918033);products=tuples=shrunken=two=multi=0
 for S in [(0,1),(0,1,4),(0,1,2,5),(0,1,2,5,6),(0,2),(0,)]:
  w=[F(i,sum(range(1,len(S)+1)))for i in range(1,len(S)+1)]
  mu=min(w)
  for repeat in range(80):
   d=rng.randrange(2,6);stock=[]
   for j in range(d):
    gs=[rng.choice([F(1),F(2),F(3),F(19),F(25)])for _ in range(rng.randrange(9,16)+max(S))]
    stock.append(intervals(gs,S,w))
   j=rng.randrange(d);i=rng.randrange(len(stock[j][0]));t=stock[j][0][i];D=stock[j][1][i];a=D[1]-D[0];assert a>=mu*t
   for pick in range(4):
    V=[]
    for k,(M,W)in enumerate(stock):
     if k==j:continue
     A=runs(M,t)
     if not A:break
     V.append([W[h]for h in rng.choice(A)])
    if len(V)!=d-1 or __import__('math').prod(len(v)for v in V)>1500:continue
    products+=1
    n2=sum(len(v)==2 for v in V);two+=n2;multi+=int(n2>=2)
    shift=sum(v[0][1] if len(v)==2 else sum(v[0])/2 for v in V if len(v)<=2)
    entries=[]
    for u in product(*(range(len(v))for v in V)):
     x=D[0]+sum(v[z][0]for v,z in zip(V,u));y=D[1]+sum(v[z][1]for v,z in zip(V,u))
     l=D[0]+shift+sum(v[z][0]for v,z in zip(V,u)if len(v)>=3)
     r=D[1]+shift+sum(v[z][1]for v,z in zip(V,u)if len(v)>=3)
     assert x<=l<r<=y and r-l>=a
     entries.append((x,y,l,r));tuples+=1
    # Standard greedy optimal interval transversal/packing among original intervals, touching allowed.
    pack=[];end=None
    for x,y,l,r in sorted(entries,key=lambda e:e[1]):
     if end is None or x>=end:pack.append((x,y,l,r));end=y
    for i in range(len(pack)-1):assert pack[i][3]<=pack[i+1][2]
    assert max(r for x,y,l,r in entries)-min(l for x,y,l,r in entries)<=a+t*sum(len(v)for v in V if len(v)>=3)
    assert len(pack)<=1+F(3,1)/mu*sum(max(0,len(v)-2)for v in V)
    shrunken+=len(pack)
 assert two and multi
 return dict(run_products=products,tuple_containments=tuples,disjoint_shrunken_windows=shrunken,length2_contractions=two,multiple_length2_products=multi)

def analytic():
 tests=0
 for e in [F(1,3),F(2,7),F(1,4),F(2,5)]:
  for d in range(2,14):
   for n in range(31):
    R=e*n/30
    for k in range(21):
     r=R*k/20
     assert (e-r)*r**(d-2)<=(e-R)*R**(d-2)+R**(d-1)/(d-1)
     tests+=1
   assert e**(d-1)*e/(d-1)-e**d/d==e**d/(d*(d-1))
 return tests
def check():
 rows,examples,edges,counter=main_census()
 return {'census':rows,'examples':examples,'positive_third_counterexample':counter,'exact_graph_edges':edges,'physical':physical(),'inequality_controls':analytic()}
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))
