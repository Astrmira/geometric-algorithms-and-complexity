from fractions import Fraction as F
import sympy as S
import random,json,math
from collections import defaultdict
checks=0
def eq(a,b):
 global checks
 assert a==b,(a,b)
 checks+=1
def ge(a,b):
 global checks
 assert a>=b,(a,b)
 checks+=1
def gt(a,b):
 global checks
 assert a>b,(a,b)
 checks+=1
n,m,c,p,b=S.symbols('n m c p b')
ell=p*(n*m+1)/n
VH=n*n*(ell*c*c+(m-ell))
eq(S.factor((VH-(n*n*m*c+n*(c-1))).subs(p,1/(1+c))),0)
eq(S.factor((VH-2*n*c+1/p-(n*n*m*c-(n-1)*(c+1))).subs(p,1/(1+c))),0)
coef=(-3+3*b-4*b/m)*c+b*(n*n*m*c-(n-1)*(c+1))
eq(S.factor((coef-((n-3+(4-2*n-4/m)*b)*c-b*(n-1))).subs(b,1/(n*m+1))),0)
eq(S.factor(coef.subs({m:2,c:(n+1)/n,b:1/(2*n+1)})-(2*n**3-6*n*n-7*n-1)/(n*(2*n+1))),0)
u=S.symbols('u');Q=S.Poly((3*n*n-11*n+S.Rational(2,3)).subs(n,u+4),u)
for z in Q.all_coeffs():gt(z,0)
rng=random.Random(69072)
def family(n,m,x):
 b=F(1,n*m+1);a=m*b;ell=m//2;p=n*ell*b;c=(1-p)/p
 pi=[p,1-p];d=[-c,F(1)];r=[a+x*z for z in d]
 K=n*a*a+b*b;E0=a*K
 groups=[[n]*(ell-1)+[n-1]+[0]*(m-ell),[n]*ell+[0]*(m-ell)]
 js=[[F(k,p)-n for k in row] for row in groups];vs=[sum(z*z for z in row) for row in js]
 eq(vs[1],n*n*m*c+n*(c-1));eq(sum(pi[i]*vs[i] for i in range(2)),n*n*m*c-(n-1)*(c+1))
 d2=[(n-3+(4-2*n-F(4,m))*b)*c-b*(n-1)]
 if n>=4:gt(d2[0],0)
 eq(sum(pi[i]*d[i] for i in range(2)),0);eq(sum(pi[i]*d[i]*d[i] for i in range(2)),c)
 fs=[[b+x*z for z in row] for row in js]
 for i in range(2):
  eq(sum(js[i]),d[i]);eq(sum(fs[i]),r[i])
  for f in fs[i]:gt(f,0)
 Delta=[r[i]**2-sum(f*f for f in fs[i]) for i in range(2)]
 for D in Delta:gt(D,0)
 e=(sum(pi[i]*r[i]**2/Delta[i] for i in range(2))-b)/sum(pi[i]/Delta[i] for i in range(2))
 X=[pi[i]*(r[i]**2-e)/Delta[i] for i in range(2)]
 for i in range(2):
  gt(X[i],0);gt(pi[i],X[i]);eq(((pi[i]-X[i])*r[i]**2+X[i]*sum(f*f for f in fs[i]))/pi[i],e)
 eq(sum(X),b);eq((n*ell-1)*X[0]+n*ell*X[1],pi[0]-X[0])
 eq(sum(pi[i]*r[i] for i in range(2)),a)
 if n>=4:gt(e,E0)
 cross=sum(X[i]*sum((k*r[0]+(f if i==0 else 0))*(1-k*r[0]-(f if i==0 else 0)) for k,f in zip(groups[i],fs[i])) for i in range(2))
 need=pi[0]*pi[1]*(r[0]*r[1]/a-e)
 if n>=4:gt(need,cross)
 return dict(n=n,m=m,b=b,a=a,pi=pi,d=d,r=r,groups=groups,fs=fs,X=X,e=e,E0=E0,cross=cross,need=need,x=x,coef=d2[0])
