# Full weak tail padding: preserve excess and every old backward state

## Statement

Let an actual legal finite GP no-four-cap stock have saturated tail h=h_D and f, with E=lambda=e of h equal D, of f equal D+1, and both fees1 (S_h=D-1,S_f=D). Other regular rows may be arbitrary. There is an actual two-point extension, positive fees, no-four-cap, budget D+1, preserving all original E,S,t and all original A,lambda,e states. It adds one full regular row D with weak h and fee-one peak p, and saturated new tail f (weak zero at row D+1) and f2. It increases W and D by exactly1, preserving any excess W-(D+1). In particular weak-anchor family is preserved. Repetition pads beyond any given bound on old e (without discarding any old point of e>D).

## 1. Actual coordinates, strict signs

Use original coordinates with increasing x, last two original points h<f. Choose a finite real slope M strictly larger than every actual incoming slope to h (if none, this condition is empty) and than slope(h,f). Insert p=h+epsilon(1,M) for sufficiently small epsilon>0 with x_h<x_p<x_f. For all triples in which p replaces h and neither other point is h, the strict orientation matches that with original h: there are finitely many strictly nonzero determinants at epsilon=0. For triples with an older i<h and h,p, slope(i,h)<M so i,h,p is a real cup. Triple h,p,f is a real cap, since slope(p,f)<M follows exactly from slope(h,f)<M. Choose epsilon avoiding the finitely many potential collinearities (for a pair containing h the choice M already makes p off its line; for any distinct original pair not containing h, strict signs preserved). Thus augmented points remain genuine GP.

Append f2=f+eta(1,N), eta>0 sufficiently small, with N greater than every actual incoming slope to f after inserting p. All triples where f2 replaces f and neither other vertex is f replicate those strict augmented signs, and every triple i,f,f2 is a cup by slope choice. Again all strict GP. No earlier coordinates are changed. One may choose rational slopes/epsilon/eta if the input is rational, but no rationality requirement is needed.

## 2. No-four-cap and rank bounds

First consider insertion of p only. Any potential four-cap using p but not h would give an old four-cap by replacing p with h, since all relevant orientation signs replicate. Any potential four-cap using both h and p and two earlier vertices has a final cup turn i,h,p. If it involves both h,p and the sole later f, it has the cup i,h,p before the cap h,p,f; thus no two consecutive caps. No other positions of h,p within a four-point tuple are possible. Then appending f2 preserves no-four-cap: if tuple uses f2 but not f, replace f2 by f; if it uses both f,f2 its final turn is a cup. These arguments also prove actual v<=2 everywhere.

