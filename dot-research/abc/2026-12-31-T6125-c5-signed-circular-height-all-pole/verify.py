# Actual rational circular signed hierarchy, every physical/sphere lift minor.
import json,itertools,math
from pathlib import Path
D=Path(__file__).resolve().parent
def mask(I):return sum(1<<i for i in I)
def det(A):
 A=[list(r)for r in A];n=len(A);s=1;d=1
 for k in range(n-1):
  h=next((i for i in range(k,n)if A[i][k]),None)
  if h is None:return 0
  if h!=k:A[h],A[k]=A[k],A[h];s=-s
  b=A[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    v=A[i][j]*b-A[i][k]*A[k][j];assert v%d==0;A[i][j]=v//d
   A[i][k]=0
  d=b
 return s*A[-1][-1]
def check(S):
 t=S['t'];e=S['exponents'];s=S['signs'];ep=S['epsilon_power'];n=len(t);assert n==16 and set(e)==set(range(1,17)) and all(a in (-1,1)for a in s)and t==list(range(1,17))and ep>=40
 # Raw lift coordinates after subtracting the constant 1 column from q=1+z²:
 # [x,y,z,1,z²], pole unchanged; exact rational rows scaled by positive R D².
 Y=[]
 for a,b,c in zip(t,e,s):
  R=1+a*a;h=1<<(ep*b);h2=h*h
  Y.append([2*a*h2,(a*a-1)*h2,c*h*R,h2*R,R])
 Y.append([0,0,0,0,1]);M={}
 for I in itertools.combinations(range(n+1),5):
  z=det([Y[j]for j in I]);assert z
  J=[j for j in I if j<n];p,q=sorted(J,key=lambda j:e[j])[:2];a=J.index(p);b=J.index(q)
  pred=(-1)**a*s[p]if n in I else (-1)**(a+b)*(1 if a>b else -1)*s[q]
  assert (1 if z>0 else -1)==pred;M[I]=z
 # All actual rank-five six-row circuits, strict balanced 3+3.
 blocked=set();nco=0
 for J in itertools.combinations(range(n+1),6):
  v=[(-1)**h*M[J[:h]+J[h+1:]]for h in range(6)]
  assert len([x for x in v if x>0])==len([x for x in v if x<0])==3
  assert all(sum(w*Y[x][g]for x,w in zip(J,v))==0 for g in range(5));nco+=5
  blocked.add(mask(i for i,x in zip(J,v)if x>0));blocked.add(mask(i for i,x in zip(J,v)if x<0))
 T={mask(I)for I in itertools.combinations(range(n+1),3)}-blocked
 # Independent complete true affine cap catalogue from four raw contact normal rays.
 Q=set();pairs=set();ns=0
 for I in itertools.combinations(range(n+1),4):
  pos=[];neg=[]
  for j in range(n+1):
   if j in I:continue
   z=M[tuple(sorted((*I,j)))]*(-1)**sum(i>j for i in I)
   (pos if z>0 else neg).append(j)
  for J in (pos,neg):
   for k,A in ((2,pairs),(3,Q)):
    if len(J)<=k:
     for K in itertools.combinations(I,k-len(J)):A.add(mask((*J,*K)))
  ns+=1
 assert Q==T and len(pairs)==math.comb(n+1,2)
 H=[mask(I)for I in itertools.combinations(range(n+1),5)if all(mask(J)in blocked for J in itertools.combinations(I,3))]
 # Circular bad visibility graph, plus adjacent ranks within same sign class.
 def arcs(i,j):
  if i>j:i,j=j,i
  return [list(range(i+1,j)),list(range(j+1,n))+list(range(i))]
 bad=set()
 for i,j in itertools.combinations(range(n),2):
  if any(all(e[a]<min(e[i],e[j])for a in A0)for A0 in arcs(i,j)):bad.add((i,j))
 priority=set()
 for a in (-1,1):
  L=sorted([i for i in range(n)if s[i]==a],key=lambda i:e[i]);priority.update(tuple(sorted((u,v)))for u,v in zip(L,L[1:]))
 G=bad|priority;dominants=sorted(range(n),key=lambda i:e[i]);p=dominants[0];q0=dominants[1];out=[];ct=0
 for pole in range(n+1):
  if pole==n:
   highest=q0;remove={p,q0};A0=[i for i in range(n)if e[i]>e[q0]and s[i]==s[q0]]
   if A0:remove.add(min(A0,key=lambda i:e[i]))
  else:
   highest=n;remove={p,pole};A0=[i for i in range(n)if s[i]!=s[p]]
   if A0:remove.add(min(A0,key=lambda i:e[i]))
  V=sorted(set(range(n))-remove);assert len(V)>=13
  # Decreasing priority (smaller exponent first) always leaves at most two
  # circular bad-neighbors and one lower same-sign adjacent-priority neighbor.
  order=sorted(V,key=lambda i:e[i]);NN={}
  for k,i in enumerate(order):
   B=[j for j in order[k+1:]if tuple(sorted((i,j)))in bad]
   Pn=[j for j in order[k+1:]if tuple(sorted((i,j)))in priority]
   assert len(B)<=2 and len(Pn)<=1;NN[i]=set(B)|set(Pn)
  col={}
  for i in order[::-1]:col[i]=next(a for a in range(4)if all(col[j]!=a for j in NN[i]))
  assert all(col[a]!=col[b]for a,b in G if a in col and b in col)
  A0=max(([i for i in V if col[i]==a]for a in range(4)),key=len);F=sorted([highest]+A0[:4]);assert len(F)==5 and pole not in F and p not in F and mask(F)in H
  witnesses=[]
  for I in itertools.combinations(F,3):
   if n not in I:
    q,r,w=sorted(I,key=lambda i:e[i]);low=sorted([r,w]);A1=arcs(*low)
    a,b=[next(j for j in Z if e[j]>e[r])for Z in A1]
    if s[q]==s[r]:
     z=next(j for j in range(n)if e[q]<e[j]<e[r] and s[j]==s[q])
     if z in A1[0]:a=z
     else:assert z in A1[1];b=z
   else:
    r,w=sorted([i for i in I if i!=n],key=lambda i:e[i]);low=sorted([r,w]);A1=arcs(*low)
    a,b=[next(j for j in Z if e[j]>e[r])for Z in A1]
    if s[r]!=s[p]:
     z=next(j for j in range(n)if e[p]<e[j]<e[r] and s[j]==s[r])
     if z in A1[0]:a=z
     else:assert z in A1[1];b=z
   J=tuple(sorted((*I,p,a,b)));assert len(set(J))==6
   v=[(-1)**h*M[J[:h]+J[h+1:]]for h in range(6)];sign=1 if v[J.index(I[0])]>0 else -1
   assert {i for i,x in zip(J,v)if x*sign>0}==set(I)
   assert all(sum(w*Y[x][g]for x,w in zip(J,v))==0 for g in range(5));ct+=1
   witnesses.append({'target':I,'circuit':J,'orientation':sign})
  out.append({'pole':pole,'safe_five':F,'available_lower':len(V),'color_sizes':[sum(a==k for a in col.values())for k in range(4)],'safe_count':sum(not(f>>pole&1)for f in H),'circuits':witnesses})
 mn=min(r['safe_count']for r in out)
 if 'discovery_min_safe'in S:assert mn==S['discovery_min_safe']
 return dict(name=S['name'],minors=len(M),six_circuits=math.comb(n+1,6),cofactor_coordinates=nco,raw_support_rows=ns,strict_sphere_pairs=len(pairs),strict_sphere_triples=len(T),spherical_safe_fives=len(H),min_pole_safe=mn,max_pole_safe=max(r['safe_count']for r in out),explicit_safe_circuit_count=ct,all_poles=out)
if __name__=='__main__':print(json.dumps([check(S)for S in json.loads((D/'input.json').read_text())],indent=2,sort_keys=True))
