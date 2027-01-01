# Ambient-rank porosity inverse for finite hard families, and a necessary multithreshold structure for C1

The earlier 305–308 inverses were largely query-relative: they forced shallow actual boundary hits and local outside-stock rank explosions. This packet turns them into a property of a positive proportion of the ENTIRE finite stock at predetermined ambient rank scales, independent of individual queries. The same-stock full-log polynomial-window C1 hypothesis consequently forces one-sided microscopic holes at many separated ambient MASS ranks for a positive proportion of its labels.

All geometry is physical ordinary Euclidean balls/halfspaces. No fixed smooth law, bit precision, or general position is assumed.

## 1. Statements

Fix dimension d>=2, any sequence of distinct actual finite stocks P_N with thresholds k, R=N/k tending to infinity. Suppose a family F of actual ordinary k-heavy ball traces has transversal number at least c_0 R ln R, with fixed c_0>0. Halfspaces may also be included in F. Choose any fixed a in (0,1) and set

    p=ell ln R/k,     m=ceil(k/(ln R)^a),                             (1)

where ell>0 is a sufficiently small fixed constant depending on c_0,d, and all statements are for large R. Let c_d,C_d be the constants in the outside-label bound of 308. With a suitable fixed dimension-only c_1>0 set

    M= floor((c_1/p) exp(p m/C_d)),                                  (2)
    delta=(m/k)^(1/(2d)),     eta=sqrt(delta),                          (3)
    T=C'_d p^(-1)[1+ln(4/eta)],                                     (4)

taking the constant C'_d sufficiently large. As R tends to infinity, m/k tends to zero, pm tends to infinity, 2<=M<=N eventually, and eta tends to zero. For every label x in P_N define its ambient rank radius

    r_x = distance from x to its M-th nearest label of P_N
          (including x and counting equal-distance ties).

Thus r_x>0 and the closed physical neighborhood B(x,r_x) contains at least M stock labels. Define the following property solely of the stock label and its ambient rank scale:

    x belongs to G_k if there exists a unit vector n such that
       # {z in P_N : |z-x|<=r_x, n dot (z-x)>=eta r_x} <= T.         (5)

Then there is c_2=c_2(c_0,d)>0 such that

    |G_k| >= c_2 N                                                   (6)

for all sufficiently large R. In particular these labels have a genuine cap in their ambient rank neighborhood containing at most a fraction

    T/M <= O_d(1+ln(1/eta)) exp(-p m/C_d)                            (7)

of its TOTAL actual stock labels, hence a fraction exponentially small in p m. The cap contains an actual ball of radius r_x/4 centered at x+(r_x/2)n whenever eta<=1/4; that physical ball contains no more than T stock labels. Thus this is a local stock MASS hole, not merely an absence of other hits of a particular query.

There is also the stronger query-wise assertion underlying (6): after deleting all queries hit by one guard of at most c_0 R ln R/4 actual labels, the remaining family is still full-log-hard, and every remaining query has all but an o(1) fraction of its own hits in G_k. At each such hit the same physical direction n can be chosen as the actual query's inward normal there, and its cap count bound (5) holds at EVERY local radius 0<r<=r_x (replacing r_x by r), with the same absolute T.

The constants of the asymptotic statement are uniform over actual stocks/queries with the fixed hardness coefficient c_0. The direction n and actual ambient radius r_x may differ from label to label.

## 2. The actual residual family and the good hit radius

Take the combined strong guard S from 308 with p as in (1). Its size is O_d(pN)=O_d(ell R ln R); choose ell so small that this is <=c_0 R ln R/4. Also p<=1 eventually since tau(F)<=N implies k>=c_0 ln R. All later caps concern only queries missed by this same S. The residual query family F' has hitting number >=3c_0 R ln R/4: any net for it together with S hits F, so the subtraction is valid even if traces overlap.

For a remaining query let H=Q intersect P_N, with |H|>=k and positive physical hit diameter D. For each x in H let rho=rho_m^H(x) be its actual m-th same-hit neighbor radius, with distance ties included. Since m>=2 and stock distinct, rho>0. By covering the entire hit set with O_d(delta^(-d)) spatial cubes of diameter <=delta D, and discarding all hits in cubes with fewer than m hit labels, all but

    O_d(m delta^(-d)) = o(k)

actual hits have

    rho <= delta D.                                                  (8)

This follows exactly as in 309 and does not assume a uniform distribution of hits. The discarded fraction is o(1) uniformly over every remaining query. We call the hits satisfying (8) retained.

