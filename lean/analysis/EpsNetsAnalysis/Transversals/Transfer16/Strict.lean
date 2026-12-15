module

public import EpsNetsAnalysis.Transversals.Transfer16.Exact
public import EpsNetsAnalysis.Transversals.Fusion16.Hard

@[expose] public section

namespace EpsNets3D.Transversals.Transfer16
noncomputable section
open scoped Classical
open Finset

open Nav Fusion16
variable {I J G A B : Type} {R : I → J → Prop} {g b d : ℕ}

open Embedding16 Polar16
variable {H : ℝ} [Fintype A]

variable [Fintype B] (T : Matrix R A H) (W : Separation G B)

theorem negative_lr (i : I) (k : G) (j : J) (n : ¬R i j) :
    margin (left T i) (right T W k j) < 0 := by
  rw [left,right,margin_pair]
  change margin (pair _ (fun _ : Unit => H^3)) (pair _ (fun _ : Unit => 0)) +
    margin (0 : B → ℝ) _ < 0
  unfold margin
  rw [zero_left,zero_left,dot_pair_one,dot_pair_one,dot_scale_right]
  have m := mul_le_mul_of_nonneg_left (T.no i j n) (show 0 ≤ H^6 by positivity)
  have p : 0 < H^6 := by have := T.bound;positivity
  linarith only [dot_self_nonneg (T.first i),m,p]

theorem negative_rr (k l : G) (j f : J) (n : k ≠ l) :
    margin (right T W k j) (right T W l f) < 0 := by
  have e : margin (right T W k j) (right T W l f) =
      (H^6)^2 * (margin (T.last j) (T.last f) + H^6 * margin (W.z k) (W.z l)) := by
    rw [right,right,margin_pair]
    simp only [margin,dot_pair,dot_scale_left,dot_scale_right,zero_right]
    ring
  rw [e]
  apply mul_neg_of_pos_of_neg (by have := T.bound; positivity)
  have h := (magnitude T.bound T.width (T.lh j) (T.lh f)).2
  linarith only [h,mul_le_mul_of_nonneg_left (W.hi _ _ n) (show 0 ≤ H^6 by positivity)]

theorem negative (x y : Item I G J) (h : ¬copy R G x y) :
    margin (vector T W x) (vector T W y) < 0 := by
  rcases x with i|⟨k,j⟩ <;> rcases y with i'|⟨l,f⟩
  · exact (h trivial).elim
  · exact negative_lr T W i l f h
  · exact rl T W k j i'
  exact negative_rr T W k l j f h

theorem unit_margin {x y : A → ℝ} (a : ∀ i,∃ z : ℤ,x i=z) (b : ∀ i,∃ z : ℤ,y i=z) :
    (0 < margin x y → 1 ≤ margin x y) ∧ (margin x y < 0 → margin x y ≤ -1) := by
  choose f h using a
  choose g u using b
  let m := 2*(∑ i,f i*g i)-∑ i,f i*f i
  have q : margin x y = m := by simp [margin,dot,h,u,m]
  rw [q]
  constructor
  · intro h
    have r : 0 < m := by exact_mod_cast h
    exact_mod_cast (by omega : 1 ≤ m)
  intro h
  have r : m < 0 := by exact_mod_cast h
  exact_mod_cast (by omega : m ≤ -1)

theorem whole (W : Book G B) (x : Item I G J) (i : Axis A B) : ∃ z : ℤ,vector T W.toSeparation x i=z := by
  obtain ⟨z,a,_⟩ := bounded T W x i
  exact ⟨z,a⟩

variable [Fintype I] [Fintype G] [Fintype J]

def encoded (W : Book G B) : Encoded (copy R G) (copy R G) (Axis A B) (H^9) where
  position := vector T W.toSeparation
  injective := different T W.toSeparation
  integral := whole T W
  bounded := fun i j => by obtain ⟨_,_,b⟩ := bounded T W i j;exact b
  proof := ⟨fun i j a => (unit_margin (whole T W i) (whole T W j)).1 ((relation T W.toSeparation _ _).mpr a),
    fun i j a => (unit_margin (whole T W i) (whole T W j)).2 (negative T W.toSeparation _ _ a)⟩

end
end EpsNets3D.Transversals.Transfer16
