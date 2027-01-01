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
def mirror(P,p):return sorted([(1-x,y)for x,y in P]),(1-p[0],p[1])
def witness(P,p,stats):
 oldH,aa,bb=fullrank(P);h=[x+y for x,y in zip(aa,bb)]
 R=sorted(P+[p]);q=R.index(p);old=[R.index(x)for x in P]
 newH,aa2,bb2=fullrank(R)
 if any(aa2[i]!=x or bb2[i]!=y for i,x,y in zip(old,aa,bb)):return False
 if newH[0][-1]!=4:return False
 A,B,comp,X1,Y1,W1,X2,Y2,W2=scans(R)
 bad=[i for i in old if not comp(i,q)]
 if not bad:return False
 if all(i>q for i in bad):
  P,p=mirror(P,p);oldH,aa,bb=fullrank(P);h=[x+y for x,y in zip(aa,bb)]
  R=sorted(P+[p]);q=R.index(p);old=[R.index(x)for x in P]
  newH,aa2,bb2=fullrank(R);A,B,comp,X1,Y1,W1,X2,Y2,W2=scans(R);bad=[i for i in old if not comp(i,q)]
  stats['mirror_cases']+=1
 assert bad and all(i<q for i in bad)
 assert all(X1[i]+X2[i]==aa2[i]and Y1[i]+Y2[i]==bb2[i]for i in range(len(R)))
 assert all(W1[i].startswith('0')for i in bad)
 assert W1[q].startswith('0')and W2[q].startswith('1')
 for i,j in combinations(old,2):
  assert not((W1[i].startswith(W1[j])or W1[j].startswith(W1[i]))and(W2[i].startswith(W2[j])or W2[j].startswith(W2[i])))
 assert sum(F(1,1<<(len(W1[i])+len(W2[i])))for i in old)==1
 K1=max(map(len,W1));K2=max(map(len,W2))
 def label(w1,w2):
  S=[i for i in old if w1.startswith(W1[i])and w2.startswith(W2[i])]
  assert len(S)==1
  return S[0]
 # Test all extensions in p's rectangle when small; otherwise four canonical extremes.
 M1=K1-len(W1[q]);M2=K2-len(W2[q])
 def tails(d):return ['']if d==0 else [format(k,'0%db'%d)for k in (range(1<<d)if M1+M2<=4 else [0,(1<<d)-1])]
 for t1,t2 in ((x,y)for x in tails(M1)for y in tails(M2)):
  f=W1[q]+t1;g=W2[q]+t2;v1=f[1:];v2=g[1:]
  i=label('0'+v1,'0'+v2);k=label('1'+v1,'0'+v2);l=label('0'+v1,'1'+v2);j=label('1'+v1,'1'+v2)
  assert l in bad and i<=l<q<j and i<=k<=j and comp(j,q)and comp(k,q)
  assert A[q][0]<A[l][0]
  al=project(chain('0'+v1,'1'+v1,True),lambda z:label(z,'1'+v2))
  ar=project(chain('0'+v2,'1'+v2,True),lambda z:label('1'+v1,z))[::-1]
  bl=project(chain('0'+v2,'1'+v2,False),lambda z:label('0'+v1,z))[::-1]
  br=project(chain('0'+v1,'1'+v1,False),lambda z:label(z,'0'+v2))
  assert (al[0],al[-1],len(al)-1)==(l,j,X1[j])
  assert (ar[0],ar[-1],len(ar)-1)==(j,k,X2[j])
  assert (bl[0],bl[-1],len(bl)-1)==(l,i,Y2[i])
  assert (br[0],br[-1],len(br)-1)==(i,k,Y1[i])
  strict(A,al,True,-1);strict(A,ar,True,1);strict(B,bl,True,-1);strict(B,br,True,1)
  lower=al+ar[1:];upper=bl+br[1:]
  strict(A,lower,True);strict(A,upper,False)
  assert set(lower)&set(upper)=={l,k}and l!=k
  oldpoly=set(lower)|set(upper);assert min(oldpoly)==i and max(oldpoly)==j
  ii=old.index(i);jj=old.index(j);assert oldH[ii+1][jj+1]==bb2[i]+aa2[j]==len(oldpoly)
  for z in chain(f,'1'+v1,True)[1:]:assert comp(label(z,'1'+v2),q)
  nw=project(chain(f,'1'+v1,True),lambda z:label(z,'1'+v2),first=q)
  assert nw[0]==q and nw[-1]==j and len(nw)-1==X1[j]
  strict(A,nw,True,-1)
  low2=nw+ar[1:];up2=[q]+upper
  strict(A,low2,True);strict(A,up2,False)
  assert low2[0]==up2[0]==q and low2[-1]==up2[-1]==k
  assert set(low2)&set(up2)=={q,k}and q!=k
  newpoly=set(low2)|set(up2)
  assert min(newpoly)==i and max(newpoly)==j and len(newpoly)==len(oldpoly)+1
  assert newH[i+1][j+1]==oldH[ii+1][jj+1]+1
  stats['virtual_block_witnesses']+=1;stats['collapsed_legs']+=sum(len(x)==1 for x in (al,ar,bl,br));stats['new_convex_vertices']+=len(newpoly)
 stats['hard_insertions']+=1;stats['discordant_pairs']+=len(bad)
 stats['variable_h']+=int(len(set(h))>1)
 return True
