module

public import EpsNetsAnalysis.Transversals.Proof19.CurveTest

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Curve
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Polynomial
variable {I J : Type} [Fintype I] [Fintype J] {R : I → J → Prop} {k t : ℕ}

theorem cuts {S : Finset I} (h : S.card ≤ k) (i : I) :
    i ∈ S ↔ cut I k < inner ℝ (lift k i) (coeffs k S) := by
  rw [test_eq h,cut,sub_lt_sub_iff_left]
  have a := radius_ge (I:=I) (k:=k)
  have b : 0 < 2 * radius I k := by linarith
  constructor
  · intro x
    rw [vanishes S x,Int.cast_zero,zero_div]
    exact one_div_pos.mpr b
  intro x
  by_contra n
  have y : (1:ℝ) ≤ ((roots S).eval (label i) : ℤ) := by
    exact_mod_cast separated S (a:=label i) (fun j c e => n ((label_inj e) ▸ c))
  have p : (1:ℝ) ≤ (roots S).coeff 0 := by exact_mod_cast constant S
  have r : ((roots S).coeff 0:ℝ) ≤ radius I k := by
    have u := (le_abs_self _).trans (coeff_bound S 0)
    unfold radius
    exact_mod_cast u.trans (pow_le_pow_right₀ (by omega) (by omega : 2*S.card ≤ 2*k))
  rw [div_lt_div_iff₀ (by linarith) b] at x
  linarith [mul_le_mul_of_nonneg_right y b.le]

omit [Fintype J] in
theorem injective (h : ∀ j, (req R j).card ≤ k) (b : Function.Injective (req R)) :
    Function.Injective (fun j => coeffs k (req R j)) := by
  intro j l p
  apply b
  ext i
  rw [cuts (h j),cuts (h l),show coeffs k (req R j) = coeffs k (req R l) from p]

theorem hyperbolic (h : ∀ j, (req R j).card ≤ k) (b : Function.Injective (req R)) :
    ∃ f : Guard.Sites I J → ℝ × Space (2*k+1), Guard.Image R f := by
  apply Guard.exact_embed (X:=lift k) (injective h b) (fun _ => cut_pos (I:=I) (k:=k))
  intro i j
  exact mem_req.symm.trans (cuts (h j) i)

end
end EpsNets3D.Transversals.Hard.Curve
