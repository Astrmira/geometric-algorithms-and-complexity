module

public import EpsNetsAnalysis.Transversals.All

open EpsNets3D.Transversals

-- 复核总稿谓词和保留的几何假设。
#print EpsNets3D.Transversals.AxisRect
#print EpsNets3D.Transversals.WeakNet
#print EpsNets3D.Transversals.SampleBound
#print EpsNets3D.Transversals.W1
#print EpsNets3D.Transversals.Thin
#print EpsNets3D.Transversals.Thinning
#print EpsNets3D.Transversals.Refines
#print EpsNets3D.Transversals.H

-- 查验无条件结论与条件结论的完整类型。
#check EpsNets3D.Transversals.four_draws
#check EpsNets3D.Transversals.scan_count
#check EpsNets3D.Transversals.sample_bound
#check EpsNets3D.Transversals.weak_lower
#check EpsNets3D.Transversals.chapter_six_of_W1
#check EpsNets3D.Transversals.chapter_six_of_thinning
#check EpsNets3D.Transversals.critical_upper
#check EpsNets3D.Transversals.critical_asymptotic
#check EpsNets3D.Transversals.truncated_tail
#print EpsNets3D.Transversals.W.Plan
#print EpsNets3D.Transversals.sampleRate
#check EpsNets3D.Transversals.W.plan_exists
#check EpsNets3D.Transversals.W.due_limit
#check EpsNets3D.Transversals.W.expected_contacts
#check EpsNets3D.Transversals.thinning_proved
#check EpsNets3D.Transversals.W1_proved
#check EpsNets3D.Transversals.chapter_six
#check EpsNets3D.Transversals.W7_tail
#check EpsNets3D.Transversals.W7
#print EpsNets3D.Transversals.Weak.net
#check EpsNets3D.Transversals.Weak.sharp_weak
#check EpsNets3D.Transversals.Weak.weak_order
#print EpsNets3D.Transversals.Parity.Expands
#print EpsNets3D.Transversals.Parity.localHull
#print EpsNets3D.Transversals.Parity.base
#print EpsNets3D.Transversals.Parity.branch
#print EpsNets3D.Transversals.Parity.SC
#print EpsNets3D.Transversals.Parity.threshold
#print EpsNets3D.Transversals.Parity.rounds
#print EpsNets3D.Transversals.Parity.radius
#check EpsNets3D.Transversals.Parity.dependency_cut
#check EpsNets3D.Transversals.Parity.weight_cut
#check EpsNets3D.Transversals.Parity.uniform_feasible
#check EpsNets3D.Transversals.Parity.packing_upper
#check EpsNets3D.Transversals.Parity.signed_bound
#check EpsNets3D.Transversals.Parity.rank_local
#check EpsNets3D.Transversals.Parity.split_box
#print EpsNets3D.Transversals.Prob.Experiment
#print EpsNets3D.Transversals.Prob.Experiment.risk
#print EpsNets3D.Transversals.Prob.Experiment.energy
#print EpsNets3D.Transversals.Prob.Experiment.null
#print EpsNets3D.Transversals.Prob.Experiment.planted
#print EpsNets3D.Transversals.Prob.Experiment.Poly
#check EpsNets3D.Transversals.Prob.Bias.density_eq
#check EpsNets3D.Transversals.Prob.Bias.edge_parts
#check EpsNets3D.Transversals.Prob.Bias.edge_third
#check EpsNets3D.Transversals.Prob.edge_unique
#check EpsNets3D.Transversals.Prob.Experiment.planted_stat
#check EpsNets3D.Transversals.Prob.Experiment.poly_projection
#check EpsNets3D.Transversals.Prob.Experiment.poly_orthogonal
#check EpsNets3D.Transversals.Prob.Experiment.low_degree
#check EpsNets3D.Transversals.Prob.Experiment.detection
#check EpsNets3D.Transversals.Prob.Experiment.test_mean
#check EpsNets3D.Transversals.Prob.Experiment.test_null_var
#check EpsNets3D.Transversals.Prob.Experiment.risk_bounds
#check EpsNets3D.Transversals.Prob.Experiment.oracle_lower
#check EpsNets3D.Transversals.Prob.Experiment.isolated_many
#check EpsNets3D.Transversals.Prob.Experiment.linear_oracle
#check EpsNets3D.Transversals.Prob.Experiment.no_recovery
#print EpsNets3D.Transversals.Shallow.Strict
#print EpsNets3D.Transversals.Shallow.Regular
#check EpsNets3D.Transversals.Shallow.shallow
#check EpsNets3D.Transversals.Shallow.support_bound
#check EpsNets3D.Transversals.Shallow.preserve
#check EpsNets3D.Transversals.Shallow.access
#print EpsNets3D.Transversals.Shallow.Lifted
#print EpsNets3D.Transversals.Shallow.half
#print EpsNets3D.Transversals.Shallow.mass
#print EpsNets3D.Transversals.Shallow.upper
#print EpsNets3D.Transversals.Shallow.shallowSize
#check EpsNets3D.Transversals.Shallow.halfspaces
#check EpsNets3D.Transversals.Shallow.shallow_half
#check EpsNets3D.Transversals.Shallow.trace_net
#check EpsNets3D.Transversals.Shallow.strong
#check EpsNets3D.Transversals.Shallow.strict_net
#check EpsNets3D.Transversals.Shallow.cut_bound
#check EpsNets3D.Transversals.Shallow.delta_log
#check EpsNets3D.Transversals.Shallow.relative_sample
#check EpsNets3D.Transversals.Shallow.represent
#check EpsNets3D.Transversals.Shallow.repair_cost
#check EpsNets3D.Transversals.Shallow.Lifted.net
#check EpsNets3D.Transversals.Shallow.Lifted.extremal
#check EpsNets3D.Transversals.Shallow.balls
#check EpsNets3D.Transversals.Shallow.ellipses
#check EpsNets3D.Transversals.Shallow.shrink
#check EpsNets3D.Transversals.Shallow.skeleton
#check EpsNets3D.Transversals.Shallow.Lifted.refines
#check EpsNets3D.Transversals.Shallow.Lifted.finite
#print EpsNets3D.Transversals.Grid.fits
#print EpsNets3D.Transversals.Grid.profile
#print EpsNets3D.Transversals.Grid.width
#check EpsNets3D.Transversals.Grid.partition
#check EpsNets3D.Transversals.Grid.strict_lower
#check EpsNets3D.Transversals.Grid.integer_lower
#check EpsNets3D.Transversals.Grid.left_size
#check EpsNets3D.Transversals.Grid.real_lower
#check EpsNets3D.Transversals.Grid.joint_balls
#check EpsNets3D.Transversals.Grid.joint_ellipses
#check EpsNets3D.Transversals.Grid.simultaneous
#check EpsNets3D.Transversals.Grid.omission
#check EpsNets3D.Transversals.Grid.omission_three
#check EpsNets3D.Transversals.Grid.width_ratio
#print EpsNets3D.Transversals.UnitBall.localUnit
#print EpsNets3D.Transversals.UnitBall.Allowed
#print EpsNets3D.Transversals.UnitBall.unit
#check EpsNets3D.Transversals.UnitBall.theorem_A
#check EpsNets3D.Transversals.UnitBall.integer_grid
#check EpsNets3D.Transversals.UnitBall.unit_compare
#check EpsNets3D.Transversals.UnitBall.chord_test
#check EpsNets3D.Transversals.UnitBall.sign
#print EpsNets3D.Transversals.Short.factor
#print EpsNets3D.Transversals.Short.numerator
#print EpsNets3D.Transversals.Short.site
#print EpsNets3D.Transversals.Short.capacity
#check EpsNets3D.Transversals.Short.integer_grid
#check EpsNets3D.Transversals.Short.signed_test
#check EpsNets3D.Transversals.Short.rep
#check EpsNets3D.Transversals.Short.limit_pow
#print EpsNets3D.Transversals.Omit.Fixed
#print EpsNets3D.Transversals.Omit.touches
#print EpsNets3D.Transversals.Omit.order
#print EpsNets3D.Transversals.Omit.Carries
#check EpsNets3D.Transversals.Omit.fixed_thresholds
#check EpsNets3D.Transversals.Omit.uniform
#check EpsNets3D.Transversals.Omit.Carries.omitted
#check EpsNets3D.Transversals.Omit.Carries.three
#check EpsNets3D.Transversals.Omit.thousand_three
#check EpsNets3D.Transversals.Omit.four
#check EpsNets3D.Transversals.Omit.touch_paths
#print EpsNets3D.Transversals.Profile.frac
#print EpsNets3D.Transversals.Profile.gain
#print EpsNets3D.Transversals.Profile.b
#print EpsNets3D.Transversals.Profile.affine
#print EpsNets3D.Transversals.Profile.openUnit
#print EpsNets3D.Transversals.Profile.contains
#check EpsNets3D.Transversals.Profile.uniform
#check EpsNets3D.Transversals.Profile.upper_profile
#check EpsNets3D.Transversals.Profile.maximum
#check EpsNets3D.Transversals.Profile.ball_lift
#check EpsNets3D.Transversals.Profile.open_unit_lift
#check EpsNets3D.Transversals.Profile.plane_lift
#print EpsNets3D.Transversals.Dual.Good
#print EpsNets3D.Transversals.Dual.Arcs
#print EpsNets3D.Transversals.Dual.Paint
#print EpsNets3D.Transversals.Dual.panel
#print EpsNets3D.Transversals.Dual.trace
#check EpsNets3D.Transversals.Dual.panel_pairs
#check EpsNets3D.Transversals.Dual.real_arcs
#check EpsNets3D.Transversals.Dual.Good.pairs
#check EpsNets3D.Transversals.Dual.Protect.save
#check EpsNets3D.Transversals.Dual.bow_bounds
#check EpsNets3D.Transversals.Dual.peak_gap
#check EpsNets3D.Transversals.Dual.tag_no_five
#check EpsNets3D.Transversals.Dual.paint

#print axioms EpsNets3D.DigitPaths.realize_power
#print EpsNets3D.Transversals.Opt.Maximum
#print EpsNets3D.Transversals.Thin.Simple
#print EpsNets3D.Transversals.Dual.Portion
#print EpsNets3D.Transversals.Dual.query
#print EpsNets3D.Transversals.Dual.Interval
#print EpsNets3D.Transversals.Dual.weight
#check EpsNets3D.Transversals.Opt.maximum
#check EpsNets3D.Transversals.Thin.Simple.net
#check EpsNets3D.Transversals.Dual.selected_simple
#check EpsNets3D.Transversals.Dual.reduce_table
#check EpsNets3D.Transversals.Dual.plane
#check EpsNets3D.Transversals.Dual.sharp_dual
#check EpsNets3D.Transversals.Dual.dual_order
#print EpsNets3D.Transversals.Nav.Cover
#print EpsNets3D.Transversals.Nav.Feasible
#print EpsNets3D.Transversals.Nav.edge
#print EpsNets3D.Transversals.Nav.gap
#print EpsNets3D.Transversals.Nav.Spherical
#print EpsNets3D.Transversals.Flat.Half
#check EpsNets3D.Transversals.Nav.Solvable.optimal
#check EpsNets3D.Transversals.Nav.kissing_config
#check EpsNets3D.Transversals.Nav.Valid.kissing
#check EpsNets3D.Transversals.Nav.Valid.gap_le
#check EpsNets3D.Transversals.Flat.Trio.two
#check EpsNets3D.Transversals.Flat.Broad.no_triple
#check EpsNets3D.Transversals.Flat.halfplane_bound
#check EpsNets3D.Transversals.Flat.inversion
#check EpsNets3D.Transversals.Flat.flat_gap
#print EpsNets3D.Transversals.Circle.Chart
#print EpsNets3D.Transversals.Circle.Near
#print EpsNets3D.Transversals.Circle.spectrum
#check EpsNets3D.Transversals.Circle.Track.three
#check EpsNets3D.Transversals.Circle.circle_bound
#check EpsNets3D.Transversals.Circle.sharp_circle
#check EpsNets3D.Transversals.Circle.heptagon
#check EpsNets3D.Transversals.Circle.family
#check EpsNets3D.Transversals.Circle.kiss_two
#check EpsNets3D.Transversals.Circle.rigidity
#print EpsNets3D.Transversals.Moment.SA
#print EpsNets3D.Transversals.Moment.MatrixPSD
#print EpsNets3D.Transversals.Moment.sdp
#print EpsNets3D.Transversals.Clone.Table
#print EpsNets3D.Transversals.Clone.Ribbon
#print EpsNets3D.Transversals.Clone.value
#check EpsNets3D.Transversals.Moment.psd_iff
#check EpsNets3D.Transversals.Moment.monotone
#check EpsNets3D.Transversals.Clone.sharp
#check EpsNets3D.Transversals.Clone.aggregation_strict
#check EpsNets3D.Transversals.Clone.thin_annulus
#check EpsNets3D.Transversals.Clone.six_site
#check EpsNets3D.Transversals.Clone.plane_both
#print EpsNets3D.Transversals.Uniform.Complete
#print EpsNets3D.Transversals.Uniform.crossing
#print EpsNets3D.Transversals.Tier.Table
#check EpsNets3D.Transversals.Uniform.piecewise
#check EpsNets3D.Transversals.Uniform.gap_limit
#check EpsNets3D.Transversals.Uniform.graph
#check EpsNets3D.Transversals.Uniform.one_edge
#check EpsNets3D.Transversals.Moment.embed_sa
#check EpsNets3D.Transversals.Moment.embed_psd
#check EpsNets3D.Transversals.Tier.fractional
#check EpsNets3D.Transversals.Tier.sharp_moments
#check EpsNets3D.Transversals.Tier.four_cost
#print EpsNets3D.Transversals.Orbit.Exact
#print EpsNets3D.Transversals.Orbit.position
#print EpsNets3D.Transversals.Nav.Signs
#check EpsNets3D.Transversals.Orbit.four
#check EpsNets3D.Transversals.Orbit.dimensions
#check EpsNets3D.Transversals.Orbit.large_gap
#check EpsNets3D.Transversals.Orbit.semidefinite
#check EpsNets3D.Transversals.Nav.approximate
#check EpsNets3D.Transversals.Nav.Signs.stable
#check EpsNets3D.Transversals.Orbit.geometric
#print EpsNets3D.Transversals.Hyp.Surface
#print EpsNets3D.Transversals.Hyp.Configuration
#print EpsNets3D.Transversals.Hyp.compare
#print EpsNets3D.Transversals.Hyp.Induced
#print EpsNets3D.Transversals.Torus.targets
#check EpsNets3D.Transversals.Hyp.comparison
#check EpsNets3D.Transversals.Hyp.Surface.lift_inv
#check EpsNets3D.Transversals.Hyp.transfer
#check EpsNets3D.Transversals.Hyp.row_form
#check EpsNets3D.Transversals.Hyp.col_form
#check EpsNets3D.Transversals.Hyp.plane
#check EpsNets3D.Transversals.Hyp.unbounded
#check EpsNets3D.Transversals.Hyp.embedding
#check EpsNets3D.Transversals.Torus.realization
#check EpsNets3D.Transversals.Torus.unbounded_high
#print EpsNets3D.Transversals.Cluster.Spec
#print EpsNets3D.Transversals.Cluster.Strict
#print EpsNets3D.Transversals.Cluster.ratio
#check EpsNets3D.Transversals.Cluster.chart
#check EpsNets3D.Transversals.Cluster.pairs
#check EpsNets3D.Transversals.Cluster.direction
#check EpsNets3D.Transversals.Cluster.uniform
#check EpsNets3D.Transversals.Cluster.simultaneous
#check EpsNets3D.Transversals.Cluster.limit
#check EpsNets3D.Transversals.Cluster.bound
#check EpsNets3D.Transversals.Cluster.per_copy
#print EpsNets3D.Transversals.Cluster.Good
#print EpsNets3D.Transversals.Cluster.Clear
#check EpsNets3D.Transversals.Cluster.integer
#check EpsNets3D.Transversals.Cluster.constants
#check EpsNets3D.Transversals.Cluster.Good.safe
#check EpsNets3D.Transversals.Round.signs
#check EpsNets3D.Transversals.Round.bound
#print EpsNets3D.Transversals.Energy.Common
#print EpsNets3D.Transversals.Energy.Balance
#check EpsNets3D.Transversals.Energy.small_value
#check EpsNets3D.Transversals.Energy.three
#check EpsNets3D.Transversals.Energy.Common.outside
#check EpsNets3D.Transversals.Energy.Balance.improve
#check EpsNets3D.Transversals.Energy.diagonal
#print EpsNets3D.Transversals.Rank.Act
#print EpsNets3D.Transversals.Rank.Low
#print EpsNets3D.Transversals.Rank.State
#print EpsNets3D.Transversals.Rank.Relax
#print EpsNets3D.Transversals.Rank.Clause
#print EpsNets3D.Transversals.Rank.Local
#print EpsNets3D.Transversals.Rank.WithBudget
#print EpsNets3D.Transversals.Rank.level
#check EpsNets3D.Transversals.Rank.refute
#check EpsNets3D.Transversals.Rank.budget_exact
#check EpsNets3D.Transversals.Rank.codimension
#check EpsNets3D.Transversals.Rank.first
#check EpsNets3D.Transversals.Rank.worst
#check EpsNets3D.Transversals.Rank.attained
#check EpsNets3D.Transversals.Rank.Relax.lp
#print EpsNets3D.Transversals.Rank.Nodes
#print EpsNets3D.Transversals.Rank.coeff
#print EpsNets3D.Transversals.Rank.scale
#print EpsNets3D.Transversals.Rank.lawAt
#print EpsNets3D.Transversals.Rank.sequence
#check EpsNets3D.Transversals.Rank.lower
#check EpsNets3D.Transversals.Rank.wide
#check EpsNets3D.Transversals.Rank.narrow
#check EpsNets3D.Transversals.Rank.Nodes.lower
#check EpsNets3D.Transversals.Rank.Low.reconstruct
#check EpsNets3D.Transversals.Rank.large_scale
#check EpsNets3D.Transversals.Rank.coeff_bound
#check EpsNets3D.Transversals.Rank.drift_total
#check EpsNets3D.Transversals.Rank.full_product
#check EpsNets3D.Transversals.Rank.simple_bound
#check EpsNets3D.Transversals.Rank.padding
#print EpsNets3D.Transversals.Rank.Interval
#print EpsNets3D.Transversals.Rank.Damped
#check EpsNets3D.Transversals.Rank.rank_complete
#check EpsNets3D.Transversals.Rank.upper
#check EpsNets3D.Transversals.Rank.wave_damped
#check EpsNets3D.Transversals.Rank.certificate
#check EpsNets3D.Transversals.Rank.interval_proof
#check EpsNets3D.Transversals.Rank.State.remainder
#print EpsNets3D.Transversals.Rank.Slots
#print EpsNets3D.Transversals.Rank.gaps
#print EpsNets3D.Transversals.Rank.sosValue
#print EpsNets3D.Transversals.Rank.Seven.IntegerFamily
#check EpsNets3D.Transversals.Rank.fixed_gap
#check EpsNets3D.Transversals.Rank.approach
#check EpsNets3D.Transversals.Rank.euclidean_upper
#check EpsNets3D.Transversals.Rank.Seven.in_all_dimensions
#check EpsNets3D.Transversals.Rank.Seven.small_witness
#check EpsNets3D.Transversals.Rank.Seven.large_witness
#check EpsNets3D.Transversals.Rank.Seven.obstruction
#check EpsNets3D.Transversals.Rank.Slots.expected
#check EpsNets3D.Transversals.Rank.Slots.pseudo
#check EpsNets3D.Transversals.Rank.Slots.square
#print EpsNets3D.Transversals.Switch.Chip
#print EpsNets3D.Transversals.Switch.Stage
#check EpsNets3D.Transversals.Switch.Stage.forall_marks
#check EpsNets3D.Transversals.Switch.Stage.exponential
#check EpsNets3D.Transversals.Switch.Stage.ExpBound.join
#check EpsNets3D.Transversals.Switch.Chip.finish
#check EpsNets3D.Transversals.Prob.Law.exponential
#print EpsNets3D.Transversals.Switch.Window
#print EpsNets3D.Transversals.Switch.Ready
#check EpsNets3D.Transversals.Switch.identity_layers
#check EpsNets3D.Transversals.Switch.progress.succ
#check EpsNets3D.Transversals.Switch.progress.homogeneous
#check EpsNets3D.Transversals.Switch.Window.advance
#check EpsNets3D.Transversals.Switch.recover_sum
#check EpsNets3D.Transversals.Switch.Draw.paid

-- 模块 · Trimming
#print axioms EpsNets3D.Transversals.draws_nonneg
#print axioms EpsNets3D.Transversals.draws_mass
#print axioms EpsNets3D.Transversals.trim_lower

-- 模块 · Rectangles
#print axioms EpsNets3D.Transversals.mem_box
#print axioms EpsNets3D.Transversals.rect_product
#print axioms EpsNets3D.Transversals.subset_box
#print axioms EpsNets3D.Transversals.box_rect
#print axioms EpsNets3D.Transversals.four_draws
#print axioms EpsNets3D.Transversals.heavy_valid
#print axioms EpsNets3D.Transversals.heavy_cover
#print axioms EpsNets3D.Transversals.weak_of_hits
#print axioms EpsNets3D.Transversals.heavy_atom
#print axioms EpsNets3D.Transversals.weak_lower

-- 模块 · Rounding
#print axioms EpsNets3D.Transversals.hits_exist
#print axioms EpsNets3D.Transversals.costs_nonempty
#print axioms EpsNets3D.Transversals.cost_unit
#print axioms EpsNets3D.Transversals.exp_margin
#print axioms EpsNets3D.Transversals.residual_small
#print axioms EpsNets3D.Transversals.shrink
#print axioms EpsNets3D.Transversals.round_cover
#print axioms EpsNets3D.Transversals.piercing_bound
#print axioms EpsNets3D.Transversals.weak_upper_of_bounds

-- 模块 · BoxMass
#print axioms EpsNets3D.Transversals.draws_sum
#print axioms EpsNets3D.Transversals.draws_mono
#print axioms EpsNets3D.Transversals.quad_nonneg
#print axioms EpsNets3D.Transversals.candidates_valid
#print axioms EpsNets3D.Transversals.inside_mass
#print axioms EpsNets3D.Transversals.potential_lower
#print axioms EpsNets3D.Transversals.residual_valid
#print axioms EpsNets3D.Transversals.groups_mono
#print axioms EpsNets3D.Transversals.subbox_lower

-- 模块 · Sampling
#print axioms EpsNets3D.Transversals.miss_mass
#print axioms EpsNets3D.Transversals.surviving_groups
#print axioms EpsNets3D.Transversals.average_step
#print axioms EpsNets3D.Transversals.sample_step
#print axioms EpsNets3D.Transversals.residual_union
#print axioms EpsNets3D.Transversals.sample_many
#print axioms EpsNets3D.Transversals.sample_arithmetic
#print axioms EpsNets3D.Transversals.packing_subset
#print axioms EpsNets3D.Transversals.sample_of_partition

