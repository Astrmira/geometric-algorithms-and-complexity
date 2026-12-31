"""Exact angular missing-cross-pair capacity, complete trace and facet controls."""
import itertools as I,math,json,collections
from fractions import Fraction as F
from pathlib import Path
from shell import sphere,sub,cross,dot,primitive,shell_catalogue
from core import mask,det,kernel
D=Path(__file__).parent
C=I.combinations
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
def cross_oracle(P,L,T=None):
 n=len(P);d=math.lcm(*(F(a).denominator for p in P for a in p));P=[tuple(int(a*d)for a in p)for p in P];X=[];M=[];hist=collections.Counter();obs=0
 for a in range(L):
  for b in range(L,n):
   J=[i for i in list(range(L))+list(range(L,n))if i not in (a,b)];R=[sub(P[a if i<L else b],P[i])for i in J]
   O=positive_circuits(R);obs+=len(O)
   if not O:X.append([a,b]);continue
   U=set(range(len(R)))
   for Q,v in O:U.intersection_update(Q)
   G=[J[i]for i in sorted(U)];hist[len(G)]+=1
   if T is not None:assert set(G)=={j for j in J if mask((a,b,j))in T}
   assert len(G)<=3 if len(J)>4 else len(G)<=4
   # Explicit independent positive certificate for every absent pair, and one avoiding each nonunlocker.
   bcert=dict(pair=[a,b],unlockers=G,circuit_count=len(O),
     circuit=[list(O[0][0]),O[0][1]],competitors=J,
     avoiding={str(J[i]):[list(Q),v]for i in range(len(J))if i not in U for Q,v in [next((Q,v)for Q,v in O if i not in Q)]})
   M.append(bcert)
 return X,M,dict(hist=sorted(hist.items()),circuits=obs)
def sharp():
 # Unit inner N, two opposite equator sites; radius-two outer S, two opposite equator sites.
 A=[(F(0),F(0),F(1)),(F(1),F(0),F(0)),(F(-1),F(0),F(0))]
 B=[(F(0),F(0),F(-2)),(F(0),F(2),F(0)),(F(0),F(-2),F(0))]
 P=A+B;X,M,R=cross_oracle(P,3);Z=next(x for x in M if x['pair']==[0,3]);assert Z['unlockers']==[1,2,4,5]
 U=[(3,1,-2),(-3,1,-2),(0,3,2),(0,-3,2)]
 for j,u in zip(Z['unlockers'],U):
  for i in Z['competitors']:
   s=dot(u,sub(P[0 if i<3 else 3],P[i]));assert s<0 if i==j else s>0
 # Add five competitors to each sphere, preserving precisely three of the old unlockers.
 A+= [sphere(i,-10*i-i*i,1000)for i in range(1,6)]
 B+= [tuple(2*x for x in sphere(i,-1000+i*i,1000))for i in range(1,6)]
 Q=A+B;T,L=shell_catalogue(Q);V=set(L['angular']);X2,M2,R2=cross_oracle(Q,8,V);Z2=next(x for x in M2 if x['pair']==[0,8]);assert Z2['unlockers']==[1,2,9]
 for j,u in zip(Z2['unlockers'],U[:3]):
  for i in Z2['competitors']:
   s=dot(u,sub(Q[0 if i<8 else 8],Q[i]));assert s<0 if i==j else s>0
 assert all(dot(p,p)==1 for p in A) and all(dot(p,p)==4 for p in B)
 print('SHARP',Z['unlockers'],Z2['unlockers'],R2['hist'],flush=True)
 return dict(six=[[str(x)for x in p]for p in P],six_pair=Z,six_witnesses=U,sixteen=[[str(x)for x in p]for p in Q],sixteen_pair=Z2,sixteen_witnesses=U[:3],sixteen_angular=sorted(V),sixteen_ordinary=sorted(T),sixteen_cross_pairs=X2,sixteen_stats=R2)
def generic_facets(P,L):
 # Prismatoid in R4 represented by homogeneous rows (x,y,z,1,height).
 n=len(P);d=math.lcm(*(F(x).denominator for p in P for x in p));Y=[[*[int(d*x)for x in p],1,int(i>=L)]for i,p in enumerate(P)]
 for J in C(range(n),5):
  e=sum(i<L for i in J)
  if e in (0,5):continue
  assert det([Y[i]for i in J]) # all mixed five minors nonzero 
 F4=[];R2=set();E=set()
 for J in C(range(n),4):
  if all(i<L for i in J)or all(i>=L for i in J):continue
  w=kernel([Y[i]for i in J]);assert any(w)
  z=[dot(w,Y[i])for i in range(n)if i not in J];assert all(z)
  if min(z)>0 or max(z)<0:
   F4.append(J);R2.update(t for t in C(J,3)if t[0]<L<=t[-1]);E.update(e for e in C(J,2)if e[0]<L<=e[-1])
 assert len(F4)==n-6+len(E) and len(R2)==n-8+2*len(E)
 return F4,R2,E
def eligible_counts():
 L=json.load(open(D/'planar8.json'))[-2]['graphs'];O=[]
 for x in L:
  if x['alpha']!=2:continue
  E=set(map(tuple,x['edges']));eligible=[e for e in sorted(E)if any(all(tuple(sorted((v,i)))not in E for i in e)for v in set(range(8))-set(e))]
  O.append(dict(clique=4 if x['k4']else 3,eligible=len(eligible),edges=eligible))
 assert sorted((x['clique'],x['eligible'])for x in O)==[(3,14),(4,12),(4,12)]
 return O
def run():
 A=[]
 for x in json.load(open(D/'input.json')):
  P=[tuple(F(a)*F(x['r'][i//8])for a in sphere(*v))for i,v in enumerate(x['parameters'])]
  T,R=shell_catalogue(P);U=set(R['angular']);E,M,O=cross_oracle(P,8,U);F4,tri,E2=generic_facets(P,8);assert set(map(tuple,E))==E2
  C0={mask(t)for t in tri};allmixed={t for t in U if (t&255).bit_count()in (1,2)}
  assert C0<=allmixed
  # Every non-face mixed trace contains exactly one absent cross pair, hence a unique capacity charge.
  Pairs=set(map(tuple,E));G=collections.Counter()
  for t in allmixed-C0:
   J=[i for i in range(16)if t>>i&1];missing=[e for e in C(J,2)if e[0]<8<=e[-1] and e not in Pairs];assert len(missing)==1;G[missing[0]]+=1
  assert sum(G.values())==sum(len(x['unlockers'])for x in M)
  assert len(allmixed)==len(tri)+sum(G.values())<=200-len(E)
  print(x['name'],'cross',len(E),'mixed facets',len(F4),'mixed triangle faces',len(tri),'mixed traces',len(allmixed),'unlockers',O['hist'],flush=True)
  A.append(dict(name=x['name'],cross=E,absent=M,mixed_facets=F4,mixed_triangles=sorted(C0),mixed_traces=sorted(allmixed),stats=O))
 (D/'replay.json').write_text(json.dumps(dict(controls=A,sharp=sharp(),eligible_profiles=eligible_counts()),indent=2,sort_keys=True))
if __name__=='__main__':run()
