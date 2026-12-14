module

public import EpsNetsAnalysis.Transversals.Remaining.RecordTent
public import EpsNetsAnalysis.Transversals.Remaining.RecordDenom

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

-- 这里直接归一化为 U_t 的上界，故分母不含额外的 q。
def factor (t n j : ℕ) (q x : ℝ) := numerator t n j x / denominator n j q

def factorCode (t n j i u v : ℕ) :=
  numeratorCode t n j i * invCode (denominatorCode n j u v)

theorem factor_val (t n j i u v : ℕ)
    (h : i < n) (p : 0 < v) (d : isPos (denominatorCode n j u v) = true)
    (x : ℝ) (l : 0 ≤ x) (r : x ≤ 1) :
    (factorCode t n j i u v).val x = factor t n j (u/(v:ℝ)) (((i:ℝ)+x)/n) := by
  rw [factorCode,val_mul,inv_val _ d,denominator_val n j u v p,numerator_val _ _ _ _ h _ l r,
    factor,one_div,← div_eq_mul_inv]

abbrev Row := List (ℕ × ℕ)

def sumWt (R : Row) := (R.map Prod.snd).sum

def legalRow (n u v : ℕ) (R : Row) :=
  decide (0 < sumWt R) && R.all (fun a =>
    decide (0 < a.1 ∧ a.1 < n ∧ 0 < a.2) && isPos (denominatorCode n a.1 u v))

def weighted (t n : ℕ) (q : ℝ) (R : Row) (x : ℝ) :=
  (R.map (fun a => a.2 * factor t n a.1 q x)).sum / sumWt R

def weightedCode (t n i u v : ℕ) (R : Row) :=
  calcSum R (fun a => cn a.2 * factorCode t n a.1 i u v) * frac 1 (sumWt R)

theorem weighted_val (t n i u v : ℕ) (R : Row)
    (h : i < n) (p : 0 < v) (d : legalRow n u v R = true)
    (x : ℝ) (l : 0 ≤ x) (r : x ≤ 1) :
    (weightedCode t n i u v R).val x = weighted t n (u/(v:ℝ)) R (((i:ℝ)+x)/n) := by
  rw [weightedCode,val_mul,val_frac,Nat.cast_one,one_div,← div_eq_mul_inv,val_sum,weighted]
  congr 2
  apply List.map_congr_left
  intro a ha
  simp only [legalRow,Bool.and_eq_true,List.all_eq_true] at d
  have e := (d.2 a ha).2
  rw [val_mul,val_const,factor_val _ _ _ _ _ _ h p e _ l r]

end
end EpsNets3D.Transversals.Records
