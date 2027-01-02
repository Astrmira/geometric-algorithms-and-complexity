# Exact paired-crown trim: nonnegative per-third-arc flux, debt identity, and shell budget

Use additive stage scores (a,c,d) with a+c+d=0, pairwise distinct scores at each stage. Roles 0,1,2 are ordinary increasing pairs (a,c), (c,d), (d,a). Unit critical arcs (in,out) represent the wedge input-cut <= in, output-cut >= out. Let A be the complete ordinary0 minimum layer, Z the complete ordinary1 maximum layer, X=A union Z, and B=S minus X. Write V_mix for the actual plane body volume with role chain tables of S minus A, S minus Z, S, respectively. All pair and full volumes here count positive degree cells. The established critical-triple identity applies to different tables on the same score stock by taking zero role weights at the removed labels. In particular V(B)<=V_mix<=V(S).

## 1. Exact two-sided retained-pair debt identity

The minimum-layer trim theorem gives the following correspondence, with the direction of shrink carefully stated. Match each role0 arc of S minus A to the arc of S with identical output C. Its new (after deletion) input u is >= its old (before deletion) input u'. Exactly one old arc is unmatched: the loop m0 at the globally smallest c. By the reflected (a,c)->(-d,-c) minimum-layer theorem for ordinary1 maximum deletion, match each role1 arc of S minus Z to the old arc with identical input C'; its new output v is <= the old output v'. Its only unmatched old arc is the loop m1 at the globally largest c. Thus compared with S, both retained wedges EXPAND upon the deletion. Shared-c pair incidence C<=C' is unaffected.

