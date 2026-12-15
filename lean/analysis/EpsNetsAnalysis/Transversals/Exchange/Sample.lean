module

public import EpsNetsAnalysis.Transversals.Exchange.Force

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


variable {A B Ω Ψ : Type} [Fintype A] [Fintype B] [Fintype Ω] [Fintype Ψ]
    [DecidableEq A] [DecidableEq B]


open Wire Wire.Sample

variable {α ρ : Type} {R : ρ → α → Prop} {N : ℕ}

theorem each_group {G : Chip A} {P : Finset A} (g : Force G P H d t)
    {S : Fin q → Finset A} (a : Covered G P 1 1 S p u)
    (h : Keys H k) (b : u ≤ (k:ℝ)*d/16384) :
    q*(t*Fintype.card A) ≤ 32768*k*H*p := by
  have e (i : Fin q) : t*Fintype.card A ≤ 32768*k*H*((P.card:ℝ)-(S i).card) := by
    apply g k h _ (a.sub i)
    intro x
    let j : Fin 1 ↪ Fin q := ⟨fun _ => i,fun _ _ _ => Subsingleton.elim ..⟩
    have l := (a.avoid j x).le.trans b
    have eq (k) : j k = i := rfl
    simp [value,eq] at l
    exact l
  have z := sum_le_sum (s:=univ) (fun i _ => e i)
  rw [sum_const,card_univ,Fintype.card_fin,nsmul_eq_mul,←mul_sum] at z
  exact z.trans (mul_le_mul_of_nonneg_left a.spend (by positivity))

theorem duplicate (g : Scale H t) (a : 0 < n) (b : n ≤ N)
    (h : H*(m:ℝ) ≤ 128*n) : ∃ q : ℕ, q*m ≤ N ∧ N*(H:ℝ) ≤ 256*q*n := by
  let q := ⌊((N:ℝ)*H)/(128*n)⌋₊
  have z : (q:ℝ)*(128*n) ≤ N*H := (le_div_iff₀ (by positivity)).mp
    (Nat.floor_le (by positivity))
  have l : (N:ℝ)*H < ((q:ℝ)+1)*(128*n) :=
    (div_lt_iff₀ (by positivity)).mp (Nat.lt_floor_add_one _)
  have s : (256:ℝ) ≤ H := by exact_mod_cast (show 256 ≤ H from le_trans (by norm_num) g.big)
  refine ⟨q,?_,?_⟩
  · have v : (q:ℝ)*m ≤ N := by
      apply le_of_mul_le_mul_left _ (by linarith only [s] : 0 < (H:ℝ))
      linarith only [mul_le_mul_of_nonneg_left h (Nat.cast_nonneg (α:=ℝ) q),z]
    exact_mod_cast v
  linarith only [l,mul_le_mul (show (n:ℝ) ≤ N by exact_mod_cast b) s (by positivity) (by positivity)]

theorem sample (f : Implements R 1) (g : Scale H t) (u : risk H ≤ 1/32)
    (a : 0 < d) (r : 2*t*exp t*log H ≤ d) (b : (4*H^8)^d ≤ N) :
    ∃ X : Finset α, X.card=N ∧ ∀ k,Keys H k → ∀ ε : ℝ, ε*N ≤ (k:ℝ)*d/16384 →
      ∀ U,StrongNetAtLeast R ε X U → t*N ≤ 8388608*k*(U.card:ℝ) := by
  obtain ⟨A,Ω,_,_,_,G,v⟩ := many_rounds g u a
  obtain ⟨F,P,w,y,z⟩ := fixed g a r v
  have p : 0 < Fintype.card A := by rw [v.1];have := g.nz;positivity
  let _ : Nonempty A := Fintype.card_pos_iff.mp p
  obtain ⟨q,c,l⟩ := duplicate g p (v.1.le.trans b) y
  obtain ⟨B⟩ := frame (J:=Fin q) (M:=1) (P:=P) (N:=N) f w (by simpa using c)
  refine ⟨B.X,B.count,fun k h ε e U j => ?_⟩
  have m := each_group z (B.bound j) h e
  apply le_of_mul_le_mul_left _ (Nat.cast_pos.mpr g.nz : 0 < (H:ℝ))
  linarith only [m,mul_le_mul_of_nonneg_left l g.pos.le]

end
end EpsNets3D.Transversals.Exchange
