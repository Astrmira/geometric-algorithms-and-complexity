module

public import EpsNetsAnalysis.Transversals.Fusion16.Global
public import EpsNetsAnalysis.Transversals.Embedding16.Encode
public import Mathlib.Combinatorics.Pigeonhole

@[expose] public section

namespace EpsNets3D.Transversals.Fusion16
noncomputable section
open scoped Classical
open Finset

open Real Shared Nav

variable {I J A B X U V W Y : Type} {n d k m : ℕ} {u : Bool} {a b H F Z : ℝ}

open Embedding16


structure Shell (U : Type) (s : ℕ) where
  site : U → Fin 3 → ℝ
  radiusSq : ℝ
  below : 0 < radiusSq
  above : radiusSq < (6*(s:ℝ))^2
  same : ∀ v, dot (site v) (site v) = radiusSq
  integral : ∀ v i,∃ z : ℤ,site v i=z ∧ |site v i| ≤ 3*s
  injective : Function.Injective site

abbrev Grid (s : ℕ) := Fin 3 → Fin (3*s)

def rad (x : Grid n) := ∑ i,((x i).val + 1)^2

theorem rad_spec (x : Grid n) : rad x ∈ Icc 1 (27*n^2) := by
  rw [mem_Icc,rad]
  constructor
  · exact (show 1 ≤ ((x 0).val+1)^2 by exact Nat.one_le_iff_ne_zero.mpr (by positivity)).trans
      (single_le_sum (f:=fun i => ((x i).val+1)^2) (fun _ _ => by positivity) (mem_univ 0))
  have a := sum_le_sum (s:=univ) fun i _ => Nat.pow_le_pow_left
    (show (x i).val+1 ≤ 3*n from (x i).isLt) 2
  refine a.trans_eq ?_
  rw [sum_const,card_univ,Fintype.card_fin,smul_eq_mul]
  ring

theorem shell (U : Type) [Fintype U] [Nonempty U] :
    Nonempty (Shell U (Fintype.card U)) := by
  let s := Fintype.card U
  have p : 0 < s := Fintype.card_pos
  have a : (Icc 1 (27*s^2)).Nonempty := ⟨1,mem_Icc.mpr ⟨le_rfl, Nat.one_le_iff_ne_zero.mpr (by positivity)⟩⟩
  have c : (Icc 1 (27*s^2)).card * s ≤ (univ : Finset (Grid s)).card := by
    rw [Nat.card_Icc,card_univ,Fintype.card_fun,Fintype.card_fin,Fintype.card_fin,Nat.add_sub_cancel]
    exact le_of_eq (by ring)
  obtain ⟨l,m,t⟩ := exists_le_card_fiber_of_mul_le_card_of_maps_to
    (s:=univ) (fun x _ => rad_spec x) a c
  let D := univ.filter fun x : Grid s => rad x=l
  obtain ⟨f⟩ : Nonempty (U ↪ ↥D) := Function.Embedding.nonempty_of_card_le
    (by rw [Fintype.card_coe];exact t)
  let x (v : U) := (f v).val
  let y (v : U) (i : Fin 3) : ℝ := ((x v i).val:ℝ)+1
  obtain ⟨b,e⟩ := mem_Icc.mp m
  refine ⟨⟨y,l,by exact_mod_cast b,?_,?_,?_,?_⟩⟩
  · change (l:ℝ) < (6*(s:ℝ))^2
    have q : (l:ℝ) ≤ 27*(s:ℝ)^2 := by exact_mod_cast e
    linarith [show (0:ℝ) < (s:ℝ)^2 by positivity]
  · intro v
    have q : rad (x v) = l := (mem_filter.mp (f v).property).2
    rw [←q,rad,dot]
    push_cast
    exact sum_congr rfl fun i _ => (sq _).symm
  · intro v i
    refine ⟨((x v i).val:ℤ)+1,by simp [y],?_⟩
    rw [abs_of_nonneg (show 0 ≤ y v i by unfold y;positivity)]
    unfold y
    exact_mod_cast (show (x v i).val+1 ≤ 3*s from (x v i).isLt)
  intro v w e
  apply f.injective
  apply Subtype.ext
  funext i
  apply Fin.ext
  exact_mod_cast add_right_cancel (show ((x v i).val:ℝ)+1 = (x w i).val+1 from congrFun e i)

end
end EpsNets3D.Transversals.Fusion16
