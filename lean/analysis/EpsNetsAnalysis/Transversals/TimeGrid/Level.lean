module

public import EpsNetsAnalysis.Transversals.TimeGrid.Energy

@[expose] public section

namespace EpsNets3D.Transversals.TimeGrid
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {a b c i j k l m n p r s t D B L T : ℕ}
  {M K W δ u v : ℝ} {F G Q : ℕ → ℕ → ℝ}


variable {U V : I → ℕ → ℕ → ℝ}

def Regular (F G : ℕ → ℕ → ℝ) (a n B : ℕ) (δ : ℝ) :=
  Good F a n B δ ∧ Good G a n B δ

def bad (X : Finset I) (U V : I → ℕ → ℕ → ℝ) (a n B : ℕ) (δ : ℝ) :=
  X.filter fun x => ¬Regular (U x) (V x) a n B δ

def value (X : Finset I) (U V : I → ℕ → ℕ → ℝ) (M : ℝ) (a B : ℕ) :=
  ∑ x ∈ X, (energy M (U x) a B+energy M (V x) a B)

def level (X : Finset I) (U V : I → ℕ → ℕ → ℝ) (M : ℝ) (m B : ℕ) :=
  ∑ i ∈ range m,value X U V M (i*B) B

def waste (X : Finset I) (U V : I → ℕ → ℕ → ℝ) (m n B : ℕ) (δ : ℝ) :=
  ∑ i ∈ range m,((bad X U V (i*(n*B)) n B δ).card:ℝ)

theorem level_nonneg (X : Finset I) (U V : I → ℕ → ℕ → ℝ) (M : ℝ) (m B : ℕ) :
    0 ≤ level X U V M m B := by
  unfold level value energy
  exact sum_nonneg fun _ _ => sum_nonneg fun _ _ => by positivity

theorem value_step (u : ∀ x ∈ X,Increment (U x) K M)
    (v : ∀ x ∈ X,Increment (V x) K M)
    (p : 0 < n) (b : 0 < B) (d : 0 ≤ δ) (a : ℕ) :
    value X U V M a (n*B) + (bad X U V a n B δ).card*((B:ℝ)*δ^2) ≤
      ∑ i ∈ range n,value X U V M (start a B i) B := by
  have c : (bad X U V a n B δ).card*((B:ℝ)*δ^2) =
      ∑ x ∈ X,if ¬Regular (U x) (V x) a n B δ then (B:ℝ)*δ^2 else 0 := by
    rw [←sum_filter,sum_const,nsmul_eq_mul]
    rfl
  unfold value
  rw [c,←sum_add_distrib,sum_comm (s:=range n)]
  apply sum_le_sum
  intro x r
  have h := add_le_add ((u x r).gain a b p d) ((v x r).gain a b p d)
  rw [←sum_add_distrib] at h
  apply le_trans _ h
  unfold Regular
  have y : 0 ≤ (B:ℝ)*δ^2 := by positivity
  split_ifs <;> first | linarith | (exfalso;tauto)

theorem blocks (f : ℕ → ℝ) (m n : ℕ) :
    ∑ i ∈ range m,∑ j ∈ range n,f (i*n+j) = ∑ k ∈ range (m*n),f k := by
  induction m with
  | zero => simp
  | succ m ih => rw [sum_range_succ,ih,Nat.succ_mul,sum_range_add]

theorem level_step (u : ∀ x ∈ X,Increment (U x) K M)
    (v : ∀ x ∈ X,Increment (V x) K M) (p : 0 < n)
    (b : 0 < B) (d : 0 ≤ δ) (m : ℕ) :
    level X U V M m (n*B) + waste X U V m n B δ*((B:ℝ)*δ^2) ≤
      level X U V M (m*n) B := by
  unfold level waste
  rw [sum_mul,←sum_add_distrib,←blocks]
  apply sum_le_sum
  intro i _
  apply (value_step u v p b d _).trans_eq
  exact sum_congr rfl fun j _ => by rw [start,add_mul,mul_assoc]

theorem level_ceiling (u : ∀ x ∈ X,Increment (U x) K M)
    (v : ∀ x ∈ X,Increment (V x) K M)
    (b : 0 < B) (r : K ≤ B) (m : ℕ) :
    level X U V M m B ≤ 2*(M+1)^2*X.card*((m*B:ℕ):ℝ) := by
  unfold level value
  apply (sum_le_sum (s:=range m) (fun i _ => sum_le_sum (s:=X) (fun x l =>
    add_le_add ((u x l).top (i*B) b r) ((v x l).top (i*B) b r)))).trans_eq
  simp only [sum_const,nsmul_eq_mul,card_range,Nat.cast_mul]
  ring

end
end EpsNets3D.Transversals.TimeGrid
