# Neutral terminal sinks using the next-offset hole

The terminating geometric debt routing theorem at ../es-no4cap-single-exact-lock-routing/proof.md has a useful extension permitting genuinely high S-free/E-gap neutral vertices. Retain its weak-zero anchors, saturated tail, two-bit normal form, e<=D bound (or valid padding), and full same-column continuation hypothesis for every exact. Now additionally assume every regular positive-offset S-free/E-gap neutral w also has its same-column continuation occupied through its weak endpoint h_(e_w). The original no-Sfree/Egap condition is removed.

Either of the following two independent restrictions on exact vertices is sufficient:

* At most one exact per row, and every exact has offset d>=2.
* Arbitrarily many exacts per row, and every exact has offset d>=3.

There is no upper bound on fees; under either restriction the original W<=D+1 holds.

## Proof

Use exactly the base allocation and immutable witnessed debts of the earlier theorem, along with its geometric re-routing whenever an exact occurs in the initial fully occupied row prefix. The first alternative has at most one witnessed debt of mass beta_(b-y) per original slot (y,b), and its initial expiry is r>=y+3. The second alternative has at most one of mass 2 beta_(b-y), and initial expiry r>=y+4. All later re-routings strictly increase r, preserving each respective distance property. A terminal Sfree/Egap is now an additional possible sink, but the scheduled row and the actual saturated-source cap proof are unchanged.

Under either alternative, all debts arriving at row r with fixed original absolute e=b=r+k, regardless of prior re-routing, have total at most beta_k/4. Indeed the sums are beta_k sum_{m>=3}2^-m in the first case and 2 beta_k sum_{m>=4}2^-m in the second, both beta_k/4. This stronger compression leaves extra real capacity.

If the first missing offset is a, assign directly to its vacancy as before. If all slots through k are occupied and the identified E-gap terminal w is double, assign its real double credit as before. If w is Sfree/Egap neutral, use the full-column construction from w to h_(e_w), extended to the next weak anchor. This is tight since S_w=lambda_w, despite E_w=e_w+1. The identical lock argument shows that the next offset k+1 in row r is genuinely vacant (or beyond all possible occupied offsets when e_w=D). Assign the neutral terminal's debts to this actual vacancy. Because the algorithm would have re-routed upon encountering any local exact in the occupied row prefix through k, there is no preceding local exact; the next slot k+1 is vacant, hence also strictly before every local exact. It is not used by any base own-row allocation.

For any actual vacancy of offset a, direct first-missing arrivals of all possible b>=r+a have total at most sum_{k>=a} beta_k/4=beta_a/2. It can receive an additional neutral terminal payment only from its unique immediately preceding occupied slot a-1; those arrivals have total at most beta_(a-1)/4=beta_a/2 (when a=1, the preceding weak zero is not E-gap and cannot generate this). Thus the combined actual credit is at most beta_a, with no reuse beyond availability. Double credits also easily suffice (beta_k/4<=beta_k/2). Weak h_r anchors are E-free; no offset-zero neutral case is needed.

All prior termination arguments apply, and every exact bonus is paid from true vacancy/double credits. Thus W_regular<=D and the tail adds1. This is a rigorous stronger-offset subfamily, not unrestricted mixed fee closure. In particular arbitrary mixtures of the two alternatives are not asserted, and an E-gap neutral without full-column extension still needs a new payment mechanism.
