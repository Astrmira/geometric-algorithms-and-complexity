module

public import EpsNetsAnalysis.Transversals.Rank.Polynomial
public import EpsNetsAnalysis.Transversals.Rank.Conditional

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

variable [Fintype I] {R : I → J → Prop} {c : Bool}

variable {A : Finset ℕ} {s : ℕ → ℕ} {r : ℕ → ℝ} {L : ℝ}

theorem signed_sq (A : Finset ℕ) (c x : ℕ → ℝ) (v : ∀ i ∈ A,0 < r i) :
    (∑ i ∈ A,c i*x i)^2 ≤
      (∑ i ∈ A,|c i| * r i) * ∑ i ∈ A,|c i| / r i*(x i)^2 := by
  have p (i) (k : i ∈ A) : 0 ≤ |c i| * r i := mul_nonneg (abs_nonneg _) (v i k).le
  have b : |∑ i ∈ A,c i*x i| ≤ ∑ i ∈ A,|c i| * r i*(|x i| / r i) := by
    apply (abs_sum_le_sum_abs ..).trans
    apply sum_le_sum
    intro i k
    rw [abs_mul,mul_assoc,mul_div_cancel₀ _ (v i k).ne']
  have g := weighted_sq A (fun i => |x i| / r i) (w:=fun i => |c i| * r i) p
  have l : (∑ i ∈ A,|c i| * r i*(|x i| / r i)^2) =
      ∑ i ∈ A,|c i| / r i*(x i)^2 := by
    apply sum_congr rfl
    intro i k
    rw [div_pow,sq_abs]
    have := v i k
    field_simp
  rw [l] at g
  exact (sq_abs _).symm.le.trans ((pow_le_pow_left₀ (abs_nonneg _) b 2).trans g)

def scale (A : Finset ℕ) (s : ℕ → ℕ) (l : ℕ) (r : ℕ → ℝ) :=
  ∑ i ∈ A,|coeff A s l i| * r i

structure Nodes (n k l : ℕ) (A : Finset ℕ) (s : ℕ → ℕ) (r : ℕ → ℝ) : Prop where
  base : l < k
  fits : k ≤ n
  high : ∀ j ∈ A,k < s j
  cap : ∀ j ∈ A,s j ≤ n
  distinct : Set.InjOn s A
  pos : ∀ j ∈ A,0 < r j
  ratio : ∀ j ∈ A,ways (k-1) l / ways (s j) l ≤ (r j)^2

theorem Nodes.nonneg (h : Nodes n k l A s r) : 0 ≤ scale A s l r :=
  sum_nonneg fun i g => mul_nonneg (abs_nonneg _) (h.pos i g).le

theorem Nodes.fee (h : Nodes n k l A s r) (i : ℕ) (u : i ∈ A) :
    0 < (s i:ℝ)-k := sub_pos.mpr (by exact_mod_cast h.high _ u)

def payment (k l : ℕ) (A : Finset ℕ) (s : ℕ → ℕ) (r : ℕ → ℝ) (i : ℕ) :=
  scale A s l r * |coeff A s l i| * r i / ((s i:ℝ)-k)

theorem Nodes.pays (h : Nodes n k l A s r) (i : ℕ) (u : i ∈ A) :
    0 ≤ payment k l A s r i := div_nonneg
      (mul_nonneg (mul_nonneg h.nonneg (abs_nonneg _)) (h.pos _ u).le) (h.fee i u).le

end
end EpsNets3D.Transversals.Rank
