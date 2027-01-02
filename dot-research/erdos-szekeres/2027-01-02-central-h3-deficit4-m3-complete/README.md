# Complete central K6 h3 deficit 4 with exactly three occupied outer types

The specified necessary central branch is refuted: K=6, a=b=3, h=3, d=1 central rank model, deficit 4, exactly three occupied outer types and two actual middle types. No external cap5 or ETV assumption. Not unrestricted ES nor other central parameter choices.

Initial 2,665,800 candidates reduce to 103,566 -> 53,757 -> 12,325 -> 9,279 -> 9,279 through the same necessary predicate sequence as the earlier deficit5/2-outer packet. Root independently reproduced every raw stage. Final raw SHA 5ddb11add1257c2a092258657ae5680efb05a28a177d81ea1ed59e52e8790561. 20 outer types fall into 14 disjoint exact mirror branches. Root independent formula cone SHA e246ac9ae1b16d8c19343c78380fa60cc3e70d256da95f1f0e19d63d10f44fe0; all fourteen original branch hashes and selected original clause indices independently reproduced, 177,368 selected original clauses and 69,556 compact pure RUP additions independently accepted. The worker's 98,012 full additions are also included in compressed proof streams.

In screen/, compile each .cpp with g++ -O3 -std=c++17; stream the stdout of these programs as the exact input to the next stage, saving intermediate gzip outputs:
    ./central_h3_outer_count_screen 4 3
    ./h3_projected_core_mask_screen h3-cross-deficit-compiled-7812.in
    ./central_h3_rank_prop_endpoint
    ./central_h3_order_crossing_screen_v8
    ./central_h3_partial_middle_pattern_prop

In base/, standard Python and python-sat for helper imports (not for a solver during replay):
    python make_partial_middle12_controls.py
    python partial_middle12_clause_controls.py 2
    python verify-coverage.py 4
    g++ -O3 -std=c++17 rank_rup_monotone_fast.cpp -o rank_rup_monotone_fast
    python verify-forward-branches.py 180224 53248 311296 282624 425984 167936 299008 573440 544768 688128 561152 819200 802816 790528

The actual control generator deletes down from 200 genuine complete-middle stocks. All 3000 resulting M2 stocks satisfy the exact mode clauses (345,000 checks) and cone-witness clauses (21,282,000 checks); this specifically checks the new conditional clauses, not fixed cardinality of the control stocks. This is a complete exclusion of precisely the stated central branch. The prior necessary geometric predicates and provenance are in the earlier central h3 cross-deficit archives. No converse of the necessary model asserted.