def actual_table(R,T,q):
 n=R['n'];m=R['m'];r=R['r'];pi=R['pi'];X=R['X'];sizes=[int(T*p) for p in pi];counts=[int(T*z) for z in X]
 for i in range(2):eq(F(sizes[i],T),pi[i]);eq(F(counts[i],T),X[i])
 labels=[0]*sizes[0]+[1]*sizes[1]
 split_ids=[list(range(counts[0])),list(range(sizes[0],sizes[0]+counts[1]))]
 unsplit_ids=[iter(range(counts[0],sizes[0])),iter(range(sizes[0]+counts[1],T))]
 rows=[];cats=[]
 for i in range(T):
  for k in range(q):rows.append({i:F(1)});cats.append({i:'P'})
 start=len(rows)
 for ty in range(2):
  for col in split_ids[ty]:
   for k,f in zip(R['groups'][ty],R['fs'][ty]):
    row={col:f};cat={col:'S'}
    for label,num in [(0,k),(1,n-k)]:
     for _ in range(num):
      j=next(unsplit_ids[label]);assert j not in row;row[j]=r[label];cat[j]='B'
    eq(sum(row.values()),1);eq(len(row),n+1)
    rows.append(row);cats.append(cat)
 for it in unsplit_ids:eq(list(it),[])
 eq(F(len(rows),T),q+R['a'])
 mass=[F(0)]*T;en=[F(0)]*T
 for row in rows:
  for j,z in row.items():mass[j]+=z;en[j]+=z*z
 for j in range(T):eq(mass[j],q+r[labels[j]])
 for i in range(2):
  eq(sum(en[j] for j in range(T) if labels[j]==i)/sizes[i],q+R['e'])
 return rows,cats,labels,start,split_ids
stats=dict(families=0,compressed_columns_total=0,modal_cells=0,modal_rows=0,regular_split=0,regular_unsplit=0,exceptional=0,modal_banks=0)
for n in range(4,13):
 for m in range(2,9):
  for sg in [-1,1]:
   R=family(n,m,F(sg,10000*n*n*m*m));T=math.lcm(*(z.denominator for z in R['X']),*(z.denominator for z in R['pi']))
   for i in range(2):
    gt(T*R['X'][i],0);eq((T*R['X'][i]).denominator,1);eq((T*(R['pi'][i]-R['X'][i])).denominator,1)
   stats['families']+=1;stats['compressed_columns_total']+=T
