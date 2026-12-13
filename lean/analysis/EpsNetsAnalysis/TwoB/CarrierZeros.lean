module

public import EpsNetsAnalysis.TwoB.CarrierFamily

@[expose] public section

namespace EpsNets3D.TwoB.Carrier
noncomputable section
open scoped Classical
open Finset


open Filter Topology
open scoped ContDiff

variable {I : Type} [Fintype I] {a b : ℝ} {g : I → ℝ → ℝ} {A : Set ℝ}

def finite_order (g : I → ℝ → ℝ) (A : Set ℝ) :=
  ∀ w ∉ vanish A g, ∀ t ∈ A, ∃ k : ℕ, iteratedDeriv k (form g w) t ≠ 0

theorem analytic_order (u : ∀ i, AnalyticOnNhd ℝ (g i) (Set.Icc a b)) :
    finite_order g (Set.Icc a b) := by
  intro w e t m
  have h := form_analytic u w
  have n : analyticOrderAt (form g w) t ≠ ⊤ := by
    intro q
    exact e ((mem_vanish _).mpr (fun _ z =>
      h.eqOn_zero_of_preconnected_of_eventuallyEq_zero isPreconnected_Icc m
        (analyticOrderAt_eq_top.mp q) z))
  exact ⟨analyticOrderNatAt (form g w) t,
    ((analyticOrderAt_eq_nat_iff_iteratedDeriv_eq_zero (h t m)).mp
      (Nat.cast_analyticOrderNatAt n).symm).2⟩

theorem normalized (w : I → ℝ) (n : w ≠ 0) :
    ‖w‖⁻¹ • w ∈ Metric.sphere (0 : I → ℝ) 1 := by
  have e := norm_ne_zero_iff.mpr n
  rw [Metric.mem_sphere,dist_zero_right,norm_smul,norm_inv,norm_norm,inv_mul_cancel₀ e]

theorem few_of_scaled {f g : ℝ → ℝ} {D : ℕ} (u : few A f D)
    (e : ∀ x ∈ A, g x = 0 → f x = 0) : few A g D := by
  obtain ⟨Z,b,m⟩ := u
  exact ⟨Z,b,fun x h z => m x h (e x h z)⟩

/-- 先除去在区间上恒零的组合，再在补空间的单位球面上取有限覆盖。 -/
theorem bound_forms (q : jets g A) (s : finite_order g A) (a : IsCompact A)
    (o : A.OrdConnected) : ∃ D : ℕ, ∀ w ∉ vanish A g, few A (form g w) D := by
  obtain ⟨V,p⟩ := (vanish A g).exists_isCompl
  let K := Metric.sphere (0 : I → ℝ) 1 ∩ (V : Set (I → ℝ))
  have c : IsCompact K := (isCompact_sphere _ _).inter_right V.isClosed_of_finiteDimensional
  have m (w) (h : w ∈ K) : w ∉ vanish A g := by
    intro z
    have k : w ∈ vanish A g ⊓ V := ⟨z,h.2⟩
    rw [p.inf_eq_bot,Submodule.mem_bot] at k
    have := h.1
    simp [k] at this
  obtain ⟨D,d⟩ := compact_bound c a o (q.continuous K) (fun w h => s w (m w h))
  refine ⟨D,?_⟩
  intro w e
  have b : w ∈ vanish A g ⊔ V := by rw [p.sup_eq_top]; exact Submodule.mem_top
  obtain ⟨z,h,v,j,rfl⟩ := Submodule.mem_sup.mp b
  have n : v ≠ 0 := by rintro rfl; exact e (by simpa using h)
  refine few_of_scaled (d _ ⟨normalized v n,V.smul_mem _ j⟩) ?_
  intro x u y
  rw [form_add,(mem_vanish _).mp h x u,zero_add] at y
  rw [form_mul,y,mul_zero]

theorem analytic_bound (h : ∀ i, AnalyticOnNhd ℝ (g i) (Set.Icc a b)) :
    ∃ D : ℕ, ∀ w ∉ vanish (Set.Icc a b) g, few (Set.Icc a b) (form g w) D :=
  bound_forms (jets_of_analytic h) (analytic_order h) isCompact_Icc (by infer_instance)

end
end EpsNets3D.TwoB.Carrier
