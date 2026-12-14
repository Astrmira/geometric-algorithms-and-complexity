module

public import EpsNetsAnalysis.Transversals.Treetop.Leading
public import EpsNetsAnalysis.Transversals.Treetop.Minor

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge

variable {H G : Gauge} {a b c d : ℕ} {u v w x y z p q : ℝ}

namespace Bend

variable {T S : ℝ} {i j k : Jet}


def normal (i : Jet) (p q : ℝ) : R := ⟨2*i.x-p*i.v+q*i.w,p,-q,1⟩
def loss (p q : ℝ) (i j : Jet) := 1-p*cy i j+q*cz i j

theorem normal_base (h : j.x-i.x ≠ 0) (p q : ℝ) :
    (normal i p q).pair (j.base.diff i.base) = (j.x-i.x)^2 * loss p q i j := by
  simp only [normal,Jet.base,R.pair,R.diff,loss,cy,cz,bow]
  field_simp
  ring

theorem normal_tan (i : Jet) (p q : ℝ) : (normal i p q).pair i.tan = 0 := by
  simp only [normal,R.pair,Jet.tan]
  ring

theorem swapped (h : j.x-i.x ≠ 0) (a : loss p q i j = 0) (b : loss p q j i = 0) :
    normal i p q = normal j p q := by
  have c := normal_base h p q
  rw [a,mul_zero] at c
  have d := normal_base (sub_ne_zero.mpr (Ne.symm (sub_ne_zero.mp h))) p q
  rw [b,mul_zero] at d
  refine R.ext ?_ rfl rfl rfl
  apply mul_right_cancel₀ h
  simp only [R.pair,normal,Jet.base,R.diff] at c d ⊢
  linarith only [c,d]

def discr (T : ℝ) (i j : Jet) :=
  wedge (T*cy i j) (T^2*cz i j) (T*cy j i) (T^2*cz j i)

theorem det_eq (h : j.x-i.x ≠ 0) (T : ℝ) :
    T^3 * R.det i.tan j.tan (j.base.diff i.base) =
      -((j.x-i.x)^3 * discr T i j) := by
  simp only [discr,wedge,cy,cz,bow,Jet.base,Jet.tan,R.diff,R.det,R.minor]
  rw [show i.x-j.x = -(j.x-i.x) by ring]
  field_simp
  ring

theorem det_low (d : G.Low (j.x-i.x) 1) (h : G.Up T 1) (p : 0 < T)
    (t : G.Low (discr T i j) 1) :
    G.Low (R.det i.tan j.tan (j.base.diff i.base)) 16 := by
  have e := (d.mul d).mul d
  have k := e.mul t
  have n := (h.sq.mul h)
  rw [← pow_succ] at n
  have w := inv_low n (pow_pos p 3).ne'
  have a := w.mul k
  rw [Low,show (j.x-i.x)*(j.x-i.x)*(j.x-i.x)=(j.x-i.x)^3 by ring,
    ← abs_neg,← mul_neg,← det_eq d.nz,inv_mul_cancel_left₀ (pow_pos p 3).ne'] at a
  exact (G.lm (by decide : 3+(1+1+1+1) ≤ 16)).trans a

theorem away_eq {T S : ℝ} (i j : Jet) (p q : ℝ) (s : 0 < S) :
    loss (p*T) (q*T^2) i j =
    1-p*(T/S)*(S*cy i j)+q*(T/S)^2*(S^2*cz i j) := by
  unfold loss
  field_simp

theorem move_base (l : R) (e : l.pair (j.base.diff i.base) = 0) (k : Jet) :
    l.pair (k.base.diff i.base) = l.pair (k.base.diff j.base) := by
  rw [R.pair_diff] at e
  rw [R.pair_diff,R.pair_diff,sub_eq_zero.mp e]

end Bend

end
end EpsNets3D.Transversals.Treetop
