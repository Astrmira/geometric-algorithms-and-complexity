# Isolated adjacent bend-buffer repair by two-terminal real credit conservation

## Scope and statement

Use the dense generalized mixed straight/full-virtual framework and last-bend buffer resource attribution. Actual GP no-four-cap two-bit weak-anchor stock, saturated tail, regular e<=D, no positive-offset Sfree/Egap neutral; selected genuine locks partition to their next selected exact, including independently unlocked endpoint.

Adopt the following **one-bend routing variant**: an original independently unlocked source follows its straight first gap. Bend only if that gap is in its immediately next row, is actual first missing and nonreserved, source precedes its real prefix-last genuine E-gap double. Then bend **only that adjacent original source**, not other earlier arriving sources in the same group, into this last actual double and follow the new straight column until first gap/valid conversion. No further bends of this source are needed for the present routing variant. Other nonadjacent sources stopping at an old gap are ordinary direct groups, covered by infinite Hall where there is no adjacent resource. All ordinary virtual capacity and resource suffix proof of last-bend theorem remains valid; direct source's buffer coefficient is in fact 1/4, not merely 1/2.

Consider a resulting true first-gap group at (r,c), a=c-r, with its adjacent buffer of row j=r-1 and actual double w=(j,c). Its one bent original source was adjacent to the earlier missing slot (j,c+1); call this earlier real first gap G. The additional scope assumption for this theorem is that **no OTHER direct group mass is paid at G**. In particular this holds if the one original adjacent bent source was the sole original arriving group there, or every other arriving group's payment was independently moved elsewhere. G is nonreserved by bend rule. The native reflected duties at row j may still use G and w.

Then the previously uncovered adjacent-buffer direct group at current first gap (r,c) is payable by a genuine two-terminal capacity repair, irrespective of prefix alignment or E-gap/Efree status of the current terminal prefix-last. This removes the last-bend theorem's need for completely unused predecessor-double credit in this isolated branch. It does NOT cover arbitrary other direct payments at the old bend gap or bending the whole adjacent group at once.

## 1. Two earlier physical credits and the mass still owed downstream

Let C=beta_(a+2)=beta_a/4. The two earlier real credits are:
- w actual double in row j=r-1, e=c, offset a+1, credit beta_(a+1)/2=C;
- original real first gap G=(j,c+1), offset a+2, vacancy credit beta_(a+2)=C.

The bent adjacent original source q had row j-1=r-2 and original absolute e=c+1. Its bonus b=beta_(a+3)=C/2. This is exactly the mass tagged at w, not a hypothetical additional double credit.

Process terminal rows increasing. By ordinary/combined Hall, first pay the already scheduled obligations at earlier row j, excluding this future adjacent buffer. Its original adjacent source was bent away, and by the isolated hypothesis no other direct payment at G. Choose any feasible earlier payment flow. Let H_w and H_g denote the witnessed mass actually spent at the genuine w-double and G-vacancy credits, respectively. These satisfy 0<=H_w,H_g<=C. There is no previously reused physical credit at either slot from this same future buffer.

Pay as much of b as possible from their combined residual (C-H_w)+(C-H_g), without exceeding either actual credit separately. The remaining owed amount d>=0 satisfies

    d = max(0, b-2C+H_w+H_g)
      <= max(0,H_g-C/2)
      <= H_g/2.

If d=0, done. Otherwise d<=H_g/2 will be paid from the CURRENT actual first gap (r,c), together with its remaining ordinary resources and witnessed duties. This is a genuine two-terminal allocation: no used portion of either earlier physical credit is spent again.

## 2. Immutable previous used slots give current ordinary-row baseline deficits

Every actual witnessed payment contributing to H_g has actual true deadline e>=c+1, because G was the earlier row j's first missing slot of that absolute column. For each effective origin y<=j-2=r-3, collect the distinct actual effective slots (y,e) of these previously paid jobs with positive payment at G. Let

    delta_y = sum_(those distinct e) beta_(e-y),    Delta=sum_y delta_y.

