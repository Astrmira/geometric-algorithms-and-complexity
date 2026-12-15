module

public import EpsNetsAnalysis.Transversals.Exchange.Path

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}

variable {A : Type}

def flag (c : A → Mark) := fun i => decide (c i = red)

def active (c : A → Mark) := fun i => decide (c i ≠ blank)

def many (H : ℕ) (u : Finset (Fin H)) := H ≤ 4*u.card

def rich (z : Layer H n → Bool) (b : Fin n) :=
  ∀ U V, many H U → many H V → ∃ i ∈ U, ∃ j ∈ V, z (i,b,j)=true

def fee (c : Ink H n) (s : Scores H n) (k : ℕ) (x : Layer H n) : ℝ :=
  if c x = red then k else if c x = green then (slide H n).plus c s x else 0

def sliceCost (c : Ink H n) (s : Scores H n) (k : ℕ) (b : Fin n) :=
  ∑ i : Fin H × Fin H, fee c s k (i.1,b,i.2)

def pocket (c : Ink H n) (s : Scores H n) (k : ℕ) (b : Fin n) (i j : Fin H) :=
  safe c b i j ∧ (slide H n).plus c s (i,b,j) < k/2

theorem fee_pos (c : Ink H n) (s : Scores H n) (k : ℕ) (x : Layer H n) :
    0 ≤ fee c s k x := by
  unfold fee
  split_ifs
  · positivity
  · exact Chip.nonneg ..
  exact le_rfl

theorem slice_pos (c : Ink H n) (s : Scores H n) (k : ℕ) (b : Fin n) :
    0 ≤ sliceCost c s k b := sum_nonneg fun _ _ => fee_pos ..

theorem avoid_projection {U : Finset (Fin H × Fin H)} (h : 8*U.card < H)
    (f : Fin H × Fin H → Fin H) :
    7*H ≤ 8*(univ \ U.image f).card := by
  have a := card_image_le (s:=U) (f:=f)
  have b := card_sdiff_add_card_eq_card (subset_univ (U.image f))
  rw [card_univ,Fintype.card_fin] at b
  omega

theorem ready {b : Fin n} {c : Ink H n} {s : Scores H n}
    (h : rich (active c) b) (l : sliceCost c s k b < (H:ℝ)*k/16) :
    ∃ U V : Finset (Fin H), H ≤ 2*U.card ∧ H ≤ 2*V.card ∧
      (∀ i ∈ U, ∃ j, pocket c s k b i j) ∧ ∀ j ∈ V, ∃ i, pocket c s k b i j := by
  let w := fun i : Fin H × Fin H => fee c s k (i.1,b,i.2)
  let D := univ.filter fun i => (k:ℝ)/2 ≤ w i
  have p : 8*D.card < H := by
    have u : ∑ _ ∈ D, (k:ℝ)/2 ≤ sliceCost c s k b :=
      (sum_le_sum (fun i v => (mem_filter.mp v).2)).trans
        (sum_le_sum_of_subset_of_nonneg (subset_univ _) fun _ _ _ => fee_pos ..)
    rw [sum_const,nsmul_eq_mul] at u
    have r : 8*(D.card:ℝ) < H := by
      apply lt_of_mul_lt_mul_right _ (Nat.cast_nonneg (α:=ℝ) k)
      linarith
    exact_mod_cast r
  let R := univ \ D.image Prod.fst
  let C := univ \ D.image Prod.snd
  have r : 7*H ≤ 8*R.card := avoid_projection p _
  have v : 7*H ≤ 8*C.card := avoid_projection p _
  have nm (i j) (z : (i,j) ∉ D) : w (i,j) < k/2 := by
    exact lt_of_not_ge fun y => z (mem_filter.mpr ⟨mem_univ _,y⟩)
  have nr (i j) (z : (i,j) ∉ D) : c (i,b,j) ≠ red := by
    intro t
    have d := nm i j z
    simp only [w,fee,t,↓reduceIte] at d
    linarith
  have row (i) (u : i ∈ R) (j) : (i,j) ∉ D :=
    fun y => (mem_sdiff.mp u).2 (mem_image.mpr ⟨(i,j),y,rfl⟩)
  have col (j) (u : j ∈ C) (i) : (i,j) ∉ D :=
    fun y => (mem_sdiff.mp u).2 (mem_image.mpr ⟨(i,j),y,rfl⟩)
  have gr (i) (u : i ∈ R) (j) (t : j ∈ C) (d : active c (i,b,j)=true) :
      pocket c s k b i j := by
    have y := nr _ _ (row i u j)
    have z : c (i,b,j) = green := by
      have ne : c (i,b,j) ≠ blank := of_decide_eq_true d
      cases g : c (i,b,j) with
      | green => rfl
      | red => exact (y g).elim
      | blank => exact (ne g).elim
    refine ⟨⟨z,fun x => nr _ _ (col j t x),fun x => nr _ _ (row i u x)⟩,?_⟩
    simpa [w,fee,z] using nm i j (row i u j)
  let U := R.filter (fun i => ∃ j, pocket c s k b i j)
  let V := C.filter (fun j => ∃ i, pocket c s k b i j)
  refine ⟨U,V,?_,?_,fun _ e => (mem_filter.mp e).2,fun _ e => (mem_filter.mp e).2⟩
  · by_contra! e
    have g : (R \ U).card+U.card=R.card := card_sdiff_add_card_eq_card (filter_subset ..)
    obtain ⟨i,y,j,t,d⟩ := h (R \ U) C (by unfold many;omega) (by unfold many;omega)
    obtain ⟨f,nm⟩ := mem_sdiff.mp y
    exact nm (mem_filter.mpr ⟨f,j,gr i f j t d⟩)
  by_contra! e
  have g : (C \ V).card+V.card=C.card := card_sdiff_add_card_eq_card (filter_subset ..)
  obtain ⟨i,y,j,t,d⟩ := h R (C \ V) (by unfold many;omega) (by unfold many;omega)
  obtain ⟨f,nm⟩ := mem_sdiff.mp t
  exact nm (mem_filter.mpr ⟨f,i,gr i y j f d⟩)

end
end EpsNets3D.Transversals.Exchange