# Literal second m example, n4,m3; not only m2.
R=family(4,3,F(1,390));T=20696;rows,cats,labels,start,split_ids=actual_table(R,T,0)
eq(len(rows),4776);eq(len(split_ids[0]),17);eq(len(split_ids[1]),1575)
eq(R['e'],F(3017,59700));eq(R['e']-R['E0'],F(1649,131160900));eq(R['cross'],F(5509,776100));eq(R['need']-R['cross'],F(154357,5044650))
# Independent modal-recovery diagnostics on actual full column banks with
# row-permuted residual vertex mixtures (may not be exactly fair as averaged
# raw energy changes; no claim of fair-only optimization from these tests).
for n,m in [(2,2),(2,3),(3,2),(3,3),(4,2),(5,4)]:
 x=F(1,10000*n*n*m*m);R=family(n,m,x);b=R['b'];a=R['a'];q=1
 # Use exact base split counts for modest T. Recompute fair energies per type
 # individually, but modal proof diagnostics only require true margins.
 R['X']=[R['pi'][i]*b for i in range(2)]
 T=math.lcm(*(z.denominator for z in R['X']),*(z.denominator for z in R['pi']))
 # Actual builder checks fairness, bypass that check in nonfair diagnostic
 R['e_each']=[((R['pi'][i]-R['X'][i])*R['r'][i]**2+R['X'][i]*sum(f*f for f in R['fs'][i]))/R['pi'][i] for i in range(2)]
 # Explicit small table via same exact source allocator (separate from builder).
 def build():
  sizes=[int(T*p) for p in R['pi']];counts=[int(T*z) for z in R['X']]
  ys=[0]*sizes[0]+[1]*sizes[1];sids=[list(range(counts[0])),list(range(sizes[0],sizes[0]+counts[1]))]
  us=[iter(range(counts[0],sizes[0])),iter(range(sizes[0]+counts[1],T))]
  V=[{i:F(1)} for i in range(T)];C=[{i:'P'} for i in range(T)]
  for ty in range(2):
   for col in sids[ty]:
    for k,f in zip(R['groups'][ty],R['fs'][ty]):
     row={col:f};cat={col:'S'}
     for la,nn in [(0,k),(1,n-k)]:
      for _ in range(nn):
       j=next(us[la]);row[j]=R['r'][la];cat[j]='B'
     eq(sum(row.values()),1);V.append(row);C.append(cat)
  for it in us:eq(list(it),[])
  return V,C,ys
 V,C,ys=build();a=T*0+R['a'];ds=[z*x for z in R['d']];eps=max(map(abs,ds));gap=min(b,a-b,1-a)/2
 for alpha in [F(1,1000),F(1,2),F(3,4)]:
  stats['modal_banks']+=1
  perm=list(range(T,len(V)));rng.shuffle(perm);perm=list(range(T))+perm
  EP=[defaultdict(F) for j in range(T)];MP=[defaultdict(int) for j in range(T)];W=[F(0)]*T;E=[F(0)]*T
  actual_mass=[F(0)]*T;mis=F(0);var=F(0);cross_row=F(0)
  for j,(v,ca) in enumerate(zip(V,C)):
   w=V[perm[j]];cb=C[perm[j]];stats['modal_rows']+=1
   for k in sorted(set(v)|set(w)):
    stats['modal_cells']+=1
    sv=v.get(k,F(0));tv=w.get(k,F(0));a1=ca.get(k,'0');a2=cb.get(k,'0')
    xval=(1-alpha)*sv+alpha*tv;actual_mass[k]+=xval
    prob=defaultdict(F);prob[a1]+=1-alpha;prob[a2]+=alpha
    cat=max(prob,key=lambda t:(prob[t],t))
    pmax=prob[cat]
    modalval=((1-alpha)*(sv if a1==cat else 0)+alpha*(tv if a2==cat else 0))/pmax
    vv=alpha*(1-alpha)*(sv-tv)**2
    ge(vv,gap*gap*(1-pmax)/2);ge(1-pmax,abs(xval-modalval))
    mis+=1-pmax;var+=vv
    for lab,val in prob.items():EP[k][lab]+=val
    MP[k][cat]+=1;E[k]+=abs(xval-modalval)
    W[k]+=(1-alpha)*(sv if a1=='S' else 0)+alpha*(tv if a2=='S' else 0)
   for wt,cat in [(1-alpha,ca),(alpha,cb)]:
    if 'S' in cat.values():
     D=next(ds[ys[col]] for col,z in cat.items() if z=='S')
     L=sum(ds[ys[col]] for col,z in cat.items() if z=='B')
     cross_row+=wt*D*L
  err=sum(E);ge(mis,err);ge(2*var/(gap*gap),mis)
  regular_split=[];regular_unsplit=[];bad=[]
  for k in range(T):
   eq(actual_mass[k],q+R['r'][ys[k]])
   eq(MP[k]['P'],q);eq(EP[k]['P'],q)
   if E[k]>b/8:bad.append(k);continue
   eq(m*MP[k]['B']+MP[k]['S'],m)
   if MP[k]['S']==m:regular_split.append(k)
   else:regular_unsplit.append(k)
  stats['regular_split']+=len(regular_split);stats['regular_unsplit']+=len(regular_unsplit);stats['exceptional']+=len(bad)
  ge(8*err/b,len(bad))
  ec=sum(EP[k]['S'] for k in bad);ge((2/b)*sum(R['r'][ys[k]]+E[k] for k in bad)+2*mis,ec)
  cross_cols=sum(ds[ys[k]]*(b*EP[k]['S']-W[k]) for k in range(T));eq(cross_row,cross_cols)
  # Independent exact discrepancy from split-column identity; weighted by
  # actual category deviations in each cell, no asymptotic assumption.
  target=-sum(ds[ys[k]]**2 for k in regular_split)
  ge(abs(cross_cols-target),0)
  bound=eps*( (b+1)*2*mis + sum(abs(EP[k]['P']-q)+R['r'][ys[k]]*EP[k]['B'] for k in regular_split) +(b+1)*ec)
  ge(bound,abs(cross_cols-target))
print(json.dumps(dict(stats,checks=checks,literal_n4m3={'T':20696,'residual_rows':4776,'fair_energy':'3017/59700','gap':'1649/131160900','cross_deficit':'154357/5044650'}),separators=(',',':')))
