module

public import EpsNetsAnalysis.Transversals.Proof17.WitnessTargets

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Cluster
variable {e a : Arc} {i j : Label} {b : Bool} {s : ℕ} {L : List Arc}
variable {f g : Choice}
variable {u v : Payload} {k : ℕ}
variable {w : Weights} {d : Bool}
variable {I J : Type} {R : I → J → Prop} {kind : I → Kind} {p : Arc → Center}

theorem upper_load (a : Balanced w) {g : Payload → J} (b : selected R kind w g) (i : I) :
    load (rev (fun v u => R v (g u))) (prob w) i ≤ 11/14 := by
  let P := fun u => R i (g u)
  have h := (sum_filter_add_sum_filter_not univ P (prob w)).trans (normalized a)
  have t := misses a g b i
  change ∑ u ∈ univ.filter P, prob w u ≤ 11/14
  unfold P at *
  linarith

variable [Fintype I]

theorem fractional_bound (u : Admitted f) (h : Witnesses R kind f) {x : I → ℝ}
    (l : ∀ i, 0 ≤ x i) (t : ∀ j, 1 ≤ load R x j) : 14/11 ≤ ∑ i, x i := by
  obtain ⟨w,r,a⟩ := balance u
  obtain ⟨g,b⟩ := choose_targets r h
  let S : I → Payload → Prop := fun i v => R i (g v)
  have k : 1 ≤ (∑ i, x i)*(11/14) := calc
    1 = ∑ v, prob w v := (normalized a).symm
    _ ≤ ∑ v, prob w v * load S x v :=
      sum_le_sum fun v _ => le_mul_of_one_le_right (nonneg w v) (t (g v))
    _ = ∑ i, x i * load (rev S) (prob w) i := Nav.transpose S x (prob w)
    _ ≤ (∑ i, x i)*(11/14) := by
      rw [sum_mul]
      exact sum_le_sum fun i _ => mul_le_mul_of_nonneg_left (upper_load a b i) (l i)
  linarith

theorem gap_bound (u : Admitted f) (h : Witnesses R kind f) {S : Finset I}
    (c : Cover R S) (l : S.card ≤ 3) : 14/11 ≤ lp R ∧ gap R ≤ 33/14 := by
  obtain ⟨x,z,r⟩ := c.solvable.optimal
  have t := (fractional_bound u h z.lo z.hit).trans_eq r
  refine ⟨t,(div_le_iff₀ (show 0 < lp R by linarith)).mpr ?_⟩
  have y : (opt R:ℝ) ≤ 3 := by exact_mod_cast c.opt_le.trans l
  linarith

theorem limit_of_family (a : Realized f p) (t : Collinear f p) (h : Witnesses R kind f)
    {S : Finset I} (c : Cover R S) (l : S.card ≤ 3) : 14/11 ≤ lp R ∧ gap R ≤ 33/14 :=
  gap_bound (two_slots a t) h c l

end
end EpsNets3D.Transversals.Records.Assign
