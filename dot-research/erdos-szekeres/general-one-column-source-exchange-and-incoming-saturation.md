# Genuine first-column source exchange and low-ladder incoming saturation

Further arbitrary-b elementary tools. All rank types in this note are ordinary outgoing ideals of the actual restricted stock N unless otherwise marked.

Let B=b-1, N={c<=b} in the original signed a=2,b,d<=1 stock. It has ordinary cap bound B edges and cup bound two. Assume all its one-column types L_d=(d,0), d=0,...,B, and all its second-height-one types Q_d=(d,1), d=1,...,B, are occupied. Write A0=L_B and A1=Q_B. No assumptions about the remaining types are made in the source exchange section.

## 1. Actual maximal N caps from A0 always have an earlier source

Let a genuine B-edge N cap start at A0 and end at p. If its last point is not L0, then it contains a positive-second-height type. Indeed if the whole cap were one-column, its B+1 distinct labels would exhaust the one-column ladder and must end at L0.

Take the first positive-second-height label p_t on this cap, where p_0=A0. Every earlier label p_i is necessarily L_(B-i). To see this by induction, its one-column outgoing cap maximum is B-i; the required remaining cap from p_(i+1) has B-i-1 edges. The incoming edge to p_(i+1) has outgoing cup rank 1 (its source's ideal has only one column), hence universally prepends the latter's ordinary caps. This proves that the first coordinate of p_(i+1)'s outgoing ideal is exactly B-i-1. At the first positive-second step it is exactly B-t.

Now replace p_0,...,p_(t-1) by the occupied corridor

    Q_B,Q_(B-1),...,Q_(B-t+1).

All replacements are in their nested actual order. Each Q_(B-i) precedes the original L_(B-i) by strict inclusion, so the last replacement precedes p_t; it also precedes every following original cap label. The internal corridor edges have exact prescribed-first-edge cup rank one. Since p_t has positive second coordinate, the final bridge Q_(B-t+1)->p_t likewise has exact ordinary outgoing cup rank one: the only possible difference cell is in column one, at height B-t+1. Thus every joining turn into the unchanged original suffix is cap. The replacement is a genuine B-edge cap from A1 to the same endpoint, which preserves all original edges after the first positive-second-height label.

If the first positive-second-height label is itself the endpoint, this still proves the source replacement, though it need not preserve the prescribed last edge. If the endpoint is L0 with no such label, use the genuine alternate nested cap Q_B,Q_(B-1),...,Q_1,L0 instead, whose last edge has outgoing cup rank 1 or 2 and all preceding edges rank one.

It follows that every genuine maximal N cap starting A0 can be replaced by a genuine maximal N cap starting A1 with the same endpoint. Moreover, when the original endpoint was any one-column L_d with d>0, the original final edge is preserved; a positive-second-height first crossing point cannot be that endpoint. This is a true path surgery, not a claim about arbitrary replacements of rank types.

## 2. Ordinary incoming saturation below a single internal hole

Assume now precisely one missing ordinary N outgoing type (j,k), 2<=k<=j<=B-1. From general-single-interior-N-hole-prefix-gates.md §1 we know, for each d!=j,

    I_N(L_d)=(B,B-d), c_P(L_d)=b, d<=h_P(L_d)<=d+1.

The full incoming second height at L_d lies between B-d and b-d, using the exact ordinary-incoming/B-outgoing complement and its real outgoing B ladder. For d=0 it equals B, since the first height equals B.

In fact the full incoming ideal **stays exactly I_N(L_d)** for all d<j. Induct on d. If its second height at d increased by one, then the actual full complement-rotated incoming type in [2]x[b] of L_d would be (d,1). By the induction hypothesis that is exactly the full dual incoming type of L_(d-1), contradicting injectivity. Thus there is no increase. The same induction continues through any consecutive run for which the actual N incoming identity is established; if the exceptional L_j also has a B-edge N prefix, its one-column B suffix and the Q witnesses give that same identity, so every L_d then retains both full incoming coordinates.

No such invariance beyond the exceptional gap is assumed if L_j lacks a B-edge prefix.

## 3. Earliest true low row source via a later low ladder label

Suppose the original low R row has all b ordinary actual heights 0,...,b-1, no high fullheight, and the height-(b-1) high column is complete. Its earliest low match R_(b-1) has no high predecessor (a positive incoming edge from a nonwide high would prepend its height-(b-1) Bcap and make a high fullheight; a negative one would contradict caprank). Every maximal cap to R_(b-1) thus has its first B edges inside N. Also A0=L_B precedes R_(b-1) because a reverse edge cannot be C by caprank, nor B from its nonwide source of height b-1 to the later L_B height>=B.

For any h satisfying 1<=h<=j, if L_(h-1) follows R_h, then I_P(R_h)'s second height is <=b-h-1, by the exact incoming rank separation of R_h->L_(h-1) and section 2. Indeed the former first coordinate is b, the latter B, and its second is B-(h-1)=b-h. The R row's first b-h successive labels R_(b-1),...,R_h have strictly increasing nonnegative integer second heights. Hence the first of those is zero. All edges into R_(b-1) universally append ordinary caps, and appending R_(b-1) to the true full source chain A_B,...,A0 gives a b-edge prefix from the earliest source A_B. Its completed high column extends this to a genuine Kcap.

In particular, if a lower matched height h<b-1 in this case also has one of the genuine mixed-laced prefix constructions from the single-interior-hole gate, its source A_l has l<=h<B. The two sources are in strictly increasing real order A_B<A_l, each before all top endpoints. They give the forbidden pair of mixed-laced interweaved Kcaps.

## 4. Arbitrary-b highest-column source bypass

Under the same ordinary full-R/no-high-fullheight assumptions, choose any genuine b-edge cap ending R_(b-1). Its first B edges lie in N and its N source must have first ordinary outgoing coordinate B, thus A_i for some i. If the source is not A0, it already precedes A0. If the source is A0, its penultimate label in the full prefix has a B-edge incoming N cap, and therefore its outgoing N ideal is one-column by concatenation. It is some L_d, d<B, since it follows A0.

If d>0, apply section 1 to replace the initial A0 by A1 and preserve the final N edge into L_d. The actual next turn into R_(b-1) is unchanged, so this gives a genuine b-edge prefix. If d=0, use the A1 alternate path to L0; its outgoing edge to R_(b-1) is R because I_P(L0)=(B,B), while I_P(R_(b-1)) secondheight<=1. (Here the interior vacancy assumption implies B>=3.) Append it to conclude.

Consequently any highest completed column with these premises admits an actual source before A0. Together with the genuine A0 sources from a complete matched height0, or from a complete height1 when L0 precedes R1, this forbids either such pair. When L0 follows R1 the stronger section 3 instead supplies source A_B, and height1's established A1 prefix gives the same contradiction.

These geometric lemmas generalize the key b=4 one-interior-vacancy proof, but they do not rule out all completed columns of larger heights in arbitrary b, all other N holes, or multiple vacancies.