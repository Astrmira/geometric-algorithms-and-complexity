module

public import EpsNetsAnalysis.Transversals.Polar16.Volume
public import EpsNetsAnalysis.Transversals.Polar16.Greedy

@[expose] public section

namespace EpsNets3D.Transversals.Polar16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Embedding16

variable {X Y I J U A B V W : Type} {n d h m k q r s : ℕ} {x y z a b t H : ℝ}


theorem bins [Fintype X] (P : X → Space d) (h : ∀ x, ‖P x‖ ≤ 1) (p : 0 < r) :
    ∃ S : Finset X, S.card ≤ (1+8*r)^d ∧
      ∀ x,∃ u ∈ S,dist (P x) (P u) < 1/(4*r) := by
  let t : ℝ := 1/(8*r)
  have q : (0:ℝ) < r := by positivity
  have z : 0 < t := by unfold t;positivity
  let R (x y : X) := t+t ≤ dist (P x) (P y)
  have k (x y) : R x y → R y x := by unfold R;rw [dist_comm];exact id
  obtain ⟨S,a,b⟩ := maximal R k (fun x => by unfold R;rw [dist_self];linarith)
  have j : Set.InjOn P ↑S := by
    intro i l j m e
    by_contra w
    have y : t+t ≤ dist (P i) (P j) := a _ l _ m w
    rw [e,dist_self] at y
    linarith
  refine ⟨S,?_,?_⟩
  · have g : ((S.image P).card:ℝ) ≤ (1+1/t)^d := by
      apply volume_limit _ z
      · intro v e
        obtain ⟨w,_,rfl⟩ := mem_image.mp e
        exact h w
      intro x l y m w
      obtain ⟨u,e,rfl⟩ := mem_image.mp l
      obtain ⟨v,f,rfl⟩ := mem_image.mp m
      exact a _ e _ f (fun t => w (congrArg P t))
    rw [card_image_of_injOn j,show 1/t=8*r by unfold t;simp] at g
    exact_mod_cast g
  intro x
  obtain ⟨u,l,c⟩ := b x
  refine ⟨u,l,?_⟩
  rw [show 1/(4*(r:ℝ))=t+t by unfold t;field_simp;ring]
  exact not_le.mp c

theorem cluster [Fintype W] [Fintype X] [Nonempty X] (P : X → Space d)
    (h : ∀ x, ‖P x‖ ≤ 1) (p : 0 < r)
    (m : (1+8*r)^d * Fintype.card W ≤ Fintype.card X) :
    ∃ g : W ↪ X,∀ i j,dist (P (g i)) (P (g j))^2 ≤ 1/(4*r) := by
  obtain ⟨S,c,a⟩ := bins P h p
  choose f b u using a
  let F (x : X) : ↥S := ⟨f x,b x⟩
  obtain ⟨g,l⟩ := many_copies (W:=W) F (by rw [Fintype.card_coe];exact (Nat.mul_le_mul_right _ c).trans m)
  refine ⟨g,?_⟩
  intro i j
  have z : f (g i) = f (g j) := congrArg Subtype.val (l i j)
  have q := u (g i)
  rw [z] at q
  have a : dist (P (g i)) (P (g j)) ≤ 1/(2*r) := by
    refine (dist_triangle_right _ _ (P (f (g j)))).trans ?_
    rw [show 1/(2*(r:ℝ))=1/(4*r)+1/(4*r) by field_simp;ring]
    exact add_le_add q.le (u _).le
  refine (pow_le_pow_left₀ dist_nonneg a 2).trans ?_
  have v : (1:ℝ) ≤ r := by exact_mod_cast p
  field_simp
  nlinarith

end
end EpsNets3D.Transversals.Polar16
