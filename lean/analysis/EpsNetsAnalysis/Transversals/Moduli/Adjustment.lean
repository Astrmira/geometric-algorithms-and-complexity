module

public import EpsNetsAnalysis.Transversals.Curvature.Shape

@[expose] public section

namespace EpsNets3D.Transversals.Moduli
noncomputable section
open scoped Classical
open Finset Real

variable {w s u v a b t δ E D : ℝ} {A B : ℝ → ℝ}

def L (a b w : ℝ) := a*w^2+b
def G (a b w : ℝ) := -(√(L a b w) * L a b w)/2
def J (a b w : ℝ) := w*a*(L a b w)^2/2

theorem L_diff (ha : HasDerivAt A a s) (hb : HasDerivAt B (-a*u) s) (w : ℝ) :
    HasDerivAt (fun z => L (A z) (B z) w) (a*(w^2-u)) s := by
  convert! (ha.mul_const (w^2)).add hb using 1
  ring

theorem G_diff (ha : HasDerivAt A a s) (hb : HasDerivAt B (-a*u) s)
    (hp : 0 < L (A s) (B s) w) :
    HasDerivAt (fun z => G (A z) (B z) w)
      (-(3/4*√(L (A s) (B s) w)*a)*(w^2-u)) s := by
  have d := L_diff ha hb w
  convert! ((((d.sqrt hp.ne').mul d).neg).div_const 2) using 1
  have g := sqrt_pos_of_pos hp
  field_simp
  nlinarith only [congrArg (fun x => x * (a*(w^2-u))) (sq_sqrt hp.le)]

theorem J_contact (ha : HasDerivAt A a s) (hb : HasDerivAt B (-a*u) s) (hw : w^2=u) :
    HasDerivAt (fun z => J (A z) (B z) w)
      (w*a*(L (A s) (B s) w)^2/2) s := by
  convert! (((ha.const_mul w).mul ((L_diff ha hb w).pow 2)).div_const 2) using 1
  simp only [hw, Pi.pow_apply]
  ring

theorem common_slope (hu : 0 < u) (he : 0 < E) (hd : 0 < δ) (ht : 0 < t)
    (hf : v < 0) :
    ∃ w : ℝ, 0 < w ∧ w^2=u-E*δ*t*v ∧ ∀ D : ℝ, -D*(w^2-u)=D*E*δ*t*v := by
  have h : 0 < u-E*δ*t*v := sub_pos.mpr
    ((mul_neg_of_pos_of_neg (by positivity) hf).trans hu)
  refine ⟨_,sqrt_pos_of_pos h,sq_sqrt h.le,?_⟩
  intro D
  rw [sq_sqrt h.le]
  ring

end
end EpsNets3D.Transversals.Moduli