-- 模块 · QuadScan
#print axioms EpsNets3D.Transversals.Scan.decode

-- 模块 · QuadPerm
#print axioms EpsNets3D.Transversals.realizes_iff
#print axioms EpsNets3D.Transversals.rows_eq
#print axioms EpsNets3D.Transversals.arrange
#print axioms EpsNets3D.Transversals.scan_count

-- 模块 · QuadWeights
#print axioms EpsNets3D.Transversals.draws_expansion
#print axioms EpsNets3D.Transversals.realized_weight
#print axioms EpsNets3D.Transversals.potential_probability
#print axioms EpsNets3D.Transversals.weights_total
#print axioms EpsNets3D.Transversals.weighted_count
#print axioms EpsNets3D.Transversals.partition_bound
#print axioms EpsNets3D.Transversals.sample_bound
#print axioms EpsNets3D.Transversals.weak_upper_of_fractional

-- 模块 · Depth
#print axioms EpsNets3D.Transversals.depth_steps
#print axioms EpsNets3D.Transversals.fractional_of_depth
#print axioms EpsNets3D.Transversals.fractional_bound_of_depth
#print axioms EpsNets3D.Transversals.costs_of_depth
#print axioms EpsNets3D.Transversals.weak_upper_of_depth

-- 模块 · GeneralPosition
#print axioms EpsNets3D.Transversals.Span.common_coord
#print axioms EpsNets3D.Transversals.Span.cross
#print axioms EpsNets3D.Transversals.Span.split_generic
#print axioms EpsNets3D.Transversals.Span.split_near
#print axioms EpsNets3D.Transversals.Span.old_inside
#print axioms EpsNets3D.Transversals.Span.equal_ends
#print axioms EpsNets3D.Transversals.general_position

-- 模块 · Compression
#print axioms EpsNets3D.Transversals.marks
#print axioms EpsNets3D.Transversals.choose_minimal
#print axioms EpsNets3D.Transversals.compress
#print axioms EpsNets3D.Transversals.copy_sum
#print axioms EpsNets3D.Transversals.depth_of_W1
#print axioms EpsNets3D.Transversals.chapter_six_of_W1

-- 模块 · Thinning
#print axioms EpsNets3D.Transversals.Span.free_by_contacts
#print axioms EpsNets3D.Transversals.packing_of_thin
#print axioms EpsNets3D.Transversals.W1_of_thinning
#print axioms EpsNets3D.Transversals.chapter_six_of_thinning

-- 模块 · W/Dyadic
#print axioms EpsNets3D.Transversals.W.wp
#print axioms EpsNets3D.Transversals.W.w0
#print axioms EpsNets3D.Transversals.W.w1
#print axioms EpsNets3D.Transversals.W.w2
#print axioms EpsNets3D.Transversals.W.w3
#print axioms EpsNets3D.Transversals.W.wm
#print axioms EpsNets3D.Transversals.W.wg
#print axioms EpsNets3D.Transversals.W.aligned
#print axioms EpsNets3D.Transversals.W.bounds
#print axioms EpsNets3D.Transversals.W.gap
#print axioms EpsNets3D.Transversals.W.same_cell
#print axioms EpsNets3D.Transversals.W.two_cells
#print axioms EpsNets3D.Transversals.W.cell_bounds
#print axioms EpsNets3D.Transversals.W.nested_cell
#print axioms EpsNets3D.Transversals.W.feasible_zero
#print axioms EpsNets3D.Transversals.W.Feasible.self
#print axioms EpsNets3D.Transversals.W.Feasible.step
#print axioms EpsNets3D.Transversals.W.Feasible.jump

-- 模块 · W/Geometry
#print axioms EpsNets3D.Transversals.W.scene_of
#print axioms EpsNets3D.Transversals.W.lo_mem
#print axioms EpsNets3D.Transversals.W.hi_mem
#print axioms EpsNets3D.Transversals.W.Has.overlap
#print axioms EpsNets3D.Transversals.W.Wide.ins
#print axioms EpsNets3D.Transversals.W.Wide.has
#print axioms EpsNets3D.Transversals.W.Wide.ne
#print axioms EpsNets3D.Transversals.W.Wide.trans
#print axioms EpsNets3D.Transversals.W.Wide.near
#print axioms EpsNets3D.Transversals.W.near_cases
#print axioms EpsNets3D.Transversals.W.near_grow
#print axioms EpsNets3D.Transversals.W.near_swap
#print axioms EpsNets3D.Transversals.W.Scene.Touch.symm
#print axioms EpsNets3D.Transversals.W.Scene.Cross.over
#print axioms EpsNets3D.Transversals.W.Scene.Cross.rev
#print axioms EpsNets3D.Transversals.W.Scene.Over.comp
#print axioms EpsNets3D.Transversals.W.Scene.Over.only
#print axioms EpsNets3D.Transversals.W.Scene.Over.ends
#print axioms EpsNets3D.Transversals.W.Scene.depth

-- 模块 · W/Labels
#print axioms EpsNets3D.Transversals.W.mem_prev
#print axioms EpsNets3D.Transversals.W.Good.lt
#print axioms EpsNets3D.Transversals.W.choose_labels
#print axioms EpsNets3D.Transversals.W.labels_exist
#print axioms EpsNets3D.Transversals.W.Labels.lt
#print axioms EpsNets3D.Transversals.W.Labels.sub
#print axioms EpsNets3D.Transversals.W.Labels.increasing
#print axioms EpsNets3D.Transversals.W.Labels.strip_lt

-- 模块 · W/Removal
#print axioms EpsNets3D.Transversals.W.cover2
#print axioms EpsNets3D.Transversals.W.RemoveAt.bound
#print axioms EpsNets3D.Transversals.W.stops_exist
#print axioms EpsNets3D.Transversals.W.Stops.bound
#print axioms EpsNets3D.Transversals.W.Stops.before_end
#print axioms EpsNets3D.Transversals.W.Stops.cell
#print axioms EpsNets3D.Transversals.W.Stops.narrow
#print axioms EpsNets3D.Transversals.W.Stops.local_depth

-- 模块 · W/Base
#print axioms EpsNets3D.Transversals.W.Stops.neighbors_exist
#print axioms EpsNets3D.Transversals.W.Stops.endpoint
#print axioms EpsNets3D.Transversals.W.Stops.per_cell
#print axioms EpsNets3D.Transversals.W.Stops.base_limit

-- 模块 · W/Portions
#print axioms EpsNets3D.Transversals.W.gate_on
#print axioms EpsNets3D.Transversals.W.gate_off
#print axioms EpsNets3D.Transversals.W.gate_zero
#print axioms EpsNets3D.Transversals.W.gate_nonneg
#print axioms EpsNets3D.Transversals.W.gate_le
#print axioms EpsNets3D.Transversals.W.gate_implies
#print axioms EpsNets3D.Transversals.W.gate_sum
#print axioms EpsNets3D.Transversals.W.gate_mul
#print axioms EpsNets3D.Transversals.W.mul_gate
#print axioms EpsNets3D.Transversals.W.gate_and
#print axioms EpsNets3D.Transversals.W.sum_gate
#print axioms EpsNets3D.Transversals.W.band_ahead
#print axioms EpsNets3D.Transversals.W.far_stable
#print axioms EpsNets3D.Transversals.W.inner_eligible
#print axioms EpsNets3D.Transversals.W.close
#print axioms EpsNets3D.Transversals.W.load_pos
#print axioms EpsNets3D.Transversals.W.center_pos
#print axioms EpsNets3D.Transversals.W.center_le
#print axioms EpsNets3D.Transversals.W.cross_sign

-- 模块 · W/Sides
#print axioms EpsNets3D.Transversals.W.side_or_cross
#print axioms EpsNets3D.Transversals.W.side_bound
#print axioms EpsNets3D.Transversals.W.once
#print axioms EpsNets3D.Transversals.W.split_load
#print axioms EpsNets3D.Transversals.W.base_charge
#print axioms EpsNets3D.Transversals.W.split_cross

-- 模块 · W/Transfer
#print axioms EpsNets3D.Transversals.W.relay_close
#print axioms EpsNets3D.Transversals.W.relay_pass
#print axioms EpsNets3D.Transversals.W.relay_card
#print axioms EpsNets3D.Transversals.W.relay_load
#print axioms EpsNets3D.Transversals.W.transferred
#print axioms EpsNets3D.Transversals.W.descend
#print axioms EpsNets3D.Transversals.W.empty_budget

-- 模块 · W/Grant
#print axioms EpsNets3D.Transversals.W.cost_pos
#print axioms EpsNets3D.Transversals.W.grant_rule
#print axioms EpsNets3D.Transversals.W.quota_limit
#print axioms EpsNets3D.Transversals.W.grant_pos
#print axioms EpsNets3D.Transversals.W.paid_grant
#print axioms EpsNets3D.Transversals.W.grant_cut
#print axioms EpsNets3D.Transversals.W.wallet_void
#print axioms EpsNets3D.Transversals.W.grant_budget

-- 模块 · W/Allocation
#print axioms EpsNets3D.Transversals.W.reserve_step
#print axioms EpsNets3D.Transversals.W.Stage.upper
#print axioms EpsNets3D.Transversals.W.stage_top
#print axioms EpsNets3D.Transversals.W.Stage.next
#print axioms EpsNets3D.Transversals.W.plan_exists
#print axioms EpsNets3D.Transversals.W.Plan.pos
#print axioms EpsNets3D.Transversals.W.Plan.nonneg

-- 模块 · W/Slots
#print axioms EpsNets3D.Transversals.W.lit_card
#print axioms EpsNets3D.Transversals.W.lit_close
#print axioms EpsNets3D.Transversals.W.lit_same
#print axioms EpsNets3D.Transversals.W.lit_ahead
#print axioms EpsNets3D.Transversals.W.lit_band
#print axioms EpsNets3D.Transversals.W.wp'
#print axioms EpsNets3D.Transversals.W.cost_cancel
#print axioms EpsNets3D.Transversals.W.cheap
#print axioms EpsNets3D.Transversals.W.price_pos
#print axioms EpsNets3D.Transversals.W.marginal

-- 模块 · W/Incidence
#print axioms EpsNets3D.Transversals.W.hot_bound
#print axioms EpsNets3D.Transversals.W.missed_over
#print axioms EpsNets3D.Transversals.W.missed_mark
#print axioms EpsNets3D.Transversals.W.missed_both
#print axioms EpsNets3D.Transversals.W.distinct

-- 模块 · W/Fees
#print axioms EpsNets3D.Transversals.W.covers_lt
#print axioms EpsNets3D.Transversals.W.covers_eq
#print axioms EpsNets3D.Transversals.W.covers_pair
#print axioms EpsNets3D.Transversals.W.both_pos
#print axioms EpsNets3D.Transversals.W.both_le
#print axioms EpsNets3D.Transversals.W.fee_pos
#print axioms EpsNets3D.Transversals.W.fee_le

-- 模块 · W/Pair
#print axioms EpsNets3D.Transversals.W.chance_pos
#print axioms EpsNets3D.Transversals.W.bill_pos
#print axioms EpsNets3D.Transversals.W.pay
#print axioms EpsNets3D.Transversals.W.chance_live
#print axioms EpsNets3D.Transversals.W.pay_pair
#print axioms EpsNets3D.Transversals.W.prob_bounds
#print axioms EpsNets3D.Transversals.W.prob_sum

-- 模块 · W/Due
#print axioms EpsNets3D.Transversals.W.sum_both
#print axioms EpsNets3D.Transversals.W.gate_price
#print axioms EpsNets3D.Transversals.W.due_eq
#print axioms EpsNets3D.Transversals.W.near_limit

-- 模块 · W/Collect
#print axioms EpsNets3D.Transversals.W.far_slice
#print axioms EpsNets3D.Transversals.W.remote_limit
#print axioms EpsNets3D.Transversals.W.corner_limit
#print axioms EpsNets3D.Transversals.W.due_limit

-- 模块 · W/Independent
#print axioms EpsNets3D.Transversals.W.draw_nonneg
#print axioms EpsNets3D.Transversals.W.draw_contains
#print axioms EpsNets3D.Transversals.W.draw_total
#print axioms EpsNets3D.Transversals.W.draw_count
#print axioms EpsNets3D.Transversals.W.draw_contacts

-- 模块 · W/Expect
#print axioms EpsNets3D.Transversals.W.direct_pos
#print axioms EpsNets3D.Transversals.W.direct_limit
#print axioms EpsNets3D.Transversals.W.prod_chance
#print axioms EpsNets3D.Transversals.W.direct_pair
#print axioms EpsNets3D.Transversals.W.edge_limit
#print axioms EpsNets3D.Transversals.W.expected_contacts

-- 模块 · ChapterSix
#print axioms EpsNets3D.Transversals.thin_of_plan
#print axioms EpsNets3D.Transversals.thinning_proved
#print axioms EpsNets3D.Transversals.W1_proved
#print axioms EpsNets3D.Transversals.chapter_six

-- 模块 · Alteration
#print axioms EpsNets3D.Transversals.retained
#print axioms EpsNets3D.Transversals.prob_sum
#print axioms EpsNets3D.Transversals.expected_count
#print axioms EpsNets3D.Transversals.choose_retained
#print axioms EpsNets3D.Transversals.alteration
#print axioms EpsNets3D.Transversals.critical_finite
#print axioms EpsNets3D.Transversals.critical_upper
#print axioms EpsNets3D.Transversals.critical_asymptotic

-- 模块 · SecondMoment
#print axioms EpsNets3D.Transversals.tail_square
#print axioms EpsNets3D.Transversals.truncated_tail

-- 模块 · W7
#print axioms EpsNets3D.Transversals.average_many
#print axioms EpsNets3D.Transversals.weighted_tail

-- 模块 · W7Rate
#print axioms EpsNets3D.Transversals.rate_pos
#print axioms EpsNets3D.Transversals.rate_power
#print axioms EpsNets3D.Transversals.rate_arithmetic
#print axioms EpsNets3D.Transversals.W7_tail
#print axioms EpsNets3D.Transversals.draw_witness
#print axioms EpsNets3D.Transversals.W7

-- 模块 · Weak/Rescale
#print axioms EpsNets3D.Transversals.Weak.count_finset
#print axioms EpsNets3D.Transversals.Weak.two_fat_open
#print axioms EpsNets3D.Transversals.Weak.two_fat_mixed
#print axioms EpsNets3D.Transversals.Weak.single

-- 模块 · Weak/Buckets
#print axioms EpsNets3D.Transversals.Weak.covers_incl
#print axioms EpsNets3D.Transversals.Weak.weak_steps
#print axioms EpsNets3D.Transversals.Weak.upper
#print axioms EpsNets3D.Transversals.Weak.site_inj
#print axioms EpsNets3D.Transversals.Weak.test_sep
#print axioms EpsNets3D.Transversals.Weak.lower

-- 模块 · Weak/Maximum
#print axioms EpsNets3D.Transversals.Weak.sharp_weak
#print axioms EpsNets3D.Transversals.Weak.weak_order

-- 模块 · Parity/Maximal
#print axioms EpsNets3D.Transversals.Parity.max_exists
#print axioms EpsNets3D.Transversals.Parity.Maximal.small
#print axioms EpsNets3D.Transversals.Parity.sub_row
#print axioms EpsNets3D.Transversals.Parity.seed_in
#print axioms EpsNets3D.Transversals.Parity.row_in
#print axioms EpsNets3D.Transversals.Parity.score_gain
#print axioms EpsNets3D.Transversals.Parity.Maximal.more
#print axioms EpsNets3D.Transversals.Parity.Maximal.subset
#print axioms EpsNets3D.Transversals.Parity.Maximal.incl
#print axioms EpsNets3D.Transversals.Parity.Maximal.outside

-- 模块 · Parity/Private
#print axioms EpsNets3D.Transversals.Parity.degree_pos
#print axioms EpsNets3D.Transversals.Parity.incidence
#print axioms EpsNets3D.Transversals.Parity.free_one
#print axioms EpsNets3D.Transversals.Parity.free_many
#print axioms EpsNets3D.Transversals.Parity.Maximal.free
#print axioms EpsNets3D.Transversals.Parity.Expands.private

-- 模块 · Parity/Solve
#print axioms EpsNets3D.Transversals.Parity.code_agree
#print axioms EpsNets3D.Transversals.Parity.lonely
#print axioms EpsNets3D.Transversals.Parity.Solvable.extend

-- 模块 · Parity/Odd
#print axioms EpsNets3D.Transversals.Parity.binary
#print axioms EpsNets3D.Transversals.Parity.val_zero
#print axioms EpsNets3D.Transversals.Parity.val_one
#print axioms EpsNets3D.Transversals.Parity.val_add_one
#print axioms EpsNets3D.Transversals.Parity.val_nonneg
#print axioms EpsNets3D.Transversals.Parity.val_le
#print axioms EpsNets3D.Transversals.Parity.code_sum
#print axioms EpsNets3D.Transversals.Parity.boundary_odd
#print axioms EpsNets3D.Transversals.Parity.val_sum_lb
#print axioms EpsNets3D.Transversals.Parity.dependency_cut
#print axioms EpsNets3D.Transversals.Parity.weight_cut
#print axioms EpsNets3D.Transversals.Parity.OddCut.large

-- 模块 · Parity/Seeds
#print axioms EpsNets3D.Transversals.Parity.down_zero
#print axioms EpsNets3D.Transversals.Parity.new_seed

-- 模块 · Parity/Balance
#print axioms EpsNets3D.Transversals.Parity.Solvable.nonempty
#print axioms EpsNets3D.Transversals.Parity.Solvable.flip
#print axioms EpsNets3D.Transversals.Parity.Solvable.balance
#print axioms EpsNets3D.Transversals.Parity.Solvable.mix

-- 模块 · Parity/Local
#print axioms EpsNets3D.Transversals.Parity.pin_val
#print axioms EpsNets3D.Transversals.Parity.val_pin
#print axioms EpsNets3D.Transversals.Parity.clip_pin
#print axioms EpsNets3D.Transversals.Parity.Choice.box
#print axioms EpsNets3D.Transversals.Parity.pin_mix
#print axioms EpsNets3D.Transversals.Parity.local_fixed
#print axioms EpsNets3D.Transversals.Parity.local_free

-- 模块 · Parity/State
#print axioms EpsNets3D.Transversals.Parity.radius_pos
#print axioms EpsNets3D.Transversals.Parity.radius_step
#print axioms EpsNets3D.Transversals.Parity.radius_mono
#print axioms EpsNets3D.Transversals.Parity.paint_box
#print axioms EpsNets3D.Transversals.Parity.State.small
#print axioms EpsNets3D.Transversals.Parity.State.pin_internal
#print axioms EpsNets3D.Transversals.Parity.State.idle
#print axioms EpsNets3D.Transversals.Parity.State.satisfies

-- 模块 · Parity/Split
#print axioms EpsNets3D.Transversals.Parity.int_side
#print axioms EpsNets3D.Transversals.Parity.int_paint
#print axioms EpsNets3D.Transversals.Parity.int_residual
#print axioms EpsNets3D.Transversals.Parity.fixed_side
#print axioms EpsNets3D.Transversals.Parity.extra_free
#print axioms EpsNets3D.Transversals.Parity.extra_pin

-- 模块 · Parity/Small
#print axioms EpsNets3D.Transversals.Parity.State.after_pin
#print axioms EpsNets3D.Transversals.Parity.State.small_branch

-- 模块 · Parity/Large
#print axioms EpsNets3D.Transversals.Parity.SmallMove.neg
#print axioms EpsNets3D.Transversals.Parity.shift_move
#print axioms EpsNets3D.Transversals.Parity.shift_value
#print axioms EpsNets3D.Transversals.Parity.State.move
#print axioms EpsNets3D.Transversals.Parity.State.large_branch

-- 模块 · Parity/Invariant
#print axioms EpsNets3D.Transversals.Parity.rank_invariant
#print axioms EpsNets3D.Transversals.Parity.rank_start
#print axioms EpsNets3D.Transversals.Parity.rank_local

-- 模块 · Parity/Rounds
#print axioms EpsNets3D.Transversals.Parity.parameters
#print axioms EpsNets3D.Transversals.Parity.split_box

-- 模块 · Parity/Distance
#print axioms EpsNets3D.Transversals.Parity.Distance.size
#print axioms EpsNets3D.Transversals.Parity.uniform_feasible
#print axioms EpsNets3D.Transversals.Parity.packing_upper
#print axioms EpsNets3D.Transversals.Parity.signed_bound

-- 模块 · Probability/Law
#print axioms EpsNets3D.Transversals.Prob.Law.avg_const
#print axioms EpsNets3D.Transversals.Prob.Law.avg_add
#print axioms EpsNets3D.Transversals.Prob.Law.avg_sub
#print axioms EpsNets3D.Transversals.Prob.Law.avg_mul
#print axioms EpsNets3D.Transversals.Prob.Law.avg_right
#print axioms EpsNets3D.Transversals.Prob.Law.avg_le
#print axioms EpsNets3D.Transversals.Prob.Law.avg_mono
#print axioms EpsNets3D.Transversals.Prob.Law.avg_abs
#print axioms EpsNets3D.Transversals.Prob.Law.avg_sum
#print axioms EpsNets3D.Transversals.Prob.Law.mix_avg
#print axioms EpsNets3D.Transversals.Prob.Law.var_eq
#print axioms EpsNets3D.Transversals.Prob.Law.var_sum
#print axioms EpsNets3D.Transversals.Prob.Law.deviation

-- 模块 · Probability/Product
#print axioms EpsNets3D.Transversals.Prob.bern_avg
#print axioms EpsNets3D.Transversals.Prob.product_avg
#print axioms EpsNets3D.Transversals.Prob.product_part
#print axioms EpsNets3D.Transversals.Prob.bern_center
#print axioms EpsNets3D.Transversals.Prob.bern_square
#print axioms EpsNets3D.Transversals.Prob.product_positive

-- 模块 · Probability/Bias
#print axioms EpsNets3D.Transversals.Prob.Bias.pos
#print axioms EpsNets3D.Transversals.Prob.Bias.room
#print axioms EpsNets3D.Transversals.Prob.Bias.amp_pos
#print axioms EpsNets3D.Transversals.Prob.Bias.beta_pos
#print axioms EpsNets3D.Transversals.Prob.Bias.root_eq
#print axioms EpsNets3D.Transversals.Prob.Bias.eta_eq
#print axioms EpsNets3D.Transversals.Prob.Bias.eta_bound
#print axioms EpsNets3D.Transversals.Prob.Bias.eta_zero
#print axioms EpsNets3D.Transversals.Prob.Bias.eta_square
#print axioms EpsNets3D.Transversals.Prob.Bias.sign_zero
#print axioms EpsNets3D.Transversals.Prob.Bias.joint_sign
#print axioms EpsNets3D.Transversals.Prob.Bias.eta_one

