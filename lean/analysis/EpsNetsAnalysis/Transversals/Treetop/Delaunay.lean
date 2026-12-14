module

public import EpsNetsAnalysis.Transversals.Treetop.Rate

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open EpsNets3D.Branch

namespace Levels

variable {k m c t n : ℕ}

open Real Filter Topology

variable {l K : ℕ} {δ ε : ℝ}


def bound (ε : ℝ) (n : ℕ) := (1+ε)*n*rate n
def bits (n : ℕ) := (Nat.log 2 n+1)*powerBound+1

def IntegerBits (P : Fin n → Pt) :=
  ∀ i j, ∃ z : ℤ, Mesh.co (P i) j = z ∧ |z| < (2:ℤ)^bits n

theorem to_bits {P : Fin n → Pt}
    (u : Mesh.IntegralBound P ((n:ℝ)^powerBound)) : IntegerBits P := by
  intro i j
  obtain ⟨⟨z,g⟩,b⟩ := u i j
  refine ⟨z,g,?_⟩
  rw [g] at b
  have p : (n:ℝ) ≤ 2^(Nat.log 2 n+1) := by
    exact_mod_cast (Nat.lt_pow_succ_log_self (by decide : 1 < 2) n).le
  have y := b.trans (pow_le_pow_left₀ (by positivity) p powerBound)
  rw [← pow_mul] at y
  have t : |(z:ℝ)| < 2^bits n :=
    y.trans_lt (pow_lt_pow_right₀ (by norm_num) (Nat.lt_succ_self _))
  exact_mod_cast t

/-- 指定点数、统一对数位长和首项系数一同时成立。 -/
theorem delaunay_rate (e : 0 < ε) :
    ∀ᶠ n : ℕ in atTop, ∃ P : Fin n → Pt,
      Function.Injective P ∧ General P ∧ IntegerBits P ∧
      (∀ s, Avoid P s → (s.card:ℝ) ≤ bound ε n) := by
  obtain ⟨δ,u,v⟩ := loss e
  obtain ⟨l,K,h⟩ := enough u
  filter_upwards [eventually_ge_atTop (threshold l K)] with n hn
  obtain ⟨k,t,a,b⟩ := between h.lp h.large hn
  have w := h.up t
  obtain ⟨P,i,g,z,m⟩ := finite_bound w.large w.lp a
  refine ⟨P,i,g,to_bits z,fun s q => ?_⟩
  exact (w.bound a b (m s q)).trans (mul_le_mul_of_nonneg_right
    (mul_le_mul_of_nonneg_right v (by positivity)) (Real.sqrt_nonneg _))

end Levels

end
end EpsNets3D.Transversals.Treetop
