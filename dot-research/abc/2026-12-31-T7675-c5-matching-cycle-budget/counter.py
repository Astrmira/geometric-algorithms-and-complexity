"""True 11/16-site ordinary counterexample to unconditional matching-subfamily forest."""
import sys,random,itertools,collections,json,math,hashlib,gzip,base64
from pathlib import Path
D=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent/'polar';sys.path.insert(0,str(D))
from core import det,dot,mask
from codim import lower_cells,truth_witnesses,numsolve
C=itertools.combinations
P=[[8360,205,6247],[4170,8895,-1465],[-8014,-3486,5718],[10017,2415,-1389],[1582,-1903,9699],[-2944,-6713,-6597],[-9240,-3328,-3450],[4488,-8295,-4347],[3818,9025,-3130],[8758,3932,-2176]]
# Labels 1..10 correspond to sorted inverse source IDs [2,4,7,9,14,15,17,18,21,22].
# The 3 pairwise-disjoint repaired pairs of interest:
E0=[(1,3),(4,9),(7,8)]
Y=[[0]*3]+[[10*p[j]-sum(x[j]for x in P)for j in range(3)]for p in P]
def gp(Q):
 return all(det([[1,*Q[i]]for i in J])for J in C(range(len(Q)),4))and all(det([[1,*Q[i],dot(Q[i],Q[i])]for i in J])for J in C(range(len(Q)),5))
def hull(Q):
 n=len(Q);out=[]
 for J in C(range(n),3):
  A=[[1,*Q[i]]for i in J];L=[det(A+[[1,*Q[i]]])for i in range(n)if i not in J];assert all(L)
  if all(x>0 for x in L):out.append((J,1))
  elif all(x<0 for x in L):out.append((J,-1))
 return out
assert gp(Y);H=hull(Y);assert not any(0 in J for J,s in H);V={i for J,s in H for i in J};assert set(sum(([a,b]for a,b in E0),[]))<=V
P0=Y[:]
g=random.Random(723138)
while len(Y)<16:
 p=[g.randrange(-100,101)for _ in range(3)]
 if not gp(Y+[p]):continue
 if not all(s*det([[1,*Y[i]]for i in J]+[[1,*p]])>0 for J,s in H):continue
 Y.append(p)
def count(Q):
 n=len(Q);assert gp(Q)
 H=hull(Q);V={i for J,s in H for i in J};assert 0 not in V
 # All 3 reciprocal pairs are exact strict interior chords and lie pairwise in upper tetrahedra.
 X=[[1,*p]for p in Q];H0=[dot(p,p)for p in Q];T=set();g={}
 for J in C(range(n),4):
  u,b=numsolve([X[i]for i in J],[H0[i]for i in J]);assert b>0;v=[b*H0[i]-dot(u,X[i])for i in range(n)];assert all((p==0)==(i in J)for i,p in enumerate(v))
  if all(v[i]<0 for i in range(n)if i not in J):T.add(J);g[J]=v
 F=collections.Counter(q for J in T for q in C(J,3));E={e for J in T for e in C(J,2)}-{e for q,v in F.items()if v==1 for e in C(q,2)}
 assert all(e in E for e in E0) and all(tuple(sorted(e+f))in T for e,f in C(E0,2))
 # Invert to PHYSICAL Euclidean stock, and replay ordinary signs independently.
 scale=math.lcm(*(dot(p,p)for p in Q[1:]));P=[[0]*3]+[[x*(scale//dot(p,p))for x in p]for p in Q[1:]];assert gp(P)
 tr,_,sc=truth_witnesses(P);cells=lower_cells(P);new={tuple(i+1 for i in J)for J in lower_cells(P[1:])}-{J for J in cells if 0 not in J};assert new==T
 m={e for e in C(range(1,n),2)if not tr[mask(e)]and tr[mask((0,*e))]};assert m==E
 assert all(tr[mask((0,i))]==(i in V)for i in range(1,n))
 # Exact inverse upper signs, not just the originally floating search used to find a bank.
 for e,f in C(E0,2):
  J=tuple(sorted(e+f));assert all((tr[mask(S)]or tr[mask((0,*S))])for k in range(1,5)for S in C(J,k))
  assert not tr[mask(e)] and not tr[mask(f)]
 st=dict(n=n,actual_upper_cells=len(T),actual_repaired_pairs=len(E),explicit_matching_triangle=3,all_masks=len(tr),literal_score_signs=sc,nonneighbors=n-1-len(V),safe_fives=sum(not any(tr[mask(t)]for t in C(J,3))for J in C(range(n),5)))
 print(st,'repairs',sorted(E),flush=True)
 return dict(stats=st,inverse_coordinates=Q,physical=P,physical_scale=scale,actual_repaired_pairs=sorted(E),actual_new_lower_cells=sorted(T),cycle_pairs=E0,exact_matching_union_shells={str(J):[str(x)for x in g[J]]for e,f in C(E0,2)for J in [tuple(sorted(e+f))]})
O=[count(P0),count(Y)];assert O[0]['actual_repaired_pairs']==O[1]['actual_repaired_pairs']and O[0]['actual_new_lower_cells']==O[1]['actual_new_lower_cells']
Q=json.dumps(O,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(Q),'SHA',hashlib.sha256(Q.encode()).hexdigest());print('GZ',base64.b64encode(gzip.compress(Q.encode(),mtime=0)).decode())
