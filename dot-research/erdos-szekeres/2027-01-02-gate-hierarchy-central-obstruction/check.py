from pathlib import Path
from fractions import Fraction as F
from itertools import combinations
from geometry import physical,types,verify,orient
import json,hashlib
P=Path(__file__).resolve().parent
M=json.loads((P/'manifest.json').read_text());
for k,v in M['files'].items():
 b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256'],k
for filename,balanced,bp in [('actual-stock.json',False,0),('actual-balanced-stock.json',True,5)]:
 D=json.loads((P/filename).read_text());h=next(h for m,b,h in types()if [m,b]==D['outer_type']);X,_=physical(D['full_tree'],h);Y=[tuple(int(z,16)for z in a)for a in D['full_stock_coordinate_hex']];assert X==Y and verify(X,balanced)['convexity']==6
 Q=X[:6]+[X[6+i]for i in D['selected_inner_indices']];assert Q==[tuple(int(z,16)for z in a)for a in D['selected_coordinates_hex']];V=verify(Q,balanced);assert V==D['physical'] and V['convexity']==6
 E=[]
 for i,j in combinations(range(6),2):
  a,b=Q[i+6],Q[j+6];u,v=(i,j)if a[0]<b[0]else(j,i);a,b=Q[u+6],Q[v+6];G=[k for k in range(6)if orient(a,b,Q[k])<0];assert 0 not in G and 3 in G and G==list(range(G[0],G[-1]+1));E.append((F(b[1]-a[1],b[0]-a[0]),u,v,G[0]-1,G[-1]))
 E.sort();A=[list(e[1:])for e in E];assert [z[:4]for z in D['event_rows']]==A
 first=next(i for i,e in enumerate(A)if bp in e[:2]);last=max(i for i,e in enumerate(A)if bp in e[:2]);u,v,w=D['X_chain'];assert u<v<w
 if not balanced:
  assert first==u and A[u][:2]==[0,3]and A[v][:2]==[3,4]and A[w][:2]==[4,5]and A[w][3]-1==3
  # First X would need X0>=1, but three strict transfers would require X5>=4.
 else:
  assert w==last and A[u][:2]==[1,2]and A[v][:2]==[2,4]and A[w][:2]==[4,5]and A[u][2]==1
  # The three X transfers give X5>=4 at its last event, precluding last X.
 u,v,w=D['Y_chain'];assert u<v<w
 if not balanced:
  assert w==last and A[u][:2]==[2,3]and A[v][:2]==[1,2]and A[w][:2]==[0,1]and A[u][3]==4
  # Source-reverse chain Y0>=4+3=7 at its last event, last Y needs <=6.
 else:
  assert u==first and A[u][:2]==[3,5]and A[v][:2]==[1,3]and A[w][:2]==[0,1]and A[w][2]==1
  # First Y at point5 would give Y5>=4; reverse chain Y0>=7, but Y0<7.
 rec=[[]for _ in range(6)]
 for u,v,a,b,Xu,Xv,Yu,Yv in D['event_rows']:
  assert a<=Xu<Xv<b<=Yv<Yu<6+a;rec[u].append((Xu,Yu));rec[v].append((Xv,Yv))
 labels=[];bad=[]
 for i,A in enumerate(D['paths']):
  R=list(map(tuple,A));assert R[0]==(0,3)and R[-1]==(4,7)and all(1<=y-x<=5 for x,y in R);W=[(b[0]-a[0],b[1]-a[1])for a,b in zip(R,R[1:])];assert set(W)<={(1,0),(0,1)};K=[R.index(a)for a in rec[i]];assert K==sorted(K);labels.append(tuple(W));
  if W[0]!=W[-1]:bad.append(i)
 assert len(set(labels))==6 and bad==[bp]and D['minimum_bad']==1
 print('MATCH',filename,'central deletion optimum1',V,'transfer chains',D['X_chain'],D['Y_chain'])
