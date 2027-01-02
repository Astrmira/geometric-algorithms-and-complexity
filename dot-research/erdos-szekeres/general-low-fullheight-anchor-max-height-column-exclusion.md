# General low-fullheight anchor: source replacement and exclusion of the maximal matched complete column

This is an arbitrary-b, arbitrary-K>=b+2 physical geometric lemma within the a=2,d<=1 signed sector. It is independent of the b=3 direct count and does not use the stationary deletion reduction.

Use c(p) for incoming ordinary cap cardinality, low set S={c<=b+1}, its last row R={c=b+1}, and N=S minus R. Let W be a low R label of actual Bheight b. It is the unique nonwide fullheight point and precedes every high label: a preceding high's edge into W cannot be C by low/high caprank, and cannot be B because that high is nonwide and would prepend W's full Bcap. Therefore W is below every high label (it has no C successor). It is also first in R by the strict height decrease of the actual positive row.

## 1. Exact lower-cup anchor threshold

For any genuine Kcap ending at a high label q of actual h<b, consider a source s before W. If s.y>W.y, then s,W,q is a strict C-B cup, since W is below q. If s.y<W.y, the B edge s->W cannot prepend W's actual b-edge Bcap. Its turn into the first prescribed edge of that full Bcap is cup, so s is wide and s->W supports an actual outgoing Bcup2. Consequently every actual incoming cap at s is entirely B and its final edge must turn cap into s->W (a cup would yield a four-point cup). With r_s=c(s)-1, the actual prescribed Bcap(s,W) is therefore at most b-r_s.

W->q is B and W nonwide, so it prepends q's actual h-edge Bcap. If s,W,q were cap, Bcap(s,W) would have length at least h+2. Thus the strict lower cup is forced whenever

    r_s >= b-h-1.

If W is outside the chosen Kcap, the lowercup adds the actual extra convex vertex; if W is already on that cap, the same strict triple contradicts it directly. A source after W is impossible because W's B edge into that source prepends every ordinary cap, giving K+1 vertices.

In particular, every Kcap to q with source s≠W must have s before and below W, and

    c(s)-1 <= b-h-2.

For h=b-1, this allowance is negative, so **every genuine Kcap to a top of height b-1 has its actual first source W**. The assertion uses the fullness of the true convex bound and is about the original stock.

## 2. A real Kcap from W cannot first enter N

Suppose a Kcap C starts W, takes first successor z1 in N, then a distinct next point z2, and ends at any top q of height h<b. (The cap has K>=4 vertices, so z2 exists.) Choose any real maximum incoming cap to W. Write its final two predecessors a',a in that order. There are b vertices in its prefix ending a (because W's caprank is b+1), so c(a)-1>=b-1.

If a,z1,z2 were cup, the preceding turn a',a,z1 could not be cup, otherwise form a',a,z1,z2, a forbidden four-point cup. In that case append z1 to the actual b-vertex incoming cap ending a (the turn into z1 is cap). This yields c(z1)>=b+1, contradicting z1 in N.

Therefore a,z1,z2 is cap. Replace the first W in C by the actual earlier a, preserving every later edge and strict turn. This is a genuine Kcap to the same q, with source a before W and not containing W. Its incoming rank satisfies r_a>=b-1>=b-h-1. Section 1 gives the forbidden strict lower triangle a,W,q (or the above-W C-B case). Contradiction.

Thus a Kcap from the low R fullheight W cannot have its first successor in N. The proof is a direct four-cup alternative using a real maximal incoming cap to W. It does not confuse a prescribed outgoing cap rank with the preceding turn.

## 3. A maximal-height matched complete column is impossible

Assume the low row also has a label R_(b-1) of actual height b-1, and the height-(b-1) high column is complete, meaning an actual label of that height in every caprank row b+2,...,K. As in the general high-column lemma, this is a true negative C chain in increasing rank/x order. Its first label follows R_(b-1), and their edge is C as well (equal height of two nonwide points; earlier/later order by caprank). Hence any actual incoming cap of b edges ending R_(b-1), followed by this entire high column, yields a genuine Kcap to the final height-(b-1) top.

By section 1 its source must be W. The two row labels W and R_(b-1) are consecutive in R order, since their heights are b and b-1 and all actual row heights are distinct integers decreasing in x. Moreover no high label can precede R_(b-1): a C edge high->R_(b-1) violates its lower caprank, and a B edge from such a nonwide high would prepend the actual (b-1)-edge Bcap and give a second nonwide fullheight point. Thus the b-edge cap ending R_(b-1) and starting W has all its b-1 intermediate points in N. There is at least one (b>=2). Its genuine Kcap extension starts W with first successor in N, contradicted by section 2.

Therefore if the low R contains W and its matched height-(b-1) point, the height-(b-1) high column cannot be complete, for any b,K in this scope. If that column is complete despite low W, the low row must lack the matching height b-1, a genuine one-column vacancy for the joint deficiency budget. This proves the highest matched-column exclusion without using the numerical size of N.

## Scope

This pairs with the arbitrary-b **high** fullheight maximal-column exclusion in b3-arbitrary-slack-signed-sector-sharp-3K-minus5.md §2. The high-anchor proof excludes complete height b-1 outright; the present low-R anchor proof insists on the actual matching low height point. It supplies no claim that all shorter-height columns have adequate low source ranks, nor that stationary deletion lowers true convex maximum. The source truncation and real first-step replacement in sections 1–2 may help those remaining general multiple-hole cases.
