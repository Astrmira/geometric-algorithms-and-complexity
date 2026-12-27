#!/usr/bin/env python3
# Read-only fixed N40320 exact post-chart structural projection and full enumeration.
# Usage: python replay.py RAW_JSON MANIFEST_JSON
# Manifest's named type/map fragments must be sibling files. No files written.
# Fixed raw SHA, fixed first-min Gray profile, fixed private-bit tie, fixed overfull trim.
import sys,json,hashlib,collections,pathlib

rawpath=pathlib.Path(sys.argv[1])
manifestpath=pathlib.Path(sys.argv[2])
raw=rawpath.read_bytes()
sha=hashlib.sha256(raw).hexdigest()
assert sha=="245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e"
stock=json.loads(raw)
N=stock["N"]; rows=stock["rows"]
assert N==40320 and len(rows)==N
assert all(len(r)==3 and len(set(r))==3 for r in rows)
assert len(set(tuple(sorted(r)) for r in rows))==N
deg=collections.Counter(v for r in rows for v in r)
assert set(deg)==set(range(N)) and all(v==3 for v in deg.values())

man=json.loads(manifestpath.read_bytes())
def parts(which):
    ans=[]
    for rec in man[which]:
        b=(manifestpath.parent/rec["name"]).read_bytes()
        assert hashlib.sha256(b).hexdigest()==rec["sha256"]
        part=json.loads(b); assert len(part)==rec["count"]
        ans.extend(part)
    return ans
types=parts("type_parts"); mp=parts("map_parts")
assert len(types)==632 and len(mp)==N and len(set(tuple(t) for t in types))==len(types)
assert all(0<=t<len(types) for t in mp)
hist=collections.Counter(tuple(sorted(mp[v] for v in r)) for r in rows)
assert sum(hist.values())==N and len(hist)==324

def bits(x):
    while x:
        a=x&-x; yield a.bit_length()-1; x^=a

def rank(vectors):
    B={}
    for x in vectors:
        while x:
            i=x.bit_length()-1
            if i not in B:B[i]=x;break
            x^=B[i]
    return len(B)

def coords(vectors):
    B={}; cc=[]; d=0
    for x in vectors:
        y=x; c=0
        while y:
            i=y.bit_length()-1
            if i not in B:break
            p,a=B[i]; y^=p; c^=a
        if y:
            v=1<<d; d+=1
            B[y.bit_length()-1]=(y,c^v); cc.append(v)
        else:cc.append(c)
    return d,cc

def rr(eqs,dim):
    B={}
    rhs=1<<dim; mask=rhs-1
    for x in eqs:
        for i in sorted(B,reverse=True):
            if (x>>i)&1:x^=B[i]
        n=x&mask
        if not n:
            if x&rhs:return None
            continue
        i=n.bit_length()-1
        for j,p in list(B.items()):
            if (p>>i)&1:B[j]=p^x
        B[i]=x
    piv=sorted(B,reverse=True)
    assert all(((B[j]>>i)&1)==(i==j) for i in piv for j in piv)
    return B

def rrtup(eqs,dim):
    B=rr(eqs,dim)
    return None if B is None else tuple(B[i] for i in sorted(B,reverse=True))

d,f=coords(int(t[0],16) for t in types)
off=[int(t[1]) for t in types]
assert d==307
rhs=1<<d; mask=rhs-1
assert all((f[a]^f[b]^f[c])==0 and (off[a]^off[b]^off[c])==1 for a,b,c in hist)
def defecteq(a,b):
    return rrtup([f[a]^(rhs if not off[a] else 0),
                  f[b]^(rhs if not off[b] else 0)],d)

# First-seen order in sorted actual signed-type row triples, to match fixed enumeration.
defs=[]; bykey={}; weights=[]; identgood=0
for (a,b,c),w in sorted(hist.items()):
    e=defecteq(a,b)
    assert e==defecteq(b,a)==defecteq(a,c)==defecteq(b,c)
    if e is None:
        identgood+=w; continue
    if e not in bykey:
        bykey[e]=len(defs); defs.append(e);weights.append(0)
    weights[bykey[e]]+=w
assert len(defs)==224 and identgood==24192
assert all(len(e)==2 for e in defs)
plane=[([z&mask for z in e],[int(bool(z&rhs)) for z in e]) for e in defs]

# Finest active plane-joined components.
pd,pc=coords(a for P,v in plane for a in P)
assert pd==259
pa=list(range(pd))
def root(i):
    while pa[i]!=i:
        pa[i]=pa[pa[i]];i=pa[i]
    return i
def join(i,j):
    i,j=root(i),root(j)
    if i!=j:pa[i]=j
