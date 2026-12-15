module

public import EpsNetsAnalysis.Transversals.Exchange.Price

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


variable {A B Ω Ψ : Type} [Fintype A] [Fintype B] [Fintype Ω] [Fintype Ψ]
    [DecidableEq A] [DecidableEq B]


/-- 一套布线和抽样分布同时用于所有门槛。附加损失只看红点，保留集另计。 -/
structure Round (A Ω : Type) [Fintype Ω] where
  stage : Stage A Ω
  loss : ℕ → Ω → (A → Bool) → ℝ

namespace Round
variable (G : Round A Ω) (F : Round B Ψ)

def bound (H k d : ℕ) (t : ℝ) (z : A → Bool) (x : Ω) :=
  temp H k t * (G.loss k x z - d*allowance H k t (Fintype.card A) (count z))

def net (H k d : ℕ) (x : Ω) (c : A → Mark) (s : A → ℕ) :=
  k * (G.stage.toll x (active c) + G.loss k x (flag c)) +
  64*H*(k*d*count (flag c) + (G.stage.chip x).earned c s)

def join (G : Round A Ω) (F : Round B Ψ) : Round (A × B) ((B → Ω) × (A → Ψ)) where
  stage := G.stage.join F.stage
  loss k x z := (∑ j,G.loss k (x.1 j) (row z j)) +
    ∑ i,F.loss k (x.2 i) (Stage.through G.stage x.1 z i)

def Valid (H d : ℕ) (t : ℝ) (b : 64 ≤ H) :=
  Fintype.card A=(4*H^8)^d ∧
  (∃ P,Wired P ∧ ∀ x,P (G.stage.chip x)) ∧
  G.stage.Charge (bits b) (d/32) ∧
  (∀ k,Keys H k → ∀ z,G.stage.law.avg (fun x => exp (G.bound H k d t z x)) ≤ 1) ∧
  (∀ k,Keys H k → ∀ x c s,(k:ℝ)*d*Fintype.card A ≤ G.net H k d x c s)

omit [DecidableEq A] [DecidableEq B] in
theorem count_through (x : B → Ω) (z : A × B → Bool) :
    ∑ i,count (Stage.through G.stage x z i) = count z := by
  have a := Equiv.sum_comp (first (G.stage.chip ∘ x)).symm (fun u => obs (z u))
  rw [Fintype.sum_prod_type] at a
  exact a

theorem join_bound (z : A × B → Bool) (x : B → Ω) (y : A → Ψ) :
    (G.join F).bound H k (d+r) t z (x,y) =
      (∑ j,G.bound H k d t (row z j) (x j)) +
      ∑ i,F.bound H k r t (Stage.through G.stage x z i) (y i) := by
  simp only [bound,join,allowance,←mul_sum,sum_sub_distrib,sum_add_distrib,
    count_rows,count_through,sum_const,card_univ,nsmul_eq_mul,Nat.cast_add,Fintype.card_prod,
    Nat.cast_mul]
  ring

theorem join_net (c : A × B → Mark) (s : A × B → ℕ) (x : B → Ω) (y : A → Ψ) :
    (G.join F).net H k (d+r) (x,y) c s =
      (∑ j,G.net H k d (x j) (row c j) (row s j)) +
      ∑ i,F.net H k r (y i) (mid (G.stage.chip ∘ x) c i) (step (G.stage.chip ∘ x) c s i) := by
  have a : ∑ j,count (flag (row c j)) = count (flag c) := count_rows (flag c)
  have w : ∑ i,count (flag (mid (G.stage.chip ∘ x) c i)) = count (flag c) :=
    G.count_through x (flag c)
  simp only [net,join,Stage.join,earned_chain,←mul_sum,sum_add_distrib,
    a,w,Nat.cast_add]
  ring!
end Round

end
end EpsNets3D.Transversals.Exchange
