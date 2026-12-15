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

-- 模块 · SwitchLine/Select
#print axioms EpsNets3D.Transversals.Switch.Window.rounded
#print axioms EpsNets3D.Transversals.Switch.Window.select

-- 模块 · SwitchLine/Dense
#print axioms EpsNets3D.Transversals.Switch.ready_of
#print axioms EpsNets3D.Transversals.Switch.Dense.mean
#print axioms EpsNets3D.Transversals.Switch.Dense.Reg.base
#print axioms EpsNets3D.Transversals.Switch.Dense.Reg.cost
#print axioms EpsNets3D.Transversals.Switch.Dense.Reg.ready

-- 模块 · SwitchLine/Sparse
#print axioms EpsNets3D.Transversals.Switch.Sparse.mean
#print axioms EpsNets3D.Transversals.Switch.Sparse.slope_pos
#print axioms EpsNets3D.Transversals.Switch.Sparse.cap_pos
#print axioms EpsNets3D.Transversals.Switch.Sparse.speed_eq
#print axioms EpsNets3D.Transversals.Switch.Sparse.log_cost
#print axioms EpsNets3D.Transversals.Switch.Sparse.Reg.rate
#print axioms EpsNets3D.Transversals.Switch.Sparse.Reg.ready

-- 模块 · SwitchLine/Scales
#print axioms EpsNets3D.Transversals.Switch.large_log
#print axioms EpsNets3D.Transversals.Switch.large_pow_log
#print axioms EpsNets3D.Transversals.Switch.overhead
#print axioms EpsNets3D.Transversals.Switch.Dense.overhead_radix
#print axioms EpsNets3D.Transversals.Switch.Dense.reg_eventually
#print axioms EpsNets3D.Transversals.Switch.Dense.ready_eventually
#print axioms EpsNets3D.Transversals.Switch.Sparse.rho_zero
#print axioms EpsNets3D.Transversals.Switch.Sparse.reg_eventually
#print axioms EpsNets3D.Transversals.Switch.Sparse.ready_eventually
#print axioms EpsNets3D.Transversals.Switch.Sparse.ready_family

-- 模块 · FiniteLaw/Domination
#print axioms EpsNets3D.Transversals.Prob.Law.image_avg
#print axioms EpsNets3D.Transversals.Prob.Law.mass_le_one
#print axioms EpsNets3D.Transversals.Prob.Law.Contains.nonnegative
#print axioms EpsNets3D.Transversals.Prob.Law.Contains.bounded
#print axioms EpsNets3D.Transversals.Prob.Law.Contains.upper
#print axioms EpsNets3D.Transversals.Prob.Law.Contains.product
#print axioms EpsNets3D.Transversals.Prob.Law.lift_image

-- 模块 · Mix/Palette
#print axioms EpsNets3D.Transversals.Switch.sum_marks
#print axioms EpsNets3D.Transversals.Switch.total_marks
#print axioms EpsNets3D.Transversals.Switch.active_eq
#print axioms EpsNets3D.Transversals.Switch.Draw.promise_eq
#print axioms EpsNets3D.Transversals.Switch.Draw.population_eq
#print axioms EpsNets3D.Transversals.Switch.Draw.promise_le
#print axioms EpsNets3D.Transversals.Switch.Draw.income_nonneg
#print axioms EpsNets3D.Transversals.Switch.Draw.fixed_color
#print axioms EpsNets3D.Transversals.Switch.Draw.promise_uniform
#print axioms EpsNets3D.Transversals.Switch.Draw.population_uniform

-- 模块 · Mix/Common
#print axioms EpsNets3D.Transversals.Switch.Draw.common
#print axioms EpsNets3D.Transversals.Switch.Draw.subdraw
#print axioms EpsNets3D.Transversals.Switch.Draw.parameterize
#print axioms EpsNets3D.Transversals.Switch.Draw.transfer

-- 模块 · Mix/Near
#print axioms EpsNets3D.Transversals.Switch.tolerance_exists
#print axioms EpsNets3D.Transversals.Switch.Draw.typical_sub
#print axioms EpsNets3D.Transversals.Switch.Draw.near_income

-- 模块 · Mix/Toll
#print axioms EpsNets3D.Transversals.Switch.penalty_pos
#print axioms EpsNets3D.Transversals.Switch.active_moments
#print axioms EpsNets3D.Transversals.Switch.penalty_charge
#print axioms EpsNets3D.Transversals.Switch.Draw.expense_pos
#print axioms EpsNets3D.Transversals.Switch.Draw.atypical

-- 模块 · Mix/Energy
#print axioms EpsNets3D.Transversals.Switch.Draw.energy_nonneg
#print axioms EpsNets3D.Transversals.Switch.Draw.energy_le
#print axioms EpsNets3D.Transversals.Switch.Stage.feed_mass
#print axioms EpsNets3D.Transversals.Switch.Stage.drop_eq
#print axioms EpsNets3D.Transversals.Switch.Stage.drop_nonneg
#print axioms EpsNets3D.Transversals.Switch.Stage.drop_one
#print axioms EpsNets3D.Transversals.Switch.Stage.near_or_drop

-- 模块 · Mix/Block
#print axioms EpsNets3D.Transversals.Switch.Stage.revenue_pos
#print axioms EpsNets3D.Transversals.Switch.Draw.debit_eq
#print axioms EpsNets3D.Transversals.Switch.Kit.reaches
#print axioms EpsNets3D.Transversals.Switch.Kit.charges
#print axioms EpsNets3D.Transversals.Switch.Kit.pays

-- 模块 · Mix/Guard
#print axioms EpsNets3D.Transversals.Switch.block_loss
#print axioms EpsNets3D.Transversals.Switch.Kit.guard

-- 模块 · Mix/Cross
#print axioms EpsNets3D.Transversals.Switch.Stage.beside_mass
#print axioms EpsNets3D.Transversals.Switch.Stage.join_mass
#print axioms EpsNets3D.Transversals.Switch.Stage.join_drop
#print axioms EpsNets3D.Transversals.Switch.Stage.sum_promise
#print axioms EpsNets3D.Transversals.Switch.Stage.beside_promise

-- 模块 · Mix/Telescope
#print axioms EpsNets3D.Transversals.Switch.Stage.beside_avg
#print axioms EpsNets3D.Transversals.Switch.Stage.front_revenue
#print axioms EpsNets3D.Transversals.Switch.Stage.back_revenue
#print axioms EpsNets3D.Transversals.Switch.Stage.join_revenue
#print axioms EpsNets3D.Transversals.Switch.Stage.Guard.join
#print axioms EpsNets3D.Transversals.Switch.Stage.Guard.expected

-- 模块 · Mix/Wired
#print axioms EpsNets3D.Transversals.Switch.Kit.Generated.grow
#print axioms EpsNets3D.Transversals.Switch.Kit.exists_kit
#print axioms EpsNets3D.Transversals.Switch.Stage.Generated.join
#print axioms EpsNets3D.Transversals.Switch.Stage.generated_block

-- 模块 · Mix/Power
#print axioms EpsNets3D.Transversals.Switch.Stage.passes_join
#print axioms EpsNets3D.Transversals.Switch.Stage.available.add
#print axioms EpsNets3D.Transversals.Switch.Stage.available.multiple
#print axioms EpsNets3D.Transversals.Switch.Stage.available.boost

-- 模块 · Mix/Moments
#print axioms EpsNets3D.Transversals.Switch.Stage.block_length
#print axioms EpsNets3D.Transversals.Switch.Stage.moments
#print axioms EpsNets3D.Transversals.Switch.Stage.padding

-- 模块 · Mix/AllInputs
#print axioms EpsNets3D.Transversals.Switch.tests_eventually
#print axioms EpsNets3D.Transversals.Switch.reward_max
#print axioms EpsNets3D.Transversals.Switch.round_loss
#print axioms EpsNets3D.Transversals.Switch.all_inputs

-- 模块 · Mix/Retention
#print axioms EpsNets3D.Transversals.Switch.choose_retention
#print axioms EpsNets3D.Transversals.Switch.full_retention
#print axioms EpsNets3D.Transversals.Switch.hold_set
#print axioms EpsNets3D.Transversals.Switch.green_set
#print axioms EpsNets3D.Transversals.Switch.table_eq
#print axioms EpsNets3D.Transversals.Switch.wage_set

-- 模块 · Mix/Dense
#print axioms EpsNets3D.Transversals.Switch.Dense.wage_le
#print axioms EpsNets3D.Transversals.Switch.Dense.sum_wage
#print axioms EpsNets3D.Transversals.Switch.Dense.switch_estimate

-- 模块 · Mix/Sparse
#print axioms EpsNets3D.Transversals.Switch.Sparse.sum_wage
#print axioms EpsNets3D.Transversals.Switch.Sparse.size_from_square
#print axioms EpsNets3D.Transversals.Switch.Sparse.choose_set
#print axioms EpsNets3D.Transversals.Switch.Sparse.switch_estimate

#check EpsNets3D.Transversals.Switch.Dense.switch_estimate
#check EpsNets3D.Transversals.Switch.Sparse.switch_estimate

-- 模块 · Wire/Code
#print axioms EpsNets3D.Transversals.Switch.Wire.mism_of_ne
#print axioms EpsNets3D.Transversals.Switch.Wire.mism_self
#print axioms EpsNets3D.Transversals.Switch.Wire.single_fits
#print axioms EpsNets3D.Transversals.Switch.Wire.val3_gap
#print axioms EpsNets3D.Transversals.Switch.Wire.val3_mono
#print axioms EpsNets3D.Transversals.Switch.Wire.digit_fits
#print axioms EpsNets3D.Transversals.Switch.Wire.sweep_fits
#print axioms EpsNets3D.Transversals.Switch.Wire.scramble_fits

-- 模块 · Wire/Pair
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.gap_pos
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.hsmall
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.small
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.rises
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.heights_inj
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.pair_low
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.pair_high
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.pair_mism
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.pairs_inj

-- 模块 · Wire/Chain
#print axioms EpsNets3D.Transversals.Switch.Wire.chain_iff
#print axioms EpsNets3D.Transversals.Switch.Wire.Fits.join
#print axioms EpsNets3D.Transversals.Switch.Wired.codes
#print axioms EpsNets3D.Transversals.Switch.Chip.legal.code

-- 模块 · Wire/Lead
#print axioms EpsNets3D.Transversals.Switch.Wire.tiny_pos
#print axioms EpsNets3D.Transversals.Switch.Wire.pos_near
#print axioms EpsNets3D.Transversals.Switch.Wire.near_lt
#print axioms EpsNets3D.Transversals.Switch.Wire.Lead.divBy
#print axioms EpsNets3D.Transversals.Switch.Wire.Lead.constant
#print axioms EpsNets3D.Transversals.Switch.Wire.Lead.mul
#print axioms EpsNets3D.Transversals.Switch.Wire.DivBy.mul
#print axioms EpsNets3D.Transversals.Switch.Wire.DivBy.sq
#print axioms EpsNets3D.Transversals.Switch.Wire.Lead.sq
#print axioms EpsNets3D.Transversals.Switch.Wire.Lead.pos
#print axioms EpsNets3D.Transversals.Switch.Wire.DivBy.smaller
#print axioms EpsNets3D.Transversals.Switch.Wire.DivBy.shift
#print axioms EpsNets3D.Transversals.Switch.Wire.DivBy.add

-- 模块 · Wire/Signal
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.bit_ne
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.signal_cont
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.signal_zero
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.tail_cont
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.at_least
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.signal_div
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.first_ne
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.signal_square

-- 模块 · Wire/Test
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.base_cont
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.site_cont
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.base_zero
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.base_order
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.site_order
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.separate
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.site_inj
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.low
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.accept
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.reject

-- 模块 · Wire/Exact
#print axioms EpsNets3D.Transversals.Switch.Wire.Fits.active
#print axioms EpsNets3D.Transversals.Switch.Wire.Code.inactive

-- 模块 · Wire/Realize
#print axioms EpsNets3D.Transversals.Switch.Wire.Implements.map
#print axioms EpsNets3D.Transversals.Switch.Wire.Implements.extend
#print axioms EpsNets3D.Transversals.Switch.Wire.numbers
#print axioms EpsNets3D.Transversals.Switch.Wire.offset_pos
#print axioms EpsNets3D.Transversals.Switch.Wire.offsets
#print axioms EpsNets3D.Transversals.Switch.Wire.ordinate_cont
#print axioms EpsNets3D.Transversals.Switch.Wire.ordinate_zero
#print axioms EpsNets3D.Transversals.Switch.Wire.ordinate_pos

-- 模块 · Wire/Oval
#print axioms EpsNets3D.Transversals.Switch.Wire.quadrant_lift
#print axioms EpsNets3D.Transversals.Switch.Wire.oval_test
#print axioms EpsNets3D.Transversals.Switch.Wire.Fits.oval
#print axioms EpsNets3D.Transversals.Switch.Wire.quadrant_tables
#print axioms EpsNets3D.Transversals.Switch.Wire.touch_tables
#print axioms EpsNets3D.Transversals.Switch.Wire.ellipse_tables

#check EpsNets3D.Transversals.Switch.Chip.legal.code
#check EpsNets3D.Transversals.Switch.Wire.quadrant_tables

-- 模块 · Sphere/Rotate
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.itself
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.swap
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.scale
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.scale_right
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.minus
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.inner_cont
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.inner_at
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.norm_at
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.minus_right
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.reflect_dot
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.lift_dot
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.lift_norm
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.reflect_zero
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.trim_dot
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.trim_cont

-- 模块 · Sphere/Basis
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.root_pos
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.basis_dot
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.denom_pos
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.point_norm
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.coeff_dot
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.normal_dot
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.normal_nonneg
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.normal_at
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.normal_zero
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.normal_last
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.normal_large

-- 模块 · Sphere/Poly
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.double_card
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.poly_dot
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.mass_nonneg
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.poly_even
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.poly_last
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.poly_positive
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.poly_cont

-- 模块 · Sphere/Curve
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.radius_pos
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.curve_norm
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.factor_pos
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.selector_dot
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.factor_cont
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.selector_cont
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.denom_cont

-- 模块 · Sphere/Center
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.den_pos
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.norm_adjoin
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.dot_adjoin
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.center_norm
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.at_origin
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.unit_test
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.den_cont
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.origin_near

-- 模块 · Sphere/Part
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.part_pos
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.part_cont
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.part_split
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.target_cont
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.target_pos
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.group_origin

-- 模块 · Sphere/Hit
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.ball_iff

-- 模块 · Sphere/Tables
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.base_tables
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.param_inj
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.pad_dist
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.pad_equiv
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.open_tables
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.unit_tables
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.ball_tables
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.plane_equiv
#print axioms EpsNets3D.Transversals.Switch.Wire.Sphere.plane_tables

#check EpsNets3D.Transversals.Switch.Wire.Sphere.base_tables
#check EpsNets3D.Transversals.Switch.Wire.Sphere.open_tables
#check EpsNets3D.Transversals.Switch.Wire.Sphere.unit_tables
#check EpsNets3D.Transversals.Switch.Wire.Sphere.ball_tables
#check EpsNets3D.Transversals.Switch.Wire.Sphere.plane_tables

-- 模块 · Sample/Frame
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.frame
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.Frame.charge

-- 模块 · Sample/Charge
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.Frame.subset
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.Frame.cost
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.Frame.usable
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.Frame.avoid

-- 模块 · Sample/Bound
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.Frame.bound
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.Frame.threshold
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.Covered.amount
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.total

-- 模块 · Sample/Dense
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.Covered.batch
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.DenseTable.spend
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.DenseTable.total_cost
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.dense_sample

-- 模块 · Sample/SparseSum
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.good_total
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.good_bound
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.Covered.few
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.Covered.row_bound
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.Covered.sparse_bound

-- 模块 · Sample/Sparse
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.SparseTable.total
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.SparseTable.lower
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.sparse_sample

-- 模块 · Sample/Depth
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.depth
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.radix_gt
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.small_loss
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.batches

-- 模块 · Sample/Stock
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.retain_lead
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.stock_from
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.stock_ready

-- 模块 · Sample/Max
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.Stock.strong
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.repeat_count
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.Stock.fixed
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.dense_limits

-- 模块 · Sample/Groups
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.select_error
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.groups
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.residue
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.reduce_cost

-- 模块 · Sample/Scales
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.sparse_large
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.sparse_limits

-- 模块 · Sample/Mesh
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.slope_lt
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.mesh

-- 模块 · Sample/Critical
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.ratio_pos
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.rate_le
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.simultaneous

-- 模块 · Sample/Tiny
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.extend_in
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.extend_out
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.isolate
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.tiny_sample

-- 模块 · Sample/Lower
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.H_of_sample
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.H_tiny
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.model_upper
#print axioms EpsNets3D.Transversals.Switch.Wire.Sample.uniform_lower

-- 模块 · Profile/Family
#print axioms EpsNets3D.Transversals.Profile.groups_pos
#print axioms EpsNets3D.Transversals.Profile.groups_real
#print axioms EpsNets3D.Transversals.Profile.Family.infinite
#print axioms EpsNets3D.Transversals.Profile.halfspace_family
#print axioms EpsNets3D.Transversals.Profile.ball_family
#print axioms EpsNets3D.Transversals.Profile.unit_family
#print axioms EpsNets3D.Transversals.Profile.open_family
#print axioms EpsNets3D.Transversals.Profile.ellipse_family
#print axioms EpsNets3D.Transversals.Profile.touch_family
#print axioms EpsNets3D.Transversals.Profile.quadrant_family

-- 模块 · Profile/Threshold
#print axioms EpsNets3D.Transversals.Profile.threshold_profile
#print axioms EpsNets3D.Transversals.Profile.sample_le_H
#print axioms EpsNets3D.Transversals.Profile.compact_range
#print axioms EpsNets3D.Transversals.Profile.common_sample

#check EpsNets3D.Transversals.Profile.threshold_profile
#check EpsNets3D.Transversals.Profile.common_sample

-- 模块 · Lines/Tilt
#print axioms EpsNets3D.Transversals.Lines.score_small
#print axioms EpsNets3D.Transversals.Lines.exp_penalty
#print axioms EpsNets3D.Transversals.Lines.mix_le

-- 模块 · Lines/Avoid
#print axioms EpsNets3D.Transversals.Lines.avoid_weights

-- 模块 · Lines/Degree
#print axioms EpsNets3D.Transversals.Lines.vacant_product
#print axioms EpsNets3D.Transversals.Lines.vacant_avg
#print axioms EpsNets3D.Transversals.Lines.vacant_union
#print axioms EpsNets3D.Transversals.Lines.vacant_pair
#print axioms EpsNets3D.Transversals.Lines.Regular.first
#print axioms EpsNets3D.Transversals.Lines.Regular.second

-- 模块 · Lines/Mean
#print axioms EpsNets3D.Transversals.Lines.sum_incident
#print axioms EpsNets3D.Transversals.Lines.Regular.mean
#print axioms EpsNets3D.Transversals.Lines.weights_nonneg
#print axioms EpsNets3D.Transversals.Lines.weights_on

-- 模块 · Lines/Forcing
#print axioms EpsNets3D.Transversals.Lines.weighted_sum
#print axioms EpsNets3D.Transversals.Lines.strongest
#print axioms EpsNets3D.Transversals.Lines.Regular.avoid

-- 模块 · Lines/Lattice
#print axioms EpsNets3D.Transversals.Lines.Lattice.width_eq
#print axioms EpsNets3D.Transversals.Lines.Lattice.fits
#print axioms EpsNets3D.Transversals.Lines.Lattice.height_lt
#print axioms EpsNets3D.Transversals.Lines.Lattice.line_mem
#print axioms EpsNets3D.Transversals.Lines.Lattice.size_line
#print axioms EpsNets3D.Transversals.Lines.Lattice.one_cross
#print axioms EpsNets3D.Transversals.Lines.Lattice.slope_cap
#print axioms EpsNets3D.Transversals.Lines.Lattice.regular

-- 模块 · Lines/Labels
#print axioms EpsNets3D.Transversals.Lines.Lattice.site_count
#print axioms EpsNets3D.Transversals.Lines.Lattice.hard
#print axioms EpsNets3D.Transversals.Lines.Lattice.row_lt
#print axioms EpsNets3D.Transversals.Lines.Lattice.row_on
#print axioms EpsNets3D.Transversals.Lines.Lattice.xy_inj
#print axioms EpsNets3D.Transversals.Lines.Lattice.band_pos
#print axioms EpsNets3D.Transversals.Lines.Lattice.span
#print axioms EpsNets3D.Transversals.Lines.Lattice.exact_strip

-- 模块 · Lines/Strip
#print axioms EpsNets3D.Transversals.Lines.Lattice.gap_pos
#print axioms EpsNets3D.Transversals.Lines.Lattice.gap_le
#print axioms EpsNets3D.Transversals.Lines.Lattice.X_le
#print axioms EpsNets3D.Transversals.Lines.Lattice.Y_lt
#print axioms EpsNets3D.Transversals.Lines.Lattice.cap_bound
#print axioms EpsNets3D.Transversals.Lines.Lattice.query_bounds
#print axioms EpsNets3D.Transversals.Lines.Lattice.single_exact
#print axioms EpsNets3D.Transversals.Lines.Lattice.single_bound
#print axioms EpsNets3D.Transversals.Lines.Lattice.integral_strip

-- 模块 · LocalBall/Param
#print axioms EpsNets3D.Transversals.LocalBall.int_split
#print axioms EpsNets3D.Transversals.LocalBall.Budget.scale
#print axioms EpsNets3D.Transversals.LocalBall.Budget.one
#print axioms EpsNets3D.Transversals.LocalBall.Budget.two
#print axioms EpsNets3D.Transversals.LocalBall.within
#print axioms EpsNets3D.Transversals.LocalBall.Budget.expansion
#print axioms EpsNets3D.Transversals.LocalBall.Budget.correct

-- 模块 · LocalBall/Scale
#print axioms EpsNets3D.Transversals.LocalBall.Tiny.le
#print axioms EpsNets3D.Transversals.LocalBall.Tiny.down
#print axioms EpsNets3D.Transversals.LocalBall.Tiny.step
#print axioms EpsNets3D.Transversals.LocalBall.Tiny.unit
#print axioms EpsNets3D.Transversals.LocalBall.Tiny.low
#print axioms EpsNets3D.Transversals.LocalBall.scaled
#print axioms EpsNets3D.Transversals.LocalBall.scaled_one
#print axioms EpsNets3D.Transversals.LocalBall.sq_one
#print axioms EpsNets3D.Transversals.LocalBall.smallK
#print axioms EpsNets3D.Transversals.LocalBall.smallD
#print axioms EpsNets3D.Transversals.LocalBall.smallDelta
#print axioms EpsNets3D.Transversals.LocalBall.sqC
#print axioms EpsNets3D.Transversals.LocalBall.smallC
#print axioms EpsNets3D.Transversals.LocalBall.expansionC

-- 模块 · LocalBall/Space
#print axioms EpsNets3D.Transversals.LocalBall.dist_vec
#print axioms EpsNets3D.Transversals.LocalBall.dist_four
#print axioms EpsNets3D.Transversals.LocalBall.vec_zero
#print axioms EpsNets3D.Transversals.LocalBall.norm_pole
#print axioms EpsNets3D.Transversals.LocalBall.rotate

-- 模块 · LocalBall/Geometry
#print axioms EpsNets3D.Transversals.LocalBall.decomposition
#print axioms EpsNets3D.Transversals.LocalBall.err_bound
#print axioms EpsNets3D.Transversals.LocalBall.strict
#print axioms EpsNets3D.Transversals.LocalBall.close_site
#print axioms EpsNets3D.Transversals.LocalBall.close_center

-- 模块 · LocalBall/Transfer
#print axioms EpsNets3D.Transversals.LocalBall.dy_pos
#print axioms EpsNets3D.Transversals.LocalBall.dy_anti
#print axioms EpsNets3D.Transversals.LocalBall.dy_pow
#print axioms EpsNets3D.Transversals.LocalBall.tiny
#print axioms EpsNets3D.Transversals.LocalBall.budget
#print axioms EpsNets3D.Transversals.LocalBall.lift

-- 模块 · LocalBall/Grid
#print axioms EpsNets3D.Transversals.LocalBall.Grid.extend
#print axioms EpsNets3D.Transversals.LocalBall.Grid.small
#print axioms EpsNets3D.Transversals.LocalBall.snap_grid
#print axioms EpsNets3D.Transversals.LocalBall.snap_err

-- 模块 · LocalBall/Frame
#print axioms EpsNets3D.Transversals.LocalBall.extend_ray
#print axioms EpsNets3D.Transversals.LocalBall.Frame.place

-- 模块 · LocalBall/Branch
#print axioms EpsNets3D.Transversals.LocalBall.sep_pos
#print axioms EpsNets3D.Transversals.LocalBall.Frame.round
#print axioms EpsNets3D.Transversals.LocalBall.branch_exists

#check EpsNets3D.Transversals.Lines.Lattice.hard
#check EpsNets3D.Transversals.LocalBall.branch_exists

-- 模块 · Addresses/Bits
#print axioms EpsNets3D.Transversals.Addresses.Agree.mono
#print axioms EpsNets3D.Transversals.Addresses.agree_add
#print axioms EpsNets3D.Transversals.Addresses.agree_succ
#print axioms EpsNets3D.Transversals.Addresses.low_lt
#print axioms EpsNets3D.Transversals.Addresses.high_lt
#print axioms EpsNets3D.Transversals.Addresses.low_eq
#print axioms EpsNets3D.Transversals.Addresses.high_eq
#print axioms EpsNets3D.Transversals.Addresses.lo_eq
#print axioms EpsNets3D.Transversals.Addresses.hi_eq
#print axioms EpsNets3D.Transversals.Addresses.low_digits
#print axioms EpsNets3D.Transversals.Addresses.lo_digits
#print axioms EpsNets3D.Transversals.Addresses.high_read
#print axioms EpsNets3D.Transversals.Addresses.shift_twice

-- 模块 · Addresses/Schedule
#print axioms EpsNets3D.Transversals.Addresses.size_pos
#print axioms EpsNets3D.Transversals.Addresses.size_big
#print axioms EpsNets3D.Transversals.Addresses.size_next
#print axioms EpsNets3D.Transversals.Addresses.width_bounds
#print axioms EpsNets3D.Transversals.Addresses.used_bound
#print axioms EpsNets3D.Transversals.Addresses.used_lt
#print axioms EpsNets3D.Transversals.Addresses.used_mono
#print axioms EpsNets3D.Transversals.Addresses.offset_next
#print axioms EpsNets3D.Transversals.Addresses.offset_ge
#print axioms EpsNets3D.Transversals.Addresses.size_from_offset
#print axioms EpsNets3D.Transversals.Addresses.Resolution.length_eq
#print axioms EpsNets3D.Transversals.Addresses.Resolution.bounds
#print axioms EpsNets3D.Transversals.Addresses.sweep

-- 模块 · Addresses/Fields
#print axioms EpsNets3D.Transversals.Addresses.table_hard
#print axioms EpsNets3D.Transversals.Addresses.child_eq
#print axioms EpsNets3D.Transversals.Addresses.path_eq
#print axioms EpsNets3D.Transversals.Addresses.zero_after
#print axioms EpsNets3D.Transversals.Addresses.Resolution.past_eq
#print axioms EpsNets3D.Transversals.Addresses.Resolution.block_eq
#print axioms EpsNets3D.Transversals.Addresses.Resolution.block_lo
#print axioms EpsNets3D.Transversals.Addresses.Resolution.card_group
#print axioms EpsNets3D.Transversals.Addresses.Resolution.card_all
#print axioms EpsNets3D.Transversals.Addresses.Resolution.blocks_surj
#print axioms EpsNets3D.Transversals.Addresses.Resolution.cylinder
#print axioms EpsNets3D.Transversals.Addresses.Resolution.query_iff

-- 模块 · Addresses/Decay
#print axioms EpsNets3D.Transversals.Addresses.decay
#print axioms EpsNets3D.Transversals.Addresses.sep_lt
#print axioms EpsNets3D.Transversals.Addresses.scale_pos
#print axioms EpsNets3D.Transversals.Addresses.scale_small
#print axioms EpsNets3D.Transversals.Addresses.decay_first
#print axioms EpsNets3D.Transversals.Addresses.decay_next
#print axioms EpsNets3D.Transversals.Addresses.ratio
#print axioms EpsNets3D.Transversals.Addresses.scale_zero

-- 模块 · Addresses/Nodes
#print axioms EpsNets3D.Transversals.Addresses.root_grid
#print axioms EpsNets3D.Transversals.Addresses.root_far
#print axioms EpsNets3D.Transversals.Addresses.tree_eq
#print axioms EpsNets3D.Transversals.Addresses.node_eq
#print axioms EpsNets3D.Transversals.Addresses.walk_eq
#print axioms EpsNets3D.Transversals.Addresses.move_p
#print axioms EpsNets3D.Transversals.Addresses.move_q
#print axioms EpsNets3D.Transversals.Addresses.apart_siblings
#print axioms EpsNets3D.Transversals.Addresses.walk_far

-- 模块 · Addresses/Limit
#print axioms EpsNets3D.Transversals.Addresses.tail_dist
#print axioms EpsNets3D.Transversals.Addresses.converges
#print axioms EpsNets3D.Transversals.Addresses.point_limit
#print axioms EpsNets3D.Transversals.Addresses.point_near
#print axioms EpsNets3D.Transversals.Addresses.q_near
#print axioms EpsNets3D.Transversals.Addresses.norm_point
#print axioms EpsNets3D.Transversals.Addresses.pole_near
#print axioms EpsNets3D.Transversals.Addresses.point_far
#print axioms EpsNets3D.Transversals.Addresses.point_inj

-- 模块 · Addresses/Precision
#print axioms EpsNets3D.Transversals.Addresses.stops
#print axioms EpsNets3D.Transversals.Addresses.final_term
#print axioms EpsNets3D.Transversals.Addresses.node_bits
#print axioms EpsNets3D.Transversals.Addresses.coordinate
#print axioms EpsNets3D.Transversals.Addresses.sequence_inj

-- 模块 · Addresses/Signs
#print axioms EpsNets3D.Transversals.Addresses.common_dist
#print axioms EpsNets3D.Transversals.Addresses.norm_common
#print axioms EpsNets3D.Transversals.Addresses.covers_all
#print axioms EpsNets3D.Transversals.Addresses.test_near
#print axioms EpsNets3D.Transversals.Addresses.shared
#print axioms EpsNets3D.Transversals.Addresses.signed
#print axioms EpsNets3D.Transversals.Addresses.over_tree
#print axioms EpsNets3D.Transversals.Addresses.Resolution.realizes

-- 模块 · Addresses/Progressions
#print axioms EpsNets3D.Transversals.Addresses.odd_residue
#print axioms EpsNets3D.Transversals.Addresses.odd_count
#print axioms EpsNets3D.Transversals.Addresses.Resolution.odd_blocks

-- 模块 · Addresses/Visits
#print axioms EpsNets3D.Transversals.Addresses.Resolution.length_pow
#print axioms EpsNets3D.Transversals.Addresses.Resolution.visits_eq
#print axioms EpsNets3D.Transversals.Addresses.Resolution.odd_mass
#print axioms EpsNets3D.Transversals.Addresses.Resolution.hits

-- 模块 · Addresses/Cover
#print axioms EpsNets3D.Transversals.Addresses.Resolution.group_bound
#print axioms EpsNets3D.Transversals.Addresses.Resolution.lower
#print axioms EpsNets3D.Transversals.Addresses.Resolution.useful
#print axioms EpsNets3D.Transversals.Addresses.level_eq
#print axioms EpsNets3D.Transversals.Addresses.progress_good

-- 模块 · Addresses/Choice
#print axioms EpsNets3D.Transversals.Addresses.inactive
#print axioms EpsNets3D.Transversals.Addresses.first_gap
#print axioms EpsNets3D.Transversals.Addresses.one_hit
#print axioms EpsNets3D.Transversals.Addresses.demand
#print axioms EpsNets3D.Transversals.Addresses.factor_pos
#print axioms EpsNets3D.Transversals.Addresses.Good.all
#print axioms EpsNets3D.Transversals.Addresses.every_progression

-- 模块 · Addresses/Fixed
#print axioms EpsNets3D.Transversals.Addresses.open_test
#print axioms EpsNets3D.Transversals.Addresses.closed_test
#print axioms EpsNets3D.Transversals.Addresses.AllThresholds.strong
#print axioms EpsNets3D.Transversals.Addresses.fixed_sequence

#check EpsNets3D.Transversals.Addresses.fixed_sequence
#check EpsNets3D.Transversals.Addresses.AllThresholds.strong

-- 模块 · DigitalLaw/Moment
#print axioms EpsNets3D.Transversals.DigitalLaw.weight_pos
#print axioms EpsNets3D.Transversals.DigitalLaw.bin_pos
#print axioms EpsNets3D.Transversals.DigitalLaw.tilt_id
#print axioms EpsNets3D.Transversals.DigitalLaw.one_step
#print axioms EpsNets3D.Transversals.DigitalLaw.moment
#print axioms EpsNets3D.Transversals.DigitalLaw.rare

-- 模块 · DigitalLaw/Cylinders
#print axioms EpsNets3D.Transversals.DigitalLaw.Cylinders.masks
#print axioms EpsNets3D.Transversals.DigitalLaw.failure_subset
#print axioms EpsNets3D.Transversals.DigitalLaw.Cylinders.estimate

-- 模块 · DigitalLaw/Fair
#print axioms EpsNets3D.Transversals.DigitalLaw.local_measurable
#print axioms EpsNets3D.Transversals.DigitalLaw.walk_measurable
#print axioms EpsNets3D.Transversals.DigitalLaw.point_measurable
#print axioms EpsNets3D.Transversals.DigitalLaw.point_embedding
#print axioms EpsNets3D.Transversals.DigitalLaw.samples_embedding
#print axioms EpsNets3D.Transversals.DigitalLaw.lo_measurable
#print axioms EpsNets3D.Transversals.DigitalLaw.block_measurable
#print axioms EpsNets3D.Transversals.DigitalLaw.Fair.block
#print axioms EpsNets3D.Transversals.DigitalLaw.dy_limit
#print axioms EpsNets3D.Transversals.DigitalLaw.Fair.atomless
#print axioms EpsNets3D.Transversals.DigitalLaw.Fair.atomless_map

-- 模块 · DigitalLaw/Events
#print axioms EpsNets3D.Transversals.DigitalLaw.disj
#print axioms EpsNets3D.Transversals.DigitalLaw.line_union
#print axioms EpsNets3D.Transversals.DigitalLaw.line_measurable
#print axioms EpsNets3D.Transversals.DigitalLaw.line_probability
#print axioms EpsNets3D.Transversals.DigitalLaw.heavy

-- 模块 · DigitalLaw/Watches
#print axioms EpsNets3D.Transversals.DigitalLaw.watches_bound
#print axioms EpsNets3D.Transversals.DigitalLaw.wrong_in
#print axioms EpsNets3D.Transversals.DigitalLaw.wrong_prob

-- 模块 · DigitalLaw/Series
#print axioms EpsNets3D.Transversals.DigitalLaw.env_pos
#print axioms EpsNets3D.Transversals.DigitalLaw.rate_lt
#print axioms EpsNets3D.Transversals.DigitalLaw.price
#print axioms EpsNets3D.Transversals.DigitalLaw.env_sum
#print axioms EpsNets3D.Transversals.DigitalLaw.env_small
#print axioms EpsNets3D.Transversals.DigitalLaw.env_total
#print axioms EpsNets3D.Transversals.DigitalLaw.allowance

-- 模块 · DigitalLaw/Eventual
#print axioms EpsNets3D.Transversals.DigitalLaw.miss_le
#print axioms EpsNets3D.Transversals.DigitalLaw.cover_bad
#print axioms EpsNets3D.Transversals.DigitalLaw.total
#print axioms EpsNets3D.Transversals.DigitalLaw.eventual
#print axioms EpsNets3D.Transversals.DigitalLaw.pushed

-- 模块 · DigitalLaw/Coins
#print axioms EpsNets3D.Transversals.DigitalLaw.prefix_law
#print axioms EpsNets3D.Transversals.DigitalLaw.coin_one
#print axioms EpsNets3D.Transversals.DigitalLaw.fair_bits

-- 模块 · DigitalLaw/Distinct
#print axioms EpsNets3D.Transversals.DigitalLaw.two_coords
#print axioms EpsNets3D.Transversals.DigitalLaw.collision
#print axioms EpsNets3D.Transversals.DigitalLaw.distinct

-- 模块 · DigitalLaw/Sampling
#print axioms EpsNets3D.Transversals.DigitalLaw.independent
#print axioms EpsNets3D.Transversals.DigitalLaw.fair_sample
#print axioms EpsNets3D.Transversals.DigitalLaw.law_iid
#print axioms EpsNets3D.Transversals.DigitalLaw.fixed_law

#check EpsNets3D.Transversals.DigitalLaw.fixed_law

-- 置换位与乘积测度的实例
#print axioms EpsNets3D.Transversals.Switch.Wire.permutation_fits
#print axioms EpsNets3D.Transversals.DigitalLaw.iid_prob
#print axioms EpsNets3D.Transversals.DigitalLaw.coin_prob
#print axioms EpsNets3D.Transversals.DigitalLaw.law_prob

-- 模块 · Exchange/Beam
#print axioms EpsNets3D.Transversals.Exchange.beam_mem
#print axioms EpsNets3D.Transversals.Exchange.beam_card
#print axioms EpsNets3D.Transversals.Exchange.region_mem
#print axioms EpsNets3D.Transversals.Exchange.beams
#print axioms EpsNets3D.Transversals.Exchange.regions
#print axioms EpsNets3D.Transversals.Exchange.quiet_iff
#print axioms EpsNets3D.Transversals.Exchange.weak_iff
#print axioms EpsNets3D.Transversals.Exchange.quiet_dep
#print axioms EpsNets3D.Transversals.Exchange.weak_dep
#print axioms EpsNets3D.Transversals.Exchange.fails_dep
#print axioms EpsNets3D.Transversals.Exchange.fails_mono

-- 模块 · Exchange/Clip
#print axioms EpsNets3D.Transversals.Exchange.clipped
#print axioms EpsNets3D.Transversals.Exchange.clip_result

-- 模块 · Exchange/Connect
#print axioms EpsNets3D.Transversals.Exchange.connect
#print axioms EpsNets3D.Transversals.Exchange.zone_cost

-- 模块 · Exchange/Even
#print axioms EpsNets3D.Transversals.Exchange.key_mem
#print axioms EpsNets3D.Transversals.Exchange.key_num
#print axioms EpsNets3D.Transversals.Exchange.thin_prob
#print axioms EpsNets3D.Transversals.Exchange.ready_prob
#print axioms EpsNets3D.Transversals.Exchange.any_prob
#print axioms EpsNets3D.Transversals.Exchange.full_prob

-- 模块 · Exchange/Force
#print axioms EpsNets3D.Transversals.Exchange.flag_omitted
#print axioms EpsNets3D.Transversals.Exchange.fixed

-- 模块 · Exchange/Grow
#print axioms EpsNets3D.Transversals.Exchange.depth_range
#print axioms EpsNets3D.Transversals.Exchange.cube_size

-- 模块 · Exchange/Heat
#print axioms EpsNets3D.Transversals.Exchange.temp_pos
#print axioms EpsNets3D.Transversals.Exchange.tax_pos
#print axioms EpsNets3D.Transversals.Exchange.weight_big
#print axioms EpsNets3D.Transversals.Exchange.temp_weight
#print axioms EpsNets3D.Transversals.Exchange.toll_heavy
#print axioms EpsNets3D.Transversals.Exchange.fault_dep
#print axioms EpsNets3D.Transversals.Exchange.fault_avg

-- 模块 · Exchange/Independent
#print axioms EpsNets3D.Transversals.Exchange.two_sets
#print axioms EpsNets3D.Transversals.Exchange.separate
#print axioms EpsNets3D.Transversals.Exchange.pr_union

-- 模块 · Exchange/Joined
#print axioms EpsNets3D.Transversals.Exchange.Round.Valid.join

-- 模块 · Exchange/Keys
#print axioms EpsNets3D.Transversals.Exchange.low_risk
#print axioms EpsNets3D.Transversals.Exchange.higher_power
#print axioms EpsNets3D.Transversals.Exchange.select_key

-- 模块 · Exchange/Layer
#print axioms EpsNets3D.Transversals.Exchange.count_pos
#print axioms EpsNets3D.Transversals.Exchange.count_card
#print axioms EpsNets3D.Transversals.Exchange.fault_pos
#print axioms EpsNets3D.Transversals.Exchange.one_zone
#print axioms EpsNets3D.Transversals.Exchange.total_fee
#print axioms EpsNets3D.Transversals.Exchange.layer_cost

-- 模块 · Exchange/LayerAvg
#print axioms EpsNets3D.Transversals.Exchange.layer_avg
#print axioms EpsNets3D.Transversals.Exchange.loss_mono

-- 模块 · Exchange/Light
#print axioms EpsNets3D.Transversals.Exchange.toll_pos
#print axioms EpsNets3D.Transversals.Exchange.quiet_tangent
#print axioms EpsNets3D.Transversals.Exchange.quiet_mass
#print axioms EpsNets3D.Transversals.Exchange.quiet_fail

-- 模块 · Exchange/Limit
#print axioms EpsNets3D.Transversals.Exchange.temp_floor
#print axioms EpsNets3D.Transversals.Exchange.tax_floor
#print axioms EpsNets3D.Transversals.Exchange.enough_volume
#print axioms EpsNets3D.Transversals.Exchange.below_limit
#print axioms EpsNets3D.Transversals.Exchange.choose_turns

-- 模块 · Exchange/Mask
#print axioms EpsNets3D.Transversals.Exchange.count_small
#print axioms EpsNets3D.Transversals.Exchange.mask_embed
#print axioms EpsNets3D.Transversals.Exchange.count_mean
#print axioms EpsNets3D.Transversals.Exchange.enough_mask

-- 模块 · Exchange/Orbit
#print axioms EpsNets3D.Transversals.Exchange.spin_avg
#print axioms EpsNets3D.Transversals.Exchange.orbit_fix
#print axioms EpsNets3D.Transversals.Exchange.orbit_avg
#print axioms EpsNets3D.Transversals.Exchange.orbit_le

-- 模块 · Exchange/Pairs
#print axioms EpsNets3D.Transversals.Exchange.choose_all
#print axioms EpsNets3D.Transversals.Exchange.num_choices
#print axioms EpsNets3D.Transversals.Exchange.pair_union
#print axioms EpsNets3D.Transversals.Exchange.when_true
#print axioms EpsNets3D.Transversals.Exchange.cells_count
#print axioms EpsNets3D.Transversals.Exchange.density_ok
#print axioms EpsNets3D.Transversals.Exchange.rich_prob

-- 模块 · Exchange/Parameters
#print axioms EpsNets3D.Transversals.Exchange.parameters

-- 模块 · Exchange/Path
#print axioms EpsNets3D.Transversals.Exchange.shuffle_perm
#print axioms EpsNets3D.Transversals.Exchange.legal_slide
#print axioms EpsNets3D.Transversals.Exchange.legal_circuit
#print axioms EpsNets3D.Transversals.Exchange.path
#print axioms EpsNets3D.Transversals.Exchange.exchange

-- 模块 · Exchange/Polylog
#print axioms EpsNets3D.Transversals.Exchange.polylog
#print axioms EpsNets3D.Transversals.Exchange.polylog_balls_ellipses

-- 模块 · Exchange/Price
#print axioms EpsNets3D.Transversals.Exchange.rate_eq
#print axioms EpsNets3D.Transversals.Exchange.rate_half
#print axioms EpsNets3D.Transversals.Exchange.rate_ok
#print axioms EpsNets3D.Transversals.Exchange.count_rows
#print axioms EpsNets3D.Transversals.Exchange.rate_total
#print axioms EpsNets3D.Transversals.Exchange.cost_pos
#print axioms EpsNets3D.Transversals.Exchange.volume_eq
#print axioms EpsNets3D.Transversals.Exchange.volume
#print axioms EpsNets3D.Transversals.Exchange.absorb_rate
#print axioms EpsNets3D.Transversals.Exchange.cost_avg

-- 模块 · Exchange/Prism
#print axioms EpsNets3D.Transversals.Exchange.turn_grid
#print axioms EpsNets3D.Transversals.Exchange.hot_damage
#print axioms EpsNets3D.Transversals.Exchange.damage_avg

-- 模块 · Exchange/Rare
#print axioms EpsNets3D.Transversals.Exchange.rare_exp
#print axioms EpsNets3D.Transversals.Exchange.rare_many

-- 模块 · Exchange/Ready
#print axioms EpsNets3D.Transversals.Exchange.fee_pos
#print axioms EpsNets3D.Transversals.Exchange.slice_pos
#print axioms EpsNets3D.Transversals.Exchange.avoid_projection
#print axioms EpsNets3D.Transversals.Exchange.ready

-- 模块 · Exchange/Retain
#print axioms EpsNets3D.Transversals.Exchange.retain

-- 模块 · Exchange/Round
#print axioms EpsNets3D.Transversals.Exchange.Round.count_through
#print axioms EpsNets3D.Transversals.Exchange.Round.join_bound
#print axioms EpsNets3D.Transversals.Exchange.Round.join_net

-- 模块 · Exchange/Sample
#print axioms EpsNets3D.Transversals.Exchange.each_group
#print axioms EpsNets3D.Transversals.Exchange.duplicate
#print axioms EpsNets3D.Transversals.Exchange.sample

-- 模块 · Exchange/Scale
#print axioms EpsNets3D.Transversals.Exchange.Scale.big
#print axioms EpsNets3D.Transversals.Exchange.Scale.basic
#print axioms EpsNets3D.Transversals.Exchange.Scale.light
#print axioms EpsNets3D.Transversals.Exchange.Scale.nz
#print axioms EpsNets3D.Transversals.Exchange.Scale.absorb
#print axioms EpsNets3D.Transversals.Exchange.Keys.boxes_eq
#print axioms EpsNets3D.Transversals.Exchange.width_pos
#print axioms EpsNets3D.Transversals.Exchange.width_large

-- 模块 · Exchange/Single
#print axioms EpsNets3D.Transversals.Exchange.thin_flag
#print axioms EpsNets3D.Transversals.Exchange.mid_count
#print axioms EpsNets3D.Transversals.Exchange.circuit_cost
#print axioms EpsNets3D.Transversals.Exchange.single_net
#print axioms EpsNets3D.Transversals.Exchange.single_valid

-- 模块 · Exchange/Size
#print axioms EpsNets3D.Transversals.Exchange.factor_lb
#print axioms EpsNets3D.Transversals.Exchange.log_relation
#print axioms EpsNets3D.Transversals.Exchange.size_choice

-- 模块 · Exchange/Stock
#print axioms EpsNets3D.Transversals.Exchange.weak_prob
#print axioms EpsNets3D.Transversals.Exchange.stock_prob
#print axioms EpsNets3D.Transversals.Exchange.pairs_rich

-- 模块 · Exchange/Tail
#print axioms EpsNets3D.Transversals.Exchange.pr_exp
#print axioms EpsNets3D.Transversals.Exchange.exp_event
#print axioms EpsNets3D.Transversals.Exchange.decay_event
#print axioms EpsNets3D.Transversals.Exchange.lower_tail
#print axioms EpsNets3D.Transversals.Exchange.lo_bern

-- 模块 · Exchange/Tails
#print axioms EpsNets3D.Transversals.Exchange.or_union
#print axioms EpsNets3D.Transversals.Exchange.pr_many
#print axioms EpsNets3D.Transversals.Exchange.bern_prob
#print axioms EpsNets3D.Transversals.Exchange.avoid_lower
#print axioms EpsNets3D.Transversals.Exchange.clear_lb
#print axioms EpsNets3D.Transversals.Exchange.clear_ub
#print axioms EpsNets3D.Transversals.Exchange.one_high
#print axioms EpsNets3D.Transversals.Exchange.many_bern

-- 模块 · Exchange/Tilt
#print axioms EpsNets3D.Transversals.Exchange.many_rounds
#print axioms EpsNets3D.Transversals.Exchange.tilt_sum
#print axioms EpsNets3D.Transversals.Exchange.tilted
#print axioms EpsNets3D.Transversals.Exchange.all_keys

-- 模块 · Exchange/Transfer
#print axioms EpsNets3D.Transversals.Exchange.transfer

-- 模块 · Exchange/Yield
#print axioms EpsNets3D.Transversals.Exchange.key_height
#print axioms EpsNets3D.Transversals.Exchange.small_excess
#print axioms EpsNets3D.Transversals.Exchange.received
#print axioms EpsNets3D.Transversals.Exchange.score_yield

-- 模块 · Exchange/Zone
#print axioms EpsNets3D.Transversals.Exchange.seg_iff
#print axioms EpsNets3D.Transversals.Exchange.seg_size
#print axioms EpsNets3D.Transversals.Exchange.boxes_disjoint
#print axioms EpsNets3D.Transversals.Exchange.sum_disjoint

#check EpsNets3D.Transversals.Exchange.polylog_balls_ellipses

-- 模块 · Precision/Model
#print axioms EpsNets3D.Transversals.Precision.short_of_bits

-- 模块 · Precision/Oval
#print axioms EpsNets3D.Transversals.Precision.oval_width

-- 模块 · Precision/Ball
#print axioms EpsNets3D.Transversals.Precision.point_bits
#print axioms EpsNets3D.Transversals.Precision.test_bits
#print axioms EpsNets3D.Transversals.Precision.room
#print axioms EpsNets3D.Transversals.Precision.ball_width
#print axioms EpsNets3D.Transversals.Precision.sign_power

-- 模块 · Precision/Mesh
#print axioms EpsNets3D.Transversals.Precision.pos_mesh
#print axioms EpsNets3D.Transversals.Precision.mesh_bound
#print axioms EpsNets3D.Transversals.Precision.tiny_mesh
#print axioms EpsNets3D.Transversals.Precision.gap
#print axioms EpsNets3D.Transversals.Precision.separated
#print axioms EpsNets3D.Transversals.Precision.mesh_room
#print axioms EpsNets3D.Transversals.Precision.jitter_test
#print axioms EpsNets3D.Transversals.Precision.preserve

-- 模块 · Precision/Stride
#print axioms EpsNets3D.Transversals.Precision.natural_bits
#print axioms EpsNets3D.Transversals.Precision.stride_bits
#print axioms EpsNets3D.Transversals.Precision.move_bits
#print axioms EpsNets3D.Transversals.Precision.jitter_le
#print axioms EpsNets3D.Transversals.Precision.stride_unit
#print axioms EpsNets3D.Transversals.Precision.move_inj
#print axioms EpsNets3D.Transversals.Precision.stride_gap
#print axioms EpsNets3D.Transversals.Precision.apart

-- 模块 · Precision/Copies
#print axioms EpsNets3D.Transversals.Precision.Table.copies
#print axioms EpsNets3D.Transversals.Precision.Table.encode

-- 模块 · Precision/Avoid
#print axioms EpsNets3D.Transversals.Precision.count_clones
#print axioms EpsNets3D.Transversals.Precision.avoid_group

-- 模块 · Precision/CloneCost
#print axioms EpsNets3D.Transversals.Precision.clone_cost
#print axioms EpsNets3D.Transversals.Precision.encode_cost

-- 模块 · Precision/Depth
#print axioms EpsNets3D.Transversals.Precision.bits_room
#print axioms EpsNets3D.Transversals.Precision.depth
#print axioms EpsNets3D.Transversals.Precision.groups

-- 模块 · Precision/Caps
#print axioms EpsNets3D.Transversals.Precision.cap_cost
#print axioms EpsNets3D.Transversals.Precision.full_cost
#print axioms EpsNets3D.Transversals.Precision.cap_scale
#print axioms EpsNets3D.Transversals.Precision.scale_cost

-- 模块 · Precision/Lower
#print axioms EpsNets3D.Transversals.Precision.lower_bit
#print axioms EpsNets3D.Transversals.Precision.lower_both

#check EpsNets3D.Transversals.Precision.lower_both

-- 模块 · Ordered/Alternation
#print axioms EpsNets3D.Transversals.Ordered.Alt.inside
#print axioms EpsNets3D.Transversals.Ordered.Alt.shorter
#print axioms EpsNets3D.Transversals.Ordered.Alt.prepend
#print axioms EpsNets3D.Transversals.Ordered.Alt.append
#print axioms EpsNets3D.Transversals.Ordered.outside

-- 模块 · Ordered/Split
#print axioms EpsNets3D.Transversals.Ordered.first_k
#print axioms EpsNets3D.Transversals.Ordered.bisect
#print axioms EpsNets3D.Transversals.Ordered.price_pos
#print axioms EpsNets3D.Transversals.Ordered.price_recur

-- 模块 · Ordered/Window
#print axioms EpsNets3D.Transversals.Ordered.Group.restrict
#print axioms EpsNets3D.Transversals.Ordered.Group.shows
#print axioms EpsNets3D.Transversals.Ordered.Shows.pos
#print axioms EpsNets3D.Transversals.Ordered.Window.inner
#print axioms EpsNets3D.Transversals.Ordered.Window.left
#print axioms EpsNets3D.Transversals.Ordered.Window.right
#print axioms EpsNets3D.Transversals.Ordered.Group.left
#print axioms EpsNets3D.Transversals.Ordered.Group.right

-- 模块 · Ordered/Halves
#print axioms EpsNets3D.Transversals.Ordered.Window.first
#print axioms EpsNets3D.Transversals.Ordered.Window.last
#print axioms EpsNets3D.Transversals.Ordered.Window.assign
#print axioms EpsNets3D.Transversals.Ordered.Shows.single
#print axioms EpsNets3D.Transversals.Ordered.Group.zero
#print axioms EpsNets3D.Transversals.Ordered.Group.last_layer
#print axioms EpsNets3D.Transversals.Ordered.four_cover

-- 模块 · Ordered/Packing
#print axioms EpsNets3D.Transversals.Ordered.Bound.total
#print axioms EpsNets3D.Transversals.Ordered.Bound.step
#print axioms EpsNets3D.Transversals.Ordered.packing

-- 模块 · Ordered/Prefix
#print axioms EpsNets3D.Transversals.Ordered.rank_le
#print axioms EpsNets3D.Transversals.Ordered.rank_inj
#print axioms EpsNets3D.Transversals.Ordered.start
#print axioms EpsNets3D.Transversals.Ordered.Alt.start

-- 模块 · Ordered/Group
#print axioms EpsNets3D.Transversals.Ordered.maximal
#print axioms EpsNets3D.Transversals.Ordered.occurrences

-- 模块 · Ordered/Cover
#print axioms EpsNets3D.Transversals.Ordered.Pieces.count
#print axioms EpsNets3D.Transversals.Ordered.representatives

-- 模块 · LocalSample/Count
#print axioms EpsNets3D.Transversals.LocalSample.all_traces
#print axioms EpsNets3D.Transversals.LocalSample.local_count

-- 模块 · LocalSample/Exponential
#print axioms EpsNets3D.Transversals.LocalSample.exp_line
#print axioms EpsNets3D.Transversals.LocalSample.one
#print axioms EpsNets3D.Transversals.LocalSample.panel_exp
#print axioms EpsNets3D.Transversals.LocalSample.pool_total
#print axioms EpsNets3D.Transversals.LocalSample.pool_exp

-- 模块 · LocalSample/Miss
#print axioms EpsNets3D.Transversals.LocalSample.miss_pool

-- 模块 · LocalSample/Average
#print axioms EpsNets3D.Transversals.LocalSample.absorb
#print axioms EpsNets3D.Transversals.LocalSample.average

-- 模块 · LocalSample/Tail
#print axioms EpsNets3D.Transversals.LocalSample.tail

-- 模块 · LocalSample/Repair
#print axioms EpsNets3D.Transversals.LocalSample.repair
#print axioms EpsNets3D.Transversals.LocalSample.mass_uniform
#print axioms EpsNets3D.Transversals.LocalSample.expected_count

-- 模块 · LocalSample/Trials
#print axioms EpsNets3D.Transversals.LocalSample.scale_one
#print axioms EpsNets3D.Transversals.LocalSample.budget_one
#print axioms EpsNets3D.Transversals.LocalSample.trials

-- 模块 · LocalSample/Few
#print axioms EpsNets3D.Transversals.LocalSample.few

-- 模块 · LocalSample/Net
#print axioms EpsNets3D.Transversals.LocalSample.net

-- 模块 · Ordered/Rate
#print axioms EpsNets3D.Transversals.Ordered.overhead_one
#print axioms EpsNets3D.Transversals.Ordered.price_le
#print axioms EpsNets3D.Transversals.Ordered.rate_one
#print axioms EpsNets3D.Transversals.Ordered.rate_le

-- 模块 · Ordered/Sample
#print axioms EpsNets3D.Transversals.Ordered.Pieces.sample

-- 模块 · Ordered/Complete
#print axioms EpsNets3D.Transversals.Ordered.factor_ge
#print axioms EpsNets3D.Transversals.Ordered.Pieces.complete

#check EpsNets3D.Transversals.Ordered.representatives
#check EpsNets3D.Transversals.LocalSample.tail
#check EpsNets3D.Transversals.Ordered.Pieces.complete

-- 模块 · Slice/Roots
#print axioms EpsNets3D.Transversals.Slice.index_le
#print axioms EpsNets3D.Transversals.Slice.index_mono
#print axioms EpsNets3D.Transversals.Slice.index_lt
#print axioms EpsNets3D.Transversals.Slice.sign_mono
#print axioms EpsNets3D.Transversals.Slice.sign_same

-- 模块 · Slice/Curve
#print axioms EpsNets3D.Transversals.Slice.Curve.eval_poly
#print axioms EpsNets3D.Transversals.Slice.Curve.degree
#print axioms EpsNets3D.Transversals.Slice.Curve.hit_pos
#print axioms EpsNets3D.Transversals.Slice.Curve.iff_dist
#print axioms EpsNets3D.Transversals.Slice.Curve.dist
#print axioms EpsNets3D.Transversals.Slice.Curve.edge_iff
#print axioms EpsNets3D.Transversals.Slice.Curve.near
#print axioms EpsNets3D.Transversals.Slice.flip_flip
#print axioms EpsNets3D.Transversals.Slice.flip_abs
#print axioms EpsNets3D.Transversals.Slice.Curve.rad_swap
#print axioms EpsNets3D.Transversals.Slice.Curve.hit_swapY
#print axioms EpsNets3D.Transversals.Slice.Curve.hit_swapX

-- 模块 · Slice/Divide
#print axioms EpsNets3D.Transversals.Slice.largest
#print axioms EpsNets3D.Transversals.Slice.choose_side
#print axioms EpsNets3D.Transversals.Slice.same_trend

-- 模块 · Slice/Compare
#print axioms EpsNets3D.Transversals.Slice.gap_degree
#print axioms EpsNets3D.Transversals.Slice.cross_degree
#print axioms EpsNets3D.Transversals.Slice.edge_compare
#print axioms EpsNets3D.Transversals.Slice.compare_mono
#print axioms EpsNets3D.Transversals.Slice.compare_bound
#print axioms EpsNets3D.Transversals.Slice.compare_same

-- 模块 · Slice/Segment
#print axioms EpsNets3D.Transversals.Slice.Segment.positive
#print axioms EpsNets3D.Transversals.Slice.Segment.narrow
#print axioms EpsNets3D.Transversals.Slice.orient
#print axioms EpsNets3D.Transversals.Slice.segment

-- 模块 · Slice/Zig
#print axioms EpsNets3D.Transversals.Slice.Zig.interval
#print axioms EpsNets3D.Transversals.Slice.Zig.compare

-- 模块 · Slice/Block
#print axioms EpsNets3D.Transversals.Slice.no_run
#print axioms EpsNets3D.Transversals.Slice.Zig.block
#print axioms EpsNets3D.Transversals.Slice.Arc.block

-- 模块 · Slice/Curtain
#print axioms EpsNets3D.Transversals.Slice.Curtain.arc
#print axioms EpsNets3D.Transversals.Slice.Curtain.force
#print axioms EpsNets3D.Transversals.Slice.Curtain.block

-- 模块 · Slice/Top
#print axioms EpsNets3D.Transversals.Slice.interpolate
#print axioms EpsNets3D.Transversals.Slice.Segment.top_bound
#print axioms EpsNets3D.Transversals.Slice.Segment.wide

-- 模块 · Slice/Grid
#print axioms EpsNets3D.Transversals.Slice.base_two
#print axioms EpsNets3D.Transversals.Slice.base_pos
#print axioms EpsNets3D.Transversals.Slice.step_pos
#print axioms EpsNets3D.Transversals.Slice.thin_pos
#print axioms EpsNets3D.Transversals.Slice.thin_large
#print axioms EpsNets3D.Transversals.Slice.step_end
#print axioms EpsNets3D.Transversals.Slice.choose_step
#print axioms EpsNets3D.Transversals.Slice.wall_le
#print axioms EpsNets3D.Transversals.Slice.wall_lt
#print axioms EpsNets3D.Transversals.Slice.nearby

-- 模块 · Slice/Columns
#print axioms EpsNets3D.Transversals.Slice.near_cell
#print axioms EpsNets3D.Transversals.Slice.column
#print axioms EpsNets3D.Transversals.Slice.facing

-- 模块 · Slice/Short
#print axioms EpsNets3D.Transversals.Slice.int_gap
#print axioms EpsNets3D.Transversals.Slice.short_abs
#print axioms EpsNets3D.Transversals.Slice.short_min
#print axioms EpsNets3D.Transversals.Slice.short_gap
#print axioms EpsNets3D.Transversals.Slice.short_unique

-- 模块 · Slice/Kind
#print axioms EpsNets3D.Transversals.Slice.Good.block

-- 模块 · Slice/High
#print axioms EpsNets3D.Transversals.Slice.Segment.high

-- 模块 · Slice/Low
#print axioms EpsNets3D.Transversals.Slice.Segment.low

-- 模块 · Slice/Tiny
#print axioms EpsNets3D.Transversals.Slice.Segment.tiny

-- 模块 · Slice/Cut
#print axioms EpsNets3D.Transversals.Slice.Regular.reflect
#print axioms EpsNets3D.Transversals.Slice.Segment.steady
#print axioms EpsNets3D.Transversals.Slice.Segment.cut

-- 模块 · Slice/Choices
#print axioms EpsNets3D.Transversals.Slice.best_eq
#print axioms EpsNets3D.Transversals.Slice.choices_le
#print axioms EpsNets3D.Transversals.Slice.in_choices
#print axioms EpsNets3D.Transversals.Slice.both_choices

-- 模块 · Slice/Bounds
#print axioms EpsNets3D.Transversals.Slice.small_height
#print axioms EpsNets3D.Transversals.Slice.data
#print axioms EpsNets3D.Transversals.Slice.short_interval
#print axioms EpsNets3D.Transversals.Slice.quadratic

-- 模块 · Slice/Assemble
#print axioms EpsNets3D.Transversals.Slice.one_piece
#print axioms EpsNets3D.Transversals.Slice.assemble

-- 模块 · Slice/Code
#print axioms EpsNets3D.Transversals.Slice.letters
#print axioms EpsNets3D.Transversals.Slice.letter_bound
#print axioms EpsNets3D.Transversals.Slice.card_code

-- 模块 · Slice/Oval
#print axioms EpsNets3D.Transversals.Slice.query
#print axioms EpsNets3D.Transversals.Slice.locate
#print axioms EpsNets3D.Transversals.Slice.linear
#print axioms EpsNets3D.Transversals.Slice.ellipse_hit
#print axioms EpsNets3D.Transversals.Slice.oval_bound
#print axioms EpsNets3D.Transversals.Slice.oval_query

-- 模块 · Slice/Ball
#print axioms EpsNets3D.Transversals.Slice.ball_hit
#print axioms EpsNets3D.Transversals.Slice.ball_iff
#print axioms EpsNets3D.Transversals.Slice.ball_bound
#print axioms EpsNets3D.Transversals.Slice.ball_query

-- 模块 · Slice/Reduction
#print axioms EpsNets3D.Transversals.Slice.universal
#print axioms EpsNets3D.Transversals.Slice.FewInputs.size
#print axioms EpsNets3D.Transversals.Slice.strict_all
#print axioms EpsNets3D.Transversals.Slice.reduced

-- 模块 · Slice/Heavy
#print axioms EpsNets3D.Transversals.Slice.all_heavy
#print axioms EpsNets3D.Transversals.Slice.for_sites

-- 模块 · Slice/Models
#print axioms EpsNets3D.Transversals.Slice.site_codes
#print axioms EpsNets3D.Transversals.Slice.form_test
#print axioms EpsNets3D.Transversals.Slice.pullback
#print axioms EpsNets3D.Transversals.Slice.oval_lift
#print axioms EpsNets3D.Transversals.Slice.oval_code
#print axioms EpsNets3D.Transversals.Slice.ball_code

-- 模块 · Slice/Upper
#print axioms EpsNets3D.Transversals.Slice.upper

-- 模块 · Slice/Geometric
#print axioms EpsNets3D.Transversals.Slice.oval_data
#print axioms EpsNets3D.Transversals.Slice.oval_tests
#print axioms EpsNets3D.Transversals.Slice.projected
#print axioms EpsNets3D.Transversals.Slice.ball_data
#print axioms EpsNets3D.Transversals.Slice.ball_tests

-- 模块 · Precision/Bits
#print axioms EpsNets3D.Transversals.Precision.upper_either
#print axioms EpsNets3D.Transversals.Precision.bits

#check EpsNets3D.Transversals.Slice.assemble
#check EpsNets3D.Transversals.Precision.upper_either
#check EpsNets3D.Transversals.Precision.bits

-- 模块 · Multi/Family
#print axioms EpsNets3D.Transversals.Multi.Family.bounded
#print axioms EpsNets3D.Transversals.Multi.Family.hit
#print axioms EpsNets3D.Transversals.Multi.Family.peak_le
#print axioms EpsNets3D.Transversals.Multi.Family.total_bounded
#print axioms EpsNets3D.Transversals.Multi.Family.realize
#print axioms EpsNets3D.Transversals.Multi.Family.partial
#print axioms EpsNets3D.Transversals.Multi.Family.weighted

-- 模块 · Multi/Bands
#print axioms EpsNets3D.Transversals.Multi.log_price
#print axioms EpsNets3D.Transversals.Multi.level_le
#print axioms EpsNets3D.Transversals.Multi.same_level
#print axioms EpsNets3D.Transversals.Multi.Family.select
#print axioms EpsNets3D.Transversals.Multi.Family.samples

-- 模块 · Multi/Compare
#print axioms EpsNets3D.Transversals.Multi.Family.minimum
#print axioms EpsNets3D.Transversals.Multi.Family.compare
#print axioms EpsNets3D.Transversals.Multi.Family.price_lower
#print axioms EpsNets3D.Transversals.Multi.Family.success_weight

-- 模块 · Multi/Sites
#print axioms EpsNets3D.Transversals.Multi.sites
#print axioms EpsNets3D.Transversals.Multi.transfer
#print axioms EpsNets3D.Transversals.Multi.price_bits
#print axioms EpsNets3D.Transversals.Multi.bits_nonempty

-- 模块 · Multi/Harmonic
#print axioms EpsNets3D.Transversals.Multi.harmonic
#print axioms EpsNets3D.Transversals.Multi.endpoints
#print axioms EpsNets3D.Transversals.Multi.mass_eventually

-- 模块 · Multi/Window
#print axioms EpsNets3D.Transversals.Multi.regular
#print axioms EpsNets3D.Transversals.Multi.Regular.range
#print axioms EpsNets3D.Transversals.Multi.Regular.sub
#print axioms EpsNets3D.Transversals.Multi.Regular.weight

-- 模块 · Multi/Separation
#print axioms EpsNets3D.Transversals.Multi.Regular.pos_mass
#print axioms EpsNets3D.Transversals.Multi.Separation.cost
#print axioms EpsNets3D.Transversals.Multi.factor_pos
#print axioms EpsNets3D.Transversals.Multi.Separation.cover
#print axioms EpsNets3D.Transversals.Multi.Separation.number
#print axioms EpsNets3D.Transversals.Multi.level_bound

-- 模块 · Multi/Powers
#print axioms EpsNets3D.Transversals.Multi.gain_pos
#print axioms EpsNets3D.Transversals.Multi.capacity
#print axioms EpsNets3D.Transversals.Multi.budget
#print axioms EpsNets3D.Transversals.Multi.scaled
#print axioms EpsNets3D.Transversals.Multi.peaks

-- 模块 · Multi/Corollary
#print axioms EpsNets3D.Transversals.Multi.conclude
#print axioms EpsNets3D.Transversals.Multi.polynomial
#print axioms EpsNets3D.Transversals.Multi.precision_of_cost

-- 模块 · Rows/Price
#print axioms EpsNets3D.Transversals.Rows.depth_filter
#print axioms EpsNets3D.Transversals.Rows.depth_nonneg
#print axioms EpsNets3D.Transversals.Rows.meet
#print axioms EpsNets3D.Transversals.Rows.all
#print axioms EpsNets3D.Transversals.Rows.attain
#print axioms EpsNets3D.Transversals.Rows.Covers.le
#print axioms EpsNets3D.Transversals.Rows.Bound.mono
#print axioms EpsNets3D.Transversals.Rows.bill_nonneg
#print axioms EpsNets3D.Transversals.Rows.Bound.scale

-- 模块 · Rows/Ends
#print axioms EpsNets3D.Transversals.Rows.Intervals.outside
#print axioms EpsNets3D.Transversals.Rows.common
#print axioms EpsNets3D.Transversals.Rows.Intervals.ends

-- 模块 · Rows/Compress
#print axioms EpsNets3D.Transversals.Rows.smallest
#print axioms EpsNets3D.Transversals.Rows.Intervals.compress

-- 模块 · Rows/Sweep
#print axioms EpsNets3D.Transversals.Rows.Intervals.sweep

-- 模块 · Rows/Transfer
#print axioms EpsNets3D.Transversals.Rows.moved_pos
#print axioms EpsNets3D.Transversals.Rows.moved_sum
#print axioms EpsNets3D.Transversals.Rows.Represents.transfer
#print axioms EpsNets3D.Transversals.Rows.overlap

-- 模块 · Rows/Fee
#print axioms EpsNets3D.Transversals.Rows.count
#print axioms EpsNets3D.Transversals.Rows.fee_step
#print axioms EpsNets3D.Transversals.Rows.fee_bill

-- 模块 · Rows/Middle
#print axioms EpsNets3D.Transversals.Rows.fees
#print axioms EpsNets3D.Transversals.Rows.middle_depth

-- 模块 · Rows/Suffix
#print axioms EpsNets3D.Transversals.Rows.Intervals.single
#print axioms EpsNets3D.Transversals.Rows.Intervals.suffix_sum

-- 模块 · Rows/Control
#print axioms EpsNets3D.Transversals.Rows.Bound.control
#print axioms EpsNets3D.Transversals.Rows.Control.combine
#print axioms EpsNets3D.Transversals.Rows.Control.finish

-- 模块 · Rows/Block
#print axioms EpsNets3D.Transversals.Rows.Intervals.grouped
#print axioms EpsNets3D.Transversals.Rows.same_block
#print axioms EpsNets3D.Transversals.Rows.inner_sub
#print axioms EpsNets3D.Transversals.Rows.local_sub
#print axioms EpsNets3D.Transversals.Rows.first_sub
#print axioms EpsNets3D.Transversals.Rows.last_sub

-- 模块 · Rows/Decompose
#print axioms EpsNets3D.Transversals.Rows.masses
#print axioms EpsNets3D.Transversals.Rows.classify
#print axioms EpsNets3D.Transversals.Rows.decompose

-- 模块 · Rows/Base
#print axioms EpsNets3D.Transversals.Rows.rate_pos
#print axioms EpsNets3D.Transversals.Rows.rate_step
#print axioms EpsNets3D.Transversals.Rows.Intervals.one_row
#print axioms EpsNets3D.Transversals.Rows.Intervals.two_rows

-- 模块 · Rows/Cost
#print axioms EpsNets3D.Transversals.Rows.Control.relax
#print axioms EpsNets3D.Transversals.Rows.Control.recursive

-- 模块 · Rows/Integral
#print axioms EpsNets3D.Transversals.Rows.recurse
#print axioms EpsNets3D.Transversals.Rows.all_rows
#print axioms EpsNets3D.Transversals.Rows.Intervals.integrated

-- 模块 · Rows/Levels
#print axioms EpsNets3D.Transversals.Rows.level_bound
#print axioms EpsNets3D.Transversals.Rows.lower_sub
#print axioms EpsNets3D.Transversals.Rows.upper_sub
#print axioms EpsNets3D.Transversals.Rows.level_mono
#print axioms EpsNets3D.Transversals.Rows.level_lower
#print axioms EpsNets3D.Transversals.Rows.level_upper
#print axioms EpsNets3D.Transversals.Rows.charge_eq
#print axioms EpsNets3D.Transversals.Rows.price_eq

-- 模块 · Rows/Window
#print axioms EpsNets3D.Transversals.Rows.window_order
#print axioms EpsNets3D.Transversals.Rows.vertical
#print axioms EpsNets3D.Transversals.Rows.weighted

-- 模块 · Rows/Actual
#print axioms EpsNets3D.Transversals.Rows.representatives
#print axioms EpsNets3D.Transversals.Rows.to_net
#print axioms EpsNets3D.Transversals.Rows.integral
#print axioms EpsNets3D.Transversals.Rows.sample

-- 模块 · Rows/Resolution
#print axioms EpsNets3D.Transversals.Rows.resolution

-- 模块 · RectDual/Replica
#print axioms EpsNets3D.Transversals.RectDual.shift_range
#print axioms EpsNets3D.Transversals.RectDual.shift_inj
#print axioms EpsNets3D.Transversals.RectDual.segment_left
#print axioms EpsNets3D.Transversals.RectDual.inside
#print axioms EpsNets3D.Transversals.RectDual.replica_iff
#print axioms EpsNets3D.Transversals.RectDual.injective

-- 模块 · RectDual/Route
#print axioms EpsNets3D.Transversals.RectDual.count_slots
#print axioms EpsNets3D.Transversals.RectDual.copies

-- 模块 · RectDual/Lower
#print axioms EpsNets3D.Transversals.RectDual.admit
#print axioms EpsNets3D.Transversals.RectDual.slots_lower
#print axioms EpsNets3D.Transversals.RectDual.lower_grid
#print axioms EpsNets3D.Transversals.RectDual.lower

-- 模块 · RectDual/Rectangle
#print axioms EpsNets3D.Transversals.RectDual.bounds
#print axioms EpsNets3D.Transversals.RectDual.rectangle

-- 模块 · RectDual/Growth
#print axioms EpsNets3D.Transversals.RectDual.growth

#check EpsNets3D.Transversals.Multi.Family.compare
#check EpsNets3D.Transversals.Multi.Separation.cover
#check EpsNets3D.Transversals.Multi.polynomial
#check EpsNets3D.Transversals.Multi.precision_of_cost
#check EpsNets3D.Transversals.Rows.integral
#check EpsNets3D.Transversals.RectDual.rectangle
#check EpsNets3D.Transversals.RectDual.growth

-- 模块 · TreePack/Paths
#print axioms EpsNets3D.Transversals.TreePack.down_sub
#print axioms EpsNets3D.Transversals.TreePack.down_self
#print axioms EpsNets3D.Transversals.TreePack.Paths.up
#print axioms EpsNets3D.Transversals.TreePack.Paths.nested
#print axioms EpsNets3D.Transversals.TreePack.Paths.together
#print axioms EpsNets3D.Transversals.TreePack.Paths.before
#print axioms EpsNets3D.Transversals.TreePack.Paths.spine_common

-- 模块 · TreePack/Branches
#print axioms EpsNets3D.Transversals.TreePack.below_mem
#print axioms EpsNets3D.Transversals.TreePack.Paths.small
#print axioms EpsNets3D.Transversals.TreePack.Paths.half
#print axioms EpsNets3D.Transversals.TreePack.Paths.share
#print axioms EpsNets3D.Transversals.TreePack.Paths.identify
#print axioms EpsNets3D.Transversals.TreePack.Paths.preceding
#print axioms EpsNets3D.Transversals.TreePack.Paths.prefix

-- 模块 · TreePack/Stage
#print axioms EpsNets3D.Transversals.TreePack.Stage.restrict
#print axioms EpsNets3D.Transversals.TreePack.Stage.current
#print axioms EpsNets3D.Transversals.TreePack.Stage.reduce

-- 模块 · TreePack/Spine
#print axioms EpsNets3D.Transversals.TreePack.Paths.truncate
#print axioms EpsNets3D.Transversals.TreePack.Stage.heavy
#print axioms EpsNets3D.Transversals.TreePack.retained
#print axioms EpsNets3D.Transversals.TreePack.Stage.light

-- 模块 · TreePack/Shift
#print axioms EpsNets3D.Transversals.TreePack.Stage.shift
#print axioms EpsNets3D.Transversals.TreePack.Budget.combine

-- 模块 · TreePack/Children
#print axioms EpsNets3D.Transversals.TreePack.charge
#print axioms EpsNets3D.Transversals.TreePack.Budget.children

-- 模块 · TreePack/Packing
#print axioms EpsNets3D.Transversals.TreePack.Budget.step
#print axioms EpsNets3D.Transversals.TreePack.Budget.zero
#print axioms EpsNets3D.Transversals.TreePack.Budget.one
#print axioms EpsNets3D.Transversals.TreePack.packing

-- 模块 · Raffle/Trials
#print axioms EpsNets3D.Transversals.Raffle.uniform_on
#print axioms EpsNets3D.Transversals.Raffle.expectation
#print axioms EpsNets3D.Transversals.Raffle.trial

-- 模块 · Raffle/Mixed
#print axioms EpsNets3D.Transversals.Raffle.failures
#print axioms EpsNets3D.Transversals.Raffle.mixed

-- 模块 · Raffle/Covers
#print axioms EpsNets3D.Transversals.Raffle.Covers.finish
#print axioms EpsNets3D.Transversals.Raffle.Covers.smaller
#print axioms EpsNets3D.Transversals.Raffle.Covers.none
#print axioms EpsNets3D.Transversals.Raffle.Covers.join
#print axioms EpsNets3D.Transversals.Raffle.combine

-- 模块 · Raffle/Tree
#print axioms EpsNets3D.Transversals.Raffle.Tree.restrict
#print axioms EpsNets3D.Transversals.Raffle.Tree.bound

-- 模块 · Raffle/Group
#print axioms EpsNets3D.Transversals.Raffle.of_representatives
#print axioms EpsNets3D.Transversals.Raffle.discount
#print axioms EpsNets3D.Transversals.Raffle.group

-- 模块 · Raffle/Hits
#print axioms EpsNets3D.Transversals.Raffle.Hits.mono
#print axioms EpsNets3D.Transversals.Raffle.Hits.linear
#print axioms EpsNets3D.Transversals.Raffle.Linear.hits
#print axioms EpsNets3D.Transversals.Raffle.Hits.join
#print axioms EpsNets3D.Transversals.Raffle.collect
#print axioms EpsNets3D.Transversals.Raffle.rate_one
#print axioms EpsNets3D.Transversals.Raffle.enough

-- 模块 · Raffle/Groups
#print axioms EpsNets3D.Transversals.Raffle.Groups.net

-- 模块 · Octant/Box
#print axioms EpsNets3D.Transversals.Octant.total
#print axioms EpsNets3D.Transversals.Octant.few
#print axioms EpsNets3D.Transversals.Octant.many
#print axioms EpsNets3D.Transversals.Octant.Box.initial

-- 模块 · Octant/Core
#print axioms EpsNets3D.Transversals.Octant.overlap
#print axioms EpsNets3D.Transversals.Octant.separate
#print axioms EpsNets3D.Transversals.Octant.packing

-- 模块 · Octant/Group
#print axioms EpsNets3D.Transversals.Octant.representatives
#print axioms EpsNets3D.Transversals.Octant.group

-- 模块 · Octant/Strip
#print axioms EpsNets3D.Transversals.Octant.Strip.inside
#print axioms EpsNets3D.Transversals.Octant.Strip.mirror
#print axioms EpsNets3D.Transversals.Octant.Strip.left
#print axioms EpsNets3D.Transversals.Octant.Strip.right
#print axioms EpsNets3D.Transversals.Octant.Strip.single

-- 模块 · Octant/Interval
#print axioms EpsNets3D.Transversals.Octant.striped

-- 模块 · Octant/Cost
#print axioms EpsNets3D.Transversals.Octant.strips

#check EpsNets3D.Transversals.TreePack.packing
#check EpsNets3D.Transversals.Raffle.mixed
#check EpsNets3D.Transversals.Raffle.Groups.net
#check EpsNets3D.Transversals.Octant.packing
#check EpsNets3D.Transversals.Octant.strips

-- 模块 · TimeGrid/Increment
#print axioms EpsNets3D.Transversals.TimeGrid.start_mono
#print axioms EpsNets3D.Transversals.TimeGrid.start_zero
#print axioms EpsNets3D.Transversals.TimeGrid.start_next
#print axioms EpsNets3D.Transversals.TimeGrid.line_mul
#print axioms EpsNets3D.Transversals.TimeGrid.Increment.ceiling
#print axioms EpsNets3D.Transversals.TimeGrid.Increment.floor
#print axioms EpsNets3D.Transversals.TimeGrid.Increment.top
#print axioms EpsNets3D.Transversals.TimeGrid.Increment.tile
#print axioms EpsNets3D.Transversals.TimeGrid.Increment.sum_lines

-- 模块 · TimeGrid/Energy
#print axioms EpsNets3D.Transversals.TimeGrid.variance
#print axioms EpsNets3D.Transversals.TimeGrid.Increment.gain

-- 模块 · TimeGrid/Level
#print axioms EpsNets3D.Transversals.TimeGrid.level_nonneg
#print axioms EpsNets3D.Transversals.TimeGrid.value_step
#print axioms EpsNets3D.Transversals.TimeGrid.blocks
#print axioms EpsNets3D.Transversals.TimeGrid.level_step
#print axioms EpsNets3D.Transversals.TimeGrid.level_ceiling

-- 模块 · TimeGrid/Choose
#print axioms EpsNets3D.Transversals.TimeGrid.accumulate
#print axioms EpsNets3D.Transversals.TimeGrid.accumulate_strict
#print axioms EpsNets3D.Transversals.TimeGrid.choose_scale

-- 模块 · TimeGrid/Fragment
#print axioms EpsNets3D.Transversals.TimeGrid.Good.fragment
#print axioms EpsNets3D.Transversals.TimeGrid.rounded

-- 模块 · TimeGrid/Approx
#print axioms EpsNets3D.Transversals.TimeGrid.loss_pos
#print axioms EpsNets3D.Transversals.TimeGrid.Good.lower
#print axioms EpsNets3D.Transversals.TimeGrid.Good.approx

-- 模块 · TimeGrid/Slow
#print axioms EpsNets3D.Transversals.TimeGrid.slow_le
#print axioms EpsNets3D.Transversals.TimeGrid.slow_self
#print axioms EpsNets3D.Transversals.TimeGrid.minimum
#print axioms EpsNets3D.Transversals.TimeGrid.transport
#print axioms EpsNets3D.Transversals.TimeGrid.Surface.slide

-- 模块 · TimeGrid/Damped
#print axioms EpsNets3D.Transversals.TimeGrid.Surface.damped
#print axioms EpsNets3D.Transversals.TimeGrid.balance
#print axioms EpsNets3D.Transversals.TimeGrid.Surface.costs

-- 模块 · TimeGrid/Marks
#print axioms EpsNets3D.Transversals.TimeGrid.Marks.restrict
#print axioms EpsNets3D.Transversals.TimeGrid.Sparse.restrict
#print axioms EpsNets3D.Transversals.TimeGrid.Marks.jump
#print axioms EpsNets3D.Transversals.TimeGrid.Marks.kept

-- 模块 · TimeGrid/Gap
#print axioms EpsNets3D.Transversals.TimeGrid.gap_sum
#print axioms EpsNets3D.Transversals.TimeGrid.Marks.lost_bound

-- 模块 · TimeGrid/Steep
#print axioms EpsNets3D.Transversals.TimeGrid.Marks.traces
#print axioms EpsNets3D.Transversals.TimeGrid.Marks.cross
#print axioms EpsNets3D.Transversals.TimeGrid.Step.close

-- 模块 · TimeGrid/Cluster
#print axioms EpsNets3D.Transversals.TimeGrid.Marks.near
#print axioms EpsNets3D.Transversals.TimeGrid.Marks.cluster

-- 模块 · TimeGrid/Sparse
#print axioms EpsNets3D.Transversals.TimeGrid.Sparse.small
#print axioms EpsNets3D.Transversals.TimeGrid.Marks.two_windows

-- 模块 · TimeGrid/Exception
#print axioms EpsNets3D.Transversals.TimeGrid.Step.allow
#print axioms EpsNets3D.Transversals.TimeGrid.Step.match_all
#print axioms EpsNets3D.Transversals.TimeGrid.Step.match_flat

-- 模块 · TimeGrid/Clean
#print axioms EpsNets3D.Transversals.TimeGrid.Marks.local_kept
#print axioms EpsNets3D.Transversals.TimeGrid.Marks.blocked
#print axioms EpsNets3D.Transversals.TimeGrid.Marks.clean

-- 模块 · TimeGrid/Bands
#print axioms EpsNets3D.Transversals.TimeGrid.natural_levels
#print axioms EpsNets3D.Transversals.TimeGrid.Spaced.count
#print axioms EpsNets3D.Transversals.TimeGrid.Step.exception_cost

-- 模块 · TimeGrid/Count
#print axioms EpsNets3D.Transversals.TimeGrid.transpose
#print axioms EpsNets3D.Transversals.TimeGrid.Step.row_count
#print axioms EpsNets3D.Transversals.TimeGrid.Step.band_count
#print axioms EpsNets3D.Transversals.TimeGrid.Step.charged

-- 模块 · TimeGrid/Schedule
#print axioms EpsNets3D.Transversals.TimeGrid.Schedule.branches
#print axioms EpsNets3D.Transversals.TimeGrid.Schedule.layers
#print axioms EpsNets3D.Transversals.TimeGrid.Schedule.step
#print axioms EpsNets3D.Transversals.TimeGrid.Schedule.sum
#print axioms EpsNets3D.Transversals.TimeGrid.Schedule.normalize

-- 模块 · TimeGrid/Time
#print axioms EpsNets3D.Transversals.TimeGrid.time

-- 模块 · TimeGrid/Local
#print axioms EpsNets3D.Transversals.TimeGrid.upper_coarse
#print axioms EpsNets3D.Transversals.TimeGrid.exceptional_net

-- 模块 · TimeGrid/Batch
#print axioms EpsNets3D.Transversals.TimeGrid.Split.remainder
#print axioms EpsNets3D.Transversals.TimeGrid.Split.one

-- 模块 · TimeGrid/Budget
#print axioms EpsNets3D.Transversals.TimeGrid.Budget.mono
#print axioms EpsNets3D.Transversals.TimeGrid.Budget.empty
#print axioms EpsNets3D.Transversals.TimeGrid.Budget.union
#print axioms EpsNets3D.Transversals.TimeGrid.Budget.collect
#print axioms EpsNets3D.Transversals.TimeGrid.Budget.constant
#print axioms EpsNets3D.Transversals.TimeGrid.increase

-- 模块 · TimeGrid/Integral
#print axioms EpsNets3D.Transversals.TimeGrid.Split.bill
#print axioms EpsNets3D.Transversals.TimeGrid.integral

#check EpsNets3D.Transversals.TimeGrid.time
#check EpsNets3D.Transversals.TimeGrid.integral

-- 模块 · Cross/Part
#print axioms EpsNets3D.Transversals.Cross.mem
#print axioms EpsNets3D.Transversals.Cross.here
#print axioms EpsNets3D.Transversals.Cross.sub
#print axioms EpsNets3D.Transversals.Cross.pos
#print axioms EpsNets3D.Transversals.Cross.same
#print axioms EpsNets3D.Transversals.Cross.refine
#print axioms EpsNets3D.Transversals.Cross.inside
#print axioms EpsNets3D.Transversals.Cross.nested
#print axioms EpsNets3D.Transversals.Cross.swap
#print axioms EpsNets3D.Transversals.Cross.distribute
#print axioms EpsNets3D.Transversals.Cross.units

-- 模块 · Cross/Ratio
#print axioms EpsNets3D.Transversals.Cross.exchange
#print axioms EpsNets3D.Transversals.Cross.one_class
#print axioms EpsNets3D.Transversals.Cross.average
#print axioms EpsNets3D.Transversals.Cross.localise
#print axioms EpsNets3D.Transversals.Cross.split_cost

-- 模块 · Cross/Double
#print axioms EpsNets3D.Transversals.Cross.cross_cost
#print axioms EpsNets3D.Transversals.Cross.markov

-- 模块 · Cross/Grid
#print axioms EpsNets3D.Transversals.Cross.box_eq
#print axioms EpsNets3D.Transversals.Cross.Grid.rows
#print axioms EpsNets3D.Transversals.Cross.Grid.cols
#print axioms EpsNets3D.Transversals.Cross.Grid.number
#print axioms EpsNets3D.Transversals.Cross.Grid.meet

-- 模块 · Cross/Logs
#print axioms EpsNets3D.Transversals.Cross.positive
#print axioms EpsNets3D.Transversals.Cross.lower
#print axioms EpsNets3D.Transversals.Cross.Grid.up
#print axioms EpsNets3D.Transversals.Cross.Grid.down
#print axioms EpsNets3D.Transversals.Cross.along
#print axioms EpsNets3D.Transversals.Cross.four

-- 模块 · Cross/Most
#print axioms EpsNets3D.Transversals.Cross.failure
#print axioms EpsNets3D.Transversals.Cross.Most.mono
#print axioms EpsNets3D.Transversals.Cross.Most.all
#print axioms EpsNets3D.Transversals.Cross.Most.both
#print axioms EpsNets3D.Transversals.Cross.Most.each

-- 模块 · Cross/Rare
#print axioms EpsNets3D.Transversals.Cross.Grid.slope
#print axioms EpsNets3D.Transversals.Cross.Grid.corner

-- 模块 · Cross/Steady
#print axioms EpsNets3D.Transversals.Cross.Most.steps
#print axioms EpsNets3D.Transversals.Cross.cap_in
#print axioms EpsNets3D.Transversals.Cross.cap_inc
#print axioms EpsNets3D.Transversals.Cross.cap_diff
#print axioms EpsNets3D.Transversals.Cross.view_eq
#print axioms EpsNets3D.Transversals.Cross.Grid.steady

-- 模块 · Cross/Ranks
#print axioms EpsNets3D.Transversals.Cross.per_class
#print axioms EpsNets3D.Transversals.Cross.ranks

-- 模块 · Cross/Dense
#print axioms EpsNets3D.Transversals.Cross.split_limit
#print axioms EpsNets3D.Transversals.Cross.conditional

-- 模块 · Cross/Mesh
#print axioms EpsNets3D.Transversals.Cross.Mesh.meet
#print axioms EpsNets3D.Transversals.Cross.Mesh.vert
#print axioms EpsNets3D.Transversals.Cross.Mesh.hor

-- 模块 · Cross/Typical
#print axioms EpsNets3D.Transversals.Cross.Mesh.visible
#print axioms EpsNets3D.Transversals.Cross.Mesh.usual

-- 模块 · Cross/Keep
#print axioms EpsNets3D.Transversals.Cross.few
#print axioms EpsNets3D.Transversals.Cross.kept_in
#print axioms EpsNets3D.Transversals.Cross.retain

-- 模块 · Cross/Walk
#print axioms EpsNets3D.Transversals.Cross.Walk.weight
#print axioms EpsNets3D.Transversals.Cross.Walk.agreement
#print axioms EpsNets3D.Transversals.Cross.diagonal

-- 模块 · Cross/Mark
#print axioms EpsNets3D.Transversals.Cross.safe_law
#print axioms EpsNets3D.Transversals.Cross.Walk.mark

-- 模块 · Cross/Family
#print axioms EpsNets3D.Transversals.Cross.retain_count
#print axioms EpsNets3D.Transversals.Cross.Family.batch

-- 模块 · Cross/Regime
#print axioms EpsNets3D.Transversals.Cross.Regime.pos
#print axioms EpsNets3D.Transversals.Cross.Regime.small
#print axioms EpsNets3D.Transversals.Cross.Regime.local
#print axioms EpsNets3D.Transversals.Cross.Regime.outside

-- 模块 · Cross/Integrated
#print axioms EpsNets3D.Transversals.Cross.integrated

#check EpsNets3D.Transversals.Cross.Grid.steady
#check EpsNets3D.Transversals.Cross.Mesh.usual
#check EpsNets3D.Transversals.Cross.integrated

-- 模块 · BandCover/Labels
#print axioms EpsNets3D.Transversals.BandCover.in_band
#print axioms EpsNets3D.Transversals.BandCover.index
#print axioms EpsNets3D.Transversals.BandCover.finite
#print axioms EpsNets3D.Transversals.BandCover.combine

-- 模块 · BandCover/Costs
#print axioms EpsNets3D.Transversals.BandCover.weight
#print axioms EpsNets3D.Transversals.BandCover.costs

-- 模块 · BandCover/Actual
#print axioms EpsNets3D.Transversals.BandCover.trace_in
#print axioms EpsNets3D.Transversals.BandCover.trace_card
#print axioms EpsNets3D.Transversals.BandCover.compare

-- 模块 · BandCover/Transfer
#print axioms EpsNets3D.Transversals.BandCover.actual
#print axioms EpsNets3D.Transversals.BandCover.transfer

-- 模块 · CurveOrder/Relation
#print axioms EpsNets3D.Transversals.CurveOrder.mono_degree
#print axioms EpsNets3D.Transversals.CurveOrder.degree
#print axioms EpsNets3D.Transversals.CurveOrder.relation

-- 模块 · CurveOrder/Perturb
#print axioms EpsNets3D.Transversals.CurveOrder.at_combo
#print axioms EpsNets3D.Transversals.CurveOrder.coefficients
#print axioms EpsNets3D.Transversals.CurveOrder.populated
#print axioms EpsNets3D.Transversals.CurveOrder.perturb

-- 模块 · CurveOrder/Select
#print axioms EpsNets3D.Transversals.CurveOrder.select

-- 模块 · CurveOrder/Meet
#print axioms EpsNets3D.Transversals.CurveOrder.meet

-- 模块 · CurveOrder/Branch
#print axioms EpsNets3D.Transversals.CurveOrder.margin
#print axioms EpsNets3D.Transversals.CurveOrder.Branch.margin

-- 模块 · CurveOrder/Signs
#print axioms EpsNets3D.Transversals.CurveOrder.accept
#print axioms EpsNets3D.Transversals.CurveOrder.reject
#print axioms EpsNets3D.Transversals.CurveOrder.drop
#print axioms EpsNets3D.Transversals.CurveOrder.middle

-- 模块 · CurveOrder/Place
#print axioms EpsNets3D.Transversals.CurveOrder.place

-- 模块 · CurveOrder/Crossing
#print axioms EpsNets3D.Transversals.CurveOrder.crossing

-- 模块 · CurveOrder/Short
#print axioms EpsNets3D.Transversals.CurveOrder.short

-- 模块 · CurveOrder/Tree
#print axioms EpsNets3D.Transversals.CurveOrder.in_piece
#print axioms EpsNets3D.Transversals.CurveOrder.Supports.restrict
#print axioms EpsNets3D.Transversals.CurveOrder.Supports.tree
#print axioms EpsNets3D.Transversals.CurveOrder.path

-- 模块 · Occurrences/Charge
#print axioms EpsNets3D.Transversals.Occurrences.incident
#print axioms EpsNets3D.Transversals.Occurrences.counting
#print axioms EpsNets3D.Transversals.Occurrences.bill
#print axioms EpsNets3D.Transversals.Occurrences.count
#print axioms EpsNets3D.Transversals.Occurrences.charge

-- 模块 · Occurrences/Groups
#print axioms EpsNets3D.Transversals.Occurrences.member
#print axioms EpsNets3D.Transversals.Occurrences.repair_pos
#print axioms EpsNets3D.Transversals.Occurrences.factor_pos
#print axioms EpsNets3D.Transversals.Occurrences.overhead_pos
#print axioms EpsNets3D.Transversals.Occurrences.groups

-- 模块 · ShortWindows/Labels
#print axioms EpsNets3D.Transversals.ShortWindows.in_strip
#print axioms EpsNets3D.Transversals.ShortWindows.ahead
#print axioms EpsNets3D.Transversals.ShortWindows.within
#print axioms EpsNets3D.Transversals.ShortWindows.reaches

-- 模块 · ShortWindows/Bill
#print axioms EpsNets3D.Transversals.ShortWindows.capacity
#print axioms EpsNets3D.Transversals.ShortWindows.tariff_pos
#print axioms EpsNets3D.Transversals.ShortWindows.pay
#print axioms EpsNets3D.Transversals.ShortWindows.bound

-- 模块 · ShortWindows/Placement
#print axioms EpsNets3D.Transversals.ShortWindows.witness

-- 模块 · ShortWindows/Slack
#print axioms EpsNets3D.Transversals.ShortWindows.slack_pos
#print axioms EpsNets3D.Transversals.ShortWindows.discount
#print axioms EpsNets3D.Transversals.ShortWindows.Placement.pieces
#print axioms EpsNets3D.Transversals.ShortWindows.Placement.works

-- 模块 · ShortWindows/Net
#print axioms EpsNets3D.Transversals.ShortWindows.rate_pos
#print axioms EpsNets3D.Transversals.ShortWindows.Placement.cover
#print axioms EpsNets3D.Transversals.ShortWindows.Placement.windows

-- 模块 · ShortWindows/Few
#print axioms EpsNets3D.Transversals.ShortWindows.single
#print axioms EpsNets3D.Transversals.ShortWindows.few_times

-- 模块 · ShortWindows/Late
#print axioms EpsNets3D.Transversals.ShortWindows.late

#check EpsNets3D.Transversals.BandCover.transfer
#check EpsNets3D.Transversals.CurveOrder.short
#check EpsNets3D.Transversals.ShortWindows.Placement.windows
#check EpsNets3D.Transversals.ShortWindows.late

-- 模块 · Adaptive/Scales
#print axioms EpsNets3D.Transversals.Adaptive.geometric
#print axioms EpsNets3D.Transversals.Adaptive.early
#print axioms EpsNets3D.Transversals.Adaptive.middle

-- 模块 · Adaptive/Charge
#print axioms EpsNets3D.Transversals.Adaptive.sum_fee
#print axioms EpsNets3D.Transversals.Adaptive.economical

-- 模块 · Adaptive/Choice
#print axioms EpsNets3D.Transversals.Adaptive.large
#print axioms EpsNets3D.Transversals.Adaptive.cheap

-- 模块 · Occurrences/Uniform
#print axioms EpsNets3D.Transversals.Occurrences.positive
#print axioms EpsNets3D.Transversals.Occurrences.uniform
#print axioms EpsNets3D.Transversals.Occurrences.alone

-- 模块 · Adaptive/Grouped
#print axioms EpsNets3D.Transversals.Adaptive.price_pos
#print axioms EpsNets3D.Transversals.Adaptive.Dense.fit
#print axioms EpsNets3D.Transversals.Adaptive.local_group
#print axioms EpsNets3D.Transversals.Adaptive.combined

-- 模块 · Drops/Depth
#print axioms EpsNets3D.Transversals.Drops.short
#print axioms EpsNets3D.Transversals.Drops.count

-- 模块 · Drops/Collapse
#print axioms EpsNets3D.Transversals.Drops.shrink
#print axioms EpsNets3D.Transversals.Drops.escape
#print axioms EpsNets3D.Transversals.Drops.neighbors

-- 模块 · Occurrences/Largest
#print axioms EpsNets3D.Transversals.Occurrences.largest

-- 模块 · BandCover/Pieces
#print axioms EpsNets3D.Transversals.BandCover.meets
#print axioms EpsNets3D.Transversals.BandCover.pigeonhole
#print axioms EpsNets3D.Transversals.BandCover.components
#print axioms EpsNets3D.Transversals.BandCover.split

-- 模块 · BandCover/Fractions
#print axioms EpsNets3D.Transversals.BandCover.three
#print axioms EpsNets3D.Transversals.BandCover.two

-- 模块 · Ladder/Step
#print axioms EpsNets3D.Transversals.Ladder.positive
#print axioms EpsNets3D.Transversals.Ladder.add
#print axioms EpsNets3D.Transversals.Ladder.next
#print axioms EpsNets3D.Transversals.Ladder.many
#print axioms EpsNets3D.Transversals.Ladder.moves
#print axioms EpsNets3D.Transversals.Ladder.cell
#print axioms EpsNets3D.Transversals.Ladder.at_edge
#print axioms EpsNets3D.Transversals.Ladder.low
#print axioms EpsNets3D.Transversals.Ladder.high
#print axioms EpsNets3D.Transversals.Ladder.increasing
#print axioms EpsNets3D.Transversals.Ladder.distance

-- 模块 · Ladder/Align
#print axioms EpsNets3D.Transversals.Ladder.shift
#print axioms EpsNets3D.Transversals.Ladder.edge_step
#print axioms EpsNets3D.Transversals.Ladder.align
#print axioms EpsNets3D.Transversals.Ladder.endpoint
#print axioms EpsNets3D.Transversals.Ladder.children

-- 模块 · Ladder/Cover
#print axioms EpsNets3D.Transversals.Ladder.apart
#print axioms EpsNets3D.Transversals.Ladder.cut
#print axioms EpsNets3D.Transversals.Ladder.choose
#print axioms EpsNets3D.Transversals.Ladder.enclosed

-- 模块 · Ladder/Nested
#print axioms EpsNets3D.Transversals.Ladder.nested_le
#print axioms EpsNets3D.Transversals.Ladder.nested
#print axioms EpsNets3D.Transversals.Ladder.branching
#print axioms EpsNets3D.Transversals.Ladder.lines

-- 模块 · Ladder/Mesh
#print axioms EpsNets3D.Transversals.Ladder.grid
#print axioms EpsNets3D.Transversals.Ladder.mesh

-- 模块 · Ladder/Frequency
#print axioms EpsNets3D.Transversals.Ladder.member
#print axioms EpsNets3D.Transversals.Ladder.along
#print axioms EpsNets3D.Transversals.Ladder.coincide
#print axioms EpsNets3D.Transversals.Ladder.incident
#print axioms EpsNets3D.Transversals.Ladder.losses

-- 模块 · Shell/Height
#print axioms EpsNets3D.Transversals.Shell.wide
#print axioms EpsNets3D.Transversals.Shell.across
#print axioms EpsNets3D.Transversals.Shell.below
#print axioms EpsNets3D.Transversals.Shell.base
#print axioms EpsNets3D.Transversals.Shell.large
#print axioms EpsNets3D.Transversals.Shell.bounds

-- 模块 · Shell/Axis
#print axioms EpsNets3D.Transversals.Shell.stretch
#print axioms EpsNets3D.Transversals.Shell.growing
#print axioms EpsNets3D.Transversals.Shell.double
#print axioms EpsNets3D.Transversals.Shell.clock
#print axioms EpsNets3D.Transversals.Shell.short
#print axioms EpsNets3D.Transversals.Shell.mesh
#print axioms EpsNets3D.Transversals.Shell.fine
#print axioms EpsNets3D.Transversals.Shell.distant

-- 模块 · Shell/Score
#print axioms EpsNets3D.Transversals.Shell.scaled
#print axioms EpsNets3D.Transversals.Shell.size_pos
#print axioms EpsNets3D.Transversals.Shell.decreasing
#print axioms EpsNets3D.Transversals.Shell.small_score
#print axioms EpsNets3D.Transversals.Shell.safe
#print axioms EpsNets3D.Transversals.Shell.close_by
#print axioms EpsNets3D.Transversals.Shell.floor_gap

-- 模块 · Shell/Interior
#print axioms EpsNets3D.Transversals.Shell.Interior.contains
#print axioms EpsNets3D.Transversals.Shell.Interior.coarse
#print axioms EpsNets3D.Transversals.Shell.side
#print axioms EpsNets3D.Transversals.Shell.Interior.vertical
#print axioms EpsNets3D.Transversals.Shell.Interior.horizontal

-- 模块 · Shell/Walk
#print axioms EpsNets3D.Transversals.Shell.align
#print axioms EpsNets3D.Transversals.Shell.Aligned.inner_part
#print axioms EpsNets3D.Transversals.Shell.Aligned.common
#print axioms EpsNets3D.Transversals.Shell.block_qty
#print axioms EpsNets3D.Transversals.Shell.walk

-- 模块 · Shell/Keys
#print axioms EpsNets3D.Transversals.Shell.pool_in
#print axioms EpsNets3D.Transversals.Shell.key_in
#print axioms EpsNets3D.Transversals.Shell.activated
#print axioms EpsNets3D.Transversals.Shell.incidence

-- 模块 · Shell/Special
#print axioms EpsNets3D.Transversals.Shell.in_parent
#print axioms EpsNets3D.Transversals.Shell.mates
#print axioms EpsNets3D.Transversals.Shell.Special.large
#print axioms EpsNets3D.Transversals.Shell.Special.higher

-- 模块 · Shell/Merit
#print axioms EpsNets3D.Transversals.Shell.Special.good
#print axioms EpsNets3D.Transversals.Shell.minimum

-- 模块 · Shell/Cluster
#print axioms EpsNets3D.Transversals.Shell.block_width
#print axioms EpsNets3D.Transversals.Shell.cluster

-- 模块 · Shell/Chosen
#print axioms EpsNets3D.Transversals.Shell.Chosen.one
#print axioms EpsNets3D.Transversals.Shell.dense
#print axioms EpsNets3D.Transversals.Shell.narrow

-- 模块 · Shell/SpecialCost
#print axioms EpsNets3D.Transversals.Shell.special

-- 模块 · Shell/Few
#print axioms EpsNets3D.Transversals.Shell.few
#print axioms EpsNets3D.Transversals.Shell.irregular

-- 模块 · Shell/Regular
#print axioms EpsNets3D.Transversals.Shell.regular

-- 模块 · Shell/Combined
#print axioms EpsNets3D.Transversals.Shell.aligned_cost

-- 模块 · Shell/Late
#print axioms EpsNets3D.Transversals.Shell.late

#check EpsNets3D.Transversals.Ladder.choose
#check EpsNets3D.Transversals.Drops.neighbors
#check EpsNets3D.Transversals.Adaptive.combined
#check EpsNets3D.Transversals.Shell.special
#check EpsNets3D.Transversals.Shell.late

-- 模块 · Pockets/Minimal
#print axioms EpsNets3D.Transversals.Pockets.select
#print axioms EpsNets3D.Transversals.Pockets.Minimal.eq_of_sub
#print axioms EpsNets3D.Transversals.Pockets.Minimal.separate

-- 模块 · Pockets/Reach
#print axioms EpsNets3D.Transversals.Pockets.mem
#print axioms EpsNets3D.Transversals.Pockets.sub
#print axioms EpsNets3D.Transversals.Pockets.own
#print axioms EpsNets3D.Transversals.Pockets.top
#print axioms EpsNets3D.Transversals.Pockets.hit

-- 模块 · Pockets/Bound
#print axioms EpsNets3D.Transversals.Pockets.disjoint
#print axioms EpsNets3D.Transversals.Pockets.lower
#print axioms EpsNets3D.Transversals.Pockets.cap
#print axioms EpsNets3D.Transversals.Pockets.total

-- 模块 · Octant/Hull
#print axioms EpsNets3D.Transversals.Octant.hull_sub
#print axioms EpsNets3D.Transversals.Octant.hull_strip
#print axioms EpsNets3D.Transversals.Octant.envelopes

-- 模块 · Pockets/Selection
#print axioms EpsNets3D.Transversals.Pockets.net

-- 模块 · Shell/Tiers
#print axioms EpsNets3D.Transversals.Shell.chain
#print axioms EpsNets3D.Transversals.Shell.floor_pos
#print axioms EpsNets3D.Transversals.Shell.lower
#print axioms EpsNets3D.Transversals.Shell.tier_upper
#print axioms EpsNets3D.Transversals.Shell.tier_bound
#print axioms EpsNets3D.Transversals.Shell.room.up
#print axioms EpsNets3D.Transversals.Shell.Interior.initial

-- 模块 · Shell/Span
#print axioms EpsNets3D.Transversals.Shell.Span.shrink
#print axioms EpsNets3D.Transversals.Shell.finish_le
#print axioms EpsNets3D.Transversals.Shell.remains
#print axioms EpsNets3D.Transversals.Shell.near
#print axioms EpsNets3D.Transversals.Shell.envelope

-- 模块 · Shell/Phase
#print axioms EpsNets3D.Transversals.Shell.start_le
#print axioms EpsNets3D.Transversals.Shell.initial_sub
#print axioms EpsNets3D.Transversals.Shell.initial_room
#print axioms EpsNets3D.Transversals.Shell.transition

-- 模块 · Shell/Early
#print axioms EpsNets3D.Transversals.Shell.early

-- 模块 · Shell/Gate
#print axioms EpsNets3D.Transversals.Shell.gate
#print axioms EpsNets3D.Transversals.Shell.Gate.unique
#print axioms EpsNets3D.Transversals.Shell.Gate.move
#print axioms EpsNets3D.Transversals.Shell.Gate.encloses
#print axioms EpsNets3D.Transversals.Shell.Interior.restrict

-- 模块 · Shell/Crossing
#print axioms EpsNets3D.Transversals.Shell.Gate.active
#print axioms EpsNets3D.Transversals.Shell.share

-- 模块 · TimeGrid/Assignment
#print axioms EpsNets3D.Transversals.TimeGrid.query
#print axioms EpsNets3D.Transversals.TimeGrid.occupied
#print axioms EpsNets3D.Transversals.TimeGrid.Budget.byKey

-- 模块 · Shell/Tariff
#print axioms EpsNets3D.Transversals.Shell.nonnegative

-- 模块 · Shell/Restart
#print axioms EpsNets3D.Transversals.Shell.restart

-- 模块 · Shell/Stages
#print axioms EpsNets3D.Transversals.Shell.stages

-- 模块 · Shell/InteriorCost
#print axioms EpsNets3D.Transversals.Shell.inside_cost

#check EpsNets3D.Transversals.Pockets.net
#check EpsNets3D.Transversals.Shell.restart
#check EpsNets3D.Transversals.Shell.inside_cost

-- 模块 · Rim/Offset
#print axioms EpsNets3D.Transversals.Rim.count_pos
#print axioms EpsNets3D.Transversals.Rim.change
#print axioms EpsNets3D.Transversals.Rim.lift
#print axioms EpsNets3D.Transversals.Rim.Gap.high
#print axioms EpsNets3D.Transversals.Rim.locate

-- 模块 · Rim/Query
#print axioms EpsNets3D.Transversals.Rim.lag
#print axioms EpsNets3D.Transversals.Rim.query_drops

-- 模块 · Rim/Paths
#print axioms EpsNets3D.Transversals.Rim.Link.above
#print axioms EpsNets3D.Transversals.Rim.Link.share
#print axioms EpsNets3D.Transversals.Rim.Link.before
#print axioms EpsNets3D.Transversals.Rim.route_paths

-- 模块 · Rim/Neighbors
#print axioms EpsNets3D.Transversals.Rim.adjacent
#print axioms EpsNets3D.Transversals.Rim.cost

-- 模块 · Rim/Ordered
#print axioms EpsNets3D.Transversals.Rim.tree
#print axioms EpsNets3D.Transversals.Rim.marked

-- 模块 · Rim/Net
#print axioms EpsNets3D.Transversals.Rim.net

-- 模块 · Rim/Column
#print axioms EpsNets3D.Transversals.Rim.column

-- 模块 · Rim/Boundary
#print axioms EpsNets3D.Transversals.Rim.choices_pos
#print axioms EpsNets3D.Transversals.Rim.boundary

-- 模块 · Rim/Total
#print axioms EpsNets3D.Transversals.Rim.total

#check EpsNets3D.Transversals.Rim.total
#check EpsNets3D.Transversals.Rim.boundary
#check EpsNets3D.Transversals.Rim.cost

-- 模块 · PowerSlice/Trim
#print axioms EpsNets3D.Transversals.PowerSlice.edge_count
#print axioms EpsNets3D.Transversals.PowerSlice.prior
#print axioms EpsNets3D.Transversals.PowerSlice.after
#print axioms EpsNets3D.Transversals.PowerSlice.inner

-- 模块 · PowerSlice/Design
#print axioms EpsNets3D.Transversals.PowerSlice.Fit.pos
#print axioms EpsNets3D.Transversals.PowerSlice.Fit.depth_pos
#print axioms EpsNets3D.Transversals.PowerSlice.Fit.shrink

-- 模块 · PowerSlice/Unit
#print axioms EpsNets3D.Transversals.PowerSlice.width_pos
#print axioms EpsNets3D.Transversals.PowerSlice.unit
#print axioms EpsNets3D.Transversals.PowerSlice.bins
#print axioms EpsNets3D.Transversals.PowerSlice.two_cells

-- 模块 · PowerSlice/Chart
#print axioms EpsNets3D.Transversals.PowerSlice.Chart.shrink
#print axioms EpsNets3D.Transversals.PowerSlice.Chart.supports
#print axioms EpsNets3D.Transversals.PowerSlice.time_exists
#print axioms EpsNets3D.Transversals.PowerSlice.assign

-- 模块 · PowerSlice/Prefix
#print axioms EpsNets3D.Transversals.PowerSlice.prefixes
#print axioms EpsNets3D.Transversals.PowerSlice.winner

-- 模块 · PowerSlice/Near
#print axioms EpsNets3D.Transversals.PowerSlice.nearby

-- 模块 · PowerSlice/Stable
#print axioms EpsNets3D.Transversals.PowerSlice.stable

-- 模块 · PowerSlice/Exhaust
#print axioms EpsNets3D.Transversals.PowerSlice.exhaust

-- 模块 · PowerSlice/Collate
#print axioms EpsNets3D.Transversals.PowerSlice.branch_nonempty
#print axioms EpsNets3D.Transversals.PowerSlice.collate

#check EpsNets3D.Transversals.PowerSlice.collate
#check EpsNets3D.Transversals.PowerSlice.prefixes
#check EpsNets3D.Transversals.PowerSlice.exhaust

-- 模块 · Vander/Matrix
#print axioms EpsNets3D.Transversals.Vander.inject
#print axioms EpsNets3D.Transversals.Vander.segment
#print axioms EpsNets3D.Transversals.Vander.undo
#print axioms EpsNets3D.Transversals.Vander.expansion
#print axioms EpsNets3D.Transversals.Vander.recover

-- 模块 · Vander/Growth
#print axioms EpsNets3D.Transversals.Vander.size_nonneg
#print axioms EpsNets3D.Transversals.Vander.row
#print axioms EpsNets3D.Transversals.Vander.length
#print axioms EpsNets3D.Transversals.Vander.lower
#print axioms EpsNets3D.Transversals.Vander.pos
#print axioms EpsNets3D.Transversals.Vander.Growth.nonneg
#print axioms EpsNets3D.Transversals.Vander.Growth.positive
#print axioms EpsNets3D.Transversals.Vander.Growth.coeff_zero
#print axioms EpsNets3D.Transversals.Vander.Growth.control

-- 模块 · Vander/Lead
#print axioms EpsNets3D.Transversals.Vander.Active.has
#print axioms EpsNets3D.Transversals.Vander.Growth.off
#print axioms EpsNets3D.Transversals.Vander.Growth.total
#print axioms EpsNets3D.Transversals.Vander.Growth.leading

-- 模块 · Vander/Corner
#print axioms EpsNets3D.Transversals.Vander.dilute
#print axioms EpsNets3D.Transversals.Vander.frac_pos
#print axioms EpsNets3D.Transversals.Vander.frac_le
#print axioms EpsNets3D.Transversals.Vander.Growth.corner

-- 模块 · Vander/Increment
#print axioms EpsNets3D.Transversals.Vander.front_eval
#print axioms EpsNets3D.Transversals.Vander.back_eval
#print axioms EpsNets3D.Transversals.Vander.front_growth
#print axioms EpsNets3D.Transversals.Vander.back_growth

-- 模块 · Vander/Line
#print axioms EpsNets3D.Transversals.Vander.Active.slope_pos
#print axioms EpsNets3D.Transversals.Vander.Active.log_term
#print axioms EpsNets3D.Transversals.Vander.Active.on_line
#print axioms EpsNets3D.Transversals.Vander.weight_mono
#print axioms EpsNets3D.Transversals.Vander.Active.close
#print axioms EpsNets3D.Transversals.Vander.between

-- 模块 · Vander/Compare
#print axioms EpsNets3D.Transversals.Vander.pair
#print axioms EpsNets3D.Transversals.Vander.compare
#print axioms EpsNets3D.Transversals.Vander.outside
#print axioms EpsNets3D.Transversals.Vander.inside

-- 模块 · Vander/Scale
#print axioms EpsNets3D.Transversals.Vander.log_two
#print axioms EpsNets3D.Transversals.Vander.thicken
#print axioms EpsNets3D.Transversals.Vander.pace_pos
#print axioms EpsNets3D.Transversals.Vander.warp_anti
#print axioms EpsNets3D.Transversals.Vander.height
#print axioms EpsNets3D.Transversals.Vander.brackets
#print axioms EpsNets3D.Transversals.Vander.scale_log

-- 模块 · Vander/Clock
#print axioms EpsNets3D.Transversals.Vander.margin_pos
#print axioms EpsNets3D.Transversals.Vander.speed
#print axioms EpsNets3D.Transversals.Vander.slow
#print axioms EpsNets3D.Transversals.Vander.separated

-- 模块 · Vander/Sandwich
#print axioms EpsNets3D.Transversals.Vander.ceiling
#print axioms EpsNets3D.Transversals.Vander.strict
#print axioms EpsNets3D.Transversals.Vander.safe

-- 模块 · Vander/Diameter
#print axioms EpsNets3D.Transversals.Vander.Spread.sub
#print axioms EpsNets3D.Transversals.Vander.Spread.reflect
#print axioms EpsNets3D.Transversals.Vander.monotone
#print axioms EpsNets3D.Transversals.Vander.diameter

-- 模块 · Vander/Panel
#print axioms EpsNets3D.Transversals.Vander.Panel.turns
#print axioms EpsNets3D.Transversals.Vander.Panel.covers.turn
#print axioms EpsNets3D.Transversals.Vander.Panel.covers.sub
#print axioms EpsNets3D.Transversals.Vander.Panel.agrees
#print axioms EpsNets3D.Transversals.Vander.Panel.support
#print axioms EpsNets3D.Transversals.Vander.Panel.below

-- 模块 · Vander/Origin
#print axioms EpsNets3D.Transversals.Vander.Origin.first
#print axioms EpsNets3D.Transversals.Vander.Origin.second
#print axioms EpsNets3D.Transversals.Vander.Origin.test
#print axioms EpsNets3D.Transversals.Vander.Tail.xpos
#print axioms EpsNets3D.Transversals.Vander.Tail.ypos
#print axioms EpsNets3D.Transversals.Vander.Tail.width
#print axioms EpsNets3D.Transversals.Vander.Tail.height
#print axioms EpsNets3D.Transversals.Vander.Tail.time
#print axioms EpsNets3D.Transversals.Vander.Tail.pair

-- 模块 · Vander/Span
#print axioms EpsNets3D.Transversals.Vander.recover_le
#print axioms EpsNets3D.Transversals.Vander.central
#print axioms EpsNets3D.Transversals.Vander.Tagged.top
#print axioms EpsNets3D.Transversals.Vander.Tagged.delay

-- 模块 · Vander/Chart
#print axioms EpsNets3D.Transversals.Vander.chart

-- 模块 · Vander/Labels
#print axioms EpsNets3D.Transversals.Vander.number
#print axioms EpsNets3D.Transversals.Vander.Region.split

-- 模块 · Vander/Budget
#print axioms EpsNets3D.Transversals.Vander.budget

#check EpsNets3D.Transversals.Vander.Growth.control
#check EpsNets3D.Transversals.Vander.chart
#check EpsNets3D.Transversals.Vander.budget
#check EpsNets3D.Transversals.Vander.safe

-- 模块 · Fan/Order
#print axioms EpsNets3D.Transversals.Fan.fewer
#print axioms EpsNets3D.Transversals.Fan.down
#print axioms EpsNets3D.Transversals.Fan.strict
#print axioms EpsNets3D.Transversals.Fan.leaf
#print axioms EpsNets3D.Transversals.Fan.mono
#print axioms EpsNets3D.Transversals.Fan.out
#print axioms EpsNets3D.Transversals.Fan.equal
#print axioms EpsNets3D.Transversals.Fan.parent
#print axioms EpsNets3D.Transversals.Fan.siblings

-- 模块 · Fan/Cut
#print axioms EpsNets3D.Transversals.Fan.cut
#print axioms EpsNets3D.Transversals.Fan.split

-- 模块 · Fan/Count
#print axioms EpsNets3D.Transversals.Fan.side_sub
#print axioms EpsNets3D.Transversals.Fan.earlier_sub
#print axioms EpsNets3D.Transversals.Fan.side_quantity
#print axioms EpsNets3D.Transversals.Fan.earlier_quantity

-- 模块 · Fan/Origin
#print axioms EpsNets3D.Transversals.Fan.attained
#print axioms EpsNets3D.Transversals.Fan.below
#print axioms EpsNets3D.Transversals.Fan.group_sub
#print axioms EpsNets3D.Transversals.Fan.Split.peak_bounds

-- 模块 · Service/Rate
#print axioms EpsNets3D.Transversals.Service.alternatives
#print axioms EpsNets3D.Transversals.Service.Good.lower
#print axioms EpsNets3D.Transversals.Service.Good.change
#print axioms EpsNets3D.Transversals.Service.Rate.reduce
#print axioms EpsNets3D.Transversals.Service.Rate.union

-- 模块 · Service/Marks
#print axioms EpsNets3D.Transversals.Service.fixed
#print axioms EpsNets3D.Transversals.Service.alternative

-- 模块 · Service/Select
#print axioms EpsNets3D.Transversals.Service.mass2
#print axioms EpsNets3D.Transversals.Service.small
#print axioms EpsNets3D.Transversals.Service.three
#print axioms EpsNets3D.Transversals.Service.five

-- 模块 · Service/Flat
#print axioms EpsNets3D.Transversals.Service.rectangle
#print axioms EpsNets3D.Transversals.Service.Flat.swap
#print axioms EpsNets3D.Transversals.Service.Flat.reflect
#print axioms EpsNets3D.Transversals.Service.flat

-- 模块 · Fan/Positive
#print axioms EpsNets3D.Transversals.Fan.price_nonneg

-- 模块 · Fan/Front
#print axioms EpsNets3D.Transversals.Fan.front

-- 模块 · Fan/Hull
#print axioms EpsNets3D.Transversals.Fan.flat
#print axioms EpsNets3D.Transversals.Fan.Solid.turn

-- 模块 · Fan/Back
#print axioms EpsNets3D.Transversals.Fan.back

-- 模块 · Fan/Corner
#print axioms EpsNets3D.Transversals.Fan.corner
#print axioms EpsNets3D.Transversals.Fan.root

-- 模块 · Fan/Wing
#print axioms EpsNets3D.Transversals.Fan.tail_back
#print axioms EpsNets3D.Transversals.Fan.flat_clear
#print axioms EpsNets3D.Transversals.Fan.flat_full

-- 模块 · Fan/Parts
#print axioms EpsNets3D.Transversals.Fan.wings

-- 模块 · Fan/Panel
#print axioms EpsNets3D.Transversals.Fan.trim
#print axioms EpsNets3D.Transversals.Fan.branch

-- 模块 · Fan/Budget
#print axioms EpsNets3D.Transversals.Fan.wing
#print axioms EpsNets3D.Transversals.Fan.piece

#check EpsNets3D.Transversals.Fan.piece
#check EpsNets3D.Transversals.Fan.wing
#check EpsNets3D.Transversals.Fan.split
#check EpsNets3D.Transversals.Fan.back

-- 模块 · Turns/Roots
#print axioms EpsNets3D.Transversals.Turns.index
#print axioms EpsNets3D.Transversals.Turns.regular
#print axioms EpsNets3D.Transversals.Turns.sign
#print axioms EpsNets3D.Transversals.Turns.direction

-- 模块 · Turns/Axis
#print axioms EpsNets3D.Transversals.Turns.deg
#print axioms EpsNets3D.Transversals.Turns.value
#print axioms EpsNets3D.Transversals.Turns.turns
#print axioms EpsNets3D.Transversals.Turns.choose

-- 模块 · Turns/Cells
#print axioms EpsNets3D.Transversals.Turns.tiles_one
#print axioms EpsNets3D.Transversals.Turns.tiles_count
#print axioms EpsNets3D.Transversals.Turns.select

-- 模块 · Turns/Flat
#print axioms EpsNets3D.Transversals.Turns.Exact.flip
#print axioms EpsNets3D.Transversals.Turns.Exact.horizontal
#print axioms EpsNets3D.Transversals.Turns.Exact.vertical
#print axioms EpsNets3D.Transversals.Turns.only_one
#print axioms EpsNets3D.Transversals.Turns.block
#print axioms EpsNets3D.Transversals.Turns.one

-- 模块 · Turns/Orient
#print axioms EpsNets3D.Transversals.Turns.classify

-- 模块 · Turns/Lift
#print axioms EpsNets3D.Transversals.Turns.evaluate
#print axioms EpsNets3D.Transversals.Turns.strict

-- 模块 · Turns/Full
#print axioms EpsNets3D.Transversals.Turns.direct
#print axioms EpsNets3D.Transversals.Turns.full

-- 模块 · Turns/Integral
#print axioms EpsNets3D.Transversals.Turns.bands
#print axioms EpsNets3D.Transversals.Turns.labelled
#print axioms EpsNets3D.Transversals.Turns.sub_spread
#print axioms EpsNets3D.Transversals.Turns.integral

#check EpsNets3D.Transversals.Turns.strict
#check EpsNets3D.Transversals.Turns.labelled
#check EpsNets3D.Transversals.Turns.integral

-- 模块 · Saving/Block
#print axioms EpsNets3D.Transversals.Saving.Size.base
#print axioms EpsNets3D.Transversals.Saving.Size.nz
#print axioms EpsNets3D.Transversals.Saving.Size.large
#print axioms EpsNets3D.Transversals.Saving.Size.cmp
#print axioms EpsNets3D.Transversals.Saving.Size.pad
#print axioms EpsNets3D.Transversals.Saving.Size.first
#print axioms EpsNets3D.Transversals.Saving.Size.pos
#print axioms EpsNets3D.Transversals.Saving.Size.push
#print axioms EpsNets3D.Transversals.Saving.block_pos
#print axioms EpsNets3D.Transversals.Saving.log_block
#print axioms EpsNets3D.Transversals.Saving.short_block

-- 模块 · Saving/Height
#print axioms EpsNets3D.Transversals.Saving.power_grows
#print axioms EpsNets3D.Transversals.Saving.grows
#print axioms EpsNets3D.Transversals.Saving.unit_bounds
#print axioms EpsNets3D.Transversals.Saving.rounded
#print axioms EpsNets3D.Transversals.Saving.sizes

-- 模块 · Saving/Regime
#print axioms EpsNets3D.Transversals.Saving.Size.spare
#print axioms EpsNets3D.Transversals.Saving.Size.log_two
#print axioms EpsNets3D.Transversals.Saving.Size.add_log
#print axioms EpsNets3D.Transversals.Saving.Size.thin
#print axioms EpsNets3D.Transversals.Saving.Size.rare
#print axioms EpsNets3D.Transversals.Saving.Size.clock
#print axioms EpsNets3D.Transversals.Saving.Size.regime

-- 模块 · Saving/Walls
#print axioms EpsNets3D.Transversals.Saving.Size.overhead
#print axioms EpsNets3D.Transversals.Saving.Size.slack
#print axioms EpsNets3D.Transversals.Saving.Size.border
#print axioms EpsNets3D.Transversals.Saving.layers
#print axioms EpsNets3D.Transversals.Saving.step_log

-- 模块 · Saving/Steps
#print axioms EpsNets3D.Transversals.Saving.Size.margin
#print axioms EpsNets3D.Transversals.Saving.Size.early
#print axioms EpsNets3D.Transversals.Saving.Size.fan_cost
#print axioms EpsNets3D.Transversals.Saving.Size.reach

-- 模块 · Saving/Controls
#print axioms EpsNets3D.Transversals.Saving.load_one
#print axioms EpsNets3D.Transversals.Saving.Size.fit
#print axioms EpsNets3D.Transversals.Saving.width_one
#print axioms EpsNets3D.Transversals.Saving.covers
#print axioms EpsNets3D.Transversals.Saving.controls

-- 模块 · Saving/Order
#print axioms EpsNets3D.Transversals.Saving.Bound.add
#print axioms EpsNets3D.Transversals.Saving.Bound.scale
#print axioms EpsNets3D.Transversals.Saving.Bound.raise
#print axioms EpsNets3D.Transversals.Saving.Bound.times
#print axioms EpsNets3D.Transversals.Saving.Bound.twice
#print axioms EpsNets3D.Transversals.Saving.Bound.extra
#print axioms EpsNets3D.Transversals.Saving.Size.absorb

-- 模块 · Saving/Small
#print axioms EpsNets3D.Transversals.Saving.Size.drop
#print axioms EpsNets3D.Transversals.Saving.window
#print axioms EpsNets3D.Transversals.Saving.fixed_window
#print axioms EpsNets3D.Transversals.Saving.drop_window
#print axioms EpsNets3D.Transversals.Saving.small_net

-- 模块 · Saving/Flat
#print axioms EpsNets3D.Transversals.Saving.Size.strip
#print axioms EpsNets3D.Transversals.Saving.flat
#print axioms EpsNets3D.Transversals.Saving.front
#print axioms EpsNets3D.Transversals.Saving.outer

-- 模块 · Saving/Excess
#print axioms EpsNets3D.Transversals.Saving.bump_pos
#print axioms EpsNets3D.Transversals.Saving.Size.surcharge
#print axioms EpsNets3D.Transversals.Saving.constant_pos
#print axioms EpsNets3D.Transversals.Saving.Size.adaptive
#print axioms EpsNets3D.Transversals.Saving.excess

-- 模块 · Saving/Interior
#print axioms EpsNets3D.Transversals.Saving.constant_layer
#print axioms EpsNets3D.Transversals.Saving.delayed
#print axioms EpsNets3D.Transversals.Saving.stages
#print axioms EpsNets3D.Transversals.Saving.boundary
#print axioms EpsNets3D.Transversals.Saving.middle
#print axioms EpsNets3D.Transversals.Saving.slices

-- 模块 · Saving/Bill
#print axioms EpsNets3D.Transversals.Saving.wing
#print axioms EpsNets3D.Transversals.Saving.bill
#print axioms EpsNets3D.Transversals.Saving.numeric
#print axioms EpsNets3D.Transversals.Saving.Spread.lift
#print axioms EpsNets3D.Transversals.Saving.integral

-- 模块 · Saving/Digits
#print axioms EpsNets3D.Transversals.Saving.short_span
#print axioms EpsNets3D.Transversals.Saving.digits

-- 模块 · Saving/Shapes
#print axioms EpsNets3D.Transversals.Saving.shifted
#print axioms EpsNets3D.Transversals.Saving.square_deg
#print axioms EpsNets3D.Transversals.Saving.oval
#print axioms EpsNets3D.Transversals.Saving.ellipse
#print axioms EpsNets3D.Transversals.Saving.cylinder

-- 模块 · Saving/Projection
#print axioms EpsNets3D.Transversals.Saving.agree
#print axioms EpsNets3D.Transversals.Saving.Integrated.on_cylinder
#print axioms EpsNets3D.Transversals.Saving.quadratic
#print axioms EpsNets3D.Transversals.Saving.plane_cost
#print axioms EpsNets3D.Transversals.Saving.space_cost
#print axioms EpsNets3D.Transversals.Saving.costs

-- 模块 · Multi/Precision
#print axioms EpsNets3D.Transversals.Multi.precision
#print axioms EpsNets3D.Transversals.Multi.logarithmic_count
#print axioms EpsNets3D.Transversals.Multi.divergence

#check EpsNets3D.Transversals.Saving.integral
#check EpsNets3D.Transversals.Saving.Integrated.on_cylinder
#check EpsNets3D.Transversals.Multi.precision
#check EpsNets3D.Transversals.Multi.divergence

-- 模块 · DHJ/Chart
#print axioms EpsNets3D.Transversals.DHJ.Chart.injective
#print axioms EpsNets3D.Transversals.DHJ.Chart.combine
#print axioms EpsNets3D.Transversals.DHJ.Chart.read_comp
#print axioms EpsNets3D.Transversals.DHJ.Chart.lift_comp
#print axioms EpsNets3D.Transversals.DHJ.Chart.rename_read
#print axioms EpsNets3D.Transversals.DHJ.Chart.hj

-- 模块 · DHJ/Block
#print axioms EpsNets3D.Transversals.DHJ.decompose
#print axioms EpsNets3D.Transversals.DHJ.Chart.active
#print axioms EpsNets3D.Transversals.DHJ.Chart.fill_lift
#print axioms EpsNets3D.Transversals.DHJ.Chart.lift_some
#print axioms EpsNets3D.Transversals.DHJ.Chart.left_run
#print axioms EpsNets3D.Transversals.DHJ.Chart.right_run
#print axioms EpsNets3D.Transversals.DHJ.Chart.pair_run
#print axioms EpsNets3D.Transversals.DHJ.Free.sub

-- 模块 · DHJ/Letters
#print axioms EpsNets3D.Transversals.DHJ.assemble
#print axioms EpsNets3D.Transversals.DHJ.strand_lift
#print axioms EpsNets3D.Transversals.DHJ.word_none
#print axioms EpsNets3D.Transversals.DHJ.word_some
#print axioms EpsNets3D.Transversals.DHJ.strand_read
#print axioms EpsNets3D.Transversals.DHJ.Frequent.restrict
#print axioms EpsNets3D.Transversals.DHJ.Ramsey.same

-- 模块 · DHJ/Relay
#print axioms EpsNets3D.Transversals.DHJ.relay_preserves
#print axioms EpsNets3D.Transversals.DHJ.relay_lift
#print axioms EpsNets3D.Transversals.DHJ.stabilize

-- 模块 · DHJ/Ramsey
#print axioms EpsNets3D.Transversals.DHJ.Ramsey.step
#print axioms EpsNets3D.Transversals.DHJ.ramsey

-- 模块 · DHJ/Mean
#print axioms EpsNets3D.Transversals.DHJ.yes
#print axioms EpsNets3D.Transversals.DHJ.no
#print axioms EpsNets3D.Transversals.DHJ.flag_nn
#print axioms EpsNets3D.Transversals.DHJ.flag_le
#print axioms EpsNets3D.Transversals.DHJ.size_pos
#print axioms EpsNets3D.Transversals.DHJ.av_eq
#print axioms EpsNets3D.Transversals.DHJ.av_le
#print axioms EpsNets3D.Transversals.DHJ.av_upper
#print axioms EpsNets3D.Transversals.DHJ.av_lower
#print axioms EpsNets3D.Transversals.DHJ.swap
#print axioms EpsNets3D.Transversals.DHJ.split_av
#print axioms EpsNets3D.Transversals.DHJ.den_eq
#print axioms EpsNets3D.Transversals.DHJ.den_le
#print axioms EpsNets3D.Transversals.DHJ.den_nn

-- 模块 · DHJ/Common
#print axioms EpsNets3D.Transversals.DHJ.Dense.same
#print axioms EpsNets3D.Transversals.DHJ.Lines.single
#print axioms EpsNets3D.Transversals.DHJ.find_event
#print axioms EpsNets3D.Transversals.DHJ.Dense.common

-- 模块 · DHJ/Dense
#print axioms EpsNets3D.Transversals.DHJ.Dense.product
#print axioms EpsNets3D.Transversals.DHJ.Lines.dense
#print axioms EpsNets3D.Transversals.DHJ.fill_every
#print axioms EpsNets3D.Transversals.DHJ.exists_active
#print axioms EpsNets3D.Transversals.DHJ.Dense.lines

-- 模块 · DHJ/Extremum
#print axioms EpsNets3D.Transversals.DHJ.av_unique
#print axioms EpsNets3D.Transversals.DHJ.Level.mono
#print axioms EpsNets3D.Transversals.DHJ.sharp
#print axioms EpsNets3D.Transversals.DHJ.uniform_row
#print axioms EpsNets3D.Transversals.DHJ.Sharp.rows

-- 模块 · DHJ/Mask
#print axioms EpsNets3D.Transversals.DHJ.fill_join
#print axioms EpsNets3D.Transversals.DHJ.Merged.not
#print axioms EpsNets3D.Transversals.DHJ.Merged.sub
#print axioms EpsNets3D.Transversals.DHJ.Merged.right
#print axioms EpsNets3D.Transversals.DHJ.fill_eq
#print axioms EpsNets3D.Transversals.DHJ.Merged.expand
#print axioms EpsNets3D.Transversals.DHJ.gate_bound
#print axioms EpsNets3D.Transversals.DHJ.Closed.cut
#print axioms EpsNets3D.Transversals.DHJ.Capped.cut

-- 模块 · DHJ/Carve
#print axioms EpsNets3D.Transversals.DHJ.Merged.carve
#print axioms EpsNets3D.Transversals.DHJ.improvement
#print axioms EpsNets3D.Transversals.DHJ.sum_range

-- 模块 · DHJ/Remove
#print axioms EpsNets3D.Transversals.DHJ.restrict_score
#print axioms EpsNets3D.Transversals.DHJ.score_bound
#print axioms EpsNets3D.Transversals.DHJ.removed

-- 模块 · DHJ/Cut
#print axioms EpsNets3D.Transversals.DHJ.small_error
#print axioms EpsNets3D.Transversals.DHJ.masked

-- 模块 · DHJ/Escape
#print axioms EpsNets3D.Transversals.DHJ.Little.gate
#print axioms EpsNets3D.Transversals.DHJ.Closed.escape
#print axioms EpsNets3D.Transversals.DHJ.Capped.escape
#print axioms EpsNets3D.Transversals.DHJ.Ceiling.left
#print axioms EpsNets3D.Transversals.DHJ.Ceiling.right

-- 模块 · DHJ/Combine
#print axioms EpsNets3D.Transversals.DHJ.Little.escape

-- 模块 · DHJ/Room
#print axioms EpsNets3D.Transversals.DHJ.shut
#print axioms EpsNets3D.Transversals.DHJ.under
#print axioms EpsNets3D.Transversals.DHJ.shift
#print axioms EpsNets3D.Transversals.DHJ.inactive_eq
#print axioms EpsNets3D.Transversals.DHJ.inactive
#print axioms EpsNets3D.Transversals.DHJ.ratio_lt
#print axioms EpsNets3D.Transversals.DHJ.dilute

-- 模块 · DHJ/Shadow
#print axioms EpsNets3D.Transversals.DHJ.insensitive
#print axioms EpsNets3D.Transversals.DHJ.no_shadow
#print axioms EpsNets3D.Transversals.DHJ.point_loss
#print axioms EpsNets3D.Transversals.DHJ.narrow

-- 模块 · DHJ/Rich
#print axioms EpsNets3D.Transversals.DHJ.fibres
#print axioms EpsNets3D.Transversals.DHJ.rich

-- 模块 · DHJ/Step
#print axioms EpsNets3D.Transversals.DHJ.shadow_avg
#print axioms EpsNets3D.Transversals.DHJ.impossible
#print axioms EpsNets3D.Transversals.DHJ.Lines.next

-- 模块 · DHJ/Lines
#print axioms EpsNets3D.Transversals.DHJ.den_equiv
#print axioms EpsNets3D.Transversals.DHJ.Lines.rename
#print axioms EpsNets3D.Transversals.DHJ.singleton
#print axioms EpsNets3D.Transversals.DHJ.density_hj
#print axioms EpsNets3D.Transversals.DHJ.force

#check EpsNets3D.Transversals.DHJ.ramsey
#check EpsNets3D.Transversals.DHJ.density_hj
#check EpsNets3D.Transversals.DHJ.force

-- 模块 · WordPlane/Generic
#print axioms EpsNets3D.Transversals.WordPlane.Smooth.const
#print axioms EpsNets3D.Transversals.WordPlane.Smooth.coord
#print axioms EpsNets3D.Transversals.WordPlane.Smooth.add
#print axioms EpsNets3D.Transversals.WordPlane.Smooth.mul
#print axioms EpsNets3D.Transversals.WordPlane.Smooth.sub
#print axioms EpsNets3D.Transversals.WordPlane.Smooth.sum
#print axioms EpsNets3D.Transversals.WordPlane.Smooth.prod
#print axioms EpsNets3D.Transversals.WordPlane.avoid
#print axioms EpsNets3D.Transversals.WordPlane.combine
#print axioms EpsNets3D.Transversals.WordPlane.generic

-- 模块 · WordPlane/Rigid
#print axioms EpsNets3D.Transversals.WordPlane.Apart.rev
#print axioms EpsNets3D.Transversals.WordPlane.smooth_chord
#print axioms EpsNets3D.Transversals.WordPlane.match_left
#print axioms EpsNets3D.Transversals.WordPlane.match_order

-- 模块 · WordPlane/Choose
#print axioms EpsNets3D.Transversals.WordPlane.faithful
#print axioms EpsNets3D.Transversals.WordPlane.image_smooth
#print axioms EpsNets3D.Transversals.WordPlane.image_eq
#print axioms EpsNets3D.Transversals.WordPlane.horizontal
#print axioms EpsNets3D.Transversals.WordPlane.vertical

-- 模块 · WordPlane/Letters
#print axioms EpsNets3D.Transversals.WordPlane.letters
#print axioms EpsNets3D.Transversals.WordPlane.active_pattern
#print axioms EpsNets3D.Transversals.WordPlane.direct
#print axioms EpsNets3D.Transversals.WordPlane.sync
#print axioms EpsNets3D.Transversals.WordPlane.together

-- 模块 · WordPlane/Chords
#print axioms EpsNets3D.Transversals.WordPlane.distinct
#print axioms EpsNets3D.Transversals.WordPlane.unique
#print axioms EpsNets3D.Transversals.WordPlane.diff
#print axioms EpsNets3D.Transversals.WordPlane.on_line
#print axioms EpsNets3D.Transversals.WordPlane.Accurate.precise
#print axioms EpsNets3D.Transversals.WordPlane.Accurate.only

-- 模块 · WordPlane/Cloud
#print axioms EpsNets3D.Transversals.WordPlane.in_row
#print axioms EpsNets3D.Transversals.WordPlane.row_line
#print axioms EpsNets3D.Transversals.WordPlane.in_chain
#print axioms EpsNets3D.Transversals.WordPlane.count
#print axioms EpsNets3D.Transversals.WordPlane.Accurate.size
#print axioms EpsNets3D.Transversals.WordPlane.Accurate.line

-- 模块 · WordPlane/Existence
#print axioms EpsNets3D.Transversals.WordPlane.one_axis
#print axioms EpsNets3D.Transversals.WordPlane.project
#print axioms EpsNets3D.Transversals.WordPlane.plane

#check EpsNets3D.Transversals.WordPlane.letters
#check EpsNets3D.Transversals.WordPlane.plane

-- 模块 · Radicals/Field
#print axioms EpsNets3D.Transversals.Radicals.into
#print axioms EpsNets3D.Transversals.Radicals.gen
#print axioms EpsNets3D.Transversals.Radicals.countable
#print axioms EpsNets3D.Transversals.Radicals.small
#print axioms EpsNets3D.Transversals.Radicals.fresh

-- 模块 · Radicals/Quadratic
#print axioms EpsNets3D.Transversals.Radicals.cancel
#print axioms EpsNets3D.Transversals.Radicals.linear
#print axioms EpsNets3D.Transversals.Radicals.denominator
#print axioms EpsNets3D.Transversals.Radicals.pair
#print axioms EpsNets3D.Transversals.Radicals.square

-- 模块 · Radicals/Tower
#print axioms EpsNets3D.Transversals.Radicals.Free.single
#print axioms EpsNets3D.Transversals.Radicals.Free.adjoin
#print axioms EpsNets3D.Transversals.Radicals.Free.exclusion

-- 模块 · Radicals/Parity
#print axioms EpsNets3D.Transversals.Radicals.one_root
#print axioms EpsNets3D.Transversals.Radicals.odd

-- 模块 · Radicals/Roots
#print axioms EpsNets3D.Transversals.Radicals.independent
#print axioms EpsNets3D.Transversals.Radicals.translate

-- 模块 · Radicals/Determinant
#print axioms EpsNets3D.Transversals.Radicals.det_mem
#print axioms EpsNets3D.Transversals.Radicals.replace_det
#print axioms EpsNets3D.Transversals.Radicals.exchange
#print axioms EpsNets3D.Transversals.Radicals.nonsingular

-- 模块 · LiftFive/Rank
#print axioms EpsNets3D.Transversals.LiftFive.three
#print axioms EpsNets3D.Transversals.LiftFive.parabola
#print axioms EpsNets3D.Transversals.LiftFive.base_dot
#print axioms EpsNets3D.Transversals.LiftFive.slope_dot
#print axioms EpsNets3D.Transversals.LiftFive.split_zero

-- 模块 · LiftFive/Six
#print axioms EpsNets3D.Transversals.LiftFive.invertible
#print axioms EpsNets3D.Transversals.LiftFive.split_det
#print axioms EpsNets3D.Transversals.LiftFive.base_mem
#print axioms EpsNets3D.Transversals.LiftFive.slope_mem
#print axioms EpsNets3D.Transversals.LiftFive.lift_dot
#print axioms EpsNets3D.Transversals.LiftFive.six
#print axioms EpsNets3D.Transversals.LiftFive.six_zero

#check EpsNets3D.Transversals.LiftFive.six
#check EpsNets3D.Transversals.LiftFive.six_zero

-- 模块 · LiftFive/Support
#print axioms EpsNets3D.Transversals.LiftFive.plane_dot
#print axioms EpsNets3D.Transversals.LiftFive.one_site
#print axioms EpsNets3D.Transversals.LiftFive.supports

-- 模块 · LiftFive/Sextet
#print axioms EpsNets3D.Transversals.LiftFive.indices
#print axioms EpsNets3D.Transversals.LiftFive.exhaust

-- 模块 · LiftFive/Frame
#print axioms EpsNets3D.Transversals.LiftFive.shift_line
#print axioms EpsNets3D.Transversals.LiftFive.surplus
#print axioms EpsNets3D.Transversals.LiftFive.frame

-- 模块 · LiftFive/Large
#print axioms EpsNets3D.Transversals.LiftFive.apart_of_turn
#print axioms EpsNets3D.Transversals.LiftFive.Frame.outside
#print axioms EpsNets3D.Transversals.LiftFive.Frame.extend
#print axioms EpsNets3D.Transversals.LiftFive.Frame.five
#print axioms EpsNets3D.Transversals.LiftFive.Frame.zeros

-- 模块 · LiftFive/Hyperplane
#print axioms EpsNets3D.Transversals.LiftFive.same_line
#print axioms EpsNets3D.Transversals.LiftFive.Frame.full
#print axioms EpsNets3D.Transversals.LiftFive.Frame.unique
#print axioms EpsNets3D.Transversals.LiftFive.Frame.classify

#check EpsNets3D.Transversals.LiftFive.frame
#check EpsNets3D.Transversals.LiftFive.Frame.five
#check EpsNets3D.Transversals.LiftFive.Frame.full
#check EpsNets3D.Transversals.LiftFive.Frame.classify

-- 模块 · Polyhedral/Avoid
#print axioms EpsNets3D.Transversals.Polyhedral.tilt
#print axioms EpsNets3D.Transversals.Polyhedral.close
#print axioms EpsNets3D.Transversals.Polyhedral.move
#print axioms EpsNets3D.Transversals.Polyhedral.avoid

-- 模块 · Polyhedral/Fit
#print axioms EpsNets3D.Transversals.Polyhedral.Fit.mono
#print axioms EpsNets3D.Transversals.Polyhedral.add_coord
#print axioms EpsNets3D.Transversals.Polyhedral.augment
#print axioms EpsNets3D.Transversals.Polyhedral.fit_iff

-- 模块 · Polyhedral/Extra
#print axioms EpsNets3D.Transversals.Polyhedral.joint_eval
#print axioms EpsNets3D.Transversals.Polyhedral.columns

-- 模块 · Polyhedral/Kernel
#print axioms EpsNets3D.Transversals.Polyhedral.one_form
#print axioms EpsNets3D.Transversals.Polyhedral.pin
#print axioms EpsNets3D.Transversals.Polyhedral.pin_surj
#print axioms EpsNets3D.Transversals.Polyhedral.one_kernel

-- 模块 · Polyhedral/Facet
#print axioms EpsNets3D.Transversals.Polyhedral.Touch.strict
#print axioms EpsNets3D.Transversals.Polyhedral.Touch.zero
#print axioms EpsNets3D.Transversals.Polyhedral.Touch.eval
#print axioms EpsNets3D.Transversals.Polyhedral.Wall.line
#print axioms EpsNets3D.Transversals.Polyhedral.Wall.maximal
#print axioms EpsNets3D.Transversals.Polyhedral.vertices_injective
#print axioms EpsNets3D.Transversals.Polyhedral.Wall.size
#print axioms EpsNets3D.Transversals.Polyhedral.Wall.fits
#print axioms EpsNets3D.Transversals.Polyhedral.wall_of_fit
#print axioms EpsNets3D.Transversals.Polyhedral.Full.of_wall

-- 模块 · Polyhedral/Maximal
#print axioms EpsNets3D.Transversals.Polyhedral.proper_iff
#print axioms EpsNets3D.Transversals.Polyhedral.facet_iff

#check EpsNets3D.Transversals.Polyhedral.columns
#check EpsNets3D.Transversals.Polyhedral.facet_iff
#check EpsNets3D.Transversals.Polyhedral.wall_of_fit

-- 模块 · Copies/Flat
#print axioms EpsNets3D.Transversals.Copies.unrestricted
#print axioms EpsNets3D.Transversals.Copies.distinct
#print axioms EpsNets3D.Transversals.Copies.horizontal

-- 模块 · Copies/Vertical
#print axioms EpsNets3D.Transversals.Copies.spare
#print axioms EpsNets3D.Transversals.Copies.vertical

-- 模块 · Copies/Uniform
#print axioms EpsNets3D.Transversals.Copies.both
#print axioms EpsNets3D.Transversals.Copies.packed
#print axioms EpsNets3D.Transversals.Copies.uniform

-- 模块 · Copies/Rail
#print axioms EpsNets3D.Transversals.Copies.six_dim
#print axioms EpsNets3D.Transversals.Copies.separated
#print axioms EpsNets3D.Transversals.Copies.parab_vertex
#print axioms EpsNets3D.Transversals.Copies.rail

-- 模块 · Copies/Shear
#print axioms EpsNets3D.Transversals.Copies.shifted_eval
#print axioms EpsNets3D.Transversals.Copies.shifted_unit
#print axioms EpsNets3D.Transversals.Copies.pull_eval
#print axioms EpsNets3D.Transversals.Copies.restore_v
#print axioms EpsNets3D.Transversals.Copies.restore_w
#print axioms EpsNets3D.Transversals.Copies.score
#print axioms EpsNets3D.Transversals.Copies.local_score
#print axioms EpsNets3D.Transversals.Copies.within_eval
#print axioms EpsNets3D.Transversals.Copies.back

-- 模块 · Copies/Forbid
#print axioms EpsNets3D.Transversals.Copies.parallel
#print axioms EpsNets3D.Transversals.Copies.total
#print axioms EpsNets3D.Transversals.Copies.common_diff
#print axioms EpsNets3D.Transversals.Copies.unique_conflict
#print axioms EpsNets3D.Transversals.Copies.conflict_of_zero

-- 模块 · Copies/Offsets
#print axioms EpsNets3D.Transversals.Copies.differences
#print axioms EpsNets3D.Transversals.Copies.offsets

#check EpsNets3D.Transversals.Copies.rail
#check EpsNets3D.Transversals.Copies.offsets

-- 模块 · Copies/Grid
#print axioms EpsNets3D.Transversals.Copies.bound
#print axioms EpsNets3D.Transversals.Copies.grid
#print axioms EpsNets3D.Transversals.Copies.Grid.unit
#print axioms EpsNets3D.Transversals.Copies.centers_sub
#print axioms EpsNets3D.Transversals.Copies.Grid.gap
#print axioms EpsNets3D.Transversals.Copies.Grid.space

-- 模块 · Copies/Separation
#print axioms EpsNets3D.Transversals.Copies.dominant
#print axioms EpsNets3D.Transversals.Copies.Grid.on_block
#print axioms EpsNets3D.Transversals.Copies.Grid.away
#print axioms EpsNets3D.Transversals.Copies.slice_mem
#print axioms EpsNets3D.Transversals.Copies.slice_size
#print axioms EpsNets3D.Transversals.Copies.Grid.contact
#print axioms EpsNets3D.Transversals.Copies.Grid.full

-- 模块 · Copies/Minima
#print axioms EpsNets3D.Transversals.Copies.step
#print axioms EpsNets3D.Transversals.Copies.next_center
#print axioms EpsNets3D.Transversals.Copies.prev_center
#print axioms EpsNets3D.Transversals.Copies.ends
#print axioms EpsNets3D.Transversals.Copies.neighbors
#print axioms EpsNets3D.Transversals.Copies.flat_all
#print axioms EpsNets3D.Transversals.Copies.horizontal_zero

-- 模块 · Copies/Winners
#print axioms EpsNets3D.Transversals.Copies.in_band
#print axioms EpsNets3D.Transversals.Copies.Winners.nz
#print axioms EpsNets3D.Transversals.Copies.Winners.two
#print axioms EpsNets3D.Transversals.Copies.Winners.jump_exists

-- 模块 · Copies/Projected
#print axioms EpsNets3D.Transversals.Copies.Winners.analyze
#print axioms EpsNets3D.Transversals.Copies.thin_six
#print axioms EpsNets3D.Transversals.Copies.proj_winners
#print axioms EpsNets3D.Transversals.Copies.projected

#check EpsNets3D.Transversals.Copies.grid
#check EpsNets3D.Transversals.Copies.Grid.contact
#check EpsNets3D.Transversals.Copies.Winners.jump_exists
#check EpsNets3D.Transversals.Copies.projected

-- 模块 · Segments/Signs
#print axioms EpsNets3D.Transversals.Segments.turn_eval
#print axioms EpsNets3D.Transversals.Segments.least
#print axioms EpsNets3D.Transversals.Segments.best
#print axioms EpsNets3D.Transversals.Segments.exact_sign
#print axioms EpsNets3D.Transversals.Segments.mark_count
#print axioms EpsNets3D.Transversals.Segments.marked
#print axioms EpsNets3D.Transversals.Segments.stable_iff

-- 模块 · Segments/Refine
#print axioms EpsNets3D.Transversals.Segments.sign_preserved
#print axioms EpsNets3D.Transversals.Segments.realize
#print axioms EpsNets3D.Transversals.Segments.lex
#print axioms EpsNets3D.Transversals.Segments.alone

-- 模块 · Segments/Hull
#print axioms EpsNets3D.Transversals.Segments.vertex_eval
#print axioms EpsNets3D.Transversals.Segments.min_le
#print axioms EpsNets3D.Transversals.Segments.min_eq
#print axioms EpsNets3D.Transversals.Segments.unique_vertex
#print axioms EpsNets3D.Transversals.Segments.optimal
#print axioms EpsNets3D.Transversals.Segments.on_face

-- 模块 · Segments/Symmetry
#print axioms EpsNets3D.Transversals.Segments.reverse_mark
#print axioms EpsNets3D.Transversals.Segments.symmetry
#print axioms EpsNets3D.Transversals.Segments.two

-- 模块 · Segments/Parallel
#print axioms EpsNets3D.Transversals.Segments.parallel

#check EpsNets3D.Transversals.Segments.two
#check EpsNets3D.Transversals.Segments.parallel
#check EpsNets3D.Transversals.Segments.unique_vertex

-- 模块 · Segments/Interior
#print axioms EpsNets3D.Transversals.Segments.center_eval
#print axioms EpsNets3D.Transversals.Segments.center_unit
#print axioms EpsNets3D.Transversals.Segments.expansion
#print axioms EpsNets3D.Transversals.Segments.interior

-- 模块 · Segments/Weights
#print axioms EpsNets3D.Transversals.Segments.weight_pos
#print axioms EpsNets3D.Transversals.Segments.aux_unit
#print axioms EpsNets3D.Transversals.Segments.aux_small
#print axioms EpsNets3D.Transversals.Segments.expand_low
#print axioms EpsNets3D.Transversals.Segments.eventually_low

-- 模块 · Segments/Radius
#print axioms EpsNets3D.Transversals.Segments.extremes
#print axioms EpsNets3D.Transversals.Segments.positive_multiple
#print axioms EpsNets3D.Transversals.Segments.block_old

-- 模块 · Segments/Shell
#print axioms EpsNets3D.Transversals.Segments.count
#print axioms EpsNets3D.Transversals.Segments.shell

#check EpsNets3D.Transversals.Segments.shell
#check EpsNets3D.Transversals.Segments.block_old
#check EpsNets3D.Transversals.Segments.count

-- 模块 · Polyhedral/Union
#print axioms EpsNets3D.Transversals.Polyhedral.mem_left
#print axioms EpsNets3D.Transversals.Polyhedral.mem_right
#print axioms EpsNets3D.Transversals.Polyhedral.total_card
#print axioms EpsNets3D.Transversals.Polyhedral.original
#print axioms EpsNets3D.Transversals.Polyhedral.added
#print axioms EpsNets3D.Transversals.Polyhedral.fits_added
#print axioms EpsNets3D.Transversals.Polyhedral.wall_original
#print axioms EpsNets3D.Transversals.Polyhedral.full_union
#print axioms EpsNets3D.Transversals.Polyhedral.wall_union
#print axioms EpsNets3D.Transversals.Polyhedral.vertex_in_face
#print axioms EpsNets3D.Transversals.Polyhedral.add_vertex

-- 模块 · NoSimplex/Body
#print axioms EpsNets3D.Transversals.NoSimplex.dimension
#print axioms EpsNets3D.Transversals.NoSimplex.eval_body
#print axioms EpsNets3D.Transversals.NoSimplex.body_unit
#print axioms EpsNets3D.Transversals.NoSimplex.slice_fit
#print axioms EpsNets3D.Transversals.NoSimplex.designated
#print axioms EpsNets3D.Transversals.NoSimplex.body_full

-- 模块 · NoSimplex/Directions
#print axioms EpsNets3D.Transversals.NoSimplex.gap_ne
#print axioms EpsNets3D.Transversals.NoSimplex.chord_zero
#print axioms EpsNets3D.Transversals.NoSimplex.direction_zero
#print axioms EpsNets3D.Transversals.NoSimplex.chord_eval
#print axioms EpsNets3D.Transversals.NoSimplex.direction_eval

-- 模块 · NoSimplex/Choice
#print axioms EpsNets3D.Transversals.NoSimplex.triangle
#print axioms EpsNets3D.Transversals.NoSimplex.choose_pairs

-- 模块 · NoSimplex/Projection
#print axioms EpsNets3D.Transversals.NoSimplex.axis_nonzero
#print axioms EpsNets3D.Transversals.NoSimplex.axis_small
#print axioms EpsNets3D.Transversals.NoSimplex.body_winners
#print axioms EpsNets3D.Transversals.NoSimplex.small_body
#print axioms EpsNets3D.Transversals.NoSimplex.local_vertex

-- 模块 · NoSimplex/Obstruction
#print axioms EpsNets3D.Transversals.NoSimplex.indicator
#print axioms EpsNets3D.Transversals.NoSimplex.additions
#print axioms EpsNets3D.Transversals.NoSimplex.auxiliary

-- 模块 · NoSimplex/Facets
#print axioms EpsNets3D.Transversals.NoSimplex.join_unit
#print axioms EpsNets3D.Transversals.NoSimplex.join_design
#print axioms EpsNets3D.Transversals.NoSimplex.join_vertices
#print axioms EpsNets3D.Transversals.NoSimplex.large_facets

-- 模块 · NoSimplex/Missing
#print axioms EpsNets3D.Transversals.NoSimplex.scarce
#print axioms EpsNets3D.Transversals.NoSimplex.total_missing
#print axioms EpsNets3D.Transversals.NoSimplex.per_copy

-- 模块 · NoSimplex/Ratio
#print axioms EpsNets3D.Transversals.NoSimplex.copies
#print axioms EpsNets3D.Transversals.NoSimplex.ratio
#print axioms EpsNets3D.Transversals.NoSimplex.homogeneous

-- 模块 · NoSimplex/Coordinates
#print axioms EpsNets3D.Transversals.NoSimplex.onto
#print axioms EpsNets3D.Transversals.NoSimplex.one_one
#print axioms EpsNets3D.Transversals.NoSimplex.pack_origin
#print axioms EpsNets3D.Transversals.NoSimplex.value

-- 模块 · NoSimplex/Main
#print axioms EpsNets3D.Transversals.NoSimplex.standard
#print axioms EpsNets3D.Transversals.NoSimplex.support_iff
#print axioms EpsNets3D.Transversals.NoSimplex.side_iff
#print axioms EpsNets3D.Transversals.NoSimplex.no_simplex

#check EpsNets3D.Transversals.NoSimplex.large_facets
#check EpsNets3D.Transversals.NoSimplex.homogeneous
#check EpsNets3D.Transversals.NoSimplex.side_iff
#check EpsNets3D.Transversals.NoSimplex.no_simplex

-- 模块 · FullCubic/Differences
#print axioms EpsNets3D.Transversals.FullCubic.first
#print axioms EpsNets3D.Transversals.FullCubic.second
#print axioms EpsNets3D.Transversals.FullCubic.third
#print axioms EpsNets3D.Transversals.FullCubic.mul_neg_iff_of_pos_left
#print axioms EpsNets3D.Transversals.FullCubic.no_alternation
#print axioms EpsNets3D.Transversals.FullCubic.four
#print axioms EpsNets3D.Transversals.FullCubic.separate

-- 模块 · FullCubic/Pick
#print axioms EpsNets3D.Transversals.FullCubic.order
#print axioms EpsNets3D.Transversals.FullCubic.highest
#print axioms EpsNets3D.Transversals.FullCubic.Highest.drop
#print axioms EpsNets3D.Transversals.FullCubic.Highest.three

-- 模块 · FullCubic/Count
#print axioms EpsNets3D.Transversals.FullCubic.pieces
#print axioms EpsNets3D.Transversals.FullCubic.split_tie
#print axioms EpsNets3D.Transversals.FullCubic.prior

-- 模块 · FullCubic/Ties
#print axioms EpsNets3D.Transversals.FullCubic.detect
#print axioms EpsNets3D.Transversals.FullCubic.all_ties
#print axioms EpsNets3D.Transversals.FullCubic.finite_ties

-- 模块 · FullCubic/Changes
#print axioms EpsNets3D.Transversals.FullCubic.twice
#print axioms EpsNets3D.Transversals.FullCubic.inject
#print axioms EpsNets3D.Transversals.FullCubic.mirror_eval
#print axioms EpsNets3D.Transversals.FullCubic.rev_bottom
#print axioms EpsNets3D.Transversals.FullCubic.rev_top
#print axioms EpsNets3D.Transversals.FullCubic.upper
#print axioms EpsNets3D.Transversals.FullCubic.lower
#print axioms EpsNets3D.Transversals.FullCubic.envelope

#check EpsNets3D.Transversals.FullCubic.finite_ties
#check EpsNets3D.Transversals.FullCubic.envelope

-- 模块 · FiniteScale/Nineteen
#print axioms EpsNets3D.Transversals.FiniteScale.same_sites
#print axioms EpsNets3D.Transversals.FiniteScale.nineteen_exact

#check EpsNets3D.Transversals.FiniteScale.nineteen_exact

#print axioms EpsNets3D.BridgeWitness.fixed_eight

-- 模块 · FiniteScale/Circuit
#print axioms EpsNets3D.Transversals.FiniteScale.in_open
#print axioms EpsNets3D.Transversals.FiniteScale.relation
#print axioms EpsNets3D.Transversals.FiniteScale.cancel_power
#print axioms EpsNets3D.Transversals.FiniteScale.obstruct_aux
#print axioms EpsNets3D.Transversals.FiniteScale.obstruct

-- 模块 · FiniteScale/Packet
#print axioms EpsNets3D.Transversals.FiniteScale.seen_iff
#print axioms EpsNets3D.Transversals.FiniteScale.Packet.mem
#print axioms EpsNets3D.Transversals.FiniteScale.Packet.index
#print axioms EpsNets3D.Transversals.FiniteScale.Packet.count
#print axioms EpsNets3D.Transversals.FiniteScale.blocked
#print axioms EpsNets3D.Transversals.FiniteScale.bounded
#print axioms EpsNets3D.Transversals.FiniteScale.small_far
#print axioms EpsNets3D.Transversals.FiniteScale.near_bound

-- 模块 · FiniteScale/Numbers
#print axioms EpsNets3D.Transversals.FiniteScale.tablesA
#print axioms EpsNets3D.Transversals.FiniteScale.tablesB

-- 模块 · FiniteScale/Across
#print axioms EpsNets3D.Transversals.FiniteScale.distantA
#print axioms EpsNets3D.Transversals.FiniteScale.distantB
#print axioms EpsNets3D.Transversals.FiniteScale.middle
#print axioms EpsNets3D.Transversals.FiniteScale.remote

-- 模块 · FiniteScale/Samples
#print axioms EpsNets3D.Transversals.FiniteScale.sampleA_checked
#print axioms EpsNets3D.Transversals.FiniteScale.sampleB_checked
#print axioms EpsNets3D.Transversals.FiniteScale.seven_table
#print axioms EpsNets3D.Transversals.FiniteScale.seven_translate

-- 模块 · FiniteScale/Bounds
#print axioms EpsNets3D.Transversals.FiniteScale.near_info
#print axioms EpsNets3D.Transversals.FiniteScale.apart_info
#print axioms EpsNets3D.Transversals.FiniteScale.triple_blocked
#print axioms EpsNets3D.Transversals.FiniteScale.pairB
#print axioms EpsNets3D.Transversals.FiniteScale.pairA
#print axioms EpsNets3D.Transversals.FiniteScale.tripleB
#print axioms EpsNets3D.Transversals.FiniteScale.beside_extra

-- 模块 · FiniteScale/Totals
#print axioms EpsNets3D.Transversals.FiniteScale.sum_positive
#print axioms EpsNets3D.Transversals.FiniteScale.two_sum
#print axioms EpsNets3D.Transversals.FiniteScale.three_sum
#print axioms EpsNets3D.Transversals.FiniteScale.Packet.cleared
#print axioms EpsNets3D.Transversals.FiniteScale.fewA
#print axioms EpsNets3D.Transversals.FiniteScale.fewB

-- 模块 · FiniteScale/Fraction
#print axioms EpsNets3D.Transversals.FiniteScale.verifiedA
#print axioms EpsNets3D.Transversals.FiniteScale.verifiedB
#print axioms EpsNets3D.Transversals.FiniteScale.weak_duality
#print axioms EpsNets3D.Transversals.FiniteScale.fraction_value

-- 模块 · FiniteScale/Integral
#print axioms EpsNets3D.Transversals.FiniteScale.local_seven
#print axioms EpsNets3D.Transversals.FiniteScale.lowerA
#print axioms EpsNets3D.Transversals.FiniteScale.lowerB
#print axioms EpsNets3D.Transversals.FiniteScale.from_missed

-- 模块 · FiniteScale/Exact
#print axioms EpsNets3D.Transversals.FiniteScale.fifty_one
#print axioms EpsNets3D.Transversals.FiniteScale.one_fifteen

#check EpsNets3D.Transversals.FiniteScale.fifty_one
#check EpsNets3D.Transversals.FiniteScale.one_fifteen

-- 模块 · Planar/Sectors
#print axioms EpsNets3D.Transversals.Planar.phase_range
#print axioms EpsNets3D.Transversals.Planar.cos_phase
#print axioms EpsNets3D.Transversals.Planar.cos_limit
#print axioms EpsNets3D.Transversals.Planar.apart
#print axioms EpsNets3D.Transversals.Planar.interior
#print axioms EpsNets3D.Transversals.Planar.sectors

-- 模块 · Planar/Chosen
#print axioms EpsNets3D.Transversals.Planar.choose
#print axioms EpsNets3D.Transversals.Planar.Chosen.angle
#print axioms EpsNets3D.Transversals.Planar.Chosen.six
#print axioms EpsNets3D.Transversals.Planar.Chosen.four
#print axioms EpsNets3D.Transversals.Planar.residual

-- 模块 · Diagram/Frame
#print axioms EpsNets3D.Transversals.Diagram.Frame.edge.symm
#print axioms EpsNets3D.Transversals.Diagram.Frame.balance
#print axioms EpsNets3D.Transversals.Diagram.Frame.at_wall
#print axioms EpsNets3D.Transversals.Diagram.Frame.wall_flip
#print axioms EpsNets3D.Transversals.Diagram.Frame.below
#print axioms EpsNets3D.Transversals.Diagram.Frame.above
#print axioms EpsNets3D.Transversals.Diagram.Frame.between
#print axioms EpsNets3D.Transversals.Diagram.Frame.reverse
#print axioms EpsNets3D.Transversals.Diagram.Frame.wins_iff
#print axioms EpsNets3D.Transversals.Diagram.Frame.one_win

-- 模块 · Diagram/Visit
#print axioms EpsNets3D.Transversals.Diagram.Frame.slope_order
#print axioms EpsNets3D.Transversals.Diagram.Frame.swing
#print axioms EpsNets3D.Transversals.Diagram.Frame.segment
#print axioms EpsNets3D.Transversals.Diagram.Frame.cut_eq
#print axioms EpsNets3D.Transversals.Diagram.Frame.Visit.unique
#print axioms EpsNets3D.Transversals.Diagram.Frame.start

-- 模块 · Diagram/Token
#print axioms EpsNets3D.Transversals.Diagram.Frame.Visit.top
#print axioms EpsNets3D.Transversals.Diagram.Frame.middle_le
#print axioms EpsNets3D.Transversals.Diagram.Frame.make_token
#print axioms EpsNets3D.Transversals.Diagram.Frame.Visit.token
#print axioms EpsNets3D.Transversals.Diagram.Frame.Visit.first
#print axioms EpsNets3D.Transversals.Diagram.Frame.Token.agree

-- 模块 · Diagram/Count
#print axioms EpsNets3D.Transversals.Diagram.Frame.has_label
#print axioms EpsNets3D.Transversals.Diagram.Frame.charge_equal
#print axioms EpsNets3D.Transversals.Diagram.Frame.forward_le
#print axioms EpsNets3D.Transversals.Diagram.Frame.both_le

-- 模块 · Diagram/Select
#print axioms EpsNets3D.Transversals.Diagram.Frame.shear
#print axioms EpsNets3D.Transversals.Diagram.Frame.break_max

-- 模块 · Diagram/Improve
#print axioms EpsNets3D.Transversals.Diagram.Frame.loss_pos
#print axioms EpsNets3D.Transversals.Diagram.Frame.score_diff
#print axioms EpsNets3D.Transversals.Diagram.Frame.distinct
#print axioms EpsNets3D.Transversals.Diagram.Frame.hit_level
#print axioms EpsNets3D.Transversals.Diagram.Frame.improve

-- 模块 · Diagram/Euclidean
#print axioms EpsNets3D.Transversals.Diagram.finite_shear
#print axioms EpsNets3D.Transversals.Diagram.formula
#print axioms EpsNets3D.Transversals.Diagram.improves
#print axioms EpsNets3D.Transversals.Diagram.solo_site
#print axioms EpsNets3D.Transversals.Diagram.step

-- 模块 · Diagram/Decide
#print axioms EpsNets3D.Transversals.Diagram.Frame.choose_height
#print axioms EpsNets3D.Transversals.Diagram.Frame.single
#print axioms EpsNets3D.Transversals.Diagram.Frame.checked

-- 模块 · NetGraph/Core
#print axioms EpsNets3D.Transversals.NetGraph.Row.mono
#print axioms EpsNets3D.Transversals.NetGraph.mem_reverse
#print axioms EpsNets3D.Transversals.NetGraph.arc_count
#print axioms EpsNets3D.Transversals.NetGraph.mass_reverse
#print axioms EpsNets3D.Transversals.NetGraph.mass_le
#print axioms EpsNets3D.Transversals.NetGraph.mass_add
#print axioms EpsNets3D.Transversals.NetGraph.mass_cut
#print axioms EpsNets3D.Transversals.NetGraph.twice

-- 模块 · NetGraph/Dual
#print axioms EpsNets3D.Transversals.NetGraph.diagram_good
#print axioms EpsNets3D.Transversals.NetGraph.diagram_bound
#print axioms EpsNets3D.Transversals.NetGraph.has_slope
#print axioms EpsNets3D.Transversals.NetGraph.slope_chosen
#print axioms EpsNets3D.Transversals.NetGraph.sparse_ok

#check EpsNets3D.Transversals.NetGraph.sparse_ok

-- 模块 · NetGraph/Words
#print axioms EpsNets3D.Transversals.NetGraph.mem_words
#print axioms EpsNets3D.Transversals.NetGraph.words_le
#print axioms EpsNets3D.Transversals.NetGraph.mem_subsets
#print axioms EpsNets3D.Transversals.NetGraph.subsets_le

-- 模块 · Matching/Route
#print axioms EpsNets3D.Transversals.NetGraph.Matching.back
#print axioms EpsNets3D.Transversals.NetGraph.Matching.swap_eq
#print axioms EpsNets3D.Transversals.NetGraph.Matching.separate.symm
#print axioms EpsNets3D.Transversals.NetGraph.Matching.separate.flip
#print axioms EpsNets3D.Transversals.NetGraph.Matching.separate.right
#print axioms EpsNets3D.Transversals.NetGraph.Matching.fixed_diff
#print axioms EpsNets3D.Transversals.NetGraph.Matching.opposite
#print axioms EpsNets3D.Transversals.NetGraph.Matching.join_else
#print axioms EpsNets3D.Transversals.NetGraph.Matching.join_start
#print axioms EpsNets3D.Transversals.NetGraph.Matching.join_end
#print axioms EpsNets3D.Transversals.NetGraph.Matching.released

-- 模块 · Matching/Augment
#print axioms EpsNets3D.Transversals.NetGraph.Matching.link_transfer
#print axioms EpsNets3D.Transversals.NetGraph.Matching.tail
#print axioms EpsNets3D.Transversals.NetGraph.Matching.gain
#print axioms EpsNets3D.Transversals.NetGraph.Matching.paired_iff
#print axioms EpsNets3D.Transversals.NetGraph.Matching.more

-- 模块 · Matching/Scan
#print axioms EpsNets3D.Transversals.NetGraph.Matching.menu_le
#print axioms EpsNets3D.Transversals.NetGraph.Matching.done
#print axioms EpsNets3D.Transversals.NetGraph.Matching.finished
#print axioms EpsNets3D.Transversals.NetGraph.Matching.larger
#print axioms EpsNets3D.Transversals.NetGraph.Matching.progress
#print axioms EpsNets3D.Transversals.NetGraph.Matching.local_output

-- 模块 · Matching/Short
#print axioms EpsNets3D.Transversals.NetGraph.Matching.no1
#print axioms EpsNets3D.Transversals.NetGraph.Matching.no2
#print axioms EpsNets3D.Transversals.NetGraph.Matching.no3
#print axioms EpsNets3D.Transversals.NetGraph.Matching.no4
#print axioms EpsNets3D.Transversals.NetGraph.Matching.no5

-- 模块 · Matching/Tips
#print axioms EpsNets3D.Transversals.NetGraph.Matching.loose_iff
#print axioms EpsNets3D.Transversals.NetGraph.Matching.exists_loose
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Compare.lonely
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Compare.busy
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Compare.partner
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Compare.other
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Heavy.tip
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Boost.tip
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Lit.tip
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Heavy.different
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Tip.busy
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Tip.apart
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Tip.pair
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Heavy.escape
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Boost.root

-- 模块 · Matching/End
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Compare.turn
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Compare.out
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Compare.nolight
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Quiet.flip
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Quiet.elsewhere
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Quiet.hh
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Quiet.bh
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Quiet.bb
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Quiet.only

-- 模块 · Matching/Flow
#print axioms EpsNets3D.Transversals.NetGraph.Matching.weight_le
#print axioms EpsNets3D.Transversals.NetGraph.Matching.nonlit
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Lit.used
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Compare.zero
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Compare.exposed
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Compare.limit
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Compare.sharp
#print axioms EpsNets3D.Transversals.NetGraph.Matching.some_lit
#print axioms EpsNets3D.Transversals.NetGraph.Matching.light_sum
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Quiet.balance

-- 模块 · Matching/Charge
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Charge.flip
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Tip.cost
#print axioms EpsNets3D.Transversals.NetGraph.Matching.Compare.charge

-- 模块 · Matching/Five
#print axioms EpsNets3D.Transversals.NetGraph.Matching.transpose
#print axioms EpsNets3D.Transversals.NetGraph.Matching.conservation
#print axioms EpsNets3D.Transversals.NetGraph.Matching.charge_total
#print axioms EpsNets3D.Transversals.NetGraph.Matching.bit_total
#print axioms EpsNets3D.Transversals.NetGraph.Matching.reindex
#print axioms EpsNets3D.Transversals.NetGraph.Matching.five
#print axioms EpsNets3D.Transversals.NetGraph.Matching.output_five

-- 模块 · NetGraph/Forced
#print axioms EpsNets3D.Transversals.NetGraph.forced_iff
#print axioms EpsNets3D.Transversals.NetGraph.required
#print axioms EpsNets3D.Transversals.NetGraph.mandatory
#print axioms EpsNets3D.Transversals.NetGraph.forced_lower
#print axioms EpsNets3D.Transversals.NetGraph.plan_iff
#print axioms EpsNets3D.Transversals.NetGraph.four

-- 模块 · NetGraph/Plans
#print axioms EpsNets3D.Transversals.NetGraph.need_attained
#print axioms EpsNets3D.Transversals.NetGraph.need_four
#print axioms EpsNets3D.Transversals.NetGraph.need_le
#print axioms EpsNets3D.Transversals.NetGraph.minimal_iff
#print axioms EpsNets3D.Transversals.NetGraph.nonempty_compatible
#print axioms EpsNets3D.Transversals.NetGraph.chosen
#print axioms EpsNets3D.Transversals.NetGraph.assembly_good
#print axioms EpsNets3D.Transversals.NetGraph.twice_selected
#print axioms EpsNets3D.Transversals.NetGraph.assembly_bound

-- 模块 · NetGraph/Rest
#print axioms EpsNets3D.Transversals.NetGraph.split_cost
#print axioms EpsNets3D.Transversals.NetGraph.rest_ok
#print axioms EpsNets3D.Transversals.NetGraph.contributes
#print axioms EpsNets3D.Transversals.NetGraph.deg_le
#print axioms EpsNets3D.Transversals.NetGraph.extra_rows
#print axioms EpsNets3D.Transversals.NetGraph.rest_bound

-- 模块 · NetGraph/Ratio
#print axioms EpsNets3D.Transversals.NetGraph.first_good
#print axioms EpsNets3D.Transversals.NetGraph.first_bound
#print axioms EpsNets3D.Transversals.NetGraph.feasible
#print axioms EpsNets3D.Transversals.NetGraph.choice_cost
#print axioms EpsNets3D.Transversals.NetGraph.ratio
#print axioms EpsNets3D.Transversals.NetGraph.approximation

-- 模块 · NetGraph/Bounds
#print axioms EpsNets3D.Transversals.NetGraph.domains
#print axioms EpsNets3D.Transversals.NetGraph.plane

#check EpsNets3D.Transversals.NetGraph.Matching.output_five
#check EpsNets3D.Transversals.NetGraph.domains
#check EpsNets3D.Transversals.NetGraph.plane
#check EpsNets3D.Transversals.NetGraph.approximation

-- 模块 · NetGraph/Decision
#print axioms EpsNets3D.Transversals.NetGraph.row_to_bits
#print axioms EpsNets3D.Transversals.NetGraph.check_line
#print axioms EpsNets3D.Transversals.NetGraph.check_one
#print axioms EpsNets3D.Transversals.NetGraph.check_dir
#print axioms EpsNets3D.Transversals.NetGraph.check_undir
#print axioms EpsNets3D.Transversals.NetGraph.table_size

-- 模块 · Lattice/Grid
#print axioms EpsNets3D.Transversals.Lattice.point_inj
#print axioms EpsNets3D.Transversals.Lattice.nonneg_sq
#print axioms EpsNets3D.Transversals.Lattice.sq_cast
#print axioms EpsNets3D.Transversals.Lattice.closer
#print axioms EpsNets3D.Transversals.Lattice.exact_table
#print axioms EpsNets3D.Transversals.Lattice.bounded_sq
#print axioms EpsNets3D.Transversals.Lattice.verified
#print axioms EpsNets3D.Transversals.Lattice.forced_test

-- 模块 · Lattice/Ports
#print axioms EpsNets3D.Transversals.Lattice.Incidence.active_iff
#print axioms EpsNets3D.Transversals.Lattice.Incidence.no_double
#print axioms EpsNets3D.Transversals.Lattice.Incidence.exact_signal
#print axioms EpsNets3D.Transversals.Lattice.Incidence.penalty_zero
#print axioms EpsNets3D.Transversals.Lattice.Incidence.delete_left

-- 模块 · Lattice/Assembly
#print axioms EpsNets3D.Transversals.Lattice.Assembly.aligned
#print axioms EpsNets3D.Transversals.Lattice.Assembly.vertex_sum
#print axioms EpsNets3D.Transversals.Lattice.Assembly.wire_sum
#print axioms EpsNets3D.Transversals.Lattice.Assembly.accounting
#print axioms EpsNets3D.Transversals.Lattice.Assembly.extract
#print axioms EpsNets3D.Transversals.Lattice.Assembly.realize
#print axioms EpsNets3D.Transversals.Lattice.Assembly.lower
#print axioms EpsNets3D.Transversals.Lattice.Assembly.upper

-- 模块 · Lattice/Composition
#print axioms EpsNets3D.Transversals.Lattice.complete_good
#print axioms EpsNets3D.Transversals.Lattice.edge_budget
#print axioms EpsNets3D.Transversals.Lattice.Assembly.base_ge
#print axioms EpsNets3D.Transversals.Lattice.Assembly.base_le
#print axioms EpsNets3D.Transversals.Lattice.Assembly.decision
#print axioms EpsNets3D.Transversals.Lattice.Assembly.optimum
#print axioms EpsNets3D.Transversals.Lattice.Assembly.conditional
#print axioms EpsNets3D.Transversals.Lattice.Chart.tally_sound
#print axioms EpsNets3D.Transversals.Lattice.Chart.dual_witness
#print axioms EpsNets3D.Transversals.Lattice.Chart.primal_witness
#print axioms EpsNets3D.Transversals.Lattice.Chart.lower
#print axioms EpsNets3D.Transversals.Lattice.Chart.checkedA
#print axioms EpsNets3D.Transversals.Lattice.Chart.checkedB
#print axioms EpsNets3D.Transversals.Lattice.Chart.checkedC
#print axioms EpsNets3D.Transversals.Lattice.Chart.checkedH
#print axioms EpsNets3D.Transversals.Lattice.Alternating.ordinary
#print axioms EpsNets3D.Transversals.Lattice.Alternating.pair
#print axioms EpsNets3D.Transversals.Lattice.Alternating.core
#print axioms EpsNets3D.Transversals.Lattice.Alternating.join
#print axioms EpsNets3D.Transversals.Lattice.Alternating.odd_wire
#print axioms EpsNets3D.Transversals.Lattice.Alternating.shift
#print axioms EpsNets3D.Transversals.Lattice.Chart.pair_plan
#print axioms EpsNets3D.Transversals.Lattice.Fitting.checked
#print axioms EpsNets3D.Transversals.Lattice.Fitting.ports
#print axioms EpsNets3D.Transversals.Lattice.Fitting.plan
#print axioms EpsNets3D.Transversals.Lattice.Track.length_ge
#print axioms EpsNets3D.Transversals.Lattice.Track.straight_length
#print axioms EpsNets3D.Transversals.Lattice.Track.realize
#print axioms EpsNets3D.Transversals.Lattice.Track.realize_odd
#print axioms EpsNets3D.Transversals.Lattice.Track.ordinary_bound
#print axioms EpsNets3D.Transversals.Lattice.Track.lower
#print axioms EpsNets3D.Transversals.Lattice.Track.lower_odd
#print axioms EpsNets3D.Transversals.Lattice.Chart.hub_lower
#print axioms EpsNets3D.Transversals.Lattice.Chart.hub_upper
#print axioms EpsNets3D.Transversals.Lattice.Placement.assemble
#print axioms EpsNets3D.Transversals.Lattice.Placement.budget
#print axioms EpsNets3D.Transversals.Lattice.Placement.exact_cost
#print axioms EpsNets3D.Transversals.Lattice.Incidence.sum_degrees
#print axioms EpsNets3D.Transversals.Lattice.Incidence.cubic_size
#print axioms EpsNets3D.Transversals.Lattice.Incidence.saving_bound
#print axioms EpsNets3D.Transversals.Lattice.Incidence.fractional
#print axioms EpsNets3D.Transversals.Lattice.Incidence.fractional_lower
#print axioms EpsNets3D.Transversals.Lattice.Physical.swap
#print axioms EpsNets3D.Transversals.Lattice.Physical.mem_key
#print axioms EpsNets3D.Transversals.Lattice.Physical.count
#print axioms EpsNets3D.Transversals.Lattice.Physical.build_cost
#print axioms EpsNets3D.Transversals.Lattice.Physical.Reduction.project
#print axioms EpsNets3D.Transversals.Lattice.Physical.Reduction.realize
#print axioms EpsNets3D.Transversals.Lattice.Cell.val_nonneg
#print axioms EpsNets3D.Transversals.Lattice.Cell.from_bit
#print axioms EpsNets3D.Transversals.Lattice.Cell.sum_unit
#print axioms EpsNets3D.Transversals.Lattice.Cell.splice_pay
#print axioms EpsNets3D.Transversals.Lattice.Cell.hit_splice
#print axioms EpsNets3D.Transversals.Lattice.Cell.mono
#print axioms EpsNets3D.Transversals.Lattice.Chart.mapped_pay
#print axioms EpsNets3D.Transversals.Lattice.Chart.mapped_hit
#print axioms EpsNets3D.Transversals.Lattice.Chart.mapped_plan
#print axioms EpsNets3D.Transversals.Lattice.Dot.nonneg
#print axioms EpsNets3D.Transversals.Lattice.Dot.side
#print axioms EpsNets3D.Transversals.Lattice.Dot.read
#print axioms EpsNets3D.Transversals.Lattice.Dot.write
#print axioms EpsNets3D.Transversals.Lattice.Route.read
#print axioms EpsNets3D.Transversals.Lattice.Route.count_enable
#print axioms EpsNets3D.Transversals.Lattice.Route.use_enable
#print axioms EpsNets3D.Transversals.Lattice.Route.write
#print axioms EpsNets3D.Transversals.Lattice.Route.wire
#print axioms EpsNets3D.Transversals.Lattice.Physical.Supplies.mono
#print axioms EpsNets3D.Transversals.Lattice.Physical.interpolate
#print axioms EpsNets3D.Transversals.Lattice.Physical.Fence.sound
#print axioms EpsNets3D.Transversals.Lattice.Physical.FourSides.ray
#print axioms EpsNets3D.Transversals.Lattice.Physical.FourSides.far
#print axioms EpsNets3D.Transversals.Lattice.Physical.GridSteps.far
#print axioms EpsNets3D.Transversals.Lattice.Physical.SquareRows.reduction
#print axioms EpsNets3D.Transversals.Lattice.Physical.SquareRows.support
#print axioms EpsNets3D.Transversals.Lattice.hit_allRows
#print axioms EpsNets3D.Transversals.Lattice.Layout.reduction
#print axioms EpsNets3D.Transversals.Lattice.Layout.uses
#print axioms EpsNets3D.Transversals.Lattice.Layout.price_bound
#print axioms EpsNets3D.Transversals.Lattice.Layout.read
#print axioms EpsNets3D.Transversals.Lattice.Layout.hubs
#print axioms EpsNets3D.Transversals.Lattice.Layout.wires
#print axioms EpsNets3D.Transversals.Lattice.Layout.write
#print axioms EpsNets3D.Transversals.Lattice.Layout.placement
#print axioms EpsNets3D.Transversals.Lattice.Layout.budget
#print axioms EpsNets3D.Transversals.Lattice.Layout.exact_cost
#print axioms EpsNets3D.Transversals.Lattice.Cell.indicator
#print axioms EpsNets3D.Transversals.Lattice.Cell.eval_unit
#print axioms EpsNets3D.Transversals.Lattice.Cell.eval_splice
#print axioms EpsNets3D.Transversals.Lattice.Cell.cover_splice
#print axioms EpsNets3D.Transversals.Lattice.Chart.eval_mapped
#print axioms EpsNets3D.Transversals.Lattice.Chart.cover_mapped
#print axioms EpsNets3D.Transversals.Lattice.Dot.fee
#print axioms EpsNets3D.Transversals.Lattice.Dot.read_real
#print axioms EpsNets3D.Transversals.Lattice.Route.read_real
#print axioms EpsNets3D.Transversals.Lattice.Physical.row_key
#print axioms EpsNets3D.Transversals.Lattice.Physical.fixed
#print axioms EpsNets3D.Transversals.Lattice.Physical.Reduction.split_cost
#print axioms EpsNets3D.Transversals.Lattice.Physical.Reduction.truncate
#print axioms EpsNets3D.Transversals.Lattice.Physical.Reduction.lift_cost
#print axioms EpsNets3D.Transversals.Lattice.cover_allRows
#print axioms EpsNets3D.Transversals.Lattice.Layout.fractional_price
#print axioms EpsNets3D.Transversals.Lattice.Layout.residual_lower
#print axioms EpsNets3D.Transversals.Lattice.Layout.program_lower
#print axioms EpsNets3D.Transversals.Lattice.Cell.hit_weight
#print axioms EpsNets3D.Transversals.Lattice.Cell.union_weight
#print axioms EpsNets3D.Transversals.Lattice.Cell.halves_sum
#print axioms EpsNets3D.Transversals.Lattice.Cell.halves_pos
#print axioms EpsNets3D.Transversals.Lattice.Cell.halves_hub
#print axioms EpsNets3D.Transversals.Lattice.Cell.halves_wire
#print axioms EpsNets3D.Transversals.Lattice.Layout.uniform_hubs
#print axioms EpsNets3D.Transversals.Lattice.Layout.oriented_wires
#print axioms EpsNets3D.Transversals.Lattice.Layout.program_upper
#print axioms EpsNets3D.Transversals.Lattice.Layout.exact_lp
#print axioms EpsNets3D.Transversals.Lattice.Physical.GridSteps.step50
#print axioms EpsNets3D.Transversals.Lattice.Physical.Framed.far
#print axioms EpsNets3D.Transversals.Lattice.Physical.rekey_key
#print axioms EpsNets3D.Transversals.Lattice.Physical.local150
#print axioms EpsNets3D.Transversals.Lattice.Physical.Window.metric_eq
#print axioms EpsNets3D.Transversals.Lattice.Physical.Window.lookup
#print axioms EpsNets3D.Transversals.Lattice.Physical.Window.image_row
#print axioms EpsNets3D.Transversals.Lattice.Physical.Window.pull_close
#print axioms EpsNets3D.Transversals.Lattice.Physical.Window.pull_edge
#print axioms EpsNets3D.Transversals.Lattice.Physical.Window.push_close
#print axioms EpsNets3D.Transversals.Lattice.Physical.Window.push_edge
#print axioms EpsNets3D.Transversals.Lattice.Physical.Window.supplies
#print axioms EpsNets3D.Transversals.Lattice.Physical.Window.transport_fence
#print axioms EpsNets3D.Transversals.Lattice.Physical.Window.all_sides
#print axioms EpsNets3D.Transversals.Lattice.Physical.Window.cover
#print axioms EpsNets3D.Transversals.Lattice.Physical.Window.original
#print axioms EpsNets3D.Transversals.Lattice.Physical.Window.fresh
#print axioms EpsNets3D.Transversals.Lattice.Physical.Axes.eq
#print axioms EpsNets3D.Transversals.Lattice.Physical.Axes.orient_at
#print axioms EpsNets3D.Transversals.Lattice.Physical.Window.portion
#print axioms EpsNets3D.Transversals.Lattice.Physical.GridSteps.portion
#print axioms EpsNets3D.Transversals.Lattice.Physical.join_portions
#print axioms EpsNets3D.Transversals.Lattice.Locality.direction
#print axioms EpsNets3D.Transversals.Lattice.Locality.support
#print axioms EpsNets3D.Transversals.Lattice.Locality.scale
#print axioms EpsNets3D.Transversals.Lattice.Locality.strict
#print axioms EpsNets3D.Transversals.Lattice.Locality.far
#print axioms EpsNets3D.Transversals.Lattice.Locality.all_targets

#check EpsNets3D.Transversals.Lattice.Assembly.conditional
#check EpsNets3D.Transversals.Lattice.Assembly.optimum
#check EpsNets3D.Transversals.Lattice.verified

-- 模块 · GridLift/Sidon
#print axioms EpsNets3D.Transversals.GridLift.radix
#print axioms EpsNets3D.Transversals.GridLift.cap_nonneg
#print axioms EpsNets3D.Transversals.GridLift.label_range
#print axioms EpsNets3D.Transversals.GridLift.label_inj
#print axioms EpsNets3D.Transversals.GridLift.sidon
#print axioms EpsNets3D.Transversals.GridLift.sidon_sq
#print axioms EpsNets3D.Transversals.GridLift.scale_ge
#print axioms EpsNets3D.Transversals.GridLift.scale_pos
#print axioms EpsNets3D.Transversals.GridLift.scale_room

-- 模块 · GridLift/Spread
#print axioms EpsNets3D.Transversals.GridLift.expand
#print axioms EpsNets3D.Transversals.GridLift.room
#print axioms EpsNets3D.Transversals.GridLift.trailing
#print axioms EpsNets3D.Transversals.GridLift.pair_unique
#print axioms EpsNets3D.Transversals.GridLift.radial_unique
#print axioms EpsNets3D.Transversals.GridLift.move_inj
#print axioms EpsNets3D.Transversals.GridLift.distortion

-- 模块 · GridLift/Margins
#print axioms EpsNets3D.Transversals.GridLift.height_pos
#print axioms EpsNets3D.Transversals.GridLift.adjacent
#print axioms EpsNets3D.Transversals.GridLift.distant
#print axioms EpsNets3D.Transversals.GridLift.move_bound
#print axioms EpsNets3D.Transversals.GridLift.radial

-- 模块 · GridLift/Code
#print axioms EpsNets3D.Transversals.GridLift.Code.form_eval
#print axioms EpsNets3D.Transversals.GridLift.Code.on_surface
#print axioms EpsNets3D.Transversals.GridLift.Code.rational
#print axioms EpsNets3D.Transversals.GridLift.Code.correct_tests

-- 模块 · GridLift/Coordinates
#print axioms EpsNets3D.Transversals.GridLift.phi_correct
#print axioms EpsNets3D.Transversals.GridLift.phi_form
#print axioms EpsNets3D.Transversals.GridLift.correct
#print axioms EpsNets3D.Transversals.GridLift.code_size

-- 模块 · GridLift/Distance
#print axioms EpsNets3D.Transversals.GridLift.Code.score_ge
#print axioms EpsNets3D.Transversals.GridLift.Code.distance_lt
#print axioms EpsNets3D.Transversals.GridLift.Code.distance_eq
#print axioms EpsNets3D.Transversals.GridLift.Code.distance_table
#print axioms EpsNets3D.Transversals.GridLift.Code.distance_self
#print axioms EpsNets3D.Transversals.GridLift.Code.valid_certificate

-- 模块 · GridLift/Keys
#print axioms EpsNets3D.Transversals.GridLift.eval_key
#print axioms EpsNets3D.Transversals.GridLift.test_lt
#print axioms EpsNets3D.Transversals.GridLift.test_eq
#print axioms EpsNets3D.Transversals.GridLift.key_middle
#print axioms EpsNets3D.Transversals.GridLift.gap
#print axioms EpsNets3D.Transversals.GridLift.target

-- 模块 · GridLift/Separate
#print axioms EpsNets3D.Transversals.GridLift.radial_distinct
#print axioms EpsNets3D.Transversals.GridLift.no_cross
#print axioms EpsNets3D.Transversals.GridLift.pairs
#print axioms EpsNets3D.Transversals.GridLift.no_ties
#print axioms EpsNets3D.Transversals.GridLift.radial_pos
#print axioms EpsNets3D.Transversals.GridLift.key_pos
#print axioms EpsNets3D.Transversals.GridLift.hyp_self
#print axioms EpsNets3D.Transversals.GridLift.hyp_pos
#print axioms EpsNets3D.Transversals.GridLift.distinct_points

-- 模块 · GridLift/Source
#print axioms EpsNets3D.Transversals.GridLift.row_iff
#print axioms EpsNets3D.Transversals.GridLift.source

-- 模块 · GridLift/Rows
#print axioms EpsNets3D.Transversals.GridLift.horizontal_test
#print axioms EpsNets3D.Transversals.GridLift.seven
#print axioms EpsNets3D.Transversals.GridLift.menu_iff
#print axioms EpsNets3D.Transversals.GridLift.menu_nonempty
#print axioms EpsNets3D.Transversals.GridLift.menu_size
#print axioms EpsNets3D.Transversals.GridLift.least_spec

-- 模块 · GridLift/Budget
#print axioms EpsNets3D.Transversals.GridLift.offset_small
#print axioms EpsNets3D.Transversals.GridLift.total_budget
#print axioms EpsNets3D.Transversals.GridLift.reduction

-- 模块 · GridLift/Compress
#print axioms EpsNets3D.Transversals.GridLift.index_size
#print axioms EpsNets3D.Transversals.GridLift.successor
#print axioms EpsNets3D.Transversals.GridLift.index_mono
#print axioms EpsNets3D.Transversals.GridLift.index_succ
#print axioms EpsNets3D.Transversals.GridLift.index_two
#print axioms EpsNets3D.Transversals.GridLift.index_diff
#print axioms EpsNets3D.Transversals.GridLift.one_diff
#print axioms EpsNets3D.Transversals.GridLift.reduced
#print axioms EpsNets3D.Transversals.GridLift.comparison
#print axioms EpsNets3D.Transversals.GridLift.dom_compressed

-- 模块 · GridLift/Uniform
#print axioms EpsNets3D.Transversals.GridLift.size_eval
#print axioms EpsNets3D.Transversals.GridLift.uniform

#check EpsNets3D.Transversals.GridLift.uniform
#check EpsNets3D.Transversals.GridLift.reduction
#check EpsNets3D.Transversals.GridLift.no_ties
#check EpsNets3D.Transversals.GridLift.total_budget

-- 模块 · GridLift/Disk
#print axioms EpsNets3D.Transversals.GridLift.Disk.D_pos
#print axioms EpsNets3D.Transversals.GridLift.Disk.D_room
#print axioms EpsNets3D.Transversals.GridLift.Disk.rad_le
#print axioms EpsNets3D.Transversals.GridLift.Disk.correct
#print axioms EpsNets3D.Transversals.GridLift.Disk.size
#print axioms EpsNets3D.Transversals.GridLift.Disk.xy_form
#print axioms EpsNets3D.Transversals.GridLift.Disk.valid

-- 模块 · GridLift/Transfer
#print axioms EpsNets3D.Transversals.GridLift.Disk.dot
#print axioms EpsNets3D.Transversals.GridLift.Disk.key
#print axioms EpsNets3D.Transversals.GridLift.Disk.strict
#print axioms EpsNets3D.Transversals.GridLift.Disk.preserve
#print axioms EpsNets3D.Transversals.GridLift.Disk.injective
#print axioms EpsNets3D.Transversals.GridLift.Disk.transfer

#check EpsNets3D.Transversals.GridLift.Disk.transfer

-- 模块 · Mesh/Degree
#print axioms EpsNets3D.Transversals.Treetop.Mesh.linear
#print axioms EpsNets3D.Transversals.Treetop.Mesh.quad
#print axioms EpsNets3D.Transversals.Treetop.Mesh.deg
#print axioms EpsNets3D.Transversals.Treetop.Mesh.absent
#print axioms EpsNets3D.Transversals.Treetop.Mesh.avoid4
#print axioms EpsNets3D.Transversals.Treetop.Mesh.avoid5

-- 模块 · Mesh/Fill
#print axioms EpsNets3D.Transversals.Treetop.Mesh.forbidden
#print axioms EpsNets3D.Transversals.Treetop.Mesh.coord_move
#print axioms EpsNets3D.Transversals.Treetop.Mesh.replace_one
#print axioms EpsNets3D.Transversals.Treetop.Mesh.fill
#print axioms EpsNets3D.Transversals.Treetop.Mesh.budget_le

-- 模块 · Mesh/Round
#print axioms EpsNets3D.Transversals.Treetop.Mesh.inj
#print axioms EpsNets3D.Transversals.Treetop.Mesh.rounded

-- 模块 · Treetop/Gauge
#print axioms EpsNets3D.Transversals.Treetop.Gauge.pos
#print axioms EpsNets3D.Transversals.Treetop.Gauge.one
#print axioms EpsNets3D.Transversals.Treetop.Gauge.hp
#print axioms EpsNets3D.Transversals.Treetop.Gauge.lp
#print axioms EpsNets3D.Transversals.Treetop.Gauge.dp
#print axioms EpsNets3D.Transversals.Treetop.Gauge.h1
#print axioms EpsNets3D.Transversals.Treetop.Gauge.l1
#print axioms EpsNets3D.Transversals.Treetop.Gauge.d1
#print axioms EpsNets3D.Transversals.Treetop.Gauge.hm
#print axioms EpsNets3D.Transversals.Treetop.Gauge.lm
#print axioms EpsNets3D.Transversals.Treetop.Gauge.hs
#print axioms EpsNets3D.Transversals.Treetop.Gauge.ha
#print axioms EpsNets3D.Transversals.Treetop.Gauge.la
#print axioms EpsNets3D.Transversals.Treetop.Gauge.hz
#print axioms EpsNets3D.Transversals.Treetop.Gauge.ho
#print axioms EpsNets3D.Transversals.Treetop.Gauge.lz
#print axioms EpsNets3D.Transversals.Treetop.Gauge.half_hi
#print axioms EpsNets3D.Transversals.Treetop.Gauge.half_lo
#print axioms EpsNets3D.Transversals.Treetop.Gauge.cancel
#print axioms EpsNets3D.Transversals.Treetop.Gauge.shift
#print axioms EpsNets3D.Transversals.Treetop.Gauge.margin
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Up.more
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Low.more
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Low.nz
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Up.mul
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Low.mul
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Low.inv
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Low.of_pos
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Up.neg
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Up.add
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Up.sub
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Up.sq
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Up.div

-- 模块 · Treetop/Error
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Ap.more
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Ap.eq
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Up.ap
#print axioms EpsNets3D.Transversals.Treetop.Gauge.error
#print axioms EpsNets3D.Transversals.Treetop.Gauge.small
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Ap.neg
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Ap.add
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Ap.sub
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Ap.mul
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Ap.sq
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Ap.pos
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Ap.stay
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Ap.inv
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Ap.div
#print axioms EpsNets3D.Transversals.Treetop.Gauge.unit
#print axioms EpsNets3D.Transversals.Treetop.Gauge.zero
#print axioms EpsNets3D.Transversals.Treetop.Gauge.two
#print axioms EpsNets3D.Transversals.Treetop.Gauge.one_low

#check EpsNets3D.Transversals.Treetop.Mesh.rounded
#check EpsNets3D.Transversals.Treetop.Gauge.Ap.div

-- 模块 · Treetop/Row
#print axioms EpsNets3D.Transversals.Treetop.R.ext
#print axioms EpsNets3D.Transversals.Treetop.R.pair_plus
#print axioms EpsNets3D.Transversals.Treetop.R.pair_diff
#print axioms EpsNets3D.Transversals.Treetop.R.pair_scale
#print axioms EpsNets3D.Transversals.Treetop.R.Near.more
#print axioms EpsNets3D.Transversals.Treetop.R.Near.eq
#print axioms EpsNets3D.Transversals.Treetop.R.Near.plus
#print axioms EpsNets3D.Transversals.Treetop.R.Near.diff
#print axioms EpsNets3D.Transversals.Treetop.R.Near.scale
#print axioms EpsNets3D.Transversals.Treetop.R.Near.pair

-- 模块 · Treetop/Minor
#print axioms EpsNets3D.Transversals.Treetop.R.kills
#print axioms EpsNets3D.Transversals.Treetop.R.test_h
#print axioms EpsNets3D.Transversals.Treetop.R.at_limit
#print axioms EpsNets3D.Transversals.Treetop.R.near_minor
#print axioms EpsNets3D.Transversals.Treetop.R.near_test

-- 模块 · Treetop/Jet
#print axioms EpsNets3D.Transversals.Treetop.Jet.Small.base
#print axioms EpsNets3D.Transversals.Treetop.Jet.Small.tan
#print axioms EpsNets3D.Transversals.Treetop.exact_step
#print axioms EpsNets3D.Transversals.Treetop.Fit.base
#print axioms EpsNets3D.Transversals.Treetop.expand_slope
#print axioms EpsNets3D.Transversals.Treetop.Fit.slope_near
#print axioms EpsNets3D.Transversals.Treetop.Fit.residue_near

-- 模块 · Treetop/Plane
#print axioms EpsNets3D.Transversals.Treetop.Plane.lift
#print axioms EpsNets3D.Transversals.Treetop.contacts
#print axioms EpsNets3D.Transversals.Treetop.Aligned.eq
#print axioms EpsNets3D.Transversals.Treetop.Rig.other
#print axioms EpsNets3D.Transversals.Treetop.Rig.same

-- 模块 · Treetop/Mesh
#print axioms EpsNets3D.Transversals.Treetop.Jet.mesh_pos
#print axioms EpsNets3D.Transversals.Treetop.Jet.slot_bound
#print axioms EpsNets3D.Transversals.Treetop.Jet.point_bound
#print axioms EpsNets3D.Transversals.Treetop.Jet.shrink
#print axioms EpsNets3D.Transversals.Treetop.Jet.near_slot
#print axioms EpsNets3D.Transversals.Treetop.Jet.norm_read

-- 模块 · Treetop/Read
#print axioms EpsNets3D.Transversals.Treetop.Jet.rest
#print axioms EpsNets3D.Transversals.Treetop.Jet.rest_bound
#print axioms EpsNets3D.Transversals.Treetop.Jet.fit_read

-- 模块 · Treetop/Sphere
#print axioms EpsNets3D.Transversals.Treetop.Jet.identity
#print axioms EpsNets3D.Transversals.Treetop.Jet.ball

-- 模块 · Treetop/Build
#print axioms EpsNets3D.Transversals.Treetop.four_inj
#print axioms EpsNets3D.Transversals.Treetop.Support.delaunay
#print axioms EpsNets3D.Transversals.Treetop.build

#check EpsNets3D.Transversals.Treetop.build
#check EpsNets3D.Transversals.Treetop.Support.delaunay

-- 模块 · Treetop/Magnitude
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Ap.trim
#print axioms EpsNets3D.Transversals.Treetop.Gauge.Ap.to_const
#print axioms EpsNets3D.Transversals.Treetop.Gauge.spread
#print axioms EpsNets3D.Transversals.Treetop.Gauge.h_add
#print axioms EpsNets3D.Transversals.Treetop.Gauge.l_add
#print axioms EpsNets3D.Transversals.Treetop.Gauge.small1
#print axioms EpsNets3D.Transversals.Treetop.Gauge.ls
#print axioms EpsNets3D.Transversals.Treetop.Gauge.lo_times
#print axioms EpsNets3D.Transversals.Treetop.Gauge.low_square
#print axioms EpsNets3D.Transversals.Treetop.Gauge.lo_eq
#print axioms EpsNets3D.Transversals.Treetop.Gauge.up_const
#print axioms EpsNets3D.Transversals.Treetop.Gauge.up_pos
#print axioms EpsNets3D.Transversals.Treetop.Gauge.low_pos
#print axioms EpsNets3D.Transversals.Treetop.Gauge.inv_low
#print axioms EpsNets3D.Transversals.Treetop.Gauge.δpow
#print axioms EpsNets3D.Transversals.Treetop.Gauge.low_mul
#print axioms EpsNets3D.Transversals.Treetop.Gauge.sub_bound

-- 模块 · Treetop/Bend
#print axioms EpsNets3D.Transversals.Treetop.Bend.Digit.two
#print axioms EpsNets3D.Transversals.Treetop.Bend.Digit.pos
#print axioms EpsNets3D.Transversals.Treetop.Bend.Digit.up
#print axioms EpsNets3D.Transversals.Treetop.Bend.Digit.unit
#print axioms EpsNets3D.Transversals.Treetop.Bend.sum_lo
#print axioms EpsNets3D.Transversals.Treetop.Bend.sum_hi
#print axioms EpsNets3D.Transversals.Treetop.Bend.sum_pos
#print axioms EpsNets3D.Transversals.Treetop.Bend.wedge_eq
#print axioms EpsNets3D.Transversals.Treetop.Bend.wedge_low
#print axioms EpsNets3D.Transversals.Treetop.Bend.sol_eq
#print axioms EpsNets3D.Transversals.Treetop.Bend.solve
#print axioms EpsNets3D.Transversals.Treetop.Bend.third_eq
#print axioms EpsNets3D.Transversals.Treetop.Bend.third_low

-- 模块 · Treetop/Unit
#print axioms EpsNets3D.Transversals.Treetop.Bend.const3
#print axioms EpsNets3D.Transversals.Treetop.Bend.const4
#print axioms EpsNets3D.Transversals.Treetop.Bend.const6
#print axioms EpsNets3D.Transversals.Treetop.Bend.third
#print axioms EpsNets3D.Transversals.Treetop.Bend.sixth
#print axioms EpsNets3D.Transversals.Treetop.Bend.a_near
#print axioms EpsNets3D.Transversals.Treetop.Bend.c_near
#print axioms EpsNets3D.Transversals.Treetop.Bend.sum_near
#print axioms EpsNets3D.Transversals.Treetop.Bend.p_near
#print axioms EpsNets3D.Transversals.Treetop.Bend.q_near

-- 模块 · Treetop/Trace
#print axioms EpsNets3D.Transversals.Treetop.Bend.Trace.approx
#print axioms EpsNets3D.Transversals.Treetop.Bend.Trace.det_near
#print axioms EpsNets3D.Transversals.Treetop.Bend.Trace.det_low
#print axioms EpsNets3D.Transversals.Treetop.Bend.Trace.solve_near
#print axioms EpsNets3D.Transversals.Treetop.Bend.Trace.normal
#print axioms EpsNets3D.Transversals.Treetop.Bend.Trace.third
#print axioms EpsNets3D.Transversals.Treetop.Bend.pulled
#print axioms EpsNets3D.Transversals.Treetop.Bend.pulled'
#print axioms EpsNets3D.Transversals.Treetop.Bend.Trace.away

-- 模块 · Treetop/Child
#print axioms EpsNets3D.Transversals.Treetop.Bend.digit_values
#print axioms EpsNets3D.Transversals.Treetop.Bend.shrink
#print axioms EpsNets3D.Transversals.Treetop.Bend.Tiny.down
#print axioms EpsNets3D.Transversals.Treetop.Bend.small_shift
#print axioms EpsNets3D.Transversals.Treetop.Bend.err_shift
#print axioms EpsNets3D.Transversals.Treetop.Bend.tight

-- 模块 · Treetop/Leading
#print axioms EpsNets3D.Transversals.Treetop.Bend.Leading.tiny
#print axioms EpsNets3D.Transversals.Treetop.Bend.leading
#print axioms EpsNets3D.Transversals.Treetop.Bend.bow_mul
#print axioms EpsNets3D.Transversals.Treetop.Bend.bow_near
#print axioms EpsNets3D.Transversals.Treetop.Bend.leading_trace
#print axioms EpsNets3D.Transversals.Treetop.Bend.Leading.gap

-- 模块 · Treetop/Prefix
#print axioms EpsNets3D.Transversals.Treetop.Bend.sameX
#print axioms EpsNets3D.Transversals.Treetop.Bend.sameY
#print axioms EpsNets3D.Transversals.Treetop.Bend.sameZ
#print axioms EpsNets3D.Transversals.Treetop.Bend.encoded
#print axioms EpsNets3D.Transversals.Treetop.Bend.apart

-- 模块 · Treetop/Walk
#print axioms EpsNets3D.Transversals.Treetop.Bend.walk_small
#print axioms EpsNets3D.Transversals.Treetop.Bend.Split.same
#print axioms EpsNets3D.Transversals.Treetop.Bend.walk_split
#print axioms EpsNets3D.Transversals.Treetop.Bend.schedule_length
#print axioms EpsNets3D.Transversals.Treetop.Bend.scheduled
#print axioms EpsNets3D.Transversals.Treetop.Bend.divide

-- 模块 · Treetop/Normal
#print axioms EpsNets3D.Transversals.Treetop.Bend.normal_base
#print axioms EpsNets3D.Transversals.Treetop.Bend.normal_tan
#print axioms EpsNets3D.Transversals.Treetop.Bend.swapped
#print axioms EpsNets3D.Transversals.Treetop.Bend.det_eq
#print axioms EpsNets3D.Transversals.Treetop.Bend.det_low
#print axioms EpsNets3D.Transversals.Treetop.Bend.away_eq
#print axioms EpsNets3D.Transversals.Treetop.Bend.move_base

-- 模块 · Treetop/Answer
#print axioms EpsNets3D.Transversals.Treetop.Bend.Split.answer
#print axioms EpsNets3D.Transversals.Treetop.Bend.Answer.away
#print axioms EpsNets3D.Transversals.Treetop.Bend.Split.third
#print axioms EpsNets3D.Transversals.Treetop.Bend.embed
#print axioms EpsNets3D.Transversals.Treetop.Bend.Answer.plane
#print axioms EpsNets3D.Transversals.Treetop.Bend.positive

-- 模块 · Treetop/Forest
#print axioms EpsNets3D.Transversals.Treetop.Bend.Forest.pos
#print axioms EpsNets3D.Transversals.Treetop.Bend.Forest.leaf
#print axioms EpsNets3D.Transversals.Treetop.Bend.Forest.spread
#print axioms EpsNets3D.Transversals.Treetop.Bend.Forest.split
#print axioms EpsNets3D.Transversals.Treetop.Bend.Forest.outer
#print axioms EpsNets3D.Transversals.Treetop.Bend.Forest.support

-- 模块 · Treetop/Mark
#print axioms EpsNets3D.Transversals.Treetop.Choice.rise
#print axioms EpsNets3D.Transversals.Treetop.Choice.far
#print axioms EpsNets3D.Transversals.Treetop.Choice.lower
#print axioms EpsNets3D.Transversals.Treetop.Choice.upper
#print axioms EpsNets3D.Transversals.Treetop.Choice.upper'
#print axioms EpsNets3D.Transversals.Treetop.Choice.base_one
#print axioms EpsNets3D.Transversals.Treetop.Choice.base_large
#print axioms EpsNets3D.Transversals.Treetop.Choice.base_pos
#print axioms EpsNets3D.Transversals.Treetop.Choice.base_next
#print axioms EpsNets3D.Transversals.Treetop.Choice.ge_time
#print axioms EpsNets3D.Transversals.Treetop.Choice.has_time
#print axioms EpsNets3D.Transversals.Treetop.Choice.horizon
#print axioms EpsNets3D.Transversals.Treetop.Choice.small_symbol

-- 模块 · Treetop/Gap
#print axioms EpsNets3D.Transversals.Treetop.Choice.nonneg
#print axioms EpsNets3D.Transversals.Treetop.Choice.before
#print axioms EpsNets3D.Transversals.Treetop.Choice.at_high
#print axioms EpsNets3D.Transversals.Treetop.Choice.after
#print axioms EpsNets3D.Transversals.Treetop.Choice.part
#print axioms EpsNets3D.Transversals.Treetop.Choice.gap_low
#print axioms EpsNets3D.Transversals.Treetop.Choice.gap_high
#print axioms EpsNets3D.Transversals.Treetop.Choice.gap_after

-- 模块 · Treetop/Spacing
#print axioms EpsNets3D.Transversals.Treetop.Choice.ratio_iff
#print axioms EpsNets3D.Transversals.Treetop.Choice.far_left
#print axioms EpsNets3D.Transversals.Treetop.Choice.left_big
#print axioms EpsNets3D.Transversals.Treetop.Choice.time_jump
#print axioms EpsNets3D.Transversals.Treetop.Choice.space_pair
#print axioms EpsNets3D.Transversals.Treetop.Choice.space_unit

-- 模块 · Treetop/Inner
#print axioms EpsNets3D.Transversals.Treetop.Choice.offset
#print axioms EpsNets3D.Transversals.Treetop.Choice.interpolation
#print axioms EpsNets3D.Transversals.Treetop.Choice.slope_bound
#print axioms EpsNets3D.Transversals.Treetop.Choice.strict
#print axioms EpsNets3D.Transversals.Treetop.Choice.step

#check EpsNets3D.Transversals.Treetop.Bend.Forest.support
#check EpsNets3D.Transversals.Treetop.Choice.strict
#check EpsNets3D.Transversals.Treetop.Choice.space_pair

-- 模块 · Treetop/Levels
#print axioms EpsNets3D.Transversals.Treetop.Levels.twice
#print axioms EpsNets3D.Transversals.Treetop.Levels.hist
#print axioms EpsNets3D.Transversals.Treetop.Levels.card_leaf
#print axioms EpsNets3D.Transversals.Treetop.Levels.card_sites
#print axioms EpsNets3D.Transversals.Treetop.Levels.replace_sep
#print axioms EpsNets3D.Transversals.Treetop.Levels.projection

-- 模块 · Treetop/Count
#print axioms EpsNets3D.Transversals.Treetop.Levels.secmem
#print axioms EpsNets3D.Transversals.Treetop.Levels.occ
#print axioms EpsNets3D.Transversals.Treetop.Levels.pair_count
#print axioms EpsNets3D.Transversals.Treetop.Levels.count_ordered
#print axioms EpsNets3D.Transversals.Treetop.Levels.independence

-- 模块 · Treetop/Delete
#print axioms EpsNets3D.Transversals.Treetop.Levels.general_pull
#print axioms EpsNets3D.Transversals.Treetop.Levels.delaunay_pull
#print axioms EpsNets3D.Transversals.Treetop.Levels.avoid_push
#print axioms EpsNets3D.Transversals.Treetop.Levels.select_sites

-- 模块 · Treetop/Clock
#print axioms EpsNets3D.Transversals.Treetop.Levels.code_inj
#print axioms EpsNets3D.Transversals.Treetop.Levels.code_along
#print axioms EpsNets3D.Transversals.Treetop.Levels.selection
#print axioms EpsNets3D.Transversals.Treetop.Levels.clock_start
#print axioms EpsNets3D.Transversals.Treetop.Levels.clock_bound
#print axioms EpsNets3D.Transversals.Treetop.Levels.manufacture

-- 模块 · Treetop/Size
#print axioms EpsNets3D.Transversals.Treetop.Levels.Size.kpos
#print axioms EpsNets3D.Transversals.Treetop.Levels.Size.many
#print axioms EpsNets3D.Transversals.Treetop.Levels.Size.high
#print axioms EpsNets3D.Transversals.Treetop.Levels.Size.full
#print axioms EpsNets3D.Transversals.Treetop.Levels.Size.block_le
#print axioms EpsNets3D.Transversals.Treetop.Levels.Size.nbig
#print axioms EpsNets3D.Transversals.Treetop.Levels.Size.height
#print axioms EpsNets3D.Transversals.Treetop.Levels.Size.logpos
#print axioms EpsNets3D.Transversals.Treetop.Levels.Size.lower
#print axioms EpsNets3D.Transversals.Treetop.Levels.Size.copy_code
#print axioms EpsNets3D.Transversals.Treetop.Levels.Size.axes

-- 模块 · Treetop/Radius
#print axioms EpsNets3D.Transversals.Treetop.Levels.Size.huge
#print axioms EpsNets3D.Transversals.Treetop.Levels.Size.stage
#print axioms EpsNets3D.Transversals.Treetop.Levels.Size.poly
#print axioms EpsNets3D.Transversals.Treetop.Levels.Size.forest
#print axioms EpsNets3D.Transversals.Treetop.Levels.Size.room

-- 模块 · Treetop/Finite
#print axioms EpsNets3D.Transversals.Treetop.Levels.prescribed
#print axioms EpsNets3D.Transversals.Treetop.Levels.finite_bound
#print axioms EpsNets3D.Transversals.Treetop.Levels.threshold_pos
#print axioms EpsNets3D.Transversals.Treetop.Levels.between

-- 模块 · Treetop/Threshold
#print axioms EpsNets3D.Transversals.Treetop.Levels.threshold_log
#print axioms EpsNets3D.Transversals.Treetop.Levels.hreal
#print axioms EpsNets3D.Transversals.Treetop.Levels.below
#print axioms EpsNets3D.Transversals.Treetop.Levels.log_cap
#print axioms EpsNets3D.Transversals.Treetop.Levels.Enough.up
#print axioms EpsNets3D.Transversals.Treetop.Levels.enough

-- 模块 · Treetop/Rate
#print axioms EpsNets3D.Transversals.Treetop.Levels.Enough.next
#print axioms EpsNets3D.Transversals.Treetop.Levels.Enough.cap
#print axioms EpsNets3D.Transversals.Treetop.Levels.Enough.rate
#print axioms EpsNets3D.Transversals.Treetop.Levels.Enough.bound
#print axioms EpsNets3D.Transversals.Treetop.Levels.loss

-- 模块 · Treetop/Delaunay
#print axioms EpsNets3D.Transversals.Treetop.Levels.to_bits
#print axioms EpsNets3D.Transversals.Treetop.Levels.delaunay_rate

-- 模块 · Treetop/Faces
#print axioms EpsNets3D.Transversals.Treetop.Levels.value5
#print axioms EpsNets3D.Transversals.Treetop.Levels.onto5
#print axioms EpsNets3D.Transversals.Treetop.Levels.proper5
#print axioms EpsNets3D.Transversals.Treetop.Levels.spans_full
#print axioms EpsNets3D.Transversals.Treetop.Levels.at_most
#print axioms EpsNets3D.Transversals.Treetop.Levels.side_iff

-- 模块 · Treetop/Tetra
#print axioms EpsNets3D.Transversals.Treetop.Levels.pass_face
#print axioms EpsNets3D.Transversals.Treetop.Levels.project
#print axioms EpsNets3D.Transversals.Treetop.Levels.dual
#print axioms EpsNets3D.Transversals.Treetop.Levels.tetra

-- 模块 · Treetop/Color
#print axioms EpsNets3D.Transversals.Treetop.Levels.no_mono

#check EpsNets3D.Transversals.Treetop.Levels.tetra
#check EpsNets3D.Transversals.Treetop.Levels.delaunay_rate
#check EpsNets3D.Transversals.Treetop.Levels.finite_bound
#check EpsNets3D.Transversals.Treetop.Levels.side_iff
#check EpsNets3D.Transversals.Treetop.Levels.no_mono

-- 模块 · Shared/Penalty
#print axioms EpsNets3D.Transversals.Shared.room
#print axioms EpsNets3D.Transversals.Shared.expected_penalty

-- 模块 · Shared/Thin
#print axioms EpsNets3D.Transversals.Shared.price_pos
#print axioms EpsNets3D.Transversals.Shared.bounds
#print axioms EpsNets3D.Transversals.Shared.prob_le
#print axioms EpsNets3D.Transversals.Shared.thinning_cost

-- 模块 · Shared/Stars
#print axioms EpsNets3D.Transversals.Shared.star_sum
#print axioms EpsNets3D.Transversals.Shared.subadditive
#print axioms EpsNets3D.Transversals.Shared.Double.sum
#print axioms EpsNets3D.Transversals.Shared.Double.bound
#print axioms EpsNets3D.Transversals.Shared.Compatible.insert

-- 模块 · Shared/Extend
#print axioms EpsNets3D.Transversals.Shared.available
#print axioms EpsNets3D.Transversals.Shared.keep
#print axioms EpsNets3D.Transversals.Shared.extra
#print axioms EpsNets3D.Transversals.Shared.allowed

-- 模块 · Shared/Color
#print axioms EpsNets3D.Transversals.Shared.empty
#print axioms EpsNets3D.Transversals.Shared.Double.share
#print axioms EpsNets3D.Transversals.Shared.coloring
#print axioms EpsNets3D.Transversals.Shared.MatchingLaw.paid

-- 模块 · Shared/Local
#print axioms EpsNets3D.Transversals.Shared.chosen_one
#print axioms EpsNets3D.Transversals.Shared.view
#print axioms EpsNets3D.Transversals.Shared.bit_agenda
#print axioms EpsNets3D.Transversals.Shared.indicator
#print axioms EpsNets3D.Transversals.Shared.heavy

-- 模块 · Shared/Cost
#print axioms EpsNets3D.Transversals.Shared.cap
#print axioms EpsNets3D.Transversals.Shared.minimize
#print axioms EpsNets3D.Transversals.Shared.complete
#print axioms EpsNets3D.Transversals.Shared.in_panel
#print axioms EpsNets3D.Transversals.Shared.missing_mem

-- 模块 · Shared/Repair
#print axioms EpsNets3D.Transversals.Shared.one
#print axioms EpsNets3D.Transversals.Shared.few
#print axioms EpsNets3D.Transversals.Shared.average

-- 模块 · Shared/Active
#print axioms EpsNets3D.Transversals.Shared.Double.light
#print axioms EpsNets3D.Transversals.Shared.light_bound
#print axioms EpsNets3D.Transversals.Shared.star_min
#print axioms EpsNets3D.Transversals.Shared.per_row
#print axioms EpsNets3D.Transversals.Shared.kept_fixed
#print axioms EpsNets3D.Transversals.Shared.kept_expected

-- 模块 · Shared/Round
#print axioms EpsNets3D.Transversals.Shared.factor_mono
#print axioms EpsNets3D.Transversals.Shared.half_floor
#print axioms EpsNets3D.Transversals.Shared.upper_le
#print axioms EpsNets3D.Transversals.Shared.rate
#print axioms EpsNets3D.Transversals.Shared.combine
#print axioms EpsNets3D.Transversals.Shared.shared_rounding

-- 模块 · Shared/Log
#print axioms EpsNets3D.Transversals.Shared.pay_each
#print axioms EpsNets3D.Transversals.Shared.fail_product
#print axioms EpsNets3D.Transversals.Shared.fail_le
#print axioms EpsNets3D.Transversals.Shared.purchases
#print axioms EpsNets3D.Transversals.Shared.logarithmic

-- 模块 · Shared/Single
#print axioms EpsNets3D.Transversals.Shared.test
#print axioms EpsNets3D.Transversals.Shared.norm_mass
#print axioms EpsNets3D.Transversals.Shared.single
#print axioms EpsNets3D.Transversals.Shared.single_le
#print axioms EpsNets3D.Transversals.Shared.single_bound

-- 模块 · Shared/Graph
#print axioms EpsNets3D.Transversals.Shared.shifted
#print axioms EpsNets3D.Transversals.Shared.moves
#print axioms EpsNets3D.Transversals.Shared.link
#print axioms EpsNets3D.Transversals.Shared.graph_iff
#print axioms EpsNets3D.Transversals.Shared.solvable_graph
#print axioms EpsNets3D.Transversals.Shared.linked_graph
#print axioms EpsNets3D.Transversals.Shared.double_graph

-- 模块 · Shared/Upper
#print axioms EpsNets3D.Transversals.Shared.cheap_graph
#print axioms EpsNets3D.Transversals.Shared.graph_tests
#print axioms EpsNets3D.Transversals.Shared.max_degree
#print axioms EpsNets3D.Transversals.Shared.onto
#print axioms EpsNets3D.Transversals.Shared.demand_nonempty
#print axioms EpsNets3D.Transversals.Shared.dest_nonempty
#print axioms EpsNets3D.Transversals.Shared.kappa_pos
#print axioms EpsNets3D.Transversals.Shared.graph_bound
#print axioms EpsNets3D.Transversals.Shared.source_bound

-- 模块 · Shared/Limit
#print axioms EpsNets3D.Transversals.Shared.axes
#print axioms EpsNets3D.Transversals.Shared.factor_leading
#print axioms EpsNets3D.Transversals.Shared.size_leading
#print axioms EpsNets3D.Transversals.Shared.scaled
#print axioms EpsNets3D.Transversals.Shared.uniform_upper

#check EpsNets3D.Transversals.Shared.coloring
#check EpsNets3D.Transversals.Shared.shared_rounding
#check EpsNets3D.Transversals.Shared.logarithmic
#check EpsNets3D.Transversals.Shared.graph_iff
#check EpsNets3D.Transversals.Shared.source_bound
#check EpsNets3D.Transversals.Shared.graph_bound
#check EpsNets3D.Transversals.Shared.uniform_upper

-- 模块 · Packet/Base
#print axioms EpsNets3D.Transversals.Packet.tint_clear
#print axioms EpsNets3D.Transversals.Packet.profit_digit
#print axioms EpsNets3D.Transversals.Packet.demand_explicit
#print axioms EpsNets3D.Transversals.Packet.all_true

-- 模块 · Packet/Digit
#print axioms EpsNets3D.Transversals.Packet.exact_wage
#print axioms EpsNets3D.Transversals.Packet.local_safe
#print axioms EpsNets3D.Transversals.Packet.word_exists

-- 模块 · Packet/Chain
#print axioms EpsNets3D.Transversals.Packet.combine_card
#print axioms EpsNets3D.Transversals.Packet.clear_both
#print axioms EpsNets3D.Transversals.Packet.chain_bound
#print axioms EpsNets3D.Transversals.Packet.total_risk

-- 模块 · Packet/Iterate
#print axioms EpsNets3D.Transversals.Packet.Roll.safe.extend
#print axioms EpsNets3D.Transversals.Packet.iterate

-- 模块 · Packet/Close
#print axioms EpsNets3D.Transversals.Packet.Sheet.maximize
#print axioms EpsNets3D.Transversals.Packet.Sheet.close
#print axioms EpsNets3D.Transversals.Packet.robust_le

-- 模块 · Packet/Many
#print axioms EpsNets3D.Transversals.Packet.union_bound
#print axioms EpsNets3D.Transversals.Packet.many

-- 模块 · Packet/Lens
#print axioms EpsNets3D.Transversals.Packet.inside
#print axioms EpsNets3D.Transversals.Packet.outside
#print axioms EpsNets3D.Transversals.Packet.digit_sign
#print axioms EpsNets3D.Transversals.Packet.disjoint_input
#print axioms EpsNets3D.Transversals.Packet.disjoint_output
#print axioms EpsNets3D.Transversals.Packet.alphabet

-- 模块 · Packet/Box
#print axioms EpsNets3D.Transversals.Packet.stable
#print axioms EpsNets3D.Transversals.Packet.away
#print axioms EpsNets3D.Transversals.Packet.box

-- 模块 · Packet/Letters
#print axioms EpsNets3D.Transversals.Packet.apart_eventually
#print axioms EpsNets3D.Transversals.Packet.bounded_eventually
#print axioms EpsNets3D.Transversals.Packet.letters

-- 模块 · Packet/Scale
#print axioms EpsNets3D.Transversals.Packet.Letters.r
#print axioms EpsNets3D.Transversals.Packet.Letters.bigQ
#print axioms EpsNets3D.Transversals.Packet.Letters.qp
#print axioms EpsNets3D.Transversals.Packet.Letters.rp
#print axioms EpsNets3D.Transversals.Packet.Letters.below
#print axioms EpsNets3D.Transversals.Packet.Letters.rise
#print axioms EpsNets3D.Transversals.Packet.Letters.now_eval
#print axioms EpsNets3D.Transversals.Packet.Letters.later_eval
#print axioms EpsNets3D.Transversals.Packet.Letters.bundle
#print axioms EpsNets3D.Transversals.Packet.Letters.now_bound
#print axioms EpsNets3D.Transversals.Packet.Letters.later_bound
#print axioms EpsNets3D.Transversals.Packet.Letters.assemble_bound

-- 模块 · Packet/Shift
#print axioms EpsNets3D.Transversals.Packet.Letters.space
#print axioms EpsNets3D.Transversals.Packet.Letters.spread
#print axioms EpsNets3D.Transversals.Packet.Letters.missed_x
#print axioms EpsNets3D.Transversals.Packet.Letters.unit_le
#print axioms EpsNets3D.Transversals.Packet.Letters.unit_step
#print axioms EpsNets3D.Transversals.Packet.Letters.near_y
#print axioms EpsNets3D.Transversals.Packet.Letters.wrong_y
#print axioms EpsNets3D.Transversals.Packet.Letters.far_y
#print axioms EpsNets3D.Transversals.Packet.Letters.right_y
#print axioms EpsNets3D.Transversals.Packet.Letters.right_x

-- 模块 · Packet/Book
#print axioms EpsNets3D.Transversals.Packet.Letters.in_first
#print axioms EpsNets3D.Transversals.Packet.Letters.in_later

-- 模块 · Packet/Build
#print axioms EpsNets3D.Transversals.Packet.Letters.horizontal
#print axioms EpsNets3D.Transversals.Packet.Letters.vertical
#print axioms EpsNets3D.Transversals.Packet.Letters.distinct
#print axioms EpsNets3D.Transversals.Packet.Letters.correct_union
#print axioms EpsNets3D.Transversals.Packet.Letters.build

-- 模块 · Packet/Model
#print axioms EpsNets3D.Transversals.Packet.short_tables
#print axioms EpsNets3D.Transversals.Packet.Model.hit_iff

#check EpsNets3D.Transversals.Packet.word_exists
#check EpsNets3D.Transversals.Packet.many
#check EpsNets3D.Transversals.Packet.Letters.build
#check EpsNets3D.Transversals.Packet.short_tables

-- 模块 · Tower/Pay
#print axioms EpsNets3D.Transversals.Tower.scaled
#print axioms EpsNets3D.Transversals.Tower.spent
#print axioms EpsNets3D.Transversals.Tower.floor_min

-- 模块 · Tower/Core
#print axioms EpsNets3D.Transversals.Tower.bill
#print axioms EpsNets3D.Transversals.Tower.exact_bill

-- 模块 · Tower/Lower
#print axioms EpsNets3D.Transversals.Tower.per_group
#print axioms EpsNets3D.Transversals.Tower.lower

-- 模块 · Tower/LP
#print axioms EpsNets3D.Transversals.Tower.sum_weight
#print axioms EpsNets3D.Transversals.Tower.total
#print axioms EpsNets3D.Transversals.Tower.load_eq
#print axioms EpsNets3D.Transversals.Tower.load_test
#print axioms EpsNets3D.Transversals.Tower.affordable

-- 模块 · Tower/Ledger
#print axioms EpsNets3D.Transversals.Tower.ledger
#print axioms EpsNets3D.Transversals.Tower.size_bound
#check EpsNets3D.Transversals.Tower.ledger

-- 模块 · Embedding16/Budget
#print axioms EpsNets3D.Transversals.Embedding16.budget.mono
#print axioms EpsNets3D.Transversals.Embedding16.budget.le
#print axioms EpsNets3D.Transversals.Embedding16.budget.ge
#print axioms EpsNets3D.Transversals.Embedding16.budget.mul
#print axioms EpsNets3D.Transversals.Embedding16.budget.pow
#print axioms EpsNets3D.Transversals.Embedding16.budget.neg
#print axioms EpsNets3D.Transversals.Embedding16.budget.div
#print axioms EpsNets3D.Transversals.Embedding16.budget.add
#print axioms EpsNets3D.Transversals.Embedding16.budget.sub
#print axioms EpsNets3D.Transversals.Embedding16.zero_budget
#print axioms EpsNets3D.Transversals.Embedding16.unit_budget
#print axioms EpsNets3D.Transversals.Embedding16.one_budget
#print axioms EpsNets3D.Transversals.Embedding16.power_budget
#print axioms EpsNets3D.Transversals.Embedding16.two_budget
#print axioms EpsNets3D.Transversals.Embedding16.budget.sum
#print axioms EpsNets3D.Transversals.Embedding16.small.dot
#print axioms EpsNets3D.Transversals.Embedding16.dominate

-- 模块 · Embedding16/Dot
#print axioms EpsNets3D.Transversals.Embedding16.dot_add_left
#print axioms EpsNets3D.Transversals.Embedding16.dot_add_right
#print axioms EpsNets3D.Transversals.Embedding16.dot_sub_left
#print axioms EpsNets3D.Transversals.Embedding16.dot_sub_right
#print axioms EpsNets3D.Transversals.Embedding16.dot_scale_left
#print axioms EpsNets3D.Transversals.Embedding16.dot_scale_right
#print axioms EpsNets3D.Transversals.Embedding16.dot_self_nonneg
#print axioms EpsNets3D.Transversals.Embedding16.dot_comm
#print axioms EpsNets3D.Transversals.Embedding16.dot_pair
#print axioms EpsNets3D.Transversals.Embedding16.dot_pair_one
#print axioms EpsNets3D.Transversals.Embedding16.margin_pair
#print axioms EpsNets3D.Transversals.Embedding16.zero_right
#print axioms EpsNets3D.Transversals.Embedding16.zero_left
#print axioms EpsNets3D.Transversals.Embedding16.small.pair
#print axioms EpsNets3D.Transversals.Embedding16.small.mono
#print axioms EpsNets3D.Transversals.Embedding16.small.scale
#print axioms EpsNets3D.Transversals.Embedding16.small.plus
#print axioms EpsNets3D.Transversals.Embedding16.small.minus

-- 模块 · Embedding16/Factors
#print axioms EpsNets3D.Transversals.Embedding16.decomposed
#print axioms EpsNets3D.Transversals.Embedding16.common_bound
#print axioms EpsNets3D.Transversals.Embedding16.private_bound
#print axioms EpsNets3D.Transversals.Embedding16.out_bound
#print axioms EpsNets3D.Transversals.Embedding16.side_bound

-- 模块 · Embedding16/Slot
#print axioms EpsNets3D.Transversals.Embedding16.query_split
#print axioms EpsNets3D.Transversals.Embedding16.axis_small
#print axioms EpsNets3D.Transversals.Embedding16.axis_dot
#print axioms EpsNets3D.Transversals.Embedding16.exact_dot
#print axioms EpsNets3D.Transversals.Embedding16.right_dot
#print axioms EpsNets3D.Transversals.Embedding16.tag_small
#print axioms EpsNets3D.Transversals.Embedding16.tag_gap

-- 模块 · Embedding16/Separate
#print axioms EpsNets3D.Transversals.Embedding16.offset_small
#print axioms EpsNets3D.Transversals.Embedding16.label_small
#print axioms EpsNets3D.Transversals.Embedding16.spill_small
#print axioms EpsNets3D.Transversals.Embedding16.wrong_dot

-- 模块 · Embedding16/Layout
#print axioms EpsNets3D.Transversals.Embedding16.Layout.same
#print axioms EpsNets3D.Transversals.Embedding16.Layout.axis_bound
#print axioms EpsNets3D.Transversals.Embedding16.dot_place
#print axioms EpsNets3D.Transversals.Embedding16.small_place

-- 模块 · Embedding16/Vectors
#print axioms EpsNets3D.Transversals.Embedding16.single_dot
#print axioms EpsNets3D.Transversals.Embedding16.front_dot
#print axioms EpsNets3D.Transversals.Embedding16.offer_dot
#print axioms EpsNets3D.Transversals.Embedding16.test_dot

-- 模块 · Embedding16/Costs
#print axioms EpsNets3D.Transversals.Embedding16.lens_bound
#print axioms EpsNets3D.Transversals.Embedding16.input_small
#print axioms EpsNets3D.Transversals.Embedding16.test_small
#print axioms EpsNets3D.Transversals.Embedding16.front_small
#print axioms EpsNets3D.Transversals.Embedding16.block_small
#print axioms EpsNets3D.Transversals.Embedding16.offers_small

-- 模块 · Embedding16/Sign
#print axioms EpsNets3D.Transversals.Embedding16.offer_sign
#print axioms EpsNets3D.Transversals.Embedding16.split_request
#print axioms EpsNets3D.Transversals.Embedding16.residual_small

-- 模块 · Embedding16/Dominate
#print axioms EpsNets3D.Transversals.Embedding16.loss
#print axioms EpsNets3D.Transversals.Embedding16.no_cross
#print axioms EpsNets3D.Transversals.Embedding16.at_scale
#print axioms EpsNets3D.Transversals.Embedding16.labels_join
#print axioms EpsNets3D.Transversals.Embedding16.aimed
#print axioms EpsNets3D.Transversals.Embedding16.false_aim
#print axioms EpsNets3D.Transversals.Embedding16.distant

-- 模块 · Embedding16/Realize
#print axioms EpsNets3D.Transversals.Embedding16.request_bound
#print axioms EpsNets3D.Transversals.Embedding16.start_bound
#print axioms EpsNets3D.Transversals.Embedding16.realize

-- 模块 · Embedding16/Rounding
#print axioms EpsNets3D.Transversals.Embedding16.code_small
#print axioms EpsNets3D.Transversals.Embedding16.codes_inj
#print axioms EpsNets3D.Transversals.Embedding16.integer_coords
#print axioms EpsNets3D.Transversals.Embedding16.err_small
#print axioms EpsNets3D.Transversals.Embedding16.coordinate_bound
#print axioms EpsNets3D.Transversals.Embedding16.deviation

-- 模块 · Embedding16/Encode
#print axioms EpsNets3D.Transversals.Embedding16.adjusted
#print axioms EpsNets3D.Transversals.Embedding16.round_preserves
#print axioms EpsNets3D.Transversals.Embedding16.encode
#print axioms EpsNets3D.Transversals.Embedding16.ambient_size

#check EpsNets3D.Transversals.Embedding16.exact_dot
#check EpsNets3D.Transversals.Embedding16.offer_sign
#check EpsNets3D.Transversals.Embedding16.realize
#check EpsNets3D.Transversals.Embedding16.encode
#check EpsNets3D.Transversals.Embedding16.ambient_size

-- 模块 · Fusion16/Allocate
#print axioms EpsNets3D.Transversals.Fusion16.clipping
#print axioms EpsNets3D.Transversals.Fusion16.total_le
#print axioms EpsNets3D.Transversals.Fusion16.payment
#print axioms EpsNets3D.Transversals.Fusion16.allocated
#print axioms EpsNets3D.Transversals.Fusion16.balance
#print axioms EpsNets3D.Transversals.Fusion16.transfer
#print axioms EpsNets3D.Transversals.Fusion16.load_push

-- 模块 · Fusion16/Global
#print axioms EpsNets3D.Transversals.Fusion16.progresses
#print axioms EpsNets3D.Transversals.Fusion16.global_lp
#print axioms EpsNets3D.Transversals.Fusion16.same_link
#print axioms EpsNets3D.Transversals.Fusion16.opposite

-- 模块 · Fusion16/Copy
#print axioms EpsNets3D.Transversals.Fusion16.excl
#print axioms EpsNets3D.Transversals.Fusion16.fresh_inj
#print axioms EpsNets3D.Transversals.Fusion16.old_inj
#print axioms EpsNets3D.Transversals.Fusion16.cases_target
#print axioms EpsNets3D.Transversals.Fusion16.Copy.single_lower

-- 模块 · Fusion16/Auction
#print axioms EpsNets3D.Transversals.Fusion16.Copy.covers
#print axioms EpsNets3D.Transversals.Fusion16.unique_payment
#print axioms EpsNets3D.Transversals.Fusion16.Copy.global_lower

-- 模块 · Fusion16/Payments
#print axioms EpsNets3D.Transversals.Fusion16.Copy.single_upper
#print axioms EpsNets3D.Transversals.Fusion16.Copy.global_upper

-- 模块 · Fusion16/Place
#print axioms EpsNets3D.Transversals.Fusion16.at_place
#print axioms EpsNets3D.Transversals.Fusion16.remaining
#print axioms EpsNets3D.Transversals.Fusion16.place_injective
#print axioms EpsNets3D.Transversals.Fusion16.place_inner
#print axioms EpsNets3D.Transversals.Fusion16.place_sq
#print axioms EpsNets3D.Transversals.Fusion16.place_dist
#print axioms EpsNets3D.Transversals.Fusion16.identical
#print axioms EpsNets3D.Transversals.Fusion16.short_place
#print axioms EpsNets3D.Transversals.Fusion16.cheap_row

-- 模块 · Fusion16/Shell
#print axioms EpsNets3D.Transversals.Fusion16.rad_spec
#print axioms EpsNets3D.Transversals.Fusion16.shell

-- 模块 · Fusion16/Axis
#print axioms EpsNets3D.Transversals.Fusion16.bundle_old
#print axioms EpsNets3D.Transversals.Fusion16.bundle_new
#print axioms EpsNets3D.Transversals.Fusion16.bundled_inj
#print axioms EpsNets3D.Transversals.Fusion16.map_injective
#print axioms EpsNets3D.Transversals.Fusion16.map_short

-- 模块 · Fusion16/Reproduce
#print axioms EpsNets3D.Transversals.Fusion16.nearby
#print axioms EpsNets3D.Transversals.Fusion16.old_score
#print axioms EpsNets3D.Transversals.Fusion16.fresh_score
#print axioms EpsNets3D.Transversals.Fusion16.reproduce
#print axioms EpsNets3D.Transversals.Fusion16.extra

-- 模块 · Fusion16/Hard
#print axioms EpsNets3D.Transversals.Fusion16.Example.mono
#print axioms EpsNets3D.Transversals.Fusion16.positive_fee
#print axioms EpsNets3D.Transversals.Fusion16.hardness

#check EpsNets3D.Transversals.Fusion16.unique_payment
#check EpsNets3D.Transversals.Fusion16.reproduce
#check EpsNets3D.Transversals.Fusion16.hardness

-- 模块 · Polar16/Greedy
#print axioms EpsNets3D.Transversals.Polar16.maximal
#print axioms EpsNets3D.Transversals.Polar16.take
#print axioms EpsNets3D.Transversals.Polar16.many_copies

-- 模块 · Polar16/Binary
#print axioms EpsNets3D.Transversals.Polar16.agreement
#print axioms EpsNets3D.Transversals.Polar16.match_weight
#print axioms EpsNets3D.Transversals.Polar16.matching_code

-- 模块 · Polar16/Volume
#print axioms EpsNets3D.Transversals.Polar16.volume_limit
#print axioms EpsNets3D.Transversals.Polar16.volume_kappa

-- 模块 · Polar16/Cluster
#print axioms EpsNets3D.Transversals.Polar16.bins
#print axioms EpsNets3D.Transversals.Polar16.cluster

-- 模块 · Polar16/Groups
#print axioms EpsNets3D.Transversals.Polar16.regroup_dot
#print axioms EpsNets3D.Transversals.Polar16.unit_cloud
#print axioms EpsNets3D.Transversals.Polar16.coordinate_norm
#print axioms EpsNets3D.Transversals.Polar16.slice_dot
#print axioms EpsNets3D.Transversals.Polar16.slice_le
#print axioms EpsNets3D.Transversals.Polar16.heavy

-- 模块 · Polar16/Project
#print axioms EpsNets3D.Transversals.Polar16.concentrated
#print axioms EpsNets3D.Transversals.Polar16.row_dot
#print axioms EpsNets3D.Transversals.Polar16.project

-- 模块 · Polar16/Reinforce
#print axioms EpsNets3D.Transversals.Polar16.change_dot
#print axioms EpsNets3D.Transversals.Polar16.change_margin
#print axioms EpsNets3D.Transversals.Polar16.directions
#print axioms EpsNets3D.Transversals.Polar16.reinforce
#print axioms EpsNets3D.Transversals.Polar16.digits_size
#print axioms EpsNets3D.Transversals.Polar16.inside_digits

-- 模块 · Polar16/Split
#print axioms EpsNets3D.Transversals.Polar16.sizes
#print axioms EpsNets3D.Transversals.Polar16.buckets
#print axioms EpsNets3D.Transversals.Polar16.unique_rank
#print axioms EpsNets3D.Transversals.Polar16.adapt

-- 模块 · Polar16/Light
#print axioms EpsNets3D.Transversals.Polar16.Ready.sized
#print axioms EpsNets3D.Transversals.Polar16.light

-- 模块 · Polar16/Dense
#print axioms EpsNets3D.Transversals.Polar16.distribute
#print axioms EpsNets3D.Transversals.Polar16.dense

-- 模块 · Polar16/Growth
#print axioms EpsNets3D.Transversals.Polar16.binary_kappa
#print axioms EpsNets3D.Transversals.Polar16.growth_pos
#print axioms EpsNets3D.Transversals.Polar16.exponential
#print axioms EpsNets3D.Transversals.Polar16.exponential_cap

#check EpsNets3D.Transversals.Polar16.dense
#check EpsNets3D.Transversals.Polar16.light
#check EpsNets3D.Transversals.Polar16.exponential
#check EpsNets3D.Transversals.Polar16.volume_kappa

-- 模块 · Window16/Effective
#print axioms EpsNets3D.Transversals.Window16.efficient
#print axioms EpsNets3D.Transversals.Window16.threshold

-- 模块 · Window16/Blocks
#print axioms EpsNets3D.Transversals.Window16.extent_eq
#print axioms EpsNets3D.Transversals.Window16.padded
#print axioms EpsNets3D.Transversals.Window16.large_room
#print axioms EpsNets3D.Transversals.Window16.room
#print axioms EpsNets3D.Transversals.Window16.used
#print axioms EpsNets3D.Transversals.Window16.enough_pairs
#print axioms EpsNets3D.Transversals.Window16.principal

-- 模块 · Window16/Setup
#print axioms EpsNets3D.Transversals.Window16.cutoff_pos
#print axioms EpsNets3D.Transversals.Window16.cutoff_small
#print axioms EpsNets3D.Transversals.Window16.log_sublinear
#print axioms EpsNets3D.Transversals.Window16.setup
#print axioms EpsNets3D.Transversals.Window16.Setup.ready

-- 模块 · Window16/Capacity
#print axioms EpsNets3D.Transversals.Window16.ReadyDim.rpos
#print axioms EpsNets3D.Transversals.Window16.ReadyDim.dim
#print axioms EpsNets3D.Transversals.Window16.ReadyDim.rle
#print axioms EpsNets3D.Transversals.Window16.ReadyDim.posD
#print axioms EpsNets3D.Transversals.Window16.ReadyDim.realD
#print axioms EpsNets3D.Transversals.Window16.ReadyDim.realR
#print axioms EpsNets3D.Transversals.Window16.ReadyDim.width
#print axioms EpsNets3D.Transversals.Window16.ReadyDim.card_bound
#print axioms EpsNets3D.Transversals.Window16.ReadyDim.components_pos
#print axioms EpsNets3D.Transversals.Window16.ReadyDim.tight
#print axioms EpsNets3D.Transversals.Window16.ReadyDim.allow
#print axioms EpsNets3D.Transversals.Window16.ReadyDim.weight
#print axioms EpsNets3D.Transversals.Window16.ReadyDim.cost
#print axioms EpsNets3D.Transversals.Window16.ReadyDim.short_length

-- 模块 · Window16/Words
#print axioms EpsNets3D.Transversals.Window16.radix_min
#print axioms EpsNets3D.Transversals.Window16.radix_pos
#print axioms EpsNets3D.Transversals.Window16.volume_pos
#print axioms EpsNets3D.Transversals.Window16.volume_log
#print axioms EpsNets3D.Transversals.Window16.words

-- 模块 · Window16/Seats
#print axioms EpsNets3D.Transversals.Window16.label_pos
#print axioms EpsNets3D.Transversals.Window16.Run.kpos
#print axioms EpsNets3D.Transversals.Window16.Run.apos
#print axioms EpsNets3D.Transversals.Window16.Run.dpos
#print axioms EpsNets3D.Transversals.Window16.Run.npos
#print axioms EpsNets3D.Transversals.Window16.Run.seats_pos
#print axioms EpsNets3D.Transversals.Window16.Run.parts_pos
#print axioms EpsNets3D.Transversals.Window16.Run.pool_pos
#print axioms EpsNets3D.Transversals.Window16.Run.ksmall
#print axioms EpsNets3D.Transversals.Window16.Run.seats_log
#print axioms EpsNets3D.Transversals.Window16.Run.pool_log
#print axioms EpsNets3D.Transversals.Window16.Run.ample
#print axioms EpsNets3D.Transversals.Window16.Run.scalar
#print axioms EpsNets3D.Transversals.Window16.Run.smaller

-- 模块 · Window16/Allocate
#print axioms EpsNets3D.Transversals.Window16.Run.light_enough
#print axioms EpsNets3D.Transversals.Window16.Run.reserve
#print axioms EpsNets3D.Transversals.Window16.Run.directions
#print axioms EpsNets3D.Transversals.Window16.Run.pool_eff
#print axioms EpsNets3D.Transversals.Window16.allocate

-- 模块 · Window16/Rate
#print axioms EpsNets3D.Transversals.Window16.Run.lower_log
#print axioms EpsNets3D.Transversals.Window16.Run.target_rate
#print axioms EpsNets3D.Transversals.Window16.Run.hpos
#print axioms EpsNets3D.Transversals.Window16.Run.wide_vol
#print axioms EpsNets3D.Transversals.Window16.Run.semipos
#print axioms EpsNets3D.Transversals.Window16.Run.priced

-- 模块 · Window16/Count
#print axioms EpsNets3D.Transversals.Window16.Stock.jp
#print axioms EpsNets3D.Transversals.Window16.Stock.jr
#print axioms EpsNets3D.Transversals.Window16.scale_room
#print axioms EpsNets3D.Transversals.Window16.Run.place_limit
#print axioms EpsNets3D.Transversals.Window16.Run.j_limit
#print axioms EpsNets3D.Transversals.Window16.Run.cost_upper
#print axioms EpsNets3D.Transversals.Window16.Run.count_room

-- 模块 · Window16/Costs
#print axioms EpsNets3D.Transversals.Window16.Run.pay_one
#print axioms EpsNets3D.Transversals.Window16.Run.fee_bound
#print axioms EpsNets3D.Transversals.Window16.Run.pay
#print axioms EpsNets3D.Transversals.Window16.Run.earns

-- 模块 · Window16/Assemble
#print axioms EpsNets3D.Transversals.Window16.group_card
#print axioms EpsNets3D.Transversals.Window16.Run.fit_dim
#print axioms EpsNets3D.Transversals.Window16.Run.size_control
#print axioms EpsNets3D.Transversals.Window16.Run.bits
#print axioms EpsNets3D.Transversals.Window16.Run.successful

-- 模块 · Window16/Limit
#print axioms EpsNets3D.Transversals.Window16.uniform_lower
#print axioms EpsNets3D.Transversals.Window16.uniform_both

#check EpsNets3D.Transversals.Window16.Run.successful
#check EpsNets3D.Transversals.Window16.uniform_lower
#check EpsNets3D.Transversals.Window16.uniform_both

-- 模块 · Result16/Bits
#print axioms EpsNets3D.Transversals.Navigation16.coordinates
#print axioms EpsNets3D.Transversals.Navigation16.bit_log

-- 模块 · Result16/Extremes
#print axioms EpsNets3D.Transversals.Navigation16.bounds
#print axioms EpsNets3D.Transversals.Navigation16.localWitness
#print axioms EpsNets3D.Transversals.Navigation16.fullWitness
#print axioms EpsNets3D.Transversals.Navigation16.unpriced
#print axioms EpsNets3D.Transversals.Navigation16.value_two
#print axioms EpsNets3D.Transversals.Navigation16.value_nontrivial
#print axioms EpsNets3D.Transversals.Navigation16.free_size

-- 模块 · Result16/Free
#print axioms EpsNets3D.Transversals.Navigation16.allN

-- 模块 · Result16/Statement
#print axioms EpsNets3D.Transversals.Navigation16.common
#print axioms EpsNets3D.Transversals.Navigation16.unrestricted

-- 模块 · Result16/Small
#print axioms EpsNets3D.Transversals.Navigation16.pad
#print axioms EpsNets3D.Transversals.Navigation16.trivial_gaps
#print axioms EpsNets3D.Transversals.Navigation16.collinear

-- 模块 · Result16/Order
#print axioms EpsNets3D.Transversals.Navigation16.basic
#print axioms EpsNets3D.Transversals.Navigation16.simplified
#print axioms EpsNets3D.Transversals.Navigation16.reverse
#print axioms EpsNets3D.Transversals.Navigation16.larger
#print axioms EpsNets3D.Transversals.Navigation16.lower_small

-- 模块 · Result16/Joint
#print axioms EpsNets3D.Transversals.Navigation16.comparison
#print axioms EpsNets3D.Transversals.Navigation16.joint

#check EpsNets3D.Transversals.Navigation16.common
#check EpsNets3D.Transversals.Navigation16.unrestricted
#check EpsNets3D.Transversals.Navigation16.bit_log
#check EpsNets3D.Transversals.Navigation16.joint

-- 模块 · Dual16/Table
#print axioms EpsNets3D.Transversals.Dual16.lift
#print axioms EpsNets3D.Transversals.Dual16.test
#print axioms EpsNets3D.Transversals.Dual16.trace
#print axioms EpsNets3D.Transversals.Dual16.tables
#print axioms EpsNets3D.Transversals.Dual16.family
#print axioms EpsNets3D.Transversals.Dual16.sharp

#check EpsNets3D.Transversals.Dual16.tables
#check EpsNets3D.Transversals.Dual16.family
#check EpsNets3D.Transversals.Dual16.sharp

-- 模块 · Transfer16/Copy
#print axioms EpsNets3D.Transversals.Transfer16.liftCover
#print axioms EpsNets3D.Transversals.Transfer16.cost
#print axioms EpsNets3D.Transversals.Transfer16.integral
#print axioms EpsNets3D.Transversals.Transfer16.cost_split
#print axioms EpsNets3D.Transversals.Transfer16.single
#print axioms EpsNets3D.Transversals.Transfer16.fractional

-- 模块 · Transfer16/Signs
#print axioms EpsNets3D.Transversals.Transfer16.codes
#print axioms EpsNets3D.Transversals.Transfer16.magnitude
#print axioms EpsNets3D.Transversals.Transfer16.ll
#print axioms EpsNets3D.Transversals.Transfer16.lr
#print axioms EpsNets3D.Transversals.Transfer16.rl
#print axioms EpsNets3D.Transversals.Transfer16.rr

-- 模块 · Transfer16/Transfer
#print axioms EpsNets3D.Transversals.Transfer16.relation
#print axioms EpsNets3D.Transversals.Transfer16.diagonal
#print axioms EpsNets3D.Transversals.Transfer16.different
#print axioms EpsNets3D.Transversals.Transfer16.bounded
#print axioms EpsNets3D.Transversals.Transfer16.transfer

-- 模块 · Transfer16/Exact
#print axioms EpsNets3D.Transversals.Transfer16.bounds
#print axioms EpsNets3D.Transversals.Transfer16.realRow_inj
#print axioms EpsNets3D.Transversals.Transfer16.exact_copy

#check EpsNets3D.Transversals.Transfer16.integral
#check EpsNets3D.Transversals.Transfer16.fractional
#check EpsNets3D.Transversals.Transfer16.transfer
#check EpsNets3D.Transversals.Transfer16.exact_copy

-- 模块 · Transfer16/Strict
#print axioms EpsNets3D.Transversals.Transfer16.negative_lr
#print axioms EpsNets3D.Transversals.Transfer16.negative_rr
#print axioms EpsNets3D.Transversals.Transfer16.negative
#print axioms EpsNets3D.Transversals.Transfer16.unit_margin
#print axioms EpsNets3D.Transversals.Transfer16.whole

-- 模块 · Dyadic16/Paths
#print axioms EpsNets3D.Transversals.Dyadic16.half
#print axioms EpsNets3D.Transversals.Dyadic16.full
#print axioms EpsNets3D.Transversals.Dyadic16.drop
#print axioms EpsNets3D.Transversals.Dyadic16.first_size
#print axioms EpsNets3D.Transversals.Dyadic16.other_size
#print axioms EpsNets3D.Transversals.Dyadic16.square_size
#print axioms EpsNets3D.Transversals.Dyadic16.mark_iff
#print axioms EpsNets3D.Transversals.Dyadic16.start_even
#print axioms EpsNets3D.Transversals.Dyadic16.available
#print axioms EpsNets3D.Transversals.Dyadic16.misses
#print axioms EpsNets3D.Transversals.Dyadic16.at_level

-- 模块 · Dyadic16/Heavy
#print axioms EpsNets3D.Transversals.Dyadic16.rich
#print axioms EpsNets3D.Transversals.Dyadic16.possible
#print axioms EpsNets3D.Transversals.Dyadic16.budget
#print axioms EpsNets3D.Transversals.Dyadic16.many
#print axioms EpsNets3D.Transversals.Dyadic16.rows
#print axioms EpsNets3D.Transversals.Dyadic16.positive
#print axioms EpsNets3D.Transversals.Dyadic16.escape
#print axioms EpsNets3D.Transversals.Dyadic16.exists_query
#print axioms EpsNets3D.Transversals.Dyadic16.lower

-- 模块 · Dyadic16/Score
#print axioms EpsNets3D.Transversals.Dyadic16.digit_le
#print axioms EpsNets3D.Transversals.Dyadic16.same
#print axioms EpsNets3D.Transversals.Dyadic16.away
#print axioms EpsNets3D.Transversals.Dyadic16.score_sign

-- 模块 · Dyadic16/Features
#print axioms EpsNets3D.Transversals.Dyadic16.eval
#print axioms EpsNets3D.Transversals.Dyadic16.u_inj
#print axioms EpsNets3D.Transversals.Dyadic16.v_inj
#print axioms EpsNets3D.Transversals.Dyadic16.icoeff
#print axioms EpsNets3D.Transversals.Dyadic16.io
#print axioms EpsNets3D.Transversals.Dyadic16.iu
#print axioms EpsNets3D.Transversals.Dyadic16.iv

-- 模块 · Dyadic16/Matrix
#print axioms EpsNets3D.Transversals.Dyadic16.low
#print axioms EpsNets3D.Transversals.Dyadic16.dimension
#print axioms EpsNets3D.Transversals.Dyadic16.elem
#print axioms EpsNets3D.Transversals.Dyadic16.digits
#print axioms EpsNets3D.Transversals.Dyadic16.amount
#print axioms EpsNets3D.Transversals.Dyadic16.coeff_size
#print axioms EpsNets3D.Transversals.Dyadic16.offset_size
#print axioms EpsNets3D.Transversals.Dyadic16.u_size
#print axioms EpsNets3D.Transversals.Dyadic16.v_size

-- 模块 · Dyadic16/Bound
#print axioms EpsNets3D.Transversals.Dyadic16.quadratic
#print axioms EpsNets3D.Transversals.Dyadic16.rows_le
#print axioms EpsNets3D.Transversals.Dyadic16.query_count
#print axioms EpsNets3D.Transversals.Dyadic16.count_core
#print axioms EpsNets3D.Transversals.Dyadic16.sign_dimension
#print axioms EpsNets3D.Transversals.Dyadic16.source

-- 模块 · Dyadic16/Graphs
#print axioms EpsNets3D.Transversals.Dyadic16.size
#print axioms EpsNets3D.Transversals.Dyadic16.room
#print axioms EpsNets3D.Transversals.Dyadic16.both

#check EpsNets3D.Transversals.Dyadic16.score_sign
#check EpsNets3D.Transversals.Dyadic16.source
#check EpsNets3D.Transversals.Dyadic16.count_core
#check EpsNets3D.Transversals.Dyadic16.both

-- 模块 · Oct16/Direction
#print axioms EpsNets3D.Transversals.Oct16.integer_table
#print axioms EpsNets3D.Transversals.Oct16.plane_dot
#print axioms EpsNets3D.Transversals.Oct16.gram_value
#print axioms EpsNets3D.Transversals.Oct16.gram_self
#print axioms EpsNets3D.Transversals.Oct16.gram_diff
#print axioms EpsNets3D.Transversals.Oct16.rot_self
#print axioms EpsNets3D.Transversals.Oct16.ortho
#print axioms EpsNets3D.Transversals.Oct16.norm_dir
#print axioms EpsNets3D.Transversals.Oct16.reading
#print axioms EpsNets3D.Transversals.Oct16.square

-- 模块 · Oct16/Tilt
#print axioms EpsNets3D.Transversals.Oct16.lookup
#print axioms EpsNets3D.Transversals.Oct16.ratio_pos
#print axioms EpsNets3D.Transversals.Oct16.tilt_pos
#print axioms EpsNets3D.Transversals.Oct16.mean_pos
#print axioms EpsNets3D.Transversals.Oct16.base_bounds
#print axioms EpsNets3D.Transversals.Oct16.half_price
#print axioms EpsNets3D.Transversals.Oct16.tiny_price
#print axioms EpsNets3D.Transversals.Oct16.price
#print axioms EpsNets3D.Transversals.Oct16.one_mean

-- 模块 · Oct16/Charge
#print axioms EpsNets3D.Transversals.Oct16.charge_nn
#print axioms EpsNets3D.Transversals.Oct16.charge_one
#print axioms EpsNets3D.Transversals.Oct16.charge_sum
#print axioms EpsNets3D.Transversals.Oct16.uniform

-- 模块 · Oct16/Data
#print axioms EpsNets3D.Transversals.Oct16.row_count
#print axioms EpsNets3D.Transversals.Oct16.limit_size
#print axioms EpsNets3D.Transversals.Oct16.count_le
#print axioms EpsNets3D.Transversals.Oct16.generated_cell
#print axioms EpsNets3D.Transversals.Oct16.collected
#print axioms EpsNets3D.Transversals.Oct16.skipped

-- 模块 · Oct16/Count
#print axioms EpsNets3D.Transversals.Oct16.mass_visit
#print axioms EpsNets3D.Transversals.Oct16.paid_row
#print axioms EpsNets3D.Transversals.Oct16.start_cost
#print axioms EpsNets3D.Transversals.Oct16.spent
#print axioms EpsNets3D.Transversals.Oct16.toll

-- 模块 · Oct16/Purchase
#print axioms EpsNets3D.Transversals.Oct16.tradeoff
#print axioms EpsNets3D.Transversals.Oct16.combined
#print axioms EpsNets3D.Transversals.Oct16.purchase
#print axioms EpsNets3D.Transversals.Oct16.labels_only

-- 模块 · Oct16/Account
#print axioms EpsNets3D.Transversals.Oct16.valid

-- 模块 · Oct16/Errors
#print axioms EpsNets3D.Transversals.Oct16.tiny_pos
#print axioms EpsNets3D.Transversals.Oct16.small_step
#print axioms EpsNets3D.Transversals.Oct16.once
#print axioms EpsNets3D.Transversals.Oct16.twice
#print axioms EpsNets3D.Transversals.Oct16.near_two
#print axioms EpsNets3D.Transversals.Oct16.close_product
#print axioms EpsNets3D.Transversals.Oct16.close_dot
#print axioms EpsNets3D.Transversals.Oct16.close_bent

-- 模块 · Oct16/Scale
#print axioms EpsNets3D.Transversals.Oct16.radix_one
#print axioms EpsNets3D.Transversals.Oct16.radix_le
#print axioms EpsNets3D.Transversals.Oct16.big_enough
#print axioms EpsNets3D.Transversals.Oct16.digit_abs
#print axioms EpsNets3D.Transversals.Oct16.digit_unique
#print axioms EpsNets3D.Transversals.Oct16.height_one
#print axioms EpsNets3D.Transversals.Oct16.height_pos
#print axioms EpsNets3D.Transversals.Oct16.height_le
#print axioms EpsNets3D.Transversals.Oct16.factor_pos
#print axioms EpsNets3D.Transversals.Oct16.factor_le
#print axioms EpsNets3D.Transversals.Oct16.factor_eq
#print axioms EpsNets3D.Transversals.Oct16.factor_unique

-- 模块 · Oct16/Gain
#print axioms EpsNets3D.Transversals.Oct16.range_score
#print axioms EpsNets3D.Transversals.Oct16.gain_test
#print axioms EpsNets3D.Transversals.Oct16.fourth_error
#print axioms EpsNets3D.Transversals.Oct16.different_bent
#print axioms EpsNets3D.Transversals.Oct16.recover

-- 模块 · Oct16/Sites
#print axioms EpsNets3D.Transversals.Oct16.dimension
#print axioms EpsNets3D.Transversals.Oct16.short_dim
#print axioms EpsNets3D.Transversals.Oct16.pole_size
#print axioms EpsNets3D.Transversals.Oct16.direct_size
#print axioms EpsNets3D.Transversals.Oct16.pole_dot
#print axioms EpsNets3D.Transversals.Oct16.direct_dot
#print axioms EpsNets3D.Transversals.Oct16.direct_self
#print axioms EpsNets3D.Transversals.Oct16.near_head
#print axioms EpsNets3D.Transversals.Oct16.near_label
#print axioms EpsNets3D.Transversals.Oct16.near_ask

-- 模块 · Oct16/Cross
#print axioms EpsNets3D.Transversals.Oct16.labels_close
#print axioms EpsNets3D.Transversals.Oct16.columns_close
#print axioms EpsNets3D.Transversals.Oct16.columns_self
#print axioms EpsNets3D.Transversals.Oct16.between
#print axioms EpsNets3D.Transversals.Oct16.first_neg
#print axioms EpsNets3D.Transversals.Oct16.bent_ne
#print axioms EpsNets3D.Transversals.Oct16.identify

-- 模块 · Oct16/Signs
#print axioms EpsNets3D.Transversals.Oct16.expanded
#print axioms EpsNets3D.Transversals.Oct16.matched
#print axioms EpsNets3D.Transversals.Oct16.split_terms
#print axioms EpsNets3D.Transversals.Oct16.sign

-- 模块 · Oct16/Comparisons
#print axioms EpsNets3D.Transversals.Oct16.large
#print axioms EpsNets3D.Transversals.Oct16.label_ok
#print axioms EpsNets3D.Transversals.Oct16.collects
#print axioms EpsNets3D.Transversals.Oct16.reverse
#print axioms EpsNets3D.Transversals.Oct16.related
#print axioms EpsNets3D.Transversals.Oct16.yes
#print axioms EpsNets3D.Transversals.Oct16.no

-- 模块 · Oct16/Distinct
#print axioms EpsNets3D.Transversals.Oct16.separated
#print axioms EpsNets3D.Transversals.Oct16.first_pos
#print axioms EpsNets3D.Transversals.Oct16.apart
#print axioms EpsNets3D.Transversals.Oct16.inj

-- 模块 · Oct16/Denominators
#print axioms EpsNets3D.Transversals.Oct16.whole_head
#print axioms EpsNets3D.Transversals.Oct16.whole_tail
#print axioms EpsNets3D.Transversals.Oct16.whole_ask
#print axioms EpsNets3D.Transversals.Oct16.whole_common
#print axioms EpsNets3D.Transversals.Oct16.integral_radix
#print axioms EpsNets3D.Transversals.Oct16.integral_big
#print axioms EpsNets3D.Transversals.Oct16.integral_digit

-- 模块 · Oct16/Integral
#print axioms EpsNets3D.Transversals.Oct16.scalar
#print axioms EpsNets3D.Transversals.Oct16.integral
#print axioms EpsNets3D.Transversals.Oct16.small_vector
#print axioms EpsNets3D.Transversals.Oct16.bound
#print axioms EpsNets3D.Transversals.Oct16.separate
#print axioms EpsNets3D.Transversals.Oct16.signed

-- 模块 · Oct16/Finite
#print axioms EpsNets3D.Transversals.Oct16.extract
#print axioms EpsNets3D.Transversals.Oct16.finite
#print axioms EpsNets3D.Transversals.Oct16.graphs

#check EpsNets3D.Transversals.Oct16.base_bounds
#check EpsNets3D.Transversals.Oct16.tradeoff
#check EpsNets3D.Transversals.Oct16.finite
#check EpsNets3D.Transversals.Oct16.graphs

-- 模块 · Bernoulli16/Coins
#print axioms EpsNets3D.Transversals.Bernoulli16.law
#print axioms EpsNets3D.Transversals.Bernoulli16.product
#print axioms EpsNets3D.Transversals.Bernoulli16.bit_selected
#print axioms EpsNets3D.Transversals.Bernoulli16.obs
#print axioms EpsNets3D.Transversals.Bernoulli16.moment
#print axioms EpsNets3D.Transversals.Bernoulli16.first
#print axioms EpsNets3D.Transversals.Bernoulli16.total
#print axioms EpsNets3D.Transversals.Bernoulli16.linear
#print axioms EpsNets3D.Transversals.Bernoulli16.sure

-- 模块 · Bernoulli16/Expansion
#print axioms EpsNets3D.Transversals.Bernoulli16.bit_product
#print axioms EpsNets3D.Transversals.Bernoulli16.centered_monomial
#print axioms EpsNets3D.Transversals.Bernoulli16.expand
#print axioms EpsNets3D.Transversals.Bernoulli16.factors
#print axioms EpsNets3D.Transversals.Bernoulli16.inner
#print axioms EpsNets3D.Transversals.Bernoulli16.orthogonal

-- 模块 · Bernoulli16/Blocks
#print axioms EpsNets3D.Transversals.Bernoulli16.restricted
#print axioms EpsNets3D.Transversals.Bernoulli16.diagonal
#print axioms EpsNets3D.Transversals.Bernoulli16.part_pos
#print axioms EpsNets3D.Transversals.Bernoulli16.pair_expand
#print axioms EpsNets3D.Transversals.Bernoulli16.norm
#print axioms EpsNets3D.Transversals.Bernoulli16.block

-- 模块 · Bernoulli16/Energy
#print axioms EpsNets3D.Transversals.Bernoulli16.split
#print axioms EpsNets3D.Transversals.Bernoulli16.affine
#print axioms EpsNets3D.Transversals.Bernoulli16.variable_bound
#print axioms EpsNets3D.Transversals.Bernoulli16.bounded_total

-- 模块 · Bernoulli16/SoS
#print axioms EpsNets3D.Transversals.Bernoulli16.energy_total
#print axioms EpsNets3D.Transversals.Bernoulli16.satisfied
#print axioms EpsNets3D.Transversals.Bernoulli16.localizing
#print axioms EpsNets3D.Transversals.Bernoulli16.real_state
#print axioms EpsNets3D.Transversals.Bernoulli16.raised
#print axioms EpsNets3D.Transversals.Bernoulli16.raised_cost
#print axioms EpsNets3D.Transversals.Bernoulli16.sos

-- 模块 · Bernoulli16/Condition
#print axioms EpsNets3D.Transversals.Bernoulli16.cyl_nn
#print axioms EpsNets3D.Transversals.Bernoulli16.sample_cyl
#print axioms EpsNets3D.Transversals.Bernoulli16.independent
#print axioms EpsNets3D.Transversals.Bernoulli16.free_mass
#print axioms EpsNets3D.Transversals.Bernoulli16.conditioning
#print axioms EpsNets3D.Transversals.Bernoulli16.safe_sa
#print axioms EpsNets3D.Transversals.Bernoulli16.sa

-- 模块 · Bernoulli16/Projection
#print axioms EpsNets3D.Transversals.Bernoulli16.positive
#print axioms EpsNets3D.Transversals.Bernoulli16.second
#print axioms EpsNets3D.Transversals.Bernoulli16.cyl_empty
#print axioms EpsNets3D.Transversals.Bernoulli16.cyl_in
#print axioms EpsNets3D.Transversals.Bernoulli16.cyl_out
#print axioms EpsNets3D.Transversals.Bernoulli16.projected
#print axioms EpsNets3D.Transversals.Bernoulli16.matrix
#print axioms EpsNets3D.Transversals.Bernoulli16.sdp_upper

-- 模块 · Bernoulli16/Rows
#print axioms EpsNets3D.Transversals.Bernoulli16.restricted_sum
#print axioms EpsNets3D.Transversals.Bernoulli16.constant_cost
#print axioms EpsNets3D.Transversals.Bernoulli16.remaining
#print axioms EpsNets3D.Transversals.Bernoulli16.thick_sa
#print axioms EpsNets3D.Transversals.Bernoulli16.thick_sos

-- 模块 · Bernoulli16/Values
#print axioms EpsNets3D.Transversals.Bernoulli16.visible
#print axioms EpsNets3D.Transversals.Bernoulli16.SA.feasible
#print axioms EpsNets3D.Transversals.Bernoulli16.SA.lp
#print axioms EpsNets3D.Transversals.Bernoulli16.original
#print axioms EpsNets3D.Transversals.Bernoulli16.sa_values
#print axioms EpsNets3D.Transversals.Bernoulli16.sos_values
#print axioms EpsNets3D.Transversals.Bernoulli16.sdp_values
#print axioms EpsNets3D.Transversals.Bernoulli16.comparison
#print axioms EpsNets3D.Transversals.Bernoulli16.gaps

-- 模块 · Bernoulli16/Instance
#print axioms EpsNets3D.Transversals.Bernoulli16.copied
#print axioms EpsNets3D.Transversals.Bernoulli16.quota_le
#print axioms EpsNets3D.Transversals.Bernoulli16.copied_rows
#print axioms EpsNets3D.Transversals.Bernoulli16.row_witnesses

-- 模块 · Bernoulli16/Navigation
#print axioms EpsNets3D.Transversals.Bernoulli16.navigation
#print axioms EpsNets3D.Transversals.Bernoulli16.sandwich
#print axioms EpsNets3D.Transversals.Bernoulli16.joint

#check EpsNets3D.Transversals.Bernoulli16.energy_total
#check EpsNets3D.Transversals.Bernoulli16.sos
#check EpsNets3D.Transversals.Bernoulli16.thick_sos
#check EpsNets3D.Transversals.Bernoulli16.thick_sa
#check EpsNets3D.Transversals.Bernoulli16.projected
#check EpsNets3D.Transversals.Bernoulli16.gaps
#check EpsNets3D.Transversals.Bernoulli16.row_witnesses
#check EpsNets3D.Transversals.Bernoulli16.navigation
#check EpsNets3D.Transversals.Bernoulli16.joint

-- 模块 · Result16/Estimates
#print axioms EpsNets3D.Transversals.Navigation16.log_floor
#print axioms EpsNets3D.Transversals.Navigation16.correction
#print axioms EpsNets3D.Transversals.Navigation16.explicit_upper
#print axioms EpsNets3D.Transversals.Navigation16.binary_bound
#print axioms EpsNets3D.Transversals.Navigation16.binary_size

-- 模块 · Result16/Corollaries
#print axioms EpsNets3D.Transversals.Navigation16.binary_consequences
#print axioms EpsNets3D.Transversals.Navigation16.relative
#print axioms EpsNets3D.Transversals.Navigation16.growth_liminf
#print axioms EpsNets3D.Transversals.Navigation16.numeric_liminf

-- 模块 · Precision16/Digits
#print axioms EpsNets3D.Transversals.Precision16.remainder
#print axioms EpsNets3D.Transversals.Precision16.same_digit
#print axioms EpsNets3D.Transversals.Precision16.near
#print axioms EpsNets3D.Transversals.Precision16.distinct
#print axioms EpsNets3D.Transversals.Precision16.residual
#print axioms EpsNets3D.Transversals.Precision16.height
#print axioms EpsNets3D.Transversals.Precision16.tags

-- 模块 · Precision16/Preserve
#print axioms EpsNets3D.Transversals.Precision16.deviation
#print axioms EpsNets3D.Transversals.Precision16.preserved
#print axioms EpsNets3D.Transversals.Precision16.distributed

-- 模块 · Precision16/Core
#print axioms EpsNets3D.Transversals.Precision16.Core.mono
#print axioms EpsNets3D.Transversals.Precision16.padded
#print axioms EpsNets3D.Transversals.Precision16.pad_bound
#print axioms EpsNets3D.Transversals.Precision16.pack
#print axioms EpsNets3D.Transversals.Precision16.core

-- 模块 · Precision16/Bounds
#print axioms EpsNets3D.Transversals.Precision16.cap_big
#print axioms EpsNets3D.Transversals.Precision16.above
#print axioms EpsNets3D.Transversals.Precision16.enough
#print axioms EpsNets3D.Transversals.Precision16.huge
#print axioms EpsNets3D.Transversals.Precision16.large
#print axioms EpsNets3D.Transversals.Precision16.logarithm
#print axioms EpsNets3D.Transversals.Precision16.at_cap

-- 模块 · Precision16/Scale
#print axioms EpsNets3D.Transversals.Precision16.scale_bound
#print axioms EpsNets3D.Transversals.Precision16.sized

-- 模块 · Precision16/Assemble
#print axioms EpsNets3D.Transversals.Precision16.build

-- 模块 · Precision16/Linear
#print axioms EpsNets3D.Transversals.Precision16.linear
#print axioms EpsNets3D.Transversals.Precision16.bits

#check EpsNets3D.Transversals.Navigation16.explicit_upper
#check EpsNets3D.Transversals.Navigation16.binary_consequences
#check EpsNets3D.Transversals.Navigation16.growth_liminf
#check EpsNets3D.Transversals.Navigation16.numeric_liminf
#check EpsNets3D.Transversals.Precision16.distributed
#check EpsNets3D.Transversals.Precision16.linear
#check EpsNets3D.Transversals.Precision16.bits

-- 模块 · Sphere16/Caps
#print axioms EpsNets3D.Transversals.Sphere16.Strict.spherical
#print axioms EpsNets3D.Transversals.Sphere16.maximal
#print axioms EpsNets3D.Transversals.Sphere16.radius_pos
#print axioms EpsNets3D.Transversals.Sphere16.radius_sq
#print axioms EpsNets3D.Transversals.Sphere16.centered

-- 模块 · Sphere16/Volume
#print axioms EpsNets3D.Transversals.Sphere16.cover
#print axioms EpsNets3D.Transversals.Sphere16.count
#print axioms EpsNets3D.Transversals.Sphere16.strict_code
#print axioms EpsNets3D.Transversals.Sphere16.kissing_lower

-- 模块 · Sphere16/Integer
#print axioms EpsNets3D.Transversals.Sphere16.stretch
#print axioms EpsNets3D.Transversals.Sphere16.strict_integral

-- 模块 · Sphere16/Transfer
#print axioms EpsNets3D.Transversals.Sphere16.directions
#print axioms EpsNets3D.Transversals.Sphere16.spherical
#print axioms EpsNets3D.Transversals.Sphere16.capacity

-- 模块 · Sphere16/Rate
#print axioms EpsNets3D.Transversals.Sphere16.rate_eq
#print axioms EpsNets3D.Transversals.Sphere16.rate_upper
#print axioms EpsNets3D.Transversals.Sphere16.rate_lower
#print axioms EpsNets3D.Transversals.Sphere16.near
#print axioms EpsNets3D.Transversals.Sphere16.lower
#print axioms EpsNets3D.Transversals.Sphere16.upper
#print axioms EpsNets3D.Transversals.Sphere16.comparison

-- 模块 · Sphere16/Octal
#print axioms EpsNets3D.Transversals.Sphere16.octal_gain
#print axioms EpsNets3D.Transversals.Sphere16.joint_octal

-- 模块 · Column16/Table
#print axioms EpsNets3D.Transversals.Column16.rows
#print axioms EpsNets3D.Transversals.Column16.positive
#print axioms EpsNets3D.Transversals.Column16.escape
#print axioms EpsNets3D.Transversals.Column16.exists_query
#print axioms EpsNets3D.Transversals.Column16.lower

-- 模块 · Column16/Features
#print axioms EpsNets3D.Transversals.Column16.eval
#print axioms EpsNets3D.Transversals.Column16.row_inj
#print axioms EpsNets3D.Transversals.Column16.col_inj

-- 模块 · Column16/Matrix
#print axioms EpsNets3D.Transversals.Column16.rc
#print axioms EpsNets3D.Transversals.Column16.cc
#print axioms EpsNets3D.Transversals.Column16.dimension

-- 模块 · Column16/Finite
#print axioms EpsNets3D.Transversals.Column16.finite

#check EpsNets3D.Transversals.Sphere16.strict_code
#check EpsNets3D.Transversals.Sphere16.kissing_lower
#check EpsNets3D.Transversals.Sphere16.spherical
#check EpsNets3D.Transversals.Sphere16.lower
#check EpsNets3D.Transversals.Sphere16.comparison
#check EpsNets3D.Transversals.Sphere16.joint_octal
#check EpsNets3D.Transversals.Column16.eval
#check EpsNets3D.Transversals.Column16.finite

-- 模块 · Budget16/Source
#print axioms EpsNets3D.Transversals.Budget16.mapped
#print axioms EpsNets3D.Transversals.Budget16.identical
#print axioms EpsNets3D.Transversals.Budget16.bijective
#print axioms EpsNets3D.Transversals.Budget16.insert_source

-- 模块 · Budget16/Lower
#print axioms EpsNets3D.Transversals.Budget16.bounded
#print axioms EpsNets3D.Transversals.Budget16.member
#print axioms EpsNets3D.Transversals.Budget16.small
#print axioms EpsNets3D.Transversals.Budget16.dyadic
#print axioms EpsNets3D.Transversals.Budget16.scale_low
#print axioms EpsNets3D.Transversals.Budget16.lower

-- 模块 · Budget16/Upper
#print axioms EpsNets3D.Transversals.Budget16.scale_floor
#print axioms EpsNets3D.Transversals.Budget16.estimate
#print axioms EpsNets3D.Transversals.Budget16.upper
#print axioms EpsNets3D.Transversals.Budget16.order

-- 模块 · Budget16/Sampling
#print axioms EpsNets3D.Transversals.Budget16.miss
#print axioms EpsNets3D.Transversals.Budget16.samples

-- 模块 · Budget16/Finite
#print axioms EpsNets3D.Transversals.Budget16.sample_count
#print axioms EpsNets3D.Transversals.Budget16.binary_size
#print axioms EpsNets3D.Transversals.Budget16.dimension_bound
#print axioms EpsNets3D.Transversals.Budget16.by_dimension
#print axioms EpsNets3D.Transversals.Budget16.rounding

-- 模块 · Budget16/Conclusions
#print axioms EpsNets3D.Transversals.Budget16.explicit
#print axioms EpsNets3D.Transversals.Budget16.prescribed
#print axioms EpsNets3D.Transversals.Budget16.column
#print axioms EpsNets3D.Transversals.Budget16.linear_bits

#check EpsNets3D.Transversals.Budget16.insert_source
#check EpsNets3D.Transversals.Budget16.order
#check EpsNets3D.Transversals.Budget16.samples
#check EpsNets3D.Transversals.Budget16.rounding
#check EpsNets3D.Transversals.Budget16.prescribed
#check EpsNets3D.Transversals.Budget16.column
#check EpsNets3D.Transversals.Budget16.linear_bits

-- 模块 · Budget16/Indexed
#print axioms EpsNets3D.Transversals.Budget16.indexed
#print axioms EpsNets3D.Transversals.Budget16.from_code

#check EpsNets3D.Transversals.Budget16.indexed
#check EpsNets3D.Transversals.Budget16.from_code

-- 模块 · Progress/Columns
#print axioms EpsNets3D.Transversals.Columns.distinct
#print axioms EpsNets3D.Transversals.Columns.radii
#print axioms EpsNets3D.Transversals.Columns.margins
#print axioms EpsNets3D.Transversals.Columns.realized

-- 模块 · Progress/Cover
#print axioms EpsNets3D.Transversals.BallCert.test
#print axioms EpsNets3D.Transversals.BallCert.Cert.impossible
#print axioms EpsNets3D.Transversals.BallCert.all_centers

-- 模块 · Progress/Greedy
#print axioms EpsNets3D.Transversals.Six.charge
#print axioms EpsNets3D.Transversals.Six.inner_points
#print axioms EpsNets3D.Transversals.Six.length_sq
#print axioms EpsNets3D.Transversals.Six.incidence
#print axioms EpsNets3D.Transversals.Six.literal
#print axioms EpsNets3D.Transversals.Six.geometry
#print axioms EpsNets3D.Transversals.Six.sharp

-- 模块 · Progress/Palette
#print axioms EpsNets3D.Transversals.Palette.incidences
#print axioms EpsNets3D.Transversals.Palette.packing
#print axioms EpsNets3D.Transversals.Palette.combine

-- 模块 · Progress/Prefix
#print axioms EpsNets3D.Transversals.PrefixBall.positive
#print axioms EpsNets3D.Transversals.PrefixBall.identity
#print axioms EpsNets3D.Transversals.PrefixBall.at_word
#print axioms EpsNets3D.Transversals.PrefixBall.separated
#print axioms EpsNets3D.Transversals.PrefixBall.drift
#print axioms EpsNets3D.Transversals.PrefixBall.prefix_test
#print axioms EpsNets3D.Transversals.PrefixBall.membership

-- 模块 · Progress/Repair
#print axioms EpsNets3D.Transversals.Terminal.terminal_cost
#print axioms EpsNets3D.Transversals.Terminal.average

-- 模块 · Progress/Seven
#print axioms EpsNets3D.Transversals.Eleven.sign
#print axioms EpsNets3D.Transversals.Eleven.linear
#print axioms EpsNets3D.Transversals.Eleven.tangent
#print axioms EpsNets3D.Transversals.Eleven.strict
#print axioms EpsNets3D.Transversals.Eleven.trim
#print axioms EpsNets3D.Transversals.Eleven.upper
#print axioms EpsNets3D.Transversals.Eleven.exact_window

-- 模块 · Progress/Sharing
#print axioms EpsNets3D.Transversals.Sharing.witness_bound
#print axioms EpsNets3D.Transversals.Sharing.savings
#print axioms EpsNets3D.Transversals.Sharing.planar_ratio
#print axioms EpsNets3D.Transversals.Sharing.disk_aggregate
#print axioms EpsNets3D.Transversals.Sharing.disk_ratio

-- 模块 · Progress/Split
#print axioms EpsNets3D.Transversals.Splits.separate
#print axioms EpsNets3D.Transversals.Splits.formula_rows

#check EpsNets3D.Transversals.Columns.realized
#check EpsNets3D.Transversals.BallCert.all_centers
#check EpsNets3D.Transversals.Six.sharp
#check EpsNets3D.Transversals.Palette.combine
#check EpsNets3D.Transversals.PrefixBall.membership
#check EpsNets3D.Transversals.Terminal.average
#check EpsNets3D.Transversals.Eleven.exact_window
#check EpsNets3D.Transversals.Sharing.disk_ratio
#check EpsNets3D.Transversals.Splits.formula_rows

-- 模块 · Progress/Finite
#print axioms EpsNets3D.Transversals.GridEntropy.relative
#print axioms EpsNets3D.Transversals.GridEntropy.interval
#print axioms EpsNets3D.Transversals.GridEntropy.cost

#check EpsNets3D.Transversals.GridEntropy.cost

-- 模块 · Progress/Ballots
#print axioms EpsNets3D.Transversals.GirthGap.prune
#print axioms EpsNets3D.Transversals.GirthGap.cut
#print axioms EpsNets3D.Transversals.GirthGap.port
#print axioms EpsNets3D.Transversals.GirthGap.thresholds

#check EpsNets3D.Transversals.GirthGap.thresholds

-- 模块 · Progress/Bits
#print axioms EpsNets3D.Transversals.PrefixBits.precision

-- 模块 · Progress/Bounds
#print axioms EpsNets3D.Transversals.Saddle.test
#print axioms EpsNets3D.Transversals.Saddle.powers
#print axioms EpsNets3D.Transversals.Saddle.scales

-- 模块 · Progress/Digits
#print axioms EpsNets3D.Transversals.Radix.mono
#print axioms EpsNets3D.Transversals.Radix.tail
#print axioms EpsNets3D.Transversals.Radix.total
#print axioms EpsNets3D.Transversals.Radix.separate

-- 模块 · Progress/Encoding
#print axioms EpsNets3D.Transversals.PrefixEncoding.numerators

-- 模块 · Progress/Net
#print axioms EpsNets3D.Transversals.PrefixGrid.uniform
#print axioms EpsNets3D.Transversals.PrefixGrid.distinct

-- 模块 · Progress/Table
#print axioms EpsNets3D.Transversals.PrefixTable.rational
#print axioms EpsNets3D.Transversals.PrefixTable.sizes
#print axioms EpsNets3D.Transversals.PrefixTable.simultaneous

#check EpsNets3D.Transversals.PrefixBits.precision
#check EpsNets3D.Transversals.Saddle.scales
#check EpsNets3D.Transversals.Radix.separate
#check EpsNets3D.Transversals.PrefixEncoding.numerators
#check EpsNets3D.Transversals.PrefixGrid.distinct
#check EpsNets3D.Transversals.PrefixTable.simultaneous

-- 模块 · Progress/Bernstein
#print axioms EpsNets3D.Transversals.IntervalCheck.norm
#print axioms EpsNets3D.Transversals.IntervalCheck.upper
#print axioms EpsNets3D.Transversals.IntervalCheck.interval
#print axioms EpsNets3D.Transversals.IntervalCheck.impossible

-- 模块 · Progress/Carry
#print axioms EpsNets3D.Transversals.MixedChecks.assign
#print axioms EpsNets3D.Transversals.MixedChecks.same
#print axioms EpsNets3D.Transversals.MixedChecks.one
#print axioms EpsNets3D.Transversals.MixedChecks.all_signatures
#print axioms EpsNets3D.Transversals.MixedChecks.lower

-- 模块 · Progress/Cube
#print axioms EpsNets3D.Transversals.Cube.separated
#print axioms EpsNets3D.Transversals.Cube.local_bound
#print axioms EpsNets3D.Transversals.Cube.greedy_bound
#print axioms EpsNets3D.Transversals.Cube.pair

-- 模块 · Progress/Limit
#print axioms EpsNets3D.Transversals.ExchangeRate.counts
#print axioms EpsNets3D.Transversals.ExchangeRate.combine
#print axioms EpsNets3D.Transversals.ExchangeRate.rate
#print axioms EpsNets3D.Transversals.ExchangeRate.finite
#print axioms EpsNets3D.Transversals.ExchangeRate.choose_order

-- 模块 · Progress/Rounding
#print axioms EpsNets3D.Transversals.Sinks.bounds
#print axioms EpsNets3D.Transversals.Sinks.covered
#print axioms EpsNets3D.Transversals.Sinks.final_cost

#check EpsNets3D.Transversals.IntervalCheck.impossible
#check EpsNets3D.Transversals.MixedChecks.lower
#check EpsNets3D.Transversals.Cube.pair
#check EpsNets3D.Transversals.ExchangeRate.choose_order
#check EpsNets3D.Transversals.Sinks.final_cost

-- 模块 · Progress/Marks
#print axioms EpsNets3D.Transversals.DistinctDistances.ordered
#print axioms EpsNets3D.Transversals.DistinctDistances.unique
#print axioms EpsNets3D.Transversals.DistinctDistances.preserve
#print axioms EpsNets3D.Transversals.DistinctDistances.split
#print axioms EpsNets3D.Transversals.DistinctDistances.amplified

#check EpsNets3D.Transversals.DistinctDistances.amplified

-- 模块 · Remaining/Centres
#print axioms EpsNets3D.Transversals.Ternary.trace_counts
#print axioms EpsNets3D.Transversals.Ternary.certified

-- 模块 · Remaining/Charges
#print axioms EpsNets3D.Transversals.Ternary.outside
#print axioms EpsNets3D.Transversals.Ternary.middle
#print axioms EpsNets3D.Transversals.Ternary.face

-- 模块 · Remaining/Columns
#print axioms EpsNets3D.Transversals.Packed.quick_eq
#print axioms EpsNets3D.Transversals.Packed.short_eq

-- 模块 · Remaining/Comparison
#print axioms EpsNets3D.Transversals.Ternary.in_range
#print axioms EpsNets3D.Transversals.Ternary.different
#print axioms EpsNets3D.Transversals.Ternary.image
#print axioms EpsNets3D.Transversals.Ternary.realized
#print axioms EpsNets3D.Transversals.Ternary.comparison

-- 模块 · Remaining/Count61
#print axioms EpsNets3D.Transversals.Ternary.total
#print axioms EpsNets3D.Transversals.Ternary.complement
#print axioms EpsNets3D.Transversals.Ternary.attained
#print axioms EpsNets3D.Transversals.Ternary.optimum

-- 模块 · Remaining/Deck
#print axioms EpsNets3D.Transversals.Packed.table_ok

-- 模块 · Remaining/Deletion
#print axioms EpsNets3D.Transversals.Deletion.equality
#print axioms EpsNets3D.Transversals.Deletion.optima

-- 模块 · Remaining/Divide
#print axioms EpsNets3D.Transversals.Window.close_tree
#print axioms EpsNets3D.Transversals.Window.branch

-- 模块 · Remaining/Exact87
#print axioms EpsNets3D.Transversals.RadonGrid.count_prefix
#print axioms EpsNets3D.Transversals.RadonGrid.complement
#print axioms EpsNets3D.Transversals.RadonGrid.lower_of_cover
#print axioms EpsNets3D.Transversals.RadonGrid.optimum

-- 模块 · Remaining/Exclusions
#print axioms EpsNets3D.Transversals.RadonGrid.valid
#print axioms EpsNets3D.Transversals.RadonGrid.exhaustion

-- 模块 · Remaining/Faces
#print axioms EpsNets3D.Transversals.Ternary.tight
#print axioms EpsNets3D.Transversals.Ternary.slab
#print axioms EpsNets3D.Transversals.Ternary.outside_total
#print axioms EpsNets3D.Transversals.Ternary.center_total
#print axioms EpsNets3D.Transversals.Ternary.parity

-- 模块 · Remaining/Links
#print axioms EpsNets3D.Transversals.Window.pairs_or
#print axioms EpsNets3D.Transversals.Window.clear_or
#print axioms EpsNets3D.Transversals.Window.free_or
#print axioms EpsNets3D.Transversals.Window.smallPattern
#print axioms EpsNets3D.Transversals.Window.pair_sound
#print axioms EpsNets3D.Transversals.Window.near_sound
#print axioms EpsNets3D.Transversals.Window.local_sound
#print axioms EpsNets3D.Transversals.Window.zero
#print axioms EpsNets3D.Transversals.Window.assemble

-- 模块 · Remaining/Marking
#print axioms EpsNets3D.Transversals.Ternary.avoids
#print axioms EpsNets3D.Transversals.Ternary.routes
#print axioms EpsNets3D.Transversals.Ternary.hits_iff
#print axioms EpsNets3D.Transversals.Ternary.recover

-- 模块 · Remaining/Net87
#print axioms EpsNets3D.Transversals.RadonGrid.card
#print axioms EpsNets3D.Transversals.RadonGrid.transversal
#print axioms EpsNets3D.Transversals.RadonGrid.upper

-- 模块 · Remaining/Order
#print axioms EpsNets3D.Transversals.Packed.clean
#print axioms EpsNets3D.Transversals.Packed.same

-- 模块 · Remaining/Packed
#print axioms EpsNets3D.Transversals.Packed.digit
#print axioms EpsNets3D.Transversals.Packed.expand
#print axioms EpsNets3D.Transversals.Packed.bounds
#print axioms EpsNets3D.Transversals.Packed.bit
#print axioms EpsNets3D.Transversals.Packed.flag_spec

-- 模块 · Remaining/PathTable
#print axioms EpsNets3D.Transversals.Ternary.path
#print axioms EpsNets3D.Transversals.Ternary.images
#print axioms EpsNets3D.Transversals.Ternary.count
#print axioms EpsNets3D.Transversals.Ternary.every_query

-- 模块 · Remaining/Pieces
#print axioms EpsNets3D.Transversals.Packed.certify
#print axioms EpsNets3D.Transversals.Packed.verified

-- 模块 · Remaining/Radon
#print axioms EpsNets3D.Transversals.RadonGrid.lookup
#print axioms EpsNets3D.Transversals.RadonGrid.block
#print axioms EpsNets3D.Transversals.RadonGrid.ordered
#print axioms EpsNets3D.Transversals.RadonGrid.triple
#print axioms EpsNets3D.Transversals.RadonGrid.sound

-- 模块 · Remaining/Routes
#print axioms EpsNets3D.Transversals.Ternary.heights
#print axioms EpsNets3D.Transversals.Ternary.at_most
#print axioms EpsNets3D.Transversals.Ternary.test_iff

-- 模块 · Remaining/Run
#print axioms EpsNets3D.Transversals.Packed.exclude

-- 模块 · Remaining/Scan
#print axioms EpsNets3D.Transversals.Window.stripes_eq
#print axioms EpsNets3D.Transversals.Window.survive
#print axioms EpsNets3D.Transversals.Window.bit_row
#print axioms EpsNets3D.Transversals.Window.next
#print axioms EpsNets3D.Transversals.Window.present
#print axioms EpsNets3D.Transversals.Window.bound

-- 模块 · Remaining/Search
#print axioms EpsNets3D.Transversals.Window.at_index
#print axioms EpsNets3D.Transversals.Window.base_ok
#print axioms EpsNets3D.Transversals.Window.initial
#print axioms EpsNets3D.Transversals.Window.positive
#print axioms EpsNets3D.Transversals.Window.negative
#print axioms EpsNets3D.Transversals.Window.check_tree

-- 模块 · Remaining/Signature
#print axioms EpsNets3D.Transversals.Ternary.rank_lt
#print axioms EpsNets3D.Transversals.Ternary.rank_inj
#print axioms EpsNets3D.Transversals.Ternary.stamp_bit
#print axioms EpsNets3D.Transversals.Ternary.key_eq
#print axioms EpsNets3D.Transversals.Ternary.read_label
#print axioms EpsNets3D.Transversals.Ternary.injective

-- 模块 · Remaining/Sites
#print axioms EpsNets3D.Transversals.RadonGrid.roster

-- 模块 · Remaining/Spectrum
#print axioms EpsNets3D.Transversals.Ternary.squeeze_mem
#print axioms EpsNets3D.Transversals.Ternary.blend_mem
#print axioms EpsNets3D.Transversals.Ternary.divide_mem
#print axioms EpsNets3D.Transversals.Ternary.fam
#print axioms EpsNets3D.Transversals.Ternary.sigs
#print axioms EpsNets3D.Transversals.Ternary.size_of_list

-- 模块 · Remaining/Traces
#print axioms EpsNets3D.Transversals.Packed.get_eq
#print axioms EpsNets3D.Transversals.Packed.blocked

-- 模块 · Remaining/Triples
#print axioms EpsNets3D.Transversals.Ternary.restrict
#print axioms EpsNets3D.Transversals.Ternary.equivalence
#print axioms EpsNets3D.Transversals.Ternary.triple_optimum

-- 模块 · Remaining/Window
#print axioms EpsNets3D.Transversals.Window.slot_lt
#print axioms EpsNets3D.Transversals.Window.pat
#print axioms EpsNets3D.Transversals.Window.small
#print axioms EpsNets3D.Transversals.Window.rise
#print axioms EpsNets3D.Transversals.Window.fall
#print axioms EpsNets3D.Transversals.Window.tail_bit
#print axioms EpsNets3D.Transversals.Window.count_le
#print axioms EpsNets3D.Transversals.Window.row_bit

-- 模块 · Remaining/Witnesses
#print axioms EpsNets3D.Transversals.Packed.verify0
#print axioms EpsNets3D.Transversals.Packed.verify1
#print axioms EpsNets3D.Transversals.Packed.verify2
#print axioms EpsNets3D.Transversals.Packed.verify3
#print axioms EpsNets3D.Transversals.Packed.verify4
#print axioms EpsNets3D.Transversals.Packed.verify5
#print axioms EpsNets3D.Transversals.Packed.verify6
#print axioms EpsNets3D.Transversals.Packed.verify7
#print axioms EpsNets3D.Transversals.Packed.verify8
#print axioms EpsNets3D.Transversals.Packed.verify9
#print axioms EpsNets3D.Transversals.Packed.verify10
#print axioms EpsNets3D.Transversals.Packed.verify11
#print axioms EpsNets3D.Transversals.Packed.verify12
#print axioms EpsNets3D.Transversals.Packed.verify13
#print axioms EpsNets3D.Transversals.Packed.verify14
#print axioms EpsNets3D.Transversals.Packed.verify15
#print axioms EpsNets3D.Transversals.Packed.verify16
#print axioms EpsNets3D.Transversals.Packed.verify17
#print axioms EpsNets3D.Transversals.Packed.verify18
#print axioms EpsNets3D.Transversals.Packed.verify19
#print axioms EpsNets3D.Transversals.Packed.verify20
#print axioms EpsNets3D.Transversals.Packed.verify21
#print axioms EpsNets3D.Transversals.Packed.verify22
#print axioms EpsNets3D.Transversals.Packed.verify23
#print axioms EpsNets3D.Transversals.Packed.verify24
#print axioms EpsNets3D.Transversals.Packed.verify25
#print axioms EpsNets3D.Transversals.Packed.verify26
#print axioms EpsNets3D.Transversals.Packed.verify27
#print axioms EpsNets3D.Transversals.Packed.verify28
#print axioms EpsNets3D.Transversals.Packed.verify29
#print axioms EpsNets3D.Transversals.Packed.verify30
#print axioms EpsNets3D.Transversals.Packed.verify31
#print axioms EpsNets3D.Transversals.Packed.verify32
#print axioms EpsNets3D.Transversals.Packed.verify33
#print axioms EpsNets3D.Transversals.Packed.verify34
#print axioms EpsNets3D.Transversals.Packed.verify35
#print axioms EpsNets3D.Transversals.Packed.verify36
#print axioms EpsNets3D.Transversals.Packed.verify37
#print axioms EpsNets3D.Transversals.Packed.verify38
#print axioms EpsNets3D.Transversals.Packed.verify39
#print axioms EpsNets3D.Transversals.Packed.verify40
#print axioms EpsNets3D.Transversals.Packed.verify41
#print axioms EpsNets3D.Transversals.Packed.verify42
#print axioms EpsNets3D.Transversals.Packed.verify43
#print axioms EpsNets3D.Transversals.Packed.verify44
#print axioms EpsNets3D.Transversals.Packed.verify45
#print axioms EpsNets3D.Transversals.Packed.verify46
#print axioms EpsNets3D.Transversals.Packed.verify47
#print axioms EpsNets3D.Transversals.Packed.verify48
#print axioms EpsNets3D.Transversals.Packed.verify49
#print axioms EpsNets3D.Transversals.Packed.verify50
#print axioms EpsNets3D.Transversals.Packed.verify51
#print axioms EpsNets3D.Transversals.Packed.verify52
#print axioms EpsNets3D.Transversals.Packed.verify53
#print axioms EpsNets3D.Transversals.Packed.verify54
#print axioms EpsNets3D.Transversals.Packed.verify55
#print axioms EpsNets3D.Transversals.Packed.verify56
#print axioms EpsNets3D.Transversals.Packed.verify57
#print axioms EpsNets3D.Transversals.Packed.verify58
#print axioms EpsNets3D.Transversals.Packed.verify59
#print axioms EpsNets3D.Transversals.Packed.verify60
#print axioms EpsNets3D.Transversals.Packed.verify61
#print axioms EpsNets3D.Transversals.Packed.verify62
#print axioms EpsNets3D.Transversals.Packed.verify63
#print axioms EpsNets3D.Transversals.Packed.verify64
#print axioms EpsNets3D.Transversals.Packed.verify65
#print axioms EpsNets3D.Transversals.Packed.verify66
#print axioms EpsNets3D.Transversals.Packed.verify67
#print axioms EpsNets3D.Transversals.Packed.verify68
#print axioms EpsNets3D.Transversals.Packed.verify69
#print axioms EpsNets3D.Transversals.Packed.verify70
#print axioms EpsNets3D.Transversals.Packed.verify71
#print axioms EpsNets3D.Transversals.Packed.verify72
#print axioms EpsNets3D.Transversals.Packed.verify73
#print axioms EpsNets3D.Transversals.Packed.verify74
#print axioms EpsNets3D.Transversals.Packed.verify75
#print axioms EpsNets3D.Transversals.Packed.verify76
#print axioms EpsNets3D.Transversals.Packed.verify77
#print axioms EpsNets3D.Transversals.Packed.verify78
#print axioms EpsNets3D.Transversals.Packed.verify79
#print axioms EpsNets3D.Transversals.Packed.verify80
#print axioms EpsNets3D.Transversals.Packed.verify81
#print axioms EpsNets3D.Transversals.Packed.verify82
#print axioms EpsNets3D.Transversals.Packed.verify83
#print axioms EpsNets3D.Transversals.Packed.verify84
#print axioms EpsNets3D.Transversals.Packed.verify85
#print axioms EpsNets3D.Transversals.Packed.verify86
#print axioms EpsNets3D.Transversals.Packed.verify87
#print axioms EpsNets3D.Transversals.Packed.verify88
#print axioms EpsNets3D.Transversals.Packed.verify89
#print axioms EpsNets3D.Transversals.Packed.verify90
#print axioms EpsNets3D.Transversals.Packed.verify91
#print axioms EpsNets3D.Transversals.Packed.verify92
#print axioms EpsNets3D.Transversals.Packed.verify93
#print axioms EpsNets3D.Transversals.Packed.verify94
#print axioms EpsNets3D.Transversals.Packed.verify95
#print axioms EpsNets3D.Transversals.Packed.verify96
#print axioms EpsNets3D.Transversals.Packed.verify97
#print axioms EpsNets3D.Transversals.Packed.verify98
#print axioms EpsNets3D.Transversals.Packed.verify99
#print axioms EpsNets3D.Transversals.Packed.verify100
#print axioms EpsNets3D.Transversals.Packed.verify101
#print axioms EpsNets3D.Transversals.Packed.verify102
#print axioms EpsNets3D.Transversals.Packed.verify103
#print axioms EpsNets3D.Transversals.Packed.verify104
#print axioms EpsNets3D.Transversals.Packed.verify105
#print axioms EpsNets3D.Transversals.Packed.verify106
#print axioms EpsNets3D.Transversals.Packed.verify107
#print axioms EpsNets3D.Transversals.Packed.verify108
#print axioms EpsNets3D.Transversals.Packed.verify109
#print axioms EpsNets3D.Transversals.Packed.verify110
#print axioms EpsNets3D.Transversals.Packed.verify111
#print axioms EpsNets3D.Transversals.Packed.verify112
#print axioms EpsNets3D.Transversals.Packed.verify113
#print axioms EpsNets3D.Transversals.Packed.verify114
#print axioms EpsNets3D.Transversals.Packed.verify115
#print axioms EpsNets3D.Transversals.Packed.verify116
#print axioms EpsNets3D.Transversals.Packed.verify117
#print axioms EpsNets3D.Transversals.Packed.verify118
#print axioms EpsNets3D.Transversals.Packed.verify119
#print axioms EpsNets3D.Transversals.Packed.verify120
#print axioms EpsNets3D.Transversals.Packed.verify121
#print axioms EpsNets3D.Transversals.Packed.verify122
#print axioms EpsNets3D.Transversals.Packed.verify123
#print axioms EpsNets3D.Transversals.Packed.verify124
#print axioms EpsNets3D.Transversals.Packed.verify125
#print axioms EpsNets3D.Transversals.Packed.verify126
#print axioms EpsNets3D.Transversals.Packed.verify127
#print axioms EpsNets3D.Transversals.Packed.verify128
#print axioms EpsNets3D.Transversals.Packed.verify129
#print axioms EpsNets3D.Transversals.Packed.verify130
#print axioms EpsNets3D.Transversals.Packed.verify131
#print axioms EpsNets3D.Transversals.Packed.verify132
#print axioms EpsNets3D.Transversals.Packed.verify133
#print axioms EpsNets3D.Transversals.Packed.verify134
#check EpsNets3D.Transversals.Ternary.comparison
#check EpsNets3D.Transversals.Ternary.trace_counts
#check EpsNets3D.Transversals.Ternary.optimum
#check EpsNets3D.Transversals.RadonGrid.optimum
#check EpsNets3D.Transversals.Deletion.optima

-- 模块 · Remaining/BothCover
#print axioms EpsNets3D.Transversals.GreedyCap.Mutual.limit

-- 模块 · Remaining/BothGraph
#print axioms EpsNets3D.Transversals.GreedyCap.Mutual.capacity

-- 模块 · Remaining/Boxes
#print axioms EpsNets3D.Transversals.GreedyCap.interpolation
#print axioms EpsNets3D.Transversals.GreedyCap.expand_vec
#print axioms EpsNets3D.Transversals.GreedyCap.hull
#print axioms EpsNets3D.Transversals.GreedyCap.real_dot
#print axioms EpsNets3D.Transversals.GreedyCap.real_sq

-- 模块 · Remaining/Colour
#print axioms EpsNets3D.Transversals.CliqueMask.bit_spec
#print axioms EpsNets3D.Transversals.CliqueMask.mem_spec
#print axioms EpsNets3D.Transversals.CliqueMask.retained
#print axioms EpsNets3D.Transversals.CliqueMask.separate
#print axioms EpsNets3D.Transversals.CliqueMask.shrink
#print axioms EpsNets3D.Transversals.CliqueMask.bound

-- 模块 · Remaining/Corners
#print axioms EpsNets3D.Transversals.GreedyCap.convex_len
#print axioms EpsNets3D.Transversals.GreedyCap.convex_sq
#print axioms EpsNets3D.Transversals.GreedyCap.norm_limit
#print axioms EpsNets3D.Transversals.GreedyCap.angle_stable
#print axioms EpsNets3D.Transversals.GreedyCap.forward_stable
#print axioms EpsNets3D.Transversals.GreedyCap.backward_stable
#print axioms EpsNets3D.Transversals.GreedyCap.reject_angle
#print axioms EpsNets3D.Transversals.GreedyCap.reject_weight

-- 模块 · Remaining/DistanceGreedy
#print axioms EpsNets3D.Transversals.GreedyCap.local_cap
#print axioms EpsNets3D.Transversals.GreedyCap.exists_run
#print axioms EpsNets3D.Transversals.GreedyCap.upper_bound
#print axioms EpsNets3D.Transversals.GreedyCap.sharp

-- 模块 · Remaining/Envelope
#print axioms EpsNets3D.Transversals.GreedyCap.floor_ok
#print axioms EpsNets3D.Transversals.GreedyCap.ceil_ok
#print axioms EpsNets3D.Transversals.GreedyCap.represents
#print axioms EpsNets3D.Transversals.GreedyCap.kept

-- 模块 · Remaining/Exclude
#print axioms EpsNets3D.Transversals.GreedyCap.angle
#print axioms EpsNets3D.Transversals.GreedyCap.weight
#print axioms EpsNets3D.Transversals.GreedyCap.symmetric
#print axioms EpsNets3D.Transversals.GreedyCap.compatible

-- 模块 · Remaining/Frame3
#print axioms EpsNets3D.Transversals.GreedyCap.dot
#print axioms EpsNets3D.Transversals.GreedyCap.len
#print axioms EpsNets3D.Transversals.GreedyCap.dot0
#print axioms EpsNets3D.Transversals.GreedyCap.len0
#print axioms EpsNets3D.Transversals.GreedyCap.frame
#print axioms EpsNets3D.Transversals.GreedyCap.root_sq
#print axioms EpsNets3D.Transversals.GreedyCap.root_pos
#print axioms EpsNets3D.Transversals.GreedyCap.root_range
#print axioms EpsNets3D.Transversals.GreedyCap.steep
#print axioms EpsNets3D.Transversals.GreedyCap.shallow

-- 模块 · Remaining/OneCover
#print axioms EpsNets3D.Transversals.GreedyCap.Single.limit

-- 模块 · Remaining/OneGraph
#print axioms EpsNets3D.Transversals.GreedyCap.Single.capacity

-- 模块 · Remaining/Partition
#print axioms EpsNets3D.Transversals.GreedyCap.halve_cover
#print axioms EpsNets3D.Transversals.GreedyCap.covered_append
#print axioms EpsNets3D.Transversals.GreedyCap.partition_cover
#print axioms EpsNets3D.Transversals.GreedyCap.cover

-- 模块 · Remaining/Ray
#print axioms EpsNets3D.Transversals.GreedyCap.surface
#print axioms EpsNets3D.Transversals.GreedyCap.scale
#print axioms EpsNets3D.Transversals.GreedyCap.together

-- 模块 · Remaining/Reduction
#print axioms EpsNets3D.Transversals.GreedyCap.raw_coordinates
#print axioms EpsNets3D.Transversals.GreedyCap.reduce

-- 模块 · Remaining/RegionGraph
#print axioms EpsNets3D.Transversals.GreedyCap.across
#print axioms EpsNets3D.Transversals.GreedyCap.combine
#print axioms EpsNets3D.Transversals.GreedyCap.empty
#print axioms EpsNets3D.Transversals.GreedyCap.certify
#check EpsNets3D.Transversals.GreedyCap.local_cap
#check EpsNets3D.Transversals.GreedyCap.sharp

-- 模块 · Remaining/Copies
#print axioms EpsNets3D.Transversals.Ratios.count_copies
#print axioms EpsNets3D.Transversals.Ratios.count_parts
#print axioms EpsNets3D.Transversals.Ratios.restrict_copy
#print axioms EpsNets3D.Transversals.Ratios.duplicate

-- 模块 · Remaining/Descent
#print axioms EpsNets3D.Transversals.Ratios.total_nonneg
#print axioms EpsNets3D.Transversals.Ratios.initial
#print axioms EpsNets3D.Transversals.Ratios.progress
#print axioms EpsNets3D.Transversals.Ratios.advance
#print axioms EpsNets3D.Transversals.Ratios.iterate
#print axioms EpsNets3D.Transversals.Ratios.patch_all

-- 模块 · Remaining/DrawCost
#print axioms EpsNets3D.Transversals.Ratios.enough
#print axioms EpsNets3D.Transversals.Ratios.price_pos
#print axioms EpsNets3D.Transversals.Ratios.success
#print axioms EpsNets3D.Transversals.Ratios.at_most
#print axioms EpsNets3D.Transversals.Ratios.local_sample

-- 模块 · Remaining/FreeRatios
#print axioms EpsNets3D.Transversals.Ratios.palette_lower
#print axioms EpsNets3D.Transversals.Ratios.palette

-- 模块 · Remaining/Future
#print axioms EpsNets3D.Transversals.Ratios.local_avg
#print axioms EpsNets3D.Transversals.Ratios.local_mass
#print axioms EpsNets3D.Transversals.Ratios.first
#print axioms EpsNets3D.Transversals.Ratios.mono_penalty
#print axioms EpsNets3D.Transversals.Ratios.mono_risk
#print axioms EpsNets3D.Transversals.Ratios.risk_bounds
#print axioms EpsNets3D.Transversals.Ratios.risk_succ

-- 模块 · Remaining/LineHelly
#print axioms EpsNets3D.Transversals.Ratios.line
#print axioms EpsNets3D.Transversals.Ratios.coords
#print axioms EpsNets3D.Transversals.Ratios.plane

-- 模块 · Remaining/PaletteCopies
#print axioms EpsNets3D.Transversals.Ratios.row_count
#print axioms EpsNets3D.Transversals.Ratios.row_pos
#print axioms EpsNets3D.Transversals.Ratios.row_mem
#print axioms EpsNets3D.Transversals.Ratios.row_table
#print axioms EpsNets3D.Transversals.Ratios.one_cost
#print axioms EpsNets3D.Transversals.Ratios.copy_number
#print axioms EpsNets3D.Transversals.Ratios.binary_depth
#print axioms EpsNets3D.Transversals.Ratios.many_ratios
#print axioms EpsNets3D.Transversals.Ratios.dot_cost
#print axioms EpsNets3D.Transversals.Ratios.few_ratios

-- 模块 · Remaining/PaletteNet
#print axioms EpsNets3D.Transversals.Ratios.assemble
#print axioms EpsNets3D.Transversals.Ratios.by_count
#print axioms EpsNets3D.Transversals.Ratios.by_min
#print axioms EpsNets3D.Transversals.Ratios.palette_upper

-- 模块 · Remaining/Potential
#print axioms EpsNets3D.Transversals.Ratios.Block.antitone
#print axioms EpsNets3D.Transversals.Ratios.Block.sandwich
#print axioms EpsNets3D.Transversals.Ratios.Block.nonneg
#print axioms EpsNets3D.Transversals.Ratios.Block.top
#print axioms EpsNets3D.Transversals.Ratios.Block.repair
#print axioms EpsNets3D.Transversals.Ratios.Block.telescope
#print axioms EpsNets3D.Transversals.Ratios.Block.rebate
#print axioms EpsNets3D.Transversals.Ratios.Block.summed

-- 模块 · Remaining/Representatives
#print axioms EpsNets3D.Transversals.Ratios.representatives
#print axioms EpsNets3D.Transversals.Ratios.per_ratio
#print axioms EpsNets3D.Transversals.Ratios.many
#print axioms EpsNets3D.Transversals.Ratios.compress

-- 模块 · Remaining/Scores
#print axioms EpsNets3D.Transversals.Ratios.generic
#print axioms EpsNets3D.Transversals.Ratios.stable
#print axioms EpsNets3D.Transversals.Ratios.perturb

-- 模块 · Remaining/Shapes
#print axioms EpsNets3D.Transversals.Ratios.aspect_pos
#print axioms EpsNets3D.Transversals.Ratios.open_case
#print axioms EpsNets3D.Transversals.Ratios.shape
#print axioms EpsNets3D.Transversals.Ratios.linearize

-- 模块 · Remaining/Support
#print axioms EpsNets3D.Transversals.Ratios.degrees
#print axioms EpsNets3D.Transversals.Ratios.win_total
#print axioms EpsNets3D.Transversals.Ratios.work
#print axioms EpsNets3D.Transversals.Ratios.packed

-- 模块 · Remaining/TimeCap
#print axioms EpsNets3D.Transversals.Ratios.big
#print axioms EpsNets3D.Transversals.Ratios.positive
#print axioms EpsNets3D.Transversals.Ratios.diminish
#print axioms EpsNets3D.Transversals.Ratios.expense
#print axioms EpsNets3D.Transversals.Ratios.round_net

-- 模块 · Remaining/Translate
#print axioms EpsNets3D.Transversals.Ratios.slide_inj
#print axioms EpsNets3D.Transversals.Ratios.match_move
#print axioms EpsNets3D.Transversals.Ratios.enclosure
#print axioms EpsNets3D.Transversals.Ratios.separated_x
#print axioms EpsNets3D.Transversals.Ratios.separate_sites
#print axioms EpsNets3D.Transversals.Ratios.unique_copy

-- 模块 · Remaining/Visible
#print axioms EpsNets3D.Transversals.Ratios.score_flat
#print axioms EpsNets3D.Transversals.Ratios.visible
#check EpsNets3D.Transversals.Ratios.palette
#check EpsNets3D.Transversals.Ratios.palette_lower
#check EpsNets3D.Transversals.Ratios.palette_upper

-- 模块 · Remaining/Clause
#print axioms EpsNets3D.Transversals.CheckRows.hood_size
#print axioms EpsNets3D.Transversals.CheckRows.slot_in
#print axioms EpsNets3D.Transversals.CheckRows.subset_free
#print axioms EpsNets3D.Transversals.CheckRows.outside
#print axioms EpsNets3D.Transversals.CheckRows.covers_all
#print axioms EpsNets3D.Transversals.CheckRows.maximal_size
#print axioms EpsNets3D.Transversals.CheckRows.vertex_bound

-- 模块 · Remaining/Conditions
#print axioms EpsNets3D.Transversals.CheckRows.realize
#print axioms EpsNets3D.Transversals.CheckRows.ceiling
#print axioms EpsNets3D.Transversals.CheckRows.reaches_top

-- 模块 · Remaining/Crossing
#print axioms EpsNets3D.Transversals.CheckRows.cross_of_good
#print axioms EpsNets3D.Transversals.CheckRows.tables

-- 模块 · Remaining/Disperser
#print axioms EpsNets3D.Transversals.CheckRows.choose_small
#print axioms EpsNets3D.Transversals.CheckRows.all_miss
#print axioms EpsNets3D.Transversals.CheckRows.miss_estimate
#print axioms EpsNets3D.Transversals.CheckRows.event_count
#print axioms EpsNets3D.Transversals.CheckRows.minority

-- 模块 · Remaining/Fresh
#print axioms EpsNets3D.Transversals.CheckRows.restore_size
#print axioms EpsNets3D.Transversals.CheckRows.large_side
#print axioms EpsNets3D.Transversals.CheckRows.strike
#print axioms EpsNets3D.Transversals.CheckRows.fresh

-- 模块 · Remaining/Marked
#print axioms EpsNets3D.Transversals.CheckRows.seen_on_max
#print axioms EpsNets3D.Transversals.CheckRows.split_seen
#print axioms EpsNets3D.Transversals.CheckRows.correct_read
#print axioms EpsNets3D.Transversals.CheckRows.count_visible

-- 模块 · Remaining/Masks
#print axioms EpsNets3D.Transversals.CheckRows.six
#print axioms EpsNets3D.Transversals.CheckRows.alternatives
#print axioms EpsNets3D.Transversals.CheckRows.select_mask
#print axioms EpsNets3D.Transversals.CheckRows.gated
#print axioms EpsNets3D.Transversals.CheckRows.decoded

-- 模块 · Remaining/Matchings
#print axioms EpsNets3D.Transversals.CheckRows.grow_inj
#print axioms EpsNets3D.Transversals.CheckRows.matching
#print axioms EpsNets3D.Transversals.CheckRows.enumerate_edges

-- 模块 · Remaining/Optima
#print axioms EpsNets3D.Transversals.CheckRows.backs
#print axioms EpsNets3D.Transversals.CheckRows.slot_size
#print axioms EpsNets3D.Transversals.CheckRows.from_truth
#print axioms EpsNets3D.Transversals.CheckRows.full
#print axioms EpsNets3D.Transversals.CheckRows.pair_full
#print axioms EpsNets3D.Transversals.CheckRows.to_truth

-- 模块 · Remaining/Parity
#print axioms EpsNets3D.Transversals.CheckRows.distinct
#print axioms EpsNets3D.Transversals.CheckRows.extends_bits
#print axioms EpsNets3D.Transversals.CheckRows.only_extensions
#print axioms EpsNets3D.Transversals.CheckRows.m_count
#print axioms EpsNets3D.Transversals.CheckRows.optimum

-- 模块 · Remaining/Rotation
#print axioms EpsNets3D.Transversals.CheckRows.rotations
#print axioms EpsNets3D.Transversals.CheckRows.orbit

-- 模块 · Remaining/SharedCheck
#print axioms EpsNets3D.Transversals.CheckRows.input_cover
#print axioms EpsNets3D.Transversals.CheckRows.union_left
#print axioms EpsNets3D.Transversals.CheckRows.union_right
#print axioms EpsNets3D.Transversals.CheckRows.turn
#print axioms EpsNets3D.Transversals.CheckRows.minority_right
#print axioms EpsNets3D.Transversals.CheckRows.minority_left
#print axioms EpsNets3D.Transversals.CheckRows.edge_minor

-- 模块 · Remaining/SwapCount
#print axioms EpsNets3D.Transversals.CheckRows.in_allowed
#print axioms EpsNets3D.Transversals.CheckRows.swap_count
#print axioms EpsNets3D.Transversals.CheckRows.avoid_count

-- 模块 · Remaining/UnboundedRows
#print axioms EpsNets3D.Transversals.CheckRows.rows_for_split
#print axioms EpsNets3D.Transversals.CheckRows.row_family

-- 模块 · Remaining/Visibility
#print axioms EpsNets3D.Transversals.CheckRows.left_iff
#print axioms EpsNets3D.Transversals.CheckRows.right_iff
#print axioms EpsNets3D.Transversals.CheckRows.left_card
#print axioms EpsNets3D.Transversals.CheckRows.right_card
#print axioms EpsNets3D.Transversals.CheckRows.slot_limit
#print axioms EpsNets3D.Transversals.CheckRows.marked_limit
#check EpsNets3D.Transversals.CheckRows.row_family
#check EpsNets3D.Transversals.CheckRows.rows_for_split
#check EpsNets3D.Transversals.CheckRows.tables

-- 模块 · Remaining/Addresses
#print axioms EpsNets3D.Transversals.GridEntropy.recover_cell
#print axioms EpsNets3D.Transversals.GridEntropy.parent_bounds
#print axioms EpsNets3D.Transversals.GridEntropy.near_point
#print axioms EpsNets3D.Transversals.GridEntropy.near_parent
#print axioms EpsNets3D.Transversals.GridEntropy.gap_mod
#print axioms EpsNets3D.Transversals.GridEntropy.far_point

-- 模块 · Remaining/Atomize
#print axioms EpsNets3D.Transversals.GridEntropy.profile_mass
#print axioms EpsNets3D.Transversals.GridEntropy.record_pieces
#print axioms EpsNets3D.Transversals.GridEntropy.range_pieces
#print axioms EpsNets3D.Transversals.GridEntropy.finite_model

-- 模块 · Remaining/Biased
#print axioms EpsNets3D.Transversals.GridEntropy.bill_pos
#print axioms EpsNets3D.Transversals.GridEntropy.portion
#print axioms EpsNets3D.Transversals.GridEntropy.quota
#print axioms EpsNets3D.Transversals.GridEntropy.controls
#print axioms EpsNets3D.Transversals.GridEntropy.pay

-- 模块 · Remaining/Blocks
#print axioms EpsNets3D.Transversals.GridEntropy.piece_inj
#print axioms EpsNets3D.Transversals.GridEntropy.piece_count
#print axioms EpsNets3D.Transversals.GridEntropy.piece_deep
#print axioms EpsNets3D.Transversals.GridEntropy.pin_hits
#print axioms EpsNets3D.Transversals.GridEntropy.piece_mass

-- 模块 · Remaining/ColumnCode
#print axioms EpsNets3D.Transversals.GridEntropy.oriented_gap
#print axioms EpsNets3D.Transversals.GridEntropy.recover_stamp
#print axioms EpsNets3D.Transversals.GridEntropy.thin_rim

-- 模块 · Remaining/CompactHit
#print axioms EpsNets3D.Transversals.GridEntropy.compact_net
#print axioms EpsNets3D.Transversals.GridEntropy.shrink_open

-- 模块 · Remaining/CostAll
#print axioms EpsNets3D.Transversals.GridEntropy.below
#print axioms EpsNets3D.Transversals.GridEntropy.one_job
#print axioms EpsNets3D.Transversals.GridEntropy.combine_jobs

-- 模块 · Remaining/DimensionCost
#print axioms EpsNets3D.Transversals.GridEntropy.base_pos
#print axioms EpsNets3D.Transversals.GridEntropy.log_cost
#print axioms EpsNets3D.Transversals.GridEntropy.beta_pos
#print axioms EpsNets3D.Transversals.GridEntropy.universal_pos
#print axioms EpsNets3D.Transversals.GridEntropy.beta_large
#print axioms EpsNets3D.Transversals.GridEntropy.spend

-- 模块 · Remaining/DrawScale
#print axioms EpsNets3D.Transversals.GridEntropy.grain_big
#print axioms EpsNets3D.Transversals.GridEntropy.grain_one
#print axioms EpsNets3D.Transversals.GridEntropy.scale_lower
#print axioms EpsNets3D.Transversals.GridEntropy.trials_big
#print axioms EpsNets3D.Transversals.GridEntropy.trials_cap
#print axioms EpsNets3D.Transversals.GridEntropy.log_cap
#print axioms EpsNets3D.Transversals.GridEntropy.reserve

-- 模块 · Remaining/EntropyFinite
#print axioms EpsNets3D.Transversals.GridEntropy.finite_entropy_net

-- 模块 · Remaining/EntropyLower
#print axioms EpsNets3D.Transversals.GridEntropy.easier
#print axioms EpsNets3D.Transversals.GridEntropy.many_cells
#print axioms EpsNets3D.Transversals.GridEntropy.entropy_lower
#print axioms EpsNets3D.Transversals.GridEntropy.unit_cube_lower

-- 模块 · Remaining/EntropyMeasure
#print axioms EpsNets3D.Transversals.GridEntropy.closed_test
#print axioms EpsNets3D.Transversals.GridEntropy.finite_closed
#print axioms EpsNets3D.Transversals.GridEntropy.entropy_measure

-- 模块 · Remaining/EntropySize
#print axioms EpsNets3D.Transversals.GridEntropy.loss_pos
#print axioms EpsNets3D.Transversals.GridEntropy.occupied
#print axioms EpsNets3D.Transversals.GridEntropy.inverse_size

-- 模块 · Remaining/EntropyUpper
#print axioms EpsNets3D.Transversals.GridEntropy.cell_contains
#print axioms EpsNets3D.Transversals.GridEntropy.cell_partition
#print axioms EpsNets3D.Transversals.GridEntropy.dilate_continuous
#print axioms EpsNets3D.Transversals.GridEntropy.dilate_sq
#print axioms EpsNets3D.Transversals.GridEntropy.undo_scale
#print axioms EpsNets3D.Transversals.GridEntropy.unit_cube_net

-- 模块 · Remaining/Flat
#print axioms EpsNets3D.Transversals.GridEntropy.flat_entropy
#print axioms EpsNets3D.Transversals.GridEntropy.flat_pieces
#print axioms EpsNets3D.Transversals.GridEntropy.flat_zero
#print axioms EpsNets3D.Transversals.GridEntropy.flat_all

-- 模块 · Remaining/GapSquare
#print axioms EpsNets3D.Transversals.GridEntropy.longitudinal
#print axioms EpsNets3D.Transversals.GridEntropy.transverse
#print axioms EpsNets3D.Transversals.GridEntropy.column_drop
#print axioms EpsNets3D.Transversals.GridEntropy.low_radius

-- 模块 · Remaining/GridDepth
#print axioms EpsNets3D.Transversals.GridEntropy.at_scale
#print axioms EpsNets3D.Transversals.GridEntropy.Deep.inside
#print axioms EpsNets3D.Transversals.GridEntropy.Deep.unique

-- 模块 · Remaining/HardCells
#print axioms EpsNets3D.Transversals.GridEntropy.embed_inj
#print axioms EpsNets3D.Transversals.GridEntropy.lift_test
#print axioms EpsNets3D.Transversals.GridEntropy.witness_table

-- 模块 · Remaining/HeavyBox
#print axioms EpsNets3D.Transversals.GridEntropy.fan_pos
#print axioms EpsNets3D.Transversals.GridEntropy.heavy_piece
#print axioms EpsNets3D.Transversals.GridEntropy.heavy_box

-- 模块 · Remaining/LocalLevel
#print axioms EpsNets3D.Transversals.GridEntropy.level_for
#print axioms EpsNets3D.Transversals.GridEntropy.ball_coordinate
#print axioms EpsNets3D.Transversals.GridEntropy.bin_close
#print axioms EpsNets3D.Transversals.GridEntropy.one_bin

-- 模块 · Remaining/ManyLayers
#print axioms EpsNets3D.Transversals.GridEntropy.pull_iff
#print axioms EpsNets3D.Transversals.GridEntropy.fiber_cost
#print axioms EpsNets3D.Transversals.GridEntropy.fiber_mass
#print axioms EpsNets3D.Transversals.GridEntropy.disjoint_mass
#print axioms EpsNets3D.Transversals.GridEntropy.layers
#print axioms EpsNets3D.Transversals.GridEntropy.cells_with_rates

-- 模块 · Remaining/MaxRates
#print axioms EpsNets3D.Transversals.GridEntropy.choose_rate
#print axioms EpsNets3D.Transversals.GridEntropy.max_moment
#print axioms EpsNets3D.Transversals.GridEntropy.expo
#print axioms EpsNets3D.Transversals.GridEntropy.power_level
#print axioms EpsNets3D.Transversals.GridEntropy.vary

-- 模块 · Remaining/PoolRisk
#print axioms EpsNets3D.Transversals.GridEntropy.traces_in_pool
#print axioms EpsNets3D.Transversals.GridEntropy.local_failure

-- 模块 · Remaining/Pyramid
#print axioms EpsNets3D.Transversals.GridEntropy.count_cells
#print axioms EpsNets3D.Transversals.GridEntropy.volume
#print axioms EpsNets3D.Transversals.GridEntropy.quarter_sum
#print axioms EpsNets3D.Transversals.GridEntropy.count_boxes
#print axioms EpsNets3D.Transversals.GridEntropy.cell_rate
#print axioms EpsNets3D.Transversals.GridEntropy.layer_rate

-- 模块 · Remaining/Quadratic
#print axioms EpsNets3D.Transversals.GridEntropy.exact_score
#print axioms EpsNets3D.Transversals.GridEntropy.strict_ball

-- 模块 · Remaining/Rim
#print axioms EpsNets3D.Transversals.GridEntropy.seed_exists
#print axioms EpsNets3D.Transversals.GridEntropy.apart_rim
#print axioms EpsNets3D.Transversals.GridEntropy.exposed_of_miss
#print axioms EpsNets3D.Transversals.GridEntropy.forbidden_step

-- 模块 · Remaining/RiskBudget
#print axioms EpsNets3D.Transversals.GridEntropy.tiny
#print axioms EpsNets3D.Transversals.GridEntropy.enough_draws
#print axioms EpsNets3D.Transversals.GridEntropy.constant_work
#print axioms EpsNets3D.Transversals.GridEntropy.repair_estimate
#print axioms EpsNets3D.Transversals.GridEntropy.repair_draw

-- 模块 · Remaining/SampleBound
#print axioms EpsNets3D.Transversals.GridEntropy.grow
#print axioms EpsNets3D.Transversals.GridEntropy.image_cells
#print axioms EpsNets3D.Transversals.GridEntropy.image_hits
#print axioms EpsNets3D.Transversals.GridEntropy.image_cover
#print axioms EpsNets3D.Transversals.GridEntropy.sharp_samples

-- 模块 · Remaining/SharedDraw
#print axioms EpsNets3D.Transversals.GridEntropy.local_job
#print axioms EpsNets3D.Transversals.GridEntropy.shared_sample

-- 模块 · Remaining/ShrinkGrid
#print axioms EpsNets3D.Transversals.GridEntropy.scale_down
#print axioms EpsNets3D.Transversals.GridEntropy.deep_place
#print axioms EpsNets3D.Transversals.GridEntropy.place_inj
#print axioms EpsNets3D.Transversals.GridEntropy.place_dist
#print axioms EpsNets3D.Transversals.GridEntropy.only_local

-- 模块 · Remaining/ThinDraw
#print axioms EpsNets3D.Transversals.GridEntropy.frac
#print axioms EpsNets3D.Transversals.GridEntropy.mixture
#print axioms EpsNets3D.Transversals.GridEntropy.mix_exp
#print axioms EpsNets3D.Transversals.GridEntropy.compare_draws

-- 模块 · Remaining/Tile
#print axioms EpsNets3D.Transversals.GridEntropy.tile_count
#print axioms EpsNets3D.Transversals.GridEntropy.tile_entropy
#print axioms EpsNets3D.Transversals.GridEntropy.tile_bill

-- 模块 · Remaining/UniformGrid
#print axioms EpsNets3D.Transversals.GridEntropy.uniform_cell_mass
#print axioms EpsNets3D.Transversals.GridEntropy.small_fibers
#print axioms EpsNets3D.Transversals.GridEntropy.deep_box
#print axioms EpsNets3D.Transversals.GridEntropy.deep_id
#print axioms EpsNets3D.Transversals.GridEntropy.witnesses
#check EpsNets3D.Transversals.GridEntropy.finite_entropy_net
#check EpsNets3D.Transversals.GridEntropy.entropy_measure
#check EpsNets3D.Transversals.GridEntropy.unit_cube_net
#check EpsNets3D.Transversals.GridEntropy.sharp_samples

-- 模块 · Remaining/BlockCharge
#print axioms EpsNets3D.Transversals.Stars.quality_two
#print axioms EpsNets3D.Transversals.Stars.match_compare
#print axioms EpsNets3D.Transversals.Stars.Fit.bill
#print axioms EpsNets3D.Transversals.Stars.Fit.pieces

-- 模块 · Remaining/Conflict
#print axioms EpsNets3D.Transversals.Stars.Family.neighbors
#print axioms EpsNets3D.Transversals.Stars.Family.bound
#print axioms EpsNets3D.Transversals.Stars.Family.local_bound
#print axioms EpsNets3D.Transversals.Stars.Family.compare

-- 模块 · Remaining/EdgeSets
#print axioms EpsNets3D.Transversals.Stars.network_iff
#print axioms EpsNets3D.Transversals.Stars.pair_iff
#print axioms EpsNets3D.Transversals.Stars.pairs_simple
#print axioms EpsNets3D.Transversals.Stars.pairs_size
#print axioms EpsNets3D.Transversals.Stars.edges_simple
#print axioms EpsNets3D.Transversals.Stars.edges_iff
#print axioms EpsNets3D.Transversals.Stars.network_back
#print axioms EpsNets3D.Transversals.Stars.row_count
#print axioms EpsNets3D.Transversals.Stars.network_cost
#print axioms EpsNets3D.Transversals.Stars.edge_cost

-- 模块 · Remaining/FanBill
#print axioms EpsNets3D.Transversals.Stars.Task.extensions
#print axioms EpsNets3D.Transversals.Stars.Task.fan_cost
#print axioms EpsNets3D.Transversals.Stars.Task.pool_size
#print axioms EpsNets3D.Transversals.Stars.Task.in_pool
#print axioms EpsNets3D.Transversals.Stars.Task.stars

-- 模块 · Remaining/FanCapacity
#print axioms EpsNets3D.Transversals.Stars.Task.owns
#print axioms EpsNets3D.Transversals.Stars.Task.owner
#print axioms EpsNets3D.Transversals.Stars.Task.distinct
#print axioms EpsNets3D.Transversals.Stars.Task.separate
#print axioms EpsNets3D.Transversals.Stars.Task.arm_count
#print axioms EpsNets3D.Transversals.Stars.Task.share
#print axioms EpsNets3D.Transversals.Stars.Task.capacity
#print axioms EpsNets3D.Transversals.Stars.Task.families

-- 模块 · Remaining/FanSites
#print axioms EpsNets3D.Transversals.Stars.Task.fan_edges
#print axioms EpsNets3D.Transversals.Stars.Task.center
#print axioms EpsNets3D.Transversals.Stars.Task.scope
#print axioms EpsNets3D.Transversals.Stars.arms_mono
#print axioms EpsNets3D.Transversals.Stars.arm_sub
#print axioms EpsNets3D.Transversals.Stars.arms_inc
#print axioms EpsNets3D.Transversals.Stars.Task.nil_rule
#print axioms EpsNets3D.Transversals.Stars.Task.nil_legal
#print axioms EpsNets3D.Transversals.Stars.Task.reduce

-- 模块 · Remaining/JointBill
#print axioms EpsNets3D.Transversals.Stars.Task.selected
#print axioms EpsNets3D.Transversals.Stars.Task.merge
#print axioms EpsNets3D.Transversals.Stars.merge_size
#print axioms EpsNets3D.Transversals.Stars.Task.purchase
#print axioms EpsNets3D.Transversals.Stars.Task.blocks

-- 模块 · Remaining/JointPlane
#print axioms EpsNets3D.Transversals.Stars.euclidean
#print axioms EpsNets3D.Transversals.Stars.plane_all
#print axioms EpsNets3D.Transversals.Stars.plane_fixed
#print axioms EpsNets3D.Transversals.Stars.plane_limit

-- 模块 · Remaining/JointPrice
#print axioms EpsNets3D.Transversals.Stars.joint_price

-- 模块 · Remaining/JointRate
#print axioms EpsNets3D.Transversals.Stars.star_quality
#print axioms EpsNets3D.Transversals.Stars.shorten
#print axioms EpsNets3D.Transversals.Stars.star_price
#print axioms EpsNets3D.Transversals.Stars.block_price
#print axioms EpsNets3D.Transversals.Stars.prices
#print axioms EpsNets3D.Transversals.Stars.ratio_fixed
#print axioms EpsNets3D.Transversals.Stars.ratio_bound
#print axioms EpsNets3D.Transversals.Stars.ratio_one

-- 模块 · Remaining/JointTask
#print axioms EpsNets3D.Transversals.Stars.Task.exists_row
#print axioms EpsNets3D.Transversals.Stars.Task.best
#print axioms EpsNets3D.Transversals.Stars.Task.minimal
#print axioms EpsNets3D.Transversals.Stars.Task.on_row
#print axioms EpsNets3D.Transversals.Stars.Task.extend_test
#print axioms EpsNets3D.Transversals.Stars.Task.empty_row
#print axioms EpsNets3D.Transversals.Stars.Task.smaller
#print axioms EpsNets3D.Transversals.Stars.Task.fit
#print axioms EpsNets3D.Transversals.Stars.Task.tiny

-- 模块 · Remaining/Outside
#print axioms EpsNets3D.Transversals.Stars.outside_sub
#print axioms EpsNets3D.Transversals.Stars.outside_dis
#print axioms EpsNets3D.Transversals.Stars.outside_loss
#print axioms EpsNets3D.Transversals.Stars.Simple.apart
#print axioms EpsNets3D.Transversals.Stars.Fit.residual
#print axioms EpsNets3D.Transversals.Stars.Fit.matching

-- 模块 · Remaining/PairGraph
#print axioms EpsNets3D.Transversals.Stars.inc
#print axioms EpsNets3D.Transversals.Stars.verts
#print axioms EpsNets3D.Transversals.Stars.inc_sub
#print axioms EpsNets3D.Transversals.Stars.inc_mono
#print axioms EpsNets3D.Transversals.Stars.vert_mono
#print axioms EpsNets3D.Transversals.Stars.into
#print axioms EpsNets3D.Transversals.Stars.inc_empty
#print axioms EpsNets3D.Transversals.Stars.inc_join
#print axioms EpsNets3D.Transversals.Stars.inc_diff
#print axioms EpsNets3D.Transversals.Stars.vert_join
#print axioms EpsNets3D.Transversals.Stars.vert_add
#print axioms EpsNets3D.Transversals.Stars.Simple.mono
#print axioms EpsNets3D.Transversals.Stars.Simple.join
#print axioms EpsNets3D.Transversals.Stars.Simple.other
#print axioms EpsNets3D.Transversals.Stars.Simple.ends
#print axioms EpsNets3D.Transversals.Stars.Simple.degree
#print axioms EpsNets3D.Transversals.Stars.Simple.total
#print axioms EpsNets3D.Transversals.Stars.Simple.touch
#print axioms EpsNets3D.Transversals.Stars.cost_vertices

-- 模块 · Remaining/Payment
#print axioms EpsNets3D.Transversals.Stars.optional_pair
#print axioms EpsNets3D.Transversals.Stars.nav_four
#print axioms EpsNets3D.Transversals.Stars.installation
#print axioms EpsNets3D.Transversals.Stars.residual

-- 模块 · Remaining/Peel
#print axioms EpsNets3D.Transversals.Stars.Local.sep
#print axioms EpsNets3D.Transversals.Stars.Local.ones
#print axioms EpsNets3D.Transversals.Stars.Local.peel

-- 模块 · Remaining/PeelCount
#print axioms EpsNets3D.Transversals.Stars.width_two
#print axioms EpsNets3D.Transversals.Stars.double_count
#print axioms EpsNets3D.Transversals.Stars.Bounded.peel
#print axioms EpsNets3D.Transversals.Stars.Bounded.twice
#print axioms EpsNets3D.Transversals.Stars.Bounded.charged

-- 模块 · Remaining/SinglePairs
#print axioms EpsNets3D.Transversals.Stars.apart_inc
#print axioms EpsNets3D.Transversals.Stars.Matching.join
#print axioms EpsNets3D.Transversals.Stars.Matching.solo
#print axioms EpsNets3D.Transversals.Stars.Matching.single
#print axioms EpsNets3D.Transversals.Stars.Sparse.many
#print axioms EpsNets3D.Transversals.Stars.matching_family

-- 模块 · Remaining/SlackBill
#print axioms EpsNets3D.Transversals.Stars.Task.baseline
#print axioms EpsNets3D.Transversals.Stars.Task.waste_count
#print axioms EpsNets3D.Transversals.Stars.Task.split_count
#print axioms EpsNets3D.Transversals.Stars.Task.debit
#print axioms EpsNets3D.Transversals.Stars.Task.bonus
#print axioms EpsNets3D.Transversals.Stars.Task.regular
#print axioms EpsNets3D.Transversals.Stars.Task.fifth

-- 模块 · Remaining/SmallMoves
#print axioms EpsNets3D.Transversals.Stars.menu_spec
#print axioms EpsNets3D.Transversals.Stars.menu_size
#print axioms EpsNets3D.Transversals.Stars.moves_size
#print axioms EpsNets3D.Transversals.Stars.moves_good
#print axioms EpsNets3D.Transversals.Stars.finish
#print axioms EpsNets3D.Transversals.Stars.termination

-- 模块 · Remaining/SparseLeaf
#print axioms EpsNets3D.Transversals.Stars.Sparse.mono
#print axioms EpsNets3D.Transversals.Stars.Sparse.leaf

-- 模块 · Remaining/StarProduct
#print axioms EpsNets3D.Transversals.Stars.cheaper_works
#print axioms EpsNets3D.Transversals.Stars.cheaper_cost
#print axioms EpsNets3D.Transversals.Stars.joint_solution
#print axioms EpsNets3D.Transversals.Stars.zero_budget
#print axioms EpsNets3D.Transversals.Stars.sparse_cap

-- 模块 · Remaining/TightRows
#print axioms EpsNets3D.Transversals.Stars.Task.balance
#print axioms EpsNets3D.Transversals.Stars.Task.tight_at
#print axioms EpsNets3D.Transversals.Stars.Task.tight_good
#print axioms EpsNets3D.Transversals.Stars.Task.far
#print axioms EpsNets3D.Transversals.Stars.Task.num_witnesses
#print axioms EpsNets3D.Transversals.Stars.Task.witness_valid
#check EpsNets3D.Transversals.Stars.Bounded.charged
#check EpsNets3D.Transversals.Stars.Sparse.many
#check EpsNets3D.Transversals.Stars.Fit.pieces
#check EpsNets3D.Transversals.Stars.Task.stars
#check EpsNets3D.Transversals.Stars.Task.witness_valid
#check EpsNets3D.Transversals.Stars.plane_all
#check EpsNets3D.Transversals.Stars.plane_fixed
#check EpsNets3D.Transversals.Stars.plane_limit

-- 模块 · Remaining/BreakRow
#print axioms EpsNets3D.Transversals.HalfPrice.tail_sub
#print axioms EpsNets3D.Transversals.HalfPrice.Between.split

-- 模块 · Remaining/CostPlane
#print axioms EpsNets3D.Transversals.Choice.far_spec
#print axioms EpsNets3D.Transversals.Choice.far_pair
#print axioms EpsNets3D.Transversals.Choice.Model.top
#print axioms EpsNets3D.Transversals.Choice.Model.hit
#print axioms EpsNets3D.Transversals.Choice.Model.thin

-- 模块 · Remaining/CoverRows
#print axioms EpsNets3D.Transversals.Choice.Model.fits
#print axioms EpsNets3D.Transversals.Choice.Model.picked
#print axioms EpsNets3D.Transversals.Choice.Model.row_min

-- 模块 · Remaining/CutForms
#print axioms EpsNets3D.Transversals.Choice.team_iff
#print axioms EpsNets3D.Transversals.Choice.half
#print axioms EpsNets3D.Transversals.Choice.quarter
#print axioms EpsNets3D.Transversals.Choice.three_eighths
#print axioms EpsNets3D.Transversals.Choice.menu_number

-- 模块 · Remaining/CutSigns
#print axioms EpsNets3D.Transversals.Choice.cancel
#print axioms EpsNets3D.Transversals.Choice.sign_bit
#print axioms EpsNets3D.Transversals.Choice.flip_product
#print axioms EpsNets3D.Transversals.Choice.single_zero
#print axioms EpsNets3D.Transversals.Choice.triple_zero
#print axioms EpsNets3D.Transversals.Choice.pair_zero

-- 模块 · Remaining/DiskFinal
#print axioms EpsNets3D.Transversals.Choice.DiskSites.approximation
#print axioms EpsNets3D.Transversals.Choice.strictly_better

-- 模块 · Remaining/DiskScores
#print axioms EpsNets3D.Transversals.Choice.DiskSites.lifts
#print axioms EpsNets3D.Transversals.Choice.DiskSites.spatial
#print axioms EpsNets3D.Transversals.Choice.DiskSites.loyal
#print axioms EpsNets3D.Transversals.Choice.component
#print axioms EpsNets3D.Transversals.Choice.DiskSites.formula

-- 模块 · Remaining/FixEdges
#print axioms EpsNets3D.Transversals.Choice.free_pay
#print axioms EpsNets3D.Transversals.Choice.Model.pin_ok
#print axioms EpsNets3D.Transversals.Choice.Model.extension
#print axioms EpsNets3D.Transversals.Choice.Model.pins

-- 模块 · Remaining/HitOne
#print axioms EpsNets3D.Transversals.Choice.low_row
#print axioms EpsNets3D.Transversals.Choice.low_step
#print axioms EpsNets3D.Transversals.Choice.paid
#print axioms EpsNets3D.Transversals.Choice.site_value

-- 模块 · Remaining/HitSum
#print axioms EpsNets3D.Transversals.Choice.hit_count
#print axioms EpsNets3D.Transversals.Choice.paid_sum
#print axioms EpsNets3D.Transversals.Choice.crossing

-- 模块 · Remaining/Marginal
#print axioms EpsNets3D.Transversals.Choice.bonus_le
#print axioms EpsNets3D.Transversals.Choice.marginal
#print axioms EpsNets3D.Transversals.Choice.image_score

-- 模块 · Remaining/PaidLines
#print axioms EpsNets3D.Transversals.HalfPrice.pay_mono
#print axioms EpsNets3D.Transversals.HalfPrice.pay_add
#print axioms EpsNets3D.Transversals.HalfPrice.pay_eq
#print axioms EpsNets3D.Transversals.HalfPrice.winner
#print axioms EpsNets3D.Transversals.HalfPrice.tail_size
#print axioms EpsNets3D.Transversals.HalfPrice.tail_all
#print axioms EpsNets3D.Transversals.HalfPrice.tail_closed

-- 模块 · Remaining/PairRoots
#print axioms EpsNets3D.Transversals.Choice.starts
#print axioms EpsNets3D.Transversals.Choice.connected
#print axioms EpsNets3D.Transversals.Choice.forced_count
#print axioms EpsNets3D.Transversals.Choice.pair_frozen

-- 模块 · Remaining/PairTotal
#print axioms EpsNets3D.Transversals.Choice.endpoints
#print axioms EpsNets3D.Transversals.Choice.bridge
#print axioms EpsNets3D.Transversals.Choice.all_paired
#print axioms EpsNets3D.Transversals.Choice.active_sites

-- 模块 · Remaining/PanelCost
#print axioms EpsNets3D.Transversals.Choice.small_forced
#print axioms EpsNets3D.Transversals.Choice.controlled

-- 模块 · Remaining/PayReply
#print axioms EpsNets3D.Transversals.Choice.price_balance
#print axioms EpsNets3D.Transversals.Choice.Model.replies
#print axioms EpsNets3D.Transversals.Choice.Model.answers
#print axioms EpsNets3D.Transversals.Choice.Model.valid

-- 模块 · Remaining/RowOracle
#print axioms EpsNets3D.Transversals.HalfPrice.Data.length
#print axioms EpsNets3D.Transversals.HalfPrice.Data.minimum

-- 模块 · Remaining/RowTable
#print axioms EpsNets3D.Transversals.HalfPrice.table_size
#print axioms EpsNets3D.Transversals.HalfPrice.proposal_size
#print axioms EpsNets3D.Transversals.HalfPrice.Between.table
#print axioms EpsNets3D.Transversals.HalfPrice.Between.solve

-- 模块 · Remaining/SinkBound
#print axioms EpsNets3D.Transversals.Choice.trials_size
#print axioms EpsNets3D.Transversals.Choice.trial_min
#print axioms EpsNets3D.Transversals.Choice.Answers.result
#print axioms EpsNets3D.Transversals.Choice.five_thirds
#print axioms EpsNets3D.Transversals.Choice.answer_cost

-- 模块 · Remaining/SinkChoose
#print axioms EpsNets3D.Transversals.Choice.owner_spec
#print axioms EpsNets3D.Transversals.Choice.booked_size
#print axioms EpsNets3D.Transversals.Choice.booked_simple
#print axioms EpsNets3D.Transversals.Choice.booked_center
#print axioms EpsNets3D.Transversals.Choice.booked_sink
#print axioms EpsNets3D.Transversals.Choice.final_spec

-- 模块 · Remaining/SinkMoves
#print axioms EpsNets3D.Transversals.Choice.points_cap
#print axioms EpsNets3D.Transversals.Choice.fuel_cap
#print axioms EpsNets3D.Transversals.Choice.Raises.down
#print axioms EpsNets3D.Transversals.Choice.Reply.quiet
#print axioms EpsNets3D.Transversals.Choice.Reply.done
#print axioms EpsNets3D.Transversals.Choice.Reply.finish

-- 模块 · Remaining/SinkPayment
#print axioms EpsNets3D.Transversals.Choice.sum_mask
#print axioms EpsNets3D.Transversals.Choice.together_bill
#print axioms EpsNets3D.Transversals.Choice.incident_total
#print axioms EpsNets3D.Transversals.Choice.NoGain.gain
#print axioms EpsNets3D.Transversals.Choice.Reply.centers

-- 模块 · Remaining/SinkSum
#print axioms EpsNets3D.Transversals.Choice.NoGain.row
#print axioms EpsNets3D.Transversals.Choice.NoGain.compare
#print axioms EpsNets3D.Transversals.Choice.hits_card
#print axioms EpsNets3D.Transversals.Choice.claimed_iff

-- 模块 · Remaining/SinkValues
#print axioms EpsNets3D.Transversals.Choice.value_le
#print axioms EpsNets3D.Transversals.Choice.rise
#print axioms EpsNets3D.Transversals.Choice.replace_value
#print axioms EpsNets3D.Transversals.Choice.three_fifths
#print axioms EpsNets3D.Transversals.Choice.Valid.change
#print axioms EpsNets3D.Transversals.Choice.mark_bit
#print axioms EpsNets3D.Transversals.Choice.count_lower
#print axioms EpsNets3D.Transversals.Choice.change_sum
#print axioms EpsNets3D.Transversals.Choice.count_step

-- 模块 · Remaining/TwoSides
#print axioms EpsNets3D.Transversals.HalfPrice.Data.factor
#print axioms EpsNets3D.Transversals.HalfPrice.linear_order
#print axioms EpsNets3D.Transversals.HalfPrice.Data.on_side
#print axioms EpsNets3D.Transversals.HalfPrice.Extreme.vertical
#print axioms EpsNets3D.Transversals.HalfPrice.Extreme.away
#print axioms EpsNets3D.Transversals.HalfPrice.Extreme.separate

-- 模块 · Remaining/TwoTables
#print axioms EpsNets3D.Transversals.HalfPrice.enough
#print axioms EpsNets3D.Transversals.HalfPrice.Extreme.disjoint
#print axioms EpsNets3D.Transversals.HalfPrice.no_extreme
#print axioms EpsNets3D.Transversals.HalfPrice.Extreme.best

-- 模块 · Remaining/WrongSide
#print axioms EpsNets3D.Transversals.Choice.apart_low
#print axioms EpsNets3D.Transversals.Choice.charge_others
#print axioms EpsNets3D.Transversals.Choice.by_degree
#check EpsNets3D.Transversals.Choice.DiskSites.approximation
#check EpsNets3D.Transversals.Choice.strictly_better
#check EpsNets3D.Transversals.Choice.Model.valid
#check EpsNets3D.Transversals.HalfPrice.Data.minimum
#check EpsNets3D.Transversals.Choice.active_sites
#check EpsNets3D.Transversals.Choice.Reply.finish
#check EpsNets3D.Transversals.Choice.trials_size
#check EpsNets3D.Transversals.Choice.Model.extension

-- 模块 · Remaining/Anchored
#print axioms EpsNets3D.Transversals.Parametric.Palette.anchor_norm
#print axioms EpsNets3D.Transversals.Parametric.tag_size
#print axioms EpsNets3D.Transversals.Parametric.Palette.anchor_order
#print axioms EpsNets3D.Transversals.Parametric.Palette.anchor_protect
#print axioms EpsNets3D.Transversals.Parametric.dimension

-- 模块 · Remaining/BoundedReduction
#print axioms EpsNets3D.Transversals.Parametric.ceiling_le
#print axioms EpsNets3D.Transversals.Parametric.one_bounded
#print axioms EpsNets3D.Transversals.Parametric.full_bounded

-- 模块 · Remaining/BudgetGap
#print axioms EpsNets3D.Transversals.Parametric.Layout.all_lower
#print axioms EpsNets3D.Transversals.Parametric.Layout.equivalence

-- 模块 · Remaining/Cage
#print axioms EpsNets3D.Transversals.Parametric.Layout.nonzero
#print axioms EpsNets3D.Transversals.Parametric.Layout.tail_small
#print axioms EpsNets3D.Transversals.Parametric.Layout.large
#print axioms EpsNets3D.Transversals.Parametric.Layout.dist_root
#print axioms EpsNets3D.Transversals.Parametric.Layout.dist_internal
#print axioms EpsNets3D.Transversals.Parametric.Layout.dist_core
#print axioms EpsNets3D.Transversals.Parametric.axis_size

-- 模块 · Remaining/ColorTests
#print axioms EpsNets3D.Transversals.Parametric.Input.from_clique
#print axioms EpsNets3D.Transversals.Parametric.Input.to_clique

-- 模块 · Remaining/Comparisons
#print axioms EpsNets3D.Transversals.Parametric.Layout.compare
#print axioms EpsNets3D.Transversals.Parametric.Layout.good_step
#print axioms EpsNets3D.Transversals.Parametric.Layout.bad_step
#print axioms EpsNets3D.Transversals.Parametric.Layout.beyond
#print axioms EpsNets3D.Transversals.Parametric.Layout.ordered
#print axioms EpsNets3D.Transversals.Parametric.Layout.protected

-- 模块 · Remaining/CopyLabels
#print axioms EpsNets3D.Transversals.Parametric.same_flip
#print axioms EpsNets3D.Transversals.Parametric.words
#print axioms EpsNets3D.Transversals.Parametric.labels
#print axioms EpsNets3D.Transversals.Parametric.sign_square
#print axioms EpsNets3D.Transversals.Parametric.sign_sum

-- 模块 · Remaining/CopySpace
#print axioms EpsNets3D.Transversals.Parametric.weight_sum
#print axioms EpsNets3D.Transversals.Parametric.ball_size
#print axioms EpsNets3D.Transversals.Parametric.fresh

-- 模块 · Remaining/CoreCap
#print axioms EpsNets3D.Transversals.Parametric.coord_sq
#print axioms EpsNets3D.Transversals.Parametric.limit_cap
#print axioms EpsNets3D.Transversals.Parametric.vertex_cap
#print axioms EpsNets3D.Transversals.Parametric.factor_cap
#print axioms EpsNets3D.Transversals.Parametric.test_cap
#print axioms EpsNets3D.Transversals.Parametric.Layout.cap_core

-- 模块 · Remaining/DemandGap
#print axioms EpsNets3D.Transversals.Parametric.sign_norm
#print axioms EpsNets3D.Transversals.Parametric.demand_pos
#print axioms EpsNets3D.Transversals.Parametric.copy_gap
#print axioms EpsNets3D.Transversals.Parametric.pair_gap

-- 模块 · Remaining/DirectedBudget
#print axioms EpsNets3D.Transversals.Parametric.logarithm
#print axioms EpsNets3D.Transversals.Parametric.one_reduction
#print axioms EpsNets3D.Transversals.Parametric.full_reduction

-- 模块 · Remaining/FeaturePrice
#print axioms EpsNets3D.Transversals.Parametric.Input.test
#print axioms EpsNets3D.Transversals.Parametric.Input.failed
#print axioms EpsNets3D.Transversals.Parametric.limit_ge
#print axioms EpsNets3D.Transversals.Parametric.limit_above

-- 模块 · Remaining/IndexChain
#print axioms EpsNets3D.Transversals.Parametric.bead_sq
#print axioms EpsNets3D.Transversals.Parametric.link_sq
#print axioms EpsNets3D.Transversals.Parametric.delta_sq
#print axioms EpsNets3D.Transversals.Parametric.link_dist
#print axioms EpsNets3D.Transversals.Parametric.link_bounds

-- 模块 · Remaining/IntegerWords
#print axioms EpsNets3D.Transversals.Parametric.coeff_read
#print axioms EpsNets3D.Transversals.Parametric.encoding_inj
#print axioms EpsNets3D.Transversals.Parametric.encoding_deg
#print axioms EpsNets3D.Transversals.Parametric.read_num
#print axioms EpsNets3D.Transversals.Parametric.few_same

-- 模块 · Remaining/LatticeCap
#print axioms EpsNets3D.Transversals.Parametric.coreCap_nonneg
#print axioms EpsNets3D.Transversals.Parametric.Layout.cap_raw
#print axioms EpsNets3D.Transversals.Parametric.mark_mono
#print axioms EpsNets3D.Transversals.Parametric.Layout.cap_final
#print axioms EpsNets3D.Transversals.Parametric.Layout.coordinate_bound

-- 模块 · Remaining/LatticeVec
#print axioms EpsNets3D.Transversals.Parametric.sq_nonneg
#print axioms EpsNets3D.Transversals.Parametric.sq_positive
#print axioms EpsNets3D.Transversals.Parametric.inner_comm
#print axioms EpsNets3D.Transversals.Parametric.expand
#print axioms EpsNets3D.Transversals.Parametric.diff_symm
#print axioms EpsNets3D.Transversals.Parametric.diff_zero
#print axioms EpsNets3D.Transversals.Parametric.sq_nil
#print axioms EpsNets3D.Transversals.Parametric.inner_zero
#print axioms EpsNets3D.Transversals.Parametric.zero_inner
#print axioms EpsNets3D.Transversals.Parametric.inner_sq
#print axioms EpsNets3D.Transversals.Parametric.diff_pos
#print axioms EpsNets3D.Transversals.Parametric.twice_bound
#print axioms EpsNets3D.Transversals.Parametric.twice_min
#print axioms EpsNets3D.Transversals.Parametric.diff_upper
#print axioms EpsNets3D.Transversals.Parametric.join_sq
#print axioms EpsNets3D.Transversals.Parametric.join_inner
#print axioms EpsNets3D.Transversals.Parametric.join_diff
#print axioms EpsNets3D.Transversals.Parametric.times_sq
#print axioms EpsNets3D.Transversals.Parametric.scale_left
#print axioms EpsNets3D.Transversals.Parametric.scale_right
#print axioms EpsNets3D.Transversals.Parametric.times_inner
#print axioms EpsNets3D.Transversals.Parametric.times_diff
#print axioms EpsNets3D.Transversals.Parametric.one_sq
#print axioms EpsNets3D.Transversals.Parametric.one_inner
#print axioms EpsNets3D.Transversals.Parametric.one_dist

-- 模块 · Remaining/NeighborCount
#print axioms EpsNets3D.Transversals.Parametric.adj_iff
#print axioms EpsNets3D.Transversals.Parametric.different
#print axioms EpsNets3D.Transversals.Parametric.closer
#print axioms EpsNets3D.Transversals.Parametric.separate_sides
#print axioms EpsNets3D.Transversals.Parametric.within_two
#print axioms EpsNets3D.Transversals.Parametric.left_count
#print axioms EpsNets3D.Transversals.Parametric.adj_total

-- 模块 · Remaining/OrderChain
#print axioms EpsNets3D.Transversals.Parametric.link_order
#print axioms EpsNets3D.Transversals.Parametric.scale_order
#print axioms EpsNets3D.Transversals.Parametric.far_zero

-- 模块 · Remaining/Palette
#print axioms EpsNets3D.Transversals.Parametric.num_lt
#print axioms EpsNets3D.Transversals.Parametric.color_components

-- 模块 · Remaining/PolyForms
#print axioms EpsNets3D.Transversals.Parametric.rail_pos
#print axioms EpsNets3D.Transversals.Parametric.digit_box
#print axioms EpsNets3D.Transversals.Parametric.power_box
#print axioms EpsNets3D.Transversals.Parametric.point_box
#print axioms EpsNets3D.Transversals.Parametric.quartet_bound

-- 模块 · Remaining/PriceCap
#print axioms EpsNets3D.Transversals.Parametric.price_room
#print axioms EpsNets3D.Transversals.Parametric.scaled_price
#print axioms EpsNets3D.Transversals.Parametric.sub_price
#print axioms EpsNets3D.Transversals.Parametric.forbid_bound
#print axioms EpsNets3D.Transversals.Parametric.test_price

-- 模块 · Remaining/Quartic
#print axioms EpsNets3D.Transversals.Parametric.shade_eq
#print axioms EpsNets3D.Transversals.Parametric.forbid_eq
#print axioms EpsNets3D.Transversals.Parametric.num_ne
#print axioms EpsNets3D.Transversals.Parametric.Input.positive
#print axioms EpsNets3D.Transversals.Parametric.Input.cross_positive
#print axioms EpsNets3D.Transversals.Parametric.square_gap
#print axioms EpsNets3D.Transversals.Parametric.square_cap
#print axioms EpsNets3D.Transversals.Parametric.forbidden_sign

-- 模块 · Remaining/RoundWord
#print axioms EpsNets3D.Transversals.Parametric.vector_of_nat
#print axioms EpsNets3D.Transversals.Parametric.four_size
#print axioms EpsNets3D.Transversals.Parametric.block_norm
#print axioms EpsNets3D.Transversals.Parametric.block_ne

-- 模块 · Remaining/RowLists
#print axioms EpsNets3D.Transversals.Parametric.unused_copy
#print axioms EpsNets3D.Transversals.Parametric.roots_le
#print axioms EpsNets3D.Transversals.Parametric.vertices_le

-- 模块 · Remaining/RowLower
#print axioms EpsNets3D.Transversals.Parametric.Layout.root_lower
#print axioms EpsNets3D.Transversals.Parametric.Layout.all_upper

-- 模块 · Remaining/RowUpper
#print axioms EpsNets3D.Transversals.Parametric.less
#print axioms EpsNets3D.Transversals.Parametric.Layout.root_upper
#print axioms EpsNets3D.Transversals.Parametric.Layout.core_upper

-- 模块 · Remaining/SamplingTags
#print axioms EpsNets3D.Transversals.Parametric.Palette.few_survive
#print axioms EpsNets3D.Transversals.Parametric.spread

-- 模块 · Remaining/ScaleChoice
#print axioms EpsNets3D.Transversals.Parametric.below_power
#print axioms EpsNets3D.Transversals.Parametric.many_anchors
#print axioms EpsNets3D.Transversals.Parametric.root_poly

-- 模块 · Remaining/SideLists
#print axioms EpsNets3D.Transversals.Parametric.Layout.side
#print axioms EpsNets3D.Transversals.Parametric.Layout.sides

-- 模块 · Remaining/SingleBudget
#print axioms EpsNets3D.Transversals.Parametric.copies_exist
#print axioms EpsNets3D.Transversals.Parametric.single_budget

-- 模块 · Remaining/TagCount
#print axioms EpsNets3D.Transversals.Parametric.book_size
#print axioms EpsNets3D.Transversals.Parametric.core_cap
#print axioms EpsNets3D.Transversals.Parametric.scales_exist
#print axioms EpsNets3D.Transversals.Parametric.sites_cap

-- 模块 · Remaining/TaggedBlocks
#print axioms EpsNets3D.Transversals.Parametric.assembled_sq
#print axioms EpsNets3D.Transversals.Parametric.assembled_dist
#print axioms EpsNets3D.Transversals.Parametric.Palette.line_norm
#print axioms EpsNets3D.Transversals.Parametric.tag_le
#print axioms EpsNets3D.Transversals.Parametric.Palette.slot_eq
#print axioms EpsNets3D.Transversals.Parametric.Palette.distinguished

-- 模块 · Remaining/Untie
#print axioms EpsNets3D.Transversals.Parametric.serial_lt
#print axioms EpsNets3D.Transversals.Parametric.serial_inj
#print axioms EpsNets3D.Transversals.Parametric.untie_injective
#print axioms EpsNets3D.Transversals.Parametric.raw_expr
#print axioms EpsNets3D.Transversals.Parametric.ordered_expr
#print axioms EpsNets3D.Transversals.Parametric.barcode_small
#print axioms EpsNets3D.Transversals.Parametric.monotone_untie
#print axioms EpsNets3D.Transversals.Parametric.ordered_unique
#print axioms EpsNets3D.Transversals.Parametric.unique_pairs

-- 模块 · Remaining/VertexTests
#print axioms EpsNets3D.Transversals.Parametric.axis_count
#print axioms EpsNets3D.Transversals.Parametric.Input.big
#print axioms EpsNets3D.Transversals.Parametric.Input.mult_pos
#print axioms EpsNets3D.Transversals.Parametric.vertex_size
#print axioms EpsNets3D.Transversals.Parametric.vertex_gain
#print axioms EpsNets3D.Transversals.Parametric.pay_sign
#print axioms EpsNets3D.Transversals.Parametric.meets
#print axioms EpsNets3D.Transversals.Parametric.misses
#check EpsNets3D.Transversals.Parametric.one_bounded
#check EpsNets3D.Transversals.Parametric.full_bounded
#check EpsNets3D.Transversals.Parametric.Layout.equivalence

-- 模块 · Remaining/CellDegree
#print axioms EpsNets3D.Transversals.LongGap.split_mass
#print axioms EpsNets3D.Transversals.LongGap.hinge_mass
#print axioms EpsNets3D.Transversals.LongGap.cell_mass

-- 模块 · Remaining/CellPages
#print axioms EpsNets3D.Transversals.LongGap.page_hit
#print axioms EpsNets3D.Transversals.LongGap.printed_inj
#print axioms EpsNets3D.Transversals.LongGap.page_inj
#print axioms EpsNets3D.Transversals.LongGap.printed_ne
#print axioms EpsNets3D.Transversals.LongGap.page_only

-- 模块 · Remaining/CellScore
#print axioms EpsNets3D.Transversals.LongGap.reconstruct
#print axioms EpsNets3D.Transversals.LongGap.join_size
#print axioms EpsNets3D.Transversals.LongGap.join_error
#print axioms EpsNets3D.Transversals.LongGap.cell_bound
#print axioms EpsNets3D.Transversals.LongGap.port_real
#print axioms EpsNets3D.Transversals.LongGap.realize_size
#print axioms EpsNets3D.Transversals.LongGap.realize_cost

-- 模块 · Remaining/ChainGirth
#print axioms EpsNets3D.Transversals.LongGap.lane_use
#print axioms EpsNets3D.Transversals.LongGap.lane_shared
#print axioms EpsNets3D.Transversals.LongGap.connected
#print axioms EpsNets3D.Transversals.LongGap.too_long
#print axioms EpsNets3D.Transversals.LongGap.long_girth

-- 模块 · Remaining/CombineWords
#print axioms EpsNets3D.Transversals.LongGap.assign_all
#print axioms EpsNets3D.Transversals.LongGap.assign_size
#print axioms EpsNets3D.Transversals.LongGap.carried_size
#print axioms EpsNets3D.Transversals.LongGap.line_actual
#print axioms EpsNets3D.Transversals.LongGap.assign_cost

-- 模块 · Remaining/CubicBase
#print axioms EpsNets3D.Transversals.LongGap.cubic_size
#print axioms EpsNets3D.Transversals.LongGap.omit_comp
#print axioms EpsNets3D.Transversals.LongGap.crossing_id
#print axioms EpsNets3D.Transversals.LongGap.safe_credit
#print axioms EpsNets3D.Transversals.LongGap.cubic_half

-- 模块 · Remaining/CubicCut
#print axioms EpsNets3D.Transversals.LongGap.prune_score
#print axioms EpsNets3D.Transversals.LongGap.cut_bound

-- 模块 · Remaining/CubicGreedy
#print axioms EpsNets3D.Transversals.LongGap.ends_count
#print axioms EpsNets3D.Transversals.LongGap.uncovered_count
#print axioms EpsNets3D.Transversals.LongGap.enough
#print axioms EpsNets3D.Transversals.LongGap.greedy

-- 模块 · Remaining/CubicUnion
#print axioms EpsNets3D.Transversals.LongGap.union_witness
#print axioms EpsNets3D.Transversals.LongGap.union_yes
#print axioms EpsNets3D.Transversals.LongGap.union_bound
#print axioms EpsNets3D.Transversals.LongGap.copies_yes
#print axioms EpsNets3D.Transversals.LongGap.copies_bound

-- 模块 · Remaining/FixedGirth
#print axioms EpsNets3D.Transversals.LongGap.fixed_girth

-- 模块 · Remaining/FlippedWire
#print axioms EpsNets3D.Transversals.LongGap.unchanged
#print axioms EpsNets3D.Transversals.LongGap.turned
#print axioms EpsNets3D.Transversals.LongGap.undivided
#print axioms EpsNets3D.Transversals.LongGap.miss
#print axioms EpsNets3D.Transversals.LongGap.altered
#print axioms EpsNets3D.Transversals.LongGap.arm_le

-- 模块 · Remaining/GapConstants
#print axioms EpsNets3D.Transversals.LongGap.total_pos
#print axioms EpsNets3D.Transversals.LongGap.target_bounds
#print axioms EpsNets3D.Transversals.LongGap.ratio_bounds
#print axioms EpsNets3D.Transversals.LongGap.threshold_int

-- 模块 · Remaining/GapLengths
#print axioms EpsNets3D.Transversals.LongGap.bundle_exists
#print axioms EpsNets3D.Transversals.LongGap.number_sites
#print axioms EpsNets3D.Transversals.LongGap.number_rows
#print axioms EpsNets3D.Transversals.LongGap.amount_at
#print axioms EpsNets3D.Transversals.LongGap.b_floor

-- 模块 · Remaining/GlobalCell
#print axioms EpsNets3D.Transversals.LongGap.stripe_inside
#print axioms EpsNets3D.Transversals.LongGap.from_global
#print axioms EpsNets3D.Transversals.LongGap.global_empty

-- 模块 · Remaining/LiftBoard
#print axioms EpsNets3D.Transversals.LongGap.leading
#print axioms EpsNets3D.Transversals.LongGap.returns
#print axioms EpsNets3D.Transversals.LongGap.stroke_twice
#print axioms EpsNets3D.Transversals.LongGap.push

-- 模块 · Remaining/LinearGap
#print axioms EpsNets3D.Transversals.LongGap.adjust
#print axioms EpsNets3D.Transversals.LongGap.linear_gap

-- 模块 · Remaining/LinkDegree
#print axioms EpsNets3D.Transversals.LongGap.link_mass
#print axioms EpsNets3D.Transversals.LongGap.count_ports
#print axioms EpsNets3D.Transversals.LongGap.bound_mass
#print axioms EpsNets3D.Transversals.LongGap.complete_mass

-- 模块 · Remaining/LinkFill
#print axioms EpsNets3D.Transversals.LongGap.signal_clean
#print axioms EpsNets3D.Transversals.LongGap.paid

-- 模块 · Remaining/LinkScore
#print axioms EpsNets3D.Transversals.LongGap.front_alt
#print axioms EpsNets3D.Transversals.LongGap.alt_one
#print axioms EpsNets3D.Transversals.LongGap.odd_exact
#print axioms EpsNets3D.Transversals.LongGap.socket_count
#print axioms EpsNets3D.Transversals.LongGap.panel_count
#print axioms EpsNets3D.Transversals.LongGap.charge

-- 模块 · Remaining/LinkSystem
#print axioms EpsNets3D.Transversals.LongGap.plug_eq
#print axioms EpsNets3D.Transversals.LongGap.put_inj
#print axioms EpsNets3D.Transversals.LongGap.link_separated

-- 模块 · Remaining/OddChain
#print axioms EpsNets3D.Transversals.LongGap.front_start
#print axioms EpsNets3D.Transversals.LongGap.back_end
#print axioms EpsNets3D.Transversals.LongGap.front_succ
#print axioms EpsNets3D.Transversals.LongGap.back_cast
#print axioms EpsNets3D.Transversals.LongGap.front_map
#print axioms EpsNets3D.Transversals.LongGap.back_map
#print axioms EpsNets3D.Transversals.LongGap.front_sum
#print axioms EpsNets3D.Transversals.LongGap.back_sum
#print axioms EpsNets3D.Transversals.LongGap.odd_bound

-- 模块 · Remaining/PaddedGraph
#print axioms EpsNets3D.Transversals.LongGap.increase_size
#print axioms EpsNets3D.Transversals.LongGap.increase_edges
#print axioms EpsNets3D.Transversals.LongGap.increase_yes
#print axioms EpsNets3D.Transversals.LongGap.increase_no

-- 模块 · Remaining/PaddingPieces
#print axioms EpsNets3D.Transversals.LongGap.tetra_yes
#print axioms EpsNets3D.Transversals.LongGap.pairs_yes
#print axioms EpsNets3D.Transversals.LongGap.tetra_bound
#print axioms EpsNets3D.Transversals.LongGap.pairs_bound

-- 模块 · Remaining/PortCell
#print axioms EpsNets3D.Transversals.LongGap.cell_card
#print axioms EpsNets3D.Transversals.LongGap.split_inj
#print axioms EpsNets3D.Transversals.LongGap.port_inj
#print axioms EpsNets3D.Transversals.LongGap.cell_inj

-- 模块 · Remaining/PrivatePins
#print axioms EpsNets3D.Transversals.LongGap.socket_owner
#print axioms EpsNets3D.Transversals.LongGap.private_slot
#print axioms EpsNets3D.Transversals.LongGap.no_load
#print axioms EpsNets3D.Transversals.LongGap.require_link

-- 模块 · Remaining/Puncture
#print axioms EpsNets3D.Transversals.LongGap.puncture
#print axioms EpsNets3D.Transversals.LongGap.hole_card
#print axioms EpsNets3D.Transversals.LongGap.center_bound

-- 模块 · Remaining/ResidualCost
#print axioms EpsNets3D.Transversals.LongGap.lower_min
#print axioms EpsNets3D.Transversals.LongGap.upper_min
#print axioms EpsNets3D.Transversals.LongGap.normalize_bounds

-- 模块 · Remaining/RowDistinct
#print axioms EpsNets3D.Transversals.LongGap.front_plug
#print axioms EpsNets3D.Transversals.LongGap.back_plug
#print axioms EpsNets3D.Transversals.LongGap.triple_inj
#print axioms EpsNets3D.Transversals.LongGap.matrix_inj

-- 模块 · Remaining/Saturated
#print axioms EpsNets3D.Transversals.LongGap.delivery
#print axioms EpsNets3D.Transversals.LongGap.no_excess
#print axioms EpsNets3D.Transversals.LongGap.ports_sum
#print axioms EpsNets3D.Transversals.LongGap.saturated

-- 模块 · Remaining/SparseCell
#print axioms EpsNets3D.Transversals.LongGap.remains
#print axioms EpsNets3D.Transversals.LongGap.base_open
#print axioms EpsNets3D.Transversals.LongGap.hinge_only
#print axioms EpsNets3D.Transversals.LongGap.hinge_open
#print axioms EpsNets3D.Transversals.LongGap.cell_empty

-- 模块 · Remaining/SparsePages
#print axioms EpsNets3D.Transversals.LongGap.printed_card
#print axioms EpsNets3D.Transversals.LongGap.printed_shared
#print axioms EpsNets3D.Transversals.LongGap.page_empty

-- 模块 · Remaining/SparseSystem
#print axioms EpsNets3D.Transversals.LongGap.active_away
#print axioms EpsNets3D.Transversals.LongGap.two_rows
#print axioms EpsNets3D.Transversals.LongGap.Rigid.simple

-- 模块 · Remaining/ThresholdGap
#print axioms EpsNets3D.Transversals.LongGap.good_case
#print axioms EpsNets3D.Transversals.LongGap.all_cases
#print axioms EpsNets3D.Transversals.LongGap.every_word
#print axioms EpsNets3D.Transversals.LongGap.bad_case

-- 模块 · Remaining/TotalScore
#print axioms EpsNets3D.Transversals.LongGap.line_total
#print axioms EpsNets3D.Transversals.LongGap.cell_total
#print axioms EpsNets3D.Transversals.LongGap.total_score

-- 模块 · Remaining/TripleSystem
#print axioms EpsNets3D.Transversals.LongGap.mem_site
#print axioms EpsNets3D.Transversals.LongGap.Rigid.berge
#print axioms EpsNets3D.Transversals.LongGap.prove_uniform

-- 模块 · Remaining/WireDepth
#print axioms EpsNets3D.Transversals.LongGap.sheets_pos
#print axioms EpsNets3D.Transversals.LongGap.side_card
#print axioms EpsNets3D.Transversals.LongGap.wire_inj
#print axioms EpsNets3D.Transversals.LongGap.wire_different
#print axioms EpsNets3D.Transversals.LongGap.down_two
#print axioms EpsNets3D.Transversals.LongGap.next_row

-- 模块 · Remaining/WireGirth
#print axioms EpsNets3D.Transversals.LongGap.start_zero
#print axioms EpsNets3D.Transversals.LongGap.long_route
#print axioms EpsNets3D.Transversals.LongGap.wire_rigid
#print axioms EpsNets3D.Transversals.LongGap.wire_boundary

-- 模块 · Remaining/WireMass
#print axioms EpsNets3D.Transversals.LongGap.slots
#print axioms EpsNets3D.Transversals.LongGap.bit_sum
#print axioms EpsNets3D.Transversals.LongGap.row_le
#print axioms EpsNets3D.Transversals.LongGap.row_mod
#print axioms EpsNets3D.Transversals.LongGap.part
#print axioms EpsNets3D.Transversals.LongGap.regular_wire
#print axioms EpsNets3D.Transversals.LongGap.part_bound

-- 模块 · Remaining/WireWord
#print axioms EpsNets3D.Transversals.LongGap.fill_mark
#print axioms EpsNets3D.Transversals.LongGap.fill_clean
#print axioms EpsNets3D.Transversals.LongGap.fill_two
#print axioms EpsNets3D.Transversals.LongGap.fill_size
#print axioms EpsNets3D.Transversals.LongGap.fill_arm
#print axioms EpsNets3D.Transversals.LongGap.split_pay
#check EpsNets3D.Transversals.LongGap.linear_gap
#check EpsNets3D.Transversals.LongGap.fixed_girth
#check EpsNets3D.Transversals.LongGap.ratio_bounds
#check EpsNets3D.Transversals.LongGap.long_girth
#check EpsNets3D.Transversals.LongGap.cell_bound

-- 模块 · Remaining/BandBoard
#print axioms EpsNets3D.Transversals.Bands.ct
#print axioms EpsNets3D.Transversals.Bands.clt
#print axioms EpsNets3D.Transversals.Bands.coefficient
#print axioms EpsNets3D.Transversals.Bands.isolate_test

-- 模块 · Remaining/BandCut
#print axioms EpsNets3D.Transversals.Bands.cut_val
#print axioms EpsNets3D.Transversals.Bands.cut_first
#print axioms EpsNets3D.Transversals.Bands.cut_miss

-- 模块 · Remaining/BandDensity
#print axioms EpsNets3D.Transversals.Bands.marks_total
#print axioms EpsNets3D.Transversals.Bands.omit_one
#print axioms EpsNets3D.Transversals.Bands.Board.sparse
#print axioms EpsNets3D.Transversals.Bands.Board.some_mark

-- 模块 · Remaining/BandDiag
#print axioms EpsNets3D.Transversals.Bands.beta_diag
#print axioms EpsNets3D.Transversals.Bands.alpha_diag
#print axioms EpsNets3D.Transversals.Bands.gamma_diag
#print axioms EpsNets3D.Transversals.Bands.lambdaU_diag
#print axioms EpsNets3D.Transversals.Bands.lambdaO_diag
#print axioms EpsNets3D.Transversals.Bands.good_on

-- 模块 · Remaining/BandFamily
#print axioms EpsNets3D.Transversals.Bands.integral_sites
#print axioms EpsNets3D.Transversals.Bands.distinct_sites
#print axioms EpsNets3D.Transversals.Bands.exists_board

-- 模块 · Remaining/BandGap
#print axioms EpsNets3D.Transversals.Bands.sqY_exp
#print axioms EpsNets3D.Transversals.Bands.sqY_single
#print axioms EpsNets3D.Transversals.Bands.compare_sqY
#print axioms EpsNets3D.Transversals.Bands.compare_zero
#print axioms EpsNets3D.Transversals.Bands.defect_base
#print axioms EpsNets3D.Transversals.Bands.defect_diag

-- 模块 · Remaining/BandHermite
#print axioms EpsNets3D.Transversals.Bands.cut_swap
#print axioms EpsNets3D.Transversals.Bands.val_curve
#print axioms EpsNets3D.Transversals.Bands.val_contact
#print axioms EpsNets3D.Transversals.Bands.deriv_self
#print axioms EpsNets3D.Transversals.Bands.deriv_other
#print axioms EpsNets3D.Transversals.Bands.knot_self
#print axioms EpsNets3D.Transversals.Bands.knot_other

-- 模块 · Remaining/BandIntegral
#print axioms EpsNets3D.Transversals.Bands.Board.lower
#print axioms EpsNets3D.Transversals.Bands.select_card
#print axioms EpsNets3D.Transversals.Bands.in_select
#print axioms EpsNets3D.Transversals.Bands.in_zero
#print axioms EpsNets3D.Transversals.Bands.Board.upper

-- 模块 · Remaining/BandJet
#print axioms EpsNets3D.Transversals.Bands.compare_add
#print axioms EpsNets3D.Transversals.Bands.jet_expansion
#print axioms EpsNets3D.Transversals.Bands.jet_self
#print axioms EpsNets3D.Transversals.Bands.compare_form
#print axioms EpsNets3D.Transversals.Bands.compare_value

-- 模块 · Remaining/BandObstacle
#print axioms EpsNets3D.Transversals.Bands.Good.block
#print axioms EpsNets3D.Transversals.Bands.Near.map
#print axioms EpsNets3D.Transversals.Bands.Near.and
#print axioms EpsNets3D.Transversals.Bands.near_all
#print axioms EpsNets3D.Transversals.Bands.near_imp
#print axioms EpsNets3D.Transversals.Bands.Near.pick

-- 模块 · Remaining/BandOptima
#print axioms EpsNets3D.Transversals.Bands.band
#print axioms EpsNets3D.Transversals.Bands.endpoint

-- 模块 · Remaining/BandPairs
#print axioms EpsNets3D.Transversals.Bands.pair_test
#print axioms EpsNets3D.Transversals.Bands.Test.vary
#print axioms EpsNets3D.Transversals.Bands.Test.play

-- 模块 · Remaining/BandRotate
#print axioms EpsNets3D.Transversals.Bands.split_window
#print axioms EpsNets3D.Transversals.Bands.leading
#print axioms EpsNets3D.Transversals.Bands.window_average

-- 模块 · Remaining/BandShield
#print axioms EpsNets3D.Transversals.Bands.to_last
#print axioms EpsNets3D.Transversals.Bands.large_coef
#print axioms EpsNets3D.Transversals.Bands.stops_generic

-- 模块 · Remaining/BandSigns
#print axioms EpsNets3D.Transversals.Bands.Strict.iff
#print axioms EpsNets3D.Transversals.Bands.Strict.mul
#print axioms EpsNets3D.Transversals.Bands.stays_pos
#print axioms EpsNets3D.Transversals.Bands.Strict.later
#print axioms EpsNets3D.Transversals.Bands.small_inv
#print axioms EpsNets3D.Transversals.Bands.peak_strict

-- 模块 · Remaining/BandSites
#print axioms EpsNets3D.Transversals.Bands.plus_apply
#print axioms EpsNets3D.Transversals.Bands.sm_apply
#print axioms EpsNets3D.Transversals.Bands.complete
#print axioms EpsNets3D.Transversals.Bands.from_ball
#print axioms EpsNets3D.Transversals.Bands.to_ball

-- 模块 · Remaining/BandSlices
#print axioms EpsNets3D.Transversals.Bands.in_hits
#print axioms EpsNets3D.Transversals.Bands.in_strip
#print axioms EpsNets3D.Transversals.Bands.strip_inj
#print axioms EpsNets3D.Transversals.Bands.strip_card
#print axioms EpsNets3D.Transversals.Bands.strip_sum
#print axioms EpsNets3D.Transversals.Bands.strip_disjoint
#print axioms EpsNets3D.Transversals.Bands.joint_size
#print axioms EpsNets3D.Transversals.Bands.Board.cluster
#print axioms EpsNets3D.Transversals.Bands.Board.joint

-- 模块 · Remaining/BandSum
#print axioms EpsNets3D.Transversals.Bands.beta_eq
#print axioms EpsNets3D.Transversals.Bands.alpha_eq
#print axioms EpsNets3D.Transversals.Bands.gamma_eq
#print axioms EpsNets3D.Transversals.Bands.sign_mix

-- 模块 · Remaining/BandTables
#print axioms EpsNets3D.Transversals.Bands.rows_near
#print axioms EpsNets3D.Transversals.Bands.pairs_near
#print axioms EpsNets3D.Transversals.Bands.shields_near
#print axioms EpsNets3D.Transversals.Bands.other
#print axioms EpsNets3D.Transversals.Bands.one_row

-- 模块 · Remaining/BandTransport
#print axioms EpsNets3D.Transversals.Bands.Board.size
#print axioms EpsNets3D.Transversals.Bands.Board.pull
#print axioms EpsNets3D.Transversals.Bands.Board.heavy
#print axioms EpsNets3D.Transversals.Bands.Board.take_select
#print axioms EpsNets3D.Transversals.Bands.Board.give_lower

-- 模块 · Remaining/BandWeights
#print axioms EpsNets3D.Transversals.Bands.good_off

-- 模块 · Remaining/BandWeightsAll
#print axioms EpsNets3D.Transversals.Bands.Board.weight_all
#print axioms EpsNets3D.Transversals.Bands.Board.uniform
#print axioms EpsNets3D.Transversals.Bands.Board.lower_weights

-- 模块 · Remaining/BandWindow
#print axioms EpsNets3D.Transversals.Bands.Board.complements
#print axioms EpsNets3D.Transversals.Bands.Board.weight_window
#print axioms EpsNets3D.Transversals.Bands.Board.weight_pair
#check EpsNets3D.Transversals.Bands.band
#check EpsNets3D.Transversals.Bands.endpoint

-- 模块 · Remaining/RecordAlign
#print axioms EpsNets3D.Transversals.Records.Signal.dpow
#print axioms EpsNets3D.Transversals.Records.Signal.dalign
#print axioms EpsNets3D.Transversals.Records.Signal.Good.pow
#print axioms EpsNets3D.Transversals.Records.Signal.Good.align
#print axioms EpsNets3D.Transversals.Records.Signal.Good.merge
#print axioms EpsNets3D.Transversals.Records.Signal.Good.plus

-- 模块 · Remaining/RecordAudit
#print axioms EpsNets3D.Transversals.Records.Plan.cell_val
#print axioms EpsNets3D.Transversals.Records.Plan.read

-- 模块 · Remaining/RecordCatalogue
#print axioms EpsNets3D.Transversals.Records.catalogue
#print axioms EpsNets3D.Transversals.Records.certified_grids
#print axioms EpsNets3D.Transversals.Records.all_coefficients

-- 模块 · Remaining/RecordCharge
#print axioms EpsNets3D.Transversals.Records.charge_val
#print axioms EpsNets3D.Transversals.Records.ramp_val

-- 模块 · Remaining/RecordDenom
#print axioms EpsNets3D.Transversals.Records.gateQ_val
#print axioms EpsNets3D.Transversals.Records.denominator_val

-- 模块 · Remaining/RecordDepth
#print axioms EpsNets3D.Transversals.Records.binom_eq
#print axioms EpsNets3D.Transversals.Records.facet_val
#print axioms EpsNets3D.Transversals.Records.deficit_val
#print axioms EpsNets3D.Transversals.Records.depth_val

-- 模块 · Remaining/RecordDigits
#print axioms EpsNets3D.Transversals.Records.first_digit
#print axioms EpsNets3D.Transversals.Records.digit_step
#print axioms EpsNets3D.Transversals.Records.digits_ok

-- 模块 · Remaining/RecordFirst
#print axioms EpsNets3D.Transversals.Records.first6_checked
#print axioms EpsNets3D.Transversals.Records.first7_checked
#print axioms EpsNets3D.Transversals.Records.first8_checked
#print axioms EpsNets3D.Transversals.Records.first9_checked
#print axioms EpsNets3D.Transversals.Records.first10_checked
#print axioms EpsNets3D.Transversals.Records.first11_checked
#print axioms EpsNets3D.Transversals.Records.first12_checked

-- 模块 · Remaining/RecordGate
#print axioms EpsNets3D.Transversals.Records.windowCode_val
#print axioms EpsNets3D.Transversals.Records.gateX_val
#print axioms EpsNets3D.Transversals.Records.gateY_val

-- 模块 · Remaining/RecordGrid
#print axioms EpsNets3D.Transversals.Records.certify_sound
#print axioms EpsNets3D.Transversals.Records.batch_sound
#print axioms EpsNets3D.Transversals.Records.val_direct
#print axioms EpsNets3D.Transversals.Records.val_reverse

-- 模块 · Remaining/RecordHom
#print axioms EpsNets3D.Transversals.Records.hom_edge
#print axioms EpsNets3D.Transversals.Records.hom_zero
#print axioms EpsNets3D.Transversals.Records.hom_c
#print axioms EpsNets3D.Transversals.Records.hom_add
#print axioms EpsNets3D.Transversals.Records.hom_scale
#print axioms EpsNets3D.Transversals.Records.hom_mul
#print axioms EpsNets3D.Transversals.Records.mag_hom

-- 模块 · Remaining/RecordInv
#print axioms EpsNets3D.Transversals.Records.hom_cast
#print axioms EpsNets3D.Transversals.Records.lead_eq
#print axioms EpsNets3D.Transversals.Records.lead_pos
#print axioms EpsNets3D.Transversals.Records.isPos_iff
#print axioms EpsNets3D.Transversals.Records.inv_val

-- 模块 · Remaining/RecordLarge
#print axioms EpsNets3D.Transversals.Records.second12_checked

-- 模块 · Remaining/RecordMoment
#print axioms EpsNets3D.Transversals.Records.height_val
#print axioms EpsNets3D.Transversals.Records.area_val
#print axioms EpsNets3D.Transversals.Records.moment_val
#print axioms EpsNets3D.Transversals.Records.atom_val

-- 模块 · Remaining/RecordPiece
#print axioms EpsNets3D.Transversals.Records.val_const
#print axioms EpsNets3D.Transversals.Records.val_frac
#print axioms EpsNets3D.Transversals.Records.val_seg
#print axioms EpsNets3D.Transversals.Records.val_add
#print axioms EpsNets3D.Transversals.Records.val_sub
#print axioms EpsNets3D.Transversals.Records.val_neg
#print axioms EpsNets3D.Transversals.Records.val_mul
#print axioms EpsNets3D.Transversals.Records.val_pow
#print axioms EpsNets3D.Transversals.Records.val_sum

-- 模块 · Remaining/RecordPlan
#print axioms EpsNets3D.Transversals.Records.Plan.cost_val
#print axioms EpsNets3D.Transversals.Records.Plan.base_val

-- 模块 · Remaining/RecordRatio
#print axioms EpsNets3D.Transversals.Records.factor_val
#print axioms EpsNets3D.Transversals.Records.weighted_val

-- 模块 · Remaining/RecordRead
#print axioms EpsNets3D.Transversals.Records.raw_values
#print axioms EpsNets3D.Transversals.Records.Signal.Good.read

-- 模块 · Remaining/RecordSecond
#print axioms EpsNets3D.Transversals.Records.second6_checked
#print axioms EpsNets3D.Transversals.Records.second7_checked
#print axioms EpsNets3D.Transversals.Records.second8_checked
#print axioms EpsNets3D.Transversals.Records.second9_checked
#print axioms EpsNets3D.Transversals.Records.second10_checked
#print axioms EpsNets3D.Transversals.Records.second11_checked

-- 模块 · Remaining/RecordSignal
#print axioms EpsNets3D.Transversals.Records.Signal.num_ok
#print axioms EpsNets3D.Transversals.Records.Signal.seg_ok
#print axioms EpsNets3D.Transversals.Records.Signal.Good.minus
#print axioms EpsNets3D.Transversals.Records.Signal.Good.times

-- 模块 · Remaining/RecordSpeed
#print axioms EpsNets3D.Transversals.Records.Signal.fast_eq
#print axioms EpsNets3D.Transversals.Records.Signal.fill_eq
#print axioms EpsNets3D.Transversals.Records.Signal.Good.add

-- 模块 · Remaining/RecordTent
#print axioms EpsNets3D.Transversals.Records.terminal_val
#print axioms EpsNets3D.Transversals.Records.numerator_val
#check EpsNets3D.Transversals.Records.certified_grids
#check EpsNets3D.Transversals.Records.all_coefficients

-- 模块 · Remaining/RecordApply
#print axioms EpsNets3D.Transversals.Records.charge_avg
#print axioms EpsNets3D.Transversals.Records.Plan.excluded
#print axioms EpsNets3D.Transversals.Records.Plan.q_eq
#print axioms EpsNets3D.Transversals.Records.no_law

-- 模块 · Remaining/RecordConclusion
#print axioms EpsNets3D.Transversals.Records.Spatial.small
#print axioms EpsNets3D.Transversals.Records.Spatial.first
#print axioms EpsNets3D.Transversals.Records.Spatial.refined
#print axioms EpsNets3D.Transversals.Records.Spatial.upper

-- 模块 · Remaining/RecordEstimate
#print axioms EpsNets3D.Transversals.Records.Plan.parts
#print axioms EpsNets3D.Transversals.Records.Plan.q_pos
#print axioms EpsNets3D.Transversals.Records.Plan.cost_nn
#print axioms EpsNets3D.Transversals.Records.Envelope.factor_le
#print axioms EpsNets3D.Transversals.Records.Envelope.weighted_le

-- 模块 · Remaining/RecordHits
#print axioms EpsNets3D.Transversals.Records.not_met
#print axioms EpsNets3D.Transversals.Records.hits_targets
#print axioms EpsNets3D.Transversals.Records.attained
#print axioms EpsNets3D.Transversals.Records.visit_step
#print axioms EpsNets3D.Transversals.Records.fresh_avg

-- 模块 · Remaining/RecordLaw
#print axioms EpsNets3D.Transversals.Records.total_le
#print axioms EpsNets3D.Transversals.Records.total_nn
#print axioms EpsNets3D.Transversals.Records.total_scaled
#print axioms EpsNets3D.Transversals.Records.ct_deficit
#print axioms EpsNets3D.Transversals.Records.ct_depth
#print axioms EpsNets3D.Transversals.Records.ct_weighted

-- 模块 · Remaining/RecordMany
#print axioms EpsNets3D.Transversals.Records.Rich.solvable
#print axioms EpsNets3D.Transversals.Records.Rich.mono
#print axioms EpsNets3D.Transversals.Records.Rich.one
#print axioms EpsNets3D.Transversals.Records.Rich.four

-- 模块 · Remaining/RecordMean
#print axioms EpsNets3D.Transversals.Records.Supported.finite
#print axioms EpsNets3D.Transversals.Records.avg_const
#print axioms EpsNets3D.Transversals.Records.avg_scale
#print axioms EpsNets3D.Transversals.Records.avg_div
#print axioms EpsNets3D.Transversals.Records.Supported.add
#print axioms EpsNets3D.Transversals.Records.Supported.sub
#print axioms EpsNets3D.Transversals.Records.Supported.upper
#print axioms EpsNets3D.Transversals.Records.total_cts
#print axioms EpsNets3D.Transversals.Records.Supported.total

-- 模块 · Remaining/RecordPositive
#print axioms EpsNets3D.Transversals.Records.ct_adjust
#print axioms EpsNets3D.Transversals.Records.Supported.summed
#print axioms EpsNets3D.Transversals.Records.Envelope.adjust_nn
#print axioms EpsNets3D.Transversals.Records.ct_bills
#print axioms EpsNets3D.Transversals.Records.ct_base
#print axioms EpsNets3D.Transversals.Records.Envelope.base_nn

-- 模块 · Remaining/RecordRecovery
#print axioms EpsNets3D.Transversals.Records.preliminary
#print axioms EpsNets3D.Transversals.Records.completion
#print axioms EpsNets3D.Transversals.Records.Complete.recover

-- 模块 · Remaining/RecordReduce
#print axioms EpsNets3D.Transversals.Records.threshold_pos
#print axioms EpsNets3D.Transversals.Records.sample_excluded

-- 模块 · Remaining/RecordSample
#print axioms EpsNets3D.Transversals.Records.sample_const
#print axioms EpsNets3D.Transversals.Records.sample_le
#print axioms EpsNets3D.Transversals.Records.sample_add
#print axioms EpsNets3D.Transversals.Records.sample_scale
#print axioms EpsNets3D.Transversals.Records.paid_step
#print axioms EpsNets3D.Transversals.Records.paid_tail

-- 模块 · Remaining/RecordSequence
#print axioms EpsNets3D.Transversals.Records.total_append
#print axioms EpsNets3D.Transversals.Records.total_congr
#print axioms EpsNets3D.Transversals.Records.Plan.seq
#print axioms EpsNets3D.Transversals.Records.Plan.sum_cost

-- 模块 · Remaining/RecordSmooth
#print axioms EpsNets3D.Transversals.Records.ct_facet
#print axioms EpsNets3D.Transversals.Records.ct_hull
#print axioms EpsNets3D.Transversals.Records.ct_charge
#print axioms EpsNets3D.Transversals.Records.ct_ramp
#print axioms EpsNets3D.Transversals.Records.ct_tent
#print axioms EpsNets3D.Transversals.Records.ct_numerator
#print axioms EpsNets3D.Transversals.Records.ct_factor

-- 模块 · Remaining/RecordSpatial
#print axioms EpsNets3D.Transversals.Records.Spatial.residual
#print axioms EpsNets3D.Transversals.Records.spatial_eucl
#print axioms EpsNets3D.Transversals.Records.Spatial.four
#check EpsNets3D.Transversals.Records.no_law
#check EpsNets3D.Transversals.Records.sample_excluded
#check EpsNets3D.Transversals.Records.Spatial.four
#check EpsNets3D.Transversals.Records.Spatial.first
#check EpsNets3D.Transversals.Records.Spatial.refined
#check EpsNets3D.Transversals.Records.Spatial.upper

-- 模块 · Remaining/KissAggregate
#print axioms EpsNets3D.Transversals.Kissing.Code.second
#print axioms EpsNets3D.Transversals.Kissing.aggregate
#print axioms EpsNets3D.Transversals.Kissing.sum_squares_le

-- 模块 · Remaining/KissBound
#print axioms EpsNets3D.Transversals.Kissing.expansion
#print axioms EpsNets3D.Transversals.Kissing.kernel
#print axioms EpsNets3D.Transversals.Kissing.Code.lower
#print axioms EpsNets3D.Transversals.Kissing.Code.twelve
#print axioms EpsNets3D.Transversals.Kissing.spheres
#print axioms EpsNets3D.Transversals.Kissing.from_run
#print axioms EpsNets3D.Transversals.Kissing.small_budget

-- 模块 · Remaining/KissCircle
#print axioms EpsNets3D.Transversals.Kissing.wave_eq
#print axioms EpsNets3D.Transversals.Kissing.unit.xy
#print axioms EpsNets3D.Transversals.Kissing.feature

-- 模块 · Remaining/KissLegendre
#print axioms EpsNets3D.Transversals.Kissing.pos1
#print axioms EpsNets3D.Transversals.Kissing.pos2
#print axioms EpsNets3D.Transversals.Kissing.pos3
#print axioms EpsNets3D.Transversals.Kissing.pos4
#print axioms EpsNets3D.Transversals.Kissing.pos5
#print axioms EpsNets3D.Transversals.Kissing.pos9

-- 模块 · Remaining/KissMoments
#print axioms EpsNets3D.Transversals.Kissing.Code.total
#print axioms EpsNets3D.Transversals.Kissing.Code.moment

-- 模块 · Remaining/KissPolynomial
#print axioms EpsNets3D.Transversals.Kissing.f_one
#print axioms EpsNets3D.Transversals.Kissing.piece01
#print axioms EpsNets3D.Transversals.Kissing.piece02
#print axioms EpsNets3D.Transversals.Kissing.piece03
#print axioms EpsNets3D.Transversals.Kissing.piece11
#print axioms EpsNets3D.Transversals.Kissing.piece12
#print axioms EpsNets3D.Transversals.Kissing.piece21
#print axioms EpsNets3D.Transversals.Kissing.piece22
#print axioms EpsNets3D.Transversals.Kissing.nonpos
#print axioms EpsNets3D.Transversals.Kissing.one
#print axioms EpsNets3D.Transversals.Kissing.many

-- 模块 · Remaining/KissPositive
#print axioms EpsNets3D.Transversals.Kissing.Positive.add
#print axioms EpsNets3D.Transversals.Kissing.Positive.mul
#print axioms EpsNets3D.Transversals.Kissing.energy
#print axioms EpsNets3D.Transversals.Kissing.positive

-- 模块 · Remaining/KissRow
#print axioms EpsNets3D.Transversals.Kissing.unit_upper
#print axioms EpsNets3D.Transversals.Kissing.Code.cap
#print axioms EpsNets3D.Transversals.Kissing.Code.row
#print axioms EpsNets3D.Transversals.Kissing.Code.bill

-- 模块 · Remaining/KissTwelve
#print axioms EpsNets3D.Transversals.Kissing.table
#print axioms EpsNets3D.Transversals.Kissing.point_prod
#print axioms EpsNets3D.Transversals.Kissing.point_unit
#print axioms EpsNets3D.Transversals.Kissing.point_apart
#print axioms EpsNets3D.Transversals.Kissing.exact_number

-- 模块 · Remaining/KissWeights
#print axioms EpsNets3D.Transversals.Kissing.Code.mono
#print axioms EpsNets3D.Transversals.Kissing.Code.quad
#print axioms EpsNets3D.Transversals.Kissing.Code.test

-- 模块 · Remaining/RecordNavigation
#print axioms EpsNets3D.Transversals.Records.navigation
#print axioms EpsNets3D.Transversals.Records.navigation_all
#check EpsNets3D.Transversals.Kissing.spheres
#check EpsNets3D.Transversals.Kissing.exact_number
#check EpsNets3D.Transversals.Kissing.small_budget
#check EpsNets3D.Transversals.Records.navigation
#check EpsNets3D.Transversals.Records.navigation_all

-- 模块 · Remaining/HullAverage
#print axioms EpsNets3D.Transversals.Records.sample_product
#print axioms EpsNets3D.Transversals.Records.sample_omitted
#print axioms EpsNets3D.Transversals.Records.sample_useful

-- 模块 · Remaining/HullColors
#print axioms EpsNets3D.Transversals.Records.large_color
#print axioms EpsNets3D.Transversals.Records.Mixed.prune

-- 模块 · Remaining/HullCopy
#print axioms EpsNets3D.Transversals.Records.divided_splits
#print axioms EpsNets3D.Transversals.Records.split_mass
#print axioms EpsNets3D.Transversals.Records.copy_price

-- 模块 · Remaining/HullCost
#print axioms EpsNets3D.Transversals.Records.Shell.step
#print axioms EpsNets3D.Transversals.Records.Shell.save

-- 模块 · Remaining/HullExtreme
#print axioms EpsNets3D.Transversals.Records.points_sub
#print axioms EpsNets3D.Transversals.Records.points_mono
#print axioms EpsNets3D.Transversals.Records.SeenBy.ranked
#print axioms EpsNets3D.Transversals.Records.SeenBy.meets

-- 模块 · Remaining/HullKeep
#print axioms EpsNets3D.Transversals.Records.Shell.retain
#print axioms EpsNets3D.Transversals.Records.Shell.loss
#print axioms EpsNets3D.Transversals.Records.Shell.soft_loss
#print axioms EpsNets3D.Transversals.Records.Shell.loss_inj

-- 模块 · Remaining/HullLaw
#print axioms EpsNets3D.Transversals.Records.rising_le
#print axioms EpsNets3D.Transversals.Records.empirical_avg
#print axioms EpsNets3D.Transversals.Records.common_law

-- 模块 · Remaining/HullLimit
#print axioms EpsNets3D.Transversals.Records.from_heights
#print axioms EpsNets3D.Transversals.Records.lift_law

-- 模块 · Remaining/HullOrder
#print axioms EpsNets3D.Transversals.Records.Refines.trans
#print axioms EpsNets3D.Transversals.Records.Refines.tie
#print axioms EpsNets3D.Transversals.Records.refine_score
#print axioms EpsNets3D.Transversals.Records.order_score

-- 模块 · Remaining/HullPaint
#print axioms EpsNets3D.Transversals.Records.exposed
#print axioms EpsNets3D.Transversals.Records.Paint.mixed
#print axioms EpsNets3D.Transversals.Records.ShortColors.initial

-- 模块 · Remaining/HullPrice
#print axioms EpsNets3D.Transversals.Records.Shell.contribution
#print axioms EpsNets3D.Transversals.Records.Shell.average
#print axioms EpsNets3D.Transversals.Records.Shell.initial

-- 模块 · Remaining/HullPush
#print axioms EpsNets3D.Transversals.Records.Splits.samples
#print axioms EpsNets3D.Transversals.Records.projected
#print axioms EpsNets3D.Transversals.Records.projection_cost
#print axioms EpsNets3D.Transversals.Records.projected_fresh
#print axioms EpsNets3D.Transversals.Records.Splits.paid_le
#print axioms EpsNets3D.Transversals.Records.Splits.useful

-- 模块 · Remaining/HullTuple
#print axioms EpsNets3D.Transversals.Records.seen
#print axioms EpsNets3D.Transversals.Records.survives
#print axioms EpsNets3D.Transversals.Records.reinsert
#print axioms EpsNets3D.Transversals.Records.drop_le
#print axioms EpsNets3D.Transversals.Records.marginal
#check EpsNets3D.Transversals.Records.Shell.average
#check EpsNets3D.Transversals.Records.ShortColors.initial
#check EpsNets3D.Transversals.Records.common_law
#check EpsNets3D.Transversals.Records.from_heights
#check EpsNets3D.Transversals.Records.lift_law

-- 模块 · Remaining/AnchorBind
#print axioms EpsNets3D.Transversals.Records.Trial.partition

-- 模块 · Remaining/AnchorBonus
#print axioms EpsNets3D.Transversals.Records.bonus_scale
#print axioms EpsNets3D.Transversals.Records.bonus_add
#print axioms EpsNets3D.Transversals.Records.bonus_nn
#print axioms EpsNets3D.Transversals.Records.bonus_high
#print axioms EpsNets3D.Transversals.Records.bonus_expansion

-- 模块 · Remaining/AnchorChoice
#print axioms EpsNets3D.Transversals.Records.load_eq
#print axioms EpsNets3D.Transversals.Records.ref_good

-- 模块 · Remaining/AnchorCoin
#print axioms EpsNets3D.Transversals.Records.support_perm
#print axioms EpsNets3D.Transversals.Records.Trial.component
#print axioms EpsNets3D.Transversals.Records.Trial.block_mean

-- 模块 · Remaining/AnchorGrow
#print axioms EpsNets3D.Transversals.Records.Trial.runs.enlarge
#print axioms EpsNets3D.Transversals.Records.Trial.runs.shrink

-- 模块 · Remaining/AnchorLimit
#print axioms EpsNets3D.Transversals.Records.trials_le
#print axioms EpsNets3D.Transversals.Records.trials_add
#print axioms EpsNets3D.Transversals.Records.trials_scale
#print axioms EpsNets3D.Transversals.Records.trials_const
#print axioms EpsNets3D.Transversals.Records.Samples.race

-- 模块 · Remaining/AnchorNormal
#print axioms EpsNets3D.Transversals.Records.Trial.normed
#print axioms EpsNets3D.Transversals.Records.Trial.by_score
#print axioms EpsNets3D.Transversals.Records.Trial.reference

-- 模块 · Remaining/AnchorProject
#print axioms EpsNets3D.Transversals.Records.project_exists
#print axioms EpsNets3D.Transversals.Records.Projects.unique
#print axioms EpsNets3D.Transversals.Records.Projects.restrict
#print axioms EpsNets3D.Transversals.Records.Projects.localize

-- 模块 · Remaining/AnchorRace
#print axioms EpsNets3D.Transversals.Records.Trial.race_le
#print axioms EpsNets3D.Transversals.Records.race_close
#print axioms EpsNets3D.Transversals.Records.Trial.three_means

-- 模块 · Remaining/AnchorRoom
#print axioms EpsNets3D.Transversals.Records.Trial.closed
#print axioms EpsNets3D.Transversals.Records.Trial.convex
#print axioms EpsNets3D.Transversals.Records.Trial.runs.fits
#print axioms EpsNets3D.Transversals.Records.Trial.runs.opt
#print axioms EpsNets3D.Transversals.Records.Trial.runs.sub
#print axioms EpsNets3D.Transversals.Records.Trial.above.near

-- 模块 · Remaining/AnchorSize
#print axioms EpsNets3D.Transversals.Records.Trial.runs.few

-- 模块 · Remaining/AnchorSplit
#print axioms EpsNets3D.Transversals.Records.sep_trial
#print axioms EpsNets3D.Transversals.Records.separation_mean

-- 模块 · Remaining/AnchorTally
#print axioms EpsNets3D.Transversals.Records.Trial.block_eq
#print axioms EpsNets3D.Transversals.Records.Trial.bounds
#print axioms EpsNets3D.Transversals.Records.Trial.recovers

-- 模块 · Remaining/DrawCollision
#print axioms EpsNets3D.Transversals.Records.bounded_copy
#print axioms EpsNets3D.Transversals.Records.flag_mass
#print axioms EpsNets3D.Transversals.Records.match_pair
#print axioms EpsNets3D.Transversals.Records.bad_injection

-- 模块 · Remaining/DrawCount
#print axioms EpsNets3D.Transversals.Records.labeled
#print axioms EpsNets3D.Transversals.Records.binomial

-- 模块 · Remaining/DrawCut
#print axioms EpsNets3D.Transversals.Records.ways_one
#print axioms EpsNets3D.Transversals.Records.count_range

-- 模块 · Remaining/DrawDefect
#print axioms EpsNets3D.Transversals.Records.goes_down
#print axioms EpsNets3D.Transversals.Records.under_good
#print axioms EpsNets3D.Transversals.Records.transfer

-- 模块 · Remaining/DrawFlags
#print axioms EpsNets3D.Transversals.Records.flag_nn
#print axioms EpsNets3D.Transversals.Records.flag_le
#print axioms EpsNets3D.Transversals.Records.flag_mono
#print axioms EpsNets3D.Transversals.Records.flag_and
#print axioms EpsNets3D.Transversals.Records.flag_not
#print axioms EpsNets3D.Transversals.Records.flag_all
#print axioms EpsNets3D.Transversals.Records.flag_sum
#print axioms EpsNets3D.Transversals.Records.either_mass
#print axioms EpsNets3D.Transversals.Records.pr_neg
#print axioms EpsNets3D.Transversals.Records.pr_all

-- 模块 · Remaining/DrawHeight
#print axioms EpsNets3D.Transversals.Records.points_num
#print axioms EpsNets3D.Transversals.Records.points_max
#print axioms EpsNets3D.Transversals.Records.Samples.height

-- 模块 · Remaining/DrawPlane
#print axioms EpsNets3D.Transversals.Records.through_three
#print axioms EpsNets3D.Transversals.Records.can_select
#print axioms EpsNets3D.Transversals.Records.Selector.strict
#print axioms EpsNets3D.Transversals.Records.smaller_swap

-- 模块 · Remaining/DrawPlaneLimit
#print axioms EpsNets3D.Transversals.Records.get_samples
#print axioms EpsNets3D.Transversals.Records.Samples.faces
#print axioms EpsNets3D.Transversals.Records.facets_bounds

-- 模块 · Remaining/DrawProduct
#print axioms EpsNets3D.Transversals.Records.permute_avg
#print axioms EpsNets3D.Transversals.Records.prod_avg
#print axioms EpsNets3D.Transversals.Records.split_avg
#print axioms EpsNets3D.Transversals.Records.iid_avg

-- 模块 · Remaining/DrawProfile
#print axioms EpsNets3D.Transversals.Records.ct_profile
#print axioms EpsNets3D.Transversals.Records.profile_eq
#print axioms EpsNets3D.Transversals.Records.Samples.sep

-- 模块 · Remaining/DrawRank
#print axioms EpsNets3D.Transversals.Records.pieces
#print axioms EpsNets3D.Transversals.Records.size_part
#print axioms EpsNets3D.Transversals.Records.count_pair
#print axioms EpsNets3D.Transversals.Records.side_avg
#print axioms EpsNets3D.Transversals.Records.facets_avg

-- 模块 · Remaining/DrawSeparate
#print axioms EpsNets3D.Transversals.Records.sep_permute
#print axioms EpsNets3D.Transversals.Records.want_cut
#print axioms EpsNets3D.Transversals.Records.cut_mean

-- 模块 · Remaining/DrawSub
#print axioms EpsNets3D.Transversals.Records.general_mapped
#print axioms EpsNets3D.Transversals.Records.general_tuple
#print axioms EpsNets3D.Transversals.Records.recompute
#print axioms EpsNets3D.Transversals.Records.points_same

-- 模块 · Remaining/HullCloud
#print axioms EpsNets3D.Transversals.Records.Spatial.smooth
#print axioms EpsNets3D.Transversals.Records.flat_size

-- 模块 · Remaining/MomBeta
#print axioms EpsNets3D.Transversals.Records.density_ct
#print axioms EpsNets3D.Transversals.Records.beta_ct
#print axioms EpsNets3D.Transversals.Records.beta_scale
#print axioms EpsNets3D.Transversals.Records.beta_add
#print axioms EpsNets3D.Transversals.Records.pair_nn
#print axioms EpsNets3D.Transversals.Records.beta_nn

-- 模块 · Remaining/MomBulk
#print axioms EpsNets3D.Transversals.Records.bulk_eq
#print axioms EpsNets3D.Transversals.Records.bulk_pow

-- 模块 · Remaining/MomChoose
#print axioms EpsNets3D.Transversals.Records.chooseR
#print axioms EpsNets3D.Transversals.Records.triple_choose
#print axioms EpsNets3D.Transversals.Records.triple_first
#print axioms EpsNets3D.Transversals.Records.triple_second

-- 模块 · Remaining/MomCompare
#print axioms EpsNets3D.Transversals.Records.Samples.anchors

-- 模块 · Remaining/MomExpect
#print axioms EpsNets3D.Transversals.Records.functional_power
#print axioms EpsNets3D.Transversals.Records.Samples.power

-- 模块 · Remaining/MomFunctional
#print axioms EpsNets3D.Transversals.Records.functional_add
#print axioms EpsNets3D.Transversals.Records.functional_scale
#print axioms EpsNets3D.Transversals.Records.functional_pos
#print axioms EpsNets3D.Transversals.Records.functional_trial

-- 模块 · Remaining/MomOrder
#print axioms EpsNets3D.Transversals.Records.useful_nn
#print axioms EpsNets3D.Transversals.Records.wedge_le
#print axioms EpsNets3D.Transversals.Records.beta_le
#print axioms EpsNets3D.Transversals.Records.Supported.beta_le
#print axioms EpsNets3D.Transversals.Records.Supported.offset

-- 模块 · Remaining/MomPair
#print axioms EpsNets3D.Transversals.Records.pairCount_eq
#print axioms EpsNets3D.Transversals.Records.pair_pow
#print axioms EpsNets3D.Transversals.Records.beta_power

-- 模块 · Remaining/MomPoly
#print axioms EpsNets3D.Transversals.Records.Passes.add
#print axioms EpsNets3D.Transversals.Records.Passes.scale
#print axioms EpsNets3D.Transversals.Records.Samples.polynomial
#print axioms EpsNets3D.Transversals.Records.Passes.compare

-- 模块 · Remaining/MomPower
#print axioms EpsNets3D.Transversals.Records.zeroth_pow
#print axioms EpsNets3D.Transversals.Records.first_pow
#print axioms EpsNets3D.Transversals.Records.wedge_pow
#print axioms EpsNets3D.Transversals.Records.power_ct
#print axioms EpsNets3D.Transversals.Records.euler_zero
#print axioms EpsNets3D.Transversals.Records.euler_step
#print axioms EpsNets3D.Transversals.Records.factR_pos
#print axioms EpsNets3D.Transversals.Records.factR_step
#print axioms EpsNets3D.Transversals.Records.euler_mass

-- 模块 · Remaining/MomPrimitive
#print axioms EpsNets3D.Transversals.Records.zeroth_ct
#print axioms EpsNets3D.Transversals.Records.first_ct
#print axioms EpsNets3D.Transversals.Records.zeroth_add
#print axioms EpsNets3D.Transversals.Records.zeroth_scale
#print axioms EpsNets3D.Transversals.Records.first_add
#print axioms EpsNets3D.Transversals.Records.first_scale
#print axioms EpsNets3D.Transversals.Records.wedge_eq
#print axioms EpsNets3D.Transversals.Records.zeroth_nn
#print axioms EpsNets3D.Transversals.Records.wedge_nn
#print axioms EpsNets3D.Transversals.Records.wedge_grows

-- 模块 · Remaining/SiteChoose
#print axioms EpsNets3D.Transversals.FreeSites.available

-- 模块 · Remaining/SiteForm
#print axioms EpsNets3D.Transversals.FreeSites.eval_add
#print axioms EpsNets3D.Transversals.FreeSites.eval_smul
#print axioms EpsNets3D.Transversals.FreeSites.eval_ct
#print axioms EpsNets3D.Transversals.FreeSites.vanish
#print axioms EpsNets3D.Transversals.FreeSites.General.inj

-- 模块 · Remaining/SiteOpen
#print axioms EpsNets3D.Transversals.FreeSites.avoid_one
#print axioms EpsNets3D.Transversals.FreeSites.avoid
#print axioms EpsNets3D.Transversals.FreeSites.independent_new

-- 模块 · Remaining/SiteSigns
#print axioms EpsNets3D.Transversals.FreeSites.preserve
#print axioms EpsNets3D.Transversals.FreeSites.threshold
#print axioms EpsNets3D.Transversals.FreeSites.strict_tests

-- 模块 · Remaining/TentBand
#print axioms EpsNets3D.Transversals.Records.band_ct
#print axioms EpsNets3D.Transversals.Records.canopy_ct
#print axioms EpsNets3D.Transversals.Records.delta_form
#print axioms EpsNets3D.Transversals.Records.band_eq
#print axioms EpsNets3D.Transversals.Records.band_zeroth
#print axioms EpsNets3D.Transversals.Records.band_first

-- 模块 · Remaining/TentBulk
#print axioms EpsNets3D.Transversals.Records.bulk_reverse
#print axioms EpsNets3D.Transversals.Records.bulk_hinge

-- 模块 · Remaining/TentConclusion
#print axioms EpsNets3D.Transversals.Records.tent_eval
#print axioms EpsNets3D.Transversals.Records.tent_denom
#print axioms EpsNets3D.Transversals.Records.Supported.tent
#print axioms EpsNets3D.Transversals.Records.Samples.tent

-- 模块 · Remaining/TentHinge
#print axioms EpsNets3D.Transversals.Records.hinge_ct
#print axioms EpsNets3D.Transversals.Records.hinge_integral
#print axioms EpsNets3D.Transversals.Records.zeroth_hinge
#print axioms EpsNets3D.Transversals.Records.first_hinge

-- 模块 · Remaining/TentScale
#print axioms EpsNets3D.Transversals.Records.rise_all

-- 模块 · Remaining/TentTerm
#print axioms EpsNets3D.Transversals.Records.terminal_band
#print axioms EpsNets3D.Transversals.Records.bulk_add
#print axioms EpsNets3D.Transversals.Records.bulk_scale
#print axioms EpsNets3D.Transversals.Records.bulk_tent

-- 模块 · Remaining/TentValues
#print axioms EpsNets3D.Transversals.Records.canopy_values
#check EpsNets3D.Transversals.Records.Spatial.smooth
#check EpsNets3D.Transversals.Records.get_samples
#check EpsNets3D.Transversals.Records.Samples.height
#check EpsNets3D.Transversals.Records.Samples.sep
#check EpsNets3D.Transversals.Records.Trial.runs.few
#check EpsNets3D.Transversals.Records.Trial.partition
#check EpsNets3D.Transversals.Records.Samples.anchors
#check EpsNets3D.Transversals.Records.Samples.tent

-- 模块 · Remaining/LayerAvoid
#print axioms EpsNets3D.Transversals.Records.clears
#print axioms EpsNets3D.Transversals.Records.Crossable.center

-- 模块 · Remaining/LayerChange
#print axioms EpsNets3D.Transversals.Records.energy_change
#print axioms EpsNets3D.Transversals.Records.gain_change
#print axioms EpsNets3D.Transversals.Records.inter_add
#print axioms EpsNets3D.Transversals.Records.tally_diff
#print axioms EpsNets3D.Transversals.Records.diff_change

-- 模块 · Remaining/LayerConclusion
#print axioms EpsNets3D.Transversals.Records.Samples.shallow
#print axioms EpsNets3D.Transversals.Records.Samples.deep
#print axioms EpsNets3D.Transversals.Records.Samples.envelope

-- 模块 · Remaining/LayerCurve
#print axioms EpsNets3D.Transversals.Records.level_curve
#print axioms EpsNets3D.Transversals.Records.unique_triple
#print axioms EpsNets3D.Transversals.Records.top_plus
#print axioms EpsNets3D.Transversals.Records.top_pair

-- 模块 · Remaining/LayerErrors
#print axioms EpsNets3D.Transversals.Records.factor2_nn
#print axioms EpsNets3D.Transversals.Records.lossMax_nn
#print axioms EpsNets3D.Transversals.Records.chargeMax_nn
#print axioms EpsNets3D.Transversals.Records.loss_bound
#print axioms EpsNets3D.Transversals.Records.charge_bound
#print axioms EpsNets3D.Transversals.Records.good_nonnegative

-- 模块 · Remaining/LayerG7
#print axioms EpsNets3D.Transversals.Records.Ordered.tally_ge
#print axioms EpsNets3D.Transversals.Records.Ordered.bills
#print axioms EpsNets3D.Transversals.Records.G7

-- 模块 · Remaining/LayerLevel
#print axioms EpsNets3D.Transversals.Records.triple_set
#print axioms EpsNets3D.Transversals.Records.triple_inj
#print axioms EpsNets3D.Transversals.Records.on_base
#print axioms EpsNets3D.Transversals.Records.off_base
#print axioms EpsNets3D.Transversals.Records.split_base
#print axioms EpsNets3D.Transversals.Records.layer_size
#print axioms EpsNets3D.Transversals.Records.in_positive
#print axioms EpsNets3D.Transversals.Records.layer_count

-- 模块 · Remaining/LayerLoss
#print axioms EpsNets3D.Transversals.Records.cap_real
#print axioms EpsNets3D.Transversals.Records.cap_minus
#print axioms EpsNets3D.Transversals.Records.Welzl3.loss_le
#print axioms EpsNets3D.Transversals.Records.Welzl3.loss_nn
#print axioms EpsNets3D.Transversals.Records.Welzl3.weight_bound
#print axioms EpsNets3D.Transversals.Records.Welzl3.charge_nn

-- 模块 · Remaining/LayerMean
#print axioms EpsNets3D.Transversals.Records.Samples.means
#print axioms EpsNets3D.Transversals.Records.Samples.loss_mean
#print axioms EpsNets3D.Transversals.Records.Samples.loss_limit
#print axioms EpsNets3D.Transversals.Records.Samples.charge_limit
#print axioms EpsNets3D.Transversals.Records.Supported.depth_mean

-- 模块 · Remaining/LayerOpp
#print axioms EpsNets3D.Transversals.Records.neg_clear
#print axioms EpsNets3D.Transversals.Records.opp_union
#print axioms EpsNets3D.Transversals.Records.diff_flip
#print axioms EpsNets3D.Transversals.Records.tally_walls

-- 模块 · Remaining/LayerPath
#print axioms EpsNets3D.Transversals.Records.Walls.path
#print axioms EpsNets3D.Transversals.Records.Walls.invariant

-- 模块 · Remaining/LayerRanks
#print axioms EpsNets3D.Transversals.Records.ordered_exists
#print axioms EpsNets3D.Transversals.Records.ahead_lt
#print axioms EpsNets3D.Transversals.Records.Ordered.ranks
#print axioms EpsNets3D.Transversals.Records.Ordered.clear

-- 模块 · Remaining/LayerScore
#print axioms EpsNets3D.Transversals.Records.shift_eq
#print axioms EpsNets3D.Transversals.Records.other_mem
#print axioms EpsNets3D.Transversals.Records.tie_mem
#print axioms EpsNets3D.Transversals.Records.shift_witness
#print axioms EpsNets3D.Transversals.Records.crossing_one
#print axioms EpsNets3D.Transversals.Records.crossing_two

-- 模块 · Remaining/LayerSlope
#print axioms EpsNets3D.Transversals.Records.zig_nn
#print axioms EpsNets3D.Transversals.Records.zig_step
#print axioms EpsNets3D.Transversals.Records.zig_curve
#print axioms EpsNets3D.Transversals.Records.slope_flip
#print axioms EpsNets3D.Transversals.Records.slope_step
#print axioms EpsNets3D.Transversals.Records.zig_sum

-- 模块 · Remaining/LayerStable
#print axioms EpsNets3D.Transversals.Records.stable_near
#print axioms EpsNets3D.Transversals.Records.Walls.equal

-- 模块 · Remaining/LayerSum
#print axioms EpsNets3D.Transversals.Records.triangle_total
#print axioms EpsNets3D.Transversals.Records.zig_total
#print axioms EpsNets3D.Transversals.Records.bend_total
#print axioms EpsNets3D.Transversals.Records.Ordered.middle
#print axioms EpsNets3D.Transversals.Records.Ordered.identity

-- 模块 · Remaining/LayerSurvivors
#print axioms EpsNets3D.Transversals.Records.Ordered.front
#print axioms EpsNets3D.Transversals.Records.front_nonzero
#print axioms EpsNets3D.Transversals.Records.front_pair
#print axioms EpsNets3D.Transversals.Records.enough_visible

-- 模块 · Remaining/LayerTriple
#print axioms EpsNets3D.Transversals.Records.fourth_site
#print axioms EpsNets3D.Transversals.Records.normal_ratio
#print axioms EpsNets3D.Transversals.Records.layer_turn

-- 模块 · Remaining/LayerVisible
#print axioms EpsNets3D.Transversals.Records.visible_iff
#print axioms EpsNets3D.Transversals.Records.general_injective
#print axioms EpsNets3D.Transversals.Records.order_first

-- 模块 · Remaining/LayerWalls
#print axioms EpsNets3D.Transversals.Records.diff_walls
#print axioms EpsNets3D.Transversals.Records.level_pair_size

-- 模块 · Remaining/LayerWelzl
#print axioms EpsNets3D.Transversals.Records.prefix_flag
#print axioms EpsNets3D.Transversals.Records.prefix_layers
#print axioms EpsNets3D.Transversals.Records.high_visible
#print axioms EpsNets3D.Transversals.Records.trim_layers

-- 模块 · Remaining/RampAbel
#print axioms EpsNets3D.Transversals.Records.abel_partial
#print axioms EpsNets3D.Transversals.Records.abel_scaled
#print axioms EpsNets3D.Transversals.Records.total_range
#print axioms EpsNets3D.Transversals.Records.Supported.prefix

-- 模块 · Remaining/RampBenchmark
#print axioms EpsNets3D.Transversals.Records.scale3_ct
#print axioms EpsNets3D.Transversals.Records.scale3_nn
#print axioms EpsNets3D.Transversals.Records.bench_le
#print axioms EpsNets3D.Transversals.Records.bench_add
#print axioms EpsNets3D.Transversals.Records.bench_scale
#print axioms EpsNets3D.Transversals.Records.bench_one
#print axioms EpsNets3D.Transversals.Records.bench_basis

-- 模块 · Remaining/RampBernstein
#print axioms EpsNets3D.Transversals.Records.basis_ct
#print axioms EpsNets3D.Transversals.Records.smooth_ct
#print axioms EpsNets3D.Transversals.Records.smooth_eq
#print axioms EpsNets3D.Transversals.Records.smooth_near
#print axioms EpsNets3D.Transversals.Records.bench_sum
#print axioms EpsNets3D.Transversals.Records.bench_smooth

-- 模块 · Remaining/RampCount
#print axioms EpsNets3D.Transversals.Records.Supported.sum
#print axioms EpsNets3D.Transversals.Records.twice_ct
#print axioms EpsNets3D.Transversals.Records.Supported.twice_sum
#print axioms EpsNets3D.Transversals.Records.Supported.smooth_bound

-- 模块 · Remaining/RampGate
#print axioms EpsNets3D.Transversals.Records.ray_ct
#print axioms EpsNets3D.Transversals.Records.bench_ray
#print axioms EpsNets3D.Transversals.Records.mark_ct
#print axioms EpsNets3D.Transversals.Records.mark_nn
#print axioms EpsNets3D.Transversals.Records.mark_ray

-- 模块 · Remaining/RampLimit
#print axioms EpsNets3D.Transversals.Records.Supported.test_bound
#print axioms EpsNets3D.Transversals.Records.Supported.ramps

-- 模块 · Remaining/RampValue
#print axioms EpsNets3D.Transversals.Records.bench_mark
#print axioms EpsNets3D.Transversals.Records.mark_antitone
#print axioms EpsNets3D.Transversals.Records.mark_zero
#print axioms EpsNets3D.Transversals.Records.bench_offset

-- 模块 · Remaining/RecordColor
#print axioms EpsNets3D.Transversals.Records.tilt_edge
#print axioms EpsNets3D.Transversals.Records.edge_iff
#print axioms EpsNets3D.Transversals.Records.FourColors.paint

-- 模块 · Remaining/RecordTheorem
#print axioms EpsNets3D.Transversals.Records.threshold_range
#print axioms EpsNets3D.Transversals.Records.Spatial.common
#print axioms EpsNets3D.Transversals.Records.Spatial.sampling
#print axioms EpsNets3D.Transversals.Records.Spatial.bound
#print axioms EpsNets3D.Transversals.Records.records_upper
#check EpsNets3D.Transversals.Records.G7
#check EpsNets3D.Transversals.Records.enough_visible
#check EpsNets3D.Transversals.Records.Welzl3.charge_nn
#check EpsNets3D.Transversals.Records.Supported.ramps
#check EpsNets3D.Transversals.Records.Samples.envelope
#check EpsNets3D.Transversals.Records.edge_iff
#check EpsNets3D.Transversals.Records.Spatial.sampling
#check EpsNets3D.Transversals.Records.Spatial.bound
#check EpsNets3D.Transversals.Records.records_upper

-- 十一点直接证明的几何输入、逐步归结和七个分支，另列出抽样定理使用的经典前提。
#print axioms EpsNets3D.Transversals.Resolution.strip_keeps
#print axioms EpsNets3D.Transversals.Resolution.Holds.left
#print axioms EpsNets3D.Transversals.Resolution.Holds.right
#print axioms EpsNets3D.Transversals.Resolution.Holds.step
#print axioms EpsNets3D.Transversals.Resolution.Holds.absurd
#print axioms EpsNets3D.Transversals.Resolution.Chain.result
#print axioms EpsNets3D.Transversals.Resolution.m3_realized
#print axioms EpsNets3D.Transversals.Resolution.m3_unsat
#print axioms EpsNets3D.Transversals.Resolution.m3_impossible
#print axioms EpsNets3D.Transversals.Resolution.m4_realized
#print axioms EpsNets3D.Transversals.Resolution.m4_unsat
#print axioms EpsNets3D.Transversals.Resolution.m4_impossible
#print axioms EpsNets3D.Transversals.Resolution.m5_realized
#print axioms EpsNets3D.Transversals.Resolution.m5_unsat
#print axioms EpsNets3D.Transversals.Resolution.m5_impossible
#print axioms EpsNets3D.Transversals.Resolution.m6_realized
#print axioms EpsNets3D.Transversals.Resolution.m6_unsat
#print axioms EpsNets3D.Transversals.Resolution.m6_impossible
#print axioms EpsNets3D.Transversals.Resolution.m7_realized
#print axioms EpsNets3D.Transversals.Resolution.m7_unsat
#print axioms EpsNets3D.Transversals.Resolution.m7_impossible
#print axioms EpsNets3D.Transversals.Resolution.m8_realized
#print axioms EpsNets3D.Transversals.Resolution.m8_unsat
#print axioms EpsNets3D.Transversals.Resolution.m8_impossible
#print axioms EpsNets3D.Transversals.Resolution.m9_realized
#print axioms EpsNets3D.Transversals.Resolution.m9_unsat
#print axioms EpsNets3D.Transversals.Resolution.m9_impossible
#check EpsNets3D.Transversals.Resolution.m6_realized
#check EpsNets3D.Transversals.Resolution.m6_unsat
#check EpsNets3D.Transversals.Resolution.m6_impossible
#print EpsNets3D.Transversals.Eleven.Cut
#print EpsNets3D.Transversals.Eleven.convex_free
#print EpsNets3D.Transversals.Eleven.Obstruction
#print EpsNets3D.Transversals.Eleven.ElevenObstruction
#print EpsNets3D.Transversals.Records.Euler3
#print EpsNets3D.Transversals.Records.Welzl3
#print EpsNets3D.Transversals.Records.FourColors

-- 模块 · Remaining/ElevenBoard
#print axioms EpsNets3D.Transversals.Eleven.Start.renamed
#print axioms EpsNets3D.Transversals.Eleven.Hull.board

-- 模块 · Remaining/ElevenBracket
#print axioms EpsNets3D.Transversals.Eleven.Hull.br_plane
#print axioms EpsNets3D.Transversals.Eleven.Hull.plucker
#print axioms EpsNets3D.Transversals.Eleven.Hull.br_iff
#print axioms EpsNets3D.Transversals.Eleven.br_ratio
#print axioms EpsNets3D.Transversals.Eleven.Hull.one_side

-- 模块 · Remaining/ElevenCircuit
#print axioms EpsNets3D.Transversals.Eleven.aug_zero
#print axioms EpsNets3D.Transversals.Eleven.circuit

-- 模块 · Remaining/ElevenClause
#print axioms EpsNets3D.Transversals.Eleven.row_close
#print axioms EpsNets3D.Transversals.Eleven.miss_pos
#print axioms EpsNets3D.Transversals.Eleven.miss_neg
#print axioms EpsNets3D.Transversals.Eleven.contrad
#print axioms EpsNets3D.Transversals.Eleven.lt_closed
#print axioms EpsNets3D.Transversals.Eleven.le_closed
#print axioms EpsNets3D.Transversals.Eleven.shape_closed
#print axioms EpsNets3D.Transversals.Eleven.adjacent_closed

-- 模块 · Remaining/ElevenConvex
#print axioms EpsNets3D.Transversals.Eleven.vertex_of_independent
#print axioms EpsNets3D.Transversals.Eleven.convex_count_of

-- 模块 · Remaining/ElevenCycle
#print axioms EpsNets3D.Transversals.Eleven.delta_rot
#print axioms EpsNets3D.Transversals.Eleven.delta_rev
#print axioms EpsNets3D.Transversals.Eleven.Wheel.inj
#print axioms EpsNets3D.Transversals.Eleven.Wheel.cover
#print axioms EpsNets3D.Transversals.Eleven.Wheel.nonzero
#print axioms EpsNets3D.Transversals.Eleven.Wheel.consecutive

-- 模块 · Remaining/ElevenDegrees
#print axioms EpsNets3D.Transversals.Eleven.Board.check_one
#print axioms EpsNets3D.Transversals.Eleven.Board.combine
#print axioms EpsNets3D.Transversals.Eleven.Board.sub
#print axioms EpsNets3D.Transversals.Eleven.Board.not_many
#print axioms EpsNets3D.Transversals.Eleven.Board.not_few

-- 模块 · Remaining/ElevenDihedral
#print axioms EpsNets3D.Transversals.Eleven.turn_lt
#print axioms EpsNets3D.Transversals.Eleven.turn_ne
#print axioms EpsNets3D.Transversals.Eleven.turn_cyc
#print axioms EpsNets3D.Transversals.Eleven.turn_back
#print axioms EpsNets3D.Transversals.Eleven.Wheel.cyclic
#print axioms EpsNets3D.Transversals.Eleven.Wheel.spin
#print axioms EpsNets3D.Transversals.Eleven.Wheel.swap

-- 模块 · Remaining/ElevenEdges
#print axioms EpsNets3D.Transversals.Eleven.Cut.all_faces
#print axioms EpsNets3D.Transversals.Eleven.Hull.ascend
#print axioms EpsNets3D.Transversals.Eleven.Cut.neighbor

-- 模块 · Remaining/ElevenEligible
#print axioms EpsNets3D.Transversals.Eleven.sel_card_prefix
#print axioms EpsNets3D.Transversals.Eleven.Start.find

-- 模块 · Remaining/ElevenFace
#print axioms EpsNets3D.Transversals.Eleven.val_add
#print axioms EpsNets3D.Transversals.Eleven.val_smul
#print axioms EpsNets3D.Transversals.Eleven.val_sub
#print axioms EpsNets3D.Transversals.Eleven.val_zero
#print axioms EpsNets3D.Transversals.Eleven.val_const
#print axioms EpsNets3D.Transversals.Eleven.val_sum
#print axioms EpsNets3D.Transversals.Eleven.Exposes.le
#print axioms EpsNets3D.Transversals.Eleven.Exposes.zero
#print axioms EpsNets3D.Transversals.Eleven.Hull.interp
#print axioms EpsNets3D.Transversals.Eleven.Hull.unique
#print axioms EpsNets3D.Transversals.Eleven.Hull.small
#print axioms EpsNets3D.Transversals.Eleven.Hull.outside

-- 模块 · Remaining/ElevenGreedy
#print axioms EpsNets3D.Transversals.Eleven.FirstStep.agree
#print axioms EpsNets3D.Transversals.Eleven.Start.additional
#print axioms EpsNets3D.Transversals.Eleven.Start.finish

-- 模块 · Remaining/ElevenLex
#print axioms EpsNets3D.Transversals.Eleven.Board.original
#print axioms EpsNets3D.Transversals.Eleven.Board.transformed
#print axioms EpsNets3D.Transversals.Eleven.Board.beginning
#print axioms EpsNets3D.Transversals.Eleven.Board.skip
#print axioms EpsNets3D.Transversals.Eleven.Board.dominates
#print axioms EpsNets3D.Transversals.Eleven.Board.next_same

-- 模块 · Remaining/ElevenLift
#print axioms EpsNets3D.Transversals.Eleven.keepCuts
#print axioms EpsNets3D.Transversals.Eleven.single_face
#print axioms EpsNets3D.Transversals.Eleven.real_four
#print axioms EpsNets3D.Transversals.Eleven.lift_plane
#print axioms EpsNets3D.Transversals.Eleven.lift_vertex

-- 模块 · Remaining/ElevenLinks
#print axioms EpsNets3D.Transversals.Eleven.Hull.ridge_card
#print axioms EpsNets3D.Transversals.Eleven.Hull.polygon_bounds
#print axioms EpsNets3D.Transversals.Eleven.Hull.someEdge
#print axioms EpsNets3D.Transversals.Eleven.Hull.maxEdge

-- 模块 · Remaining/ElevenMask
#print axioms EpsNets3D.Transversals.Eleven.OneTo.mono
#print axioms EpsNets3D.Transversals.Eleven.mem_pick
#print axioms EpsNets3D.Transversals.Eleven.mem_sel
#print axioms EpsNets3D.Transversals.Eleven.OneTo.mem
#print axioms EpsNets3D.Transversals.Eleven.one_bit
#print axioms EpsNets3D.Transversals.Eleven.pick_bit
#print axioms EpsNets3D.Transversals.Eleven.pick_or
#print axioms EpsNets3D.Transversals.Eleven.sel_bit
#print axioms EpsNets3D.Transversals.Eleven.sel_or
#print axioms EpsNets3D.Transversals.Eleven.sel_put
#print axioms EpsNets3D.Transversals.Eleven.pick_card
#print axioms EpsNets3D.Transversals.Eleven.OneTo.card

-- 模块 · Remaining/ElevenMeaning
#print axioms EpsNets3D.Transversals.Eleven.Signed.flip
#print axioms EpsNets3D.Transversals.Eleven.Signed.prod
#print axioms EpsNets3D.Transversals.Eleven.Signed.plus
#print axioms EpsNets3D.Transversals.Eleven.Signed.bad

-- 模块 · Remaining/ElevenMinor
#print axioms EpsNets3D.Transversals.Eleven.row_eval
#print axioms EpsNets3D.Transversals.Eleven.Hull.det_ne
#print axioms EpsNets3D.Transversals.Eleven.rows_set
#print axioms EpsNets3D.Transversals.Eleven.Hull.br_ne
#print axioms EpsNets3D.Transversals.Eleven.swapB
#print axioms EpsNets3D.Transversals.Eleven.br_swap0
#print axioms EpsNets3D.Transversals.Eleven.br_swap1
#print axioms EpsNets3D.Transversals.Eleven.br_swap2
#print axioms EpsNets3D.Transversals.Eleven.br_swap3

-- 模块 · Remaining/ElevenMove
#print axioms EpsNets3D.Transversals.Eleven.Face.normal
#print axioms EpsNets3D.Transversals.Eleven.Hull.pivot
#print axioms EpsNets3D.Transversals.Eleven.Hull.improve

-- 模块 · Remaining/ElevenNext
#print axioms EpsNets3D.Transversals.Eleven.Wheel.extend
#print axioms EpsNets3D.Transversals.Eleven.Wheel.facet

-- 模块 · Remaining/ElevenPast
#print axioms EpsNets3D.Transversals.Eleven.noThree_ex
#print axioms EpsNets3D.Transversals.Eleven.Board.past_self
#print axioms EpsNets3D.Transversals.Eleven.Board.initial_past
#print axioms EpsNets3D.Transversals.Eleven.Board.past_advance
#print axioms EpsNets3D.Transversals.Eleven.Board.past_previous
#print axioms EpsNets3D.Transversals.Eleven.Board.past_other
#print axioms EpsNets3D.Transversals.Eleven.Board.past_last
#print axioms EpsNets3D.Transversals.Eleven.Board.ring_face
#print axioms EpsNets3D.Transversals.Eleven.Board.ring_sign

-- 模块 · Remaining/ElevenPick
#print axioms EpsNets3D.Transversals.Eleven.pick_lt
#print axioms EpsNets3D.Transversals.Eleven.pick_bd
#print axioms EpsNets3D.Transversals.Eleven.OneTo.named_card
#print axioms EpsNets3D.Transversals.Eleven.selection
#print axioms EpsNets3D.Transversals.Eleven.sel_agree

-- 模块 · Remaining/ElevenRadon
#print axioms EpsNets3D.Transversals.Eleven.Board.gp
#print axioms EpsNets3D.Transversals.Eleven.Board.cut_sign
#print axioms EpsNets3D.Transversals.Eleven.Board.empty
#print axioms EpsNets3D.Transversals.Eleven.Board.single
#print axioms EpsNets3D.Transversals.Eleven.Board.face_cut
#print axioms EpsNets3D.Transversals.Eleven.Signed.matching
#print axioms EpsNets3D.Transversals.Eleven.Signed.opposite
#print axioms EpsNets3D.Transversals.Eleven.Board.radon

-- 模块 · Remaining/ElevenRankWord
#print axioms EpsNets3D.Transversals.Eleven.rank_lt
#print axioms EpsNets3D.Transversals.Eleven.rank_agree
#print axioms EpsNets3D.Transversals.Eleven.rank_pre
#print axioms EpsNets3D.Transversals.Eleven.rank_first
#print axioms EpsNets3D.Transversals.Eleven.word_agree
#print axioms EpsNets3D.Transversals.Eleven.Start.best

-- 模块 · Remaining/ElevenReach
#print axioms EpsNets3D.Transversals.Eleven.Hull.reach

-- 模块 · Remaining/ElevenRename
#print axioms EpsNets3D.Transversals.Eleven.rename_lt
#print axioms EpsNets3D.Transversals.Eleven.sel_empty
#print axioms EpsNets3D.Transversals.Eleven.cut_pick
#print axioms EpsNets3D.Transversals.Eleven.perm_table
#print axioms EpsNets3D.Transversals.Eleven.no_change

-- 模块 · Remaining/ElevenRestriction
#print axioms EpsNets3D.Transversals.Eleven.pull_triple
#print axioms EpsNets3D.Transversals.Eleven.lift_free
#print axioms EpsNets3D.Transversals.Eleven.restrict_eleven
#print axioms EpsNets3D.Transversals.Eleven.free_large
#print axioms EpsNets3D.Transversals.Eleven.count_fours
#print axioms EpsNets3D.Transversals.Eleven.multiplicity_of

-- 模块 · Remaining/ElevenRidge
#print axioms EpsNets3D.Transversals.Eleven.mem_links
#print axioms EpsNets3D.Transversals.Eleven.Face.another
#print axioms EpsNets3D.Transversals.Eleven.Face.more
#print axioms EpsNets3D.Transversals.Eleven.Face.two
#print axioms EpsNets3D.Transversals.Eleven.Hull.ridge

-- 模块 · Remaining/ElevenSector
#print axioms EpsNets3D.Transversals.Eleven.rim_face
#print axioms EpsNets3D.Transversals.Eleven.spread
#print axioms EpsNets3D.Transversals.Eleven.sector

-- 模块 · Remaining/ElevenSides
#print axioms EpsNets3D.Transversals.Eleven.Board.full
#print axioms EpsNets3D.Transversals.Eleven.Board.side_values
#print axioms EpsNets3D.Transversals.Eleven.Board.opposite
#print axioms EpsNets3D.Transversals.Eleven.Board.side_one
#print axioms EpsNets3D.Transversals.Eleven.Board.side_both
#print axioms EpsNets3D.Transversals.Eleven.Board.all_sides

-- 模块 · Remaining/ElevenSigns
#print axioms EpsNets3D.Transversals.Eleven.Board.s2
#print axioms EpsNets3D.Transversals.Eleven.Board.s3
#print axioms EpsNets3D.Transversals.Eleven.Board.s4
#print axioms EpsNets3D.Transversals.Eleven.Board.s5
#print axioms EpsNets3D.Transversals.Eleven.Board.dnonzero
#print axioms EpsNets3D.Transversals.Eleven.Board.dpos
#print axioms EpsNets3D.Transversals.Eleven.Board.dneg
#print axioms EpsNets3D.Transversals.Eleven.Board.flip0
#print axioms EpsNets3D.Transversals.Eleven.Board.flip1
#print axioms EpsNets3D.Transversals.Eleven.Board.flip2
#print axioms EpsNets3D.Transversals.Eleven.Board.flip3

-- 模块 · Remaining/ElevenSlope
#print axioms EpsNets3D.Transversals.Eleven.order_list
#print axioms EpsNets3D.Transversals.Eleven.rim_out
#print axioms EpsNets3D.Transversals.Eleven.rim_triple
#print axioms EpsNets3D.Transversals.Eleven.rim_ne
#print axioms EpsNets3D.Transversals.Eleven.compare_slope

-- 模块 · Remaining/ElevenStart
#print axioms EpsNets3D.Transversals.Eleven.Wheel.start
#print axioms EpsNets3D.Transversals.Eleven.Start.agree
#print axioms EpsNets3D.Transversals.Eleven.Start.inj
#print axioms EpsNets3D.Transversals.Eleven.Start.first

-- 模块 · Remaining/ElevenTriples
#print axioms EpsNets3D.Transversals.Eleven.Board.omit_one
#print axioms EpsNets3D.Transversals.Eleven.Board.no_isolated
#print axioms EpsNets3D.Transversals.Eleven.Board.face_three

-- 模块 · Remaining/ElevenTurn
#print axioms EpsNets3D.Transversals.Eleven.mem_zeroSet
#print axioms EpsNets3D.Transversals.Eleven.flat
#print axioms EpsNets3D.Transversals.Eleven.Exposes.boost
#print axioms EpsNets3D.Transversals.Eleven.Face.sub
#print axioms EpsNets3D.Transversals.Eleven.Face.cut
#print axioms EpsNets3D.Transversals.Eleven.tilt

-- 模块 · Remaining/ElevenValence
#print axioms EpsNets3D.Transversals.Eleven.by_valence

-- 模块 · Remaining/ElevenWheel
#print axioms EpsNets3D.Transversals.Eleven.Hull.wheel

-- 模块 · Remaining/RecordTheorem
#print axioms EpsNets3D.Transversals.Records.Spatial.weighted
#check EpsNets3D.Transversals.Records.Spatial.weighted

-- 以全书的两个极值量核对最终结论。
#print EpsNets3D.Transversals.Records.sourceGaps

-- 模块 · Remaining/ElevenExtremum
#print axioms EpsNets3D.Transversals.Eleven.H_bound_of
#print axioms EpsNets3D.Transversals.Eleven.H_exact_of

-- 模块 · Remaining/ElevenTheorem
#print axioms EpsNets3D.Transversals.Eleven.impossible
#print axioms EpsNets3D.Transversals.Eleven.convex_obstruction
#print axioms EpsNets3D.Transversals.Eleven.convex_multiplicity
#print axioms EpsNets3D.Transversals.Eleven.lifted_obstruction
#print axioms EpsNets3D.Transversals.Eleven.all_samples
#print axioms EpsNets3D.Transversals.Eleven.multiplicity
#print axioms EpsNets3D.Transversals.Eleven.exact_values
#print axioms EpsNets3D.Transversals.Eleven.H_upper
#print axioms EpsNets3D.Transversals.Eleven.H_exact

-- 模块 · Remaining/RecordExtremum
#print axioms EpsNets3D.Transversals.Records.gaps_above
#print axioms EpsNets3D.Transversals.Records.record_interval
#check EpsNets3D.Transversals.Eleven.impossible
#check EpsNets3D.Transversals.Eleven.convex_obstruction
#check EpsNets3D.Transversals.Eleven.convex_multiplicity
#check EpsNets3D.Transversals.Eleven.lifted_obstruction
#check EpsNets3D.Transversals.Eleven.all_samples
#check EpsNets3D.Transversals.Eleven.exact_values
#check EpsNets3D.Transversals.Eleven.multiplicity
#check EpsNets3D.Transversals.Eleven.H_upper
#check EpsNets3D.Transversals.Eleven.H_exact
#check EpsNets3D.Transversals.Records.record_interval

#print axioms EpsNets3D.Transversals.Records.Fan.Patch
#print axioms EpsNets3D.Transversals.Records.Fan.whole
#print axioms EpsNets3D.Transversals.Records.Fan.Patch.both
#print axioms EpsNets3D.Transversals.Records.Fan.Patch.more
#print axioms EpsNets3D.Transversals.Records.Fan.Patch.less
#print axioms EpsNets3D.Transversals.Records.Fan.Patch.plane
#print axioms EpsNets3D.Transversals.Records.Fan.Patch.span_le
#print axioms EpsNets3D.Transversals.Records.Fan.Patch.cross
#print axioms EpsNets3D.Transversals.Records.Fan.Patch.sides
#print axioms EpsNets3D.Transversals.Records.Fan.rank_drop
#print axioms EpsNets3D.Transversals.Records.Fan.mass
#print axioms EpsNets3D.Transversals.Records.Fan.split_mass
#print axioms EpsNets3D.Transversals.Records.Fan.weigh
#print axioms EpsNets3D.Transversals.Records.Fan.cells
#print axioms EpsNets3D.Transversals.Records.Fan.test
#print axioms EpsNets3D.Transversals.Records.Fan.Agree
#print axioms EpsNets3D.Transversals.Records.Fan.Reads
#print axioms EpsNets3D.Transversals.Records.Fan.value_aux
#print axioms EpsNets3D.Transversals.Records.Fan.value
#print axioms EpsNets3D.Transversals.Records.Fan.Reads.more
#print axioms EpsNets3D.Transversals.Records.Fan.Agree.less
#print axioms EpsNets3D.Transversals.Records.Fan.Reads.less
#print axioms EpsNets3D.Transversals.Records.Fan.off
#print axioms EpsNets3D.Transversals.Records.Fan.off_val
#print axioms EpsNets3D.Transversals.Records.Fan.side
#print axioms EpsNets3D.Transversals.Records.Fan.side_zero
#print axioms EpsNets3D.Transversals.Records.Fan.side_pos
#print axioms EpsNets3D.Transversals.Records.Fan.side_neg
#print axioms EpsNets3D.Transversals.Records.Fan.side_negate
#print axioms EpsNets3D.Transversals.Records.Fan.side_scale
#print axioms EpsNets3D.Transversals.Records.Fan.side_sq
#print axioms EpsNets3D.Transversals.Records.Fan.side_sum
#print axioms EpsNets3D.Transversals.Records.Fan.reduce_side
#print axioms EpsNets3D.Transversals.Records.Fan.sign_test
#print axioms EpsNets3D.Transversals.Records.Fan.balanced
#print axioms EpsNets3D.Transversals.Records.Fan.balanced_two
#print axioms EpsNets3D.Transversals.Records.Fan.Pencil
#print axioms EpsNets3D.Transversals.Records.Fan.Pencil.reduce
#print axioms EpsNets3D.Transversals.Records.Fan.word
#print axioms EpsNets3D.Transversals.Records.Fan.peel
#print axioms EpsNets3D.Transversals.Records.Fan.Pencil.one
#print axioms EpsNets3D.Transversals.Records.Fan.Pencil.two
#print axioms EpsNets3D.Transversals.Records.Fan.Pencil.cancel
#print axioms EpsNets3D.Transversals.Records.Fan.half
#print axioms EpsNets3D.Transversals.Records.Fan.Pencil.step
#print axioms EpsNets3D.Transversals.Records.Fan.Pencil.mean
#print axioms EpsNets3D.Transversals.Records.Fan.Pencil.half_zero
#print axioms EpsNets3D.Transversals.Records.Fan.signs
#print axioms EpsNets3D.Transversals.Records.Fan.belongs
#print axioms EpsNets3D.Transversals.Records.Fan.score_dim
#print axioms EpsNets3D.Transversals.Records.Fan.reads_point
#print axioms EpsNets3D.Transversals.Records.Fan.wall
#print axioms EpsNets3D.Transversals.Records.Fan.wall_iff
#print axioms EpsNets3D.Transversals.Records.Fan.wall_read
#print axioms EpsNets3D.Transversals.Records.Fan.wall_out
#print axioms EpsNets3D.Transversals.Records.Fan.wall_insert
#print axioms EpsNets3D.Transversals.Records.Fan.wall_dim
#print axioms EpsNets3D.Transversals.Records.Fan.pencil
#print axioms EpsNets3D.Transversals.Records.Fan.strict
#print axioms EpsNets3D.Transversals.Records.Fan.strict_open
#print axioms EpsNets3D.Transversals.Records.Fan.strict_cut
#print axioms EpsNets3D.Transversals.Records.Fan.strict_count
#print axioms EpsNets3D.Transversals.Records.Fan.twin
#print axioms EpsNets3D.Transversals.Records.Fan.twins_zero
#print axioms EpsNets3D.Transversals.Records.Fan.ray
#print axioms EpsNets3D.Transversals.Records.Fan.line_value
#print axioms EpsNets3D.Transversals.Records.Fan.top_scale
#print axioms EpsNets3D.Transversals.Records.Fan.ray_count
#print axioms EpsNets3D.Transversals.Records.Fan.three
#print axioms EpsNets3D.Transversals.Records.Fan.triangles
#print axioms EpsNets3D.Transversals.Records.Fan.level
#print axioms EpsNets3D.Transversals.Records.Fan.upper
#print axioms EpsNets3D.Transversals.Records.Fan.AtRank
#print axioms EpsNets3D.Transversals.Records.Fan.in_level
#print axioms EpsNets3D.Transversals.Records.Fan.in_upper
#print axioms EpsNets3D.Transversals.Records.Fan.in_top
#print axioms EpsNets3D.Transversals.Records.Fan.level_eq
#print axioms EpsNets3D.Transversals.Records.Fan.top_eq
#print axioms EpsNets3D.Transversals.Records.Fan.upper_eq
#print axioms EpsNets3D.Transversals.Records.Fan.upper_card
#print axioms EpsNets3D.Transversals.Records.Fan.rank_pos
#print axioms EpsNets3D.Transversals.Records.Fan.AtRank.unique
#print axioms EpsNets3D.Transversals.Records.Fan.strict_iff
#print axioms EpsNets3D.Transversals.Records.Fan.singles
#print axioms EpsNets3D.Transversals.Records.Fan.parts_in
#print axioms EpsNets3D.Transversals.Records.Fan.wall_sub
#print axioms EpsNets3D.Transversals.Records.Fan.pay2
#print axioms EpsNets3D.Transversals.Records.Fan.pay3
#print axioms EpsNets3D.Transversals.Records.Fan.equal_bill
#print axioms EpsNets3D.Transversals.Records.Fan.twin_cost
#print axioms EpsNets3D.Transversals.Records.Fan.three_cost
#print axioms EpsNets3D.Transversals.Records.Fan.bill
#print axioms EpsNets3D.Transversals.Records.Fan.tally_order
#print axioms EpsNets3D.Transversals.Records.Fan.euler
#print axioms EpsNets3D.Transversals.Records.Fan.peak
#print axioms EpsNets3D.Transversals.Records.Fan.facet
#print axioms EpsNets3D.Transversals.Records.Fan.peak_wall
#print axioms EpsNets3D.Transversals.Records.Fan.peak_value
#print axioms EpsNets3D.Transversals.Records.Fan.peak_level
#print axioms EpsNets3D.Transversals.Records.Fan.no_peak_zero
#print axioms EpsNets3D.Transversals.Records.Fan.top_triple
#print axioms EpsNets3D.Transversals.Records.Fan.top_sum
#print axioms EpsNets3D.Transversals.Records.Fan.top_pair
#print axioms EpsNets3D.Transversals.Records.Fan.face_val
#print axioms EpsNets3D.Transversals.Records.Fan.ridge
#print axioms EpsNets3D.Transversals.Records.Fan.faces
#print axioms EpsNets3D.Transversals.Records.Fan.edges
#print axioms EpsNets3D.Transversals.Records.Fan.shadow
#print axioms EpsNets3D.Transversals.Records.Small.across
#print axioms EpsNets3D.Transversals.Records.Small.nb
#print axioms EpsNets3D.Transversals.Records.Small.step_sum
#print axioms EpsNets3D.Transversals.Records.Small.in_nb
#print axioms EpsNets3D.Transversals.Records.Small.rev
#print axioms EpsNets3D.Transversals.Records.Small.nself
#print axioms EpsNets3D.Transversals.Records.Small.pair_iff
#print axioms EpsNets3D.Transversals.Records.Small.links
#print axioms EpsNets3D.Transversals.Records.Small.degree_sum
#print axioms EpsNets3D.Transversals.Records.Small.near_across
#print axioms EpsNets3D.Transversals.Records.Small.under
#print axioms EpsNets3D.Transversals.Records.Small.level_up
#print axioms EpsNets3D.Transversals.Records.Small.unique_flat
#print axioms EpsNets3D.Transversals.Records.Small.tetra
#print axioms EpsNets3D.Transversals.Records.Small.Clique
#print axioms EpsNets3D.Transversals.Records.Small.Rim
#print axioms EpsNets3D.Transversals.Records.Small.Cap
#print axioms EpsNets3D.Transversals.Records.Small.Rim.walls
#print axioms EpsNets3D.Transversals.Records.Small.Rim.cut
#print axioms EpsNets3D.Transversals.Records.Small.Cap.other
#print axioms EpsNets3D.Transversals.Records.Small.Cap.ne
#print axioms EpsNets3D.Transversals.Records.Small.Cap.away
#print axioms EpsNets3D.Transversals.Records.Small.Cap.disjoint
#print axioms EpsNets3D.Transversals.Records.Small.Cap.move
#print axioms EpsNets3D.Transversals.Records.Small.Cap.block
#print axioms EpsNets3D.Transversals.Records.Small.Narrow
#print axioms EpsNets3D.Transversals.Records.Small.smallest
#print axioms EpsNets3D.Transversals.Records.Small.Cap.orient
#print axioms EpsNets3D.Transversals.Records.Small.Cap.triangle
#print axioms EpsNets3D.Transversals.Records.Small.Narrow.half
#print axioms EpsNets3D.Transversals.Records.Small.clique3
#print axioms EpsNets3D.Transversals.Records.Small.triple_card
#print axioms EpsNets3D.Transversals.Records.Small.common
#print axioms EpsNets3D.Transversals.Records.Small.MinFour
#print axioms EpsNets3D.Transversals.Records.Small.Cap.escape
#print axioms EpsNets3D.Transversals.Records.Small.Whole
#print axioms EpsNets3D.Transversals.Records.Small.Whole.two
#print axioms EpsNets3D.Transversals.Records.Small.Whole.clique
#print axioms EpsNets3D.Transversals.Records.Small.Loose
#print axioms EpsNets3D.Transversals.Records.Small.Has
#print axioms EpsNets3D.Transversals.Records.Small.Prev
#print axioms EpsNets3D.Transversals.Records.Small.far
#print axioms EpsNets3D.Transversals.Records.Small.in_far
#print axioms EpsNets3D.Transversals.Records.Small.far_size
#print axioms EpsNets3D.Transversals.Records.Small.loose_one
#print axioms EpsNets3D.Transversals.Records.Small.Loose.join
#print axioms EpsNets3D.Transversals.Records.Small.Loose.add
#print axioms EpsNets3D.Transversals.Records.Small.Has.take
#print axioms EpsNets3D.Transversals.Records.Small.first
#print axioms EpsNets3D.Transversals.Records.Small.lacks
#print axioms EpsNets3D.Transversals.Records.Small.all_edges
#print axioms EpsNets3D.Transversals.Records.Small.minimum
#print axioms EpsNets3D.Transversals.Records.Small.Cap.pick
#print axioms EpsNets3D.Transversals.Records.Small.separated
#print axioms EpsNets3D.Transversals.Records.Small.into
#print axioms EpsNets3D.Transversals.Records.Small.across_sum
#print axioms EpsNets3D.Transversals.Records.Small.missing
#print axioms EpsNets3D.Transversals.Records.Small.parts_deg
#print axioms EpsNets3D.Transversals.Records.Small.Whole.ring_deg
#print axioms EpsNets3D.Transversals.Records.Small.split_sum
#print axioms EpsNets3D.Transversals.Records.Small.Whole.total
#print axioms EpsNets3D.Transversals.Records.Small.far_swap
#print axioms EpsNets3D.Transversals.Records.Small.opposite_sum
#print axioms EpsNets3D.Transversals.Records.Small.Whole.four_low
#print axioms EpsNets3D.Transversals.Records.Small.Whole.four
#print axioms EpsNets3D.Transversals.Records.Small.regular_exception
#print axioms EpsNets3D.Transversals.Records.Small.Whole.no_four
#print axioms EpsNets3D.Transversals.Records.Small.onto_ring
#print axioms EpsNets3D.Transversals.Records.Small.Whole.six
#print axioms EpsNets3D.Transversals.Records.Small.Whole.at_least_two
#print axioms EpsNets3D.Transversals.Records.Small.Tight
#print axioms EpsNets3D.Transversals.Records.Small.Whole.tight
#print axioms EpsNets3D.Transversals.Records.Small.Pairing
#print axioms EpsNets3D.Transversals.Records.Small.Tight.pair
#print axioms EpsNets3D.Transversals.Records.Small.Pairing.symm
#print axioms EpsNets3D.Transversals.Records.Small.diamond
#print axioms EpsNets3D.Transversals.Records.Small.Whole.five
#print axioms EpsNets3D.Transversals.Records.Small.Whole.nine
#print axioms EpsNets3D.Transversals.Records.Small.critical
#print axioms EpsNets3D.Transversals.Records.Small.Exact
#print axioms EpsNets3D.Transversals.Records.Small.Exact.enough
#print axioms EpsNets3D.Transversals.Records.Small.exact_small
#print axioms EpsNets3D.Transversals.Records.Small.quarter
#print axioms EpsNets3D.Transversals.Records.Small.two_best
#print axioms EpsNets3D.Transversals.Records.Small.prune
#print axioms EpsNets3D.Transversals.Records.Small.price
#print axioms EpsNets3D.Transversals.Records.Small.split_price
#print axioms EpsNets3D.Transversals.Records.Small.start
#check EpsNets3D.Transversals.Records.Fan.euler
#check EpsNets3D.Transversals.Records.Fan.ridge
#check EpsNets3D.Transversals.Records.Fan.faces
#check EpsNets3D.Transversals.Records.Small.quarter
#check EpsNets3D.Transversals.Records.Small.prune
#check EpsNets3D.Transversals.Records.Small.start

#print axioms EpsNets3D.Transversals.Records.Stair.Gallery
#print axioms EpsNets3D.Transversals.Records.Stair.Gallery.upper
#print axioms EpsNets3D.Transversals.Records.Stair.Gallery.row
#print axioms EpsNets3D.Transversals.Records.Stair.Gallery.upper_size
#print axioms EpsNets3D.Transversals.Records.Stair.Gallery.unique
#print axioms EpsNets3D.Transversals.Records.Stair.Gallery.rises
#print axioms EpsNets3D.Transversals.Records.Stair.Gallery.flip
#print axioms EpsNets3D.Transversals.Records.Stair.Gallery.first
#print axioms EpsNets3D.Transversals.Records.Stair.FitsTile
#print axioms EpsNets3D.Transversals.Records.Stair.FreeCols
#print axioms EpsNets3D.Transversals.Records.Stair.Stress
#print axioms EpsNets3D.Transversals.Records.Stair.strip
#print axioms EpsNets3D.Transversals.Records.Stair.detect
#print axioms EpsNets3D.Transversals.Records.Stair.Gallery.last_eq
#print axioms EpsNets3D.Transversals.Records.Stair.Gallery.last_only
#print axioms EpsNets3D.Transversals.Records.Stair.Stress.linear
#print axioms EpsNets3D.Transversals.Records.Stair.proportional
#print axioms EpsNets3D.Transversals.Records.Stair.Stress.shift
#print axioms EpsNets3D.Transversals.Records.Stair.Stress.combo
#print axioms EpsNets3D.Transversals.Records.Stair.combine
#print axioms EpsNets3D.Transversals.Records.Stair.triangular
#print axioms EpsNets3D.Transversals.Records.Stair.Chart
#print axioms EpsNets3D.Transversals.Records.Stair.mono
#print axioms EpsNets3D.Transversals.Records.Stair.Chart.domain
#print axioms EpsNets3D.Transversals.Records.Stair.Chart.weight
#print axioms EpsNets3D.Transversals.Records.Stair.Chart.choose
#print axioms EpsNets3D.Transversals.Records.Stair.Chart.balance
#print axioms EpsNets3D.Transversals.Records.Stair.Chart.stress
#print axioms EpsNets3D.Transversals.Records.Stair.Chart.top
#print axioms EpsNets3D.Transversals.Records.Stair.Stress.pass
#print axioms EpsNets3D.Transversals.Records.Stair.Chart.volume
#print axioms EpsNets3D.Transversals.Records.Stair.rootPart
#print axioms EpsNets3D.Transversals.Records.Stair.double_inj
#print axioms EpsNets3D.Transversals.Records.Stair.root_double
#print axioms EpsNets3D.Transversals.Records.Stair.root_eq
#print axioms EpsNets3D.Transversals.Records.Stair.root_odd
#print axioms EpsNets3D.Transversals.Records.Stair.counts
#print axioms EpsNets3D.Transversals.Records.Stair.count_size
#print axioms EpsNets3D.Transversals.Records.Stair.list_counts
#print axioms EpsNets3D.Transversals.Records.Stair.split_counts
#print axioms EpsNets3D.Transversals.Records.Stair.sqsum
#print axioms EpsNets3D.Transversals.Records.Stair.diagonal
#print axioms EpsNets3D.Transversals.Records.Stair.root_balance
#print axioms EpsNets3D.Transversals.Records.Stair.counts_sum
#print axioms EpsNets3D.Transversals.Records.Stair.weight
#print axioms EpsNets3D.Transversals.Records.Stair.transform
#print axioms EpsNets3D.Transversals.Records.Stair.split_row
#print axioms EpsNets3D.Transversals.Records.Stair.drop_size
#print axioms EpsNets3D.Transversals.Records.Stair.transformed
#print axioms EpsNets3D.Transversals.Records.Stair.Fresh
#print axioms EpsNets3D.Transversals.Records.Stair.extend
#print axioms EpsNets3D.Transversals.Records.Stair.square_test
#print axioms EpsNets3D.Transversals.Records.Stair.square_expand
#print axioms EpsNets3D.Transversals.Records.Stair.extended
#print axioms EpsNets3D.Transversals.Records.Stair.pullback
#print axioms EpsNets3D.Transversals.Records.Stair.Gallery.pair
#print axioms EpsNets3D.Transversals.Records.Stair.nondegenerate
#print axioms EpsNets3D.Transversals.Records.Stair.zero_ext
#print axioms EpsNets3D.Transversals.Records.Stair.row_bound
#print axioms EpsNets3D.Transversals.Records.Stair.Polys
#print axioms EpsNets3D.Transversals.Records.Stair.Frac
#print axioms EpsNets3D.Transversals.Records.Stair.two_of_map
#print axioms EpsNets3D.Transversals.Records.Stair.polys_two
#print axioms EpsNets3D.Transversals.Records.Stair.frac_two
#print axioms EpsNets3D.Transversals.Records.Stair.word
#print axioms EpsNets3D.Transversals.Records.Stair.off_deriv
#print axioms EpsNets3D.Transversals.Records.Stair.peel_row
#print axioms EpsNets3D.Transversals.Records.Stair.isolate
#print axioms EpsNets3D.Transversals.Records.Stair.entry
#print axioms EpsNets3D.Transversals.Records.Stair.independent_words
#print axioms EpsNets3D.Transversals.Records.Stair.Ground
#print axioms EpsNets3D.Transversals.Records.Stair.generic
#print axioms EpsNets3D.Transversals.Records.Stair.extra
#print axioms EpsNets3D.Transversals.Records.Stair.anchor
#print axioms EpsNets3D.Transversals.Records.Stair.generic_fresh
#print axioms EpsNets3D.Transversals.Records.Stair.mat
#print axioms EpsNets3D.Transversals.Records.Stair.mat_unit
#print axioms EpsNets3D.Transversals.Records.Stair.enum
#print axioms EpsNets3D.Transversals.Records.Stair.columns
#print axioms EpsNets3D.Transversals.Records.Stair.gen_inj
#print axioms EpsNets3D.Transversals.Records.Stair.generic_free
#print axioms EpsNets3D.Transversals.Records.Stair.nonzero_coeff
#print axioms EpsNets3D.Transversals.Records.Stair.chart_vector
#print axioms EpsNets3D.Transversals.Records.Stair.increasing
#check EpsNets3D.Transversals.Records.Stair.detect
#check EpsNets3D.Transversals.Records.Stair.transformed
#check EpsNets3D.Transversals.Records.Stair.increasing

#print axioms EpsNets3D.Transversals.Records.Gale.Apart
#print axioms EpsNets3D.Transversals.Records.Gale.Rep
#print axioms EpsNets3D.Transversals.Records.Gale.positive
#print axioms EpsNets3D.Transversals.Records.Gale.Mix
#print axioms EpsNets3D.Transversals.Records.Gale.Base
#print axioms EpsNets3D.Transversals.Records.Gale.Bases
#print axioms EpsNets3D.Transversals.Records.Gale.Rep.total
#print axioms EpsNets3D.Transversals.Records.Gale.Mix.in_pos
#print axioms EpsNets3D.Transversals.Records.Gale.Mix.off
#print axioms EpsNets3D.Transversals.Records.Gale.Mix.eval_sum
#print axioms EpsNets3D.Transversals.Records.Gale.Mix.lower
#print axioms EpsNets3D.Transversals.Records.Gale.Mix.compare
#print axioms EpsNets3D.Transversals.Records.Gale.Inside
#print axioms EpsNets3D.Transversals.Records.Gale.Inside.hull
#print axioms EpsNets3D.Transversals.Records.Gale.make_mix
#print axioms EpsNets3D.Transversals.Records.Gale.inside_iff
#print axioms EpsNets3D.Transversals.Records.Gale.eval_sum
#print axioms EpsNets3D.Transversals.Records.Gale.four_test
#print axioms EpsNets3D.Transversals.Records.Gale.bary
#print axioms EpsNets3D.Transversals.Records.Gale.agree_on
#print axioms EpsNets3D.Transversals.Records.Gale.line
#print axioms EpsNets3D.Transversals.Records.Gale.line_rep
#print axioms EpsNets3D.Transversals.Records.Gale.slide
#print axioms EpsNets3D.Transversals.Records.Gale.stops
#print axioms EpsNets3D.Transversals.Records.Gale.stop_max
#print axioms EpsNets3D.Transversals.Records.Gale.shift_mix
#print axioms EpsNets3D.Transversals.Records.Gale.exchanged
#print axioms EpsNets3D.Transversals.Records.Gale.inserted
#print axioms EpsNets3D.Transversals.Records.Gale.on_line
#print axioms EpsNets3D.Transversals.Records.Gale.exchange
#print axioms EpsNets3D.Transversals.Records.Gale.separate_linear
#print axioms EpsNets3D.Transversals.Records.Gale.weights
#print axioms EpsNets3D.Transversals.Records.Gale.mix
#print axioms EpsNets3D.Transversals.Records.Gale.price
#print axioms EpsNets3D.Transversals.Records.Gale.cost
#print axioms EpsNets3D.Transversals.Records.Gale.objective
#print axioms EpsNets3D.Transversals.Records.Gale.rankCost
#print axioms EpsNets3D.Transversals.Records.Gale.rank_lt
#print axioms EpsNets3D.Transversals.Records.Gale.interp
#print axioms EpsNets3D.Transversals.Records.Gale.interp_price
#print axioms EpsNets3D.Transversals.Records.Gale.levels
#print axioms EpsNets3D.Transversals.Records.Gale.other_iff
#print axioms EpsNets3D.Transversals.Records.Gale.partition
#print axioms EpsNets3D.Transversals.Records.Gale.face_test
#print axioms EpsNets3D.Transversals.Records.Prefix.Poly
#print axioms EpsNets3D.Transversals.Records.Prefix.Y
#print axioms EpsNets3D.Transversals.Records.Prefix.acc
#print axioms EpsNets3D.Transversals.Records.Prefix.plain
#print axioms EpsNets3D.Transversals.Records.Prefix.step
#print axioms EpsNets3D.Transversals.Records.Prefix.cancel
#print axioms EpsNets3D.Transversals.Records.Prefix.cancel_pow
#print axioms EpsNets3D.Transversals.Records.Prefix.later
#print axioms EpsNets3D.Transversals.Records.Prefix.at_most
#print axioms EpsNets3D.Transversals.Records.Prefix.all_weight
#print axioms EpsNets3D.Transversals.Records.Prefix.linear_weight
#print axioms EpsNets3D.Transversals.Records.Prefix.cap_identity
#print axioms EpsNets3D.Transversals.Records.Prefix.chance
#print axioms EpsNets3D.Transversals.Records.Prefix.pay
#print axioms EpsNets3D.Transversals.Records.Prefix.full
#print axioms EpsNets3D.Transversals.Records.Prefix.intervals
#print axioms EpsNets3D.Transversals.Records.Prefix.interval_sum
#print axioms EpsNets3D.Transversals.Records.Prefix.pay_zero
#print axioms EpsNets3D.Transversals.Records.Prefix.retained
#print axioms EpsNets3D.Transversals.Records.Prefix.cost
#print axioms EpsNets3D.Transversals.Records.Prefix.filtered
#print axioms EpsNets3D.Transversals.Records.Prefix.event
#print axioms EpsNets3D.Transversals.Records.Prefix.sides_average
#print axioms EpsNets3D.Transversals.Records.Prefix.boundary
#print axioms EpsNets3D.Transversals.Records.Prefix.above_disjoint
#print axioms EpsNets3D.Transversals.Records.Prefix.below_disjoint
#print axioms EpsNets3D.Transversals.Records.Prefix.boundary_avg
#print axioms EpsNets3D.Transversals.Records.Prefix.project
#print axioms EpsNets3D.Transversals.Records.Prefix.restrict
#print axioms EpsNets3D.Transversals.Records.Prefix.project_sub
#print axioms EpsNets3D.Transversals.Records.Prefix.project_size
#print axioms EpsNets3D.Transversals.Records.Prefix.in_project
#print axioms EpsNets3D.Transversals.Records.Prefix.in_restrict
#print axioms EpsNets3D.Transversals.Records.Prefix.back
#print axioms EpsNets3D.Transversals.Records.Prefix.proj_support
#print axioms EpsNets3D.Transversals.Records.Prefix.embed
#print axioms EpsNets3D.Transversals.Records.Prefix.part_surj
#print axioms EpsNets3D.Transversals.Records.Prefix.triple_unique
#print axioms EpsNets3D.Transversals.Records.Prefix.align
#print axioms EpsNets3D.Transversals.Records.Prefix.aligned
#print axioms EpsNets3D.Transversals.Records.Prefix.empty_here
#print axioms EpsNets3D.Transversals.Records.Prefix.matched
#print axioms EpsNets3D.Transversals.Records.Prefix.aligned_sum
#print axioms EpsNets3D.Transversals.Records.Prefix.vertices_three
#print axioms EpsNets3D.Transversals.Records.Prefix.top_count
#print axioms EpsNets3D.Transversals.Records.Prefix.boundary_count
#print axioms EpsNets3D.Transversals.Records.Prefix.missed
#print axioms EpsNets3D.Transversals.Records.Prefix.true_count
#print axioms EpsNets3D.Transversals.Records.Prefix.removed_general
#print axioms EpsNets3D.Transversals.Records.Prefix.removed_inside
#print axioms EpsNets3D.Transversals.Records.Prefix.project_iff
#print axioms EpsNets3D.Transversals.Records.Prefix.Fiber
#print axioms EpsNets3D.Transversals.Records.Prefix.covered
#print axioms EpsNets3D.Transversals.Records.Prefix.image_le
#print axioms EpsNets3D.Transversals.Records.Prefix.one_tile
#print axioms EpsNets3D.Transversals.Records.Prefix.invisible_one
#print axioms EpsNets3D.Transversals.Records.Prefix.row_coeff
#print axioms EpsNets3D.Transversals.Records.Prefix.monotone_loss
#print axioms EpsNets3D.Transversals.Records.Prefix.miss_nonnegative
#print axioms EpsNets3D.Transversals.Records.Prefix.shallow
#check EpsNets3D.Transversals.Records.Gale.exchange
#check EpsNets3D.Transversals.Records.Gale.partition
#check EpsNets3D.Transversals.Records.Prefix.shallow

#print axioms EpsNets3D.Transversals.Records.Atlas.Plane
#print axioms EpsNets3D.Transversals.Records.Atlas.Axes
#print axioms EpsNets3D.Transversals.Records.Atlas.Plane4
#print axioms EpsNets3D.Transversals.Records.Atlas.north
#print axioms EpsNets3D.Transversals.Records.Atlas.frame
#print axioms EpsNets3D.Transversals.Records.Atlas.lift
#print axioms EpsNets3D.Transversals.Records.Atlas.radius
#print axioms EpsNets3D.Transversals.Records.Atlas.proj
#print axioms EpsNets3D.Transversals.Records.Atlas.outside
#print axioms EpsNets3D.Transversals.Records.Atlas.chart_eq
#print axioms EpsNets3D.Transversals.Records.Atlas.right
#print axioms EpsNets3D.Transversals.Records.Atlas.proj_cont
#print axioms EpsNets3D.Transversals.Records.Atlas.lift_cont
#print axioms EpsNets3D.Transversals.Records.Atlas.region
#print axioms EpsNets3D.Transversals.Records.Atlas.district
#print axioms EpsNets3D.Transversals.Records.Atlas.convex_region
#print axioms EpsNets3D.Transversals.Records.Atlas.open_region
#print axioms EpsNets3D.Transversals.Records.Atlas.apart
#print axioms EpsNets3D.Transversals.Records.Atlas.region_density
#print axioms EpsNets3D.Transversals.Records.Atlas.visible
#print axioms EpsNets3D.Transversals.Records.Atlas.image
#print axioms EpsNets3D.Transversals.Records.Atlas.boundary
#print axioms EpsNets3D.Transversals.Records.Atlas.choose_pole
#print axioms EpsNets3D.Transversals.Records.Atlas.clear
#print axioms EpsNets3D.Transversals.Records.Atlas.color
#print axioms EpsNets3D.Transversals.Records.Atlas.whole
#print axioms EpsNets3D.Transversals.Records.Atlas.paint
#print axioms EpsNets3D.Transversals.Records.Atlas.prune
#print axioms EpsNets3D.Transversals.Records.Large.slice
#print axioms EpsNets3D.Transversals.Records.Large.solvable
#print axioms EpsNets3D.Transversals.Records.Large.trim
#print axioms EpsNets3D.Transversals.Records.Large.few
#print axioms EpsNets3D.Transversals.Records.Large.useful_one
#print axioms EpsNets3D.Transversals.Records.Large.paid_zero
#print axioms EpsNets3D.Transversals.Records.Large.paid_nn
#print axioms EpsNets3D.Transversals.Records.Large.paid_budget
#print axioms EpsNets3D.Transversals.Records.Large.copy_price
#print axioms EpsNets3D.Transversals.Records.Large.low_hull
#print axioms EpsNets3D.Transversals.Records.Large.first_draws
#print axioms EpsNets3D.Transversals.Records.Large.beginning
#print axioms EpsNets3D.Transversals.Records.Large.wt
#print axioms EpsNets3D.Transversals.Records.Large.mix
#print axioms EpsNets3D.Transversals.Records.Large.jet
#print axioms EpsNets3D.Transversals.Records.Large.wt_nn
#print axioms EpsNets3D.Transversals.Records.Large.mix_le
#print axioms EpsNets3D.Transversals.Records.Large.mix_add
#print axioms EpsNets3D.Transversals.Records.Large.mix_scale
#print axioms EpsNets3D.Transversals.Records.Large.mix_const
#print axioms EpsNets3D.Transversals.Records.Large.wt_step
#print axioms EpsNets3D.Transversals.Records.Large.mix_shift
#print axioms EpsNets3D.Transversals.Records.Large.mix_longer
#print axioms EpsNets3D.Transversals.Records.Large.mix_budget
#print axioms EpsNets3D.Transversals.Records.Large.jet_zero
#print axioms EpsNets3D.Transversals.Records.Large.jet_eq
#print axioms EpsNets3D.Transversals.Records.Large.mix_jet
#print axioms EpsNets3D.Transversals.Records.Large.twins
#print axioms EpsNets3D.Transversals.Records.Large.twins_ct
#print axioms EpsNets3D.Transversals.Records.Large.twins_le
#print axioms EpsNets3D.Transversals.Records.Large.twins_add
#print axioms EpsNets3D.Transversals.Records.Large.twins_scale
#print axioms EpsNets3D.Transversals.Records.Large.twins_const
#print axioms EpsNets3D.Transversals.Records.Large.mix_twins_le
#print axioms EpsNets3D.Transversals.Records.Large.chargeAt
#print axioms EpsNets3D.Transversals.Records.Large.fund
#print axioms EpsNets3D.Transversals.Records.Large.hull_eq
#print axioms EpsNets3D.Transversals.Records.Large.step_charge
#print axioms EpsNets3D.Transversals.Records.Large.init_eq
#print axioms EpsNets3D.Transversals.Records.Large.mix_charge
#print axioms EpsNets3D.Transversals.Records.Large.cost
#print axioms EpsNets3D.Transversals.Records.Large.use
#print axioms EpsNets3D.Transversals.Records.Large.mix_init
#print axioms EpsNets3D.Transversals.Records.Large.launch
#print axioms EpsNets3D.Transversals.Records.Large.mix_ct
#print axioms EpsNets3D.Transversals.Records.Large.use_ct
#print axioms EpsNets3D.Transversals.Records.Large.use_nn
#print axioms EpsNets3D.Transversals.Records.Large.changeAt
#print axioms EpsNets3D.Transversals.Records.Large.wt_deriv
#print axioms EpsNets3D.Transversals.Records.Large.cost_deriv
#print axioms EpsNets3D.Transversals.Records.Large.growth
#print axioms EpsNets3D.Transversals.Records.Large.increase
#print axioms EpsNets3D.Transversals.Records.Large.partial_falls
#print axioms EpsNets3D.Transversals.Records.Large.lower
#print axioms EpsNets3D.Transversals.Records.Large.partial_bound
#print axioms EpsNets3D.Transversals.Records.Large.close
#print axioms EpsNets3D.Transversals.Records.Large.haze
#print axioms EpsNets3D.Transversals.Records.Large.density_nn
#print axioms EpsNets3D.Transversals.Records.Large.density_shift
#print axioms EpsNets3D.Transversals.Records.Large.jet_nn
#print axioms EpsNets3D.Transversals.Records.Large.mix_density
#print axioms EpsNets3D.Transversals.Records.Large.bulk_le
#print axioms EpsNets3D.Transversals.Records.Large.arm
#print axioms EpsNets3D.Transversals.Records.Large.bend
#print axioms EpsNets3D.Transversals.Records.Large.profileAt
#print axioms EpsNets3D.Transversals.Records.Large.terms
#print axioms EpsNets3D.Transversals.Records.Large.terms_eq
#print axioms EpsNets3D.Transversals.Records.Large.terms_ct
#print axioms EpsNets3D.Transversals.Records.Large.profile_ct
#print axioms EpsNets3D.Transversals.Records.Large.limbs
#print axioms EpsNets3D.Transversals.Records.Large.terms_nn
#print axioms EpsNets3D.Transversals.Records.Large.mix_terms
#print axioms EpsNets3D.Transversals.Records.Large.tiny
#print axioms EpsNets3D.Transversals.Records.Large.tiny_mix
#print axioms EpsNets3D.Transversals.Records.Large.Traces
#print axioms EpsNets3D.Transversals.Records.Large.anchor
#print axioms EpsNets3D.Transversals.Records.Large.damp
#print axioms EpsNets3D.Transversals.Records.Large.zoom
#print axioms EpsNets3D.Transversals.Records.Large.zoom_zero
#print axioms EpsNets3D.Transversals.Records.Large.zoom_one
#print axioms EpsNets3D.Transversals.Records.Large.zoom_wedge
#print axioms EpsNets3D.Transversals.Records.Large.zoom_profile
#print axioms EpsNets3D.Transversals.Records.Large.contained
#print axioms EpsNets3D.Transversals.Records.Large.zoom_haze
#print axioms EpsNets3D.Transversals.Records.Large.mean
#print axioms EpsNets3D.Transversals.Records.Large.crest
#print axioms EpsNets3D.Transversals.Records.Large.zoom_fund
#print axioms EpsNets3D.Transversals.Records.Large.Setup
#print axioms EpsNets3D.Transversals.Records.Large.small
#print axioms EpsNets3D.Transversals.Records.Large.traceFee
#print axioms EpsNets3D.Transversals.Records.Large.bill
#print axioms EpsNets3D.Transversals.Records.Large.scaled
#print axioms EpsNets3D.Transversals.Records.Large.Window
#print axioms EpsNets3D.Transversals.Records.Large.probe
#print axioms EpsNets3D.Transversals.Records.Large.ConvexTable
#print axioms EpsNets3D.Transversals.Records.Large.seen_spatial
#print axioms EpsNets3D.Transversals.Records.Large.normal
#print axioms EpsNets3D.Transversals.Records.Large.tangents
#print axioms EpsNets3D.Transversals.Records.Large.nearby
#print axioms EpsNets3D.Transversals.Records.Large.separate_copies
#print axioms EpsNets3D.Transversals.Records.Large.single
#print axioms EpsNets3D.Transversals.Records.Large.general_extreme
#print axioms EpsNets3D.Transversals.Records.Large.cloud
#print axioms EpsNets3D.Transversals.Records.Large.height_convex
#print axioms EpsNets3D.Transversals.Records.Large.Uniform
#print axioms EpsNets3D.Transversals.Records.Large.convex_power
#print axioms EpsNets3D.Transversals.Records.Large.polynomial
#print axioms EpsNets3D.Transversals.Records.Large.uniform
#print axioms EpsNets3D.Transversals.Records.Large.integral_model
#print axioms EpsNets3D.Transversals.Records.Large.inputs
#print axioms EpsNets3D.Transversals.Records.Large.arbitrary
#print axioms EpsNets3D.Transversals.Records.Large.extreme
#check EpsNets3D.Transversals.Records.Atlas.Plane4
#check EpsNets3D.Transversals.Records.Atlas.prune
#check EpsNets3D.Transversals.Records.Large.close
#check EpsNets3D.Transversals.Records.Large.arbitrary
#check EpsNets3D.Transversals.Records.Large.extreme

#print axioms EpsNets3D.Transversals.Records.Large.extreme_step
#print axioms EpsNets3D.Transversals.Records.Large.convex_init
#print axioms EpsNets3D.Transversals.Records.Large.capA
#print axioms EpsNets3D.Transversals.Records.Large.capB
#print axioms EpsNets3D.Transversals.Records.Large.remnant
#print axioms EpsNets3D.Transversals.Records.Large.zero_deriv
#print axioms EpsNets3D.Transversals.Records.Large.first_deriv
#print axioms EpsNets3D.Transversals.Records.Large.remnant_deriv
#print axioms EpsNets3D.Transversals.Records.Large.remnant_nn
#print axioms EpsNets3D.Transversals.Records.Large.full_cost
#print axioms EpsNets3D.Transversals.Records.Large.haze_le
#print axioms EpsNets3D.Transversals.Records.Large.allowance
#print axioms EpsNets3D.Transversals.Records.Large.convex_fee
#print axioms EpsNets3D.Transversals.Records.Large.detect
#print axioms EpsNets3D.Transversals.Records.Large.convex_use
#print axioms EpsNets3D.Transversals.Records.Large.fees
#print axioms EpsNets3D.Transversals.Records.Large.capB_deriv
#print axioms EpsNets3D.Transversals.Records.Large.convex_cost
#print axioms EpsNets3D.Transversals.Records.Large.convex_total
#print axioms EpsNets3D.Transversals.Records.Large.decreasing
#print axioms EpsNets3D.Transversals.Records.Large.taylor
#print axioms EpsNets3D.Transversals.Records.Large.first_exp
#print axioms EpsNets3D.Transversals.Records.Large.later_exp
#print axioms EpsNets3D.Transversals.Records.Large.five_exp
#print axioms EpsNets3D.Transversals.Records.Large.weak_exp
#print axioms EpsNets3D.Transversals.Records.Large.sum_prices
#print axioms EpsNets3D.Transversals.Records.Large.convex_bound
#print axioms EpsNets3D.Transversals.Records.Large.weighted_convex
#print axioms EpsNets3D.Transversals.Records.Large.Disks
#print axioms EpsNets3D.Transversals.Records.Large.coordinates
#print axioms EpsNets3D.Transversals.Records.Large.liftDisk
#print axioms EpsNets3D.Transversals.Records.Large.tangent
#print axioms EpsNets3D.Transversals.Records.Large.disk_eval
#print axioms EpsNets3D.Transversals.Records.Large.disk_model
#print axioms EpsNets3D.Transversals.Records.Large.weighted_disks
#print axioms EpsNets3D.Transversals.Records.Large.compression
#print axioms EpsNets3D.Transversals.Records.Large.finite_opt
#print axioms EpsNets3D.Transversals.Records.Large.convex_all
#print axioms EpsNets3D.Transversals.Records.Large.disks_all
#check EpsNets3D.Transversals.Records.Large.weighted_convex
#check EpsNets3D.Transversals.Records.Large.weighted_disks
#check EpsNets3D.Transversals.Records.Large.disks_all

#print axioms EpsNets3D.Transversals.Records.Large.price
#print axioms EpsNets3D.Transversals.Records.Large.panel
#print axioms EpsNets3D.Transversals.Records.Large.panel_ct
#print axioms EpsNets3D.Transversals.Records.Large.outside_left
#print axioms EpsNets3D.Transversals.Records.Large.outside_right
#print axioms EpsNets3D.Transversals.Records.Large.area_full
#print axioms EpsNets3D.Transversals.Records.Large.Valid
#print axioms EpsNets3D.Transversals.Records.Large.properties
#print axioms EpsNets3D.Transversals.Records.Large.window_of
#print axioms EpsNets3D.Transversals.Records.Large.startL
#print axioms EpsNets3D.Transversals.Records.Large.splitL
#print axioms EpsNets3D.Transversals.Records.Large.row0
#print axioms EpsNets3D.Transversals.Records.Large.f0
#print axioms EpsNets3D.Transversals.Records.Large.window0
#print axioms EpsNets3D.Transversals.Records.Large.row1
#print axioms EpsNets3D.Transversals.Records.Large.f1
#print axioms EpsNets3D.Transversals.Records.Large.window1
#print axioms EpsNets3D.Transversals.Records.Large.row2
#print axioms EpsNets3D.Transversals.Records.Large.f2
#print axioms EpsNets3D.Transversals.Records.Large.window2
#print axioms EpsNets3D.Transversals.Records.Large.halfGate
#print axioms EpsNets3D.Transversals.Records.Large.acode
#print axioms EpsNets3D.Transversals.Records.Large.bcode
#print axioms EpsNets3D.Transversals.Records.Large.pcost
#print axioms EpsNets3D.Transversals.Records.Large.codeA
#print axioms EpsNets3D.Transversals.Records.Large.codeB
#print axioms EpsNets3D.Transversals.Records.Large.tailCode
#print axioms EpsNets3D.Transversals.Records.Large.cCode
#print axioms EpsNets3D.Transversals.Records.Large.dCode
#print axioms EpsNets3D.Transversals.Records.Large.leadCode
#print axioms EpsNets3D.Transversals.Records.Large.restCode
#print axioms EpsNets3D.Transversals.Records.Large.polyExp
#print axioms EpsNets3D.Transversals.Records.Large.hiCode
#print axioms EpsNets3D.Transversals.Records.Large.loCode
#print axioms EpsNets3D.Transversals.Records.Large.levels
#print axioms EpsNets3D.Transversals.Records.Large.level
#print axioms EpsNets3D.Transversals.Records.Large.high
#print axioms EpsNets3D.Transversals.Records.Large.bridge
#print axioms EpsNets3D.Transversals.Records.Large.difference
#print axioms EpsNets3D.Transversals.Records.Large.accepted
#print axioms EpsNets3D.Transversals.Records.Large.all_accepted
#print axioms EpsNets3D.Transversals.Records.Large.coeff_bound
#print axioms EpsNets3D.Transversals.Records.Large.gateX_here
#print axioms EpsNets3D.Transversals.Records.Large.bisect
#print axioms EpsNets3D.Transversals.Records.Large.local_tent
#print axioms EpsNets3D.Transversals.Records.Large.panel_values
#print axioms EpsNets3D.Transversals.Records.Large.tailP
#print axioms EpsNets3D.Transversals.Records.Large.lead
#print axioms EpsNets3D.Transversals.Records.Large.rest
#print axioms EpsNets3D.Transversals.Records.Large.val_tail
#print axioms EpsNets3D.Transversals.Records.Large.val_c
#print axioms EpsNets3D.Transversals.Records.Large.val_d
#print axioms EpsNets3D.Transversals.Records.Large.cell_data
#print axioms EpsNets3D.Transversals.Records.Large.poly_val
#print axioms EpsNets3D.Transversals.Records.Large.lower_exp
#print axioms EpsNets3D.Transversals.Records.Large.upper_exp
#print axioms EpsNets3D.Transversals.Records.Large.part
#print axioms EpsNets3D.Transversals.Records.Large.tailAt
#print axioms EpsNets3D.Transversals.Records.Large.target
#print axioms EpsNets3D.Transversals.Records.Large.start_pos
#print axioms EpsNets3D.Transversals.Records.Large.start_le
#print axioms EpsNets3D.Transversals.Records.Large.split_pos
#print axioms EpsNets3D.Transversals.Records.Large.parts_nn
#print axioms EpsNets3D.Transversals.Records.Large.tail_nn
#print axioms EpsNets3D.Transversals.Records.Large.lead_nn
#print axioms EpsNets3D.Transversals.Records.Large.formula
#print axioms EpsNets3D.Transversals.Records.Large.link
#print axioms EpsNets3D.Transversals.Records.Large.bridge_val
#print axioms EpsNets3D.Transversals.Records.Large.local_proof
#print axioms EpsNets3D.Transversals.Records.Large.zero_proof
#print axioms EpsNets3D.Transversals.Records.Large.far
#print axioms EpsNets3D.Transversals.Records.Large.large_part
#print axioms EpsNets3D.Transversals.Records.Large.far_charge
#print axioms EpsNets3D.Transversals.Records.Large.far_tail
#print axioms EpsNets3D.Transversals.Records.Large.ninth_power
#print axioms EpsNets3D.Transversals.Records.Large.early_decay
#print axioms EpsNets3D.Transversals.Records.Large.late_decay
#print axioms EpsNets3D.Transversals.Records.Large.high_end
#print axioms EpsNets3D.Transversals.Records.Large.far_target
#print axioms EpsNets3D.Transversals.Records.Large.ramp
#print axioms EpsNets3D.Transversals.Records.Large.roof
#print axioms EpsNets3D.Transversals.Records.Large.high_le
#print axioms EpsNets3D.Transversals.Records.Large.roof_ct
#print axioms EpsNets3D.Transversals.Records.Large.roof_nn
#print axioms EpsNets3D.Transversals.Records.Large.roof_down
#print axioms EpsNets3D.Transversals.Records.Large.ramp_zero
#print axioms EpsNets3D.Transversals.Records.Large.ramp_step
#print axioms EpsNets3D.Transversals.Records.Large.cell_exists
#print axioms EpsNets3D.Transversals.Records.Large.on_cell
#print axioms EpsNets3D.Transversals.Records.Large.past
#print axioms EpsNets3D.Transversals.Records.Large.dominated
#print axioms EpsNets3D.Transversals.Records.Large.at_node
#print axioms EpsNets3D.Transversals.Records.Large.firstBill
#print axioms EpsNets3D.Transversals.Records.Large.secondBill
#print axioms EpsNets3D.Transversals.Records.Large.cell_integral
#print axioms EpsNets3D.Transversals.Records.Large.cell_one
#print axioms EpsNets3D.Transversals.Records.Large.cell_two
#print axioms EpsNets3D.Transversals.Records.Large.cell_sum
#print axioms EpsNets3D.Transversals.Records.Large.first_exact
#print axioms EpsNets3D.Transversals.Records.Large.second_exact
#print axioms EpsNets3D.Transversals.Records.Large.big_exact
#print axioms EpsNets3D.Transversals.Records.Large.one_small
#print axioms EpsNets3D.Transversals.Records.Large.two_big
#print axioms EpsNets3D.Transversals.Records.Large.large_node
#print axioms EpsNets3D.Transversals.Records.Large.one_far
#print axioms EpsNets3D.Transversals.Records.Large.one_bound
#print axioms EpsNets3D.Transversals.Records.Large.two_bound
#print axioms EpsNets3D.Transversals.Records.Large.large_bound
#print axioms EpsNets3D.Transversals.Records.Large.half_mass
#print axioms EpsNets3D.Transversals.Records.Large.clipped
#print axioms EpsNets3D.Transversals.Records.Large.clipped_zero
#print axioms EpsNets3D.Transversals.Records.Large.clipped_area
#print axioms EpsNets3D.Transversals.Records.Large.twins_bound
#print axioms EpsNets3D.Transversals.Records.Large.roof_change
#print axioms EpsNets3D.Transversals.Records.Large.roof_bound
#print axioms EpsNets3D.Transversals.Records.Large.avg_ct
#print axioms EpsNets3D.Transversals.Records.Large.avg_swap
#print axioms EpsNets3D.Transversals.Records.Large.evalPair
#print axioms EpsNets3D.Transversals.Records.Large.evalPair_ct
#print axioms EpsNets3D.Transversals.Records.Large.mean_ct
#print axioms EpsNets3D.Transversals.Records.Large.mean_swap
#print axioms EpsNets3D.Transversals.Records.Large.mean_add
#print axioms EpsNets3D.Transversals.Records.Large.mean_scale
#print axioms EpsNets3D.Transversals.Records.Large.mean_le
#print axioms EpsNets3D.Transversals.Records.Large.stream
#print axioms EpsNets3D.Transversals.Records.Large.streamSum
#print axioms EpsNets3D.Transversals.Records.Large.stream_ct
#print axioms EpsNets3D.Transversals.Records.Large.total_ct
#print axioms EpsNets3D.Transversals.Records.Large.part_deriv
#print axioms EpsNets3D.Transversals.Records.Large.tail_deriv
#print axioms EpsNets3D.Transversals.Records.Large.evaluate_total
#print axioms EpsNets3D.Transversals.Records.Large.slab
#print axioms EpsNets3D.Transversals.Records.Large.slab_to_roof
#print axioms EpsNets3D.Transversals.Records.Large.slab_mean
#print axioms EpsNets3D.Transversals.Records.Large.slab_ct
#print axioms EpsNets3D.Transversals.Records.Large.rate
#print axioms EpsNets3D.Transversals.Records.Large.haze_cap
#print axioms EpsNets3D.Transversals.Records.Large.fixed_cap
#print axioms EpsNets3D.Transversals.Records.Large.pay_rate
#print axioms EpsNets3D.Transversals.Records.Large.pay_total
#print axioms EpsNets3D.Transversals.Records.Large.head_rate
#print axioms EpsNets3D.Transversals.Records.Large.middle_rate
#print axioms EpsNets3D.Transversals.Records.Large.last_rate
#print axioms EpsNets3D.Transversals.Records.Large.small_square
#print axioms EpsNets3D.Transversals.Records.Large.small_price
#print axioms EpsNets3D.Transversals.Records.Large.initial_bill
#print axioms EpsNets3D.Transversals.Records.Large.sum_rate
#print axioms EpsNets3D.Transversals.Records.Large.small_total
#print axioms EpsNets3D.Transversals.Records.Large.full_bill
#print axioms EpsNets3D.Transversals.Records.Large.general_bound
#print axioms EpsNets3D.Transversals.Records.Large.weighted_general
#print axioms EpsNets3D.Transversals.Records.Large.Halfspaces
#print axioms EpsNets3D.Transversals.Records.Large.strict_on_sites
#print axioms EpsNets3D.Transversals.Records.Large.slice_opt
#print axioms EpsNets3D.Transversals.Records.Large.small_all
#print axioms EpsNets3D.Transversals.Records.Large.general_all
#print axioms EpsNets3D.Transversals.Records.Large.halfspace_bounds
#check EpsNets3D.Transversals.Records.Large.all_accepted
#check EpsNets3D.Transversals.Records.Large.dominated
#check EpsNets3D.Transversals.Records.Large.roof_bound
#check EpsNets3D.Transversals.Records.Large.general_bound
#check EpsNets3D.Transversals.Records.Large.small_all
#check EpsNets3D.Transversals.Records.Large.halfspace_bounds

#print axioms EpsNets3D.Transversals.Records.PairDepth.Exposed
#print axioms EpsNets3D.Transversals.Records.PairDepth.swap
#print axioms EpsNets3D.Transversals.Records.PairDepth.more
#print axioms EpsNets3D.Transversals.Records.PairDepth.avoid
#print axioms EpsNets3D.Transversals.Records.PairDepth.joint
#print axioms EpsNets3D.Transversals.Records.PairDepth.rent
#print axioms EpsNets3D.Transversals.Records.PairDepth.layer_nn
#print axioms EpsNets3D.Transversals.Records.PairDepth.rent_eq
#print axioms EpsNets3D.Transversals.Records.PairDepth.joint_bound
#print axioms EpsNets3D.Transversals.Records.PairDepth.rent_nn
#print axioms EpsNets3D.Transversals.Records.PairDepth.D
#print axioms EpsNets3D.Transversals.Records.PairDepth.partners
#print axioms EpsNets3D.Transversals.Records.PairDepth.rent_sum
#print axioms EpsNets3D.Transversals.Records.PairDepth.hidden_value
#print axioms EpsNets3D.Transversals.Records.PairDepth.edge_total
#print axioms EpsNets3D.Transversals.Records.PairDepth.local_bill
#print axioms EpsNets3D.Transversals.Records.PairDepth.Minimal
#print axioms EpsNets3D.Transversals.Records.PairDepth.minimize
#print axioms EpsNets3D.Transversals.Records.PairDepth.smaller
#print axioms EpsNets3D.Transversals.Records.PairDepth.spent_once
#print axioms EpsNets3D.Transversals.Records.PairDepth.every_point
#print axioms EpsNets3D.Transversals.Records.PairDepth.layer_pairs
#print axioms EpsNets3D.Transversals.Records.PairDepth.full_count
#print axioms EpsNets3D.Transversals.Records.PairDepth.all_cost
#print axioms EpsNets3D.Transversals.Records.Peel.Chart
#print axioms EpsNets3D.Transversals.Records.Peel.shell
#print axioms EpsNets3D.Transversals.Records.Peel.vertex
#print axioms EpsNets3D.Transversals.Records.Peel.Chart.sub
#print axioms EpsNets3D.Transversals.Records.Peel.Chart.inj
#print axioms EpsNets3D.Transversals.Records.Peel.site
#print axioms EpsNets3D.Transversals.Records.Peel.hull_of
#print axioms EpsNets3D.Transversals.Records.Peel.base_hull
#print axioms EpsNets3D.Transversals.Records.Peel.Chart.big
#print axioms EpsNets3D.Transversals.Records.Peel.convex_tip
#print axioms EpsNets3D.Transversals.Records.Peel.vertex_lifts
#print axioms EpsNets3D.Transversals.Records.Peel.skeleton
#print axioms EpsNets3D.Transversals.Records.Peel.Caratheodory
#print axioms EpsNets3D.Transversals.Records.Peel.center
#print axioms EpsNets3D.Transversals.Records.Peel.above
#print axioms EpsNets3D.Transversals.Records.Peel.Shield
#print axioms EpsNets3D.Transversals.Records.Peel.shield
#print axioms EpsNets3D.Transversals.Records.Peel.counts
#print axioms EpsNets3D.Transversals.Records.Peel.counted
#print axioms EpsNets3D.Transversals.Records.Peel.carry
#print axioms EpsNets3D.Transversals.Records.Peel.sectionMap
#print axioms EpsNets3D.Transversals.Records.Peel.onto
#print axioms EpsNets3D.Transversals.Records.Peel.vanishes
#print axioms EpsNets3D.Transversals.Records.Peel.dimension
#print axioms EpsNets3D.Transversals.Records.Peel.imageAt
#print axioms EpsNets3D.Transversals.Records.Peel.evaluate
#print axioms EpsNets3D.Transversals.Records.Peel.project
#print axioms EpsNets3D.Transversals.Records.Peel.sector
#print axioms EpsNets3D.Transversals.Records.Peel.raise_face
#print axioms EpsNets3D.Transversals.Records.Peel.side_faces
#print axioms EpsNets3D.Transversals.Records.Peel.peel
#print axioms EpsNets3D.Transversals.Records.Peel.singleton_count
#print axioms EpsNets3D.Transversals.Records.Peel.line_count
#print axioms EpsNets3D.Transversals.Records.Peel.plane_count
#print axioms EpsNets3D.Transversals.Records.Peel.space_count
#print axioms EpsNets3D.Transversals.Records.PairDepth.homogenize
#print axioms EpsNets3D.Transversals.Records.PairDepth.original
#print axioms EpsNets3D.Transversals.Records.PairDepth.support_site
#print axioms EpsNets3D.Transversals.Records.PairDepth.small_sum
#print axioms EpsNets3D.Transversals.Records.PairDepth.lower_faces
#print axioms EpsNets3D.Transversals.Records.PairDepth.M
#print axioms EpsNets3D.Transversals.Records.PairDepth.F
#print axioms EpsNets3D.Transversals.Records.PairDepth.M_value
#print axioms EpsNets3D.Transversals.Records.PairDepth.F_upper
#print axioms EpsNets3D.Transversals.Records.PairDepth.potential
#print axioms EpsNets3D.Transversals.Records.PairDepth.growth
#print axioms EpsNets3D.Transversals.Records.PairDepth.limit_cost
#print axioms EpsNets3D.Transversals.Records.PairDepth.G
#print axioms EpsNets3D.Transversals.Records.PairDepth.B
#print axioms EpsNets3D.Transversals.Records.PairDepth.beta
#print axioms EpsNets3D.Transversals.Records.PairDepth.Constant
#print axioms EpsNets3D.Transversals.Records.PairDepth.six
#print axioms EpsNets3D.Transversals.Records.PairDepth.has_constant
#print axioms EpsNets3D.Transversals.Records.PairDepth.beta_range
#print axioms EpsNets3D.Transversals.Records.PairDepth.balanced
#print axioms EpsNets3D.Transversals.Records.PairDepth.level_slack
#print axioms EpsNets3D.Transversals.Records.PairDepth.B_slack
#print axioms EpsNets3D.Transversals.Records.PairDepth.G_growth
#print axioms EpsNets3D.Transversals.Records.PairDepth.comparison
#print axioms EpsNets3D.Transversals.Records.PairDepth.forced
#print axioms EpsNets3D.Transversals.Records.PairDepth.deep_direction
#print axioms EpsNets3D.Transversals.Records.PairDepth.deep_pair
#check EpsNets3D.Transversals.Records.PairDepth.layer_pairs
#check EpsNets3D.Transversals.Records.Peel.space_count
#check EpsNets3D.Transversals.Records.PairDepth.has_constant
#check EpsNets3D.Transversals.Records.PairDepth.deep_pair

#print axioms EpsNets3D.Transversals.Records.Assign.Choice
#print axioms EpsNets3D.Transversals.Records.Assign.Payload
#print axioms EpsNets3D.Transversals.Records.Assign.other
#print axioms EpsNets3D.Transversals.Records.Assign.tip
#print axioms EpsNets3D.Transversals.Records.Assign.portion
#print axioms EpsNets3D.Transversals.Records.Assign.bucket
#print axioms EpsNets3D.Transversals.Records.Assign.flags
#print axioms EpsNets3D.Transversals.Records.Assign.has
#print axioms EpsNets3D.Transversals.Records.Assign.order
#print axioms EpsNets3D.Transversals.Records.Assign.endpoint
#print axioms EpsNets3D.Transversals.Records.Assign.pairs_distinct
#print axioms EpsNets3D.Transversals.Records.Assign.labels
#print axioms EpsNets3D.Transversals.Records.Assign.length_six
#print axioms EpsNets3D.Transversals.Records.Assign.total
#print axioms EpsNets3D.Transversals.Records.Assign.separated
#print axioms EpsNets3D.Transversals.Records.Assign.unique
#print axioms EpsNets3D.Transversals.Records.Assign.enumerated
#print axioms EpsNets3D.Transversals.Records.Assign.charge
#print axioms EpsNets3D.Transversals.Records.Assign.opened
#print axioms EpsNets3D.Transversals.Records.Assign.live
#print axioms EpsNets3D.Transversals.Records.Assign.bump
#print axioms EpsNets3D.Transversals.Records.Assign.next
#print axioms EpsNets3D.Transversals.Records.Assign.at_most
#print axioms EpsNets3D.Transversals.Records.Assign.bump_one
#print axioms EpsNets3D.Transversals.Records.Assign.keep
#print axioms EpsNets3D.Transversals.Records.Assign.next_keeps
#print axioms EpsNets3D.Transversals.Records.Assign.loadAt
#print axioms EpsNets3D.Transversals.Records.Assign.Fits
#print axioms EpsNets3D.Transversals.Records.Assign.group
#print axioms EpsNets3D.Transversals.Records.Assign.Admitted
#print axioms EpsNets3D.Transversals.Records.Assign.load_cons
#print axioms EpsNets3D.Transversals.Records.Assign.lost
#print axioms EpsNets3D.Transversals.Records.Assign.capped
#print axioms EpsNets3D.Transversals.Records.Assign.load_group
#print axioms EpsNets3D.Transversals.Records.Assign.accepted
#print axioms EpsNets3D.Transversals.Records.Assign.Matrix
#print axioms EpsNets3D.Transversals.Records.Assign.blank
#print axioms EpsNets3D.Transversals.Records.Assign.unitRow
#print axioms EpsNets3D.Transversals.Records.Assign.paste
#print axioms EpsNets3D.Transversals.Records.Assign.branch
#print axioms EpsNets3D.Transversals.Records.Assign.diagram
#print axioms EpsNets3D.Transversals.Records.Assign.read
#print axioms EpsNets3D.Transversals.Records.Assign.Matches
#print axioms EpsNets3D.Transversals.Records.Assign.first
#print axioms EpsNets3D.Transversals.Records.Assign.last
#print axioms EpsNets3D.Transversals.Records.Assign.split_rows
#print axioms EpsNets3D.Transversals.Records.Assign.ExactRows
#print axioms EpsNets3D.Transversals.Records.Assign.paste_exact
#print axioms EpsNets3D.Transversals.Records.Assign.branch_exact
#print axioms EpsNets3D.Transversals.Records.Assign.exact_diagram
#print axioms EpsNets3D.Transversals.Records.Assign.allRows
#print axioms EpsNets3D.Transversals.Records.Assign.match_all
#print axioms EpsNets3D.Transversals.Records.Assign.decoded
#print axioms EpsNets3D.Transversals.Records.Assign.encoded
#print axioms EpsNets3D.Transversals.Records.Assign.bijective
#print axioms EpsNets3D.Transversals.Records.Assign.count_matrix
#print axioms EpsNets3D.Transversals.Records.Assign.count_assignments
#print axioms EpsNets3D.Transversals.Records.Assign.Entry
#print axioms EpsNets3D.Transversals.Records.Assign.Weights
#print axioms EpsNets3D.Transversals.Records.Assign.Present
#print axioms EpsNets3D.Transversals.Records.Assign.Compatible
#print axioms EpsNets3D.Transversals.Records.Assign.allBits
#print axioms EpsNets3D.Transversals.Records.Assign.edgeMask
#print axioms EpsNets3D.Transversals.Records.Assign.anyOf
#print axioms EpsNets3D.Transversals.Records.Assign.supported
#print axioms EpsNets3D.Transversals.Records.Assign.available
#print axioms EpsNets3D.Transversals.Records.Assign.one_bit
#print axioms EpsNets3D.Transversals.Records.Assign.edge_bit
#print axioms EpsNets3D.Transversals.Records.Assign.any_bit
#print axioms EpsNets3D.Transversals.Records.Assign.hit_bit
#print axioms EpsNets3D.Transversals.Records.Assign.row_bit
#print axioms EpsNets3D.Transversals.Records.Assign.completeness
#print axioms EpsNets3D.Transversals.Records.Assign.rows
#print axioms EpsNets3D.Transversals.Records.Assign.table_size
#print axioms EpsNets3D.Transversals.Records.Assign.every_choice
#print axioms EpsNets3D.Transversals.Records.Assign.fixed
#print axioms EpsNets3D.Transversals.Records.Assign.mass
#print axioms EpsNets3D.Transversals.Records.Assign.through
#print axioms EpsNets3D.Transversals.Records.Assign.margin
#print axioms EpsNets3D.Transversals.Records.Assign.Balanced
#print axioms EpsNets3D.Transversals.Records.Assign.census
#print axioms EpsNets3D.Transversals.Records.Assign.marginals
#print axioms EpsNets3D.Transversals.Records.Assign.balance
#print axioms EpsNets3D.Transversals.Records.Assign.Center
#print axioms EpsNets3D.Transversals.Records.Assign.distance2
#print axioms EpsNets3D.Transversals.Records.Assign.Region
#print axioms EpsNets3D.Transversals.Records.Assign.OnSide
#print axioms EpsNets3D.Transversals.Records.Assign.Possible
#print axioms EpsNets3D.Transversals.Records.Assign.Form
#print axioms EpsNets3D.Transversals.Records.Assign.raw
#print axioms EpsNets3D.Transversals.Records.Assign.value
#print axioms EpsNets3D.Transversals.Records.Assign.test
#print axioms EpsNets3D.Transversals.Records.Assign.linear
#print axioms EpsNets3D.Transversals.Records.Assign.region_iff
#print axioms EpsNets3D.Transversals.Records.Assign.walls
#print axioms EpsNets3D.Transversals.Records.Assign.pick
#print axioms EpsNets3D.Transversals.Records.Assign.Exclude
#print axioms EpsNets3D.Transversals.Records.Assign.ValidPair
#print axioms EpsNets3D.Transversals.Records.Assign.directions
#print axioms EpsNets3D.Transversals.Records.Assign.horizontal
#print axioms EpsNets3D.Transversals.Records.Assign.forced
#print axioms EpsNets3D.Transversals.Records.Assign.Sample
#print axioms EpsNets3D.Transversals.Records.Assign.samples
#print axioms EpsNets3D.Transversals.Records.Assign.Valid
#print axioms EpsNets3D.Transversals.Records.Assign.checked
#print axioms EpsNets3D.Transversals.Records.Assign.complete
#print axioms EpsNets3D.Transversals.Records.Assign.locate
#print axioms EpsNets3D.Transversals.Records.Assign.witness
#print axioms EpsNets3D.Transversals.Records.Assign.side_unique
#print axioms EpsNets3D.Transversals.Records.Assign.possible_iff
#print axioms EpsNets3D.Transversals.Records.Assign.side_of_fixed
#print axioms EpsNets3D.Transversals.Records.Assign.Inc
#print axioms EpsNets3D.Transversals.Records.Assign.incident
#print axioms EpsNets3D.Transversals.Records.Assign.content
#print axioms EpsNets3D.Transversals.Records.Assign.Fails
#print axioms EpsNets3D.Transversals.Records.Assign.separatedAt
#print axioms EpsNets3D.Transversals.Records.Assign.all_middle
#print axioms EpsNets3D.Transversals.Records.Assign.inside
#print axioms EpsNets3D.Transversals.Records.Assign.fails_middle
#print axioms EpsNets3D.Transversals.Records.Assign.along
#print axioms EpsNets3D.Transversals.Records.Assign.Between
#print axioms EpsNets3D.Transversals.Records.Assign.middle_exists
#print axioms EpsNets3D.Transversals.Records.Assign.affine
#print axioms EpsNets3D.Transversals.Records.Assign.no_middle
#print axioms EpsNets3D.Transversals.Records.Assign.Collinear
#print axioms EpsNets3D.Transversals.Records.Assign.Realized
#print axioms EpsNets3D.Transversals.Records.Assign.two_slots
#print axioms EpsNets3D.Transversals.Records.Assign.weight
#print axioms EpsNets3D.Transversals.Records.Assign.prob
#print axioms EpsNets3D.Transversals.Records.Assign.project
#print axioms EpsNets3D.Transversals.Records.Assign.projection
#print axioms EpsNets3D.Transversals.Records.Assign.nonneg
#print axioms EpsNets3D.Transversals.Records.Assign.normalized
#print axioms EpsNets3D.Transversals.Records.Assign.live_mass
#print axioms EpsNets3D.Transversals.Records.Assign.marginal
#print axioms EpsNets3D.Transversals.Records.Assign.side_mass
#print axioms EpsNets3D.Transversals.Records.Assign.Kind
#print axioms EpsNets3D.Transversals.Records.Assign.needed
#print axioms EpsNets3D.Transversals.Records.Assign.Witnesses
#print axioms EpsNets3D.Transversals.Records.Assign.selected
#print axioms EpsNets3D.Transversals.Records.Assign.choose_targets
#print axioms EpsNets3D.Transversals.Records.Assign.misses
#print axioms EpsNets3D.Transversals.Records.Assign.upper_load
#print axioms EpsNets3D.Transversals.Records.Assign.fractional_bound
#print axioms EpsNets3D.Transversals.Records.Assign.gap_bound
#print axioms EpsNets3D.Transversals.Records.Assign.limit_of_family
#print axioms EpsNets3D.Transversals.Records.Assign.original
#print axioms EpsNets3D.Transversals.Records.Assign.baseCenter
#print axioms EpsNets3D.Transversals.Records.Assign.sign_center
#print axioms EpsNets3D.Transversals.Records.Assign.initial_contact
#print axioms EpsNets3D.Transversals.Records.Assign.base_label
#print axioms EpsNets3D.Transversals.Records.Assign.base_compare
#print axioms EpsNets3D.Transversals.Records.Assign.base_realized
#print axioms EpsNets3D.Transversals.Records.Assign.two_points
#print axioms EpsNets3D.Transversals.Records.Assign.two_original
#print axioms EpsNets3D.Transversals.Records.Assign.originalKind
#print axioms EpsNets3D.Transversals.Records.Assign.original_targets
#print axioms EpsNets3D.Transversals.Records.Assign.instanceGaps
#print axioms EpsNets3D.Transversals.Records.Assign.examples
#print axioms EpsNets3D.Transversals.Records.Assign.orientation_supremum
#check EpsNets3D.Transversals.Records.Assign.count_assignments
#check EpsNets3D.Transversals.Records.Assign.balance
#check EpsNets3D.Transversals.Records.Assign.possible_iff
#check EpsNets3D.Transversals.Records.Assign.two_slots
#check EpsNets3D.Transversals.Records.Assign.limit_of_family
#check EpsNets3D.Transversals.Records.Assign.orientation_supremum

#print axioms EpsNets3D.Transversals.Hard.Code.independent
#print axioms EpsNets3D.Transversals.Hard.Code.monomials
#print axioms EpsNets3D.Transversals.Hard.Code.mono_eq
#print axioms EpsNets3D.Transversals.Hard.Code.extend
#print axioms EpsNets3D.Transversals.Hard.Code.avg
#print axioms EpsNets3D.Transversals.Hard.Code.avg_congr
#print axioms EpsNets3D.Transversals.Hard.Code.avg_const
#print axioms EpsNets3D.Transversals.Hard.Code.switch
#print axioms EpsNets3D.Transversals.Hard.Code.permute
#print axioms EpsNets3D.Transversals.Hard.Code.avg_sum
#print axioms EpsNets3D.Transversals.Hard.Code.avg_mul
#print axioms EpsNets3D.Transversals.Hard.Code.mask
#print axioms EpsNets3D.Transversals.Hard.Code.InBox
#print axioms EpsNets3D.Transversals.Hard.Code.block
#print axioms EpsNets3D.Transversals.Hard.Code.in_mask
#print axioms EpsNets3D.Transversals.Hard.Code.translation
#print axioms EpsNets3D.Transversals.Hard.Code.reflection
#print axioms EpsNets3D.Transversals.Hard.Code.box_sum
#print axioms EpsNets3D.Transversals.Hard.Code.box_cut
#print axioms EpsNets3D.Transversals.Hard.Code.slide
#print axioms EpsNets3D.Transversals.Hard.Code.block_swap
#print axioms EpsNets3D.Transversals.Hard.Code.join
#print axioms EpsNets3D.Transversals.Hard.Code.eval
#print axioms EpsNets3D.Transversals.Hard.Code.eval_X
#print axioms EpsNets3D.Transversals.Hard.Code.eval_unit
#print axioms EpsNets3D.Transversals.Hard.Code.impulse
#print axioms EpsNets3D.Transversals.Hard.Code.coeff
#print axioms EpsNets3D.Transversals.Hard.Code.eval_sum
#print axioms EpsNets3D.Transversals.Hard.Code.eval_add
#print axioms EpsNets3D.Transversals.Hard.Code.eval_scale
#print axioms EpsNets3D.Transversals.Hard.Code.eval_pair
#print axioms EpsNets3D.Transversals.Hard.Code.nz
#print axioms EpsNets3D.Transversals.Hard.Code.wt
#print axioms EpsNets3D.Transversals.Hard.Code.mem_nz
#print axioms EpsNets3D.Transversals.Hard.Code.box_le
#print axioms EpsNets3D.Transversals.Hard.Code.add_le
#print axioms EpsNets3D.Transversals.Hard.Code.neg_weight
#print axioms EpsNets3D.Transversals.Hard.Code.sub_le
#print axioms EpsNets3D.Transversals.Hard.Code.heavy
#print axioms EpsNets3D.Transversals.Hard.Code.sum_squares
#print axioms EpsNets3D.Transversals.Hard.Code.squares
#print axioms EpsNets3D.Transversals.Hard.Code.atom
#print axioms EpsNets3D.Transversals.Hard.Code.atom_box
#print axioms EpsNets3D.Transversals.Hard.Code.atom_wt
#print axioms EpsNets3D.Transversals.Hard.Code.atom_add
#print axioms EpsNets3D.Transversals.Hard.Code.at_mask
#print axioms EpsNets3D.Transversals.Hard.Code.single
#print axioms EpsNets3D.Transversals.Hard.Code.on_bit
#print axioms EpsNets3D.Transversals.Hard.Code.row
#print axioms EpsNets3D.Transversals.Hard.Code.table
#print axioms EpsNets3D.Transversals.Hard.Code.mem_row
#print axioms EpsNets3D.Transversals.Hard.Code.arity
#print axioms EpsNets3D.Transversals.Hard.Code.row_req
#print axioms EpsNets3D.Transversals.Hard.Code.tag
#print axioms EpsNets3D.Transversals.Hard.Code.syn
#print axioms EpsNets3D.Transversals.Hard.Code.Dual
#print axioms EpsNets3D.Transversals.Hard.Code.tag_zero
#print axioms EpsNets3D.Transversals.Hard.Code.syn_atom
#print axioms EpsNets3D.Transversals.Hard.Code.syn_add
#print axioms EpsNets3D.Transversals.Hard.Code.syn_neg
#print axioms EpsNets3D.Transversals.Hard.Code.dual_zero
#print axioms EpsNets3D.Transversals.Hard.Code.Dual.add
#print axioms EpsNets3D.Transversals.Hard.Code.Dual.neg
#print axioms EpsNets3D.Transversals.Hard.Code.distinct_tags
#print axioms EpsNets3D.Transversals.Hard.Code.two_atoms
#print axioms EpsNets3D.Transversals.Hard.Code.dual_distance
#print axioms EpsNets3D.Transversals.Hard.Code.cancellation
#print axioms EpsNets3D.Transversals.Hard.Code.scope
#print axioms EpsNets3D.Transversals.Hard.Code.scope_box
#print axioms EpsNets3D.Transversals.Hard.Code.total_loss
#print axioms EpsNets3D.Transversals.Hard.Code.Expands
#print axioms EpsNets3D.Transversals.Hard.Code.Der
#print axioms EpsNets3D.Transversals.Hard.Code.zero_der
#print axioms EpsNets3D.Transversals.Hard.Code.Der.mono
#print axioms EpsNets3D.Transversals.Hard.Code.one_der
#print axioms EpsNets3D.Transversals.Hard.Code.Der.neg
#print axioms EpsNets3D.Transversals.Hard.Code.Der.add
#print axioms EpsNets3D.Transversals.Hard.Code.active
#print axioms EpsNets3D.Transversals.Hard.Code.support_budget
#print axioms EpsNets3D.Transversals.Hard.Code.shorten
#print axioms EpsNets3D.Transversals.Hard.Code.no_single
#print axioms EpsNets3D.Transversals.Hard.Code.stable
#print axioms EpsNets3D.Transversals.Hard.Code.density
#print axioms EpsNets3D.Transversals.Hard.Code.moment
#print axioms EpsNets3D.Transversals.Hard.Code.label
#print axioms EpsNets3D.Transversals.Hard.Code.label_iff
#print axioms EpsNets3D.Transversals.Hard.Code.as_state
#print axioms EpsNets3D.Transversals.Hard.Code.marginal
#print axioms EpsNets3D.Transversals.Hard.Code.total
#print axioms EpsNets3D.Transversals.Hard.Code.eval_mul_X
#print axioms EpsNets3D.Transversals.Hard.Code.bit_pair
#print axioms EpsNets3D.Transversals.Hard.Code.projective_sum
#print axioms EpsNets3D.Transversals.Hard.Code.coord
#print axioms EpsNets3D.Transversals.Hard.Code.pair
#print axioms EpsNets3D.Transversals.Hard.Code.in_column
#print axioms EpsNets3D.Transversals.Hard.Code.one_step
#print axioms EpsNets3D.Transversals.Hard.Code.finite_direction
#print axioms EpsNets3D.Transversals.Hard.Code.shifted_row
#print axioms EpsNets3D.Transversals.Hard.Code.relation
#print axioms EpsNets3D.Transversals.Hard.Code.localizing
#print axioms EpsNets3D.Transversals.Hard.Code.zero_clause
#print axioms EpsNets3D.Transversals.Hard.Code.relaxation
#print axioms EpsNets3D.Transversals.Hard.Code.field_system
#print axioms EpsNets3D.Transversals.Hard.Code.fill
#print axioms EpsNets3D.Transversals.Hard.Code.fill_box
#print axioms EpsNets3D.Transversals.Hard.Code.box_average
#print axioms EpsNets3D.Transversals.Hard.Code.counted
#print axioms EpsNets3D.Transversals.Hard.Sample.chance
#print axioms EpsNets3D.Transversals.Hard.Sample.chance_nonneg
#print axioms EpsNets3D.Transversals.Hard.Sample.complement
#print axioms EpsNets3D.Transversals.Hard.Sample.union
#print axioms EpsNets3D.Transversals.Hard.Sample.either
#print axioms EpsNets3D.Transversals.Hard.Sample.avoid
#print axioms EpsNets3D.Transversals.Hard.Sample.iid
#print axioms EpsNets3D.Transversals.Hard.Sample.Edge
#print axioms EpsNets3D.Transversals.Hard.Sample.Draw
#print axioms EpsNets3D.Transversals.Hard.Sample.edge_size
#print axioms EpsNets3D.Transversals.Hard.Sample.available
#print axioms EpsNets3D.Transversals.Hard.Sample.contained
#print axioms EpsNets3D.Transversals.Hard.Sample.repeated
#print axioms EpsNets3D.Transversals.Hard.Sample.down_upper
#print axioms EpsNets3D.Transversals.Hard.Sample.draw_upper
#print axioms EpsNets3D.Transversals.Hard.Sample.draw_lower
#print axioms EpsNets3D.Transversals.Hard.Sample.exp_neg_one
#print axioms EpsNets3D.Transversals.Hard.Sample.upper_exp
#print axioms EpsNets3D.Transversals.Hard.Sample.choose_le
#print axioms EpsNets3D.Transversals.Hard.Sample.small_power
#print axioms EpsNets3D.Transversals.Hard.Sample.densityFactor
#print axioms EpsNets3D.Transversals.Hard.Sample.Misses
#print axioms EpsNets3D.Transversals.Hard.Sample.Omitted
#print axioms EpsNets3D.Transversals.Hard.Sample.failure
#print axioms EpsNets3D.Transversals.Hard.Sample.omit_failure
#print axioms EpsNets3D.Transversals.Hard.Sample.radius
#print axioms EpsNets3D.Transversals.Hard.Sample.factor
#print axioms EpsNets3D.Transversals.Hard.Sample.allowance
#print axioms EpsNets3D.Transversals.Hard.Sample.sizes
#print axioms EpsNets3D.Transversals.Hard.Sample.radius_of_lt
#print axioms EpsNets3D.Transversals.Hard.Sample.residual
#print axioms EpsNets3D.Transversals.Hard.Sample.rate
#print axioms EpsNets3D.Transversals.Hard.Sample.rearrange
#print axioms EpsNets3D.Transversals.Hard.Sample.majorize
#print axioms EpsNets3D.Transversals.Hard.Sample.volume
#print axioms EpsNets3D.Transversals.Hard.Sample.Tight
#print axioms EpsNets3D.Transversals.Hard.Sample.cell
#print axioms EpsNets3D.Transversals.Hard.Sample.tight_rate
#print axioms EpsNets3D.Transversals.Hard.Sample.Crowded
#print axioms EpsNets3D.Transversals.Hard.Sample.geometric
#print axioms EpsNets3D.Transversals.Hard.Sample.crowded_rate
#print axioms EpsNets3D.Transversals.Hard.Sample.sparse_draw
#print axioms EpsNets3D.Transversals.Hard.Sample.room
#print axioms EpsNets3D.Transversals.Hard.Sample.solvable
#print axioms EpsNets3D.Transversals.Hard.Sample.row_mem
#print axioms EpsNets3D.Transversals.Hard.Sample.in_scope
#print axioms EpsNets3D.Transversals.Hard.Sample.order_edge
#print axioms EpsNets3D.Transversals.Hard.Sample.large_opt
#print axioms EpsNets3D.Transversals.Hard.Sample.expands
#print axioms EpsNets3D.Transversals.Hard.Sample.scale
#print axioms EpsNets3D.Transversals.Hard.Sample.size
#print axioms EpsNets3D.Transversals.Hard.Sample.count
#print axioms EpsNets3D.Transversals.Hard.Sample.size_lower
#print axioms EpsNets3D.Transversals.Hard.Sample.size_expansion
#print axioms EpsNets3D.Transversals.Hard.Sample.size_pos
#print axioms EpsNets3D.Transversals.Hard.Sample.count_pos
#print axioms EpsNets3D.Transversals.Hard.Sample.no_duplicates
#print axioms EpsNets3D.Transversals.Hard.Sample.expanding_family
#print axioms EpsNets3D.Transversals.Hard.Sample.finite_gap
#print axioms EpsNets3D.Transversals.Hard.Sample.half_gap
#print axioms EpsNets3D.Transversals.Hard.Send.pull
#print axioms EpsNets3D.Transversals.Hard.Send.Simple
#print axioms EpsNets3D.Transversals.Hard.Send.pushed
#print axioms EpsNets3D.Transversals.Hard.Send.pull_bit
#print axioms EpsNets3D.Transversals.Hard.Send.product
#print axioms EpsNets3D.Transversals.Hard.Send.Simple.degree
#print axioms EpsNets3D.Transversals.Hard.Send.Simple.state
#print axioms EpsNets3D.Transversals.Hard.Send.Request
#print axioms EpsNets3D.Transversals.Hard.Send.Request.extend
#print axioms EpsNets3D.Transversals.Hard.Send.always
#print axioms EpsNets3D.Transversals.Hard.Send.copied
#print axioms EpsNets3D.Transversals.Hard.Send.Copies
#print axioms EpsNets3D.Transversals.Hard.Send.lift
#print axioms EpsNets3D.Transversals.Hard.Send.push_cost
#print axioms EpsNets3D.Transversals.Hard.Guard.remote
#print axioms EpsNets3D.Transversals.Hard.Guard.Sites
#print axioms EpsNets3D.Transversals.Hard.Guard.center
#print axioms EpsNets3D.Transversals.Hard.Guard.orig
#print axioms EpsNets3D.Transversals.Hard.Guard.tests
#print axioms EpsNets3D.Transversals.Hard.Guard.Image
#print axioms EpsNets3D.Transversals.Hard.Guard.image
#print axioms EpsNets3D.Transversals.Hard.Guard.exact_cost
#print axioms EpsNets3D.Transversals.Hard.Guard.selection
#print axioms EpsNets3D.Transversals.Hard.Guard.selected_bit
#print axioms EpsNets3D.Transversals.Hard.Guard.fixed_bit
#print axioms EpsNets3D.Transversals.Hard.Guard.absent_bit
#print axioms EpsNets3D.Transversals.Hard.Guard.select_simple
#print axioms EpsNets3D.Transversals.Hard.Guard.copies
#print axioms EpsNets3D.Transversals.Hard.Guard.cost_eq
#print axioms EpsNets3D.Transversals.Hard.Guard.carried
#print axioms EpsNets3D.Transversals.Hard.Guard.exact_embed
#check EpsNets3D.Transversals.Hard.Code.counted
#check EpsNets3D.Transversals.Hard.Code.field_system
#check EpsNets3D.Transversals.Hard.Sample.finite_gap
#check EpsNets3D.Transversals.Hard.Send.lift
#check EpsNets3D.Transversals.Hard.Guard.exact_embed
#check EpsNets3D.Transversals.Hard.Guard.carried

#print axioms EpsNets3D.Transversals.Hard.Curve.label
#print axioms EpsNets3D.Transversals.Hard.Curve.label_pos
#print axioms EpsNets3D.Transversals.Hard.Curve.label_le
#print axioms EpsNets3D.Transversals.Hard.Curve.label_inj
#print axioms EpsNets3D.Transversals.Hard.Curve.roots
#print axioms EpsNets3D.Transversals.Hard.Curve.degree
#print axioms EpsNets3D.Transversals.Hard.Curve.vanishes
#print axioms EpsNets3D.Transversals.Hard.Curve.separated
#print axioms EpsNets3D.Transversals.Hard.Curve.constant
#print axioms EpsNets3D.Transversals.Hard.Curve.step
#print axioms EpsNets3D.Transversals.Hard.Curve.coeff_bound
#print axioms EpsNets3D.Transversals.Hard.Curve.eval_split
#print axioms EpsNets3D.Transversals.Hard.Curve.lift
#print axioms EpsNets3D.Transversals.Hard.Curve.coeffs
#print axioms EpsNets3D.Transversals.Hard.Curve.radius
#print axioms EpsNets3D.Transversals.Hard.Curve.cut
#print axioms EpsNets3D.Transversals.Hard.Curve.radius_ge
#print axioms EpsNets3D.Transversals.Hard.Curve.cut_pos
#print axioms EpsNets3D.Transversals.Hard.Curve.test_eq
#print axioms EpsNets3D.Transversals.Hard.Curve.cuts
#print axioms EpsNets3D.Transversals.Hard.Curve.injective
#print axioms EpsNets3D.Transversals.Hard.Curve.hyperbolic
#print axioms EpsNets3D.Transversals.Hard.Curve.decision
#print axioms EpsNets3D.Transversals.Hard.Curve.with_guard
#print axioms EpsNets3D.Transversals.Hard.Witness
#print axioms EpsNets3D.Transversals.Hard.Witness.weaken
#print axioms EpsNets3D.Transversals.Hard.hyper_gap
#print axioms EpsNets3D.Transversals.Hard.HypGap
#print axioms EpsNets3D.Transversals.Hard.hyper_family
#check EpsNets3D.Transversals.Hard.Curve.hyperbolic
#check EpsNets3D.Transversals.Hard.Curve.decision
#check EpsNets3D.Transversals.Hard.hyper_family

#print axioms EpsNets3D.Transversals.Hard.Signs.sgn
#print axioms EpsNets3D.Transversals.Hard.Signs.sq_one
#print axioms EpsNets3D.Transversals.Hard.Signs.abs_one
#print axioms EpsNets3D.Transversals.Hard.Signs.approx
#print axioms EpsNets3D.Transversals.Hard.Signs.sign_mgf
#print axioms EpsNets3D.Transversals.Hard.Signs.average_prod
#print axioms EpsNets3D.Transversals.Hard.Signs.total
#print axioms EpsNets3D.Transversals.Hard.Signs.exponential
#print axioms EpsNets3D.Transversals.Hard.Signs.exceed
#print axioms EpsNets3D.Transversals.Hard.Signs.length_bound
#print axioms EpsNets3D.Transversals.Hard.Signs.Matrix
#print axioms EpsNets3D.Transversals.Hard.Signs.entry
#print axioms EpsNets3D.Transversals.Hard.Signs.corr
#print axioms EpsNets3D.Transversals.Hard.Signs.mirror
#print axioms EpsNets3D.Transversals.Hard.Signs.mirror_value
#print axioms EpsNets3D.Transversals.Hard.Signs.twist
#print axioms EpsNets3D.Transversals.Hard.Signs.involutive
#print axioms EpsNets3D.Transversals.Hard.Signs.convert
#print axioms EpsNets3D.Transversals.Hard.Signs.tail
#print axioms EpsNets3D.Transversals.Hard.Signs.one_test
#print axioms EpsNets3D.Transversals.Hard.Signs.many
#print axioms EpsNets3D.Transversals.Hard.Signs.diag
#print axioms EpsNets3D.Transversals.Hard.Signs.Sparse
#print axioms EpsNets3D.Transversals.Hard.Signs.words
#print axioms EpsNets3D.Transversals.Hard.Signs.Resolved
#print axioms EpsNets3D.Transversals.Hard.Signs.projection
#print axioms EpsNets3D.Transversals.Hard.Grid.Vec
#print axioms EpsNets3D.Transversals.Hard.Grid.dot
#print axioms EpsNets3D.Transversals.Hard.Grid.sqr
#print axioms EpsNets3D.Transversals.Hard.Grid.dis
#print axioms EpsNets3D.Transversals.Hard.Grid.join
#print axioms EpsNets3D.Transversals.Hard.Grid.head
#print axioms EpsNets3D.Transversals.Hard.Grid.scale
#print axioms EpsNets3D.Transversals.Hard.Grid.comm
#print axioms EpsNets3D.Transversals.Hard.Grid.join_dot
#print axioms EpsNets3D.Transversals.Hard.Grid.head_dot
#print axioms EpsNets3D.Transversals.Hard.Grid.scale_left
#print axioms EpsNets3D.Transversals.Hard.Grid.scale_right
#print axioms EpsNets3D.Transversals.Hard.Grid.left_zero
#print axioms EpsNets3D.Transversals.Hard.Grid.right_zero
#print axioms EpsNets3D.Transversals.Hard.Grid.nonneg
#print axioms EpsNets3D.Transversals.Hard.Grid.distance
#print axioms EpsNets3D.Transversals.Hard.Grid.Small
#print axioms EpsNets3D.Transversals.Hard.Grid.Small.joined
#print axioms EpsNets3D.Transversals.Hard.Grid.Small.mono
#print axioms EpsNets3D.Transversals.Hard.Grid.Small.scaled
#print axioms EpsNets3D.Transversals.Hard.Grid.dot_bound
#print axioms EpsNets3D.Transversals.Hard.Grid.Frame
#print axioms EpsNets3D.Transversals.Hard.Grid.sketchLeft
#print axioms EpsNets3D.Transversals.Hard.Grid.sketchRight
#print axioms EpsNets3D.Transversals.Hard.Grid.sketch_dot
#print axioms EpsNets3D.Transversals.Hard.Grid.sketch_right_le
#print axioms EpsNets3D.Transversals.Hard.Grid.sketch
#print axioms EpsNets3D.Transversals.Hard.Grid.mon
#print axioms EpsNets3D.Transversals.Hard.Grid.dual
#print axioms EpsNets3D.Transversals.Hard.Grid.moment_dot
#print axioms EpsNets3D.Transversals.Hard.Grid.sign
#print axioms EpsNets3D.Transversals.Hard.Grid.amp
#print axioms EpsNets3D.Transversals.Hard.Grid.mon_bound
#print axioms EpsNets3D.Transversals.Hard.Grid.dual_bound
#print axioms EpsNets3D.Transversals.Hard.Grid.moment
#print axioms EpsNets3D.Transversals.Hard.Grid.Frame.swap
#print axioms EpsNets3D.Transversals.Hard.Grid.smaller
#print axioms EpsNets3D.Transversals.Hard.Grid.Room
#print axioms EpsNets3D.Transversals.Hard.Grid.Room.one
#print axioms EpsNets3D.Transversals.Hard.Grid.Inner
#print axioms EpsNets3D.Transversals.Hard.Grid.Arena
#print axioms EpsNets3D.Transversals.Hard.Grid.Core
#print axioms EpsNets3D.Transversals.Hard.Grid.wide
#print axioms EpsNets3D.Transversals.Hard.Grid.gain
#print axioms EpsNets3D.Transversals.Hard.Grid.weight
#print axioms EpsNets3D.Transversals.Hard.Grid.arm
#print axioms EpsNets3D.Transversals.Hard.Grid.tip
#print axioms EpsNets3D.Transversals.Hard.Grid.seller
#print axioms EpsNets3D.Transversals.Hard.Grid.target
#print axioms EpsNets3D.Transversals.Hard.Grid.sites
#print axioms EpsNets3D.Transversals.Hard.Grid.arm_bound
#print axioms EpsNets3D.Transversals.Hard.Grid.tip_bound
#print axioms EpsNets3D.Transversals.Hard.Grid.Room.inner
#print axioms EpsNets3D.Transversals.Hard.Grid.sellers
#print axioms EpsNets3D.Transversals.Hard.Grid.mixed
#print axioms EpsNets3D.Transversals.Hard.Grid.targets
#print axioms EpsNets3D.Transversals.Hard.Grid.sell_norm
#print axioms EpsNets3D.Transversals.Hard.Grid.buy_norm
#print axioms EpsNets3D.Transversals.Hard.Grid.sellers_see
#print axioms EpsNets3D.Transversals.Hard.Grid.seller_target
#print axioms EpsNets3D.Transversals.Hard.Grid.gain_bound
#print axioms EpsNets3D.Transversals.Hard.Grid.target_seller
#print axioms EpsNets3D.Transversals.Hard.Grid.target_pair
#print axioms EpsNets3D.Transversals.Hard.Grid.scheme
#print axioms EpsNets3D.Transversals.Hard.Grid.Clean
#print axioms EpsNets3D.Transversals.Hard.Grid.clean
#print axioms EpsNets3D.Transversals.Hard.Grid.bounds
#print axioms EpsNets3D.Transversals.Hard.Grid.bounded
#print axioms EpsNets3D.Transversals.Hard.Grid.real
#print axioms EpsNets3D.Transversals.Hard.Grid.Whole
#print axioms EpsNets3D.Transversals.Hard.Grid.real_inj
#print axioms EpsNets3D.Transversals.Hard.Grid.whole
#print axioms EpsNets3D.Transversals.Hard.Grid.product
#print axioms EpsNets3D.Transversals.Hard.Grid.real_sub
#print axioms EpsNets3D.Transversals.Hard.Grid.real_dis
#print axioms EpsNets3D.Transversals.Hard.Grid.clean_eucl
#print axioms EpsNets3D.Transversals.Hard.Grid.onlySets
#print axioms EpsNets3D.Transversals.Hard.Grid.only_sets
#print axioms EpsNets3D.Transversals.Hard.Grid.recover
#print axioms EpsNets3D.Transversals.Hard.Grid.only_cover
#print axioms EpsNets3D.Transversals.Hard.Grid.core_cost
#print axioms EpsNets3D.Transversals.Hard.Grid.pull_sets
#print axioms EpsNets3D.Transversals.Hard.Grid.pull_rows
#print axioms EpsNets3D.Transversals.Hard.Grid.simple_core
#print axioms EpsNets3D.Transversals.Hard.Grid.copies_core
#print axioms EpsNets3D.Transversals.Hard.Grid.core_moment
#print axioms EpsNets3D.Transversals.Hard.Grid.single_source
#check EpsNets3D.Transversals.Hard.Signs.words
#check EpsNets3D.Transversals.Hard.Signs.projection
#check EpsNets3D.Transversals.Hard.Grid.smaller
#check EpsNets3D.Transversals.Hard.Grid.sketch
#check EpsNets3D.Transversals.Hard.Grid.single_source

#print axioms EpsNets3D.Transversals.Hard.Tower.Dest
#print axioms EpsNets3D.Transversals.Hard.Tower.Demands
#print axioms EpsNets3D.Transversals.Hard.Tower.step
#print axioms EpsNets3D.Transversals.Hard.Tower.outgoing
#print axioms EpsNets3D.Transversals.Hard.Tower.directed
#print axioms EpsNets3D.Transversals.Hard.Tower.direct
#print axioms EpsNets3D.Transversals.Hard.Tower.feasible
#print axioms EpsNets3D.Transversals.Hard.Tower.layer
#print axioms EpsNets3D.Transversals.Hard.Tower.in_layer
#print axioms EpsNets3D.Transversals.Hard.Tower.layer_ok
#print axioms EpsNets3D.Transversals.Hard.Tower.pack
#print axioms EpsNets3D.Transversals.Hard.Tower.in_pack
#print axioms EpsNets3D.Transversals.Hard.Tower.pack_ok
#print axioms EpsNets3D.Transversals.Hard.Tower.pack_card
#print axioms EpsNets3D.Transversals.Hard.Tower.split_count
#print axioms EpsNets3D.Transversals.Hard.Tower.cost_eq
#print axioms EpsNets3D.Transversals.Hard.Tower.unlooped
#print axioms EpsNets3D.Transversals.Hard.Tower.batch
#print axioms EpsNets3D.Transversals.Hard.Tower.batch_bit
#print axioms EpsNets3D.Transversals.Hard.Tower.simple
#print axioms EpsNets3D.Transversals.Hard.Tower.copies
#print axioms EpsNets3D.Transversals.Hard.Tower.batch_cost
#print axioms EpsNets3D.Transversals.Hard.Tower.fixed
#print axioms EpsNets3D.Transversals.Hard.Tower.fixed_cost
#print axioms EpsNets3D.Transversals.Hard.Tower.DropOK
#print axioms EpsNets3D.Transversals.Hard.Tower.trimmed
#print axioms EpsNets3D.Transversals.Hard.Tower.trim
#print axioms EpsNets3D.Transversals.Hard.Tower.DropOK.leaner
#print axioms EpsNets3D.Transversals.Hard.Tower.DropOK.shrink
#print axioms EpsNets3D.Transversals.Hard.Tower.DropOK.exact
#print axioms EpsNets3D.Transversals.Hard.Tower.DropOK.eq
#print axioms EpsNets3D.Transversals.Hard.Tower.trim_bit
#print axioms EpsNets3D.Transversals.Hard.Tower.trim_simple
#print axioms EpsNets3D.Transversals.Hard.Tower.DropOK.moment
#print axioms EpsNets3D.Transversals.Hard.Tower.DropOK.cheaper
#print axioms EpsNets3D.Transversals.Hard.Tower.positive
#print axioms EpsNets3D.Transversals.Hard.Tower.Arc
#print axioms EpsNets3D.Transversals.Hard.Tower.graph
#print axioms EpsNets3D.Transversals.Hard.Tower.source
#print axioms EpsNets3D.Transversals.Hard.Tower.drop_arcs
#print axioms EpsNets3D.Transversals.Hard.Tower.drop_self
#print axioms EpsNets3D.Transversals.Hard.Tower.graph_cost
#print axioms EpsNets3D.Transversals.Hard.Tower.source_cost
#print axioms EpsNets3D.Transversals.Hard.Tower.Block
#print axioms EpsNets3D.Transversals.Hard.Tower.Node
#print axioms EpsNets3D.Transversals.Hard.Tower.base
#print axioms EpsNets3D.Transversals.Hard.Tower.hub
#print axioms EpsNets3D.Transversals.Hard.Tower.sol
#print axioms EpsNets3D.Transversals.Hard.Tower.Rule
#print axioms EpsNets3D.Transversals.Hard.Tower.sol_hub
#print axioms EpsNets3D.Transversals.Hard.Tower.sol_base
#print axioms EpsNets3D.Transversals.Hard.Tower.hub_base
#print axioms EpsNets3D.Transversals.Hard.Tower.base_inj
#print axioms EpsNets3D.Transversals.Hard.Tower.chosen
#print axioms EpsNets3D.Transversals.Hard.Tower.port
#print axioms EpsNets3D.Transversals.Hard.Tower.on
#print axioms EpsNets3D.Transversals.Hard.Tower.off
#print axioms EpsNets3D.Transversals.Hard.Tower.passive
#print axioms EpsNets3D.Transversals.Hard.Tower.Rule.serve
#print axioms EpsNets3D.Transversals.Hard.Tower.in_trim
#print axioms EpsNets3D.Transversals.Hard.Tower.Rule.extract
#print axioms EpsNets3D.Transversals.Hard.Tower.Rule.exact
#print axioms EpsNets3D.Transversals.Hard.Tower.simple_sol
#print axioms EpsNets3D.Transversals.Hard.Tower.Rule.copy
#print axioms EpsNets3D.Transversals.Hard.Tower.sol_cost
#print axioms EpsNets3D.Transversals.Hard.Tower.support
#print axioms EpsNets3D.Transversals.Hard.Tower.Rule.fixed_cover
#print axioms EpsNets3D.Transversals.Hard.Tower.support_mass
#print axioms EpsNets3D.Transversals.Hard.Tower.policy
#print axioms EpsNets3D.Transversals.Hard.Tower.Rule.graph_moment
#print axioms EpsNets3D.Transversals.Hard.Tower.price
#print axioms EpsNets3D.Transversals.Hard.Tower.Rule.interval
#print axioms EpsNets3D.Transversals.Hard.Tower.Rule.source_lift
#print axioms EpsNets3D.Transversals.Hard.Tower.Rule.graph_lift
#print axioms EpsNets3D.Transversals.Hard.Tower.Rule.cheapest
#print axioms EpsNets3D.Transversals.Hard.Tower.Total
#print axioms EpsNets3D.Transversals.Hard.Tower.ground
#print axioms EpsNets3D.Transversals.Hard.Tower.pole
#print axioms EpsNets3D.Transversals.Hard.Tower.lamp
#print axioms EpsNets3D.Transversals.Hard.Tower.points
#print axioms EpsNets3D.Transversals.Hard.Tower.lamp_product
#print axioms EpsNets3D.Transversals.Hard.Tower.lamp_norm
#print axioms EpsNets3D.Transversals.Hard.Tower.lamp_pole
#print axioms EpsNets3D.Transversals.Hard.Tower.dis_comm
#print axioms EpsNets3D.Transversals.Hard.Tower.away
#print axioms EpsNets3D.Transversals.Hard.Tower.over
#print axioms EpsNets3D.Transversals.Hard.Tower.higher
#print axioms EpsNets3D.Transversals.Hard.Tower.core_dis
#print axioms EpsNets3D.Transversals.Hard.Tower.core_step
#print axioms EpsNets3D.Transversals.Hard.Tower.step_iff
#print axioms EpsNets3D.Transversals.Hard.Tower.lamp_inj
#print axioms EpsNets3D.Transversals.Hard.Tower.point_inj
#print axioms EpsNets3D.Transversals.Hard.Tower.size
#print axioms EpsNets3D.Transversals.Hard.Tower.rule
#check EpsNets3D.Transversals.Hard.Tower.graph_cost
#check EpsNets3D.Transversals.Hard.Tower.Rule.cheapest
#check EpsNets3D.Transversals.Hard.Tower.Rule.interval
#check EpsNets3D.Transversals.Hard.Tower.Rule.source_lift
#check EpsNets3D.Transversals.Hard.Tower.Rule.graph_lift
#check EpsNets3D.Transversals.Hard.Tower.rule

#print axioms EpsNets3D.Transversals.Hard.Build.bits
#print axioms EpsNets3D.Transversals.Hard.Build.side
#print axioms EpsNets3D.Transversals.Hard.Build.cap
#print axioms EpsNets3D.Transversals.Hard.Build.above
#print axioms EpsNets3D.Transversals.Hard.Build.bits_pos
#print axioms EpsNets3D.Transversals.Hard.Build.bits_le
#print axioms EpsNets3D.Transversals.Hard.Build.pair
#print axioms EpsNets3D.Transversals.Hard.Build.large
#print axioms EpsNets3D.Transversals.Hard.Build.short
#print axioms EpsNets3D.Transversals.Hard.Build.side_pos
#print axioms EpsNets3D.Transversals.Hard.Build.scale_pos
#print axioms EpsNets3D.Transversals.Hard.Build.bit_bound
#print axioms EpsNets3D.Transversals.Hard.Build.side_le
#print axioms EpsNets3D.Transversals.Hard.Build.height
#print axioms EpsNets3D.Transversals.Hard.Build.moment_cap
#print axioms EpsNets3D.Transversals.Hard.Build.first_room
#print axioms EpsNets3D.Transversals.Hard.Build.length
#print axioms EpsNets3D.Transversals.Hard.Build.second_room
#print axioms EpsNets3D.Transversals.Hard.Build.Models
#print axioms EpsNets3D.Transversals.Hard.Build.dimensions
#print axioms EpsNets3D.Transversals.Hard.Build.assemble
#print axioms EpsNets3D.Transversals.Hard.Build.cards
#print axioms EpsNets3D.Transversals.Hard.Build.moment
#print axioms EpsNets3D.Transversals.Hard.Build.frequency
#print axioms EpsNets3D.Transversals.Hard.Build.projection
#print axioms EpsNets3D.Transversals.Hard.Rate.Gap
#print axioms EpsNets3D.Transversals.Hard.Rate.gap_ratio
#print axioms EpsNets3D.Transversals.Hard.Rate.single_ratio
#print axioms EpsNets3D.Transversals.Hard.Rate.Gap.adjust
#print axioms EpsNets3D.Transversals.Hard.Rate.model
#print axioms EpsNets3D.Transversals.Hard.Rate.density
#print axioms EpsNets3D.Transversals.Hard.Rate.repeatCount
#print axioms EpsNets3D.Transversals.Hard.Rate.baseSize
#print axioms EpsNets3D.Transversals.Hard.Rate.rows
#print axioms EpsNets3D.Transversals.Hard.Rate.clones
#print axioms EpsNets3D.Transversals.Hard.Rate.total
#print axioms EpsNets3D.Transversals.Hard.Rate.vertices
#print axioms EpsNets3D.Transversals.Hard.Rate.base_big
#print axioms EpsNets3D.Transversals.Hard.Rate.tower_budget
#print axioms EpsNets3D.Transversals.Hard.Rate.counts
#print axioms EpsNets3D.Transversals.Hard.Rate.stock
#print axioms EpsNets3D.Transversals.Hard.Rate.quadratic
#print axioms EpsNets3D.Transversals.Hard.Rate.both
#print axioms EpsNets3D.Transversals.Hard.Rate.Fits
#print axioms EpsNets3D.Transversals.Hard.Rate.Fits.raise
#print axioms EpsNets3D.Transversals.Hard.Rate.Fits.product
#print axioms EpsNets3D.Transversals.Hard.Rate.Fits.pow
#print axioms EpsNets3D.Transversals.Hard.Rate.Fits.double
#print axioms EpsNets3D.Transversals.Hard.Rate.const
#print axioms EpsNets3D.Transversals.Hard.Rate.linear
#print axioms EpsNets3D.Transversals.Hard.Rate.four
#print axioms EpsNets3D.Transversals.Hard.Rate.dep
#print axioms EpsNets3D.Transversals.Hard.Rate.coefficient
#print axioms EpsNets3D.Transversals.Hard.Rate.length_scale
#print axioms EpsNets3D.Transversals.Hard.Rate.multiplicity
#print axioms EpsNets3D.Transversals.Hard.Rate.overall
#print axioms EpsNets3D.Transversals.Hard.Rate.total_upper
#print axioms EpsNets3D.Transversals.Hard.Rate.prime
#print axioms EpsNets3D.Transversals.Hard.Rate.fixed
#print axioms EpsNets3D.Transversals.Hard.Rate.stretch
#print axioms EpsNets3D.Transversals.Hard.Rate.stretch_bounds
#print axioms EpsNets3D.Transversals.Hard.Rate.size_power
#print axioms EpsNets3D.Transversals.Hard.Rate.degree_bound
#print axioms EpsNets3D.Transversals.Hard.Rate.log_bound
#print axioms EpsNets3D.Transversals.Hard.Rate.near_linear
#check EpsNets3D.Transversals.Hard.Build.moment
#check EpsNets3D.Transversals.Hard.Build.projection
#check EpsNets3D.Transversals.Hard.Build.bit_bound
#check EpsNets3D.Transversals.Hard.Rate.both
#check EpsNets3D.Transversals.Hard.Rate.fixed
#check EpsNets3D.Transversals.Hard.Rate.near_linear

#print axioms EpsNets3D.Transversals.Hard.Reduce.many
#print axioms EpsNets3D.Transversals.Hard.Reduce.solvable
#print axioms EpsNets3D.Transversals.Hard.Reduce.row
#print axioms EpsNets3D.Transversals.Hard.Reduce.arity
#print axioms EpsNets3D.Transversals.Hard.Reduce.unique_rows
#print axioms EpsNets3D.Transversals.Hard.Reduce.part
#print axioms EpsNets3D.Transversals.Hard.Reduce.single
#print axioms EpsNets3D.Transversals.Hard.Reduce.sum_parts
#print axioms EpsNets3D.Transversals.Hard.Reduce.extract
#print axioms EpsNets3D.Transversals.Hard.Reduce.exact_cost
#print axioms EpsNets3D.Transversals.Hard.Reduce.Transfer
#print axioms EpsNets3D.Transversals.Hard.Reduce.euclid
#print axioms EpsNets3D.Transversals.Hard.Reduce.slack
#print axioms EpsNets3D.Transversals.Hard.Reduce.approximation
#print axioms EpsNets3D.Transversals.Hard.Reduce.pads
#print axioms EpsNets3D.Transversals.Hard.Reduce.padding
#print axioms EpsNets3D.Transversals.Hard.Reduce.Factor
#print axioms EpsNets3D.Transversals.Hard.Reduce.bundle
#print axioms EpsNets3D.Transversals.Hard.Reduce.instanceType
#print axioms EpsNets3D.Transversals.Hard.Reduce.length_formula
#print axioms EpsNets3D.Transversals.Hard.Reduce.range_bound
#print axioms EpsNets3D.Transversals.Hard.Reduce.directed
#print axioms EpsNets3D.Transversals.Hard.Reduce.directed_transfer
#print axioms EpsNets3D.Transversals.Hard.Reduce.hyperbolic
#print axioms EpsNets3D.Transversals.Hard.Reduce.hyper_transfer
#check EpsNets3D.Transversals.Hard.Reduce.exact_cost
#check EpsNets3D.Transversals.Hard.Reduce.approximation
#check EpsNets3D.Transversals.Hard.Reduce.directed_transfer
#check EpsNets3D.Transversals.Hard.Reduce.hyper_transfer

#print axioms EpsNets3D.Transversals.Hard.Face.only
#print axioms EpsNets3D.Transversals.Hard.Face.dominate
#print axioms EpsNets3D.Transversals.Hard.Face.all
#print axioms EpsNets3D.Transversals.Hard.Face.complete
#print axioms EpsNets3D.Transversals.Hard.Face.extend
#print axioms EpsNets3D.Transversals.Hard.Face.Zero
#print axioms EpsNets3D.Transversals.Hard.Face.zeroed
#print axioms EpsNets3D.Transversals.Hard.Face.reduce_sum
#print axioms EpsNets3D.Transversals.Hard.Face.reduce_load
#print axioms EpsNets3D.Transversals.Hard.Face.feasible
#print axioms EpsNets3D.Transversals.Hard.Face.shrink
#print axioms EpsNets3D.Transversals.Hard.Face.shrink_psd
#print axioms EpsNets3D.Transversals.Hard.Face.fractional
#print axioms EpsNets3D.Transversals.Hard.Face.second
#print axioms EpsNets3D.Transversals.Hard.Face.positive
#print axioms EpsNets3D.Transversals.Hard.Face.fractional_eq
#print axioms EpsNets3D.Transversals.Hard.Face.second_eq
#print axioms EpsNets3D.Transversals.Hard.Face.positive_eq
#print axioms EpsNets3D.Transversals.Hard.Face.edges
#print axioms EpsNets3D.Transversals.Hard.Cut.Pt
#print axioms EpsNets3D.Transversals.Hard.Cut.Missing
#print axioms EpsNets3D.Transversals.Hard.Cut.alternative
#print axioms EpsNets3D.Transversals.Hard.Cut.good_missing
#print axioms EpsNets3D.Transversals.Hard.Cut.necessary
#print axioms EpsNets3D.Transversals.Hard.Cut.improves
#print axioms EpsNets3D.Transversals.Hard.Cut.optional
#print axioms EpsNets3D.Transversals.Hard.Cut.live
#print axioms EpsNets3D.Transversals.Hard.Cut.unordered
#print axioms EpsNets3D.Transversals.Hard.Cut.included
#print axioms EpsNets3D.Transversals.Hard.Cut.reflex
#print axioms EpsNets3D.Transversals.Hard.Cut.unique
#print axioms EpsNets3D.Transversals.Hard.Cut.Site
#print axioms EpsNets3D.Transversals.Hard.Cut.rangeDist
#print axioms EpsNets3D.Transversals.Hard.Cut.strict
#print axioms EpsNets3D.Transversals.Hard.Cut.skipped
#print axioms EpsNets3D.Transversals.Hard.Cut.not_forced
#print axioms EpsNets3D.Transversals.Hard.Cut.corridor
#print axioms EpsNets3D.Transversals.Hard.Cut.left
#print axioms EpsNets3D.Transversals.Hard.Cut.tooth
#print axioms EpsNets3D.Transversals.Hard.Cut.far
#print axioms EpsNets3D.Transversals.Hard.Cut.corridor_size
#print axioms EpsNets3D.Transversals.Hard.Cut.forward
#print axioms EpsNets3D.Transversals.Hard.Cut.backward
#print axioms EpsNets3D.Transversals.Hard.Cut.long_back
#print axioms EpsNets3D.Transversals.Hard.Cut.minimal
#print axioms EpsNets3D.Transversals.Hard.Cut.possible
#print axioms EpsNets3D.Transversals.Hard.Cut.live_min
#print axioms EpsNets3D.Transversals.Hard.Cut.omit_edge
#print axioms EpsNets3D.Transversals.Hard.Cut.obstruction
#print axioms EpsNets3D.Transversals.Hard.Cut.Four
#print axioms EpsNets3D.Transversals.Hard.Cut.sample
#print axioms EpsNets3D.Transversals.Hard.Cut.actual
#print axioms EpsNets3D.Transversals.Hard.Cut.gabriel
#print axioms EpsNets3D.Transversals.Hard.Cut.disc
#print axioms EpsNets3D.Transversals.Hard.Cut.hundred
#print axioms EpsNets3D.Transversals.Hard.Cut.test
#print axioms EpsNets3D.Transversals.Hard.Cut.diameter
#print axioms EpsNets3D.Transversals.Hard.Cut.failure
#print axioms EpsNets3D.Transversals.Hard.Cut.cost_pos
#print axioms EpsNets3D.Transversals.Hard.Cut.strict_plane
#print axioms EpsNets3D.Transversals.Hard.Cut.strict_disk
#print axioms EpsNets3D.Transversals.Hard.Cut.balance
#print axioms EpsNets3D.Transversals.Hard.Limited.Perm
#print axioms EpsNets3D.Transversals.Hard.Limited.move
#print axioms EpsNets3D.Transversals.Hard.Limited.fiber
#print axioms EpsNets3D.Transversals.Hard.Limited.transitive
#print axioms EpsNets3D.Transversals.Hard.Limited.uniform
#print axioms EpsNets3D.Transversals.Hard.Limited.stays
#print axioms EpsNets3D.Transversals.Hard.Limited.count
#print axioms EpsNets3D.Transversals.Hard.Limited.all
#print axioms EpsNets3D.Transversals.Hard.Limited.event
#print axioms EpsNets3D.Transversals.Hard.Limited.probability
#print axioms EpsNets3D.Transversals.Hard.Limited.up
#print axioms EpsNets3D.Transversals.Hard.Limited.monotone
#print axioms EpsNets3D.Transversals.Hard.Limited.down
#print axioms EpsNets3D.Transversals.Hard.Limited.Pair
#print axioms EpsNets3D.Transversals.Hard.Limited.trap
#print axioms EpsNets3D.Transversals.Hard.Limited.trap_size
#print axioms EpsNets3D.Transversals.Hard.Limited.ratio
#print axioms EpsNets3D.Transversals.Hard.Limited.pairs
#print axioms EpsNets3D.Transversals.Hard.Limited.failure
#print axioms EpsNets3D.Transversals.Hard.Limited.single
#print axioms EpsNets3D.Transversals.Hard.Limited.terms
#print axioms EpsNets3D.Transversals.Hard.Limited.Table
#print axioms EpsNets3D.Transversals.Hard.Limited.Escapes
#print axioms EpsNets3D.Transversals.Hard.Limited.tables
#check EpsNets3D.Transversals.Hard.Face.edges
#check EpsNets3D.Transversals.Hard.Cut.necessary
#check EpsNets3D.Transversals.Hard.Cut.obstruction
#check EpsNets3D.Transversals.Hard.Cut.failure
#check EpsNets3D.Transversals.Hard.Cut.strict_plane
#check EpsNets3D.Transversals.Hard.Cut.strict_disk
#check EpsNets3D.Transversals.Hard.Limited.tables

#print axioms EpsNets3D.Transversals.CheckRows.Maps
#print axioms EpsNets3D.Transversals.CheckRows.clause_count
#print axioms EpsNets3D.Transversals.CheckRows.matching_of_fresh
#print axioms EpsNets3D.Transversals.CheckRows.RowsAt
#print axioms EpsNets3D.Transversals.CheckRows.of_partners
#check EpsNets3D.Transversals.CheckRows.of_partners

#print axioms EpsNets3D.Transversals.Hard.Limited.slots_exact
#print axioms EpsNets3D.Transversals.Hard.Limited.right_exact
#print axioms EpsNets3D.Transversals.Hard.Limited.occurrences
#print axioms EpsNets3D.Transversals.Hard.Limited.count_occurrences
#print axioms EpsNets3D.Transversals.Hard.Limited.transfer_right
#print axioms EpsNets3D.Transversals.Hard.Limited.transfer_left
#print axioms EpsNets3D.Transversals.Hard.Limited.trapped
#print axioms EpsNets3D.Transversals.Hard.Limited.crowded
#print axioms EpsNets3D.Transversals.Hard.Limited.extend_matching
#print axioms EpsNets3D.Transversals.Hard.Limited.all_splits
#print axioms EpsNets3D.Transversals.Hard.Limited.bounded_family
#print axioms EpsNets3D.Transversals.Hard.Limited.optimum_matrix
#print axioms EpsNets3D.Transversals.Hard.Limited.full_cover
#print axioms EpsNets3D.Transversals.Hard.Limited.subrank
#print axioms EpsNets3D.Transversals.Hard.Limited.cover_size
#print axioms EpsNets3D.Transversals.Hard.Limited.consequences
#check EpsNets3D.Transversals.Hard.Limited.count_occurrences
#check EpsNets3D.Transversals.Hard.Limited.bounded_family
#check EpsNets3D.Transversals.Hard.Limited.consequences

#print axioms EpsNets3D.Transversals.Hard.Affine.same
#print axioms EpsNets3D.Transversals.Hard.Affine.constant_test
#print axioms EpsNets3D.Transversals.Hard.Affine.dilute
#print axioms EpsNets3D.Transversals.Hard.Affine.at_dilute
#print axioms EpsNets3D.Transversals.Hard.Affine.state
#print axioms EpsNets3D.Transversals.Hard.Affine.valid
#print axioms EpsNets3D.Transversals.Hard.Affine.price
#print axioms EpsNets3D.Transversals.Hard.Affine.Site
#print axioms EpsNets3D.Transversals.Hard.Affine.IsLine
#print axioms EpsNets3D.Transversals.Hard.Affine.Line
#print axioms EpsNets3D.Transversals.Hard.Affine.through
#print axioms EpsNets3D.Transversals.Hard.Affine.size
#print axioms EpsNets3D.Transversals.Hard.Affine.doubles
#print axioms EpsNets3D.Transversals.Hard.Affine.line_points
#print axioms EpsNets3D.Transversals.Hard.Affine.length
#print axioms EpsNets3D.Transversals.Hard.Affine.row
#print axioms EpsNets3D.Transversals.Hard.Affine.rows_injective
#print axioms EpsNets3D.Transversals.Hard.Affine.feasible
#print axioms EpsNets3D.Transversals.Hard.Affine.dir
#print axioms EpsNets3D.Transversals.Hard.Affine.diff
#print axioms EpsNets3D.Transversals.Hard.Affine.axial
#print axioms EpsNets3D.Transversals.Hard.Affine.on_axis
#print axioms EpsNets3D.Transversals.Hard.Affine.weight
#print axioms EpsNets3D.Transversals.Hard.Affine.estimate
#print axioms EpsNets3D.Transversals.Hard.Affine.local_le
#print axioms EpsNets3D.Transversals.Hard.Affine.pos
#print axioms EpsNets3D.Transversals.Hard.Affine.load_split
#print axioms EpsNets3D.Transversals.Hard.Affine.euclid_load
#print axioms EpsNets3D.Transversals.Hard.Affine.hyper_load
#print axioms EpsNets3D.Transversals.Hard.Affine.centered
#print axioms EpsNets3D.Transversals.Hard.Affine.euclid_lower
#print axioms EpsNets3D.Transversals.Hard.Affine.hyper_lower
#print axioms EpsNets3D.Transversals.Hard.Affine.LevelOne
#print axioms EpsNets3D.Transversals.Hard.Affine.common
#print axioms EpsNets3D.Transversals.Hard.Affine.base_value
#print axioms EpsNets3D.Transversals.Hard.Affine.euclidean_value
#print axioms EpsNets3D.Transversals.Hard.Affine.hyperbolic_value
#print axioms EpsNets3D.Transversals.Hard.Affine.free
#print axioms EpsNets3D.Transversals.Hard.Affine.integral
#print axioms EpsNets3D.Transversals.Hard.Affine.dense
#print axioms EpsNets3D.Transversals.Hard.Affine.all_limit
#print axioms EpsNets3D.Transversals.Hard.Affine.ratio
#print axioms EpsNets3D.Transversals.Hard.Affine.ratio_limit
#print axioms EpsNets3D.Transversals.Hard.Affine.spaceSize
#print axioms EpsNets3D.Transversals.Hard.Affine.models
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.coin
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.on_monomial
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.as_state
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.price
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.span
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.atom
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.flag
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.unit
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.single
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.pair
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.delta
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.energy
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.weight
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.form
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.symmetric
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.linear_add
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.linear_smul
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.weight_atom
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.energy_atom
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.with_unit
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.with_bits
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.extend
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.gram
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.variance
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.positive
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.local_test
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.fourth
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.exact_arity
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.cost_bound
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.ten
#print axioms EpsNets3D.Transversals.Hard.ProductLaw.geometric
#check EpsNets3D.Transversals.Hard.Affine.models
#check EpsNets3D.Transversals.Hard.Affine.ratio_limit
#check EpsNets3D.Transversals.Hard.ProductLaw.fourth
#check EpsNets3D.Transversals.Hard.ProductLaw.ten
#check EpsNets3D.Transversals.Hard.ProductLaw.geometric

#print axioms EpsNets3D.Transversals.Hard.Packing.width
#print axioms EpsNets3D.Transversals.Hard.Packing.ones
#print axioms EpsNets3D.Transversals.Hard.Packing.encode
#print axioms EpsNets3D.Transversals.Hard.Packing.small
#print axioms EpsNets3D.Transversals.Hard.Packing.tile
#print axioms EpsNets3D.Transversals.Hard.Packing.bits
#print axioms EpsNets3D.Transversals.Hard.Packing.double
#print axioms EpsNets3D.Transversals.Hard.Packing.limit
#print axioms EpsNets3D.Transversals.Hard.Packing.left
#print axioms EpsNets3D.Transversals.Hard.Packing.right
#print axioms EpsNets3D.Transversals.Hard.Packing.full
#print axioms EpsNets3D.Transversals.Hard.Packing.count_insert
#print axioms EpsNets3D.Transversals.Hard.Packing.column
#print axioms EpsNets3D.Transversals.Hard.Packing.lit
#print axioms EpsNets3D.Transversals.Hard.Packing.sparse
#print axioms EpsNets3D.Transversals.Hard.Packing.cheap
#print axioms EpsNets3D.Transversals.Hard.Packing.mask
#print axioms EpsNets3D.Transversals.Hard.Packing.allRows
#print axioms EpsNets3D.Transversals.Hard.Packing.pass
#print axioms EpsNets3D.Transversals.Hard.Packing.Hits
#print axioms EpsNets3D.Transversals.Hard.Packing.clause
#print axioms EpsNets3D.Transversals.Hard.Packing.hit
#print axioms EpsNets3D.Transversals.Hard.Packing.ruled
#print axioms EpsNets3D.Transversals.Hard.Packing.family
#print axioms EpsNets3D.Transversals.Hard.Packing.lower
#print axioms EpsNets3D.Transversals.Hard.Packing.legal
#print axioms EpsNets3D.Transversals.Hard.Packing.legal_card
#print axioms EpsNets3D.Transversals.Hard.Packing.accepts
#print axioms EpsNets3D.Transversals.Hard.Packing.upper
#print axioms EpsNets3D.Transversals.Hard.Packing.optimum
#print axioms EpsNets3D.Transversals.Hard.Packing.sorted
#print axioms EpsNets3D.Transversals.Hard.Packing.clean
#print axioms EpsNets3D.Transversals.Hard.Packing.Example
#print axioms EpsNets3D.Transversals.Hard.Packing.example_of
#print axioms EpsNets3D.Transversals.Hard.Packing.sts
#print axioms EpsNets3D.Transversals.Hard.Packing.sts_lower
#print axioms EpsNets3D.Transversals.Hard.Packing.sts_cover
#print axioms EpsNets3D.Transversals.Hard.Packing.sts_example
#print axioms EpsNets3D.Transversals.Hard.Packing.four
#print axioms EpsNets3D.Transversals.Hard.Packing.four_lower
#print axioms EpsNets3D.Transversals.Hard.Packing.four_cover
#print axioms EpsNets3D.Transversals.Hard.Packing.four_example
#print axioms EpsNets3D.Transversals.Hard.Packing.ternary
#print axioms EpsNets3D.Transversals.Hard.Packing.ternary_lower
#print axioms EpsNets3D.Transversals.Hard.Packing.ternary_cover
#print axioms EpsNets3D.Transversals.Hard.Packing.ternary_example
#print axioms EpsNets3D.Transversals.Hard.SparseCode.Wide
#print axioms EpsNets3D.Transversals.Hard.SparseCode.Fits
#print axioms EpsNets3D.Transversals.Hard.SparseCode.expansion
#print axioms EpsNets3D.Transversals.Hard.SparseCode.agrees
#print axioms EpsNets3D.Transversals.Hard.SparseCode.same
#print axioms EpsNets3D.Transversals.Hard.SparseCode.valid
#print axioms EpsNets3D.Transversals.Hard.SparseCode.test
#print axioms EpsNets3D.Transversals.Hard.SparseCode.traverse
#print axioms EpsNets3D.Transversals.Hard.SparseCode.visit
#print axioms EpsNets3D.Transversals.Hard.SparseCode.unionRows
#print axioms EpsNets3D.Transversals.Hard.SparseCode.certificates
#print axioms EpsNets3D.Transversals.Hard.SparseCode.tested
#print axioms EpsNets3D.Transversals.Hard.SparseCode.Labelling
#print axioms EpsNets3D.Transversals.Hard.SparseCode.image_eq
#print axioms EpsNets3D.Transversals.Hard.SparseCode.realize
#print axioms EpsNets3D.Transversals.Hard.SparseCode.verified
#print axioms EpsNets3D.Transversals.Hard.SparseCode.Checked
#print axioms EpsNets3D.Transversals.Hard.SparseCode.certify
#print axioms EpsNets3D.Transversals.Hard.SparseCode.binary
#print axioms EpsNets3D.Transversals.Hard.SparseCode.binary_moment
#print axioms EpsNets3D.Transversals.Hard.SparseCode.binary_optimum
#print axioms EpsNets3D.Transversals.Hard.SparseCode.ternaryFour
#print axioms EpsNets3D.Transversals.Hard.SparseCode.ternaryFour_moment
#print axioms EpsNets3D.Transversals.Hard.SparseCode.ternaryFour_optimum
#print axioms EpsNets3D.Transversals.Hard.SparseCode.binarySix
#print axioms EpsNets3D.Transversals.Hard.SparseCode.binarySix_moment
#print axioms EpsNets3D.Transversals.Hard.SparseCode.binarySix_optimum
#print axioms EpsNets3D.Transversals.Hard.SparseCode.roomy
#print axioms EpsNets3D.Transversals.Hard.SparseCode.Separated
#print axioms EpsNets3D.Transversals.Hard.SparseCode.cycles
#print axioms EpsNets3D.Transversals.Hard.SparseCode.distances
#check EpsNets3D.Transversals.Hard.Packing.sts_example
#check EpsNets3D.Transversals.Hard.Packing.four_example
#check EpsNets3D.Transversals.Hard.Packing.ternary_example
#check EpsNets3D.Transversals.Hard.SparseCode.certify
#check EpsNets3D.Transversals.Hard.SparseCode.binary_moment
#check EpsNets3D.Transversals.Hard.SparseCode.ternaryFour_moment
#check EpsNets3D.Transversals.Hard.SparseCode.binarySix_moment
#check EpsNets3D.Transversals.Hard.SparseCode.distances

-- 矩形多门槛的局部代价和任意窗口紧阶。
#print axioms EpsNets3D.Transversals.Menu.Charge
#print axioms EpsNets3D.Transversals.Menu.Charge.mono
#print axioms EpsNets3D.Transversals.Menu.Charge.lift
#print axioms EpsNets3D.Transversals.Menu.Charge.lower
#print axioms EpsNets3D.Transversals.Menu.Charge.add
#print axioms EpsNets3D.Transversals.Menu.Charge.finish
#print axioms EpsNets3D.Transversals.Menu.restrict_full
#print axioms EpsNets3D.Transversals.Menu.sweep_charge
#print axioms EpsNets3D.Transversals.Menu.band
#print axioms EpsNets3D.Transversals.Menu.whole
#print axioms EpsNets3D.Transversals.Menu.whole_interval
#print axioms EpsNets3D.Transversals.Menu.to_ends
#print axioms EpsNets3D.Transversals.Menu.band_width
#print axioms EpsNets3D.Transversals.Menu.loss
#print axioms EpsNets3D.Transversals.Menu.small_power
#print axioms EpsNets3D.Transversals.Menu.uniform_price
#print axioms EpsNets3D.Transversals.Menu.bounded_efficiency
#print axioms EpsNets3D.Transversals.Menu.half_interval
#print axioms EpsNets3D.Transversals.Menu.budget
#print axioms EpsNets3D.Transversals.Menu.length
#print axioms EpsNets3D.Transversals.Menu.length_ge
#print axioms EpsNets3D.Transversals.Menu.dec
#print axioms EpsNets3D.Transversals.Menu.budget_pos
#print axioms EpsNets3D.Transversals.Menu.levels
#print axioms EpsNets3D.Transversals.Menu.tariff
#print axioms EpsNets3D.Transversals.Menu.mass_nonneg
#print axioms EpsNets3D.Transversals.Menu.tariff_nonneg
#print axioms EpsNets3D.Transversals.Menu.cross_charge
#print axioms EpsNets3D.Transversals.Menu.join_cost
#print axioms EpsNets3D.Transversals.Menu.Regional
#print axioms EpsNets3D.Transversals.Menu.grow
#print axioms EpsNets3D.Transversals.Menu.local_rows
#print axioms EpsNets3D.Transversals.Menu.width_split
#print axioms EpsNets3D.Transversals.Menu.width_ratio
#print axioms EpsNets3D.Transversals.Menu.band_mass
#print axioms EpsNets3D.Transversals.Menu.upper_all
#print axioms EpsNets3D.Transversals.Menu.pointwise
#print axioms EpsNets3D.Transversals.Menu.small_cut
#print axioms EpsNets3D.Transversals.Menu.small_score
#print axioms EpsNets3D.Transversals.Menu.peak_ratio
#print axioms EpsNets3D.Transversals.Menu.upper_budget
#print axioms EpsNets3D.Transversals.Menu.trim_price
#print axioms EpsNets3D.Transversals.Menu.selected
#print axioms EpsNets3D.Transversals.Menu.localized
#print axioms EpsNets3D.Transversals.Menu.samples
#print axioms EpsNets3D.Transversals.Menu.lower_budget
#print axioms EpsNets3D.Transversals.Menu.sharp_menu
#print axioms EpsNets3D.Transversals.Menu.paid
#print axioms EpsNets3D.Transversals.Menu.allowance
#print axioms EpsNets3D.Transversals.Menu.allowance_pos
#print axioms EpsNets3D.Transversals.Menu.success
#print axioms EpsNets3D.Transversals.Menu.many
#print axioms EpsNets3D.Transversals.Menu.cut
#print axioms EpsNets3D.Transversals.Menu.score
#print axioms EpsNets3D.Transversals.Menu.family
#print axioms EpsNets3D.Transversals.Menu.positive
#print axioms EpsNets3D.Transversals.Menu.lower_all
#print axioms EpsNets3D.Transversals.Menu.score_le
#print axioms EpsNets3D.Transversals.Menu.cut_ge
#print axioms EpsNets3D.Transversals.Menu.cut_lt
#print axioms EpsNets3D.Transversals.Menu.wide
#print axioms EpsNets3D.Transversals.Menu.width
#print axioms EpsNets3D.Transversals.Menu.height
#print axioms EpsNets3D.Transversals.Menu.width_ge
#print axioms EpsNets3D.Transversals.Menu.width_anti
#print axioms EpsNets3D.Transversals.Menu.height_pos
#print axioms EpsNets3D.Transversals.Menu.height_bound
#print axioms EpsNets3D.Transversals.Menu.tree_fit
#print axioms EpsNets3D.Transversals.Menu.localized_cost
#check EpsNets3D.Transversals.Menu.localized_cost
#check EpsNets3D.Transversals.Menu.pointwise
#check EpsNets3D.Transversals.Menu.sharp_menu
#check EpsNets3D.Transversals.Menu.uniform_price
#check EpsNets3D.Transversals.Menu.bounded_efficiency

-- 线段深度、外部密度界和三点最优值。
#print axioms EpsNets3D.Transversals.Depth.Deep
#print axioms EpsNets3D.Transversals.Depth.Caps
#print axioms EpsNets3D.Transversals.Depth.shift
#print axioms EpsNets3D.Transversals.Depth.light
#print axioms EpsNets3D.Transversals.Depth.pairs
#print axioms EpsNets3D.Transversals.Depth.ten
#print axioms EpsNets3D.Transversals.Depth.Caps.test
#print axioms EpsNets3D.Transversals.Depth.Caps.bad
#print axioms EpsNets3D.Transversals.Depth.Caps.outside
#print axioms EpsNets3D.Transversals.Depth.Spread
#print axioms EpsNets3D.Transversals.Depth.Caps.spread
#print axioms EpsNets3D.Transversals.Depth.miss
#print axioms EpsNets3D.Transversals.Depth.gap_three
#print axioms EpsNets3D.Transversals.Depth.inverted
#print axioms EpsNets3D.Transversals.Depth.triples
#print axioms EpsNets3D.Transversals.Depth.missing
#print axioms EpsNets3D.Transversals.Depth.Density
#print axioms EpsNets3D.Transversals.Depth.Caps.draw
#print axioms EpsNets3D.Transversals.Depth.depth
#print axioms EpsNets3D.Transversals.Depth.segment
#print axioms EpsNets3D.Transversals.Depth.vanish_five
#print axioms EpsNets3D.Transversals.Depth.pos_of_balance
#print axioms EpsNets3D.Transversals.Depth.pos
#print axioms EpsNets3D.Transversals.Depth.minority
#print axioms EpsNets3D.Transversals.Depth.first_rel
#print axioms EpsNets3D.Transversals.Depth.second_rel
#print axioms EpsNets3D.Transversals.Depth.resample
#print axioms EpsNets3D.Transversals.Depth.Caps.one
#print axioms EpsNets3D.Transversals.Depth.Caps.three
#print axioms EpsNets3D.Transversals.Depth.forced
#print axioms EpsNets3D.Transversals.Depth.six_heavy
#print axioms EpsNets3D.Transversals.Depth.heavy_gap
#print axioms EpsNets3D.Transversals.Depth.Isolated
#print axioms EpsNets3D.Transversals.Depth.Isolated.forbids
#print axioms EpsNets3D.Transversals.Depth.Isolated.strict
#print axioms EpsNets3D.Transversals.Depth.sixth
#check EpsNets3D.Transversals.Depth.sixth
#check EpsNets3D.Transversals.Depth.segment
#check EpsNets3D.Transversals.Depth.gap_three
#check EpsNets3D.Transversals.Depth.inverted
#check EpsNets3D.Transversals.Depth.six_heavy
#check EpsNets3D.Transversals.Depth.heavy_gap

-- 球迹在连续变形与舍入中的保持，含任意限制与显式误差。
#print axioms EpsNets3D.Transversals.Stability.rowMap
#print axioms EpsNets3D.Transversals.Stability.Free
#print axioms EpsNets3D.Transversals.Stability.Pattern
#print axioms EpsNets3D.Transversals.Stability.Free.bound
#print axioms EpsNets3D.Transversals.Stability.Free.repair
#print axioms EpsNets3D.Transversals.Stability.Free.normalized
#print axioms EpsNets3D.Transversals.Stability.Coeff
#print axioms EpsNets3D.Transversals.Stability.lifted
#print axioms EpsNets3D.Transversals.Stability.sign
#print axioms EpsNets3D.Transversals.Stability.sign_ne
#print axioms EpsNets3D.Transversals.Stability.OpenTrace
#print axioms EpsNets3D.Transversals.Stability.power
#print axioms EpsNets3D.Transversals.Stability.realize
#print axioms EpsNets3D.Transversals.Stability.decode
#print axioms EpsNets3D.Transversals.Stability.clopen
#print axioms EpsNets3D.Transversals.Stability.continuation
#print axioms EpsNets3D.Transversals.Stability.product_diff
#print axioms EpsNets3D.Transversals.Stability.det_diff
#print axioms EpsNets3D.Transversals.Stability.vary
#print axioms EpsNets3D.Transversals.Stability.move_gap
#print axioms EpsNets3D.Transversals.Stability.Free.of_square
#print axioms EpsNets3D.Transversals.Stability.Free.gap
#print axioms EpsNets3D.Transversals.Stability.cost
#print axioms EpsNets3D.Transversals.Stability.check_minors
#print axioms EpsNets3D.Transversals.Stability.dyadic_minors
#print axioms EpsNets3D.Transversals.Stability.rounding
#print axioms EpsNets3D.Transversals.Stability.row_bound
#print axioms EpsNets3D.Transversals.Stability.shifted
#print axioms EpsNets3D.Transversals.Stability.square
#print axioms EpsNets3D.Transversals.Stability.Free.of_det
#print axioms EpsNets3D.Transversals.Stability.rows_ct
#print axioms EpsNets3D.Transversals.Stability.empty
#print axioms EpsNets3D.Transversals.Stability.traces
#print axioms EpsNets3D.Transversals.Stability.minor
#print axioms EpsNets3D.Transversals.Stability.restriction
#check EpsNets3D.Transversals.Stability.Free.repair
#check EpsNets3D.Transversals.Stability.continuation
#check EpsNets3D.Transversals.Stability.traces
#check EpsNets3D.Transversals.Stability.restriction
#check EpsNets3D.Transversals.Stability.rounding
#check EpsNets3D.Transversals.Stability.det_diff
#check EpsNets3D.Transversals.Stability.dyadic_minors

-- 任意依赖窗口的指数尾界及几乎处处控制。
#print axioms EpsNets3D.Transversals.Blocks.tilt
#print axioms EpsNets3D.Transversals.Blocks.cap
#print axioms EpsNets3D.Transversals.Blocks.tilt_pos
#print axioms EpsNets3D.Transversals.Blocks.tilt_price
#print axioms EpsNets3D.Transversals.Blocks.chord
#print axioms EpsNets3D.Transversals.Blocks.rare_events
#print axioms EpsNets3D.Transversals.Blocks.simultaneous
#print axioms EpsNets3D.Transversals.Blocks.exp_integrable
#print axioms EpsNets3D.Transversals.Blocks.exp_integral
#print axioms EpsNets3D.Transversals.Blocks.windows
#print axioms EpsNets3D.Transversals.Blocks.absorbs
#print axioms EpsNets3D.Transversals.Blocks.capped_tail
#check EpsNets3D.Transversals.Blocks.tilt_price
#check EpsNets3D.Transversals.Blocks.capped_tail
#check EpsNets3D.Transversals.Blocks.simultaneous
#check EpsNets3D.Transversals.Blocks.windows

-- 七元三列的四十五个开球迹与四个不可能迹。
#print axioms EpsNets3D.Transversals.Roster.site
#print axioms EpsNets3D.Transversals.Roster.hit
#print axioms EpsNets3D.Transversals.Roster.ball
#print axioms EpsNets3D.Transversals.Roster.omitted
#print axioms EpsNets3D.Transversals.Roster.pair
#print axioms EpsNets3D.Transversals.Roster.distinct
#print axioms EpsNets3D.Transversals.Roster.separate
#print axioms EpsNets3D.Transversals.Roster.split
#print axioms EpsNets3D.Transversals.Roster.valid
#print axioms EpsNets3D.Transversals.Roster.encounters
#print axioms EpsNets3D.Transversals.Roster.all_pairs
#print axioms EpsNets3D.Transversals.Roster.site_inj
#print axioms EpsNets3D.Transversals.Roster.exact_count
#print axioms EpsNets3D.Transversals.Roster.sq
#print axioms EpsNets3D.Transversals.Roster.diff
#print axioms EpsNets3D.Transversals.Roster.total
#print axioms EpsNets3D.Transversals.Roster.signs
#print axioms EpsNets3D.Transversals.Roster.balance
#print axioms EpsNets3D.Transversals.Roster.power
#print axioms EpsNets3D.Transversals.Roster.test
#print axioms EpsNets3D.Transversals.Roster.form
#print axioms EpsNets3D.Transversals.Roster.identity
#print axioms EpsNets3D.Transversals.Roster.combine
#print axioms EpsNets3D.Transversals.Roster.impossible
#print axioms EpsNets3D.Transversals.Roster.slack
#print axioms EpsNets3D.Transversals.Roster.margins
#print axioms EpsNets3D.Transversals.Roster.Can
#print axioms EpsNets3D.Transversals.Roster.good
#check EpsNets3D.Transversals.Roster.margins
#check EpsNets3D.Transversals.Roster.balance
#check EpsNets3D.Transversals.Roster.all_pairs
#check EpsNets3D.Transversals.Roster.exact_count

-- 三维开球缺失点对的补点数与所有四点、三点迹。
#print axioms EpsNets3D.Transversals.Pairs.cross
#print axioms EpsNets3D.Transversals.Pairs.tied_one
#print axioms EpsNets3D.Transversals.Pairs.tied
#print axioms EpsNets3D.Transversals.Pairs.Outside
#print axioms EpsNets3D.Transversals.Pairs.outside
#print axioms EpsNets3D.Transversals.Pairs.Completions
#print axioms EpsNets3D.Transversals.Pairs.completion_iff
#print axioms EpsNets3D.Transversals.Pairs.witness
#print axioms EpsNets3D.Transversals.Pairs.of_tie
#print axioms EpsNets3D.Transversals.Pairs.missed
#print axioms EpsNets3D.Transversals.Pairs.cap
#print axioms EpsNets3D.Transversals.Pairs.drop_contact
#print axioms EpsNets3D.Transversals.Pairs.joint
#print axioms EpsNets3D.Transversals.Pairs.face
#print axioms EpsNets3D.Transversals.Pairs.all_faces
#print axioms EpsNets3D.Transversals.Pairs.plane
#print axioms EpsNets3D.Transversals.Pairs.dim_plane
#print axioms EpsNets3D.Transversals.Pairs.shift_iff
#print axioms EpsNets3D.Transversals.Pairs.region
#print axioms EpsNets3D.Transversals.Pairs.capacity
#print axioms EpsNets3D.Transversals.Pairs.E
#print axioms EpsNets3D.Transversals.Pairs.Exact
#print axioms EpsNets3D.Transversals.Pairs.gap
#print axioms EpsNets3D.Transversals.Pairs.along
#print axioms EpsNets3D.Transversals.Pairs.pos_iff
#print axioms EpsNets3D.Transversals.Pairs.gap_eq
#print axioms EpsNets3D.Transversals.Pairs.gap_along
#print axioms EpsNets3D.Transversals.Pairs.flip
#print axioms EpsNets3D.Transversals.Pairs.trans
#print axioms EpsNets3D.Transversals.Pairs.Exact.separate
#print axioms EpsNets3D.Transversals.Pairs.of_separate
#check EpsNets3D.Transversals.Pairs.capacity
#check EpsNets3D.Transversals.Pairs.all_faces

-- 椭圆真实导数、三弦乘积、割线正权平均、临界曲率和任意标记的扫描界。
#print axioms EpsNets3D.Transversals.Curvature.rad
#print axioms EpsNets3D.Transversals.Curvature.root
#print axioms EpsNets3D.Transversals.Curvature.height
#print axioms EpsNets3D.Transversals.Curvature.slope
#print axioms EpsNets3D.Transversals.Curvature.speed
#print axioms EpsNets3D.Transversals.Curvature.root_pos
#print axioms EpsNets3D.Transversals.Curvature.root_sq
#print axioms EpsNets3D.Transversals.Curvature.ellipse
#print axioms EpsNets3D.Transversals.Curvature.speed_sq
#print axioms EpsNets3D.Transversals.Curvature.rad_diff
#print axioms EpsNets3D.Transversals.Curvature.root_diff
#print axioms EpsNets3D.Transversals.Curvature.height_diff
#print axioms EpsNets3D.Transversals.Curvature.speed_diff
#print axioms EpsNets3D.Transversals.Curvature.slope_diff
#print axioms EpsNets3D.Transversals.Curvature.line
#print axioms EpsNets3D.Transversals.Curvature.prod
#print axioms EpsNets3D.Transversals.Curvature.eq_of_coord
#print axioms EpsNets3D.Transversals.Curvature.chord
#print axioms EpsNets3D.Transversals.Curvature.shares
#print axioms EpsNets3D.Transversals.Curvature.inside
#print axioms EpsNets3D.Transversals.Curvature.norm2
#print axioms EpsNets3D.Transversals.Curvature.area
#print axioms EpsNets3D.Transversals.Curvature.gram
#print axioms EpsNets3D.Transversals.Curvature.circle_prod
#print axioms EpsNets3D.Transversals.Curvature.through
#print axioms EpsNets3D.Transversals.Curvature.scale_side
#print axioms EpsNets3D.Transversals.Curvature.scale_prod
#print axioms EpsNets3D.Transversals.Curvature.common
#print axioms EpsNets3D.Transversals.Curvature.second
#print axioms EpsNets3D.Transversals.Curvature.third
#print axioms EpsNets3D.Transversals.Curvature.fourth
#print axioms EpsNets3D.Transversals.Curvature.third_diff
#print axioms EpsNets3D.Transversals.Curvature.fourth_diff
#print axioms EpsNets3D.Transversals.Curvature.derivatives
#print axioms EpsNets3D.Transversals.Curvature.jet
#print axioms EpsNets3D.Transversals.Curvature.fourth_detect
#print axioms EpsNets3D.Transversals.Curvature.critical
#print axioms EpsNets3D.Transversals.Curvature.loss
#print axioms EpsNets3D.Transversals.Curvature.ratio
#print axioms EpsNets3D.Transversals.Curvature.deficit
#print axioms EpsNets3D.Transversals.Curvature.critical_pos
#print axioms EpsNets3D.Transversals.Curvature.ratio_pos
#print axioms EpsNets3D.Transversals.Curvature.loss_bound
#print axioms EpsNets3D.Transversals.Curvature.ratio_diff
#print axioms EpsNets3D.Transversals.Curvature.ratio_nonpos
#print axioms EpsNets3D.Transversals.Curvature.sign_iff
#print axioms EpsNets3D.Transversals.Curvature.paired
#print axioms EpsNets3D.Transversals.Curvature.NoFour
#print axioms EpsNets3D.Transversals.Curvature.private_row
#print axioms EpsNets3D.Transversals.Curvature.later_full
#print axioms EpsNets3D.Transversals.Curvature.marked
#print axioms EpsNets3D.Transversals.Curvature.upar
#print axioms EpsNets3D.Transversals.Curvature.vpar
#print axioms EpsNets3D.Transversals.Curvature.shapes
#print axioms EpsNets3D.Transversals.Curvature.param_deriv
#print axioms EpsNets3D.Transversals.Curvature.differential
#print axioms EpsNets3D.Transversals.Curvature.secant
#check EpsNets3D.Transversals.Curvature.ellipse
#check EpsNets3D.Transversals.Curvature.derivatives
#check EpsNets3D.Transversals.Curvature.secant
#check EpsNets3D.Transversals.Curvature.differential
#check EpsNets3D.Transversals.Curvature.ratio_diff
#check EpsNets3D.Transversals.Curvature.sign_iff
#check EpsNets3D.Transversals.Curvature.marked

-- 第 3 章的有理球面投影恒等式、误差控制、双向阈值与换点。
#print axioms EpsNets3D.Transversals.Shells.bend
#print axioms EpsNets3D.Transversals.Shells.axial
#print axioms EpsNets3D.Transversals.Shells.sphere
#print axioms EpsNets3D.Transversals.Shells.displacement
#print axioms EpsNets3D.Transversals.Shells.tolerance
#print axioms EpsNets3D.Transversals.Shells.projection_inj
#print axioms EpsNets3D.Transversals.Shells.level
#print axioms EpsNets3D.Transversals.Shells.score
#print axioms EpsNets3D.Transversals.Shells.step
#print axioms EpsNets3D.Transversals.Shells.right_side
#print axioms EpsNets3D.Transversals.Shells.left_side
#print axioms EpsNets3D.Transversals.Shells.replacement
#check EpsNets3D.Transversals.Shells.sphere
#check EpsNets3D.Transversals.Shells.tolerance
#check EpsNets3D.Transversals.Shells.projection_inj
#check EpsNets3D.Transversals.Shells.right_side
#check EpsNets3D.Transversals.Shells.left_side
#check EpsNets3D.Transversals.Shells.replacement

-- 第 10 章按时段选择、全体存活子集的最后时段计数与并族打散界。
#print axioms EpsNets3D.Transversals.Priority.captured
#print axioms EpsNets3D.Transversals.Priority.greedy
#print axioms EpsNets3D.Transversals.Priority.early
#print axioms EpsNets3D.Transversals.Priority.active
#print axioms EpsNets3D.Transversals.Priority.later
#print axioms EpsNets3D.Transversals.Priority.count
#print axioms EpsNets3D.Transversals.Priority.active_sum
#print axioms EpsNets3D.Transversals.Priority.membership_bound
#print axioms EpsNets3D.Transversals.Priority.half
#print axioms EpsNets3D.Transversals.Priority.lastSlots
#print axioms EpsNets3D.Transversals.Priority.slots_size
#print axioms EpsNets3D.Transversals.Priority.slots
#print axioms EpsNets3D.Transversals.Priority.unions
#check EpsNets3D.Transversals.Priority.unions
#check EpsNets3D.Transversals.Priority.slots
#check EpsNets3D.Transversals.Priority.slots_size
#check EpsNets3D.Transversals.Priority.membership_bound

-- 第 11 章抛物线坐标的实球幂、三层增长、薄管行列式和整数正交变换。
#print axioms EpsNets3D.Transversals.Parabola.u
#print axioms EpsNets3D.Transversals.Parabola.v
#print axioms EpsNets3D.Transversals.Parabola.w
#print axioms EpsNets3D.Transversals.Parabola.similarity
#print axioms EpsNets3D.Transversals.Parabola.lattice
#print axioms EpsNets3D.Transversals.Parabola.transverse
#print axioms EpsNets3D.Transversals.Parabola.sparse_curvature
#print axioms EpsNets3D.Transversals.Parabola.single_side
#print axioms EpsNets3D.Transversals.Parabola.three_levels
#print axioms EpsNets3D.Transversals.Parabola.power
#print axioms EpsNets3D.Transversals.Parabola.score
#print axioms EpsNets3D.Transversals.Parabola.reduce
#print axioms EpsNets3D.Transversals.Parabola.normalized
#print axioms EpsNets3D.Transversals.Parabola.interpolate
#print axioms EpsNets3D.Transversals.Parabola.inside
#print axioms EpsNets3D.Transversals.Parabola.spread
#print axioms EpsNets3D.Transversals.Parabola.minor
#print axioms EpsNets3D.Transversals.Parabola.bounded
#print axioms EpsNets3D.Transversals.Parabola.tube
#print axioms EpsNets3D.Transversals.Parabola.fifth_power
#check EpsNets3D.Transversals.Parabola.reduce
#check EpsNets3D.Transversals.Parabola.normalized
#check EpsNets3D.Transversals.Parabola.sparse_curvature
#check EpsNets3D.Transversals.Parabola.single_side
#check EpsNets3D.Transversals.Parabola.three_levels
#check EpsNets3D.Transversals.Parabola.tube
#check EpsNets3D.Transversals.Parabola.fifth_power
#check EpsNets3D.Transversals.Parabola.similarity
#check EpsNets3D.Transversals.Parabola.transverse

-- 第 10 章的多表仿射组合、开球实现、逐层删点和深度预算。
#print axioms EpsNets3D.Transversals.Relay.steps
#print axioms EpsNets3D.Transversals.Relay.cost
#print axioms EpsNets3D.Transversals.Relay.peel
#print axioms EpsNets3D.Transversals.Relay.choose_scale
#print axioms EpsNets3D.Transversals.Relay.finite
#print axioms EpsNets3D.Transversals.Relay.cx
#print axioms EpsNets3D.Transversals.Relay.cy
#print axioms EpsNets3D.Transversals.Relay.quad
#print axioms EpsNets3D.Transversals.Relay.inner
#print axioms EpsNets3D.Transversals.Relay.radSq
#print axioms EpsNets3D.Transversals.Relay.distSq
#print axioms EpsNets3D.Transversals.Relay.unit
#print axioms EpsNets3D.Transversals.Relay.chord
#print axioms EpsNets3D.Transversals.Relay.stereographic
#print axioms EpsNets3D.Transversals.Relay.err
#print axioms EpsNets3D.Transversals.Relay.power
#print axioms EpsNets3D.Transversals.Relay.trace
#print axioms EpsNets3D.Transversals.Relay.tangent
#print axioms EpsNets3D.Transversals.Relay.bracket
#print axioms EpsNets3D.Transversals.Relay.line
#print axioms EpsNets3D.Transversals.Relay.affine
#print axioms EpsNets3D.Transversals.Relay.test
#print axioms EpsNets3D.Transversals.Relay.continuation
#print axioms EpsNets3D.Transversals.Relay.quadratic
#print axioms EpsNets3D.Transversals.Relay.exposure
#print axioms EpsNets3D.Transversals.Relay.far
#check EpsNets3D.Transversals.Relay.affine
#check EpsNets3D.Transversals.Relay.test
#check EpsNets3D.Transversals.Relay.continuation
#check EpsNets3D.Transversals.Relay.quadratic
#check EpsNets3D.Transversals.Relay.exposure
#check EpsNets3D.Transversals.Relay.far
#check EpsNets3D.Transversals.Relay.power
#check EpsNets3D.Transversals.Relay.finite
#check EpsNets3D.Transversals.Relay.peel
#check EpsNets3D.Transversals.Relay.cost

-- 互易补点及公共三角形。
#print axioms EpsNets3D.Transversals.Pairs.strict_at
#print axioms EpsNets3D.Transversals.Pairs.square
#print axioms EpsNets3D.Transversals.Pairs.saturated
#print axioms EpsNets3D.Transversals.Pairs.reciprocal
#print axioms EpsNets3D.Transversals.Pairs.triangle
#check EpsNets3D.Transversals.Pairs.reciprocal
#check EpsNets3D.Transversals.Pairs.triangle

-- 幂模量复合阈值以及临界慢变项。
#print axioms EpsNets3D.Transversals.Moduli.dominated
#print axioms EpsNets3D.Transversals.Moduli.power_test
#print axioms EpsNets3D.Transversals.Moduli.power_comp
#print axioms EpsNets3D.Transversals.Moduli.slow
#print axioms EpsNets3D.Transversals.Moduli.slow_fails
#print axioms EpsNets3D.Transversals.Moduli.linear_test
#check EpsNets3D.Transversals.Moduli.power_comp
#check EpsNets3D.Transversals.Moduli.slow_fails

-- 倒数换元、共同斜率及带误差的符号传递。
#print axioms EpsNets3D.Transversals.Moduli.L
#print axioms EpsNets3D.Transversals.Moduli.G
#print axioms EpsNets3D.Transversals.Moduli.J
#print axioms EpsNets3D.Transversals.Moduli.L_diff
#print axioms EpsNets3D.Transversals.Moduli.G_diff
#print axioms EpsNets3D.Transversals.Moduli.J_contact
#print axioms EpsNets3D.Transversals.Moduli.common_slope
#print axioms EpsNets3D.Transversals.Moduli.input
#print axioms EpsNets3D.Transversals.Moduli.code
#print axioms EpsNets3D.Transversals.Moduli.inverse_code
#print axioms EpsNets3D.Transversals.Moduli.inverse_test
#print axioms EpsNets3D.Transversals.Moduli.copies
#print axioms EpsNets3D.Transversals.Moduli.liftY
#print axioms EpsNets3D.Transversals.Moduli.jet
#print axioms EpsNets3D.Transversals.Moduli.jet_identity
#print axioms EpsNets3D.Transversals.Moduli.robust_test
#check EpsNets3D.Transversals.Moduli.inverse_test
#check EpsNets3D.Transversals.Moduli.robust_test
#check EpsNets3D.Transversals.Moduli.common_slope
#check EpsNets3D.Transversals.Moduli.G_diff
#check EpsNets3D.Transversals.Moduli.J_contact

-- 整数余量到任意实坐标扰动的开球见证。
#print axioms EpsNets3D.Transversals.Roster.near
#print axioms EpsNets3D.Transversals.Roster.coord
#print axioms EpsNets3D.Transversals.Roster.scaled
#print axioms EpsNets3D.Transversals.Roster.scaled_iff
#print axioms EpsNets3D.Transversals.Roster.movement
#print axioms EpsNets3D.Transversals.Roster.robust
#check EpsNets3D.Transversals.Roster.robust
#check EpsNets3D.Transversals.Roster.movement

-- 平行纤维的精确投影、计数交错和三个观察时刻的矛盾。
#print axioms EpsNets3D.Transversals.Parallel.cdf
#print axioms EpsNets3D.Transversals.Parallel.cdf_iff
#print axioms EpsNets3D.Transversals.Parallel.one_direction
#print axioms EpsNets3D.Transversals.Parallel.interleave
#print axioms EpsNets3D.Transversals.Parallel.advantage
#print axioms EpsNets3D.Transversals.Parallel.attenuation
#print axioms EpsNets3D.Transversals.Parallel.loses
#print axioms EpsNets3D.Transversals.Parallel.drop
#print axioms EpsNets3D.Transversals.Parallel.ratio
#print axioms EpsNets3D.Transversals.Parallel.three_rows
#print axioms EpsNets3D.Transversals.Parallel.dist
#print axioms EpsNets3D.Transversals.Parallel.singleton
#print axioms EpsNets3D.Transversals.Parallel.calibrate
#print axioms EpsNets3D.Transversals.Parallel.projected
#print axioms EpsNets3D.Transversals.Parallel.bracketed
#print axioms EpsNets3D.Transversals.Parallel.single_width
#check EpsNets3D.Transversals.Parallel.projected
#check EpsNets3D.Transversals.Parallel.bracketed
#check EpsNets3D.Transversals.Parallel.interleave
#check EpsNets3D.Transversals.Parallel.three_rows
#check EpsNets3D.Transversals.Parallel.attenuation

-- 三点迹连通、五元组强制、六点分离和十一点定理到十六点图的直接归约。
#print axioms EpsNets3D.Transversals.Pairs.common
#print axioms EpsNets3D.Transversals.Pairs.common_sub
#print axioms EpsNets3D.Transversals.Pairs.common_complete
#print axioms EpsNets3D.Transversals.Pairs.at_most_five
#print axioms EpsNets3D.Transversals.Pairs.matching
#print axioms EpsNets3D.Transversals.Pairs.one_edge
#print axioms EpsNets3D.Transversals.Pairs.common_tests
#print axioms EpsNets3D.Transversals.Pairs.promote
#print axioms EpsNets3D.Transversals.Pairs.edge_of_two
#print axioms EpsNets3D.Transversals.Pairs.connected
#print axioms EpsNets3D.Transversals.Pairs.coords
#print axioms EpsNets3D.Transversals.Pairs.coords_inj
#print axioms EpsNets3D.Transversals.Pairs.metric_bridge
#print axioms EpsNets3D.Transversals.Pairs.free_bridge
#print axioms EpsNets3D.Transversals.Pairs.nonneighbors
#print axioms EpsNets3D.Transversals.Pairs.degree
#print axioms EpsNets3D.Transversals.Pairs.Exact.shrink
#print axioms EpsNets3D.Transversals.Pairs.Resists
#print axioms EpsNets3D.Transversals.Pairs.Five
#print axioms EpsNets3D.Transversals.Pairs.five
#print axioms EpsNets3D.Transversals.Pairs.neighbour
#print axioms EpsNets3D.Transversals.Pairs.Missing
#print axioms EpsNets3D.Transversals.Pairs.Missing.symm
#print axioms EpsNets3D.Transversals.Pairs.forced
#print axioms EpsNets3D.Transversals.Pairs.complete
#print axioms EpsNets3D.Transversals.Pairs.small
#print axioms EpsNets3D.Transversals.Pairs.parab
#print axioms EpsNets3D.Transversals.Pairs.cut
#print axioms EpsNets3D.Transversals.Pairs.lin
#print axioms EpsNets3D.Transversals.Pairs.exact_cut
#print axioms EpsNets3D.Transversals.Pairs.no_six
#check EpsNets3D.Transversals.Pairs.connected
#check EpsNets3D.Transversals.Pairs.neighbour
#check EpsNets3D.Transversals.Pairs.five
#check EpsNets3D.Transversals.Pairs.forced
#check EpsNets3D.Transversals.Pairs.no_six
#check EpsNets3D.Transversals.Pairs.common_tests
#check EpsNets3D.Transversals.Pairs.one_edge
#check EpsNets3D.Transversals.Pairs.degree

-- 共同球实现的严格分离、五点方差证书、双色预算及锥对偶。
#print axioms EpsNets3D.Transversals.Variance.Law
#print axioms EpsNets3D.Transversals.Variance.alternative
#print axioms EpsNets3D.Transversals.Variance.Mass
#print axioms EpsNets3D.Transversals.Variance.mean
#print axioms EpsNets3D.Transversals.Variance.energy
#print axioms EpsNets3D.Transversals.Variance.spread
#print axioms EpsNets3D.Transversals.Variance.Obstruction
#print axioms EpsNets3D.Transversals.Variance.Splits
#print axioms EpsNets3D.Transversals.Variance.Mass.some
#print axioms EpsNets3D.Transversals.Variance.Mass.identity
#print axioms EpsNets3D.Transversals.Variance.Mass.shift
#print axioms EpsNets3D.Transversals.Variance.obstruction_iff
#print axioms EpsNets3D.Transversals.Variance.Mass.lt
#print axioms EpsNets3D.Transversals.Variance.Mass.gt
#print axioms EpsNets3D.Transversals.Variance.Obstruction.reject
#print axioms EpsNets3D.Transversals.Variance.Fits
#print axioms EpsNets3D.Transversals.Variance.Allowed
#print axioms EpsNets3D.Transversals.Variance.deletion
#print axioms EpsNets3D.Transversals.Variance.survives
#print axioms EpsNets3D.Transversals.Variance.budget_iff
#print axioms EpsNets3D.Transversals.Variance.representatives
#print axioms EpsNets3D.Transversals.Variance.Splits.restrict
#print axioms EpsNets3D.Transversals.Variance.marker_mass
#print axioms EpsNets3D.Transversals.Variance.small_obstruction
#print axioms EpsNets3D.Transversals.Variance.Edge
#print axioms EpsNets3D.Transversals.Variance.edge_iff
#print axioms EpsNets3D.Transversals.Variance.score
#print axioms EpsNets3D.Transversals.Variance.score_linear
#print axioms EpsNets3D.Transversals.Variance.zone
#print axioms EpsNets3D.Transversals.Variance.convex_zone
#print axioms EpsNets3D.Transversals.Variance.parameters
#print axioms EpsNets3D.Transversals.Variance.small_failure
#print axioms EpsNets3D.Transversals.Variance.lift
#print axioms EpsNets3D.Transversals.Variance.body
#print axioms EpsNets3D.Transversals.Variance.base
#print axioms EpsNets3D.Transversals.Variance.in_body
#print axioms EpsNets3D.Transversals.Variance.lifted_mass
#print axioms EpsNets3D.Transversals.Variance.body_disjoint
#print axioms EpsNets3D.Transversals.Variance.strict_linear
#print axioms EpsNets3D.Transversals.Variance.center
#print axioms EpsNets3D.Transversals.Variance.radial
#print axioms EpsNets3D.Transversals.Variance.Law.moment
#print axioms EpsNets3D.Transversals.Variance.Law.power
#print axioms EpsNets3D.Transversals.Variance.menu_iff
#print axioms EpsNets3D.Transversals.Variance.marker_share
#print axioms EpsNets3D.Transversals.Variance.Positive
#print axioms EpsNets3D.Transversals.Variance.cone
#print axioms EpsNets3D.Transversals.Variance.open_positive
#print axioms EpsNets3D.Transversals.Variance.convex_positive
#print axioms EpsNets3D.Transversals.Variance.convex_cone
#print axioms EpsNets3D.Transversals.Variance.ray
#print axioms EpsNets3D.Transversals.Variance.separation
#print axioms EpsNets3D.Transversals.Variance.on_basis
#print axioms EpsNets3D.Transversals.Variance.Collection
#print axioms EpsNets3D.Transversals.Variance.Edge.some
#print axioms EpsNets3D.Transversals.Variance.maximal
#print axioms EpsNets3D.Transversals.Variance.packing
#print axioms EpsNets3D.Transversals.Variance.Space
#print axioms EpsNets3D.Transversals.Variance.four_packing
#print axioms EpsNets3D.Transversals.Variance.components
#print axioms EpsNets3D.Transversals.Variance.positive_height
#print axioms EpsNets3D.Transversals.Variance.separate
#print axioms EpsNets3D.Transversals.Variance.splits_iff
#print axioms EpsNets3D.Transversals.Variance.open_ball
#check EpsNets3D.Transversals.Variance.menu_iff
#check EpsNets3D.Transversals.Variance.marker_share
#check EpsNets3D.Transversals.Variance.open_ball
#check EpsNets3D.Transversals.Variance.marker_mass
#check EpsNets3D.Transversals.Variance.small_obstruction
#check EpsNets3D.Transversals.Variance.budget_iff
#check EpsNets3D.Transversals.Variance.four_packing

-- 六个平面点与九条带的最小一致幂误差及任意三维球的下界。
#print axioms EpsNets3D.Transversals.Strip.Space
#print axioms EpsNets3D.Transversals.Strip.Row
#print axioms EpsNets3D.Transversals.Strip.scaled
#print axioms EpsNets3D.Transversals.Strip.functional
#print axioms EpsNets3D.Transversals.Strip.common_sites
#print axioms EpsNets3D.Transversals.Strip.ball_error
#print axioms EpsNets3D.Transversals.Strip.Low
#print axioms EpsNets3D.Transversals.Strip.Near
#print axioms EpsNets3D.Transversals.Strip.identity
#print axioms EpsNets3D.Transversals.Strip.product_error
#print axioms EpsNets3D.Transversals.Strip.lower
#print axioms EpsNets3D.Transversals.Strip.X
#print axioms EpsNets3D.Transversals.Strip.Y
#print axioms EpsNets3D.Transversals.Strip.slope
#print axioms EpsNets3D.Transversals.Strip.offset
#print axioms EpsNets3D.Transversals.Strip.raw
#print axioms EpsNets3D.Transversals.Strip.M₀
#print axioms EpsNets3D.Transversals.Strip.M₁
#print axioms EpsNets3D.Transversals.Strip.signI
#print axioms EpsNets3D.Transversals.Strip.total
#print axioms EpsNets3D.Transversals.Strip.inverse_check
#print axioms EpsNets3D.Transversals.Strip.cube_check
#print axioms EpsNets3D.Transversals.Strip.cube
#print axioms EpsNets3D.Transversals.Strip.Q
#print axioms EpsNets3D.Transversals.Strip.strip_formula
#print axioms EpsNets3D.Transversals.Strip.A
#print axioms EpsNets3D.Transversals.Strip.inverse
#print axioms EpsNets3D.Transversals.Strip.times
#print axioms EpsNets3D.Transversals.Strip.recover
#print axioms EpsNets3D.Transversals.Strip.signed
#print axioms EpsNets3D.Transversals.Strip.transfer_check
#print axioms EpsNets3D.Transversals.Strip.blend
#print axioms EpsNets3D.Transversals.Strip.bounded
#print axioms EpsNets3D.Transversals.Strip.w₀
#print axioms EpsNets3D.Transversals.Strip.s₀
#print axioms EpsNets3D.Transversals.Strip.kernel_image
#print axioms EpsNets3D.Transversals.Strip.best
#print axioms EpsNets3D.Transversals.Strip.upper
#print axioms EpsNets3D.Transversals.Strip.low_iff
#print axioms EpsNets3D.Transversals.Strip.best_error
#check EpsNets3D.Transversals.Strip.best_error
#check EpsNets3D.Transversals.Strip.strip_formula
#check EpsNets3D.Transversals.Strip.ball_error
#check EpsNets3D.Transversals.Strip.inverse_check
#check EpsNets3D.Transversals.Strip.cube_check

-- 六行线性依赖、公共高度阻碍、区间传递与留出行列的平均。
#print axioms EpsNets3D.Transversals.Heights.Grid
#print axioms EpsNets3D.Transversals.Heights.Role
#print axioms EpsNets3D.Transversals.Heights.kept
#print axioms EpsNets3D.Transversals.Heights.nine
#print axioms EpsNets3D.Transversals.Heights.weights
#print axioms EpsNets3D.Transversals.Heights.price
#print axioms EpsNets3D.Transversals.Heights.skew_bound
#print axioms EpsNets3D.Transversals.Heights.interval
#print axioms EpsNets3D.Transversals.Heights.AffineRich
#print axioms EpsNets3D.Transversals.Heights.flat
#print axioms EpsNets3D.Transversals.Heights.inside
#print axioms EpsNets3D.Transversals.Heights.interpolate
#print axioms EpsNets3D.Transversals.Heights.bracket
#print axioms EpsNets3D.Transversals.Heights.TwoRows
#print axioms EpsNets3D.Transversals.Heights.disjoint
#print axioms EpsNets3D.Transversals.Heights.Signs.add_pos
#print axioms EpsNets3D.Transversals.Heights.Toggle
#print axioms EpsNets3D.Transversals.Heights.Toggle.erase
#print axioms EpsNets3D.Transversals.Heights.rank_ker
#print axioms EpsNets3D.Transversals.Heights.marker
#print axioms EpsNets3D.Transversals.Heights.constrained
#print axioms EpsNets3D.Transversals.Heights.rank_obstruction
#print axioms EpsNets3D.Transversals.Heights.Row
#print axioms EpsNets3D.Transversals.Heights.Rare
#print axioms EpsNets3D.Transversals.Heights.Signs
#print axioms EpsNets3D.Transversals.Heights.Thin
#print axioms EpsNets3D.Transversals.Heights.minority
#print axioms EpsNets3D.Transversals.Heights.Rich
#print axioms EpsNets3D.Transversals.Heights.Rel
#print axioms EpsNets3D.Transversals.Heights.obstruction
#print axioms EpsNets3D.Transversals.Heights.same_sign
#print axioms EpsNets3D.Transversals.Heights.Fail
#print axioms EpsNets3D.Transversals.Heights.Miss
#print axioms EpsNets3D.Transversals.Heights.Depth
#print axioms EpsNets3D.Transversals.Heights.cost
#print axioms EpsNets3D.Transversals.Heights.survives
#print axioms EpsNets3D.Transversals.Heights.first_failure
#check EpsNets3D.Transversals.Heights.rank_obstruction
#check EpsNets3D.Transversals.Heights.marker
#check EpsNets3D.Transversals.Heights.disjoint
#check EpsNets3D.Transversals.Heights.price
#check EpsNets3D.Transversals.Heights.first_failure
#check EpsNets3D.Transversals.Heights.cost
#check EpsNets3D.Transversals.Heights.survives
#check EpsNets3D.Transversals.Heights.skew_bound

-- 树路径投影到三维下正交体后的精确上限。
#print axioms EpsNets3D.Transversals.Orthants.Menu
#print axioms EpsNets3D.Transversals.Orthants.majority
#print axioms EpsNets3D.Transversals.Orthants.Menu.witness
#print axioms EpsNets3D.Transversals.Orthants.six
#print axioms EpsNets3D.Transversals.Orthants.Triple
#print axioms EpsNets3D.Transversals.Orthants.p₀
#print axioms EpsNets3D.Transversals.Orthants.q₀
#print axioms EpsNets3D.Transversals.Orthants.s₀
#print axioms EpsNets3D.Transversals.Orthants.t₀
#print axioms EpsNets3D.Transversals.Orthants.realizes
#print axioms EpsNets3D.Transversals.Orthants.upper
#print axioms EpsNets3D.Transversals.Orthants.sharp
#check EpsNets3D.Transversals.Orthants.six
#check EpsNets3D.Transversals.Orthants.sharp
#check EpsNets3D.Transversals.Orthants.realizes

-- 正向激活与反向跳过的交叉时刻和加权条件预测的平方差。
#print axioms EpsNets3D.Transversals.Pools.clock
#print axioms EpsNets3D.Transversals.Pools.mono
#print axioms EpsNets3D.Transversals.Pools.step
#print axioms EpsNets3D.Transversals.Pools.rise
#print axioms EpsNets3D.Transversals.Pools.next
#print axioms EpsNets3D.Transversals.Pools.crossing
#print axioms EpsNets3D.Transversals.Pools.lattice
#print axioms EpsNets3D.Transversals.Pools.Calibrated
#print axioms EpsNets3D.Transversals.Pools.energy
#print axioms EpsNets3D.Transversals.Pools.error
#print axioms EpsNets3D.Transversals.Pools.Calibrated.test
#print axioms EpsNets3D.Transversals.Pools.drop
#print axioms EpsNets3D.Transversals.Pools.energy_bounds
#print axioms EpsNets3D.Transversals.Pools.telescoping
#print axioms EpsNets3D.Transversals.Pools.lightest
#print axioms EpsNets3D.Transversals.Pools.purchase
#print axioms EpsNets3D.Transversals.Pools.locality
#check EpsNets3D.Transversals.Pools.purchase
#check EpsNets3D.Transversals.Pools.locality
#check EpsNets3D.Transversals.Pools.lattice
#check EpsNets3D.Transversals.Pools.drop
#check EpsNets3D.Transversals.Pools.telescoping

-- 球面单方程的四点差分、乘子误差、公共超平面与保号投影，以及五个射影标记的平衡。
#print axioms EpsNets3D.Transversals.Darboux.leverage
#print axioms EpsNets3D.Transversals.Darboux.pole_error
#print axioms EpsNets3D.Transversals.Darboux.diameter
#print axioms EpsNets3D.Transversals.Darboux.diameter_slab
#print axioms EpsNets3D.Transversals.Darboux.near_square
#print axioms EpsNets3D.Transversals.Darboux.form
#print axioms EpsNets3D.Transversals.Darboux.level
#print axioms EpsNets3D.Transversals.Darboux.defect
#print axioms EpsNets3D.Transversals.Darboux.numerator
#print axioms EpsNets3D.Transversals.Darboux.Flat
#print axioms EpsNets3D.Transversals.Darboux.on_circle
#print axioms EpsNets3D.Transversals.Darboux.orthogonal
#print axioms EpsNets3D.Transversals.Darboux.odd_part
#print axioms EpsNets3D.Transversals.Darboux.stencil
#print axioms EpsNets3D.Transversals.Darboux.flat_error
#print axioms EpsNets3D.Transversals.Darboux.score
#print axioms EpsNets3D.Transversals.Darboux.enlarged
#print axioms EpsNets3D.Transversals.Darboux.factor
#print axioms EpsNets3D.Transversals.Darboux.magnify
#print axioms EpsNets3D.Transversals.Darboux.short_normal
#print axioms EpsNets3D.Transversals.Darboux.size_after_zoom
#print axioms EpsNets3D.Transversals.Darboux.stretch
#print axioms EpsNets3D.Transversals.Darboux.volume
#print axioms EpsNets3D.Transversals.Darboux.single_derivative
#print axioms EpsNets3D.Transversals.Darboux.derivative
#print axioms EpsNets3D.Transversals.Darboux.isotropic
#print axioms EpsNets3D.Transversals.Darboux.short_arc
#print axioms EpsNets3D.Transversals.Darboux.identity
#print axioms EpsNets3D.Transversals.Darboux.multiplier
#print axioms EpsNets3D.Transversals.Darboux.far_pair
#print axioms EpsNets3D.Transversals.Darboux.anchored
#print axioms EpsNets3D.Transversals.Darboux.row
#print axioms EpsNets3D.Transversals.Darboux.offset
#print axioms EpsNets3D.Transversals.Darboux.row_identity
#print axioms EpsNets3D.Transversals.Darboux.row_bound
#print axioms EpsNets3D.Transversals.Darboux.projected_row
#print axioms EpsNets3D.Transversals.Darboux.reconstruct
#print axioms EpsNets3D.Transversals.Darboux.Slab
#print axioms EpsNets3D.Transversals.Darboux.project
#print axioms EpsNets3D.Transversals.Darboux.farthest
#print axioms EpsNets3D.Transversals.Darboux.narrow
#print axioms EpsNets3D.Transversals.Darboux.dimensionless
#print axioms EpsNets3D.Transversals.Darboux.Away
#print axioms EpsNets3D.Transversals.Darboux.recover
#print axioms EpsNets3D.Transversals.Darboux.square_slab
#print axioms EpsNets3D.Transversals.Darboux.estimate
#print axioms EpsNets3D.Transversals.Darboux.scalar_row
#print axioms EpsNets3D.Transversals.Darboux.witness
#print axioms EpsNets3D.Transversals.Darboux.uniform_slab
#check EpsNets3D.Transversals.Darboux.flat_error
#check EpsNets3D.Transversals.Darboux.multiplier
#check EpsNets3D.Transversals.Darboux.anchored
#check EpsNets3D.Transversals.Darboux.projected_row
#check EpsNets3D.Transversals.Darboux.uniform_slab
#check EpsNets3D.Transversals.Darboux.square_slab
#check EpsNets3D.Transversals.Darboux.diameter_slab
#check EpsNets3D.Transversals.Darboux.near_square
#check EpsNets3D.Transversals.Darboux.project
#check EpsNets3D.Transversals.Darboux.magnify
#check EpsNets3D.Transversals.Darboux.short_arc

-- 双点八次插值、共享因子极限、紧致族缩放和第二小奇异值的例外集费用。
#print axioms EpsNets3D.Transversals.Pencil.exceptional
#print axioms EpsNets3D.Transversals.Pencil.small_tail
#print axioms EpsNets3D.Transversals.Pencil.Pays
#print axioms EpsNets3D.Transversals.Pencil.combine
#print axioms EpsNets3D.Transversals.Pencil.numerical_rank
#print axioms EpsNets3D.Transversals.Pencil.jet
#print axioms EpsNets3D.Transversals.Pencil.hermite
#print axioms EpsNets3D.Transversals.Pencil.Good
#print axioms EpsNets3D.Transversals.Pencil.scaled
#print axioms EpsNets3D.Transversals.Pencil.compare
#print axioms EpsNets3D.Transversals.Pencil.two_sites
#print axioms EpsNets3D.Transversals.Pencil.syzygy
#print axioms EpsNets3D.Transversals.Pencil.evaluation
#print axioms EpsNets3D.Transversals.Pencil.survives
#print axioms EpsNets3D.Transversals.Pencil.product_scale
#print axioms EpsNets3D.Transversals.Pencil.compactPower
#print axioms EpsNets3D.Transversals.Pencil.scale
#print axioms EpsNets3D.Transversals.Pencil.gain
#print axioms EpsNets3D.Transversals.Pencil.match_power
#print axioms EpsNets3D.Transversals.Pencil.scale_cost
#print axioms EpsNets3D.Transversals.Pencil.zoom_cost
#print axioms EpsNets3D.Transversals.Pencil.gain_six
#print axioms EpsNets3D.Transversals.Pencil.jet_diameter
#print axioms EpsNets3D.Transversals.Pencil.compact_cluster
#check EpsNets3D.Transversals.Pencil.two_sites
#check EpsNets3D.Transversals.Pencil.compact_cluster
#check EpsNets3D.Transversals.Pencil.gain
#check EpsNets3D.Transversals.Pencil.zoom_cost
#check EpsNets3D.Transversals.Pencil.survives
#check EpsNets3D.Transversals.Pencil.numerical_rank

-- 卷轴型不等式的守卫、二阶导数、任意严格三次表及椭圆表的球面实现和误差尺度。
#print axioms EpsNets3D.Transversals.Scroll.slopeShift
#print axioms EpsNets3D.Transversals.Scroll.shift_large
#print axioms EpsNets3D.Transversals.Scroll.cubicRow
#print axioms EpsNets3D.Transversals.Scroll.cubicTest
#print axioms EpsNets3D.Transversals.Scroll.shiftError
#print axioms EpsNets3D.Transversals.Scroll.change_identity
#print axioms EpsNets3D.Transversals.Scroll.cubic_table
#print axioms EpsNets3D.Transversals.Scroll.cubic_to_sphere
#print axioms EpsNets3D.Transversals.Scroll.kernel
#print axioms EpsNets3D.Transversals.Scroll.diag
#print axioms EpsNets3D.Transversals.Scroll.wedge
#print axioms EpsNets3D.Transversals.Scroll.diag_derivative
#print axioms EpsNets3D.Transversals.Scroll.kernel_derivative
#print axioms EpsNets3D.Transversals.Scroll.product_derivative
#print axioms EpsNets3D.Transversals.Scroll.curvature
#print axioms EpsNets3D.Transversals.Scroll.aligned
#print axioms EpsNets3D.Transversals.Scroll.Ell
#print axioms EpsNets3D.Transversals.Scroll.quadratic
#print axioms EpsNets3D.Transversals.Scroll.ellipsePlane
#print axioms EpsNets3D.Transversals.Scroll.pairPoint
#print axioms EpsNets3D.Transversals.Scroll.correction
#print axioms EpsNets3D.Transversals.Scroll.ellipse_identity
#print axioms EpsNets3D.Transversals.Scroll.ellipse_table
#print axioms EpsNets3D.Transversals.Scroll.displaced
#print axioms EpsNets3D.Transversals.Scroll.Test
#print axioms EpsNets3D.Transversals.Scroll.den
#print axioms EpsNets3D.Transversals.Scroll.score
#print axioms EpsNets3D.Transversals.Scroll.clipped
#print axioms EpsNets3D.Transversals.Scroll.onlyHit
#print axioms EpsNets3D.Transversals.Scroll.cross
#print axioms EpsNets3D.Transversals.Scroll.determinant
#print axioms EpsNets3D.Transversals.Scroll.after
#print axioms EpsNets3D.Transversals.Scroll.positive
#print axioms EpsNets3D.Transversals.Scroll.negative
#print axioms EpsNets3D.Transversals.Scroll.clipped_exclusion
#print axioms EpsNets3D.Transversals.Scroll.Lift
#print axioms EpsNets3D.Transversals.Scroll.model
#print axioms EpsNets3D.Transversals.Scroll.F
#print axioms EpsNets3D.Transversals.Scroll.G
#print axioms EpsNets3D.Transversals.Scroll.sphere
#print axioms EpsNets3D.Transversals.Scroll.pole
#print axioms EpsNets3D.Transversals.Scroll.exact_model
#print axioms EpsNets3D.Transversals.Scroll.adjugate_norm
#print axioms EpsNets3D.Transversals.Scroll.cubic_control
#print axioms EpsNets3D.Transversals.Scroll.curve_equation
#print axioms EpsNets3D.Transversals.Scroll.curve_error
#print axioms EpsNets3D.Transversals.Scroll.plane
#print axioms EpsNets3D.Transversals.Scroll.change
#print axioms EpsNets3D.Transversals.Scroll.imagePoint
#print axioms EpsNets3D.Transversals.Scroll.transfer
#print axioms EpsNets3D.Transversals.Scroll.keep_sign
#print axioms EpsNets3D.Transversals.Scroll.finite_table
#print axioms EpsNets3D.Transversals.Scroll.cubic
#print axioms EpsNets3D.Transversals.Scroll.realize
#check EpsNets3D.Transversals.Scroll.clipped_exclusion
#check EpsNets3D.Transversals.Scroll.curvature
#check EpsNets3D.Transversals.Scroll.cubic_to_sphere
#check EpsNets3D.Transversals.Scroll.ellipse_table
#check EpsNets3D.Transversals.Scroll.cubic_control
#check EpsNets3D.Transversals.Scroll.displaced
#check EpsNets3D.Transversals.Scroll.curve_error
#check EpsNets3D.Transversals.Scroll.realize

-- 共同切线格的严格成员关系、任意多列弦长打包、跨块指数增长和代价。
#print axioms EpsNets3D.Transversals.Tangent.block
#print axioms EpsNets3D.Transversals.Tangent.logarithmic_charge
#print axioms EpsNets3D.Transversals.Tangent.sparse_charge
#print axioms EpsNets3D.Transversals.Tangent.chord
#print axioms EpsNets3D.Transversals.Tangent.exact_chord
#print axioms EpsNets3D.Transversals.Tangent.bounds
#print axioms EpsNets3D.Transversals.Tangent.inside
#print axioms EpsNets3D.Transversals.Tangent.outside
#print axioms EpsNets3D.Transversals.Tangent.above
#print axioms EpsNets3D.Transversals.Tangent.below
#print axioms EpsNets3D.Transversals.Tangent.tail
#print axioms EpsNets3D.Transversals.Tangent.rise
#print axioms EpsNets3D.Transversals.Tangent.accumulated
#print axioms EpsNets3D.Transversals.Tangent.falling_step
#print axioms EpsNets3D.Transversals.Tangent.falling_contradiction
#print axioms EpsNets3D.Transversals.Tangent.rising_step
#print axioms EpsNets3D.Transversals.Tangent.rising_contradiction
#print axioms EpsNets3D.Transversals.Tangent.charge
#print axioms EpsNets3D.Transversals.Tangent.separated
#print axioms EpsNets3D.Transversals.Tangent.chord_packing
#print axioms EpsNets3D.Transversals.Tangent.chord_square
#print axioms EpsNets3D.Transversals.Tangent.disjoint_gaps
#print axioms EpsNets3D.Transversals.Tangent.sparse_step
#print axioms EpsNets3D.Transversals.Tangent.dy
#print axioms EpsNets3D.Transversals.Tangent.radius
#print axioms EpsNets3D.Transversals.Tangent.gap
#print axioms EpsNets3D.Transversals.Tangent.dx_pos
#print axioms EpsNets3D.Transversals.Tangent.dx_mono
#print axioms EpsNets3D.Transversals.Tangent.dx_add
#print axioms EpsNets3D.Transversals.Tangent.dx_sq
#print axioms EpsNets3D.Transversals.Tangent.dx_zero
#print axioms EpsNets3D.Transversals.Tangent.unit
#print axioms EpsNets3D.Transversals.Tangent.radius_bound
#print axioms EpsNets3D.Transversals.Tangent.central
#print axioms EpsNets3D.Transversals.Tangent.late
#print axioms EpsNets3D.Transversals.Tangent.early
#print axioms EpsNets3D.Transversals.Tangent.jump
#print axioms EpsNets3D.Transversals.Tangent.halve
#print axioms EpsNets3D.Transversals.Tangent.internal
#print axioms EpsNets3D.Transversals.Tangent.span
#check EpsNets3D.Transversals.Tangent.block
#check EpsNets3D.Transversals.Tangent.span
#check EpsNets3D.Transversals.Tangent.internal
#check EpsNets3D.Transversals.Tangent.chord_packing
#check EpsNets3D.Transversals.Tangent.chord_square
#check EpsNets3D.Transversals.Tangent.rise
#check EpsNets3D.Transversals.Tangent.logarithmic_charge
#check EpsNets3D.Transversals.Tangent.sparse_step
#check EpsNets3D.Transversals.Tangent.falling_contradiction
#check EpsNets3D.Transversals.Tangent.rising_contradiction

-- 临界曲率的端点估计、三访跨度、三次参数的速度恢复、两种四次实现和长区间斜率三的排除。
#print axioms EpsNets3D.Transversals.Critical.circle
#print axioms EpsNets3D.Transversals.Critical.directed
#print axioms EpsNets3D.Transversals.Critical.scaled_equation
#print axioms EpsNets3D.Transversals.Critical.strict_area
#print axioms EpsNets3D.Transversals.Critical.swap
#print axioms EpsNets3D.Transversals.Critical.three_points
#print axioms EpsNets3D.Transversals.Critical.secant_limit
#print axioms EpsNets3D.Transversals.Critical.outer_slope
#print axioms EpsNets3D.Transversals.Critical.radical
#print axioms EpsNets3D.Transversals.Critical.Q
#print axioms EpsNets3D.Transversals.Critical.Q₁
#print axioms EpsNets3D.Transversals.Critical.Q₂
#print axioms EpsNets3D.Transversals.Critical.Q₃
#print axioms EpsNets3D.Transversals.Critical.initial
#print axioms EpsNets3D.Transversals.Critical.lower
#print axioms EpsNets3D.Transversals.Critical.rad_diff
#print axioms EpsNets3D.Transversals.Critical.Q_diff
#print axioms EpsNets3D.Transversals.Critical.Q₁_diff
#print axioms EpsNets3D.Transversals.Critical.Q₂_diff
#print axioms EpsNets3D.Transversals.Critical.polynomial_chart
#print axioms EpsNets3D.Transversals.Critical.axis
#print axioms EpsNets3D.Transversals.Critical.rate
#print axioms EpsNets3D.Transversals.Critical.budget
#print axioms EpsNets3D.Transversals.Critical.axis_diff
#print axioms EpsNets3D.Transversals.Critical.rate_diff
#print axioms EpsNets3D.Transversals.Critical.second
#print axioms EpsNets3D.Transversals.Critical.third
#print axioms EpsNets3D.Transversals.Critical.derivative_budget
#print axioms EpsNets3D.Transversals.Critical.graph
#print axioms EpsNets3D.Transversals.Critical.error
#print axioms EpsNets3D.Transversals.Critical.first_coeff
#print axioms EpsNets3D.Transversals.Critical.fourth_coeff
#print axioms EpsNets3D.Transversals.Critical.sixth_coeff
#print axioms EpsNets3D.Transversals.Critical.interpolation
#print axioms EpsNets3D.Transversals.Critical.coefficients
#print axioms EpsNets3D.Transversals.Critical.positive_speed
#print axioms EpsNets3D.Transversals.Critical.repeated_visit
#print axioms EpsNets3D.Transversals.Critical.cap
#print axioms EpsNets3D.Transversals.Critical.drop
#check EpsNets3D.Transversals.Critical.cap
#check EpsNets3D.Transversals.Critical.drop
#check EpsNets3D.Transversals.Critical.positive_speed
#check EpsNets3D.Transversals.Critical.budget
#check EpsNets3D.Transversals.Critical.polynomial_chart
#check EpsNets3D.Transversals.Critical.Q₂_diff
#check EpsNets3D.Transversals.Critical.derivative_budget
#check EpsNets3D.Transversals.Critical.secant_limit
#check EpsNets3D.Transversals.Critical.outer_slope

-- 标记子集与完整迹分开计数的递归打包、代表修补、窄带与重子路径。
#print axioms EpsNets3D.Transversals.Marked.Layer
#print axioms EpsNets3D.Transversals.Marked.Layer.restrict
#print axioms EpsNets3D.Transversals.Marked.Layer.shows
#print axioms EpsNets3D.Transversals.Marked.Layer.witness
#print axioms EpsNets3D.Transversals.Marked.Layer.left
#print axioms EpsNets3D.Transversals.Marked.Layer.right
#print axioms EpsNets3D.Transversals.Marked.Layer.zero
#print axioms EpsNets3D.Transversals.Marked.Layer.last_layer
#print axioms EpsNets3D.Transversals.Marked.Lists
#print axioms EpsNets3D.Transversals.Marked.Lists.count
#print axioms EpsNets3D.Transversals.Marked.representatives
#print axioms EpsNets3D.Transversals.Marked.net
#print axioms EpsNets3D.Transversals.Marked.PriceBound
#print axioms EpsNets3D.Transversals.Marked.PriceBound.total
#print axioms EpsNets3D.Transversals.Marked.PriceBound.step
#print axioms EpsNets3D.Transversals.Marked.marked_packing
#print axioms EpsNets3D.Transversals.Marked.hits
#print axioms EpsNets3D.Transversals.Marked.rectangles
#print axioms EpsNets3D.Transversals.Marked.discard
#print axioms EpsNets3D.Transversals.Marked.central_box
#print axioms EpsNets3D.Transversals.Marked.chain
#check EpsNets3D.Transversals.Marked.marked_packing
#check EpsNets3D.Transversals.Marked.representatives
#check EpsNets3D.Transversals.Marked.net
#check EpsNets3D.Transversals.Marked.rectangles
#check EpsNets3D.Transversals.Marked.discard
#check EpsNets3D.Transversals.Marked.chain

-- 七元三列的整数应力、共同高度与独立坐标扰动。
#print axioms EpsNets3D.Transversals.Roster.charge_obstruction
#print axioms EpsNets3D.Transversals.Roster.charge_row
#print axioms EpsNets3D.Transversals.Roster.zsum_eq
#print axioms EpsNets3D.Transversals.Roster.Chart.contraction
#print axioms EpsNets3D.Transversals.Roster.Chart.evaluate
#print axioms EpsNets3D.Transversals.Roster.Chart.extract
#print axioms EpsNets3D.Transversals.Roster.chart0_checked
#print axioms EpsNets3D.Transversals.Roster.chart1_checked
#print axioms EpsNets3D.Transversals.Roster.chart2_checked
#print axioms EpsNets3D.Transversals.Roster.chart3_checked
#print axioms EpsNets3D.Transversals.Roster.Chart.budget
#print axioms EpsNets3D.Transversals.Roster.Chart.delta
#print axioms EpsNets3D.Transversals.Roster.Chart.excludes
#print axioms EpsNets3D.Transversals.Roster.Chart.failure
#print axioms EpsNets3D.Transversals.Roster.disjoint_queries
#print axioms EpsNets3D.Transversals.Roster.four_missing
#print axioms EpsNets3D.Transversals.Roster.free_ceiling
#print axioms EpsNets3D.Transversals.Roster.can_free
#print axioms EpsNets3D.Transversals.Roster.ball_ceiling
#print axioms EpsNets3D.Transversals.Roster.exact_near
#check EpsNets3D.Transversals.Roster.Chart.excludes
#check EpsNets3D.Transversals.Roster.free_ceiling
#check EpsNets3D.Transversals.Roster.ball_ceiling
#check EpsNets3D.Transversals.Roster.exact_near

-- 第四章最短禁词、等距样本及短词整数实现。
#print axioms EpsNets3D.Transversals.Words.validity
#print axioms EpsNets3D.Transversals.Words.tables
#print axioms EpsNets3D.Transversals.Words.covers
#print axioms EpsNets3D.Transversals.Words.dot_pos
#print axioms EpsNets3D.Transversals.Words.ray
#print axioms EpsNets3D.Transversals.Words.left_ray
#print axioms EpsNets3D.Transversals.Words.positive
#print axioms EpsNets3D.Transversals.Words.compare
#print axioms EpsNets3D.Transversals.Words.occurs
#print axioms EpsNets3D.Transversals.Words.index
#print axioms EpsNets3D.Transversals.Words.index_inj
#print axioms EpsNets3D.Transversals.Words.canonical
#print axioms EpsNets3D.Transversals.Words.short
#print axioms EpsNets3D.Transversals.Words.right_sign
#print axioms EpsNets3D.Transversals.Words.tails
#print axioms EpsNets3D.Transversals.Words.quadratic_sign
#print axioms EpsNets3D.Transversals.Words.forbidden
#print axioms EpsNets3D.Transversals.Words.admissible
#print axioms EpsNets3D.Transversals.Words.finite_check
#print axioms EpsNets3D.Transversals.Words.sampled
#print axioms EpsNets3D.Transversals.Words.impossible
#print axioms EpsNets3D.Transversals.Words.closed_win
#print axioms EpsNets3D.Transversals.Words.critical_order
#print axioms EpsNets3D.Transversals.Words.linear_gap
#print axioms EpsNets3D.Transversals.Words.sharp
#check EpsNets3D.Transversals.Words.short
#check EpsNets3D.Transversals.Words.admissible
#check EpsNets3D.Transversals.Words.sampled
#check EpsNets3D.Transversals.Words.impossible
#check EpsNets3D.Transversals.Words.sharp
#print axioms EpsNets3D.Transversals.Staircase.off_perp
#print axioms EpsNets3D.Transversals.Staircase.off_dot
#print axioms EpsNets3D.Transversals.Staircase.altitude_nonneg
#print axioms EpsNets3D.Transversals.Staircase.normal_witness
#print axioms EpsNets3D.Transversals.Staircase.dual_altitude
#print axioms EpsNets3D.Transversals.Staircase.altitude_flip
#print axioms EpsNets3D.Transversals.Staircase.altitude_base
#print axioms EpsNets3D.Transversals.Staircase.swap_area
#print axioms EpsNets3D.Transversals.Staircase.transfer_scale
#print axioms EpsNets3D.Transversals.Staircase.cubic
#print axioms EpsNets3D.Transversals.Staircase.quartic
#print axioms EpsNets3D.Transversals.Staircase.full_hits
#print axioms EpsNets3D.Transversals.Staircase.constant_net
#print axioms EpsNets3D.Transversals.Staircase.peak
#print axioms EpsNets3D.Transversals.Staircase.peak_pos
#print axioms EpsNets3D.Transversals.Staircase.both_ends
#print axioms EpsNets3D.Transversals.Staircase.farther
#print axioms EpsNets3D.Transversals.Staircase.sixth_product
#print axioms EpsNets3D.Transversals.Staircase.tall_triple
#print axioms EpsNets3D.Transversals.Staircase.single_sixth
#print axioms EpsNets3D.Transversals.Staircase.correction
#print axioms EpsNets3D.Transversals.Staircase.small_root
#print axioms EpsNets3D.Transversals.Staircase.correction_scale
#print axioms EpsNets3D.Transversals.Staircase.signed_projection
#print axioms EpsNets3D.Transversals.Staircase.layers_at_one
#print axioms EpsNets3D.Transversals.Staircase.at_one
#print axioms EpsNets3D.Transversals.Staircase.eighth
#print axioms EpsNets3D.Transversals.Staircase.row_identity
#print axioms EpsNets3D.Transversals.Staircase.mixed
#print axioms EpsNets3D.Transversals.Staircase.double_contact
#print axioms EpsNets3D.Transversals.Staircase.consecutive
#print axioms EpsNets3D.Transversals.Staircase.narrow_a
#print axioms EpsNets3D.Transversals.Staircase.narrow_e
#print axioms EpsNets3D.Transversals.Staircase.near_complement
#print axioms EpsNets3D.Transversals.Staircase.ten_equations
#print axioms EpsNets3D.Transversals.Staircase.eleven_equations
#print axioms EpsNets3D.Transversals.Staircase.pair_samples
#print axioms EpsNets3D.Transversals.Staircase.within_samples
#print axioms EpsNets3D.Transversals.Staircase.shifted_extreme
#print axioms EpsNets3D.Transversals.Staircase.two_extremes
#print axioms EpsNets3D.Transversals.Staircase.five_impossible
#print axioms EpsNets3D.Transversals.Staircase.four_tubes
#print axioms EpsNets3D.Transversals.Staircase.keep_edge
#print axioms EpsNets3D.Transversals.Staircase.total_boxes
#print axioms EpsNets3D.Transversals.Staircase.paired_count
#print axioms EpsNets3D.Transversals.Staircase.parameter
#print axioms EpsNets3D.Transversals.Staircase.absorb
#print axioms EpsNets3D.Transversals.Staircase.by_layers
#print axioms EpsNets3D.Transversals.Staircase.finite_depth
#print axioms EpsNets3D.Transversals.Staircase.capped_integral
#print axioms EpsNets3D.Transversals.Staircase.integrate
#print axioms EpsNets3D.Transversals.Staircase.moment
#print axioms EpsNets3D.Transversals.Staircase.small_dependence
#print axioms EpsNets3D.Transversals.Staircase.no_isolators
#print axioms EpsNets3D.Transversals.Staircase.all_weights
#print axioms EpsNets3D.Transversals.Staircase.osculating
#print axioms EpsNets3D.Transversals.Staircase.dominant
#print axioms EpsNets3D.Transversals.Staircase.log_factor
#print axioms EpsNets3D.Transversals.Staircase.log_at_scale
#print axioms EpsNets3D.Transversals.Staircase.log_energy
#print axioms EpsNets3D.Transversals.Staircase.log_net
#print axioms EpsNets3D.Transversals.Staircase.log_singular
#print axioms EpsNets3D.Transversals.Staircase.balance_identity
#print axioms EpsNets3D.Transversals.Staircase.mean_power
#print axioms EpsNets3D.Transversals.Staircase.endpoints
#print axioms EpsNets3D.Transversals.Staircase.pay_parts
#print axioms EpsNets3D.Transversals.Staircase.capped_parts
#print axioms EpsNets3D.Transversals.Staircase.middle
#print axioms EpsNets3D.Transversals.Staircase.enlarge
#print axioms EpsNets3D.Transversals.Staircase.join
#print axioms EpsNets3D.Transversals.Staircase.below
#print axioms EpsNets3D.Transversals.Staircase.above_card
#print axioms EpsNets3D.Transversals.Staircase.on_lower
#print axioms EpsNets3D.Transversals.Staircase.restrict_scale
#print axioms EpsNets3D.Transversals.Staircase.preserve_power
#print axioms EpsNets3D.Transversals.Staircase.power_pair
#print axioms EpsNets3D.Transversals.Staircase.dilate
#print axioms EpsNets3D.Transversals.Staircase.center_power
#print axioms EpsNets3D.Transversals.Staircase.power_gap
#print axioms EpsNets3D.Transversals.Staircase.isolate_product
#print axioms EpsNets3D.Transversals.Staircase.impossible_set
#print axioms EpsNets3D.Transversals.Staircase.chart_relation
#print axioms EpsNets3D.Transversals.Staircase.quartic_family
#print axioms EpsNets3D.Transversals.Staircase.quartic_residual
#print axioms EpsNets3D.Transversals.Staircase.injective_projection
#print axioms EpsNets3D.Transversals.Staircase.area_factor
#print axioms EpsNets3D.Transversals.Staircase.chartRead
#print axioms EpsNets3D.Transversals.Staircase.ruled_table
#print axioms EpsNets3D.Transversals.Staircase.secant
#print axioms EpsNets3D.Transversals.Staircase.secant_error
#print axioms EpsNets3D.Transversals.Staircase.box_pair
#print axioms EpsNets3D.Transversals.Staircase.square_lip
#print axioms EpsNets3D.Transversals.Staircase.sphere_lip
#print axioms EpsNets3D.Transversals.Staircase.mesh_error
#print axioms EpsNets3D.Transversals.Staircase.path_width
#print axioms EpsNets3D.Transversals.Staircase.path_integral
#print axioms EpsNets3D.Transversals.Staircase.path_side
#print axioms EpsNets3D.Transversals.Staircase.force_length
#print axioms EpsNets3D.Transversals.Staircase.only_vertex
#print axioms EpsNets3D.Transversals.Staircase.no_crossing
#print axioms EpsNets3D.Transversals.Staircase.eleven
#print axioms EpsNets3D.Transversals.Staircase.worst
#print axioms EpsNets3D.Transversals.Staircase.below_worst
#print axioms EpsNets3D.Transversals.Staircase.worst_nonneg
#print axioms EpsNets3D.Transversals.Staircase.energy_worst
#print axioms EpsNets3D.Transversals.Staircase.normalized_tail
#print axioms EpsNets3D.Transversals.Staircase.spectral_of_budget
#print axioms EpsNets3D.Transversals.Staircase.spectral_net
#print axioms EpsNets3D.Transversals.Staircase.critical_spectral_net
#print axioms EpsNets3D.Transversals.Staircase.axes
#print axioms EpsNets3D.Transversals.Staircase.axis_energy
#print axioms EpsNets3D.Transversals.Staircase.diagonal_energy
#print axioms EpsNets3D.Transversals.Staircase.right_tail
#print axioms EpsNets3D.Transversals.Staircase.lower_energy
#print axioms EpsNets3D.Transversals.Staircase.marks
#print axioms EpsNets3D.Transversals.Staircase.support_loss
#print axioms EpsNets3D.Transversals.Staircase.cap
#print axioms EpsNets3D.Transversals.Staircase.three_tubes
#print axioms EpsNets3D.Transversals.Staircase.replacements
#print axioms EpsNets3D.Transversals.Staircase.three_quarters
#print axioms EpsNets3D.Transversals.Staircase.local_nets
#print axioms EpsNets3D.Transversals.Staircase.height_transport
#print axioms EpsNets3D.Transversals.Staircase.foot_length
#print axioms EpsNets3D.Transversals.Staircase.height_small
#print axioms EpsNets3D.Transversals.Staircase.other_side
#print axioms EpsNets3D.Transversals.Staircase.to_opposite
#print axioms EpsNets3D.Transversals.Staircase.robust_side
#print axioms EpsNets3D.Transversals.Staircase.far_end
#print axioms EpsNets3D.Transversals.Staircase.corner_close
#print axioms EpsNets3D.Transversals.Staircase.finite_offsets
#print axioms EpsNets3D.Transversals.Staircase.samples_by_center
#print axioms EpsNets3D.Transversals.Staircase.line_samples
#print axioms EpsNets3D.Transversals.Staircase.tube_net
#print axioms EpsNets3D.Transversals.Staircase.half_weight
#print axioms EpsNets3D.Transversals.Staircase.affine_gap
#print axioms EpsNets3D.Transversals.Staircase.weight_floor
#print axioms EpsNets3D.Transversals.Staircase.no_flat_alternation
#check EpsNets3D.Transversals.Staircase.ruled_table
#check EpsNets3D.Transversals.Staircase.cubic
#check EpsNets3D.Transversals.Staircase.quartic
#check EpsNets3D.Transversals.Staircase.quartic_family
#check EpsNets3D.Transversals.Staircase.osculating
#check EpsNets3D.Transversals.Staircase.eleven
#check EpsNets3D.Transversals.Staircase.no_flat_alternation
#check EpsNets3D.Transversals.Staircase.four_tubes
#check EpsNets3D.Transversals.Staircase.three_tubes
#check EpsNets3D.Transversals.Staircase.constant_net
#check EpsNets3D.Transversals.Staircase.spectral_net
#check EpsNets3D.Transversals.Staircase.eighth
#check EpsNets3D.Transversals.Staircase.log_singular
#check EpsNets3D.Transversals.Staircase.log_net
#check EpsNets3D.Transversals.Staircase.power_pair
#check EpsNets3D.Transversals.Staircase.three_quarters
#check EpsNets3D.Transversals.Staircase.mean_power
