module

public import EpsNetsAnalysis.Transversals.Navigation.Sweep
public import EpsNetsAnalysis.Transversals.Navigation.Dense
public import EpsNetsAnalysis.Transversals.Shallow.Halfspace
public import EpsNetsAnalysis.Transversals.Energy.Small
public import EpsNetsAnalysis.Transversals.Cluster.Limit

@[expose] public section

namespace EpsNets3D.Transversals.Nav
open scoped Classical
open Finset

/-- The explicit one-source bound in Section 2. The source is at the origin. -/
theorem one_source_bound {d : ℕ} (D : 4 ≤ d) {I : Type} [Fintype I] [Nonempty I]
    {x : I → Space d} (v : Valid x) :
    let W := lp (Eucl x)
    gap (Eucl x) ≤ (((d/2 : ℕ) : ℝ)-1)*Real.log W +
      80*d*(1+Real.log (Real.log (4*W))) := by
  let W := lp (Eucl x)
  have a : 1 ≤ W := v.solvable.one
  have pos : 0 < W := zero_lt_one.trans_le a
  obtain ⟨w, hw, total⟩ := v.solvable.optimal
  let P : Prob.Law I :=
    { mass := fun i => w i / W
      nonneg := fun i => div_nonneg (hw.lo i) pos.le
      total := by rw [← Finset.sum_div, total]; exact div_self pos.ne' }
  let V : I → Fin d → ℝ := fun i k => pole (x i) k
  let normal : I → Fin d → ℝ := fun j k => 2*x j k
  have tests (j : I) : Shallow.half V (normal j) (-1) false =
      univ.filter (fun i => Eucl x i j) := by
    ext i
    rw [Shallow.half, mem_filter, mem_filter]
    simp only [mem_univ, true_and, Bool.false_eq_true, false_and, or_false]
    rw [Eucl, edge_pole (v i), inner_sum]
    have dot : ∑ k, V i k * normal j k = 2 * ∑ k, pole (x i) k * x j k := by
      rw [Finset.mul_sum]
      exact Finset.sum_congr rfl fun k _ => by dsimp [V, normal]; ring
    rw [dot, add_comm, ← sub_eq_add_neg, sub_pos]
  obtain ⟨U, _, size, hits⟩ := Shallow.halfspaces D a P V
  have cover : Cover (Eucl x) U := by
    intro j
    have hit := hits (normal j) (-1) false
    rw [tests j] at hit
    have heavy : 1 / W ≤ Shallow.mass P (univ.filter (fun i => Eucl x i j)) := by
      change 1 / W ≤ ∑ i ∈ univ.filter (fun i => Eucl x i j), w i / W
      rw [← Finset.sum_div]
      exact div_le_div_of_nonneg_right (hw.hit j) pos.le
    obtain ⟨i, h, e⟩ := hit heavy
    exact ⟨i, h, (mem_filter.mp e).2⟩
  exact (div_le_iff₀ pos).mpr ((Nat.cast_le.mpr cover.opt_le).trans
    (size.trans_eq (mul_comm _ _)))

end EpsNets3D.Transversals.Nav

open EpsNets3D.Transversals

#print Nav.Eucl
#print Nav.Valid
#print Nav.Sweep
#print Cluster.ratio

#check Nav.edge_iff
#check Nav.Valid.sweep
#check Nav.Valid.kissing
#check Shallow.shallow_half
#check Shallow.halfspaces
#check Nav.one_source_bound
#check Energy.small_value
#check Energy.three
#check Cluster.simultaneous
#check Cluster.limit

#print axioms Nav.edge_iff
#print axioms Nav.Valid.sweep
#print axioms Nav.Valid.kissing
#print axioms Shallow.shallow_half
#print axioms Shallow.halfspaces
#print axioms Nav.one_source_bound
#print axioms Energy.small_value
#print axioms Energy.three
#print axioms Cluster.simultaneous
#print axioms Cluster.limit
