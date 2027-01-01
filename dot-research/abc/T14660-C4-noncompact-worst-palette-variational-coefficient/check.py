from fractions import Fraction as F
from itertools import combinations
import json,sys
def tfrom(d):
 T=[F(0)]
 for x in d:T.append(T[-1]+F(x))
 return T
def windows(A,B):
 a=[A[i]+A[i+1]for i in range(len(A)-1)];b=[B[i]+B[i+1]for i in range(len(B)-1)]
 return [(a[i-1]+b[j-1],a[i]+b[j],i,j)for i in range(1,len(A)-1)for j in range(1,len(B)-1)]
def greedy(V):
 P=[];end=None
 for l,u,i,j in sorted(V,key=lambda z:(z[1],z[0],z[2],z[3])):
  if end is None or l>=end:P.append((l,u,i,j));end=u
 assert all(a[1]<=b[0]for a,b in zip(P,P[1:]))
 return P
def qval(Q,x):return sum(x[i]*Q[i][j]*x[j]for i in range(2)for j in range(2))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def pair(P,Q,i,j):
 p,q=P[i],P[j];m=tuple((x+y)/2 for x,y in zip(p,q));u=tuple((x-y)/2 for x,y in zip(p,q));L=[];U=[]
 for k,x in enumerate(P):
  if k in(i,j):continue
  X=tuple(a-b for a,b in zip(x,m));y=det(u,X);assert y
  z=(qval(Q,u)-qval(Q,X))/y;(L if y>0 else U).append(z)
 return not L or not U or max(L)<min(U)
def check(d):
 A=tfrom(d['A_gaps']);B=tfrom(d['B_gaps']);k=len(A);assert k==len(B)==9
 Q=[A,B];V={}
 for i in range(2):
  for j in range(2):
   V[i,j]=greedy(windows(Q[i],Q[j]))
 assert len(V[0,0])==9 and len(V[1,1])==9 and len(V[0,1])==len(V[1,0])==13
 L=F(d['separation']);assert L>4*max(A[-1],B[-1]);res=[]
 for m in d['m']:
  T=[];types=[i%2 for i in range(2*m)];S=[]
  for i,j in enumerate(types):
   c=L*2**i;T.extend(t+c for t in Q[j])
  assert T==sorted(set(T))
  for i,j in combinations(range(2*m),2):
   for l,u,a,b in V[types[i],types[j]]:
    p=i*k+a;q=j*k+b;lo=T[p-1]+T[p]+T[q-1]+T[q];hi=T[p]+T[p+1]+T[q]+T[q+1]
    assert hi>lo and lo==l+2*L*(2**i+2**j)and hi==u+2*L*(2**i+2**j)
    S.append((lo,hi,p,q))
  S.sort();assert all(a[1]<=b[0]for a,b in zip(S,S[1:]));assert len(S)==22*m*m-9*m
  # Every packed interval is a real physical pair at its midpoint, with all outsiders strict.
  P=[(t,t*t)for t in T]
  for l,u,a,b in S:
   z=(l+u)/2;Q0=[[1+z*z/4,-z/2],[-z/2,F(1)]]
   assert pair(P,Q0,a,b)
  res.append({'m':m,'n':len(T),'pack':len(S),'strict_pair_controls':len(S)})
 # Small exact lattice control: unique independent 4-set in 3x3 forbidden-overlap graph is four corners.
 P=[(i,j)for i in range(3)for j in range(3)];K=[]
 for S in combinations(P,4):
  if all(not(abs(i-k)+abs(j-l)==1 or abs(i-k)==1 and i-k==l-j)for(i,j),(k,l)in combinations(S,2)):K.append(S)
 assert K==[((0,0),(0,2),(2,0),(2,2))]
 return {'bAA':len(V[0,0]),'bBB':len(V[1,1]),'bAB':len(V[0,1]),'packing_density':str(F(11,162)),'cases':res,'small_lattice_controls':126}

if __name__=='__main__':
 from pathlib import Path
 from hashlib import sha256
 base=Path(__file__).resolve().parent;M=json.loads((base/'manifest.json').read_text())
 for e in M['files']:
  raw=(base/e['file']).read_bytes();assert len(raw)==e['bytes'] and sha256(raw).hexdigest()==e['sha256'],e['file']
 r=check(json.loads((base/'motifs.json').read_text()));assert r==M['results'];print('EXACT MATCH',json.dumps(r,separators=(',',':')))
