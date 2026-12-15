module

public import EpsNetsAnalysis.Transversals.Proof17.GrandTotal

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Prob Terminal MeasureTheory
variable {I J : Type} [Fintype I]
  {R : I → J → Prop} {p : Law I} {v : I → Space 3} {V : Finset I} {μ : Measure ℝ}
  {q : ℝ} {f : ℝ → ℝ} {t m n : ℕ}

/-- 不同测试允许分别选取开半空间或闭半空间。 -/
def Halfspaces (R : I → J → Prop) (v : I → Space 3) :=
  ∀ j, ∃ (a : Score) (t : ℝ), (∀ i, R i j ↔ t < a (v i)) ∨ (∀ i, R i j ↔ t ≤ a (v i))

theorem strict_on_sites (h : Halfspaces R v) : SeenBy R v := by
  intro j
  obtain ⟨a,t,e|e⟩ := h j
  · exact ⟨a,t,e⟩
  obtain ⟨r,b,w⟩ := FreeSites.threshold v (fun x => -a x) (-t)
  refine ⟨a,-r,fun i => ?_⟩
  rw [e]
  constructor
  · intro k;linarith
  intro k;by_contra! u
  linarith [w i (by linarith)]

theorem slice_opt (z : 0 < q) (r : Rich R p q) (S : Finset J) :
    opt (slice R S) ≤ opt R := by
  obtain ⟨T,c,k⟩ := (r.solvable z).attains
  exact (show Cover (slice R S) T from fun j => c j.val).opt_le.trans_eq k

theorem small_all (h : Halfspaces R v) (z : 0 < q) (r : Rich R p q)
    (l : opt R ≤ 12) : q * (opt R:ℝ) < 122/25 := by
  refine finite_opt z r fun S => ?_
  have b : SeenBy (slice R S) v := fun j => strict_on_sites h j.val
  exact ((seen_spatial b).weighted ((slice_opt z r S).trans l) z (fun j => r j.val)).1

theorem general_all (pl : Atlas.Plane4) (h : Halfspaces R v) (z : 0 < q) (r : Rich R p q) :
    q * (opt R:ℝ) < 599/100 := by
  refine finite_opt z r fun S => ?_
  have b : SeenBy (slice R S) v := fun j => strict_on_sites h j.val
  exact weighted_general pl (seen_spatial b) z (fun j => r j.val)

/-- 对任意列指标集，同时给出最优解、一般界、凸位置界和小最优值界。 -/
theorem halfspace_bounds (pl : Atlas.Plane4) (h : Halfspaces R v) (z : 0 < q) (r : Rich R p q) :
    ∃ T : Finset I, Cover R T ∧ T.card = opt R ∧ q * (T.card:ℝ) < 599/100 ∧
      (points v univ = univ → q * (T.card:ℝ) < 744/125) ∧
      (T.card ≤ 12 → q * (T.card:ℝ) < 122/25) := by
  obtain ⟨T,b,t⟩ := (r.solvable z).attains
  refine ⟨T,b,t,?_⟩
  rw [t]
  exact ⟨general_all pl h z r,fun u => convex_all pl ⟨v,strict_on_sites h,u⟩ z r,small_all h z r⟩

end
end EpsNets3D.Transversals.Records.Large
