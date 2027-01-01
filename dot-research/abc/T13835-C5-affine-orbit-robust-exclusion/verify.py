
import itertools as it, math, json, random, sys
from collections import Counter
from pathlib import Path
P=[[2805634253,-1128018093,-3462403187],[-5374870008,1264950868,754467581],[-3321662461,-5055931570,6395951623],[2638747431,1428986927,3374571973],[2418507758,-1367501931,-3338096539],[-691289286,-3018403735,1481456064],[5810162260,1462660203,5313816089],[-1201172849,1758029128,1200939533],[-3387471300,2255112397,595453001],[-561996891,1719894473,1780776449],[-8610577114,5337079059,-2752155279],[1429268180,1469904632,2777048252],[-52527705,-2330406158,-584484081],[3116008506,-1517875796,-6611761595],[25799587,-978837911,1384382146],[4741347805,-1778676075,-9790951988]]
n=len(P)
def det(A):
 A=[list(a) for a in A];n=len(A);sg=1;D=1
 if not n:return 1
 for i in range(n-1):
  j=next((j for j in range(i,n) if A[j][i]),None)
  if j is None:return 0
  if i!=j:A[i],A[j]=A[j],A[i];sg=-sg
  a=A[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    v=A[j][k]*a-A[j][i]*A[i][k];assert v%D==0;A[j][k]=v//D
   A[j][i]=0
  D=a
 return sg*A[-1][-1]
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def feat(p):
 x,y,z=p;return x*x,y*y,z*z,x*y,x*z,y*z
def mask(J):return sum(1<<i for i in J)
F=[feat(p) for p in P];Jlist=list(it.combinations(range(n),5));rows=[];lam=[]
for J in Jlist:
 a=[[1]+list(P[i]) for i in J];l=tuple((-1)**k*det(a[:k]+a[k+1:]) for k in range(5));assert all(l) and sum(l)==0
 assert all(sum(l[k]*P[i][j] for k,i in enumerate(J))==0 for j in range(3))
 w=tuple(sum(l[k]*F[i][j] for k,i in enumerate(J)) for j in range(6));g=math.gcd(*w);assert g>0
 rows.append(tuple(x//g for x in w));lam.append(l)
allT=list(it.combinations(range(n),3));allF=list(it.combinations(range(n),5))
req={}
for T in allT:
 S=set(T);Q={}
 for j,J in enumerate(Jlist):
  p={i for i,a in zip(J,lam[j]) if a>0}
  if S&set(J)==p:Q[j]=-1
  elif S&set(J)==set(J)-p:Q[j]=1
 req[T]=Q
def sgn(x):return (x>0)-(x<0)
def traces_req(s):return {T for T in allT if all(s[j]==a for j,a in req[T].items())}
def safe(T):return [S for S in allF if all(t not in T for t in it.combinations(S,3))]
def physical_base(Q):
 h=[dot(q,Q) for q in F];tr=set()
 # Direct Cramer's affine interpolation through each actual four-site base,
 # independent of precomputed concordant Radon sign conjunctions.
 for B in it.combinations(range(n),4):
  a=B[0];M=[[P[i][k]-P[a][k] for k in range(3)] for i in B[1:]]
  D=det(M);assert D
  y=[h[i]-h[a] for i in B[1:]];u=[]
  for j in range(3):u.append(det([[y[i] if k==j else M[i][k] for k in range(3)] for i in range(3)]))
  inner=[]
  for i in range(n):
   r=dot([P[i][k]-P[a][k] for k in range(3)],u)-D*(h[i]-h[a])
   assert (r==0)==(i in B)
   if r*D>0:inner.append(i)
  if len(inner)<=3:
   for C in it.combinations(B,3-len(inner)):tr.add(tuple(sorted(tuple(inner)+C)))
 return tr

def metric_controls():
 Qs=[[1,1,1,0,0,0],[66,89,30,-8,-28,-44],[42,21,52,-56,66,-36],[63,69,44,-20,56,60],[50,28,75,-58,-64,60],[30,95,15,58,32,42],[38,63,15,-10,34,-38],[30,34,111,54,72,68],[30,79,7,10,6,32],[102,15,76,16,-162,-24],[59,52,15,-8,54,12],[71,108,15,12,12,-60]]
 out=[]
 for q in Qs:
  a,b,c,d,e,f=q;M=[[2*a,d,e],[d,2*b,f],[e,f,2*c]]
  assert M[0][0]>0 and det([r[:2] for r in M[:2]])>0 and det(M)>0
  s=[sgn(dot(r,q)) for r in rows];assert all(s)
  T=physical_base(q);assert T==traces_req(s)
  out.append({"q":q,"traces":len(T),"safe":len(safe(T)),"checked":len(allT)})
 return out
orig=[sgn(sum(r[:3])) for r in rows];assert all(orig)
T0=traces_req(orig);safe0=safe(T0);assert len(T0)==207 and len(safe0)==13

def verify_hull(cert):
 V=cert["vertices"];A=[tuple(s*x for x in r) for s,r in zip(orig,rows)]
 assert len(V)==10 and len(set(V))==10
 seen=set(V);nz=0;basisdata=[]
 for b in cert["basis"]:
  J=b["J"];assert len(J)==6 and set(J)<=set(V)
  B=[[A[j][i] for j in J] for i in range(6)];D=det(B);assert D
  C=[[(-1)**(i+j)*det([row[:i]+row[i+1:] for k,row in enumerate(B) if k!=j]) for j in range(6)] for i in range(6)]
  if D<0:D=-D;C=[[-x for x in row] for row in C]
  assert all(dot(B[i],[C[k][j] for k in range(6)])==D*(i==j) for i in range(6) for j in range(6))
  for j in b["targets"]:
   assert j not in seen;seen.add(j);x=[dot(c,A[j]) for c in C];assert min(x)>=0
   nz+=sum(t==0 for t in x)
   assert all(dot(B[k],x)==D*A[j][k] for k in range(6))
  basisdata.append({"J":J,"targets":len(b["targets"]),"det_digits":len(str(D))})
 assert seen==set(range(len(rows))) and nz==cert["zero_coeff"]==16
 out=[]
 for j in V:
  ss=orig[:];ss[j]*=-1;T=traces_req(ss);sf=safe(T)
  assert set(safe0)<=set(sf)
  out.append({"id":j,"J":Jlist[j],"required_sign_traces":len(T),"safe":len(sf)})
 return {"vertices":out,"basis":basisdata,"nonnegative_cone_representations":len(seen)-len(V),"zero_coeff":nz}

def mandatory():
 O=[];full=[]
 for S in safe0:
  row=[]
  for T in it.combinations(S,3):
   C=tuple(j for j,s in sorted(req[T].items()) if orig[j]!=s)
   row.append({"T":T,"required_flips":C})
  full.append({"F":S,"options":row})
  mm=sorted({mask(r["required_flips"]) for r in row},key=lambda m:(m.bit_count(),m));keep=[]
  for m in mm:
   if not any(k&m==k for k in keep):keep.append(m)
  O.append(keep)
 def try_budget(B):
  seen=set();count=Counter()
  def rec(U):
   if U in seen:count["repeat"]+=1;return None
   seen.add(U);count["nodes"]+=1;left=B-U.bit_count();todo=[]
   for i,o in enumerate(O):
    mm=[m&~U for m in o]
    if 0 in mm:continue
    mm=sorted(set(mm),key=lambda m:(m.bit_count(),m));keep=[]
    for m in mm:
     if m.bit_count()>left:break
     if not any(m&x==x for x in keep):keep.append(m)
    if not keep:count["mincost"]+=1;return None
    todo.append((i,keep))
   if not todo:return U
   for (i,a),(j,b) in it.combinations(todo,2):
    if not any((u|v).bit_count()<=left for u in a for v in b):count["pair"]+=1;return None
   i,oo=min(todo,key=lambda x:(len(x[1]),-min(m.bit_count() for m in x[1])))
   for m in oo:
    z=rec(U|m)
    if z is not None:return z
   return None
  a=rec(0)
  return a,dict(count)
 a,c=try_budget(22);assert a is None
 b,d=try_budget(23);assert b is not None and b.bit_count()==23
 witness=tuple(j for j in range(len(rows)) if b>>j&1)
 # independently verify mask against every original five/target list
 covers=[next(x["T"] for x in row["options"] if set(x["required_flips"])<=set(witness)) for row in full]
 assert len(covers)==13
 return {"min_union":23,"budget22":c,"budget23":d,"mandatory_witness":witness,"witness_choices":covers,"old_safe_fives":full,"individual_min":[min(len(x["required_flips"]) for x in row["options"]) for row in full]}

def verify_metric_exclusion(nodes):
 from fractions import Fraction as Fq
 count=Counter();seen=set();maxdepth=0;allcoef=[];mu=None;used_stress=set()
 def go(idx,Q,depth):
  nonlocal maxdepth,mu
  assert 0<=idx<len(nodes) and idx not in seen
  seen.add(idx);maxdepth=max(maxdepth,depth)
  node=nodes[idx];typ=node["kind"];count[typ]+=1
  if typ=="stress":
   cert=node["certificate"];assert 1<=len(cert)<=7
   V=[];stresscnt=0
   for row in cert:
    if row[0]=="S":
     _,j,s=row;assert j in Q and Q[j]==s and s in (-1,1)
     w=[s*x for x in rows[j]];stresscnt+=1;used_stress.add(j)
    else:
     assert row[0]=="D"
     _,w=row;assert len(w)==6 and all(type(x) is int for x in w)
     A=[[w[0],w[3],w[4]],[w[3],w[1],w[5]],[w[4],w[5],w[2]]]
     assert sum(w[:3])>0 and all(A[i][i]>=0 for i in range(3))
     assert all(det([[A[i][j] for j in J] for i in I])==0 for I in it.combinations(range(3),2) for J in it.combinations(range(3),2))
    V.append(w)
   assert stresscnt and 2<=len(V)<=7
   # Independently regenerate the unique positive dependence on each support
   # using cofactors of a rank-(m-1) coordinate minor. No numeric LP or stored huge coefficients.
   m=len(V);coef=None
   for I in it.combinations(range(6),m-1):
    B=[[v[k] for v in V] for k in I]
    a=[(-1)**j*det([row[:j]+row[j+1:] for row in B]) for j in range(m)]
    if not any(a):continue
    if all(x<0 for x in a):a=[-x for x in a]
    if min(a)>0 and all(sum(x*v[k] for x,v in zip(a,V))==0 for k in range(6)):
     g=math.gcd(*a);coef=[x//g for x in a];break
   assert coef is not None and len(V)==7
   for omitted in range(7):
    U=V[:omitted]+V[omitted+1:];dd=abs(det(U));assert dd>0
    ratio=Fq(dd,math.prod(max(map(abs,v)) for v in U));mu=ratio if mu is None else min(mu,ratio)
   allcoef.append([idx,list(map(str,coef))])
   count["cert_stress_rows"]+=stresscnt;count["cert_direction_rows"]+=len(cert)-stresscnt
   return
  F=tuple(node["F"]);assert len(F)==5 and tuple(sorted(set(F)))==F and 0<=F[0] and F[-1]<n
  opts=[]
  for T in it.combinations(F,3):
   if all(Q.get(j,s)==s for j,s in req[T].items()):opts.append(T)
   else:count["incompatible_options"]+=1
  if typ=="conflict":
   assert not opts and "children" not in node;return
  assert typ=="branch" and opts
  child={tuple(c["T"]):c["node"] for c in node["children"]};assert len(child)==len(node["children"]) and set(child)==set(opts)
  for T,c in sorted(child.items()):
   assert all(Q.get(j,s)==s for j,s in req[T].items())
   count["branch_edges"]+=1;go(c,Q|req[T],depth+1)
 go(0,{},0)
 assert seen==set(range(len(nodes)))
 import hashlib
 coefraw=json.dumps(sorted(allcoef),separators=(",",":")).encode()
 B=1+max(abs(x) for p in P for x in p)
 K=600*B**4
 Nmin=min(max(abs(sum(lam[j][i]*F[u][k] for i,u in enumerate(Jlist[j]))) for k in range(6)) for j in used_stress)
 amin=min(abs(x) for l in lam for x in l)
 bound=min(Fq(1),Fq(amin,144*B**2),Fq(Nmin,K),mu*Nmin/(276480*K))
 eta=Fq(1);exponent=0
 while eta>bound:eta/=10;exponent+=1
 assert eta<=1 and 72*B**2*eta<=Fq(amin,2) and K*eta/Nmin<=1 and 138240*K*eta/Nmin<=mu/2
 return {"nodes":len(nodes),"counts":dict(count),"max_depth":maxdepth,"regenerated_positive_coefficients_sha256":hashlib.sha256(coefraw).hexdigest(),"open_robustness":{"absolute_coordinate_supnorm_radius":str(eta),"decimal_exponent":exponent,"minimum_affine_minor":str(amin),"smallest_raw_stress_maxnorm":str(Nmin),"B":str(B),"raw_stress_entry_lipschitz":str(K),"min_normalized_certificate_minor":str(mu),"conservative_bound":str(bound),"unique_stress":len(used_stress)}}
if __name__=="__main__":
 # Each fragment is a JSON list of consecutive node records, in listed numerical order.
 N=[]
 for file in sys.argv[1:]:
  v=json.loads(Path(file).read_text());assert v["start"]==len(N);N.extend(v["nodes"])
 if not N:
  for v in CERT_FRAGMENTS:assert v["start"]==len(N);N.extend(v["nodes"])
 print(json.dumps(verify_metric_exclusion(N),sort_keys=True))
