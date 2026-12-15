module

public import EpsNetsAnalysis.Transversals.Proof17.Duplicate

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Prob Terminal MeasureTheory
variable {I J : Type} [Fintype I]
  {R : I → J → Prop} {p : Law I} {v : I → Space 3} {V : Finset I} {μ : Measure ℝ}
  {q : ℝ} {f : ℝ → ℝ} {t m n : ℕ}

/-- 沿着每个顶点的切平面取一条短抛物线，使任意多份副本仍严格暴露。 -/
theorem separate_copies [Fintype J] (r : SeenBy R v) (h : points v univ = univ) (n : ℕ) :
    ∃ w : Copies I n → Space 3, SeenBy (liftHits R Prod.fst) w ∧ points w univ = univ := by
  choose a p q using normal h
  choose b u d m k y f using fun i => tangents (p i)
  let τ (t : ℝ) (i : Fin (n+1)) := t * (i.val : ℝ)
  let w (t : ℝ) (i : Copies I n) :=
    v i.1 + τ t i.2 • u i.1 - (τ t i.2)^2 • d i.1
  let z (t : ℝ) (i : Copies I n) := a i.1 + (2 * τ t i.2) • b i.1
  have g (i) : Continuous (fun t => w t i) := by unfold w τ;fun_prop
  have l (i) : w 0 i = v i.1 := by simp [w,τ]
  have e : SeenBy (liftHits R Prod.fst) (fun i : Copies I n => v i.1) := by
    intro j
    obtain ⟨c,r,t⟩ := r j
    exact ⟨c,r,fun i => t _⟩
  have cnt (i j : Copies I n) : Continuous (fun t => z t i (w t j)) := by
    simp only [z,LinearMap.add_apply,LinearMap.smul_apply,smul_eq_mul,τ]
    exact ((a _).continuous_of_finiteDimensional.comp (g j)).add
      ((by fun_prop : Continuous (fun t : ℝ => 2*(t*(i.2.val:ℝ)))).mul
        ((b _).continuous_of_finiteDimensional.comp (g j)))
  have ex : ∀ᶠ t : ℝ in 𝓝[>] (0:ℝ), ∀ i j, j ≠ i → z t i (w t j) < z t i (w t i) := by
    refine eventually_all.mpr fun i => eventually_all.mpr fun j => ?_
    obtain ⟨i,s⟩ := i
    obtain ⟨j,t⟩ := j
    by_cases ne : j = i
    · subst j
      filter_upwards [self_mem_nhdsWithin] with x x0 e
      have n0 : t ≠ s := fun eq => e (by rw [eq])
      have w0 : τ x t ≠ τ x s := fun eq => n0 (Fin.ext (Nat.cast_injective
        (mul_left_cancel₀ (show x ≠ 0 from ne_of_gt x0) eq)))
      simp only [w,z,LinearMap.add_apply,LinearMap.smul_apply,smul_eq_mul,
        map_sub,map_add,map_smul,m,k,y,f]
      nlinarith only [sq_pos_of_ne_zero (sub_ne_zero.mpr w0)]
    have l0 : z 0 (i,s) (w 0 (j,t)) < z 0 (i,s) (w 0 (i,s)) := by
      simpa [l,z,τ] using q i j ne
    exact ((isOpen_lt (cnt (i,s) (j,t)) (cnt (i,s) (i,s))).eventually_mem l0
      |>.filter_mono nhdsWithin_le_nhds).mono fun x b _ => b
  obtain ⟨t,o,t0⟩ := (ex.and ((nearby e g l).filter_mono nhdsWithin_le_nhds)).exists
  refine ⟨w t,t0,eq_univ_of_forall fun i =>
    mem_filter.mpr ⟨mem_univ _,z t i,fun j _ => o i j⟩⟩

end
end EpsNets3D.Transversals.Records.Large
