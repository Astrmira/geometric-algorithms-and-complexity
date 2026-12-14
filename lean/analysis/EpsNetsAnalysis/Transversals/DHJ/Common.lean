module

public import EpsNetsAnalysis.Transversals.DHJ.Mean
public import EpsNetsAnalysis.Transversals.DHJ.Letters

@[expose] public section

namespace EpsNets3D.Transversals.DHJ
noncomputable section
open scoped Classical
open Finset

variable {A B I J K L M P T X Y : Type}

open Prob
variable {δ ε θ u v : ℝ}


variable [Fintype A] [Nonempty A]

def Dense (A : Type) [Fintype A] [Nonempty A] (I : Type) :=
  ∀ δ : ℝ,0 < δ → ∃ (J : Type) (_ : Fintype J),
    ∀ S : (J → A) → Prop,δ ≤ den S → ∃ E : Chart A I J,∀ x,S (E.read x)

def Lines (A : Type) [Fintype A] [Nonempty A] :=
  ∀ δ : ℝ,0 < δ → ∃ (J : Type) (_ : Fintype J),
    ∀ S : (J → A) → Prop,δ ≤ den S → ¬Free S

theorem Dense.same (e : I ≃ J) (h : Dense A I) : Dense A J := by
  intro δ d
  obtain ⟨K,f,g⟩ := h δ d
  refine ⟨K,f,fun S s => ?_⟩
  obtain ⟨E,u⟩ := g S s
  exact ⟨E.comp (Chart.relabel A e),fun x => by rw [Chart.read_comp];exact u _⟩

theorem Lines.single (h : Lines A) : Dense A Unit := by
  intro δ d
  obtain ⟨K,f,g⟩ := h δ d
  refine ⟨K,f,fun S s => ?_⟩
  have t := g S s
  unfold Free at t
  push Not at t
  obtain ⟨l,a,u⟩ := t
  exact ⟨strand l a,fun x => by rw [strand_read];exact u _⟩

theorem find_event [Fintype X] [Fintype Y] [Nonempty Y]
    (g : X → Y → Prop) (f : Y → ℝ) (d : 0 < δ) (a : δ ≤ av f)
    (h : ∀ y,f y ≤ δ/2+∑ x,flag (g x y)) :
    ∃ x,δ/(2*(size X+1)) ≤ den (g x) := by
  have b := a.trans (av_le h)
  unfold av at b
  rw [Law.avg_add,Law.avg_const,Law.avg_sum] at b
  by_contra! t
  have k := sum_le_sum (s:=univ) (fun x _ => (t x).le)
  rw [sum_const,card_univ,nsmul_eq_mul] at k
  have r : 0 ≤ size X := Nat.cast_nonneg _
  have j : size X*(δ/(2*(size X+1))) < δ/2 := by
    rw [←mul_div_assoc,div_lt_iff₀ (by positivity)]
    linarith only [d]
  change δ ≤ δ/2+∑ x,den (g x) at b
  linarith only [b,k,j]

theorem Dense.common [Fintype I] (h : Dense A I) (d : 0 < δ) :
    ∃ (J : Type) (_ : Fintype J) (θ : ℝ),0 < θ ∧
    ∀ {Y : Type} [Fintype Y] [Nonempty Y] (S : (J → A) → Y → Prop),
      δ ≤ av (fun y => den (fun x => S x y)) →
      ∃ E : Chart A I J,θ ≤ den (fun y => ∀ x,S (E.read x) y) := by
  obtain ⟨J,f,g⟩ := h (δ/2) (by positivity)
  refine ⟨J,f,δ/(2*(size (Chart A I J)+1)),by unfold size;positivity,?_⟩
  intro Y _ _ S a
  refine find_event (fun (E : Chart A I J) y => ∀ x,S (E.read x) y) _ d a ?_
  intro y
  by_cases u : δ/2 ≤ den (fun x => S x y)
  · obtain ⟨E,v⟩ := g _ u
    have p := single_le_sum (s:=univ)
      (f:=fun D : Chart A I J => flag (∀ x,S (D.read x) y))
      (fun _ _ => flag_nn _) (mem_univ E)
    rw [yes v] at p
    exact (den_le _).trans (p.trans (le_add_of_nonneg_left (by positivity)))
  exact (lt_of_not_ge u).le.trans (le_add_of_nonneg_right (sum_nonneg (fun _ _ => flag_nn _)))

end
end EpsNets3D.Transversals.DHJ