def G(H,t):
 n=len(t);E=[0]*(n+1)
 for j in range(1,n+1):E[j]=max([H[0][j]-1]+[E[i]-t[i-1]+H[i][j]-1 for i in range(1,j)])
 return max(H[0][-1]-2,max(E[i]-t[i-1]+H[i][-1]-2 for i in range(1,n+1)))
def groups(P):
 RS=[(x/y,(1-x)/y)for x,y in P];ME=[(i,j)for i,j in combinations(range(len(P)),2)if RS[i][0]<RS[j][0]and RS[i][1]>RS[j][1]]
 S=set(i for i,j in ME);T=set(j for i,j in ME)
 return sorted(S),sorted(T),ME,not(S&T)and len(S|T)==len(P)
def eqstock(P):
 S,T,ME,ok=groups(P)
 if not ok:return
 n=len(P);t=[0]*n
 for C in [S,T]:
  H,A,B=fullrank([P[i]for i in C])
  for i,a,b in zip(C,A,B):t[i]=a+b
 if min(t)<1 or sum(F(1,1<<a)for a in t)!=2:return
 H,A,B=fullrank(P)
 if G(H,t)!=2:return
 return S,T,t,H,A,B
def witness(P,p,eq,stats):
 S0,T0,t,oldH,aa,bb=eq;R=sorted(P+[p]);q=R.index(p);old=[R.index(x)for x in P];S=[old[i]for i in S0];T=[old[i]for i in T0]
 newH,aa2,bb2=fullrank(R)
 if any(aa2[i]!=x or bb2[i]!=y for i,x,y in zip(old,aa,bb)):return False
 A,B,comp,X1,Y1,W1,X2,Y2,W2=scans(R)
 assert all(comp(i,q)for i in old)
 assert all(X1[i]+X2[i]==aa2[i]and Y1[i]+Y2[i]==bb2[i]for i in range(len(R)))
 assert all(W1[i].startswith('0')for i in S)and all(W2[i].startswith('1')for i in T)
 assert W1[q].startswith('1')and W2[q].startswith('0')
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
  s=lab(S,'0'+v1,'0'+v2);ls=lab(S,'0'+v1,'1'+v2);tt=lab(T,'1'+v1,'1'+v2);lt=lab(T,'0'+v1,'1'+v2)
  assert not comp(ls,lt)and s<=ls<lt<=tt and s<q<tt
  # S phase1 cap chain, endpoint p not sheet.
  sb=project(chain('0'+v1,f,False)[:-1],lambda z:lab(S,z,'0'+v2))+[q]
  # T phase2 cup chain, initial p not sheet.
  ta=([q]+project(chain(g,'1'+v2,True)[1:],lambda z:lab(T,'1'+v1,z)))[::-1]
  sl=project(chain('0'+v2,'1'+v2,False),lambda z:lab(S,'0'+v1,z))[::-1]
  tl=project(chain('0'+v1,'1'+v1,True),lambda z:lab(T,z,'1'+v2))
  assert (sb[0],sb[-1],len(sb)-1)==(s,q,Y1[s]);strict(B,sb,True,1)
  assert (ta[0],ta[-1],len(ta)-1)==(tt,q,X2[tt]);strict(A,ta,True,1)
  assert (sl[0],sl[-1],len(sl)-1)==(ls,s,Y2[s]);strict(B,sl,True,-1)
  assert (tl[0],tl[-1],len(tl)-1)==(lt,tt,X1[tt]);strict(A,tl,True,-1)
  upper=[lt]+sl+sb[1:];lower=tl+ta[1:]
  strict(A,upper,False);strict(A,lower,True)
  assert upper[0]==lower[0]==lt and upper[-1]==lower[-1]==q and set(upper)&set(lower)=={lt,q}
  conv=set(upper)|set(lower);assert min(conv)==s and max(conv)==tt and len(conv)==bb2[s]+aa2[tt]+1
  assert newH[s+1][tt+1]>=len(conv)
  stats['virtual_convex_witnesses']+=1;stats['collapsed_legs']+=sum(len(V)==1 for V in (sb,ta,sl,tl));stats['convex_vertices']+=len(conv)
 stats['hard_insertions']+=1;stats['variable_price']+=int(len(set(t))>1)
 return True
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
  stats['virtual_convex_witnesses']+=1;stats['empty_tail_legs']+=int(len(SC)==1)+int(len(TC)==1);stats['convex_vertices']+=n
 stats['hard_insertions']+=1;stats['variable_price']+=int(len(set(t))>1)
 return True
