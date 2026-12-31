"""Exact inversion/deletion duality and a local catalogue of all singly-repaired minimal missing traces."""
import sys,itertools,collections,json,hashlib
from pathlib import Path
D=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent/'polar';sys.path.insert(0,str(D))
from codim import truth_witnesses,lower_cells,numsolve
from core import dot,det,mask
C=itertools.combinations
sg=lambda x:(x>0)-(x<0)
def all_faces(L):
 return {U for J in L for k in range(1,len(J)+1)for U in C(J,k)}|{()}
def upper(X,H,S,d):
 out=[];w={};ct=0
 for J in C(sorted(S),d+1):
  u,b=numsolve([X[i]for i in J],[H[i]for i in J]);assert b>0
  g=[b*H[i]-dot(u,X[i])for i in S if i not in J]
  assert all(g);ct+=len(g)
  if all(z<0 for z in g):out.append(J);w[J]=(u,b)
 return set(out),w,ct
def calc(P,name):
 n=len(P);d=len(P[0]);assert n>=d+2;U=set(range(n));cells=set(lower_cells(P));F=all_faces(cells);st=collections.Counter();truth,_,sc=truth_witnesses(P)
 A=[[1,*p]for p in P];B={J for J,c in collections.Counter(t for Q in cells for t in C(Q,d)).items()if c==1}
 for J in C(range(n),d+1):assert det([A[i]for i in J])
 for J in C(range(n),d+2):assert det([A[i]+[dot(P[i],P[i])]for i in J])
 actual={}
 for k in range(2,d+2):
  for T in C(range(n),k):
   m=mask(T)
   if truth[m]or not all(truth[mask(B)]for l in range(len(T))for B in C(T,l)):continue
   r=tuple(i for i in range(n)if i not in T and truth[m|(1<<i)])
   if r:actual[T]=r
 known=collections.defaultdict(list);rows=[]
 for a in range(n):
  V={i for J in cells if a in J for i in J if i!=a};bf=any(a in J for J in B)
  W={i:[p-x for p,x in zip(P[i],P[a])]for i in range(n)};X={i:[dot(v,v),*v]if i!=a else [1]+[0]*d for i,v in W.items()};H={i:int(i!=a)for i in U}
  LL={i:X[i]+[H[i]]for i in U}
  # Independently audit inverse affine and full lifted GP in its integer homogeneous rows.
  for J in C(range(n),d+1):assert det([X[i]for i in J]);st['inverse_affine_gp']+=1
  for J in C(range(n),d+2):assert det([LL[i]for i in J]);st['inverse_lift_gp']+=1
  # Direct inverse hull oriented support facets, not deriving vertices from old link.
  surf=set()
  for J in C(range(n),d):
   Z=[X[i]for i in J];s={sg(det(Z+[X[i]]))for i in U-set(J)};assert 0 not in s
   if len(s)==1:surf.add(J)
  extreme={i for J in surf for i in J}
  assert extreme==V|({a}if bf else set())
  st.update(dict(inverse_hull_facets=len(surf),inverse_extreme_labels=len(extreme),strict_nonextreme_old_nonneighbors=n-1-len(V),inverse_artificial_boundary_extremes=int(bf),ordinary_total_links=1))
  # Full inverse versus strictly local neighbor inverse, no approximations.
  full,w,z=upper(X,H,U,d);loc,g,y=upper(X,H,V|{a},d)
  assert full==loc and w==g
  st.update(dict(full_inverse_upper_sign_tests=z,local_inverse_upper_sign_tests=y,upper_full_cells=len(loc),inverted_vertices_ignored=n-1-len(V)))
  news={J for J in loc if a not in J};vis={tuple(i for i in J if i!=a)for J in loc if a in J}
  # Full ordinary deletion is a separate computation on original physical norm scores.
  L=sorted(U-{a});Dcells={tuple(L[i]for i in J)for J in lower_cells([P[i]for i in L])}
  before={J for J in cells if a not in J}
  assert before<=Dcells and news==Dcells-before
  DH={J for J,c in collections.Counter(t for Q in Dcells for t in C(Q,d)).items()if c==1}
  Vh=set()
  for J in C(L,d):
   Z=[A[j]for j in J];ss={sg(det(Z+[A[j]]))for j in U-{a}-set(J)};assert 0 not in ss
   if len(ss)==1:
    assert J in DH
    if sg(det(Z+[A[a]])) not in ss:Vh.add(J)
   else:assert J not in DH
  assert vis==Vh
  # Convert every strict farthest lifted support back to its actual physical sphere or hyperplane.
  for J in loc:
   u,b=w[J];c=u[0];L0=u[1:]
   assert (c==0)==(a in J)
   if a not in J:assert c>0
   for i,p in W.items():
    val=b-dot(L0,p)-c*dot(p,p)
    if i==a:assert val==b>0
    elif i in J:assert val==0
    else:assert val<0
    st['literal_inverse_support_unfold_signs']+=1
   if a not in J:
    # Complete square in original relative coordinates: positive true radius.
    assert dot(L0,L0)+4*c*b>0
    st['strict_physical_spheres']+=1
   else:
    assert len(J)==d+1 and L0!=[0]*d;st['strict_physical_hull_planes']+=1
  st.update(dict(old_cells_surviving=len(before),ordinary_deletion_new_cells=len(news),ordinary_deletion_visible_facets=len(vis),ordinary_deletion_full_cells=len(Dcells)))
  star=all_faces([tuple(i for i in J if i!=a)for J in cells if a in J])
  ff=all_faces([J for J in loc]) # Includes artificial origin encoded by label a.
  rep=[T for T in sorted(ff)if len(T)>=2 and a not in T and T not in star and all(B in star for l in range(len(T))for B in C(T,l))]
  assert set(rep)=={T for T,repairs in actual.items()if a in repairs}
  for T in rep:known[T].append(a)
  st['upper_local_candidate_faces']+=sum(len(T)>=2 and a not in T for T in ff)
  st['exact_repair_targets']+=len(rep)
  rows.append(dict(core=a,v=len(V),boundary=bf,extreme=sorted(extreme),ignored=sorted(U-{a}-V),new_deletion_cells=sorted(news),new_visible_hull_facets=sorted(vis),repair_targets=rep))
 assert {T:tuple(r)for T,r in known.items()}==actual
 # The true ordinary pair/triple catalogue is now entirely local.
 pairs={J for J in F if len(J)==2};tri={J for J in F if len(J)==3};tri0=len(tri)
 for T,R in known.items():
  if len(T)==2:
   for a in R:tri.add(tuple(sorted(T+(a,))))
 assert len(tri)==tri0+sum(len(r)for T,r in known.items()if len(T)==2)
 assert pairs=={J for J in C(range(n),2)if truth[mask(J)]}and tri=={J for J in C(range(n),3)if truth[mask(J)]}
 safe=[J for J in C(range(n),5)if not any(T in tri for T in C(J,3))]
 assert all((J in safe)==(not any(truth[mask(T)]for T in C(J,3)))for J in C(range(n),5))
 st.update(dict(true_pairs=len(pairs),true_triples=len(tri),all_masks=len(truth),literal_score_comparisons=sc,safe_five_tests=__import__('math').comb(n,5),safe_fives=len(safe)))
 return dict(name=name,d=d,n=n,stats=dict(st),safe_fives=safe,rows=rows)
