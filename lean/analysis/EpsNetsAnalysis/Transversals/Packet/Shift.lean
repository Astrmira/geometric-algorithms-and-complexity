module

public import EpsNetsAnalysis.Transversals.Packet.Scale

@[expose] public section

namespace EpsNets3D.Transversals.Packet
noncomputable section
open scoped Classical
open Finset

open Real Prob Switch Switch.Mark

variable {A B X L M Ω Ψ : Type} {k l m n : ℕ} {a b q η δ ξ : ℝ}

variable [Fintype Ω] {D : Roll A A Ω}

namespace Letters

variable (C : Letters D)


variable {x y z u v : ℝ}

theorem space (a : C.μ ≤ |x-y|) : 4*C.R ≤ |C.Q*x-C.Q*y| := by
  rw [←mul_sub,abs_mul,abs_of_pos C.qp]
  exact C.wide.trans (mul_le_mul_of_nonneg_left a C.qp.le)

theorem spread (a : C.μ ≤ |x-y|) (i j : A) :
    2*C.R ≤ |C.X i+C.Q*x-(C.X j+C.Q*y)| := by
  have g : C.Q*x-C.Q*y = (C.X i+C.Q*x-(C.X j+C.Q*y))-(C.X i-C.X j) := by ring
  have b := C.space a
  rw [g] at b
  linarith only [b,abs_sub (C.X i+C.Q*x-(C.X j+C.Q*y)) (C.X i-C.X j),
    abs_sub (C.X i) (C.X j),C.height i,C.height j,C.scale]

theorem missed_x (a : C.μ ≤ |x-y|) {i : A} (b : |u-(C.X i+C.Q*x)| ≤ C.μ) :
    C.R/2 ≤ |u-C.Q*y| := by
  have g : C.Q*x-C.Q*y = (u-C.Q*y) - ((u-(C.X i+C.Q*x))+C.X i) := by ring
  have l := C.space a
  rw [g] at l
  linarith only [l,abs_sub (u-C.Q*y) ((u-(C.X i+C.Q*x))+C.X i),
    abs_add_le (u-(C.X i+C.Q*x)) (C.X i),C.height i,b,C.small,C.scale]

theorem unit_le (k : ℕ) : C.μ/C.Q^k ≤ C.μ :=
  div_le_self C.positive.le (one_le_pow₀ C.bigQ)

theorem unit_step (k : ℕ) : C.μ/C.Q^(k+1) ≤ C.μ/C.Q :=
  div_le_div_of_nonneg_left C.positive.le C.qp (le_self_pow₀ C.bigQ (by omega))

theorem near_y (i : A) (a : |y| ≤ C.R) (b : |v-(C.Y i+y/C.Q)| ≤ C.μ/C.Q^(k+1)) :
    |v-C.Y i| ≤ C.μ := by
  have l : v-C.Y i = v-(C.Y i+y/C.Q)+y/C.Q := by ring
  rw [l]
  apply (abs_add_le ..).trans
  rw [abs_div,abs_of_pos C.qp]
  refine (add_le_add (b.trans (C.unit_step k)) (div_le_div_of_nonneg_right a C.qp.le)).trans ?_
  rw [←add_div,div_le_iff₀ C.qp]
  linarith only [C.wide,C.scale,C.small]

theorem wrong_y {i j : A} (e : i ≠ j) (l : |v-C.Y i| ≤ C.μ) :
    C.R ≤ |C.Q*(v-C.Y j)| := by
  have a : C.μ ≤ |v-C.Y j| := by
    have t := abs_sub (v-C.Y j) (v-C.Y i)
    rw [show v-C.Y j-(v-C.Y i)=C.Y i-C.Y j by ring] at t
    linarith only [t,l,C.sepY i j e]
  rw [abs_mul,abs_of_pos C.qp]
  exact le_trans (by linarith only [C.wide,C.scale] : C.R ≤ C.Q*C.μ)
    (mul_le_mul_of_nonneg_left a C.qp.le)

theorem far_y (i : A) (e : C.R ≤ |v|) :
    C.R ≤ |C.Q*(v-C.Y i)| := by
  have t := abs_add_le (v-C.Y i) (C.Y i)
  rw [sub_add_cancel] at t
  rw [abs_mul,abs_of_pos C.qp]
  have h : C.R/2 ≤ |v-C.Y i| := by linarith [C.level i,C.scale]
  exact (show C.R ≤ 4*(C.R/2) from by linarith [C.scale]).trans
    (mul_le_mul C.radix h (by linarith [C.scale]) C.qp.le)

theorem right_y (i : A) (b : |v-(C.Y i+y/C.Q)| ≤ C.μ/C.Q^(k+1)) :
    |C.Q*(v-C.Y i)-y| ≤ C.μ/C.Q^k := by
  have h := C.qp
  rw [show C.Q*(v-C.Y i)-y=C.Q*(v-(C.Y i+y/C.Q)) from by field_simp;ring,
    abs_mul,abs_of_pos h]
  exact (mul_le_mul_of_nonneg_left b h.le).trans_eq (by rw [pow_succ];field_simp)

theorem right_x (i : A) (b : |u-(C.X i+C.Q*x)| ≤ C.μ) : |u/C.Q-x| ≤ C.μ := by
  rw [div_sub' C.qp.ne',abs_div,abs_of_pos C.qp,div_le_iff₀ C.qp]
  have a := abs_add_le (u-(C.X i+C.Q*x)) (C.X i)
  rw [show u-(C.X i+C.Q*x)+C.X i=u-C.Q*x by ring] at a
  linarith only [a,b,C.wide,C.height i,C.scale,C.small]

end Letters

end
end EpsNets3D.Transversals.Packet
