"""Exact actual one-carrier two-block comparison link control."""
from pathlib import Path
from fractions import Fraction as Q
from itertools import combinations,product
from math import lcm
import json
P=Path(__file__).resolve().parent;S=json.loads((P/'comparison_stock.json').read_text())
O=[tuple(map(Q,p))for p in S['old']];OV=O[:];OV[0]=tuple(map(Q,S['virtual_old0']))
W=[{int(i):tuple(map(Q,p))for i,p in T.items()}for T in S['states']]
FAC=[tuple(f)for f in S['facets']];k=len(FAC);m=4;n=len(O);NV=n+5
Z=[tuple(map(Q,z))for z in S['nodes']];SB=[tuple(map(Q,q))for q in S['base_parameters']];Lambda=Q(S['projective_L']);slab=Q(S['slab'])
cap=tuple(map(Q,S['carrier_cap']));assert cap[0]<0<cap[1]
assert k==4 and n==84 and len(W)==k+1
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def mul(a,t):return tuple(x*t for x in a)
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def det(a,b,c):return cross(sub(b,a),sub(c,a))
def sgn(x):return (x>0)-(x<0)
def hom(p):
 d=lcm(*(Q(x).denominator for x in p));return (int(p[0]*d),int(p[1]*d),d)
def hs(a,b,c):return sgn(a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]))
def inv(p):assert p[1]>0;return (1/p[1]-Lambda,p[0]/p[1])
def corners(B):return list(product(*B))
# Actual full T and every maximal-face restriction.
A=list(map(hom,OV+[W[-1][i]for i in range(5)]));T={I:hs(*(A[i]for i in I))for I in combinations(range(NV),3)};assert 0 not in T.values()
counts=[]
for j,F in enumerate(FAC):
 H={i:hom(z)for i,z in enumerate(O)};H.update({n+i:hom(z)for i,z in W[j].items()})
 assert sorted(W[j])==[0]+[i+1 for i in F]
 c=0
 for I in combinations(sorted(H),3):assert hs(*(H[i]for i in I))==T[I];c+=1
 counts.append(c)
assert O[0][1]==O[1][1]==0 and O[2][1]==O[3][1]==-slab and all(-slab<Y[0][1]<0 for Y in W[:k])
# All cross anchors exactly the rational perspective centers. Full target signs
# in the original affine chart are desired negative for every cross pair.
CROSS={}
for i,j,a in S['cross_anchors']:
 assert i<2<=j and 12<=a<16
 si,bi=SB[i];sj,bj=SB[j];X=(bj-bi)/(sj-si);q=(X,bi+X*sj);assert X>0 and inv(O[a])==q
 assert all(det(q,inv(Y[i+1]),inv(Y[j+1]))<0 for Y in W if i+1 in Y and j+1 in Y)
 CROSS[i,j]=q
assert set(CROSS)=={(i,j)for i in range(2)for j in range(2,4)}
# Opposite side near-anchors (the projective chart denominators are positive).
RP={}
for i,_,a,b in S['reference_pairs']:
 assert 4<=a<12 and 4<=b<12
 assert sgn(det(O[a],W[-1][0],W[-1][i+1]))*sgn(det(O[b],W[-1][0],W[-1][i+1]))==-1
 RP[i]=[inv(O[a]),inv(O[b])]
assert len(RP)==m
# Exact actual guard lines, their kept oriented sides and chart conversion.
guard={};box=[{}for i in range(m)];caps=set();used=set()
for h,i,a,b,g in S['guards']:
 assert a>=16 and b>=16 and a not in used and b not in used and a!=b;used.update((a,b))
 A,B=O[a],O[b];v=sub(B,A);N=(-v[1],v[0]);s=sgn(dot(N,sub(W[-1][i],A)));assert s!=0 and all(sgn(dot(N,sub(Y[i],A)))==s for Y in W if i in Y);N=mul(N,s);d=dot(N,A)
 if i==0:
  assert A[0]==B[0] and g=='cap';caps.add((A[0],sgn(W[0][0][0]-A[0])))
 elif g=='box':
  j=0 if A[0]==B[0]else 1;assert A[j]==B[j];box[i-1][j,sgn(W[-1][i][j]-A[j])]=A[j]
 else:
  tag,j=g.split(':');j=int(j);guard[i-1,tag,j]=(-d,N[0],N[1]-Lambda*d)
