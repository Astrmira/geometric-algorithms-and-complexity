# Arbitrary degree-two residual graphs have sharp uniform fair energy at a=m/(m+1)

This significantly strengthens star-residual-rigidity-for-reciprocal-complement-ratios.md. It does NOT merely cover the uniform star topology: arbitrary split-to-split adjacency, paths, cycles, repeated edges, and general directed components are allowed. The conclusion is that no such degree-two residual row system can improve the Euclidean uniform energy at these fractions, even without the type spectral cap. Equality asymptotically forces the uniform star architecture itself.

## 1. Scope and statement

Fix integer m≥2, a=m/(m+1), b=1/(m+1), and original mean ratio μ=q+a with integer q≥1. Let

    e0=a(a²+b²)=a³ E(1/a).

Consider any genuine finite-type limiting fair row-one transport bank with q true pure rows per column in every actual table. Remove exactly q such rows per column. Assume:
- every remaining residual row has EXACTLY two positive entries (sum one);
- actual residual column margins lie in [0,1] (not just a potentially above-1 convergent bound), with fixed limiting finite positive-density types, average a;
- the limiting common residual squared energy per column is e (type-average fairness).

No further restriction on which columns are split, their degree, row pairing, cycles, or type covariance is imposed.

**Theorem.** Every such finite-type fair limit has e≤e0. The uniform residual star construction attains e0, so the value in the entire degree-two-row pure-core class is exactly q+e0. Equality forces every positive-density limiting residual margin equal a, and except for vanishing fraction of entries the residual support consists of uniform stars with one split column of degree m and m unsplit columns (each row entries a,b).

Consequently if the full invariant D(q+a)>E(q+a) at a=m/(m+1), as the broader arithmetic-defect strictness conjecture predicts, the improvement must exploit residual rows with at least three positive fragments (or a different nonpure integer-core mechanism). Merely switching the graph of two-fragment rows or using many split-split adjacencies cannot work. This is still NOT a proof of unrestricted equality.

## 2. Orient every actual residual row, injectively assign the large side

View every actual row as an edge between its two distinct column labels (parallel edges allowed). Orient it from the column of its larger entry, a DOMINANT side p≥1/2, to the column of its complementary entry v=1−p≤1/2. A column cannot be dominant in two distinct rows with value >1/2 because its actual residual margin≤1.

Handle exact (1/2,1/2) ties jointly. No vertex incident to a tied row can have an entry >1/2 in a different row (sum would exceed 1). The graph of tied rows on these vertices has maximum degree two, again because each occurrence adds 1/2 to that column. Its components are paths or cycles, including a two-edge parallel cycle. Orient each path consistently along the path and each cycle cyclically. Thus no column is dominant for more than one tie edge or any other dominant edge. Combined all actual rows have one dominant column, each column has at most one outgoing edge. This proof is why the stated actual residual margin≤1 hypothesis is explicit.

Let O be the set of columns with an outgoing edge (one dominant entry), I the other columns (sinks). There are EXACTLY as many outgoing columns as rows, hence limiting fraction |O|/T=a. A vertex in O can also receive arbitrarily many incoming fragments; I vertices receive only incoming fragments. No acyclicity is required.

For each outgoing column i∈O, write its dominant entry p_i=a+x_i with deviation x_i. Its outgoing complementary fragment value is v_i=b−x_i. It is positive and ≤1/2. For EVERY column i define margin deviation y_i=r_i−a and incoming fragment mass s_i=Σ_{j→i} v_j, where j→i denotes actual edges. Then

    if i∈O: r_i=p_i+s_i,  y_i=x_i+s_i;
    if i∈I: r_i=s_i,       y_i=s_i−a.

The incoming list may include many edges and all of these identities are column-label exact. Every outgoing column contributes once as an incoming source to some destination, usually a different label (each row has distinct columns).

## 3. Derive the fair-energy loss identity

Consider any candidate common fair residual e≥e0 (otherwise the upper trivial). Every limiting residual margin r_a≥sqrt(e)≥sqrt(e0) by its square-energy cap r_a², so y_a≥sqrt(e0)−a>−b. The last strict inequality follows e0−(a−b)²=(m²+2m−1)/(m+1)^3>0. Because fixed finite types converge, all actual y_i/b lie in [−1,1] for sufficiently large dimensions (upper from true r_i≤1).

