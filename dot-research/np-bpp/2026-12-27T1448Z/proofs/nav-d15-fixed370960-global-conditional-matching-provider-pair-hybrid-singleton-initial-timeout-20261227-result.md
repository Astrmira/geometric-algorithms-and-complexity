# Fixed d15 n30 raw global conditional matching/provider pair game: initial numerical timeout

2026-12-27, NAV. Predeclared one diagnostic on existing actual proper OR3 source n=30,m=150,d=15, seed370960 raw-only source note root-b2-source-d15-fixed-n30-seed370960-raw-only.json. Literal [v,b] means actual bit v=b. Read ONLY rows/n/seed; no prior source word, witness, target or old optimizer output used. Exact original rows retained. SHA256 of compact actual rows JSON b1f79730c273dc071f72c7573d32192928f31179ad5711de923878243bc749e5.

Use constructive global quadratic hybrid signed action LP of prior proof, SINGLETON candidate bank (two possible states for each remaining actual variable), base true-matching and full-provider f/g plus all actual single-anchor conditional f/g and seven-state original row lambda/local unary/pair moments. Optional provider-per-row-state allocation variables omitted in this predeclared diagnostic to keep LP size. Actual per-var provider upper q_v=max(pos,neg), not balanced3 assumption. All source variables have degree15 so unsigned matching saturates all by Hall, and any exact target can be canonicalized to one supporting a true full-variable matching; actual source may be NO but chart infeasibility not asserted.

Fixed policy declared before running: HiGHS scipy numeric adversary-side LP, 120s per solve, 600s total, max30 pins. Exact dual-based rational conservative bound if optimal marginals returned: round nonnegative action weights and chart inequality/equality duals at denominator10^6, bound residual over every chart variable in [0,1] by sparse integer residual positive sum (formula in replay script). Sample singleton action from rounded normalized weights with fixed PRNG seed370960, unpinned default zero for diagnostic incumbent display only. Stop first nonoptimal/time cap or missing certificate; no restart/tuning/other stock. The genuine mathematical pair chart may be feasible or infeasible separately.

One actual execution, scipy1.17.0/numpy2.3.5, threads option1 sent to HiGHS (SciPy warned unrecognized and forwards).
Chart built:
- variables 119,415 (excluding adversary rate coordinate);
- base chart 69,015 inequalities,108,360 equality rows;
- 700,917 sparse nonzeros;
- source caps [10,8,8,8,9,9,9,9,12,11,8,8,8,10,9,10,8,10,8,8,8,8,10,11,10,9,8,8,9,9].
Initial 60 singleton action inequalities appended. Actual zero-fill original row defect 22.

RESULT: initial optimization returned status1 at 120.39531741099927 seconds, "Time limit reached. (HiGHS Status 13: model_status is Time limit reached; primal_status is None)". No numeric optimum, no dual action weights, no rational rate bound, no physical pins, no new word. Stopped exactly according to predeclared cap. No second attempt. UNKNOWN for this diagnostic, no exact LP infeasibility or source NO inference. It demonstrates a solver bottleneck at this explicit chart size, not a mathematical failure of the global game or canonical premise.

Raw tool output:
{"kind":"chart","n":30,"m":150,"num_vars":119415,"ub":69015,"eq":108360,"nnz":700917,"qv":[10,8,8,8,9,9,9,9,12,11,8,8,8,10,9,10,8,10,8,8,8,8,10,11,10,9,8,8,9,9],"raw_sha":"b1f79730c273dc071f72c7573d32192928f31179ad5711de923878243bc749e5","predeclared":{"singletons":true,"optional_pattern_allocations":false,"seed":370960,"round_den":1000000,"time_per":120,"time_total":600,"max_pins":30,"fill_unpinned":0}}
{"kind":"stop","why":"solver_nonoptimal","status":1,"message":"Time limit reached. (HiGHS Status 13: model_status is Time limit reached; primal_status is None)","step":0,"seconds":120.39531741099927,"pins":{},"zero_fill_loss":22}

Replay source frozen separately: nav-d15-fixed370960-global-conditional-matching-provider-pair-hybrid-singleton-predeclared-replay-20261227.py. Set RAW_JSON to the exact raw-only note text before this script. The rounded rational dual certificate routine was prepared but NEVER triggered because first solve timed out. No output witness was produced.
