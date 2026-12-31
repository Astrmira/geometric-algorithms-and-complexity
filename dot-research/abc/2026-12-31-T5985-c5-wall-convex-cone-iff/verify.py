# Exact projected wall-ray extrema and independent full ordinary triple catalogues.
import itertools,json,math
from fractions import Fraction as F
from pathlib import Path
D=Path(__file__).resolve().parent
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def sub(x,y):return [a-b for a,b in zip(x,y)]
def row(x):
 d=math.lcm(*(a.denominator for a in x));return [int(a*d)for a in x],d
def det(A):
 A=[list(r)for r in A];n=len(A);sg=1;last=1
 for k in range(n-1):
  h=next((i for i in range(k,n)if A[i][k]),None)
  if h is None:return 0
  if h!=k:A[h],A[k]=A[k],A[h];sg=-sg
  b=A[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    q=A[i][j]*b-A[i][k]*A[k][j];assert q%last==0;A[i][j]=q//last
   A[i][k]=0
  last=b
 return sg*A[-1][-1]
def solve(A,b):
 d=det(A);assert d
 return [F(det([[b[i]if j==k else a for j,a in enumerate(r)]for i,r in enumerate(A)]),d)for k in range(len(A))]
def exact_catalogue(P,K,A,plane):
 n=len(P);H={};nc=0;skip=0
 for I in itertools.combinations(range(n),4):
  s=P[I[0]];M=[row([*[2*x for x in sub(P[i],s)],dot(P[i],P[i])-dot(s,s)])[0]for i in I[1:]];R=[m[:3]for m in M];b=[m[3]for m in M]
  if not det(R):
   assert plane and set(I)==K-{n};skip+=1;continue
  c=solve(R,b);r=dot(sub(c,s),sub(c,s));assert r>0
  pos=set();Z=[]
  for i,p in enumerate(P):
   w=r-dot(sub(c,p),sub(c,p));nc+=1
   if w>0:pos.add(i)
   if not w:Z.append(i)
  assert len(Z)==4 or (not plane and set(Z)==K)
  if len(pos)>3:continue
  for J in itertools.combinations(Z,3-len(pos)):
   if len(Z)==5 and (set(J)==A or set(J)==K-A):continue
   T=tuple(sorted(pos|set(J)));H[T]=(I,c,r)
 assert skip==int(plane)
 return H,nc
def witness(P,T,W):
 I,c,r=W;T=set(T);M=[row([*P[i],F(1),F(1 if i in T else -1)])[0]for i in I];h=solve([a[:4]for a in M],[a[-1]for a in M]);e=F(1)
 for i,p in enumerate(P):
  f=r-dot(sub(p,c),sub(p,c));q=dot(h,[*p,1])
  if i in I:assert not f and q==(1 if i in T else -1)
  elif q:e=min(e,abs(f)/(2*abs(q)))
 a=[2*x+e*y for x,y in zip(c,h[:3])];b=r-dot(c,c)+e*h[3];z=[x/2 for x in a];r2=b+dot(z,z)
 assert r2>0 and all((r2-dot(sub(p,z),sub(p,z)))*(1 if i in T else -1)>0 for i,p in enumerate(P))
 return {'target':sorted(T),'center':[str(x)for x in z],'radius2':str(r2)}
def check(S):
 P=[[F(a)for a in p]for p in S['P']];n=len(P);t=S['type'];plane=t in (3,4);B=5 if t==2 else (4 if t==3 else None)
 K=set(range(4))|{n} if plane else set(range(5))
 A={0,1,2} if t in (1,4) else ({3,4}if t==2 else {0,1})
 anchors=({n} if not plane else set())|({B}if B is not None else set())
 E=set(range(n+1))-K-anchors;T=A|({B}if B is not None else set());assert len(T)==3 and E
 h=[p[2]if plane else 1-dot(p,p)for p in P]+[F(0)if plane else F(-1)]
 assert all(h[i]==0 for i in K) and all(h[i]<0 for i in E) and (B is None or h[B]>0)
 Y0=[[*(p[:]),F(1),dot(p,p)]for p in P]+[[F(0),F(0),F(0),F(0),F(1)]];Yd=[row(p)for p in Y0];Y=[q[0]for q in Yd];sc=[q[1]for q in Yd];minor={I:det([Y[i]for i in I])for I in itertools.combinations(range(n+1),5)};z=[I for I,a in minor.items()if not a];assert z==[tuple(sorted(K))]
 H,nc=exact_catalogue(P,K,A,plane);U={i:{u for u in E if tuple(sorted((T-{i})|{u}))in H}for i in A};F0={i:set()for i in A};detchecks=0;orders=[];G={};arcw=[]
 for i,j in itertools.combinations(sorted(A),2):
  C=sorted(K-{i,j});r=min(E);I=C+[r];d=det([Y[k]for k in I+[i]]);assert d
  sg=1 if d>0 else -1;assert sg*det([Y[k]for k in I+[j]])<0;detchecks+=2
  # Other 3 wall contact forms and reference row scaling common, divide only variable row scale.
  V={u:F(sg*det([Y[k]for k in I+[u]]),sc[u])/(-h[u])for u in E|anchors};detchecks+=len(V)
  assert len(set(V.values()))==len(V)
  G[i,j]=V;G[j,i]={k:-v for k,v in V.items()}
  lo=min(V,key=V.get);hi=max(V,key=V.get)
  if lo in E:F0[i].add(lo)
  if hi in E:F0[j].add(hi)
  orders.append({'i':i,'j':j,'three_contacts':C,'ref':r,'all_ranks':sorted(V,key=V.get),'values':{str(k):str(V[k])for k in sorted(V)},'lo':lo,'hi':hi})
 endpoint={i:set(v)for i,v in F0.items()}
 projchecks=0
 if len(A)==3:
  i,j,k=sorted(A);V0=G[i,k];V1=G[j,k];pts=sorted(V0)
  for a,b,c in itertools.combinations(pts,3):
   assert (V0[b]-V0[a])*(V1[c]-V1[a]) != (V0[c]-V0[a])*(V1[b]-V1[a]);projchecks+=1
  for i in sorted(A):
   j,k=sorted(A-{i});F1=G[i,j];F2=G[i,k]
   for u in sorted(E):
    lo,hi=F(0),F(1);ok=True
    for w in pts:
     if w==u:continue
     b=F2[u]-F2[w];a=F1[u]-F1[w]-b
     if a==0:
      if b>=0:ok=False;break
     elif a>0:hi=min(hi,-b/a)
     else:lo=max(lo,-b/a)
    if ok and lo<hi:
     z=(lo+hi)/2;assert 0<z<1 and all(z*(F1[u]-F1[w])+(1-z)*(F2[u]-F2[w])<0 for w in pts if w!=u)
     F0[i].add(u);arcw.append({'excluded_contact':i,'outside':u,'positive_weight':str(z),'other_weight':str(1-z),'forms':[j,k]})
 assert all(F0[i]<=U[i]for i in A)
 assert all(endpoint[i]<=F0[i]for i in A)
 if t==1:assert sum(bool(U[i])for i in A)>=2
 if t==4 and len(E)>=2 and len(set.union(*U.values()))==2:assert sum(len(q)for q in U.values())>=4
 # Exact independent signed-circuit catalogue and normalized convex-cone
 # intersection witnesses for every absent ordinary strict triple.
 absent={};circ_checks=0;allmask=(1<<n)-1
 for J6 in itertools.combinations(range(n+1),6):
  c=[(-1)**k*minor[tuple(j for j in J6 if j!=i)]for k,i in enumerate(J6)]
  assert any(c) and all(sum(c[k]*Y[i][d]for k,i in enumerate(J6))==0 for d in range(5));circ_checks+=5
  support=[i for i,a in zip(J6,c)if a]
  assert len(support)==6 or set(support)==K
  for sg in (-1,1):
   pos={i for i,a in zip(J6,c)if sg*a>0};neg={i for i,a in zip(J6,c)if sg*a<0}
   if n in pos or len(pos)>3:continue
   rem=set(range(n))-pos-neg
   for add in itertools.combinations(sorted(rem),3-len(pos)):
    C3=tuple(sorted(pos|set(add)));absent.setdefault(C3,(J6,sg,c))
 alltrip=set(itertools.combinations(range(n),3));assert set(absent)==alltrip-set(H)
 normcert=[];ncx=0;contact_only=0;groupcnt=0
 for C3 in sorted(absent):
  J6,sg,c=absent[C3];Cset=set(C3);ww={i:abs(a)*sc[i]for i,a in zip(J6,c)if a}
  assert all((i in Cset)==(sg*a>0)for i,a in zip(J6,c)if a)
  # Independent raw Fraction equality, not just integer scaled row check.
  assert all(sum(ww[i]*(1 if i in Cset else -1)*Y0[i][d]for i in ww)==0 for d in range(5))
  Q=[i for i in ww if h[i]];R=[i for i in ww if not h[i]]
  if not Q:
   assert set(R)==K;contact_only+=1
  else:
   qp=[i for i in Q if ((i in Cset)==(h[i]<0))];qn=[i for i in Q if i not in qp];assert qp and qn
   total=sum(ww[i]*abs(h[i])for i in qp);assert total>0 and total==sum(ww[i]*abs(h[i])for i in qn);groupcnt+=2
   x=[sum(ww[i]*abs(h[i])/total*Y0[i][d]/(-h[i])for i in qp)for d in range(5)]
   y=[sum(ww[i]*abs(h[i])/total*Y0[i][d]/(-h[i])for i in qn)+sum(ww[i]/total*(-1 if i in Cset else 1)*Y0[i][d]for i in R)for d in range(5)]
   assert x==y;ncx+=5
  normcert.append({'target':list(C3),'six':J6,'orientation':sg})
 # Exact safe extensions from cone-certified absent requests.
 assert tuple(sorted(T)) in absent
 eligible=sorted(E-set.union(*U.values()));ext=[(u,v)for u,v in itertools.combinations(eligible,2)if all(tuple(sorted((a,u,v)))in absent for a in T)]
 Hext=[(u,v)for u,v in itertools.combinations(sorted(set(range(n))-T),2)if all(tuple(sorted(q))not in H for q in itertools.combinations(T|{u,v},3))]
 assert ext==Hext
 extras=[tuple(sorted((T-{i})|{u}))for i in sorted(A)for u in sorted(U[i]-F0[i])]
 Ws=[witness(P,q,H[q])for q in extras]  # independent true physical witnesses of non-sufficiency
 return dict(type=t,n=n,tag=S['tag'],minor_checks=math.comb(n+1,5),ordinary_scores=nc,projection_determinants=detchecks,projected_noncollinear_checks=projchecks,endpoint_forced={str(i):sorted(endpoint[i])for i in sorted(A)},arc_witnesses=arcw,forced={str(i):sorted(F0[i])for i in sorted(A)},actual={str(i):sorted(U[i])for i in sorted(A)},forced_n=sum(len(u)for u in F0.values()),actual_n=sum(len(u)for u in U.values()),extra_count=len(extras),extra_witnesses=Ws,orders=orders,circuit_cofactor_coordinate_checks=circ_checks,absent_triples=len(absent),contact_only_absent=contact_only,normalized_intersection_coordinate_checks=ncx,normalized_group_sum_checks=groupcnt,eligible=eligible,safe_extension_pairs=ext,intersection_witnesses=normcert)
if __name__=='__main__':
 print(json.dumps([check(S)for S in json.loads((D/'input.json').read_text())],indent=2,sort_keys=True))
