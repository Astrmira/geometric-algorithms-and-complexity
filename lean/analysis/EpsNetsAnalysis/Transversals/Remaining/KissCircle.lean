module

public import EpsNetsAnalysis.Transversals.Progress.Cube

@[expose] public section
namespace EpsNets3D.Transversals.Kissing
open Finset Nav
open scoped Classical
noncomputable section

/-- 二维复乘的实坐标。 -/
def mode (x y : ℝ) : ℕ → ℝ × ℝ
  | 0 => (1,0)
  | n+1 => (x*(mode x y n).1-y*(mode x y n).2,y*(mode x y n).1+x*(mode x y n).2)

def wave (w q : ℝ) : ℕ → ℝ
  | 0 => 1
  | 1 => w
  | n+2 => 2*w*wave w q (n+1)-q*wave w q n

theorem wave_eq (a b c d : ℝ) (n : ℕ) :
    wave (a*c+b*d) ((a^2+b^2)*(c^2+d^2)) n =
      (mode a b n).1*(mode c d n).1+(mode a b n).2*(mode c d n).2 := by
  induction n using Nat.twoStepInduction with
  | zero => norm_num [wave,mode]
  | one => simp [wave,mode]
  | more n p q =>
    rw [wave,q,p]
    simp only [mode]
    ring

def slice (x y : Space 3) (k : ℕ) :=
  wave (x 0*y 0+x 1*y 1) ((1-(x 2)^2)*(1-(y 2)^2)) k

def unit (x : Space 3) := inner ℝ x x = 1

theorem unit.xy {x : Space 3} (u : unit x) : 1-(x 2)^2 = (x 0)^2+(x 1)^2 := by
  rw [unit,Nav.inner_sum,Fin.sum_univ_three] at u
  linarith

theorem feature (p : ℝ → ℝ) (k : ℕ) :
    ∃ A B : Space 3 → ℝ, ∀ x y, unit x → unit y →
      p (x 2) * p (y 2) * slice x y k = A x * A y + B x * B y := by
  refine ⟨fun x => p (x 2)*(mode (x 0) (x 1) k).1,
    fun x => p (x 2)*(mode (x 0) (x 1) k).2,fun x y hx hy => ?_⟩
  rw [slice,hx.xy,hy.xy,wave_eq]
  ring

end
end EpsNets3D.Transversals.Kissing
