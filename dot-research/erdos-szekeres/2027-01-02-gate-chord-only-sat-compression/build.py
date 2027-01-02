from itertools import combinations,product
from pathlib import Path
from collections import defaultdict,Counter
import sys,json,argparse
# Public standalone local ray order helpers (no geometry realization assumptions in relaxation)
from geometry import types,cr,ins
T=list(types());MASKS=[(0,3),(0,4),(1,3),(1,4),(1,5),(2,4),(2,5)];B=[sum(1<<i for i in range(a+1,b+1))for a,b in MASKS]
def cmp(a,b):return (a>b)-(a<b)
def between(a,b,c):
 return all(min(x,z)<=y<=max(x,z)for x,y,z in zip(a,b,c))
def ordered_pair(a,b):return all(x<=y for x,y in zip(a,b))or all(x>=y for x,y in zip(a,b))
def type_masks():
 P=[]
 for m,b,h in T:
  p0,e=h[0]//2,h[0]%2;Q=set()
  for p in range(6):
   if not(p<=p0 if not e else p0<p<=5):continue
   s=[i for i in range(6)if cr(2*p,ins(h[i],p))<0];g=(s[0]-1,s[-1])
   if g in MASKS:Q.add(MASKS.index(g))
  P.append(Q)
 return P
TM=type_masks()
def pair_joint_table():
 good=set();n=8;PP=list(combinations(range(8),3));IDX={p:i for i,p in enumerate(PP)}
 def ix(a,b,c):
  t=(a,b,c);return (IDX[tuple(sorted(t))],(-1)**sum(t[i]>t[j]for i in range(3)for j in range(i+1,3)))
 ac=[[(i,(-1)**j)for j,i in enumerate([IDX[s[:j]+s[j+1:]]for j in range(4)])]for s in combinations(range(8),4)]
 GP=[]
 for a in range(8):
  for b,c,d,e in combinations([i for i in range(8)if i!=a],4):
   GP.append((ix(a,b,c),ix(a,d,e),ix(a,b,d),ix(a,c,e),ix(a,b,e),ix(a,c,d)))
 for t,u in product(range(len(T)),repeat=2):
  h,h1=T[t][2],T[u][2]
  for z in sorted(TM[t]&TM[u]):
   V=[]
   for i,j,k in PP:
    v=1 if k<6 else cr((h if k==6 else h1)[i],(h if k==6 else h1)[j])if j<6 else -1 if B[z]>>i&1 else 1
    V.append(v)
   if not all(len({V[i]*s for i,s in L})==2 for L in ac):continue
   def e(x,y):return V[x[0]]*V[y[0]]*x[1]*y[1]
   if not all(not(e(a,b)==-e(c,d)==e(f,g))for a,b,c,d,f,g in GP):continue
   good.add((t,u,z))
 assert len(good)==712
 return good
class CNF:
 def __init__(self,path):
  self.N={};self.cl=0;self.f=Path(path).open('w');self.h='p cnf %010d %010d\n';self.f.write(self.h%(0,0));self.true=self.var('constant');self.f.write(str(self.true)+' 0\n');self.cl=1
 def var(self,*K):
  v=self.N.get(K)
  if v is None:v=len(self.N)+1;self.N[K]=v
  return v
 def add(self,*L):
  S=set(L)
  if self.true in S or any(-x in S for x in S):return
  S.discard(-self.true);self.f.write(' '.join(map(str,sorted(S,key=lambda x:(abs(x),x))))+' 0\n');self.cl+=1
 def end(self):
  self.f.seek(0);self.f.write(self.h%(len(self.N),self.cl));self.f.close()