assert used==set(range(16,n))and caps=={(cap[0],1),(cap[1],-1)}
# Original normalized carrier z=(1,u,v) has u inside cap and |v|<=slab,
# since actual v'<=0 implies 1-Lambda*v'>=1.
umax=max(map(abs,cap));V=slab
bounds=[];Err=[]
for i,(s,b)in enumerate(SB):
 A=tuple((box[i][j,1],box[i][j,-1])for j in range(2));assert A[1][0]>0
 C=[inv(z)for z in corners(A)];B=tuple((min(z[j]for z in C),max(z[j]for z in C))for j in range(2));bounds.append(B)
 # Opposite anchor signs force exact reference determinant within anchor displacement error.
 xx=max(map(abs,B[0]));yy=max(map(abs,B[1]))
 e=max(abs(z[0])*(umax+V*yy)+abs(z[1]-b)*(1+V*xx)for z in RP[i]) + abs(b)*V*xx
 assert sgn(cap[0]-s)==sgn(cap[1]-s)!=0
 dx=e/min(abs(u-s)for u in cap);dy=abs(s)*dx;Err.append((dx,dy))
# Exact aligned map at v=0: determinant with cross anchor is X*(t_i-t_j).
# The actual map deviations bounded above give a uniform cross inequality t_i-t_j < E.
EC={}
for (i,j),p in CROSS.items():
 a,b=Err[i];c,d=Err[j];Bi,Bj=bounds[i],bounds[j]
 E=(a*max(abs(v-p[1])for v in Bj[1])+b*max(abs(v-p[0])for v in Bj[0])+c*max(abs(v-p[1])for v in Bi[1])+d*max(abs(v-p[0])for v in Bi[0])+a*d+b*c)/p[0]
 EC[i,j]=E
# A cell guard L(y)>0 implies its enlarged exact aligned guard at Y_i(u,t)>0.
# Multiply by |u-s| to get a polynomial linear in t; certify one-sided bounds.
def exclude(i,L,lo,hi,t_offset):
 a,b,c=L;dx,dy=Err[i];err=abs(a)*dx+abs(b)*dy;s,B=SB[i];sd=sgn(lo-s);assert sd==sgn(hi-s)!=0
 ks=[sd*(a+b*u)for u in(lo,hi)]
 assert all(x>0 for x in ks)if i<2 else all(x<0 for x in ks)
 def q(u):
  t=u+t_offset;return sd*((a+b*s)*(t-B)+(b*t+c+err)*(u-s))
 z0,zm,z1=[q(u)for u in(lo,(lo+hi)/2,hi)];b1=2*zm-(z0+z1)/2
 assert max(z0,b1,z1)<0,(i,lo,hi,t_offset,float(max(z0,b1,z1)))
 return float(max(z0,b1,z1))
weak=Q(1,10**12);strong=Q(1,10**10);proofs=[]
assert strong-weak>max(EC.values())
for i in range(m):
 Qw=[]
 for j in range(k-1):
  lo=cap[0]if j==0 else Z[j][0];hi=cap[1]if j==k-2 else Z[j+1][0]
  Qw.append(exclude(i,guard[i,'weak',j],lo,hi,-weak if i<2 else weak))
 j=i;assert i not in FAC[j]
 lo=cap[0]if j==0 else (Z[j-1][0]+Z[j][0])/2
 hi=cap[1]if j==k-1 else (Z[j][0]+Z[j+1][0])/2
 Qs=exclude(i,guard[i,'strong',j],lo,hi,strong if i<2 else -strong)
 proofs.append({'label':i,'weak_bernstein_max_displays':Qw,'strong_range':[str(lo),str(hi)],'strong_bernstein_max_display':Qs,'alignment_errors':[float(v)for v in Err[i]]})
for j in range(k-1):assert proofs[j]['strong_range'][1]==proofs[j+1]['strong_range'][0]
assert Q(proofs[0]['strong_range'][0])==cap[0]and Q(proofs[-1]['strong_range'][1])==cap[1]
R={'old':n,'new':5,'virtual_full_triples':len(T),'facet_triples':counts,'cross_error_max_display':float(max(EC.values())),'weak':str(weak),'strong':str(strong),'proofs':proofs,'link_faces_count':sum(1 for r in range(m+1)for I in combinations(range(m),r)if any(set(I)<=set(F)for F in FAC))}
s=json.dumps(R,indent=2)+chr(10);print(s,end='')
if(P/'comparison_results.json').exists():assert(P/'comparison_results.json').read_text()==s
else:
 with(P/'comparison_results.json').open('x')as f:f.write(s)
print('MATCH exact actual one-carrier boundary-tetrahedron link; whole cap excluded for full extra set')
