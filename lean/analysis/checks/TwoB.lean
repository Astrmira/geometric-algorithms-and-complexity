module

public import EpsNetsAnalysis.TwoB.All

open EpsNets3D EpsNets3D.TwoB

-- 定义边界与原问题的量词。
#print SemiAxisEllipse2.contains
#print Bucket
#print inside
#print StrongNet
#print StrongNetAtLeast
#print invAck
#check full_two_b_false
#check no_linear_strong_net
#check inverse_ackermann_lower
#check bucket_both
#check bucket_at_least
#check fat_lower

-- 分别检查构造、抽样、实几何和无条件结论的传递依赖。
#print axioms recursive_cubics
#print axioms Dense.sample
#print axioms cubic_hypographs_embed_in_almost_circular_ellipses
#print axioms table_to_bucket
#print axioms hard_size
#print axioms Obstruction.copies
#print axioms full_two_b_false
#print axioms no_linear_strong_net
#print axioms inverse_ackermann_lower
#print axioms bucket_both
#print axioms bucket_at_least
#print axioms fat_lower

-- 对偶网、深度二配对、全轴上包络与实际椭圆并集。
#print DualNetStrict
#print DualNetAtLeast
#print logInv
#print Exposed
#check dual_log_lower
#check dual_log_at_least
#check many_pairs
#check cubic_switches
#check cubic_envelope
#check ellipse_switches
#check ellipse_union
#print axioms dual_log_lower
#print axioms dual_log_at_least
#print axioms many_pairs
#print axioms cubic_switches
#print axioms cubic_envelope
#print axioms ellipse_switches
#print axioms ellipse_union

-- 原始网匹配上界。包括显式的跨度因子、同时管开闭范围的版本和胖度版本。
#print Upper.Window
#print Upper.windowHit
#print Upper.hit
#print Upper.absolute
#check Upper.net_window_steps
#check Upper.net_window
#check fixed_bucket_upper
#check fat_upper
#check sharp_bucket
#print axioms DS.bound
#print axioms Upper.Strategy.cover
#print axioms Upper.Strip.repair
#print axioms Upper.Narrow.chords
#print axioms Upper.Fan.count
#print axioms Upper.Colorable.population_bound
#print axioms Upper.no_exclusive_five
#print axioms Upper.Model.layer
#print axioms Upper.strict_model
#print axioms Upper.net_window_steps
#print axioms Upper.net_window
#print axioms fixed_bucket_upper
#print axioms fat_upper
#print axioms sharp_bucket

-- 检查区间退化时的精确分界、最小值和最坏值的实际取得。
#print LinearWindow
#print netSizes
#print optimum
#print optima
#print worst
#print attains
#print Fits
#print bucketQuery
#print loss
#check single_ratio_upper
#check single_ratio_lower
#check interval_dichotomy
#check exact_order
#print axioms single_ratio_upper
#print axioms single_ratio_lower
#print axioms interval_dichotomy
#print axioms exact_order

-- 从原始定义到全整数、全严格的有限表，检查精确最坏值的取得。
#print Integral.Frame
#print Integral.sign
#print Integral.Valid
#print Integral.Matches
#print Integral.Copy
#print Integral.Certificate
#print Integral.Strict
#print Integral.load
#print Integral.Misses
#print Integral.reaches
#print Integral.above
#print Integral.tiny
#print axioms Integral.Valid.identity
#check Integral.all_traces
#check Integral.integer_anchored_lower
#check Integral.integer_fits
#check Integral.integer_exact
#print axioms Integral.all_traces
#print axioms Integral.integer_anchored_lower
#print axioms Integral.integer_fits
#print axioms Integral.integer_exact

-- 仅有整数和有限集合的命题，倒数门槛与桶宽的量词可分离。
#print Integral.Hard
#check Integral.hard_all
#check Integral.integer_counterexamples
#print axioms Integral.integer_counterexamples

-- 有限点集上的逐迹等价和原始胖度谓词。
#print SemiAxisEllipse2.isFat
#print SameTable
#print InnerWindow
#print innerQuery
#print fatQuery
#print axioms SameTable.strict
#print axioms SameTable.strong
#check window_open_table
#check window_inner_table
#check fat_exact_order
#print axioms window_open_table
#print axioms window_inner_table
#print axioms fat_exact_order

-- 十五点样例覆盖任意正整数 L，逐项核验严格比较。
#print Integral.Demo.p₀
#print Integral.Demo.c₀
#print Integral.Demo.row
#print Integral.Demo.col
#print axioms Integral.Demo.disks_compare
#check Integral.Demo.demo
#print axioms Integral.Demo.demo

-- 只用标准实数算术和有限集陈述原问题与严格反例，无隐藏的范围族限制。
#print axioms unpack_open
#check question
#check counterexample
#print axioms question
#print axioms counterexample

-- 局部反例与严格凸位置。
#print Patch.Near
#print Patch.closeTo
#print Patch.Prominent
#print Patch.Defeats
#print Patch.cheap
#print Patch.query
#print axioms Patch.read_test
#print axioms Patch.hard
#check Patch.patch_limit
#check Patch.table
#check Patch.local_failure
#check Patch.local_lower
#print axioms Patch.patch_limit
#print axioms Patch.table
#print axioms Patch.local_failure
#print axioms Patch.local_lower

-- 同一个光滑函数、局部曲率和所有门槛。
#print Patch.X
#print Patch.Y
#print Patch.flat
#print Patch.turn
#print Patch.arc
#print Patch.lifted
#print Patch.pattern
#print Patch.onGraph
#print Patch.represented
#print Patch.universal
#print axioms Patch.assemble
#print axioms Patch.coded_visit
#print axioms Patch.curved
#check Patch.smooth_patterns
#check Patch.smooth_failure
#check Patch.smooth_lower
#check Patch.flat.all_zero
#check Patch.arc_failure
#print axioms Patch.smooth_patterns
#print axioms Patch.smooth_failure
#print axioms Patch.smooth_lower
#print axioms Patch.flat.all_zero
#print axioms Patch.arc_failure

-- 固定参数弧上的解析上界、接触条件与光滑反例。
#print Carrier.linear
#print Carrier.lies
#print Carrier.allowed
#print Carrier.flatAt
#print Carrier.level
#print Carrier.bent
#print Carrier.few
#print Carrier.chartX
#print Carrier.chartY
#print Carrier.reference
#print axioms Carrier.rolle
#print axioms Carrier.bound_forms
#print axioms Carrier.grid_hits
#print axioms Carrier.cuts_linear
#print axioms Carrier.coeff_positive
#print axioms Carrier.size_pos
#check Carrier.compact_bound
#check Carrier.analytic_bound
#check Carrier.analytic_linear
#check Carrier.contact
#check Carrier.no_contact_linear
#check Carrier.separation
#check Carrier.reference_contact
#print axioms Carrier.compact_bound
#print axioms Carrier.analytic_bound
#print axioms Carrier.analytic_linear
#print axioms Carrier.contact
#print axioms Carrier.no_contact_linear
#print axioms Carrier.separation
#print axioms Carrier.reference_contact
