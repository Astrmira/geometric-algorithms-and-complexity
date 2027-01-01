# Uniform top-row gap for minimum cost two; exact D=1 weighted maximum

Assume actual finite GP no-four-cap legal stock, all integer costs t>=2, positive budget D>=1. The usual row scores lambda<=e<=E<=lambda+t yield distinct integer e in each x-ordered same-lambda row. Tail rows lambda>=D have total mass at most one.

Every nonlast member of any same-lambda row has an outgoing type-two edge to its next row member: a type-one edge would force lambda to increase by at least one, impossible. Type two is precisely an edge starting a two-edge cap. Hence v>=2 at every such nonlast member.

For top regular row y=D−1, write distinct increasing offsets d_i=e_i−y>=0, and let n be its cardinality. Every nonlast member has S_i=E_i−t_i<=D−v_i<=D−2, so t_i>=e_i−(D−2)=d_i+1. Minimum cost two also applies. The last member needs only ordinary t>=max(2,d_i). Since distinct offsets in row order satisfy d_i>=i (zero-based), the row mass is bounded by
- 0 if n=0;
- 1/4 if n=1;
- 1/2 if n=2;
- for n>=3, nonlast first two each <=1/4, remaining nonlast i=2,...,n−2 each <=2^(−i−1), and last <=2^(−(n−1)). Their sum is exactly at most 3/4, independently of n.

This argument does not require the top row's last member to be actual final, or any additional condition on the tail. It uses only global cap ranks v and exact same-row type-two fact, so the already established tail bound <=1 remains valid simultaneously.

For each of the other D−1 regular rows, min2 row mass <=1, and is strictly below one for finite support (previous strict-slack theorem). Thus

    W <= D + 3/4     for all D>=1 and min t>=2,
    W <  D + 3/4     when D>=2 and stock finite.

If n_y denotes each earlier regular row's size, the stronger quantitative inequality is W<=D+3/4−Σ_{y=0}^{D−2}f(n_y), where f(n)=1−n/4 up to n=3, then 2^(1−n). Under maximum cost T>=2, W<=D+3/4−(D−1)2^(−T).

Consequently even an approximate mass-preserving normalization of a generic equality stock W=D+1 cannot terminate in any min2 no4cap stock at budget <=D with absolute mass loss less than 1/4. No finite or limiting family of arbitrary high/low clones with D nonincreasing and loss tending to zero can evade this uniform gap.

## Exact D=1 maximum 7/4 is attained

Actual integer points x=0,1,...,6 and y=(975731,782811,163681,774532,197070,199582,525308), all costs two, E=(0,1,1,2,2,2,3), D=1 (thus F=(3,2,2,1,1,1,0)). Exact GP/no-four-cap ranks:
    u=(0,1,1,2,2,2,3),
    v=(2,2,2,1,1,1,0),
    lambda=(0,0,1,0,1,2,3),
    e=E.
All pair H inequalities hold by direct exact check. Top regular row contains indices 0,1,3 with e=(0,1,2), mass 3/4; tail contains four other points, mass one. Total W=7/4. The upper theorem is therefore sharp at D=1, not merely a supremum.

D=0 still admits min2 equality W=1 as in prior fixture. No claim of sharp supremum D+3/4 for D>=2 is made here.

## Mixed sparse-low refinement

For arbitrary integer costs 1<=t<=T (T>=2), temporarily reduce each cost-one point's counted weight from 1/2 to 1/4. The same top-row nonlast rank bound applies; after truncating all counted costs below two, top temporary mass <=3/4, other regular rows' temporary mass <=1−2^(−T), and restore 1/4 for each regular cost-one point. Tail stays <=1. Thus for D>=1,

    W <= D+3/4−(D−1)2^(−T)+N_1,reg/4.

In particular full weighted bound holds for the explicit sparse-low subfamily N_1,reg<=1+4(D−1)2^(−T), stronger than the previous threshold 4D2^(−T). The gap proof for pure min2 and this mixed inequality do not solve unrestricted min-one.
