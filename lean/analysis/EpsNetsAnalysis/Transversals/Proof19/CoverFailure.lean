module

public import EpsNetsAnalysis.Transversals.Proof19.ExpTools

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Sample
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code
variable {I J F : Type} [Fintype I] [Fintype J] {n k d m r s j t τ : ℕ}

def densityFactor (d k : ℕ) := 4 * (2*d)^k

def Misses (S : Finset (Fin n)) (f : Draw n k m) := ∀ j, ¬(f j).val ⊆ S

def Omitted (d : ℕ) (f : Draw n k m) := ∃ S : Finset (Fin n), n ≤ d*S.card ∧ Misses S f

theorem failure (S : Finset (Fin n)) (a : 0 < d) (b : k ≤ n) (v : 2*d*k ≤ n)
    (r : n ≤ d*S.card) :
    chance (Misses (k:=k) (m:=densityFactor d k*n) S) ≤ (1/2:ℝ)^(4*n) := by
  have := available b
  unfold Misses
  have h := iid (J:=Fin (densityFactor d k*n)) (fun _ (e : Edge n k) => ¬ e.val ⊆ S)
  refine h.trans_le ?_
  rw [prod_const,card_univ,Fintype.card_fin]
  unfold densityFactor
  apply small_power (chance_nonneg _) _ (by positivity)
  rw [complement,sub_sub_cancel,contained]
  push_cast
  exact draw_lower a b r v

theorem omit_failure (a : 0 < d) (b : k ≤ n) (v : 2*d*k ≤ n) (u : 0 < n) :
    chance (Omitted (n:=n) (k:=k) (m:=densityFactor d k*n) d) ≤ 1/2 := by
  let T := univ.filter fun S : Finset (Fin n) => n ≤ d*S.card
  have p : Omitted (n:=n) (k:=k) (m:=densityFactor d k*n) d =
      fun f => ∃ S ∈ T, Misses S f := by ext f;simp [Omitted,T]
  rw [p]
  refine (union T _).trans ?_
  have c : (T.card:ℝ) ≤ (2:ℝ)^n := by
    have m := card_le_univ T
    rw [Fintype.card_finset,Fintype.card_fin] at m
    exact_mod_cast m
  calc
    _ ≤ ∑ _S ∈ T, (1/2:ℝ)^(4*n) :=
      sum_le_sum fun S g => failure S a b v (mem_filter.mp g).2
    _ = (T.card:ℝ)*(1/2:ℝ)^(4*n) := by rw [sum_const,nsmul_eq_mul]
    _ ≤ (2:ℝ)^n*(1/2:ℝ)^(4*n) := mul_le_mul_of_nonneg_right c (by positivity)
    _ = (1/8:ℝ)^n := by rw [pow_mul,←mul_pow];norm_num
    _ ≤ (1/8:ℝ)^1 := pow_le_pow_of_le_one (by norm_num) (by norm_num) u
    _ ≤ _ := by norm_num

end
end EpsNets3D.Transversals.Hard.Sample