for i in range(0,len(pc),2):
    a=list(bits(pc[i]|pc[i+1]))
    for j in a[1:]:join(a[0],j)
cdim=collections.Counter(root(i) for i in range(pd))
groups=collections.defaultdict(list)
for i in range(len(plane)):
    groups[root(next(bits(pc[2*i]|pc[2*i+1])))].append(i)
giant=next(v for k,v in groups.items() if cdim[k]==115)
assert len(giant)==128 and sum(weights[i] for i in giant)==9216
assert len(groups)==49

# Exact three normal-line plane relations and forbidden homogeneous values.
normals=[]; lineid={}; uses=collections.defaultdict(list); grow=[]
for idx in giant:
    (a,b),(u,v)=plane[idx]
    ls=[]
    for z,val in [(a,u),(b,v),(a^b,u^v)]:
        if z not in lineid:
            lineid[z]=len(normals);normals.append(z)
        j=lineid[z];ls.append(j);uses[j].append((idx,val))
    grow.append((idx,ls,[u,v,u^v],weights[idx]))
assert len(normals)==243 and rank(normals)==115
allrels=[sum(1<<j for j in ls) for _,ls,v,w in grow]
assert rank(allrels)==128 and len(normals)-rank(allrels)==rank(normals)
assert all(normals[ls[0]]^normals[ls[1]]^normals[ls[2]]==0 for _,ls,v,w in grow)
assert collections.Counter(map(len,uses.values()))=={1:192,3:48,16:3}

private=[]; residual=[]
for row in grow:
    idx,ls,v,w=row
    cnt=sum(len(uses[j])==1 for j in ls)
    if cnt==0:residual.append(row)
    elif cnt==2:private.append(row)
    else:raise AssertionError("unexpected private-line count")
assert len(residual)==32 and len(private)==96
shared=sorted(set(j for _,ls,v,w in residual for j in ls))
assert len(shared)==51
sid={x:i for i,x in enumerate(shared)}
R=rr([sum(1<<sid[j] for j in ls) for _,ls,v,w in residual],len(shared))
assert len(R)==32
free=[i for i in range(len(shared)) if i not in R]
assert len(free)==19
basis=[]
for k in free:
    basis.append((1<<k)|sum(1<<p for p,row in R.items() if (row>>k)&1))

# Private rows ALWAYS have an exact extension at either shared-line value.
privateinfo=[]
private_cases=0
for idx,ls,forbid,w in private:
    js=[j for j,i in enumerate(ls) if i in sid]
    assert len(js)==1
    j=js[0]; other=[i for i in range(3) if i!=j]
    assert all(len(uses[ls[i]])==1 for i in other)
    for s in range(2):
        count=0
        for t in range(2):
            z=[0,0,0]; z[j]=s;z[other[0]]=t;z[other[1]]=s^t
            if z!=forbid:count+=1
        assert count==(1 if s==forbid[j] else 2)
        private_cases+=1
    privateinfo.append((idx,ls,forbid,j,other,sid[ls[j]]))
assert private_cases==192
tests=[]
for idx,ls,v,w in residual:
    mask_r=sum(1<<sid[j] for j in ls)
    value=sum((1<<sid[j])*b for j,b in zip(ls,v))
    tests.append((mask_r,value,w))
assert all(w==72 for m,v,w in tests)

# Exactly one complete fixed Gray-order enumeration, every 19-bit input.
z=0; minQ=N+1; opt_profiles=0; opt_giant=0
exact_profiles=0; exact_giant=0
best=None; best_index=None; H=collections.Counter()
for a in range(1<<len(free)):
    if a:z^=basis[(a&-a).bit_length()-1]
    cost=sum(w for mask_r,val,w in tests if z&mask_r==val)
    H[cost]+=1
    if cost<=minQ or cost==0:
        fcnt=sum(((z>>spos)&1)!=forbid[j] for _,ls,forbid,j,other,spos in privateinfo)
        ext=1<<fcnt
        if cost<minQ:
            minQ=cost;opt_profiles=0;opt_giant=0;best=z;best_index=a
        if cost==minQ:opt_profiles+=1;opt_giant+=ext
        if cost==0:exact_profiles+=1;exact_giant+=ext
assert sum(H.values())==(1<<19)
assert exact_profiles==0 and minQ==72 and opt_profiles==576
assert opt_giant==10625324586456701730816
assert best_index==33570 and best==int("3fb0e1f015cd3",16)
assert sorted(H.items())==[(72,576),(144,4512),(216,14832),(288,30072),(360,48208),(432,64560),(504,72672),(576,74248),(648,65520),(720,53664),(792,38880),(864,25872),(936,15600),(1008,8336),(1080,4128),(1152,1704),(1224,656),(1296,192),(1368,48),(1440,8)]

