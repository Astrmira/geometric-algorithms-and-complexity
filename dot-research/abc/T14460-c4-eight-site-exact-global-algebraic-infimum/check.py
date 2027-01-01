XFREE=(0,3,4,5,6,7);YFREE=(1,2,3,4,5,6)
def inverse(A):
 n=len(A);B=[list(r)+[F(i==j)for j in range(n)]for i,r in enumerate(A)]
 for i in range(n):
  k=next(k for k in range(i,n)if B[k][i]);B[i],B[k]=B[k],B[i];d=B[i][i];B[i]=[x/d for x in B[i]]
  for j in range(n):
   if j==i:continue
   s=B[j][i]
   if s:B[j]=[x-s*y for x,y in zip(B[j],B[i])]
 return [r[n:]for r in B]

def algebraic_inverse_packet(P):
 p=list(map(F,P['kkt_center'][:12]));r=F(P['kkt_radius']);A=[]
 for rec in P['transforms']:
  L=[[F(int(x),int(P['matrix_scale']))for x in row]for row in rec['matrix']];A.append((rec['name'],F(rec['radius']),inverse(L),p,r))
 return A
def algebraic_basin_include(H,J,XP,YP,E):
 X0=(2,4,6,3,5,7,0,1);Y0=(0,2,1,3,4,5,6,7);XY=[]
 for rays,P,base,labels in [(H,tuple(XP),X0,XFREE),(J,tuple(YP),Y0,YFREE)]:
  assert P==base or P==base[::-1];rev=P==base[::-1];V=[]
  for r in rays:
   assert len(r)==7 and all(type(x)==int and x>=0 for x in r)and sum(r)>0
   V.append([F(sum(r[P.index(i):])if rev else sum(r[:P.index(i)]),sum(r))for i in labels])
  assert V;XY.append(V)
 for name,R,I,p,r in E:
  ok=True
  for row in I:
   center=sum(x*y for x,y in zip(row,p));unc=r*sum(abs(a)for a in row);A=[]
   for ax,V in enumerate(XY):
    k=6*ax;u=[sum(row[k+j]*v[j]for j in range(6))for v in V];A.append((min(u),max(u)))
   lo=A[0][0]+A[1][0]-center-unc;hi=A[0][1]+A[1][1]-center+unc
   if lo<-R or hi>R:ok=False;break
  if ok:return name
 return None

def recover_rhs(R,rhs0,ids,source=None,supplied=()):
 """Literal rational solve A^T w=-e_cap. Sparse elimination, deterministic pivot.
 If columns are dependent, exactly the free coordinate values must be supplied."""
 assert ids==sorted(set(ids)) and ids and all(type(i)==int and 0<=i<len(R) for i in ids)
 n=max(max(rhs0)+1,max(j for i in ids for j,_ in R[i][0])+1)
 eqs=[{} for _ in range(n)];rhs=[F(rhs0.get(j,0))for j in range(n)]
 for k,i in enumerate(ids):
  a,b=R[i]
  for j,v in a:eqs[j][k]=F(v)
 E=[(a,b)for a,b in zip(eqs,rhs)if a or b];piv=[];used=set()
 while E:
  h=min(range(len(E)),key=lambda i:(len(E[i][0]),i));a,b=E.pop(h)
  if not a:
   assert b==0;continue
  freqs=Counter(k for d,_ in E for k in d)
  k=min(a,key=lambda k:(freqs[k],-abs(a[k]),k))
  v=a.pop(k);a={j:x/v for j,x in a.items()};b/=v;piv.append((k,a,b));used.add(k)
  J=[]
  for d,c in E:
   if k in d:
    mul=d.pop(k)
    for j,x in a.items():
     t=d.get(j,F(0))-mul*x
     if t:d[j]=t
     elif j in d:del d[j]
    c-=mul*b
   if d or c:J.append((d,c))
  E=J
 free=sorted(set(range(len(ids)))-used)
 if source is not None:
  assert not supplied;x={k:source[k]for k in free}
 else:
  assert [k for k,v in supplied]==free;x={k:F(v)for k,v in supplied}
 for k,a,b in reversed(piv):x[k]=b-sum(v*x[j]for j,v in a.items())
 assert set(x)==set(range(len(ids))) and min(x.values())>0
 if source is not None:assert x==source
 Z=defaultdict(F);value=F(0)
 for k,i in enumerate(ids):
  c,b=R[i];z=x[k];value-=z*F(b,10**6)
  for j,q in c:Z[j]+=z*q
 assert {j:z for j,z in Z.items()if z}=={j:F(z)for j,z in rhs0.items()if z}
 return value,frozenset(R[i]for i in ids),[(k,str(x[k]))for k in free]



