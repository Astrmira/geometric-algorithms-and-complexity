# Multiple-top penultimate height and the last-row unique-successor transport

This is a further analytic restriction on the saturated earliest-top residual, now directly using the original finite-point count. Keep the no-high-fullheight assumption and the enlarged Qstar scheme from earliest-top-bank-minimum-and-negative-successor-replacement.md. Assume an actual unresolved saturated Dstar with Q nonempty and a surviving K-cap. Write v for the earliest top, proved equal to the minimum of the initial bank complement. Every retained Dstar point has a low cap rank, with one representative d_i at each level i+1, i=0,...,b. The following statements concern the true point coordinates.

Let m>=2 be the number of actual top labels, i.e. of incoming cap cardinality K. Write them in x order

    v=q1<q2<...<q_m.

The actual equal-cap-rank row property gives B/L edges among them: a C edge or any R edge would append to a witnessed incoming K-cap at its earlier endpoint, impossible. Therefore the displayed positive chain is a true Bcap (consecutive L edges allow the required cap turns). All their actual Bheights decrease strictly along the row. In particular h(q2)>=m-2 and h(v)>=m-1. No high fullheight means h(v)<=b-1 and m<=b.

Take one actual unhit K-cap C from a to v, with second label p in Qstar. In the saturated unresolved case every restored Qstar-port is a double-row K-only port: otherwise restoring it would free an otherwise selected low row and give room for v. Its associated mixed cap-only representative t=A_r genuinely prepends to p's suffix, so

    C_t=(t,p,...,w,v)

is an actual K-cap from a C-out nonfirst source t, where w is the last internal label of C. All the labels of the shared suffix are outside Dstar. As proved for the crossing-envelope residual, p's actual first suffix edge is B and h(p)<=b-2, so the ordinary K-cap C has at most 1+h(p)<=b-1 initial positive edges. Its total edge count is b+1, so it has at least two terminal C edges. Therefore w has a C predecessor, is nonwide, and has the actual C successor v.

## 1. Every later top lies above the actual penultimate label w

If w->q_i for any i>=2 were C, it would append to the actual cap C_t minus v, which has K-1 vertices, giving K vertices from t to the later top q_i. This contradicts the true earliest-endpoint theorem for C-out K-cap sources. Hence w->q_i is B, and in particular

    w.y < q2.y.

The non-wide w therefore prepends to the genuine Bcap q2,...,q_m of m-2 edges. Thus

    h(w)>=m-1.

The point w precedes the earliest top v and has an incoming cap of K-1 vertices via the prefix of either K-cap, so its exact incoming cap cardinality is K-1=b+1. It is a genuine low last-row point. Since it is an unhit point it is outside Dstar. Were h(w)=b-1 it would be a mandatory mixed root (its C successor is v), already selected; h(w)=b is forbidden by that same C successor and the rotated budget. Consequently

    m-1 <= h(w) <= b-2,       in particular m<=b-1.           (1)

For the original cardinality upper bound let M=binomial(b+2,2), low deficiency delta=M-|{c<=b+1}|. At zero slack every remaining label is a top, so n=M-delta+m. A counterexample with n>M therefore has m>=delta+1. Equation (1) gives

    delta <= h(w) <= b-2.

This excludes the full largest possible deficiency delta=b-1 in the present residual. In particular no such unresolved low-deficiency>=2 residual exists for b=3 under these assumptions. This last conditional exclusion is independent of any unproved universal deletion theorem.

## 2. The actual last-row representative is below w, hence below all later tops

The last selected d_b of Dstar has exactly the same incoming cap rank b+1 as w. If w preceded d_b, their edge would be B/L by the true equal-cap-rank row property. If d_b has height b-1, prepending w to its actual Bcap would force h(w)>=b (impossible). Otherwise d_b is a retained K-only port and it has a genuine outgoing b-edge cap ending at a later top distinct from v (because it is outside Qstar). The same true L edge would prepend w to that cap, making a real K-cap from the C-out source w to a later top, forbidden.

Hence w cannot precede d_b. They are distinct actual labels (w is unselected), so d_b<w. The same-row B relation gives the strict order

    d_b.y < w.y < q2.y <= q_i.y  (i>=2).

If d_b is retained K-only, its h is at most b-2. The B/L edge d_b->w prepends w's actual Bcap, so h(d_b)>=h(w)+1>=m. Consequently this last-K-only case even requires m<=b-2, and an original overage requires delta<=b-3.

If d_b is a T1 port (Bport or retained K-only), the exact incoming same-row rank separation on d_b->w forces incoming second height(w)>=2 (the target has to contain the actual last-edge rank cell (2,c*) absent from d_b, whose second height is one). In particular at delta=b-2 this second height must be exactly two by the incoming/Bheight complement and (1), and the last representative cannot be K-only. These statements do not require any unproved bound on the number of unhit sources.

## 3. Final mixed A representative can be replaced even with multiple tops

Suppose d_b has h=b-1. It lies before and above the complement minimum v, so it is mixed. By the actual descent/negative-successor lemma, every C successor of this last representative is an actual top label at or after v. But every later top lies above d_b by section 2. The only C successor is therefore v, even though m>=2.

If d_b is cap-only A_b, restore it and select v instead. This preserves the exact b+1 deletion budget and hits all maximum chains, including all caps to later tops:

* The first-source maxima remain hit at the first label. Every original full Bcap from a nonfirst source has a Bport second label, and all Bports remain selected (d_b is cap-only, not a port).
* All still-selected mixed roots are hit at their own labels; any mixed rotated cup rooted at restored d_b has its sole C successor v selected.
* Any original Kcap from a nonfirst source has its eligible T1 second label. If it was restored from Qstar, its actual suffix ends v and is hit there; every other eligible port remains selected. The newly restored d_b is cap-only and therefore cannot have been such a second port. If d_b is itself a Kcap source, it has a C successor and hence every Kcap from it ends v, also hit.

These are actual chain hitters, not an argument that every original Kcap ended at the first top. This is a complete sufficient deletion for the final mixed cap-only representative subcase, even with multiple tops.

## Scope

The strict remaining multiple-top saturated scheme may have a T1 Bport as its final representative; it then has unique C successor v, but restoring it could restore fullBcaps and must use a genuine source/port switch or another hitter. A final retained K-only representative is possible only when delta<=b-3 for original overage. Neither is asserted excluded here. The derived endpoint order, penultimate height interval, and last-row transport are necessary geometric facts for every actual unhit cap in this residual.
