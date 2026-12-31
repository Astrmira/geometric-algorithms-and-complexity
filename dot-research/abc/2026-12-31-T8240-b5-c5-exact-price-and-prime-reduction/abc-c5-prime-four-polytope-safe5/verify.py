import sys,json,itertools,math,hashlib,collections,random
from pathlib import Path
C=itertools.combinations
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def mask(a):return sum(1<<i for i in a)
def det(A):
 a=[list(x)for x in A];n=len(a);old=1;sgn=1
 for k in range(n-1):
  r=next((i for i in range(k,n)if a[i][k]),None)
  if r is None:return 0
  if r!=k:a[r],a[k]=a[k],a[r];sgn=-sgn
  p=a[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    v=p*a[i][j]-a[i][k]*a[k][j];q,r0=divmod(v,old);assert not r0;a[i][j]=q
   a[i][k]=0
  old=p
 return sgn*a[-1][-1]
def bank(P,name):
 n=len(P);A=[[1,*p,dot(p,p)]for p in P];J5=list(C(range(n),5));ID={J:i for i,J in enumerate(J5)};ds=[det([A[i]for i in J])for J in J5];assert all(ds)
 def val(J):
  return ds[ID[tuple(sorted(J))]]*(-1)**sum(J[i]>J[j]for i in range(len(J))for j in range(i+1,len(J)))
 def sgn(J):return 1 if val(J)>0 else -1
 def get_faces(V):
  F=[J for J in C(V,4)if len({sgn(J+(k,))for k in V if k not in J})==1]
  return {k:set(mask(t)for J in F for t in C(J,k))for k in [1,2,3,4]}
 V=tuple(range(n));faces=get_faces(V);U=mask(V);assert len(faces[1])==n
 absent=set();rep={}
 for J in C(V,6):
  co=[(-1)**i*ds[ID[J[:i]+J[i+1:]]]for i in range(6)]
  H=mask(k for k,x in zip(J,co)if x>0);B=mask(J)^H
  assert H.bit_count() in [2,3,4]
  for h,b in [(H,B),(B,H)]:
   if h.bit_count()==2:
    rep[h]=rep.get(h,U)&b
   if h.bit_count()<=3:
    for e in C([k for k in V if k not in J],3-h.bit_count()):absent.add(h|mask(e))
 true={mask(J)for J in C(V,3)}-absent
 assert faces[3]<=true and set(rep)=={mask(e)for e in C(V,2)}-faces[2]
 assert all(r.bit_count()<=3 for r in rep.values())
 ks=[];mf=[];counts=collections.Counter();allface=[];repaircliques=[]
 for S in C(V,5):
  M=mask(S);T={mask(J)for J in C(S,3)};E={mask(J)for J in C(S,2)}
  face=T<=faces[3];missing=E-faces[2];clique=T<=true;assert not face or clique
  if not clique:continue
  counts['cap_K5']+=1
  if missing:
   assert len(missing)==1;e=next(iter(missing));R=rep[e];assert R==M^e and R in faces[3]
   mf.append((e,R));repaircliques.append(list(S));counts['repair_K5']+=1
   continue
  assert face;allface.append(list(S));counts['face_K5']+=1
  D=val(S);G={};BC={}
  for q in V:
   if q in S:continue
   z=[val(S[:i]+(q,)+S[i+1:])*D for i in range(5)] # common positive denominator D^2
   assert sum(z)==D*D and all(z)
   counts['barycentric_int']+=5
   neg=[i for i,x in enumerate(z)if x<0];assert len(neg)==1
   G.setdefault(neg[0],[]).append(q);BC[q]=z
   assert mask((q,S[neg[0]])) not in faces[2]
  for i,j in C(range(5),2):
   for x in G.get(i,[]):
    for y in G.get(j,[]):
     X,Y=BC[x],BC[y]
     assert (-X[i])*(-Y[j])<X[j]*Y[i]
     assert mask((x,y))not in faces[2]
     counts['inter_pocket_ratios']+=1;counts['inter_pocket_nonedges']+=1
  # Every original edge lives in S or one pocket; all strict pocket facets
  # except interface are original facets. Recompute each physical hull.
  local_edges={mask(t)for t in C(S,2)};local_facets=set()
  for i,Q in G.items():
   F=tuple(k for j,k in enumerate(S)if j!=i)
   QV=tuple(sorted((*F,*Q)));sub=get_faces(QV)
   assert mask(F)in sub[4]
   local_edges|=sub[2]
   assert sub[4]-{mask(F)}<=faces[4]
   local_facets|=sub[4]-{mask(F)}
   counts['candidate_pockets']+=1;counts['pocket_edges']+=len(sub[2]);counts['pocket_facets']+=len(sub[4])
  for i in range(5):
   if i not in G:local_facets.add(mask(k for j,k in enumerate(S)if j!=i))
  assert local_edges==faces[2]and local_facets==faces[4]
  ks.append(dict(S=list(S),groups=[G.get(i,[])for i in range(5)]))
 assert set(mf)=={(e,r)for e,r in rep.items()if r.bit_count()==3}
 for J in C(V,6):
  assert any(mask(t)not in true for t in C(J,3));counts['K6_checked']+=1
 M=len(mf);f=len(ks);e=len(faces[2]);assert f<=n-4 and e<=math.comb(n-f,2)+4*f
 assert M<=min(math.comb(n,2)-e,(e-n)//2)
 assert f+M<=f+min(math.comb(n,2)-e,(e-n)//2)
 HH=collections.Counter()
 for (a,b),(c,d)in C(mf,2):
  I=(a|b)&(c|d);assert I.bit_count()<=3 and (a&I).bit_count()<=1 and (c&I).bit_count()<=1
  if I.bit_count()==3:assert (a&I).bit_count()==(c&I).bit_count()==1
  HH[(I.bit_count(),(a&I).bit_count(),(c&I).bit_count(),(a&c).bit_count())]+=1
 # Independent ordinary ball trace truth by homogeneous parameter-cone rays,
 # retaining the forced negative ideal/pole row. No generalized cap assumption.
 Y=[[*p,1,dot(p,p)]for p in P]+[[0,0,0,0,1]];Q=collections.defaultdict(int);U1=(1<<(n+1))-1;POLE=1<<n
 for J in C(range(n+1),4):
  Z=[Y[j]for j in J];w=[(-1)**j*det([[z[i]for i in range(5)if i!=j]for z in Z])for j in range(5)];assert any(w)
  h=[dot(w,a)for a in Y];counts['ordinary_literal_scores']+=len(h)
  A0=mask(i for i,v in enumerate(h)if v>0);B0=mask(i for i,v in enumerate(h)if v<0)
  for a,b in [(A0,B0),(B0,A0)]:
   if a&POLE or a.bit_count()>3:continue
   zeros=[i for i in V if not((a|b)>>i&1)]
   for kk in (2,3):
    if a.bit_count()<=kk:
     for zz in C(zeros,kk-a.bit_count()):Q[a|mask(zz)]|=a|b
 ordinary={t for t,c in Q.items()if c==U1};oe={t for t in ordinary if t.bit_count()==2};ot={t for t in ordinary if t.bit_count()==3}
 assert oe<=faces[2]and ot<=true
 # Independent direct affine Radon/Farkas circuit truth.
 bad=set()
 for J in C(V,5):
  X=[[1,*P[i]]for i in J];co=[(-1)**i*det(X[:i]+X[i+1:])for i in range(5)];assert all(co);g=sum(co[i]*dot(P[j],P[j])for i,j in enumerate(J));assert g
  H=mask(j for i,j in enumerate(J)if co[i]*g>0)
  for kk in (2,3):
   if H.bit_count()<=kk:
    for zz in C([i for i in V if i not in J],kk-H.bit_count()):bad.add(H|mask(zz))
 assert ordinary=={mask(J)for kk in (2,3)for J in C(V,kk)}-bad
 counts['affine_Radon_circuit_checks']=math.comb(n,5)
 counts['ordinary_pairs']=len(oe);counts['ordinary_triples']=len(ot)
 counts['ordinary_safe_fives']=sum(not any(mask(t)in ot for t in C(J,3))for J in C(V,5))
 # Missing-tetra separators, exact cross-pair 2+4 circuits, safe-five witnesses.
 sep=[];pairs=[];deg={v:sum(bool(e>>v&1)for e in faces[2])for v in V}
 for F in C(V,4):
  FM=mask(F)
  if FM in faces[4] or not all(mask(t)in faces[3]for t in C(F,3)):continue
  A0=[q for q in V if q not in F and sgn(F+(q,))>0];B0=[q for q in V if q not in F and sgn(F+(q,))<0];assert A0 and B0
  for x in A0:
   for y in B0:
    e=mask((x,y));assert e not in faces[2]
    J=tuple(sorted((*F,x,y)));co=[(-1)**i*ds[ID[J[:i]+J[i+1:]]]for i in range(6)];H=mask(k for k,z in zip(J,co)if z>0)
    assert H==e or H==FM;counts['separator_cross_exact_circuits']+=1
  # Exact facet union of two convex sides glued over F.
  FA=get_faces(tuple(sorted((*F,*A0))));FB=get_faces(tuple(sorted((*F,*B0))));assert FM in FA[4]&FB[4];assert (FA[4]|FB[4])-{FM}==faces[4];assert FA[2]|FB[2]==faces[2]
  counts['separator_piece_facets']+=len(FA[4])+len(FB[4])
  if len(A0)==1:assert deg[A0[0]]==4
  if len(B0)==1:assert deg[B0[0]]==4
  w=[]
  if min(len(A0),len(B0))>=2 and max(len(A0),len(B0))>=6:
   big,small=sorted((A0,B0),key=len,reverse=True)
   W=next(J for J in C(big,3)if mask(J)not in true);w=sorted((*W,*small[:2]));assert all(mask(t)not in true and mask(t)not in ot for t in C(w,3));counts['balanced_separator_safe5']+=1
  sep.append(dict(F=list(F),sides=[A0,B0],safe5=w))
 tips=[v for v in V if deg[v]==4]
 # Every tip has exactly one missing tetra separator, its four neighbors.
 for a in tips:
  N=[v for v in V if v!=a and mask((v,a))in faces[2]]
  assert len(N)==4 and sum(bool(e>>a&1)for e in oe)<=4
  assert sum(sorted(x['F'])==N and [a]in x['sides']for x in sep)==1
 for a,b in C(tips,2):
  assert mask((a,b))not in faces[2];Z=[v for v in V if v not in (a,b)and mask((a,v))not in faces[2]and mask((b,v))not in faces[2]];assert len(Z)>=n-10
  w=[]
  if len(Z)>=6:
   W=next(J for J in C(Z,3)if mask(J)not in true);w=sorted((a,b,*W));assert all(mask(t)not in true and mask(t)not in ot for t in C(w,3));counts['tip_pair_safe5']+=1
  pairs.append(dict(tips=[a,b],common_nonneighbors=Z,safe5=w))
 counts['missing_tetra']=len(sep);counts['degree4_tips']=len(tips)
 if n>=16 and (len(sep)>=2 or (sep and min(map(len,sep[0]['sides']))>=2)):
  assert counts['balanced_separator_safe5'] or counts['tip_pair_safe5']
 # Independent recursive face-clique bound using induced pocket restrictions.
 def recursive(V):
  fs=get_faces(V);cl=[J for J in C(V,5)if all(mask(t)in fs[3]for t in C(J,3))]
  if not cl:return dict(n=len(V),edges=len(fs[2]),f=0,children=[])
  if len(V)==5:return dict(n=5,edges=10,f=1,children=[])
  S=cl[0];D=val(S);G={}
  for q in V:
   if q in S:continue
   Z=[i for i in range(5)if val(S[:i]+(q,)+S[i+1:])*D<0];assert len(Z)==1
   G.setdefault(Z[0],[]).append(q)
  children=[]
  for i,Q in G.items():
   W=tuple(sorted((*[k for j,k in enumerate(S)if i!=j],*Q)))
   children.append(recursive(W))
  f0=1+sum(a['f']for a in children);assert f0>=len(cl)and f0<=len(V)-4
  e0=10+sum(a['edges']-6 for a in children);assert e0==len(fs[2])
  assert e0<=math.comb(len(V)-f0,2)+4*f0<=math.comb(len(V)-len(cl),2)+4*len(cl)
  return dict(n=len(V),edges=e0,f=f0,children=children,S=list(S))
 tree=recursive(V)
 counts['recursive_face_cliques']=tree['f'];assert tree['f']>=f
 return dict(name=name,P=P,f_vector=[len(faces[k])for k in [1,2,3,4]],true_triples=len(true),safe_fives=sum(not any(mask(t)in true for t in C(J,3))for J in C(V,5)),counts=dict(counts),face_K5=allface,repair_K5=repaircliques,face_pockets=ks,recursive_tree=tree,separators=sep,tips=tips,tip_pairs=pairs,ordinary_degrees=[sum(bool(e>>a&1)for e in oe)for a in V],overlap=[[list(k),v]for k,v in sorted(HH.items())])
if __name__=='__main__':
 B=json.loads(sys.argv[1]) if sys.argv[1].startswith('[')else json.load(open(sys.argv[1]))
 R=[]
 for b in B:
  r=bank(b['P'],b['name']);R.append(r);print(b['name'],r['f_vector'],r['true_triples'],r['safe_fives'],r['counts'],flush=True)
  if b['name'].startswith('stacked'):assert r['counts']['face_K5']==len(b['P'])-4
  if b['name']=='one_tip16':assert r['counts']['missing_tetra']==r['counts']['degree4_tips']==1
 raw=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True)
 if '--compare' in sys.argv:assert R==B;print('MATCH',flush=True)
 else:print('RAW',raw,end='')
