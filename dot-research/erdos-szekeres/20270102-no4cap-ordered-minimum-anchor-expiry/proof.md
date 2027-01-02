# Ordered positive minimum anchors: a further sufficient expiry model

This is a conditional extension of the mixed Hall and neutral-reserve theorem. It no longer requires a zero-offset vertex in every row. For each nonempty regular row r choose its actual unique minimum-absolute-e vertex a_r, whose e may exceed r. Assume that these representative vertices are strictly increasing in physical x-order as r increases (ignoring empty rows). This is automatic for zero anchors, but is an additional actual geometric condition in general. Keep finite no-four-cap GP legal two-bit labels, e<=D for all regular vertices and saturated tail.

For every needed later nonincreasing-lambda witness x of any saturated positive-offset source q, assume some nonempty row r with

    r>=lambda_q+2,  e_(a_r)<e_x,  a_r<x,
    U(q,a_r)=e_(a_r)-lambda_q,   A_qx>=r.

No assumption on E_(a_r) or S_(a_r) is made. Here the genuine maximum cup to a_r is tight relative to its absolute e; it supplies the correct rank starting level even when its offset is positive. This is a witness-specific hypothesis, not a proven universal existence statement.

Then W<=D+1 with the same arbitrary exact offsets and neutral reserves.

## Proof adaptation

At a scheduled expiry row r, put m=e_(a_r)-r, the minimum occupied offset of that row. Scan its actual occupied run beginning at m until the first missing slot, through the queried k=e_x-r>m. The genuine starting cup to a_r has length r+m-lambda_q. Every subsequent occupied native edge in the scanned run is true type2, so the cup reaches any visited offset j with length r+j-lambda_q. For actual later targets through k, the witness x→target is true type1 with A=r, whereas q→x has A>=r by hypothesis, hence a two-edge cap detour forces E-gap. Choose eligible sinks from the first visited occupied slot after x through k, with virtual credits after the first actual gap, as in the earlier Hall theorem. They are at offsets strictly above m since a_r precedes x. No use is made of vacant slots below the minimum anchor; those are additional real credits that may be left unused.

If an actual exact occurs in the scanned run, starting with a_r itself if exact, the existing saturated cup/cap argument forces it before x, and the assumed witness-specific expiry through that exact advances the scheduling row by at least2. Hence every terminal debt that reaches any offset has no local exact in its inspected run. A first positive S-free/E-gap neutral in that run may be activated as a dynamic reserve, using all nominal payments at/after its offset as before. If it is a_r itself there is still no issue: its own slot is not eligible, but the combined later group capacity is even smaller than its full beta reserve. Since a_r is minimum occupied, no local actual exact below it exists; no reserve/base overlap arises.

For any Hall interval [a,z] containing eligible intervals, the left endpoint a of every nonempty component is at least m+1. If a exceeds the first missing offset there are no selected jobs whose release>=a; otherwise the actual prefix from a_r through offset a-1 is occupied. The same tight-cup rule (B) now starts from the real cup to a_r, appends this occupied prefix and the selected actual same-origin witness chain from a through k. It has length (r+m-lambda_q)+(a-1-m)+(k-a+1)=r+k-lambda_q, exactly as needed for the contradiction at a higher exact witness. The lower-origin equal-e ordering and cap detour are unchanged.

For rule (A), after a mass-2 exact witness z occurring after a_r, any later native source in its original row is after z; its assigned actual expiry endpoint a_R is after that source by its genuine cup. The assumed strict physical ordering of representative anchors therefore forces R>r. All rerouting remains increasing. Thus the actual terminal row's native table has zero later mass after a 2, with exactly the same unique origin witness accounting as before. This step is the reason the increasing-anchor assumption is explicit; it is not automatic for positive minimum anchors.

The identical pure interval Hall lemma, finite virtual first-gap capacity, one dynamic neutral reserve, and disjoint physical credit accounting now complete W_regular<=D, with tail mass1. Empty rows generate only physical vacancies and no source/reserve/debt target anchor, so they require no further geometric argument.

This is only a sufficient model. It yields no universal ordered positive-anchor property or actual expiry existence. The prior general zero-anchor theorem is an immediate special case (m=0). A true positive-anchor route would be a useful additional physical control; the earlier no-before-witness-lock counterexample remains outside any general expiry condition.
