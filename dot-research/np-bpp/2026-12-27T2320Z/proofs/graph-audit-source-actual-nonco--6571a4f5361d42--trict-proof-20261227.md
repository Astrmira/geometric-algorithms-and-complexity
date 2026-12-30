# Strict actual nonconstant affine dominance with genuine physical recourse

This is a small ordinary low-girth exact-one region control for the previously proved actual material-feedback forest dominant-response table and affine canonicalization methods. It is stronger than a deterministic functional gate as a response-preservation example: an allowed original exact physical word genuinely changes its feedback bit under the dominant function, and neither constant pin preserves its full boundary response.

## Actual rows and forest

Take six distinct proper positive rows on the following ten distinct actual materials v,A,B,p,q,s,a_1,a_2,b_1,b_2:

    (v,A,p),
    (p,B,q),
    (q,B,s),
    (s,A,v),
    (A,a_1,a_2),
    (B,b_1,b_2).

All rows have three distinct actual material IDs. A and B have degree three, v,p,q,s degree two, and the four guard leaves a_1,a_2,b_1,b_2 degree one. The actual incidence is connected. The observation boundary is exactly these four original degree-one materials. Feedback D={v,A,B} consists of private actual labels, and deleting D leaves the genuine path of the first four row vertices joined by p,q,s, plus the two separate guard-row components with their visible leaves. Thus the retained incidence is an actual forest. This is a region with degree-one and degree-two ports, NOT a square full-cubic high-girth native instance.

## Exact full local menus

Given Boolean values v,A,B, the first three actual equations force ordinary integer values

    p=1−v−A,
    q=v+A−B,
    s=1−v−A.

The last equality follows after substituting q in s=1−B−q, and then row four is automatically satisfied. Hence actual Boolean feasibility of these four rows is precisely that p,q,s lie in {0,1}. The complete table is

    (A,B)=(0,0): v=0 or1; p=s=1−v, q=v.
    (A,B)=(0,1): v=1 only; p=q=s=0.
    (A,B)=(1,0): v=0 only; p=s=0, q=1.
    (A,B)=(1,1): v=0 only; p=q=s=0.

All stated cases are actual exact extensions and every other case is ruled out (v=0 in the second gives q=−1; v=1 in the third or fourth gives p=s=−1). The two guard rows are exactly

    a_1+a_2=1−A,    b_1+b_2=1−B.

For A=0 the first leaf pair can be either (1,0) or (0,1); for A=1 it must be (0,0), and similarly for B. Thus every one of the four input patterns has a nonempty full actual guard boundary menu, with A and B uniquely read from the sums. Within any fixed input pattern, the four-row path has no further boundary labels and does not restrict these guard choices beyond the stated feasibility of v.

The exact dominant affine function f_v=1+A over F2 passes the actual comparison for every local U(v)={A,B} pattern: when A=0,B=0 both v choices yield the same nonempty path menu (empty boundary word); when A=0,B=1 only v=1 has that menu; when A=1 only v=0 has it. The selected canonical value therefore contains the full opposite-value menu in every case, including emptiness. Other components (the two guards) are unaffected by updates of v.

## Genuine recourse and strict fixed-pin failure

Take any actual guard boundary choices with A=B=0, and the feasible original state v=0,p=1,q=0,s=1. Change the feedback coordinate to canonical v=1 and replace the current private path values by p=0,q=1,s=0. All four actual path rows are exactly-one both before and after; A,B and every physical guard leaf remain unchanged, so all six actual rows remain exactly-one. This is a genuine change of an original exact word, not a necessary affine equation satisfied by all original solutions. In fact v=1+A is not a universal affine consequence on the original actual words (the displayed v=0,A=0 word violates it).

No constant pin on v preserves the original full actual boundary response. Pin v=0 excludes every original guard boundary profile of input A=0,B=1 (which forces v=1); pin v=1 excludes every original guard profile with A=1 (which forces v=0). The affected boundary profiles have actual physical exact extensions in the original region by the table. Thus the nonconstant affine safe canonicalization is strictly stronger than fixed-pin response preservation on this control. The four input patterns give respectively 4,2,2,1 distinct guard boundary assignments, so the full boundary response has nine patterns; before canonicalization the physical exact word count is 8+2+2+1=13, after canonicalization nine (one per boundary profile).

This verifies a genuine actual dominance recourse with exact full boundary preservation and strict constant-pin obstruction. It does not assert hardness or a new algorithm for arbitrary degree-three/growing-girth native graphs. The instance is tiny and has short cycles. It can serve as a verified local response region in any exterior gluing that respects its actual boundary IDs, because the recourse changes none of those bits. No raw stock rerun.
