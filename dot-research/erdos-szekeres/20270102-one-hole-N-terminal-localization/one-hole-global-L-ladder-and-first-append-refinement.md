# Global L edges on the one-hole B ladder: a valid propagation repair

This is an add-only strengthening of one-hole-positive-interior-height-gate.md. That note correctly left the full-stock positive-height propagation conditional upon original universal prepending (ordinary one-column status in N alone would not justify it). We now prove the required original L edges in a substantial range.

Keep B=b-1, the genuine one-positive-hole N stock with missing O_N type H=(a,k) and original T_i=(i,0). Assume k>=2, so all T_i and Q_i=(i,1) exist and the entire descending T ladder is a genuine Bcap, as previously proved. A *good* index means i!=a, hence its ordinary incoming rank in N and original incoming edge length are exactly B.

## 1. A genuine Bcup obstruction makes good ladder edges global L

For any good i>=2, the actual positive edge T_i->T_(i-1) universally prepends in the full original stock, not just in N.

If T_i is nonwide in the original stock (has no positive-only two-edge cup starting there), any positive outgoing edge is already L, by the signs of cup turns. Otherwise it is wide. A wide point has no negative predecessor, because such a preceding C edge followed by its actual two-positive-edge cup would give a four-cup. Thus any original maximal incoming cap to this good T_i is entirely B (its final edge is positive and cap slopes decrease). It has B edges.

Suppose the stated positive ladder edge were not globally L. It would then support a genuine outgoing two-edge Bcup. Any preceding turn into that edge must cap, else these two cup turns concatenate to a forbidden four-cup. Therefore concatenate the actual B-edge incoming cap ending T_i with the actual i-edge descending B ladder T_i,T_(i-1),...,T0. Both the joining turn and every subsequent ladder turn are cap. This yields a genuine positive cap of length B+i>b for i>=2, contradiction. The global L property follows.

For the possibly exceptional index a, the same proof applies if either T_a happens to attain the maximal B-edge incoming ordinary rank in N, or a-k>=2. In the latter case O_N(T_a)=(a,0) and its complement-rotated incoming dual D_N is contained in H if it changes at all (all strict transport chains terminate at the unique missing type H). Hence D_N.second<=k and its actual incoming length in N is at least B-k. In the wide case the original maximal incoming cap is all B and has at least B-k edges. If T_a's positive first ladder edge were not L, prepend that cap to the actual a-edge Btail, giving length >=B-k+a>b when a-k>=2. Nonwide T_a is immediate as before. In the maximal-incoming-rank case the good-index proof works because a>=2.

## 2. Consequence: physical height bound for good d>=1

Assume either a-k>=2 or T_a attains the maximal incoming rank B in N; k>=2 still. For every good index d>=1,

    actual h_P(T_d) <= d+1.

If d>a this was already proved from the fixed one-column incoming rank dual. Suppose d<a and a violating height d+2 occurs. By §1 every edge of the true descending ladder from T_a through T_d universally prepends in the **full stock** (all emitting indices at least d+1>=2). Prepend those actual a-d edges to a true full-stock Bcap of length d+2 at T_d. This gives h_P(T_a)>=a+2.

But D_N(T_a).first=a, since O_N(T_a)=(a,0) and any strict monotone enlargement is bounded above by the unique missing H=(a,k). Thus actual I_N(T_a).second=B-a, and the original ordinary-incoming/positive-outgoing complementary bound yields h_P(T_a)<=b-I_P(T_a).second<=a+1. Contradiction.

This repairs the previously conditional propagation in the exact stated range. It does not establish the same propagation from d=0 (the edge T1->T0 has only a one-edge witnessed Btail in N), or through an exceptional near-diagonal H with a-k<=1 when T_a does not attain maximal incoming rank.

## 3. A direct first-append at h=1, and at h=0 in the interior-source-row case

The d=0 gap in the positive-height propagation does not obstruct a particular genuine prefix. Let p=R_h be matched and complete, with h=1, and suppose T0 precedes p. Because k>=2, the entire canonical horizontal row-zero cap A0=T_B,T_(B-1),...,T0 is present in N. Its source has incoming rank at least B-1 (B when a<B), by the actual preceding source-row chain. Its final edge T1->T0 supports incoming cup rank two in the original stock: both T1 and T0 are good (a>=2), with original equal c=b, so their edge cannot R, and thus an incoming cup-turn witness exists. Consequently every following turn into p is cap, by the no-four-cup condition. This actual B-edge N cap therefore appends to p even if full-stock h(T0)>1. Its source rank >=B-1=B-h qualifies the genuine high-W lowercup after the completed height-1 column is appended.

For h=0, T0 must precede matched R0: a reverse edge from R0 into low N could neither be negative (original decreasing c) nor positive (its actual Bheight is zero). If a<B, the same horizontal cap source A0 has original incoming rank >=B, so the same incomingcup2 last-edge append supplies a genuine qualifying cap to R0. If a=B, its known source-rank lower bound is only B-1 and this height-zero argument is not asserted.

Together with the endpoint-localization theorem and the unconditional h>=a+2 branch of the preceding height gate, this strengthens the actual one-hole matching exclusions. Some shifted lower-height placements, near-diagonal exceptional holes, and other missing types remain open; it is not a full delta=3 proof.