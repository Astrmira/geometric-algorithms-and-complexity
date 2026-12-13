module

public import EpsNetsAnalysis.Transversals.Seven.Table

@[expose] public section

namespace EpsNets3D.Transversals.Rank.Seven
noncomputable section
open scoped Classical
open Finset


open Nav
variable {d t n m : ℕ} {i j : Fin 7} {a b c : ℤ}


def shifted (H a b : ℤ) (i j : Fin 7) :=
  2*((H*X i+a)*(H*X j+b)+H*Y i*(H*Y j))-((H*X i+a)^2+(H*Y i)^2)

theorem shift_error (i j : Fin 7) (q : 0 < c)
    (l : 0 ≤ a) (v : a ≤ c) (h : 0 ≤ b) (r : b ≤ c) :
    |shifted (100*c) a b i j-(100*c)^2*score i j| < (100*c)^2 := by
  have g (i : Fin 7) (x : ℤ) (t : 0 ≤ x) (e : x ≤ c) :
      -1000*c^2 ≤ 100*c*X i*x ∧ 100*c*X i*x ≤ 1000*c^2 := by
    have u := mul_le_mul_of_nonneg_right (x_bound i).1 (show 0 ≤ c*x by positivity)
    have w := mul_le_mul_of_nonneg_right (x_bound i).2 (show 0 ≤ c*x by positivity)
    constructor <;> nlinarith
  obtain ⟨p1,p2⟩ := g i a l v
  obtain ⟨p3,p4⟩ := g j a l v
  obtain ⟨p5,p6⟩ := g i b h r
  have x := mul_le_mul v r h q.le
  have y : a^2 ≤ c^2 := by gcongr
  rw [abs_lt,shifted,score]
  constructor <;> nlinarith [sq_pos_of_pos q,mul_nonneg l h]

theorem shifted_iff (i j : Fin 7) (q : 0 < c)
    (l : 0 ≤ a) (v : a ≤ c) (h : 0 ≤ b) (r : b ≤ c) :
    0 < shifted (100*c) a b i j ↔ R i j := by
  obtain ⟨x,y⟩ := abs_lt.mp (shift_error i j q l v h r)
  have n := no_ties i j
  unfold R
  constructor
  · intro u
    by_contra! p
    have t : score i j ≤ -1 := by omega
    linarith [mul_le_mul_of_nonneg_left t (sq_nonneg (100*c))]
  intro e
  have t : 1 ≤ score i j := by omega
  linarith [mul_le_mul_of_nonneg_left t (sq_nonneg (100*c))]

end
end EpsNets3D.Transversals.Rank.Seven
