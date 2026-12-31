"""Conic stocks, exact five point projective threshold, sharp four-constraint signed Helly oracle. Standard Python only; requires both previously pinned sibling modules."""
from fractions import Fraction as F
from itertools import combinations,permutations
import hashlib,sys,pathlib,math,importlib.util,random,json,collections
if not __debug__:raise RuntimeError('use normal Python mode')
def importpin(name,path,sha):
 p=pathlib.Path(__file__).with_name(path)
 assert hashlib.sha256(p.read_bytes()).hexdigest()==sha
 sp=importlib.util.spec_from_file_location(name,p);v=importlib.util.module_from_spec(sp);sp.loader.exec_module(v);return v
def proj5(P,m):
 T=m.local_forms(P);Z=[set(I)for I,*_ in T]
 if len(Z)==5:return None,()
 if len(Z)==1:return F(1),()
 assert len(Z)==3
 fixed=set.intersection(*Z);triple=sorted(set(range(5))-fixed);assert len(fixed)==2
 vals=[]
 for i,j in combinations(triple,2):
  J=sorted(set(range(5))-{i,j});allv=[]
  for K in permutations(J):
   U=[m.minus(P[k],P[i])for k in K];V=[m.minus(P[k],P[j])for k in K]
   x,y,z=U;a,b,c=V;A,B,C,D,E,Q,G,H=[m.cross(v,w)for v,w in [(c,b),(x,z),(a,c),(z,y),(a,y),(x,b),(a,b),(x,y)]]
   tr=A*B*E+C*D*Q;de=A*B*C*D*G*H;assert de>0 and tr*tr>4*de
   allv.append(tr*tr/(4*de))
  assert len(set(allv))==1;vals.append((allv[0],i,j))
 return max(vals)[0],vals
def abc(m,P,s,t):
 return [[e for e in combinations(range(len(P)),2)if m.edge_owned(P,(1,0,g),e)]for g in (s,t)]
def verify(m,k,rc):
 rng=random.Random(907135);cy=collections.Counter();nedge=0
 for u in range(6):
  for v in range(u,6):
   for run in range(3):
    ts=sorted([-F(x,3)for x in rng.sample(range(1,67),u)]+[F(x,5) for x in rng.sample(range(1,67),v)])
    P=[(t,1/t)for t in ts];L=m.local_forms(P);K=[]
    for I in combinations(range(len(P)),4):
     h=m.hull(len(P),I,P);prod=math.prod(ts[j]for j in I);assert (len(h)==4)==(prod>0)
     if prod>0:K.append(prod)
    s,t=(min(K)/2,2*max(K)) if K else (F(1),F(1))
    E1,E2=abc(m,P,s,t);EE=set(E1)|set(E2);nedge+=2*math.comb(len(P),2);ok=(len(EE)==math.comb(len(P),2));assert ok==(max(u,v)<=4 and min(u,v)<=2);cy[ok]+=1
    if run==0 and 4<=len(P)<=6:
     b=k.optimum(P,m)['r'];r=(max(K)+min(K))**2/(4*max(K)*min(K)) if K else F(1)
     assert b==(r if ok else None)
 print('CONIC COUNTS',dict(cy),'exact direct edge/shape checks',nedge,'all 21 branch-count pairs sampled three times')
 c=collections.Counter();total=0
 for j in range(98):
  P=[]
  while len(P)<5:
   p=tuple(F(rng.randint(-30,30)) for _ in range(2))
   if p not in P and all(m.orient(a,b,p) for a,b in combinations(P,2)):P.append(p)
  r,Z=proj5(P,m);res=k.optimum(P,m);assert r==res['r'];c[len(m.coeff_stock(P))]+=1;total+=len(Z)*6
 print('PHYSICAL FIVE',dict(sorted(c.items())), 'exact projectivities on all three pair orders',total)
 P=[tuple(map(F,p))for p in rc['points']];T=m.coeff_stock(P);a,D=k.verify_all_pairs(P,m);assert a['pairs']==len(D)==1 and a['reason']=='vertices';s=a['signs'];r=a['r'];assert r==F(rc['full_r']);M=[];masks=[]
 for count in range(1,5):
  L=[(k.cellpair([T[i]for i in J],[s[i]for i in J])[0],J)for J in combinations(range(len(T)),count)];M.append(max(t for t,_ in L));masks.append([J for t,J in L if t==r]);assert M[-1]==F(rc['rank_max'][count-1])
 assert M[2]<r==M[3] and masks==[[],[],[],[tuple(rc['unique_rank4'])]];S=[proj5([P[i]for i in J],m)[0] for J in combinations(range(len(P)),5)];assert max(S)==F(rc['all5_max'])<r
 print('SIGNED HELLY SHARP',len(P),'physical points',len(T),'convex quads; all',sum(math.comb(len(T),j)for j in range(1,5)),'rank<=4 subsystems; maximal triples',M[2],'< full',r,'unique 4-core',masks[3],'; all 5-point subsystems max',max(S))
 for l,case in enumerate(rc['native_five']):
  P=[tuple(map(F,p))for p in case['points']];Z=[(proj5([P[i]for i in J],m)[0],J)for J in combinations(range(8),5)];assert all(t is not None for t,J in Z);r,J=max(Z);assert r==F(case['max_r']) and list(J)==case['witness'] and r>F(3721,121)
  print('NATIVE STOCK FIVE',l,'all 56 analyzed; maximum r',r,'witness',J,'> G=11 bound',F(3721,121),'; not a closed native branch')
