import EpsNetsAnalysis.CongruentBalls
import EpsNetsAnalysis.TwoB.All
import EpsNetsAnalysis.BranchInscribed
import EpsNetsAnalysis.ThreePointWitness
import EpsNetsAnalysis.BridgeWitness
import EpsNetsAnalysis.NineteenExact
import EpsNetsAnalysis.MomentExact
import EpsNetsAnalysis.QuadraticUnit
import EpsNetsAnalysis.SwitchNet
import EpsNetsAnalysis.EmptyTetrahedra
import EpsNetsAnalysis.DigitPaths
import EpsNetsAnalysis.GridCorners
import EpsNetsAnalysis.ExclusivePacking
import EpsNetsAnalysis.OrderedPieces
import EpsNetsAnalysis.TangentTransfer
import EpsNetsAnalysis.TightBounds
import EpsNetsAnalysis.Polytope4DEuler
#print axioms EpsNets3D.primal_tight_logarithmic
#print axioms EpsNets3D.unconditional_convexHull_4d_rich_facets
section
#check EpsNets3D.Congruent.tangent_unit_lower_bound_strict
#print axioms EpsNets3D.Congruent.tangent_unit_lower_bound_strict
#check EpsNets3D.Congruent.tangent_unit_lower_bound
#print axioms EpsNets3D.Congruent.tangent_unit_lower_bound
end
section
open EpsNets3D EpsNets3D.TwoB
#check full_two_b_false
#check no_linear_strong_net
#check inverse_ackermann_lower
#check bucket_both
#check bucket_at_least
#check fat_lower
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
#check single_ratio_upper
#check single_ratio_lower
#check interval_dichotomy
#check exact_order
#print axioms single_ratio_upper
#print axioms single_ratio_lower
#print axioms interval_dichotomy
#print axioms exact_order
#print axioms Integral.Valid.identity
#check Integral.all_traces
#check Integral.integer_anchored_lower
#check Integral.integer_fits
#check Integral.integer_exact
#print axioms Integral.all_traces
#print axioms Integral.integer_anchored_lower
#print axioms Integral.integer_fits
#print axioms Integral.integer_exact
#check Integral.hard_all
#check Integral.integer_counterexamples
#print axioms Integral.integer_counterexamples
#print axioms SameTable.strict
#print axioms SameTable.strong
#check window_open_table
#check window_inner_table
#check fat_exact_order
#print axioms window_open_table
#print axioms window_inner_table
#print axioms fat_exact_order
#print axioms Integral.Demo.disks_compare
#check Integral.Demo.demo
#print axioms Integral.Demo.demo
#print axioms unpack_open
#check question
#check counterexample
#print axioms question
#print axioms counterexample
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
end
section
open EpsNets3D.Branch
#check arbitrarily_small_independence
#print axioms alphabet
#print axioms Split.cross_facet
#print axioms Split.duplicate
#print axioms realize
#print axioms arbitrarily_small_independence
#check general_forcing
#check facet_transversal
#print axioms general_position
#print axioms general_forcing
#print axioms sphere_face
#print axioms independent_four
#print axioms facet_transversal
end
section
open EpsNets3D
#check ThreePointWitness.fifteen_site_obstruction
#print axioms ThreePointWitness.fifteen_site_obstruction
#check ThreePointWitness.three_point_lower_bound
#print axioms ThreePointWitness.three_point_lower_bound
#check BridgeWitness.threshold_eight
#print axioms BridgeWitness.threshold_eight
#check BridgeWitness.above_five_halves
#print axioms BridgeWitness.above_five_halves
end
section
open EpsNets3D
#check Nineteen.nineteen_site_obstruction
#print axioms Nineteen.nineteen_site_obstruction
#check Nineteen.integral_optimum
#print axioms Nineteen.integral_optimum
#check Nineteen.fractional_optimum
#print axioms Nineteen.fractional_optimum
end
section
open EpsNets3D
#check MomentClusters.threshold_ten
#print axioms MomentClusters.threshold_ten
#check MomentClusters.above_three
#print axioms MomentClusters.above_three
#check MomentClusters.integral_optimum
#print axioms MomentClusters.integral_optimum
#check MomentClusters.fractional_optimum
#print axioms MomentClusters.fractional_optimum
end
section
#print axioms EpsNets3D.QuadraticUnit.transfer
#print axioms EpsNets3D.QuadraticUnit.strips
end
section
#print axioms EpsNets3D.PrefixSwitch.prefix_units
#print axioms EpsNets3D.PrefixSwitch.diagonal_units
#print axioms EpsNets3D.SwitchNet.switch_net
#print axioms EpsNets3D.SwitchNet.half_the_labels
end
section
#print axioms EpsNets3D.EmptyTetrahedra.empty_tetrahedra
end
section
#print axioms EpsNets3D.DigitPaths.full_path
#print axioms EpsNets3D.DigitPaths.realize_paths
#print axioms EpsNets3D.DigitPaths.digit_net
#print axioms EpsNets3D.DigitPaths.thousand_four
end
section
#print axioms EpsNets3D.GridCorners.corner_bound
#print axioms EpsNets3D.GridCorners.grid_unit_net
#print axioms EpsNets3D.GridCorners.thousand
end
section
#check EpsNets3D.ExclusivePacking.packing
#print axioms EpsNets3D.ExclusivePacking.packing
end
section
#print axioms EpsNets3D.OrderedPieces.ordered_cover
#print axioms EpsNets3D.OrderedPieces.shift_budget
end
section
#print axioms EpsNets3D.TangentTransfer.one_tangent
end
