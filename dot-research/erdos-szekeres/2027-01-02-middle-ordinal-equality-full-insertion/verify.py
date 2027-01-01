#!/usr/bin/env python3
"""Exact replay of single-discordant insertion saturation via four projective slice chains."""
from fractions import Fraction as F
from itertools import combinations
from random import Random
from collections import Counter
import json
rng=Random(230127)
def ori(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def gp(P):return len(set(x for x,y in P))==len(P)and all(ori(*q)for q in combinations(P,3))
def slope(a,b):return(b[1]-a[1])/(b[0]-a[0])
def rank(P):
 E=sorted((slope(P[i],P[j]),i,j)for i,j in combinations(range(len(P)),2));n=len(P)
 def run(E):
  R=[[-1]*n for _ in P]
  for i in range(n):R[i][i]=0
  for w,i,j in E:
   for h in range(i+1):
    if R[h][i]>=0:R[h][j]=max(R[h][j],R[h][i]+1)
  return R
 U=run(E);C=run(reversed(E));return [[a+b for a,b in zip(x,y)]for x,y in zip(U,C)]
def phys(rs):return sorted([(F(r,r+s),F(1,r+s))for r,s in rs])
def fullrank(P):
 H=rank([(F(0),F(0))]+P+[(F(1),F(0))])
 n=len(P);alpha=[H[0][i+1]-2 for i in range(n)];beta=[H[i+1][-1]-2 for i in range(n)]
 return H,alpha,beta
def scans(P):
 A=[(y/x,(1-x)/x)for x,y in P];B=[(y/(1-x),x/(1-x))for x,y in P];n=len(P)
 def comp(i,j):return(A[i][0]-A[j][0])*(B[i][0]-B[j][0])>0
 def scan(phase):
  X=[0]*n;Y=[0]*n;W=['']*n;S=B if phase==1 else A
  E=[]
  for i,j in combinations(range(n),2):
   if S[i][0]>S[j][0]:i,j=j,i
   m=slope(S[i],S[j])
   if m>0:E.append((m,i,j))
  for m,i,j in sorted(E,reverse=True):
   if phase==1:
    d=max(0,Y[j]+1-Y[i]);Y[i]+=d;W[i]+='0'*d
    if comp(i,j):
     d=max(0,X[i]+1-X[j]);X[j]+=d;W[j]+='1'*d
   else:
    d=max(0,X[j]+1-X[i]);X[i]+=d;W[i]+='1'*d
    if comp(i,j):
     d=max(0,Y[i]+1-Y[j]);Y[j]+=d;W[j]+='0'*d
  return X,Y,W
 X1,Y1,W1=scan(1);X2,Y2,W2=scan(2)
 return A,B,comp,X1,Y1,W1,X2,Y2,W2
def chain(A,B,cup):
 if cup:
  return [A]+[B[:p]+'0'+B[p+1:]for p in range(1,len(B))if B[p]=='1']+[B]
 return [A]+[A[:p]+'1'+A[p+1:]for p in range(len(A)-1,0,-1)if A[p]=='0']+[B]
def project(V,map_,first=None):
 J=[]
 for h,z in enumerate(V):
  i=first if h==0 and first is not None else map_(z)
  if not J or J[-1]!=i:J.append(i)
 return J
def strict(P,J,cup,sign=None):
 assert all(P[i][0]<P[j][0]for i,j in zip(J,J[1:]))
 S=[slope(P[i],P[j])for i,j in zip(J,J[1:])]
 assert all((x<y if cup else x>y)for x,y in zip(S,S[1:]))
 if sign is not None:assert all(sign*x>0 for x in S)
def G(H,t):
 n=len(t);E=[0]*(n+1)
 for j in range(1,n+1):E[j]=max([H[0][j]-1]+[E[i]-t[i-1]+H[i][j]-1 for i in range(1,j)])
 return max(H[0][-1]-2,max(E[i]-t[i-1]+H[i][-1]-2 for i in range(1,n+1)))
def witness(P,p,eq,stats):
 S0,T0,t,oldH,aa,bb=eq;R=sorted(P+[p]);q=R.index(p);old=[R.index(x)for x in P];S=[old[i]for i in S0];T=[old[i]for i in T0]
 newH,aa2,bb2=fullrank(R)
 if newH[0][-1]>4:return False
 if any(aa2[i]!=x or bb2[i]!=y for i,x,y in zip(old,aa,bb)):return False
 A,B,comp,X1,Y1,W1,X2,Y2,W2=scans(R)
 bad=[i for i in old if not comp(i,q)]
 if not bad:return False
 assert all(X1[i]+X2[i]==aa2[i]and Y1[i]+Y2[i]==bb2[i]for i in range(len(R)))
 assert all(W1[i].startswith('0')for i in S)and all(W2[i].startswith('1')for i in T)
 assert W1[q].startswith('0')and W2[q].startswith('1')
 for C in [S,T]:
  for i,j in combinations(C,2):
   assert not((W1[i].startswith(W1[j])or W1[j].startswith(W1[i]))and(W2[i].startswith(W2[j])or W2[j].startswith(W2[i])))
  assert sum(F(2,1<<(len(W1[i])+len(W2[i])))for i in C)==1
 K1=max(map(len,W1));K2=max(map(len,W2))
 def lab(C,w1,w2):
  N=[i for i in C if w1.startswith(W1[i])and w2.startswith(W2[i])]
  assert len(N)==1
  return N[0]
 M1=K1-len(W1[q]);M2=K2-len(W2[q])
 def tails(d):return ['']if d==0 else [format(k,'0%db'%d)for k in (range(1<<d)if M1+M2<=4 else [0,(1<<d)-1])]
 for x,y in ((x,y)for x in tails(M1)for y in tails(M2)):
  f=W1[q]+x;g=W2[q]+y;v1=f[1:];v2=g[1:]
  s=lab(S,'0'+v1,'0'+v2);ls=lab(S,f,g);tt=lab(T,'1'+v1,'1'+v2);lt=lab(T,f,g)
  assert not comp(ls,lt)and not comp(ls,q)and not comp(lt,q) and ls<lt
  triple=sorted([ls,lt,q]);strict(R,triple,True)
  if q<ls:
   V=chain('0'+v2,g,False);SL=project(V[:-1],lambda z:lab(S,f,z))+[q]
   assert all(comp(i,q)for i in SL[:-1]);stats['role_first']+=1
  else:SL=project(chain('0'+v2,g,False),lambda z:lab(S,f,z))
  if q>lt:
   V=chain(f,'1'+v1,True);TL=[q]+project(V[1:],lambda z:lab(T,z,g))
   assert all(comp(i,q)for i in TL[1:]);stats['role_last']+=1
  else:TL=project(chain(f,'1'+v1,True),lambda z:lab(T,z,g))
  if ls<q<lt:stats['role_middle']+=1
  assert SL[0]==s and SL[-1]==triple[0] and len(SL)-1==Y2[s]
  assert TL[0]==triple[-1] and TL[-1]==tt and len(TL)-1==X1[tt]
  strict(R,SL,True,-1);strict(R,TL,True,1)
  U=SL+triple[1:]+TL[1:];strict(R,U,True);assert len(U)-1==Y2[s]+X1[tt]+2
  # S restricted B+ tail (full first word with mandatory first V omitted).
  a=next((h for h in range(1,len(W1[s]))if W1[s][h]=='0'),None)
  if a is None:SC=[s];js=s;vf='0'+v1
  else:
   f0='0'+v1;vf=f0[:a]+'1'+f0[a+1:]
   V=[f0[:a]+z for z in chain(f0[a:],vf[a:],False)]
   SC=project(V,lambda z:lab(S,z,'0'+v2));js=SC[-1]
  assert SC[0]==s and len(SC)-1==Y1[s]-1
  # T restricted A+ tail (mandatory first H omitted).
  b=next((h for h in range(1,len(W2[tt]))if W2[tt][h]=='1'),None)
  if b is None:TC=[tt];kt=tt;vg='1'+v2
  else:
   g0='1'+v2;vg=g0[:b]+'0'+g0[b+1:]
   V=[g0[:b]+z for z in chain(vg[b:],g0[b:],True)]
   TC=project(V,lambda z:lab(T,'1'+v1,z));kt=TC[0]
  assert TC[-1]==tt and len(TC)-1==X2[tt]-1
  strict(R,SC,False,1);strict(R,TC,False,-1)
  assert js<kt
  if comp(js,kt):
   if A[js][0]<A[kt][0]:
    assert slope(A[js],A[kt])<0
    if len(SC)>1:assert slope(B[SC[-2]],B[js])<slope(B[js],B[kt])
    stats['connector_L']+=1
   else:
    assert slope(A[kt],A[js])>0
    if len(TC)>1:assert slope(A[TC[1]],A[kt])<slope(A[kt],A[js])
    stats['connector_R']+=1
  else:stats['connector_M']+=1
  C=SC+TC;strict(R,C,False);assert C[0]==s and C[-1]==tt and len(C)-1==Y1[s]+X2[tt]-1
  assert set(U)&set(C)=={s,tt}
  n=len(set(U)|set(C));assert n==bb2[s]+aa2[tt]+1 and newH[s+1][tt+1]>=n
  assert 2+newH[s+1][tt+1]-bb2[s]-aa2[tt]>=3
  lift_witness(R,s,tt,U,C,triple,q);stats['virtual_convex_witnesses']+=1;stats['empty_tail_legs']+=int(len(SC)==1)+int(len(TC)==1);stats['convex_vertices']+=n
 stats['hard_insertions']+=1;stats['variable_price']+=int(len(set(t))>1)
 return True
def glue(A,B):
 if not A:return B
 dx=A[-1][0]+1-B[0][0];B=[(x+dx,y)for x,y in B]
 S=[slope(a,b)for V in (A,B)for a,b in combinations(V,2)];m=min(S,default=F(0));d=1
 while max(slope(a,(x,y-d))for a in A for x,y in B)>=m:d*=2
 return A+[(x,y-d)for x,y in B]
def tree(m):
 if m==1:return [(F(0),F(0))]
 k=rng.randrange(1,m);return glue(tree(k),tree(m-k))
def group(m,R,S):
 Q=tree(m);M=max([0]+[abs(slope(a,b))for a,b in combinations(Q,2)])+1
 Q=[(x,y+M*x)for x,y in Q];rx=max(x for x,y in Q)+1;lo=min(y for x,y in Q);ry=max(y-lo for x,y in Q)+1
 # r span <1/10; s span very small, slopes at most 1/100 below both ray ratios.
 return [(F(R)+x/(10*rx),F(S)+(y-lo)/(10000*ry*rx))for x,y in Q]

# Independent full physical ordinal-stock controls, including every proof branch.
def rs(x):return (x[0]/x[1],(1-x[0])/x[1])
def m(a,b):
 ra,sa=rs(a);rb,sb=rs(b)
 return ra<rb and sa>sb
def kind(a,b):
 ra,sa=rs(a);rb,sb=rs(b)
 if ra<rb and sa<sb:return 'R'
 if ra>rb and sa>sb:return 'L'
 assert ra<rb and sa>sb
 return 'M'
def leg(P,u,mode):
 # modes: d outgoing R cup; c outgoing L cap; e incoming L cup; f incoming R cap.
 P=sorted(P);inc=mode in 'ef';cup=mode in 'de';typ={'d':'R','c':'L','e':'L','f':'R'}[mode]
 E=sorted((slope(a,b),a,b)for a,b in combinations(P,2)if kind(a,b)==typ)
 if cup==inc:E.reverse()
 D={u:[u]}
 for z,a,b in E:
  i,j=(b,a) if inc else (a,b)
  if i in D:
   L=([j]+D[i])if inc else(D[i]+[j])
   if len(L)>len(D.get(j,[])):D[j]=L
 V=max(D.values(),key=lambda v:(len(v),v))
 assert (V[-1]==u if inc else V[0]==u)
 chaincheck(V,cup)
 return V
def chaincheck(V,cup):
 assert all(a[0]<b[0]for a,b in zip(V,V[1:]))
 Z=[slope(a,b)for a,b in zip(V,V[1:])]
 assert all((a<b if cup else a>b)for a,b in zip(Z,Z[1:]))
def local(groups):
 return {u:{typ:leg(Q,u,typ)for typ in 'dcef'}for Q in groups for u in Q}
def join(U,V):assert U[-1]==V[0];return U+V[1:]
def cross(g,L,i,j,u,v,mid=None):
 # Return old cup/cap, with independently chosen internal M representatives.
 Z=[Q[0]for Q in g[i+1:j]]if mid is None else mid
 U=L[u]['d']+Z+L[v]['e'];C=L[u]['c']+L[v]['f']
 chaincheck(U,True);chaincheck(C,False)
 return U,C
def proof_check(g,c,p,H,oldH,L,stats):
 P=sorted(sum(g,[]));R=sorted(P+[p]);idx={x:i+1 for i,x in enumerate(R)};oldidx={x:i+1 for i,x in enumerate(P)}
 # q p augmented matrices from exact global slope DP.
 if H[0][-1]>4:stats['baseline_growth']+=1;return
 if any(H[0][idx[u]]>oldH[0][oldidx[u]]for Q in g[:c+2]for u in Q)or any(H[idx[u]][-1]>oldH[oldidx[u]][-1]for Q in g[c:]for u in Q):
  stats['tight_anchor_growth']+=1;return
 # Every remaining proof branch must yield explicit old-endpoint cup/cap beyond the tight full old H.
 k=len(g)
 def report(i,j,u,v,U,C,label):
  assert i<=c<j and u in g[i]and v in g[j] and U[0]==C[0]==u and U[-1]==C[-1]==v
  chaincheck(U,True);chaincheck(C,False)
  assert set(U)&set(C)=={u,v}
  n=len(U)+len(C)-2
  assert n>=oldH[oldidx[u]][oldidx[v]]+1
  assert n<=H[idx[u]][idx[v]]
  stats[label]+=1;stats['explicit_convex_vertices']+=n
 def gains(i,mode):
  return [(u,W)for u in g[i]if len(W:=leg(g[i]+[p],u,mode))>len(L[u][mode])]
 pred=[[u for u in Q if m(u,p)]for Q in g];succ=[[u for u in Q if m(p,u)]for Q in g]
 W=[i for i in range(k)if not pred[i]and not succ[i]]
 assert not W or W==list(range(min(W),max(W)+1))
 def try_out(i,mode,u,A,label):
  # Independent physical lift, searching only the permissible old endpoint and one M per level.
  for j in range(c+1,k):
   for v in g[j]:
    U0,C0=cross(g,L,i,j,u,v)
    if mode=='c':
     if not m(A[-1],L[v]['f'][0]):continue
     report(i,j,u,v,U0,A+L[v]['f'],label);return True
    Z=[];q=A[-1]
    for ll in range(i+1,j):
     B=[x for x in g[ll]if m(q,x)]
     if not B:break
     q=B[0];Z.append(q)
    if len(Z)!=j-i-1 or not m(q,L[v]['e'][0]):continue
    report(i,j,u,v,A+Z+L[v]['e'],C0,label);return True
  return False
 if W:
  if c in W and c+1 in W:
   assert all(rs(p)[0]<rs(u)[0]and rs(p)[1]<rs(u)[1]for Q in g[c:c+2]for u in Q) # inner would already violate tight anchor
   i=c if any(pred) else 0;j=c+1 if any(succ) else k-1
   A=gains(i,'c');B=gains(j,'f')
   assert A and B
   u,U=A[0];v,V=B[0];assert U[-1]==V[0]==p
   C=join(U,V);U0,_=cross(g,L,i,j,u,v);report(i,j,u,v,U0,C,'compatible_central_outer');return
  if min(W)>c:
   # Mirror right case to left and run same full proof; exact rank and local controls recomputed.
   stats['mirror_right_window']+=1
   gg=[sorted([(1-x,y)for x,y in Q])for Q in g[::-1]];pp=(1-p[0],p[1])
   hh=fullrank(sorted(sum(gg,[])+[pp]))[0];oh=fullrank(sorted(sum(gg,[])))[0]
   proof_check(gg,k-2-c,pp,hh,oh,local(gg),stats);return
  i=max(W);assert i<=c and succ[i+1]
  inner=all(rs(p)[0]>rs(u)[0]and rs(p)[1]>rs(u)[1]for u in g[i])
  mode='dc'
  if i and not any(pred) and not inner:
   assert all(rs(p)[0]<rs(u)[0]and rs(p)[1]<rs(u)[1]for u in g[i])
   i=0;mode='c';special=True
  else:special=False
  for z in mode:
   for u,A in gains(i,z):
    label='compatible_left_'+z+('_terminal_p'if A[-1]==p else '_terminal_old')
    if special:label+='_outer_first'
    if try_out(i,z,u,A,label):return
  raise AssertionError(('no outgoing lift',g,p,c))
 K=[i for i in range(k)if pred[i]]
 assert K==list(range(len(K)))and all(not(pred[i]and succ[i])for i in range(k))
 if K and len(K)<k:
  i=K[-1]
  if i>=1 and i+2<=k-1:
   l=min(c,i-1);j=max(c+1,i+2);u=g[l][0];v=g[j][0]
   Z=[(pred[a][0]if a==i else succ[a][0]if a==i+1 else g[a][0])for a in range(l+1,j)]
   Z.insert(i-l,p)
   U,C=cross(g,L,l,j,u,v,Z)
   report(l,j,u,v,U,C,'no_compatible_internal_cut');return
 # Mirror if p after all or cut immediately before final level.
 if len(K)==k or(len(K)==k-1 and len(K)>1):
  stats['mirror_boundary']+=1
  gg=[sorted([(1-x,y)for x,y in Q])for Q in g[::-1]];pp=(1-p[0],p[1])
  hh=fullrank(sorted(sum(gg,[])+[pp]))[0];oh=fullrank(sorted(sum(gg,[])))[0]
  proof_check(gg,k-2-c,pp,hh,oh,local(gg),stats);return
 assert k>=3 and(len(K)==1 or not K)
 j=max(c+1,2)if K else c+1
 assert all(succ[j]) and len(succ[j])==len(g[j])
 for z in 'dc':
  for u,A in gains(0,z):
   # section 6 fixes a right endpoint in X_j
   for v in g[j]:
    U0,C0=cross(g,L,0,j,u,v)
    if z=='c':
     if m(A[-1],L[v]['f'][0]):
      report(0,j,u,v,U0,A+L[v]['f'],'boundary_local_'+z);return
    else:
     Z=[(succ[a][0]if a==1 and A[-1]==p else g[a][0])for a in range(1,j)]
     if all(m(a,b)for a,b in zip([A[-1]]+Z,Z+[L[v]['e'][0]])):
      report(0,j,u,v,A+Z+L[v]['e'],C0,'boundary_local_'+z);return
   raise AssertionError('boundary local gain must lift')
 # Exact previous two-complete-sheet witness; callback physically inserts omitted intermediate levels.
 S,T=g[0],g[j];Q=S+T;oh,aa,bb=fullrank(Q)
 t=[sum(len(V)-1 for V in L[u].values())for u in Q];RR=sorted(Q+[p]);N,an,bn=fullrank(RR)
 assert N[0][-1]<=4
 assert all(aa[h]==an[RR.index(u)]and bb[h]==bn[RR.index(u)]for h,u in enumerate(Q))
 global lift_witness
 def lift_witness(RR,s,tt,U,C,triple,qp):
  a,b=RR[s],RR[tt];U=[RR[x]for x in U];C=[RR[x]for x in C];trip=[RR[x]for x in triple]
  if K:
   assert trip[1]==p
   at=U.index(p)+1
   Z=[succ[h][0]if h==1 else g[h][0]for h in range(1,j)]
  else:
   assert trip[0]==p
   at=U.index(trip[1])+1
   Z=[g[h][0]for h in range(1,j)]
  U=U[:at]+Z+U[at:]
  report(0,j,a,b,U,C,'boundary_two_sheet_lift')
 e=(list(range(len(S))),list(range(len(S),len(Q))),t,oh,aa,bb)
 assert witness(Q,p,e,stats)

stats=Counter()
def bank(g,tries):
 P=sorted(sum(g,[]));k=len(g);n=len(P)
 if not gp([(F(0),F(0))]+P+[(F(1),F(0))]):return
 if P!=sum(g,[]):return
 if any(not m(a,b)for i in range(k)for j in range(i+1,k)for a in g[i]for b in g[j]):return
 H,aa,bb=fullrank(P)
 if H[0][-1]!=4:return
 L=local(g);h={u:sum(len(V)-1 for V in L[u].values())for u in P}
 if any(sum(F(1,1<<h[u])for u in Q)!=1 for Q in g):return
 centers=[]
 for c in range(k-1):
  t=[h[u]+(int(i>0)+c-i if i<=c else i-c+int(i<k-1)-1) for i,Q in enumerate(g)for u in Q]
  if min(t)<1:continue
  assert sum(F(1,1<<a)for a in t)==2 and G(H,t)==2
  for i in range(c+1):
   for j in range(c+1,k):
    for u in g[i]:
     for v in g[j]:
      want=sum(len(L[u][z])-1 for z in 'dc')+sum(len(L[v][z])-1 for z in 'ef')+j-i+1
      assert H[P.index(u)+1][P.index(v)+1]==want
  centers.append((c,t));stats['equality_centers']+=1
 if not centers:return
 stats['stocks']+=1;stats['levels_'+str(k)]+=1;stats['max_n']=max(stats['max_n'],n)
 R=sorted(rs(u)[0]for u in P);S=sorted(rs(u)[1]for u in P)
 R=[R[0]/2]+[(a+b)/2 for a,b in zip(R,R[1:])]+[2*R[-1]]
 S=[S[0]/2]+[(a+b)/2 for a,b in zip(S,S[1:])]+[2*S[-1]]
 # Include thresholds inside tiny group bands, outside, and random handpicked cells.
 cells=[(a,b)for a in R for b in S]
 rng.shuffle(cells);cells=cells[:tries]
 for a,b in cells:
  p=(a/(a+b),1/(a+b));PP=sorted(P+[p])
  if not gp([(F(0),F(0))]+PP+[(F(1),F(0))]):continue
  HH,A,B=fullrank(PP);ind=[0]+[PP.index(u)+1 for u in P]+[len(PP)+1]
  H0=[[HH[i][j]for j in ind]for i in ind]
  stats['insertions']+=1
  for c,t in centers:
   assert G(H0,t)==3
   proof_check(g,c,p,HH,H,L,stats)
   stats['center_insertions']+=1

# Actual general-position groups synthesized by low-join Kraft trees in tiny r,s neighborhoods.
for k in range(3,8):
 for z in range(12):
  g=[]
  for i in range(k):
   x=F(i+1,k+1);y=1+(x-F(1,2))**2
   r=x/y;s=(1-x)/y
   size=rng.choice([1,2,3,4])
   if z%4==0 and i in (0,k-1):size=2
   Q=group(size,0,0)
   if (i+z)%2:Q=[(b,a)for a,b in Q]
   scale=F(1,100000*(1+rng.randrange(100)))
   g.append(phys((r+scale*a,s+scale*b)for a,b in Q))
  bank(g,100)
# Independent unclustered random actual ordinal level stocks, when exact local Kraft and H_ab=4 hold.
for k in range(3,6):
 for z in range(150):
  g=[];R=sorted(rng.sample(range(1,100),sum(sizes:= [rng.choice([1,2,3])for _ in range(k)])))
  S=sorted(rng.sample(range(1,100),len(R)),reverse=True)
  a=0
  for b in sizes:
   g.append(phys(zip(R[a:a+b],sorted(S[a:a+b]))));a+=b
  bank(g,50)
print(json.dumps(dict(sorted(stats.items())),sort_keys=True,separators=(',',':')))
