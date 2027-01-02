# Quantitative internal low-grid hole bound via two-source cap prefixes

Extension of one-internal-low-hole-sharp.md to arbitrary many interior vacancies. The theorem proves the unrestricted sharp convex bound for a nontrivial many-hole family and gives an explicit general upper bound for the remaining internal-hole patterns. It does not claim arbitrary deficiency Hall compensation.

## Setup and theorem

Let P be an actual a=2,b,d<=1 sector stock as before, convex size maximum <=K, b>=2,K>=b+2. Define c(p) as maximum ordinary cap size ending p, S={p:c(p)<=b+1}, M=binomial(b+2,2), and let its ordinary outgoing ideal census miss delta types.

Suppose every absent type (j,k) satisfies 2<=k<=j<=b-1. In particular all one-column L_d=(d,0), all Q_d=(d,1), and all full-first-column source A_l=(b,l) are present.

Define H_rows as the set of first coordinates j of absent types, and H_cols as the set of their second coordinates k. Put

    Bad = H_rows union {d: d and d+1 both lie in H_cols}.

Then

    |P| <= M+b(K-b-2) + |Bad|-delta.

In particular if |Bad|<=delta, the desired exact upper bound follows. This includes arbitrarily many holes with no consecutive occupied missing-column indices, as well as patterns whose adjacent-column obstructions are already charged to a missing row. The earlier one-internal-hole theorem is the special delta=1 case.

## Proof

All Q_d and L_d are present, so the ordinary triangle (d,1)->L_d->L_{d-1} is cup (its first-edge cap rank is exactly 1). Its final edge must be B by d1. Every turn of the resulting L_b,...,L_0 chain is cap in S because the one-column ordinary outgoing ideal has cup maximum <=1. Thus each L_d has full-stock Bcap height >=d, and U=L_b has Bcap height b.

All A_l are present; A_b,...,A_0=U is an ordinary cap of length b because all its exact edge cup maxima equal 2, so c(U)=b+1. Any point with c=b+1 is non-wide: a wide point has no C incoming, so its incoming cap of length b would be all B, requiring cup turns into every B successor, and making its outgoing Bcup2 impossible. Thus U has the unique full-stock B ideal (b,0) and precedes and is below every high label, exactly as in one-internal-low-hole-sharp.md.

Consider any d in {0,...,b-1} outside Bad. If d>=1 and column d has no missing type, the usual b-edge cap from A_d along (b,d)...(d,d)...(d,0)=L_d exists, since horizontal row d is also intact. If column d has a missing type, column d+1 is intact by d not in Bad. Use the alternate path

    (b,d+1), ... , (d+1,d+1), (d,d), ... , (d,0).

It has b edges and nondecreasing exact ordinary cup ranks 1 to 1-or-2 to 2, hence is an actual cap. Row d and column d+1 are intact, and all its labels are present. For d=0, column 1 is intact by the hole restriction, so A_1,...,(1,1),(0,0) is an actual b-edge cap. None of these paths includes U, and the source is A_l with l<=d+1.

Therefore every good L_d has c=b+1; it is non-wide and has actual B height h>=d. Together with U these labels occupy an equal-c B row, so all their heights are distinct and no good height is b. This yields b-|Bad| distinct good heights (d ranges from 0 to b-1 and Bad is a subset thereof).

For each good height h, a complete high column h would be a true C-chain starting just after L_d, since all have equal full-stock B ideal (h,0) and larger c ranks. Append this chain to the chosen low b-edge cap, making a genuine K-cap with first point A_l and final top q; U is not included.

If A_l is above U, the triangle A_l,U,q is an actual C-B cup, yielding a convex K+1 polygon. Otherwise A_l->U is B, and A_l must be wide (otherwise prepend it to U's Bcap b). Its incoming ordinary cap of length b-l is supplied by the intact A_b,...,A_l chain; this cap is all B since A_l has no C incoming. As proved in one-internal-low-hole-sharp.md, the prescribed full-stock Bcap(A_l,U) is then <=l: the first turn into U's b-edge Bcap must be cup, so the last incoming edge at A_l must turn cap into U, or else create a four-point cup. Concatenate the incoming cap with the prescribed outgoing cap to bound the length. The case l=b uses the trivial global bound.

U before and below top q can prepend to q's Bcap of length h, giving length h+1. Therefore A_l,U,q must be cup, since a cap turn would force Bcap(A_l,U)>=h+2>l. Again adding U gives an actual convex K+1 polygon, impossible.

Thus every good height excludes a complete high column. There are b high columns and K-b-1 high rows, with at least b-|Bad| vacancies. The high label count is at most b(K-b-2)+|Bad|. Add |S|=M-delta to obtain the theorem.

## Exact limitation

A hole pattern such as (4,2),(5,3) has two missing rows and an additional adjacent-column obstruction d=2, so the displayed elementary estimate may lose one. One cannot infer that the alternate-path argument already proves all patterns, nor that |Bad|<=delta automatically. Simultaneously bypassing neighboring vertical vacancies requires an additional actual-geometric cap-path switch. In particular a nonnested switch from (H,d) to (H-1,d+1) depends on the true x-order of those incomparable types; a down-switch removing cells from both columns can have exact cup rank 2 and then force a cup at the next first-column step when its cap-rank budget is insufficient. These signs cannot be assumed to favor the bypass.