-- 模块 · Probability/Cross
#print axioms EpsNets3D.Transversals.Prob.extend_prod
#print axioms EpsNets3D.Transversals.Prob.cross_avg
#print axioms EpsNets3D.Transversals.Prob.cross_zero
#print axioms EpsNets3D.Transversals.Prob.cross_same
#print axioms EpsNets3D.Transversals.Prob.cross_disjoint

-- 模块 · Probability/Edge
#print axioms EpsNets3D.Transversals.Prob.Bias.density_eq
#print axioms EpsNets3D.Transversals.Prob.Bias.bounds
#print axioms EpsNets3D.Transversals.Prob.Bias.signal_zero
#print axioms EpsNets3D.Transversals.Prob.Bias.edge_avg
#print axioms EpsNets3D.Transversals.Prob.Bias.edge_parts
#print axioms EpsNets3D.Transversals.Prob.Bias.edge_third

-- 模块 · Probability/Unique
#print axioms EpsNets3D.Transversals.Prob.equal_moments
#print axioms EpsNets3D.Transversals.Prob.edge_unique

-- 模块 · Probability/Model
#print axioms EpsNets3D.Transversals.Prob.mem_sites
#print axioms EpsNets3D.Transversals.Prob.Experiment.rate_ok
#print axioms EpsNets3D.Transversals.Prob.Experiment.group_signal
#print axioms EpsNets3D.Transversals.Prob.Experiment.given_stat
#print axioms EpsNets3D.Transversals.Prob.Experiment.planted_stat
#print axioms EpsNets3D.Transversals.Prob.Experiment.leaf_zero
#print axioms EpsNets3D.Transversals.Prob.Experiment.null_stat
#print axioms EpsNets3D.Transversals.Prob.Experiment.variance_nonneg
#print axioms EpsNets3D.Transversals.Prob.Experiment.null_product

-- 模块 · Probability/Projection
#print axioms EpsNets3D.Transversals.Prob.Experiment.v_pos
#print axioms EpsNets3D.Transversals.Prob.Experiment.full_support
#print axioms EpsNets3D.Transversals.Prob.Experiment.lr_avg
#print axioms EpsNets3D.Transversals.Prob.Experiment.projection_avg
#print axioms EpsNets3D.Transversals.Prob.Experiment.projection_coeff
#print axioms EpsNets3D.Transversals.Prob.Experiment.projection_orthogonal
#print axioms EpsNets3D.Transversals.Prob.Experiment.energy_eq

-- 模块 · Probability/Polynomial
#print axioms EpsNets3D.Transversals.Prob.Experiment.poly_sum
#print axioms EpsNets3D.Transversals.Prob.Experiment.poly_statistic
#print axioms EpsNets3D.Transversals.Prob.Experiment.poly_projection
#print axioms EpsNets3D.Transversals.Prob.Experiment.zero_avg
#print axioms EpsNets3D.Transversals.Prob.Experiment.poly_orthogonal

-- 模块 · Probability/Count
#print axioms EpsNets3D.Transversals.Prob.triples_card
#print axioms EpsNets3D.Transversals.Prob.small_mem
#print axioms EpsNets3D.Transversals.Prob.small_count
#print axioms EpsNets3D.Transversals.Prob.inside_count
#print axioms EpsNets3D.Transversals.Prob.support_count

-- 模块 · Probability/Degree
#print axioms EpsNets3D.Transversals.Prob.scale_sq
#print axioms EpsNets3D.Transversals.Prob.scale_pos
#print axioms EpsNets3D.Transversals.Prob.scale_le
#print axioms EpsNets3D.Transversals.Prob.le_scale
#print axioms EpsNets3D.Transversals.Prob.Experiment.surviving
#print axioms EpsNets3D.Transversals.Prob.Experiment.mean_bound
#print axioms EpsNets3D.Transversals.Prob.Experiment.power_bound
#print axioms EpsNets3D.Transversals.Prob.Experiment.degree_bound

-- 模块 · Probability/Joint
#print axioms EpsNets3D.Transversals.Prob.Experiment.rate_two
#print axioms EpsNets3D.Transversals.Prob.Experiment.bern_one_bound
#print axioms EpsNets3D.Transversals.Prob.Experiment.bern_two_bound
#print axioms EpsNets3D.Transversals.Prob.Experiment.joint_bound
#print axioms EpsNets3D.Transversals.Prob.Experiment.independent_stat

-- 模块 · Probability/Sparse
#print axioms EpsNets3D.Transversals.Prob.binom_lower
#print axioms EpsNets3D.Transversals.Prob.nscale
#print axioms EpsNets3D.Transversals.Prob.Experiment.energy_nonneg
#print axioms EpsNets3D.Transversals.Prob.Experiment.energy_bound
#print axioms EpsNets3D.Transversals.Prob.Experiment.mean_lower
#print axioms EpsNets3D.Transversals.Prob.Experiment.mean_upper
#print axioms EpsNets3D.Transversals.Prob.Experiment.low_degree

-- 模块 · Probability/Pasch
#print axioms EpsNets3D.Transversals.Prob.pattern_four
#print axioms EpsNets3D.Transversals.Prob.pattern_degree
#print axioms EpsNets3D.Transversals.Prob.pattern_sites
#print axioms EpsNets3D.Transversals.Prob.pattern_sub
#print axioms EpsNets3D.Transversals.Prob.rename_sites
#print axioms EpsNets3D.Transversals.Prob.copy_sites
#print axioms EpsNets3D.Transversals.Prob.Pasch.four
#print axioms EpsNets3D.Transversals.Prob.Pasch.six
#print axioms EpsNets3D.Transversals.Prob.Pasch.twice
#print axioms EpsNets3D.Transversals.Prob.Pasch.share

-- 模块 · Probability/Copies
#print axioms EpsNets3D.Transversals.Prob.copies_mem
#print axioms EpsNets3D.Transversals.Prob.copies_min
#print axioms EpsNets3D.Transversals.Prob.copies_max
#print axioms EpsNets3D.Transversals.Prob.copies_lower
#print axioms EpsNets3D.Transversals.Prob.overlap_le
#print axioms EpsNets3D.Transversals.Prob.overlap_main
#print axioms EpsNets3D.Transversals.Prob.pair_sites
#print axioms EpsNets3D.Transversals.Prob.multiplicity_pos
#print axioms EpsNets3D.Transversals.Prob.pair_count

-- 模块 · Probability/Test
#print axioms EpsNets3D.Transversals.Prob.Experiment.copy_mean
#print axioms EpsNets3D.Transversals.Prob.Experiment.test_mean
#print axioms EpsNets3D.Transversals.Prob.Experiment.test_null_zero
#print axioms EpsNets3D.Transversals.Prob.Experiment.test_null_var
#print axioms EpsNets3D.Transversals.Prob.Experiment.covariance_bound

-- 模块 · Probability/Variance
#print axioms EpsNets3D.Transversals.Prob.factor_pos
#print axioms EpsNets3D.Transversals.Prob.Experiment.row_bound
#print axioms EpsNets3D.Transversals.Prob.Experiment.test_variance
#print axioms EpsNets3D.Transversals.Prob.Experiment.copies_pos
#print axioms EpsNets3D.Transversals.Prob.Experiment.amplitude_pos
#print axioms EpsNets3D.Transversals.Prob.Experiment.first_error
#print axioms EpsNets3D.Transversals.Prob.Experiment.second_error

-- 模块 · Probability/Risk
#print axioms EpsNets3D.Transversals.Prob.scaled_eq
#print axioms EpsNets3D.Transversals.Prob.divide_cost
#print axioms EpsNets3D.Transversals.Prob.Experiment.risk_bounds

-- 模块 · Probability/Detect
#print axioms EpsNets3D.Transversals.Prob.Law.pr_nonneg
#print axioms EpsNets3D.Transversals.Prob.diverge_power
#print axioms EpsNets3D.Transversals.Prob.scaled_limit
#print axioms EpsNets3D.Transversals.Prob.Experiment.detection

-- 模块 · Probability/Absent
#print axioms EpsNets3D.Transversals.Prob.star_card
#print axioms EpsNets3D.Transversals.Prob.star_le
#print axioms EpsNets3D.Transversals.Prob.Experiment.absent_same
#print axioms EpsNets3D.Transversals.Prob.Experiment.absent_mass

-- 模块 · Probability/Flip
#print axioms EpsNets3D.Transversals.Prob.flip_other
#print axioms EpsNets3D.Transversals.Prob.flip_self
#print axioms EpsNets3D.Transversals.Prob.flip_twice
#print axioms EpsNets3D.Transversals.Prob.Bias.prior_pair
#print axioms EpsNets3D.Transversals.Prob.Bias.pair_lower

-- 模块 · Probability/Oracle
#print axioms EpsNets3D.Transversals.Prob.Experiment.oracle_lower
#print axioms EpsNets3D.Transversals.Prob.Experiment.risk_lower

-- 模块 · Probability/Recovery
#print axioms EpsNets3D.Transversals.Prob.power_floor
#print axioms EpsNets3D.Transversals.Prob.Experiment.isolated_iff
#print axioms EpsNets3D.Transversals.Prob.Experiment.isolated_mean
#print axioms EpsNets3D.Transversals.Prob.Experiment.sparse_rate
#print axioms EpsNets3D.Transversals.Prob.Experiment.linear_risk
#print axioms EpsNets3D.Transversals.Prob.Experiment.no_recovery
#print axioms EpsNets3D.Transversals.Prob.Experiment.isolated_many
#print axioms EpsNets3D.Transversals.Prob.Experiment.linear_oracle

-- 模块 · Shallow/Linear
#print axioms EpsNets3D.Transversals.Shallow.avoid
#print axioms EpsNets3D.Transversals.Shallow.free
#print axioms EpsNets3D.Transversals.Shallow.Regular.rigid

-- 模块 · Shallow/Perturb
#print axioms EpsNets3D.Transversals.Shallow.extend
#print axioms EpsNets3D.Transversals.Shallow.perturb

-- 模块 · Shallow/Signs
#print axioms EpsNets3D.Transversals.Shallow.in_zeros
#print axioms EpsNets3D.Transversals.Shallow.in_plus
#print axioms EpsNets3D.Transversals.Shallow.sgn_zeros
#print axioms EpsNets3D.Transversals.Shallow.preserve
#print axioms EpsNets3D.Transversals.Shallow.Regular.few
#print axioms EpsNets3D.Transversals.Shallow.Regular.full
#print axioms EpsNets3D.Transversals.Shallow.nonzero_side

-- 模块 · Shallow/Boundary
#print axioms EpsNets3D.Transversals.Shallow.to_boundary
#print axioms EpsNets3D.Transversals.Shallow.reach

-- 模块 · Shallow/Planes
#print axioms EpsNets3D.Transversals.Shallow.Realized.disj
#print axioms EpsNets3D.Transversals.Shallow.access
#print axioms EpsNets3D.Transversals.Shallow.sites_bound

-- 模块 · Shallow/Slice
#print axioms EpsNets3D.Transversals.Shallow.positive_scale
#print axioms EpsNets3D.Transversals.Shallow.scale_from
#print axioms EpsNets3D.Transversals.Shallow.on_slice
#print axioms EpsNets3D.Transversals.Shallow.tangent_zero

-- 模块 · Shallow/Moves
#print axioms EpsNets3D.Transversals.Shallow.moves
#print axioms EpsNets3D.Transversals.Shallow.Moves.ne
#print axioms EpsNets3D.Transversals.Shallow.decompose
#print axioms EpsNets3D.Transversals.Shallow.exposed

-- 模块 · Shallow/Code
#print axioms EpsNets3D.Transversals.Shallow.small_empty
#print axioms EpsNets3D.Transversals.Shallow.smaller
#print axioms EpsNets3D.Transversals.Shallow.code
#print axioms EpsNets3D.Transversals.Shallow.many_sites

-- 模块 · Shallow/Support
#print axioms EpsNets3D.Transversals.Shallow.few_sites
#print axioms EpsNets3D.Transversals.Shallow.support_bound

-- 模块 · Shallow/Draw
#print axioms EpsNets3D.Transversals.Shallow.chosen_mem
#print axioms EpsNets3D.Transversals.Shallow.gen_bound
#print axioms EpsNets3D.Transversals.Shallow.gen_mean
#print axioms EpsNets3D.Transversals.Shallow.plane_pr

-- 模块 · Shallow/DoubleCount
#print axioms EpsNets3D.Transversals.Shallow.count_plane
#print axioms EpsNets3D.Transversals.Shallow.double_count
#print axioms EpsNets3D.Transversals.Shallow.term_bound

-- 模块 · Shallow/Estimate
#print axioms EpsNets3D.Transversals.Shallow.geom_arithmetic
#print axioms EpsNets3D.Transversals.Shallow.exp_control
#print axioms EpsNets3D.Transversals.Shallow.regular_bound
#print axioms EpsNets3D.Transversals.Shallow.shallow

-- 模块 · Shallow/Parameters
#print axioms EpsNets3D.Transversals.Shallow.log_floor
#print axioms EpsNets3D.Transversals.Shallow.ell_one
#print axioms EpsNets3D.Transversals.Shallow.ell_pos
#print axioms EpsNets3D.Transversals.Shallow.delta_bounds
#print axioms EpsNets3D.Transversals.Shallow.batch_low
#print axioms EpsNets3D.Transversals.Shallow.batch_min
#print axioms EpsNets3D.Transversals.Shallow.batch_high
#print axioms EpsNets3D.Transversals.Shallow.beta_lower
#print axioms EpsNets3D.Transversals.Shallow.batch_big
#print axioms EpsNets3D.Transversals.Shallow.cut_pos

-- 模块 · Shallow/Bound
#print axioms EpsNets3D.Transversals.Shallow.delta_log
#print axioms EpsNets3D.Transversals.Shallow.cut_bound

-- 模块 · Shallow/Sample
#print axioms EpsNets3D.Transversals.Shallow.panel_in
#print axioms EpsNets3D.Transversals.Shallow.panel_strict
#print axioms EpsNets3D.Transversals.Shallow.panel_size
#print axioms EpsNets3D.Transversals.Shallow.bit_mass
#print axioms EpsNets3D.Transversals.Shallow.panel_avg
#print axioms EpsNets3D.Transversals.Shallow.jensen

-- 模块 · Shallow/Swap
#print axioms EpsNets3D.Transversals.Shallow.swap_twice
#print axioms EpsNets3D.Transversals.Shallow.both_avg
#print axioms EpsNets3D.Transversals.Shallow.swap_mass
#print axioms EpsNets3D.Transversals.Shallow.symmetrize

-- 模块 · Shallow/Charges
#print axioms EpsNets3D.Transversals.Shallow.bern_exp
#print axioms EpsNets3D.Transversals.Shallow.charge_avg
#print axioms EpsNets3D.Transversals.Shallow.charge_prod
#print axioms EpsNets3D.Transversals.Shallow.exp_sum
#print axioms EpsNets3D.Transversals.Shallow.expected_pool

-- 模块 · Shallow/Relative
#print axioms EpsNets3D.Transversals.Shallow.mean_fails
#print axioms EpsNets3D.Transversals.Shallow.relative_sample

-- 模块 · Shallow/Represent
#print axioms EpsNets3D.Transversals.Shallow.room
#print axioms EpsNets3D.Transversals.Shallow.growth_pool
#print axioms EpsNets3D.Transversals.Shallow.represent

-- 模块 · Shallow/Repair
#print axioms EpsNets3D.Transversals.Shallow.picks
#print axioms EpsNets3D.Transversals.Shallow.misses
#print axioms EpsNets3D.Transversals.Shallow.patch
#print axioms EpsNets3D.Transversals.Shallow.repair

-- 模块 · Shallow/Costs
#print axioms EpsNets3D.Transversals.Shallow.exp_cut
#print axioms EpsNets3D.Transversals.Shallow.cost_limit
#print axioms EpsNets3D.Transversals.Shallow.rate_low
#print axioms EpsNets3D.Transversals.Shallow.rate_high
#print axioms EpsNets3D.Transversals.Shallow.geometric

-- 模块 · Shallow/Classes
#print axioms EpsNets3D.Transversals.Shallow.beta_pos
#print axioms EpsNets3D.Transversals.Shallow.beta_high
#print axioms EpsNets3D.Transversals.Shallow.grade_mem
#print axioms EpsNets3D.Transversals.Shallow.grade_one
#print axioms EpsNets3D.Transversals.Shallow.class_limit

-- 模块 · Shallow/Layers
#print axioms EpsNets3D.Transversals.Shallow.layer_cost
#print axioms EpsNets3D.Transversals.Shallow.repair_cost
#print axioms EpsNets3D.Transversals.Shallow.small_net

-- 模块 · Shallow/Strong
#print axioms EpsNets3D.Transversals.Shallow.strict_net
#print axioms EpsNets3D.Transversals.Shallow.active_sum
#print axioms EpsNets3D.Transversals.Shallow.strong

-- 模块 · Shallow/Half
#print axioms EpsNets3D.Transversals.Shallow.margin
#print axioms EpsNets3D.Transversals.Shallow.Trace.strict
#print axioms EpsNets3D.Transversals.Shallow.row_apply
#print axioms EpsNets3D.Transversals.Shallow.row_one
#print axioms EpsNets3D.Transversals.Shallow.strict_half

-- 模块 · Shallow/Halfspace
#print axioms EpsNets3D.Transversals.Shallow.halfspaces
#print axioms EpsNets3D.Transversals.Shallow.trace_net
#print axioms EpsNets3D.Transversals.Shallow.shallow_half

-- 模块 · Shallow/Lifts
#print axioms EpsNets3D.Transversals.Shallow.balls
#print axioms EpsNets3D.Transversals.Shallow.ellipses
#print axioms EpsNets3D.Transversals.Shallow.Lifted.law
#print axioms EpsNets3D.Transversals.Shallow.flatten
#print axioms EpsNets3D.Transversals.Shallow.Lifted.net
#print axioms EpsNets3D.Transversals.Shallow.Lifted.minimum
#print axioms EpsNets3D.Transversals.Shallow.Lifted.extremal

-- 模块 · Shallow/Scores
#print axioms EpsNets3D.Transversals.Shallow.expand
#print axioms EpsNets3D.Transversals.Shallow.dual_pair
#print axioms EpsNets3D.Transversals.Shallow.coord_pair
#print axioms EpsNets3D.Transversals.Shallow.coord_nonzero
#print axioms EpsNets3D.Transversals.Shallow.avoid_test
#print axioms EpsNets3D.Transversals.Shallow.distinct_scores

-- 模块 · Shallow/Shrink
#print axioms EpsNets3D.Transversals.Shallow.strict_drop
#print axioms EpsNets3D.Transversals.Shallow.shrink
#print axioms EpsNets3D.Transversals.Shallow.skeleton

-- 模块 · Shallow/Refine
#print axioms EpsNets3D.Transversals.Shallow.Lifted.refines
#print axioms EpsNets3D.Transversals.Shallow.Lifted.finite

-- 模块 · Grid/Routing
#print axioms EpsNets3D.Transversals.Grid.turn_lt
#print axioms EpsNets3D.Transversals.Grid.start
#print axioms EpsNets3D.Transversals.Grid.route_mark
#print axioms EpsNets3D.Transversals.Grid.back
#print axioms EpsNets3D.Transversals.Grid.intermediate
#print axioms EpsNets3D.Transversals.Grid.route_injective
#print axioms EpsNets3D.Transversals.Grid.route_onto

-- 模块 · Grid/Left
#print axioms EpsNets3D.Transversals.Grid.full_x
#print axioms EpsNets3D.Transversals.Grid.all_left
#print axioms EpsNets3D.Transversals.Grid.mono_labels
#print axioms EpsNets3D.Transversals.Grid.shift_inj
#print axioms EpsNets3D.Transversals.Grid.lower_level
#print axioms EpsNets3D.Transversals.Grid.moved
#print axioms EpsNets3D.Transversals.Grid.join

-- 模块 · Grid/Partition
#print axioms EpsNets3D.Transversals.Grid.col
#print axioms EpsNets3D.Transversals.Grid.row
#print axioms EpsNets3D.Transversals.Grid.hit_route
#print axioms EpsNets3D.Transversals.Grid.cell_valid
#print axioms EpsNets3D.Transversals.Grid.select_iff
#print axioms EpsNets3D.Transversals.Grid.routes
#print axioms EpsNets3D.Transversals.Grid.partition

-- 模块 · Grid/Cost
#print axioms EpsNets3D.Transversals.Grid.avoid
#print axioms EpsNets3D.Transversals.Grid.strict_lower
#print axioms EpsNets3D.Transversals.Grid.integer_lower

-- 模块 · Grid/Entropy
#print axioms EpsNets3D.Transversals.Grid.entropy
#print axioms EpsNets3D.Transversals.Grid.left_size

-- 模块 · Grid/Real
#print axioms EpsNets3D.Transversals.Grid.log_two
#print axioms EpsNets3D.Transversals.Grid.log_four
#print axioms EpsNets3D.Transversals.Grid.linear_log
#print axioms EpsNets3D.Transversals.Grid.optimum
#print axioms EpsNets3D.Transversals.Grid.depth
#print axioms EpsNets3D.Transversals.Grid.size_top
#print axioms EpsNets3D.Transversals.Grid.real_lower

-- 模块 · Grid/Width
#print axioms EpsNets3D.Transversals.Grid.slack_pos
#print axioms EpsNets3D.Transversals.Grid.width_min
#print axioms EpsNets3D.Transversals.Grid.drop_zero
#print axioms EpsNets3D.Transversals.Grid.enough

-- 模块 · Grid/Fixed
#print axioms EpsNets3D.Transversals.Grid.least
#print axioms EpsNets3D.Transversals.Grid.least_size
#print axioms EpsNets3D.Transversals.Grid.fixed_bdd
#print axioms EpsNets3D.Transversals.Grid.H_ge
#print axioms EpsNets3D.Transversals.Grid.H_witness
#print axioms EpsNets3D.Transversals.Grid.H_le
#print axioms EpsNets3D.Transversals.Grid.H_cap

-- 模块 · Grid/Sizes
#print axioms EpsNets3D.Transversals.Grid.near
#print axioms EpsNets3D.Transversals.Grid.sparse_part
#print axioms EpsNets3D.Transversals.Grid.dense_part

-- 模块 · Grid/Lower
#print axioms EpsNets3D.Transversals.Grid.multiple_balls
#print axioms EpsNets3D.Transversals.Grid.multiple_ellipses
#print axioms EpsNets3D.Transversals.Grid.at_least_one
#print axioms EpsNets3D.Transversals.Grid.H_lower

-- 模块 · Grid/Joint
#print axioms EpsNets3D.Transversals.Grid.upper_4
#print axioms EpsNets3D.Transversals.Grid.H_upper
#print axioms EpsNets3D.Transversals.Grid.joint
#print axioms EpsNets3D.Transversals.Grid.joint_balls
#print axioms EpsNets3D.Transversals.Grid.joint_ellipses

