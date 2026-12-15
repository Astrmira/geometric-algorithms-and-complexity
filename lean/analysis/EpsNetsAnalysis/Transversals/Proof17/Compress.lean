module

public import EpsNetsAnalysis.Transversals.Proof17.Disks

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Prob Terminal MeasureTheory
variable {I J : Type} [Fintype I]
  {R : I → J → Prop} {p : Law I} {v : I → Space 3} {V : Finset I} {μ : Measure ℝ}
  {q : ℝ} {f : ℝ → ℝ} {t m n : ℕ}

/-- 每个不能覆盖的子集只需保留一列反例，因此列指标可以是无限类型。 -/
theorem compression (R : I → J → Prop) :
    ∃ S : Finset J, ∀ T, Cover (slice R S) T ↔ Cover R T := by
  let B := {T : Finset I // ¬Cover R T}
  have k : ∀ T : B, ∃ j, ¬met R T.val j := fun T =>
    not_forall.mp (show ¬∀ j, met R T.val j from T.property)
  choose f b using k
  refine ⟨univ.image f,fun T => ⟨fun x => ?_,fun y i => y i.val⟩⟩
  by_contra t
  let u : B := ⟨T,t⟩
  exact b u (x ⟨f u,mem_image_of_mem _ (mem_univ _)⟩)

theorem finite_opt (z : 0 < q) (r : Rich R p q) {l : ℝ}
    (h : ∀ S : Finset J, q * (opt (slice R S):ℝ) < l) :
    q * (opt R:ℝ) < l := by
  obtain ⟨S,t⟩ := compression R
  obtain ⟨A,b,u⟩ := (solvable (r.solvable z) S).attains
  have k : (opt R:ℝ) ≤ opt (slice R S) := by exact_mod_cast ((t A).mp b).opt_le.trans_eq u
  exact (mul_le_mul_of_nonneg_left k z.le).trans_lt (h S)

theorem convex_all (pl : Atlas.Plane4) (h : ConvexTable R) (z : 0 < q) (r : Rich R p q) :
    q * (opt R:ℝ) < 744/125 := by
  obtain ⟨v,e,c⟩ := h
  exact finite_opt z r fun S =>
    weighted_convex pl ⟨v,fun j => e j.val,c⟩ z (fun j => r j.val)

theorem disks_all (pl : Atlas.Plane4) {y : I → Space 2} (i : Function.Injective y)
    (h : Disks R y) (z : 0 < q) (r : Rich R p q) :
    ∃ T : Finset I, Cover R T ∧ T.card = opt R ∧ q * (T.card:ℝ) < 744/125 := by
  obtain ⟨T,k,e⟩ := (r.solvable z).attains
  exact ⟨T,k,e,e.symm ▸ convex_all pl (disk_model i h) z r⟩

end
end EpsNets3D.Transversals.Records.Large
