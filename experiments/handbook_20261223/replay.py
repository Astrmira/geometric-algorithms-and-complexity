"""核对十份原件的散列，逐个重放有限核验，仅运行本目录内列明的程序。"""
import csv
import hashlib
from pathlib import Path
import subprocess
import sys


HERE = Path(__file__).resolve().parent
CASES = ("verify", "multiscale", "variable_width", "prefix_span", "section_flags",
         "roof_routes", "reflection", "red_priorities", "gap_decode", "through_segments",
         "section_gluing", "facet_states", "anchored_growth", "light_child",
         "section_defects", "facet_merge", "joint_recovery", "projective_basis",
         "flag_limits", "projection_entropy", "synchronized_roofs", "moving_prisms", "facet_prices",
         "prediction_prices", "routed_edges", "sphere_seed", "trace_prices", "patch_marks",
         "terminal_prices", "adaptive_packages", "prefix_records", "original_walls",
         "whole_batches", "active_ribbons", "wide_layers", "common_partitions",
         "trajectory_windows", "distance_bins", "endpoint_tags", "ordered_exits", "crossed_graphs",
         "strip_paths", "resampled_facets", "weighted_cutting",
         "four_dimensional_cutting", "parallel_sections", "grouped_normals", "inner_peeling",
         "positive_models", "local_moments", "two_scale_clock", "single_deletion", "alternating_cuttings",
         "free_digits", "radial_sections", "oblique_chords", "ordered_simplexes", "rounded_hyperplanes",
         "projected_moments", "rational_lifts", "local_flags", "projective_cycles", "projective_heights",
         "block_energy", "pencil_keys", "branch_thresholds", "projected_cones",
         "parameter_cones", "double_gaps", "separated_gaps", "cut_mesh", "matrix_lists",
         "vertical_merges", "critical_real_flags", "nested_marks", "rectangle_selection",
         "triangle_readings", "lattice_chords", "marker_entropy", "coordinate_entropy",
         "heavy_chords", "class_pairs", "pencil_ranges", "tagged_reversal",
         "rectangle_increments", "cut_matchings", "target_couplings",
         "interval_forest", "chain_grid", "dual_probes", "polynomial_bins",
         "nested_values", "seven_groups", "leading_positions", "curve_cuts",
         "implicit_curve_reading",
         "triangular_steps",
         "interval_credits",
         "tree_path_intervals",
         "position_entropy",
         "clock_projection",
         "word_matching_and_rank_steps",
         "translation_moments_and_entropy_certificate",
         "projected_halfspaces_and_strip_signs",
         "trace_cells_and_balanced_blocks",
         "quotient_marks_and_five_groups",
         "local_expansions_and_rational_chords",
         "weighted_interpolation_and_space_curves",
         "sharp_surface_degrees_and_multipoint_bounds",
         "surface_factors_and_curve_net_costs",
         "opposite_medians_and_independent_releases",
         "spectral_counts_and_complex_drawings",
         "tree_transport_area_and_short_readings",
         "cubic_partitions_complex_flags_and_nested_cuts",
         "ordered_tensor_moments_and_flag_commutators",
         "mixed_derivatives_and_translated_power_partitions",
         "strip_signs_reciprocal_scales_and_density",
         "flag_recurrence_and_separation_exponents",
         "projective_anchors_and_colored_matchings",
         "disjoint_intervals_and_local_algebraic_readings",
         "weighted_row_cost_and_balanced_incidences",
         "quadratic_lifts_circles_and_generic_projections",
         "residual_moments_and_moving_supports",
         "conjugate_tests_and_projective_agreement",
         "weighted_overlaps_lattice_rectangles_and_joint_residues",
         "marked_incidence_rectangles_and_pair_directions",
         "cubic_entropy_and_incidence_spectrum",
         "digit_routing_and_substitution_trees",
         "ancestor_intervals", "opposite_grids", "adaptive_cells", "simultaneous_secant_cuts",
         "angular_rows_and_scale_transfer", "one_sided_angular_windows",
         "floored_rank_cuts", "local_triangle_and_cluster_counts",
         "explicit_projective_motion",
         "offset_translation_entropy",
         "angular_motion_gap",
         "secant_seed_cost",
         "prescribed_leaves_and_scale_costs",
         "compressed_witnesses_and_rank_blocks",
         "local_motion_rank_and_unequal_degrees",
         "multiple_translation_decompositions",
         "gaussian_translation_entropy",
         "closure_labels_and_slow_growth",
         "ordered_cores_and_label_growth",
         "small_dense_sets_and_local_rank",
         "overlapping_activation",
         "opposite_translation_and_outer_chords",
         "cluster_extreme_pairs",
         "common_unit_and_projective_bins",
         "alternating_entropy_chain",
         "projective_mass_iteration",
         "strip_and_direction_transfer",
         "all_steps_sum_difference",
         "denominator_group_incidence",
         "two_terminal_steps",
         "projective_quantile_recursion",
         "projective_sector_and_flag_selection",
         "thickened_flags_and_coarse_incidence",
         "denominator_localization_and_mixed_input",
         "denominator_walk_energy",
         "opposite_walks_and_intersecting_strips",
         "preceding_position_and_displacement",
         "concave_turns_and_area_progressions",
         "window_cost_and_large_height_exponents",
         "reserved_carries_and_ordered_slope_tags",
         "four_positions_and_reversed_slopes",
         "two_strip_displacement_smoothing",
         "seven_step_clock_and_moments",
         "mixed_displacement_endpoints",
         "two_offsets_in_the_seven_step_moment",
         "fixed_positions_and_mixed_translation_moments",
         "four_couplings_and_two_center_adjustments",
         "quadratic_pair_and_nineteen_readings",
         "size_biased_pair_interpolation",
         "floored_edge_weights",
         "mixed_diagonals_and_two_draws",
         "two_subtables_of_the_nineteen_readings",
         "optimal_gaussian_and_gram_shells",
         "multilevel_slope_and_gram_cost",
         "mixed_free_time_digits",
         "rotating_truncated_cube",
         "two_readings_and_a_second_terminal_coupling",
         "triangular_hashes_and_rotating_gaussian_prefixes",
         "six_cross_pairs_and_mixed_multiplicities",
         "private_slope_digits_and_fixed_gaussian_prefixes",
         "two_cross_pairs_and_three_joint_projections",
         "matrix_contrasts_and_vector_gaussian_bound",
         "hermite_gap_and_commuting_gaussian_channels",
         "gaussian_observation_cuts_and_overlapping_messages",
         "scalar_pivot_and_two_probability_triangles",
         "nested_translation_and_endpoint_weights",
         "five_variable_gaussian_threshold",
         "three_growth_factors_for_the_prefix_table",
         "weighted_intersections_for_rotating_markers",
         "vector_gaussian_with_equal_shifted_covariances",
         "negative_precision_shrinkage_and_original_covariances",
         "depth_packing_and_ordered_sampling",
         "vertical_ranks_and_paired_motions",
         "pencil_depth_and_disjoint_rows",
         "projective_tangents_and_curvature_lists",
         "direction_entropy_and_depth_limit",
         "slope_scales_and_local_curvature",
         "local_arcs_and_moving_horizontal_coordinates",
         "flag_polynomial_transfer",
         "critical_cubic_orbits",
         "complex_flags_and_radial_constants",
         "weighted_stops_and_flag_tests",
         "quadratic_variance_and_mixed_slots",
         "local_incidence_and_frame_lifts",
         "veronese_and_hessian_costs",
         "balanced_cuts_and_exact_fits",
         "flag_information_checks",
         "real_flag_frames_and_entropy",
         "complex_projection_and_frame_checks",
         "paired_fourth_moments_and_exact_drawings",
         "complex_curves_jets_and_nested_cuts",
         "grid_products_orders_and_local_generation",
         "alternating_degrees_and_arithmetic_matrices")


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    with (HERE/"manifest.tsv").open(encoding="utf-8-sig", newline="") as fh:
        rows = list(csv.DictReader(fh, delimiter="\t"))
    assert len(rows) == len({row["document"] for row in rows}) == 10
    for row in rows:
        data = (HERE/row["document"]).read_bytes()
        assert hashlib.sha256(data).hexdigest() == row["sha256"], row["document"]
    print("十份原件散列与清单一致。")
    for name in CASES:
        print(f"\n正在运行 {name}.py", flush=True)
        result = subprocess.run(
            [sys.executable, "-X", "utf8", "-B", name+".py"], cwd=HERE,
            stdout=subprocess.PIPE, encoding="utf-8", check=True,
        )
        print(result.stdout.rstrip(), flush=True)
        if name == "verify":
            expected = (HERE/"复算记录.txt").read_text(encoding="utf-8-sig")
            assert result.stdout.strip() == expected.strip(), "原件复算结果和既存记录不一致"
    print(f"\n全部 {len(CASES)} 组有限核验通过。独立数学证明和使用限制请见各篇笔记。")


if __name__ == "__main__":
    main()
