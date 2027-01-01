from fractions import Fraction as F
from itertools import combinations
import json,random
def widths(g):return [a+b for a,b in zip(g,g[1:])]
def windows(a,b):
 A=[F(0)];B=[F(0)]
 for x in a:A.append(A[-1]+x)
 for x in b:B.append(B[-1]+x)
 return [(A[i]+B[j],A[i+1]+B[j+1],i,j)for i in range(len(a))for j in range(len(b))]
def greedy(V):
 S=[];e=None
 for l,u,i,j in sorted(V,key=lambda z:(z[1],z[0],z[2],z[3])):
  if e is None or l>=e:S.append((l,u,i,j));e=u
 return S
def blocking(S,m,n):
 # Check all adjacent outsider cells against same-cell-row/column or opposite diagonal touch.
 for i,j in ([(-1,j)for j in range(n)]+[(m,j)for j in range(n)]+[(i,-1)for i in range(m)]+[(i,n)for i in range(m)]):
  def conflict(u,v):
   x,y=u-i,v-j
   return (abs(x)<=1 and abs(y)<=1 and (x==0 or y==0 or x*y<0))
  assert any(conflict(u,v)for u,v in S),(S,m,n,i,j)
def analyze(S,m,n,prefer=False):
 U=(m+2)*(n+2);N=len(S)
 def rec(S,m,n):
  a=(m+2)*(n+2);p=len(S);s=F(a,5)-1-p
  assert s>=0,(S,m,n)
  if m<2 or n<2:
   special=(min(m,n)==1 and max(m,n)%2==1 and len(S)==(max(m,n)+1)//2)
   if special:blocking(S,m,n)
   return {'kind':'L','m':m,'n':n,'p':p,'area':a,'slack':s,'special':special}
  row=[sum(i==k for i,j in S)for k in range(m)];col=[sum(j==k for i,j in S)for k in range(n)]
  if row==[1]*m and col==[1]*n:
   special=m==2 and n==2
   if special:blocking(S,m,n)
   return {'kind':'L','m':m,'n':n,'p':p,'area':a,'slack':s,'special':special}
  if prefer:
   for axis,L in [(0,row),(1,col)]:
    for u in range(len(L)-1):
     if L[u]+L[u+1]!=1:continue
     if axis==0:
      stocks=[({(i,j)for i,j in S if i<u},u,n),({(i-u-2,j)for i,j in S if i>=u+2},m-u-2,n)]
     else:
      stocks=[({(i,j)for i,j in S if j<u},m,u),({(i,j-u-2)for i,j in S if j>=u+2},m,n-u-2)]
     def sp(x):
      v,a,b=x
      return min(a,b)==1 and max(a,b)%2==1 and len(v)==(max(a,b)+1)//2 or a==b==2 and len(v)==2
     if not any(sp(x)for x in stocks):continue
     C=[rec(*x)for x in stocks]
     assert sum(x['p']for x in C)+1==p and sum(x['area']for x in C)==a and sum(x['slack']for x in C)==s
     assert sum(x['special']for x in C)==1
     return {'kind':'B','m':m,'n':n,'p':p,'area':a,'slack':s,'bridge':1,'child':C,'special':False}
  for axis,L in [(0,row),(1,col)]:
   if L[0]==0 or L[-1]==0:
    mm,nn=(m-1,n)if axis==0 else(m,n-1)
    child=rec({(i-(axis==0 and L[0]==0),j-(axis==1 and L[0]==0))for i,j in S},mm,nn)
    assert child['p']==p
    d=a-child['area'];assert d>=4 and s==child['slack']+F(d,5)
    return {'kind':'U','m':m,'n':n,'p':p,'area':a,'slack':s,'delta':d,'child':[child],'special':False}
  for axis,L in [(0,row),(1,col)]:
   for u in range(len(L)-1):
    b=L[u]+L[u+1]
    if b>1:continue
    if axis==0:
     C=[rec({(i,j)for i,j in S if i<u},u,n),rec({(i-u-2,j)for i,j in S if i>=u+2},m-u-2,n)]
    else:
     C=[rec({(i,j)for i,j in S if j<u},m,u),rec({(i,j-u-2)for i,j in S if j>=u+2},m,n-u-2)]
    assert sum(x['p']for x in C)+b==p
    assert sum(x['area']for x in C)==a and sum(x['slack']for x in C)+1-b==s
    assert not(b and all(x['special']for x in C))
    return {'kind':'B','m':m,'n':n,'p':p,'area':a,'slack':s,'bridge':b,'child':C,'special':False}
  raise AssertionError('missing separator')
 T=rec(S,m,n);stats={'special_leaves':0,'non_special_leaves':0,'special_zero':0,'contracted_special':0,'zero_chain_attachments':0,'nonzero_chain_attachments':0,'long_zero_chains':0,'empty_chain_extras':0,'retained_special':0,'reduced_vertices':0,'unary':0,'no_bridge':0,'original_vertices':0}
 def traverse(t):
  stats['original_vertices']+=1
  if t['kind']=='L':
   stats['special_leaves'if t['special']else'non_special_leaves']+=1
   if t['special']and t['slack']==0:stats['special_zero']+=1
  else:
   if t['kind']=='U':stats['unary']+=1
   if t['kind']=='B'and not t['bridge']:stats['no_bridge']+=1
   for x in t['child']:traverse(x)
 traverse(T)
 if T['special']:
  assert m==n==2
  assert 21*N<=4*U
  return stats,T['slack']
 def reduced(t):
  chain=[]
  while t['kind']=='B'and t['bridge']and any(x['special']for x in t['child']):
   assert sum(x['special']for x in t['child'])==1
   a,b=t['child'];s,c=(a,b)if a['special']else(b,a)
   chain.append(s);t=c;stats['contracted_special']+=1
  stats['reduced_vertices']+=1
  if t['special']:
   assert not chain;stats['retained_special']+=1
  z=sum(x['slack']==0 for x in chain);stats['zero_chain_attachments']+=z;stats['nonzero_chain_attachments']+=len(chain)-z
  empty=min(t['m'],t['n'])==0
  if z>=2:stats['long_zero_chains']+=1
  if z==3:stats['empty_chain_extras']+=1;assert empty
  assert z<=2+int(empty)
  if not empty and 3 not in (t['m'],t['n']):assert z==0
  if empty and max(t['m'],t['n'])==2:assert z==0
  seq=[x['slack']==0 for x in reversed(chain)]
  zpos=[i for i,x in enumerate(seq)if x]
  assert not zpos or zpos[-1]-zpos[0]+1==len(zpos)
  e=sum(x['area']-105*x['slack']for x in chain)
  assert e<=30+15*empty
  if not empty and 3 not in (t['m'],t['n']):assert e<=0
  if empty and max(t['m'],t['n'])==2:assert e<=0
  if t['kind']=='L':
   if not t['special']:
    extra=75 if empty else 60
    if empty and max(t['m'],t['n'])==2:extra=30
    if not empty and 3 not in (t['m'],t['n']):extra=30
    assert t['area']+extra<=105*t['slack']
  else:
   for x in t['child']:reduced(x)
 reduced(T)
 a=stats
 assert a['special_leaves']==a['retained_special']+a['contracted_special']
 assert a['retained_special']<=a['unary']+2*a['no_bridge']
 assert a['reduced_vertices']==2*(a['non_special_leaves']+a['retained_special'])+a['unary']-1
 assert U<=105*T['slack']
 assert 21*N<=4*U-21
 return stats,T['slack']
def check():
 R=random.Random(552701);total={};p=0;mx=F(0);minratio=None
 # Diverse physical width regimes, including superincreasing hierarchies.
 for z in range(480):
  m=R.randint(2,29);n=R.randint(2,29)
  if z%4==0:g=[F(R.randint(1,20))for _ in range(m+1)];h=[F(R.randint(1,20))for _ in range(n+1)]
  elif z%4==1:g=[F(R.randint(1,20))*F(10)**R.randint(-8,8)for _ in range(m+1)];h=[F(R.randint(1,20))*F(10)**R.randint(-8,8)for _ in range(n+1)]
  elif z%4==2:
   G=list(range(m+n+2));R.shuffle(G);g=[F(4)**v for v in G[:m+1]];h=[F(4)**v for v in G[m+1:]]
  else:g=[F(10)**R.randint(-2,2)for _ in range(m+1)];h=[F(10)**R.randint(-2,2)for _ in range(n+1)]
  P=greedy(windows(widths(g),widths(h)));S={(i,j)for _,__,i,j in P};p+=len(S)
  st,s=analyze(S,m,n)
  for k,v in st.items():total[k]=total.get(k,0)+v
  mx=max(mx,F(len(S),(m+2)*(n+2)))
  if not(m==n==2 and len(S)==2):
   rr=s/((m+2)*(n+2));minratio=rr if minratio is None else min(rr,minratio)
 # Explicit physical two-sided zero attachment chain, using a chosen disjoint pack.
 g=list(map(F,['1/10','1/10','100','100','100','100','1/10','1/10']))
 h=[F(1)]*4;S={(0,0),(0,2),(2,0),(4,0),(6,0),(6,2)}
 W=[w for w in windows(widths(g),widths(h))if (w[2],w[3])in S]
 assert len(greedy(W))==len(S)
 st,s=analyze(S,7,3,prefer=True);assert st['long_zero_chains']>=1
 return {'stocks':480,'explicit_two_attachment_chain':st,'packed':p,'max_finite_padded_density':str(mx),'min_observed_slack_fraction':str(minratio),'tree_totals':total,'proved_density_upper':'4/21','C_upper':'2/21'}
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))