def main():
 b=json.load(open(D/'banks.json'));p=json.load(open(D/'codim-replay.json'))['controls'];b.extend(dict(name=x['result']['name'],P=x['physical'])for x in p if x['v']==6)
 # Four small stocks with true nontrivial boundary hull stars.
 B=[[[40,-50,-41],[-42,-21,-8],[-9,35,-26],[19,-5,32],[36,-48,-35],[3,48,19],[-20,30,23],[26,-14,33]],[[33,39,41],[-22,-34,25],[-17,-21,-27],[-15,44,-44],[-35,37,44],[-44,26,24],[-16,-40,45],[-28,45,8],[-12,-5,-49]],[[13,43,-12],[35,-34,44],[-7,7,-29],[-3,39,-17],[-30,48,-50],[35,23,27],[-17,-4,41],[27,46,-26],[26,-31,10],[-39,15,-16]],[[-24,3,-12],[-20,-23,-45],[-17,-42,-3],[33,28,-7],[-40,-21,-5],[-40,4,48],[-12,28,44],[-6,-33,7],[50,25,-36],[-41,-29,16]]]
 b.extend(dict(name='hull_star_'+str(i),P=p)for i,p in enumerate(B))
 B2=[[[-55,-55,-42],[55,-96,65],[-17,-60,56],[66,65,-1],[-59,5,93],[-45,-34,-19],[78,-60,71],[99,7,-23],[56,95,-32],[33,-40,-89]],[[-25,-7,69],[-52,-66,-62],[-68,-18,-86],[71,-83,98],[77,-94,15],[-97,38,27],[23,-34,-75],[-64,17,62],[37,9,32],[70,-70,70],[-22,48,-63]],[[35,36,-56],[67,-92,-49],[-52,-79,32],[96,-78,-94],[46,71,32],[-75,58,13],[-92,-99,-42],[-100,-59,-99],[53,-78,-27]],[[26,-79,-46],[10,25,66],[30,-7,35],[48,-58,48],[81,-7,70],[-16,-74,-37],[-80,-21,47],[20,70,80],[98,10,-45],[38,-80,53]],[[-77,-44,60],[36,-92,19],[-46,3,-57],[54,79,-75],[50,-7,100],[-75,-11,-53],[33,0,11],[71,60,26],[66,61,60],[79,-94,-68],[-44,-98,35]],[[-54,46,-76],[-35,12,94],[8,36,-82],[63,57,72],[-40,-83,-91],[-98,94,-84],[-12,3,-28],[-64,51,-68],[-92,-17,-74]],[[-38,69,-90],[86,-9,-67],[-37,54,20],[-7,-56,87],[47,-14,55],[54,66,55],[-49,94,-49],[67,20,76],[-23,17,-28],[-77,53,95]],[[-17,-88,-99],[97,-2,92],[20,36,11],[77,11,-87],[63,-91,-10],[-42,-15,79],[-94,-65,-92],[92,-41,21],[49,-89,-75],[57,51,26],[-27,90,-98]]]
 b.extend(dict(name='maximal_ear_'+str(i),P=p)for i,p in enumerate(B2))
 O=[];S=collections.Counter()
 for x in b:
  t=calc(x['P'],x['name']);S.update(t['stats']);O.append(t);print(x['name'],t['stats'],flush=True)
 data=json.dumps(dict(total=dict(S),stocks=O),sort_keys=True,separators=(',',':'))+'\n';print('TOTAL',dict(S));print('SIZE',len(data),'SHA',hashlib.sha256(data.encode()).hexdigest())
 if '--emit' in sys.argv:
  import gzip,base64;print('GZ',base64.b64encode(gzip.compress(data.encode(),mtime=0)).decode())
if __name__=='__main__':main()
