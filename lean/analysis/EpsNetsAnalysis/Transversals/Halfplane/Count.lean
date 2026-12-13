module

public import EpsNetsAnalysis.Transversals.Halfplane.Trio
public import EpsNetsAnalysis.Transversals.Navigation.Packing

@[expose] public section

namespace EpsNets3D.Transversals.Flat
noncomputable section
open scoped Classical
open Finset


open Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  [FiniteDimensional ℝ H] {A B P : Finset H} {u v q x : H}

variable {D : Half H} {F : J → Half H}

open Nav
variable [Fintype I] {p : I → H} {w : I → ℝ}

def col (p : I → H) (F : J → Half H) (i : I) (j : J) := p i ∈ inside (F j)

omit [FiniteDimensional ℝ H] [Fintype I] in
theorem to_stab {S : Finset I} (h : Cover (col p F) S) : Stab F (S.image p) := by
  intro j
  obtain ⟨i,t,b⟩ := h j
  exact ⟨p i,mem_image_of_mem _ t,b⟩

omit [FiniteDimensional ℝ H] in
theorem stab_le (s : A ⊆ univ.image p) (a : Stab F A) : opt (col p F) ≤ A.card := by
  choose f g using fun x : A => show ∃ i, p i = x.val from by simpa using s x.property
  have k : Cover (col p F) (univ.image f) := by
    intro j
    obtain ⟨x,v,t⟩ := a j
    refine ⟨f ⟨x,v⟩,mem_image_of_mem _ (mem_univ _),?_⟩
    rw [col,g]
    exact t
  exact k.opt_le.trans (card_image_le.trans (by rw [card_univ,Fintype.card_coe]))

def mult (R : I → J → Prop) (U : Finset J) (i : I) := (U.filter (R i)).card

theorem counting {R : I → J → Prop} (h : Feasible R w) (U : Finset J) :
    (U.card:ℝ) ≤ ∑ i, w i * (mult R U i:ℝ) := by
  calc
    _ = ∑ _ ∈ U, (1:ℝ) := by simp
    _ ≤ ∑ j ∈ U, load R w j := sum_le_sum fun j _ => h.hit j
    _ = _ := by
      simp only [load,sum_filter]
      rw [sum_comm]
      refine sum_congr rfl (fun i _ => ?_)
      rw [mult,←sum_boole]
      rw [mul_sum]
      simp only [mul_ite,mul_one,mul_zero]

omit [FiniteDimensional ℝ H] in
theorem heavy_trio [Nonempty I] (h : Feasible (col p F) w) (e : (∑ i,w i) < 3/2) :
    Trio F (univ.image p) := by
  intro U u
  by_contra! v
  have l (i) : mult (col p F) U i < U.card := by
    obtain ⟨j,a,b⟩ := v _ (mem_image_of_mem _ (mem_univ i))
    exact card_lt_card ⟨filter_subset ..,fun s => b (mem_filter.mp (s a)).2⟩
  obtain ⟨i⟩ := ‹Nonempty I›
  have b : 1 ≤ U.card := Nat.succ_le_of_lt ((Nat.zero_le _).trans_lt (l i))
  have d : (U.card:ℝ) ≤ 3 := by exact_mod_cast u
  have o : (1:ℝ) ≤ U.card := by exact_mod_cast b
  have w' := (counting h U).trans (show (∑ i, w i * ↑(mult (col p F) U i)) ≤
      (∑ i,w i)*((U.card:ℝ)-1) from by
    rw [sum_mul]
    refine sum_le_sum fun i _ => mul_le_mul_of_nonneg_left (le_sub_iff_add_le.mpr ?_) (h.lo i)
    exact_mod_cast l i)
  by_cases w0 : U.card=1
  · norm_num [w0] at w'
  have g : (1:ℝ) < U.card := by exact_mod_cast (show 1 < U.card by omega)
  nlinarith

end
end EpsNets3D.Transversals.Flat