All subsequent sums are per real table, then bank averaged and divided by T; take limiting quantities along subsequences. Actual residual row count/T tends to a. Let S_k be the limiting normalized bank average over O of x_i^k, and T_k the analogous sum over I of y_i^k. Since each outgoing row energy is exactly (a+x)²+(b−x)²,

    e−e0=2(a−b) S_1+2 S_2.                            (Row)

Fairness also implies the normalized weighted column-energy sum W=(1/T)Σ_i y_i E_i tends to zero: within each fixed limiting margin type the energy average tends to the shared e, and Σ y_i/T→0 by overall margin mean. This does NOT require each individual column pattern to achieve e.

Expand W in actual contributions. For i∈O the dominant entry contributes y_i p_i²=x_i(a+x_i)²+s_i p_i². For a sink i∈I with incoming degree ℓ_i≥2 (it cannot have one received fragment because r_i≥sqrt(e0)−o>1/2; no dominant, all received fragments≤1/2), put z_i=(ℓ_i−m)b. Exact mass gives

    y_i=z_i−Σ_{j→i}x_j,
    Σ_{j→i} v_j²=m b²−b z_i+2b y_i+Σ_{j→i}x_j².

For i∈O its incoming square sum instead equals

    Σ_{j→i} v_j²=−ℓ_i b²+2b s_i+Σ_{j→i}x_j².

The limiting mean deviation identity is

    T_1 = −S_1 − lim E_bank Σ_{i∈O}s_i/T.

Since every outgoing x appears once as incoming partner, collect the cubic `S_3` with all incoming `Σ y_i x_j²`. Using m b²=a b, a²−m b²=a(a−b), the weighted fair equation W→0 becomes

    0=a(a−b) S_1+2a S_2
       + lim E_bank (1/T) [
           Σ_edges(j→i) x_j²(x_j+y_i)
           +Σ_{i∈I} b(2y_i²−y_i z_i)
           +Σ_{i∈O}( s_i(p_i²−a b)+y_i(−ℓ_i b²+2b s_i) )
         ].

All quantities bounded normalized: deviations bounded, total incoming fragments equals row count O(T), all degree-linear terms hence O(T). One can extract subsequences if needed, and exact finite deviations of the row ratio create only o(1).

Multiply by 2/a and eliminate Row. The complete global loss is

    e−e0 = −(2/a) lim E_bank (1/T) Σ_i Q_i,             (Loss)

where

    for i∈I:
      Q_i = Σ_{j→i} x_j²(a+y_i+x_j)+b(2y_i²−y_i z_i);

    for i∈O:
      Q_i = Σ_{j→i} x_j²(a+y_i+x_j)
               +s_i(p_i²−ab)+y_i(−ℓ_i b²+2b s_i).

These are local actual graph quantities; no type spectral covariance appears. We will show all Q_i nonnegative in the true allowed parameter ranges, and explain equality.

## 4. Sink-column loss is nonnegative for arbitrary incoming degrees

Fix i∈I, write y=y_i, ℓ=ℓ_i≥2, t=y/b∈[−1,1], h=ℓ−m, z=h b. All incoming x_j=p_j−a≥1/2−a. Hence

    a+y+x_j≥1/2+y=b[(m+1)/2+t]=b C,
    C=(m+1)/2+t≥(m−1)/2>0.

By Cauchy and exact Σx_j=z−y=b(h−t),

    Q_i/b³ ≥ C (h−t)²/(m+h) + 2t²−t h.               (Sink)

This uses the actual large-side threshold 1/2 and avoids the stronger convexity assumption of the star-only proof; outgoing partner deviations may differ from their own full margin deviations.

Prove Sink nonnegative:
- If 2t²−t h≥0, immediate, and both terms can vanish only h=t=0.
- If h>2t>0, write X=h/t. Divide by t² and multiply by positive ℓ=m+tX. The resulting quadratic is

      [(m+1)/2] X²−(2m+1)X+[(5m+1)/2+t].

  Its discriminant equals `−m²−2m−2t(m+1)<0`, positive leading coefficient, so strictly positive for all real X.
- If h<2t<0, put H=−h>0, v=−t∈(0,1], X=H/v. Now ℓ=m−vX>0. The same simplification yields

      [(m+1)/2] X²−(2m+1)X+[(5m+1)/2−v],

  discriminant `−m²−2m+2v(m+1)≤2−m²<0` for m≥2. Thus strictly positive.

These are all possibilities. Therefore Q_i≥0. Equality forces h=t=0 and all x_j=0: when h=t=0 the last term vanishes, and the first exact sum has strictly positive factors≥bC unless each x_j=0. This is the uniform sink of degree m.