def build(n,path,fix=None,typestrong=True):
 C=CNF(path);v=C.var;add=C.add;true=C.true;Q=range(n);stats=[]
 def report(s):stats.append((s,len(C.N),C.cl));print(*stats[-1],flush=True)
 def M(i,j,t):
  assert i<j
  return v('m',i,j,t)
 def Ch(i,j,k):
  p=(i,j,k);return (-1)**sum(p[a]>p[b]for a in range(3)for b in range(a+1,3))*v('chi',*sorted(p))
 def ge(ax,side,t,i,k):
  if k<=0:return true
  if k>4:return -true
  return v('bound',ax,side,t,i,k)
 def increase(ax,t,i,j,h,G):
  L=[-x for x in G]
  for k in range(5):add(*L,-ge(ax,0,t,i,k),ge(ax,1,t,j,k+h))
 # One-hot pair masks and four exact monotone endpoint-threshold bits.
 def A(i,j,k):return v('maskbit',i,j,k)
 def RH(i,j,h):
  return -true if h==0 else true if h==3 else -A(i,j,h-1)if h<3 else A(i,j,h-2)
 def MB(t):a,b=MASKS[t];return(a>=1,a>=2,b>=4,b>=5)
 for i,j in combinations(Q,2):
  L=[M(i,j,t)for t in range(7)];add(*L)
  for t in range(7):
   for k,z in enumerate(MB(t)):add(-M(i,j,t),A(i,j,k)if z else -A(i,j,k))
 # Nine chord signs replace the 26 one-hot ray type variables entirely.
 H=list(combinations(range(6),2));S=[[cr(h[a],h[b])for a,b in H]for _,_,h in T]
 Active=[k for k in range(15)if len({s[k]for s in S})>1];assert len(Active)==9
 def Chord(i,k):return v('chord',i,k)if k in Active else S[0][k]*true
 def Qray(i,a,b):
  assert a!=b
  return (1 if a<b else -1)*Chord(i,H.index(tuple(sorted((a,b)))))
 if typestrong:
  J=pair_joint_table()
  # Audit the complete angular mask and two-center chord identities exactly.
  def qsign(u,a,b):return (1 if a<b else -1)*S[u][H.index(tuple(sorted((a,b))))]
  for u in range(26):
   for a in range(6):
    Z=[qsign(u,a,(a+k)%6)for k in range(1,6)];assert Z[0]==1 and Z[-1]==-1 and all(x>=y for x,y in zip(Z,Z[1:]))
   for t,(a,b)in enumerate(MASKS):assert (t in TM[u])==(qsign(u,a,(b+1)%6)<0 and qsign(u,a+1,b)>0)
  for u,w in product(range(26),repeat=2):
   for t in range(7):
    ok=t in TM[u]&TM[w]
    for k,(a,b)in enumerate(H):
     x,y=S[u][k],S[w][k]
     if x==y:continue
     ha=bool(B[t]>>a&1);hb=bool(B[t]>>b&1)
     ok=ok and ((not ha and hb)if x<y else(ha and not hb))
    assert ok==((u,w,t)in J)
  # Each row's angular halfcircle is a prefix in cyclic Hull order; these 12 nontrivial
  # binary sign clauses characterize precisely all 26 one-center types.
  for i in Q:
   for a in range(6):
    Z=[Qray(i,a,(a+k)%6)for k in range(1,6)]
    for u,w in zip(Z,Z[1:]):add(u,-w)
  for i,j in combinations(Q,2):
   for t,(a,b)in enumerate(MASKS):
    for u in (i,j):add(-M(i,j,t),-Qray(u,a,(b+1)%6));add(-M(i,j,t),Qray(u,a+1,b))
   for k in Active:
    a,b=H[k];r,s=Chord(i,k),Chord(j,k);ha,hb=RH(i,j,a),RH(i,j,b)
    add(r,-s,-ha);add(r,-s,hb);add(-r,s,ha);add(-r,s,-hb)
 report('pair types')
 # Cup/cap forces the two mask coordinates to be monotone across all three forward edges.
 for i,j,k in combinations(Q,3):
  s=Ch(i,j,k)
  for t in range(4):
   u,m,w=A(i,j,t),A(i,k,t),A(j,k,t)
   add(-s,-u,m);add(-s,-m,w);add(s,-w,m);add(s,-m,u)
  for t,(a,b)in enumerate(MASKS):
   if b-a!=3:add(-M(i,j,t),-M(j,k,t),s if b-a==4 else -s)
 # At most one switch iff no three-subsequence has alternating signs.
 for U in combinations(Q,4):
  Z=[Ch(*t)for t in combinations(U,3)]
  for a,b,c in combinations(Z,3):add(-a,b,-c);add(a,-b,c)
 report('triangle and signotope')
 # exact independent per-block entry/exit variables, range 0..4 both axes (Y minus3)
 for ax in(0,1):
  for t in range(7):
   for i in Q:
    for side in(0,1):
     for k in range(1,4):add(-ge(ax,side,t,i,k+1),ge(ax,side,t,i,k))
    increase(ax,t,i,i,0,[])
    if t<6:
     for k in range(1,5):add(-ge(ax,1,t,i,k),ge(ax,0,t+1,i,k))
 # In a mixed block the long axis has a single static rank R between E and F.
 # Its monochromatic legal chronological paths are exactly directed chains of the pair graph.
 for t,(a,b)in enumerate(MASKS):
  if b-a==3:continue
  ax=0 if b-a==4 else 1
  for i in Q:
   for k in range(1,4):add(-ge(ax,2,t,i,k+1),ge(ax,2,t,i,k))
   for k in range(1,5):add(-ge(ax,0,t,i,k),ge(ax,2,t,i,k));add(-ge(ax,2,t,i,k),ge(ax,1,t,i,k))
 for i,j in combinations(Q,2):
  for t,(a,b)in enumerate(MASKS):
   m=M(i,j,t)
   for ax,(lo,hi)in enumerate([(a,b-1),(b-3,2+a)]):
    for u in(i,j):add(-m,ge(ax,0,t,u,lo));add(-m,-ge(ax,1,t,u,hi+1))
    u,w=(i,j)if not ax else(j,i)
    if b-a!=3 and ax==(0 if b-a==4 else 1):
     for k in range(5):add(-m,-ge(ax,2,t,u,k),ge(ax,2,t,w,k+1))
    else:increase(ax,t,u,w,1,[m])
 # In a balanced block all temporal transfers are length <=2; retain the original short guards.
 for i,j,k in combinations(Q,3):
  s=Ch(i,j,k)
  for t,(a,b)in enumerate(MASKS):
   if b-a!=3:continue
   G=[M(i,j,t),M(j,k,t)]
   increase(0,t,i,k,2,G+[s]);increase(1,t,k,i,2,G+[-s])
 for i,j,k,l in combinations(Q,4):
  for t,(a,b)in enumerate(MASKS):
   if b-a!=3:continue
   G=[M(i,j,t),M(j,k,t),M(k,l,t)];s,u=Ch(i,j,k),Ch(j,k,l)
   add(*[-x for x in G],-s,-u);add(*[-x for x in G],s,u)
 report('block boundary schedules')
 # Equivalent outer-arc reduction: only arcs containing both anchors need clauses.
 # Their positive-turn walks have one prescribed direction switch; the unique feasible lengths
 # of the two monotone parts follow from their rank-box widths, all others impossible.
 for g in range(4,6):
  for a in range(6):
   arc=sum(1<<((a+k)%6)for k in range(g))
   if not(arc&1 and arc&8):continue
   U=[t for t in range(7)if B[t]&~arc==0];W=[t for t in range(7)if (B[t]^63)&~arc==0]
   fw=max(MASKS[t][1]-1 for t in U)-min(MASKS[t][0]for t in U)if U else 0
   rw=max(2+MASKS[t][0]for t in W)-min(MASKS[t][1]-3 for t in W)if W else 0
   splits=[(x,g-x)for x in range(1,fw+1)if 1<=g-x<=rw]
   assert len(splits)==1
   rf,rr=splits[0]
   excluded=[j for j in range(6)if not arc>>j&1];first=1 if excluded[0] in(1,2)else-1
   assert all(j in((1,2)if first==1 else(4,5))for j in excluded)
   D=[{},{}]
   for i,j in combinations(Q,2):
    for q,(u,w,good)in enumerate(((i,j,U),(j,i,W))):
     if not good:continue
     f=v('arc',arc,u,w);add(-f,*[M(i,j,t)for t in good])
     for t in good:add(-M(i,j,t),f)
     D[q][u,w]=f
   dir0=0 if first==1 else 1;dir1=1-dir0;R0,R1=(rf,rr)if first==1 else(rr,rf)
   # Prefix first direction, suffix second direction, flags store exact relevant chain lengths by implications.
   def run(d,steps,suffix):
    E=D[d];pred=defaultdict(list);succ=defaultdict(list)
    for u,w in E:pred[w].append(u);succ[u].append(w)
    F=E
    for l in range(2,steps+1):
     N={}
     for u,w in E:
      if not suffix:Z=[(z,F[z,u],Ch(z,u,w))for z in pred[u]if(z,u)in F]
      else:Z=[(z,F[w,z],Ch(u,w,z))for z in succ[w]if(w,z)in F]
      if not Z:continue
      f=v('arcrun',arc,suffix,l,u,w);N[u,w]=f
      for z,p,turn in Z:add(-p,-E[u,w],-turn,f)
     F=N
    return F
   L=run(dir0,R0,False);R=run(dir1,R1,True);Next=defaultdict(list)
   for v0,w in R:Next[v0].append(w)
   for u,v0 in L:
    for w in Next[v0]:
     if u!=w:add(-L[u,v0],-R[v0,w],-Ch(u,v0,w))
 report('outer arc walks')
 # inner convex7 must have 3+4 opposite chains, since real X/Y ranks bound all chains<=4 edges.
 for l in(4,5):
  for A in combinations(Q,l):
   Z=[Ch(*A[i:i+3])for i in range(l-2)]
   for d in(1,-1):add(*[-d*z for z in Z],v('chain',d,l-1,A[0],A[-1]))
 for i,j in combinations(Q,2):
  for d in(1,-1):add(-v('chain',d,3,i,j),-v('chain',-d,4,i,j))
 report('inner chains')
 if fix:
  data=json.loads(Path(fix).read_text());assert data['n']==n
  for i,j,t in data['mask']:add(M(i,j,t))
  for i,j,k,s in data['sign']:add(s*Ch(i,j,k))
  if typestrong:
   for i,t in enumerate(data['types']):
    for k in Active:add(S[t][k]*Chord(i,k))
  report('fixed actual geometry positive control')
 C.end()
 # all names allow exact decoding of a SAT signature; deterministic regenerated mapping
 P=Path(path);P.with_suffix('.vars.json').write_text(json.dumps({'n':n,'typestrong':typestrong,'fix':fix,'stats':stats,'vars':[list(x)for x,w in sorted(C.N.items(),key=lambda t:t[1])]},separators=(',',':'))+'\n')
 return stats
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('n',type=int);p.add_argument('path');p.add_argument('--fix');p.add_argument('--no-types',action='store_true');a=p.parse_args();build(a.n,a.path,a.fix,not a.no_types)
