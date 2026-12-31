import sys,json,itertools,math,hashlib,collections
from pathlib import Path
C=itertools.combinations
sys.path.insert(0,sys.argv[1]);from core import det,dot,mask
from codim import truth_witnesses
def bank(P,name):
 n=len(P);A=[[1,*p,dot(p,p)]for p in P];J5=list(C(range(n),5));ID={J:i for i,J in enumerate(J5)};ds=[det([A[i]for i in J])for J in J5];assert all(ds)
 def sgn(J):
  z=ds[ID[tuple(sorted(J))]]
  return (1 if z>0 else -1)*(-1)**sum(J[i]>J[j]for i in range(len(J))for j in range(i+1,len(J)))
 facets=[]
 for J in C(range(n),4):
  if len({sgn(J+(k,))for k in range(n)if k not in J})==1:facets.append(J)
 faces={k:set(mask(t)for J in facets for t in C(J,k))for k in [1,2,3,4]}
 assert len(faces[1])==n and len(faces[3])==2*len(faces[4])
 tr,_,checks=truth_witnesses(P);U=(1<<n)-1
 cap=lambda t:bool(tr[t] or tr[U^t])
 true={mask(J)for J in C(range(n),3)if cap(mask(J))};absent=set()
 for J in C(range(n),6):
  z=[(-1)**i*ds[ID[J[:i]+J[i+1:]]]for i in range(6)];H=mask(k for k,x in zip(J,z)if x>0);B=mask(J)^H
  for h,b in ((H,B),(B,H)):
   if h.bit_count()>3:continue
   for e in C([j for j in range(n)if j not in J],3-h.bit_count()):absent.add(h|mask(e))
 assert true=={mask(t)for t in C(range(n),3)}-absent
 assert faces[3]<=true
 hist=collections.Counter();chiChecks=0;hcap=collections.Counter()
 for t in true:
  cnt=sum(mask(E)in faces[2]for E in C([i for i in range(n)if t>>i&1],2));assert cnt in [2,3] and (cnt==3)==(t in faces[3]);hist['triangle'if cnt==3 else 'path']+=1
 # Induced boundary Euler characteristic contractibility necessary for all generalized T of size<=5.
 for k in range(1,min(5,n-1)+1):
  for J in C(range(n),k):
   t=mask(J)
   if not cap(t):continue
   chi=k-sum(mask(E)in faces[2]for E in C(J,2))+sum(mask(E)in faces[3]for E in C(J,3))-sum(mask(E)in faces[4]for E in C(J,4))
   assert chi==1,(name,J,chi);chiChecks+=1;hcap[k]+=1
 sf=[mask(F)for F in C(range(n),5)if not any(mask(T)in true for T in C(F,3))]
 # Independent dynamic edge repair from all exact four-facet supports after each deletion.
 repair=collections.defaultdict(set);del_edges=[]
 for w in range(n):
  V=[j for j in range(n)if j!=w];F=[J for J in C(V,4)if len({sgn(J+(k,))for k in V if k not in J})==1]
  E=set(mask(e)for J in F for e in C(J,2));old={e for e in faces[2]if not(e>>w&1)}
  assert old<=E
  for e in E-old:repair[e].add(w)
  del_edges.append(len(E))
 paths={t for t in true if t not in faces[3]}
 assert {e|(1<<w)for e,ws in repair.items()for w in ws}==paths
 assert len(paths)==sum(map(len,repair.values()))==sum(del_edges)-(n-2)*len(faces[2])
 assert len(true)==sum(del_edges)-(n-4)*len(faces[2])-2*n
 # Independent complete 2+4 conformal obstruction support intersection.
 rep2={}
 for uv in C(range(n),2):
  e=mask(uv)
  if e in faces[2]:continue
  R=set(k for k in range(n)if k not in uv);nob=0
  for W in C([k for k in range(n)if k not in uv],4):
   J=tuple(sorted((*uv,*W)));co=[(-1)**i*ds[ID[J[:i]+J[i+1:]]]for i in range(6)]
   H=mask(k for k,x in zip(J,co)if x>0)
   if H==e or H^mask(J)==e:R.intersection_update(W);nob+=1
  assert nob>0 and R==repair[e] and len(R)<=4
  if len(R)==4:assert nob==1
  rep2[e]=(sorted(R),nob)
 # Direct safe-five test from actual faces and repair labels, no cap truth lookup.
 sf2=[]
 for J in C(range(n),5):
  if any(mask(T)in faces[3]for T in C(J,3)):continue
  if any(set(J)&set(rep2[e][0])for uv in C(J,2)for e in [mask(uv)]if e in rep2):continue
  sf2.append(mask(J))
 assert sf2==sf
 # Exact contraction of each repair core and facet matching of max cores.
 maxfacets=set();profiles=collections.Counter();pairclasses=[]
 for e,(R,nob) in rep2.items():
  uv=tuple(i for i in range(n)if e>>i&1);R=tuple(R);V=[i for i in range(n)if i not in uv and i not in R];r=len(R);obs=set()
  for W in C(V,4-r):
   J=tuple(sorted((*uv,*R,*W)));co=[(-1)**i*ds[ID[J[:i]+J[i+1:]]]for i in range(6)];H=mask(k for k,x in zip(J,co)if x>0)
   if H==e or H^mask(J)==e:obs.add(tuple(W))
  assert len(obs)==nob
  if r>=1:assert cap(mask(R))
  if r==1:
   # Rank-two contraction, exact triple signs of projected rays.
   A0=uv+R
   Q={W for W in C(V,3)if len({sgn(A0+(W[1],W[2])),-sgn(A0+(W[0],W[2])),sgn(A0+(W[0],W[1]))})==1}
   assert Q==obs;profiles['repair1_r2_circuits']+=len(obs)
  elif r==2:
   A0=uv+R;side={w:sgn(A0+(w,))for w in V};L=[w for w in V if side[w]>0];H=[w for w in V if side[w]<0];assert len(L)>=2 and len(H)>=2
   assert obs=={tuple(sorted((a,b)))for a in L for b in H};assert mask(R)in faces[2];pairclasses.append(sorted((len(L),len(H))))
   profiles['repair2_cross_pairs']+=len(obs)
  elif r==3:
   assert obs=={(w,)for w in V};assert mask(R)in faces[3]
   F0=mask((*R,uv[0]));F1=mask((*R,uv[1]));assert F0 in faces[4] and F1 in faces[4] and F0 not in maxfacets and F1 not in maxfacets;maxfacets.update((F0,F1))
   B=tuple(sorted((*uv,*R)));sign=sgn(B)
   for w in V:
    for i,a in enumerate(B):
     s=sgn(B[:i]+(w,)+B[i+1:])*sign
     assert s==(1 if a in uv else -1)
     profiles['max_repair_barycentric_signs']+=1
   for a in R:
    J=tuple(k for k in B if k!=a);v=sgn(J+(a,))
    assert all(sgn(J+(w,))==-v for w in V)
    profiles['max_repair_1facets']+=1
   profiles['max_repair_facet_pairs']+=1
  else:assert r==0
 assert len(true)<=2*math.comb(n,2)-2*n+min(len(rep2),len(faces[4])//2)
 return dict(name=name,n=n,f_vector=[len(faces[k])for k in [1,2,3,4]],true_triples=len(true),ordinary_triples=sum(tr[t]for t in true),safe_fives=len(sf),face_or_path=dict(hist),induced_cap_euler_checks=chiChecks,cap_sizes=dict(hcap),ordinary_checks=checks,neighborly=len(faces[2])==math.comb(n,2),repair_hist=dict(sorted(collections.Counter(len(z[0])for z in rep2.values()).items())),missing_pairs=len(rep2),conformal_24_supports=sum(z[1]for z in rep2.values()),deletion_edge_counts=del_edges,repair_contractions=dict(profiles),repair2_class_sizes=pairclasses,P=P)
def cyclic(n):
 # Actual chart coordinates from inscribed trigonometric moment curve:
 # y=(cosθ,sinθ,cos2θ,sin2θ)/sqrt(2), pole=(0,0,0,1).
 # Rational integer chart approximation; verify neighborliness exactly.
 P=[]
 for j in range(n):
  t=.231+2*math.pi*j/n
  y=[math.cos(t)/math.sqrt(2),math.sin(t)/math.sqrt(2),math.cos(2*t)/math.sqrt(2),math.sin(2*t)/math.sqrt(2)]
  P.append([round(10**10*y[i]/(1-y[3]))for i in range(3)])
 return P
B=json.load(open(Path(sys.argv[1])/'banks.json'));B+=[dict(name='cyclic'+str(n),P=cyclic(n))for n in [16,17]]
R=[bank(b['P'],b['name'])for b in B]
for r in R:
 print({k:v for k,v in r.items()if k!='P'},flush=True)
 if r['name'].startswith('cyclic'):assert r['neighborly']and r['safe_fives']==r['n']*math.comb(r['n']-5,5)//(r['n']-5)
s=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(s),'SHA',hashlib.sha256(s.encode()).hexdigest(),flush=True);print('RAW',s,end='')
