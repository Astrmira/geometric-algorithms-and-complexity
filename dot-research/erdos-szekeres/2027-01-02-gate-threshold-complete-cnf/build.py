from itertools import combinations
from collections import defaultdict
from pathlib import Path
from tempfile import TemporaryDirectory
from subprocess import run
import hashlib,sys,shutil,json
from geometry import bits,features,V,W,gate,ordermodel,topo
N=54;A=list(range(N));Comm={(0,1),(1,2),(2,3),(4,5),(5,6),(7,8),(8,9)}
def build(dest,n,positive=False,canonical=True):
 names={};val={};count=0
 if positive:
  assert n==26
  from random import Random
  order=list(range(10));Random(0).shuffle(order);order=order[::-1]
  rank={f:i for i,f in enumerate(order)}
  if canonical:
   E={(f,g)for f,g in combinations(range(10),2)if(f,g)not in Comm and rank[f]<rank[g]}
   E|={(g,f)for f,g in combinations(range(10),2)if(f,g)not in Comm and rank[g]<rank[f]}
   order=topo(E);rank={f:i for i,f in enumerate(order)}
  G={i for i,A0 in enumerate(V)if(A0[1][0]>0)==(A0[-2][0]<4)};assert len(G)==26
  pos,sg=ordermodel(order)
 def v(*k):
  if k not in names:names[k]=len(names)+1;val[names[k]]=False
  return names[k]
 def true(x):return val[abs(x)]==(x>0)
 def setv(x,z):
  if positive:val[abs(x)]=(bool(z)==(x>0))
 def mark(x,ante):
  if positive and all(true(y)for y in ante):setv(x,True)
 def add(*x):
  nonlocal count
  C=list(dict.fromkeys(x));f.write(' '.join(map(str,C))+' 0\n');count+=1
 def live(p):return v('live',p)
 def gt(a,b):return v('gt',min(a,b),max(a,b))*(1 if a<b else -1)
 def chi(x,y,z):
  p=x,y,z;sgn=(-1)**sum(p[i]>p[j]for i,j in((0,1),(0,2),(1,2)));q=v('chi',*sorted(p))*sgn
  if positive:setv(q,sg(x,y,z)>0)
  return q
 def direction(x,y):return v('dir',x,y)
 def opt(x,y,f):return v('opt',min(x,y),max(x,y),f)
 with TemporaryDirectory()as tmp:
  tmp=Path(tmp);f=(tmp/'clauses').open('w')
  for x in A:
   z=live(x)
   if positive:setv(z,x in G)
  for a,b in combinations(range(10),2):
   z=gt(a,b)
   if positive:setv(z,rank[a]<rank[b])
  for a,b,c in combinations(range(10),3):
   add(-gt(a,b),-gt(b,c),-gt(c,a));add(-gt(a,c),-gt(c,b),-gt(b,a))
  if canonical:
   for a,b in sorted(Comm):
    Z=[]
    for h in range(10):
     if h in(a,b)or tuple(sorted((a,h)))in Comm:continue
     z=v('between',a,b,h);u=gt(b,h);w=gt(h,a);Z.append(z);mark(z,[u,w])
     add(-z,u);add(-z,w);add(-u,-w,z)
    add(-gt(b,a),*Z)
  O={};allO={};ad=defaultdict(list)
  for x,y in combinations(A,2):
   F=[i for i in range(10)if(bits[x]^bits[y])>>i&1];R=[]
   for f0 in F:
    u,w=(x,y)if bits[y]>>f0&1 else(y,x);z=opt(x,y,f0);t=features[f0][0];a,b=gate(f0)
    Xu,Yu=V[u][t];Xw,Yw=V[w][t]
    assert a<=Xu<Xw<b<=Yw<Yu<6+a
    i,j=Xu+1,Yw-2;assert 1<=i<=4 and 1<=j<=4
    mask=sum(1<<h for h in range(a+1,b+1));row=(u,w,f0,z,i,j,mask);R.append(row);O.setdefault((u,w),[]).append(row)
    if positive:setv(z,x in G and y in G and f0==min(F,key=lambda i:rank[i]))
    add(-z,live(x));add(-z,live(y));q=direction(u,w);add(-z,q);mark(q,[z])
    for g in F:
     if g!=f0:add(-z,gt(f0,g))
   add(-live(x),-live(y),*[r[3]for r in R]);allO[x,y]=R
   for i,j in combinations([r[3]for r in R],2):add(-i,-j)
  for e,R in O.items():add(-direction(*e),*[r[3]for r in R]);ad[e[0]].append(e[1])
  print('options',len(names),count,flush=True)
  for x,y in O:
   for z in ad[y]:
    if z==x:continue
    if(x,z)in O:add(-direction(x,y),-direction(y,z),direction(x,z))
    else:add(-direction(x,y),-direction(y,z))
    for a in O[x,y]:
     for b in O[y,z]:
      u,w=a[2],b[2]
      if u==w:add(-a[3],-b[3]);continue
      add(-a[3],-b[3],chi(x,y,z)*(1 if u<w else -1))
  print('sign',len(names),count,flush=True)
  for g in range(2,6):
   for a in range(6):
    G0=sum(1<<((a+t)%6)for t in range(g));D={};J=defaultdict(list)
    for(x,y),R in allO.items():
     for u,w in((x,y),(y,x)):
      Q=[r[3]for r in R if (r[6]if(r[0],r[1])==(u,w)else r[6]^63)&~G0==0]
      if not Q:continue
      z=v('arc',G0,u,w);D[u,w]=z;J[u].append(w);add(-z,*Q)
      for q in Q:add(-q,z);mark(z,[q])
    step=D.copy()
    for t in range(2,g+1):
     nxt={}
     for(x,y),p in step.items():
      for z in J[y]:
       if z==x:continue
       q=D[y,z];c=chi(x,y,z)
       if t==g:add(-p,-q,-c)
       else:
        if(y,z)not in nxt:nxt[y,z]=v('arcpath',G0,t,y,z)
        h=nxt[y,z];add(-p,-q,-c,h);mark(h,[p,q,c])
     step=nxt
   print('arc',g,len(names),count,flush=True)
  def potential(c,m):
   def allowed(e,t):return any(t<=(r[4]if c==1 else 5-r[5])<=4-m+t for r in O[e])
   E=[set(e for e in O if allowed(e,t))for t in range(1,m+1)]
   S={(x,x,y)for x,y in E[0]};P=[S]
   for t in range(1,m):
    S={(p,y,z)for p,x,y in S for z in ad[y]if z not in(p,x,y)and(y,z)in E[t]and(p,z)in O};P.append(S)
   return P,E,{(p,y)for p,x,y in P[-1]}
  R={(c,m):potential(c,m)for c in(1,-1)for m in(3,4)}
  for(c,m),(P,E,ends)in R.items():
   ends=ends&R[-c,7-m][2]
   good={(p,x,y)for p,x,y in P[-1]if(p,y)in ends};G1=[good]
   for t in range(m-2,-1,-1):
    good={(p,x,y)for p,x,y in P[t]if any((p,y,z)in good and z not in(p,x,y)for z in ad[y])};G1.append(good)
   G1.reverse();Z={(p,x,y):direction(x,y)for p,x,y in sorted(G1[0])}
   for t in range(1,m):
    Q={}
    for p,x,y in sorted(G1[t-1]):
     for z in ad[y]:
      q=p,y,z
      if z in(p,x,y)or q not in G1[t]:continue
      if q not in Q:Q[q]=v('chain',c,m,t+1,p,y,z)
      a,b,d=Z[p,x,y],direction(y,z),c*chi(x,y,z);w=Q[q];add(-a,-b,-d,w);mark(w,[a,b,d])
    Z=Q
   for(p,x,y),q in Z.items():
    z=v('end',c,m,p,y);add(-q,z);mark(z,[q])
   print('chain',c,m,len(names),count,flush=True)
  for c in(1,-1):
   for p,y in sorted(R[c,4][2]&R[-c,3][2]):add(-v('end',c,4,p,y),-v('end',-c,3,p,y))
  # Exactly n live labels by two simple forward prefix counters.
  for mode,b in [(0,n),(1,54-n)]:
   def z(i,k):return v('count',mode,i,k)
   for i in range(55):
    add(z(i,0));setv(z(i,0),True)
   for k in range(1,b+2):add(-z(0,k))
   num=0
   for i,u in enumerate(A,1):
    q=live(u)*(1 if mode==0 else -1)
    if positive:num+=true(q)
    for k in range(1,b+2):
     add(-z(i-1,k),z(i,k));add(-z(i-1,k-1),-q,z(i,k))
     setv(z(i,k),num>=k)
   add(-z(54,b+1))
  f.close()
  with open(dest,'wb')as o:
   o.write(f'p cnf {len(names)} {count}\n'.encode())
   with (tmp/'clauses').open('rb')as g:shutil.copyfileobj(g,o)
 if positive:
  good=0
  with open(dest)as f:
   hdr=f.readline().split();assert hdr==['p','cnf',str(len(names)),str(count)]
   for l in f:
    q=list(map(int,l.split()));assert q[-1]==0 and any(true(x)for x in q[:-1]),(good,q)
    good+=1
  assert good==count
  print('POSITIVE all',good,'CNF clauses satisfied by canonical real middle26 assignment',flush=True)
  # Hash exact truth vector for independent controls.
  h=hashlib.sha256(bytes(val[i]for i in range(1,len(names)+1))).hexdigest()
 else:h=None
 sha=hashlib.sha256()
 with open(dest,'rb')as f:
  while True:
   b=f.read(1<<20)
   if not b:break
   sha.update(b)
 print('DIMACS',n,len(names),count,sha.hexdigest(),'assignment',h,flush=True)
 return dict(n=n,vars=len(names),clauses=count,sha256=sha.hexdigest(),assignment_sha256=h)
if __name__=='__main__':
 target=int(sys.argv[1]);dest=sys.argv[2];pos='--positive'in sys.argv;can='--no-canonical'not in sys.argv
 R=build(dest,target,pos,can)
 if '--metadata'in sys.argv:Path(sys.argv[sys.argv.index('--metadata')+1]).write_text(json.dumps(R,indent=2)+'\n')
