# Actual native GF3 quadratic row scalar equality, exact homogeneous cancellation.
# Finite seeded coefficient coordinate search, no universal solver or global optimum.
import json,sys,random,hashlib,collections,numpy as np
raw=open(sys.argv[1],'rb').read();D=json.loads(raw);R=np.asarray(D['rows'],dtype=np.int32);n=len(R);B={}
for rr in R:
 v={int(i):1 for i in rr};b=1
 while v:
  k=max(v);a=v[k]
  if k in B:
   z,t=B[k];b=(b-a*t)%3
   for i,c in z.items():
    d=(v.get(i,0)-a*c)%3
    if d:v[i]=d
    elif i in v:del v[i]
  else:
   inv=1 if a==1 else 2;B[k]=({i:c*inv%3 for i,c in v.items()},b*inv%3);break
 if not v and b:raise Exception('affine inconsistent')
F=[];C=[];y0=[];d=0
for i in range(n):
 if i not in B:F.append({d:1});C.append(i);y0.append(0);d+=1;continue
 v,b=B[i];a={};z=b
 for j,c in v.items():
  if i==j:continue
  z=(z-c*y0[j])%3
  for t,e in F[j].items():a[t]=(a.get(t,0)-c*e)%3
 F.append({t:e for t,e in a.items() if e});y0.append(z)
M=np.zeros((n,d),dtype=np.int16)
for i,terms in enumerate(F):
 for j,c in terms.items():M[i,j]=c
Y0=np.asarray(y0,dtype=np.int16);assert np.all(Y0[R].sum(axis=1)%3==1) and np.all(M[R].sum(axis=1)%3==0)
# All row S_r must agree if exact global solution (connected input verified).
parent=list(range(n))
def root(i):
 while parent[i]!=i:
  parent[i]=parent[parent[i]];i=parent[i]
 return i
for a,b,c in R:
 for v in (b,c):parent[root(int(v))]=root(int(a))
assert len({root(i)for i in range(n)})==1
def enc(a):
 a=np.asarray(a,dtype=np.int8)%3
 return tuple(int.from_bytes(np.packbits(a==i,bitorder='little').tobytes(),'little') for i in [1,2])
def add(x,y):
 a,b=x;c,d=y
 return ((a&~(c|d))|(c&~(a|b))|(b&d),(b&~(c|d))|(d&~(a|b))|(a&c))
def neg(x):return x[1],x[0]
def sub(x,y):return add(x,neg(y))
def dec(v,k):
 a,b=v;return np.array([((a>>i)&1)+2*((b>>i)&1)for i in range(k)],dtype=np.int16)
def elim(B,v,minbit):
 while (v[0]|v[1]).bit_length()>minbit:
  k=(v[0]|v[1]).bit_length()-1
  if v[1]>>k&1:v=neg(v)
  if k not in B:B[k]=v;return True,v
  v=sub(v,B[k])
 return False,v
records=[]
for step in range(10):
 d=M.shape[1];tri=np.triu_indices(d);off=d+1
 def row_poly(rr):
  i,j=rr[:2];t=(M[i]-M[j])%3;c=int((Y0[i]-Y0[j])%3)
  aff=np.concatenate(([int((1+Y0[i]+Y0[j]-c*c)%3)],(M[i]+M[j]-2*c*t)%3))
  h=-(t[tri[0]]*t[tri[1]])%3;lo,hi=enc(aff),enc(h);return lo[0]|(hi[0]<<off),lo[1]|(hi[1]<<off)
 ref=row_poly(R[0]);H={};A={};contr=False;ndep=0
 for rr in R[1:]:
  v=sub(row_poly(rr),ref);ok,z=elim(H,v,off)
  if not ok:
   ndep+=1;ok2,a=elim(A,z,1)
   if not ok2 and (a[0] or a[1]):contr=True;break
 rec={'round':step,'phase_dimension':d,'homogeneous_rank':len(H),'processed_homogeneous_dependencies':ndep,'new_affine_rank':len(A),'exact_contradiction':contr};records.append(rec);print(rec,flush=True)
 if contr or not A:break
 # affine equality a·[1,phi]=0. Leading highest pivot; backsolve in ascending phi order.
 F=[];x0=[];f=0
 for i in range(d):
  k=i+1
  if k not in A:F.append({f:1});x0.append(0);f+=1;continue
  arr=dec(A[k],off);z=-int(arr[0]);u={}
  for j in np.flatnonzero(arr[1:k]):
   a=int(arr[1+j]);z-=a*x0[j]
   for t,c in F[j].items():u[t]=(u.get(t,0)-a*c)%3
  F.append({j:c for j,c in u.items()if c});x0.append(z%3)
 K=np.zeros((d,f),dtype=np.int16)
 for i,terms in enumerate(F):
  for j,c in terms.items():K[i,j]=c
 X=np.asarray(x0,dtype=np.int16);assert all(int(dec(a,off)[0]+dec(a,off)[1:]@X)%3==0 and np.all(dec(a,off)[1:]@K%3==0)for a in A.values())
 Y0=(Y0+(M.astype(np.int32)@X.astype(np.int32)))%3;M=(M.astype(np.int32)@K.astype(np.int32)%3).astype(np.int16)
 assert np.all(Y0[R].sum(axis=1)%3==1) and np.all(M[R].sum(axis=1)%3==0)
out={'scope':'exact GF3 necessary common-S affine saturation for connected native exact target; stable means UNKNOWN, no generic solver','N':n,'raw_sha256':hashlib.sha256(raw).hexdigest(),'records':records}
open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n')
