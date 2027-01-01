from fractions import Fraction as F
from heapq import heappush,heappop
from itertools import product
import json,random
K=F(55);BOUND=F(2,11);C=F(1,11)
AUTO={};AUTO_STATS={};STATS={}
import collections,sys
def automaton(h,extra=False):
 mask=(1<<h)-1;cols=[i for i in range(1<<h)if not i&(i<<1)]
 I=[(i,j,((1<<(j-i))-1)<<i)for i in range(h)for j in range(i+1,h+1)]
 def step(s,c):
  prev=s[0]
  if c&(prev|(prev>>1)):return None
  out=[]
  for (i,j,m),v in zip(I,s[1:1+len(I)]):
   p1=v&mask;p2=(v>>h)&mask;bad=v>>(2*h)
   w=c&m;t=w.bit_count()
   if (prev&m).bit_count()+t<=1 or not p1:
    p1=w;p2=0;bad=int(t>=2)
   else:
    p2|=p1&w;p1|=w;bad|=int(t>=2)
   if t and p1>>i&1 and p1>>(j-1)&1:
    # adjacent row counts >=2 iff either both nonzero or at least one count=2
    if all((p1>>u&1 and p1>>(u+1)&1)or(p2>>u&1)or(p2>>(u+1)&1)for u in range(i,j-1))and(p2 or bad):return None
   out.append(p1|(p2<<h)|(bad<<(2*h)))
  if not extra:return (c,*out)
  # Need only 4-column history for the previously proved forbidden four-cell shapes.
  hist=s[1+len(I):]+(c,)
  S={(i,j)for j,x in enumerate(hist)for i in range(h)if x>>i&1}
  for i,j in S:
   if(i,j+2)in S and any((i+2,j+d)in S and(i+2,j+d+2)in S for d in(-1,0,1)):return None
   if(i+2,j)in S and any((i+d,j+2)in S and(i+d+2,j+2)in S for d in(-1,0,1)):return None
  runs=[]
  for i,j in S:
   if(i-1,j-1)in S:continue
   l=1
   while(i+l,j+l)in S:l+=1
   for u,v,k in runs:
    if max(i,u)<=min(i+l,u+k)and max(j,v)<=min(j+l,v+k):return None
   runs.append((i,j,l))
  return (c,*out,*hist[1:])
 initial=(0,)*(1+len(I)+(3 if extra else 0));states=[initial];ids={initial:0};edges=[]
 for u,s in enumerate(states):
  for c in cols:
   v=step(s,c)
   if v is None:continue
   if v not in ids:ids[v]=len(states);states.append(v)
   edges.append((u,ids[v],c.bit_count()))
  if u and u%100000==0:print('BFS',h,extra,u,len(states),len(edges),flush=True)
  if len(states)>1000000:print('TOO LARGE',h,flush=True);return

 return states,edges
def build_auto():
 cycles={2:[0,1,3,0],3:[0,4,9,1,5,10,0],4:[99,105,99],5:[1,18,75,289,741,1]}
 for h,rho in [(2,F(2,3)),(3,F(5,6)),(4,F(1)),(5,F(6,5))]:
  st,ed=automaton(h,False);d=rho.denominator;p=rho.numerator;q=[0]*len(st)
  for k in range(len(st)):
   change=False
   for u,v,w in ed:
    z=q[u]+d*w-p
    if z>q[v]:q[v]=z;change=True
   if not change:break
  else:raise AssertionError('positive cycle')
  assert all(q[v]-q[u]>=d*w-p for u,v,w in ed)
  adj=[[]for _ in st]
  for u,v,w in ed:adj[u].append((v,w,q[v]-q[u]))
  c=cycles[h];assert c[0]==c[-1] and all(any(v==j for v,w,diff in adj[i])for i,j in zip(c,c[1:]))
  assert sum(st[u][0].bit_count()for u in c[:-1])*d==p*(len(c)-1)
  AUTO[h]=(st,adj,rho,q);AUTO_STATS[h]={'states':len(st),'edges':len(ed),'rho':str(rho),'passes':k+1,'cycle_masks':[st[u][0]for u in c[:-1]]}