# Construct complete-product groups of arbitrary variable depths using actual low-join rank trees.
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

stats=Counter();base=[(F(1,5),F(41,50)),(F(2,5),F(66,25)),(F(3,5),F(47,25)),(F(4,5),F(63,25))]
def trials(P,e):
 for k in range(100):
  a,b=F(rng.randrange(1,100),5),F(rng.randrange(1,100),5)
  p=(a/(a+b),1/(a+b))
  if not gp([(F(0),F(0))]+sorted(P+[p])+[(F(1),F(0))]):continue
  stats['insertion_trials']+=1;witness(P,p,e,stats)
for n in range(4,10):
 got=0
 for z in range(1800):
  if n==4 and z==0:P=base
  elif z%2:P=sorted([(F(i+1,n+1),F(rng.randrange(1,120),41))for i in range(n)])
  else:P=phys(zip(sorted(rng.sample(range(1,80),n)),rng.sample(range(1,80),n)))
  if not gp([(F(0),F(0))]+P+[(F(1),F(0))]):continue
  e=eqstock(P)
  if e:trials(P,e);got+=1
  if got>=12:break
 stats['old_eq_n'+str(n)]+=got
for m,n in [(2,2),(2,3),(3,3),(3,5),(4,4),(4,6),(5,7)]:
 for z in range(6):
  rs=group(m,1,10)+group(n,10,1);P=phys(rs)
  if not gp([(F(0),F(0))]+P+[(F(1),F(0))]):continue
  e=eqstock(P)
  if not e:continue
  stats['constructed_complete_groups']+=1
  # middle region, before-source, after-sink.
  for a,b in [(F(i,2),F(j,2))for i in range(3,20)for j in range(3,20)]+[(F(i,10),F(100+j,10))for i in range(1,10)for j in range(1,8)]+[(F(100+i,10),F(j,10))for i in range(1,8)for j in range(1,10)]:
   p=(a/(a+b),1/(a+b))
   if not gp([(F(0),F(0))]+sorted(P+[p])+[(F(1),F(0))]):continue
   stats['insertion_trials']+=1;witness(P,p,e,stats)
print(json.dumps(dict(sorted(stats.items())),sort_keys=True,separators=(',',':')))
