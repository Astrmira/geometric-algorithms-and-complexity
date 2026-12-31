"""Self-contained G11 physical sidecar replay: Python 3; use ordinary mode (not -O).
Usage: python3 replay.py [manifest.json] ; independent of numpy, scipy, or proposer.
Inputs share manifest's directory, filenames are relative; core parts concatenate literally.
"""
import base64,lzma,hashlib,json,pathlib,sys
from itertools import chain
if not __debug__:raise RuntimeError("Do not run with -O")
def digest(buf):return hashlib.sha256(buf).hexdigest()
def hole_digest(P):return digest(('\n'.join(sorted(P))+'\n').encode())
def check(c,par,raws,core):
 assert c in (2,3) and par['cl']==c
 parents=set(par['parent_holes']);assert len(parents)==len(par['parent_holes'])
 expected={2:(1534,'065c6241df95547ff6305c962e22a0cb692fbd022a6df0c81a2592a94bab75ae'),3:(2148,'f38a5630dc04d95d84577447dd65d43815dcce539deb0faca3683b3690ae5c5a')}
 assert (len(parents),hole_digest(parents))==expected[c] and par['hole_sha']==expected[c][1]
 assert digest(core.encode())=='be57082a1534b04b82f53125e8d2bee0caab70561beb7763d3ddc36402e962df'
 mark="while True:\n line=sys.stdin.readline()";prefix=core[:core.index(mark,core.index('def pathok(p):'))]
 key=" kind,*arg=c['branches'][path]\n";assert prefix.count(key)==1
 block=" if kind in ('physical_quad_box','physical_gap_cycles','physical_frame_cycles','physical_reciprocal_lift'):\n  children=quad_children(arg) if kind=='physical_quad_box' else {'physical_gap_cycles':gap_children,'physical_frame_cycles':frame_children,'physical_reciprocal_lift':lift_children}[kind](int(c['s']),c['cls'],arg)\n  for i,component in enumerate(children):walk(rows+component,arcs,comps,c,path+'.'+str(i),seenb,seenl)\n  return\n"
 prefix=prefix.replace('def walk(rows,arcs,comps,c,path,seenb,seenl):',HELPER+'\ndef walk(rows,arcs,comps,c,path,seenb,seenl):').replace(key,key+block)
 env={};exec(compile(prefix,'pinned-core-with-physical-rules','exec'),env)
 rows={};sources={}
 for ident,raw in raws:
  for line in raw.splitlines():
   r=json.loads(line);p=r['path'];assert p not in rows and env['pathok'](p) and r['kind'] in ('branch','leaf')
   rows[p]=r;sources[p]=ident
 roi={};anc={};old=par['parent_ancestor_branches'];cuts={}
 for p,r in rows.items():
  v=p
  while v not in parents:
   assert '.' in v and v in rows;v=v.rsplit('.',1)[0]
  assert v in rows
  if rows[v]['kind']=='branch':assert rows[v]['branch'][0] in ('physical_quad_box','physical_gap_cycles','physical_frame_cycles','physical_reciprocal_lift')
  else:assert sources[v]=='breadth-direct' and rows[v]['kind']=='leaf' and p==v
  assert sources[v]==sources[p]
  roi[v]=sources[p];cuts.setdefault(sources[p],set()).add(v)
 for v in roi:
  p=v
  while '.' in p:
   p=p.rsplit('.',1)[0];assert p in old and p not in parents;anc[p]=old[p]
 S=set();L=set();w,base,arcs,comps=env['class_rows'](c)
 assert env['base_digest'](base)==par['base']
 bank={p:r['cert'] for p,r in rows.items() if r['kind']=='leaf'}
 branch=dict(anc);branch.update({p:r['branch'] for p,r in rows.items() if r['kind']=='branch'})
 h=env['CURRENT_HOLES']={}
 env['walk'](env['RowBank'](base),arcs,comps,{'s':str(w),'cls':c,'bank':bank,'branches':branch},'root',S,L)
 assert S==set(branch) and L==set(bank)
 def enclosing(p):
  v=p
  while v not in roi and '.' in v:v=v.rsplit('.',1)[0]
  return v if v in roi else None
 newholes=sorted(p for p in h if enclosing(p))
 rem=(parents-set(roi))|set(newholes)
 assert not (parents & set(newholes)) and len(rem)==len(parents)-len(roi)+len(newholes)
 packet_out={name:{'covered_roots':sorted(R),'remaining_inside':sorted(p for p in newholes if enclosing(p) in R),'whole_roots_closed':sum(all(enclosing(p)!=r for p in newholes) for r in R)} for name,R in cuts.items()}
 return {'class':c,'packets':packet_out,'roots':len(roi),'residual':newholes,'added_leaves':len(L),'added_splits':len(S)-len(anc),'positive_weights':env['terms'],'old_ancestor_branches':len(anc),'remaining':len(rem),'remaining_sha256':hole_digest(rem),'base_sha256':par['base']}
