module

public import EpsNetsAnalysis.Transversals.LiftFive.Rank
public import EpsNetsAnalysis.Transversals.Radicals.Roots

@[expose] public section

namespace EpsNets3D.Transversals.LiftFive
noncomputable section
open scoped Classical
open Finset

open WordPlane Matrix
variable {I J : Type} {K : Subfield ℝ} {X Y : I → ℝ} {t δ : ℝ} {k : ℕ}


theorem invertible {n : Type} [Fintype n] [DecidableEq n] {M : Matrix n n ℝ} :
    M.det ≠ 0 ↔ Function.Injective M.mulVec := by
  rw [mulVec_injective_iff_isUnit,isUnit_iff_isUnit_det,isUnit_iff_ne_zero]

theorem split_det {x y : Fin 6 → ℝ} (e : Function.Injective x)
    (w : turn x y 0 1 2 ≠ 0) (p : t ≠ 0) : (splitRows x y t).det ≠ 0 := by
  apply invertible.mpr
  intro u v h
  exact sub_eq_zero.mp (split_zero e w p _ (by rw [mulVec_sub,h,sub_self]))

theorem base_mem {x y : ℝ} (a : x ∈ K) (b : y ∈ K) (j : Fin 6) : base x y j ∈ K := by
  fin_cases j
  · exact K.one_mem
  · exact a
  · exact K.pow_mem a 2
  · exact b
  · exact K.mul_mem a b
  · exact K.pow_mem b 2

theorem slope_mem {x y : ℝ} (a : x ∈ K) (b : y ∈ K) (p : t ∈ K)
    (j : Fin 6) : slope t x y j ∈ K := by
  fin_cases j
  · exact K.zero_mem
  · exact K.zero_mem
  · exact K.zero_mem
  · exact p
  · exact K.mul_mem p a
  · exact K.mul_mem (K.mul_mem (show (2:ℝ) ∈ K by simp) p) b

/-- 齐次坐标，最后一列已减去横坐标的固定倍数。 -/
def lift (t x y : ℝ) : V := base x y + Real.sqrt x • slope t x y

theorem lift_dot (x y t : ℝ) (v : V) :
    lift t x y ⬝ᵥ v = v 0+x*v 1+x^2*v 2+(y+t*Real.sqrt x)*v 3+
      x*(y+t*Real.sqrt x)*v 4+(y^2+2*t*y*Real.sqrt x)*v 5 := by
  rw [lift,add_dotProduct,smul_dotProduct,smul_eq_mul,base_dot,slope_dot]
  ring

variable [Fintype I]

/-- 同一系数域内任意非零扰动均可排除意外六点共面。 -/
theorem six (e : Function.Injective X) (a : ∀ i,X i ∈ K) (b : ∀ i,Y i ∈ K)
    (g : Radicals.Free K (fun i => Real.sqrt (X i)) univ) (s : t ∈ K) (p : t ≠ 0)
    {f : Fin 6 → I} (d : Function.Injective f)
    (w : turn X Y (f 0) (f 1) (f 2) ≠ 0) :
    (Matrix.of fun j => lift t (X (f j)) (Y (f j))).det ≠ 0 :=
  Radicals.nonsingular (u:=fun i => Real.sqrt (X i)) (f:=f) g d (fun i => base_mem (a (f i)) (b (f i)))
    (fun i => slope_mem (a (f i)) (b (f i)) s) flipRow
    (split_det (y:=Y ∘ f) (e.comp d) w p)

theorem six_zero (e : Function.Injective X) (a : ∀ i,X i ∈ K) (b : ∀ i,Y i ∈ K)
    (g : Radicals.Free K (fun i => Real.sqrt (X i)) univ) (s : t ∈ K) (p : t ≠ 0)
    {f : Fin 6 → I} (d : Function.Injective f)
    (w : turn X Y (f 0) (f 1) (f 2) ≠ 0)
    {v : V} (z : ∀ i,lift t (X (f i)) (Y (f i)) ⬝ᵥ v=0) : v=0 := by
  apply invertible.mp (six e a b g s p d w)
  rw [mulVec_zero]
  exact funext z

end
end EpsNets3D.Transversals.LiftFive