Each original native or converted effective slot produces at most one witnessed job in the global partition, of total mass <=2 beta_(e-y) (virtual<=1, native<=2). Hence even if only part of its mass paid G,

    Delta >= H_g/2 >= d.

Every collected slot is absent from CURRENT terminal table r: its unique actual duty already terminaled at j. In addition, no current native2 endpoint of that same effective row can occur at absolute e0<=any collected e. Equality impossible by unique actual slot. If e0<e, current actual native2 witness x is after h_r. Every later slot's native/effective virtual duties originate at a selected genuinely locked anchor p at or after x (if x unlocked then strictly after), which is physically after h_r and has actual initial expiry>r. Such later duty cannot terminal earlier at j=r-1. Contradiction.

Consequently, for any current represented row y and any infinite suffix start L' at/before every collected missing offset (all these missing absolute columns are >=c+1), ordinary witnessed row mass is bounded by its infinite geometric baseline **minus delta_y**. Indeed before its possible sole native2 all coefficients<=1; every collected slot is zero and lies before that native2; the final native2, if any, merely equals the infinite baseline remainder from its position onward by A. Thus these missing-slot deficits sum without overlap. If native2 is before suffix start, row is zero; its baseline still dominates the sum of collected missing slot betas. This reasoning also applies to any actual Hall subtable, as omitted jobs only reduce row mass and preserve zero-tail.

## 3. Deficit rows cannot be current ordinary marker/resource donors in a relevant earlier virtual column

At current target (r,c), all remaining ordinary direct resources (excluding the adjacent buffer currently being paid) have resource row <=r-2, at absolute col c. A straight resource's actual original q=(y,c) is independently unlocked. Every subsequent selected genuine lock expiry >c+1 by the actual race, so in original row y no witnessed duty of e>c can terminal at any r'<=r<c. A buffer resource has the corresponding absence for all such earlier terminal r' too: its old nonreserved gap c+1 prevents earlier base intervals crossing, and generalized race from the actual source prefix gives every later selected lock expiry>original e_q+1>c. Therefore a current ordinary direct marker row cannot have any of the previous G-paid duties of e>=c+1. Its delta_y is zero.

Likewise, if a current high virtual group lies at some column m<a (absolute e_m=r+m<c), each of its actual resource rows has zero witnessed suffix after e_m at any earlier terminal row r'<=r<e_m. (Every genuine converted current witness has e_m>r.) Thus none of these resource donor rows can have previously G-paid duty e>=c+1>e_m. Their delta_y are also zero. This is the key disjointness: the ordinary virtual donor cancellation and the current extra missing-slot deficit are never spent on the same row in the same earlier-column argument.

## 4. Combined infinite-tail Hall strengthened by -Delta

At current r, all ordinary native/virtual table premises of last-bend resource Hall hold. All ordinary direct resources other than the adjacent buffer have row<=r-2, each marker at index a has mass <=p_y beta_a and its ordinary witnessed suffix after a is zero. Combine these markers with the witnessed jobs as before. Need prove for every Hall interval [L,infinity), L<=a, that combined ordinary marker+witness mass <=beta_L-Delta. Then the residual extra buffer amount d<=Delta can be added as part of the real first-gap direct job (eligible entire virtual suffix). All other intervals remain ordinary Hall.

We prove the stronger table bound

    combined ordinary mass <=2p sum_(k>=L) beta_k - sum_(rows) delta_y,

by the same highest-row induction, including all actual possible origin rows from 0 to r-2, even if some current table rows are empty. Top p=1/4 in this enlarged bookkeeping. Adding zero rows is harmless: their sum delta_y never exceeds their own ordinary infinite baseline of distinct missing slots. This ensures all previously collected deficits are included even if their row has no current duty.

**Highest origin without ordinary direct marker.** Its native/effective entire infinite row costs <=p sum_all beta -delta_high by Section2. Apply lower combined induction with their own deficits, costing <=p sum_all beta -sum_lower delta (largest lower<=p/2). Done.