HELPER="from fractions import Fraction as F\nfrom functools import lru_cache\ndef at_lohi(x):\n s=sum((-1)**i*x**(2*i+1)/(2*i+1) for i in range(22));return s,s+x**45/45\na,b=at_lohi(F(1,5));c,d=at_lohi(F(1,239));ten=10**18\npl=F(3141592653589793238,ten);ph=pl+F(1,ten)\nassert pl<16*a-4*d<16*b-4*c<ph\ndef floorF(x):return x.numerator//x.denominator\ndef roundbounds(x,r):\n scale=10**24\n return F(floorF((x-r)*scale),scale),F(-floorF(-(x+r)*scale),scale)\n@lru_cache(None)\ndef cb(t):\n assert 0<t<1\n if t==F(1,2):return F(0),F(0)\n if t>F(1,2):\n  l,h=cb(1-t);return -h,-l\n x=(pl+ph)*t/2;dr=(ph-pl)*t/2\n # Taylor's inequality on the exact rational midpoint, and the Lipschitz\n # error dr for replacing the unknown true angle by that midpoint.\n sin0=sum((-1)**j*x**(2*j+1)/math.factorial(2*j+1) for j in range(15))\n cos0=sum((-1)**j*x**(2*j)/math.factorial(2*j) for j in range(15))\n sl,sh=roundbounds(sin0,dr+x**30/math.factorial(30))\n cl,ch=roundbounds(cos0,dr+x**29/math.factorial(29))\n assert sl>0\n values=[v/h for v in (cl,ch) for h in (sl,sh)]\n return min(values),max(values)\n\ndef quad_children(arg):\n off,sites,wraps,B=arg\n assert type(off)==int and off in (0,28,56) and len(sites)==4 and len(set(sites))==4 and all(type(i)==int and 0<=i<8 for i in sites)\n assert len(wraps)==len(B)==5 and all(type(k)==int and -2<=k<=2 for k in wraps)\n a,b,j,k=sites;arr=[(a,j),(b,j),(a,k),(b,k),(j,k)]\n anchor=label(a,b);bounds=[];rows=[]\n for ij,n,I in zip(arr,wraps,B):\n  lo,hi=map(F,I);assert 0<lo<hi<1;bounds.append((cb(hi)[0],cb(lo)[1]))\n  vv=diff(off+label(*ij),off+anchor);rows.extend((form(vv,times(one0,n-lo)),form(times(vv),times(one0,hi-n))))\n def qc(x):u,v,w,z,t=x;return (v-u)*(t-w)-(z-w)*(t-u)\n val=[qc(x) for x in itertools.product(*bounds)];assert max(val)<0 or min(val)>0\n out=[];prefix=[]\n for row in rows:out.append(prefix+[row]);prefix=prefix+[tuple(-x for x in row)]\n return out\n\ndef gap_children(code,cl,arg):\n # Independent checker: evaluate the summed potential inequalities on each\n # vertex of the physical gap simplex (a unit horizontal cut), not with the\n # proposer's flow LP or its aggregation loop.\n caps,cycles=arg\n assert 1<=len(caps)<=48 and 1<=len(cycles)<=6\n W,vertical,sgn=AT[cl][1][0];assert W==code\n E=list(itertools.combinations(range(8),2));tie=E[vertical];assert tie[1]==tie[0]+1\n G={};out=[];pref=[]\n for frame,edge,side,txt in caps:\n  assert type(frame)==type(edge)==type(side)==int and frame in range(3) and edge in range(28) and edge!=vertical and side in (0,1)\n  z=F(txt);assert type(txt)==str and 0<z<1 and (frame,edge,side) not in G\n  G[frame,edge,side]=z;coord=unit(28*frame+edge)\n  outside=form(times(coord),times(one0,z)) if side else form(coord,times(one0,-z))\n  out.append(pref+[outside]);pref=pref+[tuple(-x for x in outside)]\n cert=[]\n for frame,V,txt in cycles:\n  assert type(frame)==int and frame in range(3) and 2<=len(V)<=8 and len(set(V))==len(V) and all(type(i)==int and i in range(8) for i in V)\n  a=F(txt);assert type(txt)==str and a>0\n  for u,v in zip(V,V[1:]+V[:1]):\n   e=tuple(sorted((u,v)));k=(frame,E.index(e),int(u<v));assert k in G\n   lo,hi=cb(G[k]);cost=-lo if u<v else hi\n   cert.append((k,e,a*cost))\n assert set(G)=={k for k,e,v in cert}\n for cut in range(7):\n  if cut!=tie[0]:\n   assert sum(v for k,(m,n),v in cert if m<=cut<n)<0\n return out\n\ndef frame_children(code,cl,args):\n # Rebuild affine-frame certificate independently, by evaluating its arc\n # sum on each unit frame-scale vector; ignore all solver floating weights.\n J,rows,bank=args\n assert J==sorted(set(J)) and len(J) in [2,3] and all(type(f)==int and 0<=f<3 for f in J)\n W,V,s=AT[cl][1][0];assert W==code and 1<=len(rows)<=18 and 1<=len(bank)<=len(J)\n M={};child=[];pre=[]\n for f,e,k,t in rows:\n  assert all(type(v)==int for v in (f,e,k)) and f in J and 0<=e<28 and e!=V and k in (0,1)\n  key=(f,e,k);assert key not in M and type(t)==str and 0<F(t)<1\n  M[key]=F(t);v=unit(28*f+e)\n  bad=form(times(v),times(one0,F(t))) if k else form(v,times(one0,-F(t)))\n  child.append(pre+[bad]);pre=pre+[tuple(-x for x in bad)]\n terms=[];needed=set()\n for edges,txt in bank:\n  assert type(txt)==str and F(txt)>0 and 2<=len(edges)<=len(J)\n  assert all(len(x)==3 and all(type(k)==int for k in x) for x in edges)\n  origins=[x[0] for x in edges];ends=[x[1] for x in edges];assert origins[1:]+origins[:1]==ends and len(set(origins))==len(origins) and set(origins)<=set(J)\n  for g,f,e in edges:\n   u=(g,e,1);l=(f,e,0);assert u in M and l in M;needed.update((u,l))\n   terms.extend([(g,-F(txt)*cb(M[u])[0]),(f,F(txt)*cb(M[l])[1])])\n assert needed==set(M) and all(sum(v for tag,v in terms if tag==f)<0 for f in J)\n return child\n\ndef lift_domain():\n l,u=F(32403,10000),F(33167,10000);tl,tu=l+1/l,u+1/u;B=(u-1/u)/2\n D=[(-1,0,0,0,1/u),(1,0,0,0,-u),(0,-1,0,0,1/u),(0,1,0,0,-u),(-1,-1,0,0,tl),(1,1,0,0,-tu),(0,0,1,0,-B),(0,0,-1,0,-B)]\n D.extend([(-B,-B,tl,-1,B*tl),(B,B,tu,-1,-B*tu),(B,B,-tu,1,-B*tu),(-B,-B,-tl,1,B*tl)])\n Q=set()\n for j in range(9):\n  t=F(j,8);xx=(1-t*t)/(1+t*t);yy=2*t/(1+t*t)\n  for sx,sy in itertools.product((-1,1),repeat=2):Q.add((sx*xx,sy*yy))\n for r in [l,(l+u)/2,u]:\n  T,R=r+1/r,r-1/r;k=T/R\n  for x,y in sorted(Q):D.append((x-k,-x-k,2*y,0,4/R))\n return D,[(1/u,u),(1/u,u),(-B,B),(-B*tu,B*tu)]\n_MET_D,_MET_BOX=lift_domain()\ndef metrow(f,g,L,U):\n # L = slope lower bound in f; U = slope upper bound in g.\n if (f,g)==(0,1):return (0,L,1,0,-U)\n if (f,g)==(1,0):return (0,-U,-1,0,L)\n if (f,g)==(0,2):return (L,0,-1,0,-U)\n if (f,g)==(2,0):return (-U,0,1,0,L)\n if (f,g)==(1,2):return (L,-U,0,-1,0)\n if (f,g)==(2,1):return (-U,L,0,1,0)\n raise AssertionError\n\ndef lift_children(code,cl,arg):\n assert G0==F(11) and F(32403,10000)**2<F(21,2)<G0<F(33167,10000)**2\n W,et,flag=AT[cl][1][0];assert code==W\n caps,universals,mixed=arg;assert 1<=len(mixed)<=5 and 1<=len(caps)<=10\n C={};pre=[];child=[]\n for f,e,k,t in caps:\n  assert type(f)==type(e)==type(k)==int and f in range(3) and e in range(28) and e!=et and k in (0,1)\n  ix=(f,e,k);assert ix not in C and type(t)==str and 0<F(t)<1;C[ix]=F(t);v=unit(28*f+e)\n  r=form(times(v),times(one0,F(t))) if k else form(v,times(one0,-F(t)))\n  child.append(pre+[r]);pre=pre+[tuple(-z for z in r)]\n vals=[F(0)]*5;use=set();seen=set()\n def add(r,w):\n  assert type(w)==str and F(w)>0\n  for i,value in enumerate(r):vals[i]+=F(w)*value\n for k,w in universals:\n  assert type(k)==int and 0<=k<len(_MET_D) and k not in seen;seen.add(k);add(_MET_D[k],w)\n for f,g,e,w in mixed:\n  assert type(f)==type(g)==type(e)==int and f in range(3) and g in range(3) and f!=g and e in range(28) and e!=et\n  k=(f,e,0);j=(g,e,1);assert k in C and j in C;use.update([k,j])\n  low=-cb(C[k])[1];high=-cb(C[j])[0];add(metrow(f,g,low,high),w)\n assert use==set(C)\n lower=vals[4]+sum(min(vals[i]*a,vals[i]*b) for i,(a,b) in enumerate(_MET_BOX))\n assert lower>0\n return child\n"
def readpacket(d,m):
 b=base64.b64decode(''.join(''.join((d/p).read_text().split()) for p in m['parts']),validate=True);assert len(b)==m['xz_bytes'] and digest(b)==m['xz_sha256']
 raw=lzma.decompress(b);assert len(raw)==m['raw_bytes'] and digest(raw)==m['raw_sha256'];return raw
if __name__=='__main__':
 src=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else 'manifest.json');m=json.loads(src.read_text());d=src.parent
 core=''.join((d/x).read_bytes().decode() for x in m['native_core_parts'])
 allout=[]
 for C in m['classes']:
  par=json.loads(readpacket(d,C['parent_context']));raws=[(v['id'],readpacket(d,v)) for v in C['new_packets']]
  out=check(C['class'],par,raws,core);print(json.dumps(out,sort_keys=True));allout.append(out)
  if 'expected_replay' in C:assert out==C['expected_replay']
 print('G11 partial',sum(r['remaining'] for r in allout),'unknown; no claim at threshold 11.')
