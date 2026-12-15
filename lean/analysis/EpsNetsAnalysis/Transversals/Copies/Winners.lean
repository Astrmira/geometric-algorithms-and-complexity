module

public import EpsNetsAnalysis.Transversals.Copies.Separation
public import EpsNetsAnalysis.Transversals.Copies.Minima

@[expose] public section

namespace EpsNets3D.Transversals.Copies
noncomputable section
open scoped Classical
open Finset

open Module Polyhedral LiftFive
variable {I J : Type} [Fintype I] {s u : Finset I} {i j : I} {x y : V} {k : ℕ} {δ : ℝ}

variable {A : Rail I} {n r : ℕ} {l m : Fin n}

variable {G : Grid A n}

variable {S : Finset (Fin n × I)}

def band (S : Finset (Fin n × I)) (l : Fin n) : Finset I :=
  univ.filter fun i => (l,i) ∈ S

@[simp] theorem in_band : i ∈ band S l ↔ (l,i) ∈ S := by simp [band]

/-- 只记录本标号在各副本上的比较，允许额外坐标对不同标号收取不同代价。 -/
structure Winners (G : Grid A n) (x : V) (S : Finset (Fin n × I)) : Prop where
  size : S.card < n
  best : ∀ l i,(l,i) ∈ S → Least G x l i
  all_of_flat : A.v x=0 → A.w x=0 → ∀ l i,(l,i) ∈ S → ∀ m,(m,i) ∈ S

theorem Winners.nz (h : Winners G x S) (p : (l,i) ∈ S) (q : (m,j) ∈ S) (d : l ≠ m) :
    A.v x ≠ 0 := by
  intro v
  have w := horizontal_zero (h.best _ _ p) (h.best _ _ q) v d
  have g : (univ.image fun a : Fin n => (a,i)) ⊆ S :=
    image_subset_iff.mpr (fun a _ => h.all_of_flat v w _ _ p a)
  have r := card_le_card g
  rw [card_image_of_injective _ (fun _ _ v => congrArg Prod.fst v),card_univ,
    Fintype.card_fin] at r
  exact h.size.not_ge r

theorem Winners.two (h : Winners G x S) (p : (l,i) ∈ S) (q : (m,j) ∈ S)
    (d : l ≠ m) {o : Fin n} {a : I} (t : (o,a) ∈ S) : o=l ∨ o=m := by
  have y := h.best _ _ p
  have z := h.best _ _ q
  have b := h.best _ _ t
  rcases lt_or_gt_of_ne (h.nz p q d) with v|v
  · have := ends y v
    have := ends z v
    have := ends b v
    omega
  have := neighbors y z v
  have := neighbors z y v
  have := neighbors y b v
  have := neighbors b y v
  have := neighbors z b v
  have := neighbors b z v
  omega

def jump (G : Grid A n) : Fin 5 → ℝ :=
  ![0,G.D,-G.D,G.D*((n:ℝ)-1),-(G.D*((n:ℝ)-1))]

theorem Winners.jump_exists (h : Winners G x S) (p : (l,i) ∈ S) (q : (m,j) ∈ S) :
    ∃ t,centers G.D l-centers G.D m=jump G t := by
  by_cases d : l=m
  · exact ⟨0,by rw [d,sub_self];rfl⟩
  rw [centers_sub]
  have y := h.best _ _ p
  have z := h.best _ _ q
  rcases lt_or_gt_of_ne (h.nz p q d) with v|v
  · have := ends y v
    have := ends z v
    rcases lt_or_gt_of_ne d with b|b
    · refine ⟨4,?_⟩
      have u : (m.val:ℝ)+1=n := by exact_mod_cast (show m.val+1=n by omega)
      rw [show l.val=0 by omega]
      simp [jump,← u]
    · refine ⟨3,?_⟩
      have u : (l.val:ℝ)+1=n := by exact_mod_cast (show l.val+1=n by omega)
      rw [show m.val=0 by omega]
      simp [jump,← u]
  have := neighbors y z v
  have := neighbors z y v
  rcases lt_or_gt_of_ne d with b|b
  · refine ⟨2,?_⟩
    rw [show m.val=l.val+1 by omega]
    simp [jump]
  · refine ⟨1,?_⟩
    rw [show l.val=m.val+1 by omega]
    simp [jump]

end
end EpsNets3D.Transversals.Copies