The outside-label estimate in 308 section 2 applies at EACH hit x, using its same-hit radius rho. As p m tends to infinity, the enlarged physical neighborhood B(x,C'_d rho) contains more than

    (c_d/p) exp(p m/C_d)

ACTUAL stock labels not in Q. Choose c_1 in (2) smaller than c_d. Since the ambient closed neighborhood thus contains at least M labels, their ambient M-th radius satisfies

    r_x <= C'_d rho.                                                 (9)

This is true for every hit, but the retained hits additionally satisfy (8). The rank M itself is valid for large R: by (1),

    pm = Theta(ln R)^(1-a),
    M/N = exp(O((ln R)^(1-a)))/(ell R ln R) times a fixed constant,

which tends to zero, while M tends to infinity. The rounding and the possibility of many ties in ambient ranks do not affect (9).

For an actual ball Q=B(c,r_Q), all H lie in it, so D<=2r_Q. At a retained hit, (8),(9) yield

    rho/r_Q <=2 delta ->0,
    r_x/r_Q <=2 C'_d delta ->0.                                      (10)

The true inward depth estimate 308 section 3 at same-hit rank m gives t_Q(x)<= (1+o(1))rho, uniformly, because p m tends to infinity. Therefore

    |c-x|/r_Q ->1

uniformly at the retained hits, even if the original query radius tends to zero or infinity. In particular n=(c-x)/|c-x| is well-defined and |c-x|>=3 r_Q/4 for large R. For actual halfspaces use their fixed inward unit normal n directly.

## 3. Front cap is a genuine small-depth-count region of the ambient stock

Let x be a retained hit and consider ANY physical radius 0<r<=r_x. Let z be an actual stock label with

    |z-x|<=r,       n dot (z-x)>=eta r.                               (11)

If Q is a ball, use its true squared power F(y)=|y-c|²-r_Q². The original hit has F(x)<=0. Write w=c-x. By (10) and eta=sqrt(delta), for large R we have r<=eta r_Q/2, independent of the actual query radius. Thus the exact physical power difference gives

    F(z)=F(x)-2 w dot (z-x)+|z-x|²
        <= -2(3r_Q/4) eta r + r²
        <= -r_Q eta r <0.                                           (12)

So z lies strictly inside the actual original Q, even for an open convention. Its actual physical inward depth satisfies

    t_Q(z)= -F(z)/(r_Q+|z-c|) >= eta r/2.                             (13)

For a halfspace (11) directly gives t_Q(z)>=eta r because x is admitted. Thus (13) is valid for both.

Apply the arbitrary-hit-subset clearance statement 308 section 3 (the exact contained-ball comparison from 306 and the simultaneous radial guard of T12825). Let H' be the set of actual stock labels satisfying (11). They are ALL inside Q by (12). If their number is at least two, their positive physical diameter D' is at most 2r. By (13) every one has true inward depth at least (eta/4)D'. The simultaneous depth tail for any hit subset then gives

    |H'| < C'_d p^(-1)[1+ln(4/eta)] = T.                              (14)

If |H'|<=1 the claimed bound holds by enlarging the dimension constant. No assumption about an ambient label being part of the selected subfamily H is needed beyond the actual sign implication (12): all stock labels in that forward cap have been counted.

In particular at r=r_x the retained hit x belongs to G_k by (5), and the same n works for all smaller r. For eta<=1/4 the actual closed ball B(x+(r_x/2)n,r_x/4) is contained in (11), by projection and triangle inequalities: its minimum forward projection is r_x/4 and its maximum distance from x is 3r_x/4. Hence it too has at most T actual stock labels. The ambient ball centered at x contains at least M labels. Dividing and using (2) proves (7) for large R, since integer rounding changes M by at most a fixed factor.

This is a genuine directional void in the TOTAL physical stock at a predetermined ambient rank scale, not just a small hit count in a conveniently chosen query's internal relative coordinates. It may be a low-density cap rather than completely empty, and its direction may vary across labels.

## 4. A positive fraction of the entire stock must exhibit the property

Every remaining actual query has at least (1-o(1))|H|>=k/2 hits in G_k, by sections 2–3. Consequently a strong epsilon-net for ordinary ball/halfspace traces on the SUBSTOCK G_k at absolute threshold ceil(k/2) hits every query in F'. For bounded VC dimension the usual finite strong-net theorem gives size at most

    C_d (|G_k|/k) ln(2+|G_k|/k)                                   (15)

when the substock has at least threshold labels, with the factor two and rounding absorbed in C_d. If the substock were smaller than the threshold, the preceding k-heavy residual query condition would already be impossible. Since F' requires at least 3c_0 R ln R/4 labels, compare (15) and |G_k|<=N to obtain

    3c_0 R ln R/4 <= C_d (|G_k|/N) R ln(2+R).

For large R this implies (6) with a positive constant depending only on c_0,d. Thus the ambient rank porosity is not only a structure on some selected thin query witness. A positive fraction of ALL original stock labels must admit a strongly sparse directional cap at the specified ambient rank scale. The definition of G_k did not involve any query or selected guard; those were only used to prove its large cardinality.

## 5. Same-stock polynomial full-log window forces many ambient mass ranks

Consider now the original motivating C1-type hypothesis: for some fixed b in (0,1/2), c_0>0, the SAME stock P_N has

    tau_k(P_N) >= c_0 (N/k) ln(N/k)
        for EVERY integer k in [N^b, N^(1-b)]                       (16)

along a sequence N tending to infinity. (The argument works as well for a specified sufficiently dense set of thresholds.) Let a in (0,1) be fixed as in (1). Choose a list of thresholds k_j increasing approximately geometrically in logarithmic space:

    L_N=(ln N)^(1-a/2),
    k_j=floor(N^b exp(j L_N)),

taking an initial interior range of j so that rounding retains thresholds in (16), e.g. start at j=1 and stop before the upper endpoint. The number J_N of such thresholds is Theta((ln N)^(a/2)). At every one apply the previously proved result, with uniform constants: all asymptotic estimates above are uniform since throughout this polynomial window ln R lies between fixed positive multiples of ln N, and k tends to infinity uniformly.

The corresponding ambient ranks M_j of (2) are genuinely distinct and strongly separated in MASS. Indeed

    ln M_j = ln k_j - ln(ell ln R_j)
                         + O((ln R_j)^(1-a)) + O(1)
            = ln k_j + o(L_N)                                     (17)

uniformly over this threshold list, because 1-a<1-a/2. In particular consecutive ln M_j differ by at least L_N/2 for large N, and each rank ratio is at least exp(L_N/2). All these ranks lie between N^(b-o(1)) and N^(1-b+o(1)). The rare directions at each rank may refer to different actual query balls, but the property (5) at each rank is independently defined on the SAME stock.

Let deg(x)=number of j such that x belongs to its G_{k_j}. Summing (6) over these thresholds yields

    sum_{x in P_N} deg(x) >= c_2 N J_N.

As 0<=deg(x)<=J_N, at least a fixed positive fraction of all labels have deg(x)>=c_2 J_N/2 (by a simple averaging / split into below and above this threshold). Therefore for a positive fraction of the entire original stock, its ambient neighborhoods exhibit true one-sided MASS porosity at Theta((ln N)^(a/2)) distinct ambient rank levels separated by at least exp((ln N)^(1-a/2)/2) in rank ratio. At each such rank the sparse cap fraction in (7) is, uniformly,

    <= exp(-c_3 (ln N)^(1-a))

for large N, absorbing the logarithmic prefactor in its constant.

This conclusion genuinely uses the same-stock full WINDOW premise, not just one threshold k. Nevertheless rank separations do NOT imply comparable physical-radius separations for arbitrary finite measures: many points can lie at almost the same or even exactly equal distances from a label. The cap direction may also vary across rank levels. We deliberately do not infer a uniform Euclidean scale spacing, fixed inward normal, intrinsic dimension or a free C1 impossibility from this necessary mass-rank structure.

## 6. Scope and interpretation

The theorem combines exact Euclidean power and the simultaneous inner-clearance and local-mass guards, not a new lower bound from a simulated stock. It offers a testable stock-only necessary condition: if at the indicated ambient rank most points are locally deep in every direction, with no extremely sparse forward cap or actual offcenter ball of comparable radius, then a full-log residual family cannot exist at that threshold. At many thresholds the same stock must sustain these rank-mass holes on a common positive fraction of its points. This may help distinguish a truly multiscale hard stock from unrelated single-threshold hard instances.

No new external open-problem solution or unrestricted C1/C2/C3 closure is asserted. Short-bit coordinate restrictions are not needed and are not concluded; converting ambient rank porosity to physical scale/precision obstructions requires additional structure. The finite exact control checks actual physical sphere/halfspace cap powers and inner depths, ambient rank ties and actual contained offcenter balls, the arithmetic rank separation, and the combinatorial positive-fraction incidence argument.