def strip_term(T,h,K):
 st,adj,rho,q=AUTO[h];cat=lambda x:x if x<T else T+(x-T)%2
 d=rho.denominator;scale=5*K.denominator*d
 c0=(1-K/5)*2*(h+2)+K;pen=(K/5-1)*(h+2)
 start=(0,0,0);D={start:0};heap=[(0,*start)];res={};full=(1<<h)-1
 wcost={ (w,diff):int((pen-K*w+K*F(diff,d))*scale)for E in adj for v,w,diff in E}
 assert min(wcost.values())>=0
 assert all(F(wcost[w,diff],scale)==pen-K*w+K*F(diff,d)for w,diff in wcost)
 kq=int(K*scale/d);s0=int(c0*scale);assert F(kq)==K*scale/d and F(s0)==c0*scale
 while heap:
  cost,u,n,f=heappop(heap)
  if cost!=D.get((u,n,f)):continue
  prev=st[u][0]
  if n>=h:
   mask=(4 if f&4 else 0)|(1 if f&1 else 0)|(2 if f&2 and prev>>(h-1)&1 else 0)|(8 if prev|(prev>>1)==full else 0)
   val=s0+kq*(q[u]-q[0])-cost
   res[(h,n,mask)]=max(res.get((h,n,mask),-10**100),val)
  for v,w,diff in adj[u]:
   c=st[v][0];nn=cat(n+1)
   if n==0:ff=(4 if (c|(c<<1))&full==full else 0)|(1 if c&1 else 0)|2
   else:ff=(f&4)|(f&1 if (c|prev)&1 else 0)|(f&2 if (c|prev)>>(h-1)&1 else 0)
   z=cost+wcost[w,diff];t=(v,nn,ff)
   if z<D.get(t,10**100):D[t]=z;heappush(heap,(z,*t))
 STATS[h]={'extended_states':len(D),'terminal_masks':len(res),'min_edge_cost':min(wcost.values())}
 return {k:F(v,scale)for k,v in res.items()}