For any retained adjacent pair, fix its role2 canonical cutoff. Before deletion this is

    D_old=max(v',-u'-C'),      A_old=min(u',-C-v').

After deletion this is

    D_new=max(v,-u-C'),        A_new=min(u,-C-v).

Here D is the smallest eligible role2 input cut and A is the largest role2 output cut, simultaneously realized in the common fixed pair cut region. These formulas follow directly by eliminating c in C<=c<=C', a<=u, d>=v, a+c+d=0. Hence the role2 eligible rectangle expands: D_new<=D_old and A_new>=A_old.

Let R be the number of old full compatible slots with either of the two unmatched loops (take their UNION, not their sum), and G be the sum, over all retained compatible pairs, of L2_S(D_new,A_new)-L2_S(D_old,A_old). Exact counting by the pair gives

    V(S)-V_mix = R-G.

In particular G>=0. Role2 still retaining all S is important here. The stronger universal assertion R-G>=|X| is false. The independently discovered strict GP bank in (a,y) coordinates (scores a,y-a,-y)

    (0,-400),(103,-300),(447,0),(489,-600),
    (993,-100),(1003,-500),(1315,-200),(601,287)

in role r=2 (cyclic shift of symbols) has A={0,1,2,7}, Z={4,5,6,7}, |X|=7, V=9, V_mix=3 with R=8,G=2, and V(B)=1. This is NOT a counterexample to full crown deletion.

## 2. Nonnegative fixed-third-arc flux

The same mixed deficit admits a termwise nonnegative decomposition, unlike R-G. Fix one unchanged role2 arc e=(D,A). For every real common-stage cut c, the optimal simultaneous cut for maximizing roles0/1 under e is

    a(c)=max(A,-D-c),  d(c)=min(D,-A-c).

Indeed one must have a>=A and d<=D; the smallest admissible a maximizes both L0 and L1. Define u(c)=L0_S(a(c),c) and v(c)=L1_S(c,d(c)), and u'(c),v'(c) for the trimmed role0,role1 tables. Then u,u' are increasing inclusive step functions, v,v' decreasing inclusive step functions, u-u', v-v' in {0,1}. All functions have finitely many jumps, u(-infinity)=u'(-infinity)=0 and v(+infinity)=v'(+infinity)=0.

For each c event put du(c)=u(c)-u(c^-), dv(c)=v(c)-v(c^+) and similarly for u',v'. Because the boundary values are inclusive, the old positive pair volume for this fixed e is exactly sum_c du(c) v(c); a new role0 degree becomes available at c, paired with each still-available role1 degree. The same holds after trimming. Finite discrete integration by parts gives

    K_e(S)-K_e(mix)
     = sum_c (u(c)-u'(c)) dv(c)
       + sum_c du'(c) (v(c)-v'(c)).

Each summand is nonnegative. The simultaneous-jump convention is exact: for threshold c=t with both u and v jumps, the product uses the point value of both inclusive functions; summing the indicator t<=c_exit gives the same formula directly. Summing over all unchanged e yields V(S)-V_mix, with no signed cancellation. Equivalently, each actual lost degree pair in a fixed-role2 fiber is counted by a role1 exit at which a role0 degree is lost, or by a retained role0 entry at which a role1 degree is lost, without double counting. These terms give an exact count, not only an upper bound based on the unmatched loops.

The proof can also be read as a sorted-threshold formula: each old role0 arc f satisfying f.in>=A adds a unit u entry at max(f.out,-f.in-D), while each old role1 arc g satisfying g.out<=D adds a unit v exit at min(g.in,-A-g.out). Thus all events require only the ordinary critical arcs, not sampling real cuts.

## 3. Full crown shell budget and necessity of genuine interior terms

Assume B nonempty. Let g_i, p_ij and I denote full axis sizes, positive pair projection cardinalities and the number of positive integer degree cells with every coordinate >=2. Use the earlier exact projection identity V=sum p_ij - sum g_i +1+I. Write Delta as S minus B. At any c, every role0 chain of B with output <=c can prepend an A predecessor in S, and every role1 chain of B with input >=c can append a Z successor in S. The unrestricted other endpoint cuts suffice for pair projection. Thus the whole pair body of B in coordinates 0,1 translated by (1,1) is in the pair body of S. This translated set is disjoint from both full positive axes. It follows that Delta p01 >= g0(S)+g1(S)-1. For each other pair the monotone pair downsets imply Delta p02>=Delta g0+Delta g2 and Delta p12>=Delta g1+Delta g2 by counting only new axis cells. All excesses

    E01=Delta p01-(g0(S)+g1(S)-1),
    E02=Delta p02-Delta g0-Delta g2,
    E12=Delta p12-Delta g1-Delta g2

and Delta I are nonnegative. Exact substitution gives

    V(S)-V(B)=g0(S)+g1(S)-1+Delta g2+Delta I+E01+E02+E12.

If B is empty, use V(B)=0, rather than subtracting a spurious shell constant. This identity gives a rigorous sufficient crown-peel criterion if the explicit right hand side is at least |X|; it does not assert the universal inequality.

A real infinite sharp family shows that the interior term cannot generally be ignored. For k>=3 and M=100k, take k^3 scores

    a=M^2 i-2 M j+h,
    c=M^2 i+M j-2h,
    d=-2 M^2 i+M j+h,

for i,j,h in {1,...,k}. First unequal i means ordinary role0 comparability, then first unequal j role1, then h role2. Hence global g=(k,k,k). The minimum layer A is exactly i=1; Z is exactly j=k, so |X|=2k^2-k. The retained stock B is i=2,...,k and j=1,...,k-1, all h. Its g is (k-1,k-1,k).

Both stocks have actual FULL degree boxes attaining their respective product heights. More generally for an initial or terminal interval of at least two i labels and any successive j range, choose a cutoff just above the largest a on (i_min,j_max), still below some a of (i_min,j_min); choose c strictly between the c values of h=k and h=1 at (i_max,j_min), and set d=-a-c. For j range size at least two, the indicated a inequality has a margin 2M times the j separation. All the role0 roots (one per i) can be chosen at j_min,h=k, the role1 roots in i_max with h=1, and the role2 roots all h in (i_min,j_max). The separation of d scales (i_max-i_min)*M^2 gives strict simultaneous eligibility of these three chains. Therefore V(S)=k^3 and V(B)=k(k-1)^2, giving exactly |X| lost cells. Their shell difference is only 4k-3, all remaining 2k^2-5k+3 loss coming from interior degree cells. The score orders and displayed strict witnesses persist under sufficiently small rational general-position perturbation (avoid finitely many collinearities). This shows a real shell-only crown proof is impossible, without contradicting full crown gain.

## 4. A too-strong pointwise expansion compensation also fails

One might hope that removing all crown roots only from role2 compensates each retained-pair expansion separately, i.e. L2_B(D_new,A_new)<=L2_S(D_old,A_old). This is false. Take the actual integer (a,y) bank

    (96942,63776),(13504,45442),(13717,44809),
    (96680,35285),(10709,52637),(27635,73406),
    (19839,54653),(57642,62191),(78873,45756),
    (25276,95612),(6976,12287).

For r=1, A={0,3,5,9}, Z={0,3,10}, the old matched pair ((4549,-54653),(-44809,96680)) moves to ((34814,-54653),(-44809,13717)). At their respective canonical third-role cutoffs the old full rank is 1 and the new rank of actual B is 2. V(S)=36, V_mix=18, V(B)=14. Thus any universal absorption must use cross-pair transport, the further deletion of Z from role0 and A from role1, or other surplus, rather than a per-expanded-rectangle inequality.

The main universal full-crown inequality remains open. The exact nonnegative decomposition and shell identity above are separate proven results. Their finite controls are not an induction proof.

## Replay

check.js independently enumerates each fixed-third-arc pair relation, computes the two inclusive jump sums and the retained-pair expansion ledger, and checks equality with full compatible-triplet counts. It preserves both explicit negative controls and the exact k=3..6 full-box shell obstruction. No large generated data are necessary.
