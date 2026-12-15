module

public import EpsNetsAnalysis.Transversals.Slice.Bounds

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


variable {A : Curve} {f g : I → ℝ}

omit [Fintype I] [DecidableEq I] in
theorem query (h : 1 ≤ b) (c : Short b A.a)
    (v : ∀ x y,A.hit x y → |x| ≤ 2*base b ∧ |y| ≤ 2*base b)
    (q : |A.c₁| ≤ base b^6) (p : |A.c₂| ≤ base b^4) (t : |A.c₄| ≤ 1) :
    Regular b A f g := by
  refine ⟨Or.inl c,fun _ u => v _ _ u,fun i j z r e => ?_⟩
  exact (quadratic h (v _ _ z).2 (v _ _ r).2 q p t).trans (short_interval h e)

theorem locate (w : Short b a) (q : (x-a)^2 ≤ base b^2) : |x| ≤ 2*base b := by
  have z := (sq_le_sq₀ (abs_nonneg (x-a)) (base_pos b).le).mp (by rwa [sq_abs])
  have y := short_abs w
  rw [abs_le] at z y ⊢
  constructor <;> linarith

theorem linear (h : 1 ≤ b) (q : Short b y) (p : |x| ≤ base b^4) :
    |2*x*y| ≤ base b^6 := by
  rw [abs_mul,abs_mul,abs_of_pos (by norm_num : (0:ℝ) < 2)]
  have z := base_pos b
  exact (mul_le_mul (mul_le_mul (base_two h) p (abs_nonneg _) z.le)
    (short_abs q) (abs_nonneg _) (by positivity)).trans_eq (by ring)

def ellipse (O : Oval) : Curve :=
  let k := (O.h/O.v)^2
  ⟨O.a,O.h^2-k*O.b^2,2*k*O.b,-k,0⟩

theorem ellipse_hit (O : Oval) (x y : ℝ) : (ellipse O).hit x y ↔ O.test (x,y) := by
  have h := O.ph
  have v := O.pv
  simp only [Curve.hit,Curve.rad,ellipse,Oval.test]
  field_simp
  constructor <;> intro t <;> linarith

theorem oval_bound (O : Oval) (m : ovalBits b O) (v : (ellipse O).hit x y) :
    |x| ≤ 2*base b ∧ |y| ≤ 2*base b := by
  have t := (ellipse_hit O x y).mp v
  change ((x-O.a)/O.h)^2 + ((y-O.b)/O.v)^2 < 1 at t
  have l : ((x-O.a)/O.h)^2 ≤ 1 := by linarith [sq_nonneg ((y-O.b)/O.v)]
  have r : ((y-O.b)/O.v)^2 ≤ 1 := by linarith [sq_nonneg ((x-O.a)/O.h)]
  have p := O.ph
  have q := O.pv
  rw [div_pow,div_le_iff₀ (by positivity),one_mul] at l r
  exact ⟨locate m.1 (l.trans (pow_le_pow_left₀ p.le (by simpa [abs_of_pos p] using short_abs m.2.2.1) 2)),
    locate m.2.1 (r.trans (pow_le_pow_left₀ q.le (by simpa [abs_of_pos q] using short_abs m.2.2.2) 2))⟩

omit [Fintype I] [DecidableEq I] in
theorem oval_query (h : 1 ≤ b) (O : Oval) (m : ovalBits b O) :
    Regular b (ellipse O) f g := by
  have a := base_pos b
  have v := O.pv
  have p := O.ph
  have z : 1/O.v ≤ base b := (div_le_iff₀ v).mpr (by rw [mul_comm]; exact short_min m.2.2.2 v)
  have e : O.h/O.v ≤ base b^2 := by
    rw [sq,div_eq_mul_inv,← one_div]
    exact mul_le_mul (by simpa [abs_of_pos p] using short_abs m.2.2.1) z (by positivity) a.le
  have r : |(O.h/O.v)^2| ≤ base b^4 := by
    rw [abs_of_nonneg (sq_nonneg _),show base b^4=(base b^2)^2 by ring]
    exact pow_le_pow_left₀ (by positivity) e 2
  apply query h m.1 (fun _ _ => oval_bound O m) (linear h m.2.1 r)
  · simpa [ellipse] using r
  norm_num [ellipse]


end
end EpsNets3D.Transversals.Slice
