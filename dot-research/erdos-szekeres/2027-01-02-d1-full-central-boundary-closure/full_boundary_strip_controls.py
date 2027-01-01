#!/usr/bin/env python3
import itertools,math,json
def F(a,b):
 if not a or not b:return [(0,0)]
 L=F(a-1,b);R=F(a,b-1);dx=L[-1][0]+1
 dy=L[-1][1]+(dx+R[-1][0]+1)*(max(L[-1][1],R[-1][1])+1)+1
 return L+[(x+dx,y+dy) for x,y in R]
def geom(a,b,h,branch):
 # All source and middle blocks have common positive internal slopes
 # and centers descending along strict parabola.
 S=[(2*x,2*y) for x,y in F(a,b-1)]
 M=F(a-1,b-1);V=F(a-1,b)
 # Compute source label order full small outgoing ideal (row widths a-1).
 def o(P,i,j,k):p,q,r=P[i],P[j],P[k];return (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])
 def ranktypes(P):
  n=len(P);U={};C={};O=[set() for _ in P]
  for i in range(n-2,-1,-1):
   for j in range(i+1,n):
    U[i,j]=max([1]+[U[j,k]+1 for k in range(j+1,n) if o(P,i,j,k)>0]);C[i,j]=max([1]+[C[j,k]+1 for k in range(j+1,n) if o(P,i,j,k)<0]);O[i].update(itertools.product(range(1,U[i,j]+1),range(1,C[i,j]+1)))
  return O
 R=set(itertools.product(range(1,a),range(1,b)));E=ranktypes(S).index(R);assert E>0
 bound=max(max(x,y) for Q in [S,M,V] for x,y in Q)+1
 gap=100*(h+1)**2*bound**2
 layers=[S]+[[(gap*k+x,-gap*k*k+y) for x,y in M] for k in range(1,h-1)]
 xmax=max(x for Q in layers for x,y in Q);ymin=min(y for Q in layers for x,y in Q)
 vx=S[E][0]-1 if branch else xmax+gap
 assert not branch or S[0][0]<vx<S[E][0]
 lam=2*(xmax+gap+1)
 # Very far below all source/middle blocks, in particular every long
 # S/M->V slope remains below the preceding negative slopes.
 vy=ymin-100*(h+1)**2*(vx+lam*V[-1][0]+gap+1)*(bound+1)-V[-1][1]
 VV=[(vx+lam*x,vy+y) for x,y in V]
 tagged=[(x,y,k) for k,Q in enumerate(layers+[VV]) for x,y in Q]
 tagged.sort();return [(x,y) for x,y,k in tagged],[k for x,y,k in tagged]
