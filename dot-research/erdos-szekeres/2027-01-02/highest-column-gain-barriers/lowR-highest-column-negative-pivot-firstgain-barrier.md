# Low-R W highest-column cap: every negative-tail N label must gain true incoming firstheight

This is a shorter and more general original-sector consequence of the new rank-restoration law. It supersedes the apparent positive R0 final-edge residual in original-N-dual-sandwich-and-highest-cap-reentry-gates.md §4: that apparent case cannot occur because the positive prefix length is already too small. It also gives a much shorter independent proof of the previously established extreme low-R-W d2=1 branch, while extending it to every deficiency.

Use the original actual signed sector a=2,b,d<=1,K>=b+2, B=b-1, true convex maximum<=K, N={c<=b}, R={c=b+1}. Suppose the unique nonwide fullheight b label W lies in R. Assume the highest ordinary height-B high column is complete, with first high label z_B of original c=b+2.

## 1. Actual positive prefix is strictly shorter than b

Every true maximum incoming cap C ending z_B (b+1 edges) must start W, by appending its actual highest negative column and using the low-W anchor threshold zero. No prior high label can precede z_B (a reverse/equal-rank negative edge violates c order, and a positive L edge from a nonwide high into height B creates another height b). The established first-successor gate excludes a first successor of W in N. Therefore C's first successor is an ordinary R label p_j of some actual height j.

The ordinary highest height B cannot have a matched R label if its high column is complete, by the already proved maximal matched-column exclusion. Thus j<=B-1. As W and p_j have equal original c, their actual edge is positive.

Write ell for the length in edges of the complete positive prefix of C, before the first negative edge. The rest is a nonempty negative suffix, since the full cap has b+1 edges but no positive cap can exceed b. Its positive prefix after W starts at p_j and has length ell-1, hence by its true Bheight

    ell-1 <= j <= B-1,    so ell <= B=b-1.

In particular the earlier candidate with only a final single negative edge is impossible: it would require ell=b. This conclusion needs no assumptions on the N hole shape or number of holes.

## 2. The genuine negative tail consists of consecutive original ranks

Let v be the actual pivot at the end of the positive prefix. The chosen incoming cap prefix at v has ell edges. Every following edge of C is C, universally appending. Hence if a longer incoming cap into v existed, appending the unchanged negative suffix would contradict the maximal incoming cardinality b+2 of z_B. Therefore c(v)=ell+1 exactly.

The same replacement fact at every negative-tail vertex shows its original c equals its prefix length plus one. Thus the negative tail contains one actual vertex at each original rank ell+1,...,b+2 consecutively. Since ell<=B, at least one of these vertices lies in N, and the entire block of N vertices in that negative tail has original incoming edge ranks

    ell, ell+1, ..., B.

There are B-ell+1=b-ell such vertices. They are actual consecutive negative edges, not abstract rank labels.

## 3. Every one of these actual N vertices must gain original firstheight

For any vertex u of the negative-tail N block (including its pivot if applicable), suppose I_N(u).first=I_P(u).first. Its chosen prefix in C has exactly this length by section 2. Replace the entire incoming prefix through u by a true maximum N cap ending u; append the untouched actual remaining negative suffix. Every such negative edge universally appends, regardless of the last edge of the replacement. All replacement labels precede or equal u, all tail labels follow u.

The resulting real cap has b+1 edges into z_B, and W is absent: its prefix is entirely N and the suffix occurs after u, whereas W was the first vertex of the original C. It is therefore a genuine W-avoiding maximum cap to z_B, contradiction.

Consequently **every actual N vertex of the stated negative-tail block must have strict original firstheight gain**. This is a stronger and simpler necessary barrier than requiring a specific incomingcup2 witness at first N reentry. It holds independently of how the earlier positive prefix moves between R and N.

## 4. Immediate complete highest-column exclusions

* If d2<=1, the independent sharp square-root rank-restoration upper bound (or the earlier one-vacancy pure-vertical theorem) proves no N label can gain firstheight. The highest complete-column premise is therefore impossible, for any specific N outgoing hole shape and any low deficiency.
* If all ordinary outgoing N holes are one-column, the independent original-N dual sandwich proves that no N label can gain firstheight, for arbitrary many such holes. Thus the highest complete-column premise is impossible throughout that entire family, without a zero-final-height assumption or any R0 exception.

For low W in R, overage at extreme delta=b-1 requires all ordinary high columns to be complete (missing ordinary high slot count <= b-delta-1=0). Hence each of these two entire subfamilies is excluded at the extreme deficiency. In particular this is a much shorter independent proof of lowR-anchor-extreme-deficiency-one-positive-hole-reentry-closure.md, and extends the all-onecolumn result of the earlier sandwich note to remove the residual positive T0->R0 edge altogether.

At d2>=2 the necessary gain condition on every consecutive negative-tail N vertex remains valid and can be combined with the structural transport constraints; no unconditional highest-column exclusion is claimed for arbitrary positive-hole patterns.