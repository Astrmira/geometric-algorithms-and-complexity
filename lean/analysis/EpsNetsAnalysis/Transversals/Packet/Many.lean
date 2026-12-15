module

public import EpsNetsAnalysis.Transversals.Packet.Iterate
public import EpsNetsAnalysis.Transversals.Packet.Close

@[expose] public section

namespace EpsNets3D.Transversals.Packet
noncomputable section
open scoped Classical
open Finset

open Real Prob Switch Switch.Mark

variable {A B X L M Ω Ψ : Type} {k l m n : ℕ} {a b q η δ ξ : ℝ}


variable [Fintype X] [DecidableEq X] [Fintype L] [DecidableEq L]
  [Fintype A] [DecidableEq A] [Fintype Ω]

theorem union_bound (r : Fintype.card L = Fintype.card X*k)
    (u : (↑(m*k+1:ℕ):ℝ) ≤ exp k) (b : 2 ≤ η*q) :
    (Fintype.card ((L → Bool) × (X → Fin (m*k+1))):ℝ) ≤ exp (η*(q*Fintype.card L)) := by
  have c : (2:ℝ) ≤ exp 1 := by linarith [add_one_le_exp 1]
  rw [Fintype.card_prod,Fintype.card_fun,Fintype.card_fun,Fintype.card_fin,Fintype.card_bool,
    Nat.cast_mul,Nat.cast_pow,Nat.cast_pow,Nat.cast_ofNat]
  refine (mul_le_mul (pow_le_pow_left₀ (by norm_num) c (Fintype.card L))
    (pow_le_pow_left₀ (by positivity) u (Fintype.card X)) (by positivity) (by positivity)).trans ?_
  rw [←exp_nat_mul,←exp_nat_mul,←exp_add,exp_le_exp,mul_one,←Nat.cast_mul,←r]
  linarith only [mul_le_mul_of_nonneg_right b (Nat.cast_nonneg (α:=ℝ) (Fintype.card L))]

open Filter

theorem many [Nonempty A] (D : Data A Ω ξ) :
    ∀ᶠ k : ℕ in atTop,
      ∃ (X L : Type) (_ : Fintype X) (_ : DecidableEq X) (_ : Nonempty X)
        (_ : Fintype L) (_ : DecidableEq L) (G : Sheet X L) (P : Sheet X L → Prop),
        Fintype.card X=(Fintype.card A)^k ∧ Fintype.card L=Fintype.card X*k ∧
        Built (word D.G) k P ∧ P G ∧ robust G (D.h*(2-3*ξ)) (D.h/D.β) := by
  filter_upwards [eventually_gt_atTop 0,tests_eventually (Fintype.card A) 1 one_pos one_pos]
    with k h u
  obtain ⟨X,L,Ψ,fx,dx,nx,fl,dl,op,F,P,m,n,c,t,v,s⟩ := iterate D.safe h
  have e : (↑(Fintype.card A*k+1:ℕ):ℝ) ≤ exp k := by
    rw [Nat.cast_one,one_mul,one_mul,one_mul,mul_comm k] at u
    exact le_trans (Nat.cast_le.mpr (by omega)) u
  obtain ⟨z,g⟩ := robust_le s D.tilt v (union_bound n e D.room)
  rw [show D.h * (2-2*ξ) - ξ*D.h = D.h * (2-3*ξ) by ring] at g
  exact ⟨X,L,fx,dx,nx,fl,dl,F.sheet z,P,m,n,c,t z,g⟩

end
end EpsNets3D.Transversals.Packet
