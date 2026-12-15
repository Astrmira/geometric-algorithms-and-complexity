module

public import EpsNetsAnalysis.Transversals.Remaining.LatticeVec

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

open DistinctDistances

variable {I J : Type} [Fintype I] [Fintype J] {P : I → Vec J}

def serial (i : I) : ℕ := (Fintype.equivFin I i).val

theorem serial_lt (i : I) : serial i < Fintype.card I := (Fintype.equivFin I i).isLt

theorem serial_inj (I : Type) [Fintype I] : Function.Injective (serial (I:=I)) :=
  fun _ _ e => (Fintype.equivFin I).injective (Fin.ext e)

def scaleBy (I : Type) [Fintype I] := mark (Fintype.card I) (Fintype.card I) + 1

def untie (P : I → Vec J) (i : I) : Vec (J ⊕ Unit) :=
  join (times (scaleBy I) (P i)) (one (mark (Fintype.card I) (serial i)))

omit [Fintype J] in
theorem untie_injective (P : I → Vec J) : Function.Injective (untie P) := by
  intro i j e
  have b := congrFun e (Sum.inr ())
  change (mark (Fintype.card I) (serial i) : ℤ) = mark (Fintype.card I) (serial j) at b
  have a : mark (Fintype.card I) (serial i) = mark (Fintype.card I) (serial j) := by omega
  apply serial_inj
  rcases lt_trichotomy (serial i) (serial j) with l|l|l
  · exact ((ordered l).ne a).elim
  · exact l
  exact ((ordered l).ne a.symm).elim

theorem raw_expr (P : I → Vec J) (i j : I) :
    diff (untie P i) (untie P j) =
      (scaleBy I : ℤ)^2*diff (P i) (P j) +
      ((mark (Fintype.card I) (serial i) : ℤ)- mark (Fintype.card I) (serial j))^2 := by
  simp [untie]

theorem ordered_expr {i j : I} (P : I → Vec J) (t : serial i < serial j) :
    diff (untie P i) (untie P j) =
    (lifted (Fintype.card I) (scaleBy I) (serial i) (serial j) (diff (P i) (P j)).toNat : ℤ) := by
  rw [raw_expr,lifted,Nat.cast_add,Nat.cast_mul,Nat.cast_pow,Nat.cast_pow,
    Nat.cast_sub (ordered t).le,Int.toNat_of_nonneg (show 0 ≤ diff (P i) (P j) from sq_nonneg _)]
  ring

theorem barcode_small (i j : I) :
    ((mark (Fintype.card I) (serial i) : ℤ)-mark (Fintype.card I) (serial j))^2 <
      (scaleBy I : ℤ)^2 := by
  have a : (mark (Fintype.card I) (serial i) : ℤ) < scaleBy I := by
    exact_mod_cast ((ordered (N:=Fintype.card I) (serial_lt i)).trans (Nat.lt_succ_self _))
  have b : (mark (Fintype.card I) (serial j) : ℤ) < scaleBy I := by
    exact_mod_cast ((ordered (N:=Fintype.card I) (serial_lt j)).trans (Nat.lt_succ_self _))
  exact sq_lt_sq' (by omega) (by omega)

theorem monotone_untie {i j u v : I} (a : diff (P i) (P j) < diff (P u) (P v)) :
    diff (untie P i) (untie P j) < diff (untie P u) (untie P v) := by
  rw [raw_expr,raw_expr]
  have t : diff (P i) (P j)+1 ≤ diff (P u) (P v) := by omega
  linarith only [mul_le_mul_of_nonneg_left t (_root_.sq_nonneg (scaleBy I : ℤ)),
    barcode_small i j,_root_.sq_nonneg
      ((mark (Fintype.card I) (serial u) : ℤ) - mark (Fintype.card I) (serial v))]

def NoTies (P : I → Vec J) :=
  ∀ i j u v, i ≠ j → u ≠ v → diff (P i) (P j) = diff (P u) (P v) →
  (i=u ∧ j=v) ∨ (i=v ∧ j=u)

theorem ordered_unique {i j u v : I} (P : I → Vec J)
    (a : serial i < serial j) (b : serial u < serial v)
    (h : diff (untie P i) (untie P j) = diff (untie P u) (untie P v)) : i=u ∧ j=v := by
  rw [ordered_expr P a,ordered_expr P b,Int.ofNat_inj] at h
  obtain ⟨l,r⟩ := DistinctDistances.split a b (serial_lt _) (serial_lt _) (Nat.lt_succ_self _) h
  exact ⟨serial_inj _ l,serial_inj _ r⟩

theorem unique_pairs (P : I → Vec J) : NoTies (untie P) := by
  intro i j u v a b e
  rcases ((serial_inj I).ne a).lt_or_gt with l|l <;>
    rcases ((serial_inj I).ne b).lt_or_gt with r|r
  · exact .inl (ordered_unique P l r e)
  · rw [diff_symm (untie P u)] at e
    exact .inr (ordered_unique P l r e)
  · rw [diff_symm (untie P i)] at e
    exact .inr (ordered_unique P l r e).symm
  rw [diff_symm (untie P i),diff_symm (untie P u)] at e
  exact .inl (ordered_unique P l r e).symm

end
end EpsNets3D.Transversals.Parametric