# Genuine giant backfill, first feasible private bit 0 then 1.
zval={j:(best>>sid[j])&1 for j in shared}
for idx,ls,forbid,j,other,spos in privateinfo:
    for t in range(2):
        z=[0,0,0];z[j]=zval[ls[j]]
        z[other[0]]=t;z[other[1]]=z[j]^t
        if z!=forbid:break
    else:raise AssertionError("private fail")
    for i,l in enumerate(ls):
        assert l not in zval or zval[l]==z[i]
        zval[l]=z[i]
assert len(zval)==243
giant_bad=[]
for idx,ls,v,w in grow:
    z=[zval[j] for j in ls]; assert z[0]^z[1]^z[2]==0
    if z==v:giant_bad.append(idx)
assert giant_bad==[121]
pins=[f^(rhs if zval[j] else 0) for j,f in enumerate(normals)]

# Independent small actual plane components, exact all 8 local evaluations each.
small_count=0; small_ways=1; smallhist=collections.Counter()
for k,g in groups.items():
    if g is giant:continue
    assert cdim[k]==3 and len(g)==2
    vs=[a for i in g for a in plane[i][0]]
    sd,sc=coords(vs);assert sd==3
    good=0; first=None
    for a in range(8):
        z=[(f&a).bit_count()%2 for f in sc]
        if all(z[2*j:2*j+2]!=plane[i][1] for j,i in enumerate(g)):
            good+=1
            if first is None:first=z
    assert first is not None
    for v,t in zip(vs,first):pins.append(v^(rhs if t else 0))
    small_ways*=good;smallhist[good]+=1;small_count+=1
assert small_count==48 and smallhist=={4:48}
assert small_ways==2**96

# Lift all line values into actual observed 307-dimensional affine chart.
B=rr(pins,d);assert B is not None and len(B)==259
# Fixed free bits zero: pivot coordinates are RHS in canonical RREF.
t=sum(1<<i for i,row in B.items() if row&rhs)
assert all(((a&mask&t).bit_count()%2)==bool(a&rhs) for a in pins)
assert t==int("d0a00700c04615048c68271e8378384c12d4613e846ad210828a184464c261d25c8065d5",16)
typebits=[(a&t).bit_count()%2 ^ b for a,b in zip(f,off)]
word=[typebits[j] for j in mp]
def counts(x):return [sum(x[j] for j in r) for r in rows]
def info(x,k):
    return dict(W=sum(x),Q3=k.count(3),B_abs_rows=sum(a!=1 for a in k),
        F_abs=sum(abs(a-1) for a in k),D_par=sum(a%2==0 for a in k),
        rowcounts=dict(collections.Counter(k)),
        sha256_bytebits=hashlib.sha256(bytes(x)).hexdigest())
k=counts(word); before=info(word,k)
assert before['W']==13488 and before['Q3']==72 and before['D_par']==0
assert before['rowcounts']=={1:40248,3:72}
assert before['sha256_bytebits']=='fb1ecaef0e600fed6011e78f61dc6c3668e60d96568f7efbca751d3b7a10cfd3'
full_ways=opt_giant*small_ways*(1<<(d-len(B)))
assert full_ways==236952656254253670070315562288258472717513964651235500322199699456

# Fixed legal trim (not optimized): first overfull actual row, smallest selected ID.
inc=[[] for _ in word]
for i,row in enumerate(rows):
    for v in row:inc[v].append(i)
removed=[]
for _ in range(sum(word)-N//3):
    i=next(i for i,k0 in enumerate(k) if k0>1)
    v=min(v for v in rows[i] if word[v])
    word[v]=0;removed.append(v)
    for j in inc[v]:k[j]-=1
assert k==counts(word)
after=info(word,k)
assert after['W']==13440 and after['D_par']==96
assert after['rowcounts']=={0:96,1:40176,3:48}
assert after['sha256_bytebits']=='31971e52d995b29fd096bb19987871c541b7e4eee61acfd1d37a800739418fb9'
print(json.dumps(dict(raw_sha256=sha,observed_dim=d,active_dim=pd,giant_dim=115,
    all_line_relations_rank=rank(allrels),shared_lines=len(shared),residual_rank=len(R),
    residual_free=len(free),private_cases=private_cases,residual_hist=sorted(H.items()),
    exact_shared=exact_profiles,exact_giant=exact_giant,min_physical_Q=minQ,
    min_shared_profiles=opt_profiles,min_giant_assignments=opt_giant,
    first_min_gray_index=best_index,best_shared_bits=hex(best),
    small_good_assignment_hist=smallhist,radical_dim=d-len(B),
    full_optimal_chart_assignments=full_ways,before=before,after=after,removed_ids=removed),
    sort_keys=True))
