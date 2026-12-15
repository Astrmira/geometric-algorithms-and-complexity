module

public import EpsNetsAnalysis.Transversals.Polar16.Greedy

@[expose] public section

namespace EpsNets3D.Transversals.Polar16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Embedding16

variable {X Y I J U A B V W : Type} {n d h m k q r s : ℕ} {x y z a b t H : ℝ}


abbrev Signs (m : ℕ) := Fin (2*m) → Bool

def agree (v w : Signs m) := (univ.filter fun i => v i=w i).card

def binary (v : Signs m) (i : Fin (2*m)) : ℝ := if v i then 1 else -1

theorem agreement (v w : Signs m) :
    margin (binary v) (binary w) = 4*(agree v w:ℝ)-6*m := by
  have e : ∀ i, 2*(binary v i*binary w i)-binary v i*binary v i =
      (if v i=w i then (4:ℝ) else 0)-3 := by
    intro i
    unfold binary
    cases v i <;> cases w i <;> norm_num
  simp only [margin,dot,mul_sum,←sum_sub_distrib,e]
  rw [sum_sub_distrib,←sum_filter,sum_const,sum_const,card_univ,Fintype.card_fin]
  unfold agree
  simp only [nsmul_eq_mul,Nat.cast_mul,Nat.cast_ofNat]
  ring

theorem match_weight (v : Signs m) :
    ∑ w : Signs m,(4:ℝ)^agree w v = 25^m := by
  let f (i : Fin (2*m)) (b : Bool) : ℝ := if b=v i then 4 else 1
  have h (w : Signs m) : (4:ℝ)^agree w v = ∏ i,f i (w i) := by
    unfold f agree
    rw [←prod_filter,prod_const]
  have z (i) : (∑ b,f i b) = 5 := by
    unfold f
    cases v i <;> norm_num [Fintype.sum_bool]
  simp only [h]
  rw [←Fintype.prod_sum f]
  simp only [z,prod_const,card_univ,Fintype.card_fin,pow_mul]
  norm_num

theorem matching_code (m : ℕ) :
    ∃ S : Finset (Signs m), (32/25:ℝ)^m ≤ S.card ∧
      ∀ v ∈ S,∀ w ∈ S,v ≠ w → margin (binary v) (binary w) ≤ -1 := by
  let R (v w : Signs m) := 4*agree v w < 6*m
  have h (v w) : R v w → R w v := by
    unfold R agree
    simp only [eq_comm (a:=w _)]
    exact id
  have l (v) : ¬R v v := by
    simp [R,agree]
    omega
  obtain ⟨S,a,g⟩ := maximal R h l
  refine ⟨S,?_,?_⟩
  · have p (v : Signs m) : (8:ℝ)^m ≤ ∑ w ∈ S,(4:ℝ)^agree v w := by
      obtain ⟨w,b,t⟩ := g v
      unfold R at t
      refine le_trans ?_ (single_le_sum (f:=fun w => (4:ℝ)^agree v w) (fun _ _ => by positivity) b)
      rw [show (8:ℝ)=2^3 by norm_num,show (4:ℝ)=2^2 by norm_num,←pow_mul,←pow_mul]
      exact pow_le_pow_right₀ (by norm_num) (by omega)
    have u := sum_le_sum (s:=univ) fun v _ => p v
    rw [sum_comm (s:=univ) (t:=S)] at u
    simp only [match_weight,sum_const,nsmul_eq_mul,card_univ,Fintype.card_fun,Fintype.card_fin,
      Fintype.card_bool,Nat.cast_pow,Nat.cast_ofNat,pow_mul,←mul_pow] at u
    rw [div_pow,div_le_iff₀ (by positivity)]
    norm_num at u
    exact u
  intro v b w c d
  rw [agreement]
  have k : 4*agree v w+1 ≤ 6*m := a v b w c d
  have j : 4*(agree v w:ℝ)+1 ≤ 6*m := by exact_mod_cast k
  linarith

end
end EpsNets3D.Transversals.Polar16