-- 模块 · Grid/Omit
#print axioms EpsNets3D.Transversals.Grid.simultaneous
#print axioms EpsNets3D.Transversals.Grid.omission
#print axioms EpsNets3D.Transversals.Grid.lg_growth
#print axioms EpsNets3D.Transversals.Grid.lg_ratio
#print axioms EpsNets3D.Transversals.Grid.slack_ratio
#print axioms EpsNets3D.Transversals.Grid.width_ratio
#print axioms EpsNets3D.Transversals.Grid.omission_three

-- 模块 · Congruent/Chords
#print axioms EpsNets3D.Transversals.UnitBall.den_lo
#print axioms EpsNets3D.Transversals.UnitBall.den_inc
#print axioms EpsNets3D.Transversals.UnitBall.gap_lo
#print axioms EpsNets3D.Transversals.UnitBall.gap_high
#print axioms EpsNets3D.Transversals.UnitBall.gap_step
#print axioms EpsNets3D.Transversals.UnitBall.gap_anti
#print axioms EpsNets3D.Transversals.UnitBall.rot_unit
#print axioms EpsNets3D.Transversals.UnitBall.rot_sq
#print axioms EpsNets3D.Transversals.UnitBall.chords

-- 模块 · Congruent/Rotation
#print axioms EpsNets3D.Transversals.UnitBall.prev
#print axioms EpsNets3D.Transversals.UnitBall.twist_unit
#print axioms EpsNets3D.Transversals.UnitBall.dir_unit
#print axioms EpsNets3D.Transversals.UnitBall.twist_change
#print axioms EpsNets3D.Transversals.UnitBall.move_le
#print axioms EpsNets3D.Transversals.UnitBall.move_ge

-- 模块 · Congruent/Directions
#print axioms EpsNets3D.Transversals.UnitBall.head_equal
#print axioms EpsNets3D.Transversals.UnitBall.split_gap
#print axioms EpsNets3D.Transversals.UnitBall.tail_error
#print axioms EpsNets3D.Transversals.UnitBall.chord_test
#print axioms EpsNets3D.Transversals.UnitBall.dir_near

-- 模块 · Grid/Digits
#print axioms EpsNets3D.Transversals.Grid.low_bits
#print axioms EpsNets3D.Transversals.Grid.append_bits
#print axioms EpsNets3D.Transversals.Grid.trail_zero
#print axioms EpsNets3D.Transversals.Grid.bits_injective
#print axioms EpsNets3D.Transversals.Grid.bits_tail

-- 模块 · Grid/Offsets
#print axioms EpsNets3D.Transversals.Grid.starts
#print axioms EpsNets3D.Transversals.Grid.within
#print axioms EpsNets3D.Transversals.Grid.across

-- 模块 · Grid/Horizontal
#print axioms EpsNets3D.Transversals.Grid.base_lo
#print axioms EpsNets3D.Transversals.Grid.horizontal

-- 模块 · Congruent/Parameters
#print axioms EpsNets3D.Transversals.UnitBall.base_ge
#print axioms EpsNets3D.Transversals.UnitBall.base_pos
#print axioms EpsNets3D.Transversals.UnitBall.rad_pos
#print axioms EpsNets3D.Transversals.UnitBall.theta_pos
#print axioms EpsNets3D.Transversals.UnitBall.theta_hi
#print axioms EpsNets3D.Transversals.UnitBall.residue_le
#print axioms EpsNets3D.Transversals.UnitBall.grid_x
#print axioms EpsNets3D.Transversals.UnitBall.grid_y

-- 模块 · Congruent/Margins
#print axioms EpsNets3D.Transversals.UnitBall.margin_ok
#print axioms EpsNets3D.Transversals.UnitBall.sign

-- 模块 · Congruent/Sites
#print axioms EpsNets3D.Transversals.UnitBall.dist_scale
#print axioms EpsNets3D.Transversals.UnitBall.norm_eq
#print axioms EpsNets3D.Transversals.UnitBall.alignment
#print axioms EpsNets3D.Transversals.UnitBall.identity_aux
#print axioms EpsNets3D.Transversals.UnitBall.identity
#print axioms EpsNets3D.Transversals.UnitBall.scaled_margin

-- 模块 · Congruent/Centers
#print axioms EpsNets3D.Transversals.UnitBall.ax_bound
#print axioms EpsNets3D.Transversals.UnitBall.center_form
#print axioms EpsNets3D.Transversals.UnitBall.tangent
#print axioms EpsNets3D.Transversals.UnitBall.center_dist
#print axioms EpsNets3D.Transversals.UnitBall.unit_compare

-- 模块 · Congruent/TheoremA
#print axioms EpsNets3D.Transversals.UnitBall.unit_rep
#print axioms EpsNets3D.Transversals.UnitBall.local_rep
#print axioms EpsNets3D.Transversals.UnitBall.unit_lift
#print axioms EpsNets3D.Transversals.UnitBall.local_lift
#print axioms EpsNets3D.Transversals.UnitBall.theorem_A

-- 模块 · Congruent/Integral
#print axioms EpsNets3D.Transversals.UnitBall.common_pos
#print axioms EpsNets3D.Transversals.UnitBall.scale_pos
#print axioms EpsNets3D.Transversals.UnitBall.Integral.nat
#print axioms EpsNets3D.Transversals.UnitBall.Integral.zero
#print axioms EpsNets3D.Transversals.UnitBall.Integral.one
#print axioms EpsNets3D.Transversals.UnitBall.Integral.add
#print axioms EpsNets3D.Transversals.UnitBall.Integral.sub
#print axioms EpsNets3D.Transversals.UnitBall.Integral.mul
#print axioms EpsNets3D.Transversals.UnitBall.Integral.pow
#print axioms EpsNets3D.Transversals.UnitBall.Whole.mul
#print axioms EpsNets3D.Transversals.UnitBall.twist_int
#print axioms EpsNets3D.Transversals.UnitBall.direction_int
#print axioms EpsNets3D.Transversals.UnitBall.gap_int

-- 模块 · Congruent/Integers
#print axioms EpsNets3D.Transversals.UnitBall.center_int
#print axioms EpsNets3D.Transversals.UnitBall.site_int
#print axioms EpsNets3D.Transversals.UnitBall.den_bits
#print axioms EpsNets3D.Transversals.UnitBall.base_bits
#print axioms EpsNets3D.Transversals.UnitBall.rad_bits
#print axioms EpsNets3D.Transversals.UnitBall.cm_bits
#print axioms EpsNets3D.Transversals.UnitBall.total_bits

-- 模块 · Congruent/Bits
#print axioms EpsNets3D.Transversals.UnitBall.center_box
#print axioms EpsNets3D.Transversals.UnitBall.site_box
#print axioms EpsNets3D.Transversals.UnitBall.box_scale
#print axioms EpsNets3D.Transversals.UnitBall.integer_grid

-- 模块 · Short/Rounding
#print axioms EpsNets3D.Transversals.Short.vertical_range
#print axioms EpsNets3D.Transversals.Short.floor_gap

-- 模块 · Short/Margins
#print axioms EpsNets3D.Transversals.Short.E_low
#print axioms EpsNets3D.Transversals.Short.E_pos
#print axioms EpsNets3D.Transversals.Short.V_low
#print axioms EpsNets3D.Transversals.Short.V_max
#print axioms EpsNets3D.Transversals.Short.T_bds
#print axioms EpsNets3D.Transversals.Short.B_low
#print axioms EpsNets3D.Transversals.Short.U_pos
#print axioms EpsNets3D.Transversals.Short.θ_pos
#print axioms EpsNets3D.Transversals.Short.lam_pos
#print axioms EpsNets3D.Transversals.Short.rem_limit
#print axioms EpsNets3D.Transversals.Short.x_bounds
#print axioms EpsNets3D.Transversals.Short.y_bounds

-- 模块 · Short/Signs
#print axioms EpsNets3D.Transversals.Short.m_bounds
#print axioms EpsNets3D.Transversals.Short.match_sign
#print axioms EpsNets3D.Transversals.Short.sign

-- 模块 · Short/Coordinates
#print axioms EpsNets3D.Transversals.Short.factor_pos
#print axioms EpsNets3D.Transversals.Short.power_id
#print axioms EpsNets3D.Transversals.Short.strength
#print axioms EpsNets3D.Transversals.Short.center_eval
#print axioms EpsNets3D.Transversals.Short.point_eval
#print axioms EpsNets3D.Transversals.Short.point_integer
#print axioms EpsNets3D.Transversals.Short.center_integer

-- 模块 · Short/Bounds
#print axioms EpsNets3D.Transversals.Short.center_limit
#print axioms EpsNets3D.Transversals.Short.rad_pos
#print axioms EpsNets3D.Transversals.Short.rad_nat
#print axioms EpsNets3D.Transversals.Short.outside_box

-- 模块 · Short/Real
#print axioms EpsNets3D.Transversals.Short.limit_pow
#print axioms EpsNets3D.Transversals.Short.limits
#print axioms EpsNets3D.Transversals.Short.signed_test
#print axioms EpsNets3D.Transversals.Short.test
#print axioms EpsNets3D.Transversals.Short.rep
#print axioms EpsNets3D.Transversals.Short.box_mono
#print axioms EpsNets3D.Transversals.Short.integer_grid

-- 模块 · Omit/Root
#print axioms EpsNets3D.Transversals.Omit.root_pos
#print axioms EpsNets3D.Transversals.Omit.root_ge
#print axioms EpsNets3D.Transversals.Omit.root_gt
#print axioms EpsNets3D.Transversals.Omit.root_pow
#print axioms EpsNets3D.Transversals.Omit.order_eq
#print axioms EpsNets3D.Transversals.Omit.order_mul
#print axioms EpsNets3D.Transversals.Omit.order_pow
#print axioms EpsNets3D.Transversals.Omit.order_pos
#print axioms EpsNets3D.Transversals.Omit.rounded

-- 模块 · Omit/Plane
#print axioms EpsNets3D.Transversals.Omit.sublift
#print axioms EpsNets3D.Transversals.Omit.touches_lift
#print axioms EpsNets3D.Transversals.Omit.plane_test
#print axioms EpsNets3D.Transversals.Omit.plane_iff

-- 模块 · Omit/Paths
#print axioms EpsNets3D.Transversals.Omit.expand
#print axioms EpsNets3D.Transversals.Omit.touch_paths
#print axioms EpsNets3D.Transversals.Omit.ellipse_paths
#print axioms EpsNets3D.Transversals.Omit.unit_paths
#print axioms EpsNets3D.Transversals.Omit.ball_paths
#print axioms EpsNets3D.Transversals.Omit.unit_lift

-- 模块 · Omit/Product
#print axioms EpsNets3D.Transversals.Omit.Carries.finite
#print axioms EpsNets3D.Transversals.Omit.Carries.bound

-- 模块 · Omit/Uniform
#print axioms EpsNets3D.Transversals.Omit.size4
#print axioms EpsNets3D.Transversals.Omit.coefficient
#print axioms EpsNets3D.Transversals.Omit.thin_le
#print axioms EpsNets3D.Transversals.Omit.thin_cost
#print axioms EpsNets3D.Transversals.Omit.uniform

-- 模块 · Omit/Fixed
#print axioms EpsNets3D.Transversals.Omit.difference
#print axioms EpsNets3D.Transversals.Omit.Carries.omitted
#print axioms EpsNets3D.Transversals.Omit.ratio_limit
#print axioms EpsNets3D.Transversals.Omit.fixed
#print axioms EpsNets3D.Transversals.Omit.fixed_thresholds
#print axioms EpsNets3D.Transversals.Omit.four

-- 模块 · Omit/Corner
#print axioms EpsNets3D.Transversals.Omit.rowstep
#print axioms EpsNets3D.Transversals.Omit.addr_lt
#print axioms EpsNets3D.Transversals.Omit.addr_inj
#print axioms EpsNets3D.Transversals.Omit.pair_path
#print axioms EpsNets3D.Transversals.Omit.Carries.rect
#print axioms EpsNets3D.Transversals.Omit.pair_size
#print axioms EpsNets3D.Transversals.Omit.Carries.three
#print axioms EpsNets3D.Transversals.Omit.thousand_three

-- 模块 · Profile/Fraction
#print axioms EpsNets3D.Transversals.Profile.dim
#print axioms EpsNets3D.Transversals.Profile.big
#print axioms EpsNets3D.Transversals.Profile.pos
#print axioms EpsNets3D.Transversals.Profile.nonneg
#print axioms EpsNets3D.Transversals.Profile.slack_pos
#print axioms EpsNets3D.Transversals.Profile.gain_pos
#print axioms EpsNets3D.Transversals.Profile.frac_pos
#print axioms EpsNets3D.Transversals.Profile.frac_low
#print axioms EpsNets3D.Transversals.Profile.frac_upper
#print axioms EpsNets3D.Transversals.Profile.frac_scale
#print axioms EpsNets3D.Transversals.Profile.frac_one

-- 模块 · Profile/Dense
#print axioms EpsNets3D.Transversals.Profile.budget_eq
#print axioms EpsNets3D.Transversals.Profile.log_gap
#print axioms EpsNets3D.Transversals.Profile.cost_le
#print axioms EpsNets3D.Transversals.Profile.maximum
#print axioms EpsNets3D.Transversals.Profile.dense
#print axioms EpsNets3D.Transversals.Profile.large_bound
#print axioms EpsNets3D.Transversals.Profile.small_bound

-- 模块 · Profile/Count
#print axioms EpsNets3D.Transversals.Profile.roll
#print axioms EpsNets3D.Transversals.Profile.middle_size

-- 模块 · Profile/Upper
#print axioms EpsNets3D.Transversals.Profile.thin_cost
#print axioms EpsNets3D.Transversals.Profile.frac_cost
#print axioms EpsNets3D.Transversals.Profile.middle
#print axioms EpsNets3D.Transversals.Profile.upper_profile

-- 模块 · Profile/Limit
#print axioms EpsNets3D.Transversals.Profile.slack_zero
#print axioms EpsNets3D.Transversals.Profile.relative
#print axioms EpsNets3D.Transversals.Profile.uniform

-- 模块 · Profile/Space
#print axioms EpsNets3D.Transversals.Profile.plane_lift
#print axioms EpsNets3D.Transversals.Profile.norm_expand
#print axioms EpsNets3D.Transversals.Profile.parabola
#print axioms EpsNets3D.Transversals.Profile.ball_lift
#print axioms EpsNets3D.Transversals.Profile.unit_lift
#print axioms EpsNets3D.Transversals.Profile.open_unit_lift

-- 模块 · Dual/Circle
#print axioms EpsNets3D.Transversals.Dual.arc_lip
#print axioms EpsNets3D.Transversals.Dual.gap_circle

-- 模块 · Dual/Bow
#print axioms EpsNets3D.Transversals.Dual.bow_bounds
#print axioms EpsNets3D.Transversals.Dual.peak_gap

-- 模块 · Dual/Arc
#print axioms EpsNets3D.Transversals.Dual.rev_safe
#print axioms EpsNets3D.Transversals.Dual.rev_sq
#print axioms EpsNets3D.Transversals.Dual.Beats.rev
#print axioms EpsNets3D.Transversals.Dual.Beats.above
#print axioms EpsNets3D.Transversals.Dual.arc_no_five
#print axioms EpsNets3D.Transversals.Dual.tag_no_five
#print axioms EpsNets3D.Transversals.Dual.upper_lip
#print axioms EpsNets3D.Transversals.Dual.below

-- 模块 · Dual/Grid
#print axioms EpsNets3D.Transversals.Dual.bounds
#print axioms EpsNets3D.Transversals.Dual.next_grid
#print axioms EpsNets3D.Transversals.Dual.coarsen
#print axioms EpsNets3D.Transversals.Dual.key_up
#print axioms EpsNets3D.Transversals.Dual.close
#print axioms EpsNets3D.Transversals.Dual.tiny
#print axioms EpsNets3D.Transversals.Dual.grid_mono

-- 模块 · Dual/Scale
#print axioms EpsNets3D.Transversals.Dual.turned
#print axioms EpsNets3D.Transversals.Dual.Scale.patch
#print axioms EpsNets3D.Transversals.Dual.Scale.nearby
#print axioms EpsNets3D.Transversals.Dual.Scale.separated

-- 模块 · Dual/Paint
#print axioms EpsNets3D.Transversals.Dual.offset
#print axioms EpsNets3D.Transversals.Dual.paint
#print axioms EpsNets3D.Transversals.Dual.Covers.safe

-- 模块 · Dual/Runs
#print axioms EpsNets3D.Transversals.Dual.Diverse.le
#print axioms EpsNets3D.Transversals.Dual.optimal
#print axioms EpsNets3D.Transversals.Dual.Diverse.sub
#print axioms EpsNets3D.Transversals.Dual.runs_mono
#print axioms EpsNets3D.Transversals.Dual.Diverse.eq_or
#print axioms EpsNets3D.Transversals.Dual.Diverse.middle
#print axioms EpsNets3D.Transversals.Dual.prev_mem
#print axioms EpsNets3D.Transversals.Dual.Diverse.cap

-- 模块 · Dual/Local
#print axioms EpsNets3D.Transversals.Dual.from_side
#print axioms EpsNets3D.Transversals.Dual.Local.single
#print axioms EpsNets3D.Transversals.Dual.Local.double

-- 模块 · Dual/Weave
#print axioms EpsNets3D.Transversals.Dual.cut_fresh
#print axioms EpsNets3D.Transversals.Dual.pair_runs
#print axioms EpsNets3D.Transversals.Dual.NoSplit.part
#print axioms EpsNets3D.Transversals.Dual.missing
#print axioms EpsNets3D.Transversals.Dual.NoSplit.weave

-- 模块 · Dual/Save
#print axioms EpsNets3D.Transversals.Dual.Protect.isolated
#print axioms EpsNets3D.Transversals.Dual.Protect.save

-- 模块 · Dual/Split
#print axioms EpsNets3D.Transversals.Dual.after
#print axioms EpsNets3D.Transversals.Dual.Ordered.split

-- 模块 · Dual/State
#print axioms EpsNets3D.Transversals.Dual.runs_congr
#print axioms EpsNets3D.Transversals.Dual.mem_labels
#print axioms EpsNets3D.Transversals.Dual.labels_union
#print axioms EpsNets3D.Transversals.Dual.lbl_sub
#print axioms EpsNets3D.Transversals.Dual.live_mem
#print axioms EpsNets3D.Transversals.Dual.pick_hit
#print axioms EpsNets3D.Transversals.Dual.Pending.one
#print axioms EpsNets3D.Transversals.Dual.Pending.hit_eq
#print axioms EpsNets3D.Transversals.Dual.Pending.other
#print axioms EpsNets3D.Transversals.Dual.Pending.join

-- 模块 · Dual/Cross
#print axioms EpsNets3D.Transversals.Dual.crossed_mem
#print axioms EpsNets3D.Transversals.Dual.crossed_label
#print axioms EpsNets3D.Transversals.Dual.crossed_inj
#print axioms EpsNets3D.Transversals.Dual.guard_cross

-- 模块 · Dual/Join
#print axioms EpsNets3D.Transversals.Dual.old_trace
#print axioms EpsNets3D.Transversals.Dual.new_trace
#print axioms EpsNets3D.Transversals.Dual.no_split
#print axioms EpsNets3D.Transversals.Dual.merge_rows
#print axioms EpsNets3D.Transversals.Dual.fresh_image
#print axioms EpsNets3D.Transversals.Dual.new_budget

-- 模块 · Dual/Layer
#print axioms EpsNets3D.Transversals.Dual.resolved_eq
#print axioms EpsNets3D.Transversals.Dual.resolved_count
#print axioms EpsNets3D.Transversals.Dual.crossed_count
#print axioms EpsNets3D.Transversals.Dual.add_layer

-- 模块 · Dual/Charts
#print axioms EpsNets3D.Transversals.Dual.Above.sub
#print axioms EpsNets3D.Transversals.Dual.Used.smaller
#print axioms EpsNets3D.Transversals.Dual.Used.restrict
#print axioms EpsNets3D.Transversals.Dual.Pending.cut
#print axioms EpsNets3D.Transversals.Dual.Pending.cut_ne
#print axioms EpsNets3D.Transversals.Dual.direction

-- 模块 · Dual/Divide
#print axioms EpsNets3D.Transversals.Dual.debt_split
#print axioms EpsNets3D.Transversals.Dual.combine
#print axioms EpsNets3D.Transversals.Dual.divide

-- 模块 · Dual/Count
#print axioms EpsNets3D.Transversals.Dual.charge_layer
#print axioms EpsNets3D.Transversals.Dual.Good.charge
#print axioms EpsNets3D.Transversals.Dual.Good.pairs

-- 模块 · Dual/Model
#print axioms EpsNets3D.Transversals.Dual.Arcs.down
#print axioms EpsNets3D.Transversals.Dual.Arcs.gap

-- 模块 · Dual/Bands
#print axioms EpsNets3D.Transversals.Dual.Arcs.alt
#print axioms EpsNets3D.Transversals.Dual.Arcs.good

-- 模块 · Dual/Planar
#print axioms EpsNets3D.Transversals.Dual.in_box
#print axioms EpsNets3D.Transversals.Dual.real_arcs
#print axioms EpsNets3D.Transversals.Dual.panel_pairs

-- 模块 · Thin/Mean
#print axioms EpsNets3D.Transversals.Thin.fprod
#print axioms EpsNets3D.Transversals.Thin.avg_mono
#print axioms EpsNets3D.Transversals.Thin.avg_size
#print axioms EpsNets3D.Transversals.Thin.avg_count
#print axioms EpsNets3D.Transversals.Thin.avg_mul
#print axioms EpsNets3D.Transversals.Thin.avg_add
#print axioms EpsNets3D.Transversals.Thin.exists_le

-- 模块 · Thin/Views
#print axioms EpsNets3D.Transversals.Thin.in_views
#print axioms EpsNets3D.Transversals.Thin.in_row
#print axioms EpsNets3D.Transversals.Thin.row_mono
#print axioms EpsNets3D.Transversals.Thin.row_cut
#print axioms EpsNets3D.Transversals.Thin.in_small
#print axioms EpsNets3D.Transversals.Thin.sub
#print axioms EpsNets3D.Transversals.Thin.view_cut

-- 模块 · Dual/Growth
#print axioms EpsNets3D.Transversals.Dual.dual_eval
#print axioms EpsNets3D.Transversals.Dual.dual_growth
#print axioms EpsNets3D.Transversals.Dual.growth_views

-- 模块 · Dual/Screen
#print axioms EpsNets3D.Transversals.Dual.screen_growth
#print axioms EpsNets3D.Transversals.Dual.selected_growth

-- 模块 · Thin/Product
#print axioms EpsNets3D.Transversals.Thin.picked
#print axioms EpsNets3D.Transversals.Thin.exact_pick

-- 模块 · Thin/Tail
#print axioms EpsNets3D.Transversals.Thin.exp_tilt
#print axioms EpsNets3D.Transversals.Thin.tail
#print axioms EpsNets3D.Transversals.Thin.tol_bounds
#print axioms EpsNets3D.Transversals.Thin.chance_bounds
#print axioms EpsNets3D.Transversals.Thin.threshold_mul
#print axioms EpsNets3D.Transversals.Thin.threshold_pos

