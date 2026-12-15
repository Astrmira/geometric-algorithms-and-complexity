module

public import EpsNetsAnalysis.Transversals.Packet.Base

@[expose] public section

namespace EpsNets3D.Transversals.Packet
noncomputable section
open scoped Classical
open Finset

open Real Prob Switch Switch.Mark

variable {A B X L M Ω Ψ : Type} {k l m n : ℕ} {a b q η δ ξ : ℝ}


variable [Fintype A] [Fintype Ω] {U K : ℕ}

def word (G : Stage A Ω) : Roll A A Ω where
  law := G.law
  sheet z := digit (G.chip z)

theorem exact_wage (c : A → Bool) (K ξ : ℝ) (U : ℕ) :
    demand (U*K*(2-2*ξ)) (U*K/Dense.beta K) c =
    U*reward (tint c) (debit (Dense.wage K ξ) (5*(ξ*K/6))) -
      ξ*K/6*U*Fintype.card A := by
  unfold demand reward
  rw [mul_sum,show ξ*K/6*U*Fintype.card A =
      ∑ _ : A,ξ*K/6*U by rw [sum_const,nsmul_eq_mul,card_univ,mul_comm],←sum_sub_distrib]
  apply sum_congr rfl
  intro i _
  cases h : c i <;> simp [tint,h,debit,Dense.wage] <;> ring

variable [DecidableEq A]

theorem local_safe (G : Stage A Ω) (x : 0 < η)
    (f : G.Charge (bern 1 ⟨zero_le_one,le_rfl⟩) (ξ*K/6*U))
    (e : G.ExpBound η U (debit (Dense.wage K ξ) (5*(ξ*K/6)))) :
    (word G).safe η (U*K*(2-2*ξ)) (U*K/Dense.beta K) := by
  intro c s
  refine le_trans ?_ (e (tint c) s)
  apply G.law.avg_le
  intro z
  apply exp_le_exp.mpr
  apply mul_le_mul_of_nonneg_left _ x.le
  change demand _ _ _ - profit (digit (G.chip z)) c s ≤ _
  rw [exact_wage,Stage.payout,all_true]
  have p := f z
  rw [full_retention] at p
  linarith only [p,profit_digit (G.chip z) c s]

structure Data (A Ω : Type) [Fintype A] [Fintype Ω] (ξ : ℝ) where
  G : Stage A Ω
  h : ℝ
  β : ℝ
  η : ℝ
  base : 2 ≤ Fintype.card A
  rate : (1-ξ)*log (Fintype.card A) ≤ h*β
  slow : h*β ≤ log (Fintype.card A)
  scale : 1 ≤ h
  pos : 0 < β
  cap : β ≤ 1
  tilt : 0 < η
  room : 2 ≤ η*(ξ*h)
  safe : (word G).safe η (h*(2-2*ξ)) (h/β)
  code : ∃ P,Wired P ∧ ∀ z,P (G.chip z)

open Filter

theorem word_exists (p : 0 < ξ) (x : ξ < 1) :
    ∃ (A Ω : Type) (_ : Fintype A) (_ : DecidableEq A) (_ : Nonempty A)
      (_ : Fintype Ω), Nonempty (Data A Ω ξ) := by
  obtain ⟨K,k,r,o⟩ := ((eventually_gt_atTop 1).and
    ((Dense.ready_eventually p).and (Dense.overhead_radix p))).exists
  have k1 : 1 < (K:ℝ) := by exact_mod_cast k
  have k0 : 0 < (K:ℝ) := by linarith
  let m := Dense.radix K
  have m2 : 2 ≤ m := r.1
  have m0 : 0 < (m:ℝ) := by exact_mod_cast (show 0 < m by omega)
  have w : Band m 1 (width m) (Dense.wage K ξ) := fun _ a _ b => r.2 _ a b
  obtain ⟨l,η,t,y,z⟩ := Stage.moments m2 one_pos le_rfl
    (by unfold width;positivity : 0 < width m) (fun _ : Unit => Dense.wage K ξ)
    (by positivity : 0 < 2*(K:ℝ)) (fun _ => Dense.wage_le k1 p) (fun _ => w)
    (by positivity : 0 < ξ*K/6)
  obtain ⟨q,u⟩ := exists_nat_gt (2/(η*ξ*K*l))
  have q0 : 0 < q := by exact_mod_cast lt_trans (by positivity : (0:ℝ) < 2/(η*ξ*K*l)) u
  let U := l*q
  have U0 : 1 ≤ U := Nat.mul_pos t q0
  obtain ⟨A,Ω,f,i,n,v,G,g,j,b⟩ := z.multiple q q0
  have c : Fintype.card A = m^U := g.1
  have a : log (Fintype.card A) = U*log m := by rw [c,Nat.cast_pow,log_pow]
  have eq : (U:ℝ)*K*Dense.beta K = (U:ℝ)*log K := by unfold Dense.beta;field_simp
  have B : 0 < Dense.beta K := div_pos (log_pos k1) k0
  refine ⟨A,Ω,f,i,n,v,⟨⟨G,(U:ℝ)*K,Dense.beta K,η,?_,?_,?_,?_,B,?_,y,?_,
    local_safe G y j (b ()),g.2.2⟩⟩⟩
  · rw [c]
    exact m2.trans (Nat.le_self_pow (Nat.ne_of_gt U0) m)
  · rw [eq,a,mul_left_comm]
    apply mul_le_mul_of_nonneg_left _ (Nat.cast_nonneg _)
    apply (mul_le_mul_of_nonneg_left o (sub_nonneg.mpr x.le)).trans
    nlinarith only [mul_nonneg (sq_nonneg ξ) (log_pos k1).le]
  · rw [eq,a]
    apply mul_le_mul_of_nonneg_left _ (Nat.cast_nonneg _)
    apply log_le_log k0
    exact_mod_cast (show K ≤ m from Nat.le_mul_of_pos_right _ (Nat.ceil_pos.mpr (sq_pos_of_pos (log_pos k1))))
  · exact one_le_mul_of_one_le_of_one_le (by exact_mod_cast U0) k1.le
  · rw [Dense.beta,div_le_iff₀ k0];linarith [log_le_sub_one_of_pos k0]
  · unfold U
    push_cast
    linarith only [(div_lt_iff₀ (by positivity)).mp u]

end
end EpsNets3D.Transversals.Packet
