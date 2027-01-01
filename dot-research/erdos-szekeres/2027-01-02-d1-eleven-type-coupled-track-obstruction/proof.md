# Central d1 two-track coupled rank obstruction (eleven actual labels)

**Theorem.** In any real GP d1 stock with directional cup bounds a=b=3 and maximal convex size K≤6, full outgoing positive B-ideal census cannot simultaneously contain actual source types {0,2,4,5,7}, actual middle types {0,2}, and actual sink types {0,2,6,8}, using the standard ascending 9-bit ideal indexing. No assumption on total n, C-height, augmented saturation or presence/absence of other labels. In particular this is a positive presence-only forbidden configuration, not fixed-stock or SAT relaxation. Interchanging axes gives its transposed obstruction. Necessary type meanings:
0 empty; 2 vertical column of height2 (mask3); 4 horizontal row of width2 (mask9); 5 L of cells (1,1),(1,2),(2,1) (mask11); 6 L plus (1,3) (mask15); 7 full2×2 (mask27); 8 full2×2 plus (1,3) (mask31). Coordinates of rank cell are (cup,cap). Actual source S_i, middle M_i, sink V_i labels of respective full outgoing type i.

Both D=0 and D=2 have actual negative two-edge cap tracks S_D→M_D→V_D: same outgoing type disallows B, so they are C, ordered from actual source to middle to sink. d1 ensures strict cap. All same-group S and V pairs B.

## First track forces exact rank on a sink edge

The nested source path S5→S4→S0 is a positive strict cap of two edges. First rank pair is singleton difference (1,2); second S4\S0 cells (1,1),(2,1) so cup coordinate at least1. Cup turn would require first rank strictly larger than second, impossible.

V6 strictly contains S5, with difference exactly (1,3). The actual cross relation is either negative C S5→V6, or positive B V6→S5 (B S5→V6 impossible by type containment; C V6→S5 impossible for source/sink). In latter case its exact B rank=(1,3), so its cup coordinate1 is ≤ first source path cup coordinate1, forcing the preceding edge to prepend as positive cap. Thus whichever cross case:
* if V6→V2→V0 is a B cup, then in C case use lower S5→V6 negative then this cup (3 edges), upper S5→S4→S0 followed by 2 negative edges S0→M0→V0 (4 edges);
* in B case use lower V6→V2→V0 cup (2 edges), upper V6→S5→S4→S0 positive cap (3) followed by same negative track (2), upper5.
Either makes genuine convex7. Same endpoints and strict opposite chord interiors ensure distinct actual vertices.

Therefore V6→V2→V0 MUST be a B cap (GP strict turn). Rank pair on V6→V2 is in difference {(1,3),(2,1)}. It cannot be (2,1), because the next B edge V2→V0 necessarily has cap coordinate≥1; a negative turn would require preceding cap rank strictly larger, contradicted. Consequently exact rank V6→V2=(1,3).

## Second track becomes impossible

S7→S5→S2 forced positive cap2: successive singleton rank differences (2,2),(2,1) have equal cup coordinate2. V8→V6 has singleton rank difference (2,2), whose cap coordinate2 is ≤ forced cap coordinate3 of V6→V2. Thus V8→V6→V2 is necessarily positive cup2. V8 strictly contains S7 with difference singleton (1,3). Cross is C S7→V8 or B V8→S7 of rank(1,3); latter prepends to source cap2 because cup rank1≤first source cup rank2. Now exactly the argument above, with negative right track S2→M2→V2, gives convex7 in either cross case. Contradiction.

This is a coupled-track propagation obstruction: avoiding a first convex7 enforces an exact B edge rank, which forces the second track's cup and gives another convex7. Unlike single-track nested path filters, neither contradiction need be visible from one ideal occupancy path alone.

An independent tiny proof-core control originated from the exact geometric full h3 necessary CNF: a concrete candidate mask with all eleven labels produced four Glucose4 proof additions after deterministic BCP. Backward RUP extraction found 27 required reduced-original clauses and 50 explicit unit reasons, with only these eleven positive presence assumptions. Compact subproof independently RUP PASS. This motivated the human proof but is NOT a premise; the above proof independently applies for arbitrary n and C-height.