-- 模块 · Thin/Rate
#print axioms EpsNets3D.Transversals.Thin.margin
#print axioms EpsNets3D.Transversals.Thin.tail_step
#print axioms EpsNets3D.Transversals.Thin.rate_mul
#print axioms EpsNets3D.Transversals.Thin.many

-- 模块 · Thin/Sum
#print axioms EpsNets3D.Transversals.Thin.weight_le
#print axioms EpsNets3D.Transversals.Thin.weight_ge
#print axioms EpsNets3D.Transversals.Thin.mass_bound
#print axioms EpsNets3D.Transversals.Thin.log_two_k
#print axioms EpsNets3D.Transversals.Thin.exponential
#print axioms EpsNets3D.Transversals.Thin.pay

-- 模块 · Thin/Shadow
#print axioms EpsNets3D.Transversals.Thin.keep_many
#print axioms EpsNets3D.Transversals.Thin.one_side
#print axioms EpsNets3D.Transversals.Thin.filter_to
#print axioms EpsNets3D.Transversals.Thin.Simple.shadow

-- 模块 · Thin/Degree
#print axioms EpsNets3D.Transversals.Thin.degree_sum
#print axioms EpsNets3D.Transversals.Thin.Simple.low
#print axioms EpsNets3D.Transversals.Thin.neighbors_small
#print axioms EpsNets3D.Transversals.Thin.neighbors_in
#print axioms EpsNets3D.Transversals.Thin.neighbors_sub
#print axioms EpsNets3D.Transversals.Thin.Simple.exact

-- 模块 · Thin/Loss
#print axioms EpsNets3D.Transversals.Thin.Simple.one
#print axioms EpsNets3D.Transversals.Thin.Simple.total

-- 模块 · Thin/Repair
#print axioms EpsNets3D.Transversals.Thin.Hits.repair
#print axioms EpsNets3D.Transversals.Thin.price_pos
#print axioms EpsNets3D.Transversals.Thin.charge

-- 模块 · Thin/Net
#print axioms EpsNets3D.Transversals.Thin.Simple.sample
#print axioms EpsNets3D.Transversals.Thin.Simple.iterate
#print axioms EpsNets3D.Transversals.Thin.Simple.net

-- 模块 · Dual/Hereditary
#print axioms EpsNets3D.Transversals.Dual.extend
#print axioms EpsNets3D.Transversals.Dual.selected_simple

-- 模块 · Dual/Combine
#print axioms EpsNets3D.Transversals.Dual.combine_masks
#print axioms EpsNets3D.Transversals.Dual.ticket_bound

-- 模块 · Dual/Curtain
#print axioms EpsNets3D.Transversals.Dual.code_exists
#print axioms EpsNets3D.Transversals.Dual.c_iff
#print axioms EpsNets3D.Transversals.Dual.c_simple
#print axioms EpsNets3D.Transversals.Dual.masks

-- 模块 · Dual/Reduce
#print axioms EpsNets3D.Transversals.Dual.sh_strict
#print axioms EpsNets3D.Transversals.Dual.reduce_table

-- 模块 · Dual/Portions
#print axioms EpsNets3D.Transversals.Dual.index
#print axioms EpsNets3D.Transversals.Dual.remote
#print axioms EpsNets3D.Transversals.Dual.portion_model

-- 模块 · Dual/Height
#print axioms EpsNets3D.Transversals.Dual.batch_crude
#print axioms EpsNets3D.Transversals.Dual.height
#print axioms EpsNets3D.Transversals.Dual.log_price
#print axioms EpsNets3D.Transversals.Dual.fee_log

-- 模块 · Dual/Finite
#print axioms EpsNets3D.Transversals.Dual.bucket_masks
#print axioms EpsNets3D.Transversals.Dual.finite_dual

-- 模块 · Dual/Plane
#print axioms EpsNets3D.Transversals.Dual.plane
#print axioms EpsNets3D.Transversals.Dual.upper

-- 模块 · Dual/Weight
#print axioms EpsNets3D.Transversals.Dual.weight_bounds
#print axioms EpsNets3D.Transversals.Dual.capacity_pos
#print axioms EpsNets3D.Transversals.Dual.cost_weight

-- 模块 · Attainment
#print axioms EpsNets3D.Transversals.Opt.maximum
#print axioms EpsNets3D.Transversals.Opt.Maximum.transfer

-- 模块 · Dual/Maximum
#print axioms EpsNets3D.Transversals.Dual.include_inj
#print axioms EpsNets3D.Transversals.Dual.sharp_dual
#print axioms EpsNets3D.Transversals.Dual.dual_order

-- 模块 · Navigation/Core
#print axioms EpsNets3D.Transversals.Nav.Cover.opt_le
#print axioms EpsNets3D.Transversals.Nav.Cover.mono
#print axioms EpsNets3D.Transversals.Nav.Cover.solvable
#print axioms EpsNets3D.Transversals.Nav.Solvable.all
#print axioms EpsNets3D.Transversals.Nav.Solvable.attains
#print axioms EpsNets3D.Transversals.Nav.Solvable.cap
#print axioms EpsNets3D.Transversals.Nav.Solvable.pos
#print axioms EpsNets3D.Transversals.Nav.load_mono
#print axioms EpsNets3D.Transversals.Nav.load_le
#print axioms EpsNets3D.Transversals.Nav.load_one
#print axioms EpsNets3D.Transversals.Nav.Feasible.total
#print axioms EpsNets3D.Transversals.Nav.pick_sum
#print axioms EpsNets3D.Transversals.Nav.Cover.relax
#print axioms EpsNets3D.Transversals.Nav.Feasible.lp_le
#print axioms EpsNets3D.Transversals.Nav.Solvable.lp_opt
#print axioms EpsNets3D.Transversals.Nav.compact_feasible
#print axioms EpsNets3D.Transversals.Nav.Solvable.optimal
#print axioms EpsNets3D.Transversals.Nav.Solvable.one

-- 模块 · Navigation/Euclid
#print axioms EpsNets3D.Transversals.Nav.edge_iff
#print axioms EpsNets3D.Transversals.Nav.edge_self
#print axioms EpsNets3D.Transversals.Nav.edge_pole
#print axioms EpsNets3D.Transversals.Nav.Valid.solvable
#print axioms EpsNets3D.Transversals.Nav.axis_norm
#print axioms EpsNets3D.Transversals.Nav.axis_test
#print axioms EpsNets3D.Transversals.Nav.axis_far

-- 模块 · Navigation/Greedy
#print axioms EpsNets3D.Transversals.Nav.greedy

-- 模块 · Navigation/Kiss
#print axioms EpsNets3D.Transversals.Nav.bounded
#print axioms EpsNets3D.Transversals.Nav.Spherical.le
#print axioms EpsNets3D.Transversals.Nav.kissing_config

-- 模块 · Navigation/Sweep
#print axioms EpsNets3D.Transversals.Nav.Valid.sweep
#print axioms EpsNets3D.Transversals.Nav.Sweep.cover
#print axioms EpsNets3D.Transversals.Nav.Sweep.inj
#print axioms EpsNets3D.Transversals.Nav.Sweep.positions
#print axioms EpsNets3D.Transversals.Nav.Valid.kissing
#print axioms EpsNets3D.Transversals.Nav.Valid.gap_le

-- 模块 · Halfplane/Fan
#print axioms EpsNets3D.Transversals.Flat.orient
#print axioms EpsNets3D.Transversals.Flat.trim
#print axioms EpsNets3D.Transversals.Flat.fan

-- 模块 · Halfplane/Cuts
#print axioms EpsNets3D.Transversals.Flat.cv
#print axioms EpsNets3D.Transversals.Flat.out
#print axioms EpsNets3D.Transversals.Flat.lifted
#print axioms EpsNets3D.Transversals.Flat.cmon
#print axioms EpsNets3D.Transversals.Flat.cls_ext
#print axioms EpsNets3D.Transversals.Flat.Private.lower
#print axioms EpsNets3D.Transversals.Flat.Private.unique
#print axioms EpsNets3D.Transversals.Flat.Private.omitted

-- 模块 · Halfplane/Triangle
#print axioms EpsNets3D.Transversals.Flat.acard
#print axioms EpsNets3D.Transversals.Flat.triangle
#print axioms EpsNets3D.Transversals.Flat.Stab.essential
#print axioms EpsNets3D.Transversals.Flat.not_vertex
#print axioms EpsNets3D.Transversals.Flat.cshrink
#print axioms EpsNets3D.Transversals.Flat.minimal_triangle

-- 模块 · Halfplane/Confined
#print axioms EpsNets3D.Transversals.Flat.Private.sign
#print axioms EpsNets3D.Transversals.Flat.confined

-- 模块 · Halfplane/Trio
#print axioms EpsNets3D.Transversals.Flat.Trio.central
#print axioms EpsNets3D.Transversals.Flat.Trio.two

-- 模块 · Navigation/Packing
#print axioms EpsNets3D.Transversals.Nav.transpose
#print axioms EpsNets3D.Transversals.Nav.Feasible.test
#print axioms EpsNets3D.Transversals.Nav.Feasible.weak
#print axioms EpsNets3D.Transversals.Nav.Packing.lp
#print axioms EpsNets3D.Transversals.Nav.Feasible.equal
#print axioms EpsNets3D.Transversals.Nav.degree_bound
#print axioms EpsNets3D.Transversals.Nav.cardinal_lower

-- 模块 · Halfplane/Count
#print axioms EpsNets3D.Transversals.Flat.to_stab
#print axioms EpsNets3D.Transversals.Flat.stab_le
#print axioms EpsNets3D.Transversals.Flat.counting
#print axioms EpsNets3D.Transversals.Flat.heavy_trio

-- 模块 · Halfplane/Radon
#print axioms EpsNets3D.Transversals.Flat.radon
#print axioms EpsNets3D.Transversals.Flat.replacement

-- 模块 · Halfplane/Broad
#print axioms EpsNets3D.Transversals.Flat.broadest
#print axioms EpsNets3D.Transversals.Flat.Broad.frozen
#print axioms EpsNets3D.Transversals.Flat.Broad.no_triple

-- 模块 · Halfplane/Control
#print axioms EpsNets3D.Transversals.Flat.choose_broad
#print axioms EpsNets3D.Transversals.Flat.Broad.at_most_two
#print axioms EpsNets3D.Transversals.Flat.chosen_one

-- 模块 · Navigation/Cost
#print axioms EpsNets3D.Transversals.Nav.Feasible.solvable
#print axioms EpsNets3D.Transversals.Nav.Feasible.weight_gt_one
#print axioms EpsNets3D.Transversals.Nav.Feasible.bound_cost
#print axioms EpsNets3D.Transversals.Nav.Solvable.gap

-- 模块 · Halfplane/Upper
#print axioms EpsNets3D.Transversals.Flat.large
#print axioms EpsNets3D.Transversals.Flat.halfplane_bound
#print axioms EpsNets3D.Transversals.Flat.inversion
#print axioms EpsNets3D.Transversals.Flat.flat_gap

-- 模块 · Circle/Arc
#print axioms EpsNets3D.Transversals.Circle.Fits.flip
#print axioms EpsNets3D.Transversals.Circle.arc_self
#print axioms EpsNets3D.Transversals.Circle.self
#print axioms EpsNets3D.Transversals.Circle.all
#print axioms EpsNets3D.Transversals.Circle.short
#print axioms EpsNets3D.Transversals.Circle.Fits.lt
#print axioms EpsNets3D.Transversals.Circle.Fits.le
#print axioms EpsNets3D.Transversals.Circle.opposite
#print axioms EpsNets3D.Transversals.Circle.Near.flip
#print axioms EpsNets3D.Transversals.Circle.arc_diff
#print axioms EpsNets3D.Transversals.Circle.arc_add
#print axioms EpsNets3D.Transversals.Circle.arc_count
#print axioms EpsNets3D.Transversals.Circle.near_diff

-- 模块 · Circle/Regular
#print axioms EpsNets3D.Transversals.Circle.reg_inj
#print axioms EpsNets3D.Transversals.Circle.reg_zero
#print axioms EpsNets3D.Transversals.Circle.reg_six
#print axioms EpsNets3D.Transversals.Circle.reg_chart
#print axioms EpsNets3D.Transversals.Circle.rot
#print axioms EpsNets3D.Transversals.Circle.across
#print axioms EpsNets3D.Transversals.Circle.size_block

-- 模块 · Circle/Shift
#print axioms EpsNets3D.Transversals.Circle.from_shift
#print axioms EpsNets3D.Transversals.Circle.Near.close
#print axioms EpsNets3D.Transversals.Circle.shift_negative
#print axioms EpsNets3D.Transversals.Circle.pair_close
#print axioms EpsNets3D.Transversals.Circle.short_covered

-- 模块 · Circle/Jump
#print axioms EpsNets3D.Transversals.Circle.jumps

-- 模块 · Circle/Walk
#print axioms EpsNets3D.Transversals.Circle.Jumps.one
#print axioms EpsNets3D.Transversals.Circle.Jumps.small
#print axioms EpsNets3D.Transversals.Circle.Jumps.near
#print axioms EpsNets3D.Transversals.Circle.Jumps.hits
#print axioms EpsNets3D.Transversals.Circle.Jumps.early
#print axioms EpsNets3D.Transversals.Circle.Jumps.size
#print axioms EpsNets3D.Transversals.Circle.Jumps.missed
#print axioms EpsNets3D.Transversals.Circle.Jumps.under

-- 模块 · Circle/Cycle
#print axioms EpsNets3D.Transversals.Circle.cycle
#print axioms EpsNets3D.Transversals.Circle.Cycle.stable
#print axioms EpsNets3D.Transversals.Circle.Cycle.average

-- 模块 · Circle/Track
#print axioms EpsNets3D.Transversals.Circle.track
#print axioms EpsNets3D.Transversals.Circle.Track.cap
#print axioms EpsNets3D.Transversals.Circle.Track.fractional
#print axioms EpsNets3D.Transversals.Circle.Track.walk_sum
#print axioms EpsNets3D.Transversals.Circle.Track.fewer

-- 模块 · Circle/Previous
#print axioms EpsNets3D.Transversals.Circle.Chart.pos
#print axioms EpsNets3D.Transversals.Circle.Track.most
#print axioms EpsNets3D.Transversals.Circle.Track.further
#print axioms EpsNets3D.Transversals.Circle.Track.three

-- 模块 · Circle/Share
#print axioms EpsNets3D.Transversals.Circle.share
#print axioms EpsNets3D.Transversals.Circle.Share.two
#print axioms EpsNets3D.Transversals.Circle.Share.span
#print axioms EpsNets3D.Transversals.Circle.Share.single

-- 模块 · Circle/Bound
#print axioms EpsNets3D.Transversals.Circle.rounding
#print axioms EpsNets3D.Transversals.Circle.triple
#print axioms EpsNets3D.Transversals.Circle.circle_bound

-- 模块 · Circle/Polygon
#print axioms EpsNets3D.Transversals.Circle.polygon_lp
#print axioms EpsNets3D.Transversals.Circle.polygon_size

-- 模块 · Circle/Geometry
#print axioms EpsNets3D.Transversals.Circle.unit_norm
#print axioms EpsNets3D.Transversals.Circle.parameter
#print axioms EpsNets3D.Transversals.Circle.unit_inner
#print axioms EpsNets3D.Transversals.Circle.unit_chart

-- 模块 · Circle/Angular
#print axioms EpsNets3D.Transversals.Circle.cosine
#print axioms EpsNets3D.Transversals.Circle.rotate
#print axioms EpsNets3D.Transversals.Circle.edge_arc
#print axioms EpsNets3D.Transversals.Circle.coincide
#print axioms EpsNets3D.Transversals.Circle.unit_eq
#print axioms EpsNets3D.Transversals.Circle.unit_inj

-- 模块 · Circle/Sharp
#print axioms EpsNets3D.Transversals.Circle.polygon_round
#print axioms EpsNets3D.Transversals.Circle.polygon_table
#print axioms EpsNets3D.Transversals.Circle.upper
#print axioms EpsNets3D.Transversals.Circle.heptagon
#print axioms EpsNets3D.Transversals.Circle.family
#print axioms EpsNets3D.Transversals.Circle.sharp_circle

-- 模块 · Circle/Ruler
#print axioms EpsNets3D.Transversals.Circle.Ruler.inj
#print axioms EpsNets3D.Transversals.Circle.Ruler.six
#print axioms EpsNets3D.Transversals.Circle.Ruler.tight

-- 模块 · Circle/Frame
#print axioms EpsNets3D.Transversals.Circle.unit_period
#print axioms EpsNets3D.Transversals.Circle.along
#print axioms EpsNets3D.Transversals.Circle.chord
#print axioms EpsNets3D.Transversals.Circle.Frame.cut
#print axioms EpsNets3D.Transversals.Circle.Frame.six
#print axioms EpsNets3D.Transversals.Circle.Frame.hex

-- 模块 · Circle/Rigidity
#print axioms EpsNets3D.Transversals.Circle.six_spacing
#print axioms EpsNets3D.Transversals.Circle.regular_hexagon
#print axioms EpsNets3D.Transversals.Circle.kiss_two
#print axioms EpsNets3D.Transversals.Circle.rigidity

-- 模块 · Moments/Model
#print axioms EpsNets3D.Transversals.Moment.psd_iff
#print axioms EpsNets3D.Transversals.Moment.values
#print axioms EpsNets3D.Transversals.Moment.identical

-- 模块 · Clones/Table
#print axioms EpsNets3D.Transversals.Clone.total
#print axioms EpsNets3D.Transversals.Clone.base
#print axioms EpsNets3D.Transversals.Clone.top
#print axioms EpsNets3D.Transversals.Clone.feasible
#print axioms EpsNets3D.Transversals.Clone.solvable

-- 模块 · Clones/Pairing
#print axioms EpsNets3D.Transversals.Clone.P_pos
#print axioms EpsNets3D.Transversals.Clone.U_norm
#print axioms EpsNets3D.Transversals.Clone.T_norm
#print axioms EpsNets3D.Transversals.Clone.pairing
#print axioms EpsNets3D.Transversals.Clone.forward
#print axioms EpsNets3D.Transversals.Clone.reverse

-- 模块 · Clones/Curve
#print axioms EpsNets3D.Transversals.Clone.p_cont
#print axioms EpsNets3D.Transversals.Clone.u_cont
#print axioms EpsNets3D.Transversals.Clone.t_cont
#print axioms EpsNets3D.Transversals.Clone.critical

-- 模块 · Clones/Local
#print axioms EpsNets3D.Transversals.Clone.rational_set
#print axioms EpsNets3D.Transversals.Clone.usable

-- 模块 · Clones/Sites
#print axioms EpsNets3D.Transversals.Clone.entry
#print axioms EpsNets3D.Transversals.Clone.annulus
#print axioms EpsNets3D.Transversals.Clone.table_inj

-- 模块 · Clones/Scale
#print axioms EpsNets3D.Transversals.Clone.scaled_one
#print axioms EpsNets3D.Transversals.Clone.continuous_scaled
#print axioms EpsNets3D.Transversals.Clone.numeric
#print axioms EpsNets3D.Transversals.Clone.off_neg

-- 模块 · Clones/Strict
#print axioms EpsNets3D.Transversals.Clone.StrictTable.eq
#print axioms EpsNets3D.Transversals.Clone.signs
#print axioms EpsNets3D.Transversals.Clone.scale

-- 模块 · Clones/Witness
#print axioms EpsNets3D.Transversals.Clone.wt_x
#print axioms EpsNets3D.Transversals.Clone.wt_z
#print axioms EpsNets3D.Transversals.Clone.row
#print axioms EpsNets3D.Transversals.Clone.ff
#print axioms EpsNets3D.Transversals.Clone.tt
#print axioms EpsNets3D.Transversals.Clone.ft
#print axioms EpsNets3D.Transversals.Clone.tf
#print axioms EpsNets3D.Transversals.Clone.comp_x
#print axioms EpsNets3D.Transversals.Clone.comp_z

-- 模块 · Clones/First
#print axioms EpsNets3D.Transversals.Clone.integral
#print axioms EpsNets3D.Transversals.Clone.fractional

-- 模块 · Clones/Lift
#print axioms EpsNets3D.Transversals.Clone.Spec.lift

-- 模块 · Clones/Census
#print axioms EpsNets3D.Transversals.Clone.cross
#print axioms EpsNets3D.Transversals.Clone.negative_u
#print axioms EpsNets3D.Transversals.Clone.positive_t
#print axioms EpsNets3D.Transversals.Clone.negative_t
#print axioms EpsNets3D.Transversals.Clone.without_self
#print axioms EpsNets3D.Transversals.Clone.totals

-- 模块 · Clones/Lower
#print axioms EpsNets3D.Transversals.Clone.positive
#print axioms EpsNets3D.Transversals.Clone.Totals.bound
#print axioms EpsNets3D.Transversals.Clone.lower
#print axioms EpsNets3D.Transversals.Clone.aggregation_difference
#print axioms EpsNets3D.Transversals.Clone.aggregation_strict

-- 模块 · Clones/Constants
#print axioms EpsNets3D.Transversals.Clone.coefficients
#print axioms EpsNets3D.Transversals.Clone.sum_cost
#print axioms EpsNets3D.Transversals.Clone.block_psd

-- 模块 · Moments/Uniform
#print axioms EpsNets3D.Transversals.Moment.lin_const
#print axioms EpsNets3D.Transversals.Moment.sq_bound
#print axioms EpsNets3D.Transversals.Moment.iso_row
#print axioms EpsNets3D.Transversals.Moment.iso_form
#print axioms EpsNets3D.Transversals.Moment.iso_psd

-- 模块 · Clones/Semidefinite
#print axioms EpsNets3D.Transversals.Clone.center
#print axioms EpsNets3D.Transversals.Clone.cross_row
#print axioms EpsNets3D.Transversals.Clone.cross_row'
#print axioms EpsNets3D.Transversals.Clone.blocks
#print axioms EpsNets3D.Transversals.Clone.aggregate
#print axioms EpsNets3D.Transversals.Clone.sharp

-- 模块 · Clones/Ribbon
#print axioms EpsNets3D.Transversals.Clone.StrictTable.valid
#print axioms EpsNets3D.Transversals.Clone.ribbon
#print axioms EpsNets3D.Transversals.Clone.exact_costs
#print axioms EpsNets3D.Transversals.Clone.thin_annulus
#print axioms EpsNets3D.Transversals.Clone.six_site

-- 模块 · Moments/Order
#print axioms EpsNets3D.Transversals.Moment.ones
#print axioms EpsNets3D.Transversals.Moment.monotone
#print axioms EpsNets3D.Transversals.Moment.sGap_le

-- 模块 · Clones/Supremum
#print axioms EpsNets3D.Transversals.Clone.close_two
#print axioms EpsNets3D.Transversals.Clone.plane_both

-- 模块 · UniformCover/Average
#print axioms EpsNets3D.Transversals.Uniform.average

