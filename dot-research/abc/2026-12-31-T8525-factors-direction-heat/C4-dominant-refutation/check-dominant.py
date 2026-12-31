# Exact integer-angle physical circle palette and dominant-window packing.
from itertools import combinations

def contains(arc,x,P):
    l,w=arc
    return 0<(x-l)%P<w

def min_stab(arcs,P):
    ends=sorted({x%P for l,w in arcs for x in (l,l+w)})
    best=len(arcs)
    PP=2*P
    doubled=[(2*l,2*w) for l,w in arcs]
    for i,x in enumerate(ends):
        y=ends[i+1] if i+1<len(ends) else ends[0]+P
        cut=(x+y)%PP
        rest=[]
        for l,w in doubled:
            if contains((l,w),cut,PP):continue
            a=(l-cut)%PP
            assert a+w<=PP
            rest.append((a+w,a))
        rest.sort()
        val=1;last=-1
        for b,a in rest:
            if a>=last:
                val+=1;last=b
                if val>=best:break
        best=min(best,val)
    return best

def max_pack(arcs,P):
    cuts={x%P for l,w in arcs for x in (l,l+w)}
    best=0
    for cut in cuts:
        rest=[]
        for l,w in arcs:
            a=(l-cut)%P
            if a+w<=P:rest.append((a+w,a))
        rest.sort()
        val=0;last=-1
        for b,a in rest:
            if a>=last:val+=1;last=b
        best=max(best,val)
    return best

total=0
for m in [4,6,9,12,16,20]:
    R=16;D0=100*m*R**(m-1);P=2*D0
    e=[R**(m-1-i) for i in range(m)]
    anchors=[(D0*i)//m for i in range(m)]
    pts=[]
    for i,a in enumerate(anchors):
        pts.extend([((a-2*e[i])%D0,'L',i),((a+e[i])%D0,'C',i),((a+5*e[i])%D0,'R',i)])
    pts.sort();n=len(pts);V=[];G=[]
    for i,(t,role,group) in enumerate(pts):
        prev=pts[i-1][0] if i else pts[-1][0]-D0
        nxt=pts[i+1][0] if i<n-1 else pts[0][0]+D0
        V.append((prev+t,t+nxt));G.append((t-prev,nxt-t))
        if role=='C':
            # unwrap the anchor into this point's angular turn
            a=anchors[group]
            if t<a:a-=D0
            assert V[-1]==(2*a-e[group],2*a+6*e[group])
        else:
            assert 4*m*(V[-1][1]-V[-1][0])>P
    A=[];J=[];targets=[];grid=[P*i//(4*m) for i in range(4*m)]
    assert P%(4*m)==0
    for i,j in combinations(range(n),2):
        if j==i+1 or (i==0 and j==n-1):continue
        lo=V[i][0]+V[j][0];hi=V[i][1]+V[j][1]
        arc=(lo%P,hi-lo);A.append(arc)
        assert any(contains(arc,u,P) for u in grid)
        si=2*(pts[i][0]+pts[j][0])
        g=max(*G[i],*G[j])
        signed=((si-g)%P,g) if g in (G[i][0],G[j][0]) else (si%P,g)
        J.append(signed)
        if pts[i][1]==pts[j][1]=='C':
            ii,jj=pts[i][2],pts[j][2]
            assert g==4*max(e[ii],e[jj])
            assert signed[0]==si%P
            assert contains(arc,(2*(anchors[ii]+anchors[jj]))%P,P)
            targets.append(signed)
        total+=1
    assert len(targets)==m*(m-1)//2
    targets.sort()
    assert all(l+w<=l1 for (l,w),(l1,w1) in zip(targets,targets[1:]))
    assert targets[-1][0]+targets[-1][1]<=targets[0][0]+P
    exact=min_stab(A,P);packing=max_pack(J,P)
    assert n/2<=exact<=4*m and packing>=len(targets)
    print("m",m,"n",n,"exact E",exact,"exact signed packing",packing,
          "disjoint center windows",len(targets))
print("Exact complete nonadjacent pair grid verifications:",total)
