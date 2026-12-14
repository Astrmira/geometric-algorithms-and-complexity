module

public import EpsNetsAnalysis.TwoB.All
public import EpsNetsAnalysis.Transversals.Weak.Maximum
public import EpsNetsAnalysis.Transversals.Dual.Maximum
public import EpsNetsAnalysis.Transversals.Remaining.FreeRatios
public import EpsNetsAnalysis.Transversals.ChapterSix
public import EpsNetsAnalysis.Transversals.Profile.Threshold
public import EpsNetsAnalysis.Transversals.Treetop.Tetra

-- 同时打印输入条件和公理依赖，便于逐项对照正文。
open EpsNets3D EpsNets3D.Transversals

-- 第 4、5 章。检查列度、平均分布、抽样顺序和三个不同的网问题。
#print TwoB.Dense
#print TwoB.avg
#check TwoB.avg_miss
#check TwoB.avg_pair_le
#check TwoB.recursive_cubics
#check TwoB.Dense.sample
#check TwoB.Upper.Strategy.integral
#check TwoB.Upper.no_exclusive_five
#check TwoB.Upper.Layer.guards
#check TwoB.sharp_bucket
#check Weak.sharp_weak
#check Dual.sharp_dual
#check Ratios.palette
#print axioms TwoB.recursive_cubics
#print axioms TwoB.avg_miss
#print axioms TwoB.avg_pair_le
#print axioms TwoB.Dense.avg_gain
#print axioms TwoB.Dense.sample
#print axioms TwoB.Upper.Strategy.integral
#print axioms TwoB.Upper.no_exclusive_five
#print axioms TwoB.Upper.Layer.guards
#print axioms TwoB.sharp_bucket
#print axioms Weak.sharp_weak
#print axioms Dual.sharp_dual
#print axioms Ratios.palette

-- 第 6 章。区分给定分配方案的估计与方案的存在性。
#print W.covers
#print W.Plan
#check W.transferred
#check W.plan_exists
#check W.covers_pair
#check W.due_limit
#check W.expected_contacts
#check thinning_proved
#check W1_proved
#check chapter_six
#print axioms W.transferred
#print axioms W.plan_exists
#print axioms W.covers_pair
#print axioms W.due_limit
#print axioms W.expected_contacts
#print axioms thinning_proved
#print axioms W1_proved
#print axioms chapter_six

-- 第 9 章。保留集和交换表先于遗漏集。另列各几何族的实例。
#print Switch.tableSum
#print Switch.Band
#print Switch.Certified
#check Switch.Dense.ready_eventually
#check Switch.Sparse.ready_family
#check Switch.Draw.near_income
#check Switch.Stage.near_or_drop
#check Switch.Stage.moments
#check Switch.all_inputs
#check Switch.Dense.switch_estimate
#check Switch.Sparse.switch_estimate
#print Profile.Family
#check Profile.halfspace_family
#check Profile.ball_family
#check Profile.unit_family
#check Profile.open_family
#check Profile.ellipse_family
#check Profile.quadrant_family
#check Profile.threshold_profile
#check Profile.common_sample
#print axioms Switch.Dense.ready_eventually
#print axioms Switch.Sparse.ready_family
#print axioms Switch.Draw.near_income
#print axioms Switch.Stage.near_or_drop
#print axioms Switch.Stage.moments
#print axioms Switch.all_inputs
#print axioms Switch.Dense.switch_estimate
#print axioms Switch.Sparse.switch_estimate
#print axioms Profile.halfspace_family
#print axioms Profile.ball_family
#print axioms Profile.unit_family
#print axioms Profile.open_family
#print axioms Profile.ellipse_family
#print axioms Profile.quadrant_family
#print axioms Profile.threshold_profile
#print axioms Profile.common_sample

-- 第 13 章。检查指定点数、位长、一般位置和球极投影后的结论。
#print Treetop.Levels.IntegerBits
#print Treetop.Levels.Avoid
#print Treetop.Levels.bound
#check Treetop.Levels.to_bits
#check Treetop.Levels.delaunay_rate
#check Treetop.Levels.tetra
#print axioms Treetop.Levels.to_bits
#print axioms Treetop.Levels.delaunay_rate
#print axioms Treetop.Levels.tetra
