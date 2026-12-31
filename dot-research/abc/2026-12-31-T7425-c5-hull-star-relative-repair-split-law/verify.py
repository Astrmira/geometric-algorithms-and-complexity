"""Read-only audit of physical hull-star refined split capacity (two prior packets)."""
import sys,json,itertools,collections,hashlib
from pathlib import Path
from fractions import Fraction as F
D=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent/'polar';sys.path.insert(0,str(D))
from codim import lower_cells,truth_witnesses
from core import dot,mask,det
from verify import split
C=itertools.combinations
def audit(D):
 b=json.load(open(D/'banks.json'));aux=json.load(open(D/'codim-replay.json'))
 b.extend(dict(name=x['result']['name'],P=x['physical']) for x in aux['controls'] if x['v']==6)
 cached={z['name']:z for z in json.load(open(D/'replay.json'))['controls']};tot=collections.Counter();rows=[]
 for stock in b:
  name=stock['name'];P=stock['P'];d=len(P[0]);n=len(P);cells=lower_cells(P);truth,_,cmp=truth_witnesses(P);z=cached[name];old={tuple(q['core']):q for q in z['cores']};S=collections.Counter();byk={}
  hull=set()
  # Geometric direct hull support via oriented determinants, separately from Delaunay multiplicity.
  for J in C(range(n),d):
   base=[[1,*P[i]]for i in J];sg={1 if q>0 else -1 if q<0 else 0 for t in range(n)if t not in J for q in [det(base+[[1,*P[t]]])]}
   assert 0 not in sg
   if len(sg)==1:hull.add(J)
  assert hull=={J for J,v in collections.Counter(J for K in cells for J in C(K,d)).items()if v==1}
  for k in range(2,d+1):
   r=d-k+1;cores={J for K in cells for J in C(K,r)};Fr={J for K in cells for J in C(K,r+1)};H={J for K in hull for J in C(K,r+1)};Hr={J for K in hull for J in C(K,r)};a0=a1=inc=0
   for R in cores:
    v={i for K in cells if set(R)<=set(K)for i in K if i not in R};h={i for K in hull if set(R)<=set(K)for i in K if i not in R}
    L=[]
    for T in C(sorted(v),k):
     if not truth[mask(T)] and all(truth[mask(x)]for q in range(k)for x in C(T,q))and all(truth[mask((*T,j))]for j in R):L.append(T)
    assert set(L)==set(map(tuple,old.get(R,{}).get('splits',[])))
    m=len(v)-k-1+int(bool(h));e=len(v)-len(h) if h else m;assert len(L)<=e<=m
    if h:
     assert len(h)>=k;S['hull_cores']+=1;S['improved_hull_cores']+=e<m
    if h and R in old and L:
     Q={int(i):list(map(F,p))for i,p in old[R]['polar'].items()}
     for T in L:
      g,_=split(Q,T);assert g[-1] and all(g[j]*g[-1]>=0 for j in h);S['hull_star_split_sides']+=len(h)
    a0+=m;a1+=e;inc+=len(L)
   assert a0==z['global_split_bounds'][str(k)]['capacity'] and inc==z['global_split_bounds'][str(k)]['incidences']
   assert a1==(r+1)*(len(Fr)-len(H))-(k+1)*(len(cores)-len(Hr))
   byk[k]=[inc,a0,a1];S.update(dict(cores=len(cores),incidences=inc,old_cap=a0,new_cap=a1,removed=a0-a1,psize_geometries=1))
  S.update(dict(all_masks=len(truth),literal_score_comparisons=cmp));tot.update(S);rows.append(dict(name=name,byk=byk,stats=dict(S)));print(name,byk,flush=True)
 return dict(total=dict(tot),rows=rows)

def positive():
 banks=[[[40, -50, -41], [-42, -21, -8], [-9, 35, -26], [19, -5, 32], [36, -48, -35], [3, 48, 19], [-20, 30, 23], [26, -14, 33]],[[33, 39, 41], [-22, -34, 25], [-17, -21, -27], [-15, 44, -44], [-35, 37, 44], [-44, 26, 24], [-16, -40, 45], [-28, 45, 8], [-12, -5, -49]],[[13, 43, -12], [35, -34, 44], [-7, 7, -29], [-3, 39, -17], [-30, 48, -50], [35, 23, 27], [-17, -4, 41], [27, 46, -26], [26, -31, 10], [-39, 15, -16]],[[-24, 3, -12], [-20, -23, -45], [-17, -42, -3], [33, 28, -7], [-40, -21, -5], [-40, 4, 48], [-12, 28, 44], [-6, -33, 7], [50, 25, -36], [-41, -29, 16]]]
 rows=[]
 for x,R in zip(banks,[5,4,7,1]):
  n=len(x);M=(1<<n)-1
  truth,_,sc=truth_witnesses(x);cells=lower_cells(x);hull={a for a,v in collections.Counter(a for c in cells for a in C(c,3)).items() if v==1}
  # Hull: direct oriented volumes. All traces: independent circuit covering, not a second use of the same geometric tests.
  ph=set()
  for J in C(range(n),3):
   V=[[1,*x[i]]for i in J];s={1 if a>0 else -1 if a<0 else 0 for j in range(n)if j not in J for a in [det(V+[[1,*x[j]]])]}
   assert 0 not in s
   if len(s)==1:ph.add(J)
  assert ph==hull
  bad=bytearray(1<<n);nc=0
  for J in C(range(n),5):
   A=[[1,*x[j]]for j in J];v=[(-1)**z*det(A[:z]+A[z+1:])for z in range(5)];D=sum(a*dot(x[i],x[i])for i,a in zip(J,v));assert all(v)and D;nc+=1
   hi=mask(i for i,a in zip(J,v)if a*D>0);avail=M^mask(J);q=avail
   while True:
    bad[hi|q]=1
    if not q:break
    q=(q-1)&avail
  assert all(bool(b)!=truth[j]for j,b in enumerate(bad))
  H={i for c in ph if R in c for i in c if i!=R};V={i for c in cells if R in c for i in c if i!=R}
  T=[J for J in C(sorted(V),3)if not truth[mask(J)]and truth[mask((*J,R))]and all(truth[mask(S)]for S in C(J,2))]
  assert len(T)==len(V)-len(H)>0 and len(H)>3
  rows.append(dict(stock=x,core=R,hull_neighbors=sorted(H),true_link=sorted(V),splits=T,old=len(V)-3,new=len(V)-len(H),all_masks=len(truth),score_signs=sc,circuits=nc))
 return rows
if __name__=='__main__':
 x=audit(D);x['positive_hull_fans']=positive();s=json.dumps(x,sort_keys=True,separators=(',',':'))+'\n';print('TOTAL',x['total']);print('SHA',hashlib.sha256(s.encode()).hexdigest(),len(s));print('EVIDENCE',s)
