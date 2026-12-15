module

public import EpsNetsAnalysis.Transversals.Variance.Orthant

@[expose] public section

namespace EpsNets3D.Transversals.Variance
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [Fintype I] {S : Finset (I → ℝ)}

def Law (w : I → ℝ) : Prop := (∀ i, 0 ≤ w i) ∧ ∑ i, w i = 1

theorem alternative : Disjoint (Positive I) (cone S) ↔
    ∃ w : I → ℝ, Law w ∧ ∀ y ∈ S, ∑ i, w i*y i ≤ 0 := by
  constructor
  · intro h
    obtain ⟨f,d,m,t⟩ := separation h
    refine ⟨fun i => f (Pi.single i 1)/f 1,⟨fun i =>
      div_nonneg_of_nonpos (m i) d.le,?_⟩,fun y p => ?_⟩
    · have e := on_basis f 1
      simp only [Pi.one_apply,mul_one] at e
      rw [← sum_div,e,div_self d.ne]
    · simp only [div_mul_eq_mul_div]
      rw [← sum_div,on_basis]
      exact div_nonpos_of_nonneg_of_nonpos (t y p) d.le
  · rintro ⟨w,⟨a,b⟩,h⟩
    apply Set.disjoint_left.mpr
    rintro _ p ⟨r,g,rfl⟩
    have m : ∃ i, 0 < w i := by
      by_contra! u
      have e : ∑ i, w i ≤ 0 := sum_nonpos fun i _ => u i
      linarith
    obtain ⟨j,z⟩ := m
    have q : 0 < ∑ i, w i * (∑ y ∈ S, r y • y) i :=
      sum_pos' (fun i _ => mul_nonneg (a i) (p i).le)
        ⟨j,mem_univ _,mul_pos z (p j)⟩
    apply q.not_ge
    calc
      _ = ∑ y ∈ S, r y * ∑ i, w i * y i := by
        simp only [Finset.sum_apply,Pi.smul_apply,smul_eq_mul,mul_sum]
        rw [sum_comm]
        refine sum_congr rfl fun i _ => sum_congr rfl fun j _ => ?_
        ring
      _ ≤ 0 := sum_nonpos fun y hy => mul_nonpos_of_nonneg_of_nonpos (g y hy) (h y hy)

end
end EpsNets3D.Transversals.Variance
