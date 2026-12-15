module

public import EpsNetsAnalysis.Transversals.Proof19.UnionEstimate

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Sample
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code
variable {I J F : Type} [Fintype I] [Fintype J] {n k d m r s j t τ : ℕ}

def Tight (j : ℕ) (f : Draw n k m) :=
  ∃ A ∈ univ.powersetCard j, ∃ S ∈ univ.powersetCard (radius k j),
    ∀ e ∈ A, (f e).val ⊆ S

theorem cell (h : k ≤ n) (g : 0 < n) (A : Finset (Fin m)) (S : Finset (Fin n)) :
    chance (fun f : Draw n k m => ∀ e ∈ A, (f e).val ⊆ S) ≤
      (((S.card:ℝ)/n)^k)^A.card := by
  have := available h
  rw [repeated (I:=Edge n k) A (fun e => e.val ⊆ S),contained]
  apply pow_le_pow_left₀ (by positivity)
  exact draw_upper (by simpa using card_le_univ S) h g

theorem tight_rate (a : 3 ≤ k) (b : 0 < m) (u : 0 < n) (v : 0 < j)
    (p : k ≤ n) (h : k*j*allowance k m ^ 4 ≤ n) :
    chance (Tight (n:=n) (k:=k) (m:=m*n) j) ≤ (1/4:ℝ)^j := by
  refine le_trans ?_ (volume a b u v h)
  unfold Tight
  refine (union _ _).trans ?_
  have q : (Fintype.card (Fin n)) = n := by simp
  let l : ℝ := ((((radius k j:ℕ):ℝ)/n)^k)^j
  have t (A : Finset (Fin (m*n))) (w : A ∈ univ.powersetCard j) :
      chance (fun f : Draw n k (m*n) => ∃ S ∈ univ.powersetCard (radius k j),
        ∀ e ∈ A, (f e).val ⊆ S) ≤ (n.choose (radius k j):ℝ)*l := by
    refine (union _ _).trans ?_
    have g : (n.choose (radius k j):ℝ)*l =
        ∑ _S ∈ (univ : Finset (Fin n)).powersetCard (radius k j), l := by
      rw [sum_const,nsmul_eq_mul,card_powersetCard,card_univ,q]
    rw [g]
    apply sum_le_sum
    intro S r
    have x := cell p u A S
    rwa [(mem_powersetCard.mp w).2,(mem_powersetCard.mp r).2] at x
  refine (sum_le_sum t).trans_eq ?_
  rw [sum_const,nsmul_eq_mul,card_powersetCard,card_univ,Fintype.card_fin,mul_assoc]

end
end EpsNets3D.Transversals.Hard.Sample