def logf(q):
 q=F(q);assert q>0
 a,b=log_int(q.numerator);c,d=log_int(q.denominator);return a-d,b-c
def lb_sum(terms):
 lo=hi=F(0)
 for v,q in terms:
  a,b=logf(q)
  lo+=v*(a if v>=0 else b);hi+=v*(b if v>=0 else a)
 return lo,hi
def original_data(base, M):
 PK=json.loads(read_ref(base,M['flag_packet']));L=[];groups=[]
 for r in M['ordinary_parts']:
  z=json.loads(read_ref(base,r));assert len(z)==r['count'];L.extend(z)
 for i,g in enumerate(M['groups']):
  A=[]
  for r in g['parts']:
   z=json.loads(read_ref(base,r));assert len(z)==r['count'];A.extend(z)
  b=json.loads(read_ref(base,g['branches']));P=g['prefix'];assert len(A)==g['leaves'] and len(b)==g['branches']['count'];groups.append({'P':P,'L':A,'B':b})
 assert len(L)==33 and len(groups)==18;assert sum(len(g['L'])for g in groups)==178
 return PK,L,groups
def setup(PK,PFX):
 m,rel,S=setup_other_rank(PK,4,123);px,py=PFX;br,adj=rg_rows(m,px,py)
 for l,p in [('x',px),('y',py)]:
  g=adj[l][p[0]];br.add((g,0));br.add((Fm((g,-1)),0))
 return m,rel,S, S|br
def interval_rows(m,PFX,path):
 wr=set()
 for ax,p in enumerate(PFX):wr.update(secant_ratio_rows(m,ax,p,path[ax])[0])
 return wr
def exact_target(m,rel,base,PFX,path,caprow,rhs,fx,pp,ids,fr):
 wr=interval_rows(m,PFX,path);B0=base|wr|{caprow}
 E0={tangent_row(rel[i],tuple(w))for i,w in fx};E1={product_row(m,tuple(PFX[0]),tuple(PFX[1]),r)for r in pp}
 assert len(E0)==len(fx) and len(E1)==len(pp)
 R=tuple(sorted(B0|E0|E1));v,_,fr0=recover_rhs(R,rhs,ids,supplied=fr);assert [list(x)for x in fr0]==[list(x)for x in fr]
 return v,len(ids)
def verify_outer(PK,groups,weak,i,rec,G):
 PFX=groups[i]['P'];m,rel,S,_=setup(PK,PFX);D={};B={};Z=set();A={}
 for x in rec['L']:
  assert x[:2]==PFX;P=weighted_path(x[2]);assert P not in D;D[P]=x
 for x in rec['B']:
  P,ax,u,v=x;P=weighted_path(P);u=tuple(u);v=tuple(v);assert P not in B and P not in D and type(ax)==int and ax in (0,1);assert v==(u[2],u[3],u[0],u[1],u[5],u[4]);interval_form(u);B[P]=(ax,u,v)
 for p in rec.get('Z',[]):
  p=weighted_path(p);assert p not in D and p not in B and p not in Z;Z.add(p)
 assert not rec.get('A',[])
 roots=[weighted_path(groups[i]['L'][k][1][2])for k in weak[i]]
 if i==14:roots.remove(weighted_path(groups[14]['L'][21][1][2]))
 q=roots[:];V=set();weights=0;vals=[]
 while q:
  p=q.pop();assert p not in V;V.add(p)
  if p in D:
   w,v=weighted_leaf(m,rel,S,D[p],G,0,1);weights+=w;vals.append(v)
  elif p in Z:
   H=[cut_generators(tuple(r),p[ax])for ax,r in enumerate(PFX)]
   assert any(not K or any(not any(r[j]for r in K)for j in range(7))for K in H)
  else:
   assert p in B,('missing child',i,p);ax,u,v=B[p]
   for cut in (u,v):
    P=list(p);P[ax]=P[ax]+(cut,);q.append(tuple(P))
 assert V==set(D)|set(B)|Z and len(V)==len(roots)+2*len(B)
 print('OUTER GROUP EXACT',i,'roots',len(roots),'leaves',len(D),'branches',len(B),'zeros',len(Z),'weights',weights,'display min',math.exp(float(min(vals))),flush=True)
 return weights,len(D),len(B),len(Z)
