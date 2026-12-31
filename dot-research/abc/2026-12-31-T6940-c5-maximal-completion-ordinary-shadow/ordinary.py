"""Ordinary ball complete anchored shadow, exact bisector circuits and rational physical sphere witnesses."""
from fractions import Fraction as F
from pathlib import Path
import itertools as I,math,json,collections
from core import det,dot,sub,mask,row,catalogue,kernel
from circuits import verify
D=Path(__file__).parent
C=I.combinations
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def positive_circuits(rows):
 out=[]
 for k in range(2,5):
  for J in C(range(len(rows)),k):
   M=[rows[i]for i in J];w=None
   for Q in C(range(3),k-1):
    v=[(-1)**j*det([[M[i][q]for q in Q]for i in range(k)if i!=j])for j in range(k)]
    if any(v):w=v;break
   if w is None or not all(w):continue
   if not (min(w)>0 or max(w)<0):continue
   if any(sum(w[i]*M[i][j]for i in range(k))for j in range(3)):continue
   if min(w)<0:w=[-x for x in w]
   g=math.gcd(*w);out.append((J,[v//g for v in w]))
 return out
def strict_direction(rows):
 rays=[];u=[0,0,0]
 for i,j in C(range(len(rows)),2):
  w=cross(rows[i],rows[j])
  if not any(w):continue
  z=[dot(w,r)for r in rows]
  if all(v>=0 for v in z):u=[a+b for a,b in zip(u,w)];rays.append([i,j,1])
  elif all(v<=0 for v in z):u=[a-b for a,b in zip(u,w)];rays.append([i,j,-1])
 assert min(dot(u,r)for r in rows)>0
 g=math.gcd(*u);u=[v//g for v in u];return u,rays
def chart(P,a,b):
 m=[F(x+y,2)for x,y in zip(P[a],P[b])];d=sub(P[b],P[a]);assert any(d)
 e1=cross(d,next(v for v in ((1,0,0),(0,1,0),(0,0,1))if any(cross(d,v))));e2=cross(d,e1)
 assert dot(e1,d)==dot(e2,d)==0 and any(cross(e1,e2))
 r2=dot(sub(P[a],m),sub(P[a],m));J=[i for i in range(len(P))if i not in (a,b)];R=[]
 for i in J:
  p=sub(P[i],m);R.append(row([-2*dot(e1,p),-2*dot(e2,p),dot(p,p)-r2]))
 assert all(any(r)for r in R)
 return m,e1,e2,J,R+[[0,0,1]]
def distances(P,c):return [dot(sub(p,c),sub(p,c))for p in P]
def ball(P,c,r2,T):
 assert r2>0 and all(((d<r2)==(i in T)) and d!=r2 for i,d in enumerate(distances(P,c)))
 return dict(trace=mask(T),center=list(map(str,c)),radius2=str(r2))
def shadow(P,a,b,S,m,e1,e2,J,R):
 s=set(S);sg=[tuple(-x for x in r)if i in s else tuple(r)for i,r in zip(J+[len(P)],R)]
 w,rr=strict_direction(sg);assert w[2]>0
 c=[m[i]+F(w[0],w[2])*e1[i]+F(w[1],w[2])*e2[i]for i in range(3)]
 D0=distances(P,c);assert D0[a]==D0[b]
 assert all(D0[i]<D0[a] if i in s else D0[i]>D0[a] for i in J)
 O=[i for i in J if i not in s];A=[]
 A.append(ball(P,c,(max(D0[i]for i in s)+D0[a])/2,s))
 A.append(ball(P,c,(D0[a]+min(D0[i]for i in O))/2 if O else D0[a]+1,s|{a,b}))
 for h,g in ((a,b),(b,a)):
  v=sub(P[h],P[g]);eps=F(1)
  for i in J:
   for j in (a,b):
    gap=abs(D0[i]-D0[j]);q=abs(2*dot(v,sub(P[i],P[j])))
    if q:eps=min(eps,F(gap,2*q))
  assert eps>0
  cc=[x+eps*y for x,y in zip(c,v)];D1=distances(P,cc)
  assert D1[h]<D1[g] and all(D1[i]<D1[h] if i in s else D1[i]>D1[g] for i in J)
  A.append(ball(P,cc,(D1[h]+D1[g])/2,s|{h}))
 return dict(reverse=sorted(s),score_direction=w,compatible_extreme_rays=rr,balls=A)
def equality(P,Y,a,b,U,m,e1,e2,J,R):
 B=[R[J.index(i)]for i in U];zz=det(B);assert zz
 def coef(r):
  c=[F(det([r if j==i else v for j,v in enumerate(B)]),zz)for i in range(3)];assert all(sum(t*v[j]for t,v in zip(c,B))==r[j]for j in range(3));return c
 neg={}
 for i,r in zip(J+[len(P)],R):
  if i not in U:
   c=coef(r);assert max(c)<0;neg[i]=list(map(str,c))
 c=coef(R[-1]);p0=sub(P[a],m);r2=dot(p0,p0);lam=[]
 for i,t in zip(U,c):
  q=sub(P[i],m);v=[-2*dot(e1,q),-2*dot(e2,q),dot(q,q)-r2];d=math.lcm(*(F(z).denominator for z in v));assert [d*z for z in v]==R[J.index(i)];lam.append(-t*d)
 assert all(x>0 for x in lam);s=sum(lam);v=[sum(w*p for w,p in zip(lam,[P[i][j]for i in U]))/s for j in range(3)]
 x=sub(v,P[a]);d=sub(P[b],P[a]);t=F(dot(x,d),dot(d,d));assert 0<t<1 and all(x0==t*z for x0,z in zip(x,d))
 assert sum(w*(dot(sub(P[i],m),sub(P[i],m))-r2)for w,i in zip(lam,U))<0
 facets=[]
 for h in (a,b):
  I0=tuple(sorted([h,*U]));w=kernel([Y[i]for i in I0]);assert any(w)
  v=[dot(r,w)for r in Y];assert all(v[i]==0 for i in I0)
  if v[-1]>0:w=[-x for x in w];v=[-x for x in v]
  assert all(v[i]<0 for i in range(len(Y))if i not in I0)
  facets.append(dict(labels=I0,score=w))
 return dict(negative_coefficients=neg,triangle_weights=[str(x/s)for x in lam],segment_weight=str(t),facets=facets)
def run():
 A=[];tot=collections.Counter()
 for V in json.load(open(D/'banks.json')):
  P=V['P'];n=len(P);Y=[[*p,1,dot(p,p)]for p in P]+[[0,0,0,0,1]];TR,_,_=catalogue([[F(x)for x in p]for p in P]);PA,nc=verify(Y,k=2,lastplus=False);PA=set(PA)
  O=[];stats=collections.Counter();hist=collections.Counter()
  for a,b in C(range(n),2):
   m,e1,e2,J,R=chart(P,a,b)
   for q in C(R[:-1],3):assert det(q);stats['rank3_gp']+=1
   H=positive_circuits(R);stats['positive_circuits']+=len(H)
   if not H:assert mask((a,b))in PA;stats['pairs']+=1;continue
   assert mask((a,b))not in PA
   U=set(range(len(R)))
   for I0,w in H:U.intersection_update(I0)
   U=[J[i]for i in sorted(U)if i<len(J)]
   assert set(U)=={i for i in J if mask((a,b,i))in TR};assert len(U)<=3
   hist[len(U)]+=1;stats['absent_pairs']+=1;rec=[]
   for k in range(1,len(U)+1):
    for S in C(U,k):
     q=shadow(P,a,b,S,m,e1,e2,J,R)
     for w in q['balls']:
      T=w['trace'];k0=T.bit_count()
      if k0==2:assert T in PA
      if k0==3:assert T in TR
      stats['ball_witnesses']+=1;stats['physical_labels']+=n
      stats['trace_size'+str(k0)]+=1
     rec.append(q);stats['nonempty_subsets']+=1
   O.append(dict(pair=[a,b],unlockers=U,subsets=rec))
   if len(U)==3:O[-1]['equality']=equality(P,Y,a,b,U,m,e1,e2,J,R);stats['bipyramids']+=1;stats['actual_adjacent_tetrahedra']+=2
  print(V['name'],dict(sorted(stats.items())),'hist',sorted(hist.items()),flush=True);tot.update(stats);A.append(dict(name=V['name'],stats=dict(stats),hist=sorted(hist.items()),absent=O))
 print('TOTAL',dict(sorted(tot.items())),flush=True)
 (D/'replay.json').write_text(json.dumps(dict(controls=A,total=dict(tot)),indent=2,sort_keys=True))
if __name__=='__main__':run()
