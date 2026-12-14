module

public import EpsNetsAnalysis.Transversals.Diagram.Improve

@[expose] public section

namespace EpsNets3D.Transversals.Diagram
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {i j k r : I} {x y z t : ℝ}


variable {P : I → ℂ} {a : ℝ}

def horizontal (P : I → ℂ) (a : ℝ) (i : I) := (P i).re + a*(P i).im

theorem finite_shear [Fintype I] (h : Function.Injective P) :
    ∃ b ∈ range (Fintype.card I ^ 2 + 1), Function.Injective (horizontal P (b:ℝ)) := by
  let W := univ.image fun e : I × I =>
    ((P e.1).re-(P e.2).re)/((P e.2).im-(P e.1).im)
  have lim : W.card ≤ Fintype.card I^2 := by
    refine card_image_le.trans ?_
    rw [card_univ,Fintype.card_prod,pow_two]
  have n : ¬ Set.MapsTo (fun k : ℕ => (k:ℝ)) ↑(range (Fintype.card I^2+1)) ↑W := by
    intro m
    have l := card_le_card_of_injOn _ m ((Nat.cast_injective (R:=ℝ)).injOn)
    rw [card_range] at l
    omega
  unfold Set.MapsTo at n
  push Not at n
  obtain ⟨b,m,e⟩ := n
  refine ⟨b,m,?_⟩
  intro i j t
  unfold horizontal at t
  by_cases u : (P i).im = (P j).im
  · rw [u] at t
    exact h (Complex.ext (add_right_cancel t) u)
  apply False.elim
  apply e
  refine mem_image.mpr ⟨(i,j),mem_univ _,?_⟩
  change ((P i).re-(P j).re)/((P j).im-(P i).im)=(b:ℝ)
  rw [div_eq_iff (sub_ne_zero.mpr (Ne.symm u))]
  linarith

def diagram (g : Function.Injective (horizontal P a)) : Frame I where
  p := horizontal P a
  q := fun i => (P i).im
  c := fun i => -‖P i‖^2/2
  inj := g

def vert (a : ℝ) (z : ℂ) := z.im-a*z.re

def site (a x y : ℝ) : ℂ := ⟨x,y+a*x⟩

theorem formula (g : Function.Injective (horizontal P a)) (i : I) (z : ℂ) :
    (diagram g).score i z.re (vert a z) = (‖z‖^2 - dist (P i) z ^ 2)/2 := by
  rw [dist_eq_norm]
  simp only [Frame.score,diagram,horizontal,vert,← Complex.normSq_eq_norm_sq,
    Complex.normSq_apply,Complex.sub_re,Complex.sub_im]
  ring

theorem improves (g : Function.Injective (horizontal P a)) (i j : I) (z : ℂ) :
    (diagram g).score i z.re (vert a z) < (diagram g).score j z.re (vert a z) ↔
    dist (P j) z < dist (P i) z := by
  rw [formula,formula]
  constructor
  · intro t
    by_contra! h
    linarith only [t,pow_le_pow_left₀ dist_nonneg h 2]
  intro t
  linarith only [pow_lt_pow_left₀ t dist_nonneg (by decide : 2 ≠ 0)]

theorem solo_site (h : Function.Injective P) (g : Function.Injective (horizontal P a))
    (i : I) : (diagram g).Solo i (P i).re (vert a (P i)) := by
  intro k n
  rw [improves,dist_self]
  exact dist_pos.mpr (h.ne n)

theorem step [Fintype I] (h : Function.Injective P)
    (g : Function.Injective (horizontal P a)) (n : i ≠ j) :
    ∃ k, (diagram g).edge i k ∧ dist (P k) (P j) < dist (P i) (P j) := by
  have v : (diagram g).visible := fun l => ⟨_,_,solo_site h g l⟩
  obtain ⟨k,e,b⟩ := Frame.improve v (solo_site h g i) (solo_site h g j i n)
  exact ⟨k,e,(improves g i k _).mp b⟩

end
end EpsNets3D.Transversals.Diagram