def verify(P,L,a,b,h):
 n=len(P);assert len(set(x for x,y in P))==len(set(y for x,y in P))==n
 def o(i,j,k):p,q,r=P[i],P[j],P[k];return (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])
 for i,j,k in itertools.combinations(range(n),3):
  z=o(i,j,k);assert z
  if P[i][1]>P[j][1]>P[k][1]:assert z<0
 def cup(Q,s):
  D={}
  for j in range(1,n):
   for i in range(j):D[i,j]=max([1]+[D[k,i]+1 for k in range(i) if s*o(Q[k],Q[i],Q[j])>0])
  return max(D.values())
 assert cup(list(range(n)),1)==a and cup(sorted(range(n),key=lambda i:P[i][1]),-1)==b
 U={};C={};O=[set() for _ in P]
 for i in range(n-2,-1,-1):
  for j in range(i+1,n):
   if P[i][1]>P[j][1]:continue
   U[i,j]=max([1]+[U[j,k]+1 for k in range(j+1,n) if (j,k) in U and o(i,j,k)>0]);C[i,j]=max([1]+[C[j,k]+1 for k in range(j+1,n) if (j,k) in C and o(i,j,k)<0]);O[i].update(itertools.product(range(1,U[i,j]+1),range(1,C[i,j]+1)))
 for i in range(n):
  pred=any(P[j][1]>P[i][1] for j in range(i));succ=any(P[j][1]<P[i][1] for j in range(i+1,n))
  assert (pred,succ)==(L[i]!=0,L[i]!=h-1)
 Q=[{frozenset(O[i]):i for i in range(n) if L[i]==z} for z in range(h)]
 assert len(Q[0])==math.comb(a+b-1,a) and len(Q[-1])==math.comb(a+b-1,a-1)
 assert all(len(Q[z])==math.comb(a+b-2,a-1) for z in range(1,h-1))
 R=set(itertools.product(range(1,a),range(1,b)));RS=set(itertools.product(range(1,a+1),range(1,b)));RV=set(itertools.product(range(1,a),range(1,b+1)))
 D0=[]
 for widths in itertools.combinations_with_replacement(range(a-2,a),b-1):
  D=frozenset((u,c) for c,d in enumerate(widths[::-1],1) for u in range(1,d+1));D0.append(D)
 out=[]
 for D in D0:
  # source E formed by one extra cell per row, delete in reverse row order
  E=set(D)
  for c in range(1,b):E.add((1+sum(v==c for u,v in D),c))
  SS=[Q[0][frozenset(E)]]
  for c in range(b-1,0,-1):
   z=max(u for u,v in E if v==c);E.remove((z,c));SS.append(Q[0][frozenset(E)])
  assert frozenset(E)==D
  F1=set(RV);VV=[Q[-1][frozenset(F1)]]
  for u in range(a-1,0,-1):
   F1={z for z in F1 if z[0]!=u or z in D};VV.append(Q[-1][frozenset(F1)])
  assert frozenset(F1)==D
  track=[Q[k][D] for k in range(h)];assert track[0]==SS[-1] and track[-1]==VV[-1]
  assert all(P[i][0]<P[j][0] and P[i][1]>P[j][1] for i,j in zip(track,track[1:]))
  if SS[0]<VV[0]:
   assert P[SS[0]][1]>P[VV[0]][1];upper=SS+track[1:];lower=[SS[0]]+VV
   prep=False
  else:
   assert P[VV[0]][1]<P[SS[0]][1];assert U[VV[0],SS[0]]<=a-1<=U[SS[0],SS[1]]
   upper=[VV[0]]+SS+track[1:];lower=VV;prep=True
  assert all(o(*z)<0 for z in zip(upper,upper[1:],upper[2:]))
  assert all(o(*z)>0 for z in zip(lower,lower[1:],lower[2:]))
  assert set(upper)&set(lower)=={upper[0],upper[-1]}
  assert upper[0]==lower[0] and upper[-1]==lower[-1]
  assert len(upper)+len(lower)-2==h+a+b-2
  out.append(dict(D=sorted(D),prep=prep,sourceEdges=[(U[i,j],C[i,j]) for i,j in zip(SS,SS[1:])],sinkEdges=[(U[i,j],C[i,j]) for i,j in zip(VV,VV[1:])],prependRank=[U[VV[0],SS[0]],C[VV[0],SS[0]]] if prep else None,upper=upper,lower=lower))
 return out
R=[]
for a,b in [(2,2),(3,2),(2,3),(3,3),(4,3),(3,4)]:
 for h in [2,3,4]:
  for branch in [0,1]:
   P,L=geom(a,b,h,branch)
   X=verify(P,L,a,b,h)
   R.append(dict(a=a,b=b,h=h,branch=branch,points=len(P),witnesses=X))
   if branch:assert any(q['prep'] for q in X)
# horizontal D5 is the transpose of vertical D3: emit exact coordinates
# of the central h=3 vertical branch controls for independent raw replay.
P,L=geom(3,3,3,1);X=verify(P,L,3,3,3)
def mirror(P,L,X,h):
 raw=sorted((y,x,h-1-L[i],i) for i,(x,y) in enumerate(P));Q=[(x,y) for x,y,z,i in raw];label=[z for x,y,z,i in raw];inv={i:j for j,(x,y,z,i) in enumerate(raw)}
 def o(i,j,k):
  p,q,r=Q[i],Q[j],Q[k];return (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])
 for i,j,k in itertools.combinations(range(len(Q)),3):
  assert o(i,j,k)
  if Q[i][1]>Q[j][1]>Q[k][1]:assert o(i,j,k)<0
 def hull(A):
  A=sorted(A);U=[];L=[]
  for i in A:
   while len(U)>1 and o(U[-2],U[-1],i)<=0:U.pop()
   U.append(i)
  for i in A[::-1]:
   while len(L)>1 and o(L[-2],L[-1],i)<=0:L.pop()
   L.append(i)
  return U[:-1]+L[:-1]
 W=[]
 for q in X:
  A={inv[i] for i in q['upper']+q['lower']};H=hull(A);assert len(A)==len(H)
  W.append(dict(D=sorted((c,u) for u,c in q['D']),prep=q['prep'],cupEdges=[(c,u) for u,c in q['sourceEdges']],capEdges=[(c,u) for u,c in q['sinkEdges']],prependRank=[q['prependRank'][1],q['prependRank'][0]] if q['prep'] else None,hull=H))
 return dict(P=[[str(x),str(y)] for x,y in Q],L=label,witnesses=W)
out=dict(stocks=len(R),points=sum(r['points'] for r in R),witnesses=sum(len(r['witnesses']) for r in R),prepend=sum(q['prep'] for r in R for q in r['witnesses']),central=dict(P=[[str(x),str(y)] for x,y in P],L=L,witnesses=X),centralTranspose=mirror(P,L,X,3))
print(json.dumps(out,separators=(',',':')))
