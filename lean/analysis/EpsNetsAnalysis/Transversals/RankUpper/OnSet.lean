module

public import EpsNetsAnalysis.Transversals.RankUpper.Value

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

open Polynomial
variable {P Q : Polynomial ℝ} {x y : ℝ}

def OnSet (S : Finset I) (f : Act I) := ∀ T,f T ≠ 0 → S ⊆ T

omit [Fintype I] in
theorem OnSet.mul (h : OnSet S f) (g : Act I) : OnSet S (g*f) :=
  fun T u => h T (fun e => u (by simp [e]))

omit [Fintype I] in
theorem OnSet.X (S : Finset I) : OnSet S (Rank.X S) :=
  fun _ e => by by_contra l;exact e (ite_eq_right l)

theorem OnSet.lower (h : OnSet S f) :
    val I (Polynomial.X-C (S.card:ℝ))*f^2 =
      ∑ i ∈ univ\S,(bit i*f)^2 := by
  have u : ∑ i ∈ univ\S,bit i = cost-line S := by
    rw [cost_sum,line,sum_sdiff_eq_sub (subset_univ _)]
  simp only [mul_pow,bit_idem,←sum_mul,u]
  ext T
  by_cases e : f T=0
  · simp [e]
  have p := h _ e
  simp [val,cost,line_apply,inter_eq_left.mpr p]

theorem right_sum (f : Act I) :
    val I (C (Fintype.card I:ℝ)-Polynomial.X)*f^2 =
      ∑ i : I,(lit i*f)^2 := by
  have l (i : I) : lit i^2=lit i := by ext;simp [lit_apply]
  have u : ∑ i : I,lit i = (Fintype.card I:ℝ) • (1:Act I) - cost := by
    rw [cost_sum,Nat.cast_smul_eq_nsmul]
    simp only [lit,sum_sub_distrib,sum_const,card_univ]
  simp only [mul_pow,l,←sum_mul,u]
  ext T
  simp [val,cost]

theorem val_choose (I : Type) [Fintype I] (k : ℕ) :
    val I (choosePoly k) = ∑ S ∈ slice I k, Rank.X S := by
  ext T
  have g : (slice I k).filter (· ⊆ T) = T.powersetCard k := by
    ext S
    simp [and_comm]
  rw [show (∑ S ∈ slice I k,Rank.X S) T = ∑ S ∈ slice I k,Rank.X S T from
    map_sum (Pi.evalRingHom (fun _ : Finset I => ℝ) T) Rank.X _]
  simp only [val,choose_eval,Rank.X,sum_boole,g,card_powersetCard,ways]

end
end EpsNets3D.Transversals.Rank
