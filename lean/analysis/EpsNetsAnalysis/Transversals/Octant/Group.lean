module

public import EpsNetsAnalysis.Transversals.Octant.Core
public import EpsNetsAnalysis.Transversals.Raffle.Group

@[expose] public section

namespace EpsNets3D.Transversals.Octant
noncomputable section
open scoped Classical
open Finset

open Ordered
variable {I J α β γ : Type} [DecidableEq I] [LinearOrder α] [LinearOrder β] [LinearOrder γ]
  {n l p : ℕ} {f : I → α} {g : I → β} {h : I → γ} {A B : Finset J} {X S T U : Finset I}
  {F G : J → Finset I}


open Raffle Real
variable [Fintype I] [DecidableEq J] {w u : ℝ}

theorem representatives (v : ∀ i ∈ A,Box f g h T (F i))
    (m : ∀ i ∈ A,F i ⊆ G i) (b : ∀ i ∈ A,4*n ≤ (F i).card) :
    ∃ R : Finset (Finset I), R.card*n ≤ T.card ∧
      (∀ S ∈ R,S.card=4*n ∧ S ⊆ T) ∧
      ∀ i ∈ A,∃ S ∈ R,n ≤ (G i ∩ S).card := by
  choose Q c d using fun i : A => start f (b i.val i.property)
  obtain ⟨B,j,z⟩ := maximal (F:=Q) (l:=n) fun i => (c i).symm ▸
    (Nat.le_mul_of_pos_left _ (show 0 < 4 by positivity))
  have cap : B.card*n ≤ T.card := packing
    (fun i _ => (v i i.property).initial (d i)) (fun i _ => (c i).ge) j
  refine ⟨B.image Q,(Nat.mul_le_mul_right n card_image_le).trans cap,?_,?_⟩
  · intro S u
    obtain ⟨i,_,rfl⟩ := mem_image.mp u
    exact ⟨c i,(d i).sub.trans (v i i.property).1⟩
  intro i r
  obtain ⟨k,t,a⟩ := z ⟨i,r⟩
  rw [inter_comm] at a
  exact ⟨Q k,mem_image_of_mem _ t,a.trans (card_le_card (inter_subset_inter
    ((d ⟨i,r⟩).sub.trans (m i r)) (Subset.refl _)))⟩

theorem group (v : ∀ i ∈ A,Box f g h T (F i)) (m : ∀ i ∈ A,F i ⊆ G i)
    (e : 1 ≤ w) (c : 0 ≤ u) (t : T ⊆ X)
    (y : ∀ i ∈ A,(4:ℝ)*(w*(2+u)) ≤ (F i).card) :
    Covers X (A.image G) 4 w (exp (-u)*T.card/w) := by
  let n := ⌈w*(1+u)⌉₊
  have a : 0 < w := by linarith
  have b : w*(1+u) ≤ n := Nat.le_ceil _
  have z : w ≤ n := (le_mul_of_one_le_right a.le (by linarith : 1 ≤ 1+u)).trans b
  have m0 : 0 < n := Nat.cast_pos.mp (a.trans_le z)
  have l : (n:ℝ) ≤ w*(2+u) := by
    have r : (n:ℝ) < w*(1+u)+1 := Nat.ceil_lt_add_one (by positivity)
    linarith
  have big (i) (g : i ∈ A) : 4*n ≤ (F i).card := by
    exact_mod_cast (mul_le_mul_of_nonneg_left l (show (0:ℝ) ≤ 4 by positivity)).trans (y i g)
  obtain ⟨R,C,d,r⟩ := representatives v m big
  refine of_representatives R (fun S g => ⟨(d S g).1,(d S g).2.trans t⟩)
    ?_ m0 (show R.card*n ≤ 1*T.card by simpa using C) a z (discount le_rfl a ?_)
  · intro S g
    obtain ⟨i,j,rfl⟩ := mem_image.mp g
    exact r i j
  rw [Nat.cast_one,log_one]
  linarith

end
end EpsNets3D.Transversals.Octant
