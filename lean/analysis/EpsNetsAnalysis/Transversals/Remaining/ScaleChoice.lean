module

public import EpsNetsAnalysis.Transversals.Remaining.Cage

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

-- 取幂次超过门槛的首个自然数，无需素数分布定理。
variable {h L m n B : ℕ}

theorem below_power (a : 0 < h) (b : 0 < B) :
    ∃ L : ℕ, 0 < L ∧ 2*B < L^h ∧ L^h ≤ 2^h*(2*B) := by
  have w : ∃ t : ℕ, 2*B < t^h := by
    refine ⟨2*B+1,?_⟩
    exact (Nat.lt_succ_self _).trans_le (Nat.le_self_pow a.ne' _)
  let t := Nat.find w
  have z : 2*B < t^h := Nat.find_spec w
  have p : 0 < t := by
    by_contra! e
    rw [show t = 0 by omega,zero_pow a.ne'] at z
    omega
  have o : 1 < t := by
    by_contra! e
    rw [show t = 1 by omega,one_pow] at z
    omega
  have d : (t-1)^h ≤ 2*B := le_of_not_gt (Nat.find_min w (m:=t-1) (show t-1 < t by omega))
  have f := Nat.pow_le_pow_left (show t ≤ 2*(t-1) by omega) h
  rw [mul_pow] at f
  exact ⟨t,p,z,f.trans (Nat.mul_le_mul_left _ d)⟩

theorem many_anchors (q : 2*B < L^h) (m0 : m ≤ B*L^h) : 2*m^2 < L^(4*h) := by
  have a := Nat.mul_lt_mul_of_pos_right q (show 0 < L^h by omega)
  have u : 2*m < L^h*L^h := by linarith
  rw [mul_comm 4 h,pow_mul,show (L^h)^4 = (L^h*L^h)^2 by ring]
  exact (show 2*m^2 ≤ (2*m)^2 by nlinarith).trans_lt (Nat.pow_lt_pow_left u (by decide))

theorem root_poly {A : ℕ} (q : L^h ≤ 2^h*(2*(A*(n+1)^2))) :
    L^(4*h) ≤ (2^h*2*A)^4*(n+1)^8 := by
  rw [mul_comm 4 h,pow_mul]
  exact (Nat.pow_le_pow_left q 4).trans_eq (by ring)

end
end EpsNets3D.Transversals.Parametric