-- 模块 · UniformCover/Basic
#print axioms EpsNets3D.Transversals.Uniform.mass
#print axioms EpsNets3D.Transversals.Uniform.possible
#print axioms EpsNets3D.Transversals.Uniform.cover_iff
#print axioms EpsNets3D.Transversals.Uniform.opt_complete
#print axioms EpsNets3D.Transversals.Uniform.lp_complete

-- 模块 · UniformCover/Lower
#print axioms EpsNets3D.Transversals.Uniform.bounds_at
#print axioms EpsNets3D.Transversals.Uniform.bounds
#print axioms EpsNets3D.Transversals.Uniform.variance

-- 模块 · UniformCover/Numeric
#print axioms EpsNets3D.Transversals.Uniform.cross_pos
#print axioms EpsNets3D.Transversals.Uniform.numeric_sa
#print axioms EpsNets3D.Transversals.Uniform.numeric_sdp
#print axioms EpsNets3D.Transversals.Uniform.sa_lower
#print axioms EpsNets3D.Transversals.Uniform.sdp_lower

-- 模块 · UniformCover/Construction
#print axioms EpsNets3D.Transversals.Uniform.homogeneous
#print axioms EpsNets3D.Transversals.Uniform.partner_eq
#print axioms EpsNets3D.Transversals.Uniform.construct
#print axioms EpsNets3D.Transversals.Uniform.variance_bound
#print axioms EpsNets3D.Transversals.Uniform.basic_sa

-- 模块 · UniformCover/Values
#print axioms EpsNets3D.Transversals.Uniform.bounds_match
#print axioms EpsNets3D.Transversals.Uniform.sharp
#print axioms EpsNets3D.Transversals.Uniform.piecewise

-- 模块 · UniformCover/Edge
#print axioms EpsNets3D.Transversals.Uniform.rank_one
#print axioms EpsNets3D.Transversals.Uniform.one_edge
#print axioms EpsNets3D.Transversals.Uniform.graph

-- 模块 · UniformCover/Limit
#print axioms EpsNets3D.Transversals.Uniform.shifted_limit
#print axioms EpsNets3D.Transversals.Uniform.gap_limit

-- 模块 · Tiers/Table
#print axioms EpsNets3D.Transversals.Tier.self
#print axioms EpsNets3D.Transversals.Tier.solvable
#print axioms EpsNets3D.Transversals.Tier.integral

-- 模块 · Tiers/Mass
#print axioms EpsNets3D.Transversals.Tier.total
#print axioms EpsNets3D.Transversals.Tier.posT
#print axioms EpsNets3D.Transversals.Tier.combined
#print axioms EpsNets3D.Transversals.Tier.core_load
#print axioms EpsNets3D.Transversals.Tier.load_set
#print axioms EpsNets3D.Transversals.Tier.load_top

-- 模块 · Tiers/Rows
#print axioms EpsNets3D.Transversals.Tier.row_inc
#print axioms EpsNets3D.Transversals.Tier.row_exc
#print axioms EpsNets3D.Transversals.Tier.link

-- 模块 · Tiers/Eliminate
#print axioms EpsNets3D.Transversals.Tier.combine
#print axioms EpsNets3D.Transversals.Tier.crossover
#print axioms EpsNets3D.Transversals.Tier.pair_cost

-- 模块 · Tiers/Lower
#print axioms EpsNets3D.Transversals.Tier.weights
#print axioms EpsNets3D.Transversals.Tier.lp_lower

-- 模块 · Moments/Extension
#print axioms EpsNets3D.Transversals.Moment.at_val
#print axioms EpsNets3D.Transversals.Moment.at_row
#print axioms EpsNets3D.Transversals.Moment.at_other
#print axioms EpsNets3D.Transversals.Moment.zero_row
#print axioms EpsNets3D.Transversals.Moment.fill_sum
#print axioms EpsNets3D.Transversals.Moment.fill_load
#print axioms EpsNets3D.Transversals.Moment.fill_feasible

-- 模块 · Moments/Sparse
#print axioms EpsNets3D.Transversals.Moment.embed_sa
#print axioms EpsNets3D.Transversals.Moment.embed_psd

-- 模块 · Tiers/Upper
#print axioms EpsNets3D.Transversals.Tier.injective
#print axioms EpsNets3D.Transversals.Tier.many
#print axioms EpsNets3D.Transversals.Tier.has_top
#print axioms EpsNets3D.Transversals.Tier.lp_upper
#print axioms EpsNets3D.Transversals.Tier.sdp_upper

-- 模块 · Tiers/Costs
#print axioms EpsNets3D.Transversals.Tier.fractional
#print axioms EpsNets3D.Transversals.Tier.sharp_moments
#print axioms EpsNets3D.Transversals.Tier.four_cost

-- 模块 · Orbit/Polynomial
#print axioms EpsNets3D.Transversals.Orbit.monic
#print axioms EpsNets3D.Transversals.Orbit.degree
#print axioms EpsNets3D.Transversals.Orbit.zeros
#print axioms EpsNets3D.Transversals.Orbit.outside
#print axioms EpsNets3D.Transversals.Orbit.bent
#print axioms EpsNets3D.Transversals.Orbit.expansion
#print axioms EpsNets3D.Transversals.Orbit.limit_coeff

-- 模块 · Navigation/Dense
#print axioms EpsNets3D.Transversals.Nav.dense
#print axioms EpsNets3D.Transversals.Nav.approximate
#print axioms EpsNets3D.Transversals.Nav.Signs.table
#print axioms EpsNets3D.Transversals.Nav.Signs.valid
#print axioms EpsNets3D.Transversals.Nav.Signs.stable
#print axioms EpsNets3D.Transversals.Nav.inner_sum
#print axioms EpsNets3D.Transversals.Nav.pole_twice
#print axioms EpsNets3D.Transversals.Nav.pole_ne

-- 模块 · Orbit/Axes
#print axioms EpsNets3D.Transversals.Orbit.center_big
#print axioms EpsNets3D.Transversals.Orbit.base_zero
#print axioms EpsNets3D.Transversals.Orbit.coeffs_limit
#print axioms EpsNets3D.Transversals.Orbit.axis_test
#print axioms EpsNets3D.Transversals.Orbit.base_axis
#print axioms EpsNets3D.Transversals.Orbit.den_one
#print axioms EpsNets3D.Transversals.Orbit.axis_pair

-- 模块 · Orbit/Continuity
#print axioms EpsNets3D.Transversals.Orbit.center_ne
#print axioms EpsNets3D.Transversals.Orbit.c_base
#print axioms EpsNets3D.Transversals.Orbit.c_coeffs
#print axioms EpsNets3D.Transversals.Orbit.c_denom
#print axioms EpsNets3D.Transversals.Orbit.c_source
#print axioms EpsNets3D.Transversals.Orbit.c_target

-- 模块 · Orbit/Entries
#print axioms EpsNets3D.Transversals.Orbit.dual_row
#print axioms EpsNets3D.Transversals.Orbit.margin
#print axioms EpsNets3D.Transversals.Orbit.select
#print axioms EpsNets3D.Transversals.Orbit.target_sq
#print axioms EpsNets3D.Transversals.Orbit.no_back
#print axioms EpsNets3D.Transversals.Orbit.within

-- 模块 · Orbit/Realization
#print axioms EpsNets3D.Transversals.Orbit.eventual_sign
#print axioms EpsNets3D.Transversals.Orbit.min_degree
#print axioms EpsNets3D.Transversals.Orbit.max_degree
#print axioms EpsNets3D.Transversals.Orbit.column
#print axioms EpsNets3D.Transversals.Orbit.stable
#print axioms EpsNets3D.Transversals.Orbit.geometric

-- 模块 · Orbit/Rational
#print axioms EpsNets3D.Transversals.Orbit.distinct
#print axioms EpsNets3D.Transversals.Orbit.rational
#print axioms EpsNets3D.Transversals.Orbit.dimensions
#print axioms EpsNets3D.Transversals.Orbit.four

-- 模块 · Orbit/Limits
#print axioms EpsNets3D.Transversals.Orbit.semidefinite
#print axioms EpsNets3D.Transversals.Orbit.ratio
#print axioms EpsNets3D.Transversals.Orbit.large_gap

-- 模块 · Hyperbolic/Model
#print axioms EpsNets3D.Transversals.Hyp.base
#print axioms EpsNets3D.Transversals.Hyp.Surface.time
#print axioms EpsNets3D.Transversals.Hyp.Surface.sq
#print axioms EpsNets3D.Transversals.Hyp.Surface.forward
#print axioms EpsNets3D.Transversals.Hyp.Surface.lt
#print axioms EpsNets3D.Transversals.Hyp.Surface.refl
#print axioms EpsNets3D.Transversals.Hyp.disk.pos
#print axioms EpsNets3D.Transversals.Hyp.disk.surface
#print axioms EpsNets3D.Transversals.Hyp.disk.inv_lift
#print axioms EpsNets3D.Transversals.Hyp.Surface.in_disk
#print axioms EpsNets3D.Transversals.Hyp.Surface.lift_inv
#print axioms EpsNets3D.Transversals.Hyp.comparison
#print axioms EpsNets3D.Transversals.Hyp.matrix
#print axioms EpsNets3D.Transversals.Hyp.self
#print axioms EpsNets3D.Transversals.Hyp.inside.solvable

-- 模块 · Hyperbolic/Klein
#print axioms EpsNets3D.Transversals.Hyp.Surface.klein
#print axioms EpsNets3D.Transversals.Hyp.threshold
#print axioms EpsNets3D.Transversals.Hyp.row_form
#print axioms EpsNets3D.Transversals.Hyp.col_form
#print axioms EpsNets3D.Transversals.Hyp.feasible
#print axioms EpsNets3D.Transversals.Hyp.planar

-- 模块 · Hyperbolic/Scale
#print axioms EpsNets3D.Transversals.Hyp.rational_norm
#print axioms EpsNets3D.Transversals.Hyp.rational_lift
#print axioms EpsNets3D.Transversals.Hyp.away
#print axioms EpsNets3D.Transversals.Hyp.config
#print axioms EpsNets3D.Transversals.Hyp.times
#print axioms EpsNets3D.Transversals.Hyp.positive_rational
#print axioms EpsNets3D.Transversals.Hyp.scaled_hit
#print axioms EpsNets3D.Transversals.Hyp.scaling
#print axioms EpsNets3D.Transversals.Hyp.transfer

-- 模块 · Hyperbolic/Plane
#print axioms EpsNets3D.Transversals.Hyp.q_subset
#print axioms EpsNets3D.Transversals.Hyp.plane

-- 模块 · Hyperbolic/Pad
#print axioms EpsNets3D.Transversals.Hyp.head
#print axioms EpsNets3D.Transversals.Hyp.tail
#print axioms EpsNets3D.Transversals.Hyp.dot
#print axioms EpsNets3D.Transversals.Hyp.squared
#print axioms EpsNets3D.Transversals.Hyp.tail_inj
#print axioms EpsNets3D.Transversals.Hyp.rational_append
#print axioms EpsNets3D.Transversals.Hyp.isometry
#print axioms EpsNets3D.Transversals.Hyp.pad_zero
#print axioms EpsNets3D.Transversals.Hyp.pad_inj
#print axioms EpsNets3D.Transversals.Hyp.Configuration.pad_up
#print axioms EpsNets3D.Transversals.Hyp.qgaps_mono

-- 模块 · Hyperbolic/Perturb
#print axioms EpsNets3D.Transversals.Hyp.Configuration.self
#print axioms EpsNets3D.Transversals.Hyp.continuous_cost
#print axioms EpsNets3D.Transversals.Hyp.open_part
#print axioms EpsNets3D.Transversals.Hyp.interior
#print axioms EpsNets3D.Transversals.Hyp.perturb

-- 模块 · Hyperbolic/Exterior
#print axioms EpsNets3D.Transversals.Hyp.boundary
#print axioms EpsNets3D.Transversals.Hyp.beyond
#print axioms EpsNets3D.Transversals.Hyp.exterior
#print axioms EpsNets3D.Transversals.Hyp.cap_cost
#print axioms EpsNets3D.Transversals.Hyp.cap_sign
#print axioms EpsNets3D.Transversals.Hyp.exterior_cost
#print axioms EpsNets3D.Transversals.Hyp.exterior_hit
#print axioms EpsNets3D.Transversals.Hyp.exterior_miss
#print axioms EpsNets3D.Transversals.Hyp.unbounded

-- 模块 · Hyperbolic/Caps
#print axioms EpsNets3D.Transversals.Hyp.Caps.distinct
#print axioms EpsNets3D.Transversals.Hyp.Caps.geometry
#print axioms EpsNets3D.Transversals.Hyp.Induced.lower

-- 模块 · Hyperbolic/Cost
#print axioms EpsNets3D.Transversals.Hyp.Induced.lp
#print axioms EpsNets3D.Transversals.Hyp.Induced.upper
#print axioms EpsNets3D.Transversals.Hyp.fraction
#print axioms EpsNets3D.Transversals.Hyp.Induced.uniform

-- 模块 · Hyperbolic/Guard
#print axioms EpsNets3D.Transversals.Hyp.Setup.large
#print axioms EpsNets3D.Transversals.Hyp.guard_dot
#print axioms EpsNets3D.Transversals.Hyp.guard_norm
#print axioms EpsNets3D.Transversals.Hyp.Setup.complete

-- 模块 · Hyperbolic/Tilt
#print axioms EpsNets3D.Transversals.Hyp.top_ne
#print axioms EpsNets3D.Transversals.Hyp.ray_head
#print axioms EpsNets3D.Transversals.Hyp.ray_inj
#print axioms EpsNets3D.Transversals.Hyp.tilt_test
#print axioms EpsNets3D.Transversals.Hyp.prepare

-- 模块 · Hyperbolic/GuardCost
#print axioms EpsNets3D.Transversals.Hyp.with_guard
#print axioms EpsNets3D.Transversals.Hyp.remove
#print axioms EpsNets3D.Transversals.Hyp.guard_cost

-- 模块 · Hyperbolic/Embedding
#print axioms EpsNets3D.Transversals.Hyp.embedding

-- 模块 · Torus/Level
#print axioms EpsNets3D.Transversals.Torus.step
#print axioms EpsNets3D.Transversals.Torus.minimum
#print axioms EpsNets3D.Transversals.Torus.separated
#print axioms EpsNets3D.Transversals.Torus.energy_bound
#print axioms EpsNets3D.Transversals.Torus.energy_gt
#print axioms EpsNets3D.Transversals.Torus.chord_near

-- 模块 · Torus/Vectors
#print axioms EpsNets3D.Transversals.Torus.pairing
#print axioms EpsNets3D.Transversals.Torus.unit
#print axioms EpsNets3D.Transversals.Torus.marks
#print axioms EpsNets3D.Transversals.Torus.iff_mark
#print axioms EpsNets3D.Transversals.Torus.injective
#print axioms EpsNets3D.Transversals.Torus.normal_pair

-- 模块 · Torus/Density
#print axioms EpsNets3D.Transversals.Torus.inner_pair
#print axioms EpsNets3D.Transversals.Torus.self_chord
#print axioms EpsNets3D.Transversals.Torus.magnitude
#print axioms EpsNets3D.Transversals.Torus.large
#print axioms EpsNets3D.Transversals.Torus.exterior
#print axioms EpsNets3D.Transversals.Torus.dense_level
#print axioms EpsNets3D.Transversals.Torus.count

-- 模块 · Torus/Traces
#print axioms EpsNets3D.Transversals.Torus.support
#print axioms EpsNets3D.Transversals.Torus.row
#print axioms EpsNets3D.Transversals.Torus.heavy
#print axioms EpsNets3D.Transversals.Torus.possible
#print axioms EpsNets3D.Transversals.Torus.caps
#print axioms EpsNets3D.Transversals.Torus.number
#print axioms EpsNets3D.Transversals.Torus.lower
#print axioms EpsNets3D.Transversals.Torus.many

-- 模块 · Torus/Fourth
#print axioms EpsNets3D.Transversals.Torus.fourth
#print axioms EpsNets3D.Transversals.Torus.realization
#print axioms EpsNets3D.Transversals.Torus.unbounded_four
#print axioms EpsNets3D.Transversals.Torus.unbounded_high

-- 模块 · Cluster/Certificate
#print axioms EpsNets3D.Transversals.Cluster.directions
#print axioms EpsNets3D.Transversals.Cluster.circles
#print axioms EpsNets3D.Transversals.Cluster.chart
#print axioms EpsNets3D.Transversals.Cluster.size
#print axioms EpsNets3D.Transversals.Cluster.triple
#print axioms EpsNets3D.Transversals.Cluster.direction
#print axioms EpsNets3D.Transversals.Cluster.singles
#print axioms EpsNets3D.Transversals.Cluster.pairs
#print axioms EpsNets3D.Transversals.Cluster.labels
#print axioms EpsNets3D.Transversals.Cluster.rows

-- 模块 · Cluster/Targets
#print axioms EpsNets3D.Transversals.Cluster.idx_at
#print axioms EpsNets3D.Transversals.Cluster.regular
#print axioms EpsNets3D.Transversals.Cluster.basic
#print axioms EpsNets3D.Transversals.Cluster.member
#print axioms EpsNets3D.Transversals.Cluster.choose_at
#print axioms EpsNets3D.Transversals.Cluster.occurs

-- 模块 · Cluster/Pairs
#print axioms EpsNets3D.Transversals.Cluster.disjoint
#print axioms EpsNets3D.Transversals.Cluster.singleton
#print axioms EpsNets3D.Transversals.Cluster.distinct_particle
#print axioms EpsNets3D.Transversals.Cluster.distinct_disk
#print axioms EpsNets3D.Transversals.Cluster.joint
#print axioms EpsNets3D.Transversals.Cluster.mixed

-- 模块 · Cluster/Power
#print axioms EpsNets3D.Transversals.Cluster.power_cast
#print axioms EpsNets3D.Transversals.Cluster.positive
#print axioms EpsNets3D.Transversals.Cluster.nonzero
#print axioms EpsNets3D.Transversals.Cluster.strict_out
#print axioms EpsNets3D.Transversals.Cluster.per_copy

-- 模块 · Cluster/Stable
#print axioms EpsNets3D.Transversals.Cluster.direction_pos
#print axioms EpsNets3D.Transversals.Cluster.square
#print axioms EpsNets3D.Transversals.Cluster.incident
#print axioms EpsNets3D.Transversals.Cluster.power_zero
#print axioms EpsNets3D.Transversals.Cluster.power_cont
#print axioms EpsNets3D.Transversals.Cluster.stable
#print axioms EpsNets3D.Transversals.Cluster.stable_side

-- 模块 · Cluster/Normals
#print axioms EpsNets3D.Transversals.Cluster.layout
#print axioms EpsNets3D.Transversals.Cluster.pairing
#print axioms EpsNets3D.Transversals.Cluster.base_norm
#print axioms EpsNets3D.Transversals.Cluster.primal_zero
#print axioms EpsNets3D.Transversals.Cluster.primal_ne
#print axioms EpsNets3D.Transversals.Cluster.raw_eq
#print axioms EpsNets3D.Transversals.Cluster.Layout.narrow

-- 模块 · Cluster/Lift
#print axioms EpsNets3D.Transversals.Cluster.diff_cont
#print axioms EpsNets3D.Transversals.Cluster.polarity
#print axioms EpsNets3D.Transversals.Cluster.direct
#print axioms EpsNets3D.Transversals.Cluster.primal_cont
#print axioms EpsNets3D.Transversals.Cluster.pole_cont
#print axioms EpsNets3D.Transversals.Cluster.image_cont
#print axioms EpsNets3D.Transversals.Cluster.self_limit
#print axioms EpsNets3D.Transversals.Cluster.back
#print axioms EpsNets3D.Transversals.Cluster.opposite

-- 模块 · Cluster/Signs
#print axioms EpsNets3D.Transversals.Cluster.direct_sign
#print axioms EpsNets3D.Transversals.Cluster.strict

-- 模块 · Cluster/Coefficients
#print axioms EpsNets3D.Transversals.Cluster.totals
#print axioms EpsNets3D.Transversals.Cluster.sides
#print axioms EpsNets3D.Transversals.Cluster.uniform

-- 模块 · Cluster/Weights
#print axioms EpsNets3D.Transversals.Cluster.total
#print axioms EpsNets3D.Transversals.Cluster.side_total
#print axioms EpsNets3D.Transversals.Cluster.side_cap
#print axioms EpsNets3D.Transversals.Cluster.contribution
#print axioms EpsNets3D.Transversals.Cluster.lost

-- 模块 · Cluster/Primal
#print axioms EpsNets3D.Transversals.Cluster.isolated
#print axioms EpsNets3D.Transversals.Cluster.small
#print axioms EpsNets3D.Transversals.Cluster.particles
#print axioms EpsNets3D.Transversals.Cluster.many
#print axioms EpsNets3D.Transversals.Cluster.upper

-- 模块 · Cluster/Integral
#print axioms EpsNets3D.Transversals.Cluster.Spec.choices
#print axioms EpsNets3D.Transversals.Cluster.Spec.avoid
#print axioms EpsNets3D.Transversals.Cluster.Spec.integral
#print axioms EpsNets3D.Transversals.Cluster.count
#print axioms EpsNets3D.Transversals.Cluster.Spec.injective

-- 模块 · Cluster/Fractional
#print axioms EpsNets3D.Transversals.Cluster.particle_total
#print axioms EpsNets3D.Transversals.Cluster.disk_total
#print axioms EpsNets3D.Transversals.Cluster.load_cap
#print axioms EpsNets3D.Transversals.Cluster.dual_total
#print axioms EpsNets3D.Transversals.Cluster.dual_reward
#print axioms EpsNets3D.Transversals.Cluster.lower
#print axioms EpsNets3D.Transversals.Cluster.fractional

-- 模块 · Cluster/Rational
#print axioms EpsNets3D.Transversals.Cluster.Strict.table
#print axioms EpsNets3D.Transversals.Cluster.test_cont
#print axioms EpsNets3D.Transversals.Cluster.Strict.stable
#print axioms EpsNets3D.Transversals.Cluster.Strict.valid
#print axioms EpsNets3D.Transversals.Cluster.rational

-- 模块 · Cluster/Limit
#print axioms EpsNets3D.Transversals.Cluster.simultaneous
#print axioms EpsNets3D.Transversals.Cluster.limit
#print axioms EpsNets3D.Transversals.Cluster.bound

-- 模块 · ClusterBits/Constants
#print axioms EpsNets3D.Transversals.Cluster.widths
#print axioms EpsNets3D.Transversals.Cluster.constants

-- 模块 · ClusterBits/Movement
#print axioms EpsNets3D.Transversals.Cluster.shift_zero
#print axioms EpsNets3D.Transversals.Cluster.pert_zero
#print axioms EpsNets3D.Transversals.Cluster.eq_pert
#print axioms EpsNets3D.Transversals.Cluster.cont_vec
#print axioms EpsNets3D.Transversals.Cluster.cont_shift
#print axioms EpsNets3D.Transversals.Cluster.Good.core
#print axioms EpsNets3D.Transversals.Cluster.cont_den
#print axioms EpsNets3D.Transversals.Cluster.Good.target