def area_controls(m,rc):
 from itertools import permutations
 checks=0
 for seed in [0,1]:
  rng=random.Random(83+seed)
  for trial in range(55):
   T=sorted([-F(x,5)for x in rng.sample(range(1,79),2)]+[F(x,3)for x in rng.sample(range(1,79),3)])
   P=[(t,1/t)for t in T]
   a,b,c,d,h,k=(1,2,3,7,-4,2) if seed else (1,0,0,1,0,0)
   P=[(a*x+b*y+h,c*x+d*y+k)for x,y in P]
   for i,j in combinations(range(2,5),2):
    k0,=set(range(2,5))-{i,j};U=T[i]/T[j];bound=(U-1)**2/(4*U)
    for l in (0,1):
     A,B,C,D=[abs(m.orient(P[u],P[v],P[w]))for u,v,w in [(i,j,k0),(i,j,l),(j,k0,l),(i,k0,l)]]
     assert A*B<=bound*C*D;checks+=1
 print('AREA PHYSICAL',checks,'exact invariants under native or sheared affine coordinates')
 for ci,v in rc['area_relaxation_controls']:
  tris=list(combinations(range(8),3));nums=v['pos_areas'];w={2:562937067976513,3:3588788773021710}[ci]
  sref=sorted(tris,key=lambda t:(t[2],t[0]));sign={t:1 if w>>j&1 else -1 for j,t in enumerate(sref)};A={t:n for t,n in zip(tris,nums)};assert len(A)==56 and min(A.values())>0 and sum(A.values())==v['sum']
  def t(a,b,c):return A[tuple(sorted((a,b,c)))]
  def dt(i,j,k):return A[i,j,k]*sign[i,j,k]
  C=set()
  for Q in combinations(range(8),4):
   Z=[(-1)**i*dt(*(Q[:i]+Q[i+1:]))for i in range(4)];assert sum(Z)==0
   if sum(z>0 for z in Z)==2:C.add(Q)
  allineq=set();strong=set()
  for I in combinations(range(8),5):
   quads=[set(B)for B in combinations(I,4)if B in C]
   if len(quads)!=3:continue
   J=set.intersection(*quads);trip=set(I)-J
   for i,j in combinations(sorted(trip),2):
    k,=trip-{i,j}
    for l in J:
     a,b,c,d=t(i,j,k),t(i,j,l),t(j,k,l),t(i,k,l)
     assert a*b*121<=3600*c*d;key=(i,j,k,l);allineq.add(key)
     if b==a+c+d:strong.add(key)
  assert len(strong)==v['cones'];pl=[]
  for a,i,j,k,l in combinations(range(8),5):
   e=dt(a,i,j)*dt(a,k,l)-dt(a,i,k)*dt(a,j,l)+dt(a,i,l)*dt(a,j,k)
   if e:pl.append(([a,i,j,k,l],e))
  assert list(pl[0])==v['bad_plucker'] and len(pl)==v['bad_plucker_checks']
  print('AREA NEG CONTROL',ci,'56 strictly positive masses, 70 linear identities,',len(allineq),'five-point area inequalities,',len(strong),'strong cones; violated Grassmann-Pluecker',pl[0],'; not an actual stock.')

if __name__=='__main__':
 m=importpin('base','fixed-stock-reciprocal-threshold.py','e07f062e92413089f1061ca65085ddac64fede8261e4079de275a2180f483d93')
 k=importpin('klein','unrestricted-klein.py','5ca2c17590262747d483802d9d8d43460a8759361532cd5dffae6d5d6cab4a43')
 rc=json.loads(pathlib.Path(sys.argv[1]).read_text());verify(m,k,rc);area_controls(m,rc)
