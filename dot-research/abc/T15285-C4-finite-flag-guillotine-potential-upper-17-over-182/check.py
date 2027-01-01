from fractions import Fraction as F
from itertools import product
import json,random
K=F(455,6);BOUND=F(17,91);C=F(17,182)
T=6;N=T+2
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
  if n==2:add(n,n,15,(n+2)**2,n)
  else:add(n,n,0,(n+2)**2,n)
 def transitions(emit):
  for n in range(2,N):
   for a in range(1,N):
    b=cat(a+1)
    for x in list(rs.get((a,n),[])):
     for z in (x&1,x&2):emit((b,n,z),[(a,n,x)],K*F(n+2,5)-(n+2),'unary')
    for x in list(rs.get((n,a),[])):
     for z in (x&4,x&8):emit((n,b,z),[(n,a,x)],K*F(n+2,5)-(n+2),'unary')
   for a in range(N):
    for b in range(N):
     c=cat(a+b+2)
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
 def test_transition(p,cs,cost,kind):test(V[p]-sum(V[x]for x in cs)+cost,kind)
 transitions(test_transition)
 assert max(V.values())==15 and K==F(455,6) and F(1,5)-1/K==BOUND and BOUND/2==C
 # Exact obstruction for this conservative grammar (not a physical lower bound).
 A=(2,1,5);B=(2,2,15);X=(1,5,15);Y=(5,1,15)
 for s,e in [(A,12-K*F(2,5)),(B,16-K*F(1,5)),(X,21-K*F(1,5)),(Y,21-K*F(1,5))]:assert V[s]>=e
 chain=[((2,5,12),[A,B]),((5,5,1),[X,(2,5,12)]),((5,6,4),[(5,5,1),Y]),((5,7,12),[(5,6,4),Y]),((6,7,0),[(5,7,12)]*2),((6,7,0),[(6,7,0)]*2)]
 for p,cs in chain:assert V[p]>=sum(V[x]for x in cs)
 assert 91-K*F(6,5)==0
 return V,{'states':len(V),'closure_passes':passes,'counts':count,'tight':tight,'min_slacks':{k:str(v)for k,v in mins.items()},'max_potential':str(max(V.values())),'grammar_exact_K':str(K),'pack_coeff':str(BOUND),'C_upper':str(C)}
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
   if row==[1]*m and col==[1]*n:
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
def check(data):
 V,cert=certificate(data);return {'certificate':cert,'native_controls':control(V)}
if __name__=='__main__':
 from pathlib import Path
 print(json.dumps(check(json.loads(Path(__file__).with_name('potential.json').read_text())),sort_keys=True))