Write old endpoint ranks U,C on the original stock, and compare augmented ranks. All old pairs ending at or before h are unaffected. For old i<h and target p, an actual cup path which contains h loses its final edge on truncating to h, or one not containing h replaces p by h preserving every turn. Therefore U_new(i,p)<=U_old(i,h)+1. A nontrivial cap path containing h immediately before p cannot have an earlier vertex (every older i',h,p cups), so for i<h any cap path to p replaces p by h and C_new(i,p)<=C_old(i,h). For h,p themselves both ranks are1.

For old i<h and target f, any new cup or cap path involving p but not h replaces p by h preserving all needed turns. A cup path involving both h,p and ending f is impossible because h,p,f caps. A cap path involving both h,p from i<h is likewise impossible because its turn immediately before p is a cup. Hence both U_new(i,f) and C_new(i,f) equal the old ones (old paths remain). For i=h,target f, cup rank remains1, and cap rank grows from1 to2 due h,p,f. Pair p,f has direct ranks1,1.

For the f2 append, any actual path from i<f to f2 without f replaces f2 by f, preserving all turns; a cup path through f can be truncated by one edge, and a nontrivial cap path through f is impossible because final turn i',f,f2 cups. Therefore U_new(i,f2)<=U_after_p(i,f)+1 and C_new(i,f2)<=C_after_p(i,f). Pair f,f2 has direct ranks1,1. All earlier target ranks are unchanged by the append.

Individual incoming u follow these same maximum bounds: u_p<=u_h+1<=D+1 (direct source h contributes only1), u_f unchanged as old incoming rank at least1 and p→f contributes1, u_f2<=u_f+1<=D+2. Original outgoing v can increase at most from1 to2 (no-four-cap); those earlier than old final have original F>=v>=1, so new F=old F+1>=2 sufficient. In particular old h_D had F=1, new F=2 covers its new cap h,p,f. Old final f now has v=1 and new F=1; p has only f,f2 after it and their triple with p cups, hence v_p=1. New final f2 v=0.

## 3. Legal new labels and exact mass

Budget D_new=D+1. For every old point E,S,t unchanged, F_new=old F+1. Set

    E_p=D+1, S_p=D, t_p=1, F_p=1;
    E_f2=D+2, S_f2=D+1, t_f2=1, F_f2=0.

Old h remains t=1,S=D-1,F_new=2; f remains t=1,S=D,F_new=1. Incoming/outgoing individual ranks were checked above. Old pair margins are unchanged and their ranks unchanged except h,f, now U=1,C=2, required margin2 exactly E_f-S_h=(D+1)-(D-1)=2. For i<h target p, its margin is old i,h margin plus1, sufficient for the proved +1 cup and nonincreased cap. Pair h,p margin=2>=1. Pair p,f margin=1, direct ranks. For i<f target f2, its margin is updated i,f margin plus1, sufficient for +1 cup/nonincreased cap; pair f,f2 margin=2. This includes p,f2 as well (actual cup length2, cap1, margin2). Every actual pair and every vertex legal. Thus W grows exactly1 from new fees1; D grows1, excess unchanged.

## 4. Every original backward score unchanged, new full row genuine

Use the exact cup-only formula including paths with prescribed preceding h0. For old i<h, any new cup path to p either truncates its last h→p edge, or replaces p by h; the resulting old path has the same prescribed initial cup condition when one exists. (For direct i→p, orientation h0,i,p replicates h0,i,h; in a truncation that starts before h, at least the original path to h remains nonempty.) Hence E_p-U_new>=E_h-U_old for both unrestricted and conditioned paths. Every new cup path to old f either existed or replaces p by h; one containing both h,p,f is forbidden by their cap. Thus conditioned and unrestricted ranks to f cannot increase. New paths to f2 truncate the last f→f2 or replace f2 by f in the augmented stock, again preserving a prescribed old initial turn condition. E_f2=E_f+1, so these candidates likewise never lower a minimum. Every old path remains valid; old E unchanged. Therefore lambda_i and every old A_{h0,i}, hence e_i, exactly unchanged for i<h. For h, its cup ranks to p,f are1,1, and to f2 at most2 (h,p,f cap, plus replacement/truncation argument for f2); E values D+1,D+1,D+2 imply all unrestricted candidates>=D. Since E_h=D, lambda_h=e_h=D exactly. Old f has only f2 after it, giving lambda_f=e_f=E_f=D+1 exactly.

At p, direct target f gives E_f−1=D and target f2 has cup length2 and E=D+2, so lambda_p=D. Actual h→p has a cap successor f, hence is true type2 and A_hp>=e_h+1=D+1. As E_p=D+1, e_p=D+1. Thus h,p form the genuine full regular row D (weak zero plus fee-one peak). New f2 final lambda=e=E=D+2; penultimate f has lambda=e=E=D+1, both fees1, the true saturated tail. All original regular states are unchanged; new row and tail are exactly as asserted, including D=0 (no earlier incoming h slopes to check).

Repeated applications add successive full weak rows with all old e values unchanged. Choose enough steps so new D is at least every old e. Newly inserted peaks themselves have e<=current D; tail contributes its usual final index D+1, not a regular high. Thus all original high points of e>D are genuinely retained and brought inside the expanded budget without lowering any fee, deleting any carry or reducing excess.

## Relation to proper rectangle induction

This is a structural padding theorem, not yet a global weighted proof. It shows the weak-anchor conjecture can be studied on padded actual stocks with every regular absolute e<=D and arbitrary many following full weak rows. The exact rectangle/suffix truncations give every proper interval capacity in a lower-budget induction. Padding alone does not remove a possible entire-domain deficient Hall cut: new full peaks occupy half-slot capacity in the added interval, and a minimal counterexample at the original smaller D might persist. A proof exploiting their actual geometry or maximal interval deficit is still required.