-- 模块 · ClusterBits/Safe
#print axioms EpsNets3D.Transversals.Cluster.Good.off
#print axioms EpsNets3D.Transversals.Cluster.Good.coeff
#print axioms EpsNets3D.Transversals.Cluster.Good.pos_ratio

-- 模块 · ClusterBits/Open
#print axioms EpsNets3D.Transversals.Cluster.close_diff
#print axioms EpsNets3D.Transversals.Cluster.Good.safe

-- 模块 · Rounding/Error
#print axioms EpsNets3D.Transversals.Round.coord_le
#print axioms EpsNets3D.Transversals.Round.error_at
#print axioms EpsNets3D.Transversals.Round.integer_size
#print axioms EpsNets3D.Transversals.Round.snap_bound
#print axioms EpsNets3D.Transversals.Round.term_error
#print axioms EpsNets3D.Transversals.Round.inner_error
#print axioms EpsNets3D.Transversals.Round.margin_error

-- 模块 · Rounding/Scale
#print axioms EpsNets3D.Transversals.Round.size_lower
#print axioms EpsNets3D.Transversals.Round.small
#print axioms EpsNets3D.Transversals.Round.rescale
#print axioms EpsNets3D.Transversals.Round.signs
#print axioms EpsNets3D.Transversals.Round.bound

-- 模块 · ClusterBits/Clear
#print axioms EpsNets3D.Transversals.Cluster.Clear.round
#print axioms EpsNets3D.Transversals.Cluster.target_index
#print axioms EpsNets3D.Transversals.Cluster.candidate
#print axioms EpsNets3D.Transversals.Cluster.demand

-- 模块 · ClusterBits/Band
#print axioms EpsNets3D.Transversals.Cluster.Good.band

-- 模块 · ClusterBits/Contact
#print axioms EpsNets3D.Transversals.Cluster.Good.eq_power
#print axioms EpsNets3D.Transversals.Cluster.Good.at_copy
#print axioms EpsNets3D.Transversals.Cluster.square_one
#print axioms EpsNets3D.Transversals.Cluster.Good.forward

-- 模块 · ClusterBits/Integer
#print axioms EpsNets3D.Transversals.Cluster.Good.clear
#print axioms EpsNets3D.Transversals.Cluster.integer

-- 模块 · Energy/Lift
#print axioms EpsNets3D.Transversals.Energy.at_site
#print axioms EpsNets3D.Transversals.Energy.lower
#print axioms EpsNets3D.Transversals.Energy.quadratic
#print axioms EpsNets3D.Transversals.Energy.section_at_zero
#print axioms EpsNets3D.Transversals.Energy.expand
#print axioms EpsNets3D.Transversals.Energy.compact

-- 模块 · Energy/Maximum
#print axioms EpsNets3D.Transversals.Energy.simplex
#print axioms EpsNets3D.Transversals.Energy.max_energy
#print axioms EpsNets3D.Transversals.Energy.span_eq

-- 模块 · Energy/Boundary
#print axioms EpsNets3D.Transversals.Energy.average_hit
#print axioms EpsNets3D.Transversals.Energy.boundary

-- 模块 · Energy/Diagonal
#print axioms EpsNets3D.Transversals.Energy.linear_eval
#print axioms EpsNets3D.Transversals.Energy.diagonal

-- 模块 · Energy/Balance
#print axioms EpsNets3D.Transversals.Energy.Balance.mass
#print axioms EpsNets3D.Transversals.Energy.cv_coord
#print axioms EpsNets3D.Transversals.Energy.Balance.realize

-- 模块 · Energy/Common
#print axioms EpsNets3D.Transversals.Energy.Common.big
#print axioms EpsNets3D.Transversals.Energy.Common.base
#print axioms EpsNets3D.Transversals.Energy.Common.balanced

-- 模块 · Energy/Average
#print axioms EpsNets3D.Transversals.Energy.Balance.normed
#print axioms EpsNets3D.Transversals.Energy.Balance.zero_avg

-- 模块 · Energy/Increase
#print axioms EpsNets3D.Transversals.Energy.Balance.term
#print axioms EpsNets3D.Transversals.Energy.Balance.improve

-- 模块 · Energy/Exterior
#print axioms EpsNets3D.Transversals.Energy.strengthen
#print axioms EpsNets3D.Transversals.Energy.Common.outside

-- 模块 · Energy/Helly
#print axioms EpsNets3D.Transversals.Energy.private_center
#print axioms EpsNets3D.Transversals.Energy.Common.center
#print axioms EpsNets3D.Transversals.Energy.Common.small

-- 模块 · Energy/Small
#print axioms EpsNets3D.Transversals.Energy.common_rows
#print axioms EpsNets3D.Transversals.Energy.flip
#print axioms EpsNets3D.Transversals.Energy.small_value
#print axioms EpsNets3D.Transversals.Energy.three

-- 模块 · Rank/Cube
#print axioms EpsNets3D.Transversals.Rank.X_empty
#print axioms EpsNets3D.Transversals.Rank.bit_apply
#print axioms EpsNets3D.Transversals.Rank.X_mul
#print axioms EpsNets3D.Transversals.Rank.X_idem
#print axioms EpsNets3D.Transversals.Rank.bit_idem
#print axioms EpsNets3D.Transversals.Rank.X_bit_of_mem
#print axioms EpsNets3D.Transversals.Rank.X_bit
#print axioms EpsNets3D.Transversals.Rank.cost_sum
#print axioms EpsNets3D.Transversals.Rank.Low.one
#print axioms EpsNets3D.Transversals.Rank.Low.const
#print axioms EpsNets3D.Transversals.Rank.Low.zero
#print axioms EpsNets3D.Transversals.Rank.Low.raise
#print axioms EpsNets3D.Transversals.Rank.Low.neg
#print axioms EpsNets3D.Transversals.Rank.Low.sub
#print axioms EpsNets3D.Transversals.Rank.Low.sum
#print axioms EpsNets3D.Transversals.Rank.Low.mulX
#print axioms EpsNets3D.Transversals.Rank.Low.mul
#print axioms EpsNets3D.Transversals.Rank.Low.sq
#print axioms EpsNets3D.Transversals.Rank.Low.prod
#print axioms EpsNets3D.Transversals.Rank.Low.bit
#print axioms EpsNets3D.Transversals.Rank.Low.cost

-- 模块 · Rank/Model
#print axioms EpsNets3D.Transversals.Rank.lit_apply
#print axioms EpsNets3D.Transversals.Rank.line_apply
#print axioms EpsNets3D.Transversals.Rank.miss_apply
#print axioms EpsNets3D.Transversals.Rank.miss_idem
#print axioms EpsNets3D.Transversals.Rank.demand_apply
#print axioms EpsNets3D.Transversals.Rank.budget_apply
#print axioms EpsNets3D.Transversals.Rank.Low.lit
#print axioms EpsNets3D.Transversals.Rank.Low.miss
#print axioms EpsNets3D.Transversals.Rank.Low.line
#print axioms EpsNets3D.Transversals.Rank.Low.demand
#print axioms EpsNets3D.Transversals.Rank.Low.budget
#print axioms EpsNets3D.Transversals.Rank.mem_req
#print axioms EpsNets3D.Transversals.Rank.misses

-- 模块 · Rank/Evals
#print axioms EpsNets3D.Transversals.Rank.evals_apply
#print axioms EpsNets3D.Transversals.Rank.on_layer

-- 模块 · Rank/Decompose
#print axioms EpsNets3D.Transversals.Rank.annihilate
#print axioms EpsNets3D.Transversals.Rank.decompose

-- 模块 · Rank/Indicator
#print axioms EpsNets3D.Transversals.Rank.indicator

-- 模块 · Rank/Support
#print axioms EpsNets3D.Transversals.Rank.Repr.total
#print axioms EpsNets3D.Transversals.Rank.Repr.sq
#print axioms EpsNets3D.Transversals.Rank.Repr.pos
#print axioms EpsNets3D.Transversals.Rank.Repr.localized
#print axioms EpsNets3D.Transversals.Rank.Repr.exact

-- 模块 · Rank/State
#print axioms EpsNets3D.Transversals.Rank.State.X_pos
#print axioms EpsNets3D.Transversals.Rank.State.literals
#print axioms EpsNets3D.Transversals.Rank.State.zero_pair
#print axioms EpsNets3D.Transversals.Rank.State.propagate
#print axioms EpsNets3D.Transversals.Rank.State.propagateX
#print axioms EpsNets3D.Transversals.Rank.miss_mul
#print axioms EpsNets3D.Transversals.Rank.State.propagateY

-- 模块 · Rank/Missed
#print axioms EpsNets3D.Transversals.Rank.line_union
#print axioms EpsNets3D.Transversals.Rank.line_univ
#print axioms EpsNets3D.Transversals.Rank.line_le
#print axioms EpsNets3D.Transversals.Rank.internal
#print axioms EpsNets3D.Transversals.Rank.State.internal_le
#print axioms EpsNets3D.Transversals.Rank.Relax.missed

-- 模块 · Rank/Budget
#print axioms EpsNets3D.Transversals.Rank.budget_eq
#print axioms EpsNets3D.Transversals.Rank.budget_moment
#print axioms EpsNets3D.Transversals.Rank.budget_total
#print axioms EpsNets3D.Transversals.Rank.terminal
#print axioms EpsNets3D.Transversals.Rank.refute
#print axioms EpsNets3D.Transversals.Rank.budget_exact
#print axioms EpsNets3D.Transversals.Rank.all_exact

-- 模块 · Rank/Complement
#print axioms EpsNets3D.Transversals.Rank.turn_X
#print axioms EpsNets3D.Transversals.Rank.Low.turn
#print axioms EpsNets3D.Transversals.Rank.State.turn
#print axioms EpsNets3D.Transversals.Rank.subcost
#print axioms EpsNets3D.Transversals.Rank.no_large_miss

-- 模块 · Rank/Level
#print axioms EpsNets3D.Transversals.Rank.codimension
#print axioms EpsNets3D.Transversals.Rank.Relax.reduce
#print axioms EpsNets3D.Transversals.Rank.Exact.raise
#print axioms EpsNets3D.Transversals.Rank.level_spec
#print axioms EpsNets3D.Transversals.Rank.Exact.bound
#print axioms EpsNets3D.Transversals.Rank.failure
#print axioms EpsNets3D.Transversals.Rank.bound

-- 模块 · Rank/Symmetric
#print axioms EpsNets3D.Transversals.Rank.req_sym
#print axioms EpsNets3D.Transversals.Rank.sym_solves
#print axioms EpsNets3D.Transversals.Rank.sym_iff
#print axioms EpsNets3D.Transversals.Rank.sym_opt
#print axioms EpsNets3D.Transversals.Rank.Relax.super
#print axioms EpsNets3D.Transversals.Rank.Relax.symmetric
#print axioms EpsNets3D.Transversals.Rank.worst

-- 模块 · Rank/Value
#print axioms EpsNets3D.Transversals.Rank.point_eval
#print axioms EpsNets3D.Transversals.Rank.local_point
#print axioms EpsNets3D.Transversals.Rank.feasible_point
#print axioms EpsNets3D.Transversals.Rank.attained
#print axioms EpsNets3D.Transversals.Rank.Local.basic
#print axioms EpsNets3D.Transversals.Rank.moment_cost
#print axioms EpsNets3D.Transversals.Rank.Relax.feasible
#print axioms EpsNets3D.Transversals.Rank.Relax.lp
#print axioms EpsNets3D.Transversals.Rank.first

-- 模块 · Rank/Fiber
#print axioms EpsNets3D.Transversals.Rank.slice_mem
#print axioms EpsNets3D.Transversals.Rank.fiber_mem
#print axioms EpsNets3D.Transversals.Rank.card_slice
#print axioms EpsNets3D.Transversals.Rank.ways_pos
#print axioms EpsNets3D.Transversals.Rank.ways_nonneg
#print axioms EpsNets3D.Transversals.Rank.slice_ne
#print axioms EpsNets3D.Transversals.Rank.card_fiber
#print axioms EpsNets3D.Transversals.Rank.fiber_ne
#print axioms EpsNets3D.Transversals.Rank.join_card

-- 模块 · Rank/Lagrange
#print axioms EpsNets3D.Transversals.Rank.interpolate
#print axioms EpsNets3D.Transversals.Rank.unit_coeff
#print axioms EpsNets3D.Transversals.Rank.choose_deg
#print axioms EpsNets3D.Transversals.Rank.choose_eval

-- 模块 · Nodes/Base
#print axioms EpsNets3D.Transversals.Rank.fact
#print axioms EpsNets3D.Transversals.Rank.left_prod
#print axioms EpsNets3D.Transversals.Rank.right_prod

-- 模块 · Nodes/Square
#print axioms EpsNets3D.Transversals.Rank.quad_nonneg
#print axioms EpsNets3D.Transversals.Rank.full_product

-- 模块 · Nodes/Factor
#print axioms EpsNets3D.Transversals.Rank.recip
#print axioms EpsNets3D.Transversals.Rank.m_pow
#print axioms EpsNets3D.Transversals.Rank.factorial_ratio
#print axioms EpsNets3D.Transversals.Rank.fact_prod
#print axioms EpsNets3D.Transversals.Rank.powers

-- 模块 · Nodes/Simple
#print axioms EpsNets3D.Transversals.Rank.simple_prod
#print axioms EpsNets3D.Transversals.Rank.grid_inj
#print axioms EpsNets3D.Transversals.Rank.simple_factor
#print axioms EpsNets3D.Transversals.Rank.at_zero

-- 模块 · Nodes/Grid
#print axioms EpsNets3D.Transversals.Rank.positive_slot
#print axioms EpsNets3D.Transversals.Rank.simple_bound

-- 模块 · Nodes/Tail
#print axioms EpsNets3D.Transversals.Rank.truncate_quad

-- 模块 · Nodes/Drift
#print axioms EpsNets3D.Transversals.Rank.drift_one
#print axioms EpsNets3D.Transversals.Rank.drift_prod
#print axioms EpsNets3D.Transversals.Rank.drift_subset
#print axioms EpsNets3D.Transversals.Rank.delta_left
#print axioms EpsNets3D.Transversals.Rank.delta_right
#print axioms EpsNets3D.Transversals.Rank.drift_total

-- 模块 · Nodes/Rounding
#print axioms EpsNets3D.Transversals.Rank.delta_pos
#print axioms EpsNets3D.Transversals.Rank.factor_dist
#print axioms EpsNets3D.Transversals.Rank.separation
#print axioms EpsNets3D.Transversals.Rank.drift_ineq
#print axioms EpsNets3D.Transversals.Rank.floor_loss

-- 模块 · Nodes/Loss
#print axioms EpsNets3D.Transversals.Rank.pair_loss
#print axioms EpsNets3D.Transversals.Rank.distinct
#print axioms EpsNets3D.Transversals.Rank.coeff_bound

-- 模块 · Nodes/Scale
#print axioms EpsNets3D.Transversals.Rank.rad_pos
#print axioms EpsNets3D.Transversals.Rank.rad_le
#print axioms EpsNets3D.Transversals.Rank.term
#print axioms EpsNets3D.Transversals.Rank.tail_bound

-- 模块 · Rank/Mean
#print axioms EpsNets3D.Transversals.Rank.mean_nonneg
#print axioms EpsNets3D.Transversals.Rank.mean_le
#print axioms EpsNets3D.Transversals.Rank.mean_add
#print axioms EpsNets3D.Transversals.Rank.mean_mul
#print axioms EpsNets3D.Transversals.Rank.mean_eq
#print axioms EpsNets3D.Transversals.Rank.mean_sq
#print axioms EpsNets3D.Transversals.Rank.weighted_sq

-- 模块 · Rank/Extension
#print axioms EpsNets3D.Transversals.Rank.sum_X
#print axioms EpsNets3D.Transversals.Rank.mean_X
#print axioms EpsNets3D.Transversals.Rank.mean_first

-- 模块 · Rank/Polynomial
#print axioms EpsNets3D.Transversals.Rank.Low.extension
#print axioms EpsNets3D.Transversals.Rank.Low.reconstruct

-- 模块 · Rank/Conditional
#print axioms EpsNets3D.Transversals.Rank.scale_identity
#print axioms EpsNets3D.Transversals.Rank.single_mean
#print axioms EpsNets3D.Transversals.Rank.conditional

-- 模块 · Rank/Nodes
#print axioms EpsNets3D.Transversals.Rank.signed_sq
#print axioms EpsNets3D.Transversals.Rank.Nodes.nonneg
#print axioms EpsNets3D.Transversals.Rank.Nodes.fee
#print axioms EpsNets3D.Transversals.Rank.Nodes.pays

-- 模块 · Nodes/Tiny
#print axioms EpsNets3D.Transversals.Rank.large_scale

-- 模块 · Nodes/Binomial
#print axioms EpsNets3D.Transversals.Rank.ways_step
#print axioms EpsNets3D.Transversals.Rank.ways_bound
#print axioms EpsNets3D.Transversals.Rank.sq_ways

-- 模块 · Rank/Estimate
#print axioms EpsNets3D.Transversals.Rank.Nodes.estimate

-- 模块 · Rank/Law
#print axioms EpsNets3D.Transversals.Rank.avg_eval
#print axioms EpsNets3D.Transversals.Rank.avg_law
#print axioms EpsNets3D.Transversals.Rank.Law.basic
#print axioms EpsNets3D.Transversals.Rank.Law.box
#print axioms EpsNets3D.Transversals.Rank.Law.jensen
#print axioms EpsNets3D.Transversals.Rank.mix_apply
#print axioms EpsNets3D.Transversals.Rank.mass_pos
#print axioms EpsNets3D.Transversals.Rank.mix_law
#print axioms EpsNets3D.Transversals.Rank.Law.relax

-- 模块 · Rank/Penalty
#print axioms EpsNets3D.Transversals.Rank.mean_layer
#print axioms EpsNets3D.Transversals.Rank.layer_cost
#print axioms EpsNets3D.Transversals.Rank.penalty
#print axioms EpsNets3D.Transversals.Rank.gains

-- 模块 · Rank/Threshold
#print axioms EpsNets3D.Transversals.Rank.Nodes.law
#print axioms EpsNets3D.Transversals.Rank.Nodes.pseudo
#print axioms EpsNets3D.Transversals.Rank.Nodes.objective
#print axioms EpsNets3D.Transversals.Rank.Nodes.lower

-- 模块 · Nodes/Param
#print axioms EpsNets3D.Transversals.Rank.step_pos
#print axioms EpsNets3D.Transversals.Rank.start_pos
#print axioms EpsNets3D.Transversals.Rank.depth_big
#print axioms EpsNets3D.Transversals.Rank.step_big
#print axioms EpsNets3D.Transversals.Rank.above

-- 模块 · Nodes/Length
#print axioms EpsNets3D.Transversals.Rank.below
#print axioms EpsNets3D.Transversals.Rank.lengths

-- 模块 · Nodes/Large
#print axioms EpsNets3D.Transversals.Rank.large_nodes
#print axioms EpsNets3D.Transversals.Rank.large_failure

-- 模块 · Nodes/Small
#print axioms EpsNets3D.Transversals.Rank.exp_small
#print axioms EpsNets3D.Transversals.Rank.steps_le
#print axioms EpsNets3D.Transversals.Rank.grid_cap
#print axioms EpsNets3D.Transversals.Rank.count_grid
#print axioms EpsNets3D.Transversals.Rank.small_nodes
#print axioms EpsNets3D.Transversals.Rank.small_failure
#print axioms EpsNets3D.Transversals.Rank.wide

-- 模块 · Rank/Padding
#print axioms EpsNets3D.Transversals.Rank.keep_at
#print axioms EpsNets3D.Transversals.Rank.keep_out
#print axioms EpsNets3D.Transversals.Rank.cut_card
#print axioms EpsNets3D.Transversals.Rank.keep_card
#print axioms EpsNets3D.Transversals.Rank.keep_inter
#print axioms EpsNets3D.Transversals.Rank.keep_X
#print axioms EpsNets3D.Transversals.Rank.Low.keep

-- 模块 · Rank/Push
#print axioms EpsNets3D.Transversals.Rank.push_apply
#print axioms EpsNets3D.Transversals.Rank.pad_state
#print axioms EpsNets3D.Transversals.Rank.pad_cost
#print axioms EpsNets3D.Transversals.Rank.State.bounds
#print axioms EpsNets3D.Transversals.Rank.keep_miss
#print axioms EpsNets3D.Transversals.Rank.keep_demand
#print axioms EpsNets3D.Transversals.Rank.pad_automatic

-- 模块 · Rank/Fix
#print axioms EpsNets3D.Transversals.Rank.pad_rows
#print axioms EpsNets3D.Transversals.Rank.extend
#print axioms EpsNets3D.Transversals.Rank.padding

-- 模块 · Nodes/Lower
#print axioms EpsNets3D.Transversals.Rank.narrow
#print axioms EpsNets3D.Transversals.Rank.lower

-- 模块 · RankUpper/Kernel
#print axioms EpsNets3D.Transversals.Rank.kernel_zero
#print axioms EpsNets3D.Transversals.Rank.kernel_deg
#print axioms EpsNets3D.Transversals.Rank.sin_multiple
#print axioms EpsNets3D.Transversals.Rank.kernel_eq
#print axioms EpsNets3D.Transversals.Rank.kernel_bounds

-- 模块 · RankUpper/Wave
#print axioms EpsNets3D.Transversals.Rank.grid_pos
#print axioms EpsNets3D.Transversals.Rank.four_mul
#print axioms EpsNets3D.Transversals.Rank.grid_sq
#print axioms EpsNets3D.Transversals.Rank.grid_sum
#print axioms EpsNets3D.Transversals.Rank.grid_deg
#print axioms EpsNets3D.Transversals.Rank.wave_deg
#print axioms EpsNets3D.Transversals.Rank.wave_zero

-- 模块 · RankUpper/Balanced
#print axioms EpsNets3D.Transversals.Rank.next_four
#print axioms EpsNets3D.Transversals.Rank.rounded
#print axioms EpsNets3D.Transversals.Rank.balanced

-- 模块 · RankUpper/Bound
#print axioms EpsNets3D.Transversals.Rank.wave_part
#print axioms EpsNets3D.Transversals.Rank.wave_bound
#print axioms EpsNets3D.Transversals.Rank.select_scale

-- 模块 · RankUpper/Power
#print axioms EpsNets3D.Transversals.Rank.scale_product

-- 模块 · RankUpper/Value
#print axioms EpsNets3D.Transversals.Rank.val_add
#print axioms EpsNets3D.Transversals.Rank.val_sub
#print axioms EpsNets3D.Transversals.Rank.val_mul
#print axioms EpsNets3D.Transversals.Rank.val_C
#print axioms EpsNets3D.Transversals.Rank.val_X
#print axioms EpsNets3D.Transversals.Rank.val_pow
#print axioms EpsNets3D.Transversals.Rank.val_sum
#print axioms EpsNets3D.Transversals.Rank.Low.pow
#print axioms EpsNets3D.Transversals.Rank.val_low