For later tail control consider ℓ≥10(m+1). Then (h−t)/ℓ≥9/10. If t≥0, C≥(m+1)/2≥3/2, while 2t²−t h≥−ℓ. Thus Sink gives Q_i/b³≥(81/100·3/2−1)ℓ≥ℓ/5. If t<0 the last term nonnegative because h>0, and C≥(m−1)/2≥1/2, giving at least (81/200)ℓ≥ℓ/5. Hence large-degree sink loss is uniformly proportional to its incoming count, not merely its column count.

## 5. An outgoing column with ANY incoming fragment has strictly positive loss

Fix i∈O with dominant p=p_i≥1/2, incoming mass s, y=p+s−a. For each incoming fragment v=b−x_j∈(0,1/2], use a+y+x_j = r_i+b−v and split its contribution in Q_i as

    (b−v)²(r_i+b−v) + y(−b²+2b v) + v(p²−ab).

Since −b²+2b v=v²−(b−v)² and r_i−y=a, this simplifies EXACTLY to

    (b−v)²(1−v) + y v² + v(p²−ab).                    (Interior)

Now y=p+s−a≥p+v−a because s≥v. Substituting this lower for y and expanding yields

    Interior ≥ b²+(p²−3b)v+(p+3b)v²
              ≥ b²+(1/4−3b)v+(1/2+3b)v²
              = P_b(v),

using p≥1/2 and v≥0. This quadratic is STRICTLY positive for every v∈[0,1/2] and b=1/(m+1)∈(0,1/3]:
- If b≤1/12, coefficients nonnegative, constant b²>0.
- Otherwise its discriminant is

      Δ(b)=1/16−(3/2)b+7b²−12b³.

  At b=1/12, Δ=−1/48, and derivative −3/2+14b−36b² is strictly negative for every real b (negative discriminant 14²−4·36·(3/2)=−20, negative leading coefficient). Thus Δ<0 for b>1/12, positive leading coefficient. This proves positivity on all real v, in particular the required interval.

For fixed m, the minimum of P_b(v) over v∈[0,1/2] is a positive constant. Summing Interior over actual incoming edges proves Q_i≥0, with Q_i strictly positive proportional to incoming edge COUNT if there is any. If i has no incoming fragments (genuine unsplit leaf), Q_i=0 by its definition. Thus directed internal paths and cycles cannot carry a hidden zero-loss mode, however small individual incoming masses are.

## 6. Conclude exact value and graph rigidity

All Q_i nonnegative for sufficiently large actual dimensions under the stated margin cap and e≥e0. The previous exact fair limiting identity Loss gives e≤e0. If equality holds, normalized total Q sum→0.

The positive uniform per-incoming loss for outgoing columns implies the total number of edges ending at outgoing columns is o(T). Thus the number of outgoing columns which are not genuinely unsplit is o(T). The large sink degree bound implies total incoming partner count over sinks of degree≥10(m+1) is o(T), not just their number.

For the remaining bounded-degree sinks, neglect patterns with any outgoing-but-not-unsplit partner: their count is also o(T), because every such partner has exactly one outgoing edge. Then all remaining partner outgoing deviations x_j equal their actual fixed margin deviations y_j. There are finitely many fixed limiting types and bounded partner tuple lengths. Each limiting sink configuration has nonnegative Q, with zero only the uniformly margined degree-m sink and uniform partners. Any other limiting tuple has a strictly positive Q by the previous proof; since moment sum tends zero and margin limits converge, the normalized count of all such nonuniform/bad bounded-degree tuples tends to zero. Consequently every positive-density nonuniform limiting margin type is impossible: each column is either a sink or an outgoing partner, and exceptions have vanishing T fraction (large-degree tails controlled by total partner count). Similarly all but o(T) residual rows are edges of uniform stars with degree-m sinks and m truly unsplit leaves, up to converging margins.

The uniform star construction at a=m/(m+1) is a true row-one stock whenever T divisible by m+1: aT unsplit columns each margin a, bT split columns each split into m pieces b, each matched to one unsplit column and summed row (a,b)=1. Symmetrize across its single margin type to obtain fair residual energy a(a²+b²)=e0. Add the q pure rows. Thus the sharp value q+e0 is actually attained in the specified degree-two residual class. The conclusion remains scoped to pure integer rows and actual residual column margins≤1; nonpure core or rows with three or more positive residual pieces can escape this analysis, so unrestricted D at these fractions remains genuinely open.