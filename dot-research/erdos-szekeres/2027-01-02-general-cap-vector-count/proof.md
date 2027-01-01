# General cap-rank vector upper bound and recursive sharp lower construction

For integer B>=1 let a stock have actual outgoing cap rank at most B edges. Put S_B(r)=sum_{k=0}^{min(B,r)} binom(r,k), with S_0(r)=1. All costs below are nonnegative integers. We prove a uniform upper bound on cardinality for arbitrary legal D-tables whose costs are bounded above by r:
[
n\le 1+\sum_{e=0}^{D+r-1}\binom{\min(r,e)+K_e}{K_e},\qquad K_e=\min(B-1,D+r-e).
]
We exhibit actual geometric stocks of size D S_(B-1)(r)+S_B(r) with all costs exactly r. The two expressions agree for B=1,2 and for D=0,1. For general B>=3,D>=2 they need not agree. The exact lower expression is therefore a concrete stronger count conjecture in the general bounded-cap class, reducing to (D+1)2^r when B>=r+1. We do not claim the latter unresolved uniform ETV conclusion. For D=0/1 the familiar unbounded-cap counts are recovered, not newly claimed as external breakthroughs.

## Upper bound via edge cap types
Label an edge i->j by c(i,j), the maximum number of edges of a cap whose first edge is i->j in the actual stock. Thus 1<=c<=B. If consecutive edges h->i and i->j make a strict descent in slope, then the former type is at least c(i,j)+1, by prepending it to a maximal cap from i->j. Therefore a last edge of type <=k cannot descend when followed by an edge of type k.

For each i and 1<=k<=B let e_i^k be the maximum score of any increasing vertex sequence ending at i with last edge type <=k, or the singleton i. Score means number of edges minus costs t_p at internal descent vertices, exactly as in the earlier no-four-cap proof. Put e_i=e_i^B and s_i=e_i-t_i. Then
[
0\le e_i^1\le\cdots\le e_i^B=e_i\le E_i,\qquad s_i\le D-v_i.
]
The upper by E splits the sequence at descents into cups and uses the legal pair recurrence E_j>=E_i+H_ij-1-t_i, exactly as before. In fact only U_ij is needed for it.

If i<j has edge type k, a maximal e_i^k sequence extends without descent; any maximal e_i sequence extends paying at most t_i. Both extensions end in type k. Thus e_j^k>=max(e_i^k,s_i)+1. Set y_i^k=max(e_i^k,s_i), noting y_i^B=e_i. The nondecreasing vector y=(y^1,...,y^B) therefore strictly increases in coordinate k across this edge; all point vectors are distinct.

Since t_i<=r, for fixed e_i=e the first B-1 coordinates belong to the integer interval [max(0,e-r),e] of size min(r,e)+1. For every nonlast point v_i>=1 and e_i<=D+r-1. Moreover an outgoing edge type k has k<=v_i<=D-s_i<=D+r-e. For two different points with the same e the separating coordinate cannot be B, so their first K_e=min(B-1,D+r-e) coordinates differ. This gives injectivity of this prefix among points having that e. A nondecreasing length-K list from m+1 integers has binom(m+K,K) possible values. Summing over the allowed e and adding at most one actual last point proves the formula, with the empty sum allowed.

For B=1 the summands are all one, obtaining D+r+1. For B=2 every K_e=1, obtaining (r+1)D+binom(r+1,2)+1. For D=0 the sum equals S_B(r): when B<=r+1, the initial part e<=r-B+1 sums by hockey-stick to binom(r+1,B); the rest are binom(r,k), k=B-2,...,1, plus the final one. Pascal's identity gives S_B(r). Trivial empty or B=1 cases are immediate; if B>r+1 the full binomial sum is 2^r. For D=1 the formula is identically the D=0 expression at r+1, namely S_B(r+1)=S_B(r)+S_(B-1)(r).

## Recursive actual construction
Start at B=1 with one cup of D+r+1 points, E=u equal to its zero-indexed position, F=D+r-E, t=r. For B>=2 put m=D+r. For each outer group j=0,...,m-1 choose the already constructed B-1 stock with parameters D_inner=0 and R_j=min(r,m-j-1). Let the last outer group m be a singleton. Separate all cross slopes below all within-group slopes, strictly increasing by target group. The exact ranks for arbitrary inner stocks, proved in the separated-group closure note, are
[
u_{outer}=j+u_{inner},\quad v_{outer}=v_{inner}+1\ (j<m),\quad
U_{(i,p),(j,q)}=j-i+u_q,\quad C_{(i,p),(j,q)}=1+v_p
]
for i<j. Set E_(j,p)=j+u_p, F=m-E, t=r. By induction each inner table has E_inner=u and uniform R_j, so u_p+v_p<=R_j, giving F>=v_outer. Within group legality follows from the inner inequality at cost R_j<=r. Across groups the pair condition is exactly r>=u_p+v_p, already true. The last point is immediate. All global cap ranks are <=B.

Arbitrary finite inner stocks can be joined with the stipulated slopes using exact integers: normalize their x/y minima, choose M greater than the largest possible absolute local slope plus 4*4^m+10, shear each local y by M*x, then place the groups as tiny integer-coordinate offsets to scaled centers (4^j,4^(2j)). A sufficiently large common integer scale Q forces every cross slope within 1/100 of its center slope 4^i+4^j. The latter have strict separated target order. Internal slopes remain above all cross slopes, and affine shears preserve internal GP. Mixed triples are strict because they use either internal versus cross slopes, or different cross target groups. The replay implements an explicit Q using the maximum normalized offsets.

Counting groups recursively at D=0 gives S_B(r)=1+sum_{h=0}^{r-1}S_(B-1)(h) by the hockey-stick identity. At arbitrary D the first D groups have R_j=r and the remaining r nonfinal groups have R_j=r-1,...,0, so the total is
[
D S_{B-1}(r)+S_B(r).
]
This completes the asserted lower construction for every B,D,r. No stretchability assumption is needed.

## Controls
The native exact replay verifies 17,994 random legal tables on 2,999 real GP stocks of varied actual cap ranks, including 718,866 pairwise vector-increase checks and 127,908 fixed-e prefix injections. It independently verifies 120 recursive constructions B=1..5,D=0..3,r=0..5, 1,132,910 exact GP triples and 47,196 legal pair conditions. Maximum stock size is 125; coordinates up to 147 decimal digits remain exact integers. It checks the sharp equality of the two expressions whenever B<=2 or D<=1 and exact minimal D on all displayed lower constructions.