-- 模块 · RankUpper/OnSet
#print axioms EpsNets3D.Transversals.Rank.OnSet.mul
#print axioms EpsNets3D.Transversals.Rank.OnSet.X
#print axioms EpsNets3D.Transversals.Rank.OnSet.lower
#print axioms EpsNets3D.Transversals.Rank.right_sum
#print axioms EpsNets3D.Transversals.Rank.val_choose

-- 模块 · RankUpper/Interval
#print axioms EpsNets3D.Transversals.Rank.extend_right
#print axioms EpsNets3D.Transversals.Rank.extend_left
#print axioms EpsNets3D.Transversals.Rank.factor_deg
#print axioms EpsNets3D.Transversals.Rank.left_pos
#print axioms EpsNets3D.Transversals.Rank.right_pos
#print axioms EpsNets3D.Transversals.Rank.inner_root
#print axioms EpsNets3D.Transversals.Rank.square_pos
#print axioms EpsNets3D.Transversals.Rank.interval_proof

-- 模块 · RankUpper/Positivity
#print axioms EpsNets3D.Transversals.Rank.State.positive
#print axioms EpsNets3D.Transversals.Rank.State.on_slice

-- 模块 · RankUpper/Factor
#print axioms EpsNets3D.Transversals.Rank.desc_pos
#print axioms EpsNets3D.Transversals.Rank.choose_pos
#print axioms EpsNets3D.Transversals.Rank.factors
#print axioms EpsNets3D.Transversals.Rank.remainder
#print axioms EpsNets3D.Transversals.Rank.State.remainder

-- 模块 · RankUpper/Binomial
#print axioms EpsNets3D.Transversals.Rank.choose_mono
#print axioms EpsNets3D.Transversals.Rank.choose_simple
#print axioms EpsNets3D.Transversals.Rank.ratio_mono
#print axioms EpsNets3D.Transversals.Rank.choose_major
#print axioms EpsNets3D.Transversals.Rank.choose_flip
#print axioms EpsNets3D.Transversals.Rank.choose_pair

-- 模块 · RankUpper/Boost
#print axioms EpsNets3D.Transversals.Rank.Relax.boost
#print axioms EpsNets3D.Transversals.Rank.Relax.boost_slice

-- 模块 · RankUpper/Correct
#print axioms EpsNets3D.Transversals.Rank.choose_shift
#print axioms EpsNets3D.Transversals.Rank.choose_minus
#print axioms EpsNets3D.Transversals.Rank.choose_zero
#print axioms EpsNets3D.Transversals.Rank.correct_eval
#print axioms EpsNets3D.Transversals.Rank.boost_eval
#print axioms EpsNets3D.Transversals.Rank.cross_zero
#print axioms EpsNets3D.Transversals.Rank.residual_zero

-- 模块 · RankUpper/Degree
#print axioms EpsNets3D.Transversals.Rank.correct_deg
#print axioms EpsNets3D.Transversals.Rank.residual_deg
#print axioms EpsNets3D.Transversals.Rank.certificate

-- 模块 · RankUpper/Damped
#print axioms EpsNets3D.Transversals.Rank.boost_bound
#print axioms EpsNets3D.Transversals.Rank.Damped.nonneg

-- 模块 · RankUpper/Filter
#print axioms EpsNets3D.Transversals.Rank.wave_damped

-- 模块 · RankUpper/Sharp
#print axioms EpsNets3D.Transversals.Rank.upper_square
#print axioms EpsNets3D.Transversals.Rank.upper
#print axioms EpsNets3D.Transversals.Rank.rank_complete

-- 模块 · Slots/Batch
#print axioms EpsNets3D.Transversals.Rank.Slots.empty
#print axioms EpsNets3D.Transversals.Rank.Slots.card
#print axioms EpsNets3D.Transversals.Rank.Slots.meets
#print axioms EpsNets3D.Transversals.Rank.Slots.width
#print axioms EpsNets3D.Transversals.Rank.Slots.linear
#print axioms EpsNets3D.Transversals.Rank.Slots.low

-- 模块 · Slots/Price
#print axioms EpsNets3D.Transversals.Rank.Checkpoints.unit
#print axioms EpsNets3D.Transversals.Rank.Checkpoints.den
#print axioms EpsNets3D.Transversals.Rank.Checkpoints.fee_pos
#print axioms EpsNets3D.Transversals.Rank.Checkpoints.max
#print axioms EpsNets3D.Transversals.Rank.Checkpoints.expected

-- 模块 · Slots/Pull
#print axioms EpsNets3D.Transversals.Rank.Slots.row_law
#print axioms EpsNets3D.Transversals.Rank.Slots.row_mean
#print axioms EpsNets3D.Transversals.Rank.Slots.row_cost
#print axioms EpsNets3D.Transversals.Rank.Slots.row_gain
#print axioms EpsNets3D.Transversals.Rank.Slots.at_zero

-- 模块 · Slots/Sample
#print axioms EpsNets3D.Transversals.Rank.Slots.law
#print axioms EpsNets3D.Transversals.Rank.Slots.localizes
#print axioms EpsNets3D.Transversals.Rank.Slots.pseudo
#print axioms EpsNets3D.Transversals.Rank.Slots.expected
#print axioms EpsNets3D.Transversals.Rank.Slots.small

-- 模块 · Slots/Square
#print axioms EpsNets3D.Transversals.Rank.Checkpoints.square
#print axioms EpsNets3D.Transversals.Rank.Slots.square
#print axioms EpsNets3D.Transversals.Rank.Slots.seven

-- 模块 · Slots/Expansion
#print axioms EpsNets3D.Transversals.Rank.Expansion.section_map
#print axioms EpsNets3D.Transversals.Rank.Expansion.down
#print axioms EpsNets3D.Transversals.Rank.Expansion.up
#print axioms EpsNets3D.Transversals.Rank.Expansion.solves
#print axioms EpsNets3D.Transversals.Rank.Expansion.same
#print axioms EpsNets3D.Transversals.Rank.fibre_sum

-- 模块 · Slots/Portion
#print axioms EpsNets3D.Transversals.Rank.Portions.count
#print axioms EpsNets3D.Transversals.Rank.Portions.apart

-- 模块 · Slots/Allocate
#print axioms EpsNets3D.Transversals.Rank.allocate
#print axioms EpsNets3D.Transversals.Rank.portions_grid

-- 模块 · Slots/Fraction
#print axioms EpsNets3D.Transversals.Rank.fibre_load
#print axioms EpsNets3D.Transversals.Rank.capOne
#print axioms EpsNets3D.Transversals.Rank.Expansion.lo
#print axioms EpsNets3D.Transversals.Rank.Expansion.hi
#print axioms EpsNets3D.Transversals.Rank.Expansion.same_lp

-- 模块 · Slots/Rays
#print axioms EpsNets3D.Transversals.Rank.ray_cont
#print axioms EpsNets3D.Transversals.Rank.rays_back
#print axioms EpsNets3D.Transversals.Rank.rays_exist

-- 模块 · Slots/Approach
#print axioms EpsNets3D.Transversals.Rank.continuous_slots
#print axioms EpsNets3D.Transversals.Rank.approach

-- 模块 · Slots/Infimum
#print axioms EpsNets3D.Transversals.Rank.lp_sos
#print axioms EpsNets3D.Transversals.Rank.Relax.sos_le
#print axioms EpsNets3D.Transversals.Rank.gap_compare
#print axioms EpsNets3D.Transversals.Rank.positive_gap

-- 模块 · Slots/Gap
#print axioms EpsNets3D.Transversals.Rank.bounds_equal
#print axioms EpsNets3D.Transversals.Rank.gap_bounded
#print axioms EpsNets3D.Transversals.Rank.gap_ne
#print axioms EpsNets3D.Transversals.Rank.fixed_gap
#print axioms EpsNets3D.Transversals.Rank.euclidean_upper

-- 模块 · Seven/Table
#print axioms EpsNets3D.Transversals.Rank.Seven.x_bound
#print axioms EpsNets3D.Transversals.Rank.Seven.no_ties
#print axioms EpsNets3D.Transversals.Rank.Seven.diagonal
#print axioms EpsNets3D.Transversals.Rank.Seven.separate
#print axioms EpsNets3D.Transversals.Rank.Seven.feasible
#print axioms EpsNets3D.Transversals.Rank.Seven.rows
#print axioms EpsNets3D.Transversals.Rank.Seven.cols
#print axioms EpsNets3D.Transversals.Rank.Seven.cols_bound
#print axioms EpsNets3D.Transversals.Rank.Seven.optimum
#print axioms EpsNets3D.Transversals.Rank.Seven.fractional

-- 模块 · Seven/Labels
#print axioms EpsNets3D.Transversals.Rank.Seven.offsets
#print axioms EpsNets3D.Transversals.Rank.Seven.tags
#print axioms EpsNets3D.Transversals.Rank.Seven.tag_number
#print axioms EpsNets3D.Transversals.Rank.Seven.onto

-- 模块 · Seven/Plane
#print axioms EpsNets3D.Transversals.Rank.Seven.place_pair
#print axioms EpsNets3D.Transversals.Rank.Seven.place_edge
#print axioms EpsNets3D.Transversals.Rank.Seven.place_x
#print axioms EpsNets3D.Transversals.Rank.Seven.place_integral

-- 模块 · Seven/Shift
#print axioms EpsNets3D.Transversals.Rank.Seven.shift_error
#print axioms EpsNets3D.Transversals.Rank.Seven.shifted_iff

-- 模块 · Seven/Sites
#print axioms EpsNets3D.Transversals.Rank.Seven.same_edges
#print axioms EpsNets3D.Transversals.Rank.Seven.copies
#print axioms EpsNets3D.Transversals.Rank.Seven.inject
#print axioms EpsNets3D.Transversals.Rank.Seven.away
#print axioms EpsNets3D.Transversals.Rank.Seven.integer

-- 模块 · Slots/Numerical
#print axioms EpsNets3D.Transversals.Rank.cast_total
#print axioms EpsNets3D.Transversals.Rank.cast_fraction
#print axioms EpsNets3D.Transversals.Rank.three_expected
#print axioms EpsNets3D.Transversals.Rank.six_expected

-- 模块 · Slots/Two
#print axioms EpsNets3D.Transversals.Rank.exact_three
#print axioms EpsNets3D.Transversals.Rank.exact_six

-- 模块 · Seven/Degree
#print axioms EpsNets3D.Transversals.Rank.Seven.obstruction
#print axioms EpsNets3D.Transversals.Rank.Seven.integer_degree
#print axioms EpsNets3D.Transversals.Rank.Seven.in_all_dimensions
#print axioms EpsNets3D.Transversals.Rank.Seven.small_witness
#print axioms EpsNets3D.Transversals.Rank.Seven.large_witness

-- 模块 · Switch/Base
#print axioms EpsNets3D.Transversals.Switch.zero_clear
#print axioms EpsNets3D.Transversals.Switch.zero_gain
#print axioms EpsNets3D.Transversals.Switch.Clear.union
#print axioms EpsNets3D.Transversals.Switch.gain_union
#print axioms EpsNets3D.Transversals.Switch.clear_image
#print axioms EpsNets3D.Transversals.Switch.gain_image
#print axioms EpsNets3D.Transversals.Switch.Chip.paint_move
#print axioms EpsNets3D.Transversals.Switch.Chip.nonneg
#print axioms EpsNets3D.Transversals.Switch.Chip.earned_pos

-- 模块 · Switch/Chain
#print axioms EpsNets3D.Transversals.Switch.back_inj
#print axioms EpsNets3D.Transversals.Switch.horizontal_not
#print axioms EpsNets3D.Transversals.Switch.vertical_not
#print axioms EpsNets3D.Transversals.Switch.perpendicular

-- 模块 · Switch/Funds
#print axioms EpsNets3D.Transversals.Switch.earned_eq
#print axioms EpsNets3D.Transversals.Switch.chain_paint
#print axioms EpsNets3D.Transversals.Switch.chain_flow
#print axioms EpsNets3D.Transversals.Switch.earned_chain
#print axioms EpsNets3D.Transversals.Switch.chain_cap
#print axioms EpsNets3D.Transversals.Switch.total_chain

-- 模块 · FiniteLaw/Joint
#print axioms EpsNets3D.Transversals.Prob.Law.pure_avg
#print axioms EpsNets3D.Transversals.Prob.Law.both_avg
#print axioms EpsNets3D.Transversals.Prob.Law.avg_swap
#print axioms EpsNets3D.Transversals.Prob.Law.avg_fst
#print axioms EpsNets3D.Transversals.Prob.Law.avg_snd
#print axioms EpsNets3D.Transversals.Prob.Law.pr_def
#print axioms EpsNets3D.Transversals.Prob.Law.pr_pos
#print axioms EpsNets3D.Transversals.Prob.Law.pr_le
#print axioms EpsNets3D.Transversals.Prob.Law.pr_mono
#print axioms EpsNets3D.Transversals.Prob.Law.avg_exists

-- 模块 · FiniteLaw/Laplace
#print axioms EpsNets3D.Transversals.Prob.Law.atom_floor
#print axioms EpsNets3D.Transversals.Prob.Law.laplace

-- 模块 · FiniteLaw/Exponential
#print axioms EpsNets3D.Transversals.Prob.Law.frac_adequate
#print axioms EpsNets3D.Transversals.Prob.Law.exponential

-- 模块 · FiniteLaw/Regroup
#print axioms EpsNets3D.Transversals.Prob.regroup
#print axioms EpsNets3D.Transversals.Prob.paired
#print axioms EpsNets3D.Transversals.Prob.at_one
#print axioms EpsNets3D.Transversals.Prob.reindex

-- 模块 · Switch/Stage
#print axioms EpsNets3D.Transversals.Switch.Stage.nonneg
#print axioms EpsNets3D.Transversals.Switch.Stage.exponential

-- 模块 · Switch/Finish
#print axioms EpsNets3D.Transversals.Switch.Chip.score_le
#print axioms EpsNets3D.Transversals.Switch.Chip.best_attained
#print axioms EpsNets3D.Transversals.Switch.Chip.terminate
#print axioms EpsNets3D.Transversals.Switch.Chip.finish

-- 模块 · Switch/Join
#print axioms EpsNets3D.Transversals.Switch.Stage.join_payout
#print axioms EpsNets3D.Transversals.Switch.Stage.add_reward
#print axioms EpsNets3D.Transversals.Switch.Stage.join_score

-- 模块 · FiniteLaw/Factor
#print axioms EpsNets3D.Transversals.Prob.on_rows
#print axioms EpsNets3D.Transversals.Prob.on_cols
#print axioms EpsNets3D.Transversals.Prob.exp_prod
#print axioms EpsNets3D.Transversals.Prob.exp_pair

-- 模块 · Switch/Compound
#print axioms EpsNets3D.Transversals.Switch.Stage.ExpBound.join
#print axioms EpsNets3D.Transversals.Switch.Stage.Charge.join

-- 模块 · FiniteLaw/Union
#print axioms EpsNets3D.Transversals.Prob.Law.simultaneous
#print axioms EpsNets3D.Transversals.Prob.Law.tests

-- 模块 · Switch/Guarantee
#print axioms EpsNets3D.Transversals.Switch.Stage.forall_marks

-- 模块 · FiniteLaw/Independence
#print axioms EpsNets3D.Transversals.Prob.single_product
#print axioms EpsNets3D.Transversals.Prob.independent_event

-- 模块 · FiniteLaw/Tilt
#print axioms EpsNets3D.Transversals.Prob.at_two
#print axioms EpsNets3D.Transversals.Prob.at_three
#print axioms EpsNets3D.Transversals.Prob.weight_avg
#print axioms EpsNets3D.Transversals.Prob.weight_all
#print axioms EpsNets3D.Transversals.Prob.weight_part

-- 模块 · FiniteLaw/Count
#print axioms EpsNets3D.Transversals.Prob.tally_eq
#print axioms EpsNets3D.Transversals.Prob.frequency
#print axioms EpsNets3D.Transversals.Prob.concentration

-- 模块 · SwitchLine/Draw
#print axioms EpsNets3D.Transversals.Switch.Draw.nonbad
#print axioms EpsNets3D.Transversals.Switch.Draw.tail_pos
#print axioms EpsNets3D.Transversals.Switch.Draw.raw_pos
#print axioms EpsNets3D.Transversals.Switch.Draw.raw_le
#print axioms EpsNets3D.Transversals.Switch.Draw.tail_zero
#print axioms EpsNets3D.Transversals.Switch.Draw.success_pr
#print axioms EpsNets3D.Transversals.Switch.Draw.project
#print axioms EpsNets3D.Transversals.Switch.Draw.uniform.live_eq

-- 模块 · SwitchLine/Tilt
#print axioms EpsNets3D.Transversals.Switch.pr_avg
#print axioms EpsNets3D.Transversals.Switch.compensate_pos
#print axioms EpsNets3D.Transversals.Switch.compensate_avg
#print axioms EpsNets3D.Transversals.Switch.tilted_green
#print axioms EpsNets3D.Transversals.Switch.compensation

-- 模块 · SwitchLine/Paid
#print axioms EpsNets3D.Transversals.Switch.pay_piece
#print axioms EpsNets3D.Transversals.Switch.Draw.paid

-- 模块 · DigitSwitch/Last
#print axioms EpsNets3D.Transversals.Switch.last_inj
#print axioms EpsNets3D.Transversals.Switch.pulled_mem
#print axioms EpsNets3D.Transversals.Switch.empty_follow
#print axioms EpsNets3D.Transversals.Switch.identity_pull
#print axioms EpsNets3D.Transversals.Switch.scramble_star

-- 模块 · DigitSwitch/Identity
#print axioms EpsNets3D.Transversals.Switch.opt_self
#print axioms EpsNets3D.Transversals.Switch.stay_score
#print axioms EpsNets3D.Transversals.Switch.interval_score

-- 模块 · SwitchLine/After
#print axioms EpsNets3D.Transversals.Switch.Draw.after_green
#print axioms EpsNets3D.Transversals.Switch.Draw.after_blank
#print axioms EpsNets3D.Transversals.Switch.Draw.uniform.after
#print axioms EpsNets3D.Transversals.Switch.payoff_dep
#print axioms EpsNets3D.Transversals.Switch.wins_pr
#print axioms EpsNets3D.Transversals.Switch.wins_bound

-- 模块 · DigitSwitch/Rotation
#print axioms EpsNets3D.Transversals.Switch.turn_diff
#print axioms EpsNets3D.Transversals.Switch.turn_inj
#print axioms EpsNets3D.Transversals.Switch.count_forward
#print axioms EpsNets3D.Transversals.Switch.wrap_empty
#print axioms EpsNets3D.Transversals.Switch.count_ahead

-- 模块 · SwitchLine/Window
#print axioms EpsNets3D.Transversals.Switch.Window.short
#print axioms EpsNets3D.Transversals.Switch.Window.nonzero
#print axioms EpsNets3D.Transversals.Switch.Window.unique
#print axioms EpsNets3D.Transversals.Switch.Window.total_score
#print axioms EpsNets3D.Transversals.Switch.Window.piece

-- 模块 · FiniteLaw/Events
#print axioms EpsNets3D.Transversals.Prob.Law.pr_add
#print axioms EpsNets3D.Transversals.Prob.Law.pr_complement
#print axioms EpsNets3D.Transversals.Prob.all_part
#print axioms EpsNets3D.Transversals.Prob.two_events

-- 模块 · SwitchLine/Recovery
#print axioms EpsNets3D.Transversals.Switch.arrive_pr
#print axioms EpsNets3D.Transversals.Switch.short_pr
#print axioms EpsNets3D.Transversals.Switch.from_other
#print axioms EpsNets3D.Transversals.Switch.arrival_advance
#print axioms EpsNets3D.Transversals.Switch.trim_start
#print axioms EpsNets3D.Transversals.Switch.recovery
#print axioms EpsNets3D.Transversals.Switch.recover_trim

-- 模块 · SwitchLine/Volume
#print axioms EpsNets3D.Transversals.Switch.slide
#print axioms EpsNets3D.Transversals.Switch.volume_start
#print axioms EpsNets3D.Transversals.Switch.recover_sum

-- 模块 · FiniteLaw/Truncate
#print axioms EpsNets3D.Transversals.Prob.Law.as_sum
#print axioms EpsNets3D.Transversals.Prob.Law.truncate

-- 模块 · SwitchLine/Tail
#print axioms EpsNets3D.Transversals.Switch.Window.joint_le
#print axioms EpsNets3D.Transversals.Switch.Window.advance_tail

-- 模块 · SwitchLine/Advance
#print axioms EpsNets3D.Transversals.Switch.Window.shifted
#print axioms EpsNets3D.Transversals.Switch.Window.advance

-- 模块 · SwitchLine/Matrix
#print axioms EpsNets3D.Transversals.Switch.Draw.uniform.along
#print axioms EpsNets3D.Transversals.Switch.Draw.uniform.cross
#print axioms EpsNets3D.Transversals.Switch.Draw.regroup_pr
#print axioms EpsNets3D.Transversals.Switch.Draw.tail_chain
#print axioms EpsNets3D.Transversals.Switch.Draw.raw_chain
#print axioms EpsNets3D.Transversals.Switch.Draw.chain_volume
#print axioms EpsNets3D.Transversals.Switch.Draw.chain_measured
#print axioms EpsNets3D.Transversals.Switch.Draw.cross_volume
#print axioms EpsNets3D.Transversals.Switch.Draw.cross_measured
#print axioms EpsNets3D.Transversals.Switch.Draw.along_volume
#print axioms EpsNets3D.Transversals.Switch.Draw.along_measured

-- 模块 · SwitchLine/Progress
#print axioms EpsNets3D.Transversals.Switch.Window.full
#print axioms EpsNets3D.Transversals.Switch.Window.rate_pos
#print axioms EpsNets3D.Transversals.Switch.Window.total_rate
#print axioms EpsNets3D.Transversals.Switch.step_measure
#print axioms EpsNets3D.Transversals.Switch.step_volume
#print axioms EpsNets3D.Transversals.Switch.step_raw

-- 模块 · SwitchLine/Iterate
#print axioms EpsNets3D.Transversals.Switch.Window.both
#print axioms EpsNets3D.Transversals.Switch.progress.succ
#print axioms EpsNets3D.Transversals.Switch.progress_zero

-- 模块 · SwitchLine/Actual
#print axioms EpsNets3D.Transversals.Switch.tail_count
#print axioms EpsNets3D.Transversals.Switch.Draw.layer_cake
#print axioms EpsNets3D.Transversals.Switch.Draw.portion_le
#print axioms EpsNets3D.Transversals.Switch.Draw.large
#print axioms EpsNets3D.Transversals.Switch.Draw.difference

-- 模块 · SwitchLine/Profit
#print axioms EpsNets3D.Transversals.Switch.progress.actual
#print axioms EpsNets3D.Transversals.Switch.progress.homogeneous

-- 模块 · SwitchLine/Layers
#print axioms EpsNets3D.Transversals.Switch.identity_layers
