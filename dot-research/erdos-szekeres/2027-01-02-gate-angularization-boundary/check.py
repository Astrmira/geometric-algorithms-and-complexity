from pathlib import Path
from itertools import combinations
from functools import cmp_to_key
from geometry import orient,cross,verify
import json,hashlib
P=Path(__file__).resolve().parent
M=json.loads((P/'manifest.json').read_text());
for k,v in M['files'].items():
 b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256'],k
D=json.loads((P/'stock.json').read_text());H=list(map(tuple,D['H']));Q=list(map(tuple,D['Q']));V=verify(H+Q);assert V['convexity']==6 and len(Q)==16
E=[];masks={}
for i,j in combinations(range(len(Q)),2):
 if orient(Q[i],Q[j],H[0])<0:i,j=j,i
 A=[x for x in range(6)if orient(Q[i],Q[j],H[x])<0];assert A==list(range(A[0],A[-1]+1))and 0 not in A and 3 in A;a,b=A[0]-1,A[-1];assert 2<=b-a<=4;u=(Q[j][0]-Q[i][0],Q[j][1]-Q[i][1]);E.append((u,i,j,a,b));masks[(i,j)]=(a,b)
assert masks[15,13]==(1,3)and masks[3,12]==(0,4)
# Their masks are incomparable regardless of the directions chosen later.
a,b=masks[15,13],masks[3,12];assert a[0]>b[0]and a[1]<b[1]
E.sort(key=cmp_to_key(lambda e,f:-(cross(e[0],f[0])>0)+(cross(e[0],f[0])<0)))
I=[(i,a[1:],b[1:])for i,(a,b)in enumerate(zip(E,E[1:]))if a[-2]>b[-2]or a[-1]>b[-1]];assert len(I)==1 and I[0][1:]==((15,13,1,3),(3,12,0,4))
# Also check no full original-order-type root binary uniform-module partition.
P0=H+Q;A=sorted(range(len(Q)),key=lambda i:cross(Q[i],(H[0][0]-H[3][0],H[0][1]-H[3][1])));W=[]
for k in range(1,len(Q)):
 r=None
 for S in [set(i+6 for i in A[:k]),set(i+6 for i in A[k:])]:
  O=set(range(len(P0)))-S
  for a,b in combinations(sorted(O),2):
   for x,y in combinations(sorted(S),2):
    if orient(P0[a],P0[b],P0[x])!=orient(P0[a],P0[b],P0[y]):r=(a,b,x,y);break
   if r:break
  if r:break
 assert r is not None;W.append([k,*r])
J={'physical':V,'unique_angle_inversion':[[i,list(a),list(b)]for i,a,b in I],'incomparable_pair_masks':[[15,13,1,3],[3,12,0,4]],'projection_order':A,'root_split_obstructions':W}
assert J==json.loads((P/'results.json').read_text());print('MATCH actual no7 has incomparable gates and no full-order-type binary root',J['physical'],J['unique_angle_inversion'],flush=True)