**Highest with marker.** Section3 gives delta_high=0. If its first native2 k precedes every zero/virtual and k<a, use ordinary prefix induction through k-1, no markers or deficit slots there. At k actual B excludes all lower witnessed same column, highest2 exact. After k high witnessed zero; lower ordinary suffix bound <=2p beta_(k+1)-sum_lower delta, since every missing collected slot at >a falls in this suffix and all remain before each row's possible later native2. All markers mass<=2p beta_a<=2p beta_(k+1). Therefore combined tail <=4p beta_(k+1)-sum delta, exactly strengthened bound.

If first native2 k=a, actual B excludes lower witnessed col a, high2+marker=3p beta_a. Every lower marker row has zero ordinary suffix after a and zero delta (Section3), contributes <=p_y beta_a. Each nonmarker's ordinary suffix after a costs <=p_y beta_a-delta_y, since the collected missing positions are **strictly after a**, not at a. Sum lower<=p beta_a-sum_lower delta. Combined tail <=4p beta_a-Delta. The strict e>c property of previous G-paid jobs is why w-credit payments were NOT used as deficit certificates.

If first zero/virtual m<a precedes native2, use full-size virtual ordinary Hall prefix estimate through m for lower, before m for high. High virtual mass<=sigma beta_m, all its resource rows' actual suffix after m zero. By Section3 those resource rows also have delta_y=0. Remaining lower ordinary suffix after m therefore costs <=(p-sigma) beta_m-sum_lower delta_y (all collected positions >a>m). High ordinary suffix after m<=p beta_m, high prefix p sum_before, lower through m<=p(sum_before+beta_m). Thus ordinary mass<=2p sum_before+3p beta_m-Delta. All markers at a cost<=2p beta_a<=p beta_m, giving combined <=2p sum_all beta-Delta.

If highest first special m=a or no prior special/native2, its marker resource actual slot at a is occupied original exact or buffer double, not an effective virtual; race ensures later witnessed suffix zero. Its witnessed+marker own row <=baseline as earlier. Its delta=0, lower combined induction supplies the full remaining deficit. Native2 k>a impossible in marker row. These are all cases.

Hence for every combined Hall interval with the true first-gap direct job, including additional owed adjacent-buffer d, total demand <=2p sum beta-Delta+d <=actual (1/2)sum beta. Interval Hall ensures its simultaneous payment at real current gap; ordinary intervals unaffected. We may treat all these direct amounts as one job eligible whole virtual suffix. No deficit counted from marker/donor rows and no earlier e=c payment reused as slack.

## 5. Global consistency

Each actual bend event occurs at an actual first missing slot with one last prefix vertex. Under the one-bend variant only its one adjacent original source bends; thus at most one such buffer is ever created in a fixed row. Its previous real w/G credit pair is unique and can be requested by at most this one immediate-next-row adjacent buffer repair. All earlier witnessed and direct payments are fixed by processing terminal rows in increasing order. Reserving any residual w/G never changes already used credits. Deficit Delta comes from actual earlier G payments, whose unique original/effective witness slots cannot be scheduled at current row; it is used only to prove current Hall feasibility, not spent as independent credit. Different future repairs have distinct earlier row pairs; every physical sink capacity remains unique globally.

This proves the isolated one-bend adjacent-buffer branch without assuming predecessor's own double credit is unused. If all adjacent buffers satisfy isolation (or are already covered by previous Efree-prefix/direct residual conditions), combine with the previously proved ordinary bent Hall and other true direct groups to pay all selected bonuses.

If other direct payments use the original bend gap G, H_g may include direct mass, for which the missing immutable witnessed slot deficit argument does not automatically apply. Bending an entire group rather than just original adjacent source can also make b>C/2 and break d<=H_g/2. These are the explicitly unresolved remaining cases of this two-terminal repair. We do not claim all arbitrary bent or adjacent E-gap structures closed, and no actual fixture exercising this particular joint-credit branch has yet been frozen.