T=8;N=T+2
def cat(x):return x if x<T else T+(x-T)%2
def tr(mask):return ((mask&1)<<2)|((mask&2)<<2)|((mask&4)>>2)|((mask&8)>>2)
def certificate(data):
 V={tuple(map(int,k.split(','))):F(v)for k,v in data.items()}
 rs={};term=[]
 def add(m,n,bits,A,P):
  rs.setdefault((m,n),set()).add(bits);term.append(((m,n,bits),A,P))
 for n in range(2,N):
  add(0,n,0,2*(n+2),0);add(n,0,0,2*(n+2),0)
  A=3*(n+2)
  lst=[15]if n%2 else [1|4,2|8]+([4|8]if n>=4 else [])
  for b in lst:add(1,n,b,A,(n+1)//2);add(n,1,tr(b),A,(n+1)//2)
  add(1,n,0,A,(n+1)//2-1);add(n,1,0,A,(n+1)//2-1)
  if n>=6:add(n,n,0,(n+2)**2,n)
 ST={}
 for h in range(2,6):
  for (m,n,b),v in strip_term(T,h,K).items():
   ST[m,n,b]=v;rs.setdefault((m,n),set()).add(b)
   if m!=n:ST[n,m,tr(b)]=v;rs.setdefault((n,m),set()).add(tr(b))
 def transitions(emit):
  for n in range(2,N):
   for a in range(1,N):
    b=cat(a+1)
    if min(b,n)<=5:continue
    for x in list(rs.get((a,n),[])):
     for z in (x&1,x&2):emit((b,n,z),[(a,n,x)],K*F(n+2,5)-(n+2),'unary')
    for x in list(rs.get((n,a),[])):
     for z in (x&4,x&8):emit((n,b,z),[(n,a,x)],K*F(n+2,5)-(n+2),'unary')
   for a in range(N):
    for b in range(N):
     c=cat(a+b+2)
     if min(c,n)<=5:continue
     for x in list(rs.get((a,n),[])):
      for y in list(rs.get((b,n),[])):
       z=(x&1)|(y&2);cost=K*int(bool(x&2)and bool(y&1));emit((c,n,z),[(a,n,x),(b,n,y)],cost,'binary')
     for x in list(rs.get((n,a),[])):
      for y in list(rs.get((n,b),[])):
       z=(x&4)|(y&8);cost=K*int(bool(x&8)and bool(y&4));emit((n,c,z),[(n,a,x),(n,b,y)],cost,'binary')
 passes=0
 while True:
  before=sum(map(len,rs.values()))
  def reach(p,cs,cost,kind):rs.setdefault(p[:2],set()).add(p[2])
  transitions(reach);passes+=1
  if sum(map(len,rs.values()))==before:break
 assert set(V)=={(m,n,x)for (m,n),L in rs.items()for x in L}
 count={'terminal':0,'unary':0,'binary':0};tight=count.copy();mins={}
 def test(v,kind):
  assert v>=0,(kind,v)
  count[kind]+=1
  if v==0:tight[kind]+=1
  mins[kind]=min(mins.get(kind,v),v)
 for s,A,P in term:
  ex=A-K*(F(A,5)-1-P);test(V[s]-ex,'terminal')
  # Direct check representative and arbitrarily larger same-parity terminal sizes;
  # analytic monotonicity proof covers all intermediate sizes.
  m,n,mask=s
  for t in (2,4,50,1000):
   if n>=T and m<=1:
    A2=(m+2)*(n+t+2);P2=0 if m==0 else P+t//2
   elif m>=T and n<=1:
    A2=(m+t+2)*(n+2);P2=0 if n==0 else P+t//2
   elif m==n>=T:
    A2=(m+t+2)**2;P2=P+t
   else:continue
   assert A2-K*(F(A2,5)-1-P2)<=ex
 for s,v in ST.items():test(V[s]-v,'terminal')
 def test_transition(p,cs,cost,kind):test(V[p]-sum(V[x]for x in cs)+cost,kind)
 transitions(test_transition)
 assert max(V.values())==15 and K==55 and F(1,5)-1/K==BOUND and BOUND/2==C
 return V,{'states':len(V),'closure_passes':passes,'counts':count,'tight':tight,'min_slacks':{k:str(v)for k,v in mins.items()},'max_potential':str(max(V.values())),'certified_K':str(K),'strip_terminal_states':len(ST),'pack_coeff':str(BOUND),'C_upper':str(C)}
def widths(g):return [a+b for a,b in zip(g,g[1:])]
def windows(a,b):
 A=[F(0)];B=[F(0)]
 for x in a:A.append(A[-1]+x)
 for x in b:B.append(B[-1]+x)
 return [(A[i]+B[j],A[i+1]+B[j+1],i,j)for i in range(len(a))for j in range(len(b))]
def greedy(V):
 S=[];e=None
 for l,u,i,j in sorted(V,key=lambda z:(z[1],z[0],z[2],z[3])):
  if e is None or l>=e:S.append((l,u,i,j));e=u
 return S
def control(V):
 R=random.Random(937505);nodes=leaves=unary=binary=packed=flags=0;mx=F(0)
 def actual_flags(S,m,n):
  def blocked(i,j):return any(abs(i-u)<=1 and abs(j-v)<=1 and(i-u==0 or j-v==0 or(i-u)*(j-v)<0)for u,v in S)
  if min(m,n)==0:return 0
  return (int(all(blocked(-1,j)for j in range(n)))|2*int(all(blocked(m,j)for j in range(n)))|4*int(all(blocked(i,-1)for i in range(m)))|8*int(all(blocked(i,n)for i in range(m))))
 def rec(S,m,n):
  nonlocal nodes,leaves,unary,binary,flags
  nodes+=1;A=(m+2)*(n+2);P=len(S);ex=A-K*(F(A,5)-1-P)
  if min(m,n)<=1:
   leaves+=1
   if min(m,n)==1 and P==(max(m,n)+1)//2:b=actual_flags(S,m,n)
   else:b=0
  else:
   row=[sum(i==u for i,j in S)for u in range(m)];col=[sum(j==u for i,j in S)for u in range(n)]
   if min(m,n)<=5:
    leaves+=1;b=actual_flags(S,m,n)
    h=min(m,n);W=max(m,n);Q=S if m<=n else {(j,i)for i,j in S};u=0
    st,adj,rho,q=AUTO[h]
    for j in range(W):
     c=sum(1<<i for i in range(h)if(i,j)in Q);nx=[v for v,w,d in adj[u]if st[v][0]==c]
     assert len(nx)==1,(h,W,c,u);u=nx[0]
   elif row==[1]*m and col==[1]*n:
    leaves+=1;b=15 if m==n==2 else 0
   elif row[0]==0:
    unary+=1;b=rec({(i-1,j)for i,j in S},m-1,n)&2
   elif row[-1]==0:
    unary+=1;b=rec(S,m-1,n)&1
   elif col[0]==0:
    unary+=1;b=rec({(i,j-1)for i,j in S},m,n-1)&8
   elif col[-1]==0:
    unary+=1;b=rec(S,m,n-1)&4
   else:
    for ax,L in [(0,row),(1,col)]:
     found=False
     for u in range(len(L)-1):
      bridge=L[u]+L[u+1]
      if bridge>1:continue
      binary+=1
      if ax==0:
       x=rec({(i,j)for i,j in S if i<u},u,n);y=rec({(i-u-2,j)for i,j in S if i>=u+2},m-u-2,n)
       if x&2 and y&1:assert not bridge
       b=(x&1)|(y&2)
      else:
       x=rec({(i,j)for i,j in S if j<u},m,u);y=rec({(i,j-u-2)for i,j in S if j>=u+2},m,n-u-2)
       if x&8 and y&4:assert not bridge
       b=(x&4)|(y&8)
      found=True;break
     if found:break
    else:raise AssertionError('missing separator')
  flags+=b.bit_count();assert b&actual_flags(S,m,n)==b
  assert (cat(m),cat(n),b)in V and ex<=V[cat(m),cat(n),b],(m,n,b,ex)
  return b
 for z in range(320):
  m=R.randint(2,30);n=R.randint(2,30)
  if z%4==0:g=[F(R.randint(1,20))for _ in range(m+1)];h=[F(R.randint(1,20))for _ in range(n+1)]
  elif z%4==1:g=[F(R.randint(1,20))*F(10)**R.randint(-8,8)for _ in range(m+1)];h=[F(R.randint(1,20))*F(10)**R.randint(-8,8)for _ in range(n+1)]
  elif z%4==2:
   l=list(range(m+n+2));R.shuffle(l);g=[F(4)**x for x in l[:m+1]];h=[F(4)**x for x in l[m+1:]]
  else:g=[F(10)**R.randint(-4,4)for _ in range(m+1)];h=[F(10)**R.randint(-4,4)for _ in range(n+1)]
  W=greedy(windows(widths(g),widths(h)));S={(i,j)for _,__,i,j in W};packed+=len(S)
  rec(S,m,n);A=(m+2)*(n+2)
  assert len(S)<=BOUND*A-1+15/K
  mx=max(mx,F(len(S),A))
 assert nodes==leaves+unary+binary
 return {'stocks':320,'nodes':nodes,'leaves':leaves,'unary':unary,'binary':binary,'guaranteed_blocked_sides':flags,'packed_requests':packed,'max_finite_padded_density':str(mx)}
def physical_strip():
 g=[F(x)for x in [1,1,1,9,1,1]];B=[25,1,3,1,1];Q=[1,18,0,21,0]
 expected=[(0,28),(28,34),(34,38),(38,50),(50,56),(58,62)]
 def actual(n):
  h=[F(B[i%5])for i in range(n+1)]
  W=[w for w in windows(widths(g),widths(h))if Q[w[3]%5]>>w[2]&1]
  assert len(greedy(W))==len(W)
  return sorted((int(l),int(u))for l,u,_,__ in W)
 assert actual(5)==expected
 assert actual(100)==sorted((l+62*j,u+62*j)for j in range(20)for l,u in expected)
 return {'A_site_gaps':[1,1,1,9,1,1],'B_gap_period':B,'column_masks':Q,'exact_period_windows':expected,'period_shift':62,'checked_requests':120,'asymptotic_physical_strip_slope':'6/5'}
def check(data):
 build_auto();V,cert=certificate(data);return {'automata':AUTO_STATS,'thin_terminals':STATS,'certificate':cert,'native_controls':control(V),'physical_five_row_strip':physical_strip()}
if __name__=='__main__':
 from pathlib import Path
 print(json.dumps(check(json.loads(Path(__file__).with_name('potential.json').read_text())),sort_keys=True))