def verify_forces(PK,PFX,oldroot,forces,G):
 m,rel,S,base=setup(PK,PFX);T=logf(G)[1];caprow=(((m.cap,1),),-((-T.numerator*10**6)//T.denominator))
 path=weighted_path(oldroot);count=weights=0
 for payload in forces:
  saved,cuts=payload;assert weighted_path(saved)==path and cuts
  new=[list(p)for p in path]
  for rec in cuts:
   ax,cut,fx,pp,ids,fr,*uv=rec;assert type(ax)==int and ax in (0,1);cut=tuple(cut);interval_form(cut)
   a,b,c,d,num,den=cut;P=m.X if ax==0 else m.Y;l='x'if ax==0 else'y'
   ell=Fm((m.mag(l,(P[a],P[b])),1),(m.mag(l,(P[c],P[d])),-1));rhs={j:F(v)for j,v in ell}
   val,k=exact_target(m,rel,base,PFX,path,caprow,rhs,fx,pp,ids,fr);upper=-val
   if uv:assert len(uv)==1 and upper==F(uv[0])
   assert logf(F(num,den))[0]>=upper
   new[ax].append(cut);count+=1;weights+=k
  path=weighted_path(new)
 print('CAP CONDITIONAL FORCES EXACT',len(forces),'stages',count,'cuts',weights,'weights','path lengths',list(map(len,path)),flush=True)
 return path,weights
def joint_data(PK,PFX,path,packet,which):
 m,rel,S,base=setup(PK,PFX);H=[cut_generators(tuple(p),path[ax])for ax,p in enumerate(PFX)];assert all(H)
 X0=(2,4,6,3,5,7,0,1);Y0=(0,2,1,3,4,5,6,7);Pinfo=[(m.X,X0,XFREE,'x'),(m.Y,Y0,YFREE,'y')];ranges=[];forms=[]
 for ax,(P,B,fre,l)in enumerate(Pinfo):
  P=tuple(P);assert P==B or P==B[::-1];rev=P!=B
  for i in fre:
   k=P.index(i);v=[F(sum(r[k:])if rev else sum(r[:k]),sum(r))for r in H[ax]];ranges.append((min(v),max(v)))
   F0=m.mag(l,(P[0],P[-1]));L=m.mag(l,(P[k],P[-1]))if rev else m.mag(l,(P[0],P[k]));R=m.mag(l,(P[0],P[k]))if rev else m.mag(l,(P[k],P[-1]));forms.append((Fm((L,1),(F0,-1)),Fm((R,1),(F0,-1))))
 name,rad,I,P,unc=next(z for z in algebraic_inverse_packet(packet) if z[0]==which);p0=[F(int(x*10**10+F(1,2)),10**10)for x in P]
 return m,rel,base,ranges,forms,rad,I,P,unc,p0
def row_objective(ji,data):
 m,rel,base,ranges,forms,rad,I,P,unc,p0=data;A=I[ji];scale=max(abs(x)for x in A);a=[x/scale for x in A];error=F(0);const=[];E=defaultdict(F)
 for ai,c,(lo,hi),fi,pi in zip(a,p0,ranges,forms,P):
  assert 0<lo<=hi<1
  L,R=fi;u=ai*c*c;v=-ai*(1-c)**2;ur=F(round(u*10**10),10**10);vr=F(round(v*10**10),10**10)
  for j,b in L:E[j]+=ur*b
  for j,b in R:E[j]+=vr*b
  const.extend([(ur,c),(vr,1-c)])
  er=max(abs(lo-c),abs(hi-c));third=2*c*c/min(lo,c)**3+2*(1-c)**2/min(1-hi,1-c)**3
  error+=abs(ai)*(third*er**3/6+abs(c-pi)+unc)
  for dif,x,y in ((u-ur,lo/c,hi/c),(v-vr,(1-hi)/(1-c),(1-lo)/(1-c))):
   a0,b0=logf(x);a1,b1=logf(y);error+=abs(dif)*max(abs(a0),abs(b1))
 ell={k:v for k,v in E.items()if v};clo,chi=lb_sum(const)
 return ell,scale,clo,chi,error,rad
def verify_joint(PK,PFX,path,packet,which,records,G):
 data=joint_data(PK,PFX,path,packet,which);m,rel,base=data[:3];T=logf(G)[1];caprow=(((m.cap,1),),-((-T.numerator*10**6)//T.denominator))
 seen=set();weights=0;maxbound=F(0)
 for ji,sg,fx,pp,ids,fr in records:
  assert type(ji)==int and 0<=ji<12 and sg in (-1,1) and (ji,sg)not in seen;seen.add((ji,sg))
  ell,scale,clo,chi,error,rad=row_objective(ji,data);rhs={j:-sg*w for j,w in ell.items()}
  val,k=exact_target(m,rel,base,PFX,path,caprow,rhs,fx,pp,ids,fr);bound=scale*((-val-clo)if sg<0 else(chi-val))+error*scale
  assert bound<=rad,('outside exact root box',ji,sg,float(bound),float(rad))
  maxbound=max(maxbound,bound);weights+=k
  print('JOINT EXACT',ji,sg,'bound display',float(bound),'radius',float(rad),'weights',k,flush=True)
 assert seen=={(j,s)for j in range(12)for s in (-1,1)}
 print('JOINT ROOT BASIN EXACT',which,'24 support rows','max bound',float(maxbound),'weights',weights,flush=True)
 return weights,maxbound


def check_main():
 import argparse
 from pathlib import Path
 import hashlib,json
 a=argparse.ArgumentParser();a.add_argument('prior');a.add_argument('algebraic');a.add_argument('--mode',choices=('all','partition','outer5','outer14','outer15','joint','prior'),default='all');a.add_argument('--folder',default=str(Path(__file__).resolve().parent));z=a.parse_args()
 folder=Path(z.folder);M=json.loads((folder/'manifest.json').read_text());prior=Path(z.prior);alg=Path(z.algebraic)
 def rawref(D,r):
  assert Path(r['file']).name==r['file'];b=(D/r['file']).read_bytes();assert len(b)==r['bytes'] and hashlib.sha256(b).hexdigest()==r['sha256'],r['file'];return b
 def checkman(D,sha):
  b=(D/'manifest.json').read_bytes();assert hashlib.sha256(b).hexdigest()==sha;return json.loads(b)
 for r in M['files']:rawref(folder,r)
 PM=checkman(prior,M['dependencies']['prior_chart123']);AM=checkman(alg,M['dependencies']['enlarged_basin'])
 src=rawref(prior,PM['checker']);ns={'__name__':'c4_preceding_chart_checker','__file__':str(prior/PM['checker']['file'])};exec(compile(src,ns['__file__'],'exec'),ns)
 globals().update({k:v for k,v in ns.items()if not k.startswith('__')})
 packet=json.loads(rawref(alg,AM['files']['packet.json']));G=F(M['G_up']);assert G==F(24875919123,625000000)
 if z.mode=='prior':verify_folder(prior,'all',None);return
 PK,L,groups=original_data(prior,PM);T=logf(G)[1];assert all(F(x[-1])>T for _,x in L)
 W={i:[j for j,(_,x)in enumerate(g['L'])if F(x[-1])<=T]for i,g in enumerate(groups)};W={i:v for i,v in W.items()if v}
 assert W=={int(i):v for i,v in M['weak'].items()} and sum(map(len,W.values()))==26
 print('EXACT PRIOR PARTITION',json.dumps(W,separators=(',',':')),185,26,flush=True)
 if z.mode=='partition':return
 for i in (5,14,15):
  if z.mode not in ('all','outer'+str(i)):continue
  e=M['outer'][str(i)];rec={'L':[],'B':json.loads(rawref(folder,e['branches'])),'Z':[],'A':[]}
  for ref in e['parts']:rec['L'].extend(json.loads(rawref(folder,ref)))
  assert len(rec['L'])==e['leaves'] and len(rec['B'])==e['branch_count']
  w,l,b,q=verify_outer(PK,groups,W,i,rec,G);assert (w,l,b,q)==(e['weights'],e['leaves'],e['branch_count'],0)
 if z.mode in ('all','joint'):
  forces=[json.loads(rawref(folder,r))for r in M['forces']];assert len(forces)==11
  group=groups[14];path,w=verify_forces(PK,group['P'],group['L'][21][1][2],forces,G);assert list(map(len,path))==[15,13] and w==M['counts']['force_weights']
  R=[]
  for r in M['joint']:R.extend(json.loads(rawref(folder,r)))
  assert len(R)==24;w,v=verify_joint(PK,group['P'],path,packet,'basis',R,G);assert w==M['counts']['joint_weights']
 print('FINAL EXACT PASS',z.mode,flush=True)
if __name__=='__main__':check_main()
